---
name: design-system
description: Create or change the project's design system - DESIGN.md with colors, type scale, spacing, radius, component and layout rules, plus the matching theme tokens and a style-guide page - from the human's references and brand. Use before building any UI in a new project, when the human says the UI looks generic, plain or "AI-made", asks for a new look, rebrand, colors or fonts, or when screens look inconsistent.
---

# Design system

AI-made UI looks generic because nobody made the design decisions. Here the human makes them (with your
help), you write them down once, and every screen follows them.

Do not invent a look from scratch. Start from a proven base (the shadcn/ui default theme) and change only what
the brand needs.

## Step 1: Collect the human's taste

Ask in one numbered message:

1. Three words for how the product should feel (for example: calm, trustworthy, modern).
2. 3 to 5 references: links or screenshots of real sites or apps they like, and what they like about each
   (layout? colors? spacing? feel?).
3. Brand color and logo, if any. Light, dark or both (default both)?
4. Density: airy (marketing, consumer) or compact (dashboards, admin)?
5. Corners: sharp, slightly rounded, or very rounded?

Save the screenshots in `design/references/` with a one-line note per image in `design/references/README.md`.
If they have no references, suggest 3 well-designed products in a similar field and ask them to pick.

## Step 2: Propose, then wait

Show a short proposal: palette (with light and dark values), fonts, type scale, radius, density, and one
sentence on how it follows the references. Offer at most two directions. Wait for approval.

## Step 3: Write DESIGN.md

Fill in [references/design-template.md](references/design-template.md) in the project root. Every value is a
token with a name; screens use names, never raw values.

Rules for the values:

- **Color:** semantic names (background, foreground, primary, muted, accent, destructive, border, ring), each
  with light and dark values. One brand color for primary actions; everything else neutral. Text and controls
  reach 4.5:1 contrast (3:1 for large text and icons). Check each pair and write the ratio down.
- **Type:** at most 5 sizes, 2 weights for body and headings. Body at least 16px. Myanmar text uses Noto Sans
  Myanmar with line-height around 1.8.
- **Spacing:** a 4px base scale (4, 8, 12, 16, 24, 32, 48, 64). Related things closer, groups further apart.
- **Radius and shadow:** one radius family and at most 2 shadow levels.
- **Layout:** content max width, page padding at each breakpoint, grid.
- **Components:** one primary button per screen; when to use cards, tables, dialogs, sheets; form layout; empty
  and loading states.
- **Writing:** tone, and the words to use for common actions in both languages.

## Step 4: Put the tokens in code

- Set the theme variables in `app/globals.css` the way the current shadcn/ui and Tailwind CSS theming docs
  describe (read them first), for both light and dark.
- Load the fonts with `next/font`.
- Build a style-guide page at `app/(dev)/design/page.tsx` that shows every color, type size, spacing step,
  button, input, card, empty state and loading state, with the theme and language switchers. Hide it in
  production (`notFound()` when `NODE_ENV === "production"`).

## Step 5: Review and lock

- Run the `ui-review` skill on the style-guide page and fix what it finds.
- Ask the human to approve the page in both themes and both languages.
- Add to the project's `AGENTS.md`: "Follow DESIGN.md. Use theme tokens only: no hex colors, no arbitrary
  Tailwind values such as `text-[13px]` or `p-[7px]`. Reuse components before adding new ones."
- Commit: `feat: design system`.

Change the design later only through this skill: update DESIGN.md first, then the tokens, then the style guide.
