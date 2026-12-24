---
name: build-app
description: The full track for a web app or business system - anything with login, saved data, money, stock or roles, such as POS, ERP, inventory, booking, online store, dashboard, SaaS, chatbot admin or a personal app. Use when the human says "build an app", "build a system", "POS", "ERP" or "dashboard". Runs every stage in order from the business problem to live and maintained. For a site with no login or saved data, use build-site instead.
---

# Build an app

The whole track. Each step names the skill to follow; finish one before starting the next.

**Wrong track?** No login and nothing saved: use `build-site`. A native store app, game, video call, full
accounting system or automation with no screen doesn't fit this kit: `solution-design` lists what does and what
to offer instead.

| # | Step | Skill | Go on when |
|---|---|---|---|
| 1 | Problem and design | `solution-design` | The human accepts the type, v1 flow and top risks |
| 2 | Spec | `project-kickoff` steps 1 to 3 | The human approves `PROJECT_SPEC.md` |
| 3 | Look | `design-system` | The human picks the look |
| 4 | Base | `project-kickoff` step 4, `web-starter` | The empty app is on a preview link, login works, CI is green |
| 5 | Main flow | `add-feature` | A person finishes the ONE main job on a phone |
| 6 | Other v1 features, one at a time | `add-feature`, then `verify` for bigger ones | Each is merged and tried before the next starts |
| 7 | Check | `test-review`, `audit`, each in a fresh session | No open Critical or High findings |
| 8 | Launch | `launch-checklist`, `deploy` | The human says go; a backup restore has been tested |
| 9 | Run | monthly `audit`; errors, costs and user requests reviewed | |

- Steps 5 and 6: data and server first, then UI. Never start a second feature with the first unmerged.
- After each merge, tell the human in up to five lines: what was chosen, why, what was not chosen, how it could
  fail.
- An existing project joins at the first step whose "go on when" is not true yet.
- When a step of this kit is missing, wrong or too heavy, add one line to the project's `docs/kit-notes.md` and
  carry on. Review the notes with `mentor` after steps 5 and 8.
- After launch, move what the next project can reuse into a template.

Say which step you are on at the start of each reply: `App 5/9: Main flow`.
