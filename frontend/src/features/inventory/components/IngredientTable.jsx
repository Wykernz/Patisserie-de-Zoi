import { SlidersHorizontal } from 'lucide-react';
import { Button } from '../../../components/ui/Button.jsx';
import { Table } from '../../../components/ui/Table.jsx';
import { formatPeso } from '../../../lib/formatters.js';
import { StockLevelBadge } from './StockLevelBadge.jsx';

export function IngredientTable({ ingredients = [], onAdjustClick }) {
  const columns = [
    {
      key: 'name',
      header: 'Ingredient',
      render: (row) => <span className="font-medium text-stone-900">{row.name}</span>,
    },
    {
      key: 'stockQty',
      header: 'Current Stock',
      render: (row) => (
        <span className="font-semibold">
          {row.stockQty} {row.unit}
        </span>
      ),
    },
    {
      key: 'reorderLevel',
      header: 'Reorder Level',
      render: (row) => (
        <span className="text-stone-500">
          {row.reorderLevel} {row.unit}
        </span>
      ),
    },
    {
      key: 'costPerUnitCents',
      header: 'Unit Cost',
      render: (row) => `${formatPeso(row.costPerUnitCents)} / ${row.unit}`,
    },
    {
      key: 'stockValue',
      header: 'Total Value',
      render: (row) => formatPeso(row.stockQty * row.costPerUnitCents),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <StockLevelBadge stockQty={row.stockQty} reorderLevel={row.reorderLevel} />
      ),
    },
    {
      key: 'actions',
      header: '',
      cellClassName: 'text-right',
      render: (row) => (
        <Button variant="outline" size="sm" onClick={() => onAdjustClick(row)}>
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Adjust Stock</span>
        </Button>
      ),
    },
  ];

  return <Table columns={columns} data={ingredients} />;
}