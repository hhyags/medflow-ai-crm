# MedFlow AI CRM - College Demo Environment

This project is configured as a self-contained demonstration prototype.

It does not connect to a real hospital database. All demo data is generated locally and consistently from `lib/demo-database.ts`.

## Demo credentials

| Role | ID | Password | Dashboard |
|---|---:|---|---|
| Super Admin | SA001 | demo123 | `/admin` |
| Hospital Admin | HA001 | demo123 | `/admin` |
| Receptionist | REC001 | demo123 | `/reception` |
| Doctor - General Medicine | DOC001 | demo123 | `/doctor` |
| Doctor - Cardiology | DOC002 | demo123 | `/doctor` |
| Nurse | NUR001 | demo123 | `/nurse` |
| Laboratory Technician | LAB001 | demo123 | `/laboratory` |
| Pharmacist | PHA001 | demo123 | `/pharmacy` |
| Billing Executive | BIL001 | demo123 | `/billing` |
| Patient | PAT001 | demo123 | `/patient` |

## Generated data volume

- 500 patients
- 50 doctors
- 25 nurses
- 15 receptionists
- 20 laboratory staff
- 15 pharmacists
- 10 billing staff
- 15 departments
- 2 hospital branches
- 5,000 appointments
- 3,500 prescriptions
- 2,000 laboratory reports
- 1,500 pharmacy transactions
- 3,000 billing records
- 1,000 notifications
- 500 medical history records
- 1,000 follow-up appointments
- 500 inventory items
- 100 medicines
- 50 laboratory tests

## Demo workflow

The dashboard includes a "Run connected workflow" action that updates the local demo session:

Patient registration -> appointment booking -> notification -> doctor consultation -> prescription -> lab order -> invoice -> follow-up notification -> audit log.

## Important note

This is a presentation-grade prototype. For production, replace the local demo store with Prisma/PostgreSQL repositories and add real authentication, authorization, provider integrations, monitoring, rate limiting, and deployment secrets.
