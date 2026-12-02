import { formatPercent, formatPeso } from '../../../lib/formatters.js';

export function ProductCostPreview({ priceCents, unitCostCents }) {
  const profitCents = priceCents - unitCostCents;
  const marginPercent = priceCents > 0 ? (profitCents / priceCents) * 100 : 0;

  return (
    <div className="rounded-lg border border-bakery-200 bg-bakery-50 p-3.5 text-sm">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-bakery-700">
        Unit Economics Preview
      </p>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-xs text-stone-500">Unit Cost</p>
          <p className="font-semibold text-stone-900">{formatPeso(unitCostCents)}</p>
        </div>
        <div>
          <p className="text-xs text-stone-500">Gross Profit</p>
          <p
            className={`font-semibold ${
              profitCents >= 0 ? 'text-emerald-700' : 'text-red-600'
            }`}
          >
            {formatPeso(profitCents)}
          </p>
        </div>
        <div>
          <p className="text-xs text-stone-500">Margin</p>
          <p className="font-semibold text-stone-900">{formatPercent(marginPercent)}</p>
        </div>
      </div>
    </div>
  );
}