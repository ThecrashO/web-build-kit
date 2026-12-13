# web-kit လမ်းညွှန် (မြန်မာဘာသာ)

## ဒီ repo က ဘာလဲ

Website နဲ့ web app တွေကို AI coding agent နဲ့ ဆောက်တဲ့အခါ project တိုင်းမှာ ပြန်သုံးဖို့ skill တွေ၊ template တွေကို
စုထားတဲ့ repo ဖြစ်ပါတယ်။

**Agent Plugins** ဆိုတဲ့ open standard နဲ့ ရေးထားပါတယ်။ ဒါကြောင့် Claude တစ်ခုတည်းအတွက် မဟုတ်ဘဲ Codex, Cursor,
GitHub Copilot, VS Code, Gemini CLI, Claude Code စတဲ့ agent အများစုမှာ သုံးလို့ရပါတယ်။

- `plugin.json` — plugin ရဲ့ အမည်နဲ့ အချက်အလက် (ဒီဖိုင်ကြောင့် repo တစ်ခုလုံးကို plugin တစ်ခုအဖြစ် install လုပ်လို့ရတယ်)
- `skills/<အမည်>/SKILL.md` — skill တစ်ခုချင်းစီ (Agent Skills standard)

## အစိတ်အပိုင်း ၃ မျိုး

| အမည် | ဘာလဲ | ဘယ်မှာလဲ |
|---|---|---|
| Template | Project အသစ်စတဲ့အခါ ကူးယူရမယ့် code ဖိုင်တွေ | `templates/` |
| Skill | ထပ်ခါထပ်ခါ လုပ်ရတဲ့ အလုပ်တစ်ခုအတွက် အဆင့်ဆင့် ညွှန်ကြားချက်။ အဲဒီအလုပ် ရောက်လာမှ agent က ဖတ်တယ် | `skills/` |
| AGENTS.md | Project တစ်ခုထဲမှာ agent အမြဲ လိုက်နာရမယ့် စည်းမျဉ်း | Project ရဲ့ root folder |

**အဓိက စည်းမျဉ်း:** AI သိပြီးသားအရာ (React, CSS, SQL ရေးနည်း) အတွက် skill မရေးပါနဲ့။
**သင့်ရဲ့ ဆုံးဖြတ်ချက်** (ဘယ် stack သုံးမလဲ၊ folder ဘယ်လိုစီမလဲ)၊ **သင့်ရဲ့ လုပ်ငန်းစဉ်** (checklist, deploy အဆင့်)
နဲ့ **AI ထပ်ခါထပ်ခါ မှားတဲ့အရာ** တွေကိုသာ ရေးပါ။

## Skill တွေ

ယခု ပါပြီးသား:

| Skill | ဘယ်အချိန် သုံးမလဲ |
|---|---|
| `project-kickoff` | Idea ရှိပြီး code မရှိသေးတဲ့အချိန်။ မေးခွန်းမေးမယ်၊ `SPEC.md` ရေးမယ်၊ project ကို စတင်ပေးမယ် |
| `stack-rules` | Code ရေးတိုင်း။ သုံးမယ့် tool တွေ၊ folder ပုံစံ၊ code စည်းမျဉ်း |
| `launch-checklist` | Live မတင်ခင်။ build, mobile, form, SEO, speed, security, setup အားလုံး စစ်မယ် |

နောက်ထပ် ထည့်ရန် (project အစစ် တစ်ခုဆောက်ပြီးမှ): `design-system`, `add-feature`, `database`,
`security-check`, `seo-performance`

## Stack (သုံးမယ့် tool များ)

Next.js + TypeScript + Tailwind CSS + shadcn/ui + Supabase (database, login, file) + Vercel (hosting)

Website ရော web app ရော **stack တစ်ခုတည်း** သုံးပါ။ Framework အများကြီး မလိုပါ။

## ဘာတွေ သိထားရမလဲ

### ၁။ သင်ကိုယ်တိုင် လုပ်ရမယ် (AI မလုပ်ပေးနိုင်)

- **ဘာဆောက်မလဲ၊ ဘာဖြုတ်မလဲ ဆုံးဖြတ်ခြင်း** — AI က feature အများကြီး ထည့်ချင်တတ်တယ်
- **တကယ် အလုပ်လုပ်လား စစ်ခြင်း** — User တစ်ယောက်လို နှိပ်ကြည့်ပါ။ Build အောင်တာနဲ့ feature အလုပ်လုပ်တာ မတူပါ
- **Git အခြေခံ** (commit, branch, revert) — AI က တစ်ခုခု ပျက်သွားရင် နောက်ပြန်ဆုတ်တဲ့ ခလုတ်ပါ
- **Secret (key, password) တွေ ဘယ်မှာထားလဲ၊ ဘယ်သူ ဘယ် data မြင်ရလဲ** — ဒီနေရာမှာ မှားရင် ငွေကုန်တယ်၊ data ပေါက်တယ်
- **Account တွေကို ကိုယ်ပိုင်ထားပါ** — domain, GitHub, Vercel, Supabase, Stripe ကို ကိုယ့်နာမည်နဲ့ ဖွင့်ပြီး လစဉ် ကုန်ကျငွေကို သိထားပါ
- **ဒီဇိုင်း ကောင်း/မကောင်း ဆုံးဖြတ်ခြင်း** — AI ရဲ့ default ဒီဇိုင်းက ရိုးရိုးပဲ ဖြစ်တတ်တယ်

