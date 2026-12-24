# web-build-kit နဲ့ ဘာတွေ ဆောက်လို့ရလဲ

Project အသစ်မစခင် ဒီစာမျက်နှာကို အရင်ကြည့်ပါ။ AI ဖတ်တဲ့ စာရင်းက
[scope.md](../skills/solution-design/references/scope.md) ဖြစ်ပြီး နှစ်ခုကို အတူပြင်ပါ။

**အခြေအနေ:** ⬜ မဆောက်ရသေး · 🔨 ဆောက်နေဆဲ · ✅ ဒီ kit နဲ့ live တင်ပြီး · 📦 Template ထုတ်ပြီး

## ရတယ်

| ဘာလဲ | လမ်းကြောင်း | အခြေအနေ |
|---|---|---|
| ဆိုင် / ကုမ္ပဏီ website | `build-site` | ⬜ |
| Landing page၊ event page | `build-site` | ⬜ |
| Portfolio၊ blog | `build-site` | ⬜ |
| POS | `build-app` | ⬜ |
| Inventory | `build-app` | ⬜ |
| Booking | `build-app` | ⬜ |
| Online store | `build-app` | ⬜ |
| CRM၊ dashboard၊ internal tool | `build-app` | ⬜ |
| Personal app (task, note, ငွေစာရင်း) | `build-app` | ⬜ |

## ရတယ်၊ ဒါပေမဲ့ အခြေအနေရှိတယ်

| ဘာလဲ | မဖြစ်မနေ လုပ်ရမှာ | အခြေအနေ |
|---|---|---|
| ERP | Module တစ်ခုချင်း၊ သုံးပြီးမှ နောက်တစ်ခု | ⬜ |
| SaaS (လုပ်ငန်းများစွာ) | လုပ်ငန်းတစ်ခုချင်းရဲ့ data ကို အစကတည်းက ခွဲ | ⬜ |
| AI chatbot / sales agent | Messenger, Telegram အပိုင်း လမ်းညွှန် မပါသေး၊ platform စည်းမျဉ်း အရင်စစ် | ⬜ |
| Offline သုံးရတဲ့ app | တကယ် internet မရှိဘဲ သုံးရမှသာ | ⬜ |
| Printer၊ barcode scanner | စက်အစစ်နဲ့ အရင်စမ်း | ⬜ |
| Online payment | လက်ခံတဲ့ provider ရှိမရှိ အရင်စစ် | ⬜ |

## မသင့်တော်ဘူး

| ဘာလဲ | အစားထိုးရန် |
|---|---|
| App Store / Play Store native app | Browser ကနေ install လုပ်ရတဲ့ PWA နဲ့ စပါ။ Store အတွက် Expo နဲ့ သီးခြားလုပ်ငန်းစဉ် လိုတယ် |
| Game၊ video call၊ လူအများ တစ်ပြိုင်နက် တည်းဖြတ်တာ | အထူးပြု engine / service |
| စာရင်းကိုင်အပြည့်၊ ဘဏ်၊ လစာ/အခွန် တွက်တာ | ရှိပြီးသား software ကို သုံးပြီး data ထုတ်ပေး |
| ဆေးဘက်ဆိုင်ရာလို မှားရင် လူထိခိုက်နိုင်တာ | ကျွမ်းကျင်သူနဲ့ တရားဝင် စစ်ဆေးမှု |
| Screen မပါတဲ့ automation | n8n |
| Video၊ ပုံ၊ data အကြီးကြီး process လုပ်တာ | သီးခြား worker service |

## ဆောက်ရင်း kit ကို မြှင့်နည်း

```
Project ဆောက် ─► docs/kit-notes.md မှာ မှတ် ─► Project အဆင့်ပြီး ─► web-build-kit မှာ ပြင် ─► နောက် project
```

1. **ဆောက်နေတုန်း:** AI က project ထဲက `docs/kit-notes.md` မှာ တစ်ကြောင်းစီ မှတ်တယ်။ Project ကို မရပ်ဘူး။
2. **အဓိက flow ပြီးချိန်နဲ့ launch ပြီးချိန်:** *"mentor: kit-notes ကို စစ်ပြီး web-build-kit မှာ ဘာပြင်သင့်လဲ"* လို့ ပြောပါ။
3. **ပြင်မယ့်ဟာ ရွေး:** တခြား project မှာလည်း အသုံးဝင်မှ web-build-kit ထဲ ထည့်ပါ။ Project တစ်ခုတည်းအတွက်ဆိုရင် အဲဒီ project ရဲ့ `AGENTS.md` မှာပဲ ထားပါ။
4. **ထည့်:** Skill ကို ပြင်၊ [lessons.md](lessons.md) မှာ မှတ်၊ အပေါ်က အခြေအနေကို ပြောင်း။
5. **Template:** Project ပြီးပြီး တကယ်အလုပ်လုပ်မှ ထုတ်ပါ။

ဒီ repo က public ဖြစ်လို့ client အမည်၊ data၊ key တွေ ဘယ်တော့မှ မထည့်ပါနဲ့။
