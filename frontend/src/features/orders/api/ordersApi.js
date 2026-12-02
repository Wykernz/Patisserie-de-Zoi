import { apiClient } from '../../../lib/axios.js';

export async function fetchOrders(filters = {}) {
  const params = {};
  if (filters.status) params.status = filters.status;
  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;

  const response = await apiClient.get('/orders', { params });
  return {
    items: response.data,
    meta: response.meta,
  };
}

export async function fetchOrderById(id) {
  const response = await apiClient.get(`/orders/${id}`);
  return response.data;
}

export async function createOrder(payload) {
  const response = await apiClient.post('/orders', payload);
  return response.data;
}

export async function updateOrderStatus({ id, status }) {
  const response = await apiClient.patch(`/orders/${id}/status`, { status });
  return response.data;
}