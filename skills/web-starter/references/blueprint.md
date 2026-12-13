# Base project blueprint

Target layout after `web-starter`. `[app]` marks files only apps have. Sites with locale URLs wrap the routes
in `app/[locale]/`.

```
.
├── AGENTS.md                 project rules (from project-kickoff)
├── CLAUDE.md                 one line: @AGENTS.md
├── PROJECT_SPEC.md
├── DESIGN.md                 design system (from design-system)
├── design/references/        screenshots the look is based on
├── README.md
├── .env.example
├── messages/
│   ├── en.json
│   └── my.json
├── app/
│   ├── layout.tsx            fonts, providers, header, footer
│   ├── globals.css           theme tokens from DESIGN.md
│   ├── not-found.tsx
│   ├── (dev)/design/page.tsx style guide, hidden in production
│   ├── error.tsx
│   ├── (marketing)/
│   │   └── page.tsx          Home
│   ├── (auth)/               [app]
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   └── (app)/                [app] needs login
│       ├── layout.tsx        redirects to login when signed out
│       ├── profile/page.tsx
│       └── settings/page.tsx
├── components/
│   ├── ui/                   shadcn/ui
│   ├── layout/               header, footer, mobile-menu, theme-toggle, language-switcher, user-menu
│   └── providers.tsx         theme, i18n, toasts
├── i18n/                     next-intl config and request helpers
├── lib/
│   ├── utils.ts
│   └── validation/           shared Zod schemas
├── server/                   [app] each file starts with import "server-only"
│   ├── supabase.ts           server client
│   ├── db/
│   └── actions/
├── supabase/
│   └── migrations/           [app] first one creates profiles with RLS on
├── tests/
│   ├── unit/                 Vitest
│   └── e2e/                  Playwright
├── vitest.config.ts
└── playwright.config.ts
```
