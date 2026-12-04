# BLOODLINK – Project Progress Summary (Review - I Complete)

**Date:** December 4, 2026  
**Workspace:** `e:\BloodLink`  
**GitHub Repo:** `https://github.com/arush89013/BloodLink`  
**Objective:** Reduce the time spent searching for blood donors during emergencies by connecting patients and hospitals with nearby, available donors based on blood group and location.

---

## 1. Tech Stack
- **Frontend:** Next.js 15.1.0 (App Router, TypeScript) + Tailwind CSS (`e:\BloodLink\frontend`)
- **Backend:** Python FastAPI + Uvicorn (`e:\BloodLink\backend`)
- **Database:** MySQL (schema drafted; installation & connection scheduled for Phase 2)
- **Planned Integrations:** OpenStreetMap (Phase 4), Email/SMS notifications (Phase 4)

---

## 2. Completed Work (Review - I: Dec 5 – Dec 12)

### Repository & Documentation
- `.gitignore` — Excludes `node_modules/`, `.next/`, `venv/`, `__pycache__/`, `.env`, IDE/OS files.
- `README.md` — Project overview, tech stack, 5-phase timeline, and medical disclaimer.
- `docs/ARCHITECTURE.md` — High-level system architecture diagram, user flow, ER diagram, 8 planned REST API endpoints, and safety disclaimer.
- `backend/schema.sql` — MySQL DDL for 5 tables (`users`, `donors`, `blood_requests`, `notifications`, `responses`).

### Backend (`e:\BloodLink\backend`)
- `requirements.txt` (`fastapi==0.115.6`, `uvicorn[standard]==0.34.0`, `python-dotenv==1.0.1`)
- `main.py` — FastAPI app with CORS for `http://localhost:3000`, `GET /`, and `GET /health`.
- Virtual environment created at `backend\venv`.
- **Run command:** `cd e:\BloodLink\backend; .\venv\Scripts\uvicorn.exe main:app --reload --port 8000`

### Frontend (`e:\BloodLink\frontend`)
- `components/Navbar.tsx` — Minimal top navigation bar (**Home** link only; extra nav tabs removed).
- `app/layout.tsx` — Root layout with `Navbar` and medical disclaimer footer.
- `app/page.tsx` (`/`) — Clean landing page with **Normal Login** (`/login`) and **Emergency** (`/emergency`) buttons (step cards removed).
- `app/login/page.tsx` (`/login`) — Role-based login & registration page:
  - 3 role tabs: **Donor**, **Blood Finder**, **Hospital** (routes to `/donor`, `/request`, `/admin`).
  - **Login / Register** toggle (`Don't have an account? Register` / `Already have an account? Login`) with `I agree to the terms & conditions` checkbox on registration.
  - **Switch to Emergency Mode** button below the form.
- `app/emergency/page.tsx` (`/emergency`) — Emergency Mode: blood group selector showing nearest hospitals with available stock, contact details, and OpenStreetMap placeholder.
- `app/donor/page.tsx` (`/donor`) — Donor registration form, availability toggle, and incoming emergency alerts (Accept/Decline).
- `app/request/page.tsx` (`/request`) — Blood request form, sample matching donors list, and OpenStreetMap placeholder.
- `app/admin/page.tsx` (`/admin`) — Summary metrics and recent blood requests table.
- Cleaned up all placeholder/wireframe labels (`UI Wireframe • ...`, `Normal Access`, `No Login Required`) across all pages.
- **Run command:** `cd e:\BloodLink\frontend; npm.cmd run dev` (note: `npm.cmd` used on Windows due to PowerShell execution policy on `npm.ps1`).

---

## 3. Remaining Timeline
- **Dec 13 – Jan 17 (Phase 2):** MySQL setup, User Authentication (`/api/register`, `/api/login`), Donor Registration (`/api/donors`), Hospital blood-stock portal, and Blood Request System (`/api/requests`).
- **Jan 18 – Jan 23 (Review - II):** Working Prototype Demo (Core Modules) & Mid-Term Evaluation.
- **Jan 24 – Feb 21 (Phase 4):** Donor Matching Algorithm (`/api/donors/matches`), OpenStreetMap Integration, Email/SMS Notifications, Admin Dashboard & Testing.
- **Feb 22 – Feb 27 (Final Review):** Final Bug Fixes, Project Report & Final Exhibition Demo.
