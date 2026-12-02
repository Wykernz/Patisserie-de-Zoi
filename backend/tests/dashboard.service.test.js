import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateProfitMetrics,
  mergeDailySeries,
} from '../src/modules/dashboard/dashboard.service.js';

test('calculateProfitMetrics computes gross profit, net profit, and margin accurately', () => {
  const metrics = calculateProfitMetrics({
    orderCount: 10,
    totalSalesCents: 100000, // ₱1,000.00
    cogsCents: 40000, // ₱400.00
    operatingExpensesCents: 15000, // ₱150.00
  });

  assert.equal(metrics.grossProfitCents, 60000);
  assert.equal(metrics.netProfitCents, 45000);
  assert.equal(metrics.profitMarginPercent, 45);
});

test('mergeDailySeries combines sales and expenses by date sorted ascending', () => {
  const merged = mergeDailySeries(
    [{ day: '2026-11-22', salesCents: 50000 }],
    [
      { day: '2026-11-21', expenseCents: 12000 },
      { day: '2026-11-22', expenseCents: 8000 },
    ],
  );

  assert.deepEqual(merged, [
    { day: '2026-11-21', salesCents: 0, expenseCents: 12000 },
    { day: '2026-11-22', salesCents: 50000, expenseCents: 8000 },
  ]);
});