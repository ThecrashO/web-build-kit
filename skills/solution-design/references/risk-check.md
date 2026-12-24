# Risk check

Ask these eight questions of every flow that matters. Answer with what the system does, not "handled".

| # | Question | A good answer looks like |
|---|---|---|
| 1 | Who is this, and are they allowed? | Checked on the server for every read and write; hiding a button is not a check |
| 2 | Can anyone see another person's or business's data? | RLS policy, and a test with two accounts |
| 3 | Where are the secrets? | Only in server environment variables |
| 4 | What if someone uses it 1,000 times? | A limit counted in the database, and a spending alert |
| 5 | What if the internet or a service is down? | Timeout, a clear message, nothing half-saved, safe retry |
| 6 | What if it happens twice, or two people at once? | Transaction, unique constraint, idempotency key |
| 7 | What if data is lost or wrongly changed? | Backup with a tested restore; history for money and stock |
| 8 | How will we know it broke? | Error monitoring and an alert that reaches a person |

Score each gap: likelihood (1 to 3) × harm (1 to 3).

- **6 to 9:** design it in now; it blocks launch.
- **3 to 4:** goes in the spec with a milestone.
- **1 to 2:** write it down and move on.

Anything touching money, login, permissions or personal data counts as harm 3.
