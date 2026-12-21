# InsightFlow AI

AI-powered analytics dashboard. **Status: Phase 1 of 10 (setup).** No app features yet.

## Run locally

Needs Node.js 22.12+, 24 or 26+ (tested on 22.24.0).

```bash
npm ci
cp .env.example .env.local   # keys are not needed until Phase 4
npm run dev
npm run check                # lint, types, tests, production build
```
