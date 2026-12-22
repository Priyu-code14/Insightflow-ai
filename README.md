# InsightFlow AI: Smart Analytics & AI Assistant

An AI-powered analytics dashboard. People sign up, get a private workspace with sample business data, see charts and key figures, ask an AI assistant questions about the numbers, generate written reports and manage workspace members.

- Live site: https://insightflow-ai-amber.vercel.app
- Code: https://github.com/Priyu-code14/Insightflow-ai
- Status: working, deployed, developed in 10 phases for learning and assessment. Not a production business product (see Known limitations).

## Features

- Landing page, signup, login, forgot and reset password, protected pages
- Dashboard: users, revenue, growth rate, active projects, trend lines, revenue and new-user charts, recent activity, 30/90/180-day filter
- Analytics: revenue and user charts with a comparison to the previous period
- AI assistant: streaming answers from Google Gemini, saved conversation, suggested prompts, clear conversation, labelled demo mode when the AI is unavailable
- Reports: AI-written reports with highlights and recommendations, history, CSV and Markdown download
- Users: search, sort, pages, roles (owner, admin, analyst, viewer), add and remove members
- Settings: profile name, notification preference (saved only), theme
- Light and dark theme, collapsible sidebar, mobile navigation

## Technology

Next.js 16 (App Router), React, TypeScript (strict), Tailwind CSS 4, Radix UI, Lucide icons, Recharts, React Hook Form, Zod, Supabase (Auth and PostgreSQL with Row Level Security), Google Gemini API (server side), Vitest, React Testing Library, Playwright with axe, GitHub Actions, Vercel.

## Folder structure

```text
app/            pages and API routes: (auth)/, auth/callback, dashboard/, api/
components/     ui/, layout/, dashboard/, charts/, forms/, ai/
lib/            auth/, actions/, env.ts, metrics.ts, members.ts, export.ts, validations.ts
services/       workspace.ts (data access), ai.ts (Gemini, prompt, retry, rate limit)
supabase/       migrations/0001-0003 (tables, security rules, functions)
tests/          unit/, components/, db/ (security rules in a real Postgres), e2e/
docs/           design, AI, API, testing, deployment, development log, demo script
proxy.ts        refreshes the session and sends visitors to login
```

## Install and run

Needs Node.js 22.12+ (or 24, 26+).

```bash
npm ci
cp .env.example .env.local     # then fill in the values below
npm run dev                    # http://localhost:3000
npm run check                  # lint, type check, tests, production build
```

## Environment variables

| Name | Purpose |
| --- | --- |
| NEXT_PUBLIC_SUPABASE_URL | Supabase project address |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Supabase public key (sb_publishable_...) |
| GEMINI_API_KEY | Google AI Studio key. Server only. If empty the app runs in demo mode |
| GEMINI_MODEL | Model name, for example gemini-3.5-flash-lite |
| AI_RATE_LIMIT_PER_MINUTE | AI requests per user per minute (default 5) |
| NEXT_PUBLIC_APP_URL | The site's own address, used in email links |

`SUPABASE_SECRET_KEY` is accepted but not used by the code. Never commit `.env.local`.

## Database setup

1. Create a Supabase project. Turn on the Data API, turn off automatic table exposure, turn on automatic RLS.
2. In the SQL Editor run, in order: `0001_init.sql`, `0002_ai_rate_limit.sql`, `0003_interactions.sql`.
3. Authentication > URL Configuration: set the Site URL and add `<address>/**` as a redirect URL.
4. For testing, turn off "Confirm email" (Supabase's built-in email sending is very limited).

Each new account automatically gets a workspace with 180 days of generated sample metrics. Accounts created before the scripts ran need the one-off fix described in docs/development-log.md.

## API and AI

See docs/api.md and docs/ai-integration.md. All AI calls happen on the server; the key never reaches the browser.

## Testing

```bash
npm run test                    # 28 unit, component and database-rule tests
npx playwright install chromium
npm run test:e2e                # public tests; signed-in tests need E2E_EMAIL and E2E_PASSWORD (a test account)
E2E_BASE_URL=https://your-site npm run test:e2e   # run against a deployed site
```

Results, including failures that were found and fixed: docs/test-report.md.

## Deployment

GitHub Actions (`.github/workflows/ci.yml`) runs the checks on every push. Vercel deploys `main`. Settings and steps: docs/deployment.md.

## Known limitations

- All figures are generated sample data; there is no import of real business data.
- Users can only be added if they already have an account. There are no email invitations.
- Notification settings are saved but no emails are sent. No payments.
- The AI can be wrong. Totals are calculated in code and given to it, but answers should still be checked. The free Gemini tier can be busy (the app retries, then shows an error or a labelled demo reply) and Google may use free-tier prompts to improve its products, so use sample data only.
- No full Content Security Policy; only a frame-ancestors rule and other basic security headers.
- Signed-in browser tests need a test account and are skipped in CI. Dark-mode contrast was checked by eye, not by tool. No cross-browser or load testing.
- TanStack Query and PDF export from the original plan were not built. Projects, members and settings use server actions instead of separate REST endpoints.
- Free-tier services: a Supabase project pauses after a week of inactivity, and Vercel's Hobby plan is for non-commercial use.
