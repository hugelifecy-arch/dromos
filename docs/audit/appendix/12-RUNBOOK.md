# Runbook: what to do when something breaks

*Belongs to [12-INFRASTRUCTURE.md](../12-INFRASTRUCTURE.md), chapter 17. State: 24 December 2026. Commands come from the official documentation. Those marked with a star were run in a local copy with invented data, the others were not tried.*

**Print this file.** You can follow it without a programmer. "Health address", "switch" and "message bar" work only after the repairs of chapters [6 and 8](../12-INFRASTRUCTURE.md). Until then, sign in with your own account to see whether the app works. During the phone trial the list of the day is kept outside the app, so matching goes on by phone.

## 1. Three levels

| Level | Examples | Reaction |
|---|---|---|
| Red | Drivers cannot sign in, accept or post. Somebody sees data of other people. A driver stands without a passenger because of a fault in the app | At once, day and night. Both people on duty. A message to all drivers within 15 minutes |
| Orange | One function is broken and the rest works: photos, confirmation mails, late notices | The same day |
| Yellow | One driver, one page, a wrong text | Next working day |

## 2. The first ten minutes, always the same

1. Write down the time.
2. Open the site on a phone **without** Wi-Fi. Then open the health address.
3. Look whether the fault is at one of the two companies: `status.supabase.com` for the database, the status page of Vercel for the site. The command `vercel health` shows it without signing in.
4. Was a new version published in the last two hours? Go to case 3 first. Do not search for the cause.
5. Limit the damage: switch off the broken function, show the message bar.
6. Write to the drivers (chapter 4).
7. Only now search for the cause.

## 3. What must lie ready

In the password manager of two people, and the first two lines also on paper in a closed envelope:

- Accounts with the recovery codes of the second factor: GitHub, Vercel, Supabase, domain company, mailbox, e-mail service, SMS company, uptime service.
- The private key of the nightly copy.
- Phone numbers: developer, second person, lawyer.
- The reporting page of the data protection authority ([10, chapter 9](../10-COMPLIANCE.md)).
- A list of the approved drivers with phone number, renewed every week, encrypted, the old one deleted. If the database is down, you cannot look up a number. Note this list in your record of data processing.

As far as this audit can see, none of it exists today (**Needs access**).

## 4. Messages to drivers

Three sentences: what does not work, what still counts, when the next message comes. Let a native speaker read the Greek text once before you need it. Three more texts, after a data incident, are in the [incident plan, chapter 8](09-INCIDENT-PLAN.md).

| Situation | English | Greek |
|---|---|---|
| Fault begins | DROMOS has had a problem since 14:20. You cannot post or accept jobs at the moment. Agreed jobs stay valid, please phone your colleague. Next message at 15:00. | Το DROMOS έχει πρόβλημα από τις 14:20. Αυτή τη στιγμή δεν μπορείτε να δημοσιεύσετε ή να αποδεχτείτε διαδρομές. Οι επιβεβαιωμένες διαδρομές ισχύουν κανονικά, επικοινωνήστε τηλεφωνικά με τον συνάδελφό σας. Επόμενη ενημέρωση στις 15:00. |
| Fault over | DROMOS works again since 15:10. Please open the app and check your jobs for today. | Το DROMOS λειτουργεί ξανά από τις 15:10. Ανοίξτε την εφαρμογή και ελέγξτε τις σημερινές σας διαδρομές. |

## 5. Twelve cases

### Case 1. The site does not open

1. The status page of Vercel shows a fault: wait, write to the drivers, look again every 30 minutes.
2. You see an error page of Vercel: open its dashboard. If the project is paused because the budget is used up, raise the budget and resume the project (dashboard, or `vercel project resume`). Then go to case 10.
3. The browser warns about the certificate, or shows a foreign page: the domain is the problem. Sign in at the domain company. Is it paid? Were entries changed? Meanwhile drivers use the `vercel.app` address.
4. The start page opens, but nothing behind it: case 2.

### Case 2. The database does not answer

1. Open the Supabase dashboard. If the project is "paused" (this happens on the free plan only), restore it. Afterwards check the keys (OPS-21), a sign-in and the timers.
2. The status page shows a fault: wait up to two hours, then [chapter 10](../12-INFRASTRUCTURE.md).
3. Reading works and every writing fails: the disk may be full. From 95 percent on, Supabase allows only reading. On the paid plan the disk grows by itself, but with the spending limit switched on only up to 8 GB. Lift the limit or delete old data.
4. Everything works but slowly: look at the query report for one question that takes long. Restarting the project is the last step, because it stops everybody for several minutes.

