import { Card } from '../../../components/ui/Card.jsx';
import { formatPeso } from '../../../lib/formatters.js';

export function TopProductsList({ products = [] }) {
  return (
    <Card title="Top Selling Items" subtitle="Ranked by revenue">
      {products.length === 0 ? (
        <p className="py-6 text-center text-sm text-espresso-600">
          No product sales yet.
        </p>
      ) : (
        <ul className="divide-y divide-cream-100">
          {products.map((item, index) => (
            <li
              key={`${item.productId || item.productName}-${index}`}
              className="flex items-center justify-between rounded-lg px-2 py-2.5 text-sm transition-colors duration-150 hover:bg-cream-50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-bakery-100 text-xs font-bold text-bakery-700 tabular-nums">
                  {index + 1}
                </span>
                <div>
                  <p className="font-medium text-espresso-900">
                    {item.productName}
                  </p>
                  <p className="text-xs text-espresso-600 tabular-nums">
                    {item.unitsSold} sold
                  </p>
                </div>
              </div>
              <span className="font-semibold text-espresso-900 tabular-nums">
                {formatPeso(item.revenueCents)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
