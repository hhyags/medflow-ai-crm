# Synthea CSV Input Folder

Place Synthea CSV exports in:

`E:\bussiness portofolio\data\synthea\csv`

Expected files when available:

- `patients.csv`
- `encounters.csv`
- `conditions.csv`
- `medications.csv`
- `observations.csv`
- `allergies.csv`
- `procedures.csv`
- `careplans.csv`
- `immunizations.csv`
- `providers.csv`

Do not edit Synthea originals. The import script reads these files and writes transformed MedFlow demo outputs into `data/generated`.
