import { AppError } from '../../shared/AppError.js';

// Deducts recipe ingredients from inventory when an order is delivered
export async function deductInventoryForOrder(client, orderId, userId) {
  // 1. Find all recipe ingredient amounts needed across all items in this order
  const usageRes = await client.query(
    `SELECT
       r.ingredient_id,
       i.name AS ingredient_name,
       i.unit,
       SUM(r.quantity * oi.quantity) AS total_required
     FROM order_items oi
     JOIN recipes r ON r.product_id = oi.product_id
     JOIN ingredients i ON i.id = r.ingredient_id
     WHERE oi.order_id = $1
     GROUP BY r.ingredient_id, i.name, i.unit`,
    [orderId],
  );

  // If none of the ordered products use recipes, nothing needs to be deducted
  if (usageRes.rows.length === 0) {
    return;
  }

  for (const row of usageRes.rows) {
    const requiredQty = Number(row.total_required);

    // 2. Lock ingredient row so concurrent requests cannot cause negative stock
    const ingRes = await client.query(
      'SELECT id, name, stock_qty FROM ingredients WHERE id = $1 FOR UPDATE',
      [row.ingredient_id],
    );

    const currentStock = Number(ingRes.rows[0].stock_qty);

    if (currentStock < requiredQty) {
      throw new AppError(
        `Not enough ${row.ingredient_name} in stock (need ${requiredQty}${row.unit}, have ${currentStock}${row.unit}).`,
        400,
        'INSUFFICIENT_STOCK',
      );
    }

    const newStock = Number((currentStock - requiredQty).toFixed(2));

    // 3. Deduct stock and record an inventory movement entry
    await client.query(
      'UPDATE ingredients SET stock_qty = $1, updated_at = NOW() WHERE id = $2',
      [newStock, row.ingredient_id],
    );

    await client.query(
      `INSERT INTO inventory_movements
         (ingredient_id, movement_type, quantity_change, stock_after, reference_order_id, reason, created_by)
       VALUES ($1, 'order_deduction', $2, $3, $4, $5, $6)`,
      [
        row.ingredient_id,
        -requiredQty,
        newStock,
        orderId,
        `Auto-deducted on delivery of Order #${orderId}`,
        userId || null,
      ],
    );
  }
}