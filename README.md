# Government School Resource Support System (GSRSS)

A centralized full-stack web platform connecting government schools requiring infrastructure and educational resources with verified donors, NGOs, CSR organizations, and administrators.

## 1. Project Scope

### A. Infrastructure Support
- Classroom construction and repair
- School buildings
- Toilets and sanitation
- Drinking water facilities
- Electricity and lighting
- Furniture and benches

### B. Educational Resource Support
- Computers and laptops
- Library books
- Science laboratory equipment
- Sports materials
- Smart classrooms
- Teaching and learning materials

## 2. Technology Stack

- **Frontend:** React.js, Vite, JavaScript, HTML5, CSS3, Axios, React Router DOM, Lucide React
- **Backend:** Python, FastAPI, SQLAlchemy, Pydantic, JWT Authentication, REST APIs
- **Database:** PostgreSQL
- **Tools:** VS Code, Antigravity IDE, Git & GitHub, Postman / Swagger UI

## 3. Team Responsibilities & Ownership

| Role | Branch | Owned Directories |
| :--- | :--- | :--- |
| **Person 1 – Frontend Developer** | `frontend` | `frontend/` |
| **Person 2 – Backend & Database Developer** | `backend` | `backend/`, `database/` |
| **Person 3 – Integration, Testing & Analytics** | `integration-testing` | `testing/`, `docs/`, plus analytics coordination |

## 4. Project Structure

```text
Government-School-Resource-Support/
├── frontend/
├── backend/
├── database/
├── testing/
├── docs/
├── .gitignore
└── README.md
```

## 5. Environment Setup

### Backend Setup
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```
- API Base URL: `http://localhost:8000/api/v1`
- Swagger UI: `http://localhost:8000/docs`

### Frontend Setup
```powershell
cd frontend
npm.cmd install
Copy-Item .env.example .env
npm.cmd run dev
```
- Frontend Dev URL: `http://localhost:5173`

## 6. Git Collaboration Workflow

- Never commit directly to `main`.
- Never commit `.env` files or credentials.
- Work only on your assigned branch (`frontend`, `backend`, or `integration-testing`) and open a Pull Request into `main`.

## 7. Phased Development Checklist

- [x] **Phase 1:** Project setup, folder creation, environment verification, and Git/GitHub workflow
- [ ] **Phase 2:** PostgreSQL database schema (`database/schema.sql`, `database/seed.sql`) & SQLAlchemy setup
- [ ] **Phase 3:** Authentication & JWT security (`/api/v1/auth/*`, `AuthContext.jsx`, `Login.jsx`, `Register.jsx`)
- [ ] **Phase 4:** Schools & Resource Requests module
- [ ] **Phase 5:** Donations & Distribution Tracking module
- [ ] **Phase 6:** Admin Verification, Approval Workflow & Analytics module
- [ ] **Phase 7:** End-to-End Integration Testing & Documentation
