# Testing

## Server (Vitest)

From `server/`:

```bash
npm run test
```

Includes:

- API health check (no database required)
- Repair status transition rules (`repairService.canTransition`)

## Manual QA checklist

1. Register/login as customer, create device, create repair request.
2. Login as admin, assign lead/junior technician to the repair.
3. Login as assigned technician, set status `IN_PROGRESS`, attach spare part with valid quantity, confirm usage appears in repair detail.
4. Try invalid part usage cases (non-integer/zero quantity, insufficient stock, completed repair) and verify API/UI rejection.
5. Complete repair with labor/tax; verify bill auto-generated with parts/labor/tax totals.
6. Open bills list and bill detail page; verify `totalAmount` and payment status.
7. Update payment status through valid transitions (`PENDING -> PAID/FAILED`, `FAILED -> PAID`, `PAID -> REFUNDED` for admin).
8. Verify notifications list includes status/bill/payment events and customer cannot access unrelated notification detail.
9. Admin checks analytics dashboard and spare-part low-stock filter behavior.

## SRS screenshots

Capture screens for each major feature and save under `docs/screenshots/` (create folder when ready). Reference them in your SRS **Implementation** section.
