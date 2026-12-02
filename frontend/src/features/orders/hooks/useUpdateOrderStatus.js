import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateOrderStatus } from '../api/ordersApi.js';

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateOrderStatus,
    onSuccess: (updatedOrder) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['orders', 'detail', String(updatedOrder.id)] });
      queryClient.invalidateQueries({ queryKey: ['orders', 'detail', updatedOrder.id] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['ingredients'] });
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
    },
  });
}