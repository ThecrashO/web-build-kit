# web-build-kit လမ်းညွှန် (မြန်မာဘာသာ)

## ဒီ repo က ဘာလဲ

**လုပ်ငန်းတစ်ခုရဲ့ ပြဿနာကို တကယ်သုံးလို့ရတဲ့ website ဒါမှမဟုတ် web system အဖြစ် idea ကနေ live အထိ AI နဲ့ စနစ်တကျ
ဆောက်ပေးတဲ့ Build Kit** ဖြစ်ပါတယ်။

လူက ဘာလိုလဲနဲ့ လက်ခံ/မခံ ဆုံးဖြတ်တယ်။ AI က နည်းပညာရွေး၊ ဆောက်၊ စစ်ပြီး ရှင်းပြတယ်။ Project တစ်ခုပြီးတိုင်း ရလာတဲ့
သင်ခန်းစာက နောက် project ကို ပိုမြန်၊ ပိုကောင်းစေတယ်။

နာမည်: **ThecrashO Web Build Kit** (install နာမည် `web-build-kit`၊ v0.13.0 မတိုင်ခင်က `web-kit`)

### Build Kit ဆိုတာ ဘာလဲ

| Type | ဘာလဲ | ဥပမာ |
|---|---|---|
| MCP | AI ရဲ့ လက် — အပြင်က tool တွေ ချိတ်ပေး | Supabase, Vercel |
| Skill | AI ရဲ့ ကျွမ်းကျင်မှု — အလုပ်တစ်ခု လုပ်နည်း | `add-feature` |
| Plugin | ထုပ်ပိုးပုံ — skill နဲ့ MCP ကို တစ်ခါတည်း install | `plugin.json` |
| **Build Kit** | လုပ်ငန်းစဉ်တစ်ခုလုံး — idea ကနေ live အထိ | **web-build-kit** |

နည်းပညာအရ Agent Plugin ဖြစ်ပြီး "Build Kit" က ကိုယ်ပိုင် အမျိုးအစားနာမည်ပါ။ တရားဝင် standard မဟုတ်ပါ။
Build Kit မှာ ၅ ချက် ပါရမယ်: **လမ်းကြောင်း**၊ **skill နဲ့ MCP**၊ **နယ်နိမိတ်** (ဘာရ/ဘာမရ)၊ **template**၊ **တိုးတက်မှု စက်ဝိုင်း**။
Template ကိုတော့ ဒီ kit နဲ့ ဆောက်တဲ့ project အစစ် live ဖြစ်မှ ထည့်မယ်။

**Agent Plugins** open standard နဲ့ ရေးထားလို့ Codex, Cursor, GitHub Copilot, VS Code, Gemini CLI, Claude Code
စတဲ့ agent အများစုမှာ သုံးလို့ရပါတယ်။

- `plugin.json` — plugin ရဲ့ အမည်နဲ့ version
- `skills/<အမည်>/SKILL.md` — skill တစ်ခုချင်းစီ
- `mcp.json` — agent သုံးမယ့် MCP server များ
- `CLAUDE.md` — `AGENTS.md` ကို ညွှန်ပြတဲ့ စာကြောင်းတစ်ကြောင်းတည်း

## အစိတ်အပိုင်း ၃ မျိုး

| အမည် | ဘာလဲ | ဘယ်မှာလဲ |
|---|---|---|
| Template | Project အသစ်စတဲ့အခါ ကူးယူရမယ့် code ဖိုင်တွေ | `templates/` |
| Skill | ထပ်ခါထပ်ခါ လုပ်ရတဲ့ အလုပ်တစ်ခုအတွက် အဆင့်ဆင့် ညွှန်ကြားချက်။ အဲဒီအလုပ် ရောက်လာမှ agent က ဖတ်တယ် | `skills/` |
| AGENTS.md | Project တစ်ခုထဲမှာ agent အမြဲ လိုက်နာရမယ့် စည်းမျဉ်း | Project ရဲ့ root folder |

