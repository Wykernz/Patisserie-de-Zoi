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
          className="text-xs font-medium text-bakery-600 hover:underline"
        >
          Manage Stock
        </Link>
      }
    >
      {items.length === 0 ? (
        <p className="py-6 text-center text-sm text-emerald-700">
          All ingredient stocks are above reorder levels.
        </p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between py-2.5 text-sm">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <div>
                  <p className="font-medium text-stone-900">{item.name}</p>
                  <p className="text-xs text-stone-500">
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