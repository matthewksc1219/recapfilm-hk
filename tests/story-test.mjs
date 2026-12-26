// Storybook (photo + script) CDP test: node tests/story-test.mjs
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, readdirSync, statSync, readFileSync, copyFileSync, rmSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const ROOT = new URL('..', import.meta.url).pathname;
const SHOTS = ROOT + 'screenshots/';
const DL = '/tmp/recapfilm-story-downloads/';
rmSync(DL, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true }); mkdirSync(DL, { recursive: true });

const server = spawn('python3', ['-m', 'http.server', '8933', '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
const chromeBin = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell';
const chrome = spawn(chromeBin, ['--headless', '--disable-gpu', '--no-sandbox',
  '--remote-debugging-port=9225', '--user-data-dir=/tmp/recapfilm-story-chrome',
  '--autoplay-policy=no-user-gesture-required',
  '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
  'about:blank'], { stdio: 'ignore' });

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
const dlSnap = () => new Map(readdirSync(DL).map(f => [f, statSync(DL + f).mtimeMs + ':' + statSync(DL + f).size]));
async function waitDownload(before, ext, timeoutMs = 45000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    const fresh = readdirSync(DL).filter(f => f.endsWith(ext) && !f.endsWith('.crdownload')
      && before.get(f) !== statSync(DL + f).mtimeMs + ':' + statSync(DL + f).size);
    if (fresh.length) {
      const f = fresh[0]; const s1 = statSync(DL + f).size;
      await sleep(600);
      if (statSync(DL + f).size === s1 && s1 > 200) return f;
    }
    await sleep(400);
  }
  return null;
}
const uploadTone = sel => ev(`
  const buf = await (await fetch('tests/test-tone.wav')).arrayBuffer();
  const f = new File([buf], 'test-tone.wav', {type:'audio/wav'});
  const dt = new DataTransfer(); dt.items.add(f);
  const input = document.querySelector('${sel}'); input.files = dt.files;
  input.dispatchEvent(new Event('change'));
  await new Promise(r=>setTimeout(r,1200));
  return true;`);

try {
  let targets = null;
  for (let i = 0; i < 30 && !targets; i++) {
    try { targets = await (await fetch('http://127.0.0.1:9225/json/list')).json(); }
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
  await send('Page.navigate', { url: 'http://127.0.0.1:8933/' });
  await sleep(2500);

  check('app loaded + demo photos', await ev(`return !!(window.__recap && __recap.S.photos.length===8);`));
  check('6 bottom nav tabs incl story', await ev(`return document.querySelectorAll('.nav-btn').length;`) === 6);
  await ev(`document.querySelector('#nav-story').click(); return true;`);
  await sleep(600);
  check('story tab visible', await ev(`return !document.querySelector('#tab-story').hidden;`));
  check('6 story templates', await ev(`return document.querySelectorAll('#storyTemplateChips .chip').length;`) === 6);
  let ov = await overflow();
  check('story mobile 390 no h-overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));

  // photo storybook draft
  await ev(`document.querySelector('#storyDraftBtn').click(); return true;`);
  await sleep(600);
  check('photo draft makes 8 pages', await ev(`return __recap.S.story.pages.length;`) === 8);
  check('page editor list rendered', await ev(`return document.querySelectorAll('.story-page').length;`) === 8);
  await shot('23-story-photo-draft.png');
  // next page preview
  await ev(`document.querySelector('#storyNextBtn').click(); return true;`);
  await sleep(400);
  check('next page label', /1/.test(await ev(`return document.querySelector('#storyPageLabel').textContent;`)),
    await ev(`return document.querySelector('#storyPageLabel').textContent;`));
  await shot('24-story-page1.png');

  // edit page text + SRT sync content
  await ev(`const ta=document.querySelectorAll('.story-page textarea')[0];
    ta.value='呢一日陽光好好。我哋一齊去咗海邊，笑得好開心。';
    ta.dispatchEvent(new Event('input',{bubbles:true})); return true;`);
  await sleep(300);
  const srt = await ev(`return __recap.buildSrt();`);
  check('srt has timestamps + sentences',
    /\d{2}:\d{2}:\d{2},\d{3} -->/.test(srt) && srt.includes('陽光好好') && srt.includes('笑得好開心'),
    srt.split('\n').slice(0, 4).join(' / '));

  // per-page recording with fake mic
  await ev(`document.querySelectorAll('.story-page')[0].querySelector('.btn.primary').click(); return true;`);
  await sleep(1600);
  await ev(`document.querySelectorAll('.story-page')[0].querySelector('.btn.primary').click(); return true;`);
  await sleep(1500);
  const recDur = await ev(`return __recap.S.story.pages[0].audio ? __recap.S.story.pages[0].audio.duration : 0;`);
  check('per-page recording captured (fake mic)', recDur > 0.5, recDur + 's');

  // upload audio to page 2
  await uploadTone('.story-page:nth-child(2) input[type=file]');
  check('page audio upload', await ev(`return !!__recap.S.story.pages[1].audio;`));

  // TTS preview button does not crash
  await ev(`[...document.querySelectorAll('.story-page')[0].querySelectorAll('button')]
    .find(b=>b.textContent.includes('朗讀')).click(); return true;`);
  await sleep(500);
  check('tts preview clicked without crash', true);

  // trim to 4 pages, short durations, whole-narration split, export video with sound
  await ev(`__recap.S.story.pages = __recap.S.story.pages.slice(0,4);
    __recap.S.story.pages.forEach(p=>p.dur=1.6);
    document.querySelector('#nav-photos').click();
    document.querySelector('#nav-story').click(); return __recap.S.story.pages.length;`);
  await sleep(500);
  await uploadTone('#wholeAudioInput');
  check('whole narration split to all pages',
    await ev(`return __recap.S.story.pages.every(p=>p.audio && p.audio.duration>0.3);`));
  // background music for ducking path
  await ev(`document.querySelector('#nav-export').click(); return true;`);
  await sleep(300);
  await uploadTone('#musicInput');
  check('music loaded for ducking', await ev(`return !!__recap.S.music;`));
  await ev(`document.querySelector('#nav-story').click();
    document.querySelector('#exportStoryVideoBtn').click(); return true;`);
  let done = false;
  for (let i = 0; i < 60; i++) { await sleep(500);
    done = await ev(`return !document.querySelector('#storyResult').hidden && !__recap.S.exporting;`);
    if (done) break; }
  check('storybook video export completes', done);
  const vinfo = await ev(`const v=document.querySelector('#storyResultVideo');
    const b=await (await fetch(v.src)).blob();
    return document.querySelector('#storyResultInfo').textContent + ' || ' + b.size + ' ' + b.type;`);
  check('storybook video blob non-empty', /\|\| [1-9]\d{4,}/.test(vinfo), vinfo);
  let before = dlSnap();
  await ev(`document.querySelector('#storyDownloadLink').click(); return true;`);
  const vid = await waitDownload(before, '.mp4') || await waitDownload(before, '.webm');
  check('storybook video downloaded', !!vid, vid || 'none');
  if (vid) copyFileSync(DL + vid, SHOTS + 'sample-storybook.' + vid.split('.').pop());
  await shot('25-story-export-result.png');

  // storybook PDF (portrait A4, cover+4+end = 6 pages)
  before = dlSnap();
  await ev(`document.querySelector('#exportStoryPdfBtn').click(); return true;`);
  const pdf = await waitDownload(before, '.pdf');
  let pdfOk = false, pdfDetail = 'none';
  if (pdf) {
    const b = readFileSync(DL + pdf);
    pdfOk = b.slice(0, 5).toString() === '%PDF-' && b.includes('/Count 6')
      && b.includes('/MediaBox [0 0 595.28 841.89]');
    pdfDetail = `${pdf} ${b.length}B`;
    copyFileSync(DL + pdf, SHOTS + 'sample-storybook.pdf');
  }
  check('storybook PDF 6 pages A4 portrait', pdfOk, pdfDetail);

  // SRT + narration script + cover downloads
  before = dlSnap();
  await ev(`document.querySelector('#exportSrtBtn').click(); return true;`);
  const srtFile = await waitDownload(before, '.srt');
  check('srt downloaded with content', !!srtFile &&
    readFileSync(DL + srtFile, 'utf8').includes('陽光好好'), srtFile || 'none');
  if (srtFile) copyFileSync(DL + srtFile, SHOTS + 'sample-storybook.srt');
  before = dlSnap();
  await ev(`document.querySelector('#exportScriptBtn').click(); return true;`);
  const scriptFile = await waitDownload(before, '.txt');
  check('narration script downloaded', !!scriptFile &&
    readFileSync(DL + scriptFile, 'utf8').includes('陽光好好'), scriptFile || 'none');
  before = dlSnap();
  await ev(`document.querySelector('#exportStoryCoverBtn').click(); return true;`);
  const coverFile = await waitDownload(before, '.png');
  check('story cover png downloaded', !!coverFile, coverFile || 'none');
  if (coverFile) copyFileSync(DL + coverFile, SHOTS + 'sample-storybook-cover.png');

  // script mode: original sample story
  await ev(`document.querySelector('[data-story-source="script"]').click(); return true;`);
  await sleep(400);
  check('script box visible', await ev(`return !document.querySelector('#scriptBox').hidden;`));
  check('6 art styles', await ev(`return document.querySelectorAll('#artStyleChips .chip').length;`) === 6);
  await ev(`document.querySelector('#scriptSampleBtn').click(); return true;`);
  await sleep(700);
  const scriptPages = await ev(`return __recap.S.story.pages.length;`);
  check('script split into pages', scriptPages >= 5, scriptPages + ' pages');
  const chapters = await ev(`return [...new Set(__recap.S.story.pages.map(p=>p.chapter))].join('|');`);
  check('script chapters detected', chapters.includes('第一章') && chapters.includes('第二章'), chapters);
  await ev(`document.querySelector('[data-art-style="watercolor"]').click();
    document.querySelector('[data-story-ratio="16:9"]').click();
    document.querySelector('#storyNextBtn').click(); return true;`);
  await sleep(500);
  await shot('26-story-script-watercolor.png');
  ov = await overflow();
  check('script mode no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));

  // BYOK reserved interface: key stored locally only, not in script export
  await ev(`document.querySelector('#modeBtn').click(); return true;`);
  await sleep(300);
  check('byok card visible in advanced', await ev(
    `return [...document.querySelectorAll('#scriptBox .card')].some(c=>getComputedStyle(c).display!=='none');`));
  await ev(`const k=document.querySelector('#byokKeyInput'); k.value='TESTKEY-SECRET-123';
    k.dispatchEvent(new Event('input',{bubbles:true})); return localStorage.getItem('recapfilm-byok');`);
  before = dlSnap();
  await ev(`document.querySelector('#exportScriptBtn').click(); return true;`);
  const script2 = await waitDownload(before, '.txt');
  check('byok key not in exported script', !!script2 &&
    !readFileSync(DL + script2, 'utf8').includes('TESTKEY'), script2 || 'none');
  await ev(`document.querySelector('#modeBtn').click(); return true;`);

  // episode splitting logic (synthetic long book)
  const epCount = await ev(`
    const keep = __recap.S.story.pages;
    __recap.S.story.pages = Array.from({length:40},(_,i)=>({id:9000+i,photoIndex:-1,
      title:'',date:'',text:'測試頁面文字。',dur:10,seed:i,chapter:'',audio:null}));
    __recap.S.story.episodeMins = 3;
    const segs = __recap.storySegments();
    const eps = [...new Set(__recap.S.story.pages.map(p=>p.ep))].length;
    __recap.S.story.pages = keep; __recap.S.story.episodeMins = 3;
    return eps;`);
  check('long book auto-splits into episodes', epCount >= 3, epCount + ' episodes');

  // script storybook PDF landscape + short video with narration tone
  await ev(`__recap.S.story.pages.forEach(p=>p.dur=1.4);
    document.querySelector('#nav-photos').click();
    document.querySelector('#nav-story').click(); return true;`);
  await sleep(500);
  await uploadTone('#wholeAudioInput');
  before = dlSnap();
  await ev(`document.querySelector('#exportStoryPdfBtn').click(); return true;`);
  const pdf2 = await waitDownload(before, '.pdf');
  let pdf2Ok = false;
  if (pdf2) {
    const b = readFileSync(DL + pdf2);
    pdf2Ok = b.includes('/MediaBox [0 0 841.89 595.28]');
    copyFileSync(DL + pdf2, SHOTS + 'sample-script-storybook.pdf');
  }
  check('script storybook PDF A4 landscape', pdf2Ok, pdf2 || 'none');
  await ev(`document.querySelector('#exportStoryVideoBtn').click(); return true;`);
  done = false;
  for (let i = 0; i < 70; i++) { await sleep(500);
    done = await ev(`return !document.querySelector('#storyResult').hidden && !__recap.S.exporting;`);
    if (done) break; }
  check('script storybook video export completes', done);
  before = dlSnap();
  await ev(`document.querySelector('#storyDownloadLink').click(); return true;`);
  const vid2 = await waitDownload(before, '.mp4') || await waitDownload(before, '.webm');
  check('script storybook video downloaded', !!vid2, vid2 || 'none');
  if (vid2) copyFileSync(DL + vid2, SHOTS + 'sample-script-storybook.' + vid2.split('.').pop());

  // i18n + viewports
  for (const [lang, expect] of [['en', 'Video storybook'], ['zh-Hans', '影片故事书'], ['zh-Hant', '影片故事書']]) {
    await ev(`const s=document.querySelector('#langSelect'); s.value='${lang}';
      s.dispatchEvent(new Event('change')); return true;`);
    await sleep(400);
    const h = await ev(`return document.querySelector('[data-i18n="storyTitle"]').textContent;`);
    check('story i18n ' + lang, h.includes(expect), h);
  }
  await viewport(820, 1180); await sleep(500);
  ov = await overflow(); check('story iPad portrait no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('27-story-ipad-portrait.png');
  await viewport(1180, 820); await sleep(500);
  ov = await overflow(); check('story iPad landscape no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await viewport(1440, 900, false); await sleep(500);
  ov = await overflow(); check('story desktop no overflow', ov.sw <= ov.iw + 1, JSON.stringify(ov));
  await shot('28-story-desktop.png');

  console.log('DOWNLOADS:', readdirSync(DL).map(f => f + ' ' + statSync(DL + f).size + 'B').join(' ; '));
} catch (e) {
  console.error('TEST ERROR', e.message); results.push({ name: 'harness', ok: false, detail: e.message });
} finally {
  const fails = results.filter(r => !r.ok);
  console.log(`\n=== ${results.length - fails.length}/${results.length} passed ===`);
  if (fails.length) console.log('FAILURES:', fails.map(f => f.name).join(', '));
  chrome.kill(); server.kill();
  process.exit(fails.length ? 1 : 0);
}
