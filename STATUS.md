# Status

- [x] Scope and architecture decisions recorded
- [x] Django backend: brands, payments, commissions, dashboard, CSV reports
- [x] 28 backend tests passing locally
- [x] Nuxt 3 bilingual admin UI (ar RTL default / en LTR)
- [x] Dockerfile + docker-compose + CI (tests, build, docker smoke)
- [x] CI green on GitHub (backend tests, frontend build, docker smoke)
- [x] API deployed on Render (Free) and verified live: https://brand-finance.onrender.com
- [x] Frontend deployed on Vercel and verified live: https://brand-finance.vercel.app
- [x] Visual verification local (1366px + 390px, ar + en)
- [x] Visual verification on the live site (1366px + 390px, ar + en)
- [ ] Portfolio card
- [ ] LinkedIn post + Projects entry

## Deployment notes

- Vercel project settings must define `NUXT_PUBLIC_API_BASE_URL=https://brand-finance.onrender.com/api/v1` (Production) before building, otherwise the UI falls back to `http://localhost:8000/api/v1`.
- Render service env: `DATABASE_URL` (Neon), `REDIS_URL` (Upstash), `DJANGO_SECRET_KEY`, `DJANGO_SUPERUSER_*` for first-boot admin creation.
