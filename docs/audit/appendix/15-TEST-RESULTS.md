# Test results: how well can software read a job message?

*Belongs to [15-AI-AUTOMATION.md](../15-AI-AUTOMATION.md), chapters 2, 3, 5 and 8. State: 24 December 2026, commit 4684151, tested in a local copy. Every message, name and booking is invented. No AI model was called, because no keys exist. "Present reader" is the list of rules in the product today. "New reader" is [15-reader.ts](15-reader.ts) with [15-places.ts](15-places.ts): a proof, tested only on invented messages, not part of the product.*

| Chapter | Use it for |
|---|---|
| 1. How the test was made | Judging how far to trust it |
| 2. All seven sets | Comparing the versions |
| 3. Each field, by language | Seeing where a reader fails |
| 4. The 24 messages of set F | Checking our most honest number yourself |
| 5. How sure are the shares? | Not reading too much into small numbers |
| 6. The 83 sentences of the second AI reviewer | Ready-made tests for any reader, bot or model |
| 7. Mixed messages | What a test by a script can and cannot show |
| 8. Names and phone numbers | Why the text is read in the phone |
| 9. What 1,000 messages cost | Choosing a model, if the gate ever opens |
| 10. Assumptions behind time and money | Replacing them with your own numbers |

## 1. How the test was made

- The right answers were written by hand and sealed with a checksum (a number that changes when a file changes) before each first run.
- Every message counts as sent on **Tuesday 12 January 2027 at 10:00, Cyprus time**, unless another time is given.
- Each field is **right**, **missing** (the app can ask) or **wrong** (the reader states something false, or something that the text does not say).
- "Everything right" leaves out whose money it is, because the app always asks for that.
- The present reader knows only the five districts. So its places count as right when the district is right.
- Set A was used to write the rules. For all other sets the first run counts. After sets D and E the rules were repaired: **version 2**. Set F was written in the same working step, and nothing was changed after its run.
- Set R and the 83 sentences of chapter 6 come from a second AI reviewer, who then repaired the rules: **version 3**. So version 3 has no honest number yet.
- Printed here are the 24 messages of set F (chapter 4) and the 83 sentences (chapter 6). The other messages are not part of this folder.

## 2. All seven sets

The three numbers in a cell: jobs with route, day and time right / jobs with everything right / jobs with at least one wrong value.

| Set | What it is | Messages, jobs | New reader, first run | Present reader | No job, but read as a job: new, present |
|---|---|---|---|---|---|
| A | Short messages in four languages | 48, 40 | Version 1: 40/40/0 | 4/0/7 | 0 of 8, 2 of 8 |
| B | 24 more, written before the rules | 24, 19 | Version 1: 19/19/0 | 1/0/1 | 0 of 5, 2 of 5 |
| C | Long booking messages | 8, 8 | Version 1: 7/7/1 | 0/0/2 | None in this set |
| D | Written to break the reader | 24, 20 | Version 1: 10/2/4 | 2/0/1 | 1 of 4, 1 of 4 |
| E | Sentences of others: tests and manual in your repository, two other parts of this audit | 35, 33 | Version 1: 16/14/1 | 22/21/3 | 0 of 2, 0 of 2 |
| **F** | **Fresh messages, our most honest number** | 24, 20 | **Version 2: 14/9/4** | 2/0/2 | 0 of 4, 0 of 4 |
| R | Fresh messages of the second AI reviewer | 12, 9 | Version 2: 9/5/1 | 0/0/1 | 1 of 3, 1 of 3 |

- **Set B says little.** 83 percent of its words were already in the word lists.
- **Set E is kind to the present reader.** 18 of its 35 sentences are its own test cases. In two sentences ("tomorrow at 6", "tomorrow at 7") the source guesses morning. If guesses do not count, the present reader has 20 and 19 jobs right, version 1 has 18 and 16.
- **One fault caused 14 of the 19 misses of version 1 in set E:** a euro sign directly after the time. It hit "Λάρνακα → Λεμεσός 18:30 €25", the most typical sentence of the product. Version 2 reads it (6.7). This shows why other people must write the test.
- **Set F** with the question whose money it is: 7 of 20 instead of 9.
- **Set R:** one sealed answer was itself wrong (a holiday resort that the place list knows under another name) and was corrected. As sealed, the new reader has 8/4/2.

