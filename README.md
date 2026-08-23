# Uruwa Bazar Nagar Panchayat — GIS & MIS Portal

Digital platform for **Uruwa Bazar Nagar Panchayat, Gorakhpur** — property tax, water billing, citizen services, and an internal Management Information System (MIS) for panchayat staff.

## Project Structure

```
uruwa-bazar-mis/
├── frontend/     # Next.js 14 — public website + MIS portal
├── backend/      # Express + Prisma + PostgreSQL (PostGIS)
├── mobile/       # Native Android WebView wrapper
└── docs/         # Data dictionary and reference docs
```

## Prerequisites

- **Node.js** 18+
- **PostgreSQL** 14+ with PostGIS extension
- **Android Studio** (for mobile app)
- **Java 17** (for Android build)

## Quick Start

### 1. Database

```bash
createdb uruwa_bazar_mis
psql uruwa_bazar_mis -c "CREATE EXTENSION IF NOT EXISTS postgis;"
```

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev
npm run seed
npm run import:properties -- --file=./data/sample-properties.xlsx
npm run dev
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

### 4. Mobile

Open `mobile/` in Android Studio. Set `BASE_URL` in `app/build.gradle.kts`. Build and run.

## Default Admin Credentials (seed)

| Email | Password | Role |
|---|---|---|
| admin@uruwabazar.gov.in | Admin@123 | ADMIN |
| clerk@uruwabazar.gov.in | Clerk@123 | CLERK |
| officer@uruwabazar.gov.in | Officer@123 | OFFICER |
| surveyor@uruwabazar.gov.in | Surveyor@123 | SURVEYOR |

## Property Data Import

```bash
cd backend
npm run import:properties -- --file=/path/to/updated-file.xlsx
```

See [docs/data-dictionary.md](docs/data-dictionary.md) for column mapping.

## License

Proprietary — Uruwa Bazar Nagar Panchayat, Gorakhpur.
