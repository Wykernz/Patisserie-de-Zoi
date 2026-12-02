export const ORDER_STATUS_LIST = [
  'pending',
  'confirmed',
  'in_production',
  'ready',
  'delivered',
  'cancelled',
];

export const ORDER_STATUS_META = {
  pending: {
    label: 'Pending',
    variant: 'warning',
    nextStatuses: ['confirmed', 'cancelled'],
  },
  confirmed: {
    label: 'Confirmed',
    variant: 'info',
    nextStatuses: ['in_production', 'cancelled'],
  },
  in_production: {
    label: 'In Production',
    variant: 'info',
    nextStatuses: ['ready', 'cancelled'],
  },
  ready: {
    label: 'Ready for Pickup/Delivery',
    variant: 'purple',
    nextStatuses: ['delivered', 'cancelled'],
  },
  delivered: {
    label: 'Delivered',
    variant: 'success',
    nextStatuses: [],
  },
  cancelled: {
    label: 'Cancelled',
    variant: 'danger',
    nextStatuses: [],
  },
};