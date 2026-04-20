# Software Requirements Specification (SRS) - Sprint 3

## Cover Page

**Project Title:** Computer Repair Management System (CRMS)  
**Course:** CSE470 - Software Engineering (Non-Relational Database)  
**Document Type:** Software Requirements Specification (Sprint 3)  
**Prepared By:** [Your Name / Team Name]  
**Date:** 2026-04-20  
**Version:** 1.0 (Sprint 3 Baseline)

---

## 1. Introduction

### 1.1 Purpose
This SRS defines the requirements and implementation scope for **Sprint 3** of CRMS. Sprint 3 focuses on inventory-aware repair execution, billing generation and payment lifecycle, and event notifications.

### 1.2 Type of Project
CRMS is a **full-stack web application** implemented with:
- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)

### 1.3 Target Users in Sprint 3
- **Customer:** Views bills, updates payment status, receives notifications.
- **Admin:** Manages inventory, monitors billing status, can update payment and view analytics.
- **Lead Technician / Junior Technician:** Attaches spare-part usage while processing assigned repairs.

### 1.4 Sprint 3 Scope
Sprint 3 includes:
- Spare-part usage capture per repair request
- Inventory stock deduction with low-stock visibility
- Bill creation on repair completion with parts/labor/tax totals
- Payment status update flow with transition validation
- Notification listing and secure access checks
- Role-aware UI enhancements for billing and repair operations

---

## 2. Functional Requirements (Sprint 3)

### FR-3.1 Spare-Part Usage and Stock Control
- The system shall allow authorized users (admin/assigned technicians) to attach spare-part usage to repair requests.
- The system shall validate usage quantity as a positive integer.
- The system shall reject usage when stock is insufficient.
- The system shall block part attachment for `COMPLETED` or `CANCELLED` repairs.

### FR-3.2 Billing Generation and Consistency
- The system shall automatically generate a bill when a repair reaches `COMPLETED`.
- Bill amount shall include labor charge, tax, and total spare-part usage cost.
- The system shall keep bill parts-cost synchronized if spare-part usage changes before/after bill creation rules allow refresh.

### FR-3.3 Payment Lifecycle
- Customer and admin shall be able to update payment status through permitted transitions.
- Invalid payment-status transitions shall be rejected server-side.
- Payment updates shall trigger a customer notification event.

### FR-3.4 Notifications
- The system shall generate notifications for key events (repair status changes, bill creation, payment status update).
- Customers shall only access notifications related to their own repair requests.

### FR-3.5 Billing and Repair UI Visibility
- The frontend shall provide a bill list and bill detail page with total amount and current payment status.
- The frontend shall display repair-level spare-part usages on repair detail pages.
- Repair creation controls shall be role-aware (customer-focused request form).

---

## 3. Non-Functional Requirements (Sprint 3)

### NFR-3.1 Security
- Authorization checks shall be enforced before attaching spare-part usage.
- Notification detail access shall enforce ownership checks for customer role.

### NFR-3.2 Data Integrity
- Inventory stock shall remain non-negative after each part usage update.
- Bill totals shall be derived from consistent numeric fields and validated transitions.

### NFR-3.3 Usability
- Billing and spare-part usage information shall be visible through clear table-based pages.
- Payment actions shall provide immediate UI feedback.

### NFR-3.4 Maintainability
- Sprint 3 logic shall stay modular:
  - controllers for request validation and authorization
  - services for inventory/billing workflow logic
  - reusable enum-driven status rules

### NFR-3.5 Reliability
- Invalid updates shall return deterministic API errors (`400/403/404`) with meaningful messages.
- Existing repair workflow from prior sprints shall remain backward compatible.

---

## 4. Class Diagram Mapping (Sprint 3)

Sprint 3 primarily uses these class/domain sections:
- `SparePart`
- `Requires`
- `Bill`
- `Notification`
- `RepairRequest` status lifecycle integration

