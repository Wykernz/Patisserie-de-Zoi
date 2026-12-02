import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { Table } from '../components/ui/Table.jsx';
import { useToast } from '../components/ui/Toast.jsx';
import { ROUTES } from '../constants/routes.js';
import { OrderStatusActions } from '../features/orders/components/OrderStatusActions.jsx';
import { OrderSummaryCard } from '../features/orders/components/OrderSummaryCard.jsx';
import { useOrder } from '../features/orders/hooks/useOrder.js';
import { useUpdateOrderStatus } from '../features/orders/hooks/useUpdateOrderStatus.js';
import { formatPeso } from '../lib/formatters.js';

export default function OrderDetailPage() {
  const { id } = useParams();
  const { showToast } = useToast();
  const orderQuery = useOrder(id);
  const updateStatusMutation = useUpdateOrderStatus();

  function handleStatusChange(nextStatus) {
    updateStatusMutation.mutate(
      { id: Number(id), status: nextStatus },
      {
        onSuccess: () => {
          showToast(
            nextStatus === 'delivered'
              ? 'Order marked delivered and recipe stock deducted!'
              : 'Order status updated.',
          );
        },
        onError: (err) => showToast(err.message, 'error'),
      },
    );
  }

  const order = orderQuery.data;

  const itemColumns = [
    {
      key: 'product_name',
      header: 'Product',
      render: (row) => <span className="font-medium text-stone-900">{row.product_name}</span>,
    },
    {
      key: 'quantity',
      header: 'Qty',
    },
    {
      key: 'unit_price_cents',
      header: 'Unit Price',
      render: (row) => formatPeso(row.unit_price_cents),
    },
    {
      key: 'unit_cost_cents',
      header: 'Unit Cost',
      render: (row) => formatPeso(row.unit_cost_cents),
    },
    {
      key: 'line_total_cents',
      header: 'Line Total',
      render: (row) => <span className="font-semibold">{formatPeso(row.line_total_cents)}</span>,
    },
  ];

  return (
    <PageLayout title="Order Details">
      <div className="space-y-5">
        <Link
          to={ROUTES.ORDERS}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Orders</span>
        </Link>

        {orderQuery.isLoading && <Spinner label="Loading order details..." />}

        {orderQuery.isError && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {orderQuery.error.message}
          </div>
        )}

        {order && (
          <>
            <OrderSummaryCard order={order} />

            <Card
              title="Workflow Actions"
              subtitle="Marking an order as Delivered automatically deducts recipe ingredients from inventory"
            >
              <OrderStatusActions
                currentStatus={order.status}
                onChangeStatus={handleStatusChange}
                isUpdating={updateStatusMutation.isPending}
              />
            </Card>

            <Card title="Order Items">
              <Table columns={itemColumns} data={order.items || []} />

              <div className="mt-4 flex flex-col items-end space-y-1 text-sm">
                <p className="text-stone-600">
                  Subtotal: <strong>{formatPeso(order.subtotal_cents)}</strong>
                </p>
                {order.discount_cents > 0 && (
                  <p className="text-amber-700">
                    Discount: <strong>- {formatPeso(order.discount_cents)}</strong>
                  </p>
                )}
                <p className="text-base font-bold text-stone-900">
                  Total: {formatPeso(order.total_cents)}
                </p>
              </div>
            </Card>
          </>
        )}
      </div>
    </PageLayout>
  );
}