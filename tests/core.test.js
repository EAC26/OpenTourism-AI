const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculate, format } = require('../quote');
const { classify } = require('../matcher');

const sample = {
  people: '3',
  price: '80',
  fee: '5',
  discount: '10',
  cost: '150',
  commission: '8',
  rate: '5,2500',
};
const run = (changes) => calculate({ ...sample, ...changes });

test('discount excludes fees and payout uses the final total', () => {
  assert.deepEqual(run(), {
    base: 24000n,
    fees: 1500n,
    savings: 2400n,
    total: 23100n,
    payout: 1848n,
    balance: 6252n,
    converted: 121275n,
  });
});
test('half cents round up at line boundaries', () => {
  const q = run({
    people: '1',
    price: '0.03',
    fee: '0.02',
    discount: '50',
    commission: '50',
    rate: '0.5',
  });
  assert.equal(q.savings, 2n);
  assert.equal(q.payout, 2n);
  assert.equal(q.converted, 2n);
});
test('unprofitable quotes remain visible', () => assert.equal(run({ cost: 300 }).balance, -8748n));
test('full discount leaves fees', () => assert.equal(run({ discount: 100 }).total, 1500n));
test('formats cents without floating point', () => {
  assert.equal(format(-100105n, 'pt-BR', 'BRL'), '−BRL 1.001,05');
  assert.equal(format(7n, 'es-MX', 'MXN'), 'MXN 0.07');
});
for (const [field, bad] of Object.entries({
  people: ['0', '1.5', '-1', '1000'],
  price: ['1e2', '-5', '0.001', '', '1,234.56'],
  rate: [0, '1.23456', '-1'],
  fee: [-1],
  discount: [101],
  commission: ['100.01'],
  cost: ['NaN'],
})) {
  test('rejects invalid ' + field, () => {
    for (const value of bad) assert.throws(() => run({ [field]: value }), RangeError);
  });
}
test('zero total is invalid', () => assert.throws(() => run({ fee: 0, discount: 100 })));
test('large conversions retain precision', () => {
  const q = run({ people: 999, price: '99999999.99', fee: 0, rate: '9999.9999', discount: 0 });
  assert.equal(q.converted, (999n * 9999999999n * 99999999n + 5000n) / 10000n);
});
test('line items reconcile across a range of group sizes and rates', () => {
  for (let people = 1; people <= 100; people++) {
    for (let discount = 0; discount <= 100; discount += 5) {
      const q = run({ people, discount, price: '79.93', commission: '3.75' });
      assert.equal(q.base + q.fees - q.savings, q.total);
      assert.equal(q.balance + q.payout + 15000n, q.total);
      assert.ok(q.total >= q.fees);
    }
  }
});
for (const [message, label] of [
  ['Quero visitar as RUÍNAS', 'ruins'],
  ['me interesa un catamarán', 'sail'],
  ['Airport transfer please', 'ride'],
  ['passeio de cenotes', 'cave'],
  ['can you help?', null],
  ['cenote transfer', null],
  ['', null],
])
  test('classifies or abstains for ' + JSON.stringify(message), () =>
    assert.equal(classify(message), label),
  );