**Version 3 on the same sets** shows only that nothing got worse, because the texts were known: A 40/40/0, B 19/19/0, C 8/8/0, D 18/15/1, E 31/29/0, F 14/9/4, R (as sealed) 8/4/2. No text without a job is read as a job any more.

## 3. Each field, by language

Right/missing/wrong. "Stated in" is the number of messages that contain this fact.

### 3.1 Present reader, set A (48 messages)

| Field | Stated in | Greek | Greeklish | English | Russian | All |
|---|---|---|---|---|---|---|
| Job or no job | 48 | 2/9/1 | 4/8/0 | 10/1/1 | 2/10/0 | **18/28/2** |
| From and to | 40 | 1/9/0 | 2/8/0 | 8/1/1 | 0/10/0 | **11/28/1** |
| Day | 34 | 0/7/1 | 0/7/1 | 4/2/3 | 0/9/0 | **4/25/5** |
| Time | 40 | 1/9/0 | 2/8/0 | 6/2/2 | 0/10/0 | **9/29/2** |
| Kind of job | 33 | 0/8/0 | 0/8/0 | 0/9/0 | 0/8/0 | **0/33/0** |
| People or seats | 24 | 0/6/0 | 0/5/0 | 0/7/0 | 0/6/0 | **0/24/0** |
| Suitcases | 7 | 0/2/0 | 0/1/0 | 0/2/0 | 0/2/0 | **0/7/0** |
| Child seat | 4 | 0/1/0 | 0/1/0 | 0/1/0 | 0/1/0 | **0/4/0** |
| Flight number | 8 | 0/2/0 | 0/2/0 | 0/2/0 | 0/2/0 | **0/8/0** |
| Sum of money | 16 | 1/3/0 | 0/4/0 | 1/3/0 | 0/4/0 | **2/14/0** |
| Whose money it is | 3 | 0/1/0 | 0/1/0 | 0/0/0 | 0/1/0 | **0/3/0** |
| Second trip noticed | 2 | 0/1/0 | 0/0/0 | 0/0/0 | 0/1/0 | **0/2/0** |

What the message bot would answer to the 40 jobs: 28 times "I did not understand". 9 times it asks for the price and once for the time, and forgets the rest. 2 times it goes on to the question "YES or NO".

### 3.2 Present reader, set F (24 messages)

| Field | Stated in | Greek | Greeklish | English | Russian | All |
|---|---|---|---|---|---|---|
| Job or no job | 24 | 1/5/0 | 2/4/0 | 4/2/0 | 1/5/0 | **8/16/0** |
| From and to | 20 | 0/5/0 | 1/4/0 | 3/2/0 | 0/5/0 | **4/16/0** |
| Day | 19 | 0/5/0 | 1/4/0 | 1/2/2 | 0/4/0 | **2/15/2** |
| Time | 19 | 0/5/0 | 1/4/0 | 3/2/0 | 0/4/0 | **4/15/0** |
| Kind of job | 20 | 0/5/0 | 0/5/0 | 0/5/0 | 0/5/0 | **0/20/0** |
| People or seats | 14 | 0/3/0 | 0/4/0 | 0/4/0 | 0/3/0 | **0/14/0** |
| Suitcases | 4 | 0/1/0 | 0/1/0 | 0/1/0 | 0/1/0 | **0/4/0** |
| Child seat | 1 | 0/0/0 | 0/0/0 | 0/0/0 | 0/1/0 | **0/1/0** |
| Flight number | 3 | 0/0/0 | 0/1/0 | 0/1/0 | 0/1/0 | **0/3/0** |
| Sum of money | 6 | 0/2/0 | 0/1/0 | 0/1/0 | 0/2/0 | **0/6/0** |
| Whose money it is | 5 | 0/2/0 | 0/1/0 | 0/1/0 | 0/1/0 | **0/5/0** |
| Second trip noticed | 1 | 0/0/0 | 0/0/0 | 0/1/0 | 0/0/0 | **0/1/0** |

### 3.3 New reader, version 2, set F, first and only run

