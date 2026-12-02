import { getExpenseCategoryLabel } from '../../../constants/expenseCategories.js';

// Prepares daily sales vs expenses rows with percentage bar widths for simple rendering
export function prepareSalesVsExpensesBars(series = []) {
  if (!series || series.length === 0) {
    return [];
  }

  let maxCents = 0;
  for (const item of series) {
    if (item.salesCents > maxCents) maxCents = item.salesCents;
    if (item.expenseCents > maxCents) maxCents = item.expenseCents;
  }

  const safeMax = maxCents > 0 ? maxCents : 1;

  return series.map((item) => ({
    day: item.day,
    salesCents: item.salesCents,
    expenseCents: item.expenseCents,
    salesWidthPercent: Math.round((item.salesCents / safeMax) * 100),
    expenseWidthPercent: Math.round((item.expenseCents / safeMax) * 100),
  }));
}

// Prepares category expense breakdown with percentage shares
export function prepareExpenseBreakdownRows(breakdown = []) {
  if (!breakdown || breakdown.length === 0) {
    return [];
  }

  let totalAllCents = 0;
  for (const row of breakdown) {
    totalAllCents += row.totalCents;
  }

  const safeTotal = totalAllCents > 0 ? totalAllCents : 1;

  return breakdown.map((row) => ({
    category: row.category,
    label: getExpenseCategoryLabel(row.category),
    totalCents: row.totalCents,
    sharePercent: Number(((row.totalCents / safeTotal) * 100).toFixed(1)),
  }));
}