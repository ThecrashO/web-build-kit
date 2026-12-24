// Builds skills/design-system/references/presets.md and assets/gallery.html from assets/presets.json,
// and fails if any color pair misses its contrast target.
// Usage: node scripts/build-design-presets.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skill = join(root, "skills/design-system");
const { presets } = JSON.parse(readFileSync(join(skill, "assets/presets.json"), "utf8"));

const TOKENS = [
  "background", "foreground", "card", "card-foreground", "primary", "primary-foreground",
  "secondary", "secondary-foreground", "muted", "muted-foreground", "accent", "accent-foreground",
  "destructive", "border", "input", "ring",
];
// [text, on, minimum ratio, what it is]
const PAIRS = [
  ["foreground", "background", 4.5, "body text"],
  ["card-foreground", "card", 4.5, "text on cards"],
  ["foreground", "muted", 4.5, "text on muted surfaces"],
  ["primary-foreground", "primary", 4.5, "primary button text"],
  ["primary", "background", 4.5, "links"],
  ["secondary-foreground", "secondary", 4.5, "secondary button text"],
  ["muted-foreground", "background", 4.5, "helper text"],
  ["muted-foreground", "muted", 4.5, "helper text on muted"],
  ["accent-foreground", "accent", 4.5, "hover and selected text"],
  ["destructive", "background", 4.5, "error text and delete button"],
  ["ring", "background", 3, "focus outline"],
];
// Myanmar Unicode fonts on Google Fonts, with the weights they offer (checked 2026-12).
const MM_FONTS = {
  "Noto Sans Myanmar": { weights: "400;600;700", style: "clean sans", bestFor: "body text and app UI; the safe default" },
  "Noto Serif Myanmar": { weights: "400;600;700", style: "serif with stroke contrast", bestFor: "headings on editorial, cultural and premium sites" },
  Padauk: { weights: "400;700", style: "traditional book style, very readable", bestFor: "long reading, education, religious and community sites" },
};
// Fonts that make a page look AI-generated because every agent defaults to them. Not allowed in presets.
const DEFAULT_FONTS = ["Inter", "Roboto", "Open Sans", "Lato", "IBM Plex Sans", "IBM Plex Serif", "IBM Plex Mono",
  "Instrument Serif", "JetBrains Mono", "Fraunces", "Playfair Display", "Cormorant", "Cormorant Garamond"];
const SHAPES = { pill: "pill buttons", rounded: "rounded buttons", square: "square buttons" };
const SURFACES = {
  bordered: "cards with a thin border, no shadow",
  "soft-shadow": "cards on a soft shadow, no border (border in dark mode)",
  flat: "flat cards on the muted color, no border or shadow",
};

