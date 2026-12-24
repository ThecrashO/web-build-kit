# What this kit can build

Check this before promising anything. "Fits" means the workflow and stack suit it; it does not mean a finished
template exists.

## Fits

| Build | Track |
|---|---|
| Business, shop, restaurant or salon site; landing page; portfolio; event page; blog | `build-site` |
| POS; inventory; booking; online store; CRM; dashboard and reports; internal tool; personal app | `build-app` |

## Fits, with a condition

| Build | Condition |
|---|---|
| ERP | One module at a time on one database, each in use before the next starts |
| SaaS for many businesses | Data separated per organization from day one, tested with two organizations |
| AI chatbot or sales agent | The admin app fits. The kit has no steps for messaging platforms: read the platform's current docs, and check its review and messaging rules first |
| Working offline | Only when people really lose their connection while using it; plan sync conflicts in the spec |
| Printers, barcode scanners, cash drawers | Try the real device in the browser before promising it |
| Online payments | A provider that accepts this business in its country; otherwise a person confirms transfers |

## Doesn't fit

| Asked for | Say this instead |
|---|---|
| Native app for the App Store or Play Store | Start with a web app people can install from the browser (PWA); a store app needs Expo and another workflow |
| Game, video call, live editing by many people | A specialised engine or service |
| Full accounting, banking, payroll or tax calculation | An established product; export clean data to it |
| Medical or other systems where a mistake harms someone | Specialists and formal review |
| Automation with no screen | An automation tool such as n8n, or one scheduled function |
| Video, image or heavy data processing as the main job | A separate worker service; the web app only starts jobs and shows results |

If it doesn't fit, say so in the first reply, give the alternative, and stop until the human chooses. If only
part of it doesn't fit, build the part that does and name what is left out in the spec.
