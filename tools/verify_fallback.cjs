const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const ROOT = 'E:\\龟兹小游戏\\guici';
const MIME = {'.html':'text/html; charset=utf-8','.js':'application/javascript','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (err, buf) => { if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, {'Content-Type': MIME[path.extname(p)] || 'application/octet-stream'}); res.end(buf); });
});
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--no-sandbox','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route('**/assets/chapter01/backgrounds/forest_entry/**', r => r.abort());
  await p.goto(`http://127.0.0.1:${port}/deer_king_chapter_demo.html`);
  await p.waitForTimeout(1000);
  const pressE = async () => { await p.keyboard.down('e'); await p.waitForTimeout(160); await p.keyboard.up('e'); await p.waitForTimeout(200); };
  await p.keyboard.down('ArrowRight'); await p.waitForTimeout(2700); await p.keyboard.up('ArrowRight'); await pressE();
  await p.keyboard.down('ArrowRight'); await p.waitForTimeout(3100); await p.keyboard.up('ArrowRight'); await pressE();
  await p.waitForTimeout(500);
  const progress = await p.textContent('#progress');
  await p.screenshot({ path: path.join(ROOT, 'assets/chapter01/backgrounds/forest_entry/preview/fallback_scene2.png') });
  fs.writeFileSync('C:\\Users\\Administrator\\fallback_report.txt', `pageerror=${errs.length?errs.join('|'):'none'}\nprogress=${progress}\n`, 'utf8');
  await b.close(); server.close();
})().catch(e => { fs.writeFileSync('C:\\Users\\Administrator\\fallback_report.txt', 'ERROR: '+e.stack, 'utf8'); server.close(); });
