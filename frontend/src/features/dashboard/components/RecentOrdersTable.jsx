import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../../../components/ui/Card.jsx';
import { Table } from '../../../components/ui/Table.jsx';
import { getOrderDetailPath, ROUTES } from '../../../constants/routes.js';
import { formatDate, formatPeso } from '../../../lib/formatters.js';
import { OrderStatusBadge } from '../../orders/components/OrderStatusBadge.jsx';

export function RecentOrdersTable({ orders = [] }) {
  const navigate = useNavigate();

  const columns = [
    {
      key: 'order_number',
      header: 'Order #',
      render: (row) => <span className="font-medium text-stone-900">{row.order_number}</span>,
    },
    {
      key: 'customer_name',
      header: 'Customer',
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
      cellClassName: 'font-semibold text-stone-900',
      render: (row) => formatPeso(row.total_cents),
    },
  ];

  return (
    <Card
      title="Recent Orders"
      subtitle="Latest customer orders"
      action={
        <Link to={ROUTES.ORDERS} className="text-xs font-medium text-bakery-600 hover:underline">
          View All Orders
        </Link>
      }
    >
      {orders.length === 0 ? (
        <p className="py-6 text-center text-sm text-stone-500">No orders placed yet.</p>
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