const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../client-portal.html'), 'utf8');
function setup(today = '2026-12-10') {
  const fixed = new Date(today + 'T00:00:00');
  class MockDate extends Date { constructor(...args) { super(...(args.length ? args : [+fixed])); } }
  const c = vm.createContext({ Date: MockDate, ORG: { name: 'Acme' }, PROFILE0: { industry: 'Tech' }, S: { mper: 'month' }, IC: { chev: '', clock: '', brief: '' }, esc: String, ini: () => 'A', emptyCard: (_i, title) => `<div>${title}</div>`, newPostBtns: '' });
  vm.runInContext(html.slice(html.indexOf('    const PROJ ='), html.indexOf('    /* ---------- timesheets')), c);
  vm.runInContext(html.slice(html.indexOf('    const lid ='), html.indexOf('    function tsEntries')), c);
  return {
    run: code => vm.runInContext(code, c),
    render: period => { c.S.mper = period; return vm.runInContext('vProjects()', c); },
  };
}
function stat(output, label) {
  const match = output.match(new RegExp(`<small>${label} per (?:month|year)</small><b>([^<]+)</b>`));
  assert.ok(match, `Missing ${label} card`); return Number(match[1].replaceAll(',', ''));
}
test('December cards and groups exclude projects that ended earlier', () => {
  const x = setup(), out = x.render('month');
  assert.equal(stat(out, 'Companies'), 2); assert.equal(stat(out, 'Projects'), 3); assert.equal(stat(out, 'In delivery'), 3);
  for (const title of ['Marketing Analytics Migration', 'Service Desk Setup', 'MuleSoft ERP Integration', 'Helix Logistics']) assert.ok(!out.includes(title), title);
  for (const title of ['Cloud Data Platform Rollout', 'CPQ Implementation', 'Commerce Replatform']) assert.ok(out.includes(title), title);
  assert.match(out, /2 projects · 342 \/ 700 h lifetime/);
  assert.equal(stat(out, 'Hours delivered'), x.run("PROJ.flatMap(g => g.items).filter(p => ['Cloud Data Platform Rollout','CPQ Implementation','Commerce Replatform'].includes(p[0])).reduce((sum,p) => { const f=pinfo(p[0]); for (const cid of f.cons) for(let d=new Date(2026,11,1);d<=new Date(2026,11,31);d.setDate(d.getDate()+1)) sum+=tsHours(f,cid,d); return sum; },0)"));
});
test('Yearly restores all six projects without mutating the source groups', () => {
  const x = setup(), before = x.run('JSON.stringify(PROJ)');
  x.render('month'); const out = x.render('year');
  assert.equal(stat(out, 'Companies'), 3); assert.equal(stat(out, 'Projects'), 6); assert.equal(stat(out, 'In delivery'), 5);
  assert.ok(out.includes('MuleSoft ERP Integration')); assert.equal(x.run('JSON.stringify(PROJ)'), before);
});
test('projects overlapping the year boundary remain in January', () => {
  const out = setup('2027-01-10').render('month');
  assert.equal(stat(out, 'Projects'), 1); assert.equal(stat(out, 'Companies'), 1);
  assert.ok(out.includes('CPQ Implementation')); assert.ok(!out.includes('Cloud Data Platform Rollout'));
});
test('hiring projects use their creation period', () => {
  const x = setup();
  x.run("addProject('December hire'); addProject('Old hire'); PINFO['Old hire'] = {cons:[],start:'',end:'',hpw:0,created:'May 01, 2026'}");
  const monthly = x.render('month');
  assert.equal(stat(monthly, 'Projects'), 4); assert.equal(stat(monthly, 'In delivery'), 3);
  assert.ok(monthly.includes('December hire')); assert.ok(!monthly.includes('Old hire'));
  assert.ok(x.render('year').includes('Old hire'));
});
test('no matches shows zero cards and retains the period controls', () => {
  const out = setup('2028-12-10').render('month');
  assert.equal(stat(out, 'Projects'), 0); assert.equal(stat(out, 'Companies'), 0); assert.equal(stat(out, 'Hours delivered'), 0);
  assert.ok(out.includes('No projects in this period')); assert.ok(out.includes('data-v="year"'));
  assert.ok(!out.includes('class="card pgrp'));
});
test('empty account keeps its existing initial empty state', () => {
  const x = setup(); x.run('PROJ.length = 0');
  assert.ok(x.render('month').includes('No projects yet'));
});
