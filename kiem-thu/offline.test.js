// Kiểm thử chế độ offline.  Chạy:  PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS=1 node kiem-thu/offline.test.js [phone]
// Cần Node.js + Playwright (npm i -D playwright && npx playwright install chromium). Ảnh chụp + kết quả lưu ở kiem-thu/ket-qua/
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'ket-qua'); fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith('/DAUANBATO/')) { res.writeHead(404); return res.end(); }
  p = p.slice('/DAUANBATO/'.length) || 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(8765);

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const BASE = 'http://localhost:8765/DAUANBATO/';
const results = [];
const check = (name, ok, extra) => { results.push({ name, ok, extra }); console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name + (extra ? ' | ' + extra : '')); };

(async () => {
  const phone = process.argv[2] === 'phone';
  const tag = phone ? 'phone' : 'desktop';
  const browser = await chromium.launch();
  const ctx = await browser.newContext(phone ? { ...devices['Pixel 7'] } : { viewport: { width: 1366, height: 800 } });
  let tileHits = 0, netDown = false;
  await ctx.route(/tile\.openstreetmap\.org|server\.arcgisonline\.com/, r => { tileHits++; if (netDown) return r.abort('internetdisconnected'); r.fulfill({ status: 200, contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: PNG }); });
  const ext = new Set();
  ctx.on('request', r => { const u = new URL(r.url()); if (u.host !== 'localhost:8765' && !/openstreetmap|arcgisonline/.test(u.host)) ext.add(u.host); });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));

  // ---- Lần 1: CÓ mạng ----
  await page.goto(BASE + 'index.html');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.fill('#nickInput', 'KiemThu');
  await page.click('#nickForm button[type=submit]');
  await page.waitForTimeout(2500);
  const onlineTiles = await page.$$eval('.leaflet-tile-loaded', a => a.length);
  await page.waitForFunction(async () => { const c = await caches.open('batomap-media-v1'); return (await c.keys()).filter(k => k.url.includes('images/sites')).length >= 30; }, null, { timeout: 30000 });
  check('Có mạng lần đầu: cài service worker, tự lưu 30 ảnh địa điểm', true, 'ô bản đồ đã hiện: ' + onlineTiles);
  // Không bấm nút nào: thuyết minh phải tự được lưu ở nền
  const t0 = Date.now();
  await page.waitForFunction(async () => { const c = await caches.open('batomap-media-v1'); return (await c.keys()).filter(k => /audio\/[^/]+\.mp3$/.test(k.url) && !/nhac-nen/.test(k.url)).length >= 11; }, null, { timeout: 60000 });
  check('Thuyết minh 11/11 tệp tự lưu ở nền, không cần bấm nút', true, ((Date.now() - t0) / 1000).toFixed(1) + ' giây (máy chủ nội bộ)');
  await page.click('[data-mode=stats]');
  await page.waitForFunction(() => /Thuyết minh: <b>11\/11/.test((document.getElementById('offStatus') || {}).innerHTML || ''), null, { timeout: 10000 });
  await page.screenshot({ path: OUT + '/' + tag + '-online-stats.png' });
  check('Không gọi máy chủ ngoài nào (trừ ô bản đồ, Supabase)', [...ext].filter(h => !/supabase/.test(h)).length === 0, [...ext].join(', ') || 'không có');

  // ---- Lần 2: MẤT mạng ----
  await ctx.setOffline(true); netDown = true;
  const hitsBefore = tileHits;
  const t1 = Date.now();
  await page.reload();
  await page.waitForLoadState('load');
  check('Mất mạng: index.html vẫn mở được', (await page.title()).includes('Ba Tơ'), 'tải xong trong ' + (Date.now() - t1) + ' ms');
  check('Mất mạng: thư viện bản đồ Leaflet có sẵn', await page.evaluate(() => typeof L !== 'undefined'));
  check('Mất mạng: không hiện hộp báo thiếu tệp', !(await page.$('#canhBaoThieuTep')));
  const fontsOk = await page.evaluate(async () => { await document.fonts.ready; const st = []; for (const f of document.fonts) { try { await f.load(); st.push('ok ' + f.family + ' ' + f.weight + ' ' + f.style + ' ' + f.unicodeRange.slice(0,8)); } catch (e) { st.push('FAIL ' + f.family + ' ' + f.weight + ' ' + f.style + ' ' + f.unicodeRange.slice(0,8)); } } const c = []; for (const k of await caches.keys()) c.push(k + ':' + (await (await caches.open(k)).keys()).filter(r => /woff2/.test(r.url)).length); return st.filter(x => x.startsWith('FAIL')).join(' / ') + ' || ' + c.join(' ') + ' || okcount ' + st.filter(x => x.startsWith('ok')).length; });
  check('Mất mạng: phông chữ tiếng Việt tải được', fontsOk.startsWith(' ||'), fontsOk.split(' || ').pop().replace('okcount', 'tải được') + ' kiểu chữ');
  if (await page.isVisible('#nickInput')) { await page.fill('#nickInput', 'KiemThu'); await page.click('#nickForm button[type=submit]'); }
  await page.waitForTimeout(2000);
  const pins = await page.$$eval('.pin', a => a.length);
  check('Mất mạng: đủ ghim địa điểm trên bản đồ', pins >= 11, pins + ' ghim');
  const tiles = await page.$$eval('.leaflet-tile', a => a.length);
  const loaded = await page.$$eval('.leaflet-tile-loaded', a => a.length);
  check('Mất mạng: ô bản đồ đã xem lấy lại từ bộ nhớ', loaded > 0 && tileHits === hitsBefore, loaded + '/' + tiles + ' ô hiện, ' + (tileHits - hitsBefore) + ' lần ra mạng');
  await page.screenshot({ path: OUT + '/' + tag + '-offline-map.png' });
  // phóng to sâu → ô chưa từng xem
  await page.evaluate(() => { const m = document.querySelector('.leaflet-control-zoom-in'); for (let i = 0; i < 3; i++) m.click(); });
  await page.waitForTimeout(1500);
  const blank = await page.$$eval('.leaflet-tile', a => a.filter(t => t.complete && t.naturalWidth === 256).length);
  check('Mất mạng: ô chưa xem hiện ô xám báo "Chưa có bản đồ offline" (không vỡ trang)', blank > 0, blank + ' ô xám');
  await page.screenshot({ path: OUT + '/' + tag + '-offline-zoom.png' });
  await page.evaluate(() => { const m = document.querySelector('.leaflet-control-zoom-out'); for (let i = 0; i < 3; i++) m.click(); });
  await page.waitForTimeout(800);
  await page.click('.pin');
  await page.waitForTimeout(1500);
  const imgs = await page.$$eval('.gallery img', a => a.map(i => i.complete && i.naturalWidth > 0));
  check('Mất mạng: ảnh địa điểm hiện đủ', imgs.length > 0 && imgs.every(Boolean), imgs.filter(Boolean).length + '/' + imgs.length + ' ảnh');
  await page.screenshot({ path: OUT + '/' + tag + '-offline-site.png' });
  const aud = await page.evaluate(async () => {
    const a = new Audio('audio/don-ba-to.mp3'); a.muted = true;
    return await new Promise(r => { a.oncanplay = () => r('ok, dài ' + a.duration.toFixed(0) + ' giây'); a.onerror = () => r('lỗi'); a.load(); setTimeout(() => r('hết giờ'), 8000); });
  });
  check('Mất mạng: thuyết minh mp3 phát được', aud.startsWith('ok'), aud);
  const seek = await page.evaluate(async () => {
    const a = new Audio('audio/bao-tang.mp3'); a.muted = true;
    await new Promise(r => { a.onloadedmetadata = r; a.load(); });
    a.currentTime = a.duration * 0.8;
    return await new Promise(r => { a.onseeked = () => r('tua tới giây ' + a.currentTime.toFixed(0)); a.onerror = () => r('lỗi'); setTimeout(() => r('hết giờ'), 8000); });
  });
  check('Mất mạng: tua thuyết minh tới 80% bài', seek.startsWith('tua'), seek);
  // Bấm ▶ dòng thời gian như người dùng thật → thuyết minh phải chạy, không hiện cảnh báo
  await page.click('[data-mode=learn]'); await page.waitForTimeout(300);
  await page.evaluate(() => { window.__media = []; const p = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__media.push(this); return p.call(this); }; });
  await page.click('#tlPlay');
  await page.waitForTimeout(3000);
  const tl = await page.evaluate(() => { const a = window.__media[window.__media.length - 1]; return { src: a && a.src.split('/').pop(), t: a ? a.currentTime : 0, err: a && a.error ? a.error.code : null, warn: [...document.querySelectorAll('.toast.warn')].map(e => e.textContent).join(' ') }; });
  check('Mất mạng: bấm ▶ dòng thời gian, thuyết minh tự phát', tl.t > 1 && !tl.err && !/thuyết minh|Chưa có file|Không phát/.test(tl.warn), tl.src + ' đã phát ' + tl.t.toFixed(1) + ' giây' + (tl.warn ? ', cảnh báo: ' + tl.warn : ''));
  await page.click('#tlPlay').catch(() => {});
  await page.click('[data-mode=quiz]'); await page.waitForTimeout(500);
  await page.click('#quizStart'); await page.waitForTimeout(600);
  const qb = await page.$$('#panel button');
  check('Mất mạng: làm được trắc nghiệm', qb.length >= 3, qb.length + ' nút trong khung câu hỏi');
  await page.click('[data-mode=board]'); await page.waitForTimeout(400);
  const tabOnline = await page.$('.tab[data-tab=online]');
  if (tabOnline) { await tabOnline.click(); await page.waitForTimeout(1500); }
  const boardTxt = await page.textContent('#boardList');
  check('Mất mạng: bảng xếp hạng online báo rõ lý do', /mất mạng/.test(boardTxt), boardTxt.trim().slice(0, 50) + '…');
  await page.click('[data-mode=stats]'); await page.waitForTimeout(1500);
  await page.screenshot({ path: OUT + '/' + tag + '-offline-stats.png' });
  const g = await ctx.newPage();
  const gerr = []; g.on('pageerror', e => gerr.push(e.message));
  await g.goto(BASE + 'game.html'); await g.waitForTimeout(1500);
  check('Mất mạng: game.html mở được, không lỗi JS', (await g.title()).length > 0 && gerr.length === 0, gerr.join('; '));
  const st = await g.evaluate(async () => [(await fetch('audio/sfx/correct.mp3')).status, (await fetch('audio/nhac-nen.mp3')).status]);
  check('Mất mạng: hiệu ứng âm thanh + nhạc nền game có sẵn', st[0] === 200 && st[1] === 200, 'sfx ' + st[0] + ', nhạc ' + st[1]);
  await g.screenshot({ path: OUT + '/' + tag + '-offline-game.png' });
  check('Không lỗi JS ở trang chính', errs.length === 0, errs.join('; '));
  // ---- Có mạng lại ----
  await ctx.setOffline(false);
  await page.waitForTimeout(500);
  const flag = await page.evaluate(() => document.documentElement.classList.contains('is-offline'));
  check('Có mạng lại: web nhận biết, bỏ trạng thái offline', !flag);
  await browser.close();
  server.close();
  const fail = results.filter(r => !r.ok).length;
  console.log('\nTỔNG: ' + (results.length - fail) + '/' + results.length + ' đạt');
  fs.writeFileSync(OUT + '/ket-qua-' + tag + '.json', JSON.stringify(results, null, 1));
})().catch(e => { console.error(e); server.close(); process.exit(1); });