**အဓိက စည်းမျဉ်း:** AI သိပြီးသားအရာအတွက် skill မရေးပါနဲ့။ **သင့်ရဲ့ ဆုံးဖြတ်ချက်**၊ **သင့်ရဲ့ လုပ်ငန်းစဉ်** နဲ့
**AI ထပ်ခါထပ်ခါ မှားတဲ့အရာ** တွေကိုသာ ရေးပါ။ Skill ဆိုတာ ကျွမ်းကျင်သူ တစ်ယောက် ကိုယ်တိုင်လုပ်ရင် လုပ်မယ့်
ပုံစံအတိုင်း AI ကို သင်ပေးထားတာပါ။

ဘာတွေ ဆောက်လို့ရ၊ ဘာတွေ မသင့်တော်လဲ: [scope.my.md](scope.my.md)

## လုပ်ငန်းစဉ်

အဆင့်တိုင်းမှာ သင်နဲ့ AI ဘယ်သူဘာလုပ်ရမလဲ: [process.my.md](process.my.md)

```
လမ်းကြောင်း ၂ ခု — တစ်ခုပဲ ရွေးပြီး အဲဒီအဆင့်တွေကိုပဲ လိုက်ပါ

SITE  login မပါ၊ data မသိမ်း          ─► build-site
  brief ─► content ─► look ─► base ─► pages ─► launch ─► hand over

APP   login, data, ငွေ, stock ပါ      ─► build-app
  solution-design ─► spec ─► look ─► base ─► main flow ─► features ─► check ─► launch ─► run

mentor: "အခု ဘယ်အဆင့်ရောက်နေလဲ၊ နောက် ဘာလုပ်ရမလဲ" မေးချင်တိုင်း
```

## Skill များ

| Skill | ဘယ်အချိန် သုံးမလဲ |
|---|---|
| `mentor` | ဘယ်အချိန်မဆို — ဘယ်အဆင့်ရောက်နေလဲ၊ နောက်ဘာလုပ်ရမလဲ၊ ရှင်းပြပါ၊ ဒါမှန်လား |
| **`build-site`** | **Website ဆောက်ရင် ဒီကစ** — အတိုလမ်း၊ ၇ ဆင့် |
| **`build-app`** | **App / POS / ERP ဆောက်ရင် ဒီကစ** — အပြည့်လမ်း၊ ၉ ဆင့် |
| `solution-design` | Spec မရေးခင် — system အမျိုးအစား (POS, ERP, booking, store, chatbot…)၊ နည်းပညာ၊ data နဲ့ risk ကို အကြောင်းရင်းနဲ့ ရွေး |
| `project-kickoff` | Idea ရှိပြီး code မရှိသေးချိန်။ မေးခွန်းမေး → `PROJECT_SPEC.md` → project, Git, private GitHub repo |
| `design-system` | UI မဆောက်ခင် (ဒါမှမဟုတ် UI ရိုးနေရင်) — သင်ကြိုက်တဲ့ reference ပုံတွေကနေ `DESIGN.md`, အရောင်, font, spacing, style guide စာမျက်နှာ |
| `web-starter` | အခြေခံ app: layout, dark mode, English/မြန်မာ, login, form, test |
| `ui-review` | UI ပြင်ပြီးတိုင်း — ဖုန်း/tablet/desktop အရွယ်၊ light/dark၊ en/my screenshot ရိုက်ပြီး `DESIGN.md` နဲ့ UX စည်းမျဉ်းအတိုင်း စစ် |
| `stack-rules` | Code ရေးတိုင်း လိုက်နာရမယ့် tool, folder, performance, ဘာသာစကား စည်းမျဉ်း |
| `add-feature` | Feature ဆောက်ချိန်: branch → plan → data → server → UI → test → review → merge |
| `test-changes` | Code ပြင်ပြီးတိုင်း အရေးကြီးတဲ့ test အနည်းငယ် ရေးပြီး run |
| `spec-maintainer` | `PROJECT_SPEC.md` ကို code နဲ့ ကိုက်ညီအောင် ထိန်းသိမ်း |
| `verify` | သီးခြား code review (code မပြင်ဘူး၊ report ပဲ ပေး) |
| `test-review` | Test အားလုံးကို သီးခြား စစ်ဆေး |
| `audit` | Security, performance, reliability သီးခြားစစ်ဆေးပြီး `audits/` ထဲ report သိမ်း |
| `launch-checklist` | Live မတင်ခင် |
| `deploy` | Vercel + Supabase တင်ခြင်း၊ update၊ rollback၊ `docs/DEPLOYMENT.md` ရေးခြင်း |

