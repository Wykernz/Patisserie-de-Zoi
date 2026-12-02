import { ClipboardList, Plus } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Pagination } from '../components/ui/Pagination.jsx';
import { Select } from '../components/ui/Select.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { useToast } from '../components/ui/Toast.jsx';
import { ORDER_STATUS_LIST, ORDER_STATUS_META } from '../constants/orderStatus.js';
import { OrderForm } from '../features/orders/components/OrderForm.jsx';
import { OrderTable } from '../features/orders/components/OrderTable.jsx';
import { useCreateOrder } from '../features/orders/hooks/useCreateOrder.js';
import { useOrders } from '../features/orders/hooks/useOrders.js';

export default function OrdersPage() {
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const ordersQuery = useOrders({ status: statusFilter, page, limit: 15 });
  const createOrderMutation = useCreateOrder();

  const statusOptions = ORDER_STATUS_LIST.map((status) => ({
    value: status,
    label: ORDER_STATUS_META[status]?.label || status,
  }));

  function handleCreateOrder(payload) {
    createOrderMutation.mutate(payload, {
      onSuccess: () => {
        showToast('Order created successfully.');
        setIsCreateOpen(false);
      },
      onError: (err) => showToast(err.message, 'error'),
    });
  }

  const orders = ordersQuery.data?.items || [];
  const meta = ordersQuery.data?.meta;

  return (
    <PageLayout title="Orders">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="w-full sm:w-64">
            <Select
              placeholder="All Order Statuses"
              options={statusOptions}
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>New Order</span>
          </Button>
        </div>

        {ordersQuery.isLoading ? (
          <Spinner label="Loading orders..." />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="No orders found"
            description="Create a new customer order to track production, delivery, and profit."
            action={
              <Button onClick={() => setIsCreateOpen(true)}>
                <Plus className="h-4 w-4" />
                <span>Create Order</span>
              </Button>
            }
          />
        ) : (
          <>
            <OrderTable orders={orders} />
            {meta && (
              <Pagination
                page={meta.page}
                totalPages={meta.totalPages}
                onPageChange={setPage}
              />
            )}
          </>
        )}

        <Modal
          isOpen={isCreateOpen}
          onClose={() => setIsCreateOpen(false)}
          title="New Customer Order"
          maxWidth="max-w-2xl"
        >
          <OrderForm
            onSubmit={handleCreateOrder}
            onCancel={() => setIsCreateOpen(false)}
            isSubmitting={createOrderMutation.isPending}
          />
        </Modal>
      </div>
    </PageLayout>
  );
}