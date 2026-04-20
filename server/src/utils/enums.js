/** Mirrors CRMS class diagram enums */

export const UserRole = {
  ADMIN: 'ADMIN',
  CUSTOMER: 'CUSTOMER',
  LEAD_TECHNICIAN: 'LEAD_TECHNICIAN',
  JUNIOR_TECHNICIAN: 'JUNIOR_TECHNICIAN',
};

export const Priority = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  URGENT: 'URGENT',
};

export const RepairStatus = {
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
};

export const PaymentStatus = {
  PENDING: 'PENDING',
  PAID: 'PAID',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
};

export const DeliveryType = {
  SMS: 'SMS',
  EMAIL: 'EMAIL',
  PUSH: 'PUSH',
};

export const NotificationTarget = {
  CUSTOMER: 'CUSTOMER',
  TECHNICIAN: 'TECHNICIAN',
};

export const RoleInRepair = {
  LEAD: 'LEAD',
  JUNIOR: 'JUNIOR',
  SUPPORT: 'SUPPORT',
};

export const DeviceType = {
  LAPTOP: 'LAPTOP',
  MOBILE: 'MOBILE',
  PC: 'PC',
};
