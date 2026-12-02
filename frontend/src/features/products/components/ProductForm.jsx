import { useQuery } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';
import { Select } from '../../../components/ui/Select.jsx';
import { Spinner } from '../../../components/ui/Spinner.jsx';
import { PRODUCT_CATEGORIES } from '../../../constants/productCategories.js';
import { centsToPesosNumber, formatPeso, pesosToCents } from '../../../lib/formatters.js';
import { queryKeys } from '../../../lib/queryKeys.js';
import { useIngredients } from '../../inventory/hooks/useIngredients.js';
import { fetchProductById } from '../api/productsApi.js';
import { ProductCostPreview } from './ProductCostPreview.jsx';

export function ProductForm({ initialProduct = null, onSubmit, onCancel, isSubmitting }) {
  const isEditing = Boolean(initialProduct);

  // Load full product details (including recipeItems) when editing
  const detailQuery = useQuery({
    queryKey: queryKeys.product(initialProduct?.id),
    queryFn: () => fetchProductById(initialProduct.id),
    enabled: isEditing,
  });

  const ingredientsQuery = useIngredients();
  const ingredients = ingredientsQuery.data?.items || [];

  const [name, setName] = useState(initialProduct?.name || '');
  const [category, setCategory] = useState(initialProduct?.category || 'cake');
  const [description, setDescription] = useState(initialProduct?.description || '');
  const [pricePesos, setPricePesos] = useState(
    initialProduct ? String(centsToPesosNumber(initialProduct.price_cents)) : '',
  );
  const [costMode, setCostMode] = useState(initialProduct?.cost_mode || 'manual');
  const [manualCostPesos, setManualCostPesos] = useState(
    initialProduct ? String(centsToPesosNumber(initialProduct.manual_cost_cents)) : '0',
  );
  const [isActive, setIsActive] = useState(initialProduct?.is_active ?? true);
  const [recipeRows, setRecipeRows] = useState([]);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (detailQuery.data && detailQuery.data.recipeItems) {
      setRecipeRows(
        detailQuery.data.recipeItems.map((item) => ({
          ingredientId: String(item.ingredientId),
          quantity: String(item.quantity),
        })),
      );
    }
  }, [detailQuery.data]);

  if (isEditing && detailQuery.isLoading) {
    return <Spinner label="Loading product recipe..." />;
  }

  // Calculate live unit cost in cents
  const priceCents = pesosToCents(pricePesos);
  let previewUnitCostCents = pesosToCents(manualCostPesos);

  if (costMode === 'recipe') {
    let totalRecipeCents = 0;
    for (const row of recipeRows) {
      const ing = ingredients.find((i) => String(i.id) === String(row.ingredientId));
      const qty = Number(row.quantity) || 0;
      if (ing && qty > 0) {
        totalRecipeCents += qty * ing.costPerUnitCents;
      }
    }
    previewUnitCostCents = Math.round(totalRecipeCents);
  }

  function handleAddRecipeRow() {
    const firstIngredient = ingredients[0];
    setRecipeRows((prev) => [
      ...prev,
      {
        ingredientId: firstIngredient ? String(firstIngredient.id) : '',
        quantity: '100',
      },
    ]);
  }

  function handleRecipeChange(index, field, value) {
    setRecipeRows((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, [field]: value } : row)),
    );
  }

  function handleRemoveRecipeRow(index) {
    setRecipeRows((prev) => prev.filter((_, idx) => idx !== index));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Product name is required.');
      return;
    }

    const cleanRecipeItems = recipeRows
      .filter((row) => row.ingredientId && Number(row.quantity) > 0)
      .map((row) => ({
        ingredientId: Number(row.ingredientId),
        quantity: Number(row.quantity),
      }));

    if (costMode === 'recipe' && cleanRecipeItems.length === 0) {
      setFormError('Add at least one ingredient when using Recipe costing.');
      return;
    }

    onSubmit({
      name: name.trim(),
      category,
      description: description.trim() || null,
      priceCents,
      costMode,
      manualCostCents: costMode === 'manual' ? pesosToCents(manualCostPesos) : 0,
      isActive,
      recipeItems: costMode === 'recipe' ? cleanRecipeItems : [],
    });
  }

  const ingredientOptions = ingredients.map((ing) => ({
    value: String(ing.id),
    label: `${ing.name} (${formatPeso(ing.costPerUnitCents)}/${ing.unit})`,
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formError && (
        <div className="rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Product Name"
          placeholder="e.g., Classic Banana Cake Loaf"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Select
          label="Category"
          options={PRODUCT_CATEGORIES}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </div>

      <Input
        label="Short Description (Optional)"
        placeholder="e.g., Moist homemade banana loaf with walnuts"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Selling Price (PHP)"
          type="number"
          step="0.01"
          min="0"
          placeholder="220.00"
          value={pricePesos}
          onChange={(e) => setPricePesos(e.target.value)}
          required
        />
        <Select
          label="Costing Method"
          options={[
            { value: 'manual', label: 'Manual Cost Estimate' },
            { value: 'recipe', label: 'Recipe Ingredients (Auto-Deduct Stock)' },
          ]}
          value={costMode}
          onChange={(e) => setCostMode(e.target.value)}
        />
      </div>

      {costMode === 'manual' ? (
        <Input
          label="Estimated Unit Cost (PHP)"
          type="number"
          step="0.01"
          min="0"
          placeholder="85.00"
          value={manualCostPesos}
          onChange={(e) => setManualCostPesos(e.target.value)}
        />
      ) : (
        <div className="space-y-2 rounded-lg border border-stone-200 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase text-stone-600">
              Recipe Ingredients (Per 1 Unit Sold)
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddRecipeRow}
              disabled={ingredients.length === 0}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Ingredient</span>
            </Button>
          </div>

          {ingredients.length === 0 && (
            <p className="text-xs text-amber-700">
              No ingredients found. Add ingredients in the Inventory tab first.
            </p>
          )}

          {recipeRows.map((row, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="flex-1">
                <Select
                  label={index === 0 ? 'Ingredient' : undefined}
                  options={ingredientOptions}
                  value={row.ingredientId}
                  onChange={(e) => handleRecipeChange(index, 'ingredientId', e.target.value)}
                />
              </div>
              <div className="w-28">
                <Input
                  label={index === 0 ? 'Qty' : undefined}
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={row.quantity}
                  onChange={(e) => handleRecipeChange(index, 'quantity', e.target.value)}
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveRecipeRow(index)}
                className="text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <ProductCostPreview priceCents={priceCents} unitCostCents={previewUnitCostCents} />

      <label className="flex items-center gap-2 text-sm text-stone-700">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 rounded border-stone-300 text-bakery-600 focus:ring-bakery-500"
        />
        <span>Available for new customer orders</span>
      </label>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
}