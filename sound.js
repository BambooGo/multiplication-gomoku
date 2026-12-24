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

  function note(c, at, freq, gain) {
    tone(c, at, 0.42, 'sine', gain, freq);
    tone(c, at, 0.09, 'sine', gain * 0.35, freq * 4);
  }

  var SOUNDS = {
    tap: function (c, t) { knock(c, t, 300, 0.22); },
    place: function (c, t) { knock(c, t, 240, 0.3); knock(c, t + 0.16, 250, 0.1); },
    steal: function (c, t) { knock(c, t, 320, 0.24); knock(c, t + 0.09, 380, 0.24); knock(c, t + 0.25, 260, 0.1); },
    mine: function (c, t) { tone(c, t, 0.32, 'sine', 0.4, 120, 58); click(c, t, 0.08, 0.2, 500); },
    boom: function (c, t) { tone(c, t, 0.7, 'sine', 0.55, 95, 32); click(c, t, 0.35, 0.4, 260); tone(c, t + 0.05, 0.4, 'sawtooth', 0.06, 70, 40); },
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

  /* ---------- 背景音樂：慢板的五聲音階撥弦曲，十六小節循環 ---------- */

  var BEAT = 60 / 66;
  var BAR = BEAT * 4;
  /* 每小節的旋律：[第幾拍, 音高, 幾拍長]，音高是 MIDI 編號（D 大調五聲音階） */
  var MELODY = [
    [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
    [[0, 76, 1.5], [1.5, 74, 0.5], [2, 71, 2]],
    [[0, 69, 1], [1, 66, 1], [2, 64, 1], [3, 66, 1]],
    [[0, 62, 3]],
    [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
    [[0, 78, 1.5], [1.5, 76, 0.5], [2, 74, 2]],
    [[0, 71, 1], [1, 74, 1], [2, 69, 1], [3, 66, 1]],
    [[0, 64, 3]],
    [[0, 81, 2], [2, 78, 1], [3, 76, 1]],
    [[0, 74, 2], [2, 71, 2]],
    [[0, 76, 1], [1, 74, 1], [2, 71, 1], [3, 69, 1]],
    [[0, 66, 3]],
    [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
    [[0, 76, 1.5], [1.5, 74, 0.5], [2, 71, 2]],
    [[0, 69, 1], [1, 66, 1], [2, 64, 1], [3, 62, 1]],
    [[0, 62, 4]]
  ];
  var ROOTS = [38, 38, 35, 38, 38, 38, 43, 45, 43, 38, 35, 45, 38, 38, 45, 38];

  var musicOn = false;
  var musicGain = null;
  var musicTimer = 0;
  var nextBar = 0;
  var barIndex = 0;

  function hz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /* 撥弦：起音有一點滑音，之後慢慢消失 */
  function pluck(c, out, at, midi, beats, gain) {
    var f = hz(midi);
    var dur = Math.max(1.2, beats * BEAT * 1.6);
    var amp = c.createGain();
    var filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2600;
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

  function scheduleBar(c, at, index) {
    var root = ROOTS[index];
    var notes = MELODY[index];
    var i;
    for (i = 0; i < notes.length; i++) pluck(c, musicGain, at + notes[i][0] * BEAT, notes[i][1], notes[i][2], 0.2);
    var arp = [root + 12, root + 19, root + 24, root + 19];
    for (i = 0; i < 4; i++) pluck(c, musicGain, at + i * BEAT + BEAT / 2, arp[i], 1, 0.05);
    pluck(c, musicGain, at, root, 4, 0.16);
  }

  function pump() {
    var c = ctx;
    if (!c || !musicOn) return;
    if (nextBar < c.currentTime) nextBar = c.currentTime + 0.1;
    while (nextBar < c.currentTime + 1.6) {
      scheduleBar(c, nextBar, barIndex);
      nextBar += BAR;
      barIndex = (barIndex + 1) % MELODY.length;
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
        nextBar = c.currentTime + 0.15;
        barIndex = 0;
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
    setMusic: setMusic
  };
})();