| Field | Stated in | Greek | Greeklish | English | Russian | All |
|---|---|---|---|---|---|---|
| Job or no job | 24 | 6/0/0 | 6/0/0 | 6/0/0 | 6/0/0 | **24/0/0** |
| From and to | 20 | 3/1/1 | 5/0/0 | 4/1/0 | 3/1/1 | **15/3/2** |
| Day | 19 | 3/2/0 | 5/0/0 | 5/0/0 | 3/1/0 | **16/3/0** |
| Time | 19 | 3/1/1 | 5/0/0 | 4/1/0 | 3/0/1 | **15/2/2** |
| Kind of job | 20 | 5/0/0 | 4/1/0 | 5/0/0 | 4/0/1 | **18/1/1** |
| People or seats | 14 | 3/0/0 | 3/1/0 | 2/2/0 | 2/0/1 | **10/3/1** |
| Suitcases | 4 | 1/0/0 | 1/0/0 | 1/0/0 | 1/0/0 | **4/0/0** |
| Child seat | 1 | 0/0/0 | 0/0/0 | 0/0/0 | 1/0/0 | **1/0/0** |
| Flight number | 3 | 0/0/0 | 0/1/0 | 1/0/0 | 1/0/0 | **2/1/0** |
| Sum of money | 6 | 1/1/0 | 1/0/0 | 0/1/0 | 1/1/0 | **3/3/0** |
| Whose money it is | 5 | 0/2/0 | 0/1/0 | 0/1/0 | 0/1/0 | **0/5/0** |
| Second trip noticed | 1 | 0/0/0 | 0/0/0 | 0/1/0 | 0/0/0 | **0/1/0** |

Of the 6 wrong values 2 were marked "please check". 4 looked certain.

### 3.4 More sentences that the present reader reads wrongly with full certainty (1.0)

| The driver writes | The reader states |
|---|---|
| Λάρνακα Λεμεσός μεθαύριο 18:30 €35 (the day after tomorrow) | Tomorrow |
| larnaka limassol avrio stis 3 to apogevma 35€ (3 in the afternoon) | 03:00 at night |
| Larnaca Limassol 03.01 15:30 €35 | Today, 03:01 |
| Larnaca Limassol tomorrow 18:30 EUR 35 | Price 30 |
| Larnaca Limassol €12.50 tomorrow | 12:50, a time that nobody wrote |

## 4. The 24 messages of set F and what version 2 did

These texts are known now, so they are no test any more. Use them as examples that must not get worse.

