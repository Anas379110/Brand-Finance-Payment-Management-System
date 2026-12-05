# Decisions — Brand Finance & Payment Management System

## 001 Stack and deploy pattern (2026-12-05)
Same proven free-tier pattern as Ware (shipped same day): Django REST API on Render + Nuxt 3 storefront/admin on Vercel + Neon Postgres + shared Upstash Redis with a per-project key prefix. Docker everywhere; GH Actions CI with backend tests, frontend build, and a docker smoke job. Rationale: verified working end to end today, zero cost, no scope reduction.

## 002 Money model (2026-12-05)
Decimal fields, never floats. Amounts stored in original currency (SYP/USD) with a currency column; dashboard converts nothing, shows per-currency totals. Commission = gross * rate / 100 computed at ledger-entry creation, stored as a snapshot (rate changes don't rewrite history).
