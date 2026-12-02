import { useNavigate } from 'react-router-dom';
import { Table } from '../../../components/ui/Table.jsx';
import { getOrderDetailPath } from '../../../constants/routes.js';
import { formatDate, formatPeso } from '../../../lib/formatters.js';
import { OrderStatusBadge } from './OrderStatusBadge.jsx';

export function OrderTable({ orders = [] }) {
  const navigate = useNavigate();

  const columns = [
    {
      key: 'order_number',
      header: 'Order #',
      render: (row) => <span className="font-semibold text-bakery-700">{row.order_number}</span>,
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
      render: (row) => <span className="font-semibold">{formatPeso(row.total_cents)}</span>,
    },
    {
      key: 'profit',
      header: 'Gross Profit',
      render: (row) => (
        <span className="text-emerald-700">
          {formatPeso(row.total_cents - row.total_cost_cents)}
        </span>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={orders}
      onRowClick={(row) => navigate(getOrderDetailPath(row.id))}
    />
  );
}