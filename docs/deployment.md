# Deployment (Vercel)

Environment variables (Vercel project settings, Production):
NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, GEMINI_API_KEY, GEMINI_MODEL, AI_RATE_LIMIT_PER_MINUTE, NEXT_PUBLIC_APP_URL (the live https address).
SUPABASE_SECRET_KEY is not used by the code, so it is not set (least privilege).

Supabase: Authentication > URL Configuration: Site URL and Redirect URL = the live https address (with /**).

Verification: `E2E_BASE_URL=<live url> npm run test:e2e` plus a manual login, AI question and report on the live site.
Status: NOT YET DEPLOYED. Add the verified URL and date here once checked.
