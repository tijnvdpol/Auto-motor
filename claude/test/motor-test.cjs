// Gebruik: node test.cjs <html> <uitmap> [--foto] [--explode] [--show]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
// Lokale npm-kopieën: zet DEPS naar een map met node_modules (three, three-gpu-pathtracer, three-mesh-bvh, @pmndrs/assets)
const DEPS = process.env.DEPS || path.join(__dirname, 'deps/node_modules');
const [html, uit] = process.argv.slice(2);
const opt = new Set(process.argv.slice(4));
fs.mkdirSync(uit, { recursive: true });
const STANDPUNTEN = {
  start: null,
  schuin: { pos: [7.5, 5.0, 15.5], doel: [0, 2.6, 0] },
  blower: { pos: [6.2, 10.2, 10.5], doel: [0, 5.9, 0.6] },
  achter: { pos: [-9.5, 7.5, -14], doel: [0, 2.4, 0] },
  links: { pos: [16, 3.5, 2], doel: [0, 2.2, 0] },
};
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 760 } });
  const fouten = [];
  p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !m.text().includes('GPU stall')) fouten.push(`[${m.type()}] ${m.text()}`); if (m.text().startsWith('[') && !m.text().includes('GPU stall')) console.log('  console:', m.text()); });
  p.on('pageerror', e => fouten.push('[pageerror] ' + e.message));
  await p.route('https://cdn.jsdelivr.net/npm/**', r => {
    const u = new URL(r.request().url()).pathname.replace(/^\/npm\//, '');
    const m = u.match(/^(@[^/]+\/[^@/]+|[^@/]+)@[^/]+\/(.*)$/);
    const f = path.join(DEPS, m[1], m[2]);
    if (!fs.existsSync(f)) { console.log('  ONTBREEKT', f); return r.abort(); }
    r.fulfill({ body: fs.readFileSync(f), contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' } });
  });
  await p.goto('file://' + path.resolve(html));
  await p.waitForFunction(() => window.__motor, null, { timeout: 60000 });
  await p.waitForFunction(() => !window.__motor.omgevingLaadt, null, { timeout: 60000 }).catch(() => {});
  // headless is traag: de motor zet zichzelf op 'laag'. Wachten tot dat gebeurd is en terugzetten naar 'hoog'.
  await p.waitForFunction(() => document.getElementById('kwaliteit').textContent.includes('laag'), null, { timeout: 40000 }).catch(() => {});
  if ((await p.textContent('#kwaliteit')).includes('laag')) await p.click('#kwaliteit');
  await p.waitForTimeout(2000);
  const zet = async s => {
    await p.evaluate(s => { const M = window.__motor; if (s) { M.camera.position.set(...s.pos); M.controls.target.set(...s.doel); } else { M.camera.position.set(12.2, 7.3, 14.4); M.controls.target.set(0, 2.3, -0.2); } M.controls.update(); }, s);
    await p.waitForTimeout(1500);
  };
  for (const [naam, s] of Object.entries(STANDPUNTEN)) { await zet(s); await p.screenshot({ path: `${uit}/${naam}.png` }); }
  const fps = await p.textContent('#fps'); console.log('statusregel:', fps);
  // Controle per onderdeel: info-tekst, explode-instelling en raakbaar met de muis
  const rapport = await p.evaluate(() => {
    const M = window.__motor, uit = [];
    const groepen = new Map();
    for (const o of M.onderdelen) { const k = o.id.split('_')[0]; if (!groepen.has(k)) groepen.set(k, o); }
    for (const [k, o] of groepen) {
      const info = M.infoVan ? M.infoVan(o) : '?';
      uit.push(`${k}: info=${info ? 'ja' : 'NEE'} explode=${o.explode ? 'ja' : 'NEE'}`);
    }
    return uit;
  });
  const zonder = rapport.filter(r => r.includes('NEE'));
  console.log('onderdeelgroepen:', rapport.length, zonder.length ? 'ZONDER info/explode: ' + zonder.join(' | ') : '(allemaal info + explode)');
  if (opt.has('--raak')) {
    await zet(STANDPUNTEN.start);
    const ids = process.argv.find(a => a.startsWith('--ids='))?.slice(6).split(',') ?? [];
    for (const id of ids) {
      const r = await p.evaluate(id => {
        const M = window.__motor, o = M.onderdelen.find(o => o.id.startsWith(id));
        if (!o) return 'onbekend';
        const v = new M.THREE.Vector3();
        for (const m of o.meshes) { const pos = m.geometry.attributes.position;
          for (let i = 0; i < pos.count; i += Math.max(1, Math.floor(pos.count / 300))) {
            v.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).project(M.camera);
            const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight;
            const h = M.raak(x, y); if (h && h.id.split('_')[0] === o.id.split('_')[0]) return 'raak (' + h.label + ')';
          } }
        return 'NIET RAAKBAAR vanuit start';
      }, id);
      console.log(`  ${id}: ${r}`);
    }
  }
  if (opt.has('--explode')) {
    await p.evaluate(() => window.__motor.zetExplodeDirect(1));
    await p.evaluate(() => { const M = window.__motor; M.camera.position.set(21, 13, 27); M.controls.target.set(0, 4.6, 0); M.controls.update(); });
    await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/explode.png` });
    await p.evaluate(() => { const M = window.__motor; M.camera.position.set(22, 6, 3); M.controls.target.set(0, 4, 0); M.controls.update(); });
    await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/explode-zij.png` });
    await p.evaluate(() => { const M = window.__motor; M.camera.position.set(2, 6, 24); M.controls.target.set(0, 4, 0); M.controls.update(); });
    await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/explode-voor.png` });
    await p.evaluate(() => window.__motor.zetExplodeDirect(0));
  }
  if (opt.has('--show')) {
    await p.keyboard.press('KeyS');
    for (const t of [15, 18, 21, 24, 27, 30]) { await p.evaluate(t => { window.__motor.naarShowTijd(t); window.__motor.zetExplodeDirect(t >= 12 && t < 33 ? 1 : 0); }, t); await p.waitForTimeout(1500); await p.screenshot({ path: `${uit}/show-${t}.png` }); }
    await p.keyboard.press('Escape');
  }
  if (opt.has('--foto')) {
    await zet(STANDPUNTEN.schuin);
    await p.keyboard.press('KeyF');
    const t0 = Date.now();
    await p.waitForFunction(() => window.__motor.pt && window.__motor.pt.samples >= 30, null, { timeout: 900000, polling: 2000 }).catch(e => console.log('foto timeout', e.message));
    console.log('foto:', await p.textContent('#fotoStatus'), `${Math.round((Date.now() - t0) / 1000)} s`);
    await p.screenshot({ path: `${uit}/foto.png` });
  }
  console.log('console-fouten/waarschuwingen:', fouten.length ? '\n  ' + fouten.join('\n  ') : 'geen');
  await b.close();
})();
