/* ============================================================================
   game-music.js  –  NHẠC NỀN CHO "ĐẠI CHIẾN LỊCH SỬ BA TƠ"
   ----------------------------------------------------------------------------
   Bản này phát một TỆP NHẠC có sẵn (mp3) và lặp vô tận, thay cho bản nhạc
   tổng hợp trước đó. Giao diện gọi vẫn y hệt, nên game.html không phải sửa.

   TỆP NHẠC
     audio/nhac-nen.mp3   – đặt đúng tên và đúng thư mục này.
     Muốn đổi bài khác: chép tệp mới vào thư mục audio/ rồi sửa dòng
     src: 'audio/nhac-nen.mp3'  ở khối CFG bên dưới.

   BA CHỦ ĐỀ (game tự chọn theo màn hình đang mở)
     'menu'     – Menu, chọn tướng, thành tích : âm lượng bình thường
     'library'  – Thư viện ôn tập              : nhỏ hơn ~28% để đọc không bị phân tâm
     'campaign' – Chiến dịch Ba Tơ             : âm lượng bình thường

   CÁCH DÙNG
     GameMusic.attach(audioContext);   // không bắt buộc, chỉ để dùng chung với game
     GameMusic.setVolume(0.2);         // 0 → 1, lấy theo nút "Nhạc nền" trong menu
     GameMusic.setMuted(false);
     GameMusic.play('menu');
     GameMusic.stop();
   ========================================================================== */
(function (global) {
'use strict';

/* ===========================================================================
   THAM SỐ – muốn chỉnh thì sửa ở đây
   ========================================================================= */
var CFG = {
  src: 'audio/nhac-nen.mp3',  /* đường dẫn tệp nhạc, tính từ game.html        */
  gain: 0.45,                 /* hệ số chỉnh cho vừa tai: âm lượng thật =     */
                              /* mức trong menu × gain. Bài nhạc to quá thì   */
                              /* giảm số này (0,30), nhỏ quá thì tăng (0,60). */
  fadeIn: 2.2,                /* giây – nhạc nổi lên dần                      */
  fadeOut: 1.0,               /* giây – nhạc tắt dần                          */
  themeVol: {                 /* mỗi màn hình một mức riêng                   */
    menu: 1,
    campaign: 1,
    library: 0.72             /* Thư viện: nhỏ hơn để đọc câu hỏi dài         */
  }
};

/* ===========================================================================
   TRẠNG THÁI
   ========================================================================= */
var el = null;          /* thẻ <audio> dùng chung                             */
var ready = false;      /* đã tạo được thẻ audio chưa                         */
var failed = false;     /* thiếu tệp nhạc                                     */
var playing = false;
var theme = 'menu';
var muted = false;
var userVol = 0.2;      /* mức lấy từ nút "Nhạc nền" trong menu               */
var fadeTimer = null;
var waitGesture = false;

/* ===========================================================================
   TẠO THẺ AUDIO
   ========================================================================= */
function build() {
  if (ready || failed) return;
  try {
    el = new Audio();
    el.src = CFG.src;
    el.loop = true;                 /* lặp vô tận                             */
    el.preload = 'auto';
    el.volume = 0.0001;
    el.addEventListener('error', function () {
      failed = true; playing = false;
      console.warn('[Nhạc nền] Không tải được "' + CFG.src +
        '". Kiểm tra: tệp đã nằm trong thư mục audio/ cạnh game.html chưa?');
    });
    ready = true;
  } catch (e) { failed = true; }
}

/* mức âm lượng đích tại thời điểm hiện tại */
function target() {
  if (muted || !playing || userVol <= 0) return 0;
  var t = CFG.themeVol[theme];
  return Math.max(0, Math.min(1, userVol * CFG.gain * (t == null ? 1 : t)));
}

/* chuyển âm lượng dần dần (thẻ <audio> không có sẵn hiệu ứng này) */
function fadeTo(to, secs) {
  if (!el) return;
  if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
  var from = el.volume, steps = Math.max(1, Math.round(secs * 25)), i = 0;
  fadeTimer = setInterval(function () {
    i++;
    var v = from + (to - from) * (i / steps);
    try { el.volume = Math.max(0, Math.min(1, v)); } catch (e) {}
    if (i >= steps) {
      clearInterval(fadeTimer); fadeTimer = null;
      if (to <= 0 && el && !playing) { try { el.pause(); } catch (e) {} }
    }
  }, 40);
}

/* trình duyệt chặn phát tự động → chờ cú chạm đầu tiên rồi phát lại */
function playWhenAllowed() {
  if (!el) return;
  var p = el.play();
  if (p && p.catch) {
    p.catch(function () {
      if (waitGesture) return;
      waitGesture = true;
      var go = function () {
        document.removeEventListener('pointerdown', go, true);
        document.removeEventListener('keydown', go, true);
        waitGesture = false;
        if (playing && el) { el.play().catch(function () {}); }
      };
      document.addEventListener('pointerdown', go, true);
      document.addEventListener('keydown', go, true);
    });
  }
}

/* ===========================================================================
   GIAO DIỆN GỌI TỪ GAME
   ========================================================================= */
var GameMusic = {

  /* game truyền AudioContext sang để dùng chung; bản mp3 không cần nhưng
     vẫn nhận để game.html khỏi phải sửa */
  attach: function () { build(); },

  available: function () { build(); return ready && !failed; },

  play: function (name) {
    build();
    if (!ready || failed) return;
    if (name) theme = name;
    if (!playing) {
      playing = true;
      try { el.volume = 0.0001; } catch (e) {}
      playWhenAllowed();
      fadeTo(target(), CFG.fadeIn);
    } else {
      fadeTo(target(), 0.7);        /* đổi màn hình → chỉnh mức cho mượt      */
    }
  },

  stop: function () {
    if (!ready || !playing) return;
    playing = false;
    fadeTo(0, CFG.fadeOut);
  },

  setMuted: function (b) {
    muted = !!b;
    if (ready) fadeTo(target(), 0.3);
    if (muted && el) { try { el.pause(); } catch (e) {} }
    else if (playing && el) playWhenAllowed();
  },

  /* 0 → 1, lấy từ nút "🎵 Nhạc nền" trong menu */
  setVolume: function (v) {
    userVol = Math.max(0, Math.min(1, Number(v) || 0));
    if (ready) fadeTo(target(), 0.3);
  },

  getVolume: function () { return userVol; },
  isPlaying: function () { return playing; }
};

global.GameMusic = GameMusic;
})(window);