| Message | Version 2 |
|---|---|
| Πύλα για αεροδρόμιο Λάρνακας σε δύο ώρες, 2 άτομα με καροτσάκι | Missing: start (Pyla is not on the list), day and time ("in two hours") |
| Έχω πελάτη την ερχόμενη Δευτέρα 7:45 το πρωί Στρόβολος - αεροδρόμιο Πάφου, 120€ με ταξίμετρο | Everything right, asks whose 120 euros |
| Μόλις άφησα Πρωταρά, πάω σπίτι Λεμεσό με άδειο αμάξι, φεύγω σε 10 λεπτά | Everything right |
| Καλημέρα σε όλους, καλή εβδομάδα και καλές δουλειές! | No job, right |
| Ποιος μπορεί απόψε 11:30 από Λεμεσό μαρίνα στην Έγκωμη; 4 άτομα, πληρωμένο, σου δίνω 70 | **Wrong and looking certain:** Limassol instead of Limassol Marina, 11:30 instead of 23:30. Missing: the sum. Version 3 reads 23:30 |
| Δεκαπέντε Ιανουαρίου, ώρα οκτώ το βράδυ, από Λάρνακα μέχρι Πλάτρες, τρία άτομα, έξι βαλίτσες | Missing: day (the date in words) |
| kalimera exo 2 atoma apo four seasons lemeso gia lca avrio 1 to mesimeri | Everything right |
| eimai pafo tora k pao lefkosia adios, pernaei kanis? | Everything right |
| doulia gia savato 9 proi, larnaka poli - germasogia, 3 pax, 2 valitses, 48 evro o pelatis | Everything right, asks whose 48 euros |
| pios ine elefteros avrio? xriazome van 7 theseon pafo aerodromio - polis 14:20 | Missing: 7 seats, kind of job |
| xalase to amaksi mou! 17:15 simera lca - paralimni 4 atoma ba 2676 pios boris? | Missing: flight number in small letters |
| exei kanis to tilefono tou sinergiou stin lemeso? | No job, right |
| Returning empty from Troodos to Nicosia about 4.30pm today, can take 4 | Missing: 4 seats |
| Transfer 22 Jan, EK 107 lands 13:35 LCA, pax 2+1 infant, going Protaras, fare is paid, you get 75 | Missing: people, the sum. Asks for the pick-up time |
| Looking for anything out of Paphos towards Limassol or Larnaca after 6pm tonight | Everything right |
| Can't do Monday 5am Ayia Napa to Paphos airport, 2 people 2 bags, please take it | Everything right |
| Does anyone know if the taxi rank at Paphos airport moved? | No job, right |
| 3 pax Limassol port (cruise) to Kourion and back, Thurs 10 to 14h | Missing: destination (Kourion is not on the list), time, the way back |
| Через два дня в 9:15 утра из Пейи в аэропорт Пафоса, двое взрослых и ребёнок | **Wrong and looking certain:** 2 people instead of 3. Wrong, marked "please check": 14:00. Missing: start, day |
| еду пустой Никосия-Лимассол, выезжаю в полседьмого вечера | Everything right, asks for the day |
| Есть клиент: 17.01, 23:50 прилет SU 2072 в Ларнаку, везти в Лимассол, 4 человека, 4 чемодана, клиент платит 75 | Wrong, marked "please check": the town of Larnaca instead of the airport. Missing: the sum |
| Кто завтра утром из Лимассола в Ларнаку? Машина не заводится, рейс у клиентов в 11, забрать в 7:30 | **Wrong and looking certain:** a normal job instead of a call for cover |
| Сдаю квартиру в Лимассоле, 2 спальни, 900 евро | No job, right |
| Нужен трансфер в субботу утром Айя-Напа - Платрес, 6 чел + детское кресло, цена 140 евро (in the test with a long dash) | Everything right, asks for the time and whose 140 euros |

## 5. How sure are the shares?

With so few messages the true share can differ much. The last column shows where it probably lies (95 percent, Wilson method, **Calculation**).

| What | Count | Share | Probably between |
|---|---|---|---|
| Present reader, set A: job understood at all | 12 of 40 | 30% | 18% and 45% |
| Present reader, set A: understood, but route, day or time wrong | 7 of 12 | 58% | 32% and 81% |
| Present reader, set A: route, day and time right | 4 of 40 | 10% | 4% and 23% |
| Present reader, set F: job understood at all | 4 of 20 | 20% | 8% and 42% |
| Present reader, set F: route, day and time right | 2 of 20 | 10% | 3% and 30% |
| Version 1, set B: everything right | 19 of 19 | 100% | 83% and 100% |
| Version 1, set D: route, day and time right | 10 of 20 | 50% | 30% and 70% |
| Version 1, set D: everything right | 2 of 20 | 10% | 3% and 30% |
| Version 1, set E: everything right | 14 of 33 | 42% | 27% and 59% |
| **Version 2, set F: route, day and time right** | 14 of 20 | 70% | 48% and 85% |
| **Version 2, set F: everything right** | 9 of 20 | 45% | 26% and 66% |
| **Version 2, set F: at least one wrong value** | 4 of 20 | 20% | 8% and 42% |

This holds only for messages like these invented ones. Nobody knows yet how drivers and companies in Cyprus really write.

## 6. The 83 sentences of the second AI reviewer

Short sentences aimed at the mistakes that cost most. "Handled" means: the reader does what the column "Wanted" says. It gives the right value, or a mark or a question where a sentence can mean two things. In the first seven groups together (59 sentences) version 2 handled 19 and version 3 handles 58. The last group was written after the repair by the same person, so it is no fair test. Nobody measured how often drivers write like this.

The column "Version 2" shows "ok" or the mistake. Version 3 handles all sentences except one, which is marked.

### 6.1 Part of the day before the time: 14 sentences, version 2 handled 0, version 3 14

