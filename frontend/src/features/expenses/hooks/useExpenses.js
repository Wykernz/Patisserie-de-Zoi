import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchExpenses } from '../api/expensesApi.js';

export function useExpenses(filters = {}) {
  return useQuery({
    queryKey: queryKeys.expenses(filters),
    queryFn: () => fetchExpenses(filters),
  });
}