import { Edit } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge.jsx';
import { Button } from '../../../components/ui/Button.jsx';
import { Table } from '../../../components/ui/Table.jsx';
import { getProductCategoryLabel } from '../../../constants/productCategories.js';
import { formatPeso } from '../../../lib/formatters.js';

export function ProductTable({ products = [], onEdit }) {
  const columns = [
    {
      key: 'name',
      header: 'Product',
      render: (row) => (
        <div>
          <p className="font-medium text-stone-900">{row.name}</p>
          {row.description && <p className="text-xs text-stone-500">{row.description}</p>}
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (row) => <Badge>{getProductCategoryLabel(row.category)}</Badge>,
    },
    {
      key: 'price_cents',
      header: 'Selling Price',
      render: (row) => <span className="font-semibold">{formatPeso(row.price_cents)}</span>,
    },
    {
      key: 'unit_cost_cents',
      header: 'Unit Cost',
      render: (row) => (
        <div>
          <span>{formatPeso(row.unit_cost_cents)}</span>
          <span className="ml-1.5 text-xs text-stone-400">({row.cost_mode})</span>
        </div>
      ),
    },
    {
      key: 'profit',
      header: 'Profit / Unit',
      render: (row) => {
        const profit = row.price_cents - row.unit_cost_cents;
        return (
          <span className={profit >= 0 ? 'font-medium text-emerald-700' : 'text-red-600'}>
            {formatPeso(profit)}
          </span>
        );
      },
    },
    {
      key: 'is_active',
      header: 'Status',
      render: (row) =>
        row.is_active ? (
          <Badge variant="success">Active</Badge>
        ) : (
          <Badge variant="neutral">Hidden</Badge>
        ),
    },
    {
      key: 'actions',
      header: '',
      cellClassName: 'text-right',
      render: (row) => (
        <Button variant="ghost" size="sm" onClick={() => onEdit(row)}>
          <Edit className="h-4 w-4" />
          <span>Edit</span>
        </Button>
      ),
    },
  ];

  return <Table columns={columns} data={products} />;
}