import { Badge } from '../../../components/ui/Badge.jsx';
import { Table } from '../../../components/ui/Table.jsx';
import { formatDateTime } from '../../../lib/formatters.js';

const MOVEMENT_BADGES = {
  restock: { label: 'Restock', variant: 'success' },
  wastage: { label: 'Wastage', variant: 'danger' },
  adjustment: { label: 'Adjustment', variant: 'info' },
  order_deduction: { label: 'Order Deduction', variant: 'warning' },
};

export function MovementHistoryTable({ movements = [] }) {
  const columns = [
    {
      key: 'createdAt',
      header: 'Date & Time',
      render: (row) => formatDateTime(row.createdAt),
    },
    {
      key: 'ingredientName',
      header: 'Ingredient',
      render: (row) => <span className="font-medium text-stone-900">{row.ingredientName}</span>,
    },
    {
      key: 'movementType',
      header: 'Type',
      render: (row) => {
        const badge = MOVEMENT_BADGES[row.movementType] || {
          label: row.movementType,
          variant: 'neutral',
        };
        return <Badge variant={badge.variant}>{badge.label}</Badge>;
      },
    },
    {
      key: 'quantityChange',
      header: 'Change',
      render: (row) => {
        const isPositive = row.quantityChange > 0;
        return (
          <span className={isPositive ? 'font-semibold text-emerald-700' : 'font-semibold text-red-600'}>
            {isPositive ? `+${row.quantityChange}` : row.quantityChange} {row.unit}
          </span>
        );
      },
    },
    {
      key: 'stockAfter',
      header: 'Stock After',
      render: (row) => `${row.stockAfter} ${row.unit}`,
    },
    {
      key: 'reason',
      header: 'Notes',
      render: (row) => row.reason || '—',
    },
  ];

  return <Table columns={columns} data={movements} />;
}