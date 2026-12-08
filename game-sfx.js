/* ============================================================================
   game-sfx.js  –  HIỆU ỨNG ÂM THANH CHO "ĐẠI CHIẾN LỊCH SỬ BA TƠ"
   ----------------------------------------------------------------------------
   Phát các tệp tiếng ngắn trong thư mục audio/sfx/. Nếu thiếu tệp, game tự
   quay về dùng tiếng tổng hợp cũ nên không bao giờ bị câm.

   DANH SÁCH TỆP (audio/sfx/)
     click.mp3    – bấm nút (mõ gỗ)
     correct.mp3  – TRẢ LỜI ĐÚNG (đàn tranh rải 3 nốt đi lên + chuông)
     wrong.mp3    – TRẢ LỜI SAI / hết giờ (trống trầm + chiêng bịt)
     hit.mp3      – đánh trúng
     bighit.mp3   – đòn nặng từ 30 sát thương
     heal.mp3     – hồi máu, thêm giờ
     block.mp3    – lá chắn đỡ đòn
     ult.mp3      – tung chiêu cuối (chiêng lớn)
     win.mp3      – thắng trận
     lose.mp3     – thua trận
     ach.mp3      – mở khóa huy hiệu

   Muốn thay tiếng nào thì chép đè tệp mp3 cùng tên, không phải sửa code.
   ========================================================================== */
(function (global) {
'use strict';

var CFG = {
  dir: 'audio/sfx/',
  gain: 0.22,      /* âm lượng hiệu ứng, 0 → 1. To quá thì giảm, nhỏ quá thì tăng */
  pool: 3          /* mỗi tiếng giữ 3 bản để kêu chồng nhau được */
};

var NAMES = ['click','correct','wrong','hit','bighit','heal','block','ult','win','lose','ach'];

var bank = null;   /* { ten: { list:[Audio], i:0, bad:false } } */
var muted = false;

function build() {
  if (bank) return;
  bank = {};
  for (var k = 0; k < NAMES.length; k++) make(NAMES[k]);
}
function make(name) {
  var slot = { list: [], i: 0, bad: false };
  for (var i = 0; i < CFG.pool; i++) {
    var a = new Audio();
    a.src = CFG.dir + name + '.mp3';
    a.preload = 'auto';
    a.volume = CFG.gain;
    a.addEventListener('error', (function (s, nm) {
      return function () {
        if (s.bad) return;
        s.bad = true;
        console.warn('[Hiệu ứng] Thiếu tệp "' + CFG.dir + nm + '.mp3" — tạm dùng tiếng tổng hợp.');
      };
    })(slot, name));
    slot.list.push(a);
  }
  bank[name] = slot;
}

var GameSfx = {

  /* nạp sẵn để lần bấm đầu tiên không bị trễ */
  preload: function () { build(); },

  setMuted: function (b) { muted = !!b; },

  /* 0 → 1 */
  setVolume: function (v) {
    CFG.gain = Math.max(0, Math.min(1, Number(v) || 0));
    if (!bank) return;
    for (var k in bank) for (var i = 0; i < bank[k].list.length; i++) bank[k].list[i].volume = CFG.gain;
  },

  /* trả về true nếu đã phát được tệp; false để game dùng tiếng tổng hợp thay thế */
  play: function (name) {
    if (muted) return true;              /* đang tắt tiếng: coi như xong */
    build();
    var s = bank[name];
    if (!s || s.bad) return false;
    var a = s.list[s.i];
    s.i = (s.i + 1) % s.list.length;
    try {
      a.currentTime = 0;
      a.volume = CFG.gain;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      return true;
    } catch (e) { return false; }
  }
};

global.GameSfx = GameSfx;
})(window);
