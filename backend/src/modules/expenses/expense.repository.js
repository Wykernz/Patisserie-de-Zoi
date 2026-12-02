import { query } from '../../config/database.js';

export async function findAll({ category, from, to }) {
  const conditions = [];
  const params = [];

  if (category) {
    params.push(category);
    conditions.push(`category = $${params.length}`);
  }

  if (from) {
    params.push(from);
    conditions.push(`expense_date >= $${params.length}`);
  }

  if (to) {
    params.push(to);
    conditions.push(`expense_date <= $${params.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const result = await query(
    `SELECT id, category, description, amount_cents,
            TO_CHAR(expense_date, 'YYYY-MM-DD') AS expense_date,
            notes, created_at
     FROM expenses
     ${whereClause}
     ORDER BY expense_date DESC, id DESC`,
    params,
  );

  return result.rows;
}

export async function create(data) {
  const result = await query(
    `INSERT INTO expenses (category, description, amount_cents, expense_date, notes, created_by)
     VALUES ($1, $2, $3, COALESCE($4::date, CURRENT_DATE), $5, $6)
     RETURNING id, category, description, amount_cents,
               TO_CHAR(expense_date, 'YYYY-MM-DD') AS expense_date,
               notes, created_at`,
    [
      data.category,
      data.description,
      data.amountCents,
      data.expenseDate || null,
      data.notes || null,
      data.createdBy || null,
    ],
  );

  return result.rows[0];
}

export async function removeById(id) {
  const result = await query('DELETE FROM expenses WHERE id = $1 RETURNING id', [id]);
  return result.rows.length > 0;
}