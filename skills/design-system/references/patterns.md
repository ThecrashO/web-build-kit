# Page and component patterns

Proven layouts for the pages most websites and apps need. Pick the pattern, then fill it with the project's
content and `DESIGN.md` tokens. Build them from shadcn/ui components and blocks (`npx shadcn@latest add …`); don't
draw components from scratch.

Wireframes show desktop; the **Phone** line says what changes at 375px.

## Website pages

### Landing page

```
┌ Logo        Features  Pricing  FAQ           [Sign in] [Primary CTA] ┐
│                                                                       │
│   Headline: the result the user gets (max ~8 words)      ┌─────────┐  │
│   One sentence: who it is for and how                     │ product │  │
│   [Primary CTA]  [Secondary]                              │  image  │  │
│   small trust line: "Used by 500+ shops in Yangon"        └─────────┘  │
├───────────────────────────────────────────────────────────────────────┤
│   logos or numbers (social proof)                                     │
├───────────────────────────────────────────────────────────────────────┤
│   3 benefits: icon + title + one sentence, in a row                   │
├───────────────────────────────────────────────────────────────────────┤
│   How it works: 3 numbered steps                                       │
├───────────────────────────────────────────────────────────────────────┤
│   Feature rows: image left / text right, then swapped                  │
├───────────────────────────────────────────────────────────────────────┤
│   Testimonials (2-3 real quotes with name, photo, role)                │
├───────────────────────────────────────────────────────────────────────┤
│   Pricing (or link to it) → FAQ (5-8 questions, accordion)            │
├───────────────────────────────────────────────────────────────────────┤
│   Final CTA band: headline + the same primary CTA                      │
└ Footer: links in 3-4 columns, contact, language switcher, © ──────────┘
```

- One primary CTA, repeated (hero, after features, final band). Same words each time.
- Section spacing 64 to 96px desktop, 48 to 64px phone. Max text width about 65 characters.
- **Phone:** image below the headline; benefits stack; nav becomes a menu sheet; CTA full width.

### Pricing

```
            Simple pricing           [Monthly | Yearly -20%]
┌──────────┐ ┌══════════════┐ ┌──────────┐
│ Free     │ ║ Pro  Popular ║ │ Business │
│ 0 Ks     │ ║ 15,000 Ks/mo ║ │ Contact  │
│ ✓ …      │ ║ ✓ …          ║ │ ✓ …      │
│ [Start]  │ ║ [Start trial]║ │ [Talk]   │
└──────────┘ └══════════════┘ └──────────┘
       Comparison table (optional) → FAQ about billing
```

- 2 to 4 plans; highlight one (border in `primary`, "Popular" badge). Primary button only on that one.
- Show price in the user's currency; say what happens after a trial.
- **Phone:** plans stack, highlighted plan first.

### Article / blog post

- Single column, max 680px, body 18px. Title, author, date, reading time, cover image.
- Table of contents on the side for long posts (hidden on phone). Related posts at the end.

### Contact

- Short form (name, email or phone, message) + map or address + hours + phone link (`tel:`) + Viber/Telegram/
  Messenger links where the audience uses them. Confirm on submit; protect against spam.

### 404 and error pages

- Plain sentence of what happened, a button home, a search or main links. Same header and footer as the site.

## App pages

### App shell

```
┌──────────┬────────────────────────────────────────────────┐
│ Logo     │ Page title              [search] [🔔] [avatar] │
│          ├────────────────────────────────────────────────┤
│ ▸ Home   │                                                │
│ ▸ Orders │            page content                        │
│ ▸ Items  │                                                │
│ ▸ Report │                                                │
│          │                                                │
│ Settings │                                                │
└──────────┴────────────────────────────────────────────────┘
```

- Sidebar for 5+ sections (shadcn `sidebar` block); top tabs for 2 to 4.
- **Phone:** bottom tab bar with the 3 to 5 most used sections, or a menu sheet; page title in the top bar.

### Dashboard

```
 Overview                                   [date range ▾] [Primary action]
┌────────┐┌────────┐┌────────┐┌────────┐
│ KPI    ││ KPI    ││ KPI    ││ KPI    │   number + change vs last period
└────────┘└────────┘└────────┘└────────┘
┌─────────────────────────────┐┌────────────────┐
│ main chart (trend)          ││ needs attention │  short list of items to act on
└─────────────────────────────┘└────────────────┘
┌──────────────────────────────────────────────┐
│ recent activity table (5-10 rows) [View all]  │
└──────────────────────────────────────────────┘
```

