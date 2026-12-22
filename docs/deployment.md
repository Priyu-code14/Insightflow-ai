# Deployment (Vercel)

Environment variables (Vercel project settings, Production):
NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, GEMINI_API_KEY, GEMINI_MODEL, AI_RATE_LIMIT_PER_MINUTE, NEXT_PUBLIC_APP_URL (the live https address).
SUPABASE_SECRET_KEY is not used by the code, so it is not set (least privilege).

Supabase: Authentication > URL Configuration: Site URL and Redirect URL = the live https address (with /**).

Verification: `E2E_BASE_URL=<live url> npm run test:e2e` plus a manual login, AI question and report on the live site.
Status: DEPLOYED. See the verification sections below.

## Live deployment verified (22 December 2026)

Live address: https://insightflow-ai-amber.vercel.app (HTTPS, Vercel, function region Mumbai bom1)
Browser tests against the live site, after adding retry for a busy AI service: 19 passed, 0 failed, 1 skipped (signup, by design).
Earlier live run: 18 passed, 1 failed. Report generation failed because Gemini returned a 503 (service busy). The app saved nothing and showed an error, as designed. Fixed by retrying busy responses up to 3 times.
Known limitation: AI features depend on Google's Gemini service. If it is unavailable for longer than the retries, chat falls back to a labelled demo reply and reports show an error.
