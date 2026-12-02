import assert from 'node:assert/strict';
import test from 'node:test';
import { isValidStatusTransition } from '../src/modules/orders/order.service.js';

test('isValidStatusTransition enforces the bakery order workflow', () => {
  assert.equal(isValidStatusTransition('pending', 'confirmed'), true);
  assert.equal(isValidStatusTransition('ready', 'delivered'), true);
  assert.equal(isValidStatusTransition('pending', 'delivered'), false);
  assert.equal(isValidStatusTransition('delivered', 'cancelled'), false);
  assert.equal(isValidStatusTransition('cancelled', 'confirmed'), false);
});