import { RepairStatus } from '../utils/enums.js';
import { ensureBillForCompletedRepair } from './billingService.js';
import { notifyRepairEvent } from './notificationService.js';
import { NotificationTarget } from '../utils/enums.js';
import { DeliveryType } from '../utils/enums.js';

const allowed = {
  [RepairStatus.PENDING]: [RepairStatus.IN_PROGRESS, RepairStatus.CANCELLED],
  [RepairStatus.IN_PROGRESS]: [RepairStatus.COMPLETED, RepairStatus.CANCELLED],
  [RepairStatus.COMPLETED]: [],
  [RepairStatus.CANCELLED]: [],
};

export function canTransition(from, to) {
  return allowed[from]?.includes(to) ?? false;
}

export async function afterStatusChange(repair, previousStatus, newStatus, options = {}) {
  await notifyRepairEvent(
    repair._id,
    `Repair ${repair._id} status: ${previousStatus} -> ${newStatus}`,
    NotificationTarget.CUSTOMER,
    DeliveryType.EMAIL
  );

  if (newStatus === RepairStatus.COMPLETED) {
    await ensureBillForCompletedRepair(repair, options.laborCharge ?? 0, options.tax ?? 0);
  }
}
