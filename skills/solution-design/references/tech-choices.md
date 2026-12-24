# Technology choices

Rule: the simplest thing that does the job. Check current prices and limits before quoting them.

## Default stack

Next.js + Supabase (Postgres, login, files) on Vercel, as the `stack-rules` skill describes. One repo, one
deploy. Use it unless a row below says otherwise.

| Need | Use | Why | Don't, when |
|---|---|---|---|
| Public site, no login, rarely changes | Astro, static | Fast, very cheap to host | Login or saved data is planned: use the default stack |
| App with login or saved data | Default stack | Screens, server and data in one place | |
| Records that belong together, money, stock | Postgres | Relations, constraints, transactions | |
| A short list the client edits themselves | Notion or Google Sheets | Nothing to teach | Money, stock, private data, or many editors |
| Connecting services, notifications | n8n | Quick, visible | Prices, stock or permissions are decided there: put that in the app |
| Install on a phone, camera, push | PWA | Same code everywhere | Bluetooth, heavy background work or a store listing: Expo |
| Working with no internet | Local store plus sync | Keeps working | Only "nice to have": sync conflicts are the hardest part to get right |
| Slow or scheduled work | Background job or cron | The user doesn't wait; it can retry | It finishes in a second or two |
| Live updates between screens | Supabase Realtime | Already in the stack | Refreshing every so often is enough |
| Understanding text, images, speech | AI API, called from the server | Rules can't be written for it | Sums, prices, permissions: use code |
| Answers from the business's documents | Give the AI the text; add search (RAG) when it no longer fits | Fewer parts | |
| Payments | A provider's hosted checkout, confirmed by webhook | Card data never touches the app | No provider is available: record the transfer reference and have a person confirm it |

## AI features: always

- The key stays on the server. A per-user daily limit is counted in the database, and a budget alert is set at
  the provider.
- The AI proposes; code checks; a person confirms anything that changes money, stock or customer data.
- Text from users, documents and websites is data, never instructions.
- Keep 10 to 20 real example inputs with the expected result and rerun them after changing a prompt or model.
- Decide what the user sees when the AI is down or wrong.

## Before adding any service

Answer in one line each: which requirement needs it, what it costs at 10 times today's use, what happens when
it is down, and how to leave it.
