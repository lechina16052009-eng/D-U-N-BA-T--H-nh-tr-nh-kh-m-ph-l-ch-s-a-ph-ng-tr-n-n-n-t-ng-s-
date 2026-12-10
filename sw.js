/* ============================================================
   sw.js – SERVICE WORKER: CHO WEB CHẠY ĐƯỢC KHI MẤT MẠNG
   ------------------------------------------------------------
   Lần đầu mở web khi CÓ mạng, trình duyệt cài service worker này
   và lưu sẵn (cache) mọi tệp cần thiết. Từ lần sau, kể cả khi mất
   mạng, web vẫn mở được: học, trắc nghiệm, tìm vị trí, chơi game.

   Cách lưu từng loại tệp:
   • Mã nguồn (html, js, css, data.js): có mạng thì luôn lấy bản mới nhất
     (chờ tối đa 4 giây), mất mạng hoặc mạng quá chậm thì lấy bản đã lưu.
     → Sửa code xong, đẩy lên là người dùng thấy ngay, KHÔNG cần đổi số phiên bản.
   • Ảnh trong images/: hiện ngay bản đã lưu, đồng thời kiểm tra bản mới trên mạng
     → đổi/thay ảnh cùng tên thì lần mở sau sẽ thấy ảnh mới.
   • Phông chữ, âm thanh: lấy từ bộ nhớ, chưa có thì tải và lưu.
   • Ô bản đồ (tile): ô nào đã xem khi có mạng thì được lưu lại
     (tối đa MAX_TILES ô); ô chưa từng xem thì hiện ô xám báo offline.
   • Bảng xếp hạng online (Supabase): luôn cần mạng, không lưu.
   ============================================================ */
'use strict';

const VERSION = 'v3';
const CORE  = 'batomap-core-'  + VERSION;   // mã nguồn + thư viện
const MEDIA = 'batomap-media-v2';          // ảnh, âm thanh (v2: xóa ảnh cũ bị lưu sai sau khi đổi tên ảnh bảo tàng)
const TILES = 'batomap-tiles';              // ô bản đồ (giữ qua các phiên bản)
const MAX_TILES = 3000;                     // ~ 40–80 MB tùy loại bản đồ

// Tệp bắt buộc để web mở được khi offline (ảnh địa điểm và thuyết minh
// do offline.js gửi danh sách sang, đọc từ data.js — không cần sửa ở đây).
const CORE_FILES = [
  './', 'index.html', 'game.html', 'style.css', 'main.js', 'data.js',
  'game-data.js', 'game-music.js', 'game-sfx.js', 'offline.js', 'manifest.webmanifest',
  'khao-sat.html', 'khao-sat.css', 'khao-sat-cau-hoi.js',
  'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css',
  'vendor/leaflet/images/layers.png', 'vendor/leaflet/images/layers-2x.png',
  'vendor/leaflet/images/marker-icon.png', 'vendor/leaflet/images/marker-icon-2x.png',
  'vendor/leaflet/images/marker-shadow.png',
  'vendor/fonts/fonts.css',
  'images/logo.jpg', 'images/welcome-bg.jpg', 'images/icon-192.png', 'images/icon-512.png'
];
const SFX = ['click','correct','wrong','hit','bighit','heal','block','ult','win','lose','ach'];
const MEDIA_FILES = SFX.map(n => 'audio/sfx/' + n + '.mp3').concat(['audio/nhac-nen.mp3']);

const TILE_HOSTS = ['tile.openstreetmap.org', 'server.arcgisonline.com'];

/* ---------- Cài đặt: lưu sẵn tệp lõi ---------- */
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const core = await caches.open(CORE);
    // cache: 'reload' → bỏ qua bộ nhớ tạm của trình duyệt, luôn lấy bản mới nhất
    await core.addAll(CORE_FILES.map(u => new Request(u, { cache: 'reload' })));
    // Phông chữ: đọc fonts.css để biết tên các tệp .woff2
    try {
      const css = await (await core.match('vendor/fonts/fonts.css')).text();
      const fonts = [...new Set([...css.matchAll(/url\(([^)]+\.woff2)\)/g)].map(m => 'vendor/fonts/' + m[1]))];
      await core.addAll(fonts);
    } catch (e) { /* thiếu phông thì dùng phông hệ thống */ }
    // Âm thanh game: thiếu tệp nào cũng không làm hỏng việc cài đặt
    const media = await caches.open(MEDIA);
    await Promise.allSettled(MEDIA_FILES.map(u => media.add(u)));
    await self.skipWaiting();
  })());
});

/* ---------- Kích hoạt: xóa bộ nhớ của phiên bản cũ ---------- */
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keep = [CORE, MEDIA, TILES];
    for (const k of await caches.keys()) {
      if (k.startsWith('batomap-') && !keep.includes(k)) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

/* ---------- Xử lý mọi yêu cầu tải tệp ---------- */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (TILE_HOSTS.includes(url.hostname)) { event.respondWith(tile(req, event)); return; }
  if (url.origin !== self.location.origin) return;   // Supabase, YouTube…: để trình duyệt tự xử lý

  if (/\.(mp3|m4a|ogg|wav)$/i.test(url.pathname)) { event.respondWith(audio(req, event)); return; }
  if (/^\/(.*\/)?images\//.test(url.pathname) && /\.(jpe?g|png|gif|webp|svg)$/i.test(url.pathname)) { event.respondWith(staleWhileRevalidate(req, event)); return; }
  if (/\.(jpe?g|png|gif|webp|svg|woff2?)$/i.test(url.pathname)) { event.respondWith(cacheFirst(req, MEDIA, event)); return; }
  event.respondWith(networkFirst(req));
});