| Sentence | Wanted | Version 2 |
|---|---|---|
| Λευκωσία Λάρνακα απόψε 11:30, 2 άτομα | 23:30 | 11:30 |
| tonight 9:15 Nicosia to Larnaca airport 3 pax | 21:15 | 09:15 |
| сегодня вечером в 8:30 Пафос - Лимассол 2 чел | 20:30 | 08:30 |
| αύριο απόγευμα 5:30 Πάφο Λεμεσό 3 άτομα | 17:30 | 05:30 |
| αύριο το απόγευμα 3:30 Λεμεσό - αεροδρόμιο Λάρνακας 2 άτομα | 15:30 | 03:30 |
| αύριο απόγευμα στις 3:30 Λεμεσό - αεροδρόμιο Λάρνακας 2 άτομα | 15:30 | 03:30 |
| avrio apogevma 5:30 pafo lemeso 3 atoma | 17:30 | 05:30 |
| avrio vradi 9:15 pafo lemeso 3 atoma | 21:15 | 09:15 |
| tomorrow afternoon 3:30 Limassol to Larnaca airport 2 pax | 15:30 | 03:30 |
| tomorrow evening at 7:45 Limassol to Larnaca airport 2 pax | 19:45 | 07:45 |
| завтра днём в 3:30 Лимассол - аэропорт Ларнаки, 2 чел | 15:30 | 03:30 |
| завтра вечером 9:15 Лимассол - Пафос 2 чел | 21:15 | 09:15 |
| απόψε 9.30 Λευκωσία Λάρνακα 2 άτομα | 21:30 | 09:30 |
| αύριο το βράδυ 10:00 Λευκωσία Λάρνακα 2 άτομα | 22:00 | 10:00 |

### 6.2 No part of the day: 5 sentences, version 2 handled 1, version 3 5

| Sentence | Wanted | Version 2 |
|---|---|---|
| Λεμεσό - αεροδρόμιο Λάρνακας αύριο 3:30, 2 άτομα | ask: morning or evening? | 03:30, no question |
| Paphos to Larnaca airport tomorrow 3:30, 2 pax | ask: morning or evening? | 03:30, no question |
| avrio 3:30 lemeso aerodromio larnakas 2 atoma | ask: morning or evening? | 03:30, no question |
| завтра в 3:30 Лимассол - аэропорт Ларнаки, 2 чел | ask: morning or evening? | 03:30, no question |
| αύριο στις 3 Λεμεσό - αεροδρόμιο Λάρνακας 2 άτομα | ask: morning or evening? | ok |

### 6.3 Other ways to write a time: 7 sentences, version 2 handled 7, version 3 7

| Sentence | Wanted | Version 2 |
|---|---|---|
| αύριο 3:30 το απόγευμα Λεμεσό - αεροδρόμιο Λάρνακας 2 άτομα | 15:30 | ok |
| αύριο απόγευμα στις 3 Λεμεσό - αεροδρόμιο Λάρνακας 2 άτομα | 15:00 | ok |
| tonight at 9 Limassol to Larnaca airport 2 pax | 21:00 | ok |
| tonight 11:30 pm Limassol to Larnaca airport 2 pax | 23:30 | ok |
| απόψε στις 9 Λευκωσία Λάρνακα 2 άτομα | 21:00 | ok |
| αύριο 15:30 Λεμεσό Πάφο 2 άτομα | 15:30 | ok |
| αύριο 03:30 Λεμεσό - αεροδρόμιο Λάρνακας 2 άτομα | 03:30 | ok |

### 6.4 Cancellation: 11 sentences, version 2 handled 3, version 3 11

