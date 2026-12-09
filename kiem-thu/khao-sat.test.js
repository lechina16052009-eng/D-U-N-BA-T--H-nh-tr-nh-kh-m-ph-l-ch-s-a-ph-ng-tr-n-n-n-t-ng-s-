// Kiểm thử phiếu khảo sát online.  Chạy:  node kiem-thu/khao-sat.test.js
// Supabase được giả lập (không ghi gì lên cơ sở dữ liệu thật). Ảnh chụp lưu ở kiem-thu/ket-qua/
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'ket-qua'); fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(8766);
const BASE = 'http://localhost:8766/';
let fail = 0;
const check = (name, ok, extra) => { if (!ok) fail++; console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name + (extra ? ' | ' + extra : '')); };

// Supabase giả: giữ phiếu trong bộ nhớ, cùng luật với supabase/khao-sat.sql
const db = []; const MA = 'ma-thu-123'; let netDown = false;
async function supabase(route) {
  if (netDown) return route.abort('internetdisconnected');
  const url = route.request().url(), body = JSON.parse(route.request().postData() || '{}');
  const json = (s, b) => route.fulfill({ status: s, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: JSON.stringify(b) });
  if (route.request().method() === 'OPTIONS') return json(200, {});
  if (url.endsWith('/rpc/gui_khao_sat')) {
    const ten = body.p_biet_danh.trim();
    if (ten.length < 2) return json(200, 'bad-name');
    const i = db.findIndex(r => r.biet_danh === ten && r.tok === body.p_token);
    const row = { biet_danh: ten, lop: body.p_lop || null, tra_loi: body.p_tra_loi, tok: body.p_token, gui_luc: new Date().toISOString() };
    if (i >= 0) db[i] = row; else db.push(row);
    return json(200, 'ok');
  }
  if (url.endsWith('/rpc/xem_khao_sat')) {
    if (body.p_ma !== MA) return json(400, { code: '28000', message: 'sai-ma' });
    return json(200, db.map(({ tok, ...r }) => r));
  }
  if (url.includes('/rpc/submit_score')) return json(200, 'ok');
  return json(200, []);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 7'], serviceWorkers: 'block' });
  await ctx.route(/supabase\.co/, supabase);
  await ctx.route(/tile\.openstreetmap\.org|server\.arcgisonline\.com/, r => r.abort());
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));

  // 1. Vào web bằng biệt danh, rồi bấm "Khảo sát" trên thanh menu
  await page.goto(BASE + 'index.html');
  await page.fill('#nickInput', 'Na Tiên');
  await page.click('#nickForm button[type=submit]');
  await page.waitForTimeout(600);
  check('Menu có nút Khảo sát', await page.locator('a.mode-link[href="khao-sat.html"]').count() === 1);
  await page.locator('a.mode-link[href="khao-sat.html"]').click();
  await page.waitForURL(/khao-sat\.html/);
  check('Biệt danh tự điền từ web', await page.inputValue('#bietDanh') === 'Na Tiên');
  check('Đủ 7 phần để chấm điểm', await page.locator('#qChucNang .ks-grid-row').count() === 7);
  await page.screenshot({ path: path.join(OUT, 'khao-sat-phone-trong.png'), fullPage: true });

  // 2. Bấm gửi khi chưa trả lời → báo thiếu câu
  await page.click('#ksGui');
  check('Thiếu câu bắt buộc thì không gửi', db.length === 0 && await page.locator('.ks-card.is-missing').count() === 4, await page.textContent('#ksErr'));

  // 3. Trả lời và gửi
  await page.fill('#lop', '8A');
  await page.click('#qHungThu label:nth-child(5)');
  for (const [id, v] of [['hoc', 5], ['trac_nghiem', 4], ['game', 5], ['thuyet_minh', 0]]) await page.click(`input[name=cn_${id}][value="${v}"] + span`);
  await page.click('input[name=thich_nhat][value=game] + span');
  await page.click(`input[name=de_dung][value="4"] + span`);
  await page.click('input[name=hieu_bai][value="5"] + span');
  await page.click('input[name=dieu_chinh][value=them_cau] + span');
  await page.click('input[name=dieu_chinh][value=game_hay] + span');
  await page.fill('#dieuChinhKhac', 'Thêm nhạc nền ở trang chính');
  await page.fill('#gopY', 'Web hay, em muốn có thêm câu hỏi về Đội du kích Ba Tơ.');
  await page.click('input[name=thiet_bi][value=dien_thoai] + span');
  await page.click('input[name=gioi_thieu][value=co] + span');
  await page.screenshot({ path: path.join(OUT, 'khao-sat-phone-da-dien.png'), fullPage: true });
  await page.click('#ksGui');
  await page.waitForSelector('#ksDone:not([hidden])');
  const r = db[0] || { tra_loi: {} };
  check('Gửi thành công, lưu đúng câu trả lời', db.length === 1 && r.lop === '8A' && r.tra_loi.hung_thu === 5 && r.tra_loi.chuc_nang.thuyet_minh === 0 && r.tra_loi.dieu_chinh.length === 2, JSON.stringify(r.tra_loi).slice(0, 120) + '…');
  await page.screenshot({ path: path.join(OUT, 'khao-sat-phone-cam-on.png') });

  // 4. Sửa rồi gửi lại → vẫn 1 phiếu
  await page.click('#btnSua');
  await page.click('#qHungThu label:nth-child(4)');
  await page.click('#ksGui');
  await page.waitForSelector('#ksDone:not([hidden])');
  check('Gửi lại không bị đếm trùng', db.length === 1 && db[0].tra_loi.hung_thu === 4);

  // 5. Mất mạng → lưu trên máy, có mạng lại thì tự gửi
  await page.goto(BASE + 'khao-sat.html');
  check('Mở lại phiếu: báo đã gửi và điền sẵn câu cũ', !(await page.locator('#daGui').isHidden()) && await page.locator('input[name=hung_thu][value="4"]').isChecked());
  await page.fill('#bietDanh', 'Bạn Không Mạng');
  await page.dispatchEvent('#bietDanh', 'change');
  netDown = true;
  await page.click('#ksGui');
  await page.waitForSelector('#ksDone:not([hidden])');
  check('Mất mạng: phiếu lưu trên máy', (await page.textContent('#doneTitle')).includes('Đã lưu') && db.length === 1);
  netDown = false;
  await page.goto(BASE + 'index.html');
  await page.waitForTimeout(4000);
  check('Có mạng lại: mở web là phiếu tự gửi', db.length === 2 && db[1].biet_danh === 'Bạn Không Mạng');

  // 6. Thêm phiếu mẫu rồi xem trang kết quả
  const mau = [['Minh', '8A', 5, 'trac_nghiem', ['them_cau', 'chu_to']], ['Lan', '8B', 3, 'hoc', ['them_video']], ['Huy', '8B', 4, 'game', ['game_hay', 'game_kho']], ['Mai', '8A', 2, 'hoc', ['chu_to', 'nhanh_hon']]];
  mau.forEach(([t, l, h, tn, dc]) => db.push({ biet_danh: t, lop: l, gui_luc: new Date().toISOString(), tra_loi: { hung_thu: h, chuc_nang: { hoc: h, game: 5, trac_nghiem: 4, dong_tg: 3, huy_hieu: 0 }, thich_nhat: tn, de_dung: 4, hieu_bai: h, dieu_chinh: dc, gop_y: t === 'Lan' ? '=Chữ hơi nhỏ trên điện thoại' : '', thiet_bi: ['dien_thoai'], gioi_thieu: 'co' } }));
  const p2 = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  p2.on('pageerror', e => errs.push(e.message));
  await p2.context().route(/supabase\.co/, supabase);
  await p2.goto(BASE + 'ket-qua-khao-sat.html');
  await p2.fill('#ma', 'sai');
  await p2.click('#btnXem');
  await p2.waitForFunction(() => document.querySelector('#maErr').textContent);
  check('Sai mã thì không xem được', (await p2.textContent('#maErr')).includes('Sai mã'));
  await p2.fill('#ma', MA);
  await p2.click('#btnXem');
  await p2.waitForSelector('#kq:not([hidden])');
  check('Đúng mã: thấy đủ 6 phiếu', (await p2.textContent('#kqStats .kq-stat .v')) === '6');
  await p2.screenshot({ path: path.join(OUT, 'ket-qua-khao-sat.png'), fullPage: true });
  await p2.selectOption('#locLop', '8B');
  check('Lọc theo lớp 8B: 2 phiếu', (await p2.textContent('#kqStats .kq-stat .v')) === '2');
  const [dl] = await Promise.all([p2.waitForEvent('download'), p2.click('#btnCsv')]);
  const csv = fs.readFileSync(await dl.path(), 'utf8');
  check('Tải CSV: có tiêu đề tiếng Việt, 2 dòng, chặn công thức Excel', csv.startsWith('﻿"Biệt danh"') && csv.trim().split('\r\n').length === 3 && csv.includes(`"'=Chữ hơi nhỏ`));

  check('Không có lỗi JavaScript', errs.length === 0, errs.join(' / '));
  await browser.close(); server.close();
  console.log(fail ? fail + ' mục KHÔNG đạt' : 'Tất cả đạt');
  process.exit(fail ? 1 : 0);
})();
