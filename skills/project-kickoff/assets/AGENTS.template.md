# <Project name>

<One line from PROJECT_SPEC.md>. Type: <site | app>. Languages: <English and Myanmar>.

## Read first

- `PROJECT_SPEC.md`: what we are building. Do not build anything under "Later" unless asked.
- Follow the `stack-rules` skill for the stack, folder layout and code rules.
- `DESIGN.md`: the design system. Use theme tokens only: no hex colors, no arbitrary Tailwind values such as
  `text-[13px]`. Reuse components before adding new ones. Check changed screens with the `ui-review` skill.

## Commands

- `npm run dev`: run locally at http://localhost:3000
- `npm run build`: must pass before any task is done
- `npm run lint`
- `npm test`: unit and integration tests (Vitest)
- `npm run test:e2e`: browser tests (Playwright)

## How to work

- **Plan first.** For any feature or larger fix, write a short plan and wait for approval before coding. Use
  the `add-feature` skill.
- **Git.** Start only from a clean working tree. One branch per feature (`feat/<name>`, `fix/<name>`). Small,
  clear commits (`feat:`, `fix:`, `chore:`). Merge to `main` only after CI
  passes and the human approves.
- **Test what you change** with the `test-changes` skill. Never weaken a test to make it pass.
- **Keep the spec true.** After a deliberate change from the plan, use the `spec-maintainer` skill.
- **Independent checks.** Before merging bigger work, have a separate agent or fresh session run `verify`; run
  `audit` before launch and after auth, payment or data features.
- **Notes for the kit.** When a web-build-kit step was missing, wrong or too heavy, or the human corrected the same thing
  twice, add one line to `docs/kit-notes.md` (date, skill, what happened, suggested change) and keep working.
- **Both languages.** Every text a user sees goes in `messages/en.json` and `messages/my.json`.
- **Small fixes** go in a fresh session with a short, direct prompt. Don't load the full workflow for a typo.
- When unsure about scope, design, or anything that costs money, ask instead of guessing.

## Who needs to know what

Sort every topic into one of four groups (full lists: the `mentor` skill's `references/who-knows-what.md`).
Label it in your reply, in the human's language:

1. **AI handles it** (`AI သိရင် ရတာ`): code details, config, tests, fixing errors. Do it; one line at most.
2. **[You decide]** (`[သင် ဆုံးဖြတ်ရန်]`): scope, money, accounts, who sees which data, design approval,
   going live, deleting data. Explain the choices, recommend one, and wait.
3. **[Understand together]** (`[အတူ နားလည်ရန်]`): how the app fits together, client vs server, env
   variables, database and RLS, Git. Explain once in plain words with an example from this project and add it
   to `docs/learned.md`; don't repeat it after that.
4. **[Must know]** (`[⚠ မသိလို့ မရ]`): exposed secrets, missing RLS, costs and limits, possible data loss,
   personal data, copyright, failing checks before merge or deploy, anything unverified or guessed. Tell the
   human at once, even unasked; never fix it silently.

When unsure, pick the stricter group.

## Project-specific rules

<!-- Add a line here each time the agent makes the same mistake twice. -->
