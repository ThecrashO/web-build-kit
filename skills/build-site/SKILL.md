---
name: build-site
description: The short track for a website with no login and no saved user data - landing page, portfolio, business site, restaurant or salon site, blog. Use when the human says "build a website", "landing page", "portfolio" or "site for my shop". Runs only the steps a site needs, in order, from content to live. For anything with login, orders, stock, bookings or a dashboard, use build-app instead.
---

# Build a site

The whole track. Other web-build-kit skills are used only where named here, and only the parts named.

**Wrong track?** If it needs login, saved records, online payment or an admin screen, stop and switch to
`build-app`. A contact form alone is still a site.

| # | Step | Do | Go on when |
|---|---|---|---|
| 1 | Brief | One page: who visits, the ONE thing they should do (call, message, visit, buy), pages, languages, a site they like. Save it as `PROJECT_SPEC.md`: overview, scope, pages, look. Leave out roles, data model and permissions. | The human approves it |
| 2 | Content | Collect the real text, photos, logo and contact details in `content/`. Draft missing text for approval. List missing photos; never invent reviews, prices, clients or numbers. | Every section has real content, or the human accepts the gap |
| 3 | Look | `design-system` skill: choose a preset, write `DESIGN.md`. | The human picks the look |
| 4 | Base | `project-kickoff` step 4, then `web-starter` as a **site**: no Supabase, no login. Only the languages in the brief. Deploy the empty site to a preview link. | The link opens on a phone |
| 5 | Pages | Build the home page fully first and show it. After approval, the rest in the same style. Then `ui-review`. | No open High findings |
| 6 | Launch | `launch-checklist`: skip the items marked "Apps", those about a database and the `audit` report item. Then `deploy`. | The human says go |
| 7 | Hand over | Who owns the domain and accounts, how to change text, renewal dates and costs. | |

Skip for sites: `solution-design`, `add-feature`, `spec-maintainer`, `test-review` and the full `audit`. Tests: one
browser check that each page loads and the contact link or form works. A form also needs server validation and
bot protection.

When a step of this kit is missing, wrong or too heavy, add one line to the project's `docs/kit-notes.md` and carry
on. Review the notes with `mentor` after step 6.

Where this track and another skill disagree (languages, tests, audit), this track wins.

Say which step you are on at the start of each reply: `Site 3/7: Look`.
