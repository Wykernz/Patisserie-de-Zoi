import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchInventoryMovements } from '../api/inventoryApi.js';

export function useMovements(ingredientId = null) {
  return useQuery({
    queryKey: queryKeys.movements(ingredientId),
    queryFn: () => fetchInventoryMovements(ingredientId),
  });
}