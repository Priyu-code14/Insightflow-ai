# Test report (Phase 7)

Environment: Linux sandbox, Node 22.24.0, Next.js 16.5.3, Playwright Chromium (headless). Run on 22 December 2026.
Supabase and Gemini were **not** connected in this environment (no keys).

## Unit, component and database tests (Vitest): 24 of 24 passed

| Area | Tests |
| --- | --- |
| Environment validation | 4 |
| App shell, sidebar, mobile drawer | 3 |
| Auth button, growth calculation | 2 |
| Row level security, rate limit, adding members (real Postgres via PGlite) | 5 |
| Metrics, report validation, members search/pagination, CSV safety, settings validation | 7 |
| AI chat streaming and error, report generation error | 3 |

## End-to-end tests (Playwright): 9 passed, 9 skipped

Passed without any keys: landing page, signup link, redirect of 4 protected pages to login, API returns 401 to visitors, signup short-password message, login empty-field check.

Skipped here (need a test account in Supabase, so they could not be run in this environment): dashboard figures, date filter, user search, settings validation, assistant, report generation, mobile navigation, logout, signup.
Results from the author's machine are below.

## Signed-in end-to-end run on the author's machine (Windows, real Supabase and Gemini), 22 December 2026

First run: **15 passed, 2 failed, 1 skipped (signup, by design)**. Passed: dashboard figures, settings validation, assistant, report generation, mobile navigation, logout and all 9 public tests.

Failed: date range filter and user search. Both failed on 5 second waits (the filter text did not appear in time, and one login had not reached the dashboard in time). Likely cause, not yet confirmed: each page request looked the user up in Supabase about five times, which is slow from a distant region. Changes made: one cached lookup per request, and longer test waits (15 seconds per check). **Second run results: to be added after re-running.**

## Not yet tested

- Real Gemini replies were checked by hand only (see docs/ai-workflow.md).
- No cross-browser, load or screen-reader testing.

## How to run

```powershell
npm run check
npx playwright install chromium
npm run test:e2e
$env:E2E_EMAIL="test-account-email"; $env:E2E_PASSWORD="its-password"; npm run test:e2e
```

## Signed-in end-to-end run 3 (author's machine, 22 December 2026)

Result: 16 passed, 1 failed, 1 skipped (signup, by design).

Failed: "date range filter changes the dashboard". After clicking "90 days" the URL changed to days=90, but the text "Revenue (90 days)" did not appear within 15 seconds. The saved page snapshot shows the sidebar and header with an empty content area.

Same failure in all three signed-in runs, including after the test was changed to wait for the dashboard first. A timing explanation was tried and is disproved.

Manual check in development mode: the 90-day view works (users 1,300, revenue $218,850, growth 28.5%, matching the sample data) with no console errors. The automated run uses the production build.

Status: OPEN. Cause unknown. To be investigated in Phase 8.

## Signed-in run 5 (author's machine, after the chart and prefetch changes)

Result: 19 passed, 0 failed, 1 skipped (signup, by design).
- Date range filter now passes. Change made: link prefetch turned off for the three date links. The failure was in the production build only. Preloading is the suspected cause, which this run supports but does not prove. Run once more to confirm it is stable.
- Dashboard accessibility (axe) now passes.

## Live site run (22 December 2026)

19 passed, 0 failed, 1 skipped against https://insightflow-ai-amber.vercel.app. An earlier live run had 1 failure (Gemini 503), described in docs/deployment.md.

Repeat run after scoping the test checks to the main content area (author's machine, 22 December 2026): 40 passed, 0 failed (4 tests x 10: public accessibility, dashboard figures, date filter, dashboard accessibility). The original blank-content failure was never explained; it has not recurred since the date buttons became full page loads.

## Full run on the live site after the interface update (22 December 2026)

Tested against https://insightflow-ai-amber.vercel.app. Result: 19 passed, 0 failed, 1 skipped (signup, by design). Includes the date filter, report generation and the dashboard accessibility check in the new dark design.
