import { AlertTriangle } from 'lucide-react';

export function LowStockBanner({ items = [] }) {
  if (!items || items.length === 0) {
    return null;
  }

  const names = items.map((item) => `${item.name} (${item.stockQty} ${item.unit})`).join(', ');

  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
      <div>
        <p className="font-semibold">
          {items.length} {items.length === 1 ? 'ingredient needs' : 'ingredients need'} restocking
        </p>
        <p className="mt-0.5 text-xs text-amber-800">{names}</p>
      </div>
    </div>
  );
}