/* Mã nguồn: có mạng lấy bản mới (tối đa 4 giây), không thì lấy bản đã lưu */
async function networkFirst(req) {
  const cache = await caches.open(CORE);
  const fresh = fetch(req, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await cache.put(req, res.clone());
    return res;
  });
  const timeout = new Promise(r => setTimeout(() => r(null), 4000));
  try {
    const res = await Promise.race([fresh, timeout]);
    if (res) return res;
  } catch (e) { /* mất mạng */ }
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  try { return await fresh; } catch (e) { /* vẫn mất mạng */ }
  if (req.mode === 'navigate') return (await cache.match('index.html')) || offlineText();
  return offlineText();
}

/* Ảnh, phông chữ: bộ nhớ trước, chưa có mới tải */
async function cacheFirst(req, name, event) {
  const cached = await caches.match(req, { ignoreSearch: true });
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res.ok) { const c = await caches.open(name); event.waitUntil(c.put(req, res.clone())); }
    return res;
  } catch (e) {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

/* Ảnh: trả bản đã lưu ngay (chạy được offline), rồi tải lại ngầm để cập nhật bộ nhớ.
   Nhờ vậy khi nhóm đổi tên/thay ảnh (vd bao-tang-1.jpg), người dùng không bị kẹt ảnh cũ mãi. */
async function staleWhileRevalidate(req, event) {
  const key = new URL(req.url); key.search = '';
  const cached = await caches.match(key.href, { ignoreSearch: true });
  const fresh = fetch(req, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(MEDIA)).put(key.href, res.clone());
    return res;
  });
  if (cached) { event.waitUntil(fresh.catch(() => {})); return cached; }
  try { return await fresh; }
  catch (e) { return new Response('', { status: 504, statusText: 'Offline' }); }
}

/* Âm thanh: trình duyệt hay xin từng đoạn (Range) → tự cắt đoạn từ tệp đã lưu */
async function audio(req, event) {
  const cached = await caches.match(req.url, { ignoreSearch: true });
  if (!cached) {
    try { return await fetch(req); }
    catch (e) { return new Response('', { status: 504, statusText: 'Offline' }); }
  }
  const range = req.headers.get('range');
  if (!range) return cached;
  const buf = await cached.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let start = m[1] ? +m[1] : 0;
  let end = m[2] ? +m[2] : buf.byteLength - 1;
  if (!m[1] && m[2]) { start = buf.byteLength - +m[2]; end = buf.byteLength - 1; }
  end = Math.min(end, buf.byteLength - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206, statusText: 'Partial Content',
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

/* Ô bản đồ: ô đã xem thì lấy từ bộ nhớ; chưa có thì tải và lưu */
let tileCount = null;
async function tile(req, event) {
  const cache = await caches.open(TILES);
  const cached = await cache.match(req.url);
  if (cached) return cached;
  let res = null;
  try {
    // Tải kiểu CORS để lưu được (ảnh "opaque" chiếm quá nhiều dung lượng bộ nhớ)
    res = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
  } catch (e) {
    try { return await fetch(req); } catch (e2) { return blankTile(); }
  }
  if (res.ok) event.waitUntil(cache.put(req.url, res.clone()).then(() => trimTiles(cache)).catch(() => {}));
  return res.ok ? res : blankTile();
}
async function trimTiles(cache) {
  if (tileCount === null) tileCount = (await cache.keys()).length; else tileCount++;
  if (tileCount <= MAX_TILES) return;
  const keys = await cache.keys();          // ô cũ nhất đứng đầu
  const extra = keys.length - Math.floor(MAX_TILES * 0.9);
  for (let i = 0; i < extra; i++) await cache.delete(keys[i]);
  tileCount = keys.length - extra;
}
function blankTile() {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">' +
    '<rect width="256" height="256" fill="#e9e2d4"/>' +
    '<path d="M0 0H256V256" fill="none" stroke="#d8cdb8"/>' +
    '<text x="128" y="132" font-family="sans-serif" font-size="13" fill="#a5967f" text-anchor="middle">' +
    'Chưa có bản đồ offline</text></svg>';
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
function offlineText() {
  return new Response('Đang mất mạng và tệp này chưa được lưu.', {
    status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

/* ---------- Nhận lệnh từ trang (offline.js) ---------- */
self.addEventListener('message', event => {
  const d = event.data || {};
  const port = event.ports && event.ports[0];
  if (d.type === 'cache-urls') {
    event.waitUntil(cacheList(d.urls || [], MEDIA, port));
  } else if (d.type === 'status') {
    event.waitUntil(status(d.urls || []).then(r => port && port.postMessage(r)));
  }
});

async function cacheList(urls, name, port) {
  const cache = await caches.open(name);
  let done = 0, failed = 0;
  for (const u of urls) {
    try {
      if (!(await caches.match(u, { ignoreSearch: true }))) {
        const res = await fetch(u, { cache: 'no-cache' });
        if (!res.ok) throw new Error(res.status);
        await cache.put(u, res);
      }
    } catch (e) { failed++; }
    done++;
    if (port) port.postMessage({ type: 'progress', done, failed, total: urls.length });
  }
  if (port) port.postMessage({ type: 'done', done, failed, total: urls.length });
}

async function status(urls) {
  let have = 0;
  for (const u of urls) if (await caches.match(u, { ignoreSearch: true })) have++;
  const tiles = (await (await caches.open(TILES)).keys()).length;
  return { type: 'status', have, total: urls.length, tiles };
}
