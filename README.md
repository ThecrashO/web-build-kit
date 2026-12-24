# ThecrashO Web Build Kit

**A Build Kit that helps one person and an AI agent turn a business problem into a live website or web system,
and gets better with every project.**

The human decides what is needed and accepts or rejects the result. The AI chooses the technology, builds, checks
and explains.

Install name: `web-build-kit` (called `web-kit` before v0.13.0).

It is an [Agent Plugin](https://agent-plugins.org/specification), so it works with any agent that supports
[Agent Skills](https://agentskills.io) or Agent Plugins: Codex, Cursor, GitHub Copilot, VS Code, Gemini CLI,
Claude Code and many more.

မြန်မာလို လမ်းညွှန်: [docs/guide.my.md](docs/guide.my.md) · အစအဆုံး process တစ်မျက်နှာ:
[docs/process.my.md](docs/process.my.md)

## For AI agents: start here

If the human asks you to build a website or web app "with web-build-kit" (or its old name, web-kit) or "using the
web-build-kit repo as the guide", do
this in the project folder (an empty folder for a new project):

1. Get the skills (the repo is public; no sign-in needed). Never ask the human to paste a token.

   ```bash
   npx skills add ThecrashO/web-build-kit
   ```

   It asks which agents to install for: pick yours, project scope. If it fails, clone the repo outside the
   project instead (`gh repo clone ThecrashO/web-build-kit ../web-build-kit`) and read each skill from
   `../web-build-kit/skills/<name>/SKILL.md` when you need it.
2. Connect the MCP servers in [`mcp.json`](mcp.json) if your agent doesn't have them yet, or tell the human
   which ones are missing. Better Design and Playwright matter most for the UI; the skills still work without
   them.
3. Follow [the workflow](#the-workflow): a website with no login or saved data uses
   `build-site`; anything else uses `build-app`; existing code starts with `mentor` ("where are we?"). Read each skill's `SKILL.md` and follow its steps in order. Don't skip the
   steps where it says to wait for the human.
4. Answer in the human's language (Burmese if they write in Burmese).
5. During all the work, sort every topic by
   [who needs to know what](skills/mentor/references/who-knows-what.md): do the AI-only parts quietly, stop
   for the human's decisions, explain shared concepts once (logged in `docs/learned.md`), and always tell the
   human about anything in "must never stay unknown".

## The workflow

```
Two tracks. Pick one and follow only its steps.

SITE  no login, nothing saved        ─► build-site
  brief ─► content ─► look ─► base ─► pages ─► launch ─► hand over

APP   login, data, money, stock      ─► build-app
  solution-design ─► spec ─► look ─► base ─► main flow ─► features ─► check ─► launch ─► run

mentor: ask any time "where are we / what next?"
```

## What is a Build Kit?

Our own name for this kind of kit, not an official standard. Technically it is an Agent Plugin.

| Type | What it is | Example |
|---|---|---|
| MCP server | The agent's hands: connects it to outside tools | Supabase, Vercel |
| Skill | Know-how for one job | `add-feature` |
| Plugin | The package that installs skills and MCP servers together | `plugin.json` |
| **Build Kit** | The whole way of working, from idea to live | **web-build-kit** |

A Build Kit has five parts: **tracks** from start to finish, **skills and MCP servers**, a **scope** (what fits and
what doesn't), **templates**, and an **improvement loop**. This one has four so far: `templates/` stays empty until
a real project built with the kit is live.

## What it can build

| | |
|---|---|
| **Fits** | Business sites, landing pages, portfolios, blogs; POS, inventory, booking, online store, CRM, dashboards, personal apps |
| **Fits, with a condition** | ERP (module by module), SaaS, AI chatbots, offline apps, printers and scanners, online payments |
| **Doesn't fit** | Native store apps, games, video calls, full accounting or banking, automation with no screen |

Conditions and what to use instead: [scope.md](skills/solution-design/references/scope.md) · Burmese, with
progress: [docs/scope.my.md](docs/scope.my.md)

## Skills

| Skill | Use it when |
|---|---|
| **[`build-site`](skills/build-site/SKILL.md)** | **Start here for a website:** the short track, 7 steps. |
| **[`build-app`](skills/build-app/SKILL.md)** | **Start here for an app or business system:** the full track, 9 steps. |
| [`mentor`](skills/mentor/SKILL.md) | Any time: where are we, what's next, explain this, is this right? |
| [`solution-design`](skills/solution-design/SKILL.md) | Before the spec: which kind of system (POS, ERP, booking, store, chatbot, SaaS…), which technology and why, and what can go wrong. |
| [`project-kickoff`](skills/project-kickoff/SKILL.md) | You have an idea and no code. Questions → approved `PROJECT_SPEC.md` → project, Git, private GitHub repo. |
| [`design-system`](skills/design-system/SKILL.md) | Before any UI, or when it looks generic: 3 questions → pick from 9 ready-made presets → `DESIGN.md`, theme tokens, style-guide page. Includes page patterns. |
| [`web-starter`](skills/web-starter/SKILL.md) | Base app: layout, dark mode, English/Myanmar, login, forms, tests. |
| [`ui-review`](skills/ui-review/SKILL.md) | After UI changes: screenshots at 3 sizes, both themes, both languages, checked against `DESIGN.md` and UX rules. |
| [`stack-rules`](skills/stack-rules/SKILL.md) | Any time code is written. The fixed stack, layout, performance and language rules. |
| [`add-feature`](skills/add-feature/SKILL.md) | Building a feature: branch → plan → data → server → UI → tests → review → merge. |
| [`test-changes`](skills/test-changes/SKILL.md) | After changing code: a few high-value tests, run only what's relevant. |
| [`spec-maintainer`](skills/spec-maintainer/SKILL.md) | Keep `PROJECT_SPEC.md` true to the code. |
| [`verify`](skills/verify/SKILL.md) | Independent code review against the spec. Doesn't edit code. |
| [`test-review`](skills/test-review/SKILL.md) | Independent review of the whole test suite. |
| [`audit`](skills/audit/SKILL.md) | Independent security, performance and reliability audit, saved in `audits/`. |
| [`launch-checklist`](skills/launch-checklist/SKILL.md) | Before going live. |
| [`deploy`](skills/deploy/SKILL.md) | Vercel + Supabase deployment, updates and rollbacks; writes `docs/DEPLOYMENT.md`. |

**Independent** skills work best in a different agent, a subagent or a fresh session: the agent that wrote
the code is a poor judge of it.

## Design library

**Better Design first.** The kit connects to [Better Design](https://better-design.com/design-systems) through
its MCP server: a large catalog of design systems with live previews and component kits, UI and UX principles,
real product references, and automated spacing and comprehension checks. `design-system`, `add-feature` and
`ui-review` use it whenever it is connected. Sign in once when your agent asks; the free plan has a monthly call
limit and paid plans remove it (see [pricing](https://better-design.com/pricing)). Setup for other agents:
[better-design.com/mcp/install](https://better-design.com/mcp/install).

**Built-in fallback.** Without Better Design (offline, no account, or the monthly limit is used up), the
`design-system` skill ships its own catalog:

| | |
|---|---|
| [Gallery](skills/design-system/assets/gallery.html) | Download and open in a browser: a sidebar of 9 presets with search, personality tags, typography, components and sample screens in light and dark, English and Myanmar, one page at a time with tabs, plus Myanmar font and size pages |
| [Presets](skills/design-system/references/presets.md) | Clean SaaS, Warm & Friendly, Trust & Finance, Bold Startup, Editorial, Calm Wellness, Compact Admin, Shop & Retail, Myanmar Heritage: colors, fonts, shapes, CSS, contrast results |
| [Page patterns](skills/design-system/references/patterns.md) | Landing, pricing, dashboard, list, detail, form, settings, sign in, onboarding, booking/checkout, and the states every screen needs |
| [Inspiration](skills/design-system/references/inspiration.md) | Outside resources, only when nothing above fits |

Say: *"Use the design-system skill with the `calm-wellness` preset."*

New to design? Read the Burmese UI/UX course: [docs/ui-ux-course.my.md](docs/ui-ux-course.my.md).

## MCP servers

[`mcp.json`](mcp.json) adds five servers when the kit is installed as a plugin:

| Server | Why |
|---|---|
| Context7 | Current library docs, so the agent doesn't code from outdated memory |
| Vercel | Deployments, logs, env variables |
| Supabase | Read-only access to your database and docs (writes go through migration files) |
| Playwright | A real browser to check pages at phone width |
| Better Design | Design systems, UI/UX principles, real references and UI checks |

Vercel, Supabase and Better Design ask you to sign in on first use. No keys are stored in this repo.

## Install

**Skills into any agent** (finds your agents and asks which to install to):

```bash
npx skills add ThecrashO/web-build-kit
```

Add `-g` to install for every project on this computer. This installs skills only; add the MCP servers above in
your agent's MCP settings.

**As a whole plugin** (skills and MCP servers): in an agent with Agent Plugins support, install from this repo's
GitHub URL with that agent's plugin installer.

## Start a project

1. Make an empty folder and open your agent in it.
2. Say: *"Use build-site. I want a website for …"* or *"Use build-app. I want a system that …"*
3. Then, for each feature: *"Use add-feature to build …"*
4. Lost? *"Use the mentor skill: where are we and what's next?"*

## Keep it improving

While building, the agent keeps `docs/kit-notes.md` in the project. After the main flow and after launch, ask
`mentor` to review it and pick what belongs in this kit.

When an agent makes the same mistake twice, add a row to [`docs/lessons.md`](docs/lessons.md) and turn it into a
rule in the matching skill. Bump `version` in `plugin.json` when skills change.

Before committing, run `node scripts/check-plugin.mjs`. It checks `plugin.json`, every skill's name,
description and length, links between files, `mcp.json`, and secrets. GitHub Actions runs it on every push,
along with the preset contrast checks ([`.github/workflows/check.yml`](.github/workflows/check.yml)).

## Credits

The workflow (spec-first planning, starter skills, spec maintenance, independent test, verify and audit
reviews, deployment knowledge captured as a skill, post-launch safety checks) is adapted from Ei Maung's books
*Vibe Coding လိုတိုရှင်း* and *Agentic Coding လိုတိုရှင်း* (Fairway, 2026). This kit is written in its own words
and does not reproduce the books. Read them at [eimaung.com](https://eimaung.com).
