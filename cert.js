/* 戰勝證明：把贏的那一局畫成一張可以存、可以分享的圖卡。
   只用畫布自己畫線、畫字和頁面裡的標誌路徑，不載入任何圖片，所以直接開檔案也能存圖。 */
(function () {
  'use strict';

  var MG = window.MG = window.MG || {};
  var W = 1080;
  var H = 1350;
  var GOLD = '#d9ad55';
  var CREAM = '#f3e8d2';
  var SOFT = '#bdab8a';

  var FONTS = {
    zh: { head: '"DFKai-SB", "BiauKai", "Microsoft JhengHei", serif', body: '"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", "Heiti TC", sans-serif' },
    en: { head: '"Segoe UI", "Helvetica Neue", Arial, sans-serif', body: '"Segoe UI", "Helvetica Neue", Arial, sans-serif' },
    ja: { head: '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", serif', body: '"Yu Gothic UI", "Yu Gothic", "Hiragino Sans", "Noto Sans JP", "Meiryo", sans-serif' }
  };

  function textOn(hex) {
    var n = parseInt(hex.slice(1), 16);
    var lum = (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
    return lum > 0.6 ? '#241911' : '#ffffff';
  }

  /* 字太長就縮小，縮到放得下為止 */
  function fit(ctx, text, weight, size, family, max) {
    do {
      ctx.font = weight + ' ' + size + 'px ' + family;
      if (ctx.measureText(text).width <= max) break;
      size -= 2;
    } while (size > 16);
    return size;
  }

  function center(ctx, text, y, weight, size, family, color, max) {
    fit(ctx, text, weight, size, family, max || W - 160);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.fillText(text, W / 2, y);
  }

  function round(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* 標誌直接拿頁面裡 <symbol> 的路徑來畫 */
  function symbol(ctx, id, x, y, w, fill) {
    var sym = document.getElementById(id);
    if (!sym || typeof window.Path2D !== 'function') return 0;
    var vb = sym.viewBox.baseVal;
    var k = w / vb.width;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.translate(-vb.x, -vb.y);
    var list = sym.querySelectorAll('path');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.getAttribute('display') === 'none') continue;
      var path = new window.Path2D(el.getAttribute('d'));
      if (el.getAttribute('class') === 'logo-cube') {
        ctx.fillStyle = '#38271e';
        ctx.fill(path);
        ctx.strokeStyle = GOLD;
        ctx.lineWidth = 8;
        ctx.stroke(path);
      } else {
        ctx.fillStyle = fill || el.getAttribute('fill') || CREAM;
        ctx.fill(path);
      }
    }
    ctx.restore();
    return vb.height * k;
  }

  function board(ctx, d, top) {
    var cell = 78;
    var gap = 8;
    var size = cell * 6 + gap * 5;
    var x0 = (W - size) / 2;
    var pad = 16;
    round(ctx, x0 - pad, top, size + pad * 2, size + pad * 2, 18);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2;
    ctx.stroke();
    for (var i = 0; i < 36; i++) {
      var x = x0 + (i % 6) * (cell + gap);
      var y = top + pad + Math.floor(i / 6) * (cell + gap);
      var owner = d.owner[i];
      var mine = owner === d.mine;
      var color = mine ? '#17110d' : owner > 0 && d.colors[owner] ? d.colors[owner] : '#e6d6b8';
      round(ctx, x, y, cell, cell, 10);
      ctx.fillStyle = color;
      ctx.fill();
      if (d.line.indexOf(i) >= 0) {
        ctx.strokeStyle = '#ffd96b';
        ctx.lineWidth = 6;
        ctx.stroke();
      }
      ctx.fillStyle = mine ? '#8d7c63' : owner > 0 ? textOn(color) : '#3a2a1c';
      ctx.font = '700 34px Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(d.board[i]), x + cell / 2, y + cell / 2 + 2);
      ctx.textBaseline = 'alphabetic';
    }
    return top + size + pad * 2;
  }

  /*
   * d：lang、title、headline、moves（[前, 手數, 後]）、details（一排小字）、foot、
   *    board、owner（各 36 格）、colors（玩家編號對顏色）、line（連線的格子）、mine（地雷在 owner 裡的代號）
   */
  function draw(d) {
    var f = FONTS[d.lang] || FONTS.zh;
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#2f2118');
    bg.addColorStop(0.55, '#150e0a');
    bg.addColorStop(1, '#050302');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4;
    round(ctx, 26, 26, W - 52, H - 52, 26);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.6;
    round(ctx, 40, 40, W - 80, H - 80, 18);
    ctx.stroke();
    ctx.globalAlpha = 1;

    symbol(ctx, 'logo-mark', (W - 150) / 2, 66, 150);
    symbol(ctx, 'logo-word', (W - 380) / 2, 232, 380, GOLD);

    center(ctx, d.title, 420, '700', 78, f.head, GOLD);
    center(ctx, d.headline, 486, '700', 38, f.body, CREAM);

    /* 手數：數字放大 */
    var parts = d.moves;
    ctx.font = '700 44px ' + f.body;
    var w0 = ctx.measureText(parts[0]).width;
    var w2 = ctx.measureText(parts[2]).width;
    ctx.font = '900 104px Arial, sans-serif';
    var w1 = ctx.measureText(parts[1]).width;
    var x = (W - w0 - w1 - w2) / 2;
    ctx.textAlign = 'left';
    ctx.fillStyle = CREAM;
    ctx.font = '700 44px ' + f.body;
    ctx.fillText(parts[0], x, 596);
    ctx.fillText(parts[2], x + w0 + w1, 596);
    ctx.fillStyle = '#ffd96b';
    ctx.font = '900 104px Arial, sans-serif';
    ctx.fillText(parts[1], x + w0, 600);

    board(ctx, d, 640);

    center(ctx, d.details.join('　·　'), 1232, '400', 30, f.body, SOFT, W - 140);
    center(ctx, d.foot, 1290, '700', 26, f.body, GOLD, W - 140);
    return canvas;
  }

  MG.Cert = { draw: draw };
})();
