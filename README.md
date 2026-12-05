# Brand Finance & Payment Management System

A bilingual (Arabic RTL / English LTR) finance administration system for managing
brands on a multi-vendor platform: brand records with per-brand commission rates,
payment tracking, a commission ledger with snapshot rates, dashboard totals, and
CSV reports.

## Status

| Layer | State |
| --- | --- |
| Backend API (Django REST) | Implemented, 28 tests passing in CI |
| Admin UI (Nuxt 3, ar/en) | Implemented, built in CI |
| Docker (compose + CI docker smoke) | Implemented |
| API (Render, Free) | Live: https://brand-finance.onrender.com |
| Admin UI (Vercel) | Deploying — link added once verified |

## Stack

- **Backend:** Django 5 + Django REST Framework + SimpleJWT, PostgreSQL, Redis cache
- **Frontend:** Nuxt 3 + Pinia + @nuxtjs/i18n (Arabic RTL default, English LTR)
- **Infra:** Docker, docker-compose, GitHub Actions CI (backend tests, frontend build, docker smoke)

## Features

- Admin-only JWT authentication (staff users), throttled token endpoint
- Brands CRUD: contact info, active/suspended status, commission rate 0–100%
- Payments: amount + currency (SYP/USD), billing month, method (cash / bank
  transfer / Sham Cash / Stripe), status (pending / paid / failed), paid_at
- Commission ledger: gross, rate snapshot (later rate changes never rewrite
  history), computed commission and brand net, unique order reference per brand
- Dashboard: collected / outstanding / this-month commissions per currency,
  per-brand balances, six-month series
- CSV reports for payments and commissions (UTF-8, Excel-ready)

## Money decisions

Money is `Decimal`, never float. Totals are kept per currency — SYP and USD are
never mixed. Commission rates are snapshotted into each ledger entry at creation
(see `DECISIONS.md`).

## API overview

| Endpoint | Auth | Description |
| --- | --- | --- |
| `GET /api/v1/health/` | public | Health check |
| `POST /api/v1/auth/token/` | throttled | Obtain JWT (staff only) |
| `POST /api/v1/auth/token/refresh/` | — | Refresh JWT |
| `GET/POST /api/v1/brands` | admin | List / create brands |
| `GET/PATCH /api/v1/brands/<id>` | admin | Retrieve / update a brand |
| `GET/POST /api/v1/payments` | admin | List (filterable) / create payments |
| `GET/PATCH /api/v1/payments/<id>` | admin | Retrieve / update a payment |
| `GET/POST /api/v1/commissions` | admin | List / create commission entries |
| `GET /api/v1/commissions/<id>` | admin | Retrieve a commission entry |
| `GET /api/v1/dashboard/` | admin | Aggregated totals, balances, monthly series |
| `GET /api/v1/reports/payments.csv` | admin | Payments CSV export |
| `GET /api/v1/reports/commissions.csv` | admin | Commissions CSV export |

## Run with Docker

```bash
docker compose up --build
# API on http://localhost:8000, admin UI on http://localhost:3000
# Demo data (5 brands, 20 payments, 15 commission entries) is seeded automatically.
```

## Run locally

```bash
# Backend
cd backend
pip install -r requirements.txt
DEBUG=True REDIS_URL=locmem://local python manage.py migrate
DEBUG=True REDIS_URL=locmem://local python manage.py seed_demo
DEBUG=True REDIS_URL=locmem://local python manage.py createsuperuser
DEBUG=True REDIS_URL=locmem://local python manage.py runserver

# Frontend
cd frontend
npm ci --legacy-peer-deps
NUXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1 npm run dev
```

## Tests

```bash
cd backend
DEBUG=True REDIS_URL=locmem://ci python manage.py test
```

See `SCOPE.md` for the MVP definition, `DECISIONS.md` for architecture choices,
and `STATUS.md` for current progress.
