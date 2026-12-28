/* 九五龍棋：進場動畫。方塊落定、雙龍對撞、帝王浮現、字蓋上去，最後飛到選單上標誌的位置 */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var HOLD_MS = 3400;      /* 從開始到標誌飛走 */
  var CALM_MS = 1400;      /* 系統設定成減少動態效果時，只淡入淡出 */
  var FLY_MS = 620;
  var FAST_MS = 320;       /* 按了略過 */
  var REST_MS = 380;       /* 標誌落定後停一下，再跳出規則 */
  var MARK = 972;          /* 標誌的座標寬度 */

  function $(id) { return document.getElementById(id); }

  /* 直接用頁面上那一份標誌的零件，換標誌時不用改這裡 */
  function copyParts(symbolId, svg, wanted) {
    var from = $(symbolId).children;
    var beads = 0;
    var chars = 0;
    for (var i = 0; i < from.length; i++) {
      var name = from[i].getAttribute('class') || '';
      // lg-lite 是首頁在手機寬度才用的簡化版，動畫用不到
      if (name === 'lg-lite' || !wanted(name)) continue;
      var part = from[i].cloneNode(true);
      if (name === 'lg-bead') part.setAttribute('class', name + ' n' + (++beads));
      if (name === 'lg-ch') part.setAttribute('class', name + ' n' + (++chars));
      svg.appendChild(part);
    }
  }

  function flash(svg) {
    var blade = document.createElementNS(NS, 'path');
    blade.setAttribute('class', 'intro-flash');
    blade.setAttribute('d', 'M500 -160L511 500L500 1160L489 500Z');
    svg.appendChild(blade);
  }

  function play(title, done) {
    var box = $('intro');
    var root = document.documentElement;
    var calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var timer = 0;
    var leaving = false;

    if (!box || typeof box.animate !== 'function') {
      if (box) box.parentNode.removeChild(box);
      done();
      return;
    }

    copyParts('logo-mark', $('intro-face'), function (n) { return n === 'logo-cube'; });
    copyParts('logo-mark', $('intro-mark'), function (n) { return n !== 'logo-cube'; });
    copyParts('logo-word', $('intro-word'), function () { return true; });
    flash($('intro-mark'));
    $('intro-name').textContent = title;
    root.classList.add('intro-on');

    function finish() {
      root.classList.remove('intro-on');
      if (box.parentNode) box.parentNode.removeChild(box);
      done();
    }

    /* 從現在的位置飛到選單上同一個圖形的位置 */
    function fly(node, target, ms, around) {
      var a = node.getBoundingClientRect();
      var b = target.getBoundingClientRect();
      if (!a.width || !b.width) return;
      function at(x, y, k) {
        return 'translate(' + (b.left - a.left) * x + 'px,' + (b.top - a.top) * y + 'px) scale(' + (1 + (b.width / a.width - 1) * k) + ')';
      }
      var path = [{ transform: at(0, 0, 0) }, { transform: at(1, 1, 1) }];
      /* 字先往右、再往上，才不會壓到方塊 */
      if (around) path.splice(1, 0, { transform: at(0.92, 0.2, 0.7), offset: 0.5 });
      node.animate(path, { duration: ms, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'both' });
    }

    function fade(node, ms, wait) {
      return node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, delay: wait || 0, easing: 'ease-in-out', fill: 'both' });
    }

    function leave(ms, rest) {
      if (leaving) return;
      leaving = true;
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKey, true);
      box.classList.add('settled');
      if (calm) {
        fade(box, ms);
      } else {
        fly($('intro-block'), document.querySelector('.menu .logo-mark'), ms);
        fly($('intro-word'), document.querySelector('.menu .logo-word'), ms, true);
        fade($('intro-name'), ms / 3);
        fade($('intro-bg'), ms * 0.7, ms * 0.3);
      }
      fade($('intro-skip'), ms / 3);
      window.setTimeout(finish, ms + (rest || 30));
    }

    function onKey(e) {
      if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta') return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      e.preventDefault();
      leave(FAST_MS);
    }

    function start() {
      /* 龍從畫面外衝進來，不管螢幕多寬都一樣 */
      var size = $('intro-block').getBoundingClientRect().width || 300;
      $('intro-mark').style.setProperty('--fly', Math.round((window.innerWidth / 2 / size + 0.55) * MARK) + 'px');
      box.classList.add('play');
      box.addEventListener('click', function () { leave(FAST_MS); });
      document.addEventListener('keydown', onKey, true);
      timer = window.setTimeout(function () { leave(FLY_MS, calm ? 0 : REST_MS); }, calm ? CALM_MS : HOLD_MS);
    }

    /* 在背景分頁打開時，等使用者切過來才開始 */
    if (document.hidden) {
      document.addEventListener('visibilitychange', function once() {
        if (document.hidden) return;
        document.removeEventListener('visibilitychange', once);
        start();
      });
    } else {
      /* 等第一個畫面真的畫出來再開始，免得開頭卡住 */
      window.requestAnimationFrame(function () { window.requestAnimationFrame(start); });
    }
  }

  window.MG = window.MG || {};
  window.MG.Intro = { play: play };
})();
