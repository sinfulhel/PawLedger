import test from 'node:test';
import assert from 'node:assert/strict';
import { payoutAfterFee, priceForTargetPayout, invoiceTotal, splitAmount, formatMoney } from '../src/index.js';

test('payoutAfterFee separates fee and net', () => {
  assert.deepEqual(payoutAfterFee(1000, 10), { gross: 1000, fee: 100, net: 900 });
});

test('priceForTargetPayout works backwards', () => {
  assert.equal(priceForTargetPayout(900, 10), 1000);
});

test('invoiceTotal applies discount before tax', () => {
  assert.deepEqual(invoiceTotal([{ quantity: 2, unitPrice: 500 }], { discountPercent: 10, taxPercent: 12 }), { subtotal: 1000, discount: 100, tax: 108, total: 1008 });
});

test('splitAmount keeps every centavo accounted for', () => {
  assert.deepEqual(splitAmount(100, { appFund: 70, creator: 30 }), { appFund: 70, creator: 30 });
});

test('formatMoney formats pesos', () => {
  assert.match(formatMoney(1234.5), /1,234\.50/);
});
