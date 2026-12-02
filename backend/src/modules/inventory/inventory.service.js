import * as inventoryRepo from './inventory.repository.js';

export function computeTotalStockValueCents(ingredients) {
  let totalValueCents = 0;

  for (const item of ingredients) {
    totalValueCents += item.stockQty * item.costPerUnitCents;
  }

  return Math.round(totalValueCents);
}

export function normalizeSignedQuantity(movementType, quantityChange) {
  const absValue = Math.abs(Number(quantityChange));

  if (movementType === 'restock') {
    return absValue;
  }
  if (movementType === 'wastage') {
    return -absValue;
  }
  // For 'adjustment', keep the exact positive or negative sign entered by user
  return Number(quantityChange);
}

export async function listIngredients() {
  const items = await inventoryRepo.findAllIngredients();
  const totalStockValueCents = computeTotalStockValueCents(items);
  return { items, totalStockValueCents };
}

export async function listLowStock() {
  return inventoryRepo.findLowStockIngredients();
}

export async function createIngredient(input, userId) {
  return inventoryRepo.createIngredient(input, userId);
}

export async function adjustStock(ingredientId, input, userId) {
  const signedChange = normalizeSignedQuantity(input.movementType, input.quantityChange);

  return inventoryRepo.applyStockAdjustment({
    ingredientId,
    movementType: input.movementType,
    signedChange,
    reason: input.reason,
    userId,
  });
}

export async function listMovements(ingredientId) {
  return inventoryRepo.findMovements(ingredientId);
}