---
name: launch-checklist
description: Pre-launch check for a website or web app before it goes to production or a real domain. Use when the human says launch, go live, ship, publish, deploy to production, or asks "is it ready?". Checks build, mobile layout, content, forms, SEO, speed, security, accessibility and setup, fixes what it can, and lists what needs the human.
---

# Launch checklist

Go through every item. Mark each one:

- **PASS**: already fine
- **FIXED**: you fixed it now
- **HUMAN**: needs a person (an account, a decision, money, legal text)

Never skip an item silently. If you cannot check something (for example, no browser available), mark it HUMAN
and say how to check it.

## 1. Build

- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] No `console.log` in app code, no "TODO" in text users can see
- [ ] No "Lorem ipsum", placeholder images or test data visible

## 2. Every page, every screen size

- [ ] Each page works at 375px (phone), 768px (tablet) and 1280px (desktop)
- [ ] No sideways scrolling on a phone
- [ ] Buttons and links are easy to tap (about 44px high); body text is at least 16px
- [ ] Every link works; no 404s
- [ ] Both languages: no missing translations, Myanmar text not clipped
- [ ] Both themes: readable, nothing invisible in dark mode
- [ ] A `ui-review` of every page has no open High findings
- [ ] HUMAN: a usability test with 3 to 5 real people (see the `ui-review` skill) and its top problems fixed
- [ ] A custom 404 page and error page exist (`app/not-found.tsx`, `app/error.tsx`)

## 3. Forms and flows

- [ ] Every form shows errors, shows a loading state, cannot be submitted twice, and confirms success
- [ ] The server validates all input, not only the browser
- [ ] Apps: sign up, log in, log out and password reset work from start to finish
- [ ] If the site sends email: it arrives and is not in spam

## 4. SEO and sharing

- [ ] Each page has its own title and description (`metadata` or `generateMetadata`)
- [ ] A share image (Open Graph) is set, and a shared link previews correctly
- [ ] `app/sitemap.ts` and `app/robots.ts` exist; preview deployments are not indexed
- [ ] Favicon and app icon are set
- [ ] Exactly one `h1` per page

## 5. Speed

- [ ] Images use `next/image`; no image file over about 300 KB
- [ ] Fonts use `next/font`
- [ ] Database: indexes on filtered and sorted columns, no queries inside loops, long lists paginated
- [ ] No fetch waterfalls on the main pages; no development-only scripts or CDN builds in production
- [ ] Lighthouse on mobile, run on the deployed URL (Chrome DevTools or PageSpeed Insights): Performance 90+,
      Accessibility 95+, SEO 95+

## 6. Security

- [ ] No secrets in client code; only `NEXT_PUBLIC_` variables are used in the browser
- [ ] `git ls-files | grep -i env` shows only `.env.example`
- [ ] Every Server Action and API route that changes data checks the logged-in user
- [ ] Row Level Security is on for every Supabase table
- [ ] Storage buckets are private unless their files are meant to be public
- [ ] An `audit` report from the last 7 days has no open Critical or High findings
- [ ] `npm audit` shows no high or critical issues
- [ ] Public forms (contact, sign up) have rate limiting or bot protection

## 7. Accessibility

- [ ] Every image has alt text (empty alt for decoration only)
- [ ] Every input has a label
- [ ] The whole site works with only a keyboard, and the focus outline is visible
- [ ] Text contrast is at least 4.5:1

## 8. Setup (mostly HUMAN)

- [ ] Production env vars are set on the host
- [ ] Custom domain connected, HTTPS works, `www` and non-`www` go to one address
- [ ] Analytics is on
- [ ] Error monitoring is on, so crashes are reported
- [ ] Apps: database backups are on, and one restore has been tested
- [ ] `docs/DEPLOYMENT.md` exists (see the `deploy` skill)
- [ ] A privacy policy page exists if any personal data is collected; a terms page for apps; a cookie notice
      if tracking cookies are used
- [ ] The owner can log in to the domain registrar, GitHub, hosting, database and email provider

## Report

Finish with this report:

```
Launch report: <project>, <date>
Ready to launch: yes / no

| Section | Pass | Fixed | Needs human |
|---|---|---|---|
| 1. Build | … | … | … |
| …        |   |   |   |

Needs human:
1. <what to do, and where>
```

If any Security item is neither PASS nor FIXED, "Ready to launch" is **no**.