**သီးခြား (independent) စစ်ဆေးတဲ့ skill တွေ** (`verify`, `test-review`, `audit`) ကို code ရေးတဲ့ agent ကိုယ်တိုင်
မဟုတ်ဘဲ တခြား agent၊ subagent ဒါမှမဟုတ် session အသစ်နဲ့ run ပါ။ ကိုယ်ရေးတဲ့ code ကို ကိုယ်တိုင်စစ်ရင် အမှား
မမြင်တတ်တာ လူရော AI ရော အတူတူပါပဲ။

## UI / UX ဒီဇိုင်း — AI အားနည်းတဲ့ အပိုင်း

AI ရဲ့ UI ရိုးနေတာက ဒီဇိုင်း ဆုံးဖြတ်ချက်တွေ ဘယ်သူမှ မပေးထားလို့ပါ။ ဒါကြောင့် **သင်က ဆုံးဖြတ်၊ AI က တည်ဆောက်** ပါ:

1. **UX ကို အရင်ဆုံးဖြတ်ပါ** — screen တစ်ခုချင်း: user ဘာကြောင့် ရောက်လာလဲ၊ အဓိက ခလုတ် တစ်ခုက ဘာလဲ၊ data မရှိရင်/load နေရင်/error ဖြစ်ရင် ဘာပြမလဲ (`add-feature` plan ထဲမှာ ပါပြီးသား)
2. **Reference ပုံ ၃-၅ ပုံ ရွေးပါ** — ကြိုက်တဲ့ app/website screenshot တွေကို `design/references/` ထဲ ထည့်ပါ
3. **`design-system` run ပါ** — `DESIGN.md` တစ်ကြိမ် သတ်မှတ်ပြီးရင် screen တိုင်း အဲဒါကို လိုက်တယ်
4. **Feedback တိတိကျကျ ပေးပါ** — "မလှဘူး" မဟုတ်ဘဲ "card တွေကြား နေရာ ကျဉ်းတယ်၊ ခေါင်းစဉ် ပိုကြီးရမယ်"
5. **`ui-review` နဲ့ screenshot အစစ်ကို စစ်ပါ**
6. **လူအစစ် ၃-၅ ယောက်နဲ့ စမ်းပါ** — ဘာမှ မကူညီဘဲ သုံးတာကို ကြည့်ပါ (`skills/ui-review/references/usability-test.md`)

### Design library — Better Design ကို အဓိက သုံးမယ်

