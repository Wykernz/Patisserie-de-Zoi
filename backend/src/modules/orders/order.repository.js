import { query } from '../../config/database.js';

export async function findAll({ status, limit, offset }) {
  const conditions = [];
  const params = [];

  if (status) {
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countRes = await query(`SELECT COUNT(*)::int AS total FROM orders ${whereClause}`, params);
  const total = countRes.rows[0].total;

  params.push(limit, offset);
  const rowsRes = await query(
    `SELECT id, order_number, customer_id, customer_name, status, delivery_date,
            subtotal_cents, discount_cents, total_cents, total_cost_cents,
            inventory_deducted, delivered_at, created_at
     FROM orders
     ${whereClause}
     ORDER BY created_at DESC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );

  return { rows: rowsRes.rows, total };
}

export async function findById(id) {
  const orderRes = await query('SELECT * FROM orders WHERE id = $1', [id]);
  if (orderRes.rows.length === 0) {
    return null;
  }

  const itemsRes = await query(
    `SELECT id, order_id, product_id, product_name, quantity,
            unit_price_cents, unit_cost_cents, line_total_cents, line_cost_cents
     FROM order_items
     WHERE order_id = $1
     ORDER BY id ASC`,
    [id],
  );

  return {
    ...orderRes.rows[0],
    items: itemsRes.rows,
  };
}