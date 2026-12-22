# Development log

Built with Claude as the AI coding assistant, in 10 phases, with approval before each phase. The code was run and checked on the author's Windows computer and the live site. The "Reviewed by me" column is for the author to fill in: record what you read, understood and changed.

| Phase | What the AI produced | Reviewed by me | Problems found and what was done |
| --- | --- | --- | --- |
| 1 Setup | Project config, strict TypeScript, env validation, tests |  | Project was inside OneDrive (sync risk); a lint warning in postcss.config.mjs fixed |
| 2 Design system | Tokens, themes, sidebar, mobile drawer |  | shadcn installer not reachable, components written by hand in its style |
| 3 Pages | Landing, auth screens, dashboard layouts with labelled sample data |  |  |
| 4 Auth and database | Supabase auth, tables, Row Level Security, protected routes, security tests in a real Postgres |  | Account created before the tables existed had no workspace: fixed with a one-off SQL script |
| 5 AI | Gemini streaming chat, reports, rate limit, demo mode |  | gemini-3.8-flash returned 503 (busy): switched model by setting; AI added a running user count and mis-added revenue: fixed in Phase 8 |
| 6 Interactions | Filters, members, settings, export, validation |  |  |
| 7 Testing | Component tests, Playwright, test report |  | Signed-in run found failures: date filter test failed repeatedly (timing guess disproved) |
| 8 Hardening | Error screens, security headers, SEO, code-calculated AI totals, axe tests |  | axe found a keyboard-focus problem in charts (fixed); date filter test passed after turning off link prefetch (cause not proven); repeated login lookups cut |
| 9 Deploy | GitHub Actions, Vercel steps, remote test mode |  | First live run: report generation failed on a Gemini 503; added retry; later live run 19 passed, 1 skipped |
| 10 Docs and polish | README, docs, trend lines, bar chart, nicer landing page |  | Only real data is shown in the interface |

## Key prompts

- The original master specification (kept in the author's files) defined the stack, 13 rules and 10 phases.
- Each phase was started with "start Phase N" after the previous phase passed on the author's computer.
- Failures were reported back by pasting the real test output, which led to the fixes above.
