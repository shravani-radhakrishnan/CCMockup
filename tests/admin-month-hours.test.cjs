const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../admin-portal.html'), 'utf8');
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const date = s => new Date(s + 'T00:00:00');
const add = (d, k) => { const r = new Date(+d); r.setDate(r.getDate() + k); return r; };
function setup(today, wk = 'm1', overrides = {}, engagement = {}) {
  const sp = { kind: 'client', co: 'Client', cons: 'Jane', proj: 'Project', start: '2020-01-01', end: '2030-12-31', hpw: 40, ...engagement };
  let rows;
  const c = vm.createContext({
    INVE: { iso, add, T0: () => date(today) }, HRS: overrides,
    S: { q: '', hf: { wk, st: 'all', co: '', cons: '', vend: '', sel: {} } },
    HSPEC: () => [sp], visS: () => true, ISPEC: [], OFFERS: [], VENDORS: [],
    pgr: (_key, list) => { rows = list; return { rows: list, html: '' }; },
    esc: String, ini: () => 'J', CANHR: () => true, fmtL: String, fmtD: String,
    HST: { draft: ['', 'Draft'], changes: ['', 'Changes'], submitted: ['', 'Submitted'], approved: ['', 'Approved'] },
    HR_REJ: '', hbar: () => '', hfmt: h => String(Math.round(h * 10) / 10),
  });
  const start = html.indexOf('    const hrKey =');
  const end = html.indexOf('    function hoursView()', start);
  vm.runInContext(html.slice(start, end), c);
  const dashStart = html.indexOf('    function hoursDash()');
  const dashEnd = html.indexOf('    /* ---------- finance:', dashStart);
  vm.runInContext(html.slice(dashStart, dashEnd), c);
  return {
    slice: (mon, a, z) => { c.sp = sp; c.mon = date(mon); c.a = a; c.z = z; return vm.runInContext('hrSlice(sp, mon, a, z)', c); },
    dashboard: () => { const output = vm.runInContext('hoursDash()', c); return { rows, output }; },
  };
}
test('splits a week across months and preserves its total', () => {
  const x = setup('2026-07-10');
  const april = x.slice('2026-04-27', '2026-04-01', '2026-04-30');
  const may = x.slice('2026-04-27', '2026-05-01', '2026-05-31');
  assert.equal(april.h, 32); assert.equal(may.h, 8); assert.equal(april.h + may.h, 40);
});
test('includes a preceding-month Monday and excludes following-month dates in dashboard', () => {
  const { rows } = setup('2026-07-10').dashboard();
  assert.equal(rows[0].g.h, 176); // June has 22 working days, including June 1 and June 30.
  assert.equal(rows[0].exp, 176);
});
test('month starting midweek includes preceding week in dashboard', () => {
  const { rows } = setup('2026-06-10').dashboard();
  assert.equal(rows[0].g.h, 168); // May 1 is Friday in the week beginning April 27.
});
test('year rollover counts only January dates', () => {
  const { rows } = setup('2026-02-10').dashboard();
  assert.equal(rows[0].g.h, 176); assert.equal(rows[0].exp, 176);
});
test('leap February includes leap day', () => {
  assert.equal(setup('2024-03-11').dashboard().rows[0].g.h, 168);
});
test('weekly corrections are allocated by eligible working dates', () => {
  const key = 'Client|Jane|Project|2026-04-27';
  const x = setup('2026-06-10', 'm1', { [key]: { h: 30, by: 'Finance' } });
  const r = x.slice('2026-04-27', '2026-05-01', '2026-05-31');
  assert.equal(r.h, 6); assert.equal(r.exp, 8); assert.equal(r.by, 'Finance');
  assert.equal(x.dashboard().rows[0].g.h, 166);
});
test('engagement start and end limit the allocation dates', () => {
  const x = setup('2026-06-10', 'm1', { 'Client|Jane|Project|2026-04-27': { h: 18, by: 'Finance' } }, { start: '2026-04-30', end: '2026-05-01' });
  const r = x.slice('2026-04-27', '2026-05-01', '2026-05-31');
  assert.equal(r.h, 9); assert.equal(r.exp, 8);
  assert.equal(x.dashboard().rows[0].g.h, 9);
});
test('current month includes only completed weeks', () => {
  assert.equal(setup('2026-05-13', 'm0').dashboard().rows[0].g.h, 48); // May 1 and May 4–8.
});
test('weekly selection retains the complete week', () => {
  const { rows } = setup('2026-05-04', '1').dashboard();
  assert.equal(rows[0].g.h, 40); assert.equal(rows[0].exp, 40);
});
