const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../admin-portal.html'), 'utf8');
const helpers = source.slice(source.indexOf('    const hrKey ='), source.indexOf('    function hoursView()'));
const dashboard = source.slice(source.indexOf('    const hbar ='), source.indexOf('    /* ---------- finance: company dashboard'));
const sp = { kind: 'client', co: 'Client', cons: 'Consultant', proj: 'Project', start: '2020-01-01', end: '2030-12-31', hpw: 40 };
function rows(today, wk, overrides = {}, engagement = sp) {
  const context = vm.createContext({
    Date, HRS: Object.fromEntries(Object.entries(overrides).map(([date, h]) => [`Client|Consultant|Project|${date}`, { h, by: 'Finance' }])),
    INVE: {
      T0: () => new Date(today + 'T00:00'),
      iso: d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
      add: (d, n) => { const copy = new Date(d); copy.setDate(copy.getDate() + n); return copy; }
    },
    S: { q: '', hf: { wk, st: 'all', sel: {} } }, HSPEC: () => [engagement],
    ISPEC: [], OFFERS: [], visS: () => true,
    pgr: (key, values) => { context.result = values; throw new Error('captured rows'); }
  });
  vm.runInContext(helpers + dashboard, context);
  assert.throws(() => vm.runInContext('hoursDash()', context), /captured rows/);
  return context.result;
}
function total(today, month, expected, overrides, engagement) {
  const result = rows(today, month, overrides, engagement);
  assert.equal(result.length, 1);
  assert.ok(Math.abs(result[0].g.h - expected) < 1e-9, `${result[0].g.h} != ${expected}`);
  return result[0];
}
test('October includes Oct 1–2 from September week and excludes November dates', () => {
  const row = total('2026-11-09', 'm1', 176);
  assert.equal(row.exp, 176);
});
test('December excludes January dates from its final completed week', () => {
  total('2027-01-11', 'm1', 184);
});
test('January includes dates from the preceding December week', () => {
  total('2027-02-08', 'm1', 168);
});
test('leap February includes Feb 29 and excludes March 1', () => {
  total('2024-03-11', 'm1', 168);
});
test('corrected weekly hours are allocated only to in-month weekdays', () => {
  const row = total('2026-11-09', 'm1', 172, { '2026-09-28': 30 });
  assert.equal(row.g.by, 'Finance');
  assert.equal(row.exp, 176);
});
test('partial engagements allocate over active weekdays only', () => {
  total('2026-11-09', 'm1', 15, { '2026-09-28': 30 }, { ...sp, start: '2026-09-29', end: '2026-10-02' });
});
test('current month retains completed-week cutoff and includes preceding-week dates', () => {
  total('2026-10-05', 'm0', 16);
  assert.equal(rows('2026-10-01', 'm0').length, 0);
});
test('weekly view retains full corrected total', () => {
  const row = total('2026-10-05', '1', 30, { '2026-09-28': 30 });
  assert.equal(row.exp, 40);
});
