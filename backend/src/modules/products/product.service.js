import { AppError } from '../../shared/AppError.js';
import { computeUnitCostCents } from './product.costing.js';
import * as productRepo from './product.repository.js';

export async function listProducts(filters) {
  return productRepo.findAll(filters);
}

export async function getProductById(id) {
  const product = await productRepo.findById(id);
  if (!product) {
    throw new AppError('Product not found.', 404, 'PRODUCT_NOT_FOUND');
  }
  return product;
}

async function resolveRecipeCosts(recipeItems) {
  const ingredientIds = recipeItems.map((item) => item.ingredientId);
  const costMap = await productRepo.fetchIngredientCosts(ingredientIds);

  const itemsWithCost = [];
  for (const item of recipeItems) {
    if (!costMap.has(item.ingredientId)) {
      throw new AppError(
        `Ingredient ID ${item.ingredientId} does not exist.`,
        400,
        'INVALID_INGREDIENT',
      );
    }
    itemsWithCost.push({
      ingredientId: item.ingredientId,
      quantity: item.quantity,
      costPerUnitCents: costMap.get(item.ingredientId),
    });
  }

  return itemsWithCost;
}

export async function createProduct(input) {
  const itemsWithCost =
    input.costMode === 'recipe' ? await resolveRecipeCosts(input.recipeItems || []) : [];

  const unitCostCents = computeUnitCostCents({
    costMode: input.costMode,
    manualCostCents: input.manualCostCents,
    recipeItemsWithCost: itemsWithCost,
  });

  const newId = await productRepo.createWithRecipe({
    ...input,
    unitCostCents,
  });

  return getProductById(newId);
}

export async function updateProduct(id, input) {
  const existing = await getProductById(id);

  const merged = {
    name: input.name !== undefined ? input.name : existing.name,
    category: input.category !== undefined ? input.category : existing.category,
    description: input.description !== undefined ? input.description : existing.description,
    priceCents: input.priceCents !== undefined ? input.priceCents : existing.price_cents,
    costMode: input.costMode !== undefined ? input.costMode : existing.cost_mode,
    manualCostCents:
      input.manualCostCents !== undefined ? input.manualCostCents : existing.manual_cost_cents,
    isActive: input.isActive !== undefined ? input.isActive : existing.is_active,
    recipeItems: input.recipeItems !== undefined ? input.recipeItems : existing.recipeItems,
    replaceRecipe: input.recipeItems !== undefined || input.costMode === 'manual',
  };

  const itemsWithCost =
    merged.costMode === 'recipe' ? await resolveRecipeCosts(merged.recipeItems) : [];

  const unitCostCents = computeUnitCostCents({
    costMode: merged.costMode,
    manualCostCents: merged.manualCostCents,
    recipeItemsWithCost: itemsWithCost,
  });

  await productRepo.updateWithRecipe(id, {
    ...merged,
    unitCostCents,
  });

  return getProductById(id);
}