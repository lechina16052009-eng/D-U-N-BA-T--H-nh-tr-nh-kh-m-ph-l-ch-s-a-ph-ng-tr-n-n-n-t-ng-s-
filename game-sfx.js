/* ============================================================================
   game-sfx.js  –  HIỆU ỨNG ÂM THANH CHO "ĐẠI CHIẾN LỊCH SỬ BA TƠ"
   ========================================================================== */
(function (global) {
'use strict';

var CFG = {
  dir: 'audio/sfx/',
  gain: 0.22,      
  pool: 3          
};

var NAMES = ['click','correct','wrong','hit','bighit','heal','block','ult','win','lose','ach'];

var bank = null;  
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

  
  preload: function () { build(); },

  setMuted: function (b) { muted = !!b; },

  /* 0 → 1 */
  setVolume: function (v) {
    CFG.gain = Math.max(0, Math.min(1, Number(v) || 0));
    if (!bank) return;
    for (var k in bank) for (var i = 0; i < bank[k].list.length; i++) bank[k].list[i].volume = CFG.gain;
  },

  play: function (name) {
    if (muted) return true;            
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
