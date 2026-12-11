# Sepanta Backend

Express 5 + TypeScript + MongoDB + Redis (BullMQ). API under `/api`.

## Docker
```
cp .env.example .env
docker compose up --build
```
- Front: http://localhost:3000 (proxies `/api/*` and `/uploads/*` to the backend)
- Back: http://localhost:4000/api/health
- Backend only: `docker compose up --build back` (mongo, redis and seed start with it).
- Seed runs automatically (idempotent): test admin `09120000000`, test user `09121111111`, 6 sample tours, settings.
- OTP is fixed to `DEV_OTP` (`1234`) while `SMSIR_SANDBOX=true`.
- Swagger: http://localhost:4000/docs. Log in with `/auth/send-otp` + `/auth/verify-otp`; the cookie is then sent by "Try it out". Controlled by `ENABLE_DOCS`.

## Local
`cd back && cp .env.example .env && pnpm install && pnpm dev` (needs Mongo replica set + Redis). Also `pnpm test`, `pnpm build`, `pnpm seed`.