### ၂။ သင်ရော AI ရော နှစ်ဦးစလုံး သိရမယ် (အခေါ်အဝေါ် တူဖို့)

သင်က **concept (အယူအဆ) အဆင့်** ထိ သိရမယ် — AI ရဲ့ plan ကို ဖတ်ပြီး မှားနေရင် သိနိုင်ဖို့။ Code အဆင့်ကိုတော့ AI က ကိုင်ပါမယ်။

- App တစ်ခု ဘယ်လို ချိတ်ဆက်ထားလဲ: frontend → server → database + login (auth)
- Client code နဲ့ server code — browser က ဘယ် code ကို မြင်ရလဲ
- Environment variables နဲ့ dev / preview / production ကွာခြားချက်
- Table, relation, migration ဆိုတာ ဘာလဲ
- သင့် template ရဲ့ folder ပုံစံ
- Error message ကို ဖတ်ပြီး လိုအပ်တဲ့ အပိုင်းကို AI ဆီ ကူးပေးနိုင်ခြင်း

### ၃။ AI လွယ်လွယ် လုပ်ပေးနိုင်တယ် — အလွတ်မကျက်ပါနဲ့

Syntax, CSS layout, component, form, config ဖိုင်, SQL query, regex, test, refactor,
error ရှင်းပြခြင်း၊ design/screenshot ကို code ပြောင်းခြင်း

### ၄။ မသင်လည်း ရတယ်

- API တွေ၊ syntax တွေ အလွတ်ကျက်ခြင်း
- webpack / Vite ရဲ့ အတွင်းပိုင်း
- Framework အများကြီး — တစ်ခုတည်း လုံလောက်တယ်
- LeetCode algorithm ပုစ္ဆာများ
- အကုန်လုံး ကိုယ်တိုင် အစကနေ ရေးခြင်း — AI ရေးထားတာကို ဖတ်ပြီး "ဘာကြောင့် ဒီလိုရေးတာလဲ" လို့ မေးရင်း သင်ယူပါ

### ၅။ AI အားနည်းတဲ့ နေရာ — အမြဲ ပြန်စစ်ပါ

- **Security နဲ့ login** — route တိုင်းမှာ user ကို စစ်ထားလား
- **ငွေပေးချေမှု** — ငွေနဲ့ ပတ်သက်တာ အားလုံး
- **တကယ့် data ပေါ်က migration** — data ပျက်သွားနိုင်တယ်
- **Library version အဟောင်း** — AI က မနှစ်က API နဲ့ ရေးတတ်တယ်။ ဒါကြောင့် `stack-rules` skill က "docs အစစ်ကို အရင်ဖတ်ပါ" လို့ ညွှန်ကြားထားတယ်

## သုံးပုံ

1. ဒီ repo ကို GitHub ပေါ် တင်ပါ
2. Agent တွေထဲ skill ထည့်ပါ:

   ```bash
   npx skills add ThecrashO/web-kit
   ```

   ကွန်ပျူတာထဲက project အားလုံးမှာ သုံးချင်ရင် `-g` ထည့်ပါ
3. Project အသစ်: folder အလွတ်မှာ agent ဖွင့်ပြီး *"project-kickoff skill ကို သုံးပါ။ ငါ … ဆောက်ချင်တယ်"* လို့ ပြောပါ
4. Feature တွေကို တစ်ခုချင်း ဆောက်ပါ
5. Live မတင်ခင်: *"launch-checklist ကို run ပါ"* လို့ ပြောပါ

## တည်ဆောက်မယ့် အစီအစဉ်

1. **Kit မပါဘဲ project အစစ် တစ်ခု AI နဲ့ အရင်ဆောက်ပါ။** ထပ်ခါထပ်ခါ ပြင်ရတာ၊ ပြောရတာတွေကို မှတ်ထားပါ
2. အဲဒီ project ကို ချုံ့ပြီး `templates/app/` ဖြစ်အောင် လုပ်ပါ
3. မှတ်စုတွေကို skill အသစ်တွေအဖြစ် ပြောင်းပါ
4. Project တိုင်းပြီးရင် `docs/lessons.md` ထဲ ထည့်ပြီး skill တွေကို update လုပ်ပါ

Project အစစ် မဆောက်ခင် ကြိုစီစဉ်ထားတဲ့ kit က ခန့်မှန်းချက်တွေ များတယ်။ Project အစစ်ကနေ ထုတ်ယူထားတဲ့ kit က
သင် တကယ်အလုပ်လုပ်ပုံနဲ့ ကိုက်ညီတယ်။

## မှတ်ချက်

Skill ဖိုင်တွေကို အင်္ဂလိပ်လို ရေးထားပါတယ်။ AI agent တွေက အင်္ဂလိပ် ညွှန်ကြားချက်ကို အတိကျဆုံး လိုက်နာလို့ပါ။
Agent ကို စကားပြောတဲ့အခါတော့ မြန်မာလို ပြောလို့ ရပါတယ်။
