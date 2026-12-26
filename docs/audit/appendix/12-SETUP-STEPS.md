# Set-up step by step: settings, domain, mail, nightly copy, alarms, checks

*Belongs to [12-INFRASTRUCTURE.md](../12-INFRASTRUCTURE.md). State: 24 December 2026. Nothing of this was done during the audit. The steps follow the official documentation of the companies ([sources](12-SOURCES.md)) and were not tried in real accounts. Never copy a key into a chat or an e-mail.*

| Part | Who | Time | Finding |
|---|---|---|---|
| 1. Which setting belongs where | Developer | Part of OPS-04 and OPS-16 | OPS-04, OPS-16 |
| 2. Domain | Founder and developer | 2 to 4 hours | OPS-12 |
| 3. E-mail that arrives | Developer | 3 to 6 hours | OPS-11 |
| 4. Nightly copy | Developer | About 2 hours, plus the first restore | OPS-06 |
| 5. Uptime service and error tracker | Developer | 4 to 7 of the 8 to 14 hours | OPS-10 |
| 6. What the automatic checks still need | Developer | In the findings named there | OPS-01 |

## 1. Which setting belongs where

Names only, never values. The values stand in the dashboards. "New" means: does not exist yet.

| Setting | Development | Preview (test copy) | Production |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Local copy, written by a script | Test project | Production project |
| Server-only database key | Local copy | Test project | Production project. Write-only, so nobody can read it back |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Address of the preview page | Own domain |
| New: `CRON_SECRET` | Not needed | Not set, so no timer runs | Own value, 32 characters |
| New: keys for web push, e-mail service, SMS gateway | Not set, a stand-in answers | Own test keys, or not set | Real keys |
| New: address of the error tracker | Not set | Own project "preview" | Own project "production" |
| `STRIPE_*`, `JCC_*` | Test keys | Test keys | Not set until payments start |
| `TWILIO_*`, `WHATSAPP_*`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `AVIATIONSTACK_ACCESS_KEY`, `FLIGHT_MATCH_*` | Not set | Not set | Not set in the first release |
| `WHATSAPP_DEV_STUB` | Allowed | Never | Never. The start check must refuse it |

One file checks all settings when the app starts and names the missing one. The build stops with this name.

## 2. Domain

1. Choose one domain. Register it in the name of the business, not of a private person or a developer. Switch on automatic renewal and a second factor, and enter a second contact. Look for older rights to the name before you pay ([10](../10-COMPLIANCE.md)).
2. Add it to the Vercel project, and set the two entries that Vercel shows at the domain company. Let the `www` form lead to the main form.
3. A so-called CAA entry at the domain company can forbid Vercel to create the certificate. Leave it empty, or allow the company that Vercel names.
4. Supabase, Authentication, URL Configuration: set the **Site URL** to the new address, and allow exactly the return addresses that are needed.
5. Set `NEXT_PUBLIC_APP_URL`, and use this setting at the four places where the old address stands in the code: `src/app/layout.tsx:13` and `:17`, `src/app/robots.ts:12`, `src/app/sitemap.ts:4`.
6. Use this one domain for site and mail, with one address per purpose, all from one setting. Make sure that a person reads each of them.
7. Let the old address lead to the new one. Ask the uptime service to watch the end date of the certificate.

## 3. E-mail that arrives

1. Domain ready (part 2). Use a part of it only for sign-in mails, for example `auth.<your domain>`. The documentation recommends to keep them apart from advertising.
2. Open an account at the e-mail service and enter it in Supabase, Authentication, SMTP settings. This works on every plan.
3. Set the three entries at the domain company. The service shows the exact values.

| Entry | In simple words | Example |
|---|---|---|
| SPF | A list of the companies that may send mail in your name | `v=spf1 include:<your e-mail service> ~all` |
| DKIM | A signature under every mail. The receiver can check that nobody changed it | A long text that the service gives you |
| DMARC | What a receiver should do with false mails, and where to send reports | First `v=DMARC1; p=none; rua=mailto:<your address>`. After four weeks without surprises `p=quarantine` |

4. The limit then stands at 30 mails an hour. Raise it before an event where many drivers register at once.
5. Write the texts in Greek and English, short, with one link. Use a sender address that a person reads.
6. Test with real addresses at Gmail, Outlook, iCloud and a Cypriot provider. The mail arrives within one minute and not in the spam folder.
7. Set the alarm at 80 percent of the daily limit of the service. At the limit, registration stops.

**Which mail comes from whom**

| Mail | When | Who sends |
|---|---|---|
| Confirm your address, sign-in link, new password, changed address | At once | Supabase, through your e-mail service |
| Papers approved or refused, with the reason | At once | App, waiting list |
| A paper ends in 30, 14 or 3 days, or has ended | Morning | App, waiting list |
| Second way for urgent notices when push fails | At once | App, waiting list |
| Receipt for the pass | Later | See [13](../13-MONETIZATION.md) |
| News and advertising | Only with consent, from another sender name | Not now |

