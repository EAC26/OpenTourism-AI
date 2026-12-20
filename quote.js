// Money is stored in cents. Rates and percentages are integers scaled as below.
(function (root) {
  'use strict';

  function decimal(input, digits, max) {
    const value = String(input).trim().replace(',', '.');
    const pattern = new RegExp('^[0-9]{1,9}(?:[.][0-9]{1,' + digits + '})?$');
    if (!pattern.test(value)) throw new RangeError('Invalid decimal');
    const [whole, fraction = ''] = value.split('.');
    const scaled = BigInt(whole + fraction.padEnd(digits, '0'));
    if (scaled > max) throw new RangeError('Above limit');
    return scaled;
  }

  function money(value) {
    return decimal(value, 2, 9999999999n);
  }

  // For non-negative values only. Round half up once at each line boundary.
  function round(numerator, denominator) {
    return (numerator + denominator / 2n) / denominator;
  }

  function calculate({ people, price, fee, discount, cost, commission, rate }) {
    if (!/^[1-9][0-9]{0,2}$/.test(String(people))) throw new RangeError('Party size');
    const count = BigInt(people);
    const base = money(price) * count;
    const fees = money(fee) * count;
    const savings = round(base * decimal(discount, 2, 10000n), 10000n);
    const total = base - savings + fees;
    const payout = round(total * decimal(commission, 2, 10000n), 10000n);
    const fx = decimal(rate, 4, 99999999n);
    if (fx === 0n || total === 0n) throw new RangeError('Zero rate or total');
    // cost is the entire group's expense, including any fees paid to third parties.
    const balance = total - money(cost) - payout;
    return { base, savings, fees, total, payout, balance, converted: round(total * fx, 10000n) };
  }

  function format(cents, lang, currency) {
    const absolute = cents < 0n ? -cents : cents;
    const separator = lang === 'pt-BR' ? ',' : '.';
    return (
      (cents < 0n ? '−' : '') +
      currency +
      ' ' +
      (absolute / 100n).toLocaleString(lang) +
      separator +
      String(absolute % 100n).padStart(2, '0')
    );
  }

  const api = { calculate, format };
  if (typeof module !== 'undefined') module.exports = api;
  else root.TourQuote = api;
})(globalThis);