**Better Design (အဓိက):** kit က [Better Design](https://better-design.com/design-systems) ကို MCP server နဲ့ ချိတ်ထားပါတယ်။
Design system အများကြီး (preview အစစ်၊ component kit)၊ UI/UX principle၊ product အစစ် reference တွေ၊ spacing နဲ့
နားလည်လွယ်မှု အလိုအလျောက် စစ်ဆေးချက်တွေ ပါပါတယ်။ `design-system`၊ `add-feature`၊ `ui-review` skill တွေက ချိတ်ထားရင်
အလိုအလျောက် သုံးပါတယ်။

- ပထမဆုံးသုံးတဲ့အခါ agent က Better Design sign in စာမျက်နှာ ဖွင့်ပေးမယ် — **ကိုယ်တိုင် sign in လုပ်ပါ**။ API key ကို chat ထဲ မထည့်ပါနဲ့
- **စျေးနှုန်း (၂၀၂၆ ဒီဇင်ဘာ):** Free plan — တစ်လ tool call 300 ခု၊ Pro — တစ်လ $24 (အကန့်အသတ်မရှိ)။ [pricing](https://better-design.com/pricing)
- Agent တခြားဆိုရင် setup: [better-design.com/mcp/install](https://better-design.com/mcp/install)

**ကိုယ်ပိုင် preset (အရန်):** Internet မရှိ၊ account မရှိ၊ ဒါမှမဟုတ် တစ်လစာ call ကုန်သွားရင် `design-system` skill ထဲက
ကိုယ်ပိုင် catalog ကို သုံးပါတယ်:

| ဖိုင် | ဘာပါလဲ |
|---|---|
| `skills/design-system/assets/gallery.html` | Browser မှာဖွင့်ကြည့်ရန် — ဘယ်ဘက် sidebar မှာ preset ၉ မျိုး၊ စာမျက်နှာ တစ်ခုချင်း tab တွေနဲ့ ကြည့်ရ၊ ရှာဖွေရန်၊ personality tag၊ font၊ ခလုတ်/form/card၊ နမူနာ screen (website, dashboard, booking) ကို light/dark၊ English/မြန်မာ နဲ့ |
| `references/presets.md` | Preset ၉ မျိုး: Clean SaaS, Warm & Friendly, Trust & Finance, Bold Startup, Editorial, Calm Wellness, Compact Admin, Shop & Retail, **Myanmar Heritage** — အရောင်, font, ပုံသဏ္ဌာန်, CSS, contrast စစ်ဆေးချက် |
| `references/patterns.md` | Landing, pricing, dashboard, list, detail, form, settings, login, onboarding, booking/checkout စာမျက်နှာ ပုံစံများ (wireframe နဲ့) |
| `references/inspiration.md` | ဒီထဲမှာ မကိုက်မှသာ ကြည့်ရန် အပြင်က resource များ |

**မြန်မာ font ၃ မျိုး** — Noto Sans Myanmar (ရိုးရှင်း၊ default)၊ Noto Serif Myanmar (ခေါင်းစဉ်အတွက် လှပ)၊ Padauk
(ရိုးရာစာအုပ်ပုံစံ၊ စာရှည်ဖတ်ရလွယ်)။ Preset တိုင်းမှာ မြန်မာ font တစ်မျိုးစီ သတ်မှတ်ထားပြီး gallery ရဲ့
"Myanmar fonts" အပိုင်းမှာ ယှဉ်ကြည့်နိုင်ပါတယ်။ Pyidaungsu လိုအပ်ရင် `references/myanmar-fonts.md` မှာ သုံးနည်း ပါပါတယ်။
Zawgyi font လုံးဝ မသုံးပါနဲ့။

သုံးပုံ: gallery ကိုဖွင့်ပြီး ကြိုက်တာရွေး → *"design-system skill ကို calm-wellness preset နဲ့ သုံးပါ"*။
မရွေးတတ်ရင် skill က မေးခွန်း ၃ ခု (ခံစားချက်၊ အရောင်၊ သိပ်သည်းမှု) မေးပြီး preset ၂-၃ ခု အကြံပြုပါလိမ့်မယ်။

**UI/UX အပြည့်အစုံ သင်ခန်းစာ:** [ui-ux-course.my.md](ui-ux-course.my.md) — hierarchy, spacing, စာလုံး, အရောင်,
UX ဥပဒေသများ, form, ရှောင်ရမယ့်အမှားများ, လေ့ကျင့်နည်း, web-build-kit မှာ မပြည့်စုံသေးတာများ, Better Design reference များ။

သင်ကိုယ်တိုင် သင်ယူရမယ့် အခြေခံ ၆ ချက်: **Hierarchy** (အရေးကြီးတာ ပိုထင်ရှား), **Spacing** (နေရာလွတ် စည်းကမ်းရှိ),
**Alignment** (တန်းညီ), **Contrast** (ဖတ်ရလွယ်), **Consistency** (တစ်ပုံစံတည်း), **Typography** (font size ၄-၅ မျိုးထက် မပို)။
ကြိုက်တဲ့ website တွေကို "ဘာကြောင့် ဒီလိုလုပ်ထားလဲ" မေးရင်း လေ့လာပါ။

## MCP server များ

| Server | ဘာအတွက်လဲ |
|---|---|
| Context7 | Library docs အသစ်ဆုံး — AI က မှတ်ဉာဏ်ဟောင်းနဲ့ မရေးအောင် |
| Vercel | Deploy, log, env variable |
| Supabase | Database ကို ဖတ်ရုံသာ (read-only)။ ပြင်တာက migration ဖိုင်နဲ့ပဲ |
| Playwright | ဖုန်းအရွယ်နဲ့ စစ်ဖို့ browser အစစ် |
| Better Design | Design system, UI/UX principle, reference အစစ်, UI စစ်ဆေးချက် |

Key တွေ ဒီ repo ထဲမှာ မသိမ်းထားပါ။ Vercel, Supabase နဲ့ Better Design ကို ပထမအကြိမ်သုံးတဲ့အခါ sign in လုပ်ခိုင်းပါလိမ့်မယ်။

## ဘာတွေ သိထားရမလဲ

**AI က အလုပ်လုပ်နေစဉ် ဒီအုပ်စုတွေအတိုင်း ခွဲပြီး ပြောပါတယ် (v0.9.0):** `AI သိရင် ရတာ` ကို တိတ်တိတ်လုပ်၊
`[သင် ဆုံးဖြတ်ရန်]` မှာ ရပ်ပြီး မေး၊ `[အတူ နားလည်ရန်]` ကို project တစ်ခုမှာ တစ်ကြိမ်ပဲ ရှင်းပြပြီး
`docs/learned.md` မှာ မှတ်၊ `[⚠ မသိလို့ မရ]` (secret ပေါက်၊ RLS မရှိ၊ ကုန်ကျငွေ၊ data ပျောက်နိုင်တာ) ကို
မမေးလည်း ချက်ချင်း ပြောပါတယ်။ စည်းမျဉ်း အပြည့်: `skills/mentor/references/who-knows-what.md`

### ၁။ သင်ကိုယ်တိုင် လုပ်ရမယ် (AI မလုပ်ပေးနိုင်)

- **ဘာဆောက်မလဲ၊ ဘာဖြုတ်မလဲ ဆုံးဖြတ်ခြင်း** — AI က feature အများကြီး ထည့်ချင်တတ်တယ်
- **PROJECT_SPEC.md ကို အစအဆုံး ဖတ်ခြင်း** — session အသစ်တိုင်း ဒီ spec ကနေ စတာမို့ မှားနေရင် အကုန်မှားမယ်
- **တကယ် အလုပ်လုပ်လား စစ်ခြင်း** — User တစ်ယောက်လို နှိပ်ကြည့်ပါ။ Build အောင်တာနဲ့ feature အလုပ်လုပ်တာ မတူပါ
- **Git အခြေခံ** (commit, branch, merge, revert) — AI က တစ်ခုခု ပျက်သွားရင် နောက်ပြန်ဆုတ်တဲ့ ခလုတ်ပါ
- **Secret (key, password) တွေ ဘယ်မှာထားလဲ၊ ဘယ်သူ ဘယ် data မြင်ရလဲ**
- **Account တွေကို ကိုယ်ပိုင်ထားပါ** — domain, GitHub, Vercel, Supabase ကို ကိုယ့်နာမည်နဲ့ ဖွင့်ပြီး ကုန်ကျငွေကို သိထားပါ
- **ဒီဇိုင်း ကောင်း/မကောင်း ဆုံးဖြတ်ခြင်း**
- **တာဝန်ယူခြင်း** — AI မှားရင် AI ကို အပြစ်ပုံချလို့ မရပါ။ ခိုင်းတဲ့သူက တာဝန်ယူရတယ်

### ၂။ သင်ရော AI ရော နှစ်ဦးစလုံး သိရမယ်

သင်က **concept (အယူအဆ) အဆင့်** ထိ သိရမယ် — AI ရဲ့ plan ကိုဖတ်ပြီး မှားနေရင် သိနိုင်ဖို့။

- App တစ်ခု ဘယ်လို ချိတ်ဆက်ထားလဲ: frontend → server → database + login (auth)
- Client code နဲ့ server code — browser က ဘယ် code ကို မြင်ရလဲ (frontend ထဲမှာ secret လုံးဝ မထည့်ရ)
- Environment variables နဲ့ dev / preview / production
- Table, relation, migration, index, RLS ဆိုတာ ဘာလဲ
- Software Development Life Cycle: requirements → planning → design → coding → testing → deployment →
  documentation → maintenance။ Code ရေးတာက အဆင့်တစ်ခုပဲ ရှိပါတယ်
- Error message ကို ဖတ်ပြီး လိုအပ်တဲ့ အပိုင်းကို AI ဆီ ကူးပေးနိုင်ခြင်း

### ၃။ AI လွယ်လွယ် လုပ်ပေးနိုင်တယ် — အလွတ်မကျက်ပါနဲ့

Syntax, CSS layout, component, form, config ဖိုင်, SQL query, regex, test, refactor, error ရှင်းပြခြင်း၊
design ကို code ပြောင်းခြင်း

### ၄။ မသင်လည်း ရတယ်

- API တွေ၊ syntax တွေ အလွတ်ကျက်ခြင်း
- webpack / Vite ရဲ့ အတွင်းပိုင်း
- Framework အများကြီး — တစ်ခုတည်း လုံလောက်တယ်
- LeetCode algorithm ပုစ္ဆာများ
- အကုန်လုံး ကိုယ်တိုင် အစကနေ ရေးခြင်း — AI ရေးထားတာကို ဖတ်ပြီး "ဘာကြောင့်လဲ" မေးရင်း သင်ယူပါ (`mentor` skill)

### ၅။ AI အားနည်းတဲ့ နေရာ — အမြဲ ပြန်စစ်ပါ (`audit` skill)

- **Secret** — frontend code ထဲမှာ API key, password မပါရ
- **Database လုံခြုံရေး** — Supabase RLS ကို table တိုင်းမှာ ဖွင့်ထားရမယ်
- **File လုံခြုံရေး** — storage bucket ကို private ထားပါ (public ဖြစ်ရမယ့် ဖိုင်ကလွဲရင်)
- **Database index နဲ့ query performance** — N+1 query (loop ထဲမှာ query) မရှိရ
- **UI performance** — မလိုအပ်တဲ့ re-render နဲ့ fetch waterfall
- **Abuse** — sign up / contact form တွေမှာ rate limit, bot protection
- **Backup နဲ့ monitoring** — data ပျက်ရင် ပြန်ယူနိုင်ရမယ်၊ error ဖြစ်ရင် သိရမယ်
- **Library version အဟောင်း** — AI က မနှစ်က API နဲ့ ရေးတတ်တယ် (Context7 MCP နဲ့ docs အသစ် ဖတ်ခိုင်းပါ)

## သုံးပုံ

1. Agent တွေထဲ skill ထည့်ပါ:

   ```bash
   npx skills add ThecrashO/web-build-kit
   ```

2. Project အသစ်: folder အလွတ်မှာ agent ဖွင့်ပြီး *"build-site ကို သုံးပါ။ … အတွက် website လိုချင်တယ်"*
   ဒါမှမဟုတ် *"build-app ကို သုံးပါ။ … အတွက် system ဆောက်ချင်တယ်"*
3. Feature တစ်ခုချင်း: *"add-feature နဲ့ … ကို ဆောက်ပါ"*
4. မသေချာရင်: *"mentor skill ကို သုံးပါ။ အခု ဘယ်အဆင့်ရောက်နေလဲ၊ နောက် ဘာလုပ်ရမလဲ"*
5. Live မတင်ခင်: *"audit run ပြီး launch-checklist စစ်ပါ"* → *"deploy skill နဲ့ တင်ပါ"*

## ကိုးကား

ဒီ kit ရဲ့ လုပ်ငန်းစဉ်ကို ဆရာ အိမောင် (Fairway) ရဲ့ *Vibe Coding လိုတိုရှင်း* နဲ့ *Agentic Coding လိုတိုရှင်း*
စာအုပ်များမှ နည်းလမ်းများကို ကိုယ်ပိုင်စကားနဲ့ ပြန်ရေးထားခြင်း ဖြစ်ပါတယ်။ အသေးစိတ်ကို စာအုပ်တွေမှာ ဖတ်ပါ:
[eimaung.com](https://eimaung.com)

## မှတ်ချက်

Skill ဖိုင်တွေကို အင်္ဂလိပ်လို ရေးထားပါတယ်။ AI agent တွေက အင်္ဂလိပ် ညွှန်ကြားချက်ကို အတိကျဆုံး လိုက်နာလို့ပါ။
Agent ကို စကားပြောတဲ့အခါတော့ မြန်မာလို ပြောလို့ရပါတယ်။ `mentor` skill က မြန်မာလို ပြန်ဖြေပါလိမ့်မယ်။
