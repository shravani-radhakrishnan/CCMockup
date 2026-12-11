// Run with PLAYWRIGHT_MODULE pointing to Playwright if it is not installed locally.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
(async () => {
  const root = path.resolve(__dirname, '..');
  const server = http.createServer((req, res) => {
    const file = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
    if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
    fs.readFile(file, (err, data) => {
      if (err) return res.writeHead(404).end();
      res.setHeader('Content-Type', file.endsWith('.js') ? 'application/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html'); res.end(data);
    });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({channel: 'chrome', headless: true});
  const origin = `http://127.0.0.1:${server.address().port}`;
  try {
    for (const role of ['client', 'consultant', 'vendor', 'admin']) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
      const errors = []; page.on('pageerror', e => errors.push(e.message));
      await page.goto(`${origin}/${role}-portal.html${role === 'client' ? '?type=client' : ''}`);
      await page.locator('#app .side').waitFor();
      // Dismiss optional initial prompts through their real close action.
      const initial = page.locator('[role=dialog][aria-modal=true]');
      if (await initial.count()) await page.keyboard.press('Escape');
      await page.locator('[data-go=settings]').click();
      const switches = page.getByRole('switch');
      assert.ok(await switches.count() > 0, role);
      for (let i = 0; i < await switches.count(); i++) {
        const sw = switches.nth(i), name = await sw.getAttribute('aria-label');
        assert.ok(name?.trim(), `${role} switch label`);
        const old = await sw.getAttribute('aria-checked');
        await sw.focus(); await page.keyboard.press('Space');
        assert.notEqual(await page.getByRole('switch', { name, exact: true }).getAttribute('aria-checked'), old);
        assert.equal(await page.getByRole('switch', {name, exact:true}).evaluate(e => e === document.activeElement), true, `${role} switch focus`);
      }
      let opener;
      if (role === 'consultant') opener = page.getByRole('button', {name:'Edit profile', exact:true});
      else if (role === 'client') { await page.locator('[data-go=profile]').first().click(); opener = page.locator('.pcard').first(); }
      else if (role === 'vendor') { await page.locator('[data-go=dashboard]').first().click(); opener = page.locator('[data-a=invite]').first(); }
      else { await page.locator('[data-go=invites]').click(); opener = page.locator('[data-a=invite]').first(); }
      if (await opener.count() === 0) {
        console.log(role, 'buttons', await page.locator('button').evaluateAll(es=>es.map(e=>[e.textContent.trim(),e.dataset.a]).filter(x=>x[1])));
        throw Error(`${role} dialog opener missing`);
      }
      await opener.focus(); const openerData = await opener.evaluate(e=>({a:e.dataset.a,v:e.dataset.v})); await opener.click();
      const dialog = page.locator('[role=dialog][aria-modal=true]').last(); await dialog.waitFor();
      assert.ok(await dialog.getAttribute('aria-label') || await dialog.getAttribute('aria-labelledby'), role + ' dialog name');
      assert.equal(await dialog.evaluate(d=>d.contains(document.activeElement)), true);
      assert.equal(await dialog.evaluate(d=>{const id=d.getAttribute('aria-labelledby'); return id ? !!document.getElementById(id)?.textContent.trim() : !!d.getAttribute('aria-label')?.trim();}),true,role+' associated title');
      const controls = dialog.locator('button:visible:not([disabled]),input:visible:not([disabled]),select:visible:not([disabled]),textarea:visible:not([disabled]),[tabindex="0"]:visible');
      await controls.last().focus(); await page.keyboard.press('Tab');
      assert.equal(await dialog.evaluate(d=>d.contains(document.activeElement)), true, role+' forward trap');
      await controls.first().focus(); await page.keyboard.press('Shift+Tab');
      assert.equal(await dialog.evaluate(d=>d.contains(document.activeElement)), true, role+' backward trap');
      await page.keyboard.press('Escape'); await dialog.waitFor({state:'detached'});
      assert.equal(await page.evaluate(({a,v})=>document.activeElement.dataset.a===a && document.activeElement.dataset.v===v, openerData),true, role+' restoration');
      if (role === 'consultant') {
        await page.locator('[data-go=profile]').click(); await checkTabs(page, 'profile');
      }
      if (role === 'client') {
        await page.locator('[data-go=searches]').first().click();
        await page.getByRole('button', {name:'View matches ›', exact:true}).first().click();
        await checkTabs(page, 'results');
      }
      assert.deepEqual(errors, [], role+' runtime errors');
      console.log(`Passed ${role} switches, dialog naming, focus containment and restoration.`);
      if (role === 'admin') await checkDialogLifecycle(page);
      await page.close();
    }
  } finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
  async function checkDialogLifecycle(page) {
    // Exercise edge cases on the same live portal: no controls, replacement, nested dialogs.
    await page.evaluate(() => {
      const opener = document.createElement('button'); opener.id = 'test-opener'; opener.textContent = 'Open test dialog';
      opener.onclick = () => {
        const overlay = document.createElement('div'); overlay.className = 'mov'; overlay.id = 'test-overlay';
        overlay.innerHTML = '<div role="dialog" class="modal"><h2>Test dialog</h2></div>';
        document.body.append(overlay);
      };
      document.body.append(opener); opener.focus(); opener.click();
    });
    const dialog = page.locator('#test-overlay [role=dialog]');
    await page.waitForFunction(()=>document.activeElement?.getAttribute('role')==='dialog');
    await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
    assert.equal(await dialog.evaluate(d=>document.activeElement===d),true,'empty dialog trap');
    await page.evaluate(()=>{
      const d=document.querySelector('#test-overlay [role=dialog]');
      d.innerHTML='<h2>Test dialog</h2><button id="test-nest">Open child</button><button class="x" id="test-close">Close</button>';
      d.querySelector('#test-close').onclick=()=>document.getElementById('test-overlay').remove();
      d.querySelector('#test-nest').onclick=()=>{
        const overlay=document.createElement('div'); overlay.className='mov'; overlay.id='test-child';
        overlay.innerHTML='<div role="dialog" class="modal"><h2>Child dialog</h2><button class="x">Close child</button></div>';
        overlay.querySelector('button').onclick=()=>overlay.remove(); document.body.append(overlay);
      };
    });
    await page.locator('#test-nest').click();
    await page.waitForFunction(()=>document.querySelector('#test-child')?.contains(document.activeElement));
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#test-nest').evaluate(e=>e===document.activeElement),true,'nested restoration');
    await page.evaluate(()=>{
      const d=document.querySelector('#test-overlay [role=dialog]');
      d.outerHTML='<div role="dialog" class="modal"><h2>Test dialog</h2><button id="test-nest">Open child</button><button class="x" id="test-close">Close</button></div>';
      document.querySelector('#test-close').onclick=()=>document.querySelector('#test-overlay').remove();
    });
    await page.waitForFunction(()=>document.activeElement?.id==='test-nest');
    await page.locator('#test-close').click();
    await page.waitForFunction(()=>document.activeElement?.id==='test-opener');
    console.log('Passed empty, nested and replaced dialog focus checks.');
  }
  async function checkTabs(page, key) {
    const list = page.locator(`[data-tabset="${key}"]`);
    const tabs = list.getByRole('tab');
    await tabs.first().focus();
    for (const key of ['ArrowRight','End','Home','ArrowLeft']) {
      await page.keyboard.press(key);
      assert.equal(await tabs.evaluateAll(es=>es.filter(e=>e.getAttribute('aria-selected')==='true').length),1);
      if (key === 'Home' || key === 'End') assert.equal(await tabs.evaluateAll((es,end)=>document.activeElement===es[end ? es.length-1 : 0],key==='End'),true);
      assert.equal(await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length===new Set(ids).size;}),true,'unique IDs');
      assert.equal(await tabs.evaluateAll(es=>es.filter(e=>e.tabIndex===0).length),1);
      assert.equal(await tabs.evaluateAll(es=>es.some(e=>e===document.activeElement && e.getAttribute('aria-selected')==='true')),true);
      assert.equal(await tabs.evaluateAll(es=>es.every(e=>{const p=document.getElementById(e.getAttribute('aria-controls'));return p?.getAttribute('aria-labelledby')===e.id && p.getAttribute('role')==='tabpanel';})),true);
    }
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
