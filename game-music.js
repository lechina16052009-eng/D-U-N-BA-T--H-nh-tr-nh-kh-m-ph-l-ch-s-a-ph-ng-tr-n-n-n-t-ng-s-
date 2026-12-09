/* ============================================================================
   game-music.js  –  NHẠC NỀN CHO "ĐẠI CHIẾN LỊCH SỬ BA TƠ"
   ========================================================================== */
(function (global) {
'use strict';

/* ===========================================================================
   THAM SỐ 
   ========================================================================= */
var CFG = {
  src: 'audio/nhac-nen.mp3',  
  gain: 0.45,                 
                           
                              
  fadeIn: 2.2,               
  fadeOut: 1.0,              
  themeVol: {             
    menu: 1,
    campaign: 1,
    library: 0.72          
  }
};

/* ===========================================================================
   TRẠNG THÁI
   ========================================================================= */
var el = null;          
var ready = false;      
var failed = false;     
var playing = false;
var theme = 'menu';
var muted = false;
var userVol = 0.2;    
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
    el.loop = true;               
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

/* chuyển âm lượng dần dần */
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
      fadeTo(target(), 0.7);    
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
