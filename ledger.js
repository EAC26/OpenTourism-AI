// The accounting layer has no browser dependencies. Totals always come from the quote engine.
(function (root) {
  'use strict';
  const prices = typeof module !== 'undefined' ? require('./quote') : root.TourQuote;
  const stages = ['draft', 'sent', 'confirmed', 'cancelled'];
  const keys = [
    'service',
    'people',
    'price',
    'children',
    'childPrice',
    'childFee',
    'fee',
    'discount',
    'commission',
    'cost',
    'date',
    'reference',
    'time',
  ];
  function check(test, code = 'invalidFile') {
    if (!test) throw new RangeError(code);
  }
  function text(s, n) {
    check(typeof s === 'string' && s.length <= n && !/[\u0000-\u001f\u007f]/.test(s));
    return s.trim();
  }
  function date(s) {
    if (s === '') return '';
    check(typeof s === 'string' && /^[1-9]\d{3}-\d\d-\d\d$/.test(s), 'badDate');
    const d = new Date(s + 'T12:00:00Z');
    check(!isNaN(d) && d.toISOString().startsWith(s), 'badDate');
    return s;
  }
  function cents(s) {
    check(typeof s === 'string' && /^\d{1,14}([.,]\d{1,2})?$/.test(s), 'badPaid');
    const [whole, part = ''] = s.replace(',', '.').split('.');
    return BigInt(whole) * 100n + BigInt(part.padEnd(2, '0'));
  }
  function normalized(data) {
    const seller = text(data.seller === undefined ? '' : data.seller, 16);
    check(/^[a-zA-Z0-9_-]*$/.test(seller), 'badSeller');
    const alias = text(data.alias, 48);
    check(alias, 'needAlias');
    const { stage, currency } = data;
    check(stages.includes(stage) && ['USD', 'MXN', 'BRL'].includes(currency));
    const rate = text(data.rate, 16);
    check(currency !== 'USD' || rate === '1');
    const follow = date(data.follow);
    check(Array.isArray(data.items) && data.items.length >= 1 && data.items.length <= 20);
    const items = data.items.map((item) => {
      const row = {
        cap: text(item.cap === undefined ? '' : item.cap, 16),
        floor: text(item.floor === undefined ? '0' : item.floor, 16),
      };
      for (const k of keys)
        row[k] = text(item[k], k === 'service' ? 80 : k === 'reference' ? 60 : 16);
      check(row.service, 'badQuote');
      date(row.date);
      check(!row.time || /^([01]\d|2[0-3]):[0-5]\d$/.test(row.time), 'badDate');
      if (stage === 'confirmed') check(row.date && row.reference, 'needRef');
      return row;
    });
    const q = prices.itinerary(items, rate);
    const paid = text(data.paid, 17);
    const amount = cents(paid);
    check(amount <= q.total, 'overpaid');
    check(!amount || stage === 'confirmed' || stage === 'cancelled', 'badStage');
    return { alias, seller: seller.toUpperCase(), stage, currency, rate, follow, paid, items };
  }
  function inspect(r) {
    const q = prices.itinerary(r.items, r.rate);
    const received = cents(r.paid);
    return { total: q.total, remaining: q.total - received, received, net: q.balance };
  }
  function due(r, today) {
    return r.stage !== 'cancelled' && !!r.follow && r.follow <= today;
  }
  function metrics(records, today) {
    const m = { open: 0n, sold: 0n, received: 0n, remaining: 0n, net: 0n, review: 0n, due: 0 };
    for (const r of records) {
      const z = inspect(r);
      if (due(r, today)) m.due++;
      if (r.stage === 'cancelled') {
        m.review += z.received;
        continue;
      }
      if (r.stage === 'confirmed') {
        m.sold += z.total;
        m.received += z.received;
        m.remaining += z.remaining;
        m.net += z.net;
      } else if (r.stage === 'sent') m.open += z.total;
    }
    return m;
  }
  function stamp(n) {
    check(Number.isSafeInteger(n) && n > 0 && n <= 8640000000000000);
    return n;
  }
  function record(data, id, history = [], at = Date.now()) {
    const row = normalized(data);
    check(typeof id === 'string' && /^[a-z0-9-]{8,64}$/i.test(id));
    const state = {
      at: stamp(at),
      stage: row.stage,
      paid: row.paid,
      total: String(inspect(row).total),
    };
    return { ...row, id, history: [...history.slice(-19), state] };
  }
  function decode(raw) {
    check(typeof raw === 'string' && raw.length < 4000000);
    const data = JSON.parse(raw);
    check(
      data?.schema === 'opentourism/1' &&
        Array.isArray(data.records) &&
        data.records.length <= 1000,
    );
    const ids = new Set();
    return data.records.map((r) => {
      check(!ids.has(r.id));
      ids.add(r.id);
      check(Array.isArray(r.history) && r.history.length && r.history.length <= 20);
      const history = r.history.map((h) => {
        check(
          stages.includes(h.stage) && typeof h.total === 'string' && /^\d{1,16}$/.test(h.total),
        );
        check(cents(h.paid) <= BigInt(h.total));
        return { at: stamp(h.at), stage: h.stage, total: h.total, paid: h.paid };
      });
      const last = history.pop();
      const row = record(r, r.id, history, last.at);
      check(
        row.stage === last.stage &&
          row.paid === last.paid &&
          row.history.at(-1).total === last.total,
      );
      return row;
    });
  }
  function encode(records) {
    return JSON.stringify({ schema: 'opentourism/1', records });
  }
  function merge(current, incoming) {
    const ids = new Set(current.map((r) => r.id));
    return [...current, ...incoming.filter((r) => !ids.has(r.id))];
  }
  function persist(store, key, oldRaw, records) {
    const raw = encode(records);
    decode(raw);
    check(store.getItem(key) === oldRaw, 'stale');
    store.setItem(key, raw);
    return raw;
  }
  function below(r) {
    return prices
      .itinerary(r.items, r.rate)
      .lines.some((line, i) => prices.shortfall(line, r.items[i].floor) > 0n);
  }
  function team(records) {
    const groups = new Map();
    for (const r of records) {
      if (!['sent', 'confirmed'].includes(r.stage)) continue;
      const seller = r.seller || '';
      if (!groups.has(seller))
        groups.set(seller, {
          seller,
          active: 0,
          won: 0,
          sold: 0n,
          net: 0n,
          settled: 0n,
          pending: 0n,
        });
      const row = groups.get(seller);
      row.active++;
      if (r.stage === 'sent') continue;
      const q = prices.itinerary(r.items, r.rate);
      row.won++;
      row.sold += q.total;
      row.net += q.balance;
      row[cents(r.paid) === q.total ? 'settled' : 'pending'] += q.payout;
    }
    return [...groups.values()].sort((a, b) => a.seller.localeCompare(b.seller));
  }
  const api = {
    team,
    below,
    normalized,
    inspect,
    metrics,
    record,
    decode,
    encode,
    merge,
    persist,
    due,
    stages,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Ledger = api;
})(globalThis);
