---
name: add-feature
description: Build one feature in a web-build-kit project, from plan to merge - clean Git branch, approved plan, data then server then UI, commercial-quality UI states, tests, spec update and independent review. Use when the human asks to add, build, implement or change a feature, page, flow or screen.
---

# Add a feature

## 1. Start clean

- Read `PROJECT_SPEC.md` and `AGENTS.md`.
- Run `git status`. If the tree is not clean, stop and ask what to do with the changes.
- Create a branch: `git switch -c feat/<short-name>` (or `fix/<short-name>`). A one-line fix may go straight to
  `main` if the human agrees.

## 2. Plan, then wait

Use the agent's plan mode if it has one. Write 3 to 8 steps covering:

- which spec requirements (FR numbers) this covers
- data: tables, fields, indexes, RLS policies
- server: reads and Server Actions, who may call them
- UI: a short brief per screen: why the user comes here, the ONE primary action, what is shown first, and
  the empty, loading and error states. Start from the matching page pattern in the `design-system` skill's
  `references/patterns.md`. If the Better Design MCP server is connected, also get real references for the
  screen or flow (its `get-inspiration` tool) and the principle for the topic (forms, navigation, tables…);
  learn from them, never copy a product's brand, text or images. Follow `DESIGN.md`.
- risks: who may do this, can they reach someone else's data, what if it runs twice or two people do it at once,
  what if a service is down, what if it is used 1,000 times. State what the design does about each that applies
  (full list: the `solution-design` skill)
- tests to add
- anything that will change the spec

List open questions. Show the plan and wait for approval. Adjust it until the human is happy.

## 3. Build in order: data, server, UI

Follow `stack-rules`. If your agent supports subagents and the feature is large, agree the data shapes first,
then hand server and UI work to separate subagents in parallel.

**Server quality bar**
- The simplest direct code that works. No abstractions for imagined future needs.
- Every input validated with Zod; every write checks the user; every action returns the same result shape.
- Queries fetch only the columns needed, never run inside loops, and use indexes for filters and sorts.
- Race-prone rules (capacity limits, unique bookings, stock) are enforced in the database with constraints or
  transactions, not only in code.

**UI quality bar**
- Use only `DESIGN.md` tokens and existing components: no hex colors, no arbitrary Tailwind values.
- It should look like a polished commercial product, not a generated admin screen: clear visual hierarchy
  through spacing, type sizes and color; simple, but not plain.
- Every list has a helpful empty state; every async action shows loading and errors; success is confirmed.
- Small reusable components; reuse existing patterns before adding new ones.
- Works at 375px, in both themes, in both languages (add every string to `messages/en.json` and
  `messages/my.json`).

## 4. Test and check

- Use the `test-changes` skill.
- `npm run build`, `npm run lint`, `npm test` pass.
- For any screen that changed, use the `ui-review` skill and fix its High findings.

## 5. Keep the spec true

If the result differs from the spec or adds to it, use the `spec-maintainer` skill.

## 6. Independent review

For anything bigger than a small change, ask for a review by a different agent, a subagent, or a fresh
session using the `verify` skill. Use `audit` as well when the feature touches login, permissions, payments,
file uploads or personal data. Fix high-priority findings.

## 7. Commit and merge

- Commit with a clear message (`feat: add table booking`).
- Summarize what changed and how it was checked. When the human approves:
  `git switch main && git merge --no-ff feat/<short-name> && git push`.
