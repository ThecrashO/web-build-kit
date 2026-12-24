# System recipes

Starting points, not full specs. "Rules" are what usually breaks these systems.

## Business site
- **Core:** pages, contact links or a form.
- **v1:** the pages needed to get one customer to make contact.
- **Rules:** content and photos are ready before design starts; form has bot protection.

## POS (shop counter)
- **Tables:** shops, staff, products, sales, sale_items, payments, stock_moves, shifts, cash_moves.
- **v1:** find item → cart → take payment → receipt → stock goes down → close the shift.
- **Rules:**
  - A sale, its payments and its stock moves are saved in one transaction.
  - Stock changes only by adding a row to `stock_moves` (sale, refund, receive, adjust). The current number can
    then always be explained and rebuilt.
  - Sale lines keep a copy of the name, price and cost at that moment.
  - The server recomputes totals. Money is stored in whole units of the smallest currency unit used.
  - A completed sale is never edited or deleted; a refund is a new event with a reason and an approver.
- **UI:** cashiers need speed: search always focused, large targets, one main button. Owners need a summary.

## Inventory and ERP
- **Build it as modules on one database, one at a time:** products and stock → sales → purchasing and
  suppliers → money owed both ways → staff → accounting reports. Each module is in use before the next starts.
- **Tables to add to POS:** suppliers, purchase_orders, purchase_items, goods_receipts, invoices, payments,
  audit_log, and locations when there is more than one.
- **Rules:** documents have a status (draft → approved → done → cancelled) and only allowed steps between them;
  approvals by role and amount; an audit log of who changed what; closed periods can't be edited.
- **Warning:** don't write a full accounting system in v1. Export clean data to the accountant's software.

## Booking
- **Tables:** services, staff, working_hours, bookings, customers.
- **v1:** choose service → choose time → confirm → reminder.
- **Rules:** the database itself refuses overlapping bookings (constraint); store times in UTC, show them in the
  shop's time zone; cancelling and no-shows have a rule.

## Online store
- **Tables:** products, variants, carts, orders, order_items, payments, shipments.
- **v1:** browse → cart → order → payment confirmed → owner ships.
- **Rules:** an order is paid only after the provider's webhook or a person confirms; a webhook arriving twice
  changes nothing the second time; stock is reserved in a transaction.

## Chatbot or sales agent
- **Tables:** businesses, channels, customers, conversations, messages, products, orders, handoffs.
- **v1:** answer from the business's own data → collect an order → hand over to a person.
- **Rules:** prices and stock come from the database, never from the model; unsure means hand over; save the
  incoming message and reply to the webhook at once, then work; ignore repeated message ids; follow the
  platform's messaging window; every query is limited to one business.

## Automation (no screen)
- **v1:** one trigger → a few steps → a result a person can see.
- **Rules:** safe to run twice; failures alert someone; a log of each run; a manual way to do the job.

## SaaS (many businesses in one app)
- **Add to any recipe:** organizations, memberships (user, organization, role), plans, subscriptions, usage.
- **Rules:** every business table has `organization_id` and an RLS policy on it from day one; plan limits are
  checked on the server; test with two organizations that neither can see the other's data.

## Personal app (tasks, notes, money)
- **v1:** the one thing done daily, saved to an account.
- **Rules:** export and delete my data; add offline sync only when people really use it without internet.
