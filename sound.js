/* 九九乘法接龍五子棋：音效和背景音樂（用瀏覽器的 Web Audio 當場合成，沒有任何音檔） */
(function () {
  'use strict';

  var ctx = null;
  var enabled = true;

  /* 音效和背景音樂共用同一個聲音出口 */
  function context() {
    if (!ctx) {
      var Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      try {
        ctx = new Ctor();
      } catch (err) {
        return null;
      }
    }
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
    return ctx;
  }

  function audio() {
    return enabled ? context() : null;
  }

  /* 一個會衰減的音：from 到 to 是音高滑動，沒給 to 就不滑 */
  function tone(c, at, dur, type, gain, from, to) {
    var osc = c.createOscillator();
    var amp = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, at + dur);
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(gain, at + 0.005);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(amp);
    amp.connect(c.destination);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  }

  /* 一小段雜音，過濾後當作木頭碰撞的「喀」聲 */
  function click(c, at, dur, gain, freq) {
    var n = Math.max(1, Math.floor(c.sampleRate * dur));
    var buf = c.createBuffer(1, n, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var src = c.createBufferSource();
    var filter = c.createBiquadFilter();
    var amp = c.createGain();
    src.buffer = buf;
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = 1.2;
    amp.gain.value = gain;
    src.connect(filter);
    filter.connect(amp);
    amp.connect(c.destination);
    src.start(at);
  }

  /* 木頭敲在木頭上 */
  function knock(c, at, pitch, gain) {
    click(c, at, 0.03, gain * 0.9, 2400);
    tone(c, at, 0.11, 'triangle', gain, pitch, pitch * 0.72);
    tone(c, at, 0.05, 'sine', gain * 0.4, pitch * 2.6);
  }

  /*
   * 踩到地雷：一點點爆炸聲。先是短促的「砰」，再來是悶悶散開的餘音，最後幾粒碎屑。
   * 主要的聲音放在中頻，手機的小喇叭才聽得到
   */
  function blast(c, at) {
    var dur = 0.85;
    var n = Math.floor(c.sampleRate * dur);
    var buf = c.createBuffer(1, n, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.2);
    var src = c.createBufferSource();
    var filter = c.createBiquadFilter();
    var amp = c.createGain();
    src.buffer = buf;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3200, at);
    filter.frequency.exponentialRampToValueAtTime(260, at + 0.6);
    amp.gain.setValueAtTime(0.42, at);
    src.connect(filter);
    filter.connect(amp);
    amp.connect(c.destination);
    src.start(at);
    tone(c, at, 0.45, 'triangle', 0.4, 190, 42);
    tone(c, at, 0.12, 'square', 0.06, 320, 90);
    var bits = [0.2, 0.29, 0.36, 0.47, 0.6];
    for (var k = 0; k < bits.length; k++) click(c, at + bits[k], 0.02, 0.13 - k * 0.02, 2600 + k * 500);
  }

  function note(c, at, freq, gain) {
    tone(c, at, 0.42, 'sine', gain, freq);
    tone(c, at, 0.09, 'sine', gain * 0.35, freq * 4);
  }

  var SOUNDS = {
    tap: function (c, t) { knock(c, t, 300, 0.22); },
    place: function (c, t) { knock(c, t, 240, 0.3); knock(c, t + 0.16, 250, 0.1); },
    steal: function (c, t) { knock(c, t, 320, 0.24); knock(c, t + 0.09, 380, 0.24); knock(c, t + 0.25, 260, 0.1); },
    mine: function (c, t) { tone(c, t, 0.32, 'sine', 0.4, 120, 58); click(c, t, 0.08, 0.2, 500); },
    boom: function (c, t) { blast(c, t); },
    out: function (c, t) { note(c, t, 440, 0.2); note(c, t + 0.16, 349, 0.2); note(c, t + 0.32, 262, 0.22); },
    win: function (c, t) {
      var scale = [523, 659, 784, 1047, 1319];
      for (var i = 0; i < scale.length; i++) note(c, t + i * 0.13, scale[i], 0.22);
      note(c, t + 0.75, 1047, 0.2);
      note(c, t + 0.75, 1568, 0.14);
    },
    undo: function (c, t) { knock(c, t, 200, 0.12); },
    page: function (c, t) { click(c, t, 0.025, 0.12, 3200); }
  };

  function play(name, delay) {
    var c = audio();
    if (!c || !SOUNDS[name]) return;
    try {
      SOUNDS[name](c, c.currentTime + (delay || 0) + 0.01);
    } catch (err) {
      /* 聲音出不來不影響遊戲 */
    }
  }

  /*
   * ---------- 背景音樂：日、夜兩首，都是十六小節循環 ----------
   * 日（亮色）：D 大調五聲音階，輕快、音域高，像早晨。
   * 夜（深色）：B 小調五聲音階，慢板、音域低、留白多。兩首用的是同一組音，只是重心不同，旋律走向也相反：
   * 日的句子往上走，夜的句子往下走。
   * 每小節的旋律：[第幾拍, 音高, 幾拍長]，音高是 MIDI 編號
   */
  var SONGS = {
    day: {
      bpm: 84,
      cutoff: 3400,
      lead: 0.17,
      melody: [
        [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
        [[0, 76, 1.5], [1.5, 74, 0.5], [2, 78, 2]],
        [[0, 81, 1], [1, 78, 1], [2, 76, 1], [3, 78, 1]],
        [[0, 74, 3]],
        [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
        [[0, 78, 1.5], [1.5, 76, 0.5], [2, 81, 2]],
        [[0, 83, 1], [1, 81, 1], [2, 78, 1], [3, 76, 1]],
        [[0, 76, 3]],
        [[0, 81, 2], [2, 83, 1], [3, 81, 1]],
        [[0, 78, 2], [2, 74, 2]],
        [[0, 76, 1], [1, 78, 1], [2, 81, 1], [3, 78, 1]],
        [[0, 76, 3]],
        [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
        [[0, 76, 1.5], [1.5, 78, 0.5], [2, 81, 2]],
        [[0, 78, 1], [1, 76, 1], [2, 71, 1], [3, 76, 1]],
        [[0, 74, 4]]
      ],
      roots: [38, 45, 43, 38, 38, 43, 43, 45, 43, 38, 45, 45, 38, 43, 45, 38],
      /* 伴奏：每小節八個音，根音加上這些半音，像水波往上 */
      arp: [12, 19, 24, 31, 24, 31, 24, 19],
      arpStep: 0.5,
      arpGain: 0.045,
      bass: 0.13
    },
    night: {
      bpm: 54,
      cutoff: 1700,
      lead: 0.21,
      melody: [
        [[0, 78, 1.5], [1.5, 76, 0.5], [2, 74, 2]],
        [[0, 71, 3]],
        [[0, 74, 1], [1, 71, 1], [2, 69, 2]],
        [[0, 66, 4]],
        [[0, 71, 1.5], [1.5, 69, 0.5], [2, 66, 2]],
        [[0, 64, 2], [2, 66, 2]],
        [[0, 62, 1], [1, 64, 1], [2, 66, 2]],
        [[0, 59, 4]],
        [[1, 66, 1], [2, 71, 2]],
        [[0, 74, 2], [2, 71, 2]],
        [[1, 69, 1], [2, 66, 2]],
        [[0, 64, 4]],
        [[0, 78, 1.5], [1.5, 76, 0.5], [2, 74, 2]],
        [[0, 71, 2], [2, 66, 2]],
        [[0, 64, 1.5], [1.5, 62, 0.5], [2, 61, 2]],
        [[0, 59, 4]]
      ],
      roots: [35, 35, 38, 42, 35, 40, 38, 35, 35, 38, 38, 40, 35, 35, 42, 35],
      arp: [12, 19, 24, 19],
      arpStep: 1,
      arpGain: 0.05,
      bass: 0.17
    }
  };
  var song = SONGS.night;

  var musicOn = false;
  var musicGain = null;   /* 總音量，管開和關 */
  var songGain = null;    /* 目前這首的音量，換歌時舊的淡出、新的淡入 */
  var musicTimer = 0;
  var nextBar = 0;
  var barIndex = 0;

  function hz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /* 撥弦：起音有一點滑音，之後慢慢消失 */
  function pluck(c, out, at, midi, beats, gain, s) {
    var f = hz(midi);
    var dur = Math.max(1.2, beats * (60 / s.bpm) * 1.6);
    var amp = c.createGain();
    var filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = s.cutoff;
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(gain, at + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    var kinds = [['triangle', 1, 1], ['sine', 2, 0.28]];
    for (var i = 0; i < kinds.length; i++) {
      var osc = c.createOscillator();
      var part = c.createGain();
      osc.type = kinds[i][0];
      osc.frequency.setValueAtTime(f * kinds[i][1] * 1.012, at);
      osc.frequency.exponentialRampToValueAtTime(f * kinds[i][1], at + 0.07);
      part.gain.value = kinds[i][2];
      osc.connect(part);
      part.connect(amp);
      osc.start(at);
      osc.stop(at + dur + 0.05);
    }
    amp.connect(filter);
    filter.connect(out);
  }

  function scheduleBar(c, out, at, index, s) {
    var beat = 60 / s.bpm;
    var root = s.roots[index];
    var notes = s.melody[index];
    var i;
    for (i = 0; i < notes.length; i++) pluck(c, out, at + notes[i][0] * beat, notes[i][1], notes[i][2], s.lead, s);
    for (i = 0; i < s.arp.length; i++) pluck(c, out, at + (i + 0.5) * s.arpStep * beat, root + s.arp[i], 1, s.arpGain, s);
    pluck(c, out, at, root, 4, s.bass, s);
  }

  function pump() {
    var c = ctx;
    if (!c || !musicOn) return;
    if (nextBar < c.currentTime) nextBar = c.currentTime + 0.1;
    while (nextBar < c.currentTime + 1.6) {
      scheduleBar(c, songGain, nextBar, barIndex, song);
      nextBar += 240 / song.bpm;
      barIndex = (barIndex + 1) % song.melody.length;
    }
  }

  function startSong(c) {
    songGain = c.createGain();
    songGain.gain.value = 0.0001;
    songGain.gain.setTargetAtTime(1, c.currentTime, 0.5);
    songGain.connect(musicGain);
    nextBar = c.currentTime + 0.2;
    barIndex = 0;
  }

  /* 亮色放日的曲子，深色放夜的曲子；正在播的話就交叉淡入淡出 */
  function setSong(name) {
    var next = SONGS[name] || SONGS.night;
    if (next === song) return;
    song = next;
    if (!ctx || !musicTimer || !songGain) return;
    try {
      var old = songGain;
      old.gain.cancelScheduledValues(ctx.currentTime);
      old.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.45);
      window.setTimeout(function () { old.disconnect(); }, 3500);
      startSong(ctx);
      pump();
    } catch (err) {
      /* 換歌失敗不影響遊戲 */
    }
  }

  function setMusic(on) {
    musicOn = !!on;
    if (!musicOn) {
      window.clearInterval(musicTimer);
      musicTimer = 0;
      if (ctx && musicGain) musicGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      return;
    }
    var c = context();
    if (!c) return;
    try {
      if (!musicGain) {
        musicGain = c.createGain();
        musicGain.gain.value = 0.0001;
        musicGain.connect(c.destination);
      }
      musicGain.gain.cancelScheduledValues(c.currentTime);
      musicGain.gain.setTargetAtTime(0.42, c.currentTime, 0.8);
      if (!musicTimer) {
        startSong(c);
        pump();
        musicTimer = window.setInterval(pump, 400);
      }
    } catch (err) {
      /* 音樂出不來不影響遊戲 */
    }
  }

  /* 分頁切到背景時先停，回來再繼續 */
  document.addEventListener('visibilitychange', function () {
    if (!ctx) return;
    if (document.hidden && typeof ctx.suspend === 'function') ctx.suspend();
    else if (!document.hidden && typeof ctx.resume === 'function') ctx.resume();
  });

  window.MG = window.MG || {};
  window.MG.Sound = {
    play: play,
    unlock: function () { audio(); },
    setEnabled: function (on) { enabled = !!on; },
    isEnabled: function () { return enabled; },
    setMusic: setMusic,
    setSong: setSong,
    songName: function () { return song === SONGS.day ? 'day' : 'night'; }
  };
})();
