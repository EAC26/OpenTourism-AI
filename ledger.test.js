const { test } = require('node:test');
const assert = require('node:assert/strict');
const L = require('./ledger');
const item = {
  service: 'Example',
  people: '2',
  children: '1',
  price: '80',
  childPrice: '40',
  fee: '5',
  childFee: '2',
  discount: '10',
  cost: '140',
  commission: '8',
  date: '2027-01-10',
  reference: 'REF-A',
  time: '09:45',
};
const base = {
  alias: 'Group 1',
  stage: 'confirmed',
  currency: 'BRL',
  rate: '5.25',
  paid: '100,50',
  follow: '2027-01-08',
  items: [item],
};
const make = (changes = {}, id = 'record-a') => L.record({ ...base, ...changes }, id);
test('cancellation funds are separate and draft totals are excluded', () => {
  const list = [
    make(),
    make({ stage: 'cancelled' }),
    make({ stage: 'draft', paid: '0' }),
    make({ stage: 'sent', paid: '0' }),
  ];
  assert.deepEqual(L.metrics(list, '2027-01-08'), {
    sold: 19200n,
    received: 10050n,
    remaining: 9150n,
    open: 19200n,
    net: 3664n,
    review: 10050n,
    due: 3,
  });
});
test('due includes today and excludes absent or future dates', () => {
  assert.equal(
    L.metrics([make(), make({ follow: '' }), make({ follow: '2027-01-09' })], '2027-01-08').due,
    1,
  );
});
test('totals stay exact after a partial payment of one cent', () =>
  assert.equal(L.inspect(make({ paid: '0.01' })).remaining, 19199n));
test('full payment leaves zero', () =>
  assert.equal(L.inspect(make({ paid: '192' })).remaining, 0n));
for (const [err, changes] of [
  ['badPaid', { paid: '-1' }],
  ['badPaid', { paid: '1.005' }],
  ['badPaid', { paid: '' }],
  ['overpaid', { paid: '192.01' }],
  ['badStage', { stage: 'sent' }],
  ['needRef', { items: [item, { ...item, reference: ' ' }] }],
  ['needRef', { items: [{ ...item, date: '' }] }],
  ['badDate', { follow: '2027-02-29' }],
  ['badDate', { items: [{ ...item, time: '24:00' }] }],
  ['needAlias', { alias: '   ' }],
])
  test('reject ' + err + ' ' + JSON.stringify(changes).slice(0, 40), () =>
    assert.throws(() => make(changes), { message: err }),
  );
test('record allowlist drops raw inquiries and unrecognized fields', () => {
  const r = make({ password: 'private', items: [{ ...item, request: 'private' }] });
  assert.ok(!L.encode([r]).includes('private'));
  assert.deepEqual(L.decode(L.encode([r])), [r]);
});
test('validate backups before restoring', () => {
  const r = make();
  r.history[0].total = '29999';
  for (const raw of [
    L.encode([r]),
    L.encode([make(), make()]),
    '{}',
    'x',
    '{"schema":"opentourism/1","records":[null]}',
  ])
    assert.throws(() => L.decode(raw));
});
test('restoring never replaces an existing id', () => {
  const records = L.merge([make()], [make({ alias: 'changed' }), make({}, 'record-b')]);
  assert.equal(records.length, 2);
  assert.equal(records[0].alias, 'Group 1');
});
test('last 20 save events only', () => {
  let r = make();
  for (let i = 0; i < 25; i++) r = L.record({ ...base, paid: String(i) }, r.id, r.history, 100 + i);
  assert.equal(r.history.length, 20);
  assert.equal(r.history[0].paid, '5');
  assert.deepEqual(L.decode(L.encode([r])), [r]);
});
test('stale tabs cannot silently replace newer data', () => {
  const storage = { getItem: () => 'newer', setItem: () => assert.fail() };
  assert.throws(() => L.persist(storage, 'k', 'old', [make()]), { message: 'stale' });
});
test('failed writes propagate to the UI', () => {
  const storage = {
    getItem: () => null,
    setItem: () => {
      throw Error('quota');
    },
  };
  assert.throws(() => L.persist(storage, 'k', null, [make()]), /quota/);
});
