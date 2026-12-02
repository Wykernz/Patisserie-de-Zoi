import { apiClient } from '../../../lib/axios.js';

export async function fetchProducts(filters = {}) {
  const params = {};
  if (filters.search) params.search = filters.search;
  if (filters.category) params.category = filters.category;
  if (filters.activeOnly) params.activeOnly = filters.activeOnly;

  const response = await apiClient.get('/products', { params });
  return response.data;
}

export async function fetchProductById(id) {
  const response = await apiClient.get(`/products/${id}`);
  return response.data;
}

export async function createProduct(payload) {
  const response = await apiClient.post('/products', payload);
  return response.data;
}

export async function updateProduct({ id, payload }) {
  const response = await apiClient.patch(`/products/${id}`, payload);
  return response.data;
}