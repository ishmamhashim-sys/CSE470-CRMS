# CRMS REST API

Base URL: `/api`  
Auth: `Authorization: Bearer <JWT>` (except register/login).

## Auth

| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/register` | Customer self-registration `{ name, email, password }` |
| POST | `/auth/login` | `{ email, password }` → `{ token, user }` |
| GET | `/auth/me` | Current user |

## Admin (ADMIN)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/admin/users` | Create user (any role) |
| GET | `/admin/users` | List users |
| GET | `/admin/users/:id` | Get user |
| PATCH | `/admin/users/:id` | Update user |
| DELETE | `/admin/users/:id` | Delete user |

## Devices (auth)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/devices` | List (customer: own; admin: all or `?customerId=`) |
| POST | `/devices` | Create `{ dType, manufacturer, model, serialNo }` |
| GET | `/devices/:id` | Get |
| PATCH | `/devices/:id` | Update |
| DELETE | `/devices/:id` | Delete |

## Repairs (auth)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/repairs` | List repairs |
| POST | `/repairs` | Create `{ deviceId, issueDescription, priority? }` |
| GET | `/repairs/assignments/me` | Technician: my assignments |
| GET | `/repairs/:id` | Detail + `partUsages[]` |
| PATCH | `/repairs/:id/status` | `{ currentStatus, laborCharge?, tax? }` — customer may only set `CANCELLED` |
| POST | `/repairs/:repairRequestId/assign` | ADMIN/LEAD: `{ technicianId, roleInRepair? }` |
| GET | `/repairs/:repairRequestId/assignments` | List assignments |
| DELETE | `/repairs/:repairRequestId/assignments/:technicianId` | Remove assignment |
| POST | `/repairs/:repairRequestId/parts` | ADMIN or assigned technician: attach usage `{ sparePartId, quantityUsed }` (positive integer; blocked for completed/cancelled repairs) |

## Spare parts (auth)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/spare-parts` | List (`?lowStock=true` for low stock) |
| POST | `/spare-parts` | ADMIN: create part |
| PATCH | `/spare-parts/:id` | ADMIN: update |
| DELETE | `/spare-parts/:id` | ADMIN: delete |

## Bills (auth)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/bills` | List (customer: own) |
| GET | `/bills/:id` | Detail + `totalAmount` |
| PATCH | `/bills/:id/payment` | `{ paymentStatus }` — customer/admin with transition rules: `PENDING -> PAID/FAILED`, `FAILED -> PAID`, `PAID -> REFUNDED` |

## Notifications (auth)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/notifications` | List (customer: own repairs) |
| GET | `/notifications/:id` | Get (customer ownership enforced) |

## Analytics (ADMIN)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/analytics/dashboard` | Summary metrics |
| GET | `/analytics/repairs/volume` | Repair counts per day (last 30 days) |

## Health

| GET | `/api/health` | `{ ok: true, service: "crms-api" }` |
