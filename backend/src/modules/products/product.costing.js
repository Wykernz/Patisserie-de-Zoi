// Computes unit_cost_cents either from manual input or from recipe ingredients
export function computeUnitCostCents({ costMode, manualCostCents, recipeItemsWithCost }) {
  if (costMode === 'manual') {
    return Math.max(0, Math.round(Number(manualCostCents) || 0));
  }

  let totalCostCents = 0;

  for (const item of recipeItemsWithCost) {
    const qty = Number(item.quantity) || 0;
    const costPerUnit = Number(item.costPerUnitCents) || 0;
    totalCostCents += qty * costPerUnit;
  }

  return Math.max(0, Math.round(totalCostCents));
}