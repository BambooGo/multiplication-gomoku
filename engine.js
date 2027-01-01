/* 九九乘法接龍五子棋：規則引擎（不碰畫面，方便單獨測試） */
(function (root) {
  'use strict';

  var EMPTY = 0;
  var MINE = -1;
  var SIZE = 6;

  /* 九九乘法表剛好有 36 個不同的乘積，對應 6x6 棋盤 */
  var VALUES = (function () {
    var seen = {};
    var list = [];
    for (var a = 1; a <= 9; a++) {
      for (var b = a; b <= 9; b++) {
        if (!seen[a * b]) {
          seen[a * b] = true;
          list.push(a * b);
        }
      }
    }
    return list.sort(function (x, y) { return x - y; });
  })();

  /* 所有橫、縱、斜線（長度 3 以上才可能連線） */
  var LINES = (function () {
    var lines = [];
    var dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < SIZE; r++) {
      for (var c = 0; c < SIZE; c++) {
        for (var d = 0; d < dirs.length; d++) {
          var dr = dirs[d][0];
          var dc = dirs[d][1];
          var pr = r - dr;
          var pc = c - dc;
          if (pr >= 0 && pr < SIZE && pc >= 0 && pc < SIZE) continue; /* 不是這條線的起點 */
          var line = [];
          var rr = r;
          var cc = c;
          while (rr >= 0 && rr < SIZE && cc >= 0 && cc < SIZE) {
            line.push(rr * SIZE + cc);
            rr += dr;
            cc += dc;
          }
          if (line.length >= 3) lines.push(line);
        }
      }
    }
    return lines;
  })();

  function shuffledBoard(rnd) {
    var random = rnd || Math.random;
    var list = VALUES.slice();
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var t = list[i];
      list[i] = list[j];
      list[j] = t;
    }
    return list;
  }

  function isValidBoard(board) {
    if (!Array.isArray(board) || board.length !== 36) return false;
    var sorted = board.slice().sort(function (x, y) { return x - y; });
    for (var i = 0; i < 36; i++) {
      if (sorted[i] !== VALUES[i]) return false;
    }
    return true;
  }

  /*
   * order：玩家編號依出手順序排列，例如 [1, 3] 或 [1, 2, 3, 4]
   * mineCount：要設幾枚地雷，不給就是「人數減一」；給 0 就是不設地雷的玩法
   */
  function newGame(board, order, mineCount) {
    if (!isValidBoard(board)) throw new Error('棋盤內容不正確');
    if (!Array.isArray(order) || order.length < 2 || order.length > 4) throw new Error('玩家人數要 2 到 4 人');
    var pos = [];
    for (var i = 0; i < 36; i++) pos[board[i]] = i;
    var owner = [];
    for (var k = 0; k < 36; k++) owner.push(EMPTY);
    var mines = order.length - 1;
    if (typeof mineCount === 'number' && mineCount >= 0 && mineCount <= 3 && mineCount === Math.floor(mineCount)) mines = mineCount;
    return {
      board: board.slice(),
      pos: pos,
      owner: owner,
      queue: order.slice(),        /* queue[0] 是現在要出手的人 */
      minesLeft: mines,            /* 還要設幾枚地雷 */
      lastDigit: 0,                /* 上家按的數字，0 表示還沒有人按 */
      lastCell: -1,                /* 上一手乘出來的格子，搶地時不能搶 */
      moves: 0,
      over: false,
      winner: 0,
      winners: []                  /* 通常一位；有人出局後好幾人同時剛好連線，就不只一位 */
    };
  }

  function clone(s) {
    return {
      board: s.board,
      pos: s.pos,
      owner: s.owner.slice(),
      queue: s.queue.slice(),
      minesLeft: s.minesLeft,
      lastDigit: s.lastDigit,
      lastCell: s.lastCell,
      moves: s.moves,
      over: s.over,
      winner: s.winner,
      winners: s.winners.slice()
    };
  }

  /* 幾個人玩就要「剛好」幾子連線：2 人 5 子、3 人 4 子、4 人 3 子 */
  function needFor(count) {
    return 7 - count;
  }

  /* 找出剛好 need 子的連線（多一子都不算），回傳格子編號陣列或 null */
  function findExactLine(owner, player, need) {
    for (var i = 0; i < LINES.length; i++) {
      var line = LINES[i];
      var run = 0;
      for (var j = 0; j <= line.length; j++) {
        if (j < line.length && owner[line[j]] === player) {
          run++;
        } else {
          if (run === need) return line.slice(j - run, j);
          run = 0;
        }
      }
    }
    return null;
  }

  /*
   * 現在這一手可以按哪些數字。
   * mode：first 第一手、normal 有空格可下、bomb 只剩地雷可踩、steal 可搶地或回自己的地、over 已結束
   */
  function options(s) {
    var legal = [];
    var cells = [];
    for (var i = 0; i <= 9; i++) {
      legal.push(false);
      cells.push(-1);
    }
    if (s.over) return { mode: 'over', legal: legal, cells: cells };
    if (!s.lastDigit) {
      for (var d = 1; d <= 9; d++) legal[d] = true;
      return { mode: 'first', legal: legal, cells: cells };
    }
    var empties = 0;
    var mines = 0;
    for (var k = 1; k <= 9; k++) {
      var idx = s.pos[s.lastDigit * k];
      cells[k] = idx;
      if (s.owner[idx] === EMPTY) empties++;
      else if (s.owner[idx] === MINE) mines++;
    }
    var mode = empties > 0 ? 'normal' : (mines > 0 ? 'bomb' : 'steal');
    for (var n = 1; n <= 9; n++) {
      var o = s.owner[cells[n]];
      if (mode === 'normal') legal[n] = o === EMPTY;
      else if (mode === 'bomb') legal[n] = o === MINE;
      else legal[n] = cells[n] !== s.lastCell;
    }
    return { mode: mode, legal: legal, cells: cells };
  }

  function eliminate(s, player) {
    for (var i = 0; i < 36; i++) {
      if (s.owner[i] === player) s.owner[i] = EMPTY;
    }
    s.queue = s.queue.filter(function (p) { return p !== player; });
  }

  /* 有人出局後：剩一人就是贏家；否則人數變少、連子數加一，原本多一子的連線可能變成剛好，
     符合的人全部獲勝（可能不只一位），要不要再分高下由玩家自己決定 */
  function settle(s, ev) {
    if (s.queue.length === 1) {
      s.over = true;
      s.winner = s.queue[0];
      s.winners = [s.winner];
      ev.winner = s.winner;
      return;
    }
    var need = needFor(s.queue.length);
    var winners = [];
    var lines = [];
    for (var i = 0; i < s.queue.length; i++) {
      var line = findExactLine(s.owner, s.queue[i], need);
      if (!line) continue;
      winners.push(s.queue[i]);
      lines.push(line);
    }
    if (!winners.length) return;
    s.over = true;
    s.winner = winners[0];
    s.winners = winners;
    ev.winner = s.winner;
    ev.latent = true;
    ev.lines = lines;
    ev.line = [].concat.apply([], lines);
    ev.lineLen = need;
  }

  /* 出手：直接改動 s，回傳這一手發生的事；不合法回傳 null */
  function play(s, digit) {
    if (digit !== Math.floor(digit) || digit < 1 || digit > 9) return null;
    var opt = options(s);
    if (!opt.legal[digit]) return null;
    var me = s.queue[0];
    var ev = {
      player: me,
      digit: digit,
      prevDigit: s.lastDigit,
      mode: opt.mode,
      type: 'first',  /* first、mine、claim、steal、return、boom */
      product: 0,
      cell: -1,
      from: EMPTY,    /* 搶地時，原本的地主 */
      out: 0,         /* 這一手出局的人 */
      outReason: '',  /* mine 踩地雷、bridge 過河拆橋 */
      line: null,     /* 連線的格子；好幾人同時獲勝時全部接在一起 */
      lines: null,    /* 好幾人同時獲勝時，一人一條 */
      lineLen: 0,
      latent: false,
      winner: 0
    };
    s.moves++;
    s.queue.push(s.queue.shift());
    if (opt.mode === 'first') {
      s.lastDigit = digit;
      return ev;
    }
    var idx = opt.cells[digit];
    ev.product = s.lastDigit * digit;
    ev.cell = idx;
    s.lastDigit = digit;
    s.lastCell = idx;

    if (opt.mode === 'bomb') {
      ev.type = 'boom';
      ev.out = me;
      ev.outReason = 'mine';
      eliminate(s, me);
      settle(s, ev);
      return ev;
    }
    if (s.minesLeft > 0) {
      s.owner[idx] = MINE;
      s.minesLeft--;
      ev.type = 'mine';
      return ev;
    }
    ev.from = s.owner[idx];
    s.owner[idx] = me;
    ev.type = opt.mode === 'steal' ? (ev.from === me ? 'return' : 'steal') : 'claim';

    var need = needFor(s.queue.length);
    var line = findExactLine(s.owner, me, need);
    if (line) {
      /* 過河拆橋：讓我完成連線的上家出局 */
      var bridge = s.queue[s.queue.length - 2];
      ev.line = line;
      ev.lineLen = need;
      ev.out = bridge;
      ev.outReason = 'bridge';
      eliminate(s, bridge);
      var mine = line.slice();
      settle(s, ev);
      if (!ev.latent) ev.line = mine;
    }
    return ev;
  }

  root.MG = root.MG || {};
  root.MG.Engine = {
    EMPTY: EMPTY,
    MINE: MINE,
    VALUES: VALUES,
    LINES: LINES,
    shuffledBoard: shuffledBoard,
    isValidBoard: isValidBoard,
    newGame: newGame,
    clone: clone,
    needFor: needFor,
    findExactLine: findExactLine,
    options: options,
    play: play
  };
})(typeof window !== 'undefined' ? window : this);
