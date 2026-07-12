# MedFlow AI CRM - Autonomous Requirements Review

## Product intent

MedFlow AI CRM is a hospital management and patient relationship platform for reception, doctors, patients, administrators, laboratory teams, pharmacy teams, billing teams, and operations leadership.

The prototype must support stakeholder demonstrations and future engineering. It should therefore behave like a connected system, even where production integrations are represented by safe local services.

## Required end-to-end workflow

1. Reception registers a patient.
2. Reception books or checks in an appointment.
3. Notification is queued for the patient.
4. Doctor opens consultation context.
5. Doctor records diagnosis and treatment notes.
6. Doctor creates prescription.
7. Billing creates invoice and payment state.
8. Laboratory creates or completes test request.
9. Follow-up notification is queued.
10. Medical history and audit trail reflect the workflow.

## Missing production decisions

The PDFs and prompt define module scope, but these items still require final business approval before true production build:

- Exact hospital branch model and multi-tenant billing rules.
- Authentication provider: custom credentials, Auth.js, Clerk, hospital SSO, or enterprise SAML/OIDC.
- Notification providers for SMS, email, WhatsApp, and push.
- Payment gateway and GST invoicing format.
- File storage provider and report retention policy.
- AI model/provider, clinical safety policy, and human-review requirements.
- Regulatory requirements by deployment region.

## Prototype decisions

- Use Next.js App Router with TypeScript.
- Use Tailwind with source-owned shadcn-style primitives.
- Use Prisma schema for PostgreSQL production shape.
- Use in-memory prototype store for local end-to-end workflows until a database URL is configured.
- Enforce RBAC through a central permission map and expose the model in Settings.
- Treat AI features as assistive only, with visible clinician-review disclaimers.
- Keep all local project files under `E:\bussiness portofolio`.

## Definition of complete prototype

- All main navigation routes load.
- All role dashboards have meaningful module-specific content.
- Patient, appointment, prescription, lab, billing, notification, report, analytics, and audit workflows are connected.
- Forms validate required inputs.
- State changes are visible after actions.
- API routes return consistent JSON.
- QA checks pass: typecheck, tests, production build.

## Current prototype status

- Connected workflow loop implemented through `runConnectedDemoWorkflowAction`.
- Stateful local prototype store implemented under `lib/prototype-store.ts`.
- Role dashboards implemented for Reception, Doctor, Patient, and Admin.
- Main module APIs are connected to the same local store for session-visible mutations.
- Remaining production upgrade: swap local store for Prisma repositories, add real authentication, connect external providers, and deploy with managed infrastructure.