### Case 3. A bad new version

1. Do not search. Go back: in the Vercel dashboard choose the version before, or run `vercel rollback`. `vercel rollback status` tells you when it is done.
2. Check: the health address names the old version, you can sign in, a listing opens.
3. The database stays as it is ([chapter 5.4](../12-INFRASTRUCTURE.md)). Two exceptions. After the repair of the core path the way-back files of the database must follow directly, and at once after them the first package of access rules again. Going back over the switch to the new listing model needs the copy from before. That works only until two test drivers have finished their journey. Later never bring this copy back, because all jobs since the switch would be lost: correct forward ([08, chapter 15.3](../08-DATABASE-AUDIT.md)).
4. Find the cause on the test copy, not on production. Publish the correction. `vercel promote` ends the state of going back.
5. Add the test that was missing.

### Case 4. A database change failed

1. The release button stops at step 4. The old app still runs, because the public address was not switched yet.
2. `supabase migration list --remote` shows which files arrived.
3. Look whether parts of the failed file were carried out. Whether Supabase takes back a file that stops in the middle was not tested in this audit. Try it once on the test project and write the answer here.
4. Write a **new** file with the correction. Test it on an empty database and on the test copy. Never correct by hand in the dashboard.
5. Data was damaged: restore into a new project and copy only the damaged rows back (chapter 8, steps 1 to 4).

### Case 5. Confirmation mails do not arrive

1. Register with an address outside your team. Look into the spam folder too.
2. Look at the sign-in logs in the Supabase dashboard. "Email address not authorized" means that no own sender is set (OPS-11). A message about a limit means too many mails in one hour: raise the limit.
3. The logs are clean: look into the log of the e-mail service. Is the daily limit reached? Were mails refused?
4. Write to everybody who registered in the meantime, and let them ask for a new mail.
5. Do not switch the confirmation off.

### Case 6. Two drivers believe that they have the same job

1. The passenger comes first. The driver who is recorded in the database has the job. If this driver cannot be there in time, the other one drives.
2. Call both drivers and the job giver within five minutes. Write down what was agreed.
3. Save the history of the job before anybody changes it: who pressed what, and when.
4. Correct the record in the administrator area.
5. Treat it as level red. After the repair this must not happen any more. Today the screen says nothing to either driver, and the job stays open without a driver (BE-01).

### Case 7. A timer has stopped, or notices do not go out

1. Ask the database which timer is late: `select * from public.late_jobs();` (*)
2. `expire_listings` is late: start it by hand with `select * from public.expire_listings();` (*). Then look at the history of the timer in the Supabase dashboard.
3. `send_notices` is late: look at the log of `/api/jobs/send-notices` in the Vercel dashboard. The answer 401 means that `CRON_SECRET` was changed in one place only.
4. Until it runs again, the person on duty phones the drivers of all jobs of the next four hours.
5. After a long stop, old notices are not sent any more. They end after 12 hours. This is intended.

### Case 8. A key became public

1. Create a new key at the provider, exchange it at Vercel or GitHub, publish, and **delete the old one at once**. The table in [chapter 7.3](../12-INFRASTRUCTURE.md) names every place.
2. Removing the text from GitHub is not enough. Assume that a stranger has already copied it.
3. Was it the server-only database key or the database password? Then it is also case 9.
4. Read and save the logs since the moment of publication: unknown addresses, large downloads, new accounts. Do it at once. Vercel deletes its logs after one hour on the free plan and after one day on the paid one, Supabase after one day or seven.
5. Switch on the search for keys in the code, if it is still off. In a private repository a free program such as gitleaks in the checks does this work, because the warning of GitHub is free only for public repositories.

### Case 9. Somebody may have seen or taken personal data

