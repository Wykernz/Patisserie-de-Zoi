import { apiClient } from '../../../lib/axios.js';

export async function fetchDashboardSummary(period = '30d') {
  const response = await apiClient.get('/dashboard/summary', {
    params: { period },
  });
  return response.data;
}