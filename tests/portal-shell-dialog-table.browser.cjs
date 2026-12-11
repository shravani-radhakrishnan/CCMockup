// Run with Playwright installed: node tests/portal-design-system.browser.cjs
// PLAYWRIGHT_MODULE may point to an existing Playwright installation.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const http = require('node:http');
const fs = require('node:fs');
(async () => {
  const root = path.resolve(__dirname, '..');
  const server = http.createServer((req, res) => {
    const file = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
    if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    fs.readFile(file, (error, data) => {
      if (error) { res.writeHead(404).end(); return; }
      res.setHeader('Content-Type', file.endsWith('.css') ? 'text/css' : file.endsWith('.js') ? 'application/javascript' : file.endsWith('.html') ? 'text/html' : 'application/octet-stream');
      res.end(data);
    });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  let checks=0;
  try {
    for(const role of ['client','consultant','vendor','admin']) {
      const page=await browser.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(`${origin}/${role}-portal.html${role==='client'?'?type=client':''}`);
      await page.locator('#app .side').waitFor(); await page.keyboard.press('Escape');
      await page.locator('[data-go=settings]').first().click();
      for(const [width,height] of [[1440,900],[1025,900],[1024,700],[960,700],[700,700],[390,844],[390,400],[720,450]]) {
        await page.setViewportSize({width,height}); await page.waitForTimeout(400);
        const shell=await page.evaluate(()=>{
          const side=document.querySelector('#app > .side'),top=document.querySelector('#app > .main > .top'),main=document.querySelector('#app > .main');
          return {width:side.getBoundingClientRect().width,height:side.getBoundingClientRect().height,sidePosition:getComputedStyle(side).position,topPosition:getComputedStyle(top).position,background:getComputedStyle(top).backgroundColor,mainX:main.getBoundingClientRect().x,
            compact:side.classList.contains('c'),overflow:document.documentElement.scrollWidth-innerWidth,wide:[...document.querySelectorAll('#app *')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>innerWidth+1).slice(0,12).map(e=>[e.className,e.tagName,e.getBoundingClientRect().right]),labels:[...side.querySelectorAll('.ni')].every(e=>(e.getAttribute('aria-label')||e.textContent).trim()),scrollable:getComputedStyle(side).overflowY};
        });
        const label=`${role} ${width}×${height}`;
        assert.equal(shell.width,width<=1024?78:248,label);assert.equal(shell.compact,width<=1024,label);
        assert.equal(shell.height,height,label);assert.equal(shell.topPosition,'sticky');assert.equal(shell.sidePosition,'sticky');assert.equal(shell.scrollable,'auto');assert.equal(shell.labels,true,label);
        assert.ok(shell.overflow<=2,label+' no page overflow '+shell.overflow+' '+JSON.stringify(shell.wide));assert.equal(shell.mainX,shell.width,label);
        // The bottom action remains keyboard-reachable even when navigation scrolls.
        const signout=page.locator('.side [data-a=signout]'); await page.locator('.side .nav button').first().focus(); await signout.focus();
        assert.equal(await signout.evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}),true,label+' footer reachable');
        await page.evaluate(()=>scrollTo(0,500));
        assert.ok(Math.abs((await page.locator('#app > .main > .top').boundingBox()).y)<2,label+' sticky header');
        await page.evaluate(()=>scrollTo(0,0)); checks++;
      }
      await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(400);
      const toggle=page.locator('.side .tgl');await toggle.click();assert.equal(await toggle.getAttribute('aria-expanded'),'false');
      await page.locator('.side .tgl').click();assert.equal(await page.locator('.side .tgl').getAttribute('aria-expanded'),'true');
      for(const size of ['sm','md','lg']) {
        await page.evaluate(size=>{
          const overlay=document.createElement('div');overlay.className='mov';overlay.id='shared-dialog-test';
          overlay.innerHTML=`<div class="mbox" role="dialog" data-dialog-size="${size}"><button class="x" aria-label="Close">×</button><h3>Shared ${size} dialog</h3>${'<p>Long dialog body with enough content to scroll.</p>'.repeat(35)}<div class="mact"><button class="btn primary">Confirm</button><button class="btn">Cancel</button></div></div>`;
          document.body.append(overlay);
        },size);
        await page.locator('#shared-dialog-test .dialog-body').waitFor();
        for(const [width,height] of [[1440,900],[390,400],[720,450]]) {
          await page.setViewportSize({width,height}); await page.waitForTimeout(400);
          const geometry=await page.locator('#shared-dialog-test [role=dialog]').evaluate(d=>{
            const b=d.querySelector('.dialog-body'),f=d.querySelector('.dialog-footer'),r=d.getBoundingClientRect();return {width:r.width,top:r.top,bottom:r.bottom,radius:getComputedStyle(d).borderRadius,overflow:getComputedStyle(b).overflowY,scroll:b.scrollHeight>b.clientHeight,footer:f.getBoundingClientRect().bottom,actions:[...f.querySelectorAll('button')].map(b=>b.textContent)};
          });
          assert.equal(geometry.width,Math.min({sm:440,md:540,lg:720}[size],width-32),role+' '+size+' width');
          assert.ok(geometry.top>=15&&geometry.bottom<=height-15);assert.equal(geometry.radius,'16px');assert.equal(geometry.overflow,'auto');assert.equal(geometry.scroll,true);assert.ok(geometry.footer<=height-15);assert.deepEqual(geometry.actions,['Cancel','Confirm']);
        }
        await page.evaluate(()=>document.getElementById('shared-dialog-test').remove());
      }
      await page.setViewportSize({width:1440,height:900});
      // Shared managed table: sorting covers all rows before pagination, and empty
      // filtering never discards the saved row set or changes the row actions.
      await page.evaluate(()=>{
        const box=document.createElement('div');box.className='card tw';box.id='shared-table-test';
        box.innerHTML='<table data-table-managed="test" aria-label="Example records"><thead><tr><th>Name</th><th>Count</th></tr></thead><tbody>'+Array.from({length:12},(_,i)=>`<tr><td>Record ${i+1}</td><td>${12-i}</td></tr>`).join('')+'</tbody></table>';document.body.append(box);
      });
      const table=page.locator('#shared-table-test');await table.locator('.table-sort').first().waitFor();
      assert.equal(await table.locator('tbody tr').count(),10);await table.getByRole('button',{name:'Next page',exact:true}).click();assert.equal(await table.locator('tbody tr').count(),2);
      await table.getByRole('button',{name:'Sort by Count',exact:true}).click();assert.equal(await table.locator('tbody tr td').nth(1).textContent(),'1');
      assert.equal(await table.locator('th').nth(1).getAttribute('aria-sort'),'ascending');
      await table.getByRole('button',{name:'Sort by Count',exact:true}).press('Enter');assert.equal(await table.locator('tbody tr td').nth(1).textContent(),'12');
      await table.getByRole('searchbox').fill('no such record');assert.equal(await table.locator('.table-empty').count(),1);assert.equal(await table.getByRole('button',{name:'Next page',exact:true}).isDisabled(),true);
      await table.getByRole('searchbox').fill('Record 12');assert.equal(await table.locator('tbody tr').count(),1);await table.getByRole('searchbox').fill('');assert.equal(await table.locator('tbody tr').count(),10);
      await page.evaluate(()=>document.getElementById('shared-table-test').remove());
      // Real invoice navigation is a native keyboard action in every portal.
      const payments=page.locator(`[data-go="${role==='admin'||role==='vendor'?'invoices':'payments'}"]`).first();await payments.click();
      const action=page.locator('.portal-table tbody .table-row-action, .portal-table tbody .ivlk').first();
      if(await action.count()) {const before=await page.locator('#app').innerText();await action.focus();await page.keyboard.press('Enter');await page.waitForTimeout(100);assert.notEqual(await page.locator('#app').innerText(),before,role+' native invoice action');}
      assert.deepEqual(errors,[],role+' runtime errors');
      await page.screenshot({path:`/tmp/shared-layout-${role}.png`,animations:'disabled'});
      console.log(`Passed ${role} shell, dialog sizes/scrolling and table interactions.`);await page.close();
    }
    console.log(`Passed ${checks} shell viewport checks, including a 200% zoom-equivalent 720×450 CSS viewport.`);
  }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1});
