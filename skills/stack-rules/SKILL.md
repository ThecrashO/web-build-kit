---
name: stack-rules
description: The fixed tech stack, folder layout and coding rules for every website and web app built with web-kit (Next.js, TypeScript, Tailwind, shadcn/ui, Supabase, Vercel). Use whenever writing, changing or reviewing code in such a project, adding a package, deciding where a file goes, or handling env vars and secrets.
---

# Stack rules

These decisions are already made. Follow them and do not suggest alternatives unless the human asks. If a rule
blocks the task, stop and say which rule and why.

## The stack

| Need | Use | Notes |
|---|---|---|
| Framework | Next.js, App Router, latest stable | No Pages Router |
| Language | TypeScript, strict mode | No `any`: use `unknown` and narrow it |
| Styling | Tailwind CSS | No CSS-in-JS; no CSS files besides `globals.css` |
| UI components | shadcn/ui | Add with `npx shadcn@latest add <component>` |
| Icons | lucide-react | |
| Validation | Zod | Validate on the server, always |
| Database, login, files | Supabase (Postgres) | `@supabase/ssr` for Next.js |
| Hosting | Vercel | |
| Package manager | npm | |
| Node.js | current LTS | |

## Read the real docs first

Your memory of these libraries may be out of date. Before writing framework code:

- Next.js: read the version-matched docs in `node_modules/next/dist/docs/` when that folder exists.
- Anything else: check the installed version in `package.json` and read that version's docs. Do not write APIs
  from memory for fast-changing libraries (Next.js, Supabase, Tailwind CSS, shadcn/ui).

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
- The changed page was opened in a browser at phone width and works (or the human was asked to check it).
