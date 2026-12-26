# Incident plan: when data, accounts or people are in danger

*Belongs to [09-SECURITY-PRIVACY.md](../09-SECURITY-PRIVACY.md), chapter 9 (SEC-31). State: 24 December 2026. This is a proposal. Some switches named here exist only after the repairs. The plan is not legal advice, a lawyer must confirm chapters 3, 6 and 7 once.*

**Print this file.** Write the names and phone numbers of the four roles, the lawyer and the Commissioner by hand on the paper, not into this file. If only the app does not work and no data is in danger, take the [runbook](12-RUNBOOK.md).

## 1. Who does what

| Role | Who | Tasks |
|---|---|---|
| Lead | Founder | Decides the level, speaks with members, lawyer and authority. Nobody else gives information |
| Technology | Developer | Stops the leak, saves the evidence, repairs |
| Writer | Second person | Writes down every step with the time, answers the phone |
| Law | Lawyer | Says who must be told, and until when |

If you are alone: first stop, then write down, then call. Find a deputy for the lead and for the technology before the first real driver joins.

## 2. How serious is it?

The same three levels as in the [runbook, chapter 1](12-RUNBOOK.md).

| Level | Data, accounts and people |
|---|---|
| **Red**, at once, day and night | Somebody sees data of other people. A licence photo or passenger data is in wrong hands. A secret key is public. A stranger uses an administrator account. A person without a licence took jobs. A passenger or driver is in danger |
| **Orange**, the same day | The account of one driver was taken over. A false paper was found before the first job. A phone with an open session is lost. A mail went to a wrong person |
| **Yellow**, next working day | A failed attempt, an invented account, a false alarm |

## 3. The first hour

| Minute | What | Important |
|---|---|---|
| 0 to 10 | Write down: when noticed, by whom, what exactly. Take pictures of the screen | **From now on the 72 hours run.** Delete nothing |
| 10 to 20 | Stop it, with the smallest switch that works (chapter 4) | Agreed jobs stay readable, if the leak is not exactly there |
| 20 to 40 | Save the evidence (chapter 5) | The logs of the hosts disappear after one hour to seven days, depending on the plan |
| 40 to 60 | First estimate: whose data, which fields, how many people, since when, is it closed? Decide the level. Call the lawyer | Write "we do not know yet" where you do not know |

**The next three days**

| Until | What |
|---|---|
| Hour 24 | Which data, how many people, which risk? Ask the hosting companies for their logs |
| Hour 48 | Decide with the lawyer whether the Commissioner must be told (chapter 6). In doubt: report |
| Hour 72 | If a report is needed, it has arrived, even with gaps. The rest follows later |

**At once, if the risk for people is high,** for example licence photos or phone numbers of passengers in wrong hands: tell these people in plain words what they should do. Then the repair on the test copy, then the message "it is solved".

## 4. The smallest switch that works

| Situation | Switch | What the drivers notice |
|---|---|---|
| One account | Suspend it and end all its sessions | Nothing |
| One function | Switch it off in the settings table ([12, chapter 6](../12-INFRASTRUCTURE.md)) | The button is grey, with a sentence |
| One table shows too much | Take away the right to read it. One line in the database | One page stays empty |
| A new version is the cause | Go back to the version before ([12, chapter 6](../12-INFRASTRUCTURE.md)) | Nothing, after a few seconds |
| A key is public | New key, then delete the old one ([runbook, case 8](12-RUNBOOK.md)) | One minute without service |
| Everything is unclear | Registration, posting and accepting off. Message bar on | They still see their agreed jobs |
| The leak is in the agreed jobs | Close them too, and **phone the drivers of the next six hours** with the pick-up data | A call instead of the app |

A driver who cannot read the pick-up point leaves a passenger on the street. So the page with the agreed jobs is always the last thing to switch off.

**For the developer (Recommendation).** The new model has one function that answers "may this person work?". One extra line in it, read from the rules table, stops all posting and accepting at once. About one hour of work.

## 5. Evidence

- Logs of Vercel and Supabase for the time in question: download them, do not only look at them.
- The history of the jobs and the log of decisions, as a file.
- A copy of the database before the repair.
- The number of the version that was online.
- For every file: time, where from, who saved it. Put it into an encrypted folder outside the repository. Do not change the originals.

## 6. Who must be told?

The lawyer decides. This table only helps to start with the right question (**Needs legal advice**. The rule stands in articles 33 and 34 of the GDPR, the data protection law of the EU).

| What was seen or lost | Probable risk | Commissioner, 72 hours | The people |
|---|---|---|---|
| Things that members see anyway: display name, class, base area | Low | Rather no. Note it | No |
| Phone numbers or e-mail addresses of drivers | Fraud calls, unwanted contact | Rather yes | Recommended |
| Passenger with phone, address and time | High. It shows where somebody is, and when a house is empty | Yes | Yes, together with the job giver |
| Licence photos, tax number, birth date | High. Misuse of identity | Yes | Yes |
| Encrypted copy without its key | Low | Rather no. Note it | No |
| Data deleted, restored the same day | Low to medium | Ask | Only if a job was affected |

**The job giver must hear it too.** According to our proposal DROMOS stores passenger data on behalf of the driver or company who took the booking ([10, chapter 9](../10-COMPLIANCE.md)). By our reading this job giver must then be told without delay, because they have their own duty.

**What the authority wants to know:** what happened, which kinds of data, how many people and records about, who the contact is, what may follow, what was done. Report on time, even with gaps, and send the rest later. We did not see the form of the Commissioner. Look at it once before the app opens for all members.

