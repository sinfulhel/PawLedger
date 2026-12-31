const roundMoney = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

function assertFinite(name, value) {
  if (!Number.isFinite(value)) throw new TypeError(`${name} must be a finite number`);
}

function assertPercent(name, value) {
  assertFinite(name, value);
  if (value < 0 || value > 100) throw new RangeError(`${name} must be between 0 and 100`);
}

/** Calculate a platform or marketplace fee and the amount left after it. */
export function payoutAfterFee(amount, feePercent) {
  assertFinite('amount', amount);
  assertPercent('feePercent', feePercent);
  const fee = roundMoney(amount * feePercent / 100);
  return { gross: roundMoney(amount), fee, net: roundMoney(amount - fee) };
}

/** Work backwards from the payout a creator wants to receive. */
export function priceForTargetPayout(targetNet, feePercent) {
  assertFinite('targetNet', targetNet);
  assertPercent('feePercent', feePercent);
  if (feePercent === 100) throw new RangeError('feePercent must be less than 100');
  return roundMoney(targetNet / (1 - feePercent / 100));
}

/** Total invoice lines, then apply an optional discount and tax percentage. */
export function invoiceTotal(lines, { discountPercent = 0, taxPercent = 0 } = {}) {
  if (!Array.isArray(lines)) throw new TypeError('lines must be an array');
  assertPercent('discountPercent', discountPercent);
  assertFinite('taxPercent', taxPercent);
  if (taxPercent < 0) throw new RangeError('taxPercent cannot be negative');
  const subtotal = roundMoney(lines.reduce((sum, line) => {
    assertFinite('quantity', line.quantity);
    assertFinite('unitPrice', line.unitPrice);
    return sum + line.quantity * line.unitPrice;
  }, 0));
  const discount = roundMoney(subtotal * discountPercent / 100);
  const taxable = roundMoney(subtotal - discount);
  const tax = roundMoney(taxable * taxPercent / 100);
  return { subtotal, discount, tax, total: roundMoney(taxable + tax) };
}

/** Split an amount by percentage shares. Shares must total 100. */
export function splitAmount(amount, shares) {
  assertFinite('amount', amount);
  const entries = Object.entries(shares);
  const totalPercent = entries.reduce((sum, [, percent]) => {
    assertPercent('share', percent);
    return sum + percent;
  }, 0);
  if (Math.abs(totalPercent - 100) > 0.000001) throw new RangeError('shares must total 100');
  let allocated = 0;
  return Object.fromEntries(entries.map(([name, percent], index) => {
    const value = index === entries.length - 1 ? roundMoney(amount - allocated) : roundMoney(amount * percent / 100);
    allocated = roundMoney(allocated + value);
    return [name, value];
  }));
}

/** Format Philippine pesos by default, or another ISO currency code. */
export function formatMoney(amount, currency = 'PHP', locale = 'en-PH') {
  assertFinite('amount', amount);
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
}
