// CDP test driver (no third-party deps): node tests/cdp-test.mjs
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const ROOT = new URL('..', import.meta.url).pathname;
const SHOTS = ROOT + 'screenshots/';
const DL = '/tmp/recapfilm-downloads/';
mkdirSync(SHOTS, { recursive: true }); mkdirSync(DL, { recursive: true });

const server = spawn('python3', ['-m', 'http.server', '8931', '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
const chromeBin = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell';
const chrome = spawn(chromeBin, ['--headless', '--disable-gpu', '--no-sandbox',
  '--remote-debugging-port=9223', '--user-data-dir=/tmp/recapfilm-chrome',
  '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });

const results = [];
const check = (name, ok, detail='') => { results.push({name, ok, detail}); console.log((ok?'PASS':'FAIL'), name, detail); };

let ws, msgId = 0; const pending = new Map();
function send(method, params={}) {
  return new Promise((res, rej) => { const id = ++msgId; pending.set(id, {res, rej});
    ws.send(JSON.stringify({id, method, params})); });
}
async function ev(expr) {
  const r = await send('Runtime.evaluate', { expression: `(async()=>{ ${expr} })()`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0,500));
  return r.result.value;
}
async function shot(name) {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(SHOTS + name, Buffer.from(r.data, 'base64'));
  console.log('shot', name);
}
async function viewport(w, h, mobile=true) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile });
  await sleep(350);
}
const overflow = () => ev(`return {sw: document.documentElement.scrollWidth, iw: window.innerWidth};`);

try {
  let targets = null;
  for (let i = 0; i < 30 && !targets; i++) {
    try { targets = await (await fetch('http://127.0.0.1:9223/json/list')).json(); }
    catch (e) { await sleep(500); }
  }
  if (!targets) throw new Error('chrome debug port not ready');
  const page = targets.find(t => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id).res(d.result); pending.delete(d.id); } };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL }).catch(()=>{});
  await viewport(390, 844);
  await send('Page.navigate', { url: 'http://127.0.0.1:8931/' });
  await sleep(2500);

  check('app loaded + demo photos', await ev(`return !!(window.__recap && __recap.S.photos.length===8);`));
  check('mime probe', true, await ev(`return String(__recap.pickMime());`));
  let ov = await overflow();
  check('mobile 390 no h-overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('01-mobile-390-preview.png');

  // five layouts, paused mid-way
  const layouts = ['calendar','mosaic','diary','floating','flip'];
  for (let i = 0; i < layouts.length; i++) {
    await ev(`document.querySelectorAll('#layoutChips .chip')[${i}].click();
      __recap.S.playing=false; __recap.S.playT=1.4+ (__recap.totalDuration()-2.8)*0.55; return __recap.S.layout;`);
    await sleep(400);
    const cur = await ev(`return __recap.S.layout;`);
    check('layout ' + layouts[i], cur === layouts[i]);
    await shot(`02-layout-${layouts[i]}.png`);
  }
  // title change + ratio
  await ev(`const ti=document.querySelector('#titleInput'); ti.value='2026 香港回顧'; ti.dispatchEvent(new Event('input',{bubbles:true}));
    document.querySelector('[data-ratio="1:1"]').click(); return true;`);
  await sleep(300);
  let dims = await ev(`const c=document.querySelector('#previewCanvas'); return c.width+'x'+c.height;`);
  check('ratio 1:1 canvas', dims === '540x540', dims);
  await shot('03-ratio-1x1.png');
  await ev(`document.querySelector('[data-ratio="16:9"]').click(); return true;`);
  await sleep(300);
  dims = await ev(`const c=document.querySelector('#previewCanvas'); return c.width+'x'+c.height;`);
  check('ratio 16:9 canvas', dims === '540x304', dims);
  await ev(`document.querySelector('[data-ratio="9:16"]').click();
    document.querySelectorAll('#layoutChips .chip')[0].click(); return true;`);

  // safe zone
  await ev(`document.querySelector('#safeZoneCheck').click(); __recap.S.playT=4; return true;`);
  await sleep(300); await shot('04-safe-zone.png');
  await ev(`document.querySelector('#safeZoneCheck').click(); return true;`);

  // languages
  for (const [lang, expect] of [['en','Turn photos'],['zh-Hans','把照片变成'],['zh-Hant','把相片變成']]) {
    await ev(`const s=document.querySelector('#langSelect'); s.value='${lang}'; s.dispatchEvent(new Event('change')); return true;`);
    await sleep(300);
    const hero = await ev(`return document.querySelector('[data-i18n="heroTitle"]').textContent;`);
    check('i18n ' + lang, hero.includes(expect), hero);
  }
  await shot('05-mobile-zh-hant.png');

  // advanced mode
  await ev(`document.querySelector('#modeBtn').click(); return true;`);
  await sleep(250);
  check('advanced mode shows adv fields', await ev(
    `return document.body.classList.contains('advanced') && getComputedStyle(document.querySelector('#subtitleInput').closest('.field')).display!=='none';`));
  // photos tab + delete + undo/redo
  await ev(`document.querySelector('#nav-photos').click(); return true;`);
  await sleep(400); await shot('06-mobile-photos-advanced.png');
  ov = await overflow(); check('photos tab no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await ev(`document.querySelectorAll('.photo-item .icon-btn.danger')[0].click(); return __recap.S.photos.length;`);
  await sleep(200);
  check('delete photo', await ev(`return __recap.S.photos.length;`) === 7);
  await ev(`document.querySelector('#undoBtn').click(); return true;`); await sleep(200);
  check('undo restores', await ev(`return __recap.S.photos.length;`) === 8);
  await ev(`document.querySelector('#redoBtn').click(); return true;`); await sleep(200);
  check('redo deletes', await ev(`return __recap.S.photos.length;`) === 7);
  await ev(`document.querySelector('#undoBtn').click(); return true;`); await sleep(200);

  // layout tab cards
  await ev(`document.querySelector('#nav-layout').click(); return true;`);
  await sleep(500); await shot('07-mobile-layout-cards.png');
  check('5 layout cards', await ev(`return document.querySelectorAll('.layout-card').length;`) === 5);

  // auto recap
  await ev(`document.querySelector('#nav-preview').click(); document.querySelector('#autoBtn').click(); return true;`);
  await sleep(500);
  const autoTitle = await ev(`return __recap.S.title + '|' + __recap.S.layout;`);
  check('auto recap sets title/layout', autoTitle.length > 5, autoTitle);
  await shot('08-after-auto.png');

  // shorten for export: perSec 0.5, cards off => 4s
  await ev(`const r=document.querySelector('#perSecRange'); r.value='0.5'; r.dispatchEvent(new Event('input',{bubbles:true}));
    if(__recap.S.titleCard) document.querySelector('#titleCardCheck').click();
    if(__recap.S.endCard) document.querySelector('#endCardCheck').click();
    document.querySelector('#nav-export').click(); return __recap.totalDuration();`);
  await sleep(500);
  const probe = await ev(`return document.querySelector('#probeList').innerText;`);
  check('probe shows format/duration', /MP4|WebM/.test(probe), probe.replace(/\n/g,' / '));
  await shot('09-mobile-export-probe.png');

  // export video (no music)
  const before = new Map(existsSync(DL) ? readdirSync(DL).map(f=>[f,statSync(DL+f).mtimeMs+':'+statSync(DL+f).size]) : []);
  await ev(`document.querySelector('#exportVideoBtn').click(); return true;`);
  let done = false;
  for (let i = 0; i < 40; i++) { await sleep(500);
    done = await ev(`return !document.querySelector('#exportResult').hidden;`);
    if (done) break; }
  check('export video completes', done);
  const info = await ev(`const v=document.querySelector('#resultVideo');
    const b=await (await fetch(v.src)).blob();
    return document.querySelector('#resultInfo').textContent + ' || blob ' + b.size + ' ' + b.type;`);
  check('export blob non-empty', /blob [1-9]\d{4,}/.test(info), info);
  await shot('10-export-result.png');
  await ev(`document.querySelector('#downloadLink').click(); return true;`);
  await sleep(1500);
  const files1 = readdirSync(DL).filter(f => before.get(f) !== statSync(DL+f).mtimeMs+':'+statSync(DL+f).size);
  check('video file downloaded', files1.length >= 1, files1.join(','));

  // cover PNG
  await ev(`document.querySelector('#exportCoverBtn').click(); return true;`);
  for (let i = 0; i < 12; i++) { await sleep(500);
    if (readdirSync(DL).some(f => f.endsWith('.png'))) break; }
  const files2 = readdirSync(DL);
  check('cover png downloaded', files2.some(f => f.endsWith('.png')), files2.join(','));

  // music mix export
  const musicOk = await ev(`
    const buf = await (await fetch('tests/test-tone.wav')).arrayBuffer();
    const f = new File([buf], 'test-tone.wav', {type:'audio/wav'});
    const dt = new DataTransfer(); dt.items.add(f);
    const mi = document.querySelector('#musicInput'); mi.files = dt.files;
    mi.dispatchEvent(new Event('change'));
    await new Promise(r=>setTimeout(r,900));
    return document.querySelector('#musicStatus').textContent + ' | ' + document.querySelector('#probeList').innerText.replace(/\\n/g,' / ');`);
  check('music loaded + probe loop note', musicOk.includes('test-tone'), musicOk);
  await ev(`document.querySelector('#exportVideoBtn').click(); return true;`);
  done = false;
  for (let i = 0; i < 40; i++) { await sleep(500);
    done = await ev(`return !document.querySelector('#exportResult').hidden && !__recap.S.exporting;`);
    if (done) break; }
  check('export with music completes', done);
  await ev(`document.querySelector('#downloadLink').click(); return true;`);
  await sleep(1500);

  // iPad portrait / landscape / desktop
  await ev(`document.querySelector('#nav-preview').click(); __recap.S.playing=true; return true;`);
  await viewport(820, 1180); await sleep(600);
  ov = await overflow(); check('iPad portrait no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('11-ipad-portrait.png');
  await viewport(1180, 820); await sleep(600);
  ov = await overflow(); check('iPad landscape no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('12-ipad-landscape.png');
  await viewport(1440, 900, false); await sleep(600);
  ov = await overflow(); check('desktop no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('13-desktop.png');

  // manifest + SW
  const mani = await ev(`const m=await (await fetch('manifest.webmanifest')).json();
    const reg=await navigator.serviceWorker.getRegistration();
    return m.name+'|'+m.display+'|icons:'+m.icons.length+'|sw:'+!!reg;`);
  check('manifest + service worker', mani.includes('standalone') && mani.includes('sw:true'), mani);

  // a11y toggles
  await viewport(390, 844);
  await ev(`document.querySelector('#nav-export').click();
    document.querySelector('#largeTextCheck').click();
    document.querySelector('#contrastCheck').click(); return true;`);
  await sleep(400); await shot('14-large-text-contrast.png');
  ov = await overflow(); check('large text no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));

  const dlFiles = readdirSync(DL).map(f => f + ' ' + statSync(DL + f).size + 'B');
  console.log('DOWNLOADS:', dlFiles.join(' ; '));
} catch (e) {
  console.error('TEST ERROR', e.message); results.push({name:'harness', ok:false, detail:e.message});
} finally {
  const fails = results.filter(r => !r.ok);
  console.log(`\n=== ${results.length - fails.length}/${results.length} passed ===`);
  if (fails.length) console.log('FAILURES:', fails.map(f => f.name).join(', '));
  chrome.kill(); server.kill();
  process.exit(fails.length ? 1 : 0);
}
