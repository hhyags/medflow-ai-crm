-- MedFlow AI CRM seed data starter.
-- Run after Prisma migrations are applied to PostgreSQL.

insert into "User" ("id", "email", "name", "role", "active", "createdAt", "updatedAt")
values
  ('usr_admin', 'admin@medflow.local', 'MedFlow Admin', 'ADMIN', true, now(), now()),
  ('usr_doctor_1', 'meera@medflow.local', 'Dr. Meera Iyer', 'DOCTOR', true, now(), now()),
  ('usr_reception_1', 'reception@medflow.local', 'Reception Desk', 'RECEPTION', true, now(), now())
on conflict ("email") do nothing;

insert into "Patient" ("id", "mrn", "name", "dateOfBirth", "gender", "phone", "riskLevel", "createdAt", "updatedAt")
values
  ('pat_10021', 'P-10021', 'Aarav Sharma', '1980-04-12', 'Male', '+91 98765 11021', 'MEDIUM', now(), now()),
  ('pat_10022', 'P-10022', 'Nisha Rao', '1995-09-20', 'Female', '+91 98765 11022', 'HIGH', now(), now())
on conflict ("mrn") do nothing;
