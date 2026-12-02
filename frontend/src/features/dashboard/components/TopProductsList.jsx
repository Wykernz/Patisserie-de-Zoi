import { Card } from '../../../components/ui/Card.jsx';
import { formatPeso } from '../../../lib/formatters.js';

export function TopProductsList({ products = [] }) {
  return (
    <Card title="Top Selling Items" subtitle="Ranked by revenue">
      {products.length === 0 ? (
        <p className="py-6 text-center text-sm text-stone-500">No product sales yet.</p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {products.map((item, index) => (
            <li
              key={`${item.productId || item.productName}-${index}`}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <div>
                <p className="font-medium text-stone-900">
                  {index + 1}. {item.productName}
                </p>
                <p className="text-xs text-stone-500">{item.unitsSold} sold</p>
              </div>
              <span className="font-semibold text-stone-900">
                {formatPeso(item.revenueCents)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}