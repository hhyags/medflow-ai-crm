# MedFlow AI CRM - Plan to Build Map

This project was scaffolded from the seven MedFlow AI CRM master planning PDFs stored in `E:\bussiness portofolio\docs\source-plans`.

## Implemented foundation

- PRD scope: role dashboards, patients, appointments, EMR, prescriptions, lab, pharmacy, billing, notifications, analytics, reports, settings, and audit logs.
- UI/UX plan: accessible healthcare design system, responsive shell, clear navigation, forms, tables, dashboard cards, empty/module states, and visible focus states.
- System architecture: Next.js, React, TypeScript, Tailwind CSS, API route stubs, and Prisma/PostgreSQL schema.
- Database plan: normalized core schema for users, roles, doctors, patients, appointments, EMR, prescriptions, lab orders, invoices, and audit events.
- API plan: health, patients, appointments, and AI triage endpoints with JSON response standards.
- Expanded API plan: prescriptions, lab orders, invoices, notifications, audit events, and reports endpoints.
- Roadmap plan: first sprint foundation with product shell, module inventory, mock data, and QA scripts.
- QA plan: unit tests, typecheck script, and release-quality checklist.
- Handoff docs: OpenAPI starter, seed SQL, local setup, deployment checklist, and QA checklist.
- Connected prototype loop: dashboard action now runs patient registration, appointment, notification, consultation, prescription, lab order, invoice, follow-up notification, and audit logging in one visible workflow.
- Role dashboards: Reception, Doctor, Patient, and Admin routes added with role-specific operational views.
- Stateful prototype layer: pages and APIs use `lib/prototype-store.ts` so local workflow changes are visible during the running session.
- College demo mode: local generated database provides the required record counts and demo credentials without connecting to a real hospital system.

## Next build phases

1. Add real authentication and role-based route protection.
2. Connect PostgreSQL and run Prisma migrations.
3. Replace mock data with repository/service functions.
4. Build create/edit forms for patients, appointments, prescriptions, lab orders, and invoices.
5. Add automated end-to-end tests for critical workflows.
6. Integrate notification providers and AI model gateway after credentials are available.
