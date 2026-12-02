import { apiClient } from '../../../lib/axios.js';

export async function fetchIngredients() {
  const response = await apiClient.get('/ingredients');
  return {
    items: response.data,
    totalStockValueCents: response.meta?.totalStockValueCents || 0,
  };
}

export async function createIngredient(payload) {
  const response = await apiClient.post('/ingredients', payload);
  return response.data;
}

export async function adjustIngredientStock({ ingredientId, payload }) {
  const response = await apiClient.post(`/ingredients/${ingredientId}/adjust`, payload);
  return response.data;
}

export async function fetchLowStockIngredients() {
  const response = await apiClient.get('/inventory/low-stock');
  return response.data;
}

export async function fetchInventoryMovements(ingredientId = null) {
  const params = {};
  if (ingredientId) params.ingredientId = ingredientId;

  const response = await apiClient.get('/inventory/movements', { params });
  return response.data;
}