# <Project name>: Project Spec

**Status:** draft | approved on <date>
**Last synced with code:** <commit hash>, <date>

## 1. Overview

<What it is, for whom, and the problem it solves, in 2 or 3 sentences.>

## 2. Goals

- <Measurable where possible: "a customer can book a table in under a minute">

## 3. Scope

**In v1:**
- …

**Later (not in v1):**
- …

## 4. User roles

| Role | Who they are | What they can do |
|---|---|---|
| Guest | Not logged in | … |

## 5. Functional requirements

Group by area. Number each one so code, tests and reviews can point to it.

### <Area, e.g. Bookings>
- **FR-1** <A customer can …>
- **FR-2** …

## 6. Non-functional requirements

- **Languages:** <English and Myanmar; default …>
- **Devices:** <phone first, desktop>
- **Speed:** <pages load in under 2 s on mobile data>
- **Security:** <who may see what; data that must stay private>
- **Accessibility:** keyboard use, labels, contrast 4.5:1
- **Scale:** <expected users at launch, in a year>

## 7. Data model

| Table | Fields | Notes (relations, indexes, privacy) |
|---|---|---|
| <bookings> | <id, user_id, date, time, party_size, created_at> | <index on date; only the owner and admins can read> |

## 8. Server actions and APIs

| Name | Who can call it | Input | Result |
|---|---|---|---|
| <createBooking> | <logged-in customer> | <date, time, party_size> | <booking or error> |

## 9. UI overview

| Page | URL | What's on it | Who can see it |
|---|---|---|---|
| Home | `/` | … | everyone |

Look and feel: <reference sites, colors, fonts, tone of the writing>

## 10. Workflows

The main flows, step by step, including what happens when something goes wrong.

### <Booking a table>
1. …

## 11. Permissions

| Action | Guest | Customer | Admin |
|---|---|---|---|
| <View bookings> | no | own only | all |

## 12. Architecture

- Stack: see the `stack-rules` skill. Changes from it: <none, or what and why>
- Outside services: <Supabase, Vercel, email provider, …> and who owns each account

## 13. Milestones

1. <Base setup (web-starter)>
2. <First feature that completes the main job>
3. …
4. Launch checklist, then deploy

## 14. Decision log

| Date | Decision | Why |
|---|---|---|

## 15. Open questions

- …
