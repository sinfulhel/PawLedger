# PawLedger

Small, dependency-free money helpers for independent creators, freelancers, and tiny online shops.

PawLedger began as the calculation layer behind PawDesk, a creator-tools project by Sinfulhel Studio. It is published separately so other builders can reuse the boring-but-important parts: platform fees, target payouts, invoice totals, percentage splits, and peso formatting.

## Install

```sh
npm install pawledger
```

> The package is not published to npm yet. Until then, clone this repository or copy `src/index.js` into your project under the MIT license.

## Usage

```js
import {
  payoutAfterFee,
  priceForTargetPayout,
  invoiceTotal,
  splitAmount,
  formatMoney,
} from 'pawledger';

payoutAfterFee(1000, 10);
// { gross: 1000, fee: 100, net: 900 }

priceForTargetPayout(900, 10);
// 1000

invoiceTotal(
  [{ quantity: 2, unitPrice: 500 }],
  { discountPercent: 10, taxPercent: 12 }
);
// { subtotal: 1000, discount: 100, tax: 108, total: 1008 }

splitAmount(100, { appFund: 70, creator: 30 });
// { appFund: 70, creator: 30 }

formatMoney(1234.5);
// "₱1,234.50" in an en-PH runtime
```

## API

- `payoutAfterFee(amount, feePercent)`
- `priceForTargetPayout(targetNet, feePercent)`
- `invoiceTotal(lines, { discountPercent, taxPercent })`
- `splitAmount(amount, shares)` — shares must total 100
- `formatMoney(amount, currency = 'PHP', locale = 'en-PH')`

Amounts are rounded to two decimal places. PawLedger is a calculator, not tax or legal advice; always confirm current platform fees and tax rules.

## Development

```sh
npm test
```

Node.js 18 or newer. No runtime dependencies.

## Contributing

Issues and pull requests are welcome, especially examples from real creator workflows, additional currencies, and edge cases around rounding. Please add a test for every behavior change.

## License

MIT © sinfulhel
