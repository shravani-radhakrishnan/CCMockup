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
  const icons=new Map();let checks=0;
  try {
    for(const role of ['client','consultant','vendor','admin']) {
      const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(`${origin}/${role}-portal.html${role==='client'?'?type=client':''}`);
      await page.locator('#app > .side').waitFor(); await page.keyboard.press('Escape');
      for(const width of [1440,390]) {
        await page.setViewportSize({width,height:900});
        await page.locator('.side [data-go=settings]').click();
        const items=await page.locator('#app > .side .ni, #app > .side .so, #app > .side .seg button').evaluateAll(es=>es.map(e=>{
          const svg=e.querySelector(':scope > svg'),c=svg&&getComputedStyle(svg);
          return {label:e.dataset.tip||e.title||e.getAttribute('aria-label'),icon:svg?.dataset.icon,svg:svg?.outerHTML,width:c?.width,height:c?.height,stroke:c?.strokeWidth,hidden:svg?.getAttribute('aria-hidden')};
        }));
        for(const item of items) {
          assert.ok(item.icon,role+' '+item.label+' uses shared registry');
          assert.equal(item.width,'18px');assert.equal(item.height,'18px');assert.equal(item.stroke,'1.8px');assert.equal(item.hidden,'true');
          if(icons.has(item.icon)) assert.equal(item.svg,icons.get(item.icon),item.icon+' matches across portals');else icons.set(item.icon,item.svg);
          const expected={'Invoices & Payments':'invoices','Interviews':'interviews','Projects':'projects','Offers':'offers','Hours':'hours','Forms & Compliance':'compliance','Referrals':'referrals','Settings':'settings','Searches':'searches','Profile':'profile','My Profile':'profile'}[item.label];
          if(expected) assert.equal(item.icon,expected,role+' '+item.label);
        }
        checks++;
      }
      assert.deepEqual(errors,[],role+' runtime errors');await page.close();
    }
    console.log(`Passed matching sidebar icon checks across ${checks} role/viewport combinations.`);
  }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1});
