import { useNavigate } from 'react-router-dom';
import { Table } from '../../../components/ui/Table.jsx';
import { getCustomerDetailPath } from '../../../constants/routes.js';
import { formatPeso } from '../../../lib/formatters.js';

export function CustomerTable({ customers = [] }) {
  const navigate = useNavigate();

  const columns = [
    {
      key: 'name',
      header: 'Customer',
      render: (row) => (
        <div>
          <p className="font-semibold text-stone-900">{row.name}</p>
          {row.address && <p className="text-xs text-stone-500">{row.address}</p>}
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (row) => row.phone || '—',
    },
    {
      key: 'orderCount',
      header: 'Orders',
      render: (row) => `${row.orderCount} ${row.orderCount === 1 ? 'order' : 'orders'}`,
    },
    {
      key: 'totalSpentCents',
      header: 'Total Spent',
      render: (row) => (
        <span className="font-semibold text-emerald-700">
          {formatPeso(row.totalSpentCents)}
        </span>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      data={customers}
      onRowClick={(row) => navigate(getCustomerDetailPath(row.id))}
    />
  );
}