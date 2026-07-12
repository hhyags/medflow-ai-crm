# MedFlow AI CRM - Setup

## Local run

```powershell
cd "E:\bussiness portofolio"
pnpm install
pnpm dev
```

## Required environment

Copy `.env.example` to `.env` and set:

```text
DATABASE_URL="postgresql://..."
```

## Database

```powershell
pnpm db:generate
pnpm db:migrate
```

After migrations, review and run `prisma/seed.sql` in PostgreSQL.

## Production readiness

- Add real authentication provider.
- Enforce RBAC in server components, route handlers, and server actions.
- Connect notification provider credentials.
- Connect AI gateway credentials.
- Configure Sentry or equivalent monitoring.
- Set database backups and audit retention.
