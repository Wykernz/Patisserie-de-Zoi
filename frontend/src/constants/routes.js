export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  PRODUCTS: '/products',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  EXPENSES: '/expenses',
  INVENTORY: '/inventory',
  CUSTOMERS: '/customers',
  CUSTOMER_DETAIL: '/customers/:id',
};

export function getOrderDetailPath(id) {
  return `/orders/${id}`;
}

export function getCustomerDetailPath(id) {
  return `/customers/${id}`;
}