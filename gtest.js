const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--no-sandbox', '--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.stack));
  await p.goto('file:///' + path.resolve('world.html').replace(/\\/g, '/'));
  await p.waitForTimeout(900);
  await p.screenshot({ path: 'g_start.png' });

  // 真实操作：按住右 + 周期性跳跃，走一段
  await p.keyboard.down('ArrowRight');
  for (let i = 0; i < 3; i++) { await p.waitForTimeout(650); await p.keyboard.down('Space'); await p.waitForTimeout(120); await p.keyboard.up('Space'); }
  await p.screenshot({ path: 'g_jump.png' });
  for (let i = 0; i < 4; i++) { await p.waitForTimeout(650); await p.keyboard.down('Space'); await p.waitForTimeout(120); await p.keyboard.up('Space'); }
  await p.keyboard.up('ArrowRight');
  await p.waitForTimeout(500);
  await p.screenshot({ path: 'g_walk.png' });
  const pos = await p.evaluate(() => ({ x: Math.round(window.__game.P.x), y: Math.round(window.__game.P.y), stars: window.__game.S.stars, mode: window.__game.S.mode }));
  console.log('AFTER REAL WALK:', JSON.stringify(pos));

  // 自动通关
  const log = [];
  for (let i = 0; i < 6; i++) {
    await p.evaluate(i => { const g = window.__game; const d = g.DOORS[i]; g.P.x = d.x; g.P.y = d.y; g.P.vx = 0; g.P.vy = 0; g.P.onGround = true; }, i);
    await p.waitForTimeout(500);
    await p.keyboard.down('ArrowUp'); await p.waitForTimeout(300); await p.keyboard.up('ArrowUp');
    await p.waitForTimeout(2300);
    const title = await p.evaluate(() => document.getElementById('titleText').textContent);
    if (i === 2) await p.screenshot({ path: 'g_lv3.png' });
    for (let k = 0; k < 4; k++) {
      await p.evaluate(k => { const g = window.__game; g.P.x = g.LEVELS[g.S.level].targets[k].x; g.P.y = 588; }, k);
      for (let w = 0; w < 24; w++) {
        const ok = await p.evaluate(k => !!window.__game.LEVELS[window.__game.S.level].targets[k].colored, k);
        if (ok) break; await p.waitForTimeout(250);
      }
    }
    await p.waitForTimeout(600);
    const doneShown = await p.evaluate(() => document.getElementById('doneCard').classList.contains('show'));
    await p.evaluate(() => document.getElementById('doneBtn').click());
    await p.waitForTimeout(500);
    const st = await p.evaluate(i => ({ mode: window.__game.S.mode, done: window.__game.S.done[i], x: Math.round(window.__game.P.x) }), i);
    log.push(`LV${i + 1} ${title} | doneCard=${doneShown} | back mode=${st.mode} done=${st.done} x=${st.x}`);
    if (i === 0) { await p.waitForTimeout(900); await p.screenshot({ path: 'g_map_after1.png' }); }
  }
  await p.evaluate(() => { const g = window.__game; g.P.x = 6 * 970 + 540; g.P.y = 560; });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: 'g_end_area.png' });
  await p.keyboard.down('ArrowUp'); await p.waitForTimeout(300); await p.keyboard.up('ArrowUp');
  await p.waitForTimeout(1800);
  const ending = await p.evaluate(() => document.getElementById('ending').classList.contains('show'));
  console.log(log.join('\n'));
  console.log('ENDING:', ending);
  console.log('ERRORS:', errs.length ? errs.join(' | ') : 'none');
  await b.close();
})();
