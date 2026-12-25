/* 九九乘法接龍五子棋：電腦對手「元帥」。算式請照原樣保留，改動會影響結果 */
(function (root) {
  'use strict';

  var E = root.MG.Engine;
  var floor = Math.floor;
  var THINK = 7;

  function lineScore(own, cell, parent, a, b) {
    var pos = [0, 0, 0, 0, 0, 0];
    var who = [-19, -19, -19, -19, -19, -19];
    var bestA = [0, 0, 0, 0];
    var bestB = [0, 0, 0, 0];
    var ns = cell % 6 || 6;
    var hen = floor((cell - 1) / 6) * 6;
    var df = ns - hen / 6;
    var dp = ns + hen / 6;
    for (var j = 0; j < 4; j++) {
      var j2 = floor(j / 2);
      var j3 = floor(j / 3);
      for (var i = 0; i < 6; i++) {
        pos[i] = cell - (ns - i - 1) * (j - j2 - j3) - (hen - i * 6) * (1 - j + j2 * 2 - j3) +
          j3 * (30 - hen * 2) + j2 * ((1 - floor((df + 6) / 7)) * 6 + floor(df / 2)) * (j2 - j3) +
          j3 * floor(dp / 7) - j3 * 6 * (1 - floor(dp / 6));
        if (j < 2 || (j === 2 && df < 3 && df >= 0) || (j === 3 && dp < 8 && dp > 4)) {
          if ((i === 5 && j === 2 && df !== 1) || (i === 5 && j === 3 && dp !== 6)) continue;
          var o = own[pos[i] - 1];
          if (o === a || (parent > 0 && pos[i] === parent)) who[i] = 9;
          else if (o === E.MINE) who[i] = 1;
          else if (o === b) who[i] = 3;
          else who[i] = 0;
        } else {
          who[i] = -99;
        }
      }
      if (who[0] === 9 && who[5] === 9) { bestA[j] = 0; continue; }
      if (who[0] === 3 && who[5] === 3) { bestB[j] = 0; continue; }
      var from = 0;
      var to = 1;
      if ((j === 2 && df !== 1) || (j === 3 && dp !== 6)) to = 0;
      else if ((j === 0 && hen === 30) || (j === 1 && ns === 6)) from = 1;
      else if ((j === 1 && ns === 1) || (j === 0 && hen === 0)) to = 0;
      else if ((j === 2 && ns === 6 && hen === 30) || (j === 3 && ns === 6 && hen === 0)) from = 1;
      else if ((j === 3 && ns === 1 && hen === 30) || (j === 2 && ns === 1 && hen === 0)) to = 0;
      var maxA = -99;
      var maxB = -99;
      for (var m = from; m <= to; m++) {
        var p = 0;
        var d = 0;
        var mines = 0;
        for (var k = 0; k < 5; k++) {
          var v = who[k + m];
          if (v === 9) p++;
          else if (v === 1) mines++;
          else if (v === 3) d++;
        }
        var scoreA = (p * floor((4 - d) / 4) - d * floor((4 - p) / 4)) * (1 - mines);
        var scoreB = (d * floor((4 - p) / 4) - p * floor((4 - d) / 4)) * (1 - mines);
        if (scoreA > maxA) maxA = scoreA;
        if (scoreB > maxB) maxB = scoreB;
      }
      bestA[j] = maxA;
      bestB[j] = maxB;
    }
    return [Math.max.apply(null, bestA), Math.max.apply(null, bestB)];
  }

  function table(s) {
    var opt = E.options(s);
    var me = s.queue[0];
    var opp = s.queue[1];

    var meFirst = s.moves % 2 === 0;
    var a = meFirst ? opp : me;
    var b = meFirst ? me : opp;
    var legal = {};
    var mine = -1;
    var rows = [];
    var i;
    var j;
    for (j = 1; j <= 9; j++) if (opt.legal[j]) legal[opt.cells[j] + 1] = true;
    for (i = 1; i <= 36; i++) {
      var ns = i % 6 || 6;
      var hen = floor((i - 1) / 6) * 6;
      var place = 1;
      if ((ns === 3 || ns === 4) && (hen === 12 || hen === 18)) place = 3;
      else if ((ns === 1 || ns === 5) && (hen === 6 || hen === 24)) place = 2;
      var now = lineScore(s.owner, i, 0, a, b);
      var rank = -99;
      if (legal[i]) {
        if (now[0] === 4) rank = 10;
        else if (now[1] === 4 && now[0] < 4) rank = 9;
        else if (now[1] < 4 && now[0] < 4) rank = now[0] < now[1] ? 8 : 7;
        else rank = 0;
      }
      if (s.owner[i - 1] === E.MINE) mine = s.board[i - 1];
      rows.push({ cell: i, rank: rank, a: now[0], b: now[1], place: place });
    }
    if (s.moves < 2) return rows;

    for (j = 1; j <= 9; j++) {
      var at = s.pos[s.lastDigit * j];
      var row = rows[at];
      var open = (opt.mode === 'normal' && s.owner[at] === E.EMPTY) || (opt.mode === 'steal' && s.owner[at] !== E.MINE);
      if (!open) continue;
      for (i = 1; i <= 36; i++) {
        var after = lineScore(s.owner, i, at + 1, a, b);
        if ((after[1] >= 4 || after[0] >= 4) && row.rank < THINK) row.rank = -10;
        if (row.rank >= 9 || row.rank <= -9) continue;
        var da = after[0] - rows[i - 1].a;
        var db = after[1] - rows[i - 1].b;
        if ((after[1] === 4 || after[0] === 4) && row.rank > 6) row.rank = -11;
        if (da < -3) row.rank = -10;
        if (row.rank >= THINK) continue;
        if (da <= 2 && db > 2) row.rank = -5;
        else if (da <= 2 && db > 0) row.rank = -4;
        else if (da >= 0 && db > 0) row.rank = -2;
        else if (da > 0 && db === 0) row.rank = -1;
        else if (da === 0 && db === 0) row.rank = 0;
        else if (da > 0 && db < 3) row.rank = 6;
        else if (mine > 0 && mine % j === 0 && s.board[at] % j === 0) row.rank++;
      }
    }
    return rows;
  }

  function choose(s, rnd) {
    var opt = E.options(s);
    var rows = table(s).filter(function (r) {
      for (var d = 1; d <= 9; d++) if (opt.legal[d] && opt.cells[d] === r.cell - 1) return true;
      return false;
    });
    rows.sort(function (x, y) { return y.rank - x.rank || y.place - x.place || x.cell - y.cell; });
    var top = rows.filter(function (r) { return r.rank === rows[0].rank && r.a === rows[0].a; });
    return s.board[top[floor(rnd() * top.length)].cell - 1] / s.lastDigit;
  }

  root.MG.Marshal = { choose: choose, table: table };
})(typeof window !== 'undefined' ? window : this);
