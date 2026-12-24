# Decisions

Why each tool was chosen. To change a decision, change it here first, then update
`skills/stack-rules/SKILL.md`.

| Area | Choice | Why | Revisit when |
|---|---|---|---|
| Framework | Next.js (App Router) | One framework for both sites and apps; AI agents know it well; ships version-matched docs for agents. | A project is pure content with no interactivity (consider Astro) |
| Content-only sites | Astro allowed instead of Next.js | Static and cheap to host; `web-starter` doesn't cover it, so record the choice in the spec. | The site needs login or saved data |
| CI | GitHub Actions on every pull request | Catches a broken build before a person has to. | Never |
| Language | TypeScript | Type errors catch agent mistakes before users see them. | Never |
| Styling | Tailwind CSS | Styles sit next to the markup; agents write it reliably. | Never |
| Components | shadcn/ui | The code is copied into the project, so you own it and can change it. | Never |
| Forms | react-hook-form + Zod | One schema validates in the browser and again on the server. | Never |
| Languages | next-intl, `en` + `my` | Myanmar users; both languages from day one is cheaper than adding one later. | A project is English-only by design |
| Theme | next-themes | Light/dark with no flash; the shadcn/ui default. | Never |
| Backend | Supabase | Database, login and file storage in one account; standard Postgres; RLS; free tier to start. | You need something Supabase can't do |
| Hosting | Vercel | Built by the Next.js team; preview URL for every branch; auto-deploy from GitHub. | Costs grow past what the project earns (consider a VPS) |
| Tests | Vitest + Playwright | Fast unit tests; one real-browser check of the main flows. | Never |
| Packages | npm | Comes with Node.js; one less tool to learn. | Never |

## Why one Next.js app instead of separate frontend, backend and mobile apps

The Agentic Coding book's example uses separate projects (React + Vite web, Express + Prisma API, Expo mobile).
That suits teams and projects that need a mobile app from the start. For a solo builder, one Next.js app with
Supabase (the stack the Vibe Coding book uses) has fewer moving parts: one repo, one deploy, one place for
auth.

**Revisit when** a native mobile app becomes a real requirement. Then add an Expo app that talks to the same
Supabase project, and a `mobile-starter` skill for it.
