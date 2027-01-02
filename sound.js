/* 九九乘法接龍五子棋：音效和背景音樂（用瀏覽器的 Web Audio 當場合成；只有「山」的古箏和豎琴是真實樂器的錄音，放在 strings.js） */
(function () {
  'use strict';

  var ctx = null;
  var enabled = true;

  /*
   * 聲音被系統停住就叫醒。iPhone 被來電或 Siri 打斷時，狀態是 interrupted 而不是 suspended，
   * 所以只要不是 running 都算停住；分頁在背景時不叫醒
   */
  function wake() {
    if (!ctx || document.hidden || ctx.state === 'running' || ctx.state === 'closed') return;
    if (typeof ctx.resume !== 'function') return;
    try {
      var waking = ctx.resume();
      if (waking && waking.catch) waking.catch(function () { /* 這次叫不醒，下次點畫面再試 */ });
    } catch (err) {
      /* 聲音出不來不影響遊戲 */
    }
  }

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
    wake();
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
   * ---------- 背景音樂：山、村、竹、禾四首，都是十六小節循環 ----------
   * 禾：D 大調五聲音階，清晨的稻田。撥弦主旋律、木琴伴奏、留白多；和村一樣只有主旋律、伴奏、低音三層，主旋律帶一點回音。
   * 村：B 小調五聲音階，慢板、音域低、留白多。兩首用的是同一組音，只是重心不同，旋律走向也相反：
   * 禾的句子往上走，村的句子往下走。
   * 每小節的旋律：[第幾拍, 音高, 幾拍長]，音高是 MIDI 編號
   */
  var SONGS = {
    rice: {
      bpm: 80,
      cutoff: 2000,
      shine: 0.14,
      lead: 0.17,
      melody: [
        [[0, 69, 1], [1, 74, 1], [2, 76, 2]],
        [[0, 78, 3]],
        [[0, 83, 2], [2, 81, 1], [3, 78, 1]],
        [[0, 76, 1], [1, 74, 2]],
        [[0, 74, 1], [1, 78, 1], [2, 81, 2]],
        [[0, 83, 2], [2, 81, 2]],
        [[0, 81, 1], [1, 78, 1], [2, 76, 2]],
        [[0, 71, 1], [1, 76, 2]],
        [[0, 83, 1.5], [1.5, 81, 0.5], [2, 78, 2]],
        [[0, 81, 3]],
        [[0, 78, 1.5], [1.5, 76, 0.5], [2, 74, 2]],
        [[0, 76, 3]],
        [[0, 69, 1], [1, 74, 1], [2, 76, 2]],
        [[0, 78, 1], [1, 81, 1], [2, 83, 2]],
        [[0, 81, 1], [1, 78, 1], [2, 76, 2]],
        [[0, 74, 3]]
      ],
      chords: 'DDGDBGAAGDBADGAD',
      /* 伴奏落在哪一拍、彈和弦的第幾個音。全部在拍點上，和主旋律同一個格子 */
      arp: [[0, 0], [1, 1], [2, 2], [3, 3]],
      arpGain: 0.05,
      bass: 0.13,
      echo: 0.12,
      tail: 0.2
    },
    /* 竹：E 小調五聲音階。簫吹主旋律，音和音連著吹；竹筒琴伴奏，餘韻拉長；每四小節有兩下竹筒輕敲 */
    bamboo: {
      bpm: 66,
      lead: 0.062,
      melody: [
        [[0, 71, 2], [2, 74, 1], [3, 71, 1]],
        [[0, 69, 4]],
        [[0, 67, 1], [1, 69, 1], [2, 71, 2]],
        [[0, 64, 4]],
        [[0, 71, 2], [2, 74, 1], [3, 76, 1]],
        [[0, 79, 2], [2, 76, 1], [3, 74, 1]],
        [[0, 71, 1.5], [1.5, 74, 0.5], [2, 69, 2]],
        [[0, 71, 4]],
        [[0, 76, 2], [2, 74, 1], [3, 71, 1]],
        [[0, 74, 4]],
        [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
        [[0, 71, 4]],
        [[0, 71, 2], [2, 69, 1], [3, 67, 1]],
        [[0, 69, 2], [2, 64, 2]],
        [[0, 62, 1], [1, 64, 1], [2, 67, 2]],
        [[0, 64, 4]]
      ],
      chords: 'EDGEGEDGEGDEGAGE',
      arp: [[0, 0], [1, 1], [2, 2], [3, 3]],
      arpGain: 0.06,
      bass: 0.09,
      knock: 0.07,
      echo: 0.3,
      tail: 0.5
    },
    /* 山：清晨的玉山。E 大調五聲音階（下面照 G 大調寫，播放時低三個半音）。輕快的清晨山路：箏彈主旋律，一個音接一個音、不互相蓋住；
     * 豎琴第一、三拍彈低音，第二、四拍跳起來彈兩個音，只用同一個五聲音階，而且避開和主旋律差一個全音的音 */
    mountain: {
      bpm: 92,
      /* 整首低三個半音，落在箏的錄音最好聽的音域 */
      shift: -3,
      takes: true,
      lead: 0.6,
      melody: [
        [[0, 62, 1], [1, 67, 1], [2, 69, 2]],
        [[0, 71, 3]],
        [[0, 74, 1.5], [1.5, 71, 0.5], [2, 69, 2]],
        [[0, 67, 1], [1, 69, 3]],
        [[0, 67, 1], [1, 71, 1], [2, 74, 2]],
        [[0, 76, 3]],
        [[0, 74, 1], [1, 76, 1], [2, 79, 2]],
        [[0, 81, 3]],
        [[0, 83, 2], [2, 81, 1], [3, 79, 1]],
        [[0, 76, 1], [1, 79, 3]],
        [[0, 81, 1.5], [1.5, 79, 0.5], [2, 76, 2]],
        [[0, 74, 4]],
        [[0, 76, 1.5], [1.5, 74, 0.5], [2, 71, 2]],
        [[0, 69, 1], [1, 71, 1], [2, 74, 2]],
        [[0, 71, 1], [1, 69, 1], [2, 64, 2]],
        [[0, 67, 4]]
      ],
      /* 豎琴：[第幾拍, 音高] */
      harp: [
        [[0, 43], [1, 55], [1, 62], [1.5, 62], [2, 57], [3, 62], [3, 74], [3.5, 74]],
        [[0, 40], [1, 52], [1, 59], [1.5, 59], [2, 64], [3, 67], [3, 71], [3.5, 76]],
        [[0, 43], [1, 55], [1, 59], [1.5, 59], [2, 57], [3, 62], [3, 74], [3.5, 74]],
        [[0, 43], [1, 45], [1, 52], [1.5, 52], [2, 57], [3, 64], [3, 69], [3.5, 76]],
        [[0, 43], [1, 55], [1, 59], [1.5, 59], [2, 55], [3, 59], [3, 67], [3.5, 71]],
        [[0, 40], [1, 55], [1, 59], [1.5, 59], [2, 64], [3, 67], [3, 71], [3.5, 79]],
        [[0, 43], [1, 55], [1, 59], [1.5, 59], [2, 52], [3, 62], [3, 74], [3.5, 71]],
        [[0, 38], [1, 50], [1, 57], [1.5, 52], [2, 62], [3, 69], [3, 74], [3.5, 81]],
        [[0, 43], [1, 55], [1, 59], [1.5, 59], [2, 50], [3, 59], [3, 55], [3.5, 62]],
        [[0, 40], [1, 43], [1, 50], [1.5, 50], [2, 55], [3, 62], [3, 67], [3.5, 74]],
        [[0, 45], [1, 57], [1, 62], [1.5, 59], [2, 52], [3, 59], [3, 64], [3.5, 71]],
        [[0, 43], [1, 55], [1, 59], [1.5, 59], [2, 62], [3, 67], [3, 71], [3.5, 79]],
        [[0, 40], [1, 52], [1, 55], [1.5, 55], [2, 43], [3, 50], [3, 55], [3.5, 62]],
        [[0, 50], [1, 55], [1, 59], [1.5, 59], [2, 43], [3, 47], [3, 59], [3.5, 67]],
        [[0, 40], [1, 45], [1, 52], [1.5, 52], [2, 52], [3, 59], [3, 67], [3.5, 71]],
        [[0, 43], [1, 55], [1, 59], [1.5, 62], [2, 55], [2.5, 62], [3, 67]]
      ],
      harpGain: 0.37,
      hall: 0.14
    },
    village: {
      bpm: 54,
      cutoff: 1700,
      shine: 0.28,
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
  /* 禾的和弦：低音、伴奏的四個音 */
  var CHORDS = {
    D: { bass: 38, arp: [50, 57, 62, 66] },
    G: { bass: 43, arp: [55, 59, 62, 69] },
    B: { bass: 47, arp: [54, 59, 62, 66] },
    A: { bass: 45, arp: [52, 57, 64, 69] }
  };
  var BAMBOO = {
    E: { bass: 40, arp: [52, 59, 64, 67] },
    G: { bass: 43, arp: [55, 62, 67, 71] },
    D: { bass: 38, arp: [50, 57, 62, 69] },
    A: { bass: 45, arp: [57, 64, 69, 64] }
  };
  var song = SONGS.mountain;

  var musicOn = false;
  var musicGain = null;   /* 總音量 */
  var musicTimer = 0;
  /* 正在播的這一次：起點、排到第幾小節、自己的音量。所有聲部都從同一個起點用小節數算時間，不會越播越偏 */
  var voice = null;

  function hz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /* 撥弦：起音有一點滑音，之後慢慢消失。shine 是高八度泛音的份量，越大越亮，太大會刺耳 */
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
    var kinds = [['triangle', 1, 1], ['sine', 2, s.shine]];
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

  /* 一個正弦泛音，起音快、自然消失 */
  function partial(c, out, at, freq, gain, dur) {
    var osc = c.createOscillator();
    var amp = c.createGain();
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(gain, at + 0.006);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(amp);
    amp.connect(out);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  }

  /* 木琴：圓潤的基音，加上一點很快消失的高泛音，像木槌輕輕碰到木片 */
  function mallet(c, out, at, midi, dur, gain) {
    var f = hz(midi);
    partial(c, out, at, f, gain, dur);
    partial(c, out, at, f * 2, gain * 0.2, dur * 0.5);
    partial(c, out, at, f * 4, gain * 0.2, 0.2);
  }

  /* 主旋律的一點點回音：晚一拍，所以也落在拍點上 */
  function startEcho(c, v) {
    var delay = c.createDelay(2);
    var back = c.createGain();
    var soft = c.createBiquadFilter();
    delay.delayTime.value = 60 / v.song.bpm;
    back.gain.value = v.song.tail;
    soft.type = 'lowpass';
    soft.frequency.value = 1800;
    v.echo = c.createGain();
    v.echo.gain.value = v.song.echo;
    v.echo.connect(delay);
    delay.connect(soft);
    soft.connect(back);
    back.connect(delay);
    soft.connect(v.out);
  }

  /* 一小段過濾過的雜音：竹子的敲擊聲、吹氣聲 */
  function puff(c, out, at, dur, freq, q, gain) {
    var n = Math.floor(c.sampleRate * dur);
    var buf = c.createBuffer(1, n, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * Math.pow(i / n, 0.35));
    var src = c.createBufferSource();
    var filter = c.createBiquadFilter();
    var amp = c.createGain();
    src.buffer = buf;
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    amp.gain.value = gain;
    src.connect(filter);
    filter.connect(amp);
    amp.connect(out);
    src.start(at);
  }

  /* 竹筒琴：空心的短音，敲下去有一點「叩」 */
  function tube(c, out, at, midi, dur, gain) {
    var f = hz(midi);
    partial(c, out, at, f, gain, dur);
    partial(c, out, at, f * 2.76, gain * 0.22, 0.09);
    puff(c, out, at, 0.03, 1300, 1.5, gain * 0.3);
  }

  /* 竹筒輕敲：很短，不留餘韻 */
  function knockTube(c, out, at, midi, gain) {
    partial(c, out, at, hz(midi), gain, 0.18);
    partial(c, out, at, hz(midi) * 2.76, gain * 0.22, 0.09);
    puff(c, out, at, 0.03, 1300, 1.5, gain * 0.5);
  }

  /* 簫：音尾慢慢收，和下一個音重疊，聽起來是連著吹的。breath 是換氣後的第一個音，才有滑音和氣聲 */
  function flute(c, out, at, midi, len, gain, breath) {
    var f = hz(midi);
    var amp = c.createGain();
    var sway = c.createOscillator();
    var depth = c.createGain();
    var end = at + len + 0.7;
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(gain, at + (breath ? 0.09 : 0.14));
    amp.gain.linearRampToValueAtTime(gain * 0.8, at + len * 0.92);
    amp.gain.setTargetAtTime(0, at + len * 0.92, 0.17);
    amp.connect(out);
    sway.frequency.value = 4.4;
    depth.gain.setValueAtTime(0, at + 0.6);
    depth.gain.linearRampToValueAtTime(f * 0.005, at + 1.5);
    sway.connect(depth);
    sway.start(at);
    sway.stop(end);
    var kinds = [[1, 1], [2, 0.26], [3, 0.09]];
    for (var i = 0; i < kinds.length; i++) {
      var osc = c.createOscillator();
      var part = c.createGain();
      osc.frequency.setValueAtTime(f * kinds[i][0] * (breath ? 0.988 : 1), at);
      osc.frequency.linearRampToValueAtTime(f * kinds[i][0], at + 0.09);
      depth.connect(osc.frequency);
      part.gain.value = kinds[i][1];
      osc.connect(part);
      part.connect(amp);
      osc.start(at);
      osc.stop(end);
    }
    if (breath) puff(c, out, at, 0.14, f * 2, 3, gain * 0.12);
  }

  function scheduleBamboo(c, v, at, index, beat) {
    var s = v.song;
    var chord = BAMBOO[s.chords.charAt(index)];
    var notes = s.melody[index];
    var i;
    for (i = 0; i < notes.length; i++) {
      var t = at + notes[i][0] * beat;
      var breath = i === 0 && index % 4 === 0;
      flute(c, v.out, t, notes[i][1], notes[i][2] * beat, s.lead, breath);
      flute(c, v.echo, t, notes[i][1], notes[i][2] * beat, s.lead, breath);
    }
    for (i = 0; i < s.arp.length; i++) tube(c, v.out, at + s.arp[i][0] * beat, chord.arp[s.arp[i][1]], 3.2, s.arpGain);
    tube(c, v.out, at, chord.bass, 5, s.bass);
    if (index % 4 === 3) {
      knockTube(c, v.out, at + 3 * beat, 76, s.knock);
      knockTube(c, v.out, at + 3.5 * beat, 71, s.knock);
    }
  }

  function scheduleRice(c, v, at, index, beat) {
    var s = v.song;
    var chord = CHORDS[s.chords.charAt(index)];
    var notes = s.melody[index];
    var i;
    for (i = 0; i < notes.length; i++) {
      var t = at + notes[i][0] * beat;
      pluck(c, v.out, t, notes[i][1], notes[i][2], s.lead, s);
      pluck(c, v.echo, t, notes[i][1], notes[i][2], s.lead, s);
    }
    for (i = 0; i < s.arp.length; i++) mallet(c, v.out, at + s.arp[i][0] * beat, chord.arp[s.arp[i][1]], 1.3, s.arpGain);
    mallet(c, v.out, at, chord.bass, 3 * beat, s.bass);
  }

  function scheduleVillage(c, v, at, index, beat) {
    var s = v.song;
    var root = s.roots[index];
    var notes = s.melody[index];
    var i;
    for (i = 0; i < notes.length; i++) pluck(c, v.out, at + notes[i][0] * beat, notes[i][1], notes[i][2], s.lead, s);
    for (i = 0; i < s.arp.length; i++) pluck(c, v.out, at + (i + 0.5) * s.arpStep * beat, root + s.arp[i], 1, s.arpGain, s);
    pluck(c, v.out, at, root, 4, s.bass, s);
  }

  /* 真實樂器的錄音，第一次要放「山」時才載入 */
  var takes = null;
  var takesAsked = false;

  function loadTakes(c, done, fail) {
    if (takesAsked) return;
    takesAsked = true;
    var failed = function () {
      takesAsked = false;
      fail();
    };
    var tag = document.createElement('script');
    tag.src = 'strings.js';
    tag.onerror = failed;
    tag.onload = function () {
      var got = { zheng: [], harp: [] };
      var left = 0;
      Object.keys(got).forEach(function (name) {
        window.MG.Strings[name].forEach(function (take) {
          left += 1;
          var text = window.atob(take[1]);
          var bytes = new Uint8Array(text.length);
          for (var i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
          c.decodeAudioData(bytes.buffer, function (buf) {
            /* 有的瀏覽器解出來前面會多一小段空白，從真正撥弦的地方開始放 */
            var d = buf.getChannelData(0);
            var on = 0;
            while (on < d.length && Math.abs(d[on]) < 0.02) on += 1;
            got[name].push({ midi: take[0], buf: buf, from: Math.max(0, on / buf.sampleRate - 0.004) });
            left -= 1;
            if (left) return;
            takes = got;
            window.MG.Strings = null;
            done();
          }, failed);
        });
      });
    };
    document.head.appendChild(tag);
  }

  /* 撥一根弦，len 秒之後用手指輕輕按住，才不會和下一個音混在一起 */
  function string(c, out, at, name, midi, gain, len) {
    /* 挑音高最接近的那段錄音，再微調到正確的音 */
    var take = takes[name].reduce(function (a, b) { return Math.abs(b.midi - midi) < Math.abs(a.midi - midi) ? b : a; });
    var rate = Math.pow(2, (midi - take.midi) / 12);
    var src = c.createBufferSource();
    var amp = c.createGain();
    src.buffer = take.buf;
    src.playbackRate.value = rate;
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(gain, at + 0.002);
    amp.gain.setTargetAtTime(0, at + len, 0.2);
    src.connect(amp);
    amp.connect(out);
    src.start(at, take.from);
    src.stop(at + len + 1.5);
  }

  /* 山谷的殘響：一段越來越小、越來越悶的雜音當作空間 */
  function startHall(c, v) {
    var rate = c.sampleRate;
    var n = Math.floor(rate * 2.2);
    var buf = c.createBuffer(2, n, rate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      var low = 0;
      for (var i = 0; i < n; i++) {
        low += (0.35 - 0.28 * i / n) * ((Math.random() * 2 - 1) - low);
        d[i] = low * Math.pow(10, -3 * i / n) * Math.min(1, i / (rate * 0.02));
      }
    }
    var room = c.createConvolver();
    room.buffer = buf;
    v.echo = c.createGain();
    v.echo.gain.value = v.song.hall;
    v.echo.connect(room);
    room.connect(v.out);
  }

  /* 豎琴的音只留一拍，聽起來輕巧；下一個旋律音和它差一個全音或半音的話，就在那之前先按住 */
  function harpLen(note, melody) {
    var len = 1;
    for (var i = 0; i < melody.length; i++) {
      var gap = Math.abs(melody[i][1] - note[1]) % 12;
      var wait = melody[i][0] - note[0];
      if (wait > 0 && (gap === 1 || gap === 2 || gap === 10 || gap === 11)) len = Math.min(len, wait);
    }
    return len;
  }

  function scheduleMountain(c, v, at, index, beat) {
    var s = v.song;
    var notes = s.melody[index];
    var harp = s.harp[index];
    /* 連下一小節的旋律一起看，餘音跨過小節線也不會撞到 */
    var ahead = notes.concat(s.melody[(index + 1) % s.melody.length].map(function (n) { return [n[0] + 4, n[1], n[2]]; }));
    var outs = [v.out, v.echo];
    for (var o = 0; o < 2; o++) {
      var i;
      for (i = 0; i < notes.length; i++) {
        var t = at + notes[i][0] * beat;
        var len = notes[i][2] * beat;
        string(c, outs[o], t, 'zheng', notes[i][1] + s.shift, s.lead, len);
      }
      /* 低音穩一點，越往上越輕 */
      for (i = 0; i < harp.length; i++) string(c, outs[o], at + harp[i][0] * beat, 'harp', harp[i][1] + s.shift, s.harpGain * (harp[i][1] < 52 ? 1 : harp[i][1] < 66 ? 0.8 : 0.6), harpLen(harp[i], ahead) * beat);
    }
  }

  /* 先排好幾秒後的音，手機忙不過來時音樂才不會斷 */
  var AHEAD = 5;

  function pump() {
    var c = ctx;
    if (!c || !musicOn || !voice) return;
    if (voice.song.takes && !takes) return;
    var v = voice;
    var beat = 60 / v.song.bpm;
    var at = v.start + v.bar * 4 * beat;
    while (at < c.currentTime + AHEAD) {
      /* 來不及排的小節就跳過，拍子的位置不變 */
      if (at >= c.currentTime) {
        v.song.play(c, v, at, v.bar % v.song.melody.length, beat);
      }
      v.bar += 1;
      at = v.start + v.bar * 4 * beat;
    }
  }

  SONGS.mountain.play = scheduleMountain;
  SONGS.village.play = scheduleVillage;
  SONGS.bamboo.play = scheduleBamboo;
  SONGS.rice.play = scheduleRice;

  function startSong(c, at) {
    voice = { song: song, start: at, bar: 0, out: c.createGain() };
    voice.out.gain.setValueAtTime(0.0001, at);
    voice.out.gain.setTargetAtTime(1, at, 0.35);
    voice.out.connect(musicGain);
    if (song.echo) startEcho(c, voice);
    if (song.hall) startHall(c, voice);
    if (song.takes && !takes) {
      loadTakes(c, function () {
        /* 載入好了才從頭開始；這段時間換成別首的話就不管 */
        if (voice && voice.song.takes) {
          voice.start = c.currentTime + 0.1;
          voice.bar = 0;
          pump();
        }
      }, function () {
        if (voice && voice.song.takes) setSong('bamboo');
      });
    }
  }

  /* 從 at 開始淡出，之後整組拆掉，不留任何聲音 */
  function retire(c, at) {
    var v = voice;
    voice = null;
    if (!v) return;
    /* 還沒開始的那首直接拿掉，才不會冒出一個音 */
    if (at <= v.start) {
      v.out.disconnect();
      return;
    }
    var end = at + 2;
    v.out.gain.cancelScheduledValues(at);
    v.out.gain.setTargetAtTime(0, at, 0.3);
    var timer = window.setInterval(function () {
      if (c.currentTime < end) return;
      window.clearInterval(timer);
      v.out.disconnect();
    }, 500);
  }

  /* 目前這首的下一個拍點 */
  function nextBeat(c) {
    var beat = 60 / voice.song.bpm;
    var soon = c.currentTime + 0.05;
    return voice.start + Math.max(0, Math.ceil((soon - voice.start) / beat)) * beat;
  }

  /* 換歌；正在播的話，在下一個拍點交接 */
  function setSong(name) {
    var next = SONGS[name] || SONGS.mountain;
    if (next === song) return;
    song = next;
    if (!ctx || !musicTimer || !voice) return;
    try {
      var at = nextBeat(ctx);
      retire(ctx, at);
      startSong(ctx, at);
      pump();
    } catch (err) {
      /* 換歌失敗不影響遊戲 */
    }
  }

  function setMusic(on) {
    musicOn = !!on;
    try {
      if (!musicOn) {
        window.clearInterval(musicTimer);
        musicTimer = 0;
        if (ctx) retire(ctx, ctx.currentTime);
        return;
      }
      var c = context();
      if (!c) return;
      if (!musicGain) {
        musicGain = c.createGain();
        musicGain.gain.value = 0.42;
        musicGain.connect(c.destination);
      }
      if (!musicTimer) {
        startSong(c, c.currentTime + 0.2);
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
    else wake();
  });

  /* 每次點畫面或按鍵都看一下聲音是不是停住了；音效關著、只開音樂時也要叫得醒 */
  ['touchend', 'click', 'keydown'].forEach(function (type) {
    document.addEventListener(type, function () {
      if (enabled || musicOn) wake();
    }, true);
  });

  window.MG = window.MG || {};
  window.MG.Sound = {
    play: play,
    unlock: function () { audio(); },
    setEnabled: function (on) { enabled = !!on; },
    isEnabled: function () { return enabled; },
    setMusic: setMusic,
    setSong: setSong,
    songName: function () { return Object.keys(SONGS).filter(function (k) { return SONGS[k] === song; })[0]; }
  };
})();
