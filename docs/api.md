# API documentation

All routes need a logged-in session cookie. Without one they return 401. Errors are JSON: `{ "error": "message" }`.

| Method and path | Purpose | Success | Errors |
| --- | --- | --- | --- |
| GET /api/metrics | Summary for the workspace: periods, users, revenue, growth, facts | 200 JSON | 401 |
| GET /api/ai/chat | Saved conversation (up to 20 messages) | 200 JSON list | 401, 403 viewer |
| POST /api/ai/chat | Body `{ "message": "text, 1 to 1000 characters" }`. Streams the answer as plain text | 200 text stream (or a labelled demo reply) | 400 bad input, 401, 403, 429 too many requests |
| DELETE /api/ai/chat | Clear the conversation | 204 | 401, 500 |
| POST /api/reports | Generate and save an AI report | 201 JSON `{ title, summary, highlights, recommendations }` | 401, 403, 429, 500, 502 AI failed (nothing saved) |
| GET /api/reports/{id}/export?format=csv or md | Download a report | 200 file | 401, 404 |
| GET /auth/callback?code=...&next=... | Finishes email links, then redirects | 307 | sends to /login on failure |

Rules: AI routes allow 5 requests per user per minute (database counter). Viewers cannot use the assistant or create reports. Every database read and write is also restricted by Row Level Security, so these checks do not depend on the page code alone.

## Server actions (not REST)

Login, signup, forgot and reset password, logout, add or change or remove a member, add a project, switch workspace and save profile are Next.js server actions. They validate input with Zod and rely on the same database rules. The original plan listed separate REST endpoints for projects, activities, members and settings; these were built as server actions instead.
