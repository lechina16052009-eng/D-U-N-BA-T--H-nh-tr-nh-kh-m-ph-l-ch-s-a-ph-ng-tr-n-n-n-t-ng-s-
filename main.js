/* ============================================================
   main.js – LOGIC CỦA WEBSITE
   ============================================================ */
(function () {
  'use strict';

  /* ============================================================
     1. CẤU HÌNH 
     ============================================================ */
  const CONFIG = {
    points: {
      VIEW_SITE: 5,        
      CORRECT_ANSWER: 10,  
      FIND_FIRST_TRY: 15,  
      FIND_RETRY: 5        
    },
    quizLength: 10,        
    findLength: 5,         
    timelineSpeed: 3000,   
    storageKey: 'batomap_v1',
    supabase: { 
  url: 'https://lzfhuckumdymmshbzslt.supabase.co', 
  anonKey: 'sb_publishable_zXsVm1Yfe09IkDngPKRysw_WRUgtpKF', 
  table: 'scores' 
    }
  };

 
  const BADGES = [
    { id: 'tan-binh',      icon: '🎒', name: 'Tân binh',       desc: 'Bắt đầu hành trình khám phá',      check: () => true },
    { id: 'nha-tham-hiem', icon: '🧭', name: 'Nhà thám hiểm',  desc: 'Xem đủ 10 địa điểm',                check: u => u.viewed.length >= 10 },
    { id: 'bach-khoa',     icon: '🏛️', name: 'Bách khoa',      desc: 'Xem tất cả địa điểm',               check: u => u.viewed.length >= SITE_DATA.sites.length },
    { id: 'su-gia',        icon: '📜', name: 'Sử gia',         desc: 'Đúng từ 90% (tối thiểu 10 câu)',    check: u => u.quiz.total >= 10 && u.quiz.correct / u.quiz.total >= 0.9 },
    { id: 'tho-dia',       icon: '📍', name: 'Thổ địa',        desc: 'Tìm đúng 5 vị trí ngay lần đầu',   check: u => u.find.firstTry >= 5 },
    { id: 'kien-tri',      icon: '🔥', name: 'Kiên trì',       desc: 'Học 3 ngày liên tiếp',             check: u => u.streak.count >= 3 }
  ];

  /* ============================================================
     2. TIỆN ÍCH
     ============================================================ */
  const $  = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => SITE_DATA.sites.find(s => s.id === id);
  const siteNumber = id => state.timeline.order.indexOf(id) + 1;
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function dateKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  const todayKey = () => dateKey(new Date());
  const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); };

  function toast(msg, type) {
    const el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    const box = $('#toasts');
    while (box.children.length >= 3) box.removeChild(box.firstChild);   // tránh che kín màn hình điện thoại
    box.appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }
  function panel(html) {
    $('#panel').innerHTML = '<div class="panel-inner">' + html + '</div>';
    $('#panel').scrollTop = 0;
  }

  
  const narrator = new Audio();

  function audioSrc(site) {
    return site.audio || ('audio/' + site.id + '.mp3');
  }

  
  function stopAudio() {
    narrator.onended = null;
    narrator.onerror = null;
    narrator.pause();
    try { narrator.currentTime = 0; } catch (e) {}
  }

 
  function playAudio(src, onEnd) {
    const done = (typeof onEnd === 'function') ? onEnd : function () {};
    stopAudio();

    let called = false;
    const finish = () => { if (called) return; called = true; done(); };

    narrator.src = src;
    narrator.onended = finish;
    narrator.onerror = () => {
      toast(navigator.onLine ? 'Chưa có file ' + src
        : 'Thuyết minh này chưa kịp tải về máy. Khi có mạng, vào 📊 Thống kê → "Tải thuyết minh".', 'warn');
      setTimeout(finish, navigator.onLine ? 600 : 3000);
    };

    narrator.play().catch(() => {          
      toast('Không phát được ' + src, 'warn');
      setTimeout(finish, 600);
    });
  }

  /* ============================================================
     3. TRẠNG THÁI & LƯU TRỮ 
     ============================================================ */
  const state = {
    user: null,                 
    mode: 'learn',             
    map: null,
    markers: {},               
    timeline: { order: [], index: -1, playing: null },   
    quiz: null,
    find: null
  };

  function loadDB() {
    try { return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || { users: {}, current: null }; }
    catch (e) { return { users: {}, current: null }; }
  }
  function saveDB() { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(db)); } catch (e) { /* bộ nhớ đầy / chặn cookie */ } }
  let db = loadDB();

  function newUser(name) {
    return {
      name, points: 0, daily: {}, viewed: [],
      quiz: { total: 0, correct: 0, byTopic: {} },
      find: { total: 0, correct: 0, firstTry: 0 },
      badges: [], streak: { count: 0, last: null }, createdAt: Date.now()
    };
  }
  function persist() { if (!state.user) return; db.users[state.user.name] = state.user; db.current = state.user.name; saveDB(); }

  function updateStreak(u) {
    const t = todayKey();
    if (u.streak.last === t) return;
    u.streak.count = (u.streak.last === yesterdayKey()) ? u.streak.count + 1 : 1;
    u.streak.last = t;
  }

  /* ============================================================
     4. ĐIỂM & HUY HIỆU
     ============================================================ */
  function addPoints(n, reason) {
    const u = state.user; if (!u) return;
    u.points += n;
    const t = todayKey(); u.daily[t] = (u.daily[t] || 0) + n;
    persist(); renderChip();
    toast('+' + n + ' điểm · ' + reason, 'points');
    checkBadges();
    remoteSubmitDebounced();
  }
  function checkBadges() {
    const u = state.user; if (!u) return;
    BADGES.forEach(b => {
      if (!u.badges.includes(b.id) && b.check(u)) {
        u.badges.push(b.id); persist();
        setTimeout(() => toast(b.icon + ' Huy hiệu mới: ' + b.name, 'badge'), 400);
      }
    });
  }
  function renderChip() {
    const u = state.user; if (!u) return;
    $('#chipName').textContent = u.name;
    $('#chipPoints').textContent = u.points;
    $('#chipStreak').textContent = '🔥 ' + u.streak.count;
  }

  /* ============================================================
     5. BẢN ĐỒ 
     ============================================================ */
  function initMap() {
    const r = SITE_DATA.region;
    const map = L.map('map', { zoomControl: false }).setView(r.center, r.zoom);

    const street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18, attribution: 'Ảnh vệ tinh &copy; Esri'
    });
    L.control.zoom({ position: 'topright' }).addTo(map);
    L.control.layers({ 'Bản đồ đường': street, 'Ảnh vệ tinh': satellite }, null, { position: 'topright' }).addTo(map);
    state.map = map;
    state.timeline.order = SITE_DATA.sites.slice().sort((a, b) => a.sortKey - b.sortKey).map(s => s.id);

    SITE_DATA.sites.forEach(s => {
      const m = L.marker(s.coords, { icon: makeIcon(s, siteNumber(s.id), ''), riseOnHover: true }).addTo(map);
      m.on('click', () => onMarkerClick(s));
      state.markers[s.id] = m;
    });

    map.fitBounds(L.latLngBounds(SITE_DATA.sites.map(s => s.coords)), { padding: [40, 40] });
    renderLegend();
  }

  function makeIcon(site, label, extra, hideCheck) {
    const cls = ['pin', 'pin-' + site.category, (site.needsCheck && !hideCheck) ? 'needs-check' : '', extra || ''].join(' ');
    return L.divIcon({
      className: 'pin-wrap',
      html: '<div class="' + cls + '"><span>' + label + '</span></div>',
      iconSize: [34, 34], iconAnchor: [17, 33], tooltipAnchor: [0, -30]
    });
  }

  function renderLegend() {
    const items = Object.entries(SITE_DATA.categories).map(([k, c]) =>
      '<div class="legend-item"><span class="legend-dot" style="background:' + c.color + '"></span>' + esc(c.label) + '</div>').join('');
    const hasCheck = SITE_DATA.sites.some(s => s.needsCheck);
    $('#legend').innerHTML = items + (hasCheck ? '<div class="legend-item"><span class="legend-dot dashed"></span>Tọa độ tạm, cần kiểm tra</div>' : '');
  }

  function refreshMarkers() {
    const tl = state.timeline, u = state.user, map = state.map;
    if (!map) return;
    const cutoff = tl.index < 0 ? Infinity : byId(tl.order[tl.index]).sortKey;
    const currentId = tl.index < 0 ? null : tl.order[tl.index];
    const findMode = state.mode === 'find';

    SITE_DATA.sites.forEach(s => {
      const m = state.markers[s.id];
      const visible = findMode ? true : s.sortKey <= cutoff;
      if (visible && !map.hasLayer(m)) m.addTo(map);
      if (!visible && map.hasLayer(m)) map.removeLayer(m);
      if (!visible) return;

      let extra = '';
      if (findMode) extra = 'pin-find';
      else {
        if (u && u.viewed.includes(s.id)) extra += ' is-viewed';
        if (s.id === currentId) extra += ' is-current';
      }
      m.setIcon(makeIcon(s, findMode ? '?' : siteNumber(s.id), extra, findMode));
      m.unbindTooltip();
      if (!findMode) m.bindTooltip(s.name, { direction: 'top', className: 'pin-tip' });
    });
  }

  function shakePin(id) {
    const m = state.markers[id]; const el = m && m.getElement();
    const pin = el && el.querySelector('.pin');
    if (!pin) return;
    pin.classList.add('shake');
    setTimeout(() => pin.classList.remove('shake'), 450);
  }

  function onMarkerClick(site) {
    if (state.mode === 'find') { handleFindClick(site); return; }
    if (state.mode !== 'learn') setMode('learn');
    openSite(site.id);
  }

  /* ============================================================
     6. DÒNG THỜI GIAN
     ============================================================ */
  function initTimeline() {
    const order = state.timeline.order;
    const range = $('#tlRange');
    range.max = order.length - 1;
    range.addEventListener('input', () => setTimelineIndex(+range.value, true));
    $('#tlPrev').onclick = () => {
      const i = state.timeline.index;
      setTimelineIndex(i < 0 ? order.length - 1 : Math.max(0, i - 1), true);
    };
    $('#tlNext').onclick = () => {
      const i = state.timeline.index;
      setTimelineIndex(i < 0 ? 0 : Math.min(order.length - 1, i + 1), true);
    };
    $('#tlAll').onclick = () => { if (state.timeline.playing) togglePlay(); setTimelineIndex(-1); state.map.fitBounds(L.latLngBounds(SITE_DATA.sites.map(s => s.coords)), { padding: [40, 40] }); };
    $('#tlPlay').onclick = togglePlay;
    renderTicks();
    setTimelineIndex(-1);
  }

  function renderTicks() {
    const order = state.timeline.order, n = order.length, seen = new Set(), el = $('#tlTicks');
    el.innerHTML = '';
    order.forEach((id, i) => {
      const y = String(Math.floor(byId(id).sortKey)).slice(0, 4);
      if (seen.has(y)) return;
      seen.add(y);
      const t = document.createElement('span');
      t.textContent = y;
      t.style.left = (n > 1 ? (i / (n - 1)) * 100 : 0) + '%';
      t.style.transform = i === 0 ? 'none' : (i === n - 1 ? 'translateX(-100%)' : 'translateX(-50%)');
      el.appendChild(t);
    });
    hideOverlappingTicks();
  }

  // Màn hình hẹp: các năm gần nhau (1944/1945, 1985/1990…) đè lên nhau → ẩn bớt nhãn bị đè.
  // Luôn giữ năm đầu, năm cuối và NĂM ĐANG CHỌN trên thanh (để kéo tới 1990 thì thấy chữ 1990 bên dưới).
  function hideOverlappingTicks() {
    const spans = $$('#tlTicks span');
    const i = state.timeline.index, cur = i >= 0 ? byId(state.timeline.order[i]) : null;
    const curYear = cur ? String(Math.floor(cur.sortKey)).slice(0, 4) : null;
    spans.forEach(t => { t.style.visibility = ''; t.classList.toggle('is-current', t.textContent === curYear); });
    const n = spans.length;
    if (n < 2 || !spans[0].getBoundingClientRect().width) return;
    const rect = spans.map(t => t.getBoundingClientRect());
    const shown = [0, n - 1];
    const active = spans.findIndex(t => t.textContent === curYear);
    if (active > 0 && active < n - 1) shown.push(active);
    const clash = j => shown.some(k => rect[j].left < rect[k].right + 6 && rect[j].right + 6 > rect[k].left);
    for (let j = 1; j < n - 1; j++) {
      if (j === active) continue;
      if (clash(j)) spans[j].style.visibility = 'hidden';
      else shown.push(j);
    }
  }

  function setTimelineIndex(i, fly) {
    const tl = state.timeline; tl.index = i;
    const range = $('#tlRange'), label = $('#tlLabel');
    if (i < 0) {
      range.value = range.max;
      label.innerHTML = 'Tất cả địa điểm<small>' + SITE_DATA.sites.length + ' địa điểm · kéo thanh để xem theo dòng thời gian</small>';
    } else {
      range.value = i;
      const s = byId(tl.order[i]);
      label.innerHTML = esc(s.date) + '<small>Mốc ' + (i + 1) + '/' + tl.order.length + ' · ' + esc(s.name) + '</small>';
      if (fly && state.map && state.mode !== 'find') state.map.flyTo(s.coords, Math.max(state.map.getZoom(), 14), { duration: 0.8 });
    }
    hideOverlappingTicks();
    refreshMarkers();
  }
   
  function togglePlay() {
    const tl = state.timeline, btn = $('#tlPlay');

    if (tl.playing) {
      clearTimeout(tl._nextTimer); tl._nextTimer = null;
      tl.playing = null;
      narrator.pause();
      btn.textContent = '▶'; btn.classList.remove('is-active');
      return;
    }

    const s = tl.index >= 0 ? byId(tl.order[tl.index]) : null;
    const conDo = !!s && !!narrator.src
               && narrator.src.endsWith(audioSrc(s))
               && narrator.currentTime > 0
               && !narrator.ended;

    if (!conDo && (tl.index < 0 || tl.index >= tl.order.length - 1)) setTimelineIndex(0, true);

    tl.playing = true;
    btn.textContent = '⏸'; btn.classList.add('is-active');

    if (conDo) narrator.play().catch(() => runTimelineStep());
    else runTimelineStep();
  }

  function runTimelineStep() {
    const tl = state.timeline;
    if (!tl.playing) return;

    const s = byId(tl.order[tl.index]);
    if (!s) { togglePlay(); return; }

    playAudio(audioSrc(s), () => {
      if (!tl.playing) return;                      
      clearTimeout(tl._nextTimer);
      tl._nextTimer = setTimeout(() => {
        if (!tl.playing) return;
        if (tl.index < tl.order.length - 1) {
          setTimelineIndex(tl.index + 1, true);
          runTimelineStep();
        } else {
          togglePlay();                             
        }
      }, 800);
    });
  }

  /* ============================================================
     7. CHUYỂN CHẾ ĐỘ
     ============================================================ */
  function setMode(mode) {
    stopAudio();
    if (state.timeline.playing) togglePlay();
    state.mode = mode;
    $$('.mode-btn').forEach(b => b.classList.toggle('is-active', b.dataset.mode === mode));
    $('#timeline').hidden = (mode === 'find');
    $('#legend').hidden = (mode === 'find');
    if (mode !== 'find') state.find = null;
    refreshMarkers();
    ({ learn: renderLearn, quiz: renderQuiz, find: renderFind, stats: renderStats, board: renderBoard })[mode]();
    setTimeout(() => state.map && state.map.invalidateSize(), 60);
  }

  /* ============================================================
     8. CHẾ ĐỘ HỌC
     ============================================================ */
  function renderLearn() {
    const u = state.user;
    const cards = state.timeline.order.map(id => {
      const s = byId(id), n = siteNumber(id), v = u.viewed.includes(id);
      const c = SITE_DATA.categories[s.category] || { color: '#8c1d1d' };
      return '<button class="site-card ' + (v ? 'is-viewed' : '') + '" data-id="' + esc(s.id) + '">' +
        '<span class="num" style="background:' + c.color + '">' + n + '</span>' +
        '<span class="meta"><span class="name">' + esc(s.name) + '</span><span class="date">' + esc(s.date) + '</span></span>' +
        (v ? '<span class="viewed" title="Đã xem">✓</span>' : '') + '</button>';
    }).join('');
    panel('<h2>📖 Khám phá địa điểm</h2>' +
      '<p class="lead">Bấm vào ghim trên bản đồ hoặc chọn địa điểm bên dưới để xem ảnh, tư liệu. Lần đầu xem mỗi địa điểm được <b>+' + CONFIG.points.VIEW_SITE + ' điểm</b>. Đã xem <b>' + u.viewed.length + '/' + SITE_DATA.sites.length + '</b>.</p>' +
      '<div class="site-list">' + cards + '</div>');
    $$('.site-card').forEach(b => b.onclick = () => openSite(b.dataset.id));
  }

  function openSite(id) {
    stopAudio();
    ensurePanelOpen();
    const s = byId(id); if (!s) return;
    const u = state.user;
    const c = SITE_DATA.categories[s.category] || { label: s.category };
    if (state.timeline.playing) togglePlay();

    const firstTime = !u.viewed.includes(id);
    if (firstTime) { u.viewed.push(id); persist(); }

    state.map.flyTo(s.coords, Math.max(state.map.getZoom(), 15), { duration: 0.8 });
    refreshMarkers();

    const imgs = (s.images || []).map(src => '<img src="' + esc(src) + '" alt="' + esc(s.name) + '" loading="lazy">').join('');
    const sources = (s.sources || []).length
      ? s.sources.map(x => {
          if (typeof x === 'string') return '• ' + esc(x);
          return '• <a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.name) + '</a>';
        }).join('<br>')
      : 'Chưa ghi nguồn';
    panel(
      '<button class="btn btn-ghost btn-sm" id="btnBack">‹ Danh sách địa chỉ đỏ</button>' +
      '<div style="margin-top:14px"><span class="tag tag-' + esc(s.category) + '">' + esc(c.label) + '</span></div>' +
      '<h2 style="margin-top:8px">' + esc(s.name) + '</h2>' +
      '<div class="detail-meta"><span>📅 ' + esc(s.date) + '</span><span>📌 ' + esc(s.address) + '</span></div>' +
      '<div class="gallery">' + (imgs || '<div class="img-missing">Chưa có ảnh.<br>Thêm đường dẫn ảnh vào mục <b>images</b> của địa điểm này trong data.js</div>') + '</div>' +
      '<p class="detail-summary">' + esc(s.summary) + '</p>' +
      '<div class="detail-html">' + (s.detail && s.detail.trim() ? s.detail : '<p class="placeholder">(Tư liệu chi tiết: nhóm điền vào mục <b>detail</b> của địa điểm này trong data.js – có thể dán đoạn văn, ảnh, video YouTube.)</p>') + '</div>' +
      '<div class="sources"><b>Nguồn tư liệu</b>' + sources + '</div>' +
      '<button class="btn btn-red btn-sm" id="btnQuizSite" style="margin-top:14px">✏️ Trắc nghiệm về địa điểm này</button>'
    );

    $$('.gallery img').forEach(img => {
      img.onerror = () => {
        const d = document.createElement('div');
        d.className = 'img-missing';
        d.textContent = 'Chưa có ảnh – hãy thêm file: ' + img.getAttribute('src');
        img.replaceWith(d);
      };
    });
    $('#btnBack').onclick = renderLearn;
    $('#btnQuizSite').onclick = () => { setMode('quiz'); startQuiz({ siteId: s.id, count: 'all' }); };

    if (firstTime) addPoints(CONFIG.points.VIEW_SITE, 'Lần đầu xem: ' + s.name);
  }

  /* ============================================================
     9. TRẮC NGHIỆM
     ============================================================ */
  function renderQuiz() {
    const topics = Array.from(new Set(SITE_DATA.questions.map(q => q.topic)));
    panel('<h2>✏️ Trắc nghiệm</h2>' +
      '<p class="lead">Mỗi câu đúng được <b>+' + CONFIG.points.CORRECT_ANSWER + ' điểm</b>. Kết quả được tính vào thống kê theo chủ đề.</p>' +
      '<label class="field">Chủ đề<select id="quizTopic"><option value="">Tất cả chủ đề</option>' +
        topics.map(t => '<option value="' + esc(t) + '">' + esc(t) + '</option>').join('') + '</select></label>' +
      '<label class="field">Số câu<select id="quizCount"><option value="5">5 câu</option><option value="10" selected>10 câu</option><option value="15">15 câu</option><option value="all">Tất cả</option></select></label>' +
      '<button class="btn btn-red btn-block" id="quizStart">Bắt đầu</button>' +
      '<p class="note">Ngân hàng hiện có ' + SITE_DATA.questions.length + ' câu hỏi. Thêm câu hỏi trong data.js.</p>');
    $('#quizStart').onclick = () => startQuiz({ topic: $('#quizTopic').value, count: $('#quizCount').value });
  }

  function startQuiz(opt) {
    opt = opt || {};
    let pool = SITE_DATA.questions.filter(q => (!opt.topic || q.topic === opt.topic) && (!opt.siteId || q.siteId === opt.siteId));
    if (!pool.length) { toast('Chưa có câu hỏi cho mục này, dùng toàn bộ ngân hàng', 'warn'); pool = SITE_DATA.questions.slice(); }
    pool = shuffle(pool);
    const n = opt.count === 'all' ? pool.length : Math.min(+opt.count || CONFIG.quizLength, pool.length);
    state.quiz = {
      items: pool.slice(0, n).map(q => ({ q, opts: shuffle(q.options.map((t, i) => ({ t, ok: i === q.answer }))) })),
      i: 0, correct: 0, earned: 0, answered: false
    };
    setTimelineIndex(-1);
    renderQuestion();
  }

  function renderQuestion() {
    const z = state.quiz, it = z.items[z.i], q = it.q;
    panel('<div class="quiz-top"><span>Câu ' + (z.i + 1) + '/' + z.items.length + '</span><span>' + esc(q.topic) + '</span></div>' +
      '<div class="progress"><i style="width:' + (z.i / z.items.length) * 100 + '%"></i></div>' +
      '<div class="question">' + esc(q.text) + '</div>' +
      '<div class="options">' + it.opts.map((o, i) => '<button class="option" data-i="' + i + '"><b>' + 'ABCDEF'[i] + '</b><span>' + esc(o.t) + '</span></button>').join('') + '</div>' +
      '<div id="quizFeedback"></div>');
    $$('.option').forEach(b => b.onclick = () => answerQuestion(+b.dataset.i));
  }

  function answerQuestion(i) {
    const z = state.quiz; if (!z || z.answered) return;
    z.answered = true;
    const it = z.items[z.i], q = it.q, ok = it.opts[i].ok, u = state.user;

    $$('.option').forEach((b, k) => {
      b.disabled = true;
      if (it.opts[k].ok) b.classList.add('is-correct');
      else if (k === i) b.classList.add('is-wrong');
    });

    u.quiz.total++;
    const t = u.quiz.byTopic[q.topic] || (u.quiz.byTopic[q.topic] = { total: 0, correct: 0 });
    t.total++;
    if (ok) { z.correct++; u.quiz.correct++; t.correct++; z.earned += CONFIG.points.CORRECT_ANSWER; }
    persist();

    const site = q.siteId ? byId(q.siteId) : null;
    $('#quizFeedback').innerHTML =
      '<div class="explain">' + (ok ? '✅ Chính xác! ' : '❌ Chưa đúng. ') + esc(q.explain || '') +
      (site ? ' <a href="#" id="explainSite">Xem địa điểm: ' + esc(site.name) + ' →</a>' : '') + '</div>' +
      '<button class="btn btn-red btn-block" id="quizNext" style="margin-top:12px">' + (z.i + 1 < z.items.length ? 'Câu tiếp theo →' : 'Xem kết quả') + '</button>';

    if (site) {
      state.map.flyTo(site.coords, 15, { duration: 0.8 });
      const m = state.markers[site.id]; if (state.map.hasLayer(m)) m.openTooltip();
      $('#explainSite').onclick = e => { e.preventDefault(); setMode('learn'); openSite(site.id); };
    }
    $('#quizNext').onclick = () => { z.i++; z.answered = false; z.i < z.items.length ? renderQuestion() : quizResult(); };

    if (ok) addPoints(CONFIG.points.CORRECT_ANSWER, 'Trả lời đúng');
    else checkBadges();
  }

  function quizResult() {
    const z = state.quiz, pct = Math.round((z.correct / z.items.length) * 100);
    const msg = pct >= 90 ? 'Xuất sắc! Bạn nắm rất chắc nội dung.' : pct >= 60 ? 'Khá tốt! Xem lại các địa điểm để hoàn thiện nhé.' : 'Hãy khám phá thêm tư liệu ở chế độ Học rồi thử lại.';
    panel('<div class="result-box"><div class="big">' + z.correct + '/' + z.items.length + '</div>' +
      '<p>Đúng ' + pct + '% · nhận <b>+' + z.earned + ' điểm</b></p>' +
      '<p class="lead" style="margin-top:8px">' + msg + '</p>' +
      '<div style="display:grid;gap:8px;margin-top:16px"><button class="btn btn-red" id="quizAgain">Làm lượt khác</button><button class="btn btn-ghost" id="quizStats">Xem thống kê</button></div></div>');
    $('#quizAgain').onclick = renderQuiz;
    $('#quizStats').onclick = () => setMode('stats');
  }

  /* ============================================================
     10. TÌM VỊ TRÍ
     ============================================================ */
  function renderFind() {
    panel('<h2>📍 Tìm vị trí</h2>' +
      '<p class="lead">Đọc mô tả sự kiện rồi bấm vào đúng ghim trên bản đồ. Tên các ghim được ẩn đi trong chế độ này.<br>Đúng ngay lần đầu <b>+' + CONFIG.points.FIND_FIRST_TRY + ' điểm</b>, đúng sau khi thử lại <b>+' + CONFIG.points.FIND_RETRY + ' điểm</b>.</p>' +
      '<button class="btn btn-red btn-block" id="findStart">Bắt đầu (' + CONFIG.findLength + ' câu)</button>');
    $('#findStart').onclick = startFind;
  }

  function startFind() {
    const pool = shuffle(SITE_DATA.sites.filter(s => s.findPrompt));
    state.find = { items: pool.slice(0, Math.min(CONFIG.findLength, pool.length)), i: 0, tries: 0, correct: 0, earned: 0, done: false };
    state.map.fitBounds(L.latLngBounds(SITE_DATA.sites.map(s => s.coords)), { padding: [40, 40] });
    renderFindTask();
  }

  function renderFindTask() {
    const f = state.find, s = f.items[f.i];
    panel('<div class="quiz-top"><span>Câu ' + (f.i + 1) + '/' + f.items.length + '</span><span>Đúng: ' + f.correct + '</span></div>' +
      '<div class="progress"><i style="width:' + (f.i / f.items.length) * 100 + '%"></i></div>' +
      '<div class="find-prompt">🔎 ' + esc(s.findPrompt) + '<small>Bấm vào ghim trên bản đồ mà bạn cho là đúng.</small></div>' +
      '<div id="findFeedback"></div>');
    refreshMarkers();
  }

  function nextFindButton(f) {
    return '<button class="btn btn-red btn-block" id="findNext">' + (f.i + 1 < f.items.length ? 'Câu tiếp theo →' : 'Xem kết quả') + '</button>';
  }
  function bindFindNext() {
    const f = state.find;
    $('#findNext').onclick = () => { f.i++; f.tries = 0; f.done = false; f.i < f.items.length ? renderFindTask() : findResult(); };
  }
  function revealTarget(target) {
    const m = state.markers[target.id];
    m.unbindTooltip();
    m.bindTooltip(target.name, { direction: 'top', permanent: true, className: 'pin-tip' }).openTooltip();
    state.map.flyTo(target.coords, Math.max(state.map.getZoom(), 14), { duration: 0.8 });
  }

  function handleFindClick(clicked) {
    const f = state.find;
    if (!f) { toast('Bấm "Bắt đầu" ở bảng bên phải để chơi', ''); return; }
    if (f.done) return;
    const target = f.items[f.i], fb = $('#findFeedback'), u = state.user;

    if (clicked.id === target.id) {
      f.done = true; f.correct++;
      u.find.total++; u.find.correct++;
      const first = f.tries === 0;
      if (first) u.find.firstTry++;
      const pts = first ? CONFIG.points.FIND_FIRST_TRY : CONFIG.points.FIND_RETRY;
      f.earned += pts; persist();
      revealTarget(target);
      fb.innerHTML = '<div class="feedback ok">✅ Chính xác! Đó là <b>' + esc(target.name) + '</b>.</div>' + nextFindButton(f);
      bindFindNext();
      addPoints(pts, first ? 'Tìm đúng ngay lần đầu' : 'Tìm đúng vị trí');
    } else {
      f.tries++;
      shakePin(clicked.id);
      fb.innerHTML = '<div class="feedback no">❌ Chưa đúng (lần ' + f.tries + '). ' +
        (f.tries >= 2 ? 'Gợi ý: ' + esc(target.address) : 'Thử lại nhé!') + '</div>' +
        '<button class="btn btn-ghost btn-sm" id="findSkip">Bỏ qua, xem đáp án</button>';
      $('#findSkip').onclick = () => {
        f.done = true; u.find.total++; persist();
        revealTarget(target);
        fb.innerHTML = '<div class="feedback no">Đáp án đúng là <b>' + esc(target.name) + '</b>.</div>' + nextFindButton(f);
        bindFindNext();
      };
    }
  }

  function findResult() {
    const f = state.find, pct = Math.round((f.correct / f.items.length) * 100);
    panel('<div class="result-box"><div class="big">' + f.correct + '/' + f.items.length + '</div>' +
      '<p>Tìm đúng ' + pct + '% · nhận <b>+' + f.earned + ' điểm</b></p>' +
      '<div style="display:grid;gap:8px;margin-top:16px"><button class="btn btn-red" id="findAgain">Chơi lượt khác</button><button class="btn btn-ghost" id="findLearn">Về chế độ Học</button></div></div>');
    state.find = null;
    $('#findAgain').onclick = startFind;
    $('#findLearn').onclick = () => setMode('learn');
  }

  /* ============================================================
     11. THỐNG KÊ CÁ NHÂN
     ============================================================ */
  function renderStats() {
    const u = state.user;
    const pct = u.quiz.total ? Math.round((u.quiz.correct / u.quiz.total) * 100) : 0;
    const findPct = u.find.total ? Math.round((u.find.correct / u.find.total) * 100) : 0;
    const topics = Object.entries(u.quiz.byTopic);

    panel('<h2>📊 Thống kê của ' + esc(u.name) + '</h2><p class="lead">Dữ liệu được lưu trên trình duyệt này.</p>' +
      '<div class="stat-grid">' +
        '<div class="stat"><div class="v">' + u.points + '</div><div class="l">Tổng điểm</div></div>' +
        '<div class="stat"><div class="v">' + (u.daily[todayKey()] || 0) + '</div><div class="l">Điểm hôm nay</div></div>' +
        '<div class="stat"><div class="v">' + u.viewed.length + '/' + SITE_DATA.sites.length + '</div><div class="l">Địa điểm đã xem</div></div>' +
        '<div class="stat"><div class="v">🔥 ' + u.streak.count + '</div><div class="l">Chuỗi ngày học liên tiếp</div></div>' +
        '<div class="stat"><div class="v">' + pct + '%</div><div class="l">Trắc nghiệm đúng (' + u.quiz.correct + '/' + u.quiz.total + ')</div></div>' +
        '<div class="stat"><div class="v">' + findPct + '%</div><div class="l">Tìm vị trí đúng (' + u.find.correct + '/' + u.find.total + ')</div></div>' +
      '</div>' +
      '<h3 class="h3">Huy hiệu (' + u.badges.length + '/' + BADGES.length + ')</h3>' +
      '<div class="badges">' + BADGES.map(b => '<div class="badge ' + (u.badges.includes(b.id) ? '' : 'locked') + '"><div class="ico">' + b.icon + '</div><div class="n">' + esc(b.name) + '</div><div>' + esc(b.desc) + '</div></div>').join('') + '</div>' +
      '<h3 class="h3">Kết quả trắc nghiệm theo chủ đề</h3>' +
      (topics.length ? topics.map(([t, v]) => {
        const p = Math.round((v.correct / v.total) * 100);
        return '<div class="bar-row"><div style="display:flex;justify-content:space-between"><span>' + esc(t) + '</span><span>' + p + '% (' + v.correct + '/' + v.total + ')</span></div><div class="bar"><i style="width:' + p + '%"></i></div></div>';
      }).join('') : '<p class="note">Chưa làm trắc nghiệm nào.</p>') +
      '<div id="offlineBox" style="margin-top:18px"></div>' +
      '<button class="btn btn-ghost btn-sm" id="btnReset" style="margin-top:18px">Xóa dữ liệu của tôi</button>');
    if (window.BatoOffline) window.BatoOffline.renderInto($('#offlineBox'));

    $('#btnReset').onclick = () => {
      if (confirm('Xóa toàn bộ điểm, huy hiệu, lịch sử của "' + u.name + '" trên máy này?')) {
        delete db.users[u.name]; db.current = null; saveDB(); location.reload();
      }
    };
  }

  /* ============================================================
     12. BẢNG XẾP HẠNG
     ============================================================ */
  function renderBoard(tab) {
    tab = (typeof tab === 'string') ? tab : 'today';
    const online = !!CONFIG.supabase.url;
    panel('<h2>🏆 Bảng xếp hạng</h2>' +
      '<div class="tabs">' +
        '<button class="tab ' + (tab === 'today' ? 'is-active' : '') + '" data-tab="today">Hôm nay</button>' +
        '<button class="tab ' + (tab === 'all' ? 'is-active' : '') + '" data-tab="all">Tổng điểm</button>' +
        (online ? '<button class="tab ' + (tab === 'online' ? 'is-active' : '') + '" data-tab="online">Tất cả</button>' : '') +
      '</div>' +
      '<div class="board" id="boardList">Đang tải…</div>' +
      '<p class="note">' + (online
        ? 'Bảng "Tất cả" lấy từ cơ sở dữ liệu online, gồm người chơi trên mọi thiết bị.'
        : 'Bảng này chỉ gồm những người đã chơi trên trình duyệt này.') + '</p>');
    $$('.tab').forEach(b => b.onclick = () => renderBoard(b.dataset.tab));

    if (tab === 'online') {
      remoteTop(20)
        .then(rows => drawBoard(rows.map(r => ({ name: r.nickname, pts: r.points }))))
        .catch(() => { $('#boardList').innerHTML = '<p class="note">' + (navigator.onLine
          ? 'Chưa tải được bảng xếp hạng online, hãy thử lại sau ít phút. Bảng "Hôm nay" và "Tổng điểm" vẫn dùng được.'
          : 'Đang mất mạng nên chưa xem được bảng "Tất cả". Bảng "Hôm nay" và "Tổng điểm" vẫn dùng được; điểm của bạn sẽ tự gửi lên khi có mạng lại.') + '</p>'; });
      return;
    }
    const t = todayKey();
    const rows = Object.values(db.users)
      .map(x => ({ name: x.name, pts: tab === 'today' ? (x.daily[t] || 0) : x.points }))
      .filter(r => tab !== 'today' || r.pts > 0);
    drawBoard(rows);
  }

  function drawBoard(rows) {
    rows.sort((a, b) => b.pts - a.pts);
    const medals = ['🥇', '🥈', '🥉'];
    $('#boardList').innerHTML = rows.length
      ? rows.slice(0, 20).map((r, i) => '<div class="board-row ' + (r.name === state.user.name ? 'is-me' : '') + '"><span class="rank">' + (medals[i] || (i + 1)) + '</span><span>' + esc(r.name) + '</span><span class="pts">' + r.pts + '</span></div>').join('')
      : '<p class="note">Chưa có dữ liệu.</p>';
  }

  /* ---------- Supabase (tùy chọn) ---------- */
  function sbHeaders() {
    const k = CONFIG.supabase.anonKey;
    return { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json' };
  }
  async function remoteSubmit() {
    const c = CONFIG.supabase; if (!c.url || !state.user) return;
    const u = state.user;
    // Mã bí mật ngẫu nhiên của máy này cho biệt danh này: chứng minh "biệt danh là của mình"
    if (!u.token) {
      const b = new Uint8Array(16); crypto.getRandomValues(b);
      u.token = Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
      persist();
    }
    try {
      // Cách mới: hàm submit_score (xem supabase/bang-xep-hang.sql) – không ai ghi đè được điểm của người khác
      const r = await fetch(c.url + '/rest/v1/rpc/submit_score', {
        method: 'POST', headers: sbHeaders(),
        body: JSON.stringify({ p_nickname: u.name, p_points: u.points, p_token: u.token })
      });
      if (r.ok) {
        const kq = await r.json();
        if (kq === 'taken' && !u.takenWarned) {
          u.takenWarned = true; persist();
          toast('Biệt danh "' + u.name + '" đã có người khác dùng trên bảng "Tất cả". Hãy đổi biệt danh khác để có tên trên bảng online.', 'warn');
        }
        return;
      }
      if (r.status !== 404) return;
      // Chưa chạy tệp SQL trên Supabase → dùng cách cũ để bảng xếp hạng vẫn chạy
      await fetch(c.url + '/rest/v1/' + c.table + '?on_conflict=nickname', {
        method: 'POST',
        headers: Object.assign({ Prefer: 'resolution=merge-duplicates' }, sbHeaders()),
        body: JSON.stringify({ nickname: u.name, points: u.points, updated_at: new Date().toISOString() })
      });
    } catch (e) { console.warn('Supabase: không gửi được điểm', e); }
  }
  // Có mạng trở lại → gửi điểm mới nhất lên bảng xếp hạng online
  window.addEventListener('online', () => remoteSubmitDebounced());
  let submitTimer = null;
  function remoteSubmitDebounced() {
    if (!CONFIG.supabase.url) return;
    clearTimeout(submitTimer); submitTimer = setTimeout(remoteSubmit, 1500);
  }
  // Phiếu khảo sát điền lúc mất mạng (khao-sat.html) → tự gửi khi mở web có mạng
  function guiKhaoSatCho() {
    let cho = [], token = '';
    try { cho = JSON.parse(localStorage.getItem('batoKhaoSat_cho')) || []; token = JSON.parse(localStorage.getItem('batoKhaoSat_token')) || ''; } catch (e) { return; }
    const c = CONFIG.supabase;
    if (!cho.length || !token || !c.url || !navigator.onLine) return;
    cho.forEach(p => {
      fetch(c.url + '/rest/v1/rpc/gui_khao_sat', {
        method: 'POST', headers: sbHeaders(),
        body: JSON.stringify({ p_biet_danh: p.biet_danh, p_lop: p.lop, p_tra_loi: p.tra_loi, p_token: token })
      }).then(r => r.ok ? r.json() : null).then(kq => {
        if (kq !== 'ok' && kq !== 'bad-name' && kq !== 'too-many') return;
        try {
          const con = (JSON.parse(localStorage.getItem('batoKhaoSat_cho')) || []).filter(x => x.biet_danh !== p.biet_danh);
          localStorage.setItem('batoKhaoSat_cho', JSON.stringify(con));
        } catch (e) {}
        if (kq === 'ok') toast('Đã gửi phiếu khảo sát của "' + p.biet_danh + '". Cảm ơn bạn!', 'points');
      }).catch(() => {});
    });
  }
  window.addEventListener('online', () => setTimeout(guiKhaoSatCho, 2000));
  setTimeout(guiKhaoSatCho, 3000);

  async function remoteTop(limit) {
    const c = CONFIG.supabase;
    const r = await fetch(c.url + '/rest/v1/' + c.table + '?select=nickname,points&order=points.desc&limit=' + (limit || 10), { headers: sbHeaders() });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }

  /* ============================================================
     13. ĐĂNG NHẬP BẰNG BIỆT DANH & KHỞI ĐỘNG
     ============================================================ */
  function login(name, quiet) {
    name = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 20);
    if (name.length < 2) { toast('Biệt danh cần ít nhất 2 ký tự', 'warn'); return; }

    if (name === '__proto__') { toast('Biệt danh này không dùng được, hãy chọn tên khác', 'warn'); return; }
    // hasOwnProperty: tránh biệt danh như "constructor", "toString" lấy nhầm hàm có sẵn của JavaScript
    state.user = Object.prototype.hasOwnProperty.call(db.users, name) ? db.users[name] : newUser(name);
    updateStreak(state.user);
    persist();

    const w = $('#welcome');
    w.classList.add('is-hidden');
    setTimeout(() => { w.hidden = true; }, 500);
    $('#app').hidden = false;

    renderChip();
    if (!state.map) { initMap(); initTimeline(); }
    setMode('learn');
    setTimeout(() => state.map.invalidateSize(), 120);

    try { sessionStorage.setItem('batomap-session', name); } catch (e) {}
    if (!quiet) toast('Xin chào ' + name + '! Chúc bạn học vui.', '');
    checkBadges();
    remoteSubmitDebounced();
  }

  function showWelcome() {
    const w = $('#welcome'), input = $('#nickInput');
    w.hidden = false;
    requestAnimationFrame(() => w.classList.remove('is-hidden'));
    input.value = state.user ? state.user.name : (db.current || '');
    renderRecent();
    input.focus();
  }

  function renderRecent() {
    const names = Object.values(db.users).sort((a, b) => b.points - a.points).map(x => x.name).slice(0, 6);
    const box = $('#recentUsers');
    if (!names.length) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '<span>Chơi tiếp với:</span>' + names.map(n => '<button type="button" class="chip-btn">' + esc(n) + '</button>').join('');
    $$('.chip-btn', box).forEach(b => b.onclick = () => login(b.textContent));
  }

  
  function validateData() {
    const ids = new Set(), coordsSeen = {};
    SITE_DATA.sites.forEach(s => {
      if (ids.has(s.id)) console.warn('[data.js] Trùng id:', s.id);
      ids.add(s.id);
      const ok = Array.isArray(s.coords) && s.coords.length === 2 && s.coords.every(x => typeof x === 'number' && !isNaN(x));
      if (!ok) console.warn('[data.js] Tọa độ không hợp lệ ở:', s.name);
      else {
        const k = s.coords.join(',');
        if (coordsSeen[k]) console.warn('[data.js] Hai địa điểm trùng tọa độ:', coordsSeen[k], '&', s.name);
        coordsSeen[k] = s.name;
      }
      if (!SITE_DATA.categories[s.category]) console.warn('[data.js] category không tồn tại:', s.category, 'ở', s.name);
      if (typeof s.sortKey !== 'number') console.warn('[data.js] Thiếu sortKey ở:', s.name);
    });
    SITE_DATA.questions.forEach(q => {
      if (!Array.isArray(q.options) || q.answer < 0 || q.answer >= q.options.length) console.warn('[data.js] Câu hỏi có answer sai:', q.text);
      if (q.siteId && !ids.has(q.siteId)) console.warn('[data.js] siteId không tồn tại:', q.siteId, 'ở câu:', q.text);
    });
  }

  function init() {
    if (typeof SITE_DATA === 'undefined') { alert('Không tìm thấy data.js – kiểm tra lại tên file và thẻ <script>.'); return; }
    validateData();
    const form = $('#nickForm'), input = $('#nickInput');
    if (db.current) input.value = db.current;
    renderRecent();
    form.addEventListener('submit', e => { e.preventDefault(); login(input.value); });
    $('#userChip').onclick = showWelcome;
    $$('.mode-btn').forEach(b => b.onclick = () => { ensurePanelOpen(); setMode(b.dataset.mode); });
    window.addEventListener('resize', () => { if (state.map) { state.map.invalidateSize(); hideOverlappingTicks(); } });
    initPresent();
    initCollapsibles();
    // Từ trang Game quay lại (hoặc tải lại trang) trong cùng phiên: vào thẳng bản đồ, không bắt đặt lại biệt danh
    let back = null;
    try { back = sessionStorage.getItem('batomap-session'); } catch (e) {}
    if (back && Object.prototype.hasOwnProperty.call(db.users, back)) {
      $('#welcome').classList.add('is-hidden'); $('#welcome').hidden = true;
      login(back, true);
    }
  }

  /* ============================================================
     Đóng/mở bảng nội dung và dòng thời gian (cho điện thoại gọn, dễ nhìn bản đồ)
     Trạng thái được nhớ lại cho lần mở sau.
     ============================================================ */
  const UI_KEY = 'batomap-ui';
  function uiPrefs() { try { return JSON.parse(localStorage.getItem(UI_KEY)) || {}; } catch (e) { return {}; } }
  function saveUi(k, v) { const p = uiPrefs(); p[k] = v; try { localStorage.setItem(UI_KEY, JSON.stringify(p)); } catch (e) {} }
  const isPortraitPhone = () => matchMedia('(max-width: 900px) and (orientation: portrait)').matches;

  function setPanelOpen(open, remember) {
    document.body.classList.toggle('panel-closed', !open);
    const b = $('#panelToggle');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.title = open ? 'Thu gọn bảng nội dung' : 'Mở bảng nội dung';
    $('.pt-txt', b).textContent = open ? 'Thu gọn' : 'Mở bảng';
    $('.pt-ico', b).textContent = isPortraitPhone() ? (open ? '▾' : '▴') : (open ? '›' : '‹');
    if (remember) saveUi('panelClosed', !open);
    setTimeout(() => { if (state.map) { state.map.invalidateSize(); hideOverlappingTicks(); } }, 60);
  }
  function setTimelineOpen(open, remember) {
    $('#timeline').classList.toggle('is-collapsed', !open);
    if (remember) saveUi('tlClosed', !open);
    if (open) setTimeout(hideOverlappingTicks, 30);
  }
  function initCollapsibles() {
    const p = uiPrefs();
    setPanelOpen(!p.panelClosed, false);
    setTimelineOpen(!p.tlClosed, false);
    $('#panelToggle').onclick = () => setPanelOpen(document.body.classList.contains('panel-closed'), true);
    $('#tlCollapse').onclick = () => setTimelineOpen(false, true);
    $('#tlExpand').onclick = () => setTimelineOpen(true, true);
    window.addEventListener('resize', () => setPanelOpen(!document.body.classList.contains('panel-closed'), false));
  }
  // Bấm ghim / đổi chế độ khi bảng đang đóng thì tự mở bảng để xem nội dung
  function ensurePanelOpen() { if (document.body.classList.contains('panel-closed')) setPanelOpen(true, true); }

  /* ============================================================
     14. CHẾ ĐỘ TRÌNH CHIẾU (TOÀN MÀN HÌNH) – để chiếu lên tivi/máy chiếu
     ============================================================ */
  function initPresent() {
    const btn = $('#presentBtn');
    const root = document.documentElement;
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    const canFs = !!(root.requestFullscreen || root.webkitRequestFullscreen);

    function apply(on) {
      document.body.classList.toggle('is-present', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      $('.present-ico', btn).textContent = on ? '✕' : '⛶';
      $('.present-txt', btn).textContent = on ? 'Thoát trình chiếu' : 'Trình chiếu';
      setTimeout(() => state.map && state.map.invalidateSize(), 250);
    }

    function toggle() {
      const on = !document.body.classList.contains('is-present');
      apply(on);
      // Toàn màn hình thật (máy tính, Android). iPhone không hỗ trợ nên chỉ đổi giao diện.
      try {
        if (on && canFs && !fsEl()) {
          const r = (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
          if (r && r.catch) r.catch(() => {});
        } else if (!on && fsEl()) {
          (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        }
      } catch (e) { /* trình duyệt không cho phép – vẫn giữ giao diện trình chiếu */ }
    }

    btn.onclick = toggle;
    // Bấm Esc thoát toàn màn hình thì cũng thoát giao diện trình chiếu
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev =>
      document.addEventListener(ev, () => { if (!fsEl() && document.body.classList.contains('is-present')) apply(false); }));
    document.addEventListener('keydown', e => {
      if ($('#app').hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); toggle(); }
      else if (e.key === 'Escape' && document.body.classList.contains('is-present') && !fsEl()) apply(false);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
