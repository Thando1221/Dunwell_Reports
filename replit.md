# Dunwell Youth Priority Clinic — Reports

## Overview
A full-stack clinic reporting application for Dunwell Youth Priority Clinic. Staff can log in and view reports on patients, appointments, financials, and more.

## Architecture

### Frontend
- **React 18** with TypeScript and Vite (port 5000, webview)
- **React Router v6** for client-side routing
- **TanStack Query** for data fetching
- **Tailwind CSS** + shadcn/ui component library
- **Recharts** for data visualisation
- **jsPDF** + html2canvas for PDF report generation

### Backend
- **Express.js** API server (port 3001, console workflow)
- **Azure SQL** (Microsoft SQL Server) via `mssql`
- **JWT** authentication
- Vite proxies `/api` requests to the backend during development

### Key Files
- `src/lib/api.ts` — all frontend API calls (uses `/api` relative path)
- `src/App.tsx` — routing (Login → Dashboard)
- `backend/server.js` — Express server entry point
- `backend/db.js` — Azure SQL connection pool
- `backend/routes/` — auth, patients, appointments, register, users, catalogue, financial

## Environment Variables / Secrets
Stored as Replit Secrets:
- `DB_SERVER` — Azure SQL server hostname
- `DB_DATABASE` — database name
- `DB_USER` — database user
- `DB_PASSWORD` — database password
- `JWT_SECRET` — JWT signing secret

Non-sensitive env vars (set via Replit env):
- `PORT=3001` — backend port
- `VITE_API_URL=/api` — frontend API base (proxied by Vite)
- `DB_PORT=1433`
- `DB_ENCRYPT=true`
- `DB_TRUST_SERVER_CERTIFICATE=false`

## Running the App
Two workflows run in parallel:
1. **Start application** — `npm run dev` (Vite, port 5000)
2. **Backend API** — `cd backend && node server.js` (Express, port 3001)

## Deployment
Build command: `npm run build`
Run command: `node ./dist/index.cjs`
