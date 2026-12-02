import { query, withTransaction } from '../../config/database.js';
import { AppError } from '../../shared/AppError.js';

export async function findAllIngredients() {
  const result = await query(
    `SELECT id, name, unit, stock_qty, reorder_level, cost_per_unit_cents, created_at, updated_at
     FROM ingredients
     ORDER BY name ASC`,
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    unit: row.unit,
    stockQty: Number(row.stock_qty),
    reorderLevel: Number(row.reorder_level),
    costPerUnitCents: Number(row.cost_per_unit_cents),
    isLowStock: Number(row.stock_qty) <= Number(row.reorder_level),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function findLowStockIngredients() {
  const result = await query(
    `SELECT id, name, unit, stock_qty, reorder_level, cost_per_unit_cents
     FROM ingredients
     WHERE stock_qty <= reorder_level
     ORDER BY (stock_qty - reorder_level) ASC`,
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    unit: row.unit,
    stockQty: Number(row.stock_qty),
    reorderLevel: Number(row.reorder_level),
    costPerUnitCents: Number(row.cost_per_unit_cents),
    isLowStock: true,
  }));
}

export async function createIngredient(data, userId) {
  return withTransaction(async (client) => {
    const insertRes = await client.query(
      `INSERT INTO ingredients (name, unit, stock_qty, reorder_level, cost_per_unit_cents)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, unit, stock_qty, reorder_level, cost_per_unit_cents, created_at`,
      [data.name, data.unit, data.stockQty, data.reorderLevel, data.costPerUnitCents],
    );

    const ingredient = insertRes.rows[0];

    if (data.stockQty > 0) {
      await client.query(
        `INSERT INTO inventory_movements
           (ingredient_id, movement_type, quantity_change, stock_after, reason, created_by)
         VALUES ($1, 'restock', $2, $3, 'Initial stock', $4)`,
        [ingredient.id, data.stockQty, data.stockQty, userId || null],
      );
    }

    return {
      id: ingredient.id,
      name: ingredient.name,
      unit: ingredient.unit,
      stockQty: Number(ingredient.stock_qty),
      reorderLevel: Number(ingredient.reorder_level),
      costPerUnitCents: Number(ingredient.cost_per_unit_cents),
      isLowStock: Number(ingredient.stock_qty) <= Number(ingredient.reorder_level),
      createdAt: ingredient.created_at,
    };
  });
}

export async function applyStockAdjustment({
  ingredientId,
  movementType,
  signedChange,
  reason,
  userId,
}) {
  return withTransaction(async (client) => {
    const ingRes = await client.query(
      'SELECT id, name, unit, stock_qty, reorder_level FROM ingredients WHERE id = $1 FOR UPDATE',
      [ingredientId],
    );

    if (ingRes.rows.length === 0) {
      throw new AppError('Ingredient not found.', 404, 'INGREDIENT_NOT_FOUND');
    }

    const ingredient = ingRes.rows[0];
    const currentStock = Number(ingredient.stock_qty);
    const nextStock = Number((currentStock + signedChange).toFixed(2));

    if (nextStock < 0) {
      throw new AppError(
        `Stock cannot go below 0 (current stock: ${currentStock}${ingredient.unit}).`,
        400,
        'NEGATIVE_STOCK_NOT_ALLOWED',
      );
    }

    await client.query(
      'UPDATE ingredients SET stock_qty = $1, updated_at = NOW() WHERE id = $2',
      [nextStock, ingredientId],
    );

    const movementRes = await client.query(
      `INSERT INTO inventory_movements
         (ingredient_id, movement_type, quantity_change, stock_after, reason, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, movement_type, quantity_change, stock_after, reason, created_at`,
      [ingredientId, movementType, signedChange, nextStock, reason || null, userId || null],
    );

    return {
      ingredient: {
        id: ingredient.id,
        name: ingredient.name,
        unit: ingredient.unit,
        stockQty: nextStock,
        reorderLevel: Number(ingredient.reorder_level),
        isLowStock: nextStock <= Number(ingredient.reorder_level),
      },
      movement: movementRes.rows[0],
    };
  });
}

export async function findMovements(ingredientId = null) {
  const params = [];
  let whereClause = '';

  if (ingredientId) {
    params.push(ingredientId);
    whereClause = 'WHERE m.ingredient_id = $1';
  }

  const result = await query(
    `SELECT
       m.id,
       m.ingredient_id,
       i.name AS ingredient_name,
       i.unit,
       m.movement_type,
       m.quantity_change,
       m.stock_after,
       m.reference_order_id,
       m.reason,
       m.created_at
     FROM inventory_movements m
     JOIN ingredients i ON i.id = m.ingredient_id
     ${whereClause}
     ORDER BY m.created_at DESC, m.id DESC
     LIMIT 100`,
    params,
  );

  return result.rows.map((row) => ({
    id: row.id,
    ingredientId: row.ingredient_id,
    ingredientName: row.ingredient_name,
    unit: row.unit,
    movementType: row.movement_type,
    quantityChange: Number(row.quantity_change),
    stockAfter: Number(row.stock_after),
    referenceOrderId: row.reference_order_id,
    reason: row.reason,
    createdAt: row.created_at,
  }));
}