const lum = (hex) => {
  const c = hex.replace("#", "").match(/../g).map((h) => parseInt(h, 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

let failures = 0;
const fail = (msg) => { console.error(msg); failures++; };
const checks = {};
for (const p of presets) {
  for (const k of ["id", "name", "description", "feel", "useFor", "avoidFor", "radius", "density"])
    if (!p[k]) fail(`${p.id}: missing ${k}`);
  if (!Array.isArray(p.personality) || !p.personality.length) fail(`${p.id}: missing personality`);
  for (const k of ["heading", "body"]) if (!p.fonts?.[k]) fail(`${p.id}: missing fonts.${k}`);
  for (const k of ["heading", "body"])
    if (DEFAULT_FONTS.includes(p.fonts?.[k])) fail(`${p.id}: fonts.${k} "${p.fonts[k]}" is a generic AI default; pick a distinctive font`);
  for (const k of ["myanmarHeading", "myanmarBody"])
    if (!MM_FONTS[p.fonts?.[k]]) fail(`${p.id}: fonts.${k} must be one of ${Object.keys(MM_FONTS).join(", ")}`);
  if (!SHAPES[p.buttonShape]) fail(`${p.id}: buttonShape must be ${Object.keys(SHAPES).join("|")}`);
  if (!SURFACES[p.surface]) fail(`${p.id}: surface must be ${Object.keys(SURFACES).join("|")}`);
  for (const mode of ["light", "dark"]) {
    for (const t of TOKENS) if (!/^#[0-9a-f]{6}$/i.test(p[mode]?.[t] ?? "")) fail(`${p.id} ${mode}: missing or bad ${t}`);
    if (failures) continue;
    checks[`${p.id}.${mode}`] = PAIRS.map(([fg, bg, min, what]) => {
      const r = ratio(p[mode][fg], p[mode][bg]);
      if (r < min) fail(`${p.id} ${mode}: ${fg} on ${bg} = ${r.toFixed(2)} < ${min}`);
      return { r };
    });
  }
}
if (failures) { console.error(`${failures} problem(s). Nothing written.`); process.exit(1); }

const fontsOf = (p) => [...new Set([p.fonts.heading, p.fonts.body])];
const mmFontsOf = (p) => [...new Set([p.fonts.myanmarHeading, p.fonts.myanmarBody])];
const cssBlock = (p) =>
  [":root {", `  --radius: ${p.radius};`, ...TOKENS.map((t) => `  --${t}: ${p.light[t]};`), "}",
   ".dark {", ...TOKENS.map((t) => `  --${t}: ${p.dark[t]};`), "}"].join("\n");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---------- presets.md ----------
const md = [
  "# Design presets",
  "",
  "<!-- Generated by scripts/build-design-presets.mjs from assets/presets.json. Do not edit by hand. -->",
  "",
  "A catalog of ready-made design systems. Every color pair is checked for contrast (text 4.5:1, focus ring",
  "3:1) in light and dark. The human browses them in [../assets/gallery.html](../assets/gallery.html).",
  "",
  "| Preset | Personality | Use for | Avoid for | Fonts | Myanmar fonts | Shape | Density |",
  "|---|---|---|---|---|---|---|---|",
  ...presets.map((p) =>
    `| \`${p.id}\` | ${p.personality.join(", ")} | ${p.useFor} | ${p.avoidFor} | ${fontsOf(p).join(" + ")} | ${mmFontsOf(p).join(" + ")} | ${p.radius}, ${p.buttonShape} buttons, ${p.surface} cards | ${p.density} |`),
  "",
  "## How to apply a preset",
  "",
  "1. Copy its CSS block into the `:root` and `.dark` rules of `app/globals.css`, replacing the values shadcn/ui",
  "   generated. Keep the rest of the file (the `@theme` mapping, chart and sidebar tokens). Derive `popover`",
  "   from `card`, and chart and sidebar colors from the palette.",
  "2. Load the Latin and Myanmar fonts with `next/font/google` and put the Myanmar font right after the Latin",
  "   one in each font stack, so Myanmar text falls through to it. Setup, weights and Pyidaungsu:",
  "   [myanmar-fonts.md](myanmar-fonts.md).",
  "3. Shape: `pill` buttons use `rounded-full` in the shadcn Button variants; `square` use `rounded-sm`;",
  "   `rounded` keep the default `rounded-md`.",
  "4. Surface: `bordered` cards keep the Card border and drop the shadow; `soft-shadow` cards drop the border",
  "   and use a soft, wide shadow (keep the border in dark mode); `flat` cards use `bg-muted` with no border or",
  "   shadow.",
  "5. Density: `compact` uses controls h-8 to h-9 and 40px table rows; `airy` uses 64 to 96px between sections",
  "   and h-10 to h-11 controls; `balanced` is in between.",
  "6. Changing only the brand color? Replace `primary` and `ring` (and the `accent` tints), then re-check",
  "   contrast with a contrast checker.",
  "",
  ...presets.flatMap((p) => [
    `## ${p.name} (\`${p.id}\`)`,
    "",
    p.description,
    "",
    `**Personality:** ${p.personality.join(", ")}. **Use for:** ${p.useFor}. **Avoid for:** ${p.avoidFor}.`,
    `**Fonts:** headings ${p.fonts.heading}, body ${p.fonts.body}. **Myanmar:** headings ${p.fonts.myanmarHeading}, body ${p.fonts.myanmarBody}. **Radius:** ${p.radius}.`,
    `**Shape:** ${SHAPES[p.buttonShape]}, ${SURFACES[p.surface]}. **Density:** ${p.density}.`,
    "",
    "```css",
    cssBlock(p),
    "```",
    "",
    "| Pair | Light | Dark | Needs |",
    "|---|---|---|---|",
    ...PAIRS.map(([fg, bg, min, what], i) =>
      `| ${what} (${fg} on ${bg}) | ${checks[`${p.id}.light`][i].r.toFixed(1)} | ${checks[`${p.id}.dark`][i].r.toFixed(1)} | ${min} |`),
    "",
  ]),
].join("\n");
writeFileSync(join(skill, "references/presets.md"), md);

// ---------- gallery.html ----------
const latin = [...new Set(presets.flatMap(fontsOf))];
const families = latin.map((f) => `family=${f.replace(/ /g, "+")}:wght@400;600;700`)
  .concat(Object.entries(MM_FONTS).map(([f, m]) => `family=${f.replace(/ /g, "+")}:wght@${m.weights}`)).join("&");
const PAD = { compact: "12px", balanced: "16px", airy: "24px" };
const BTN = { pill: "999px", rounded: "var(--radius)", square: "2px" };
const varsOf = (p, mode) => TOKENS.map((t) => `--${t}:${p[mode][t]}`).join(";");
const baseVars = (p) => `--radius:${p.radius};--btn-radius:${BTN[p.buttonShape]};--pad:${PAD[p.density]};` +
  `--font-h:'${p.fonts.heading}','${p.fonts.myanmarHeading}',system-ui,sans-serif;` +
  `--font-b:'${p.fonts.body}','${p.fonts.myanmarBody}',system-ui,sans-serif`;
const themeStyles = presets.map((p) =>
  `.t-${p.id}{${baseVars(p)};${varsOf(p, "light")}}.t-${p.id}.dark,.t-${p.id} .dark{${varsOf(p, "dark")}}`).join("\n");

const swatch = (p, mode, t) =>
  `<div class="sw"><span style="background:${p[mode][t]}"></span><b>${t}</b><code>${p[mode][t]}</code></div>`;
const palette = (p) => ["light", "dark"].map((mode) =>
  `<div><h4>${mode === "light" ? "Light" : "Dark"}</h4><div class="swgrid">${TOKENS.map((t) => swatch(p, mode, t)).join("")}</div></div>`).join("");

const components = `
<div class="ui-row"><button class="btn primary">Primary</button><button class="btn secondary">Secondary</button><button class="btn outline">Outline</button><button class="btn ghost">Ghost</button><button class="btn destructive">Delete</button><button class="btn primary sm">Small</button></div>
<div class="ui-cols">
  <div class="card">
    <label>Email</label><input value="name@example.com">
    <label style="margin-top:12px">Phone</label><input class="bad" value="09-12">
    <div class="err">Enter a phone number like 09 123 456 789.</div>
  </div>
  <div class="card">
    <div class="tabs"><span class="on">Upcoming</span><span>Past</span><span>Cancelled</span></div>
    <div class="line"><span>Email reminders</span><i class="switch on"></i></div>
    <div class="line"><span>SMS reminders</span><i class="switch"></i></div>
    <div class="ui-row"><span class="badge">Confirmed</span><span class="badge soft">Pending</span><span class="badge danger">Cancelled</span></div>
  </div>
</div>`;

const showcase = `
<div class="screen">
  <div class="nav"><b class="logo">● Brand</b><span>Menu</span><span>About</span><span>Contact</span><button class="btn primary sm">Book a table</button></div>
  <div class="hero">
    <div><h2>Dinner, booked in seconds</h2><p class="mm">ညစာ စားပွဲကို စက္ကန့်ပိုင်းအတွင်း ကြိုတင်မှာယူပါ</p>
    <p class="muted">Pick a time, add your party size, and get a confirmation by SMS.</p>
    <div class="ui-row"><button class="btn primary">Book now</button><button class="btn outline">See the menu</button></div></div>
    <div class="photo"></div>
  </div>
</div>
<div class="screen app">
  <aside><b class="logo">● Brand</b><span class="on">Overview</span><span>Bookings</span><span>Tables</span><span>Customers</span><span>Settings</span></aside>
  <main>
    <div class="head"><h3>Overview</h3><button class="btn primary sm">+ New booking</button></div>
    <div class="kpis"><div class="card"><small class="muted">Bookings today</small><div class="big">128</div><span class="badge">+12%</span></div>
    <div class="card"><small class="muted">Seats free tonight</small><div class="big">34</div></div>
    <div class="card"><small class="muted">No-shows this week</small><div class="big">3</div></div></div>
    <table><tr><th>Guest</th><th>Time</th><th>Party</th><th>Status</th></tr>
    <tr><td>Aung Aung</td><td>18:30</td><td>4</td><td><span class="badge">Confirmed</span></td></tr>
    <tr class="sel"><td>Su Su</td><td>19:00</td><td>2</td><td><span class="badge soft">Pending</span></td></tr>
    <tr><td>Ko Min</td><td>19:30</td><td>6</td><td><span class="badge">Confirmed</span></td></tr></table>
  </main>
</div>
<div class="screen">
  <div class="steps"><span class="done">① Time</span><span class="on">② Details</span><span>③ Confirm</span></div>
  <div class="ui-cols">
    <div class="card"><label>Name</label><input value="Su Su"><label style="margin-top:12px">Party size</label>
      <div class="seg"><span>1</span><span class="on">2</span><span>3</span><span>4</span><span>5+</span></div>
      <div class="ui-row" style="justify-content:space-between;margin-top:16px"><button class="btn ghost">Back</button><button class="btn primary">Continue</button></div></div>
    <div class="card summary"><small class="muted">Your booking</small><div class="big sm">Fri 18 Dec · 19:00</div><p class="muted">2 guests · Window table</p><p class="mm">အတည်ပြုချက်ကို SMS ဖြင့် ပို့ပေးပါမည်</p></div>
  </div>
</div>`;

const searchOf = (p) => esc([p.name, p.id, p.useFor, p.feel, ...p.personality].join(" ").toLowerCase());
const cardHtml = (p) => `<a class="pcard t-${p.id}" href="#${p.id}" data-search="${searchOf(p)}">
  <div class="thumb"><div class="aa">Aa</div><div class="strip">${["primary", "accent", "secondary", "foreground", "background"].map((t) => `<span style="background:${p.light[t]}"></span>`).join("")}</div><span class="btn primary sm">Button</span></div>
  <div class="pinfo"><h3>${p.name}</h3><p>${esc(p.description)}</p><div class="chips">${p.personality.map((t) => `<span>${t}</span>`).join("")}</div></div></a>`;

const TABS = [["type", "Typography"], ["components", "Components"], ["screens", "Screens"], ["colors", "Colors"], ["code", "Use it"]];
const detailHtml = (p, i) => {
  const prev = presets[(i - 1 + presets.length) % presets.length], next = presets[(i + 1) % presets.length];
  const stage = (inner) => `<div class="stage s-${p.surface}">${inner}</div>`;
  return `<section class="view detail t-${p.id} hide" id="${p.id}">
  <div class="dhead">
    <div><p class="crumb"><a href="#all">Presets</a> / ${p.name}</p><h2>${p.name} <code>${p.id}</code></h2><p>${esc(p.description)}</p>
    <div class="chips">${p.personality.map((t) => `<span>${t}</span>`).join("")}</div></div>
    <div class="modes"><button data-mode="light" class="on">Light</button><button data-mode="dark">Dark</button></div>
  </div>
  <dl class="facts">
    <div><dt>Use for</dt><dd>${p.useFor}</dd></div><div><dt>Avoid for</dt><dd>${p.avoidFor}</dd></div>
    <div><dt>Fonts</dt><dd>${fontsOf(p).join(" + ")}</dd></div><div><dt>Myanmar</dt><dd>${mmFontsOf(p).join(" + ")}</dd></div>
    <div><dt>Shape</dt><dd>radius ${p.radius} · ${p.buttonShape} buttons · ${p.surface} cards</dd></div><div><dt>Density</dt><dd>${p.density}</dd></div>
  </dl>
  <div class="dtabs" role="tablist">${TABS.map(([k, l], j) => `<button role="tab" data-tab="${k}"${j ? "" : ' class="on"'}>${l}</button>`).join("")}</div>
  <div class="panel" data-panel="type">${stage(`<div class="type"><div class="d">Display 48</div><div class="h1">Heading 1 · 32</div><div class="h2">Heading 2 · 24</div><p>Body 16. Clear sentences, comfortable line length, and enough contrast to read anywhere.</p><div class="h2 mmh">မြန်မာ ခေါင်းစဉ် နမူနာ</div><p class="mm">မြန်မာစာ နမူနာ — 94% အရွယ်၊ စာကြောင်းအမြင့် 1.7 ဖြင့် ဖတ်ရလွယ်ကူစေသည်။</p><small class="muted">Small 14 · helper text and labels</small></div>`)}</div>
  <div class="panel hide" data-panel="components">${stage(components)}</div>
  <div class="panel hide" data-panel="screens">${stage(showcase)}</div>
  <div class="panel hide" data-panel="colors"><div class="palette">${palette(p)}</div></div>
  <div class="panel hide" data-panel="code"><div class="use"><p>Tell your agent: <code>Use the design-system skill with the ${p.id} preset.</code></p><pre>${esc(cssBlock(p))}</pre></div></div>
  <nav class="pager"><a href="#${prev.id}">← ${prev.name}</a><a href="#${next.id}">${next.name} →</a></nav>
</section>`;
};

const html = `<!DOCTYPE html>
<!-- Generated by scripts/build-design-presets.mjs from presets.json. Do not edit by hand. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>web-build-kit design presets</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${families}&display=swap" rel="stylesheet">
<style>
${themeStyles}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:system-ui,sans-serif;background:#f6f6f7;color:#18181b}
.app{display:grid;grid-template-columns:264px minmax(0,1fr);min-height:100vh}
.side{position:sticky;top:0;height:100vh;overflow-y:auto;overflow-x:hidden;background:#fff;border-right:1px solid #e4e4e7;padding:20px 12px 24px;display:flex;flex-direction:column;gap:14px}
.brand{padding:0 8px}.brand b{display:block;font-size:17px}.brand span{font-size:13px;color:#71717a}
.side input{height:36px;border:1px solid #d4d4d8;border-radius:8px;padding:0 10px;font:inherit;font-size:14px;margin:0 4px}
.side nav{display:flex;flex-direction:column;gap:1px}
.side .grp{font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#a1a1aa;margin:14px 8px 6px}
.side nav a{display:flex;align-items:center;gap:10px;padding:7px 8px;border-radius:8px;color:#3f3f46;text-decoration:none;font-size:14px}
.side nav a:hover{background:#f4f4f5}.side nav a.on{background:#18181b;color:#fff}
.side nav a i{width:12px;height:12px;border-radius:4px;flex-shrink:0;border:1px solid rgba(0,0,0,.1)}
.side .count{margin-left:auto;font-size:12px;color:#a1a1aa}.side nav a.on .count{color:#d4d4d8}
.howto{margin-top:auto;font-size:12px;line-height:1.5;color:#52525b;background:#f6f6f7;border-radius:10px;padding:12px}.howto p{margin:4px 0 0}
.howto code{font-size:11px;word-break:break-word}
.app>div{min-width:0}.topbar{display:none}.scrim{display:none;position:fixed;inset:0;background:rgba(0,0,0,.3);z-index:20}
.main{padding:36px 44px 72px;max-width:1180px;width:100%}
.view>header h1,.view>h1{font-size:30px;margin:0 0 8px}.lead{color:#52525b;margin:0 0 16px;max-width:720px;line-height:1.6}
@media(max-width:860px){.app{grid-template-columns:1fr}
  .side{position:fixed;inset:0 auto 0 0;width:280px;z-index:30;transform:translateX(-100%);transition:transform .2s;box-shadow:0 0 40px rgba(0,0,0,.15)}
  body.open .side{transform:none}body.open .scrim{display:block}
  .topbar{display:flex;gap:12px;align-items:center;position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid #e4e4e7;padding:10px 16px}
  .topbar button{height:36px;border:1px solid #d4d4d8;background:#fff;border-radius:8px;padding:0 12px;font:inherit;cursor:pointer}
  .main{padding:24px 16px 56px}.main .facts{grid-template-columns:1fr 1fr}.main .stage{padding:16px}}
.find{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:20px 0}
.find input{flex:1;min-width:220px;height:40px;border:1px solid #d4d4d8;border-radius:8px;padding:0 12px;font:inherit}
.find button{height:32px;border:1px solid #d4d4d8;background:#fff;border-radius:999px;padding:0 12px;cursor:pointer;font:inherit;font-size:13px}
.find button.on{background:#18181b;color:#fff;border-color:#18181b}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px;padding-bottom:48px}
.pcard{display:block;text-decoration:none;color:#18181b;background:#fff;border:1px solid #e4e4e7;border-radius:14px;overflow:hidden;transition:transform .15s,box-shadow .15s}
.pcard:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(0,0,0,.08)}
.thumb{background:var(--background);height:130px;display:flex;align-items:center;justify-content:space-between;padding:20px;gap:12px;border-bottom:1px solid #e4e4e7}
.thumb .aa{font:700 44px var(--font-h);color:var(--foreground)}.thumb .strip{display:flex;flex-direction:column;gap:3px}
.thumb .strip span{width:44px;height:12px;border-radius:3px;border:1px solid rgba(0,0,0,.08)}
.pinfo{padding:14px 16px 16px}.pinfo h3{margin:0 0 6px;font-size:16px}.pinfo p{margin:0 0 10px;font-size:13px;color:#52525b;line-height:1.5}
.chips{display:flex;flex-wrap:wrap;gap:4px}.chips span{font-size:11px;padding:2px 8px;border-radius:999px;background:#f4f4f5;color:#3f3f46}
.crumb{font-size:13px;color:#71717a;margin:0}.crumb a{color:#71717a}
.facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1px;background:#e4e4e7;border:1px solid #e4e4e7;border-radius:12px;overflow:hidden;margin:20px 0}
.facts div{background:#fff;padding:10px 14px}.facts dt{font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:#a1a1aa}.facts dd{margin:2px 0 0;font-size:13px;color:#3f3f46;line-height:1.5}
.dtabs{display:flex;gap:4px;border-bottom:1px solid #e4e4e7;margin:8px 0 20px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
.dtabs button{border:0;background:none;padding:10px 14px;font:inherit;font-size:14px;color:#71717a;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap}
.dtabs button.on{color:#18181b;border-bottom-color:#18181b;font-weight:600}
.pager{display:flex;justify-content:space-between;gap:12px;margin-top:32px;padding-top:16px;border-top:1px solid #e4e4e7}
.pager a{font-size:14px;color:#3f3f46;text-decoration:none;padding:8px 12px;border:1px solid #e4e4e7;border-radius:8px;background:#fff}.pager a:hover{background:#f4f4f5}
.dhead{display:flex;justify-content:space-between;gap:24px;align-items:flex-start}.dhead h2{margin:8px 0;font-size:28px}.dhead h2 code{font-size:14px;color:#71717a}
.dhead p{color:#3f3f46;max-width:720px;margin:6px 0 10px}.dhead .meta{font-size:13px;color:#52525b;line-height:1.7}
.back{font-size:13px;color:#52525b}.modes{display:flex;border:1px solid #d4d4d8;border-radius:999px;padding:3px;background:#fff;flex-shrink:0}
.modes button{border:0;background:none;padding:6px 14px;border-radius:999px;cursor:pointer;font:inherit;font-size:13px}.modes button.on{background:#18181b;color:#fff}
.detail h4{margin:28px 0 10px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#71717a}
.stage{background:var(--background);color:var(--foreground);font-family:var(--font-b);border-radius:16px;padding:24px;border:1px solid var(--border)}
.stage h4{color:var(--muted-foreground)}
.type .d{font:700 48px/1.1 var(--font-h)}.type .h1{font:700 32px/1.2 var(--font-h);margin-top:8px}.type .h2{font:600 24px/1.3 var(--font-h);margin-top:8px}
.type p{max-width:640px;line-height:1.6}.mm{font-family:var(--font-b);line-height:1.7;font-size:.94em}.mmh{line-height:1.5 !important;margin-top:12px;font-size:22px !important;font-weight:600 !important}
.muted{color:var(--muted-foreground)}
.ui-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}
.ui-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.ui-cols{grid-template-columns:1fr}.dhead{flex-direction:column}}
.btn{font:600 14px var(--font-b);height:40px;padding:0 18px;border-radius:var(--btn-radius);border:1px solid transparent;cursor:pointer;display:inline-flex;align-items:center;white-space:nowrap}
.btn.sm{height:32px;padding:0 12px;font-size:13px}
.btn.primary{background:var(--primary);color:var(--primary-foreground)}.btn.secondary{background:var(--secondary);color:var(--secondary-foreground)}
.btn.outline{background:transparent;color:var(--foreground);border-color:var(--input)}.btn.ghost{background:transparent;color:var(--foreground)}
.btn.ghost:hover,.btn.outline:hover{background:var(--accent);color:var(--accent-foreground)}.btn.destructive{background:var(--destructive);color:var(--background)}
.btn:focus-visible{outline:2px solid var(--ring);outline-offset:2px}
.card{background:var(--card);color:var(--card-foreground);border-radius:var(--radius);padding:var(--pad)}
.s-bordered .card{border:1px solid var(--border)}
.s-soft-shadow .card{box-shadow:0 1px 2px rgba(0,0,0,.04),0 8px 28px rgba(0,0,0,.08);border:1px solid transparent}
.dark .s-soft-shadow .card,.s-soft-shadow.dark .card{border-color:var(--border);box-shadow:none}
.s-flat .card{background:var(--muted);color:var(--foreground)}
label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
input{width:100%;height:40px;border:1px solid var(--input);border-radius:var(--radius);background:var(--background);color:var(--foreground);padding:0 12px;font:inherit}
input:focus{outline:2px solid var(--ring);outline-offset:1px}input.bad{border-color:var(--destructive)}.err{color:var(--destructive);font-size:13px;margin-top:6px}
.tabs{display:flex;gap:4px;background:var(--muted);padding:4px;border-radius:var(--radius);margin-bottom:12px;font-size:13px}
.tabs span{padding:6px 12px;border-radius:calc(var(--radius) - 2px);color:var(--muted-foreground)}.tabs span.on{background:var(--background);color:var(--foreground);font-weight:600}
.line{display:flex;justify-content:space-between;align-items:center;padding:8px 0;font-size:14px}
.switch{width:36px;height:20px;border-radius:999px;background:var(--input);position:relative}.switch:after{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;background:var(--background)}
.switch.on{background:var(--primary)}.switch.on:after{left:18px;background:var(--primary-foreground)}
.badge{font-size:12px;padding:2px 9px;border-radius:999px;background:var(--accent);color:var(--accent-foreground);font-weight:600}
.badge.soft{background:var(--secondary);color:var(--secondary-foreground)}.badge.danger{background:transparent;color:var(--destructive);border:1px solid var(--destructive)}
.screen{border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;margin-bottom:16px;padding:var(--pad);background:var(--background)}
.screen .nav{display:flex;gap:18px;align-items:center;font-size:14px;padding-bottom:var(--pad);border-bottom:1px solid var(--border)}
.screen .nav span{color:var(--muted-foreground)}.logo{font-family:var(--font-h);margin-right:auto;color:var(--primary)}
.hero{display:grid;grid-template-columns:1.2fr 1fr;gap:24px;align-items:center;padding:28px 8px}
.hero h2{font:700 36px/1.15 var(--font-h);margin:0 0 6px}.hero p{margin:6px 0}
.photo{height:200px;border-radius:var(--radius);background:linear-gradient(135deg,var(--accent),var(--primary));opacity:.9}
.screen.app{display:grid;grid-template-columns:170px 1fr;padding:0}
.screen.app aside{border-right:1px solid var(--border);padding:var(--pad);display:flex;flex-direction:column;gap:2px;font-size:14px;background:var(--card)}
.screen.app aside .logo{margin:0 0 12px}.screen.app aside span{padding:7px 10px;border-radius:var(--radius);color:var(--muted-foreground)}
.screen.app aside span.on{background:var(--accent);color:var(--accent-foreground);font-weight:600}
.screen.app main{padding:var(--pad)}.head{display:flex;justify-content:space-between;align-items:center}.head h3{font:600 20px var(--font-h);margin:0}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0}.big{font:700 28px var(--font-h);margin:2px 0}.big.sm{font-size:20px}
table{width:100%;border-collapse:collapse;font-size:14px}th{text-align:left;color:var(--muted-foreground);font-weight:600;font-size:13px}
th,td{padding:9px 10px;border-bottom:1px solid var(--border)}tr.sel td{background:var(--accent);color:var(--accent-foreground)}
.steps{display:flex;gap:8px;margin-bottom:var(--pad);font-size:13px}.steps span{flex:1;padding:8px;border-radius:var(--radius);background:var(--muted);color:var(--muted-foreground);text-align:center}
.steps span.on{background:var(--primary);color:var(--primary-foreground);font-weight:600}.steps span.done{background:var(--accent);color:var(--accent-foreground)}
.seg{display:flex;gap:6px}.seg span{flex:1;text-align:center;padding:8px 0;border:1px solid var(--input);border-radius:var(--btn-radius);font-size:14px}
.seg span.on{background:var(--primary);color:var(--primary-foreground);border-color:var(--primary)}
.summary{border:1px solid var(--primary) !important}
@media(max-width:760px){.screen .nav{flex-wrap:wrap;gap:10px 14px}.hero,.screen.app{grid-template-columns:1fr}.screen.app aside{flex-direction:row;overflow:auto;border-right:0;border-bottom:1px solid var(--border)}.kpis{grid-template-columns:1fr}}
.palette{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.palette{grid-template-columns:1fr}}
.palette h4{margin:0 0 8px}.swgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
.sw{display:flex;align-items:center;gap:8px;font-size:12px;background:#fff;border:1px solid #e4e4e7;border-radius:8px;padding:6px}
.sw span{width:26px;height:26px;border-radius:6px;border:1px solid rgba(0,0,0,.12);flex-shrink:0}.sw b{font-weight:600;flex:1}.sw code{color:#71717a}
.use{background:#fff;border:1px solid #e4e4e7;border-radius:12px;padding:16px}.use p{margin:0 0 8px}
.use pre{background:#18181b;color:#e4e4e7;padding:14px;border-radius:8px;overflow:auto;font-size:12px}
.hide{display:none !important}
.mmgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.mmcard{background:#fff;border:1px solid #e4e4e7;border-radius:14px;padding:18px;line-height:1.7}
.mmname{font:600 15px system-ui,sans-serif}.mmmeta{font:12px/1.5 system-ui,sans-serif;color:#71717a;margin-bottom:8px}
.mmhead{font-size:26px;font-weight:600;line-height:1.5}.mmcard p{margin:6px 0;font-size:15px}
.mmsize{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin-top:16px}
.mmsize .mmcard p{font-family:'Noto Sans Myanmar',system-ui;margin:4px 0}.mmsize .en{font:16px/1.6 system-ui,sans-serif;margin:0}
.mmsize .tag{font:600 12px/1.5 system-ui,sans-serif;color:#71717a;margin-bottom:6px}
.mmbest{font:13px/1.5 system-ui,sans-serif;color:#3f3f46;border-top:1px solid #f4f4f5;padding-top:10px;margin-top:10px}
</style></head><body>
<div class="app">
<aside class="side" id="side" aria-label="Design library">
  <div class="brand"><b>web-build-kit</b><span>Design library</span></div>
  <input id="q" type="search" placeholder="Search presets…" aria-label="Search presets">
  <nav>
    <p class="grp">Browse</p>
    <a href="#all">All presets <span class="count">${presets.length}</span></a>
    <p class="grp">Myanmar</p>
    <a href="#myanmar-fonts">Myanmar fonts</a>
    <a href="#myanmar-size">Myanmar size</a>
    <p class="grp">Presets</p>
    ${presets.map((p) => `<a class="pl" href="#${p.id}" data-search="${searchOf(p)}"><i style="background:${p.light.primary}"></i>${p.name}</a>`).join("\n    ")}
  </nav>
  <div class="howto"><b>How to use</b><p>Pick a preset, then tell your agent: <code>Use the design-system skill with the &lt;id&gt; preset.</code></p></div>
</aside>
<div class="scrim" id="scrim"></div>
<div>
<div class="topbar"><button id="menu" aria-controls="side" aria-expanded="false">☰ Menu</button><b>web-build-kit design library</b></div>
<main class="main">
<section class="view" id="all">
<header><h1>Design presets</h1>
<p class="lead">${presets.length} ready-made design systems for web-build-kit projects. Each has its own colors, fonts, shapes and density, in light and dark, with English and Myanmar text. Every color pair passes contrast checks.</p></header>
<div class="find">${["calm", "bold", "warm", "serious", "dense", "elegant"].map((t) => `<button data-tag="${t}">${t}</button>`).join("")}</div>
<div class="grid" id="grid">${presets.map(cardHtml).join("")}</div>
<p class="lead" id="none" hidden>No preset matches. Clear the search or pick another tag.</p>
</section>
<section class="view hide" id="myanmar-fonts"><h1>Myanmar fonts</h1>
<p class="lead">Three Unicode Myanmar fonts that load from Google Fonts with <code>next/font/google</code>, plus Pyidaungsu. Each preset picks one for headings and one for body text; any preset can switch.</p>
<div class="mmgrid">${Object.entries(MM_FONTS).map(([f, m]) => `<div class="mmcard" style="font-family:'${f}',system-ui">
<div class="mmname">${f}</div><div class="mmmeta">${m.style} · weights ${m.weights.replace(/;/g, ", ")}</div>
<div class="mmhead">ကြိုဆိုပါတယ်</div>
<p>စားပွဲကို စက္ကန့်ပိုင်းအတွင်း ကြိုတင်မှာယူနိုင်ပါသည်။ အတည်ပြုချက်ကို SMS ဖြင့် ပို့ပေးပါမည်။ ၁၂ ဒီဇင်ဘာ ၂၀၂၆ · ၁၅,၀၀၀ ကျပ်</p>
<p style="font-weight:600">ယခုပဲ မှာယူပါ</p>
<div class="mmbest"><b>Best for:</b> ${m.bestFor}</div></div>`).join("")}
<div class="mmcard" style="font-family:Pyidaungsu,'Myanmar Text','Myanmar Sangam MN','Myanmar MN',system-ui">
<div class="mmname">Pyidaungsu and system fonts</div><div class="mmmeta">not on Google Fonts · shows here only if installed on this computer</div>
<div class="mmhead">ကြိုဆိုပါတယ်</div>
<p>စားပွဲကို စက္ကန့်ပိုင်းအတွင်း ကြိုတင်မှာယူနိုင်ပါသည်။ အတည်ပြုချက်ကို SMS ဖြင့် ပို့ပေးပါမည်။ ၁၂ ဒီဇင်ဘာ ၂၀၂၆ · ၁၅,၀၀၀ ကျပ်</p>
<p style="font-weight:600">ယခုပဲ မှာယူပါ</p>
<div class="mmbest"><b>Pyidaungsu:</b> the official standard font; host the file and load it with <code>next/font/local</code>. <b>Myanmar Text</b> (Windows) and <b>Myanmar Sangam MN</b> (Apple) are only fallbacks.</div></div>
</div>
</section>
<section class="view hide" id="myanmar-size"><h1>Myanmar size</h1>
<p class="lead">At the same size, Myanmar looks bigger and heavier than English. Set it a little smaller: 94% is the default (token <code>--mm-scale</code>), between 88% and 100%; that gives the 15px body text Myanmar news and telecom sites use. Line-height 1.7. Myanmar body never goes under 14px, and form fields stay at 16px.</p>
<div class="mmsize"><div class="mmcard"><div class="tag">100% · same size as English (looks bigger)</div><p class="en">Book a table in seconds. Fri 18 Dec · 2 guests</p><p style="font-size:16.0px">စားပွဲကို စက္ကန့်ပိုင်းအတွင်း ကြိုတင်မှာယူပါ။ သောကြာ ၁၈ ဒီဇင်ဘာ · ၂ ယောက်</p></div><div class="mmcard"><div class="tag">94% · default</div><p class="en">Book a table in seconds. Fri 18 Dec · 2 guests</p><p style="font-size:15px">စားပွဲကို စက္ကန့်ပိုင်းအတွင်း ကြိုတင်မှာယူပါ။ သောကြာ ၁၈ ဒီဇင်ဘာ · ၂ ယောက်</p></div><div class="mmcard"><div class="tag">88% · smallest allowed</div><p class="en">Book a table in seconds. Fri 18 Dec · 2 guests</p><p style="font-size:14.1px">စားပွဲကို စက္ကန့်ပိုင်းအတွင်း ကြိုတင်မှာယူပါ။ သောကြာ ၁၈ ဒီဇင်ဘာ · ၂ ယောက်</p></div></div></section>
${presets.map(detailHtml).join("\n")}
</main></div></div>
<script>
function show(){var id=decodeURIComponent(location.hash.slice(1))||"all",v=document.getElementById(id);
  if(!v||!v.classList.contains("view")){id="all";v=document.getElementById("all");}
  document.querySelectorAll(".view").forEach(function(x){x.classList.toggle("hide",x!==v)});
  document.querySelectorAll(".side nav a").forEach(function(a){var on=a.getAttribute("href")==="#"+id;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  document.title=(id==="all"?"Design presets":v.querySelector("h1,h2").firstChild.textContent.trim())+" · web-build-kit";
  setMenu(false);window.scrollTo(0,0);}
function setMenu(o){document.body.classList.toggle("open",o);document.getElementById("menu").setAttribute("aria-expanded",o)}
document.getElementById("menu").onclick=function(){setMenu(!document.body.classList.contains("open"))};
document.getElementById("scrim").onclick=function(){setMenu(false)};
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});
window.addEventListener("hashchange",show);
document.querySelectorAll(".detail").forEach(function(d){
  d.querySelectorAll(".modes button").forEach(function(b){b.onclick=function(){
    d.querySelectorAll(".modes button").forEach(function(x){x.classList.toggle("on",x===b)});
    d.querySelectorAll(".stage").forEach(function(st){st.classList.toggle("dark",b.dataset.mode==="dark")});};});
  d.querySelectorAll(".dtabs button").forEach(function(b){b.onclick=function(){
    d.querySelectorAll(".dtabs button").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b)});
    d.querySelectorAll(".panel").forEach(function(p){p.classList.toggle("hide",p.dataset.panel!==b.dataset.tab)});};});});
var q=document.getElementById("q"),tag="";
function filter(){var s=(q.value+" "+tag).trim().toLowerCase().split(/\\s+/).filter(Boolean),n=0;
  function ok(el){return s.every(function(w){return el.dataset.search.indexOf(w)>=0})}
  document.querySelectorAll(".pcard").forEach(function(c){var m=ok(c);c.classList.toggle("hide",!m);if(m)n++});
  document.querySelectorAll(".pl").forEach(function(a){a.classList.toggle("hide",!ok(a))});
  document.getElementById("none").hidden=n>0;}
q.oninput=function(){filter();if(q.value&&location.hash&&location.hash!=="#all")location.hash="all";};
document.querySelectorAll(".find button").forEach(function(b){b.onclick=function(){tag=tag===b.dataset.tag?"":b.dataset.tag;
  document.querySelectorAll(".find button").forEach(function(x){x.classList.toggle("on",x.dataset.tag===tag)});filter();};});
show();
</script>
</body></html>
`;
writeFileSync(join(skill, "assets/gallery.html"), html);
console.log(`OK: ${presets.length} presets, all contrast checks pass. Wrote references/presets.md and assets/gallery.html`);
