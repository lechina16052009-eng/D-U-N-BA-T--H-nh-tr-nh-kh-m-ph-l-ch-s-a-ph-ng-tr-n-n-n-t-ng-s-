/* ============================================================
   offline.js – BẬT CHẾ ĐỘ DÙNG KHI MẤT MẠNG
   • Cài service worker (sw.js).
   • Tự lưu ảnh các địa điểm (đọc từ data.js) để xem khi offline.
   • Tự lưu thuyết minh (mp3) ở nền; có thêm nút tải lại nếu thiếu.
   • Báo cho người dùng khi mất mạng / có mạng lại.
   Chỉ chạy khi mở web qua http(s) (Live Server, GitHub Pages…),
   không chạy khi mở thẳng tệp index.html (file://).
   ============================================================ */
(function () {
  'use strict';

  const supported = 'serviceWorker' in navigator && location.protocol !== 'file:';
  let ready = null;   // Promise<ServiceWorker>

  function sites() { return (typeof SITE_DATA !== 'undefined' && SITE_DATA.sites) || []; }
  function imageUrls() {
    const out = [];
    sites().forEach(s => (s.images || []).forEach(u => { if (!/^https?:/i.test(u)) out.push(u); }));
    return out;
  }
  function audioUrls() {
    return sites().map(s => s.audio || ('audio/' + s.id + '.mp3')).filter(u => !/^https?:/i.test(u));
  }
  function abs(u) { return new URL(u, location.href).href; }

  // Gửi lệnh cho service worker, nhận tiến độ qua MessageChannel
  function ask(msg, onMsg) {
    return ready.then(sw => new Promise(resolve => {
      const ch = new MessageChannel();
      ch.port1.onmessage = e => {
        if (onMsg) onMsg(e.data);
        if (e.data.type === 'done' || e.data.type === 'status') resolve(e.data);
      };
      sw.postMessage(msg, [ch.port2]);
    }));
  }

  function toast(msg, type) {
    const box = document.getElementById('toasts');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }

  /* ---------- Cài đặt ---------- */
  if (supported) {
    ready = navigator.serviceWorker.register('sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then(reg => reg.active);
    ready.then(() => {
      if (!navigator.onLine) return;
      // Lưu ảnh địa điểm ở nền (khoảng vài MB, một lần), xong thì lưu tiếp thuyết minh
      // (~46 MB, chỉ tải tệp còn thiếu). Bỏ qua thuyết minh nếu máy bật "Tiết kiệm dữ liệu".
      const saveData = navigator.connection && navigator.connection.saveData;
      ask({ type: 'cache-urls', urls: imageUrls().map(abs) })
        .then(() => { if (!saveData && navigator.onLine) return ask({ type: 'cache-urls', urls: audioUrls().map(abs) }); });
    }).catch(err => console.warn('[Offline] Không cài được service worker:', err));
  }

  /* ---------- Báo mất mạng / có mạng ---------- */
  function setFlag() { document.documentElement.classList.toggle('is-offline', !navigator.onLine); }
  setFlag();
  window.addEventListener('offline', () => {
    setFlag();
    toast(supported ? 'Đang mất mạng — web vẫn dùng được, điểm lưu trên máy này.' : 'Đang mất mạng.', 'warn');
  });
  window.addEventListener('online', () => { setFlag(); toast('Đã có mạng trở lại.', 'points'); });

  /* ---------- Mục "Dùng khi mất mạng" trong trang Thống kê ---------- */
  function renderInto(el) {
    if (!el) return;
    if (!supported) {
      el.innerHTML = '<h3>📶 Dùng khi mất mạng</h3><p class="note">Cần mở web qua đường link (http/https), ' +
        'ví dụ Live Server hoặc GitHub Pages, thì mới bật được chế độ offline.</p>';
      return;
    }
    el.innerHTML = '<h3>📶 Dùng khi mất mạng</h3><div id="offStatus" class="note">Đang kiểm tra…</div>' +
      '<button class="btn btn-ghost btn-sm" id="offAudioBtn" style="margin-top:10px" hidden></button>' +
      '<div class="bar-row" id="offBar" hidden><div class="bar"><i style="width:0%"></i></div></div>';
    refresh();
  }

  function refresh() {
    const st = document.getElementById('offStatus');
    if (!st) return;
    const imgs = imageUrls().map(abs), auds = audioUrls().map(abs);
    Promise.all([ask({ type: 'status', urls: imgs }), ask({ type: 'status', urls: auds })]).then(([i, a]) => {
      st.innerHTML =
        '✅ Trang web, câu hỏi, trò chơi: <b>đã lưu</b><br>' +
        (i.have === i.total ? '✅' : '⏳') + ' Ảnh địa điểm: <b>' + i.have + '/' + i.total + '</b><br>' +
        (a.have === a.total ? '✅' : '🔈') + ' Thuyết minh: <b>' + a.have + '/' + a.total + '</b><br>' +
        '🗺️ Ô bản đồ đã lưu: <b>' + i.tiles + '</b> (vùng nào đã xem khi có mạng thì xem lại được khi mất mạng)';
      const btn = document.getElementById('offAudioBtn');
      btn.hidden = false;
      btn.textContent = a.have < a.total
        ? '⬇ Tải thuyết minh để nghe khi mất mạng (~46 MB)'
        : '✓ Đã tải đủ thuyết minh — bấm để kiểm tra lại';
      btn.onclick = () => downloadAudio(btn);
    });
  }

  function downloadAudio(btn) {
    if (!navigator.onLine) { toast('Cần có mạng để tải thuyết minh.', 'warn'); return; }
    btn.disabled = true;
    const bar = document.getElementById('offBar');
    bar.hidden = false;
    ask({ type: 'cache-urls', urls: audioUrls().map(abs) }, d => {
      if (d.type !== 'progress' && d.type !== 'done') return;
      bar.querySelector('i').style.width = Math.round(d.done / d.total * 100) + '%';
      btn.textContent = 'Đang tải ' + d.done + '/' + d.total + '…';
    }).then(d => {
      btn.disabled = false;
      bar.hidden = true;
      toast(d.failed ? 'Tải xong, ' + d.failed + ' tệp lỗi — thử lại sau.' : 'Đã tải xong thuyết minh!', d.failed ? 'warn' : 'points');
      refresh();
    });
  }

  window.BatoOffline = { renderInto, supported };
})();
