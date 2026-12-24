---
name: web-starter
description: Build the base of a new Next.js website or web app so feature work can start - layout, light/dark theme, English/Myanmar language switch with a proper Myanmar font, Supabase login pages and Profile/Settings for apps, forms, test setup and providers. Use right after project-kickoff, or when the human says scaffold, bootstrap, starter, or "set up the project".
---

# Web starter

Goal: an empty but production-shaped project that builds, tests and runs. No feature code yet.

Read the `stack-rules` skill first. These libraries change often: before installing each one, read its current
official docs (a docs MCP server such as Context7 if available, otherwise a web search). Follow the docs over
anything in this skill when they disagree, and tell the human what differed.

The target folder layout is in [references/blueprint.md](references/blueprint.md).

## Steps

1. **Create** the project: `npx create-next-app@latest <folder> --yes`. Confirm it uses TypeScript, Tailwind CSS,
   ESLint and the App Router.
2. **UI kit:** `npx shadcn@latest init` with defaults. Then, if there is no `DESIGN.md` yet, run the
   `design-system` skill now, before building any layout. Add only what the base needs: button, input, label, form,
   card, dropdown-menu, sheet (mobile menu), sonner (toasts).
3. **Theme:** `next-themes` provider using the `class` attribute, defaulting to the system theme. Theme toggle in
   the header.
4. **Languages:** `next-intl` with locales `en` and `my`, default from the spec. All user-visible text lives in
   `messages/en.json` and `messages/my.json`; none is hard-coded. Language switcher in the header.
   - Sites: put the locale in the URL (`/en/...`, `/my/...`) so search engines index both languages.
   - Apps: keep the locale in a cookie, without a URL prefix.
5. **Myanmar font:** load the Myanmar fonts that `DESIGN.md` names (default Noto Sans Myanmar) through
   `next/font/google` with the `myanmar` subset, placed after the Latin font in each font stack, as the
   `design-system` skill's `references/myanmar-fonts.md` shows. Set `<html lang>` from the locale and give
   Myanmar text a taller line-height (around 1.7) so stacked characters are not cut off. Unicode only, never
   Zawgyi.
6. **Layout:** header (logo, navigation, theme toggle, language switcher, user menu for apps), footer, mobile
   menu, `app/not-found.tsx`, `app/error.tsx`, and a `loading.tsx` for slow routes.
7. **Pages:**
   - site: Home plus empty shells for the pages in the spec.
   - app: public Home; sign up, log in, log out and forgot password with Supabase Auth (`@supabase/ssr`); Profile
     and Settings behind login. Set up server and browser Supabase clients and session refresh exactly as the
     current Supabase Next.js guide says. Create a `profiles` table migration with RLS on.
8. **Forms:** `react-hook-form` with Zod schemas and the shadcn Form component. The same Zod schema validates
   again on the server.
9. **Tests:** Vitest and Testing Library for unit and integration tests (`npm test`). Playwright for one smoke
   test (`npm run test:e2e`): the home page loads in both languages; for apps, sign up then log in.
10. **Env:** `.env.example` with every variable name and no values.
11. **CI:** `.github/workflows/ci.yml` runs `npm ci`, lint, `npm test` and `npm run build` on every pull request
    and on pushes to `main`, with read-only permissions and placeholder env values, never real secrets. Tell the
    human how to require this check before merging, if their GitHub plan allows it.
12. **Check:** `npm run build`, `npm run lint`, `npm test` and `npm run test:e2e` pass. Run the `ui-review`
    skill on the base pages and fix its High findings.
13. **Commit:** `chore: base setup`.
