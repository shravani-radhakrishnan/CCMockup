const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../client-portal.html'), 'utf8');
const view = source.slice(source.indexOf('    function vProjects()'), source.indexOf('    /* ---------- timesheets (client review & approval)'));
const period = source.slice(source.indexOf('    const mperTag ='), source.indexOf('    const fmtH ='));
const info = {
  'Current project': { start: '2026-12-01', end: '2027-01-31' },
  'Earlier project': { start: '2026-01-01', end: '2026-02-28' },
  'Old project': { start: '2025-01-01', end: '2025-12-31' },
  'Future project': { start: '2027-01-01', end: '2027-12-31' },
  'Starts at boundary': { start: '2026-12-31', end: '2027-01-31' },
  'Ends at boundary': { start: '2026-11-01', end: '2026-12-01' },
  'New hiring': { created: 'Today' },
  'Old hiring': { created: 'Oct 01, 2026' }
};
const item = (name, hire = false) => [name, 'CC-1', 50, 10, 20, '', '', hire ? 1 : 0];
function render(groups, mode = 'month') {
  const context = vm.createContext({
    PROJ: groups, S: { mper: mode },
    today0: () => new Date(2026, 11, 10),
    lid: d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
    pinfo: name => ({ cons: ['CC-1'], hpw: 40, created: 'Jan 01, 2026', ...info[name] }),
    tsHours: (f, cid, d) => d >= new Date(f.start + 'T00:00') && d <= new Date(f.end + 'T00:00') && d <= new Date(2026, 11, 10) ? 1 : 0,
    cname: String, esc: String, ini: () => '', fmtLong: String,
    IC: {}, newPostBtns: '', emptyCard: (icon, title, body) => `<div>${title}: ${body}</div>`
  });
  vm.runInContext(period + view, context);
  return vm.runInContext('vProjects()', context);
}
const group = (co, ...items) => ({ co, ind: 'Technology', items });
function metric(html, name, count) {
  assert.ok(html.includes(`<small>${name} per ${html.includes('Projects per year') ? 'year' : 'month'}</small><b>${count}</b>`));
}
test('monthly summaries and records share filtered projects and companies', () => {
  const groups = [group('Mixed company', item('Current project'), item('Earlier project')), group('Old company', item('Old project')), group('Future company', item('Future project'))];
  const before = JSON.stringify(groups);
  const html = render(groups);
  metric(html, 'Companies', 1); metric(html, 'Projects', 1); metric(html, 'In delivery', 1); metric(html, 'Hours delivered', 10);
  assert.match(html, /Current project/);
  for (const absent of ['Earlier project', 'Old project', 'Future project', 'Old company', 'Future company']) assert.ok(!html.includes(absent));
  assert.match(html, /1 project · 10 \/ 20 h lifetime/);
  assert.equal(JSON.stringify(groups), before, 'filtering must not mutate source records');
});
test('yearly mode includes earlier projects in the year but excludes other years', () => {
  const html = render([group('Company', item('Current project'), item('Earlier project'), item('Old project'), item('Future project'))], 'year');
  metric(html, 'Projects', 2);
  assert.match(html, /Earlier project/);
  assert.ok(!html.includes('Old project')); assert.ok(!html.includes('Future project'));
});
test('project overlap includes both period boundaries', () => {
  const html = render([group('Company', item('Starts at boundary'), item('Ends at boundary'))]);
  metric(html, 'Projects', 2);
  assert.match(html, /Starts at boundary/); assert.match(html, /Ends at boundary/);
});
test('hiring records use creation date for both cards and visible rows', () => {
  const html = render([group('Company', item('New hiring', true), item('Old hiring', true))]);
  metric(html, 'Projects', 1); metric(html, 'In delivery', 0);
  assert.match(html, /New hiring/); assert.ok(!html.includes('Old hiring'));
});
test('no period matches shows zero summaries and a period-specific empty state', () => {
  const html = render([group('Old company', item('Old project'))]);
  metric(html, 'Projects', 0); metric(html, 'Companies', 0);
  assert.match(html, /No projects in this period/); assert.match(html, /data-a="mper"/);
  assert.ok(!html.includes('Old company'));
});
test('no projects at all retains onboarding empty state', () => {
  assert.match(render([]), /No projects yet/);
});
