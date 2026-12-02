import { apiClient } from '../../../lib/axios.js';

export async function fetchCustomers(search = '') {
  const params = {};
  if (search) params.search = search;

  const response = await apiClient.get('/customers', { params });
  return response.data;
}

export async function fetchCustomerById(id) {
  const response = await apiClient.get(`/customers/${id}`);
  return response.data;
}

export async function createCustomer(payload) {
  const response = await apiClient.post('/customers', payload);
  return response.data;
}