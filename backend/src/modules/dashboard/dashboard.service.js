import { calculateMarginPercent } from '../../shared/money.js';
import * as dashboardRepo from './dashboard.repository.js';

export function calculateProfitMetrics(totals) {
  const grossProfitCents = totals.totalSalesCents - totals.cogsCents;
  const netProfitCents = grossProfitCents - totals.operatingExpensesCents;
  const profitMarginPercent = calculateMarginPercent(
    totals.totalSalesCents,
    totals.cogsCents + totals.operatingExpensesCents,
  );

  return {
    orderCount: totals.orderCount,
    totalSalesCents: totals.totalSalesCents,
    cogsCents: totals.cogsCents,
    grossProfitCents,
    operatingExpensesCents: totals.operatingExpensesCents,
    netProfitCents,
    profitMarginPercent,
  };
}

export function mergeDailySeries(salesByDay, expensesByDay) {
  const byDayMap = new Map();

  for (const item of salesByDay) {
    byDayMap.set(item.day, {
      day: item.day,
      salesCents: item.salesCents,
      expenseCents: 0,
    });
  }

  for (const item of expensesByDay) {
    const existing = byDayMap.get(item.day) || {
      day: item.day,
      salesCents: 0,
      expenseCents: 0,
    };
    existing.expenseCents = item.expenseCents;
    byDayMap.set(item.day, existing);
  }

  const merged = Array.from(byDayMap.values());
  merged.sort((a, b) => a.day.localeCompare(b.day));
  return merged;
}

export async function getDashboardSummary(period) {
  const [totals, charts, topProducts, operational] = await Promise.all([
    dashboardRepo.getPeriodTotals(period),
    dashboardRepo.getChartsData(period),
    dashboardRepo.getTopProducts(period),
    dashboardRepo.getOperationalLists(),
  ]);

  const kpis = calculateProfitMetrics(totals);
  const salesVsExpenses = mergeDailySeries(charts.salesByDay, charts.expensesByDay);

  return {
    period,
    kpis,
    salesVsExpenses,
    expenseBreakdown: charts.expenseBreakdown,
    topProducts,
    lowStockItems: operational.lowStockItems,
    recentOrders: operational.recentOrders,
  };
}