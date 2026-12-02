import { useState } from 'react';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';
import { Select } from '../../../components/ui/Select.jsx';
import { INGREDIENT_UNITS } from '../../../constants/units.js';
import { pesosToCents } from '../../../lib/formatters.js';

export function IngredientForm({ onSubmit, onCancel, isSubmitting }) {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('g');
  const [stockQty, setStockQty] = useState('0');
  const [reorderLevel, setReorderLevel] = useState('500');
  const [costPerUnitPesos, setCostPerUnitPesos] = useState('0');
  const [formError, setFormError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Ingredient name is required.');
      return;
    }

    onSubmit({
      name: name.trim(),
      unit,
      stockQty: Number(stockQty) || 0,
      reorderLevel: Number(reorderLevel) || 0,
      costPerUnitCents: pesosToCents(costPerUnitPesos),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formError && (
        <div className="rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Ingredient Name"
          placeholder="e.g., Cake Flour"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Select
          label="Unit of Measurement"
          options={INGREDIENT_UNITS}
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Input
          label={`Initial Stock (${unit})`}
          type="number"
          step="0.01"
          min="0"
          value={stockQty}
          onChange={(e) => setStockQty(e.target.value)}
        />
        <Input
          label={`Low-Stock Alert (${unit})`}
          type="number"
          step="0.01"
          min="0"
          value={reorderLevel}
          onChange={(e) => setReorderLevel(e.target.value)}
        />
        <Input
          label={`Cost per 1 ${unit} (PHP)`}
          type="number"
          step="0.0001"
          min="0"
          placeholder="0.07"
          value={costPerUnitPesos}
          onChange={(e) => setCostPerUnitPesos(e.target.value)}
        />
      </div>

      <p className="text-xs text-stone-500">
        Tip: If 1,000g (1kg) of flour costs ₱65.00, enter <strong>0.065</strong> per 1g.
      </p>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Add Ingredient'}
        </Button>
      </div>
    </form>
  );
}