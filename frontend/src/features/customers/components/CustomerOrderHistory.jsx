import { useNavigate } from 'react-router-dom';
import { Card } from '../../../components/ui/Card.jsx';
import { Table } from '../../../components/ui/Table.jsx';
import { getOrderDetailPath } from '../../../constants/routes.js';
import { formatDate, formatPeso } from '../../../lib/formatters.js';
import { OrderStatusBadge } from '../../orders/components/OrderStatusBadge.jsx';

export function CustomerOrderHistory({ orders = [] }) {
  const navigate = useNavigate();

  const columns = [
    {
      key: 'order_number',
      header: 'Order #',
      render: (row) => <span className="font-semibold text-bakery-700">{row.order_number}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <OrderStatusBadge status={row.status} />,
    },
    {
      key: 'delivery_date',
      header: 'Delivery Date',
      render: (row) => formatDate(row.delivery_date),
    },
    {
      key: 'total_cents',
      header: 'Total',
      render: (row) => <span className="font-semibold">{formatPeso(row.total_cents)}</span>,
    },
  ];

  return (
    <Card title="Order History" subtitle="Click any order to view items and status">
      {orders.length === 0 ? (
        <p className="py-6 text-center text-sm text-stone-500">
          This customer has no orders yet.
        </p>
      ) : (
        <Table
          columns={columns}
          data={orders}
          onRowClick={(row) => navigate(getOrderDetailPath(row.id))}
        />
      )}
    </Card>
  );
}