| Sentence | Wanted | Version 2 |
|---|---|---|
| akirothike to avriano larnaka pafo ton 6, efxaristo olous | no job, or ask | a job, no warning |
| akyrothike to avriano larnaka pafo | no job, or ask | a job, no warning |
| ακυρώθηκε το αυριανό Λάρνακα Πάφο | no job, or ask | a job, no warning |
| Ακυρώθηκε το αυριανό Λάρνακα Πάφο 18:00, 3 άτομα | no job, or ask | a job, no warning |
| Cancelled: Larnaca Paphos tomorrow 15:30, 3 pax | no job, or ask | ok |
| Larnaca Paphos tomorrow 15:30, 3 pax, cancelled sorry | no job, or ask | a job, no warning |
| please cancel my job tomorrow 06:00 Limassol to Larnaca airport 2 pax | no job, or ask | ok |
| Отмена: завтра 06:00 Лимассол - аэропорт Ларнаки, 2 чел | no job, or ask | ok |
| завтра 06:00 Лимассол - аэропорт Ларнаки отменяется | no job, or ask | a job, no warning |
| To avriano 06:00 Lemeso - LCA akyro | no job, or ask | a job, no warning |
| το αυριανό 06:00 Λεμεσό - LCA άκυρο | no job, or ask | a job, no warning |

### 6.5 Day: 9 sentences, version 2 handled 2, version 3 9

| Sentence | Wanted | Version 2 |
|---|---|---|
| Λάρνακα Λεμεσό αύριο 09:00, 2 άτομα | ask: 13 or 14 January? (sent 13 January, 00:30) | 14 January, no question |
| Larnaca to Paphos tomorrow 09:00, 2 pax | ask: 13 or 14 January? (sent 13 January, 00:30) | 14 January, no question |
| Λάρνακα Λεμεσό σήμερα 00:30, 2 άτομα | ask: this coming night? (sent 12 January, 23:50) | 12 January, no question |
| LCA to Limassol tonight 1:15, 3 pax | ask: this coming night? (sent 12 January, 23:50) | 12 January, no question |
| Larnaca to Limassol today 08:30, 2 pax | ask: this time has passed | 12 January, no question |
| Τρίτη 18:30 Λάρνακα Λεμεσό 2 άτομα | ask: today or in a week? | ok |
| next Friday 18:30 Larnaca to Limassol 2 pax | ask: 15 or 22 January? | 15 January, no question |
| Λάρνακα Πάφο αύριο 12:30 το βράδυ 2 άτομα | ask: which night? | 13 January, 00:30, no question |
| 11/1 18:30 Larnaca to Limassol 2 pax | ask: that was yesterday | ok |

### 6.6 Airport or town: 5 sentences, version 2 handled 2, version 3 4

| Sentence | Wanted | Version 2 |
|---|---|---|
| Paphos 14:20 tomorrow, BA2674, to Coral Bay, 2 pax | ask: town or airport? | the town of Paphos, no question |
| Пафос рейс FR 2947 завтра 14:20 до Лимассола, 2 чел | ask: town or airport? | the town of Paphos, no question |
| Pick up from Paphos airport, not Larnaca, tomorrow 16:00 to Limassol, 2 pax | Paphos Airport | ok |
| Flight moved to Larnaca: tomorrow 06:00 Limassol to Paphos airport 2 pax becomes Larnaca airport | Larnaca Airport, or ask | the town of Larnaca. **Version 3 the same** |
| Λεμεσό - αεροδρόμιο αύριο 06:00, 2 άτομα | ask: which airport? | ok |

### 6.7 Money: 8 sentences, version 2 handled 4, version 3 8

| Sentence | Wanted | Version 2 |
|---|---|---|
| Larnaca Paphos tomorrow 15:00 2 pax, fare 110, you give me 20 | mark the sum, or ask | ok |
| Λάρνακα Πάφο αύριο 15:00 2 άτομα, 110 ο πελάτης, 20 σε μένα | no sum, mark it, or ask | ok |
| Larnaca Paphos tomorrow 18:30, fare 105€, 20€ for me | name both sums and ask | only 20 |
| Larnaca Limassol tomorrow 15:00 2 pax 1.200 euro | 1200, never 200 | 200 |
| Larnaca Limassol tomorrow 18:30, 12.50€ | 12.5 | 50 |
| Λάρνακα Λεμεσό αύριο 18:30, 35,50 ευρώ | 35.5 | 50 |
| Λάρνακα → Λεμεσός 18:30 €25 | 25 | ok |
| EUR 62.00 paid, Larnaca Limassol tomorrow 18:30 | 62 | ok |

### 6.8 Written after the repair, mixed: 24 sentences, version 2 handled 4, version 3 24

