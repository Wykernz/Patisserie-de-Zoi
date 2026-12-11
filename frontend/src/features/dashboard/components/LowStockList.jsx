import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge.jsx';
import { Card } from '../../../components/ui/Card.jsx';
import { ROUTES } from '../../../constants/routes.js';

export function LowStockList({ items = [] }) {
  return (
    <Card
      title="Low Stock Alerts"
      subtitle="Ingredients at or below reorder level"
      action={
        <Link
          to={ROUTES.INVENTORY}
          className="text-xs font-semibold text-bakery-600 transition-colors hover:text-bakery-700 hover:underline"
        >
          Manage Stock
        </Link>
      }
    >
      {items.length === 0 ? (
        <p className="py-6 text-center text-sm font-medium text-emerald-700">
          All ingredient stocks are above reorder levels.
        </p>
      ) : (
        <ul className="divide-y divide-cream-100">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between rounded-lg px-2 py-2.5 text-sm transition-colors duration-150 hover:bg-cream-50"
            >
              <div className="flex items-center gap-2.5">
                <div className="rounded-lg bg-amber-50 p-1.5 text-amber-600">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium text-espresso-900">{item.name}</p>
                  <p className="text-xs text-espresso-600 tabular-nums">
                    Reorder at {item.reorderLevel} {item.unit}
                  </p>
                </div>
              </div>
              <Badge variant="danger">
                {item.stockQty} {item.unit} left
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
