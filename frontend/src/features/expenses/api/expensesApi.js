import { apiClient } from '../../../lib/axios.js';

export async function fetchExpenses(filters = {}) {
  const params = {};
  if (filters.category) params.category = filters.category;
  if (filters.from) params.from = filters.from;
  if (filters.to) params.to = filters.to;

  const response = await apiClient.get('/expenses', { params });
  return response.data;
}

export async function createExpense(payload) {
  const response = await apiClient.post('/expenses', payload);
  return response.data;
}

export async function deleteExpense(id) {
  const response = await apiClient.delete(`/expenses/${id}`);
  return response.data;
}