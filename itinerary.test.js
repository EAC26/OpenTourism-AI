const { test } = require('node:test');
const assert = require('node:assert/strict');
const { itinerary, calculate } = require('./quote');
const family = {
  people: 2,
  children: 1,
  price: '80',
  childPrice: '40',
  fee: '5',
  childFee: '2',
  discount: '10',
  commission: '8',
  cost: '140',
  rate: '5.25',
};
const familyQuote = (change) => itinerary([{ ...family, ...change }], '5.25');
test('adults and children have distinct prices and fees', () => {
  const q = familyQuote({});
  assert.deepEqual(q.lines[0], {
    base: 20000n,
    fees: 1200n,
    savings: 2000n,
    total: 19200n,
    payout: 1536n,
    balance: 3664n,
  });
  assert.equal(q.converted, 100800n);
});
test('a free child can still have a separately charged fee', () =>
  assert.equal(familyQuote({ childPrice: 0 }).total, 15600n));
test('child-only service ignores unused adult fields', () =>
  assert.equal(familyQuote({ people: 0, price: '', fee: '' }).total, 3800n));
test('no charge for inactive categories', () =>
  assert.equal(familyQuote({ children: 0, childPrice: '', childFee: '' }).fees, 1000n));
test('independent commission, fee and discount per service', () => {
  const q = itinerary([family, { ...family, discount: 0, commission: 0, cost: 200 }], 1);
  assert.equal(q.total, 40400n);
  assert.equal(q.payout, 1536n);
  assert.equal(q.balance, 4864n);
});
test('round percent per service but FX once on the whole quote', () => {
  const tiny = {
    ...family,
    people: 1,
    children: 0,
    price: '0.01',
    fee: 0,
    commission: 50,
    discount: 0,
    cost: 0,
  };
  const q = itinerary([tiny, tiny], '0.50');
  assert.equal(q.converted, 1n);
  assert.equal(q.payout, 2n);
});
test('pinpoints invalid service and field', () => {
  assert.throws(() => itinerary([family, { ...family, childFee: -1 }], 1), {
    index: 1,
    field: 'childFee',
  });
});
for (const changes of [
  { people: 0, children: 0 },
  { people: 998, children: 2 },
  { children: -1 },
  { children: '2.5' },
  { childPrice: '' },
  { childPrice: '4.345' },
  { childFee: undefined },
])
  test('reject ' + JSON.stringify(changes), () =>
    assert.throws(() => familyQuote(changes), RangeError),
  );
test('invalid FX invalidates the entire quote', () =>
  assert.throws(() => itinerary([family], 0), { field: 'rate' }));
test('size limits and boundary', () => {
  assert.throws(() => itinerary([], 1));
  assert.throws(() => itinerary(Array(21).fill(family), 1));
  assert.equal(itinerary(Array(20).fill(family), 1).total, 384000n);
});
test('single item and aggregate agree for mixed parties', () => {
  for (let people = 1; people < 25; people++)
    for (let children = 0; children < 12; children++) {
      const data = { ...family, people, children, price: '10.99', commission: '7.25' };
      const { lines, ...q } = itinerary([data], data.rate);
      assert.deepEqual(q, calculate(data));
      assert.equal(q.balance + q.payout + 14000n, q.total);
    }
});
const { classify } = require('./matcher');
for (const generic of ['How much for a trip?', 'Qual o hotel?', 'Quero água', 'I love swimming']) {
  test('no automatic tour for ' + generic, () => assert.equal(classify(generic), null));
}
