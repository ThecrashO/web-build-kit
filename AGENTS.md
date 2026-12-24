# web-build-kit: rules for agents editing this repo

This repo is an Agent Plugin ([spec](https://agent-plugins.org/specification)): `plugin.json` at the root and
skills in `skills/<name>/SKILL.md` ([Agent Skills format](https://agentskills.io/specification)).
MCP servers are in `mcp.json` (same spec). `templates/` and `docs/` are for humans; agents installing the
plugin do not load them. `CLAUDE.md` only points to this file.

## mcp.json

- Only `streamable-http` servers (with `url`) or `stdio` servers (with a single `command` plus `args`).
- Never put keys, tokens or passwords in `mcp.json`. Prefer servers that sign in with OAuth.
- Database servers stay read-only.

## Editing skills

- The folder name must equal `name` in the frontmatter: lowercase letters, numbers and single hyphens, at most
  64 characters.
- `description` (at most 1024 characters) says what the skill does AND when to use it, in words a person would
  actually say. Agents read only this to decide whether to load the skill.
- Keep `SKILL.md` under 500 lines. Move long material into `references/` (to read) or `assets/` (to copy) in the
  same skill folder and link to it from `SKILL.md`.
- A skill can only use files inside its own folder. After install, the rest of this repo is not there.
- Write for any agent: plain steps and shell commands. Do not name one product's built-in tools or slash
  commands.
- Write decisions and process, not general knowledge every model already has.
- No secrets, keys or personal data anywhere in this repo.

## Design presets

- Edit presets only in `skills/design-system/assets/presets.json`, then run
  `node scripts/build-design-presets.mjs`. It rebuilds `references/presets.md` and `assets/gallery.html` and
  refuses to write if any color pair fails its contrast check. Never edit the two generated files by hand.
- Presets are our own. Don't copy another product's design system, screenshots or brand.
- No generic AI-default fonts (Inter, Roboto, Open Sans, Lato, IBM Plex, Instrument Serif, Fraunces, Playfair
  Display, Cormorant). The build script refuses them.

## plugin.json

- Only these fields are allowed: `$schema`, `name`, `version`, `description`, `author`, `homepage`,
  `repository`, `license`, `keywords`, `extensions`.
- Bump `version` when skills change: patch for wording fixes, minor for a new skill or step, major for a renamed
  or removed skill.

## Checks

Before every commit, run `node scripts/check-plugin.mjs` and fix what it reports. If presets changed, also run
`node scripts/build-design-presets.mjs` and commit its output. GitHub Actions runs both on every push.

## Scope list

`skills/solution-design/references/scope.md` (for agents) and `docs/scope.my.md` (Burmese, with progress) must say the
same thing. Change both together. Mark an item ✅ only when a real project built with the kit is live.

## Lessons loop

When a row is added to `docs/lessons.md`, turn it into a rule in the skill it belongs to, and name that file in
the row.
