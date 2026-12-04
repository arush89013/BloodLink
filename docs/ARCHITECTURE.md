# BLOODLINK – System Architecture & Database Design

## 1. High-Level System Architecture

```mermaid
flowchart LR
    U["Users (Donor / Patient / Hospital / Admin)"] --> FE["Frontend: Next.js + Tailwind CSS (localhost:3000)"]
    FE -->|REST API / JSON| BE["Backend: Python FastAPI (localhost:8000)"]
    BE --> DB[("MySQL Database")]
    BE --> OSM["OpenStreetMap (Location & Distance)"]
    BE --> NOTIF["Email / SMS Service (Alerts)"]
```

## 2. Core User Flow

1. **Donor Registration:** Donor creates an account, adds blood group, city/area, phone number, and toggles availability.
2. **Blood Request:** Patient or hospital submits a request (required blood group, units, hospital name, city/area, contact info).
3. **Donor Matching:** Backend filters registered donors by compatible blood group, availability, and proximity.
4. **Notification:** Matching donors receive an alert and can **Accept** or **Decline** the request.
5. **Contact & Fulfillment:** Patient/hospital views responding donors; request status updates from `pending` → `responded` → `fulfilled`.
6. **Admin Moderation:** Admin views donors, requests, and flags suspicious records.

## 3. Entity-Relationship Diagram

```mermaid
erDiagram
    USERS ||--o| DONORS : "registers as"
    USERS ||--o{ BLOOD_REQUESTS : "submits"
    BLOOD_REQUESTS ||--o{ NOTIFICATIONS : "triggers"
    DONORS ||--o{ NOTIFICATIONS : "receives"
    BLOOD_REQUESTS ||--o{ RESPONSES : "has"
    DONORS ||--o{ RESPONSES : "submits"

    USERS {
        int id PK
        string name
        string email
        string phone
        string password_hash
        enum role "donor | requester | admin"
        datetime created_at
    }

    DONORS {
        int id PK
        int user_id FK
        enum blood_group
        string city
        string area
        decimal latitude
        decimal longitude
        boolean is_available
        datetime updated_at
    }

    BLOOD_REQUESTS {
        int id PK
        int requester_id FK
        enum blood_group
        int units_needed
        string hospital_name
        string city
        string area
        string contact_phone
        enum status "pending | responded | fulfilled | cancelled"
        datetime created_at
    }

    NOTIFICATIONS {
        int id PK
        int request_id FK
        int donor_id FK
        string channel "email | sms | in_app"
        string message
        boolean is_read
        datetime sent_at
    }

    RESPONSES {
        int id PK
        int request_id FK
        int donor_id FK
        enum decision "accepted | declined"
        datetime responded_at
    }
```

## 4. Backend API Routes (Planned)

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/register` | Register a new user (donor / requester) |
| `POST` | `/api/login` | Authenticate user and return session token |
| `POST` | `/api/donors` | Create or update donor profile & availability |
| `GET` | `/api/donors/matches` | Find potential donors by blood group, location & availability |
| `POST` | `/api/requests` | Submit a new emergency blood request |
| `GET` | `/api/requests` | List blood requests (filtered by status/city) |
| `POST` | `/api/responses` | Donor accepts or declines a blood request |
| `PATCH` | `/api/requests/{id}` | Update request status (`pending`, `responded`, `fulfilled`) |

## 5. Safety & Medical Disclaimer

BLOODLINK only identifies potential donors. It does **not** verify medical compatibility or donor eligibility. Authorized blood banks and qualified medical professionals must perform blood-group confirmation and cross-matching before any donation or transfusion.
