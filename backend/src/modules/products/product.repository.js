import { query, withTransaction } from '../../config/database.js';

export async function findAll({ search, category, activeOnly }) {
  const conditions = [];
  const params = [];

  if (search) {
    params.push(`%${search}%`);
    conditions.push(`name ILIKE $${params.length}`);
  }

  if (category) {
    params.push(category);
    conditions.push(`category = $${params.length}`);
  }

  if (activeOnly) {
    conditions.push(`is_active = TRUE`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const result = await query(
    `SELECT id, name, category, description, price_cents, cost_mode,
            manual_cost_cents, unit_cost_cents, is_active, created_at, updated_at
     FROM products
     ${whereClause}
     ORDER BY created_at DESC`,
    params,
  );

  return result.rows;
}

export async function findById(id) {
  const productRes = await query(
    `SELECT id, name, category, description, price_cents, cost_mode,
            manual_cost_cents, unit_cost_cents, is_active, created_at, updated_at
     FROM products
     WHERE id = $1`,
    [id],
  );

  if (productRes.rows.length === 0) {
    return null;
  }

  const recipeRes = await query(
    `SELECT r.id, r.ingredient_id, i.name AS ingredient_name, i.unit,
            r.quantity, i.cost_per_unit_cents
     FROM recipes r
     JOIN ingredients i ON i.id = r.ingredient_id
     WHERE r.product_id = $1
     ORDER BY i.name ASC`,
    [id],
  );

  return {
    ...productRes.rows[0],
    recipeItems: recipeRes.rows.map((row) => ({
      id: row.id,
      ingredientId: row.ingredient_id,
      ingredientName: row.ingredient_name,
      unit: row.unit,
      quantity: Number(row.quantity),
      costPerUnitCents: Number(row.cost_per_unit_cents),
    })),
  };
}

export async function fetchIngredientCosts(ingredientIds) {
  if (!ingredientIds || ingredientIds.length === 0) {
    return new Map();
  }

  const result = await query(
    `SELECT id, cost_per_unit_cents FROM ingredients WHERE id = ANY($1::int[])`,
    [ingredientIds],
  );

  const costMap = new Map();
  for (const row of result.rows) {
    costMap.set(row.id, Number(row.cost_per_unit_cents));
  }
  return costMap;
}

export async function createWithRecipe(data) {
  return withTransaction(async (client) => {
    const insertRes = await client.query(
      `INSERT INTO products
         (name, category, description, price_cents, cost_mode, manual_cost_cents, unit_cost_cents, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id`,
      [
        data.name,
        data.category,
        data.description || null,
        data.priceCents,
        data.costMode,
        data.manualCostCents,
        data.unitCostCents,
        data.isActive,
      ],
    );

    const productId = insertRes.rows[0].id;

    if (data.costMode === 'recipe' && data.recipeItems.length > 0) {
      for (const item of data.recipeItems) {
        await client.query(
          `INSERT INTO recipes (product_id, ingredient_id, quantity)
           VALUES ($1, $2, $3)`,
          [productId, item.ingredientId, item.quantity],
        );
      }
    }

    return productId;
  });
}

export async function updateWithRecipe(id, data) {
  return withTransaction(async (client) => {
    await client.query(
      `UPDATE products
       SET name = $1,
           category = $2,
           description = $3,
           price_cents = $4,
           cost_mode = $5,
           manual_cost_cents = $6,
           unit_cost_cents = $7,
           is_active = $8,
           updated_at = NOW()
       WHERE id = $9`,
      [
        data.name,
        data.category,
        data.description || null,
        data.priceCents,
        data.costMode,
        data.manualCostCents,
        data.unitCostCents,
        data.isActive,
        id,
      ],
    );

    if (data.replaceRecipe) {
      await client.query('DELETE FROM recipes WHERE product_id = $1', [id]);

      if (data.costMode === 'recipe' && data.recipeItems.length > 0) {
        for (const item of data.recipeItems) {
          await client.query(
            `INSERT INTO recipes (product_id, ingredient_id, quantity)
             VALUES ($1, $2, $3)`,
            [id, item.ingredientId, item.quantity],
          );
        }
      }
    }
  });
}