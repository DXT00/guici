const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--no-sandbox', '--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///' + path.resolve('world.html').replace(/\\/g, '/'));
  await p.waitForTimeout(6200);
  await p.screenshot({ path: 'g_a.png' });
  await p.evaluate(() => { const g = window.__game; g.P.x = 970 * 2 + 700; g.P.y = 564 - 58; g.S.cam = g.P.x - 540; });
  await p.waitForTimeout(900);
  await p.screenshot({ path: 'g_b.png' });
  await p.evaluate(() => { const g = window.__game; g.S.done = [true, true, true, false, false, false]; g.P.x = 970 * 4 + 700; g.P.y = 552 - 58; g.S.cam = g.P.x - 540; });
  await p.waitForTimeout(900);
  await p.screenshot({ path: 'g_c.png' });
  console.log('ERR:', errs.length ? errs.join('|') : 'none');
  await b.close();
})();
