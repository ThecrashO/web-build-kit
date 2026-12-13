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
  clear commits (`feat:`, `fix:`, `chore:`). Merge to `main` only after the human approves.
- **Test what you change** with the `test-changes` skill. Never weaken a test to make it pass.
- **Keep the spec true.** After a deliberate change from the plan, use the `spec-maintainer` skill.
- **Independent checks.** Before merging bigger work, have a separate agent or fresh session run `verify`; run
  `audit` before launch and after auth, payment or data features.
- **Both languages.** Every text a user sees goes in `messages/en.json` and `messages/my.json`.
- **Small fixes** go in a fresh session with a short, direct prompt. Don't load the full workflow for a typo.
- When unsure about scope, design, or anything that costs money, ask instead of guessing.

## Project-specific rules

<!-- Add a line here each time the agent makes the same mistake twice. -->
