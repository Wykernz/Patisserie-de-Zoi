import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchCustomerById } from '../api/customersApi.js';

export function useCustomer(id) {
  return useQuery({
    queryKey: queryKeys.customer(id),
    queryFn: () => fetchCustomerById(id),
    enabled: Boolean(id),
  });
}