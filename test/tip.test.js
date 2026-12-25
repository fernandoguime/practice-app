import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateTip, splitBill, formatCurrency } from '../src/tip.js';

test('calculateTip returns the right tip', () => {
  assert.equal(calculateTip(100, 15), 16);
  assert.equal(calculateTip(42.5, 20), 8.5);
});

test('calculateTip rounds to cents', () => {
  assert.equal(calculateTip(10.01, 15), 1.5);
});

test('calculateTip rejects negative input', () => {
  assert.throws(() => calculateTip(-1, 10), RangeError);
});

test('splitBill divides evenly', () => {
  assert.equal(splitBill(90, 3), 30);
});

test('splitBill rejects zero people', () => {
  assert.throws(() => splitBill(50, 0), RangeError);
});

test('formatCurrency shows two decimals', () => {
  assert.equal(formatCurrency(12.5), '$12.50');
});
test('calculateTip rejects tips above 100%', () => {
  assert.throws(() => calculateTip(50, 500), RangeError);
});