- 3 to 4 KPIs that drive decisions; each says the period and the change.
- "Needs attention" beats more charts: show what the user should do today.
- **Phone:** KPIs 2 per row, chart full width, table becomes a card list.

### List (index) page

```
 Orders                                        [+ New order]
 [search……………]  [Status ▾] [Date ▾]   Clear filters
┌────┬──────────┬──────────┬─────────┬────────┬───┐
│ ☐  │ Customer │ Date     │ Total   │ Status │ ⋯ │
├────┼──────────┼──────────┼─────────┼────────┼───┤
│ …  rows, sortable headers, row click opens detail  │
└──────────────────────────────────────────────────┘
 Showing 1-20 of 312                   ‹ 1 2 3 … ›
```

- Search + 2 to 3 filters visible; more in a "Filters" sheet. Filters live in the URL.
- Status as colored badges with text (not color alone). Row actions in a `⋯` menu.
- Bulk actions appear only when rows are selected.
- **Phone:** each row becomes a card (title, 2 key facts, status); filters in a sheet.

### Detail page

- Header: title, status badge, key facts, main action + `⋯` for the rest. Breadcrumb back to the list.
- Body: sections or tabs (Overview, Activity, Settings). Danger actions at the bottom, in red, with confirm.

### Create / edit form

- One column, max 640px, labels above inputs, related fields grouped with a heading.
- Required is the default; mark optional fields "(optional)".
- Long forms: steps with a progress indicator, or sections with save per section.
- Buttons at the end: primary on the right (desktop), full width on phone. Warn before leaving with unsaved
  changes.

### Settings

- Side navigation (Profile, Account, Notifications, Billing, Team) on desktop; a list that opens each page on
  phone. Each section saves on its own with a clear "Saved" message.

### Sign in / sign up

- Centered card, max 400px: logo, title, social buttons (if used), divider, email + password, primary button,
  link to the other form. Password show/hide. Errors say what to do. Don't clear the form on error.

### Onboarding

- 3 to 5 steps max; one question per screen; skip where possible; end on the first useful screen, not a tour.
- Empty states afterwards teach the rest.

### Booking / checkout flow

```
 ① Choose  ─  ② Details  ─  ③ Pay  ─  ④ Done
┌───────────────────────────┐ ┌──────────────┐
│ current step form          │ │ summary      │  sticky on desktop
│                            │ │ item, date   │
│ [Back]          [Continue] │ │ total        │
└───────────────────────────┘ └──────────────┘
```

- Show the total all the time. Guest checkout when possible. Confirmation page + email/SMS with the details.
- **Phone:** summary collapses into a bar above the button.

## States every screen needs

| State | Show |
|---|---|
| Empty (first use) | Icon or small illustration, one line on what goes here, the primary action to add the first item |
| Empty (no results) | "No results for …", a button to clear filters |
| Loading | Skeletons shaped like the content; a spinner only inside buttons |
| Error | What went wrong in plain words, a Retry button; keep the user's input |
| Success | A toast for small actions; a page or dialog for big ones (payment, booking) |
| No permission | Why, and who to ask |
| Offline / slow | Keep what's loaded; say it will retry |

## Component choices

| Need | Use | Not |
|---|---|---|
| Confirm a destructive action | AlertDialog naming the thing ("Delete order #1024?") | A generic "Are you sure?" |
| Short task without leaving the page | Dialog (desktop), Sheet/Drawer (phone) | A new page |
| Long or multi-step task | Its own page | A dialog with scrolling |
| Pick 1 of 2 to 5 | Radio group or segmented control | A dropdown |
| Pick 1 of many | Select; Combobox with search past ~10 | Radio list |
| On/off that applies now | Switch | Checkbox + Save |
| Status | Badge with text | Color dot alone |
| Feedback after an action | Toast (sonner) | alert() |
| Help for a field | Helper text under it | A tooltip the user must find |
| Many numbers to compare | Table | Cards |
| Browsing visual items | Card grid | Table |

## Myanmar-specific

- Leave 30 to 40% extra room in buttons, tabs and menus for Myanmar labels; allow 2-line buttons on phone, but
  keep top menu labels on one line (shorter words or fewer items).
- Hero and promo banners: real Myanmar text over the image, never text inside the image file.
- Dates: show both formats where it helps (12 Dec 2026 / ၁၂ ဒီဇင်ဘာ ၂၀၂၆); currency "Ks" or "ကျပ်" with thousands
  separators.
- Phone numbers: accept 09…, +959…; `tel:` links; Viber and Telegram are common contact channels.
- Payment: show the local wallets the project supports (as decided in the spec) with their real logos.