| Sentence | Wanted | Version 2 |
|---|---|---|
| Πάφο Λάρνακα μεθαύριο το βράδυ 8:45, 2 άτομα | 20:45 | 08:45 |
| την Πέμπτη πρωί 6:15 από Λεμεσό για το αεροδρόμιο Πάφου, 4 άτομα | 06:15 | ok |
| Παρασκευή 7:20 Λεμεσό για Λευκωσία 3 άτομα | ask: morning or evening? | 07:20, no question |
| paraskevi mesimeri 1:30 apo larnaka gia protara 5 atoma | 13:30 | 01:30 |
| kyriaki 4:10 lemeso gia pafo 2 atoma | ask: morning or evening? | 04:10, no question |
| Friday evening 10:40 Paphos airport to Limassol, 3 pax | 22:40 | 10:40 |
| Sat 9:05 Nicosia to Ayia Napa 2 pax | ask: morning or evening? | 09:05, no question |
| Sat 09:05 Nicosia to Ayia Napa 2 pax | 09:05 | ok |
| в четверг утром 7:50 из Лимассола в аэропорт Пафоса, 2 чел | 07:50 | ok |
| в субботу 6:30 Ларнака Никосия 4 чел | ask: morning or evening? | 06:30, no question |
| Ακυρώνεται η μεταφορά αύριο 14:00 Λάρνακα Λεμεσό | no job, or ask | a job, no warning |
| η δουλειά αύριο 14:00 Λάρνακα Λεμεσό 2 άτομα ακυρώθηκε δυστυχώς | no job, or ask | a job, no warning |
| i doulia avrio 14:00 larnaka lemeso akyrothike | no job, or ask | a job, no warning |
| The 16:30 Larnaca to Paphos tomorrow has been cancelled | no job, or ask | a job, no warning |
| Поездка завтра 14:00 Ларнака Лимассол отменилась | no job, or ask | a job, no warning |
| My job was cancelled, car is free now in Larnaca, going to Paphos, 6 seats | a job, but ask | no job |
| LCA to Protaras tomorrow 13:00, 4 pax, free cancellation until tonight | a job, but ask | a job, no question |
| σε 40 λεπτά Λεμεσό για Λάρνακα 2 άτομα | 13 January 00:20 (sent 12 January, 23:40) | 12 January, 00:20 |
| αύριο 10:00 Λεμεσό για Λάρνακα 2 άτομα | ask: which day? (sent 13 January, 01:20) | 14 January, no question |
| завтра в 11:00 Пафос Ларнака 2 чел | ask: which day? (sent 13 January, 01:20) | 14 January, no question |
| Larnaca 15:55, A3 904, to Limassol tomorrow 3 pax | ask: town or airport? | the town of Larnaca, no question |
| LCA 15:55, A3 904, to Limassol tomorrow 3 pax | no question about the airport | ok |
| Λάρνακα Πάφο αύριο 15:00, 2 άτομα, 105 ευρώ ο πελάτης, 20 ευρώ σε μένα | name both sums and ask | only 20 |
| Limassol Paphos airport tomorrow 16:00 2 pax 47,50 euro | 47.5 | 50 |

## 7. Mixed messages

A script mixes places, days, times, people, suitcases, sums and flight numbers in a random order, 1,000 messages in each of the four languages. The right answer is known, because the script put the parts together.

| Version | Run | Read completely | At least one wrong value | Of these looking certain |
|---|---|---|---|---|
| 1 | First | 3,880 of 4,000 | 51 | 15 |
| 3 | First | 3,994 of 4,000 | 0 | 0 |
| 3 | Second | 3,989 of 4,000 | 3 | 0 |
| 3 | Third | 3,986 of 4,000 | 2 | 0 |
| 3 | Fourth | 3,983 of 4,000 | 3 | 0 |

Version 3 together: 15,952 of 16,000 complete, 8 with a wrong value. This shows only that the rules do not disturb each other. The parts were known to the rules, so it says nothing about real messages.

## 8. Can rules remove names and phone numbers?

The rules were repaired once with these same texts, so real texts will give worse results.

