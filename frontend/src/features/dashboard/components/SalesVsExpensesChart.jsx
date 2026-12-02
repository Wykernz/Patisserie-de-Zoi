import { Card } from '../../../components/ui/Card.jsx';
import { formatDate, formatPeso } from '../../../lib/formatters.js';
import { prepareSalesVsExpensesBars } from '../utils/computeDashboard.js';

export function SalesVsExpensesChart({ series = [] }) {
  const rows = prepareSalesVsExpensesBars(series);

  return (
    <Card
      title="Sales vs. Operating Expenses"
      subtitle="Daily comparison for the selected period"
    >
      {rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-stone-500">
          No sales or expenses recorded in this period yet.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-xs text-stone-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Sales
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              Expenses
            </span>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {rows.map((row) => (
              <div key={row.day} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-stone-700">{formatDate(row.day)}</span>
                  <span className="text-stone-500">
                    Sales: <strong className="text-emerald-700">{formatPeso(row.salesCents)}</strong>{' '}
                    | Exp: <strong className="text-amber-700">{formatPeso(row.expenseCents)}</strong>
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${row.salesWidthPercent}%` }}
                    />
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                    <div
                      className="h-full rounded-full bg-amber-500"
                      style={{ width: `${row.expenseWidthPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}