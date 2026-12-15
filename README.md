# HRM System

A human resource management app for managing departments, positions, employees, employee documents and monthly payroll.
I built it as a technical assessment, with a FastAPI backend and a Next.js frontend.

## Features

- **Authentication:** register and log in with email and password. Passwords are hashed with bcrypt, and the API issues JWT access tokens that expire after 30 minutes.
- **Departments and positions:** create, list, update and delete the master data that employees are linked to.
- **Employees:** full employee records with department, position, employment type, basic salary and status (onboarding, active, inactive, terminated).
- **Employee documents:** upload, list, download and delete files such as a CV or ID. Uploads are checked for type (PDF, JPEG, PNG) and size (5 MB max) and stored under a generated file name.
- **Payroll:** monthly payroll records per employee. The server calculates the net salary and rejects a second record for the same employee and month.

## Tech stack

| Layer | Technologies |
|---|---|
| Backend | Python, FastAPI, SQLAlchemy, Pydantic, python-jose (JWT), bcrypt |
| Database | PostgreSQL |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |

## Project structure

```
hrm-system/
├── backend/
│   ├── app/
│   │   ├── api/routes/   # auth, departments, positions, employees, payroll
│   │   ├── core/         # JWT and password hashing, file upload handling
│   │   ├── db/           # database engine and session
│   │   ├── models/       # SQLAlchemy models
│   │   ├── schemas/      # Pydantic request and response schemas
│   │   └── main.py       # FastAPI app, CORS and routers
│   └── requirements.txt
└── frontend/
    └── src/
        ├── app/          # login, register, dashboard, departments, positions, employees, payroll
        ├── components/   # layout and reusable UI components
        └── lib/api.ts    # API client that attaches the JWT to requests
```

## API endpoints

All endpoints except register and login need an `Authorization: Bearer <token>` header.
Interactive documentation is available at `http://localhost:8000/docs` once the backend is running.

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| Departments | `POST /departments`, `GET /departments`, `GET /departments/{id}`, `PATCH /departments/{id}`, `DELETE /departments/{id}` |
| Positions | `POST /positions`, `GET /positions`, `GET /positions/{id}`, `PATCH /positions/{id}`, `DELETE /positions/{id}` |
| Employees | `POST /employees`, `GET /employees`, `GET /employees/{id}`, `PATCH /employees/{id}`, `DELETE /employees/{id}` |
| Documents | `POST /employees/{id}/documents`, `GET /employees/{id}/documents`, `GET /employees/documents/{document_id}/download`, `DELETE /employees/documents/{document_id}` |
| Payroll | `POST /payroll`, `GET /payroll`, `PATCH /payroll/{id}` |

## Getting started

### Prerequisites

- Python 3.11 or later
- Node.js 20 or later and pnpm
- A PostgreSQL database

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env` from `.env.example`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/hrm
SECRET_KEY=change-me-to-a-long-random-string
ALGORITHM=HS256
```

Start the API. The tables are created automatically on first run.

```bash
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
pnpm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the app and open `http://localhost:3000`.

```bash
pnpm dev
```
