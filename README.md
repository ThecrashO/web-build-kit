# web-kit

My kit for building websites and web apps with AI coding agents.

It is an [Agent Plugin](https://agent-plugins.org/specification), so it works with any agent that supports
[Agent Skills](https://agentskills.io) or Agent Plugins: Codex, Cursor, GitHub Copilot, VS Code, Gemini CLI,
Claude Code and many more. Nothing in it is tied to one AI company.

မြန်မာလို လမ်းညွှန်: [docs/guide.my.md](docs/guide.my.md)

## What's inside

| Path | What it is |
|---|---|
| `plugin.json` | Agent Plugins manifest. Makes this whole repo one installable plugin. |
| `skills/` | Step-by-step instructions. An agent loads one when a matching job comes up. |
| `templates/` | Starter projects to copy when a new project begins (filled in after the first real project). |
| `docs/decisions.md` | Why each tool in the stack was chosen. |
| `docs/lessons.md` | Mistakes agents made, and the rule each one turned into. |
| `AGENTS.md` | Rules for an agent that edits this kit itself. |

## Skills

| Skill | Use it when |
|---|---|
| [`project-kickoff`](skills/project-kickoff/SKILL.md) | You have an idea and no code yet. Interviews you, writes `SPEC.md`, sets up the project. |
| [`stack-rules`](skills/stack-rules/SKILL.md) | Any time code is written. The fixed stack, folder layout and coding rules. |
| [`launch-checklist`](skills/launch-checklist/SKILL.md) | Before going live. Checks build, mobile, forms, SEO, speed, security and setup. |

Planned next, once a real project shows what they need: `design-system`, `add-feature`, `database`,
`security-check`, `seo-performance`.

## Install

**Skills into any agent** (detects the agents you have and asks which ones to install to):

```bash
npx skills add ThecrashO/web-kit
```

Add `-g` to install for every project on this computer instead of only the current one.

**As a whole plugin:** in an agent with Agent Plugins support, install from this repo's GitHub URL with that
agent's own plugin installer. The spec leaves installing to each agent, so the steps differ.

## Use it on a new project

1. Make an empty folder and open your agent in it.
2. Say: *"Use the project-kickoff skill. I want to build …"*
3. Answer its questions, approve `SPEC.md`, and it sets up the project.
4. Build features one at a time. `stack-rules` keeps the code consistent.
5. Before going live, say: *"Run the launch-checklist."*

## Keep it improving

Every time an agent makes a mistake you have to correct, add a row to [`docs/lessons.md`](docs/lessons.md) and
turn it into a rule in the matching skill. Bump `version` in `plugin.json` when skills change.
