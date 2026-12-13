---
name: ui-review
description: Review the UI and UX of pages by taking real screenshots at phone, tablet and desktop sizes in both themes and both languages, then checking them against DESIGN.md, six visual design basics, UX rules, accessibility and Myanmar-text rules. Use after building or changing a screen, when the human says the UI looks bad, generic or "off", before merging UI work, and before launch. Reports specific fixes; changes code only when asked.
---

# UI review

Judge screenshots, not code. What looks fine in code often looks wrong on a screen.

## Step 1: Capture

1. Start the app (`npm run dev`) and list the pages to review (changed pages, or all pages before launch).
2. Take screenshots with Playwright (the Playwright MCP server if available, otherwise a small script) at
   **375px, 768px and 1280px**, in **light and dark**, in **en and my**. Capture full pages.
3. Also capture each page's other states: empty (no data), loading, error, and a form after a failed submit.
   Use test data or temporary mocks; don't change real data.
4. Save to `.ui-review/<date>/<page>-<width>-<theme>-<lang>.png` (`.ui-review/` belongs in `.gitignore`).
5. Look at every screenshot yourself before judging. If `design/references/` exists, compare with it too.

## Step 2: Check

**Six design basics**
- **Hierarchy:** within 3 seconds, is it clear what the page is and what to do? The main thing is the biggest
  or strongest; there is exactly one primary action.
- **Spacing:** values come from the DESIGN.md scale; related items are closer than unrelated ones; nothing
  feels cramped.
- **Alignment:** edges line up on a clear grid; no element is a few pixels off.
- **Contrast:** text and controls are readable in both themes; disabled states are still visible.
- **Consistency:** the same thing looks and behaves the same everywhere; only DESIGN.md tokens are used.
- **Typography:** only DESIGN.md sizes; readable line length (about 60 to 80 characters on desktop).

**UX**
- The user's main task takes the fewest possible steps; nothing important hides behind menus on phones.
- Every action gives feedback (loading, success, error) and errors explain how to fix them.
- Empty states say what goes there and offer the first action.
- Navigation shows where you are; the back path is obvious.
- Forms: clear labels, sensible input types (email, phone, number), the keyboard doesn't hide the submit button.

**Accessibility**
- Tap targets at least 44px; focus outlines visible; images have alt text; contrast meets DESIGN.md.

**Myanmar**
- No clipped stacked characters (line-height), no text overflowing buttons, tabs or menus (Myanmar strings are
  often longer), no missing translations, no mixed fonts in one sentence.
- Myanmar text doesn't look bigger or heavier than the English next to it (set at about 94%, headings at weight
  600), and Myanmar body is not under 14px.
- A Myanmar font is really loaded (not the phone's fallback), the page has `lang="my"`, no Myanmar text is baked
  into images, and Myanmar menu labels don't wrap onto two lines.

**Automated checks with Better Design:** if its MCP server is connected, load its review rules first (its
`get-review-rules` tool) and check against them too. Then run its spacing and comprehension checks on each page
(`inspect-spacing`, `check-comprehension`; `review-dashboard-structure` for dashboards) and add their critical
and serious findings to the report. Without it, the checks above are the whole review.

## Step 3: Report

```
UI review: <pages>, <date>
Overall: <one paragraph: biggest problems first>

| Priority | Page / size / theme / lang | Problem | Specific fix |
|---|---|---|---|
| High | /bookings 375 dark my | Button text overflows | Shorten label or allow 2 lines; min-h-11 |
```

Every fix is concrete (which token, which component, which value). "Make it nicer" is not a fix.

High = blocks the task or is unreadable. Medium = clearly unpolished or inconsistent. Low = small polish.

## Step 4: Fix (only when asked)

Fix the High items, then Medium. Re-take the same screenshots and show before and after.

## Real users

Screenshots can't show whether people understand the product. Before launch, recommend the human do a short
usability test: [references/usability-test.md](references/usability-test.md).
