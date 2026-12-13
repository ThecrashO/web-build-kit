# Decisions

Why each tool was chosen. To change a decision, change it here first, then update
`skills/stack-rules/SKILL.md`.

| Area | Choice | Why | Revisit when |
|---|---|---|---|
| Framework | Next.js (App Router) | One framework for both sites and apps. AI agents know it well, and it ships version-matched docs for agents. | A project is pure content with no interactivity (consider Astro) |
| Language | TypeScript | Type errors catch agent mistakes before users see them. | Never |
| Styling | Tailwind CSS | Styles sit next to the markup; agents write it reliably. | Never |
| Components | shadcn/ui | The code is copied into the project, so you own it and can change it. | Never |
| Backend | Supabase | Database, login and file storage in one account; standard Postgres; free tier to start. | You need something Supabase can't do |
| Hosting | Vercel | Built by the Next.js team; a preview URL for every push; free tier. | Costs grow past what the project earns |
| Packages | npm | Comes with Node.js; one less tool to learn. | Never |
