---
name: stack-rules
description: The fixed tech stack, folder layout and coding rules for every website and web app built with web-build-kit (Next.js, TypeScript, Tailwind, shadcn/ui, Supabase, Vercel). Use whenever writing, changing or reviewing code in such a project, adding a package, deciding where a file goes, or handling env vars and secrets.
---

# Stack rules

These decisions are already made. Follow them and do not suggest alternatives unless the human asks. If a rule
blocks the task, stop and say which rule and why.

## The stack

| Need | Use | Notes |
|---|---|---|
| Framework | Next.js, App Router, latest stable | No Pages Router. A content-only site may use Astro if the spec says so |
| Language | TypeScript, strict mode | No `any`: use `unknown` and narrow it |
| Styling | Tailwind CSS | No CSS-in-JS; no CSS files besides `globals.css` |
| UI components | shadcn/ui | Add with `npx shadcn@latest add <component>` |
| Icons | lucide-react | |
| Forms | react-hook-form + Zod | shadcn Form component |
| Validation | Zod | Validate on the server, always |
| Theme | next-themes | Light, dark, system |
| Languages | next-intl | `en` and `my`; text in `messages/*.json` |
| Myanmar font | The one `DESIGN.md` names: Noto Sans Myanmar (default), Noto Serif Myanmar or Padauk via `next/font/google`; Pyidaungsu via `next/font/local` | Unicode only, never Zawgyi |
| Database, login, files | Supabase (Postgres) | `@supabase/ssr` for Next.js |
| Unit and integration tests | Vitest + Testing Library | `npm test` |
| Browser tests | Playwright | `npm run test:e2e` |
| Hosting | Vercel | |
| Package manager | npm | |
| Node.js | current LTS | |

## Read the real docs first

Your memory of these libraries may be out of date. Before writing framework code:

- Next.js: read the version-matched docs in `node_modules/next/dist/docs/` when that folder exists.
- Anything else: check the installed version in `package.json` and read that version's docs, through a docs MCP
  server such as Context7 when available, otherwise a web search. Do not write APIs from memory for
  fast-changing libraries (Next.js, Supabase, Tailwind CSS, shadcn/ui, next-intl).

## Folder layout

```
app/                  routes: page.tsx, layout.tsx, route.ts, loading.tsx, error.tsx
  (marketing)/        public pages: home, pricing, about
  (app)/              pages that need login
components/
  ui/                 shadcn/ui components (generated; edit rarely)
  <feature>/          components for one feature
lib/                  small helpers that are safe on server and client
server/               server-only code
  db/                 database reads
  actions/            Server Actions (all writes)
supabase/migrations/  SQL migrations
public/               images, icons
```

Every file in `server/` starts with `import "server-only";`.

## Server and client

- Components are Server Components by default. Add `"use client"` only for state, effects, event handlers or
  browser APIs, and keep that component small.
- Read data in Server Components or `server/db/`. Never query the database from client code.
- All writes go through Server Actions in `server/actions/`. Each action:
  1. checks the logged-in user, when the data belongs to someone
  2. validates input with Zod
  3. does the work
  4. returns `{ ok: true, data }` or `{ ok: false, error }` instead of throwing to the UI

## Secrets and env vars

- Secrets live only in `.env.local` (never committed) and in the host's environment settings.
- Only `NEXT_PUBLIC_` variables reach the browser. Never put a secret behind `NEXT_PUBLIC_`.
- Keep `.env.example` listing every variable name, without values.
- Never ask the human to paste a secret into the chat. Tell them which variable to set, and where.

## Database (Supabase)

- Row Level Security is ON for every table, with explicit policies.
- Every table has `id uuid primary key default gen_random_uuid()` and
  `created_at timestamptz not null default now()`.
- Table names are plural snake_case: `bookings`, `user_profiles`.
- Change the schema only by adding a new migration file. Never edit an old one.
- Add an index for every column used to filter, join or sort large tables.
- Enforce limits that can race (capacity, stock, one-per-user) with constraints or transactions in the
  database.
- Storage buckets are private by default. Make one public only when its files are meant for everyone.

## Performance

- No queries inside loops (N+1): fetch related data in one query.
- Select only the columns you need; paginate long lists.
- Load independent data in parallel on the server (`Promise.all`), not one request after another.
- Keep client components small so state changes don't re-render large parts of the page.

## Languages

- Every user-visible string comes from `messages/en.json` and `messages/my.json`. Add both when adding text.
- Myanmar text uses the Myanmar font and a taller line-height (around 1.7). No `uppercase` or letter-spacing on
  Myanmar text.
- Myanmar text is set a little smaller than Latin text (`--mm-scale` from DESIGN.md, usually 94%), preferably
  with `size-adjust` on the Myanmar font. Myanmar body is never under 14px and form fields stay at 16px.
- Myanmar pages set `<html lang="my">`. Myanmar text is real text, never baked into images.

## Code style

- Components in PascalCase, file names in kebab-case, variables in camelCase.
- One component per file; keep files small.
- Semantic HTML (`button`, `nav`, `main`, `label`), so the site works with a keyboard and screen readers.
- Mobile first: every page must work at 375px wide.
- Images through `next/image`, fonts through `next/font`.

## Never

- Add a package without saying why and asking first.
- Use the Pages Router, `getServerSideProps`, or `export const runtime = 'edge'`.
- Silence type or lint errors to get a build through (`@ts-ignore`, `eslint-disable`). Fix the cause.
- Put business logic inside components.
- Commit `.env` files, except `.env.example`.

## Done means

- `npm run build` passes with no errors.
- `npm run lint` passes.
- `npm test` passes, with tests for the change (see the `test-changes` skill).
- The changed page was opened in a browser at phone width and works (or the human was asked to check it).
