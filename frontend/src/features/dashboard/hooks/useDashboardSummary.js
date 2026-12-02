import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchDashboardSummary } from '../api/dashboardApi.js';

export function useDashboardSummary(period = '30d') {
  return useQuery({
    queryKey: queryKeys.dashboard(period),
    queryFn: () => fetchDashboardSummary(period),
  });
}