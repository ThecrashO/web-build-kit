# Myanmar fonts

Use Unicode Myanmar fonts only. Never Zawgyi: Zawgyi text breaks on Unicode devices, can't be searched
properly and mixes badly with Unicode content. If old content is in Zawgyi, convert it to Unicode first.

## The choices

| Font | Style | Weights on Google Fonts | Best for |
|---|---|---|---|
| Noto Sans Myanmar | Clean sans | 100 to 900 | Body text and app UI. The safe default. |
| Noto Serif Myanmar | Serif with stroke contrast | 100 to 900 | Headings on editorial, cultural and premium sites |
| Padauk | Traditional book style, very readable | 400, 700 only | Long reading, education, religious and community sites |
| Pyidaungsu | Official standard font, familiar to Myanmar readers | Not on Google Fonts | Banks, telecoms, government and other "official" brands (common on Myanmar corporate sites), or when the client requires it |

Each preset in [presets.md](presets.md) names a Myanmar heading font and body font. The human can swap them;
compare them in the gallery's "Myanmar fonts" section.

Rules:

- At most two Myanmar fonts (one for headings, one for body); one is often enough.
- Load only the weights you use, usually 400 and 700 (Padauk has nothing else). Myanmar font files are large.
- Line-height around 1.7 for Myanmar body text (1.6 to 1.85) and around 1.5 for Myanmar headings, so stacked
  characters don't touch the next line. Noto Sans Myanmar is tall: keep it at 1.7 or more. Never set a fixed height
  on boxes that hold Myanmar text.
- Myanmar has no capital letters: never use `uppercase` or letter-spacing on Myanmar text.
- Set Myanmar text a little smaller than Latin text; see "Size" below.

## Size: set Myanmar a little smaller

At the same font size, Myanmar text looks bigger and heavier than Latin text: a base consonant is about as tall
as a Latin x-height but rounder, and stacked vowels and medials reach far above and below, so a line takes about
1.5 times the height. Myanmar designers usually set it smaller, and it looks calmer and more polished.

| | Value | Floor |
|---|---|---|
| Myanmar scale | **94%** of the Latin size (DESIGN.md token `--mm-scale`, range 88% to 100%) | never below 88% |
| Body | 16px Latin, so about 15px Myanmar (what Myanmar news and telecom sites use) | 15px on reading pages, 14px in dense app UI |
| Helper text, labels, menus | 14px Latin, so about 13px Myanmar | never under 12.5px |
| Headings | same scale, and weight 600 instead of 700 (Myanmar bold looks heavy) | |
| Form fields | keep the computed font-size at 16px, or iPhones zoom in on focus | 16px |

Tune the scale by eye with the human: put a Myanmar and an English line side by side and pick the scale where
they look the same size. Then keep the line-height at about 1.7; smaller text still needs the room.

**Best way: `size-adjust` on the Myanmar font.** It shrinks only the Myanmar glyphs, so English words, brand names
and numbers in the same line keep their size, and the computed font-size stays the same (form fields stay at 16px).
`next/font/google` can't set it, so self-host the Myanmar font with `next/font/local`:

```tsx
// app/fonts.ts. Files from the Google Fonts download or the @fontsource package of the same font (SIL OFL);
// check the file names that are actually installed.
import localFont from "next/font/local";

export const mmSans = localFont({
  src: [
    { path: "./fonts/NotoSansMyanmar-Regular.woff2", weight: "400" },
    { path: "./fonts/NotoSansMyanmar-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-mm",
  display: "swap",
  declarations: [{ prop: "size-adjust", value: "94%" }],
});
```

**Quick way (keeps `next/font/google`):** scale Myanmar pages with CSS. It also shrinks English words on those
pages, so prefer the way above for mixed text.

```css
:lang(my) body { font-size: calc(1rem * var(--mm-scale, 0.94)); }
:lang(my) :is(h1, h2, h3, h4) { font-size: calc(1em * var(--mm-scale, 0.94)); font-weight: 600; }
:lang(my) :is(input, textarea, select) { font-size: max(16px, 1em); }
```

With Tailwind size classes on headings, apply the scale where the heading sizes are defined instead, so it isn't
applied twice.

## Setup with next/font/google

Put each Latin font first and its Myanmar font second in the stack. Latin fonts have no Myanmar letters, so the
browser falls through to the Myanmar font for Myanmar text.

