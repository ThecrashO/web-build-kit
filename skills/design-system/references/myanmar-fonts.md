# Myanmar fonts

Use Unicode Myanmar fonts only. Never Zawgyi: Zawgyi text breaks on Unicode devices, can't be searched
properly and mixes badly with Unicode content. If old content is in Zawgyi, convert it to Unicode first.

## The choices

| Font | Style | Weights on Google Fonts | Best for |
|---|---|---|---|
| Noto Sans Myanmar | Clean sans | 100 to 900 | Body text and app UI. The safe default. |
| Noto Serif Myanmar | Serif with stroke contrast | 100 to 900 | Headings on editorial, cultural and premium sites |
| Padauk | Traditional book style, very readable | 400, 700 only | Long reading, education, religious and community sites |
| Pyidaungsu | Official standard font | Not on Google Fonts | When the client or a government body requires it |

Each preset in [presets.md](presets.md) names a Myanmar heading font and body font. The human can swap them;
compare them in the gallery's "Myanmar fonts" section.

Rules:

- At most two Myanmar fonts (one for headings, one for body); one is often enough.
- Load only the weights you use, usually 400 and 700 (Padauk has nothing else). Myanmar font files are large.
- Line-height around 1.8 for Myanmar body text and 1.5 to 1.6 for Myanmar headings, so stacked characters
  aren't clipped. Never set a fixed height on boxes that hold Myanmar text.
- Myanmar has no capital letters: never use `uppercase` or letter-spacing on Myanmar text.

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
:lang(my) { line-height: 1.8; }
:lang(my) :is(h1, h2, h3) { line-height: 1.6; }
```

- Add the font `variable` classes to `<html>` in the root layout and set `lang` from the current locale
  (`<html lang="my">`), so `:lang(my)` works.
- For Padauk use `Padauk({ subsets: ["myanmar"], weight: ["400", "700"], … })`.
- Check the export names and options against the installed Next.js docs before writing.

## Pyidaungsu (self-hosted)

Use it only when required. It is not on Google Fonts.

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

- Open pages in `my` at 375px: no clipped characters, no overflowing buttons, the right font in DevTools
  (Computed → font-family → rendered fonts).
- The `ui-review` skill checks this on every review.