1. Stop the leak: switch the function off, change the keys. Delete nothing.
2. Save the proof: logs, times, pictures of the screen.
3. The clock runs. You have 72 hours from the moment you know of it to report a breach to the Commissioner for Personal Data Protection (reported). An exception exists when there is no real risk for the people concerned. Let the lawyer decide that, not a feeling. The steps for the first hour are in the [incident plan, chapter 3](09-INCIDENT-PLAN.md), the rule in [10, chapter 9](../10-COMPLIANCE.md).
4. Call the lawyer on the first day.
5. Find out: whose data, which fields, how many people, since when?
6. Do not guess in public. Tell the people concerned in plain words what happened and what they should do.

### Case 10. A cost alarm

1. Which service, and since when? Compare with the number of drivers who were active that day.
2. Costs grow, drivers do not: a fault or misuse. Switch the function off (SMS, WhatsApp, address search, flights, AI). The app must still work without it.
3. SMS: allow only Cyprus at the provider.
4. Unusual visits to the site: block the address or the path in the firewall of Vercel.
5. Raise a limit only when you know the cause.

### Case 11. An outside service is down

| Service | What drivers notice | What to do |
|---|---|---|
| E-mail service | Nobody can register | Case 5 |
| SMS company | New numbers cannot be confirmed | Wait. In urgent cases confirm by a call |
| Push | Notices appear only inside the app | Urgent ones by SMS, message to the drivers |
| Map or address search | A place must be typed by hand. This must always work | Nothing else |
| Flight data | No time is shown. Never show an old or an invented time | The driver looks at the page of the airport |
| Payment company | Nobody can buy a pass. Nobody may lose a pass during the fault | Afterwards compare the list of the payment company with the passes in the database. Today the app confirms a payment event even when it could not store it, so it is not sent again (BE-20) |
| WhatsApp, voice, AI | The bot is silent | Drivers use the app |

### Case 12. You cannot enter an account any more

1. The second person enters, or you use the recovery codes from the envelope.
2. Phone lost or stolen: call the telephone company first and block the number, because codes by SMS would reach the finder. Then remove the phone from all accounts.
3. You suspect that a stranger is inside: change the password of your **mailbox** first, because every other password can be reset through it. Then sign out all devices, set a new second factor, change the keys (case 8), and treat it as case 9.
4. A developer leaves: remove the access on the same day and change every key this person knew.

## 6. After every red or orange case

Within two days, half a page, without blame. Keep it outside the public repository.

1. What happened, from when until when, in Cyprus time?
2. Who noticed it first, an alert or a driver? If it was a driver: which alert was missing?
3. How many drivers and jobs were affected?
4. The cause in two sentences.
5. One change that prevents it next time, as a test or as an alert, with a name and a date.

## 7. Rehearsals

| Rehearsal | Last date | Time needed | Result |
|---|---|---|---|
| Restore a nightly copy into an empty project | none yet | | |
| Go back to the version before, and forward again | none yet | | |
| Test alert on two phones | none yet | | |
| Change one harmless key | none yet | | |
| [Incident plan](09-INCIDENT-PLAN.md): one invented case in two hours, before the app opens for all members, then every six months ([09, chapter 9](../09-SECURITY-PRIVACY.md)) | none yet | | |

## 8. Restore, step by step

Never over the damaged project, you need it to compare. A restored copy contains real drivers and the jobs of today, so it must not send a single message ([chapter 9.4](../12-INFRASTRUCTURE.md)).

1. **Stop writing:** switch posting and accepting off. Write down the time.
2. **Create a new, empty project** at Supabase.
3. **Restore:** run [the restore program](12-restore.sh) with the encrypted copy and the private key (*, the database part). It refuses a project that is not empty. Everything it needs is inside the copy, also the four parts that the official command leaves out without a word ([chapter 9.3](../12-INFRASTRUCTURE.md)).
4. **Compare:** the program counts again and ends with "All control numbers are the same", or it shows each line that differs. Only a few rows may differ, from changes during the copy. Then look at the newest entry and run the permission test of the private annex. If only a few rows were deleted, copy them back into the old project now, delete the new one the same day, and stop here.
5. **Set by hand** what no copy contains: timers, stored secrets, sign-in settings, mail sender, keys. Copy the files back. Empty the waiting list for notices.
6. **Try it** with a test driver: register, sign in, upload a photo, post, accept.
7. **Switch over:** address and keys of the new project into Vercel, publish, watch the health address.
8. **Tell the drivers** which hours are missing, and ask them to check their jobs of the day. Repeat the deletions that drivers asked for since the copy. Write date, time needed and result into the table of chapter 7.
