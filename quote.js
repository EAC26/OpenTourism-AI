// Integer cents for money, basis points for percentages and 1/10000 for FX.
(function (root) {
  'use strict';
  function invalid(field) {
    const error = new RangeError(field);
    error.field = field;
    throw error;
  }
  function decimal(input, digits, max, field) {
    const value = String(input).trim().replace(',', '.');
    if (!new RegExp('^[0-9]{1,9}(?:[.][0-9]{1,' + digits + '})?$').test(value)) invalid(field);
    const [whole, fraction = ''] = value.split('.');
    const scaled = BigInt(whole + fraction.padEnd(digits, '0'));
    if (scaled > max) invalid(field);
    return scaled;
  }
  const money = (input, field) => decimal(input, 2, 9999999999n, field);
  const percent = (input, field) => decimal(input, 2, 10000n, field);
  const round = (amount) => (amount + 5000n) / 10000n;

  function count(input, field) {
    if (!/^(0|[1-9][0-9]{0,2})$/.test(String(input))) invalid(field);
    return BigInt(input);
  }
  function convert(cents, rate) {
    const fx = decimal(rate, 4, 99999999n, 'rate');
    if (fx === 0n) invalid('rate');
    return round(cents * fx);
  }
  function shortfall(line, floor = '0') {
    const target = (line.total * percent(floor, 'floor') + 9999n) / 10000n;
    return target > line.balance ? target - line.balance : 0n;
  }
  function service(item) {
    percent(item.floor === undefined ? '0' : item.floor, 'floor');
    const adults = count(item.people, 'people');
    const children = count(item.children === undefined ? 0 : item.children, 'children');
    if (adults + children < 1n || adults + children > 999n) invalid('people');
    const part = (qty, key) => (qty ? qty * money(item[key], key) : 0n);
    const base = part(adults, 'price') + part(children, 'childPrice');
    const fees = part(adults, 'fee') + part(children, 'childFee');
    const discount = percent(item.discount, 'discount');
    if (item.cap !== undefined && item.cap !== '' && discount > percent(item.cap, 'cap'))
      invalid('overCap');
    const savings = round(base * discount);
    const total = base - savings + fees;
    if (!total) invalid(adults ? 'price' : 'childPrice');
    const payout = round(total * percent(item.commission, 'commission'));
    const balance = total - money(item.cost, 'cost') - payout;
    return { base, savings, fees, total, payout, balance };
  }
  // The exact margin test can flip at adjacent cent values after rounding.
  // Scan the permitted grid from the top, only on explicit request.
  function simulate(item) {
    const limit = percent(item.cap, 'cap');
    const { base, fees } = service({ ...item, discount: '0' });
    if (!base) return { status: 'feesOnly' };
    const floor = percent(item.floor === undefined ? '0' : item.floor, 'floor');
    const commission = percent(item.commission, 'commission');
    const cost = money(item.cost, 'cost');
    for (let bps = limit; bps >= 0n; bps--) {
      const savings = round(base * bps);
      const total = base - savings + fees;
      if (!total) continue;
      const balance = total - cost - round(total * commission);
      if (balance * 10000n >= total * floor) {
        // Never suggest a nominal discount that saves zero cents.
        return { status: 'ok', bps: savings ? bps : 0n, savings, total, balance };
      }
    }
    return { status: 'unviable' };
  }
  // Compatibility with v0.1 single-service clients.
  function calculate(item) {
    const line = service(item);
    return { ...line, converted: convert(line.total, item.rate) };
  }
  function itinerary(items, rate) {
    if (!Array.isArray(items) || !items.length || items.length > 20) invalid('items');
    const totals = { base: 0n, fees: 0n, savings: 0n, total: 0n, payout: 0n, balance: 0n };
    const lines = items.map((item, index) => {
      try {
        const line = service(item);
        for (const key of Object.keys(totals)) totals[key] += line[key];
        return line;
      } catch (error) {
        error.index = index;
        throw error;
      }
    });
    return { lines, ...totals, converted: convert(totals.total, rate) };
  }
  function format(cents, lang, currency) {
    const absolute = cents < 0n ? -cents : cents;
    return (
      (cents < 0n ? '−' : '') +
      currency +
      ' ' +
      (absolute / 100n).toLocaleString(lang) +
      (lang === 'pt-BR' ? ',' : '.') +
      String(absolute % 100n).padStart(2, '0')
    );
  }
  const api = { calculate, itinerary, format, shortfall, simulate };
  if (typeof module !== 'undefined') module.exports = api;
  else root.TourQuote = api;
})(globalThis);
