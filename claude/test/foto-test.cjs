// node foto.cjs <html> <uit.png> <samples> [js-voor-foto]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const DEPS = process.env.DEPS || path.join(__dirname, 'deps/node_modules');
const [html, uit, n, js] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 900, height: 560 } });
  p.on('pageerror', e => console.log('pageerror', e.message));
  p.on('console', m => { if (m.type() === 'error') console.log('err', m.text()); });
  await p.route('https://cdn.jsdelivr.net/npm/**', r => {
    const u = new URL(r.request().url()).pathname.replace(/^\/npm\//, '');
    const m = u.match(/^(@[^/]+\/[^@/]+|[^@/]+)@[^/]+\/(.*)$/);
    r.fulfill({ body: fs.readFileSync(path.join(DEPS, m[1], m[2])), contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' } });
  });
  await p.goto('file://' + path.resolve(html));
  await p.waitForFunction(() => window.__motor, null, { timeout: 60000 });
  await p.waitForFunction(() => !window.__motor.omgevingLaadt, null, { timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(4000);
  await p.evaluate(() => { const M = window.__motor; M.camera.position.set(7.5, 5.0, 15.5); M.controls.target.set(0, 2.6, 0); M.controls.update(); });
  if (js) await p.evaluate(js);
  await p.keyboard.press('KeyF');
  await p.waitForFunction(n => window.__motor.pt && window.__motor.pt.samples >= n, +n, { timeout: 900000, polling: 2000 });
  await p.screenshot({ path: uit }); console.log(uit, await p.textContent('#fotoStatus'));
  await b.close();
})();
