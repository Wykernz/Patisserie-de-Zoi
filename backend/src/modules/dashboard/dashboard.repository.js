import { query } from '../../config/database.js';

function getDaysFilter(period) {
  if (period === '7d') return 7;
  if (period === '30d') return 30;
  if (period === '90d') return 90;
  return null; // 'all'
}

// Query 1: Sales, COGS, and Operating Expenses totals
export async function getPeriodTotals(period) {
  const days = getDaysFilter(period);

  const orderWhere =
    days !== null
      ? `WHERE status <> 'cancelled' AND created_at >= NOW() - ($1 * INTERVAL '1 day')`
      : `WHERE status <> 'cancelled'`;

  const expenseWhere =
    days !== null ? `WHERE expense_date >= CURRENT_DATE - ($1 * INTERVAL '1 day')` : '';

  const params = days !== null ? [days] : [];

  const ordersRes = await query(
    `SELECT
       COUNT(*)::int AS order_count,
       COALESCE(SUM(total_cents), 0)::bigint AS total_sales_cents,
       COALESCE(SUM(total_cost_cents), 0)::bigint AS cogs_cents
     FROM orders
     ${orderWhere}`,
    params,
  );

  const expensesRes = await query(
    `SELECT
       COALESCE(SUM(amount_cents), 0)::bigint AS operating_expenses_cents
     FROM expenses
     ${expenseWhere}`,
    params,
  );

  return {
    orderCount: ordersRes.rows[0].order_count,
    totalSalesCents: Number(ordersRes.rows[0].total_sales_cents),
    cogsCents: Number(ordersRes.rows[0].cogs_cents),
    operatingExpensesCents: Number(expensesRes.rows[0].operating_expenses_cents),
  };
}

// Query 2: Daily sales vs expenses + expense breakdown by category
export async function getChartsData(period) {
  const days = getDaysFilter(period);
  const params = days !== null ? [days] : [];

  const orderDateFilter =
    days !== null
      ? `WHERE status <> 'cancelled' AND created_at >= NOW() - ($1 * INTERVAL '1 day')`
      : `WHERE status <> 'cancelled'`;

  const expenseDateFilter =
    days !== null ? `WHERE expense_date >= CURRENT_DATE - ($1 * INTERVAL '1 day')` : '';

  const salesByDayRes = await query(
    `SELECT
       TO_CHAR(created_at::date, 'YYYY-MM-DD') AS day,
       COALESCE(SUM(total_cents), 0)::bigint AS sales_cents
     FROM orders
     ${orderDateFilter}
     GROUP BY created_at::date
     ORDER BY day ASC`,
    params,
  );

  const expensesByDayRes = await query(
    `SELECT
       TO_CHAR(expense_date, 'YYYY-MM-DD') AS day,
       COALESCE(SUM(amount_cents), 0)::bigint AS expense_cents
     FROM expenses
     ${expenseDateFilter}
     GROUP BY expense_date
     ORDER BY day ASC`,
    params,
  );

  const expenseCategoryRes = await query(
    `SELECT
       category,
       COALESCE(SUM(amount_cents), 0)::bigint AS total_cents
     FROM expenses
     ${expenseDateFilter}
     GROUP BY category
     ORDER BY total_cents DESC`,
    params,
  );

  return {
    salesByDay: salesByDayRes.rows.map((r) => ({
      day: r.day,
      salesCents: Number(r.sales_cents),
    })),
    expensesByDay: expensesByDayRes.rows.map((r) => ({
      day: r.day,
      expenseCents: Number(r.expense_cents),
    })),
    expenseBreakdown: expenseCategoryRes.rows.map((r) => ({
      category: r.category,
      totalCents: Number(r.total_cents),
    })),
  };
}

// Query 3: Top selling products
export async function getTopProducts(period) {
  const days = getDaysFilter(period);
  const params = days !== null ? [days] : [];

  const dateFilter =
    days !== null
      ? `WHERE o.status <> 'cancelled' AND o.created_at >= NOW() - ($1 * INTERVAL '1 day')`
      : `WHERE o.status <> 'cancelled'`;

  const result = await query(
    `SELECT
       oi.product_id,
       oi.product_name,
       SUM(oi.quantity)::int AS units_sold,
       SUM(oi.line_total_cents)::bigint AS revenue_cents
     FROM order_items oi
     JOIN orders o ON o.id = oi.order_id
     ${dateFilter}
     GROUP BY oi.product_id, oi.product_name
     ORDER BY revenue_cents DESC
     LIMIT 5`,
    params,
  );

  return result.rows.map((row) => ({
    productId: row.product_id,
    productName: row.product_name,
    unitsSold: row.units_sold,
    revenueCents: Number(row.revenue_cents),
  }));
}

// Query 4: Low stock ingredients & recent orders
export async function getOperationalLists() {
  const lowStockRes = await query(
    `SELECT id, name, unit, stock_qty, reorder_level
     FROM ingredients
     WHERE stock_qty <= reorder_level
     ORDER BY (stock_qty - reorder_level) ASC
     LIMIT 8`,
  );

  const recentOrdersRes = await query(
    `SELECT id, order_number, customer_name, status, total_cents, delivery_date, created_at
     FROM orders
     ORDER BY created_at DESC
     LIMIT 6`,
  );

  return {
    lowStockItems: lowStockRes.rows.map((row) => ({
      id: row.id,
      name: row.name,
      unit: row.unit,
      stockQty: Number(row.stock_qty),
      reorderLevel: Number(row.reorder_level),
    })),
    recentOrders: recentOrdersRes.rows,
  };
}