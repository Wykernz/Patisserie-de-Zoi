import { query } from '../../config/database.js';

export async function findAll(search) {
  const params = [];
  let whereClause = '';

  if (search) {
    params.push(`%${search}%`);
    whereClause = `WHERE c.name ILIKE $1 OR c.phone ILIKE $1`;
  }

  const result = await query(
    `SELECT
       c.id,
       c.name,
       c.phone,
       c.email,
       c.address,
       c.notes,
       c.created_at,
       COUNT(o.id)::int AS order_count,
       COALESCE(SUM(o.total_cents), 0)::bigint AS total_spent_cents
     FROM customers c
     LEFT JOIN orders o
       ON o.customer_id = c.id AND o.status <> 'cancelled'
     ${whereClause}
     GROUP BY c.id
     ORDER BY c.name ASC`,
    params,
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    address: row.address,
    notes: row.notes,
    createdAt: row.created_at,
    orderCount: row.order_count,
    totalSpentCents: Number(row.total_spent_cents),
  }));
}

export async function findByIdWithOrders(id) {
  const customerRes = await query(
    `SELECT
       c.id,
       c.name,
       c.phone,
       c.email,
       c.address,
       c.notes,
       c.created_at,
       COUNT(o.id)::int AS order_count,
       COALESCE(SUM(o.total_cents), 0)::bigint AS total_spent_cents
     FROM customers c
     LEFT JOIN orders o
       ON o.customer_id = c.id AND o.status <> 'cancelled'
     WHERE c.id = $1
     GROUP BY c.id`,
    [id],
  );

  if (customerRes.rows.length === 0) {
    return null;
  }

  const ordersRes = await query(
    `SELECT id, order_number, status, total_cents, delivery_date, created_at
     FROM orders
     WHERE customer_id = $1
     ORDER BY created_at DESC`,
    [id],
  );

  const row = customerRes.rows[0];
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    address: row.address,
    notes: row.notes,
    createdAt: row.created_at,
    orderCount: row.order_count,
    totalSpentCents: Number(row.total_spent_cents),
    orders: ordersRes.rows,
  };
}

export async function create(data) {
  const result = await query(
    `INSERT INTO customers (name, phone, email, address, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, phone, email, address, notes, created_at`,
    [
      data.name,
      data.phone || null,
      data.email || null,
      data.address || null,
      data.notes || null,
    ],
  );

  const row = result.rows[0];
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    address: row.address,
    notes: row.notes,
    createdAt: row.created_at,
    orderCount: 0,
    totalSpentCents: 0,
  };
}