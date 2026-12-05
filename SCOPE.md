# Scope — Brand Finance & Payment Management System

Admin-side finance system for a multi-vendor marketplace: manage registered brand accounts, record their payments to the platform, compute platform commissions, and monitor everything from one dashboard.

## MVP (this build)
- Admin-only JWT auth (single staff role for MVP).
- Brands: CRUD (name, contact, status active/suspended, commission rate %).
- Payments: record brand payments (amount, currency SYP/USD, period, method, status), list + filter by brand/status/month.
- Commissions: per-brand commission ledger entries (order ref, gross, rate, commission, net), auto-computed from rate.
- Dashboard: totals (collected, outstanding, commissions this month), per-brand balance, monthly series.
- Reports: CSV export for payments and commissions.
- Backend tests (Django) + CI (tests + frontend build + docker smoke).

## Stack (per Decision 001)
- Backend: Django + DRF + SimpleJWT, Postgres, Redis cache.
- Frontend: Nuxt 3 SPA, bilingual Arabic/English (RTL/LTR), admin dashboard UI.
- Docker: backend + frontend Dockerfiles, compose, GH Actions CI.
- Hosting (free): Vercel (frontend) + Render (API) + Neon (PG) + Upstash (Redis, prefixed keys).

## Not in MVP (future development)
- Multi-role staff permissions, brand-facing portal, payment gateway integrations, invoicing PDF, audit log UI.
