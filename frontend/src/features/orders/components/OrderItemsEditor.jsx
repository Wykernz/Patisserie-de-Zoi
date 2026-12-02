import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';
import { Select } from '../../../components/ui/Select.jsx';
import { formatPeso } from '../../../lib/formatters.js';

export function OrderItemsEditor({ items, products, onChange }) {
  const productOptions = products.map((product) => ({
    value: String(product.id),
    label: `${product.name} (${formatPeso(product.price_cents)})`,
  }));

  function handleAddRow() {
    const firstProduct = products[0];
    onChange([
      ...items,
      {
        productId: firstProduct ? String(firstProduct.id) : '',
        quantity: 1,
      },
    ]);
  }

  function handleRowChange(index, field, value) {
    const updated = items.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item,
    );
    onChange(updated);
  }

  function handleRemoveRow(index) {
    onChange(items.filter((_, idx) => idx !== index));
  }

  return (
    <div className="space-y-3 rounded-lg border border-stone-200 p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase text-stone-600">Order Items</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAddRow}
          disabled={products.length === 0}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Item</span>
        </Button>
      </div>

      {items.map((row, index) => {
        const selectedProduct = products.find((p) => String(p.id) === String(row.productId));
        const lineTotal = selectedProduct
          ? selectedProduct.price_cents * (Number(row.quantity) || 0)
          : 0;

        return (
          <div key={index} className="flex flex-wrap items-end gap-2 sm:flex-nowrap">
            <div className="w-full sm:flex-1">
              <Select
                label={index === 0 ? 'Product' : undefined}
                options={productOptions}
                value={row.productId}
                onChange={(e) => handleRowChange(index, 'productId', e.target.value)}
              />
            </div>
            <div className="w-24">
              <Input
                label={index === 0 ? 'Qty' : undefined}
                type="number"
                min="1"
                value={row.quantity}
                onChange={(e) => handleRowChange(index, 'quantity', e.target.value)}
              />
            </div>
            <div className="w-28 pb-2 text-right text-sm font-medium text-stone-800">
              {formatPeso(lineTotal)}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={items.length <= 1}
              onClick={() => handleRemoveRow(index)}
              className="text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        );
      })}
    </div>
  );
}