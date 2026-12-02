import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../../lib/queryKeys.js';
import { fetchCustomers } from '../api/customersApi.js';

export function useCustomers(search = '') {
  return useQuery({
    queryKey: queryKeys.customers(search),
    queryFn: () => fetchCustomers(search),
  });
}