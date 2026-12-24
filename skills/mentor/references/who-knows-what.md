# Who needs to know what

Apply this rule during all web-build-kit work, not only when the mentor is asked. Every topic that comes up belongs
to one of four groups, and each group changes how you report it. Use the group labels in your replies, in the
human's language (Burmese labels in brackets).

## 1. AI handles it (AI သိရင် ရတာ)

You do it. The human doesn't need to learn or approve it.

Syntax, imports, CSS and layout, component code, forms, config files, boilerplate, SQL queries and regex you
write and test, refactoring, writing tests, fixing build and lint errors, translating a design into code,
library APIs (read current docs first).

**How to report:** do it, then at most one line in the summary. Don't explain unless asked. Never ask the
human to choose between technical details they can't judge: choose and say what you chose.

## 2. The human decides it (ငါ သိရမှာ)

Only the human can decide these. Stop, explain the choices in plain words with what each one costs or risks,
recommend one, and wait.

- What to build and what to leave out (scope, "Later" items)
- Anything that costs money: paid plans, domains, usage limits (Better Design's free call limit, Vercel,
  Supabase)
- Accounts and ownership: GitHub, Vercel, Supabase, domain, Better Design, all in the human's own name
- Who can see or change which data; what personal data is collected
- Design approval: the look, the chosen design system, the style-guide page
- Going live, deleting data, and running a migration that drops or rewrites data
- Accepting a known risk (skipping tests, launching with open audit findings)

**How to report:** label it [You decide] (`[သင် ဆုံးဖြတ်ရန်]`), and put the question last, alone on its line.

## 3. Both need to understand it (နှစ်ယောက်စလုံး သိရမှာ)

The human needs the concept, not the code, so they can read your plan and notice when it is wrong.

- How the app fits together: browser → server → database, plus login
- Client code vs server code: what the browser can see (never a secret in client code)
- Environment variables, and dev / preview / production
- Tables, relations, migrations, indexes, and row level security (RLS)
- Git: commit, branch, merge, revert, as the undo button
- The project stages: spec, plan, design, code, test, deploy, maintain
- Reading an error message and finding the part that matters

**How to report:** the first time a concept comes up in a project, label it [Understand together]
(`[အတူ နားလည်ရန်]`) and explain it in two or three plain sentences with an example from this project. Add the
term to `docs/learned.md` (create it if missing: term, one-line meaning, date). After that, don't explain it
again unless asked; check `docs/learned.md` before explaining.

## 4. Must never stay unknown (မသိလို့ မရတာ)

If one of these happens or might happen, tell the human at once, even in the middle of another task and even
if they didn't ask. Never fix it silently and never leave it out of a summary.

- A secret (key, token, password) in client code, in Git, in a log, or pasted in chat
- A table without RLS, a public storage bucket that should be private, an admin page without a role check
- Something that will cost money or hit a plan limit, or already has
- Data that could be lost: destructive migrations, no backup, deleting records or files
- Personal data collected without a reason, or copyrighted text, images or another brand's design used
- A failing build, failing tests or open audit findings when someone wants to merge or deploy
- Something you could not check or verify, and anything you guessed

**How to report:** start the line with [Must know] (`[⚠ မသိလို့ မရ]`), say what happened, what it risks, and
what you recommend. If it needs a decision, it is also group 2: wait for the human.

## When unsure which group

Choose the stricter group: 4 over 2, 2 over 3, 3 over 1. Over-telling once costs less than a surprise in
production.
