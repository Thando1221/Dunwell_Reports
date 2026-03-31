# Dunwell Clinic API — Backend

This is the Express.js backend that connects to your Azure SQL Server database.

## Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Create `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Then fill in your real database credentials.

3. **Run locally:**
   ```bash
   npm run dev
   ```
   The API will be available at `http://localhost:5000/api`

## Deploy

You can deploy this to any Node.js hosting:
- **Azure App Service** (recommended since your DB is on Azure)
- **Railway** — https://railway.app
- **Render** — https://render.com
- **Fly.io** — https://fly.io

After deploying, update the frontend's `VITE_API_URL` environment variable to point to your deployed API URL.

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Login with username/password |
| GET | `/api/patients?startDate=&endDate=` | Yes | Get patients |
| GET | `/api/appointments?startDate=&endDate=` | Yes | Get appointments |
| GET | `/api/register?startDate=&endDate=` | Yes | Get register entries |
| GET | `/api/users` | Yes | Get staff users |
| GET | `/api/catalogue` | Yes | Get service catalogue |
| GET | `/api/health` | No | Health check |

All authenticated endpoints require `Authorization: Bearer <token>` header.
