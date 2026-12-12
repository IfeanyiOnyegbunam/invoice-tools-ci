const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal, formatInvoiceNumber } = require('../src/invoice');

test('calculateTotal adds up line items', () => {
  const items = [
    { quantity: 2, unitPrice: 10 },
    { quantity: 1, unitPrice: 5.5 },
  ];
  assert.strictEqual(calculateTotal(items), 25.5);
});

test('calculateTotal applies tax', () => {
  assert.strictEqual(calculateTotal([{ quantity: 1, unitPrice: 100 }], 0.075), 107.5);
});

test('formatInvoiceNumber pads to five digits', () => {
  assert.strictEqual(formatInvoiceNumber(42), 'INV-00042');
});
