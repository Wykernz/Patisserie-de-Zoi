import { Card } from '../../../components/ui/Card.jsx';
import { formatPercent, formatPeso } from '../../../lib/formatters.js';
import { prepareExpenseBreakdownRows } from '../utils/computeDashboard.js';

export function ExpenseBreakdownChart({ breakdown = [] }) {
  const rows = prepareExpenseBreakdownRows(breakdown);

  return (
    <Card title="Expenses by Category" subtitle="Share of operating spend">
      {rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-espresso-600">
          No expenses recorded in this period.
        </p>
      ) : (
        <div className="space-y-3.5">
          {rows.map((row, idx) => (
            <div key={row.category} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-espresso-800">
                  {row.label}
                </span>
                <span className="text-espresso-600 tabular-nums">
                  {formatPeso(row.totalCents)} (
                  {formatPercent(row.sharePercent)})
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream-100">
                <div
                  className="h-full origin-left animate-bar-grow rounded-full bg-bakery-600"
                  style={{
                    width: `${Math.min(100, row.sharePercent)}%`,
                    animationDelay: `${Math.min(idx * 60, 360)}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