Diagram reference:
- Source: `diagrams/CRMS_ClassDiagram.puml`
- Image: `diagrams/CD-CRMS_Final.png`

---

## 5. Tools and Technologies Used in Sprint 3

### Frontend
- React
- React Router
- Axios

### Backend
- Express.js
- Mongoose
- JWT protected routes and role middleware

### Supporting
- Node.js runtime
- MongoDB
- Vitest (existing test setup)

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

## 7. Sprint 3 Implementation (Screenshots + Notes)

Use this section in final report with screenshots from running system.

### Screenshot Checklist (Sprint 3)
Place files inside: `docs/screenshots/`

1. `S3-01-spare-parts-list-lowstock.png`  
   **Description:** Spare parts page with list table and low-stock filter enabled.

2. `S3-02-admin-add-part.png`  
   **Description:** Admin creates a new spare part from inventory form.

3. `S3-03-repair-attach-part.png`  
   **Description:** Repair detail page showing attach spare-part usage form.

4. `S3-04-repair-part-usage-table.png`  
   **Description:** Repair detail page showing existing spare-part usage rows.

5. `S3-05-complete-repair-bill-generated.png`  
   **Description:** Repair completion flow where bill is generated.

6. `S3-06-bills-list.png`  
   **Description:** Bills list page with payment status values.

7. `S3-07-bill-detail.png`  
   **Description:** Bill detail page with labor, tax, parts cost, and total amount.

8. `S3-08-payment-status-update.png`  
   **Description:** Customer or admin updates payment status with success feedback.

9. `S3-09-notifications-list.png`  
   **Description:** Notifications page showing bill/status event messages.

10. `S3-10-role-aware-repairs-page.png`  
    **Description:** Repairs page showing customer-only request form behavior.

### Screenshot to Functional Requirement (FR) Mapping

- **FR-3.1 Spare-Part Usage and Stock Control:** `S3-01-spare-parts-list-lowstock.png`, `S3-03-repair-attach-part.png`, `S3-04-repair-part-usage-table.png`
- **FR-3.2 Billing Generation and Consistency:** `S3-05-complete-repair-bill-generated.png`, `S3-06-bills-list.png`, `S3-07-bill-detail.png`
- **FR-3.3 Payment Lifecycle:** `S3-08-payment-status-update.png`
- **FR-3.4 Notifications:** `S3-09-notifications-list.png`
- **FR-3.5 Billing and Repair UI Visibility:** `S3-06-bills-list.png`, `S3-07-bill-detail.png`, `S3-10-role-aware-repairs-page.png`

---

## 8. Challenges (Sprint 3)

- Aligning frontend actions with stricter backend authorization and validation.
- Keeping bill totals and payment transitions consistent with repair/inventory updates.
- Improving role-based UX while preserving prior sprint workflows.
- Preventing insecure notification access patterns.

---

## 9. Conclusion (Sprint 3)

Sprint 3 delivered the financial and inventory automation layer of CRMS by integrating spare-part usage, stock-aware repair execution, automatic bill lifecycle handling, and notification-driven updates.

For Sprint 3 implementation, the class diagram focus is on billing and inventory-linked operational entities:
- Inventory usage model: `Requires` links `RepairRequest` and `SparePart` with quantity and usage cost
- Billing model: `Bill` captures labor, tax, parts cost, and payment lifecycle
- Event communication model: `Notification` records system-triggered updates for user-facing visibility

This class model and workflow set serve as the baseline for Sprint 4 finalization (test hardening, UX polish, and deployment readiness).

---

## 10. References

1. Express.js Documentation - https://expressjs.com/  
2. MongoDB Documentation - https://www.mongodb.com/docs/  
3. Mongoose Documentation - https://mongoosejs.com/docs/  
4. React Documentation - https://react.dev/  
5. React Router Documentation - https://reactrouter.com/  
6. JSON Web Token - https://jwt.io/  
7. PlantUML Class Diagram Syntax - https://plantuml.com/class-diagram  