| Test | Phone numbers, e-mail addresses | Names |
|---|---|---|
| 8 booking messages with 19 personal details | All removed | 1 stayed |
| 10 lines with a name in the middle of a sentence | All 7 removed | **6 of 10 stayed** |
| The same 10 lines, stricter rule: every unknown word with a capital letter goes | All 7 removed | 3 of 10 stayed. But then only 3 of the 8 bookings are read completely |

The repaired reader reads all 8 bookings completely, with or without the simple rule. In this small test removing names cost no accuracy. But it is not reliable.

## 9. What 1,000 messages cost

**Assumption, not measured:** 1,150 tokens read and 150 written for one message (a token is a piece of a word). Models that "think" before they answer: 1,495 and 500, because newer models count about 30 percent more tokens for the same text. Prices are **Reported**: [PRC-261 to PRC-269](https://vercel.com/ai-gateway/models) and the [price page of the maker of the model in the code](https://platform.claude.com/docs/en/about-claude/pricing), reference of 10 December 2026. 1 US dollar = 0.9365 euros. The euros are a **Calculation**.

| Class | Dollars for a million tokens, read / written | Euros for 1,000 messages | If it thinks first | Use in Dromos |
|---|---|---|---|---|
| Small | 0.10 / 0.40 to 0.30 / 2.50 | 0.16 to 0.67 | 0.33 to 1.59 | Second step for unclear texts |
| Model in the code today | 1 / 5 | 1.78 | Not used by the code | None. Per token it costs at least ten times as much as the cheapest small one |
| Medium | 0.75 / 3.75 to 2 / 10 | 1.33 to 3.56 | 2.81 to 7.48 | Pictures of vouchers, support assistant |
| Large | 4 / 20 | 7.12 | 14.97 | No task found |

Speech, 1,000 notes of 20 seconds: 1.87 euros with the model in the code ([PRC-254](https://vercel.com/ai-gateway/models)), 1.40 with its replacement ([PRC-255](https://vercel.com/ai-gateway/models)), 0.53 with the cheapest one found ([PRC-260](https://vercel.com/ai-gateway/models)). A complete voice note, speech and text together, costs 3.65 euros for 1,000 with the models in the code and 1.78 with newer ones. Processing in the EU costs about 10 percent more for several models. Count real Greek texts before you budget.

## 10. Assumptions behind time and money

All **Assumptions**. Replace them with your own numbers after the first weeks.

| What | Value |
|---|---|
| Listings a month at 50 / 250 / 1,000 active drivers | 200 / 2,000 / 12,000 |
| Of these pasted or typed as text | 20 / 200 / 2,400 |
| Of these too hard for the rules and sent to a model | 55 percent: 11 / 110 / 1,320 |
| Voice notes, if every fifth listing is spoken, 20 seconds each | 40 / 400 / 2,400 |
| One tap | 1.0 to 1.5 seconds |
| One character typed | 1.5 to 2.5 in a second |
| New form with buttons | 13 to 17 taps, 5 to 7 characters: 21 to 42 seconds |
| Pasting and checking | 10 to 13 taps: 17 to 32 seconds |
| With name and phone number of the passenger | Form 31 to 59 seconds, pasting 17 to 42 |
| Another job on a saved route | 4 taps, 7 to 12 seconds |
| Worth of an hour | 10 euros for a driver, 12 for a helper, 60 for a developer |
| Time saved by a model on a hard text | 10 seconds |
| Questions to support | 3 minutes for each driver and month, an assistant answers half |

- **Pasting, 300 jobs a month:** saves 0.6 to 1.3 hours a month for all users together (**Calculation**).
- **Small model:** at 250 active drivers it saves 18 minutes a month, 3 euros. At 1,000 drivers 220 minutes, 37 euros. Its 960 to 1,560 euros come back after 314 to 511 months, or after 26 to 43 months (**Calculation**).
- **Own voice service:** 0.07 / 0.71 / 4.27 euros a month with newer models, 0.15 / 1.46 / 8.77 with the models in the code. Recordings with consent take 6 to 10 of your own hours.
- **Support assistant:** saves 72 euros a month at 250 active drivers and 290 at 1,000.
- **How sure is a zero?** 0 wrong values in 60 messages means at most 4.9 percent in general, in 120 at most 2.5, in 300 at most 1.0 (**Calculation**).
