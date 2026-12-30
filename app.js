/* 九九乘法接龍五子棋：畫面與操作 */
(function () {
  'use strict';

  var E = window.MG.Engine;
  var AI = window.MG.AI;
  var TEXT = window.MG.TEXT;
  var Sound = window.MG.Sound;

  /* 預設是莫蘭迪色的木漆：藍、黃給兩人對戰，另外兩色給三、四人局 */
  var DEFAULT_COLORS = { 1: '#6b8aa3', 2: '#8a9a5b', 3: '#b98a2b', 4: '#b97f7f' };
  /* 可以換的木漆顏色：全部是莫蘭迪色，彼此和木頭、地雷都分得開。名稱在 i18n.js，順序要一致 */
  var PALETTE = ['#6b8aa3', '#4f6078', '#4f8580', '#8a9a5b', '#56694a', '#b98a2b', '#a85f45', '#7a5a48', '#b97f7f', '#8c4a55', '#84607f', '#9189b5'];
  var ORDERS = {
    'pc-first': [3, 1],
    'you-first': [1, 3],
    '2': [1, 3],
    '3': [1, 2, 3],
    '4': [1, 2, 3, 4]
  };
  /* 色盲色彩輔助：固定用藍、黃、橘紅、紫紅四色（紅綠色盲也分得開），每位玩家再配一個記號和底紋 */
  var CB_COLORS = { 1: '#0072b2', 2: '#f0e442', 3: '#d55e00', 4: '#cc79a7' };
  var LEVELS = ['easy', 'normal', 'master', 'hard', 'marshal'];
  var PC_ID = 3;
  var THINK_MS = 1700;

  var game = null;
  var cbOn = loadSwitch('mg.cb');
  var colors = cbOn ? cbColors() : loadColors();
  var voice = loadVoice();    /* off 關、reader 配合手機的螢幕朗讀、speak 由遊戲自己唸 */
  var sayFlip = false;
  var readId = 0;             /* 規則朗讀的編號，換號就表示前一段作廢 */
  var readKeep = [];          /* 留著正在唸的那幾段，瀏覽器才不會提早丟掉、忘了通知唸完 */
  var spoke = false;          /* 這次開啟後遊戲有沒有唸過話；沒唸過就不去動裝置的語音 */
  var level = loadLevel();
  var boardTap = loadBoardTap();
  var theme = loadTheme();
  var lang = loadLang();
  var soundOn = loadFlag('mg.sound');
  var music = loadMusic();     /* bamboo 竹林、theme 隨畫面、off 關 */
  var musicStarted = false;
  var minesOn = loadFlag('mg.mines');
  var stats = loadStats();
  var confirmGo = null;
  var cert = null;
  var certBusy = false;
  var turn = loadTurn();       /* 和電腦玩：first 你先手、second 你後手。進對局後才選，下一局沿用 */
  var prevOwner = null;
  var armedByPress = false;   /* 目前的預覽是這一次按下去才出現的 */
  var preview = 0;      /* 按第一下時先預覽的數字，0 表示沒有在預覽 */
  var T = TEXT[lang];
  var stepIndex = 0;
  var pickTarget = 0;
  var SWAP_MAX = 3;     /* 開局微調最多換幾次 */
  var replayTurn = 0;   /* 第幾次播放跳出的動畫，太快連按時只播最後一次 */

  var $ = function (id) { return document.getElementById(id); };
  var elMenu = $('menu');
  var elTable = $('table');
  var elBanner = $('banner');
  var elNotice = $('notice');
  var elBoard = $('board');
  var elDigits = $('digits');
  var elEquation = $('equation');
  var elGuide = $('guide');
  var elDeck = $('deck');
  var elUndo = $('btn-undo');
  var elRules = $('rules');
  var elTour = $('tour');
  var elOrder = $('btn-order');
  var elOrderPick = $('order-pick');
  var elPalette = $('palette');
  var elSettings = $('settings');
  var elPrivacy = $('privacy');
  var elBlocks = $('blocks');
  var elSayLive = $('say-live');
  var elSayRules = $('say-rules');
  var elSayBlock = $('say-block');
  var elBannerText = $('banner-text');
  var elBannerSize = $('banner-size');
  var elTune = $('btn-tune');
  var elTuneDone = $('btn-tune-done');
  var elHint = $('banner-hint');
  var elConfirm = $('confirm');
  var elCert = $('cert');
  var elPad = document.querySelector('.pad');
  var elActions = document.querySelector('.actions');
  var elGuideBtn = $('btn-guide');
  /* 手機和平板的排法：九宮格固定在下面，棋盤照剩下的高度縮放，戰況指引點了才打開 */
  var mqCompact = window.matchMedia('(max-width: 980px)');
  var fitCell = 0;
  var fitLift = 0;
  var tuneH = 0;
  var fitQueued = false;
  var fitSig = '';
  var refitTimer = 0;
  var lineCells = [];
  var elFlash = $('flash');
  var elFlashText = $('flash-text');
  var elRelay = $('relay');
  var elLine = null;
  var cellCubes = [];
  var digitCubes = [];
  var lastMark = null;    /* 站在上家數字上的小圖示 */
  var lastMarkEv = null;

  /* ---------- 這台裝置上的小設定（只存顏色、深淺色、語言、音效、音樂和玩法設定） ---------- */

  /* 只接受色盤裡的顏色，而且四個人不能重複；不符合就整組用預設 */
  function loadColors() {
    var saved = null;
    try {
      saved = JSON.parse(window.localStorage.getItem('mg.palette') || 'null');
    } catch (err) {
      saved = null;
    }
    var out = {};
    var used = [];
    for (var id = 1; id <= 4; id++) {
      var hex = saved ? saved[id] : null;
      if (PALETTE.indexOf(hex) < 0 || used.indexOf(hex) >= 0) return defaultColors();
      used.push(hex);
      out[id] = hex;
    }
    return out;
  }

  function defaultColors() {
    return { 1: DEFAULT_COLORS[1], 2: DEFAULT_COLORS[2], 3: DEFAULT_COLORS[3], 4: DEFAULT_COLORS[4] };
  }

  function cbColors() {
    return { 1: CB_COLORS[1], 2: CB_COLORS[2], 3: CB_COLORS[3], 4: CB_COLORS[4] };
  }

  /* 開關類的設定：沒存過就當作關 */
  function loadSwitch(key) {
    try {
      return window.localStorage.getItem(key) === 'on';
    } catch (err) {
      return false;
    }
  }

  function canSpeak() {
    return !!window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function';
  }

  function loadVoice() {
    var v = null;
    try {
      v = window.localStorage.getItem('mg.voice');
    } catch (err) {
      v = null;
    }
    if (v === 'speak' && !canSpeak()) return 'reader';
    return v === 'reader' || v === 'speak' ? v : 'off';
  }

  function loadLevel() {
    var v = null;
    try {
      v = window.localStorage.getItem('mg.level');
    } catch (err) {
      v = null;
    }
    return LEVELS.indexOf(v) >= 0 ? v : 'normal';
  }

  /* 對弈時能不能直接點棋盤上的棋子：預設不行，讓玩家自己算乘法再按數字 */
  function loadBoardTap() {
    try {
      return window.localStorage.getItem('mg.boardtap') === 'on';
    } catch (err) {
      return false;
    }
  }

  function loadTurn() {
    var v = null;
    try {
      v = window.localStorage.getItem('mg.turn');
    } catch (err) {
      v = null;
    }
    return v === 'second' ? v : 'first';
  }

  /* 開關類的設定：沒存過就當作開 */
  function loadFlag(key) {
    var v = null;
    try {
      v = window.localStorage.getItem(key);
    } catch (err) {
      v = null;
    }
    return v !== 'off';
  }

  /* 預設是竹林；以前存的 on 也當作竹林 */
  function loadMusic() {
    var v = null;
    try {
      v = window.localStorage.getItem('mg.music');
    } catch (err) {
      v = null;
    }
    return v === 'theme' || v === 'off' ? v : 'bamboo';
  }

  function applySong() {
    Sound.setSong(music !== 'theme' ? 'bamboo' : theme === 'light' ? 'day' : 'night');
  }

  function applySound() {
    Sound.setEnabled(soundOn);
  }

  /* 設定視窗裡的選項都是單選鈕，選了就存起來 */
  function bindChoice(name, current, onPick) {
    var list = document.querySelectorAll('input[name="' + name + '"]');
    for (var i = 0; i < list.length; i++) {
      list[i].checked = list[i].value === current;
      list[i].addEventListener('change', function (e) {
        if (!e.target.checked) return;
        save('mg.' + name, e.target.value);
        onPick(e.target.value);
        renderMenuNow();
      });
    }
  }

  function markChoice(name, value) {
    var list = document.querySelectorAll('input[name="' + name + '"]');
    for (var i = 0; i < list.length; i++) list[i].checked = list[i].value === value;
  }

  /* ---------- 對局記錄：只記在這台裝置。一局下完才算一次，下完以後悔棋再下完不重複算 ---------- */

  function loadStats() {
    var s = { total: 0, win: 0, lose: 0, streak: 0, best: 0 };
    try {
      var raw = JSON.parse(window.localStorage.getItem('mg.stats') || 'null');
      if (raw && typeof raw === 'object') {
        Object.keys(s).forEach(function (k) {
          var n = Number(raw[k]);
          if (isFinite(n) && n >= 0) s[k] = Math.floor(n);
        });
      }
    } catch (e) { /* 讀不到就從零開始 */ }
    return s;
  }

  function saveStats() {
    save('mg.stats', JSON.stringify({ v: 1, total: stats.total, win: stats.win, lose: stats.lose, streak: stats.streak, best: stats.best }));
  }

  function renderStats() {
    setText($('stats-text'), T.stats(stats));
    $('btn-stats-reset').hidden = !stats.total;
  }

  function humanWon() {
    return !!game && game.s.over && (!game.pc || game.s.winner !== game.pc);
  }

  function countGame() {
    if (!game || game.counted || !game.s.over) return;
    game.counted = true;
    stats.total++;
    if (game.pc) {
      if (humanWon()) {
        stats.win++;
        stats.streak++;
        if (stats.streak > stats.best) stats.best = stats.streak;
      } else {
        stats.lose++;
        stats.streak = 0;
      }
    }
    game.nth = stats.total;
    game.streak = game.pc ? stats.streak : 0;
    saveStats();
    renderStats();
  }

  /* ---------- 防呆確認：會丟掉棋局或記錄的動作，先問一次 ---------- */

  function ask(words, go) {
    if (elConfirm.open) return;
    confirmGo = go;
    setText($('confirm-title'), words[0]);
    setText($('confirm-body'), flow(words[1]));
    setText($('btn-confirm-ok'), words[2]);
    setText($('btn-confirm-cancel'), words[3]);
    if (typeof elConfirm.showModal === 'function') elConfirm.showModal();
    else elConfirm.setAttribute('open', '');
    $('btn-confirm-cancel').focus();
    tell(words[0] + ' ' + words[1], true);
  }

  /* 先把要做的事拿走再關視窗，連按兩下也只會做一次 */
  function closeConfirm(run) {
    var go = confirmGo;
    confirmGo = null;
    if (typeof elConfirm.close === 'function') elConfirm.close();
    else elConfirm.removeAttribute('open');
    if (run && go) go();
  }

  function midGame() {
    return !!game && game.s.moves > 0 && !game.s.over;
  }

  /* ---------- 戰勝證明 ---------- */

  function certData() {
    var s = game.s;
    var now = new Date();
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    var details = [];
    if (game.pc) details.push(T.statics[game.mode === 'you-first' ? 'turn-first' : 'turn-second']);
    details.push(T.statics[game.mines ? 'mines-on' : 'mines-off']);
    details.push(now.getFullYear() + '/' + two(now.getMonth() + 1) + '/' + two(now.getDate()));
    if (game.nth) details.push(T.certNth(game.nth));
    if (game.streak >= 2) details.push(T.certStreak(game.streak));
    return {
      lang: lang,
      title: T.certTitle,
      headline: game.pc ? T.certVsPc(T.statics['level-' + level]) : T.certMulti(nameOf(s.winner), game.players.length),
      moves: [T.certMoves[0], String(s.moves), T.certMoves[1]],
      details: details,
      foot: T.title + '　bamboogo.github.io/multiplication-gomoku',
      board: s.board,
      owner: s.owner,
      colors: colors,
      line: game.ev && game.ev.line ? game.ev.line : [],
      mine: E.MINE
    };
  }

  function canShareFile(file) {
    try {
      return !!file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });
    } catch (e) {
      return false;
    }
  }

  function certHint(text) {
    setText($('cert-hint'), text);
    $('cert-hint').hidden = !text;
  }

  function openCert() {
    if (!humanWon() || elCert.open || !window.MG.Cert) return;
    var data = certData();
    var canvas = window.MG.Cert.draw(data);
    cert = { url: canvas.toDataURL('image/png'), file: null, text: data.headline + T.vComma + data.moves.join('') };
    /* 直接把畫布放進視窗（頁面的安全設定不讓 <img> 用程式產生的圖） */
    $('cert-view').textContent = '';
    $('cert-view').appendChild(canvas);
    $('cert-view').setAttribute('aria-label', T.certTitle + T.vComma + cert.text);
    $('btn-cert-share').hidden = true;
    certHint('');
    if (typeof elCert.showModal === 'function') elCert.showModal();
    else elCert.setAttribute('open', '');
    tell(T.certTitle + T.vSep + cert.text, true);
    var mine = cert;
    var ready = function (blob) {
      if (cert !== mine) return;
      try {
        if (blob && typeof window.File === 'function') mine.file = new window.File([blob], 'jiuwu-longqi-victory.png', { type: 'image/png' });
      } catch (e) { /* 做不出檔案就只能存圖 */ }
      var ok = canShareFile(mine.file);
      $('btn-cert-share').hidden = !ok;
      if (!ok) certHint(T.certHint);
    };
    if (canvas.toBlob) canvas.toBlob(ready, 'image/png');
    else ready(null);
  }

  function closeCert() {
    cert = null;
    if (typeof elCert.close === 'function') elCert.close();
    else elCert.removeAttribute('open');
  }

  function saveCert() {
    if (!cert) return;
    /* 手機 App 沒有「下載」，交給外殼存 */
    if (window.MGShell && typeof window.MGShell.saveImage === 'function') {
      window.MGShell.saveImage(cert.url.split(',')[1], 'jiuwu-longqi-victory.png');
      return;
    }
    var a = document.createElement('a');
    a.href = cert.url;
    a.download = 'jiuwu-longqi-victory.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    certHint(T.certSaved);
  }

  function shareCert() {
    if (!cert || !cert.file || certBusy) return;
    certBusy = true;
    navigator.share({ files: [cert.file], title: T.title, text: cert.text }).then(function () {
      certBusy = false;
    }, function (err) {
      certBusy = false;
      /* 自己按取消不算失敗；真的分享不了就改成存圖 */
      if (err && err.name === 'AbortError') return;
      saveCert();
    });
  }

  /* 選玩法的畫面用一行字寫出目前的地雷和電腦對手 */
  function renderMenuNow() {
    renderStats();
    setText($('menu-now'), flow(T.menuNow(T.statics[minesOn ? 'mines-on' : 'mines-off'], T.statics['level-' + level])));
  }

  function openPrivacy() {
    if (elPrivacy.open) return;
    if (typeof elPrivacy.showModal === 'function') elPrivacy.showModal();
    else elPrivacy.setAttribute('open', '');
  }

  function closePrivacy() {
    if (typeof elPrivacy.close === 'function') elPrivacy.close();
    else elPrivacy.removeAttribute('open');
  }

  /* 設定分成兩個分頁，一次只攤開一組 */
  var SET_TABS = ['game', 'ui'];

  function showSetTab(name) {
    SET_TABS.forEach(function (n) {
      var on = n === name;
      $('tab-' + n).setAttribute('aria-selected', on ? 'true' : 'false');
      $('tab-' + n).tabIndex = on ? 0 : -1;
      $('panel-' + n).hidden = !on;
    });
    elSettings.querySelector('.set-body').scrollTop = 0;
  }

  function openSettings() {
    if (elSettings.open) return;
    if (typeof elSettings.showModal === 'function') elSettings.showModal();
    else elSettings.setAttribute('open', '');
  }

  function closeSettings() {
    if (typeof elSettings.close === 'function') elSettings.close();
    else elSettings.removeAttribute('open');
  }

  /* 瀏覽器要等使用者點過畫面才准出聲，所以音樂在第一次點擊時才開始 */
  function startMusicOnce() {
    if (musicStarted) return;
    musicStarted = true;
    document.removeEventListener('click', startMusicOnce, true);
    if (music !== 'off') Sound.setMusic(true);
  }

  function loadTheme() {
    var v = null;
    try {
      v = window.localStorage.getItem('mg.theme');
    } catch (err) {
      v = null;
    }
    if (v === 'dark' || v === 'light') return v;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  /* 語言：存過就用存的，沒存過看瀏覽器的語言 */
  function loadLang() {
    var v = null;
    try {
      v = window.localStorage.getItem('mg.lang');
    } catch (err) {
      v = null;
    }
    if (v === 'zh' || v === 'en' || v === 'ja') return v;
    var nav = String(window.navigator.language || 'zh');
    return /^zh/i.test(nav) ? 'zh' : /^ja/i.test(nav) ? 'ja' : 'en';
  }

  function applyLang() {
    T = TEXT[lang];
    document.documentElement.setAttribute('lang', T.htmlLang);
    document.title = T.title;
    setText($('site-title'), T.title);
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var text = T.statics[nodes[i].getAttribute('data-i18n')];
      if (typeof text === 'string') setText(nodes[i], /^(P|LEGEND)$/.test(nodes[i].tagName) ? flow(text) : text);
    }
    updateVoiceHint();
    /* 手機的螢幕朗讀讀按鈕時，也照同音字唸 */
    var same = sayAs(T.statics['btn-same'] || '');
    if (same !== (T.statics['btn-same'] || '')) $('btn-same').setAttribute('aria-label', same);
    else $('btn-same').removeAttribute('aria-label');
    var langs = document.querySelectorAll('.lang-pick');
    for (var j = 0; j < langs.length; j++) {
      langs[j].value = lang;
      langs[j].setAttribute('aria-label', T.statics['lang-title']);
    }
    $('btn-guide-close').setAttribute('aria-label', T.statics['guide-close']);
    elBlocks.setAttribute('aria-label', T.blocksLabel);
    elBoard.setAttribute('aria-label', T.statics['blk-board']);
    elDigits.setAttribute('aria-label', T.statics['blk-digits']);
    fitCell = 0;
    markChoice('lang', lang);
    renderMenuNow();
    if (pickTarget) renderPalette();
    var seatList = document.querySelectorAll('.seat');
    for (var k = 0; k < seatList.length; k++) seatList[k].title = T.hint;
    applyTheme();
    applySound();
    if (elRules.open) { renderStep(); readStep(); }
    if (elTour.open) { renderTour(); readTour(); }
    render();
  }

  /* 規則和邊玩邊學視窗右上角的語言選單 */
  function pickLang(e) {
    var v = e.target.value;
    lang = v === 'en' || v === 'ja' ? v : 'zh';
    save('mg.lang', lang);
    applyLang();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    applySong();
  }

  function save(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      /* 不能存就算了，不影響遊戲 */
    }
  }

  /* ---------- 顏色 ---------- */

  function rgb(hex) {
    return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  }

  function brightness(hex) {
    var c = rgb(hex);
    return (c[0] * 299 + c[1] * 587 + c[2] * 114) / 255000;
  }

  function textOn(hex) {
    return brightness(hex) > 0.58 ? '#2a1c10' : '#fff6e0';
  }

  function paint(el, id) {
    el.style.backgroundColor = colors[id];
    el.style.color = textOn(colors[id]);
  }

  function unpaint(el) {
    el.style.backgroundColor = '';
    el.style.color = '';
  }

  /* ---------- 換顏色：用頁面自己的色盤，不靠瀏覽器內建的選色器（各家瀏覽器長相和行為都不同） ---------- */

  function holderOf(hex) {
    for (var id = 1; id <= 4; id++) if (colors[id] === hex) return id;
    return 0;
  }

  function buildPalette() {
    var box = $('swatches');
    PALETTE.forEach(function (hex) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.dataset.color = hex;
      b.style.backgroundColor = hex;
      b.style.color = textOn(hex);
      b.addEventListener('click', function () { chooseColor(hex); });
      box.appendChild(b);
    });
  }

  function renderPalette() {
    setText($('palette-title'), cbOn ? T.statics['cb-title'] : T.paletteTitle(tag(pickTarget)));
    var list = $('swatches').children;
    for (var i = 0; i < list.length; i++) {
      var id = holderOf(PALETTE[i]);
      var mine = id === pickTarget;
      var taken = id > 0 && !mine && game.players.indexOf(id) >= 0;
      list[i].disabled = taken;
      list[i].classList.toggle('on', mine);
      list[i].setAttribute('aria-pressed', mine ? 'true' : 'false');
      setText(list[i], T.paletteNames[i] + (taken ? T.paletteTaken(tag(id)) : ''));
    }
  }

  function openPalette(id) {
    pickTarget = id;
    $('swatches').hidden = cbOn;
    $('btn-palette-default').hidden = cbOn;
    $('palette-cb').hidden = !cbOn;
    renderPalette();
    if (elPalette.open) return;
    if (typeof elPalette.showModal === 'function') elPalette.showModal();
    else elPalette.setAttribute('open', '');
  }

  function closePalette() {
    pickTarget = 0;
    if (typeof elPalette.close === 'function') elPalette.close();
    else elPalette.removeAttribute('open');
  }

  function chooseColor(hex) {
    var id = pickTarget;
    if (!game || !id || cbOn) return;
    /* 顏色在沒上場的人手上，就跟他交換 */
    var holder = holderOf(hex);
    if (holder && holder !== id) colors[holder] = colors[id];
    colors[id] = hex;
    save('mg.palette', JSON.stringify(colors));
    Sound.play('tap');
    closePalette();
    render();
  }

  /* ---------- 開局 ---------- */

  /* 玩家的稱呼跟著語言走，所以只記是第幾組名字，要顯示時再查 */
  function nameOf(id) {
    if (game.pc) return id === game.pc ? T.pc : T.you;
    var order = ORDERS[game.mode];
    var sets = T.nameSets[order.length];
    return sets[game.nameSet % sets.length].charAt(order.indexOf(id));
  }

  function start(mode, board, mines, nameSet) {
    var order = ORDERS[mode];
    if (!order) return;
    var withMines = typeof mines === 'boolean' ? mines : minesOn;
    var useBoard = board || E.shuffledBoard();
    game = {
      mode: mode,
      pc: mode === 'pc-first' || mode === 'you-first' ? PC_ID : 0,
      players: order.slice().sort(),
      /* 重玩此局沿用同一組稱呼 */
      nameSet: typeof nameSet === 'number' ? nameSet : Math.floor(Math.random() * 12),
      board: useBoard,
      mines: withMines,
      s: E.newGame(useBoard, order, withMines ? order.length - 1 : 0),
      history: [],
      ev: null,
      busy: false,
      swap: null,
      tuneLeft: SWAP_MAX,
      started: false,
      token: {}
    };
    prevOwner = null;
    preview = 0;
    elMenu.hidden = true;
    elTable.hidden = false;
    document.body.classList.add('playing');
    setGuide(false);
    fitCell = 0;
    fitSig = '';
    Sound.unlock();
    /* 和電腦玩：出第一手之前可以按【微調】換棋；重玩此局沿用同一個棋盤，也可以再微調 */
    if (game.pc) game.swap = { left: SWAP_MAX, pick: -1, on: false };
    render();
    maybePc();
  }

  /* ---------- 開局微調：和電腦玩，出第一手之前可以交換任意兩顆棋子的位置，最多三次 ---------- */

  /* game.swap 還在，表示第一手還沒出；on 是正在微調。
     【微調】在棋盤下方；微調中，上方橫幅的右邊是【完成微調】。電腦先下的局，橫幅右邊是【開始對局】；
     玩家先下的局，同一個位置是一塊提示「請按數字開始對局」，不是按鈕 */
  function renderTune(sw) {
    var on = !!sw && sw.on;
    var waitPc = !!sw && !on && isPcTurn();
    elTune.hidden = !sw || on || sw.left <= 0;
    /* 還能微調的期間，橫幅照最長的那句話留高度、右邊的按鈕也先佔位置，
       進出微調和換棋的時候橫幅才不會忽高忽低、把棋盤推著跑 */
    var hint = !!sw && !on && !waitPc;
    /* 按鈕和提示疊在同一格，沒輪到的那個只佔位置，橫幅的寬高才不會跟著變、把棋盤推著跑 */
    elTuneDone.hidden = !sw;
    elTuneDone.classList.toggle('spacer', hint);
    elHint.hidden = !sw;
    elHint.classList.toggle('spacer', !hint);
    elHint.setAttribute('aria-hidden', hint ? 'false' : 'true');
    if (sw && elHint.getAttribute('data-lang') !== MG.lang) {
      elHint.textContent = '';
      T.tuneHint.forEach(function (part, i) {
        if (i) elHint.appendChild(document.createTextNode(' '));
        var el = document.createElement('span');
        el.textContent = part;
        elHint.appendChild(el);
      });
      elHint.setAttribute('data-lang', MG.lang);
    }
    elTuneDone.disabled = !(on || waitPc);
    if (sw) setText(elTuneDone, waitPc ? T.tuneStart : T.tuneDone);
    setText(elBannerSize, sw ? flow(T.tuneBanner(true, SWAP_MAX)) : '');
    elBanner.classList.toggle('tune', !!sw);
    elBanner.classList.toggle('wait', hint);
    elBanner.classList.toggle('ready', waitPc);
    /* 小螢幕：微調結束後橫幅維持同樣的高度，開始下棋時棋盤才不會往上跳 */
    if (sw) {
      elBanner.style.minHeight = '';
      tuneH = mqCompact.matches ? elBanner.offsetHeight : 0;
    } else if (tuneH && mqCompact.matches) {
      elBanner.style.minHeight = tuneH + 'px';
    } else {
      elBanner.style.minHeight = '';
    }
  }

  function startTune() {
    if (!game || !game.swap || game.swap.on) return;
    game.swap.on = true;
    preview = 0;
    Sound.play('page');
    render();
  }

  /* 微調結束（或電腦先下的局按了開始）：清掉選取和提示，輪到電腦就讓電腦下 */
  function endSwap() {
    if (!game || !game.swap) return;
    game.swap = null;
    render();
    maybePc();
  }

  function onSwapCell(at) {
    var sw = game && game.swap;
    if (!sw || !sw.on || sw.left <= 0) return;
    if (sw.pick < 0) {
      sw.pick = at;
      Sound.play('page');
      render();
      return;
    }
    if (sw.pick === at) {
      sw.pick = -1;
      render();
      return;
    }
    var from = sw.pick;
    var order = ORDERS[game.mode];
    var board = game.board.slice();
    board[from] = game.board[at];
    board[at] = game.board[from];
    /* 棋盤換過之後整局重新建立，電腦看到的和畫面上的是同一個棋盤 */
    game.board = board;
    game.s = E.newGame(board, order, game.mines ? order.length - 1 : 0);
    sw.pick = -1;
    sw.left--;
    game.tuneLeft = sw.left;
    /* 換完不打斷，可以接著換；第三次換完自動結束 */
    if (sw.left <= 0) game.swap = null;
    Sound.play('place');
    render();
    replay([[cellCubes[from].btn, 'land'], [cellCubes[at].btn, 'land']]);
    if (!game.swap) maybePc();
  }

  /* 更換先後：同一個棋盤，選先手、後手或隨機。只有第一手之前可以換 */
  function showOrderPick(open) {
    elOrderPick.hidden = !open;
    setAttr(elOrder, 'aria-expanded', open ? 'true' : 'false');
    if (!open) return;
    var list = elOrderPick.querySelectorAll('button');
    for (var i = 0; i < list.length; i++) {
      var on = list[i].dataset.turn === turn;
      list[i].classList.toggle('strong', on);
      setAttr(list[i], 'aria-pressed', on ? 'true' : 'false');
      if (on) list[i].focus({ preventScroll: true });
    }
  }

  function setOrder(choice) {
    if (!game || !game.pc || game.started) return;
    turn = choice === 'second' ? 'second' : 'first';
    save('mg.turn', turn);
    game.mode = pcMode();
    var order = ORDERS[game.mode];
    game.s = E.newGame(game.board, order, game.mines ? order.length - 1 : 0);
    game.token = {};
    preview = 0;
    /* 微調已經結束也一樣：電腦先下時要等玩家按【開始對局】 */
    if (!game.swap && isPcTurn()) game.swap = { left: game.tuneLeft, pick: -1, on: false };
    else if (game.swap && !game.swap.on && game.swap.left <= 0 && !isPcTurn()) game.swap = null;
    showOrderPick(false);
    elOrder.focus({ preventScroll: true });
    Sound.play('page');
    render();
    tell(T.orderNow(game.mode === 'you-first'), true);
  }

  /* 先手、後手照選的；新的一局沿用上次的選擇 */
  function pcMode() {
    return turn === 'first' ? 'you-first' : 'pc-first';
  }

  function toMenu() {
    if (game) game.token = {};
    game = null;
    elTable.hidden = true;
    elMenu.hidden = false;
    document.body.classList.remove('playing');
    setGuide(false);
  }

  /* ---------- 小螢幕：整個對局放進一個畫面 ---------- */

  /* 量出橫幅、棋盤、按鈕列和下面九宮格之間還差多少，換算成棋子的大小。
     一局當中只縮不放，棋盤才不會跟著提示文字的長短忽大忽小；開新局或視窗大小改變時重新算 */
  function fit() {
    var root = document.documentElement;
    if (!game || !mqCompact.matches) {
      if (root.style.getPropertyValue('--cell')) root.style.removeProperty('--cell');
      if (root.style.getPropertyValue('--lift')) root.style.removeProperty('--lift');
      fitCell = 0;
      fitLift = 0;
      return false;
    }
    var fresh = !fitCell;
    var padBox = elPad.getBoundingClientRect();
    var padH = Math.round(padBox.height) + 'px';
    if (root.style.getPropertyValue('--pad-h') !== padH) root.style.setProperty('--pad-h', padH);
    var cs = window.getComputedStyle(elBoard);
    var gap = parseFloat(cs.columnGap) || 0;
    var edge = (parseFloat(cs.paddingLeft) || 0) * 2 + (parseFloat(cs.borderLeftWidth) || 0) * 2;
    var byWidth = (elTable.clientWidth - edge - gap * 5) / 6;
    var changed = false;
    /* 棋子變小以後，旁邊的東西可能跟著換行，所以量完再確認一次 */
    for (var k = 0; k < 4; k++) {
      var cur = cellCubes[0].btn.offsetWidth;
      var room = freeRoom();
      var want = Math.floor(Math.max(26, Math.min(92, byWidth, cur + room / 6)));
      if (fitCell && want >= fitCell) break;
      fitCell = want;
      root.style.setProperty('--cell', want + 'px');
      changed = true;
    }
    /* 棋子已經受寬度限制、下面還有空位時（細長的手機），把橫幅到按鈕列這一塊往下移到中間。
       一局當中只在空位不夠時才往回收，棋盤才不會上下移動 */
    var free = freeRoom();
    var lift = fresh ? Math.max(0, Math.floor(free / 2)) : Math.min(fitLift, Math.max(0, Math.floor(free)));
    if (lift !== fitLift) {
      fitLift = lift;
      root.style.setProperty('--lift', lift + 'px');
      changed = true;
    }
    return changed;
  }

  /* 按鈕列到九宮格之間還空多少（不算已經往下移的那一段） */
  function freeRoom() {
    return elPad.getBoundingClientRect().top - elActions.getBoundingClientRect().bottom - 8 + fitLift;
  }

  /* 平常等畫面排好再量，才不會讓點擊頓一下 */
  function fitLater() {
    if (fitQueued) return;
    fitQueued = true;
    window.requestAnimationFrame(function () {
      fitQueued = false;
      if (fit()) drawLine(lineCells);
    });
  }

  /* 轉向或系統列收起時，瀏覽器有時要過一下才給出最後的大小，所以隔一會兒再重新算一次 */
  function refitSoon() {
    window.clearTimeout(refitTimer);
    refitTimer = window.setTimeout(function () {
      fitCell = 0;
      tuneH = 0;
      elBanner.style.minHeight = '';
      if (game && fit()) drawLine(lineCells);
    }, 250);
  }

  function setGuide(open) {
    open = !!open && !!game && mqCompact.matches;
    document.body.classList.toggle('guide-open', open);
    elGuideBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  /* ---------- 語音輔助 ---------- */

  function isOff(b) {
    return b.disabled || b.getAttribute('aria-disabled') === 'true';
  }

  function posOf(i) {
    return T.pos(Math.floor(i / 6) + 1, i % 6 + 1);
  }

  function plain(text) {
    /* 看不見的換行點拿掉；電腦的圖示唸不出來，換成字 */
    return sayAs(keysWord(String(text)).replace(/[\u200b\u2060]/g, '').replace(/\uD83D\uDCBB/g, T.pcSay || ''));
  }

  /* 中文語音常唸錯的字，只在唸出來的內容換成同音字，畫面上的字不變：重玩的「重」唸蟲，「乘」唸成 */
  function sayAs(text) {
    if (T.htmlLang !== 'zh-Hant') return text;
    return text.replace(/重(?=[玩設開])/g, '蟲').replace(/乘/g, '成');
  }

  /* 目前語言裝在這台裝置上的語音，沒有就回傳 null */
  function localVoice() {
    if (!canSpeak()) return null;
    var want = T.htmlLang.slice(0, 2).toLowerCase();
    var list = window.speechSynthesis.getVoices();
    var pick = null;
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i].lang).replace('_', '-').toLowerCase();
      if (!list[i].localService || code.slice(0, 2) !== want) continue;
      if (!pick || (want === 'zh' && /tw|hant/.test(code) && !/tw|hant/.test(String(pick.lang).toLowerCase()))) pick = list[i];
    }
    return pick;
  }

  /* 選了遊戲朗讀、這個語言卻沒有離線語音時，直接說明，不要讓人以為壞掉 */
  function updateVoiceHint() {
    $('voice-hint').hidden = !(voice === 'speak' && !localVoice());
  }

  /* 只用裝在這台裝置上的語音，不用要連網的語音；找不到就不唸，改交給螢幕朗讀 */
  function speakOut(text, interrupt, onEnd) {
    if (!canSpeak()) return false;
    var syn = window.speechSynthesis;
    var pick = localVoice();
    if (!pick) return false;
    if (interrupt) stopReading();
    spoke = true;
    var u = new window.SpeechSynthesisUtterance(text);
    if (onEnd) {
      u.onend = onEnd;
      readKeep.push(u);
    }
    u.voice = pick;
    u.lang = pick.lang;
    syn.speak(u);
    return true;
  }

  /* 停下正在唸的內容；readId 換號，舊的那一段唸完也不會再往下接 */
  function stopReading() {
    readId++;
    readKeep = [];
    if (spoke) window.speechSynthesis.cancel();
  }

  /* 規則裡的算式照唸法換成字 */
  function readable(text) {
    return plain(String(text).replace(/\s*×\s*/g, T.vTimes).replace(/\s*=\s*/g, T.vEquals));
  }

  /* 唸規則的這一頁。遊戲朗讀一行一行唸，唸完自動翻到下一頁，不用找按鈕就能聽完整份規則；
     手機朗讀寫進視窗裡的朗讀區，翻頁由玩家自己按 */
  function readStep() {
    if (voice === 'off' || !elRules.open) return;
    var step = T.steps[stepIndex];
    var last = stepIndex === T.steps.length - 1;
    var parts = [T.vPage(stepIndex + 1, T.steps.length), step.title].concat(step.lines, step.example, last ? T.vRulesEnd : '')
      .filter(Boolean).map(function (p) { return sentences([readable(p)]); });
    if (voice === 'speak' && localVoice()) {
      stopReading();
      var id = readId;
      parts.forEach(function (p, i) {
        speakOut(p, false, i < parts.length - 1 ? null : function () {
          if (id !== readId || !elRules.open || last) return;
          stepIndex++;
          Sound.play('page');
          renderStep();
          readStep();
        });
      });
      return;
    }
    /* 視窗剛打開時馬上寫，螢幕朗讀常常收不到，所以等一下再寫 */
    var now = ++readId;
    setText(elSayRules, '');
    window.setTimeout(function () {
      if (now === readId && elRules.open) setText(elSayRules, parts.join(' '));
    }, 400);
  }

  /* 邊玩邊學：遊戲朗讀唸標題和目前的提示。手機朗讀不用另外處理，提示那一行變了就會唸 */
  function readTour() {
    if (voice !== 'speak' || !elTour.open) return;
    speakOut(sentences([readable($('tour-title').textContent), readable($('tour-text').textContent)]), true);
  }

  /* 剛進畫面還沒碰過螢幕時，瀏覽器不准出聲，等第一次碰到螢幕或按鍵再唸 */
  function readTourFirst() {
    var act = window.navigator.userActivation;
    if (voice !== 'speak' || !act || act.hasBeenActive) {
      readTour();
      return;
    }
    var id = readId;
    var go = function () {
      document.removeEventListener('click', go);
      document.removeEventListener('keyup', go);
      if (id === readId) readTour();
    };
    document.addEventListener('click', go);
    document.addEventListener('keyup', go);
  }

  /* 唸一段話：遊戲朗讀用裝置的語音；手機朗讀（或裝置沒有語音）就寫進朗讀區，讓螢幕朗讀去唸 */
  function tell(text, interrupt) {
    text = plain(text);
    if (voice === 'off' || !text) return;
    if (voice === 'speak' && speakOut(text, interrupt)) return;
    sayFlip = !sayFlip;
    setText(elSayLive, text + (sayFlip ? '\u00a0' : ''));
  }

  /* 每下一手：誰出了什麼、落在哪裡、發生什麼事 */
  function announceMove(ev) {
    if (voice === 'off') return;
    var opt = E.options(game.s);
    var parts = [T.vMove(tag(ev.player), ev.digit, ev.cell >= 0 ? posOf(ev.cell) : '')].concat(guideLines(opt));
    /* 手機朗讀時，出局通知和橫幅本身就會被唸到，這裡不重複 */
    if (voice === 'speak') {
      var note = noticeText();
      if (game.s.over) parts.push(T.gameOver);
      if (note) parts.push(note);
      if (!game.s.over) parts.push(bannerText(opt));
    }
    tell(sentences(parts), false);
  }

  function boardSummary() {
    var s = game.s;
    var parts = [T.vBoardHead];
    var cellsOf = function (who) {
      var out = [];
      for (var i = 0; i < 36; i++) if (s.owner[i] === who) out.push(T.vCell(posOf(i), s.board[i]));
      return out;
    };
    game.players.forEach(function (id) {
      var mine = cellsOf(id);
      parts.push(T.vOwn(tag(id), mine.length, mine.join(T.vSep)));
    });
    var mines = cellsOf(E.MINE);
    if (mines.length) parts.push(T.vMines(mines.length, mines.join(T.vSep)));
    var opt = E.options(s);
    var picks = [];
    if (!game.busy && !s.over && !(game.swap && game.swap.on)) {
      for (var d = 1; d <= 9; d++) if (opt.legal[d] && opt.cells[d] >= 0) picks.push(T.vCell(posOf(opt.cells[d]), s.board[opt.cells[d]]));
    }
    if (picks.length) parts.push(T.vPicks(picks.join(T.vSep)));
    return parts.join(' ');
  }

  function digitsSummary() {
    var s = game.s;
    if (game.busy || s.over || (game.swap && game.swap.on)) return sentences([T.vWait, s.over ? noticeText() : bannerText(E.options(s))]);
    var opt = E.options(s);
    var list = [];
    for (var d = 1; d <= 9; d++) {
      if (opt.legal[d]) list.push(T.vDigitOpt(d, s.lastDigit ? s.lastDigit * d : 0, opt.cells[d] >= 0 ? posOf(opt.cells[d]) : ''));
    }
    return T.vDigits(s.lastDigit || 0) + T.vDigitList(list.join(T.vSep2)) + ' ' + T.vAgain;
  }

  /* 朗讀時每一段各自成句：沒有標點結尾的補上句號，聽起來才會停頓 */
  function sentences(parts) {
    var stop = T.htmlLang === 'en' ? '.' : '。';
    return parts.map(function (p) {
      var s = String(p || '').replace(/[\u200b\u2060]/g, '').trim();
      return !s || /[。！？.!?][」』”"）)\]】］]*$/.test(s) ? s : s + stop;
    }).filter(Boolean).join(' ');
  }

  /* 戰況：開局或目前的提示、剛剛的算式（還沒有人出手）、通知、指引，一段一句 */
  function statusSummary() {
    var opt = E.options(game.s);
    var parts = [];
    if (game.pc && !game.started) parts.push(T.orderNow(game.mode === 'you-first'));
    if (!game.s.over) parts.push(bannerText(opt));
    parts.push(equationText(), noticeText());
    return sentences(parts.concat(guideLines(opt)));
  }

  function actionsSummary() {
    var list = [];
    /* 棋盤下方那一排，加上右上角的設定、規則、隱私聲明；畫面上沒有的不唸 */
    var all = document.querySelectorAll('.top-actions button, #blocks button:not([data-block="actions"]), .banner-btn, #btn-order, #btn-cert, .actions .plain');
    for (var i = 0; i < all.length; i++) if (!all[i].disabled && all[i].getClientRects().length) list.push(all[i].textContent);
    return T.vActions(list.join(T.vSep));
  }

  /* 指定區塊：把那一塊的內容整理成一段話，放在那一塊的前面並把焦點移過去；螢幕朗讀會直接唸，往後滑就進到那一塊 */
  function pickBlock(kind) {
    if (!game || voice === 'off') return;
    var target = kind === 'board' ? elBoard : kind === 'digits' ? elDigits : kind === 'status' ? elBanner : elUndo;
    var text = plain(kind === 'board' ? boardSummary() : kind === 'digits' ? digitsSummary() : kind === 'status' ? statusSummary() : actionsSummary());
    var list = elBlocks.querySelectorAll('button');
    for (var i = 0; i < list.length; i++) list[i].setAttribute('aria-pressed', list[i].dataset.block === kind ? 'true' : 'false');
    setText(elSayBlock, text);
    target.parentNode.insertBefore(elSayBlock, target);
    if (voice === 'speak' && speakOut(text, true)) return;
    elSayBlock.focus();
  }

  function applyVoice() {
    document.documentElement.classList.toggle('voice', voice !== 'off');
    elBlocks.hidden = voice === 'off';
    updateVoiceHint();
    if (!$('voice-hint').hidden) $('voice-hint').scrollIntoView({ block: 'nearest' });
    if (voice !== 'speak') stopReading();
    if (voice === 'off') setText(elSayLive, '');
    fitCell = 0;
    fitSig = '';
    if (game) render();
  }

  function applyCb() {
    colors = cbOn ? cbColors() : loadColors();
    document.documentElement.classList.toggle('cb', cbOn);
    if (elPalette.open) closePalette();
    if (game) render();
  }

  /* ---------- 出手 ---------- */

  function isPcTurn() {
    return !!game && game.pc !== 0 && !game.s.over && game.s.queue[0] === game.pc;
  }

  function doPlay(digit) {
    preview = 0;
    var before = { s: E.clone(game.s), ev: game.ev };
    var ev = E.play(game.s, digit);
    if (!ev) return;
    game.history.push(before);
    game.ev = ev;
    countGame();
    render();
    announceMove(ev);
    /* 跳出算式和上家的數字，落子的棋子彈一下，配上木頭的聲音 */
    var moves = [flash(ev), [digitCubes[ev.digit].btn, 'land']];
    if (ev.cell >= 0) moves.push([cellCubes[ev.cell].btn, 'land']);
    if (showRelay(ev)) moves.push([elRelay, 'show']);
    replay(moves);
    Sound.play(ev.type === 'first' ? 'tap' : ev.type === 'mine' ? 'mine' : ev.type === 'boom' ? 'boom' : ev.type === 'claim' ? 'place' : 'steal');
    if (game.s.over) Sound.play('win', 0.6);
    else if (ev.outReason === 'bridge') Sound.play('out', 0.5);
    maybePc();
  }

  /* 讓動畫從頭開始：先拿掉，等棋子變色的畫面出來了，下一格再加回去。當場重算版面的話，手機會頓一下 */
  function replay(list) {
    var each = function (what) {
      for (var i = 0; i < list.length; i++) list[i][0].classList[what](list[i][1]);
    };
    var turn = ++replayTurn;
    each('remove');
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (turn === replayTurn) each('add');
      });
    });
  }

  /* 畫面左上角跳出大大的數字或算式，幫忙把乘法記起來 */
  /* 換人出手時，在棋盤下面跳出上家出的數字，不蓋住棋盤；下一位是電腦就不用跳 */
  function showRelay(ev) {
    hideRelay();
    if (game.s.over || isPcTurn()) return false;
    setText($('relay-who'), T.relay(tag(ev.player)));
    var d = $('relay-digit');
    setText(d, String(ev.digit));
    paint(d, ev.player);
    /* 緊貼在棋盤下緣的下面（放大的那一下也算進去） */
    var at = elBoard.getBoundingClientRect();
    elRelay.style.left = Math.round(at.left + at.width / 2) + 'px';
    elRelay.style.top = Math.round(at.bottom + elRelay.offsetHeight * 0.53 + 6) + 'px';
    return true;
  }

  function hideRelay() {
    elRelay.classList.remove('show');
  }

  function flash(ev) {
    setText(elFlashText, ev.type === 'first' ? String(ev.digit) : ev.prevDigit + ' × ' + ev.digit + ' = ' + ev.product);
    elFlashText.style.borderColor = colors[ev.player];
    return [elFlash, 'show'];
  }

  /* 兩段式落子：第一下是預覽，同一個數字再按一次才下子 */
  function onDigit(digit) {
    if (!game || game.busy || game.s.over || isPcTurn()) return;
    if (game.swap && game.swap.on) return;
    if (!E.options(game.s).legal[digit]) return;
    /* 一按數字就是開始下棋，【微調】收起來，到下一局或重玩才再出現 */
    game.swap = null;
    game.started = true;
    if (preview !== digit) {
      preview = digit;
      Sound.play('page');
      render();
      if (voice === 'speak') {
        var at = E.options(game.s).cells[digit];
        tell(T.vPreview(digit, game.s.lastDigit ? game.s.lastDigit * digit : 0, at >= 0 ? posOf(at) : ''), true);
      }
      return;
    }
    doPlay(digit);
  }

  function cancelPreview() {
    if (!preview) return;
    preview = 0;
    render();
  }

  function maybePc() {
    if (game && game.swap) return;
    if (!isPcTurn()) return;
    var token = game.token;
    game.busy = true;
    game.started = true;
    render();
    window.setTimeout(function () {
      if (!game || game.token !== token) return;
      var digit = AI.choose(game.s, level);
      game.busy = false;
      if (digit) doPlay(digit);
      else render();
    }, THINK_MS);
  }

  function undoTarget() {
    if (!game) return -1;
    for (var i = game.history.length - 1; i >= 0; i--) {
      if (!game.pc || game.history[i].s.queue[0] !== game.pc) return i;
    }
    return -1;
  }

  function undo() {
    if (!game || game.busy || (game.swap && game.swap.on)) return;
    var i = undoTarget();
    if (i < 0) return;
    var snap = game.history[i];
    game.history.length = i;
    game.s = snap.s;
    game.ev = snap.ev;
    game.token = {};
    preview = 0;
    hideRelay();
    Sound.play('undo');
    render();
  }

  /* ---------- 立體方塊 ---------- */

  function span(cls) {
    var el = document.createElement('span');
    el.className = cls;
    return el;
  }

  /*
   * 一顆方塊像實體桌遊的棋子：六個面都印同一個數字，每一面是一種狀態的顏色。
   * 正面是空白，背面是地雷，其餘四面是四位玩家；被誰佔領就轉到誰的那一面。
   */
  var FACE_NAMES = ['f0', 'f1', 'f2', 'f3', 'fl', 'fr'];
  var FACE_PLAYER = [0, 1, 0, 2, 3, 4];           /* 每一面屬於哪位玩家，0 表示不是玩家面 */
  var FACE_ROT = [[0, 0], [90, 0], [180, 0], [270, 0], [0, 90], [0, -90]];

  function faceOf(owner) {
    if (owner === E.MINE) return 2;
    if (owner === 1) return 1;
    if (owner === 2) return 3;
    if (owner === 3) return 4;
    if (owner === 4) return 5;
    return 0;
  }

  function makeCube(btn, hasMine) {
    var tilt = span('tilt');
    var cube = span('cube');
    var faces = [];
    for (var k = 0; k < 6; k++) {
      var f = span('face ' + FACE_NAMES[k]);
      cube.appendChild(f);
      faces.push(f);
    }
    tilt.appendChild(cube);
    btn.appendChild(tilt);
    /* 每一顆的木紋位置、角度和深淺都差一點，看起來才不像同一張貼圖 */
    btn.style.setProperty('--g1', Math.floor(Math.random() * 40) + 'px');
    btn.style.setProperty('--g2', Math.floor(Math.random() * 60) + 'px');
    btn.style.setProperty('--ga', (83 + Math.random() * 6).toFixed(1) + 'deg');
    btn.style.setProperty('--gb', (92 + Math.random() * 5).toFixed(1) + 'deg');
    btn.style.setProperty('--warm', (Math.random() * 0.1).toFixed(3));
    return { btn: btn, cube: cube, faces: faces, hasMine: hasMine, front: -1, looks: [] };
  }

  /* 觸控裝置平常只畫看得到的正面，翻面的時候才把六個面都放出來（樣式在 style.css 的 turning） */
  function showAllFaces(c) {
    c.cube.classList.add('turning');
    window.clearTimeout(c.turnTimer);
    c.turnTimer = window.setTimeout(function () { c.cube.classList.remove('turning'); }, 900 + (parseInt(c.delay, 10) || 0));
  }

  function showCube(c, key, text, owner, marks) {
    var front = faceOf(owner);
    var players = game ? game.players : [];
    if (c.front !== front) {
      if (c.front >= 0) showAllFaces(c);
      c.front = front;
      c.cube.style.setProperty('--rx', FACE_ROT[front][0] + 'deg');
      c.cube.style.setProperty('--ry', FACE_ROT[front][1] + 'deg');
    }
    for (var k = 0; k < 6; k++) {
      var f = c.faces[k];
      var p = FACE_PLAYER[k];
      var cls = 'face ' + FACE_NAMES[k];
      var owned = p > 0 && players.indexOf(p) >= 0;
      if (k === 2 && c.hasMine) cls += ' mine';
      if (owned) cls += ' owned p' + p;
      else if (p > 0 || (k === 2 && !c.hasMine)) cls += ' spare';
      if (k === front) cls += ' front' + (marks || '');
      /* 這一面和上次一模一樣就跳過 */
      var look = cls + '|' + text + '|' + (owned ? colors[p] : '');
      if (c.looks[k] === look) continue;
      c.looks[k] = look;
      setText(f, text);
      if (owned) paint(f, p);
      else unpaint(f);
      f.className = cls;
    }
  }

  /* ---------- 畫面 ---------- */

  function tag(id) {
    return T.tag(game.pc ? (id === game.pc ? 'pc' : 'you') : 'p', nameOf(id));
  }

  /* 內容一樣就不要寫，瀏覽器才不用重算版面；手機上點起來會快很多 */
  /*
   * 中文敘述照詞換行：用瀏覽器內建的斷詞找出詞的邊界，在那裡放看不見的換行點（\u200b），
   * 樣式表再規定只能在換行點和標點換行，螢幕多寬都不會把一個詞拆開。
   * 已經自己放好換行點的句子不動；舊瀏覽器沒有斷詞功能，就照一般方式換行。
   * 英文和日文由瀏覽器自己斷行，這裡只管數字和算式
   */
  var segmenter = null;
  try {
    segmenter = new Intl.Segmenter('zh-Hant', { granularity: 'word' });
    document.documentElement.classList.add('phrases');
  } catch (err) {
    segmenter = null;
  }
  var KEEP = /九宮格|九格數字|點擊|三十六個|九九乘法|接龍|佔地|佔土地|搶地|空格|空白格|過河拆橋|抱黑蛋|黑蛋|地雷|連線|連子數|上家|下一位|第一位|下一手|這一手|每一手|出局|乘積|乘不出|乘得出|起頭|下子|棋盤|棋子|色盤|金框|虛線|參賽者|小圖示|圖示|不連網|深淺色|搭橋|多一子|少一位|再按一次|按一下|點一下|第一下|左上角|右上角|取消預覽|隨時可按|標出|剛按的|點選|兩子|設地雷/g;
  var HAN = /[\u4e00-\u9fff]/;

  /* 手機和直向平板的數字排成一列，不是九宮格，文字跟著改成「九格數字」 */
  function keysWord(text) {
    if (!mqCompact.matches || lang !== 'zh') return text;
    return text.replace(/九宮格選一個數字/g, '九格數字選一個').replace(/九宮格一個數字/g, '九格數字其中一個')
      .replace(/在九宮格按一個數字/g, '從九格數字按一個').replace(/在九宮格按數字/g, '按九格數字')
      .replace(/九宮格的?數字/g, '九格數字').replace(/九宮格/g, '九格數字');
  }

  function flow(text) {
    text = keysWord(text || '');
    if (!text || text.indexOf('\u200b') >= 0) return text;
    /* 數字和後面的量詞、整個算式都不拆開（三種語言都一樣） */
    var s = text.replace(/([\d×=]) (?=[\d×=\u3040-\u30ff\u4e00-\u9fff])/g, '$1\u00a0');
    if (!segmenter || lang !== 'zh') return s;
    s = s.replace(/([\u4e00-\u9fff]) (?=\d)/g, '$1\u00a0');
    var solid = {};
    var m;
    KEEP.lastIndex = 0;
    while ((m = KEEP.exec(s))) for (var k = 1; k < m[0].length; k++) solid[m.index + k] = true;
    var out = '';
    var parts = Array.from(segmenter.segment(s));
    for (var i = 0; i < parts.length; i++) {
      var at = parts[i].index;
      var word = parts[i].segment;
      if (at > 0 && HAN.test(s.charAt(at - 1)) && HAN.test(word.charAt(0)) && !solid[at] && !/^[的了嗎呢吧]/.test(word) && !/是$/.test(s.slice(0, at))) out += '\u200b';
      out += word;
    }
    return out;
  }

  function setText(el, text) {
    if (el.textContent !== text) el.textContent = text;
  }

  function setAttr(el, name, value) {
    if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  }

  function fillParagraphs(el, lines) {
    var key = keysWord(lines.join('\n'));
    if (el.filledWith === key) return;
    el.filledWith = key;
    while (el.firstChild) el.removeChild(el.firstChild);
    for (var i = 0; i < lines.length; i++) {
      var p = document.createElement('p');
      p.textContent = flow(lines[i]);
      el.appendChild(p);
    }
  }

  function bannerText(opt) {
    var s = game.s;
    var who = tag(s.queue[0]);
    if (game.swap && !game.swap.on && game.swap.left <= 0) return T.tuneWaitPc;
    if (game.swap) return T.tuneBanner(game.swap.on, game.swap.left, mqCompact.matches);
    if (isPcTurn()) return T.pcThinking;
    if (preview) return T.bannerPreview(who, preview, s.lastDigit ? s.lastDigit * preview : 0);
    if (opt.mode === 'first') return T.bannerFirst(who, s.minesLeft > 0);
    if (opt.mode === 'bomb') return T.bannerBomb(who);
    if (opt.mode === 'steal') return T.bannerSteal(who);
    return T.bannerPlay(who, s.lastDigit, s.minesLeft > 0);
  }

  function noticeText() {
    var ev = game.ev;
    var s = game.s;
    if (!ev) return '';
    if (s.over) {
      if (ev.latent) return T.winLatent(tag(s.winner), ev.lineLen);
      if (ev.outReason === 'mine') return T.winMine(tag(ev.out), tag(s.winner));
      return T.winLine(tag(s.winner), ev.lineLen);
    }
    if (ev.outReason === 'mine') return T.outMine(tag(ev.out));
    if (ev.outReason === 'bridge') return T.outBridge(tag(ev.player), ev.lineLen, tag(ev.out));
    return '';
  }

  function equationText() {
    var ev = game.ev;
    if (preview) return game.s.lastDigit ? game.s.lastDigit + ' × ' + preview + ' = ' + (game.s.lastDigit * preview) + ' ?' : preview + ' ?';
    if (!ev) return T.eqNone;
    if (ev.type === 'first') return T.eqFirst(tag(ev.player), ev.digit);
    return ev.prevDigit + ' × ' + ev.digit + ' = ' + ev.product;
  }

  /* 指引裡說明玩法的句子前面加「規則：」，報告剛才發生什麼的句子不加 */
  function rule(text) {
    return T.ruleTag + text;
  }

  function guideLines(opt) {
    var ev = game.ev;
    var s = game.s;
    var total = game.players.length;
    var count = s.queue.length;
    var need = E.needFor(count);
    var lines = [];
    if (game.swap && game.swap.on) return [T.swapGuide[0], rule(T.swapGuide[1])];
    if (game.swap) return [T.swapGuide[0], isPcTurn() ? T.tuneWaitPc : rule(s.minesLeft > 0 ? T.gStart(total) : T.gStartNoMines(total))];
    if (!ev) {
      lines.push(rule(s.minesLeft > 0 ? T.gStart(total) : T.gStartNoMines(total)));
      lines.push(rule(T.gPick));
      return lines;
    }
    if (s.over) {
      lines.push(T.gOver);
      if (ev.latent) lines.push(T.gLatent(tag(s.winner)));
      return lines;
    }
    if (ev.type === 'first') {
      lines.push(rule(s.minesLeft > 0 ? T.gAfterFirst(ev.digit) : T.gAfterFirstNoMines(ev.digit)));
    } else if (ev.type === 'mine' && s.minesLeft > 0) {
      lines.push(T.gMoreMines(ev.product, s.minesLeft, ev.digit));
    } else if (ev.type === 'mine') {
      lines.push(T.gMinesDone(ev.digit));
    } else if (ev.type === 'boom') {
      lines.push(T.gBoom(tag(ev.out), count, need));
    } else {
      if (ev.type === 'steal') lines.push(T.gStole(tag(ev.player), tag(ev.from), ev.product));
      else if (ev.type === 'return') lines.push(T.gReturned(tag(ev.player), ev.product));
      else lines.push(T.gLast(ev.prevDigit, ev.digit, ev.product));
      if (ev.outReason === 'bridge') lines.push(T.gBridge(tag(ev.out), tag(ev.player), ev.lineLen, count, need));
    }
    if (opt.mode === 'bomb') {
      lines.push(rule(T.gBombHint(s.lastDigit, tag(s.queue[0]))));
    } else if (opt.mode === 'steal') {
      lines.push(rule(T.gStealHint(s.lastDigit, tag(s.queue[0]))));
    } else if (s.minesLeft === 0 && ev.outReason === '') {
      lines.push(rule(T.gNeed(count, need)));
    }
    return lines;
  }

  /* 上家剛出的數字：棋子維持原木色，格子裡面下緣一條上家顏色的橫槓，上家的圖示站到數字上 */
  function renderLastMark(ev) {
    if (!ev) {
      if (lastMark.parentNode) lastMark.parentNode.removeChild(lastMark);
      lastMarkEv = null;
      return;
    }
    var name = nameOf(ev.player);
    setText(lastMark.firstChild, name);
    lastMark.classList.toggle('wide', /^\w{2}/.test(name));
    paint(lastMark.firstChild, ev.player);
    lastMark.style.setProperty('--who', colors[ev.player]);
    /* 換了一手才重新放上去，順便重播落下的動畫 */
    if (lastMarkEv !== ev) digitCubes[ev.digit].btn.appendChild(lastMark);
    lastMarkEv = ev;
  }

  function render() {
    if (!game) return;
    var s = game.s;
    var ev = game.ev;
    var opt = E.options(s);
    var sw = game.swap;
    var swapping = !!sw && sw.on;
    var locked = game.busy || s.over || swapping;
    var current = s.over || swapping ? 0 : s.queue[0];
    var i;

    /* 預覽：先在複本上下這一手，看下一位可以選哪些格子 */
    var chosenCell = -1;
    var nextCells = {};
    if (locked || !opt.legal[preview]) preview = 0;
    if (preview) {
      var sim = E.clone(s);
      var simEv = E.play(sim, preview);
      var simOpt = E.options(sim);
      chosenCell = simEv ? simEv.cell : -1;
      for (i = 1; i <= 9; i++) if (simOpt.legal[i] && simOpt.cells[i] >= 0) nextCells[simOpt.cells[i]] = true;
    }

    /* 和電腦玩：先下的人在左邊，後下的人在右邊，中間是【更換先後】 */
    elPad.classList.toggle('vs', game.pc !== 0);
    elPad.classList.toggle('you-first', game.mode === 'you-first');
    elOrder.hidden = !game.pc || game.started;
    if (elOrder.hidden) showOrderPick(false);

    /* 玩家方塊 */
    for (var id = 1; id <= 4; id++) {
      var seat = $('seat-' + id);
      var inGame = game.players.indexOf(id) >= 0;
      seat.classList.toggle('absent', !inGame);
      seat.disabled = !inGame;
      if (!inGame) {
        setText(seat, '');
        unpaint(seat);
        continue;
      }
      var alive = s.queue.indexOf(id) >= 0;
      setText(seat, nameOf(id));
      seat.classList.toggle('wide', /^\w{2}/.test(nameOf(id)));
      seat.classList.toggle('icon', id === game.pc && !/^\w/.test(T.pc));
      paint(seat, id);
      seat.classList.toggle('out', !alive);
      seat.classList.toggle('turn', id === current);
      seat.classList.toggle('champion', s.over && s.winner === id);
      setAttr(seat, 'aria-label', T.seatAria(nameOf(id), alive));
    }

    /* 九宮格 */
    for (i = 1; i <= 9; i++) {
      var dc = digitCubes[i];
      var pressed = !!ev && ev.digit === i;
      dc.btn.disabled = locked || !opt.legal[i];
      dc.btn.classList.toggle('pressed', pressed);
      dc.btn.classList.toggle('armed', preview === i);
      setAttr(dc.btn, 'aria-label', pressed ? T.digitLast(i, nameOf(ev.player)) : String(i));
      showCube(dc, 'n', String(i), 0, '');
    }
    renderLastMark(ev);

    /* 三十六格 */
    var pick = {};
    if (!locked) {
      for (i = 1; i <= 9; i++) if (opt.legal[i] && opt.cells[i] >= 0) pick[opt.cells[i]] = i;
    }
    var winCells = ev && ev.line ? ev.line : [];
    var anyPick = Object.keys(pick).length > 0;
    var cleared = 0;
    var lit = [];
    for (i = 0; i < 36; i++) {
      var cc = cellCubes[i];
      var o = s.owner[i];
      var canPick = pick[i] !== undefined;
      var winAt = o > 0 ? winCells.indexOf(i) : -1;
      var was = prevOwner ? prevOwner[i] : o;
      var isNext = nextCells[i] === true && i !== chosenCell;
      var marks = (sw && sw.pick === i ? ' chosen' : '') + (canPick ? ' pick' : '') + (ev && ev.cell === i ? ' last' : '') + (winAt >= 0 ? ' win' : '') + (i === chosenCell ? ' chosen' : '') + (isNext ? ' next' : '');
      /* 出局的人的地一顆一顆翻回空白；連線的棋子依序亮起 */
      var delay = was > 0 && o === 0 ? (cleared++ * 70) + 'ms' : '0ms';
      if (cc.delay !== delay) cc.cube.style.transitionDelay = cc.delay = delay;
      var order = String(winAt >= 0 ? winAt : 0);
      if (cc.order !== order) cc.btn.style.setProperty('--i', cc.order = order);
      cc.btn.classList.toggle('won', winAt >= 0);
      if (winAt >= 0) lit.push(i);
      showCube(cc, s.board[i] + '|' + o, String(s.board[i]), o, marks);
      cc.btn.classList.toggle('pick', canPick);
      cc.btn.classList.toggle('dim', anyPick && !canPick && !isNext && o === 0);
      cc.btn.classList.toggle('dim-soft', anyPick && !canPick && !isNext && o !== 0);
      var canTap = (canPick && boardTap) || swapping;
      if (voice !== 'off') {
        /* 語音輔助：不能下的棋子也要能被朗讀和點到，所以不整顆停用，只標示成不能按 */
        if (cc.btn.disabled) cc.btn.disabled = false;
        setAttr(cc.btn, 'aria-disabled', canTap ? 'false' : 'true');
      } else {
        if (cc.btn.disabled === canTap) cc.btn.disabled = !canTap;
        if (cc.btn.hasAttribute('aria-disabled')) cc.btn.removeAttribute('aria-disabled');
      }
      setAttr(cc.btn, 'data-digit', canPick ? String(pick[i]) : '');
      setAttr(cc.btn, 'aria-label', posOf(i) + T.vComma + (swapping ? T.swapCellAria(s.board[i], sw.pick === i) : T.cellAria(s.board[i], o === E.MINE ? 'mine' : o > 0 ? 'owned' : 'empty', o > 0 ? nameOf(o) : '', canPick)));
    }

    prevOwner = s.owner.slice();
    lineCells = lit.length === winCells.length ? winCells : [];
    drawLine(lineCells);

    /* 文字 */
    if (s.over) {
      elBanner.hidden = true;
    } else {
      elBanner.hidden = false;
      setText(elBannerText, flow(bannerText(opt)));
      /* 微調是玩家在動手，用玩家的顏色 */
      paint(elBanner, sw ? game.players.filter(function (p) { return p !== game.pc; })[0] : current);
    }
    var note = noticeText();
    elNotice.hidden = note === '';
    /* 結束時上面跳出大字「遊戲結束」，下面是誰贏、怎麼贏的 */
    setText($('notice-over'), T.gameOver);
    $('notice-over').hidden = !s.over;
    elNotice.classList.toggle('over', s.over);
    $('btn-cert').hidden = !humanWon();
    elNotice.classList.toggle('has-cert', humanWon());
    setText($('notice-text'), flow(note));
    if (note !== '') paint(elNotice, s.over ? s.winner : (ev.outReason === 'bridge' ? ev.player : ev.out));

    setText(elEquation, flow(equationText()));
    fillParagraphs(elGuide, guideLines(opt));

    if (!s.over && s.queue.length > 2) {
      elDeck.hidden = false;
      setText(elDeck, flow(T.deck(tag(s.queue[1]))));
      paint(elDeck, s.queue[1]);
    } else {
      elDeck.hidden = true;
    }

    renderTune(sw);
    var canUndo = !game.busy && !swapping && undoTarget() >= 0;
    elUndo.disabled = !canUndo;
    /* 小螢幕的按鈕列要排在同一列，悔棋只寫兩個字，完整的說明留給朗讀 */
    var undoLong = canUndo && s.over ? T.undoBack : canUndo && ev && ev.product ? T.undoWith(tag(ev.player), ev.product) : T.undo;
    setText(elUndo, mqCompact.matches ? T.undo : undoLong);
    setAttr(elUndo, 'aria-label', undoLong);
    /* 出局的通知、下一位的提示出現或消失時，版面高度會變，當場量；其他時候等畫面排好再量 */
    var sig = (elNotice.hidden ? '0' : '1') + (elDeck.hidden ? '0' : '1') + (elBanner.hidden ? '0' : '1');
    if (!fitCell || sig !== fitSig) {
      if (fit()) drawLine(lineCells);
      if (!fitSig && mqCompact.matches) refitSoon();
    } else {
      fitLater();
    }
    fitSig = sig;
  }

  /* 畫一條線貫穿連線的棋子 */
  function drawLine(cells) {
    if (!elLine) return;
    if (!cells || cells.length < 2) {
      elLine.hidden = true;
      elLine.classList.remove('show');
      elLine.dataset.key = '';
      return;
    }
    var a = cellCubes[cells[0]].btn;
    var b = cellCubes[cells[cells.length - 1]].btn;
    var ax = a.offsetLeft + a.offsetWidth / 2;
    var ay = a.offsetTop + a.offsetHeight / 2;
    var dx = b.offsetLeft + b.offsetWidth / 2 - ax;
    var dy = b.offsetTop + b.offsetHeight / 2 - ay;
    var angle = Math.atan2(dy, dx);
    var extra = a.offsetWidth * 0.38;
    elLine.style.left = (ax - Math.cos(angle) * extra) + 'px';
    elLine.style.top = (ay - Math.sin(angle) * extra - 2) + 'px';
    elLine.style.width = (Math.sqrt(dx * dx + dy * dy) + extra * 2) + 'px';
    elLine.style.setProperty('--a', angle.toFixed(4) + 'rad');
    elLine.style.setProperty('--d', (0.6 + cells.length * 0.13).toFixed(2) + 's');
    var key = cells.join(',');
    elLine.hidden = false;
    if (elLine.dataset.key !== key) {
      elLine.dataset.key = key;
      elLine.classList.remove('show');
      void elLine.offsetWidth;
      elLine.classList.add('show');
    }
  }

  /* ---------- 建立按鈕與事件 ---------- */

  function build() {
    var i;
    for (i = 0; i < 36; i++) {
      var cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'block cell';
      cell.disabled = true;
      elBoard.appendChild(cell);
      cellCubes.push(makeCube(cell, true));
    }
    elLine = document.createElement('div');
    elLine.className = 'win-line';
    elLine.hidden = true;
    elBoard.appendChild(elLine);
    window.addEventListener('resize', function () {
      if (!mqCompact.matches) setGuide(false);
      if (elRules.open) renderStep();
      render();
      fitCell = 0;
      fitSig = '';
      if (game) render();
    });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', function () { if (game && mqCompact.matches) refitSoon(); });
    for (i = 1; i <= 9; i++) {
      var digit = document.createElement('button');
      digit.type = 'button';
      digit.className = 'block digit';
      digit.dataset.digit = String(i);
      digit.setAttribute('aria-label', String(i));
      elDigits.appendChild(digit);
      digitCubes[i] = makeCube(digit, false);
      showCube(digitCubes[i], 'n', String(i), 0, '');
    }

    lastMark = span('last-mark');
    lastMark.setAttribute('aria-hidden', 'true');
    lastMark.appendChild(span('last-who'));

    var dots = $('step-dots');
    for (i = 0; i < T.steps.length; i++) dots.appendChild(document.createElement('span'));

    bindChoice('mines', minesOn ? 'on' : 'off', function (v) { minesOn = v !== 'off'; });
    bindChoice('level', level, function (v) { if (LEVELS.indexOf(v) >= 0) level = v; });
    bindChoice('boardtap', boardTap ? 'on' : 'off', function (v) { boardTap = v === 'on'; render(); });
    bindChoice('theme', theme, function (v) { theme = v === 'light' ? 'light' : 'dark'; applyTheme(); });
    bindChoice('lang', lang, function (v) { lang = v === 'en' || v === 'ja' ? v : 'zh'; applyLang(); });
    bindChoice('sound', soundOn ? 'on' : 'off', function (v) { soundOn = v !== 'off'; applySound(); Sound.play('tap'); });
    bindChoice('music', music, function (v) { music = v; musicStarted = true; if (v !== 'off') applySong(); Sound.setMusic(v !== 'off'); });
    bindChoice('cb', cbOn ? 'on' : 'off', function (v) { cbOn = v === 'on'; applyCb(); });
    bindChoice('voice', voice, function (v) { voice = v === 'reader' || (v === 'speak' && canSpeak()) ? v : 'off'; applyVoice(); });
    if (!canSpeak()) $('voice-speak-opt').hidden = true;
    /* 語音清單有時晚一點才載入完 */
    else if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', updateVoiceHint);
    updateVoiceHint();
    elBlocks.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (b) pickBlock(b.dataset.block);
    });
    document.documentElement.classList.toggle('cb', cbOn);
    document.documentElement.classList.toggle('voice', voice !== 'off');
    elBlocks.hidden = voice === 'off';
    $('btn-privacy').addEventListener('click', openPrivacy);
    $('btn-privacy-close').addEventListener('click', closePrivacy);
    elPrivacy.addEventListener('click', function (e) { if (e.target === elPrivacy) closePrivacy(); });
    $('btn-settings').addEventListener('click', openSettings);
    $('btn-settings-close').addEventListener('click', closeSettings);
    SET_TABS.forEach(function (name, i) {
      var tab = $('tab-' + name);
      tab.addEventListener('click', function () { showSetTab(name); });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        var next = SET_TABS[(i + 1) % SET_TABS.length];
        showSetTab(next);
        $('tab-' + next).focus();
      });
    });
    /* 點視窗外面的暗處也能關 */
    elSettings.addEventListener('click', function (e) { if (e.target === elSettings) closeSettings(); });

    var modes = document.querySelectorAll('.mode');
    for (i = 0; i < modes.length; i++) {
      modes[i].addEventListener('click', function (e) {
        var mode = e.currentTarget.dataset.mode;
        start(mode === 'pc' ? pcMode() : mode, null, minesOn);
      });
    }

    /* 棋子按下去會往後縮，瀏覽器有時會把這一下點擊算到底板上，所以記住按下和放開的是哪一顆 */
    var downBlock = null;
    var upBlock = null;
    var near = function (e) { return e.target.closest ? e.target.closest('.block') : null; };
    var clicked = function (e) { return near(e) || (e.detail !== 0 && downBlock === upBlock ? downBlock : null); };
    document.addEventListener('pointerdown', function (e) { downBlock = near(e); upBlock = null; }, true);
    document.addEventListener('pointerup', function (e) { upBlock = near(e); }, true);
    var onBlock = function (e) {
      var b = clicked(e);
      if (!b) return;
      if (isOff(b)) {
        /* 遊戲朗讀：點不能下的棋子，就唸出它的位置和狀態 */
        if (voice === 'speak' && b.classList.contains('cell')) tell(b.getAttribute('aria-label'), true);
        return;
      }
      /* 開局微調：點的是棋盤上的哪一顆 */
      if (game && game.swap && game.swap.on) {
        for (var at = 0; at < 36; at++) if (cellCubes[at].btn === b) onSwapCell(at);
        return;
      }
      /* 這一下在按下去的時候已經預覽過了，放開時不能又當成第二下（鍵盤按的 detail 是 0） */
      if (armedByPress && e.detail !== 0) {
        armedByPress = false;
        return;
      }
      var d = parseInt(b.dataset.digit, 10);
      if (d >= 1 && d <= 9) onDigit(d);
    };
    /* 預覽在手指一碰到就出現，不等放開；下子仍然要放開才算 */
    var onPress = function (e) {
      armedByPress = false;
      if (!e.isPrimary || e.button !== 0 || (game && game.swap && game.swap.on)) return;
      var b = near(e);
      if (!b || isOff(b)) return;
      var d = parseInt(b.dataset.digit, 10);
      if (!(d >= 1 && d <= 9) || d === preview) return;
      onDigit(d);
      armedByPress = preview === d;
    };
    /* 其實是要捲動畫面，就收回剛才的預覽 */
    var onPressCancel = function () {
      if (armedByPress) cancelPreview();
      armedByPress = false;
    };
    [elDigits, elBoard].forEach(function (el) {
      el.addEventListener('pointerdown', onPress);
      el.addEventListener('pointercancel', onPressCancel);
      el.addEventListener('click', onBlock);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('guide-open')) { setGuide(false); return; }
      if (e.key === 'Escape' && !elOrderPick.hidden) { showOrderPick(false); elOrder.focus(); return; }
      /* 微調時按 Esc：有選到棋子就先取消選取，否則等於「完成微調」 */
      if (game && game.swap && game.swap.on && e.key === 'Escape' && !elRules.open && !elPalette.open && !elSettings.open && !elPrivacy.open) {
        if (game.swap.pick >= 0) { game.swap.pick = -1; render(); }
        else endSwap();
        return;
      }
      if (!game || (game.swap && game.swap.on) || elRules.open || elPalette.open || elSettings.open || elPrivacy.open || e.ctrlKey || e.altKey || e.metaKey) return;
      if (/^[1-9]$/.test(e.key)) onDigit(parseInt(e.key, 10));
      else if (e.key === 'Enter' && preview) { e.preventDefault(); onDigit(preview); }
      else if (e.key === 'Escape') cancelPreview();
    });

    /* 一點畫面，中間的上家數字就讓開（下子那一下不算，因為新的數字是點完才跳出來） */
    document.addEventListener('pointerdown', hideRelay, true);
    document.addEventListener('keydown', hideRelay, true);

    /* 點空白處（或不能選的方塊）就取消預覽 */
    document.addEventListener('click', function (e) {
      if (!preview) return;
      if (e.target.closest && e.target.closest('#btn-guide, #info, #guide-mask')) return;
      var b = clicked(e);
      if (b && !isOff(b)) return;
      if (b && voice === 'speak' && b.classList.contains('cell')) return;
      if (e.target.closest && e.target.closest('#blocks')) return;
      cancelPreview();
    });

    elUndo.addEventListener('click', undo);
    elTune.addEventListener('click', startTune);
    elOrder.addEventListener('click', function () { showOrderPick(elOrderPick.hidden); });
    elOrderPick.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (b) setOrder(b.dataset.turn);
    });
    /* 點別的地方就收起來 */
    document.addEventListener('pointerdown', function (e) {
      if (!elOrderPick.hidden && !elOrderPick.contains(e.target) && !elOrder.contains(e.target)) showOrderPick(false);
    }, true);
    elGuideBtn.addEventListener('click', function () { setGuide(!document.body.classList.contains('guide-open')); });
    $('btn-guide-close').addEventListener('click', function () { setGuide(false); });
    $('guide-mask').addEventListener('click', function () { setGuide(false); });
    elTuneDone.addEventListener('click', endSwap);
    $('btn-same').addEventListener('click', function () {
      if (!game) return;
      var again = function () { if (game) start(game.mode, game.board, game.mines, game.nameSet); };
      if (midGame()) ask(T.confirmSame(!!game.pc), again);
      else again();
    });
    /* 手機 App 的返回鍵自己問過了，帶 data-sure 來就不再問第二次 */
    $('btn-new').addEventListener('click', function () {
      var sure = this.getAttribute('data-sure');
      this.removeAttribute('data-sure');
      if (!sure && midGame()) ask(T.confirmNew, toMenu);
      else toMenu();
    });
    $('btn-stats-reset').addEventListener('click', function () {
      ask(T.confirmReset, function () {
        stats = { total: 0, win: 0, lose: 0, streak: 0, best: 0 };
        saveStats();
        renderStats();
      });
    });
    $('btn-confirm-ok').addEventListener('click', function () { closeConfirm(true); });
    $('btn-confirm-cancel').addEventListener('click', function () { closeConfirm(false); });
    elConfirm.addEventListener('click', function (e) { if (e.target === elConfirm) closeConfirm(false); });
    elConfirm.addEventListener('close', function () { confirmGo = null; });
    $('btn-cert').addEventListener('click', openCert);
    $('btn-cert-close').addEventListener('click', closeCert);
    $('btn-cert-save').addEventListener('click', saveCert);
    $('btn-cert-share').addEventListener('click', shareCert);
    elCert.addEventListener('click', function (e) { if (e.target === elCert) closeCert(); });
    elCert.addEventListener('close', function () { cert = null; });
    $('btn-rule').addEventListener('click', function () { openRules(); });
    $('btn-skip').addEventListener('click', closeRules);
    $('btn-prev').addEventListener('click', function () {
      if (stepIndex > 0) {
        stepIndex--;
        Sound.play('page');
        renderStep();
        readStep();
      }
    });
    $('btn-next').addEventListener('click', function () {
      if (stepIndex < T.steps.length - 1) {
        stepIndex++;
        Sound.play('page');
        renderStep();
        readStep();
      } else {
        closeRules();
      }
    });
    var langs = document.querySelectorAll('.lang-pick');
    for (i = 0; i < langs.length; i++) langs[i].addEventListener('change', pickLang);
    document.addEventListener('click', startMusicOnce, true);

    /* 換顏色 */
    var seats = document.querySelectorAll('.seat');
    for (i = 0; i < seats.length; i++) {
      seats[i].addEventListener('click', function (e) {
        var id = parseInt(e.currentTarget.dataset.player, 10);
        if (!game || game.players.indexOf(id) < 0) return;
        openPalette(id);
      });
    }
    buildPalette();
    $('btn-palette-close').addEventListener('click', closePalette);
    $('btn-palette-default').addEventListener('click', function () {
      if (cbOn) return;
      colors = defaultColors();
      save('mg.palette', JSON.stringify(colors));
      closePalette();
      render();
    });
    elPalette.addEventListener('close', function () { pickTarget = 0; });
    /* 點色盤外面的暗處也能關 */
    elPalette.addEventListener('click', function (e) { if (e.target === elPalette) closePalette(); });
  }

  /* ---------- 規則逐步說明 ---------- */

  function renderStep() {
    var step = T.steps[stepIndex];
    setText($('step-count'), T.stepCount(stepIndex + 1, T.steps.length));
    setText($('step-title'), step.title);
    var body = $('step-body');
    while (body.firstChild) body.removeChild(body.firstChild);
    for (var i = 0; i < step.lines.length; i++) {
      var p = document.createElement('p');
      var num = span('num');
      num.textContent = String(i + 1);
      p.appendChild(num);
      p.appendChild(document.createTextNode(flow(step.lines[i])));
      body.appendChild(p);
    }
    setText($('step-example'), flow(step.example));
    var dots = $('step-dots').children;
    for (var d = 0; d < dots.length; d++) dots[d].className = d === stepIndex ? 'on' : '';
    $('btn-prev').disabled = stepIndex === 0;
    setText($('btn-next'), stepIndex === T.steps.length - 1 ? T.startPlay : T.next);
    setText($('btn-skip'), stepIndex === T.steps.length - 1 ? T.close : T.skip);
  }

  function openRules() {
    stepIndex = 0;
    renderStep();
    if (elRules.open) return;
    if (typeof elRules.showModal === 'function') elRules.showModal();
    else elRules.setAttribute('open', '');
    $('btn-next').focus();
    readStep();
  }

  function closeRules() {
    if (typeof elRules.close === 'function') elRules.close();
    else elRules.removeAttribute('open');
  }

  /* ---------- 邊玩邊學：剛進畫面時，在小棋盤上實際點一次 ---------- */

  /* 小棋盤三列五欄；第二步把 21 和 18 互換，第三步起就用換好的樣子 */
  var TOUR_BOARD = [12, 45, 32, 7, 28, 15, 18, 21, 24, 42, 8, 54, 30, 63, 10];
  var TOUR_SWAPPED = [12, 45, 32, 7, 28, 15, 21, 18, 24, 42, 8, 54, 30, 63, 10];
  var TOUR = [
    { find: 21 },
    { swap: [21, 18] },
    { last: 3, want: 24, keys: [6, 7, 8, 9], mine: 45, own: [] },
    { last: 6, want: 42, keys: [5, 6, 7, 8], mine: 45, own: [15, 21, 18, 24] }
  ];
  var tour = { at: 0, done: false, pick: 0, say: '' };

  function tourGo(at) {
    tour = { at: at, done: false, pick: 0, say: '' };
    renderTour();
    readTour();
  }

  function tourTap(value) {
    var t = TOUR[tour.at];
    var words = T.tour.steps[tour.at];
    if (tour.done) return;
    Sound.unlock();
    if (t.find) {
      tour.done = value === t.find;
      tour.say = tour.done ? '' : T.tour.miss(value);
    } else if (t.swap) {
      if (t.swap.indexOf(value) < 0) return;
      if (tour.pick && tour.pick !== value) tour.done = true;
      else tour.pick = tour.pick ? 0 : value;
      tour.say = tour.pick === t.swap[0] ? words.mid : '';
    } else {
      return;
    }
    Sound.play(tour.done ? 'place' : 'page');
    renderTour();
    readTour();
  }

  function tourKey(d) {
    var t = TOUR[tour.at];
    if (tour.done) return;
    Sound.unlock();
    if (t.last * d !== t.want) {
      tour.pick = 0;
      tour.say = T.tour.wrong(t.last, d, t.want);
    } else if (tour.pick !== d) {
      tour.pick = d;
      tour.say = T.tour.again(d);
    } else {
      tour.done = true;
      tour.say = '';
    }
    Sound.play(!tour.done ? 'page' : t.own.length ? 'win' : 'place');
    renderTour();
    readTour();
  }

  function tourButton(box, value, onTap) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.value = String(value);
    b.textContent = String(value);
    b.addEventListener('click', function () { onTap(value); });
    box.appendChild(b);
    return b;
  }

  function renderTour() {
    var t = TOUR[tour.at];
    var words = T.tour.steps[tour.at];
    var final = tour.at === TOUR.length - 1;
    var hold = elTour.contains(document.activeElement) ? document.activeElement.dataset.value : '';
    var inKeys = hold && document.activeElement.parentNode === $('tour-keys');
    setText($('tour-count'), T.tour.count(tour.at + 1, TOUR.length));
    setText($('tour-title'), words.title);
    setText($('tour-text'), flow(tour.done ? words.done : tour.say || words.ask));
    $('tour-text').classList.toggle('ok', tour.done);

    var box = $('tour-board');
    var keys = $('tour-keys');
    box.textContent = '';
    keys.textContent = '';
    box.setAttribute('aria-label', T.statics['blk-board']);
    keys.setAttribute('aria-label', T.statics['blk-digits']);
    (t.last || (t.swap && tour.done) ? TOUR_SWAPPED : TOUR_BOARD).forEach(function (v) {
      var b = tourButton(box, v, tourTap);
      var own = !!t.own && t.own.indexOf(v) >= 0;
      var hit = tour.done && (v === t.find || v === t.want);
      if (own || hit) paint(b, 1);
      b.classList.toggle('own', own || hit);
      b.classList.toggle('win', tour.done && final && (own || hit));
      b.classList.toggle('mine', v === t.mine);
      b.classList.toggle('chosen', !tour.done && (t.last ? v === t.want : v === tour.pick));
      b.classList.toggle('moved', !!t.swap && tour.done && t.swap.indexOf(v) >= 0);
      b.disabled = !!t.last;
    });
    keys.hidden = !t.last;
    if (t.last) {
      t.keys.forEach(function (d) {
        var b = tourButton(keys, d, tourKey);
        b.classList.toggle('chosen', tour.pick === d);
      });
    }
    /* 重畫之後把鍵盤焦點放回原來那一顆 */
    if (hold) {
      var back = (inKeys ? keys : box).querySelector('[data-value="' + hold + '"]');
      if (back) back.focus();
    }
    $('btn-tour-prev').disabled = tour.at === 0;
    setText($('btn-tour-next'), final ? T.startPlay : T.next);
    setText($('btn-tour-skip'), final ? T.tour.full : T.skip);
  }

  function openTour() {
    tourGo(0);
    if (elTour.open) return;
    if (typeof elTour.showModal === 'function') elTour.showModal();
    else elTour.setAttribute('open', '');
    $('btn-tour-next').focus();
    readTourFirst();
  }

  function closeTour() {
    if (typeof elTour.close === 'function') elTour.close();
    else elTour.removeAttribute('open');
  }

  /* 關掉視窗就停止朗讀；從邊玩邊學接著開完整規則時，規則已經開始唸，不能停 */
  function onRulesClosed() {
    if (!elRules.open && !elTour.open && (voice !== 'off')) stopReading();
  }

  function buildTour() {
    elRules.addEventListener('close', onRulesClosed);
    elTour.addEventListener('close', onRulesClosed);
    $('btn-tour-prev').addEventListener('click', function () {
      if (tour.at > 0) { Sound.play('page'); tourGo(tour.at - 1); }
    });
    $('btn-tour-next').addEventListener('click', function () {
      if (tour.at < TOUR.length - 1) { Sound.play('page'); tourGo(tour.at + 1); }
      else closeTour();
    });
    $('btn-tour-skip').addEventListener('click', function () {
      var full = tour.at === TOUR.length - 1;
      closeTour();
      if (full) openRules();
    });
  }

  build();
  buildTour();
  applyLang();
  window.MG.Intro.play(T.title, openTour);
})();
