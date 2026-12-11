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
  try {
    for (const role of ['client', 'vendor', 'consultant', 'admin']) {
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(origin + '/' + role + '-portal.html' + (role === 'client' ? '?type=client' : ''));
      await page.waitForFunction(() => document.querySelector('#app')?.children.length > 0);
      if (role === 'vendor') assert.equal(await page.evaluate(() => document.documentElement.dataset.account), 'vendor');
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 900 });
        for (const theme of ['light', 'dark']) {
          const result = await page.evaluate(theme => {
            document.documentElement.dataset.theme = theme;
            const sheet = [...document.styleSheets].find(s => s.href?.endsWith('/portal-design-system.css'));
            if (!sheet) throw Error('Shared design stylesheet missing');
            const probe = document.createElement('div');
            probe.id = 'shared-design-probe';
            probe.innerHTML = '<button class="btn">Button</button><span class="pill ok">Badge</span><input class="in"><table><tbody><tr><td>Cell</td></tr></tbody></table><div class="modal">Dialog</div><div class="mbox">Dialog</div>';
            document.body.append(probe);
            const css = selector => getComputedStyle(probe.querySelector(selector));
            // Change the declarations in the actual shared stylesheet, not inline element styles.
            const tokens = [...sheet.cssRules].find(r => r.selectorText === ':root' && r.style.getPropertyValue('--font-body'));
            const button = [...sheet.cssRules].find(r => r.selectorText === '.btn');
            const prior = tokens.cssText, priorButton = button.cssText;
            tokens.style.setProperty('--space-16', '23px');
            tokens.style.setProperty('--space-10', '17px');
            tokens.style.setProperty('--font-body', 'monospace');
            tokens.style.setProperty('--radius-10', '15px');
            button.style.setProperty('border-width', '3px');
            // Color changes use a semantic token that applies to each role's badge variant.
            const success = [...sheet.cssRules].find(r => r.selectorText?.replaceAll('"', '') === (theme === 'dark' ? ':root[data-theme=dark]' : ':root') && r.style.getPropertyValue('--ok-tint'));
            const oldSuccess = success.style.getPropertyValue('--ok-tint');
            success.style.setProperty('--ok-tint', 'rgb(1, 2, 3)');
            const data = { padding: css('.btn').paddingRight, radius: css('.btn').borderRadius, border: css('.btn').borderTopWidth,
              font: css('.btn').fontFamily, badgePadding: css('.pill').paddingRight,
              tableWidth: css('table').width, fieldWidth: css('.in').width,
              dialogs: [css('.modal').backgroundColor, css('.mbox').backgroundColor],
              surface: getComputedStyle(document.documentElement).getPropertyValue('--surface').trim(),
              badgeColor: css('.pill').backgroundColor };
            tokens.style.cssText = prior.slice(prior.indexOf('{') + 1, prior.lastIndexOf('}'));
            button.style.cssText = priorButton.slice(priorButton.indexOf('{') + 1, priorButton.lastIndexOf('}'));
            success.style.setProperty('--ok-tint', oldSuccess);
            probe.remove();
            return data;
          }, theme);
          const label = `${role}, ${theme}, ${width}px`;
          assert.equal(result.padding, '23px', label);
          assert.equal(result.radius, '15px', label);
          assert.equal(result.border, '3px', label);
          assert.equal(result.font, 'monospace', label);
          assert.equal(result.badgePadding, '17px', label);
          assert.equal(result.badgeColor, 'rgb(1, 2, 3)', label);
          assert.ok(parseFloat(result.tableWidth) > 0 && parseFloat(result.fieldWidth) > 0, label);
          // Each role uses one of the two dialog structures.
          const dialog = role === 'admin' || role === 'vendor' ? result.dialogs[0] : result.dialogs[1];
          assert.notEqual(dialog, 'rgba(0, 0, 0, 0)', label);
          checks++;
        }
      }
      assert.deepEqual(errors, [], `${role} runtime errors`);
      await page.close();
    }
    console.log(`Passed shared stylesheet propagation checks for ${checks} role/theme/viewport combinations.`);
  } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode = 1; });
