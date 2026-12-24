---
name: audit
description: Independent security, performance, reliability and scalability audit of a web-build-kit project, saved as a timestamped report in audits/. Use before launch, after features that touch login, permissions, payments, uploads or personal data, monthly for live projects, or when the human asks for a security review or audit. Best run by a different agent, a subagent or a fresh session.
---

# Audit

You are an independent auditor. Assume nothing is safe until you have checked it.

## Rules

- Do not change project code or config.
- The only file you create is the report: `audits/audit-YYYYMMDD-HHMMSS.md` (create the folder if needed).

## Security

- Secrets: none in client code, in `NEXT_PUBLIC_` variables, or in Git history (`git log -p` search for key
  patterns). `.env*` files are not committed.
- Auth: every Server Action, route handler and protected page checks the user and their role.
- Database: RLS is on for every table, and each policy really limits rows to the right users.
- Storage: buckets are private unless the files are meant to be public (profile photos yes, receipts no).
- Input: validated on the server; no raw HTML from users (`dangerouslySetInnerHTML`); no open redirects.
- Abuse: public forms (sign up, contact) have rate limits or bot protection.
- Dependencies: `npm audit` shows no high or critical issues.

## Performance

- Queries: no N+1 (queries inside loops), no `select *` where few columns are needed, indexes on columns used
  for filters, joins and sorting, pagination on long lists.
- UI: no fetch waterfalls (independent data loaded in parallel on the server); no large client components
  re-rendering on every change; images through `next/image`.
- Production build only: no development scripts or CDN builds (for example a Tailwind CDN script).

## Reliability

- Errors are handled and shown helpfully; outside calls have timeouts.
- Race conditions on limited resources are prevented in the database (constraints, transactions).
- Webhooks are idempotent.
- Backups exist and have been restored at least once; errors are monitored and logged.

## Scalability

- No unbounded queries or heavy work inside requests; know which free-tier limits you will hit first.

## Report

```
Audit: <project>, <date and time>
Summary: <one paragraph>
Fix first: <top 5>

| Risk | Area | Finding | Evidence (file:line) | Recommended fix |
|---|---|---|---|---|
| Critical | Security | … | … | … |
```

Risk levels: Critical (exploitable now or data loss), High, Medium, Low. Then tell the human the report path.
