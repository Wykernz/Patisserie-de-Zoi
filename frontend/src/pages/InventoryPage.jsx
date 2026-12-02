import { Package, Plus } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { useToast } from '../components/ui/Toast.jsx';
import { IngredientForm } from '../features/inventory/components/IngredientForm.jsx';
import { IngredientTable } from '../features/inventory/components/IngredientTable.jsx';
import { LowStockBanner } from '../features/inventory/components/LowStockBanner.jsx';
import { MovementHistoryTable } from '../features/inventory/components/MovementHistoryTable.jsx';
import { StockAdjustModal } from '../features/inventory/components/StockAdjustModal.jsx';
import { useAdjustStock } from '../features/inventory/hooks/useAdjustStock.js';
import {
  useCreateIngredient,
  useIngredients,
} from '../features/inventory/hooks/useIngredients.js';
import { useLowStock } from '../features/inventory/hooks/useLowStock.js';
import { useMovements } from '../features/inventory/hooks/useMovements.js';
import { formatPeso } from '../lib/formatters.js';

export default function InventoryPage() {
  const { showToast } = useToast();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [adjustingIngredient, setAdjustingIngredient] = useState(null);

  const ingredientsQuery = useIngredients();
  const lowStockQuery = useLowStock();
  const movementsQuery = useMovements();

  const createIngredientMutation = useCreateIngredient();
  const adjustStockMutation = useAdjustStock();

  const ingredients = ingredientsQuery.data?.items || [];
  const totalStockValueCents = ingredientsQuery.data?.totalStockValueCents || 0;
  const lowStockItems = lowStockQuery.data || [];
  const movements = movementsQuery.data || [];

  function handleCreateIngredient(payload) {
    createIngredientMutation.mutate(payload, {
      onSuccess: () => {
        showToast('Ingredient added to inventory.');
        setIsAddModalOpen(false);
      },
      onError: (err) => showToast(err.message, 'error'),
    });
  }

  function handleAdjustStock({ ingredientId, payload }) {
    adjustStockMutation.mutate(
      { ingredientId, payload },
      {
        onSuccess: () => {
          showToast('Stock level updated.');
          setAdjustingIngredient(null);
        },
        onError: (err) => showToast(err.message, 'error'),
      },
    );
  }

  return (
    <PageLayout title="Ingredients & Inventory">
      <div className="space-y-6">
        <LowStockBanner items={lowStockItems} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm">
            Total Inventory Value:{' '}
            <strong className="text-bakery-700">{formatPeso(totalStockValueCents)}</strong>
          </div>

          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>Add Ingredient</span>
          </Button>
        </div>

        {ingredientsQuery.isLoading ? (
          <Spinner label="Loading ingredients..." />
        ) : ingredients.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No ingredients yet"
            description="Add flour, sugar, bananas, boxes, and other supplies to track stock levels."
            action={
              <Button onClick={() => setIsAddModalOpen(true)}>
                <Plus className="h-4 w-4" />
                <span>Add First Ingredient</span>
              </Button>
            }
          />
        ) : (
          <IngredientTable
            ingredients={ingredients}
            onAdjustClick={(item) => setAdjustingIngredient(item)}
          />
        )}

        <Card
          title="Recent Stock Movements"
          subtitle="Audit log of restocks, wastage, adjustments, and order deductions"
        >
          {movementsQuery.isLoading ? (
            <Spinner label="Loading stock movements..." />
          ) : movements.length === 0 ? (
            <p className="py-6 text-center text-sm text-stone-500">
              No stock movements recorded yet.
            </p>
          ) : (
            <MovementHistoryTable movements={movements} />
          )}
        </Card>

        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Add New Ingredient"
        >
          <IngredientForm
            onSubmit={handleCreateIngredient}
            onCancel={() => setIsAddModalOpen(false)}
            isSubmitting={createIngredientMutation.isPending}
          />
        </Modal>

        <StockAdjustModal
          ingredient={adjustingIngredient}
          isOpen={Boolean(adjustingIngredient)}
          onClose={() => setAdjustingIngredient(null)}
          onSubmit={handleAdjustStock}
          isSubmitting={adjustStockMutation.isPending}
        />
      </div>
    </PageLayout>
  );
}