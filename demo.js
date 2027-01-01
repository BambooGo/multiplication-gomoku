/* 九九乘法接龍五子棋：規則的動畫版。玩家自己點才走下一幕，不會自動播放。文字在 i18n.js 的 demo */
(function () {
  'use strict';

  /* 示範用的小棋盤，三列五欄 */
  var A = [12, 45, 32, 7, 28, 15, 18, 21, 24, 42, 8, 54, 30, 63, 10];
  var B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 18, 24, 27, 36, 45];
  var X = -1;  /* 地雷 */

  function add(a, b) {
    var o = {};
    var k;
    for (k in a) o[k] = a[k];
    for (k in b) o[k] = b[k];
    return o;
  }

  var bridge = { 7: X, 54: X, 63: X, 18: 1, 21: 1, 45: 2, 30: 2, 32: 3, 8: 3, 42: 4, 10: 4, 12: 4 };
  var bridgeOut = add(bridge, { 24: 1, 42: 0, 10: 0, 12: 0 });
  var spot = { 15: X, 42: X, 10: X, 18: 1, 21: 1, 45: 2, 32: 2, 7: 2, 28: 2, 8: 3, 30: 3, 12: 4 };
  var spotOut = add(spot, { 24: 1, 12: 0 });
  var egg = { 1: 1, 2: 2, 3: 3, 4: 1, 5: 2, 6: 3, 7: 1, 8: 2, 9: X, 27: X };
  var eggOut = add(egg, { 1: 0, 4: 0, 7: 0 });
  var steal = add(egg, { 9: 3, 36: X });
  var five = { 45: X, 15: 1, 18: 1, 21: 1, 24: 1, 12: 2, 30: 2, 8: 2 };
  var four = [1, 2, 3, 4];

  /*
   * 一條規則一組。seats 照出手順序排；每一幕：
   * own 誰佔了哪些格子、turn 輪到誰、key 按了哪個數字、eq 大字算式（word 是要翻譯的字）、
   * pick 金框、hint 藍色虛線、ring 紅框、lines 金線的頭尾、out 出局的人、win 贏的人
   */
  var RULES = [
    { board: A, seats: [1, 2], scenes: [
      { word: 'part' },
      { all: true }
    ] },
    { board: A, seats: [1, 2], scenes: [
      { turn: 1 },
      { turn: 1, key: 9, eq: '9' },
      { own: { 45: X }, turn: 2, key: 5, eq: '9 × 5 = 45' }
    ] },
    { board: A, seats: [1, 2], scenes: [
      { own: { 45: X }, turn: 1, pick: [10, 15, 30], eq: '5 × ?' },
      { own: { 45: X }, turn: 1, key: 3, pick: [15], hint: [12, 18, 21, 24], eq: '5 × 3 = 15 ?' },
      { own: { 45: X, 15: 1 }, turn: 1, key: 3, eq: '5 × 3 = 15' },
      { own: { 45: X, 15: 1, 24: 2 }, turn: 2, key: 8, eq: '3 × 8 = 24' }
    ] },
    { board: A, seats: [1, 2], scenes: [
      { own: five, turn: 1, eq: '7 - 2 = 5' },
      { own: add(five, { 42: 1 }), turn: 1, key: 7, eq: '6 × 7 = 42', lines: [[15, 42]] },
      { own: add(five, { 42: 1 }), win: [1], word: 'win', lines: [[15, 42]] },
      { seats: four, own: { 7: X, 54: X, 10: X, 45: 1, 21: 1, 63: 1, 12: 2, 18: 3, 30: 4 }, turn: 1, eq: '7 - 4 = 3', lines: [[45, 63]] },
      { seats: four, own: { 7: X, 54: X, 10: X, 15: 1, 18: 1, 21: 1, 24: 1, 12: 2, 32: 3, 30: 4 }, turn: 1, word: 'over' }
    ] },
    { board: A, seats: [4, 1, 2, 3], scenes: [
      { own: bridge, turn: 4, key: 3, eq: '4 × 3 = 12' },
      { own: add(bridge, { 24: 1 }), turn: 1, key: 8, eq: '3 × 8 = 24', lines: [[18, 24]] },
      { own: bridgeOut, turn: 1, out: 4, word: 'outD', lines: [[18, 24]] },
      { own: bridgeOut, turn: 2, out: 4, eq: '7 - 3 = 4', hint: [15, 42] }
    ] },
    { board: A, seats: [4, 1, 2, 3], scenes: [
      { own: spot, turn: 4, key: 3, word: 'over' },
      { own: spotOut, turn: 1, key: 8, out: 4, eq: '3 × 8 = 24', lines: [[18, 24]] },
      { own: spotOut, out: 4, win: [2], eq: '7 - 3 = 4', lines: [[45, 28]] },
      { own: add(spotOut, { 54: 3, 63: 3 }), out: 4, win: [2, 3], word: 'both', lines: [[45, 28], [8, 63]] }
    ] },
    { board: B, seats: [3, 1, 2], scenes: [
      { own: egg, turn: 1, eq: '1 × ?' },
      { own: egg, turn: 1, ring: 9, eq: '1 × 9 = 9 ?' },
      { own: eggOut, turn: 1, key: 9, out: 1, ring: 9, word: 'outA' },
      { own: eggOut, turn: 2, out: 1, eq: '7 - 2 = 5' }
    ] },
    { board: B, seats: [3, 1, 2], scenes: [
      { own: steal, turn: 1, eq: '1 × ?' },
      { own: steal, turn: 1, pick: [1, 2, 4, 5, 6, 7, 8, 9], word: 'steal' },
      { own: add(steal, { 5: 1 }), turn: 1, key: 5, eq: '1 × 5 = 5' }
    ] }
  ];

  function restart(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  /* ui：seats、board、keys、eq、dots 五個容器；paint、unpaint 是遊戲本身上色的方法 */
  function create(ui) {
    var tiles = {};
    var seats = {};
    var lines = [];
    var drawn = '';

    for (var d = 1; d <= 9; d++) ui.keys.appendChild(document.createElement('span')).textContent = String(d);

    function makeSeats(list, names) {
      ui.seats.textContent = '';
      seats = {};
      list.forEach(function (id, i) {
        if (i) ui.seats.appendChild(document.createElement('i')).textContent = '→';
        var s = document.createElement('span');
        s.className = 'seat';
        s.textContent = names[id - 1];
        ui.seats.appendChild(s);
        seats[id] = s;
      });
    }

    function makeBoard(list) {
      ui.board.textContent = '';
      tiles = {};
      lines = [];
      list.forEach(function (v) {
        var b = document.createElement('span');
        b.className = 'demo-tile';
        b.textContent = String(v);
        ui.board.appendChild(b);
        tiles[v] = { el: b, who: 0 };
      });
      for (var i = 0; i < 2; i++) {
        var l = document.createElement('div');
        l.className = 'win-line';
        l.style.setProperty('--d', '0.35s');
        ui.board.appendChild(l);
        lines.push(l);
      }
    }

    function drawLine(l, pair) {
      if (!pair) {
        l.classList.remove('show');
        l.dataset.key = '';
        return;
      }
      var a = tiles[pair[0]].el;
      var b = tiles[pair[1]].el;
      var ax = a.offsetLeft + a.offsetWidth / 2;
      var ay = a.offsetTop + a.offsetHeight / 2;
      var dx = b.offsetLeft + b.offsetWidth / 2 - ax;
      var dy = b.offsetTop + b.offsetHeight / 2 - ay;
      var angle = Math.atan2(dy, dx);
      var extra = a.offsetWidth * 0.38;
      l.style.left = (ax - Math.cos(angle) * extra) + 'px';
      l.style.top = (ay - Math.sin(angle) * extra - 2) + 'px';
      l.style.width = (Math.sqrt(dx * dx + dy * dy) + extra * 2) + 'px';
      l.style.setProperty('--a', angle.toFixed(4) + 'rad');
      if (l.dataset.key === pair.join()) return;
      l.dataset.key = pair.join();
      restart(l, 'show');
    }

    return function (r, n, text) {
      var R = RULES[r];
      var s = R.scenes[n];
      var own = s.own || {};
      var list = s.seats || R.seats;
      var cleared = 0;
      /* 換到另一條規則時直接擺好，同一條往下點才翻棋子 */
      var key = r + '|' + list.join() + '|' + text.names.join();
      var fresh = drawn !== key;
      if (fresh) {
        makeBoard(R.board);
        makeSeats(list, text.names);
      }
      drawn = key;
      R.board.forEach(function (v) {
        var t = tiles[v];
        var who = own[v] || 0;
        var c = t.el.classList;
        c.toggle('hint', !!s.hint && s.hint.indexOf(v) >= 0);
        c.toggle('pick', !!s.pick && s.pick.indexOf(v) >= 0);
        c.toggle('ring', s.ring === v);
        if (who > 0) ui.paint(t.el, who);
        else ui.unpaint(t.el);
        if (t.who === who) return;
        /* 出局的人的地，一顆接一顆翻回空白 */
        t.el.style.animationDelay = who ? '0s' : (0.25 * cleared++) + 's';
        t.who = who;
        c.toggle('own', who > 0);
        c.toggle('mine', who === X);
        if (!fresh) restart(t.el, 'flip');
      });
      list.forEach(function (id) {
        ui.paint(seats[id], id);
        seats[id].classList.toggle('turn', s.turn === id);
        seats[id].classList.toggle('out', s.out === id);
        seats[id].classList.toggle('champion', !!s.win && s.win.indexOf(id) >= 0);
      });
      lines.forEach(function (l, i) { drawLine(l, s.lines && s.lines[i]); });
      ui.keys.classList.toggle('all', !!s.all);
      [].forEach.call(ui.keys.children, function (k, i) { k.classList.toggle('on', s.key === i + 1); });
      var eq = s.word ? text.words[s.word] : s.eq || '';
      if (ui.eq.textContent !== eq) {
        ui.eq.textContent = eq;
        /* 這一句比較長，字小一點才放得下 */
        ui.eq.classList.toggle('note', s.word === 'part');
        restart(ui.eq, 'pop');
      }
      ui.dots.textContent = '';
      R.scenes.forEach(function (x, i) { ui.dots.appendChild(document.createElement('span')).className = i === n ? 'on' : ''; });
    };
  }

  window.MG = window.MG || {};
  window.MG.Demo = {
    create: create,
    size: RULES.length,
    scenes: function (r) { return RULES[r].scenes.length; },
    /* 這一幕完整的算式，給朗讀用；還沒算出來的（有問號）不唸 */
    formula: function (r, n) {
      var eq = RULES[r].scenes[n].eq || '';
      return /=/.test(eq) && !/\?/.test(eq) ? eq : '';
    }
  };
})();
