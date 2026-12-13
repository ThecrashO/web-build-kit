---
name: design-system
description: Create or change the project's design system - DESIGN.md with colors, type scale, spacing, radius, component and layout rules, plus the matching theme tokens and a style-guide page - from the Better Design catalog when its MCP server is connected, otherwise from 9 built-in, contrast-checked presets (with a browsable gallery and page patterns), or from the human's own references. Use before building any UI in a new project, when the human says the UI looks generic, plain or "AI-made", asks for a new look, rebrand, colors or fonts, or when screens look inconsistent.
---

# Design system

AI-made UI looks generic because nobody made the design decisions. Here the human makes them (with your
help), you write them down once, and every screen follows them.

Do not invent a look from scratch. Start from a ready-made design system and change only what the brand needs.

**Which source.** If the Better Design MCP server is connected (the kit's `mcp.json` adds it; the human signs in
once, and its free plan has a monthly call limit), use **Path A: Better Design**. It has a much larger catalog,
real components and live previews. Otherwise, or if the human prefers to stay offline or the plan's limit is
used up, use **Path B: built-in presets**. Never ask the human to paste a Better Design key into chat or files.

Built-in files for Path B and for both paths:

- [references/presets.md](references/presets.md): 9 ready-made design systems (colors in light and dark,
  fonts, radius, button shape, card style, density), all contrast-checked, each with its CSS.
- [assets/gallery.html](assets/gallery.html): the same catalog as a page the human can open in a browser:
  search, personality tags, and for each preset its typography, components and sample screens, light and dark.
- [references/patterns.md](references/patterns.md): layouts for common pages (landing, pricing, dashboard,
  list, detail, form, settings, sign in, booking) and the states every screen needs.
- [references/myanmar-fonts.md](references/myanmar-fonts.md): the Myanmar font choices, setup with
  `next/font`, Pyidaungsu, and line-height rules.
- [references/inspiration.md](references/inspiration.md): outside resources, including Better Design; if its
  MCP server is connected, use it for real product references and principles.

## Step 1: Ask three questions

Ask in one message, offering the suggested answers so the human can pick:

1. **Feel:** how should it feel to the people who use it? "Calm and trustworthy", "Bold and energetic",
   "Warm and friendly", "Elegant", or their own words.
2. **Colors:** a brand color or logo? "Light with one accent", "Dark with a bright accent", "Warm, earthy
   colors", or their own. Light, dark or both (default both)?
3. **Density:** "Airy: a few large items", "Balanced: cards in a grid", "Dense: tables and lists".

If the human has screenshots of sites they like, take them too and save them in `design/references/` with a
one-line note each in `design/references/README.md`. They are optional.

With no answers, choose from who uses the product and what they do there (a clinic is calm, a gym is bold, an
admin tool is dense) and say what you chose.

## Step 2A: Better Design (when connected)

1. Search its catalog with the three answers and the audience (its `find-design-system` tool). Use its
   `create-design-system` tool instead only when the human has a brand (logo, colors, fonts) to match.
2. Recommend 2 or 3 systems, one line each: "Gain: …; lose: …; fits because: …". Give each one's preview link on
   better-design.com so the human can open it, and wait for the choice.
3. Get the chosen system's kit (its `get-design-system-kit` tool) and follow its install steps for this stack
   (shadcn/ui and Tailwind). Read what it changes before running anything.
4. Better Design doesn't decide Myanmar text. Add it yourself from `references/myanmar-fonts.md`: a Myanmar
   font that suits the system (Noto Sans Myanmar by default), `--mm-scale` 94%, line-height 1.7, headings at
   weight 600.
5. Continue with Step 3. In DESIGN.md, write the Better Design system's name and link instead of a preset id,
   and the values from its kit.

## Step 2B: Recommend built-in presets, then wait

1. Match the answers and the spec's audience against the presets' personality, use-for and avoid-for. Pick by
   who the users are, not by the product's subject.
2. Recommend 2 or 3 presets, one line each: "Gain: …; lose: …; fits because: …". Name the best one first.
3. Ask the human to open `assets/gallery.html` from the installed skill folder (or copy it to
   `design/gallery.html` in the project) to compare them, and to pick one.
4. Say what you would change for their brand: usually only `primary`, `ring` and the `accent` tints, or the
   heading font.
5. Wait for the choice. "Fully custom" is allowed: then build the palette from their references with the same
   rules and contrast checks.

## Step 3: Write DESIGN.md

Fill in [references/design-template.md](references/design-template.md) in the project root, starting from the
chosen system's values. Note where it came from (Better Design system or preset id) and what changed. Every value is a token with a name; screens use
names, never raw values.

Rules for the values:

- **Color:** semantic names (background, foreground, primary, muted, accent, destructive, border, ring), each
  with light and dark values. One brand color for primary actions; everything else neutral. Text and controls
  reach 4.5:1 contrast (3:1 for large text and icons). Check each pair and write the ratio down.
- **Type:** at most 5 sizes, 2 weights for body and headings. Body at least 16px. Myanmar text uses the preset's
  Myanmar fonts (or the human's choice from `references/myanmar-fonts.md`) with line-height around 1.7.
- **Spacing:** a 4px base scale (4, 8, 12, 16, 24, 32, 48, 64). Related things closer, groups further apart.
- **Radius and shadow:** one radius family and at most 2 shadow levels.
- **Layout:** content max width, page padding at each breakpoint, grid.
- **Components:** one primary button per screen; when to use cards, tables, dialogs, sheets; form layout; empty
  and loading states.
- **Writing:** tone, and the words to use for common actions in both languages.

## Step 4: Put the tokens in code

- Path A: apply the Better Design kit as its install steps say. Path B: apply the preset as "How to apply a
  preset" in `references/presets.md` says: CSS tokens into
  `app/globals.css` (read the current shadcn/ui and Tailwind CSS theming docs first), button shape, card
  style and density in the shadcn components.
- Load the fonts with `next/font`.
- Build a style-guide page at `app/(dev)/design/page.tsx` that shows every color, type size, spacing step,
  button, input, card, empty state and loading state, with the theme and language switchers. Hide it in
  production (`notFound()` when `NODE_ENV === "production"`).

## Step 5: Review and lock

If Better Design is connected, also load its UI and UX principles for anything the system doesn't cover (its
`get-ui-principle` and `get-ux-principle` tools) before building screens.


- Run the `ui-review` skill on the style-guide page and fix what it finds.
- Ask the human to approve the page in both themes and both languages.
- Add to the project's `AGENTS.md`: "Follow DESIGN.md. Use theme tokens only: no hex colors, no arbitrary
  Tailwind values such as `text-[13px]` or `p-[7px]`. Reuse components before adding new ones."
- Commit: `feat: design system`.

Change the design later only through this skill: update DESIGN.md first, then the tokens, then the style guide.