## 7. Six cases, step by step

### A. Somebody sees data of other people

1. Level red. Switch off this page or table.
2. Find out since when. Which version, which change of a rule?
3. Count who could have seen it and who really did, as far as the logs show it.
4. Run the permission test on a copy. It finds neighbouring gaps.
5. Tell the people in plain words (chapter 8).

### B. An account was taken over

1. End all sessions, set the account to "suspended", call the driver on the known number.
2. Look: new phone number, new car, new listings, new messages since the strange sign-in?
3. Phone the partners of agreed jobs. Money, new meeting points and new phone numbers count only after a call.
4. New password, second factor offered, account opened again.
5. **Administrator account:** level red. Take away the role, then read the log of decisions of the last days line by line. Every approval of this time is checked again.

### C. A wrong person was approved, or a paper is false

1. Suspend at once, save the application and the decision.
2. List of all jobs of this person. Phone the job givers of the open ones.
3. Finished jobs: tell the job giver, and ask the lawyer whether the passenger, the insurance or the police must know.
4. Look for more accounts with the same car, phone or number.
5. Which of the eight steps of the [check](09-CHECKLISTS.md) did not catch it? Change this step.

### D. Danger for a person, or an accident

1. **Emergency call 112 first.** The app comes later.
2. Suspend if there is a real suspicion. Save the history of the job.
3. Give data to the police only against a written request, and note it. Exception: danger for life. Let the lawyer confirm this rule once.
4. Nobody writes about it in a group.

### E. A provider reports a break-in

1. Read which data and which time. Are we among those affected? Ask in writing.
2. Change all keys at this provider, end sessions if needed.
3. The 72 hours run for us from the moment we know it.

### F. Data was deleted or changed by mistake

1. Stop everything that writes.
2. Restore the copy **into a new project**, never over the present one, with messages switched off ([12, chapter 9](../12-INFRASTRUCTURE.md)).
3. Bring back only the missing rows. Repeat the deletions that were due since the copy.

## 8. Three messages for members

Never guess, never hide, never write "we take your security very seriously". Say what happened, what it means, what the person can do. The Greek was not read by a native speaker. Let one read it before it is needed. Dates, times and places are examples, square brackets are fields.

| Case | English | Greek |
|---|---|---|
| Data was visible | On 12 January 2027, from 09:10 to 10:40, a fault in DROMOS showed your phone number to other members. We closed it at 10:40. Your licence photos, messages and passenger data were not affected. Please be careful with calls from numbers you do not know, and never give a code on the phone. Questions: [address]. You may also complain to the Commissioner for Personal Data Protection. | Στις 12 Ιανουαρίου 2027, από τις 09:10 μέχρι τις 10:40, ένα σφάλμα στο DROMOS έδειξε τον αριθμό του τηλεφώνου σας σε άλλα μέλη. Το διορθώσαμε στις 10:40. Οι φωτογραφίες της άδειάς σας, τα μηνύματα και τα στοιχεία επιβατών δεν επηρεάστηκαν. Προσέξτε τις κλήσεις από άγνωστους αριθμούς και μη δίνετε ποτέ κωδικό από το τηλέφωνο. Ερωτήσεις: [διεύθυνση]. Μπορείτε επίσης να υποβάλετε παράπονο στο Γραφείο Επιτρόπου Προστασίας Δεδομένων Προσωπικού Χαρακτήρα. |
| Strange sign-in | Somebody signed in to your account from a new device on 12 January 2027 at 23:05. We have signed out all devices. If it was not you, open the app and press "Forgot password?". We never send a link that asks for your password. Your agreed jobs have not changed. | Στις 12 Ιανουαρίου 2027, ώρα 23:05, έγινε σύνδεση στον λογαριασμό σας από νέα συσκευή. Αποσυνδέσαμε όλες τις συσκευές. Αν δεν ήσασταν εσείς, ανοίξτε την εφαρμογή και πατήστε «Ξέχασα τον κωδικό». Δεν στέλνουμε ποτέ σύνδεσμο που ζητά τον κωδικό σας. Οι συμφωνημένες διαδρομές σας δεν άλλαξαν. |
| Passenger data, to the job giver | The details of your passenger for the trip on 12 January 2027, Paphos to Larnaca Airport, were visible to a wrong person from 09:10 to 10:40: name, phone number, pick-up point. The fault is closed. The passenger booked with you and should hear it from you. We help you with the text. Please call us today: [number]. | Τα στοιχεία του επιβάτη σας για τη διαδρομή στις 12 Ιανουαρίου 2027, Πάφος προς Αεροδρόμιο Λάρνακας, ήταν ορατά σε λάθος άτομο από τις 09:10 μέχρι τις 10:40: όνομα, τηλέφωνο, σημείο παραλαβής. Το σφάλμα διορθώθηκε. Ο επιβάτης έκλεισε με εσάς και πρέπει να το μάθει από εσάς. Θα σας βοηθήσουμε με το κείμενο. Παρακαλώ τηλεφωνήστε μας σήμερα: [αριθμός]. |

## 9. The list of incidents

Every case goes into one list, also the ones that are not reported. Keep it outside the repository. One line each:

number, noticed when and by whom, what happened, which data, how many people, from when until when, level, stopped at, told to the Commissioner (when, or why not), told to the people, cause, what we changed, closed on.

How to practise this plan once before the app opens for all members: [09, chapter 9](../09-SECURITY-PRIVACY.md).
