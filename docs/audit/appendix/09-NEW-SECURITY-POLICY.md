# Proposed text for SECURITY.md

*Belongs to [09-SECURITY-PRIVACY.md](../09-SECURITY-PRIVACY.md), chapter 8 (OPS-14). State: 24 December 2026. This is a proposal. It is not part of the product yet. Words in square brackets must be filled in first.*

**When to put it online:** when the contact address in it works and somebody reads it, and when the first package of access rules is installed. Every sentence can be shown in the code or in a setting. Do not add a sentence for which this is not true.

## The text

```text
# Security

DROMOS is in closed testing. Only the version that is online is supported.

## Report a problem

Write to security@[your own domain], in English or Greek.
Please do not open a public issue and do not publish the problem before it is solved.

Tell us what you did, what happened, and at what time.
Use only your own account and invented data. Do not open, copy or change the data
of other people. Do not send many requests, and do not contact our members.

We answer within 3 working days and tell you what we think of it within 10 working days.
We tell you when it is solved. We do not pay rewards at present.
If you like, we thank you by name.

## What protects the data today

- A specialised provider handles passwords and sessions. We never store a password.
- Every table that we made has access rules.
- All connections are encrypted.
- Text from forms is never used as a database command, and pages show it as text.
- Card numbers are typed only on the page of the payment company.

## For everybody who works on the code

- No keys, no personal data and no copy of the live database in this repository.
- A change of an access rule needs a test with a visitor, a wrong person and the right person.
- Packages with a high or critical weakness are updated within 7 days.
```

## Two additions

1. **A small file for machines and researchers** at `/.well-known/security.txt` (an internet standard, RFC 9116). Two lines must be there, `Contact:` and `Expires:`. Two are useful, `Policy:` and `Preferred-Languages: en, el`. Renew the date once a year.

```text
Contact: mailto:security@[your own domain]
Expires: 2027-12-31T23:59:59Z
Policy: https://[your own domain]/security
Preferred-Languages: en, el
```

2. **A promise not to go to court** against people who report honestly and follow the rules above. It is common and brings better reports. The wording **needs legal advice**.

**One more document needs a correction** at the same time: `docs/cyprus-taxi-technical-spec.md:336` promises an extra encryption that does not exist (OPS-14).
