/* 九九乘法接龍五子棋：電腦對手（只用在兩人對戰） */
(function (root) {
  'use strict';

  var E = root.MG.Engine;
  var WIN = 100000;
  var WEIGHT = [0, 1, 3, 9, 27, 81];

  /* 所有五格連續的視窗，用來估計誰比較接近五子連線 */
  var WINDOWS = (function () {
    var list = [];
    for (var i = 0; i < E.LINES.length; i++) {
      var line = E.LINES[i];
      for (var j = 0; j + 5 <= line.length; j++) list.push(line.slice(j, j + 5));
    }
    return list;
  })();

  function evaluate(s, me, opp) {
    var score = 0;
    for (var i = 0; i < WINDOWS.length; i++) {
      var w = WINDOWS[i];
      var mine = 0;
      var theirs = 0;
      var blocked = false;
      for (var j = 0; j < 5; j++) {
        var o = s.owner[w[j]];
        if (o === me) mine++;
        else if (o === opp) theirs++;
        else if (o === E.MINE) blocked = true;
      }
      if (blocked) continue;
      if (theirs === 0) score += WEIGHT[mine];
      else if (mine === 0) score -= WEIGHT[theirs];
    }
    return score;
  }

  function shuffle(list, rnd) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = list[i];
      list[i] = list[j];
      list[j] = t;
    }
    return list;
  }

  function legalDigits(opt) {
    var list = [];
    for (var d = 1; d <= 9; d++) if (opt.legal[d]) list.push(d);
    return list;
  }

  function Timeout() {}

  /* p 是現在要出手的人，回傳對 p 而言的分數 */
  function search(s, p, opp, depth, alpha, beta, ply, clock) {
    if (clock.deadline && (++clock.nodes & 127) === 0 && Date.now() > clock.deadline) throw new Timeout();
    var opt = E.options(s);
    if (opt.mode === 'bomb') depth++; /* 只能踩地雷是被迫的一手，多看一層 */
    var best = -Infinity;
    for (var d = 1; d <= 9; d++) {
      if (!opt.legal[d]) continue;
      var c = E.clone(s);
      E.play(c, d);
      var val;
      if (c.over) val = c.winner === p ? WIN - ply : -(WIN - ply);
      else if (depth <= 1) val = evaluate(c, p, opp);
      else val = -search(c, opp, p, depth - 1, -beta, -alpha, ply + 1, clock);
      if (val > best) best = val;
      if (val > alpha) alpha = val;
      if (alpha >= beta) break;
    }
    return best;
  }

  function bestAtDepth(s, me, opp, moves, depth, clock) {
    var best = -Infinity;
    var pick = moves[0];
    for (var i = 0; i < moves.length; i++) {
      var c = E.clone(s);
      E.play(c, moves[i]);
      var val;
      if (c.over) val = c.winner === me ? WIN : -WIN;
      else if (depth <= 1) val = evaluate(c, me, opp);
      else val = -search(c, opp, me, depth - 1, -Infinity, -best, 1, clock);
      if (val > best) {
        best = val;
        pick = moves[i];
      }
    }
    return { digit: pick, score: best };
  }

  /* level：easy 生手、normal 熟手、master 高手、hard 達人、marshal 隱士（在 marshal.js）。回傳要按的數字 */
  function choose(state, level, rnd) {
    var random = rnd || Math.random;
    if (state.over || state.queue.length !== 2) return 0;
    var me = state.queue[0];
    var opp = state.queue[1];
    var moves = shuffle(legalDigits(E.options(state)), random);
    if (moves.length === 0) return 0;
    if (moves.length === 1 || !state.lastDigit) return moves[0];

    if (level === 'marshal') return root.MG.Marshal.choose(state, random);
    if (level === 'easy') {
      if (random() < 0.5) return moves[0];
      return bestAtDepth(state, me, opp, moves, 2, { nodes: 0, deadline: 0 }).digit;
    }
    if (level === 'normal') {
      return bestAtDepth(state, me, opp, moves, 3, { nodes: 0, deadline: 0 }).digit;
    }
    /* 高手和達人：在時間內一層一層加深 */
    var maxDepth = level === 'master' ? 6 : 12;
    var clock = { nodes: 0, deadline: Date.now() + 350 };
    var result = bestAtDepth(state, me, opp, moves, 2, { nodes: 0, deadline: 0 });
    for (var depth = 3; depth <= maxDepth; depth++) {
      try {
        result = bestAtDepth(state, me, opp, moves, depth, clock);
      } catch (err) {
        if (err instanceof Timeout) break;
        throw err;
      }
      if (Math.abs(result.score) >= WIN - 50) break; /* 已經看到勝負，不必再算 */
    }
    return result.digit;
  }

  root.MG.AI = { choose: choose, evaluate: evaluate };
})(typeof window !== 'undefined' ? window : this);
