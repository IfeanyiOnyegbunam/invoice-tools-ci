// Tiny invoice helpers (fake business logic used for CI practice).

function calculateTotal(items, taxRate = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  return Math.round(subtotal * (1 + taxRate) * 100) / 100;
}

function formatInvoiceNumber(n) {
  return `INV-${String(n).padStart(5, '0')}`;
}

module.exports = { calculateTotal, formatInvoiceNumber };
