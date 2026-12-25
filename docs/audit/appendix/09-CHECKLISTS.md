# Checklists for trust and security

*Belongs to [09-SECURITY-PRIVACY.md](../09-SECURITY-PRIVACY.md), sections 3.4 and 7.1, chapter 10. State: 24 December 2026. Recommendations, not part of the product yet. The lists before real drivers join are in [20-LAUNCH-CHECKLIST.md](../20-LAUNCH-CHECKLIST.md).*

## 1. Checking one application

About five minutes when the photos are good. In the target the computer has already looked at the simple things: all fields filled, end dates in the future, number not used by another member.

1. Look at the hint "same car or same phone as ...". Two drivers in one taxi are normal. The same phone for two people is not.
2. Compare the name and the number with the photo of the professional licence.
3. Compare the taxi licence of the car, its number and the plate with the public list. Type the class and the base area from the paper.
4. Is the holder somebody else? Then the tick and the name of the holder must be there.
5. Look at the insurance: same plate, passengers for money, end date.
6. Type all end dates **from the paper**, not from the form.
7. Decide: approve, ask for a better photo, or refuse with a reason from the list.
8. At the start: meet the driver once, or call by video, and see the papers.

**Seven reasons for a refusal,** plus a free sentence:

- number not readable
- paper has ended
- number not found and no other proof
- name does not fit
- car is not a licensed taxi
- number belongs to another account
- other

## 2. Before every release (section 10.2)

The full list is in [16, chapter 11](../16-TESTING-PLAN.md). This is the part for security.

- [ ] The permission test ran on a fresh database: no cell too open, no cell too closed.
- [ ] New table: rules, rights, line in the permission test, period of storage, line in "closing an account".
- [ ] New server address: the eight rules of the [developer appendix, list 3](09-DEVELOPER-TARGETS.md).
- [ ] No high or critical entry in the check of the packages.
- [ ] No key in the change. The search for keys is silent.
- [ ] Nothing personal in a new log line, push text or mail subject.

## 3. Every week, month and quarter (section 10.3)

| When | What | Minutes |
|---|---|---|
| Weekly | Log of decisions, list of unusual pairs, refused requests, open reports | 10 |
| Monthly | Updates of packages, list of administrators and of all accounts with access, papers that end soon, look into the backup | 30 |
| Quarterly | Restore rehearsal, 5 percent random check of licences, fairness check (09, section 4.5), permission test on a copy of production, look at the list of companies | 120 |
| Every six months | Rehearsal of the [incident plan](09-INCIDENT-PLAN.md) | 120 |
| Yearly | New keys, date in `security.txt`, this document | 180 |

## 4. When somebody leaves (section 10.4)

On the same day, for a developer, a helper or an administrator:

- [ ] Remove the person from GitHub, Vercel, Supabase, domain, mailbox, password manager, e-mail and SMS service.
- [ ] Remove the administrator role in the app and end all sessions.
- [ ] Change every key that the person could read. List: [12, chapter 7](../12-INFRASTRUCTURE.md).
- [ ] Ask for the deletion of copies on their own computers, in writing.
- [ ] Look at the log of the last 30 days.
- [ ] Write down who takes over which task.

## 5. Before a company receives personal data (section 7.1)

1. Can we do it with less data, or without this company?
2. Where is the data kept, for how long, and does it train artificial intelligence?
3. Is the contract saved, and does the privacy notice name the company?
4. Is there a separate key for each environment, with the smallest possible right?
5. Is there a limit for costs and an alarm?
6. How do we switch it off within ten minutes, and how is the data there deleted?
