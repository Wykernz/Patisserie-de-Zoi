import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchOrderById } from '../api/ordersApi.js';

export function useOrder(id) {
  return useQuery({
    queryKey: queryKeys.order(id),
    queryFn: () => fetchOrderById(id),
    enabled: Boolean(id),
  });
}