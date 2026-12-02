import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchOrders } from '../api/ordersApi.js';

export function useOrders(filters = {}) {
  return useQuery({
    queryKey: queryKeys.orders(filters),
    queryFn: () => fetchOrders(filters),
  });
}