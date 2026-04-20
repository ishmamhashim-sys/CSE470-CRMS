# Software Requirements Specification (SRS) - Sprint 1

## Cover Page

**Project Title:** Computer Repair Management System (CRMS)  
**Course:** CSE470 - Software Engineering (Non-Relational Database)  
**Document Type:** Software Requirements Specification (Sprint 1)  
**Prepared By:** [Your Name / Team Name]  
**Date:** 2026-04-09  
**Version:** 1.0 (Sprint 1 Baseline)

---

## 1. Introduction

### 1.1 Purpose
This SRS defines the requirements for **Sprint 1** of CRMS, a MERN-based web application that manages computer/laptop/mobile repair workflows. Sprint 1 focuses on foundation setup, authentication, role-based access, and initial role-aware dashboard access.

### 1.2 Type of Project
CRMS is a **full-stack web application** built with:
- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)

### 1.3 Target Users
- **Admin:** Manages system users and monitors platform activities.
- **Customer:** Registers, logs in, and accesses own dashboard/workflow.
- **Lead Technician / Junior Technician:** Logs in and accesses technician-side workflow.

### 1.4 Sprint 1 Scope
Sprint 1 includes:
- Project setup and environment configuration
- Authentication (register/login/me)
- JWT-based session flow
- Role-based authorization middleware
- Initial role-aware frontend navigation/dashboard access
- Seed users for demo/testing

---

## 2. Functional Requirements (Sprint 1)

### FR-1 Authentication
- The system shall allow **customer self-registration** with name, email, and password.
- The system shall allow **login** using valid email/password.
- The system shall return and use **JWT token** after successful login.
- The system shall provide a `me` endpoint to fetch the currently logged-in user.

### FR-2 Role-Based Access Control (RBAC)
- The system shall support user roles: `ADMIN`, `CUSTOMER`, `LEAD_TECHNICIAN`, `JUNIOR_TECHNICIAN`.
- The backend shall restrict protected routes using `requireAuth`.
- The backend shall restrict role-specific routes using `requireRoles`.

### FR-3 User Initialization (Admin Side Foundation)
- The admin shall be able to create users for required roles through backend/admin endpoints.
- Seed script shall generate test users for all main roles to speed up testing.

### FR-4 Role-Aware Frontend Routing
- The frontend shall protect private routes from unauthenticated access.
- Admin-only pages shall be inaccessible to non-admin roles.
- Navigation options shall adapt to role (e.g., admin links shown only for admin).

### FR-5 Health and Environment Verification
- The backend shall expose `/api/health` endpoint for service availability checks.

---

## 3. Non-Functional Requirements (Sprint 1)

### NFR-1 Performance
- API responses for auth and basic dashboard endpoints should be interactive under normal local conditions.

### NFR-2 Security
- Passwords shall be stored as **hashed** values (not plain text).
- Protected API access shall require valid JWT tokens.
- `.env` shall store runtime secrets/configuration and must not be committed.

### NFR-3 Reliability
- Backend should start only after database connection succeeds.
- Health endpoint should return service status consistently.

### NFR-4 Maintainability
- Codebase shall follow modular separation:
  - `models`, `controllers`, `routes`, `middlewares`, `services`, `utils`.

### NFR-5 Scalability Readiness
- Role and modular architecture shall support upcoming sprint modules (repairs, inventory, billing, notifications).

---

## 4. Class Diagram

Sprint 1 references the project class diagram prepared in PlantUML:
- Source: `diagrams/CRMS_ClassDiagram.puml`
- Exported image: `diagrams/CD-CRMS_Final.png`

For Sprint 1 implementation, primary focus is on:
- `Person` hierarchy (Admin, Customer, Technician variants)
- Role-aware account model in `users` collection

---

## 5. Tools and Technologies

### Frontend
- React
- Vite
- React Router
- Axios

### Backend
- Node.js
- Express.js
- Mongoose
- JWT
- bcryptjs

### Testing / Dev Utilities
- Vitest
- Supertest
- Concurrently

---

## 6. Compatibility with System Environment / OS

### Development Environment
- **OS:** Windows 10/11 (validated), also compatible with macOS/Linux with equivalent Node/Mongo setup.
- **Node.js:** 18+ (project currently tested with newer Node version locally).
- **MongoDB:** Local MongoDB service or MongoDB Atlas.

### Browser Compatibility
- Google Chrome, Edge, Firefox (modern versions).

---

## 7. Sprint 1 Implementation (Screenshots + Notes)

Use this section in final report with actual images.

### Screenshot Checklist (Sprint 1)
Place files inside: `docs/screenshots/`

1. `01-project-structure.png`  
   **Description:** Root project structure (`client`, `server`, `docs`) and baseline files.

2. `02-login-page.png`  
   **Description:** Login UI with email/password.

3. `03-register-page.png`  
   **Description:** Customer registration page.

4. `04-admin-dashboard-nav.png`  
   **Description:** Admin role login showing admin-only navigation items.

5. `05-customer-dashboard-nav.png`  
   **Description:** Customer role login showing customer-specific navigation.

6. `06-tech-dashboard-nav.png`  
   **Description:** Technician role login showing technician route access.

7. `07-api-health.png`  
   **Description:** Browser/response showing `/api/health` with `{ "ok": true, "service": "crms-api" }`.

8. `08-seed-success-terminal.png`  
   **Description:** Terminal output from `npm run seed` creating demo users.

### Screenshot to Functional Requirement (FR) Mapping

- **FR-1 Authentication:** `02-login-page.png`, `03-register-page.png`
- **FR-2 Role-Based Access Control (RBAC):** `04-admin-dashboard-nav.png`, `05-customer-dashboard-nav.png`, `06-tech-dashboard-nav.png`
- **FR-3 User Initialization (Admin Side Foundation):** `08-seed-success-terminal.png`
- **FR-4 Role-Aware Frontend Routing:** `04-admin-dashboard-nav.png`, `05-customer-dashboard-nav.png`, `06-tech-dashboard-nav.png`
- **FR-5 Health and Environment Verification:** `01-project-structure.png`, `07-api-health.png`

---

## 8. Challenges (Sprint 1)

- Initial local setup issues (npm execution policy, long dependency install runs).
- Windows permission/ransomware protection interruptions during package installation.
- Ensuring role-guard correctness for both backend routes and frontend route visibility.
- Keeping user-role model simple but extendable for later sprints.

---

## 9. Conclusion (Sprint 1)

Sprint 1 successfully established the CRMS project foundation on MERN stack, including authentication, authorization, seeded role accounts, and role-aware frontend access.

For Sprint 1 implementation, the class diagram focus is on the user-role foundation and authentication-ready data model:
- Person hierarchy: `Person -> Admin, Customer, Technician`
- Technician specialization: `LeadTechnician, JuniorTechnician`
- Role-aware account structure used by JWT authentication and RBAC middleware

This class model serves as the baseline for Sprint 2 modules (repair workflow, inventory, billing, and notifications).

---

## 10. References

1. Node.js Documentation - https://nodejs.org/docs/latest/api/  
2. Express.js Documentation - https://expressjs.com/  
3. MongoDB Documentation - https://www.mongodb.com/docs/  
4. Mongoose Documentation - https://mongoosejs.com/docs/  
5. React Documentation - https://react.dev/  
6. Vite Documentation - https://vitejs.dev/  
7. JSON Web Token (JWT) - https://jwt.io/introduction  
8. PlantUML Class Diagram Syntax - https://plantuml.com/class-diagram  

