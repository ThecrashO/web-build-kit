---
name: deploy
description: Deploy a web-build-kit project to Vercel with Supabase - the first deployment, later updates, failed deploys and rollbacks. Use when the human says deploy, publish, put it online or go live, or when a deployment fails. After the first deployment it writes docs/DEPLOYMENT.md so later deployments don't start from zero.
---

# Deploy

Never ask the human to paste a secret value or access token into the chat or into a file. Tell them which
variable to set and where.

## Before any deployment

- `launch-checklist` has passed, or the human has accepted the listed risks.
- `git status` is clean and `main` is pushed to GitHub. No repo yet? Ask, then
  `gh repo create <name> --private --source . --push`.

## First deployment

1. **Account:** the human has a Vercel account connected to GitHub. Use the Vercel MCP server if available,
   otherwise the Vercel CLI (`npm i -g vercel`; the human runs `vercel login`).
2. **Connect the repo** (Vercel dashboard import, or `vercel link` then `vercel git connect`), so that pushes to
   `main` deploy to production and other branches get preview URLs.
3. **Environment variables:** list every name from `.env.example`. The human adds the values in the Vercel
   dashboard or with `vercel env add <NAME> production`.
4. **Supabase:** use a production project separate from development if possible. With the human's OK, apply the
   migrations to it. Set the Auth Site URL and redirect URLs to the production domain. Confirm RLS is on.
5. **Deploy:** push to `main` (or run `vercel --prod`). Watch the build logs and fix failures.
6. **Smoke test the live URL:** home page, the main workflow, sign up and log in, at phone width, both languages,
   and the browser console shows no errors or warnings.
7. **Domain:** the human owns the domain. Add it in Vercel, set the DNS records it shows, and check HTTPS and the
   `www` redirect.
8. **Write `docs/DEPLOYMENT.md`:** hosting and project names, environments and branches, env variable names
   (never values), domain and DNS, Supabase project references, how migrations are applied, who owns each
   account, decisions made and why, and how to roll back.

## Later deployments

Normally merging to `main` deploys by itself. Use this skill again when a change needs more than that:

1. Read `docs/DEPLOYMENT.md`.
2. New env variables: the human adds them before merging.
3. Database changes: apply migrations before the code that needs them. Keep migrations backward compatible,
   because a code rollback does not undo a migration.
4. Merge, watch the build, smoke test.
5. Update `docs/DEPLOYMENT.md` with anything new.

## When it breaks

- Failed build: read the build log, reproduce with `npm run build` locally, fix, push.
- Broken live site: roll back to the last good deployment (Vercel dashboard Instant Rollback, or
  `vercel rollback`), then fix on a branch.
