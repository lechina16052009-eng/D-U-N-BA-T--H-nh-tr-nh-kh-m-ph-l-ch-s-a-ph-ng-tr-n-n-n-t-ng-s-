// Kiểm thử: sửa code rồi đẩy lên, người dùng đã có bản cũ trong bộ nhớ chỉ cần tải lại trang 1 lần là thấy bản mới.
// Chạy: node kiem-thu/cap-nhat.test.js
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let banMoi = false;
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/DAUANBATO\//, '') || 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  let body = fs.readFileSync(f);
  if (banMoi && p === 'index.html') body = Buffer.from(body.toString().replace('<title>', '<title>[BẢN MỚI] '));
  // Giống GitHub Pages: cho trình duyệt giữ tệp 10 phút
  res.writeHead(200, { 'Content-Type': p.endsWith('.html') ? 'text/html; charset=utf-8' : p.endsWith('.js') ? 'text/javascript' : 'application/octet-stream', 'Cache-Control': 'max-age=600' });
  res.end(body);
}).listen(8766);

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext()).newPage();
  await page.goto('http://localhost:8766/DAUANBATO/index.html');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  banMoi = true;
  await page.reload();
  const title = await page.title();
  const ok = title.startsWith('[BẢN MỚI]');
  console.log((ok ? 'PASS' : 'FAIL') + ' | Đẩy bản mới lên → tải lại 1 lần là thấy | tiêu đề: ' + title);
  await browser.close(); server.close();
  process.exit(ok ? 0 : 1);
})();
