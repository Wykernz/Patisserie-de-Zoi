import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchLowStockIngredients } from '../api/inventoryApi.js';

export function useLowStock() {
  return useQuery({
    queryKey: queryKeys.lowStock,
    queryFn: fetchLowStockIngredients,
  });
}