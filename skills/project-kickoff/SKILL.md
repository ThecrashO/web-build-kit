---
name: project-kickoff
description: Start a new website or web app from an idea. Use when the human wants to build a new site, app, landing page, portfolio, SaaS, dashboard or store and there is no code yet, or says "new project" or "I have an idea". Asks targeted questions until the requirements are clear, writes an approved PROJECT_SPEC.md, then sets up the project with web-starter, Git and a private GitHub repo.
---

# Project kickoff

Goal: turn an idea into an approved `PROJECT_SPEC.md` and a running, empty project. Write no feature code here.

## Step 1: Ask until it's clear

For anything beyond a simple site (a business system, saved data, payments, AI), run the `solution-design`
skill first and carry its decisions over. Ask only what it left open.

Ask in one numbered message. Skip anything the human already said.

1. What is it, in one sentence? Who is it for?
2. Which kinds of users are there (for example admin, staff, customer, guest), and what can each one do?
3. What is the ONE main thing a user does on it, step by step?
4. Which pages do you picture? (a rough list is fine)
5. Do users log in? What data does it save? Who may see or change each kind of data?
6. Payments? Emails? File uploads? Anything that must happen automatically (reminders, reports)?
7. Languages: English, Myanmar, or both? Which one is the default?
8. A site whose look you like (link), brand colors or logo, and the tone of the writing.
9. How many users at first? Phones, computers, or both?
10. When should v1 be live? Do you have a domain name?

Then ask follow-up questions on whatever is still vague. When an answer stays vague, propose a concrete
default and ask them to confirm it. Repeat until the core requirements are clear. Push anything big that is not
needed for the main job into "Later" (extra roles, payments, apps) and say so.

## Step 2: Write PROJECT_SPEC.md

Fill in [references/project-spec-template.md](references/project-spec-template.md).

- Decisions from `solution-design` go in the data model, architecture and decision log; its high risks become
  numbered requirements.
- v1 is the smallest version that does the ONE main thing end to end. Everything else goes under "Later".
- Plain language the human can check. Code-level detail only in the data model and architecture sections.
- Tell the human to read the WHOLE spec before approving: it steers every later session. If it is long, offer
  a standalone `PROJECT_SPEC.html` with a table of contents for easier reading. `PROJECT_SPEC.md` stays the
  source of truth; regenerate the HTML from it, never edit the HTML by hand.

Ask: "Is this v1 right? Anything to move in or out?" Do not continue until they approve it.

## Step 3: Pick the type

- **site**: no login and no user-saved data (landing page, portfolio, business site, blog). A contact form is
  fine.
- **app**: has login or saves user data.

Say which one and why, in one line.

## Step 4: Set up the project

1. If the web-kit repo (https://github.com/ThecrashO/web-kit) has a starter in `templates/<type>/`, copy it:
   `npx giget@latest gh:ThecrashO/web-kit/templates/<type> <folder-name>`. Otherwise follow the `web-starter`
   skill to build the base project.
2. Copy [assets/AGENTS.template.md](assets/AGENTS.template.md) into the project root as `AGENTS.md` and fill in
   its placeholders. If an `AGENTS.md` already exists (Next.js can create one), keep its content and add ours
   below it.
3. Create `CLAUDE.md` containing only the line `@AGENTS.md`, so agents that read `CLAUDE.md` instead of
   `AGENTS.md` get the same rules.
4. Save the approved spec as `PROJECT_SPEC.md` in the project root.
5. Write a short `README.md`: what it is, stack, how to run it, folder layout.
6. Check `.gitignore` covers `node_modules`, `.next`, `.env*` (but not `.env.example`), test output and `.ui-review/`. Remove
   any nested Git repositories a generator created.
7. `npm run build` must pass. Then `git init`, and make one clean first commit: `chore: initial project setup`.
8. Ask the human: "Create a private GitHub repo for this and push it?" On yes:
   `gh repo create <name> --private --source . --push`.

## Step 5: Hand over

Tell the human, briefly:

- what was created and how to run it (`npm run dev`)
- what they still need to do (accounts to create, env values to fill in)
- the first feature to build, from the spec's milestones, and that `add-feature` is the skill for it
