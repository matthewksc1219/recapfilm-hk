// Poster + anniversary CDP test (no third-party deps): node tests/poster-test.mjs
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, readdirSync, statSync, readFileSync, copyFileSync, rmSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const ROOT = new URL('..', import.meta.url).pathname;
const SHOTS = ROOT + 'screenshots/';
const DL = '/tmp/recapfilm-poster-downloads/';
rmSync(DL, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true }); mkdirSync(DL, { recursive: true });

const server = spawn('python3', ['-m', 'http.server', '8932', '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
const chromeBin = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell';
const chrome = spawn(chromeBin, ['--headless', '--disable-gpu', '--no-sandbox',
  '--remote-debugging-port=9224', '--user-data-dir=/tmp/recapfilm-poster-chrome',
  '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log((ok ? 'PASS' : 'FAIL'), name, detail); };

let ws, msgId = 0; const pending = new Map();
function send(method, params = {}) {
  return new Promise((res, rej) => { const id = ++msgId; pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params })); });
}
async function ev(expr) {
  const r = await send('Runtime.evaluate', { expression: `(async()=>{ ${expr} })()`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 600));
  return r.result.value;
}
async function shot(name) {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(SHOTS + name, Buffer.from(r.data, 'base64'));
  console.log('shot', name);
}
async function viewport(w, h, mobile = true) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile });
  await sleep(350);
}
const overflow = () => ev(`return {sw: document.documentElement.scrollWidth, iw: window.innerWidth};`);
const dlSet = () => new Map(readdirSync(DL).map(f => [f, statSync(DL + f).mtimeMs + ':' + statSync(DL + f).size]));
async function waitDownload(before, ext, timeoutMs = 30000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    const fresh = readdirSync(DL).filter(f => f.endsWith(ext) && !f.endsWith('.crdownload')
      && before.get(f) !== statSync(DL + f).mtimeMs + ':' + statSync(DL + f).size);
    if (fresh.length) {
      const f = fresh[0]; const s1 = statSync(DL + f).size;
      await sleep(600);
      if (statSync(DL + f).size === s1 && s1 > 1000) return f;
    }
    await sleep(400);
  }
  return null;
}
function pngDims(path) {
  const b = readFileSync(path);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), size: b.length,
    magic: b.slice(1, 4).toString() === 'PNG' };
}

