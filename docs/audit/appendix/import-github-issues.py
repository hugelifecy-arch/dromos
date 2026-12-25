#!/usr/bin/env python3
"""Turns PRIORITIZED-TASKS.csv into GitHub issues, one per work package.

Without --create it only prints what it would do. Nothing is sent to GitHub.

  python3 import-github-issues.py --repo OWNER/NAME                        look at all packages
  python3 import-github-issues.py --repo OWNER/NAME --milestone "Days 1 to 7"
  python3 import-github-issues.py --repo OWNER/NAME --only DR-001,DR-002 --create

Needs Python 3.9 and the GitHub command line tool "gh", signed in.
- Every issue in a public repository can be read by everybody. The script refuses to write there
  unless you add --public-ok.
- A package whose number is already in the title of an issue is skipped, so it can run again.
- Jira needs no script: import the CSV file and map P0 to Highest, P1 to High, P2 to Medium,
  P3 to Low, P4 to Lowest. "Epic" and "Milestone" can become epic and version.
"""
import argparse, csv, json, pathlib, subprocess, sys

CSV = pathlib.Path(__file__).resolve().parent.parent / 'PRIORITIZED-TASKS.csv'


def gh(*args):
    r = subprocess.run(['gh', *args], capture_output=True, text=True)
    if r.returncode:
        sys.exit('gh %s failed: %s' % (args[0], r.stderr.strip() or r.stdout.strip()))
    return r.stdout


def body(t):
    hours = '%s to %s' % (t['Developer Hours Low'], t['Developer Hours High'])
    founder = '%s to %s' % (t['Founder Hours Low'], t['Founder Hours High'])
    rows = [('Needed before', t['Needed Before']), ('Due', t['Due Date']), ('Who', t['Assignee Role']),
            ('Developer hours', hours), ('Founder hours', founder), ('Other cost', t['Other Cost']),
            ('Depends on', t['Depends On'] or 'none'), ('Closes findings', t['Closes Findings'] or 'none'),
            ('Also touches', t['Also Touches'] or 'none'), ('Read more', 'docs/audit: ' + t['Source Documents'])]
    checks = '\n'.join('- [ ] ' + a.removeprefix('- ') for a in t['Acceptance Criteria'].splitlines() if a.strip())
    return '%s\n\n**Done when**\n\n%s\n\n| | |\n|---|---|\n%s\n' % (
        t['Description'], checks, '\n'.join('| %s | %s |' % r for r in rows))


def labels(t):
    out = [t['Priority'], t['Epic'], t['Component']] + t['Labels'].replace(',', ' ').split()
    seen = {}
    for x in out:
        if x:
            seen.setdefault(x.lower(), x.replace(',', ''))
    return list(seen.values())


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('--repo', required=True, help='OWNER/NAME')
    a.add_argument('--csv', default=str(CSV))
    a.add_argument('--milestone', help='only this milestone, for example "Days 1 to 7"')
    a.add_argument('--only', help='only these numbers, for example DR-001,DR-002')
    a.add_argument('--create', action='store_true', help='really create the issues')
    a.add_argument('--public-ok', action='store_true', help='allow a public repository')
    a = a.parse_args()
    with open(a.csv, encoding='utf-8-sig', newline='') as f:
        tasks = list(csv.DictReader(f))
    if a.milestone:
        tasks = [t for t in tasks if t['Milestone'] == a.milestone]
    if a.only:
        want = {x.strip() for x in a.only.split(',')}
        tasks = [t for t in tasks if t['Task ID'] in want]
    if not tasks:
        sys.exit('No package fits. Milestones are written as in the column "Milestone".')

    if not a.create:
        for t in tasks:
            print('%s: %s  [%s]  milestone: %s' % (t['Task ID'], t['Summary'], ', '.join(labels(t)), t['Milestone']))
        print('\nFirst issue as it would look:\n\n' + body(tasks[0]))
        print('%d issues. Nothing was sent. Add --create to send them.' % len(tasks))
        return

    info = json.loads(gh('api', 'repos/' + a.repo))
    if not info.get('private') and not a.public_ok:
        sys.exit('%s is public. Everybody could read the issues. Make it private or add --public-ok.' % a.repo)
    titles, page = [], 1
    while True:
        part = json.loads(gh('api', 'repos/%s/issues?state=all&per_page=100&page=%d' % (a.repo, page)))
        titles += [i['title'] for i in part]
        if len(part) < 100:
            break
        page += 1
    ms = {m['title']: m['number'] for m in json.loads(gh('api', 'repos/%s/milestones?state=all&per_page=100' % a.repo))}
    for t in tasks:
        if any(x.startswith(t['Task ID'] + ':') for x in titles):
            print('skipped, exists already:', t['Task ID'])
            continue
        if t['Milestone'] not in ms:
            m = json.loads(gh('api', '-X', 'POST', 'repos/%s/milestones' % a.repo, '-f', 'title=' + t['Milestone']))
            ms[t['Milestone']] = m['number']
        cmd = ['api', '-X', 'POST', 'repos/%s/issues' % a.repo, '-f', 'title=%s: %s' % (t['Task ID'], t['Summary']),
               '-f', 'body=' + body(t), '-F', 'milestone=%d' % ms[t['Milestone']]]
        for x in labels(t):
            cmd += ['-f', 'labels[]=' + x]
        print('created:', json.loads(gh(*cmd))['html_url'])


if __name__ == '__main__':
    main()
