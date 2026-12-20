const { test } = require('node:test');
const assert = require('node:assert/strict');
const Q = require('./quote');
const L = require('./ledger');
const tour = {
  people: '3',
  price: '80',
  fee: '5',
  commission: '8',
  floor: '20',
  cost: '150',
  cap: '20',
  discount: '10',
  rate: '1',
};
const line = (changes = {}) => Q.calculate({ ...tour, ...changes });
const run = (changes = {}) => Q.simulate({ ...tour, ...changes });
test('example meets target at 19.44%, misses at 19.45%', () => {
  assert.deepEqual(run(), {
    status: 'ok',
    bps: 1944n,
    savings: 4666n,
    total: 20834n,
    balance: 4167n,
  });
  assert.equal(Q.shortfall(line({ discount: '19.44' }), '20'), 0n);
  assert.equal(Q.shortfall(line({ discount: '19.45' }), '20'), 2n);
});
test('optional cap accepts comma decimals and does not assume authorization', () => {
  assert.equal(run({ cap: '7,25' }).bps, 725n);
  assert.equal(run({ cap: '0' }).bps, 0n);
  assert.throws(() => run({ cap: '' }), /cap/);
  assert.equal(line({ cap: '' }).total, 23100n);
  assert.throws(() => line({ cap: '0' }), /overCap/);
  assert.throws(() => line({ cap: '9,99' }), /overCap/);
  assert.equal(line({ cap: '10' }).total, 23100n);
  for (const cap of ['-1', '10.001', '100.01', 'abc', null])
    assert.throws(() => line({ cap }), /cap/);
});
test('impossible target and fees-only items yield no proposed change', () => {
  assert.equal(run({ cost: '999' }).status, 'unviable');
  assert.equal(run({ commission: '100' }).status, 'unviable');
  assert.equal(run({ price: '0' }).status, 'feesOnly');
});
test('free service is excluded, fees can remain, nominal savings not advertised', () => {
  const zero = { cap: '100', cost: '0', floor: '0', commission: '0' };
  assert.equal(run({ ...zero, fee: '0' }).bps, 9999n);
  assert.equal(run(zero).total, 1500n);
  assert.equal(run({ ...zero, people: '1', price: '0.01', cap: '20' }).bps, 0n);
});
test('child-only price and fees use the same commission basis as the invoice', () => {
  const x = {
    people: '0',
    children: '2',
    childPrice: '75',
    childFee: '10',
    cost: '60',
    commission: '10',
    cap: '15',
  };
  assert.deepEqual(run(x), {
    status: 'ok',
    bps: 1500n,
    savings: 2250n,
    total: 14750n,
    balance: 7275n,
  });
});
test('near rounding boundaries feasibility is not monotonic', () => {
  const x = {
    people: '1',
    price: '100',
    fee: '0',
    commission: '50',
    floor: '50',
    cost: '0',
    cap: '99.99',
  };
  assert.equal(run(x).bps, 9998n);
  for (const [discount, ok] of [
    ['99.97', false],
    ['99.98', true],
    ['99.99', false],
  ])
    assert.equal(Q.shortfall(line({ ...x, discount }), '50') === 0n, ok);
});
test('ledger migration preserves optional limits and rejects a conflicting backup', () => {
  const item = {
    ...tour,
    service: 'Lagoon',
    children: '0',
    childPrice: '',
    childFee: '0',
    date: '',
    time: '',
    reference: '',
  };
  const sale = {
    alias: 'Example',
    currency: 'USD',
    stage: 'sent',
    rate: '1',
    paid: '0',
    follow: '',
    items: [item],
  };
  const raw = L.encode([L.record(sale, 'example-01')]);
  assert.equal(L.decode(raw)[0].items[0].cap, '20');
  const copy = JSON.parse(raw);
  copy.records[0].items[0].cap = '8';
  assert.throws(() => L.decode(JSON.stringify(copy)), /overCap/);
  delete copy.records[0].items[0].cap;
  assert.equal(L.decode(JSON.stringify(copy))[0].items[0].cap, '');
});
test('compare with independent invoice enumeration for mixed parties and commission rates', () => {
  for (let k = 1; k <= 12; k++) {
    const x = {
      price: String(10 + k),
      people: String(k),
      children: '2',
      childPrice: '4.93',
      childFee: '1.07',
      fee: '0.85',
      cap: String(k * 4),
      commission: String(k * 3),
      floor: String(k * 2),
      cost: String(k * 6),
    };
    const result = run(x);
    let best;
    for (let i = 0; i <= k * 400; i++) {
      const y = line({ ...x, discount: (i / 100).toFixed(2) });
      if (y.balance * 100n >= BigInt(k * 2) * y.total)
        best = {
          status: 'ok',
          bps: y.savings ? BigInt(i) : 0n,
          savings: y.savings,
          total: y.total,
          balance: y.balance,
        };
    }
    assert.deepEqual(result, best || { status: 'unviable' });
  }
});
