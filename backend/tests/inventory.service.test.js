import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeTotalStockValueCents,
  normalizeSignedQuantity,
} from '../src/modules/inventory/inventory.service.js';

test('normalizeSignedQuantity enforces positive restock and negative wastage', () => {
  assert.equal(normalizeSignedQuantity('restock', -500), 500);
  assert.equal(normalizeSignedQuantity('wastage', 250), -250);
  assert.equal(normalizeSignedQuantity('adjustment', -30), -30);
});

test('computeTotalStockValueCents sums stock quantity times unit cost', () => {
  const total = computeTotalStockValueCents([
    { stockQty: 1000, costPerUnitCents: 6.5 }, // 6500
    { stockQty: 10, costPerUnitCents: 950 }, // 9500
  ]);

  assert.equal(total, 16000);
});