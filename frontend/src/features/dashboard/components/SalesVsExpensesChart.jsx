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
        <p className="py-8 text-center text-sm text-espresso-600">
          No sales or expenses recorded in this period yet.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-xs font-medium text-espresso-600">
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
            {rows.map((row, idx) => (
              <div key={row.day} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-espresso-800">
                    {formatDate(row.day)}
                  </span>
                  <span className="text-espresso-600 tabular-nums">
                    Sales:{' '}
                    <strong className="text-emerald-700">
                      {formatPeso(row.salesCents)}
                    </strong>{' '}
                    | Exp:{' '}
                    <strong className="text-amber-700">
                      {formatPeso(row.expenseCents)}
                    </strong>
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-cream-100">
                    <div
                      className="h-full origin-left animate-bar-grow rounded-full bg-emerald-500"
                      style={{
                        width: `${row.salesWidthPercent}%`,
                        animationDelay: `${Math.min(idx * 40, 320)}ms`,
                      }}
                    />
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-cream-100">
                    <div
                      className="h-full origin-left animate-bar-grow rounded-full bg-amber-500"
                      style={{
                        width: `${row.expenseWidthPercent}%`,
                        animationDelay: `${Math.min(idx * 40 + 60, 380)}ms`,
                      }}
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