```tsx
// app/fonts.ts
import { Hanken_Grotesk, Noto_Sans_Myanmar, Noto_Serif_Myanmar } from "next/font/google";

export const latin = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-latin" }); // the preset's Latin font
export const mmSans = Noto_Sans_Myanmar({
  subsets: ["myanmar"], weight: ["400", "700"], variable: "--font-mm", display: "swap",
});
// Only if a preset uses it for headings:
export const mmSerif = Noto_Serif_Myanmar({
  subsets: ["myanmar"], weight: ["600", "700"], variable: "--font-mm-heading", display: "swap",
});
```

```css
/* app/globals.css, inside the theme block the current Tailwind CSS docs describe */
--font-sans: var(--font-latin), var(--font-mm), system-ui, sans-serif;
--font-heading: var(--font-latin-heading, var(--font-latin)), var(--font-mm-heading, var(--font-mm)), system-ui, sans-serif;

/* Myanmar line-height */
:lang(my) { line-height: 1.7; }
:lang(my) :is(h1, h2, h3) { line-height: 1.5; }
```

- Add the font `variable` classes to `<html>` in the root layout and set `lang` from the current locale
  (`<html lang="my">`), so `:lang(my)` works.
- For Padauk use `Padauk({ subsets: ["myanmar"], weight: ["400", "700"], … })`.
- Check the export names and options against the installed Next.js docs before writing.

## What professional Myanmar sites do

Measured in December 2026 on the Myanmar pages of a telecom with its own brand font, a state telecom, a private
bank and two news sites. Learn from the numbers; don't copy their brand, fonts or layouts.

| What | What they do | What the kit takes from it |
|---|---|---|
| Font | Pyidaungsu self-hosted (state telecom, bank), an older Unicode font self-hosted (news), a custom brand font that covers both Latin and Myanmar (telecom) | Always load a Myanmar font. Pyidaungsu is a familiar choice for official brands. A brand can pick a Latin and a Myanmar font that look alike. |
| Body size | 15 to 16px | Myanmar body about 15px (94% of 16px) |
| Body line-height | 1.5 (compact brand font) to 1.85 (Pyidaungsu); news sites 1.6 to 1.75 | 1.7 by default |
| Headings | 24 to 36px, line-height 1.33 to 1.5, weight 500 to 700 | line-height about 1.5, weight 600 |
| Menus, meta, captions | 12 to 14px | 13px or more |
| Letter-spacing, uppercase | none on Myanmar text | the same rule |

Mistakes seen on the same sites, which the kit forbids:

- **Myanmar text baked into banner images.** It can't be searched, read aloud, translated or resized, and it is
  blurry on sharp screens. Put real text over the image instead.
- **No Myanmar font set**, only a Latin one. Myanmar text then falls back to whatever each phone has and looks
  different on every device.
- **`<html lang="en-US">` on Myanmar pages.** Screen readers read it wrongly and `:lang(my)` rules don't apply. Set
  `lang="my"` on Myanmar pages.
- **Menu labels wrapping onto two lines** because Myanmar labels are longer. Use shorter labels or fewer menu items,
  and check the menu at every width in `my`.
- **A "Zawgyi" switch.** Some older sites still offer one. Build Unicode only; don't add a Zawgyi version.

## Pyidaungsu (self-hosted)

It is not on Google Fonts.

1. Ask the human to download the Unicode Pyidaungsu font files from an official source and confirm the license
   allows web use. Don't download fonts from unknown sites.
2. Convert to `.woff2` if needed and put them in `app/fonts/` (for example `Pyidaungsu-Regular.woff2`,
   `Pyidaungsu-Bold.woff2`).
3. Load them with `next/font/local`:

```tsx
import localFont from "next/font/local";

export const pyidaungsu = localFont({
  src: [
    { path: "./fonts/Pyidaungsu-Regular.woff2", weight: "400" },
    { path: "./fonts/Pyidaungsu-Bold.woff2", weight: "700" },
  ],
  variable: "--font-mm",
  display: "swap",
});
```

## System fonts as fallback

Windows has Myanmar Text and Apple devices have Myanmar Sangam MN and Myanmar MN. Older Android phones may
have only what the maker installed. These differ per device, so use them only at the end of the stack, never
as the chosen font.

## Check

- Myanmar and English text on the same screen look about the same size; Myanmar body is not under 14px.
- Open pages in `my` at 375px: no clipped characters, no overflowing buttons, the right font in DevTools
  (Computed → font-family → rendered fonts).
- The `ui-review` skill checks this on every review.
