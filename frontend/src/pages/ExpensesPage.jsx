import { Plus, Receipt } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { useToast } from '../components/ui/Toast.jsx';
import { ExpenseFilterBar } from '../features/expenses/components/ExpenseFilterBar.jsx';
import { ExpenseForm } from '../features/expenses/components/ExpenseForm.jsx';
import { ExpenseTable } from '../features/expenses/components/ExpenseTable.jsx';
import { useCreateExpense } from '../features/expenses/hooks/useCreateExpense.js';
import { useDeleteExpense } from '../features/expenses/hooks/useDeleteExpense.js';
import { useExpenses } from '../features/expenses/hooks/useExpenses.js';
import { formatPeso } from '../lib/formatters.js';

export default function ExpensesPage() {
  const { showToast } = useToast();
  const [category, setCategory] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const expensesQuery = useExpenses({
    category,
    from: fromDate,
    to: toDate,
  });

  const createExpenseMutation = useCreateExpense();
  const deleteExpenseMutation = useDeleteExpense();

  const expenses = expensesQuery.data || [];

  let totalFilteredCents = 0;
  for (const item of expenses) {
    totalFilteredCents += item.amount_cents;
  }

  function handleCreate(payload) {
    createExpenseMutation.mutate(payload, {
      onSuccess: () => {
        showToast('Expense recorded.');
        setIsModalOpen(false);
      },
      onError: (err) => showToast(err.message, 'error'),
    });
  }

  function handleDelete(id) {
    setDeletingId(id);
    deleteExpenseMutation.mutate(id, {
      onSuccess: () => {
        showToast('Expense deleted.');
        setDeletingId(null);
      },
      onError: (err) => {
        showToast(err.message, 'error');
        setDeletingId(null);
      },
    });
  }

  return (
    <PageLayout title="Expenses">
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex-1">
            <ExpenseFilterBar
              category={category}
              fromDate={fromDate}
              toDate={toDate}
              onCategoryChange={setCategory}
              onFromDateChange={setFromDate}
              onToDateChange={setToDate}
              onReset={() => {
                setCategory('');
                setFromDate('');
                setToDate('');
              }}
            />
          </div>

          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>Record Expense</span>
          </Button>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white px-5 py-3.5 text-sm">
          Showing <strong>{expenses.length}</strong> expense records totaling{' '}
          <strong className="text-bakery-700">{formatPeso(totalFilteredCents)}</strong>
        </div>

        {expensesQuery.isLoading ? (
          <Spinner label="Loading expenses..." />
        ) : expenses.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title="No expenses recorded"
            description="Log packaging, LPG gas, utilities, or marketing expenses to see accurate net profit."
            action={
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="h-4 w-4" />
                <span>Add First Expense</span>
              </Button>
            }
          />
        ) : (
          <ExpenseTable
            expenses={expenses}
            onDelete={handleDelete}
            isDeletingId={deletingId}
          />
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Record Operating Expense"
        >
          <ExpenseForm
            onSubmit={handleCreate}
            onCancel={() => setIsModalOpen(false)}
            isSubmitting={createExpenseMutation.isPending}
          />
        </Modal>
      </div>
    </PageLayout>
  );
}