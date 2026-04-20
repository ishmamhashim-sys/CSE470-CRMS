# Software Requirements Specification (SRS) - Sprint 2

## Cover Page

**Project Title:** Computer Repair Management System (CRMS)  
**Course:** CSE470 - Software Engineering (Non-Relational Database)  
**Document Type:** Software Requirements Specification (Sprint 2)  
**Prepared By:** [Your Name / Team Name]  
**Date:** 2026-04-09  
**Version:** 1.0 (Sprint 2 Baseline)

---

## 1. Introduction

### 1.1 Purpose
This SRS defines the requirements and implementation scope for **Sprint 2** of CRMS. Sprint 2 focuses on operational workflow for repair lifecycle initiation and assignment: customer device handling, repair request creation/tracking, and technician assignment.

### 1.2 Type of Project
CRMS is a **full-stack web application** implemented with:
- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)

### 1.3 Target Users in Sprint 2
- **Customer:** Creates devices and repair requests, tracks own requests.
- **Admin:** Assigns technicians to repair requests.
- **Lead Technician / Junior Technician:** Views assigned repairs and progresses execution.

### 1.4 Sprint 2 Scope
Sprint 2 includes:
- Device CRUD foundation for customer-owned devices
- Repair request CRUD/list/detail foundation
- Repair status transition control
- Assignment workflow (`AssignedTo`) between technicians and repair requests
- Technician “My Assignments” view

---

## 2. Functional Requirements (Sprint 2)

### FR-2.1 Device Management
- The system shall allow a customer to create and view own devices.
- The system shall keep device metadata: type, manufacturer, model, serial number.
- The system shall enforce ownership checks so customers cannot access other customers’ devices.

### FR-2.2 Repair Request Creation and Tracking
- The system shall allow a customer to create a repair request for a selected owned device.
- A repair request shall store issue description, priority, and current status.
- The system shall provide list and detail views for repair requests.
- Customers shall view only their own repair requests.

### FR-2.3 Assignment Workflow
- Admin/Lead shall assign technicians to repair requests.
- Assignment relation shall store assignment date and role-in-repair.
- System shall support many-to-many assignment through the `AssignedTo` model.

### FR-2.4 Technician Work Queue
- Technicians shall access `My Assignments` to see assigned repair requests.
- Technicians shall open assigned repair details directly from assignment list.

### FR-2.5 Status Transitions
- Valid status transitions shall be enforced by backend rules:
  - `PENDING -> IN_PROGRESS`
  - `IN_PROGRESS -> COMPLETED`
  - cancellation path according to role policy
- Invalid transitions shall be rejected.

---

## 3. Non-Functional Requirements (Sprint 2)

### NFR-2.1 Security and Access Control
- Device and repair access shall be role- and ownership-aware.
- Unauthorized assignment and unauthorized status updates shall be blocked.

### NFR-2.2 Data Integrity
- Device-owner relationship shall remain consistent.
- Assignment uniqueness for same technician/request pair should be enforced.
- Repair status transitions must be validated server-side.

### NFR-2.3 Usability
- Repair and assignment flows shall be available via clear role-based UI pages.
- System should provide immediate visual confirmation for assignment/status actions.

### NFR-2.4 Maintainability
- Sprint 2 logic shall remain modular:
  - controllers for HTTP handling
  - services for business transitions and workflow checks
  - route-level guards for authorization

### NFR-2.5 Expandability
- Sprint 2 data structures must support Sprint 3 billing/inventory automation without redesign.

---

## 4. Class Diagram Mapping (Sprint 2)

Sprint 2 primarily uses these class/domain sections:
- `Device`
- `RepairRequest`
- `AssignedTo`
- Technician role hierarchy (`LeadTechnician`, `JuniorTechnician`)
- Related enums (`Priority`, `RepairStatus`, `RoleInRepair`, `DeviceType`)

Diagram reference:
- Source: `diagrams/CRMS_ClassDiagram.puml`
- Image: `diagrams/CD-CRMS_Final.png`

---

## 5. Tools and Technologies Used in Sprint 2

### Frontend
- React
- React Router
- Axios

### Backend
- Express.js
- Mongoose
- JWT-based protected routes
- Role middleware

### Supporting
- Node.js runtime
- MongoDB

---

## 6. Compatibility with System Environment / OS

### Development Compatibility
- Windows 10/11 (validated)
- Works similarly on macOS/Linux with Node + Mongo setup

### Runtime Requirements
- Node.js 18+
- MongoDB service running (local or Atlas connection)

### Browser Compatibility
- Chrome / Edge / Firefox latest stable versions

---

## 7. Sprint 2 Implementation (Screenshots + Notes)

Use this section in final report with screenshots captured from running system.

### Screenshot Checklist (Sprint 2)
Place files inside: `docs/screenshots/`

1. `S2-01-devices-page.png`  
   **Description:** Customer device page showing add-device form and list table.

2. `S2-02-add-device-success.png`  
   **Description:** Newly added device visible in customer device list.

3. `S2-03-repair-create-form.png`  
   **Description:** Customer repair creation form with selected device and priority.

4. `S2-04-repair-list.png`  
   **Description:** Repair requests list view with status and priority.

5. `S2-05-repair-detail-pending.png`  
   **Description:** Repair detail page in `PENDING` state.

6. `S2-06-admin-assign-technician.png`  
   **Description:** Admin assigns a technician from repair detail page.

7. `S2-07-assignment-list.png`  
   **Description:** Assignment list section showing assigned technician and role.

8. `S2-08-tech-my-assignments.png`  
   **Description:** Technician’s “My Assignments” page with assigned repair entries.

9. `S2-09-status-update-inprogress.png`  
   **Description:** Technician updates status to `IN_PROGRESS`.

10. `S2-10-completed-lock-view.png`  
    **Description:** Completed repair where status/part controls are disabled (greyed).

---

## 8. Challenges (Sprint 2)

- Enforcing ownership restrictions correctly across customer/admin/technician roles.
- Keeping assignment behavior consistent for both lead and junior technicians.
- Avoiding accidental repeated updates (double-click handling and UI feedback).
- Ensuring completed-state lock behavior is consistent in repair detail UI.

---

## 9. Conclusion (Sprint 2)

Sprint 2 successfully established the operational core of CRMS: customers can register devices and create repair requests, admins can assign technicians, and technicians can work through assigned tasks with validated status transitions.

For Sprint 2 implementation, the class diagram focus is on workflow-ready operational entities:
- Device and ownership model: `Device` linked to `Customer`
- Repair lifecycle model: `RepairRequest` with priority and controlled status transitions
- Assignment model: `AssignedTo` connecting technicians and repair requests (many-to-many)
- Technician role specialization used in assignment and work queue views: `LeadTechnician`, `JuniorTechnician`

This class model serves as the baseline for Sprint 3 modules (spare-part usage, billing generation, and notifications).

---

## 10. References

1. Express.js Documentation - https://expressjs.com/  
2. MongoDB Documentation - https://www.mongodb.com/docs/  
3. Mongoose Documentation - https://mongoosejs.com/docs/  
4. React Documentation - https://react.dev/  
5. React Router Documentation - https://reactrouter.com/  
6. JSON Web Token - https://jwt.io/  
7. PlantUML Class Diagram Syntax - https://plantuml.com/class-diagram  

