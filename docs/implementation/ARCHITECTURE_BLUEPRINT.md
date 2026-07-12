# MedFlow AI CRM - Architecture Blueprint

## Frontend

- Next.js App Router route modules under `app/`.
- Shared application shell with role-aware navigation.
- Responsive pages for desktop, tablet, and mobile.
- Accessible forms, labels, keyboard focus, status badges, table headers, loading states, error states, and empty states.
- Source-owned shadcn-style primitives under `components/ui/`.

## Backend

- Route handlers under `app/api/**/route.ts`.
- Server Actions for first-party form mutations.
- Consistent JSON response envelope: `{ data, total?, message?, error? }`.
- Central prototype store under `lib/prototype-store.ts`.
- Future production repository layer can swap in Prisma without changing page composition.

## Database

- Prisma schema targets PostgreSQL.
- Core models: User, Doctor, Patient, Appointment, MedicalRecord, Diagnosis, ClinicalNote, Prescription, LabOrder, Invoice, AuditEvent.
- Indexes on role, patient name, phone, risk level, appointment time/status, invoice status, audit module/time.
- Seed SQL exists for first production-like data.

## Authentication and permissions

- Prototype login is role-preview based.
- Production auth should use secure sessions or JWT with password hashing/SSO.
- RBAC source of truth: `lib/rbac.ts`.
- Do not rely on route middleware alone. Re-check permissions in server actions and route handlers.

## Notifications

- Prototype queues notification records locally.
- Production adapters should support SMS, email, WhatsApp, and push.
- Notification types: appointment reminder, medicine reminder, lab ready, follow-up, billing reminder, birthday wish.

## AI services

- Prototype AI route returns deterministic assistive output.
- Production AI must include audit logging, clinician review, rate limiting, prompt safety, and no autonomous diagnosis.

## Storage

- Prototype documents are local project files.
- Production file uploads should use S3/Supabase Storage with signed URLs, malware scanning, file type validation, size limits, and audit events.

## Deployment, caching, logging, monitoring

- Build target: Next.js production build.
- Deployment candidates: Vercel for frontend/API; managed PostgreSQL for data.
- Monitoring: Sentry or equivalent.
- Logging: structured logs with request IDs and audit events.
- Caching: cache read-heavy reports and analytics; never cache user-private clinical data without user scoping.

## Security controls

- Input validation on every mutation.
- Password hashing in production auth.
- CSRF protection through framework/server action patterns and same-site cookies.
- XSS prevention by default React escaping and sanitizing uploaded/generated content.
- SQL injection prevention through Prisma parameterization.
- Rate limiting on auth, AI, notifications, and public APIs.
- Audit logs for sensitive access and changes.
