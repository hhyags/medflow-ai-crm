# MedFlow AI CRM - Synthea Import Pipeline

This college demo can use Synthea CSV exports as the primary medical dataset while generating the hospital-management records Synthea does not provide.

## Source

Synthea project: [https://github.com/synthetichealth/synthea](https://github.com/synthetichealth/synthea)

Synthea can export patient records as CSV/FHIR/C-CDA. For this pipeline, use CSV exports.

## Input folder

Place Synthea CSV files here:

```text
E:\bussiness portofolio\data\synthea\csv
```

Supported files:

- `patients.csv`
- `providers.csv`
- `encounters.csv`
- `conditions.csv`
- `medications.csv`
- `observations.csv`
- `allergies.csv`
- `procedures.csv`
- `careplans.csv`
- `immunizations.csv`

Do not modify the original Synthea exports.

## Run import

```powershell
cd "E:\bussiness portofolio"
pnpm data:synthea
```

To test with the built-in sample fixture:

```powershell
pnpm data:synthea:sample
```

## Outputs

The script writes:

- `data/generated/medflow-demo-database.json`
- `data/generated/medflow-demo-validation.json`
- `data/generated/medflow-supabase-seed.sql`

The SQL file is Supabase/PostgreSQL compatible for a demo schema named `medflow_demo`.

## Mapping

- Synthea patients -> MedFlow patients
- Synthea providers -> MedFlow doctors
- Synthea encounters -> appointments
- Synthea conditions/allergies -> medical history
- Synthea medications -> prescriptions
- Synthea observations -> laboratory reports / vitals
- Generated hospital data -> branches, departments, staff, inventory, bills, notifications, follow-ups, audit logs

## Validation

The importer verifies:

- Appointments connect to patients and doctors.
- Prescriptions connect to patients and appointments.
- Lab reports connect to patients and appointments.
- Bills connect to patients, appointments, and lab reports.
- Required demo volumes are generated.

If validation fails, the script exits with an error.

## Demo-only security note

The generated data is synthetic. Do not load real hospital data into this project.