## 4. Nightly copy

1. Make a new **private** repository only for the copy. Put [the file](12-nightly-copy.yml) there as `.github/workflows/backup.yml`, and into the top folder [the missing parts](12-copy-extras.sql), [the control numbers](12-copy-numbers.sql) and [the restore program](12-restore.sh).
2. Make a key pair with the program `age` on your own computer: `age-keygen -o backup-key.txt`. The public half goes to GitHub as the variable `BACKUP_PUBLIC_KEY`. The private half goes into the password manager and, printed, to a safe place. It never goes to GitHub or Vercel.
3. Open a storage folder named `dromos` at a second company. The file of step 1 sends to this name. If you choose another name, write it into the file too. Otherwise the program may make a new folder without the rules below. First choice: Cloudflare R2. Choose "European Union" as jurisdiction when you create the folder. It cannot be changed later, and the address for the program then contains `.eu.`. Delete everything older than 30 days, and set the lock against earlier deletion ("bucket lock") to 29 days.
4. Take the connection text "Session pooler" from the Supabase dashboard. GitHub's computers cannot use the direct address. Store it as `BACKUP_DB_URL` in the private repository: Settings, Secrets and variables, Actions. The access to the whole file store of Supabase (under the name `files`) and to the second company (under the name `backup`) goes there too, as `RCLONE_CONFIG_FILES`.
5. Leave the last step of the file out until the run log exists. GitHub then sends a mail to the person who made the timer when a run fails, but it says nothing when the timer never starts.
6. Run it once by hand, and restore the result into a new, empty project with [the restore program](12-restore.sh). It must end with "All control numbers are the same".

## 5. Uptime service and error tracker

**Uptime service.** Three addresses: the start page, `/api/health`, `/api/health/jobs`. The alarm goes to a mail address that reaches both of you, until you have a plan that rings on two phones.

The free plan of UptimeRobot (**Reported**) checks up to 50 addresses every 5 minutes and has no place for a second person. It also has no heartbeat check, an address that a timer must call regularly. So the nightly copy reports through the run log. Its [help page](https://help.uptimerobot.com/en/articles/11604710-who-should-use-uptimerobot-s-free-plan) allows business use, one price guide still names a ban. Read the page before you open the account.

**Error tracker**

1. Storage in the EU, chosen when the account is opened. It cannot be changed later. The free plan of Sentry is for one user (**Reported**), so send its messages to the shared mail address too. A processing contract and a line in the privacy notice. A few things may still be stored in the United States: the accounts of your team, project settings, access keys, audit lists. The contract must cover them too.
2. No personal data. Switch off the sending of IP addresses, cookies, form contents and page contents. A filter removes phone numbers, e-mail addresses and passenger names before anything is sent. A driver is only a technical number.
3. Each release sends its version, so that one can see which release brought the fault.
4. A daily limit and sampling.
5. One project for preview, one for production. Otherwise test errors hide the real ones.
6. One test error after each release. If it does not arrive, the tracker is broken.

**Logs of the app**

- Every line has a number that belongs to one request. The error message for the driver shows the same number. Then "it said 7F3K" leads to the line.
- Never write names, phone numbers, flight numbers, message texts or keys into a log.

## 6. What the automatic checks still need

The [checks file](12-checks.yml) can only become green when these parts exist. Start with its first job, `code`, and add the job `database` when OPS-02 is done.

| Part | Today | Finding |
|---|---|---|
| One starting file, and `supabase/config.jsonc` (made by `supabase init` of version 3.8.0, with database version 17 as in production) | Missing. The database job would stop at file 007 | OPS-02 |
| `src/types/database.ts` generated from the database | Written by hand and wrong in places | BE-21 |
| Rules for `npm run lint` | Never set up | OPS-03 |
| Commands `test`, `test:db`, `test:e2e` | Missing. The `test` line was tried and works | QA-03 |
| Packages `eslint` with `eslint-config-next`, `@playwright/test`, `@axe-core/playwright` | Not installed. Without the first two `npm run lint` stops, without the third `npx playwright test` stops | OPS-03, QA-01 |
| `tsconfig.tests.json` and 6 corrected type errors | Missing. The file was tried and shows the 6 errors | QA-03 |
| `scripts/local-env.mjs`, `scripts/seed-test-data.mjs`, `playwright.config.ts`, `supabase/tests/` | Missing | QA-01 |
| Updated packages | 2 critical and 5 high weaknesses would stop the check. The sixth high one sits in a build tool, which this check leaves out | OPS-13 |

The step "Packages with known weaknesses" can turn red on a day when nobody changed the code, because a new weakness became known. That is intended. Update the package first, then continue.

**Not in the file yet: a search for keys in the code (SEC-34).** The warning of GitHub is free only for public repositories. For a private one add a free program such as gitleaks as one more step of the job `code`. We did not choose or try one.
