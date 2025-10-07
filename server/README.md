# Barber Shop - Server

This folder contains the backend API for the Barber Shop multi-tenant SaaS.

Quick start (local, requires Postgres):

1. Copy `.env.example` to `.env` and set `DATABASE_URL` and `JWT_SECRET`.
2. Install dependencies: `npm install`.
3. Run Prisma migrate (or `prisma db push` for dev): `npx prisma migrate dev --name init`.
4. Start dev server: `npm run dev`.

Endpoints:
- POST /api/v1/auth/signup
- POST /api/v1/auth/login
- POST /api/v1/subscriptions/checkout
