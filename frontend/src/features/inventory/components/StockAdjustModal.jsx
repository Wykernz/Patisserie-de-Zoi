import { useState } from 'react';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';
import { Modal } from '../../../components/ui/Modal.jsx';
import { Select } from '../../../components/ui/Select.jsx';

export function StockAdjustModal({ ingredient, isOpen, onClose, onSubmit, isSubmitting }) {
  const [movementType, setMovementType] = useState('restock');
  const [quantityChange, setQuantityChange] = useState('');
  const [reason, setReason] = useState('');
  const [formError, setFormError] = useState('');

  if (!ingredient) return null;

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    const numericQty = Number(quantityChange);
    if (!numericQty || numericQty === 0) {
      setFormError('Please enter a non-zero quantity.');
      return;
    }

    onSubmit({
      ingredientId: ingredient.id,
      payload: {
        movementType,
        quantityChange: numericQty,
        reason: reason.trim() || null,
      },
    });
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Adjust Stock — ${ingredient.name}`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-lg bg-stone-50 p-3 text-xs text-stone-600">
          Current stock:{' '}
          <strong className="text-stone-900">
            {ingredient.stockQty} {ingredient.unit}
          </strong>
        </div>

        {formError && (
          <div className="rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
            {formError}
          </div>
        )}

        <Select
          label="Movement Type"
          options={[
            { value: 'restock', label: 'Restock (Adds to stock)' },
            { value: 'wastage', label: 'Wastage / Spoilage (Subtracts from stock)' },
            { value: 'adjustment', label: 'Manual Count Correction (+/-)' },
          ]}
          value={movementType}
          onChange={(e) => setMovementType(e.target.value)}
        />

        <Input
          label={`Quantity (${ingredient.unit})`}
          type="number"
          step="0.01"
          placeholder={movementType === 'adjustment' ? 'e.g., -50 or 100' : 'e.g., 1000'}
          value={quantityChange}
          onChange={(e) => setQuantityChange(e.target.value)}
          required
        />

        <Input
          label="Reason / Note (Optional)"
          placeholder="e.g., Bought 2kg pack from grocery"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Updating...' : 'Apply Stock Change'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}