try {
  let targets = null;
  for (let i = 0; i < 30 && !targets; i++) {
    try { targets = await (await fetch('http://127.0.0.1:9224/json/list')).json(); }
    catch (e) { await sleep(500); }
  }
  if (!targets) throw new Error('chrome debug port not ready');
  const page = targets.find(t => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id).res(d.result); pending.delete(d.id); } };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL }).catch(() => {});
  await viewport(390, 844);
  await send('Page.navigate', { url: 'http://127.0.0.1:8932/' });
  await sleep(2500);

  check('app loaded + demo photos', await ev(`return !!(window.__recap && __recap.S.photos.length===8);`));
  check('6 bottom nav tabs incl poster', await ev(`return document.querySelectorAll('.nav-btn').length;`) === 6);
  await ev(`document.querySelector('#nav-poster').click(); return true;`);
  await sleep(700);
  check('poster tab visible', await ev(`return !document.querySelector('#tab-poster').hidden;`));
  check('4 poster layout cards', await ev(`return document.querySelectorAll('#posterCards .layout-card').length;`) === 4);
  check('10 occasion chips', await ev(`return document.querySelectorAll('#occasionChips .chip').length;`) === 10);
  check('5 poster size chips', await ev(`return document.querySelectorAll('#posterSizeChips .chip').length;`) === 5);
  check('blessing preset chips', await ev(`return document.querySelectorAll('#blessingChips .chip').length;`) === 3);
  let ov = await overflow();
  check('poster mobile 390 no h-overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('15-poster-mobile-year12.png');

  // spread demo dates across the year for a realistic 12-month poster
  await ev(`__recap.S.photos.forEach((p,i)=>{ p.date = __recap.S.year + '-' + String((i%12)+1).padStart(2,'0') + '-15'; });
    document.querySelector('#nav-photos').click();
    document.querySelector('#nav-poster').click(); return true;`);
  await sleep(700);

  // each poster layout: preview + real PNG export at a chosen size
  const plan = [
    ['year12', 'a4p', 2480, 3508],
    ['collage', 'ig45', 2160, 2700],
    ['mosaic', 'story', 2160, 3840],
    ['diary', 'square', 2160, 2160],
  ];
  for (const [layout, size, ew, eh] of plan) {
    await ev(`document.querySelector('[data-poster-layout="${layout}"]').click();
      document.querySelector('[data-poster-size="${size}"]').click(); return true;`);
    await sleep(500);
    check('poster layout ' + layout, await ev(`return __recap.S.posterLayout;`) === layout);
    await shot(`16-poster-${layout}.png`);
    const before = dlSet();
    await ev(`document.querySelector('#exportPosterPngBtn').click(); return true;`);
    const f = await waitDownload(before, '.png', 45000);
    const d = f ? pngDims(DL + f) : null;
    check(`export PNG ${layout} ${size} ${ew}x${eh}`,
      !!d && d.magic && d.w === ew && d.h === eh && d.size > 50000,
      f ? `${f} ${d.w}x${d.h} ${d.size}B` : 'no download');
    if (layout === 'year12' && f) copyFileSync(DL + f, SHOTS + 'sample-poster-year12.png');
  }

  // A4 landscape size
  await ev(`document.querySelector('[data-poster-layout="year12"]').click();
    document.querySelector('[data-poster-size="a4l"]').click(); return true;`);
  await sleep(500);
  const pc = await ev(`const c=document.querySelector('#posterCanvas'); return c.width+'x'+c.height;`);
  check('a4 landscape preview aspect', (() => { const [w, h] = pc.split('x').map(Number); return w > h; })(), pc);
  await shot('17-poster-a4-landscape.png');

  // PDF export (A4 portrait)
  await ev(`document.querySelector('[data-poster-size="a4p"]').click(); return true;`);
  await sleep(400);
  let before = dlSet();
  await ev(`document.querySelector('#exportPosterPdfBtn').click(); return true;`);
  const pdf = await waitDownload(before, '.pdf', 45000);
  let pdfOk = false, pdfDetail = 'no download';
  if (pdf) {
    const b = readFileSync(DL + pdf);
    pdfOk = b.slice(0, 5).toString() === '%PDF-' && b.includes('/MediaBox [0 0 595.28 841.89]') && b.length > 50000;
    pdfDetail = `${pdf} ${b.length}B`;
    copyFileSync(DL + pdf, SHOTS + 'sample-poster.pdf');
  }
  check('export PDF A4 portrait valid header/mediabox', pdfOk, pdfDetail);
  check('poster status shows PDF done', /PDF/.test(await ev(`return document.querySelector('#posterStatus').textContent;`)));

  // anniversary mode: wedding, names, date 5 years ago today
  await ev(`document.querySelector('[data-occasion="wedding"]').click();
    const d=new Date(); d.setFullYear(d.getFullYear()-5);
    const iso=d.toISOString().slice(0,10);
    const di=document.querySelector('#occDateInput'); di.value=iso;
    di.dispatchEvent(new Event('change',{bubbles:true}));
    const ni=document.querySelector('#occNamesInput'); ni.value='阿明 ♥ 阿欣';
    ni.dispatchEvent(new Event('input',{bubbles:true}));
    return iso;`);
  await sleep(500);
  const hint = await ev(`return document.querySelector('#occMilestoneHint').textContent;`);
  check('anniversary milestone 5 years + days together',
    hint.includes('5 周年') && /相伴 18\d\d 日/.test(hint), hint);
  await ev(`document.querySelectorAll('#blessingChips .chip')[0].click(); return true;`);
  await sleep(300);
  check('blessing preset applied', (await ev(`return __recap.S.blessing;`)).length > 3,
    await ev(`return __recap.S.blessing;`));
  await ev(`document.querySelector('#posterAutoBtn').click(); return true;`);
  await sleep(600);
  const autoState = await ev(`return __recap.S.posterLayout+'|'+__recap.S.title;`);
  check('poster auto picks collage + shared title', autoState.startsWith('collage|') && autoState.includes('阿明'), autoState);
  await shot('18-poster-anniversary.png');
  before = dlSet();
  await ev(`document.querySelector('[data-poster-size="ig45"]').click();
    document.querySelector('#exportPosterPngBtn').click(); return true;`);
  const anniv = await waitDownload(before, '.png', 45000);
  const ad = anniv ? pngDims(DL + anniv) : null;
  check('anniversary poster PNG export', !!ad && ad.w === 2160 && ad.h === 2700,
    anniv ? `${anniv} ${ad.w}x${ad.h} ${ad.size}B` : 'no download');
  if (anniv) copyFileSync(DL + anniv, SHOTS + 'sample-poster-anniversary.png');

  // advanced fine-tune: margin / border / dates / fit
  await ev(`document.querySelector('#modeBtn').click(); return true;`);
  await sleep(300);
  check('advanced poster controls visible', await ev(
    `return getComputedStyle(document.querySelector('#posterMarginRange').closest('.field')).display!=='none';`));
  await ev(`const r=document.querySelector('#posterMarginRange'); r.value='90';
    r.dispatchEvent(new Event('input',{bubbles:true}));
    document.querySelector('#posterBorderCheck').click();
    document.querySelector('#posterDatesCheck').click();
    document.querySelector('#posterFitChips [data-fit="blur"]').click(); return true;`);
  await sleep(400);
  const adv = await ev(`return [__recap.S.posterMargin,__recap.S.posterBorder,__recap.S.posterDates,__recap.S.fit].join('|');`);
  check('advanced margin/border/dates/fit applied', adv === '90|false|false|blur', adv);
  await shot('19-poster-advanced.png');
  await ev(`document.querySelector('#modeBtn').click();
    document.querySelector('#posterBorderCheck').click();
    document.querySelector('#posterDatesCheck').click(); return true;`);

  // i18n poster labels
  for (const [lang, expect] of [['en', 'Recap poster'], ['zh-Hans', '回顾海报'], ['zh-Hant', '回顧海報']]) {
    await ev(`const s=document.querySelector('#langSelect'); s.value='${lang}';
      s.dispatchEvent(new Event('change')); return true;`);
    await sleep(400);
    const h = await ev(`return document.querySelector('[data-i18n="posterTitle"]').textContent;`);
    check('poster i18n ' + lang, h === expect, h);
  }

  // share fallback (headless: no file share -> download)
  before = dlSet();
  await ev(`document.querySelector('#sharePosterBtn').click(); return true;`);
  const shared = await waitDownload(before, '.png', 30000);
  check('share poster falls back to download', !!shared, shared || 'no download');

  // viewports
  await viewport(820, 1180); await sleep(600);
  ov = await overflow(); check('poster iPad portrait no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('20-poster-ipad-portrait.png');
  await viewport(1180, 820); await sleep(600);
  ov = await overflow(); check('poster iPad landscape no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('21-poster-ipad-landscape.png');
  await viewport(1440, 900, false); await sleep(600);
  ov = await overflow(); check('poster desktop no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('22-poster-desktop.png');

  // one tap: video + poster (shorten video first)
  await viewport(390, 844);
  await ev(`const r=document.querySelector('#perSecRange'); r.value='0.5';
    r.dispatchEvent(new Event('input',{bubbles:true}));
    if(__recap.S.titleCard) document.querySelector('#titleCardCheck').click();
    if(__recap.S.endCard) document.querySelector('#endCardCheck').click();
    document.querySelector('#nav-poster').click(); return __recap.totalDuration();`);
  await sleep(400);
  before = dlSet();
  await ev(`document.querySelector('#bothBtn').click(); return true;`);
  const bothPng = await waitDownload(before, '.png', 45000);
  let videoDone = false;
  for (let i = 0; i < 40; i++) { await sleep(500);
    videoDone = await ev(`return !document.querySelector('#exportResult').hidden && !__recap.S.exporting;`);
    if (videoDone) break; }
  check('one-tap video + poster', !!bothPng && videoDone, `png=${bothPng} video=${videoDone}`);

  const dlFiles = readdirSync(DL).map(f => f + ' ' + statSync(DL + f).size + 'B');
  console.log('DOWNLOADS:', dlFiles.join(' ; '));
} catch (e) {
  console.error('TEST ERROR', e.message); results.push({ name: 'harness', ok: false, detail: e.message });
} finally {
  const fails = results.filter(r => !r.ok);
  console.log(`\n=== ${results.length - fails.length}/${results.length} passed ===`);
  if (fails.length) console.log('FAILURES:', fails.map(f => f.name).join(', '));
  chrome.kill(); server.kill();
  process.exit(fails.length ? 1 : 0);
}
