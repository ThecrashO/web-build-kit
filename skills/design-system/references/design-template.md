# <Project name>: Design

**Feel:** <three words>
**References:** see `design/references/` (<one line on what we take from each>)
**Base:** shadcn/ui default theme, changed as below.

## Color

| Token | Light | Dark | Used for | Contrast with its text |
|---|---|---|---|---|
| background | | | page | |
| foreground | | | body text | ≥ 4.5:1 on background |
| primary | | | the ONE main action per screen, links | ≥ 4.5:1 with primary-foreground |
| muted | | | secondary surfaces, helper text | |
| accent | | | hover, selected | |
| destructive | | | delete, errors | |
| border | | | dividers, inputs | |
| ring | | | focus outline | |

## Typography

Fonts: headings <Latin font> + <Myanmar font>, body <Latin font> + <Myanmar font> (see the design-system
skill's references/myanmar-fonts.md).

Myanmar scale (`--mm-scale`): 94% of the Latin size, tuned by eye (88% to 100%). Myanmar headings use weight 600.

| Token | Size / line-height (en) | Line-height (my) | Weight | Used for |
|---|---|---|---|---|
| display | | 1.5 | | hero headline |
| h1 | | 1.5 | | page title |
| h2 | | 1.5 | | section title |
| body | 16px / 1.5 | 1.7 | 400 | text |
| small | 14px / 1.4 | 1.7 | 400 | labels, helper text |

## Spacing

Base 4px: 4, 8, 12, 16, 24, 32, 48, 64.
- Inside a control: 8 to 12. Between related items: 8 to 16. Between sections: 48 to 64.

## Radius and shadow

- Radius: <sm / md / lg values>
- Shadow: <level 1 for cards, level 2 for menus and dialogs>

## Layout

| Breakpoint | Page padding | Columns | Content max width |
|---|---|---|---|
| phone (< 640) | 16 | 1 | 100% |
| tablet (≥ 768) | 24 | | |
| desktop (≥ 1024) | 32 | | <e.g. 1200px> |

## Components

- **Buttons:** one primary per screen; secondary for other actions; destructive only for delete; text buttons
  for low-priority links.
- **Cards:** <when to use, padding, border or shadow>
- **Forms:** labels above inputs; helper text below; error text replaces helper text; submit button at the end,
  full width on phones.
- **Tables vs cards:** tables on desktop for data to compare; cards on phones.
- **Dialogs vs pages:** dialogs only for short, focused tasks.
- **Empty state:** icon, one line on what goes here, the primary action to add the first item.
- **Loading:** skeletons shaped like the content, not spinners, for page content.

## Writing

- Tone: <friendly, short, …>
- Action words: Save / သိမ်းမည်, Cancel / မလုပ်တော့ပါ, Delete / ဖျက်မည်, …

## Do not

- Raw hex colors or arbitrary Tailwind values in components
- More than one primary button on a screen
- New components when an existing one fits
