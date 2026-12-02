export const queryKeys = {
  me: ['auth', 'me'],
  dashboard: (period) => ['dashboard', period],
  products: (filters = {}) => ['products', filters],
  product: (id) => ['products', 'detail', id],
  orders: (filters = {}) => ['orders', filters],
  order: (id) => ['orders', 'detail', id],
  expenses: (filters = {}) => ['expenses', filters],
  ingredients: ['ingredients'],
  lowStock: ['inventory', 'low-stock'],
  movements: (ingredientId = null) => ['inventory', 'movements', ingredientId],
  customers: (search = '') => ['customers', search],
  customer: (id) => ['customers', 'detail', id],
};