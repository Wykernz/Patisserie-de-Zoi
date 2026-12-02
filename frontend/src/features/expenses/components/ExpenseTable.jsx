import { Trash2 } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge.jsx';
import { Button } from '../../../components/ui/Button.jsx';
import { Table } from '../../../components/ui/Table.jsx';
import { getExpenseCategoryLabel } from '../../../constants/expenseCategories.js';
import { formatDate, formatPeso } from '../../../lib/formatters.js';

export function ExpenseTable({ expenses = [], onDelete, isDeletingId }) {
  const columns = [
    {
      key: 'expense_date',
      header: 'Date',
      render: (row) => formatDate(row.expense_date),
    },
    {
      key: 'category',
      header: 'Category',
      render: (row) => <Badge>{getExpenseCategoryLabel(row.category)}</Badge>,
    },
    {
      key: 'description',
      header: 'Description',
      render: (row) => (
        <div>
          <p className="font-medium text-stone-900">{row.description}</p>
          {row.notes && <p className="text-xs text-stone-500">{row.notes}</p>}
        </div>
      ),
    },
    {
      key: 'amount_cents',
      header: 'Amount',
      render: (row) => (
        <span className="font-semibold text-stone-900">{formatPeso(row.amount_cents)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      cellClassName: 'text-right',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          disabled={isDeletingId === row.id}
          onClick={() => onDelete(row.id)}
          className="text-red-600 hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" />
          <span>Delete</span>
        </Button>
      ),
    },
  ];

  return <Table columns={columns} data={expenses} />;
}