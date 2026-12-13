---
name: project-kickoff
description: Start a new website or web app from an idea. Use when the human wants to build a new site, app, landing page, portfolio, SaaS, dashboard or store and there is no code yet, or says "new project" or "I have an idea". Interviews the human, writes an approved SPEC.md, picks the site or app setup, and scaffolds a running project with the web-kit rules.
---

# Project kickoff

Goal: turn an idea into an approved `SPEC.md` and a running, empty project. Write no feature code here.

## Step 1: Interview

Ask these in one message, numbered. Skip any the human already answered.

1. What is it, in one sentence?
2. Who uses it? (customers, staff, only you)
3. What is the ONE main thing a user does on it?
4. Which pages do you picture? (a rough list is fine)
5. Do users log in? Does it save things users create (bookings, posts, orders)?
6. Does it take payments? Does it send emails?
7. A site whose look you like (link), and brand colors or logo if you have them.
8. When should v1 be live? Do you have a domain name?

If an answer is vague, propose a concrete default and ask them to confirm it, instead of asking the same
question again.

## Step 2: Write SPEC.md

Fill in [references/spec-template.md](references/spec-template.md).

- v1 is the smallest version that does the ONE main thing end to end. Everything else goes under "Later".
- Plain language the human can check. No code.

Show the spec and ask: "Is this v1 right? Anything to move in or out?" Do not continue until they approve it.

## Step 3: Pick the type

- **site**: no login and no user-saved data (landing page, portfolio, business site, blog). A contact form is
  fine.
- **app**: has login or saves user data.

Say which one and why, in one line.

## Step 4: Scaffold

1. If the web-kit repo (https://github.com/ThecrashO/web-kit) has a starter in `templates/<type>/`, copy it:
   `npx giget@latest gh:ThecrashO/web-kit/templates/<type> <folder-name>`.
   If not, create a fresh project: `npx create-next-app@latest <folder-name> --yes`, then confirm it uses
   TypeScript, Tailwind CSS and the App Router.
2. Add the project rules: copy [assets/AGENTS.template.md](assets/AGENTS.template.md) into the project root as
   `AGENTS.md` and fill in its placeholders. If the project already has an `AGENTS.md` (Next.js can create
   one), keep that content and add ours below it.
3. Save the approved spec as `SPEC.md` in the project root.
4. Set up shadcn/ui with `npx shadcn@latest init`, using its defaults.
5. For **app** only: install `@supabase/supabase-js` and `@supabase/ssr`, then follow Supabase's current
   Next.js guide for the server and browser clients. Add `.env.example` with the variable names and no values.
   Tell the human which values to put in `.env.local` and where to find them in the Supabase dashboard. Never
   ask them to paste keys into the chat.
6. `npm run build` must pass. Start the dev server and check that the home page loads.
7. Run `git init` and make the first commit: `chore: scaffold project`.

## Step 5: Hand over

Tell the human, briefly:

- what was created and how to run it (`npm run dev`)
- what they still need to do (accounts to create, env values to fill in)
- the first feature you suggest building next, taken from `SPEC.md`
