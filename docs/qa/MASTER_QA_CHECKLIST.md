# MedFlow AI CRM - QA Checklist

## Automated gates

- `pnpm typecheck`
- `pnpm test`
- `pnpm build`

## Functional smoke checks

- Landing page opens and links to dashboard.
- Login screen shows role selector.
- Dashboard renders appointment, metric, and AI signal cards.
- Patients screen shows registration form and patient registry.
- Patient detail pages open from registry links.
- Appointments screen creates booking payloads through server action.
- Prescription screen submits medication payloads through server action.
- Dashboard connected workflow creates patient, appointment, notification, consultation, prescription, lab order, invoice, follow-up, and audit events.
- Reception dashboard shows queue, patient search, and billing status.
- Doctor dashboard can complete a consultation.
- Patient dashboard shows self-service history.
- Admin dashboard shows operations and role coverage.
- API health endpoint returns `status: ok`.
- Module API endpoints return JSON envelopes.

## Accessibility checks

- Keyboard focus is visible.
- Form fields have labels.
- Tables have semantic headers.
- Primary touch targets are at least 44px tall.
- Reduced-motion users do not receive unnecessary animations.

## Release gates

- Code review approval.
- Security and privacy review.
- UAT sign-off from admin, doctor, reception, pharmacy, lab, and billing personas.
- Production validation checklist completed after deployment.
