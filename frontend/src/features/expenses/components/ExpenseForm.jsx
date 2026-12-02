import { useState } from 'react';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';
import { pesosToCents } from '../../../lib/formatters.js';
import { ExpenseCategorySelect } from './ExpenseCategorySelect.jsx';

export function ExpenseForm({ onSubmit, onCancel, isSubmitting }) {
  const today = new Date().toISOString().slice(0, 10);

  const [category, setCategory] = useState('packaging');
  const [description, setDescription] = useState('');
  const [amountPesos, setAmountPesos] = useState('');
  const [expenseDate, setExpenseDate] = useState(today);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    const amountCents = pesosToCents(amountPesos);
    if (!description.trim()) {
      setFormError('Please enter a short description for this expense.');
      return;
    }
    if (amountCents <= 0) {
      setFormError('Amount must be greater than zero.');
      return;
    }

    onSubmit({
      category,
      description: description.trim(),
      amountCents,
      expenseDate: expenseDate || today,
      notes: notes.trim() || null,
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
        <ExpenseCategorySelect value={category} onChange={setCategory} />
        <Input
          label="Expense Date"
          type="date"
          value={expenseDate}
          onChange={(e) => setExpenseDate(e.target.value)}
          required
        />
      </div>

      <Input
        label="Description"
        placeholder="e.g., 50 pcs Cake Boxes & Ribbons"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <Input
        label="Amount (PHP)"
        type="number"
        step="0.01"
        min="0.01"
        placeholder="450.00"
        value={amountPesos}
        onChange={(e) => setAmountPesos(e.target.value)}
        required
      />

      <Input
        label="Notes (Optional)"
        placeholder="Supplier name, receipt number, etc."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Record Expense'}
        </Button>
      </div>
    </form>
  );
}