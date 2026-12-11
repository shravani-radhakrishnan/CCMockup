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
  let checks = 0;
  const baselines = new Map();
  const cssSource = fs.readFileSync(path.join(root, 'portal-design-system.css'), 'utf8');
  const badgeClasses = [...new Set(['', 'sm', 'out sl', 'out vi', ...[...cssSource.matchAll(/\.pill\.([\w-]+)/g)].map(m=>m[1]), ...[...cssSource.matchAll(/\.pill:is\(([^)]+)\)/g)].flatMap(m=>[...m[1].matchAll(/\.([\w-]+)/g)].map(v=>v[1]))])];
  try {
    for (const role of ['client', 'vendor', 'consultant', 'admin']) {
      const page = await browser.newPage();
      const errors = []; page.on('pageerror', e=>errors.push(e.message));
      await page.goto(`${origin}/${role}-portal.html${role==='client'?'?type=client':''}`);
      await page.locator('#app .side').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('[data-go=settings]').first().click();
      await page.evaluate(classes=>{
        const gallery=document.createElement('section');gallery.id='component-gallery';
        gallery.innerHTML='<h1>Shared components</h1><div class="component-row">'+[
          ['secondary','btn',''],['primary','btn primary',''],['legacy-primary','btn p',''],
          ['small','btn sm',''],['large','btn lg',''],['destructive','btn dng',''],
          ['legacy-destructive','btn dg',''],['danger-primary','btn dgp',''],['disabled','btn primary','disabled'],
          ['aria-disabled','btn','aria-disabled="true"'],['loading','btn primary','aria-busy="true"'],
          ['legacy-loading','btn loading',''],['secondary-loading','btn','aria-busy="true"'],['disabled-loading','btn primary','disabled aria-busy="true"']
        ].map(([id,cls,attr])=>`<button id="component-${id}" class="${cls}" ${attr}>${id}</button>`).join('')+'</div><div class="component-row">'+
          ['', 'card--compact','card--flush','card--flat','card--raised','card--interactive'].map(cls=>`<div class="card ${cls}">Card ${cls||'default'}</div>`).join('')+'</div><div class="component-row">'+
          classes.flatMap(cls=>[false,true].map(dot=>`<span class="pill ${cls}">${dot?'<i></i>':''}${cls||'default'}</span>`)).join('')+'</div>';
        const style=document.createElement('style');style.textContent='#component-gallery{padding:24px;position:relative;background:var(--bg)}#component-gallery .component-row{display:flex;gap:12px;flex-wrap:wrap;margin:16px 0}';document.head.append(style);
        document.body.append(gallery); window.componentActivations=0;
        gallery.addEventListener('click',e=>{if(e.target.closest('.btn')) window.componentActivations++});
      },badgeClasses);
      for (const width of [1440,390]) {
        await page.setViewportSize({width,height:900});
        for (const theme of ['light','dark']) {
          await page.mouse.move(0,0);
          await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
          await page.waitForTimeout(350); // Let existing portal theme transitions settle before comparing colors.
          const dimensions = await page.locator('#component-gallery').evaluate(gallery=>{
            const styles=e=>{const c=getComputedStyle(e);return {height:c.height,size:c.fontSize,weight:c.fontWeight,padding:c.padding,radius:c.borderRadius,border:c.borderTopWidth,shadow:c.boxShadow,background:c.backgroundColor,image:c.backgroundImage,color:c.color,line:c.lineHeight}};
            return {buttons:[...gallery.querySelectorAll('.btn')].map(e=>({id:e.id,...styles(e),opacity:getComputedStyle(e).opacity,spinner:getComputedStyle(e,'::after').content})),
              cards:[...gallery.querySelectorAll('.card')].map(styles),
              badges:[...gallery.querySelectorAll('.pill')].map(e=>({...styles(e),before:getComputedStyle(e,'::before').content,dot:getComputedStyle(e,'::before').width,legacyDot:e.querySelector('i')?getComputedStyle(e.querySelector('i')).display:null}))};
          });
          const label=`${role}/${theme}/${width}`;
          for(const button of dimensions.buttons) {
            const small=button.id==='component-small',large=button.id==='component-large';
            assert.equal(button.height,small?'30px':large?'44px':'38px',label+' '+button.id);
            assert.equal(button.size,small?'12px':large?'14px':'13px',label);
            assert.equal(button.radius,'10px',label);assert.equal(button.weight,'600',label);
            assert.equal(button.image,'none',label+' solid buttons');
          }
          assert.equal(dimensions.buttons.find(b=>b.id==='component-disabled').opacity,'0.5');
          for(const b of dimensions.buttons.filter(b=>b.id.includes('loading'))) assert.equal(b.spinner,'""',label+' loading indicator');
          for(const [i,card] of dimensions.cards.entries()) {
            assert.equal(card.radius,'16px',label+' card radius');assert.equal(card.border,'1px');
            assert.equal(card.padding,i===1?'16px':i===2?'0px':'20px',label+' card spacing');
            if(i===3) assert.equal(card.shadow,'none');
          }
          for(const [i,badge] of dimensions.badges.entries()) {
            const small=badgeClasses[Math.floor(i/2)]==='sm';
            assert.equal(badge.height,small?'20px':'24px',label+' '+badgeClasses[Math.floor(i/2)]);
            assert.equal(badge.size,small?'11px':'12px',label);assert.equal(badge.weight,'600');
            assert.equal(badge.before,'""');assert.equal(badge.dot,'6px');
            if(badge.legacyDot!==null) assert.equal(badge.legacyDot,'none',label+' single dot');
          }
          // A role must not silently change a shared variant's geometry or color.
          const key=theme+'/'+width;
          if(!baselines.has(key)) baselines.set(key,dimensions);
          else assert.deepEqual(dimensions,baselines.get(key),label+' role parity');
          await page.keyboard.press('Tab');
          await page.locator('#component-secondary').focus();
          assert.equal(await page.locator('#component-secondary').evaluate(e=>getComputedStyle(e).outlineStyle),'solid',label+' focus');
          checks++;
        }
      }
      for(const id of ['aria-disabled','loading','legacy-loading','secondary-loading']) {
        const button=page.locator('#component-'+id); await button.focus();
        await page.keyboard.press('Enter');await page.keyboard.press('Space');
        await button.click({force:true});
      }
      assert.equal(await page.evaluate(()=>window.componentActivations),0,role+' unavailable buttons cannot activate');
      const interactive=page.locator('#component-gallery .card--interactive');
      const idleShadow=await interactive.evaluate(e=>getComputedStyle(e).boxShadow);
      await interactive.hover(); await page.waitForTimeout(200);
      assert.notEqual(await interactive.evaluate(e=>getComputedStyle(e).boxShadow),idleShadow,role+' interactive card elevation');
      await page.mouse.move(0,0);
      // Inspect the live Settings controls as well as the variant gallery.
      assert.equal(await page.locator('#app .btn').evaluateAll(es=>es.every(e=>['30px','38px','44px'].includes(getComputedStyle(e).height))),true,role+' Settings button sizes');
      assert.equal(await page.locator('#app .card').evaluateAll(es=>es.every(e=>getComputedStyle(e).borderRadius==='16px')),true,role+' Settings card radii');
      for (const view of ['profile','company','searches','projects','payments','invoices','candidates','compliance']) {
        const nav=page.locator(`[data-go="${view}"]`).first();
        if(!await nav.count()) continue;
        await nav.click();
        const unexpected=await page.locator('#app').evaluate(app=>({
          buttons:[...app.querySelectorAll('.btn')].filter(e=>e.getClientRects().length && !['30px','38px','44px'].includes(getComputedStyle(e).height)).map(e=>({cls:e.className,text:e.textContent.trim().slice(0,30),height:getComputedStyle(e).height})),
          cards:[...app.querySelectorAll('.card')].filter(e=>e.getClientRects().length && getComputedStyle(e).borderRadius!=='16px').map(e=>({cls:e.className,radius:getComputedStyle(e).borderRadius})),
          badges:[...app.querySelectorAll('.pill')].filter(e=>e.getClientRects().length && !['20px','24px'].includes(getComputedStyle(e).height)).map(e=>({cls:e.className,height:getComputedStyle(e).height}))
        }));
        assert.deepEqual(unexpected,{buttons:[],cards:[],badges:[]},role+' '+view+' uses shared component geometry');
      }
      await page.screenshot({path:`/tmp/portal-page-${role}.png`});
      await page.locator('#component-gallery').screenshot({path:`/tmp/portal-components-${role}.png`});
      assert.deepEqual(errors,[],role+' runtime errors');
      await page.close();
    }
    console.log(`Passed component states, card variants, and ${badgeClasses.length} badge variants across ${checks} role/theme/viewport combinations.`);
  } finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
})().catch(e=>{console.error(e);process.exitCode=1;});
