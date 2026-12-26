# DROMOS audit, 24 December 2026

**Start here.** [MASTER-AUDIT-REPORT.md](MASTER-AUDIT-REPORT.md) contains everything that matters. When you have only five minutes, read [01-EXECUTIVE-SUMMARY.md](01-EXECUTIVE-SUMMARY.md).

Nothing was changed in the app, on the live site, in the live database or on GitHub. This folder is the only addition.

## If you are the founder

| Question | File |
|---|---|
| Where do we stand, and what comes first? | [01-EXECUTIVE-SUMMARY.md](01-EXECUTIVE-SUMMARY.md) |
| How does the business work, and what are the rules between drivers? | [02-BUSINESS-MODEL.md](02-BUSINESS-MODEL.md) |
| What do drivers and companies sign, and what do I ask them first? | [appendix/02-HOUSE-RULES.md](appendix/02-HOUSE-RULES.md), [appendix/02-TEST-PLAN.md](appendix/02-TEST-PLAN.md) |
| Who else does this, and how big is the market? | [03-COMPETITOR-ANALYSIS.md](03-COMPETITOR-ANALYSIS.md) |
| Is it legal? What do I ask the lawyer? | [10-COMPLIANCE.md](10-COMPLIANCE.md) |
| What may it cost, and when may I charge? | [13-MONETIZATION.md](13-MONETIZATION.md), [18-FINANCIAL-PROJECTIONS.md](18-FINANCIAL-PROJECTIONS.md) |
| How do I win drivers and companies? | [14-GROWTH-STRATEGY.md](14-GROWTH-STRATEGY.md), what to say and write: [appendix/14-SCRIPTS-AND-MESSAGES.md](appendix/14-SCRIPTS-AND-MESSAGES.md) |
| What do I do in which week, and how many hours do I need? | [14-GROWTH-STRATEGY.md](14-GROWTH-STRATEGY.md), chapters 8.1 and 8.2. January alone needs 26 to 38 hours of your time a week |
| What do I decide next? | [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md), the twelve decisions in chapter 11 of [17-DEVELOPMENT-ROADMAP.md](17-DEVELOPMENT-ROADMAP.md), [20-LAUNCH-CHECKLIST.md](20-LAUNCH-CHECKLIST.md) |
| Which words must drivers check, and how do I test the app with five drivers? | [appendix/05-WORD-LIST.md](appendix/05-WORD-LIST.md), [appendix/05-DRIVER-TEST.md](appendix/05-DRIVER-TEST.md) |
| What do I do when something goes wrong? Print both files | [appendix/09-INCIDENT-PLAN.md](appendix/09-INCIDENT-PLAN.md), [appendix/12-RUNBOOK.md](appendix/12-RUNBOOK.md) |

## If you are the developer

| Question | File |
|---|---|
| Which work, in which order, with which proof? | [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md), [17-DEVELOPMENT-ROADMAP.md](17-DEVELOPMENT-ROADMAP.md), [PRIORITIZED-TASKS.csv](PRIORITIZED-TASKS.csv) |
| What is wrong, with file and line? | [FINDINGS-REGISTER.md](FINDINGS-REGISTER.md), for a spreadsheet [appendix/findings.csv](appendix/findings.csv) |
| Which functions exist, and do they work? | [04-FEATURE-INVENTORY.md](04-FEATURE-INVENTORY.md) |
| How should the screens look? | [05-UI-UX-AUDIT.md](05-UI-UX-AUDIT.md), pictures in [assets](assets) |
| Browser code, server code, database | [06-FRONTEND-AUDIT.md](06-FRONTEND-AUDIT.md), [07-BACKEND-AUDIT.md](07-BACKEND-AUDIT.md), [08-DATABASE-AUDIT.md](08-DATABASE-AUDIT.md) |
| Planned model for jobs, messages, matching and figures, tested in a copy | the files in [appendix](appendix) whose names start with `07-` |
| Security, speed, hosting, tests | [09-SECURITY-PRIVACY.md](09-SECURITY-PRIVACY.md), [11-PERFORMANCE.md](11-PERFORMANCE.md), [12-INFRASTRUCTURE.md](12-INFRASTRUCTURE.md), [16-TESTING-PLAN.md](16-TESTING-PLAN.md) |
| What about AI? | [15-AI-AUTOMATION.md](15-AI-AUTOMATION.md) |
| Which ideas are needed, and which are not? | [19-FEATURE-BACKLOG.md](19-FEATURE-BACKLOG.md) |

## Good to know

- **Who did this.** An AI assistant wrote this audit. Independent AI reviewers repeated the tests and tried to refute the findings. No lawyer, accountant, driver or human developer has checked it yet. Let one of them look before you sign, pay a larger sum or change access rules.
- **Numbers.** Findings are called BE-01, SEC-04, LEG-02 and so on. Work packages are called DR-001 to DR-107. Each finding is closed by exactly one package.
- **Import.** `PRIORITIZED-TASKS.csv` has one line per package and can be imported into Jira or, with the script [appendix/import-github-issues.py](appendix/import-github-issues.py), into GitHub Issues. Without `--create` the script only shows what it would do. Its first lines also say how the priorities are translated in Jira. Nothing was published there. The dates in the list belong to the full order. In the small order the packages that wait for gate 3 get later dates. There is no trial version then. For the packages that wait, read "App trial with known drivers" in the column "Needed Before" as "App open for all members". DR-002, DR-004 to DR-011 and DR-017 keep their dates in January. 30 findings with details about access rules carry only a neutral text, because this repository is public.
- **Private part.** The exact steps for these findings, the database files of the repair and of the access rules, and the prepared app version were handed over separately. Do not put them into a public repository.
- **Money model.** The small program behind 13 and 18, with all inputs and results, was handed over with the private part.
- **Labels.** Verified, Reported, Observation, Assumption, Calculation, Recommendation, Future opportunity, Needs access, Needs legal advice. Their meaning stands at the beginning of the master report. The words gate, filled return, airport driver and L1 to L18 are explained there too.
- **Pictures** show a proposal with invented names and jobs. Greek and Russian words must be read by drivers who are native speakers.
