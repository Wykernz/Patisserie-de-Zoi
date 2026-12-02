import { Card } from '../../../components/ui/Card.jsx';
import { formatDate, formatDateTime, formatPeso } from '../../../lib/formatters.js';
import { OrderStatusBadge } from './OrderStatusBadge.jsx';

export function OrderSummaryCard({ order }) {
  const profitCents = order.total_cents - order.total_cost_cents;

  return (
    <Card
      title={`Order ${order.order_number}`}
      subtitle={`Created ${formatDateTime(order.created_at)}`}
      action={<OrderStatusBadge status={order.status} />}
    >
      <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xs text-stone-500">Customer</p>
          <p className="font-semibold text-stone-900">{order.customer_name}</p>
        </div>
        <div>
          <p className="text-xs text-stone-500">Delivery Date</p>
          <p className="font-semibold text-stone-900">{formatDate(order.delivery_date)}</p>
        </div>
        <div>
          <p className="text-xs text-stone-500">Order Total</p>
          <p className="font-semibold text-stone-900">{formatPeso(order.total_cents)}</p>
        </div>
        <div>
          <p className="text-xs text-stone-500">Estimated Gross Profit</p>
          <p className="font-semibold text-emerald-700">{formatPeso(profitCents)}</p>
        </div>
      </div>

      {order.notes && (
        <div className="mt-4 rounded-lg bg-stone-50 p-3 text-xs text-stone-700">
          <strong>Notes:</strong> {order.notes}
        </div>
      )}

      {order.inventory_deducted && (
        <p className="mt-3 text-xs text-emerald-700">
          Recipe ingredients have been automatically deducted from inventory.
        </p>
      )}
    </Card>
  );
}