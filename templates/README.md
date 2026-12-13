# Templates

Starter projects to copy when a new project begins. Empty for now, on purpose.

A template designed before any real project is mostly guesses. Build your first real project, then strip it
down into:

- `templates/site/`: no login (landing page, portfolio, business site, blog)
- `templates/app/`: login and a database (Supabase)

A good template has only: a home page, a layout with header and footer, ONE finished example feature (agents
copy its pattern), `.env.example`, and a passing `npm run build`.

Copy a template into a new folder:

```bash
npx giget@latest gh:ThecrashO/web-kit/templates/app my-new-app
```

Until these exist, the `project-kickoff` skill starts projects with `create-next-app`.
