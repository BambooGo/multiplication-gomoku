/* 九九乘法接龍五子棋：中文、英文與日文的介面文字 */
(function () {
  'use strict';

  var zh = {
    htmlLang: 'zh-Hant',
    title: '九九乘法接龍五子棋',
    statics: {
      'btn-settings': '設定',
      'btn-settings-close': '完成',
      'settings-note': '地雷從下一局開始生效，其他馬上生效。',
      'theme-title': '畫面',
      'theme-dark': '深色',
      'theme-light': '亮色',
      'sound-title': '音效',
      'music-title': '背景音樂',
      'music-bamboo': '竹林',
      'music-theme': '隨畫面',
      'on': '開',
      'off': '關',
      'btn-palette-default': '恢復預設顏色',
      'btn-palette-close': '關閉',
      'menu-title': '選一種玩法',
      'mode-pc': '與電腦玩',
      'turn-first': '先手',
      'turn-second': '後手',
      'btn-order': '對調先後順序',
      'mode-2': '兩人玩',
      'mode-3': '三人玩',
      'mode-4': '四人玩',
      'mines-title': '地雷',
      'mines-on': '設地雷',
      'mines-off': '不設地雷',
      'level-title': '電腦對手',
      'level-easy': '生手',
      'level-normal': '熟手',
      'level-master': '高手',
      'level-hard': '達人',
      'level-marshal': '隱士',
      'btn-rule': '規則',
      'lang-title': '語言',
      'btn-privacy': '隱私聲明',
      'boardtap-title': '允許直接點擊盤面棋子',
      'set-game': '遊戲設定',
      'set-ui': '介面設定',
      'cb-title': '色盲色彩輔助',
      'voice-title': '語音輔助（指定區塊朗讀）',
      'voice-none': '這台裝置沒有中文的離線語音，「遊戲朗讀」不會出聲。可到系統的語音設定加裝，或改用「手機朗讀」。',
      'voice-reader': '手機朗讀',
      'voice-speak': '遊戲朗讀',
      'blk-board': '棋盤',
      'blk-digits': '數字',
      'blk-status': '戰況',
      'blk-actions': '操作',
      'palette-cb': '色盲色彩輔助開啟時，使用固定的高辨識配色，每位玩家另有記號和底紋。要自己選顏色，請先到「設定」關閉。',
      'intro-skip': '略過',
      'btn-same': '重玩此局',
      'btn-tune': '微調',
      'btn-guide': '指引',
      'guide-title': '戰況指引',
      'guide-close': '關閉',
      'guide-tip': '對弈進行間，任何時候可點擊參賽者的小圖示重新設定顏色',
      'btn-new': '開創新局',
      'btn-cert': '戰勝證明',
      'btn-stats-reset': '重新設定',
      'cert-save': '儲存圖片',
      'cert-share': '分享',
      'btn-prev': '上一步',
      'foot': '不連網、不蒐集資料，顏色、深淺色、語言、音效、音樂、玩法設定和對局記錄只記在這台裝置的瀏覽器裡。'
    },
    hint: '點玩家方塊可以換顏色',
    menuNow: function (mines, level) { return '目前：' + mines + '，電腦選' + level + '，按「設定」可以改'; },
    nameSets: {
      2: ['山海', '龍虎', '陰陽', '日月'],
      3: ['福祿壽', '智仁勇', '甲乙丙', '真善美', '松竹梅', '雪月花'],
      4: ['春夏秋冬', '東南西北', '士農工商', '花鳥風月']
    },
    you: '我',
    pc: '💻',
    pcSay: '電腦',
    tag: function (kind, label) { return '【' + (kind === 'you' ? '你' : label) + '】'; },

    paletteTitle: function (who) { return who + '選木漆顏色'; },
    paletteTaken: function (who) { return ' ' + who; },
    paletteNames: ['霧藍', '石板藍', '湖水綠', '鼠尾草綠', '苔綠', '芥末黃', '陶土橘', '可可棕', '乾燥玫瑰', '酒紅', '梅紫', '藤紫'],

    relay: function (who) { return '上家' + who + '出了'; },
    pcThinking: '電腦想一下',
    bannerFirst: function (who, mines) { return who + (mines ? '請按九宮格的數字開始設地雷' : '請按九宮格的數字開始接龍'); },
    bannerPreview: function (who, d, prod) { return who + (prod ? '再按一次 ' + d + ' 就下在 ' + prod : '再按一次 ' + d + ' 確定起頭') + '。藍色虛線是下一位可以選的位置'; },
    bannerBomb: function (who) { return who + '要抱黑蛋出局'; },
    bannerSteal: function (who) { return who + '可搶地或回自己的地（剛佔的地除外）'; },
    bannerPlay: function (who, d, mines) { return who + '請選一個數字與上家選的 ' + d + ' 相乘' + (mines ? '設地雷' : '佔土地'); },

    winLatent: function (w, n) { return '贏家出現了：' + w + '人數減少後剛好 ' + n + ' 子連線'; },
    winMine: function (out, w) { return out + '踩到地雷出局，贏家是' + w; },
    winLine: function (w, n) { return '贏家出現了：' + w + '完成 ' + n + ' 子連線'; },
    outMine: function (out) { return out + '踩到地雷出局了'; },
    outBridge: function (p, n, out) { return p + n + ' 子連線，' + out + '出局'; },

    eqNone: '還沒有人出手',
    eqFirst: function (who, d) { return who + '先按了 ' + d; },

    gStartNoMines: function (total) { return total + ' 個人玩，這一局不設地雷。請從九宮格選一個數字起頭，下一位接著你的數字來乘，乘積那一格就是他的地。'; },
    gAfterFirstNoMines: function (d) { return '請接第一位按的數字【' + d + '】，按九宮格一個數字來相乘，乘積那一格就是你的地。'; },
    gStart: function (total) { return total + ' 個人玩要先設 ' + (total - 1) + ' 枚黑色地雷。請從九宮格選一個數字開始，你選的數字跟下一位選的數字相乘，結果就是地雷，會在棋盤上變成黑色。'; },
    gPick: '金框的格子是這一手可以選的位置。按第一下是預覽，藍色虛線會標出下一位可以選的位置；同一個數字再按一次才會下子，點空白處可以取消。算出乘積後，在九宮格按數字，鍵盤的 1 到 9 也能用。',
    gOver: '這一局結束了。可以按「重玩此局」用同一個棋盤再玩一次，或按「開創新局」換棋盤、換玩法。',
    gLatent: function (w) { return '有人出局後連子數多一子，' + w + '原本連太多子，現在變成剛好連線。'; },
    gAfterFirst: function (d) { return '請接第一位按的數字【' + d + '】，按九宮格一個數字來相乘，結果會在棋盤上變成黑色地雷。'; },
    gMoreMines: function (prod, left, d) { return '剛剛放了地雷【' + prod + '】，還要再放 ' + left + ' 枚，請接著【' + d + '】往下乘。'; },
    gMinesDone: function (d) { return '地雷放置完畢，接下來要佔土地。請按九宮格數字與上家選的【' + d + '】相乘，結果不可以是地雷。'; },
    gBoom: function (out, count, need) { return '剛剛' + out + '踩地雷出局，佔領地充公。剩 ' + count + ' 人，現在要剛好 ' + need + ' 子連線。'; },
    gStole: function (p, from, prod) { return p + '剛剛搶了' + from + '的地【' + prod + '】。'; },
    gReturned: function (p, prod) { return p + '剛剛回到自己的地【' + prod + '】。'; },
    gLast: function (prev, d, prod) { return '之前按了【' + prev + '】，上家按了【' + d + '】，乘積是【' + prod + '】。'; },
    gBridge: function (out, p, n, count, need) { return out + '幫' + p + '完成 ' + n + ' 子連線，被過河拆橋。剩 ' + count + ' 人，現在要剛好 ' + need + ' 子連線。'; },
    gBombHint: function (d, who) { return '接【' + d + '】已經乘不出空白格，只乘得出地雷，這就是抱黑蛋。' + who + '要按出地雷數字，然後出局。'; },
    gStealHint: function (d, who) { return '接【' + d + '】乘不出空白格也乘不出地雷，' + who + '可以搶別人的地或回自己的地，上家剛佔的那格不能搶。'; },
    gNeed: function (count, need) { return count + ' 人玩要完成剛好 ' + need + ' 子連線（橫、縱或斜），才能淘汰搭橋給連線機會的上家。'; },

    /* 語音輔助：座標、各區塊的摘要和每一手的播報 */
    blocksLabel: '選擇要朗讀的區塊',
    ruleTag: '規則：',
    vPage: function (i, n) { return '規則說明，第 ' + i + ' 頁，共 ' + n + ' 頁'; },
    gameOver: '遊戲結束',
    vTimes: '成',
    vEquals: '等於',
    vRulesEnd: '規則唸完了，按【開始玩】或【關閉】就能關掉。',
    vComma: '，',
    vSep: '。',
    vSep2: '。',
    pos: function (r, c) { return '第 ' + r + ' 列第 ' + c + ' 欄'; },
    vCell: function (pos, value) { return pos + '的 ' + value; },
    vBoardHead: '棋盤六列六欄。',
    vOwn: function (who, n, list) { return n ? who + '佔 ' + n + ' 格：' + list + '。' : who + '還沒有佔地。'; },
    vMines: function (n, list) { return '地雷 ' + n + ' 格：' + list + '。'; },
    vPicks: function (list) { return '現在可以下的位置：' + list + '。'; },
    vDigits: function (last) { return last ? '上家出的是 ' + last + '。' : ''; },
    vDigitOpt: function (d, product, pos) { return d + (product ? '，得 ' + product : '') + (pos ? '，在' + pos : ''); },
    vDigitList: function (list) { return list ? '可以按的數字：' + list + '。' : '現在沒有可以按的數字。'; },
    vAgain: '同一個數字按兩次才會下子。',
    vWait: '現在不能出數字。',
    vActions: function (list) { return '可以用的按鈕：' + list + '。'; },
    vMove: function (who, d, pos) { return who + '出 ' + d + (pos ? '，落在' + pos : '') + '。'; },
    vPreview: function (d, product, pos) { return d + (product ? '，得 ' + product : '') + (pos ? '，在' + pos : '') + '。再按一次確定。'; },
    digitLast: function (d, who) { return d + '，上家' + who + '剛出的數字'; },
    seatAria: function (label, alive) { return '玩家' + label + (alive ? '' : '（出局）') + '，點一下換顏色'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? '，地雷' : state === 'owned' ? '，' + owner + '的地' : '，空格') + (canPick ? '，可以選' : '');
    },
    deck: function (who) { return '下一位' + who + '請準備'; },
    undo: '悔棋',
    /* \u200b 是可以換行的地方，\u2060 是不能換行的地方，讓橫幅照詞組斷行。
       below：直式版面的【微調】在棋盤下方；電腦寬版在數字鍵下方，就不寫位置 */
    tuneBanner: function (on, left, below) { return !on ? (below ? '開始前可按\u200b棋盤下方的\u2060【微調】\u200b互換棋子位置\u200b微調佈局' : '開始前可按\u2060【微調】\u200b互換棋子位置') : left >= 3 ? '任意點選兩子互換，有三次機會。隨時可按［完成微調］' : '互換機會剩 ' + left + ' 次'; },
    tuneDone: '完成微調',
    tuneStart: '開始對局',
    tuneHint: ['請按 1~9', '開始對局'],
    stats: function (s) { return !s.total ? '還沒有對局記錄' : '對局 ' + s.total + ' 局' + (s.win + s.lose ? '，與電腦 ' + s.win + ' 勝 ' + s.lose + ' 敗' : ''); },
    confirmNew: ['要開創新局嗎？', '這一局還沒下完，回到選單後不會保留。', '開創新局', '繼續這一局'],
    confirmSame: ['確定要放棄未完成的棋局嗎？', '', '確定', '取消', ['同一個棋盤，', '直接從頭開始'], ['回到棋局，可按', '【悔棋】一步步退回']],
    confirmReset: ['要把對局記錄歸零嗎？', '對局次數、勝敗和連勝都會清掉，清掉之後無法復原。', '歸零', '取消'],
    certTitle: '戰勝證明',
    certVsPc: function (level) { return '戰勝電腦對手「' + level + '」'; },
    certMulti: function (name, n) { return name + ' 在 ' + n + ' 人對局中獲勝'; },
    certMoves: ['共下 ', ' 手'],
    certNth: function (n) { return '第 ' + n + ' 局'; },
    certStreak: function (n) { return '連勝 ' + n + ' 局'; },
    certHint: '這個瀏覽器不能直接分享圖片，請按【儲存圖片】，再自己傳給朋友。',
    certSaved: '圖片已經存到下載的資料夾。',
    orderNow: function (you) { return '這一局' + (you ? '你先下，按數字就開始。' : '電腦先下，準備好了就按【開始對局】。'); },
    tuneWaitPc: '這一局電腦先下，準備好了就按【開始對局】。',
    swapCellAria: function (value, picked) { return value + (picked ? '，已選取，再按一次取消' : '，可以交換'); },
    swapGuide: ['棋盤上的數字每一局都是隨機排的，你和電腦用的是同一個棋盤。', '任意點兩顆棋子就會互換位置，同一顆點兩次是取消。最多換三次，換完第三次自動結束，也可以隨時按【完成微調】。'],
    undoBack: '回到上一步',
    undoWith: function (who, prod) { return who + prod + ' 可悔棋'; },

    stepCount: function (i, n) { return '規則說明　' + i + ' / ' + n; },
    next: '下一步',
    startPlay: '開始玩',
    skip: '跳過',

    /* 剛進畫面的邊玩邊學：小棋盤上實際點一次 */
    tour: {
      count: function (i, n) { return '邊玩邊學　' + i + ' / ' + n; },
      steps: [
        { title: '看棋盤', ask: '棋盤上的數字，都是九九乘法的答案。3 × 7 在哪裡？點一下那顆棋子。', done: '找到了，就是 21。下棋就是用乘法把棋子變成你的地。' },
        { title: '微調位置', ask: '想讓好用的棋子靠近一點？先點 21，再點 18，讓它們互換。', mid: '選好 21 了，再點 18。', done: '換好了。對局開始前按【微調】就能這樣換，最多三次。' },
        { title: '下一手', ask: '電腦剛出了 3，你要接著乘。想佔 24，該按幾？', done: '3 × 8 = 24，這顆是你的了。換電腦接著你的 8 來乘。' },
        { title: '連成五子', ask: '再佔到 42 就剛好五子連線。電腦剛出了 6，該按幾？', done: '五子連線，你贏了。黑色的是地雷，踩到就出局。準備好就開始玩吧。' }
      ],
      again: function (d) { return '第一下是預覽，再按一次 ' + d + ' 才會下子。'; },
      miss: function (v) { return '這顆是 ' + v + '，再找找看。'; },
      wrong: function (a, d, want) { return a + ' × ' + d + ' = ' + (a * d) + '，不是 ' + want + '，再試一次。'; },
      full: '完整規則'
    },
    close: '關閉',

    steps: [
      {
        title: '這是什麼遊戲',
        lines: [
          '用九九乘法接龍來佔地的連線棋。',
          '棋盤有三十六個數字方塊，都是九九乘法的乘積。',
          '先完成「剛好」的連線，或是留到最後一位的人獲勝。'
        ],
        example: '二人玩要剛好 5 子，三人玩 4 子，四人玩 3 子。橫、縱、斜都算，多一子不算。'
      },
      {
        title: '第一步：設地雷',
        lines: [
          '第一位在九宮格按一個數字起頭，棋盤不會變。',
          '下一位也按一個數字，兩個數字相乘，乘積那個方塊翻成黑色地雷。',
          '二人玩設 1 枚，三人玩 2 枚，四人玩 3 枚。',
          '右上角的「設定」可以改成「不設地雷」，第一位起頭後，下一位就直接開始佔地。'
        ],
        example: '例：甲按 9，乙按 5，9 × 5 = 45，45 變成地雷。'
      },
      {
        title: '第二步：接龍佔地',
        lines: [
          '地雷設完後，每一手都接上家剛按的數字來乘。上家的圖示會站在那個數字上。',
          '乘積那個方塊翻成你的顏色，就是你的地。',
          '金框的方塊是這一手可以選的，其他方塊會先變淡。算出乘積後，在九宮格按數字。',
          '按第一下只是預覽：藍色虛線標出你這樣下之後，下一位可以選哪些方塊。同一個數字再按一次才會下子。點空白處可以取消。',
          '每按一次，畫面左上角會跳出大大的算式，例如 3 × 7 = 21，跟著唸一遍更好記。'
        ],
        example: '例：乙剛按 5，甲按 8，5 × 8 = 40，40 是甲的地。換乙按 3，8 × 3 = 24，24 是乙的地。'
      },
      {
        title: '第三步：連線，過河拆橋',
        lines: [
          '有人完成剛好的連線時，讓他連成線的上家出局，上家的地全部翻回空白。',
          '人數少一位，連子數就多一子。',
          '玩到剩下一人，就是贏家。二人玩時，先連成 5 子的人直接獲勝。'
        ],
        example: '例：四人玩有人連成 3 子，上家出局剩三人，接下來要連 4 子。'
      },
      {
        title: '抱黑蛋：只能踩地雷',
        lines: [
          '黑蛋就是黑色地雷。接上家的數字，乘不出任何空格、只乘得出地雷時，就要抱黑蛋。',
          '抱黑蛋不能跳過，也不能改去搶地，只能按出地雷的數字，然後出局。',
          '出局的人，佔的地全部翻回空白。還有兩人以上就繼續玩，連線要多一子。',
          '剩下一人時，那個人就是贏家。'
        ],
        example: '例：上家按 1，1 到 8 都有人佔了，9 是地雷，這時只能按 9，抱黑蛋出局。'
      },
      {
        title: '沒地可佔：搶地',
        lines: [
          '乘不出空白方塊，也乘不出地雷時，可以搶別人的地，或回到自己的地。',
          '上家剛佔的那一格不能搶。',
          '搶到之後剛好連線，一樣算數。'
        ],
        example: '這時畫面上方會提示「可搶地或回自己的地」，金框就是可以搶的方塊。'
      },
      {
        title: '按鈕怎麼用',
        lines: [
          '悔棋：退回上一手。跟電腦玩時，退回到自己的上一手。',
          '重玩此局：同一個棋盤再玩一次。開創新局：換棋盤、換玩法。\u200b和電腦玩時，第一手之前可以按「對調先後順序」換另一方先下，棋盤不變。',
          '點圓形的玩家方塊會打開色盤，可以換顏色。右上角的「設定」可以改地雷、電腦對手、深色與亮色、音效、背景音樂和語言，「規則」可以再看一次說明。',
          '盤面預設無法直接點擊棋子，以方便進行乘法計算；如需直接點擊盤面棋子，可至「設定」中開啟。'
        ],
        example: '鍵盤的 1 到 9 也可以直接按，同一個數字按兩次下子。Enter 是確定，Esc 是取消預覽。'
      }
    ]
  };

  /* 英文不是照中文逐句翻，是照英文玩家的講法寫的。You 要配 win／are，所以用下面幾個小工具 */
  function isYou(w) { return w === 'You'; }
  function wins(w) { return isYou(w) ? 'You win' : w + ' wins'; }
  function isOut(w) { return isYou(w) ? 'You are out' : w + ' is out'; }
  function their(w) { return isYou(w) ? 'your' : 'their'; }

  var en = {
    htmlLang: 'en',
    title: 'Multiplication Chain Gomoku',
    statics: {
      'btn-settings': 'Settings',
      'btn-settings-close': 'Done',
      'settings-note': 'Mine changes start with the next game. Everything else takes effect right away.',
      'theme-title': 'Theme',
      'theme-dark': 'Dark',
      'theme-light': 'Light',
      'sound-title': 'Sound',
      'music-title': 'Music',
      'music-bamboo': 'Bamboo',
      'music-theme': 'By theme',
      'on': 'On',
      'off': 'Off',
      'btn-palette-default': 'Reset colors',
      'btn-palette-close': 'Close',
      'menu-title': 'Choose how to play',
      'mode-pc': 'Play the computer',
      'turn-first': 'First',
      'turn-second': 'Second',
      'btn-order': 'Swap turn order',
      'mode-2': '2 players',
      'mode-3': '3 players',
      'mode-4': '4 players',
      'mines-title': 'Mines',
      'mines-on': 'On',
      'mines-off': 'Off',
      'level-title': 'Computer',
      'level-easy': 'Novice',
      'level-normal': 'Skilled',
      'level-master': 'Advanced',
      'level-hard': 'Expert',
      'level-marshal': 'Hermit',
      'btn-rule': 'Rules',
      'lang-title': 'Language',
      'btn-privacy': 'Privacy',
      'boardtap-title': 'Tap tiles on the board',
      'set-game': 'Game settings',
      'set-ui': 'Interface settings',
      'cb-title': 'Color-blind friendly colors',
      'voice-title': 'Voice assist (reads the area you choose)',
      'voice-none': 'This device has no offline English voice, so “Read aloud” stays silent. Add one in your system’s speech settings, or choose “Screen reader”.',
      'voice-reader': 'Screen reader',
      'voice-speak': 'Read aloud',
      'blk-board': 'Board',
      'blk-digits': 'Numbers',
      'blk-status': 'Status',
      'blk-actions': 'Buttons',
      'palette-cb': 'While color-blind friendly colors are on, the game uses a fixed high-contrast set, and each player also gets a symbol and a pattern. To pick your own colors, turn it off in Settings first.',
      'intro-skip': 'Skip',
      'btn-same': 'Replay board',
      'btn-tune': 'Adjust',
      'btn-guide': 'Guide',
      'guide-title': 'What just happened',
      'guide-close': 'Close',
      'guide-tip': 'You can tap a player\'s icon at any time during the game to change their color.',
      'btn-new': 'New game',
      'btn-cert': 'Victory card',
      'btn-stats-reset': 'Reset',
      'cert-save': 'Save image',
      'cert-share': 'Share',
      'btn-prev': 'Back',
      'foot': 'Works offline and collects no data. Your colors, settings and game record stay in this browser.'
    },
    hint: 'Tap a player to change their color',
    menuNow: function (mines, level) { return 'Mines ' + mines.toLowerCase() + ', computer set to ' + level + '. Change these in Settings.'; },
    nameSets: { 2: ['AB'], 3: ['ABC'], 4: ['ABCD'] },
    you: 'Me',
    pc: 'PC',
    tag: function (kind, label) { return kind === 'you' ? 'You' : kind === 'pc' ? 'Computer' : 'Player ' + label; },

    paletteTitle: function (who) { return isYou(who) ? 'Pick your color' : who === 'Computer' ? 'Pick a color for the computer' : 'Pick a color for ' + who; },
    paletteTaken: function (who) { return ' ' + who; },
    paletteNames: ['Mist blue', 'Slate blue', 'Lake teal', 'Sage', 'Moss', 'Mustard', 'Terracotta', 'Cocoa', 'Dried rose', 'Wine', 'Plum', 'Wisteria'],

    relay: function (who) { return who + ' played'; },
    pcThinking: 'The computer is thinking',
    bannerFirst: function (who, mines) { return who + (mines ? ': pick a number to set up the first mine' : ': pick any number to start the chain'); },
    bannerPreview: function (who, d, prod) { return who + (prod ? ': tap ' + d + ' again to play ' + prod : ': tap ' + d + ' again to start with it') + '. Dashed blue tiles are the next player\'s options'; },
    bannerBomb: function (who) { return who + ': every move hits a mine. Tap one, and you\'re out'; },
    bannerSteal: function (who) { return who + ': no open tiles. Steal one or go back to your own, but not the tile just taken'; },
    bannerPlay: function (who, d, mines) { return who + ': pick a number to multiply by ' + d + (mines ? ' and place a mine' : ' and claim a tile'); },

    winLatent: function (w, n) { return wins(w) + '. With fewer players, that line is now exactly ' + n + ' in a row'; },
    winMine: function (out, w) { return out + ' hit a mine. ' + wins(w); },
    winLine: function (w, n) { return wins(w) + ' with ' + n + ' in a row'; },
    outMine: function (out) { return out + ' hit a mine. ' + isOut(out); },
    outBridge: function (p, n, out) { return p + ' made ' + n + ' in a row. ' + isOut(out); },

    eqNone: 'No moves yet',
    eqFirst: function (who, d) { return who + ' started with ' + d; },

    gStartNoMines: function (total) { return total + ' players, no mines this game. Pick any number to start. The next player multiplies by it and claims the tile with the answer.'; },
    gAfterFirstNoMines: function (d) { return 'Multiply by the first number, ' + d + '. The tile with the answer is yours.'; },
    gStart: function (total) { return total + ' players, so ' + (total === 2 ? '1 mine goes' : (total - 1) + ' mines go') + ' down first. Pick a number. Multiply it by the next player\'s number, and the tile with the answer becomes a mine.'; },
    gPick: 'Gold tiles are the ones you can reach this turn. Tap once to preview: dashed blue tiles are the next player\'s options. Tap the same number again to play it, or tap an empty spot to cancel. Use the keypad or keys 1 to 9.',
    gOver: 'Game over. "Replay board" starts over on the same board. "New game" gives you a new board and mode.',
    gLatent: function (w) { return 'With one player gone, a line needs one more tile. ' + w + ' had one too many before, and now it is exact.'; },
    gAfterFirst: function (d) { return 'Multiply by the first number, ' + d + '. The tile with the answer becomes a mine.'; },
    gMoreMines: function (prod, left, d) { return prod + ' is now a mine. ' + left + ' more to place. Keep going from ' + d + '.'; },
    gMinesDone: function (d) { return 'The mines are set, so it\'s time to claim tiles. Multiply by the last number, ' + d + ', and stay off the mines.'; },
    gBoom: function (out, count, need) { return isOut(out) + ', so those tiles open up again. ' + count + ' players are left, and a line now takes exactly ' + need + ' in a row.'; },
    gStole: function (p, from, prod) { return p + ' took ' + prod + ' from ' + (isYou(from) ? 'you' : from === 'Computer' ? 'the computer' : from) + '.'; },
    gReturned: function (p, prod) { return p + ' went back to ' + their(p) + ' own tile, ' + prod + '.'; },
    gLast: function (prev, d, prod) { return prev + ' was played, then ' + d + '. That makes ' + prod + '.'; },
    gBridge: function (out, p, n, count, need) { return out + '\'s number let ' + p + ' make ' + n + ' in a row, so ' + out + ' is out. ' + count + ' players are left, and a line now takes exactly ' + need + ' in a row.'; },
    gBombHint: function (d, who) { return 'Every move from ' + d + ' lands on a mine, and no open tile is in reach. ' + (isYou(who) ? 'You have' : who + ' has') + ' to hit one and drop out.'; },
    gStealHint: function (d, who) { return 'There is nothing open to reach from ' + d + ', and no mines either. ' + who + ' can steal a tile or go back to one of ' + their(who) + ' own, just not the one that was just taken.'; },
    gNeed: function (count, need) { return 'With ' + count + ' players, get exactly ' + need + ' in a row, in any direction, to knock out the player before you.'; },

    blocksLabel: 'Choose an area to hear',
    ruleTag: 'Rule: ',
    vPage: function (i, n) { return 'Rules, page ' + i + ' of ' + n; },
    gameOver: 'Game over',
    vTimes: ' times ',
    vEquals: ' equals ',
    vRulesEnd: 'That is the end of the rules. Choose “Play” or “Close” to leave.',
    vComma: ', ',
    vSep: '. ',
    vSep2: '. ',
    pos: function (r, c) { return 'row ' + r + ', column ' + c; },
    vCell: function (pos, value) { return value + ' at ' + pos; },
    vBoardHead: 'The board has six rows and six columns.',
    vOwn: function (who, n, list) { return n ? who + (isYou(who) ? ' hold ' : ' holds ') + n + (n === 1 ? ' tile: ' : ' tiles: ') + list + '.' : who + (isYou(who) ? ' hold' : ' holds') + ' no tiles yet.'; },
    vMines: function (n, list) { return (n === 1 ? 'One mine: ' : n + ' mines: ') + list + '.'; },
    vPicks: function (list) { return 'Tiles you can play now: ' + list + '.'; },
    vDigits: function (last) { return last ? 'The last number played was ' + last + '. ' : ''; },
    vDigitOpt: function (d, product, pos) { return d + (product ? ' makes ' + product : '') + (pos ? ', ' + pos : ''); },
    vDigitList: function (list) { return list ? 'Numbers you can press: ' + list + '.' : 'There is no number to press right now.'; },
    vAgain: 'Press the same number twice to play it.',
    vWait: 'You cannot play a number right now.',
    vActions: function (list) { return 'Available buttons: ' + list + '.'; },
    vMove: function (who, d, pos) { return who + ' played ' + d + (pos ? ', landing on ' + pos : '') + '.'; },
    vPreview: function (d, product, pos) { return d + (product ? ' makes ' + product : '') + (pos ? ', ' + pos : '') + '. Press again to confirm.'; },
    digitLast: function (d, who) { return d + ', just played by ' + who; },
    seatAria: function (label, alive) { return 'Player ' + label + (alive ? '' : ' (out)') + ', tap to change color'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? ', mine' : state === 'owned' ? ', owned by ' + owner : ', open') + (canPick ? ', in reach' : '');
    },
    deck: function (who) { return 'Next up: ' + who; },
    undo: 'Undo',
    tuneBanner: function (on, left, below) { return !on ? 'Before you start, tap Adjust ' + (below ? 'below the board ' : '') + 'to swap tiles' : left >= 3 ? 'Tap any two tiles to swap them. You get three swaps. Tap Done at any time' : left === 1 ? '1 swap left' : left + ' swaps left'; },
    tuneDone: 'Done',
    tuneStart: 'Start',
    tuneHint: ['Tap 1–9', 'to begin'],
    stats: function (s) { return !s.total ? 'No games played yet' : 'Games played: ' + s.total + (s.win + s.lose ? ' · vs computer: ' + s.win + ' won, ' + s.lose + ' lost' : ''); },
    confirmNew: ['Start a new game?', 'This game is not finished. It will not be kept once you go back to the menu.', 'New game', 'Keep playing'],
    confirmSame: ['Give up this unfinished game?', '', 'Yes', 'Cancel', ['Same board, start over right away'], ['Back to the game; Undo steps back move by move']],
    confirmReset: ['Reset your game record?', 'Games played, wins, losses and your winning streak will all be cleared. This cannot be undone.', 'Reset', 'Cancel'],
    certTitle: 'Victory Card',
    certVsPc: function (level) { return 'Beat the computer on ' + level; },
    certMulti: function (name, n) { return name + ' won a ' + n + '-player game'; },
    certMoves: ['in ', ' moves'],
    certNth: function (n) { return 'Game no. ' + n; },
    certStreak: function (n) { return n + ' wins in a row'; },
    certHint: 'This browser cannot share images directly. Tap Save image, then send it yourself.',
    certSaved: 'The image was saved to your downloads.',
    orderNow: function (you) { return (you ? 'You go first. Tap a number to begin.' : 'The computer goes first. Tap Start when you are ready.'); },
    tuneWaitPc: 'The computer goes first this game. Tap Start when you are ready.',
    swapCellAria: function (value, picked) { return value + (picked ? ', selected, press again to cancel' : ', can be swapped'); },
    swapGuide: ['The board is shuffled at random every game, and you and the computer play on the same one.', 'Tap any two tiles to swap them, or tap the same tile twice to cancel. You get up to three swaps. The third one ends it automatically, or tap Done at any time.'],
    undoBack: 'Undo one move',
    undoWith: function (who, prod) { return 'Undo ' + prod; },

    stepCount: function (i, n) { return 'Rules  ' + i + ' / ' + n; },
    next: 'Next',
    startPlay: 'Play',
    skip: 'Skip',

    /* 剛進畫面的邊玩邊學：小棋盤上實際點一次 */
    tour: {
      count: function (i, n) { return 'Learn by playing　' + i + ' / ' + n; },
      steps: [
        { title: 'Read the board', ask: 'Every number here is a times-table answer. Where is 3 × 7? Tap that tile.', done: 'That is it, 21. You claim tiles by multiplying your way to them.' },
        { title: 'Adjust the board', ask: 'Want useful tiles closer together? Tap 21, then 18, to swap them.', mid: '21 is selected. Now tap 18.', done: 'Swapped. Tap Adjust before a game starts to do this, up to three times.' },
        { title: 'Make a move', ask: 'The computer just played 3, and you multiply from there. Which number gets you 24?', done: '3 × 8 = 24, so this tile is yours. Now the computer has to multiply your 8.' },
        { title: 'Get five in a row', ask: 'Claim 42 and you have exactly five in a row. The computer just played 6. Which number do you need?', done: 'Five in a row. You win! The black tile is a mine: hit it and you are out. Ready to play?' }
      ],
      again: function (d) { return 'The first tap is a preview. Tap ' + d + ' again to play it.'; },
      miss: function (v) { return 'That one is ' + v + '. Keep looking.'; },
      wrong: function (a, d, want) { return a + ' × ' + d + ' = ' + (a * d) + ', not ' + want + '. Try again.'; },
      full: 'Full rules'
    },
    close: 'Close',

    steps: [
      {
        title: 'How it works',
        lines: [
          'Claim tiles by chaining multiplication facts, then line them up.',
          'The board has 36 tiles, one for every answer in the times tables.',
          'Be the first to make an exact line, or the last player standing, and you win.'
        ],
        example: 'An exact line is 5 in a row for 2 players, 4 for 3 players and 3 for 4 players. Any direction counts. One tile too many does not.'
      },
      {
        title: 'Step 1: Place the mines',
        lines: [
          'The first player picks a number. Nothing happens on the board yet.',
          'The next player picks a number too. Multiply the two, and the tile with the answer becomes a black mine.',
          'You place 1 mine with 2 players, 2 with 3 players and 3 with 4 players.',
          'Don\'t want mines? Turn them off in Settings, and the second player claims a tile right away.'
        ],
        example: 'Example: A picks 9 and B picks 5. 9 × 5 = 45, so 45 becomes a mine.'
      },
      {
        title: 'Step 2: Keep the chain going',
        lines: [
          'From here on, you always multiply by the number the last player picked. Their icon sits on that number.',
          'The tile with the answer turns your color. It\'s yours now.',
          'Gold tiles are the ones you can reach this turn. Work out the answer, then tap the number on the keypad.',
          'Your first tap is just a preview. Dashed blue tiles show what the next player could reach. Tap the same number again to play it, or tap an empty spot to cancel.',
          'Every move pops up as a big equation, like 3 × 7 = 21. Say it out loud and it sticks faster.'
        ],
        example: 'Example: B just picked 5. A picks 8, and 5 × 8 = 40, so A gets 40. Then B picks 3, and 8 × 3 = 24, so B gets 24.'
      },
      {
        title: 'Step 3: Make a line',
        lines: [
          'When you make an exact line, the player before you is out, because their number set you up. Their tiles open up again.',
          'With one player fewer, a line takes one more tile.',
          'The last player standing wins. With 2 players, the first to get exactly 5 in a row wins.'
        ],
        example: 'Example: with 4 players, someone gets 3 in a row. The player before them is out. Now 3 players are left, and it takes 4 in a row.'
      },
      {
        title: 'Stuck with the black egg',
        lines: [
          'Sometimes every number you could pick lands on a mine, and no open tile is in reach. We call that getting stuck with the black egg.',
          'You can\'t pass, and you can\'t steal a tile instead. You have to hit the mine, and you\'re out.',
          'Your tiles open up again. If two or more players are left, the game goes on and a line takes one more tile.',
          'If only one player is left, that player wins.'
        ],
        example: 'Example: the last number is 1. Tiles 1 to 8 are taken and 9 is a mine. Your only move is 9, so you\'re out.'
      },
      {
        title: 'No open tiles? Steal one',
        lines: [
          'If you can\'t reach an open tile or a mine, you can steal another player\'s tile or go back to one of your own.',
          'You can\'t take the tile that was just claimed.',
          'If a steal completes an exact line, it counts.'
        ],
        example: 'The message at the top tells you when you can steal, and the gold tiles show you where.'
      },
      {
        title: 'Handy controls',
        lines: [
          'Undo takes back one move. Against the computer, it goes back to your own last move.',
          '"Replay board" starts over on the same board. "New game" gives you a new board and mode. Against the computer, "Swap turn order" changes who goes first before the first move; the board stays the same.',
          'Tap a player to change their color. Mines, computer player, theme, sound, music and language are all in Settings. Rules opens this guide again.',
          'You can\'t tap tiles on the board by default, so you get to practice the multiplication. To allow it, turn on "Tap tiles on the board" in Settings.'
        ],
        example: 'On a keyboard, press a number twice to play it. Enter confirms and Esc cancels.'
      }
    ]
  };

  /* 日文也不是逐句翻，是照日本玩家習慣的講法寫的：連線叫「目」，悔棋叫「待った」 */
  var ja = {
    htmlLang: 'ja',
    title: '九九しりとり五目並べ',
    statics: {
      'btn-settings': '設定',
      'btn-settings-close': '完了',
      'settings-note': '地雷の設定は次の対局から、それ以外はすぐに反映されます。',
      'theme-title': '画面',
      'theme-dark': 'ダーク',
      'theme-light': 'ライト',
      'sound-title': '効果音',
      'music-title': 'BGM',
      'music-bamboo': '竹林',
      'music-theme': '画面連動',
      'on': 'オン',
      'off': 'オフ',
      'btn-palette-default': '色を元に戻す',
      'btn-palette-close': '閉じる',
      'menu-title': '遊び方を選ぶ',
      'mode-pc': 'コンピュータと対戦',
      'turn-first': '先手',
      'turn-second': '後手',
      'btn-order': '先後を入れ替える',
      'mode-2': '2人で遊ぶ',
      'mode-3': '3人で遊ぶ',
      'mode-4': '4人で遊ぶ',
      'mines-title': '地雷',
      'mines-on': 'あり',
      'mines-off': 'なし',
      'level-title': 'コンピュータ',
      'level-easy': '見習い',
      'level-normal': '腕利き',
      'level-master': '名手',
      'level-hard': '達人',
      'level-marshal': '隠者',
      'btn-rule': 'ルール',
      'lang-title': '言語',
      'btn-privacy': 'プライバシー',
      'boardtap-title': '盤面のマスを直接タップ',
      'set-game': 'ゲーム設定',
      'set-ui': '表示・音声の設定',
      'cb-title': '色覚サポート配色',
      'voice-title': '音声サポート（選んだエリアを読み上げ）',
      'voice-none': 'この端末には日本語のオフライン音声がないため、「ゲームが読む」は音が出ません。システムの音声設定で追加するか、「端末の読み上げ」を選んでください。',
      'voice-reader': '端末の読み上げ',
      'voice-speak': 'ゲームが読む',
      'blk-board': '盤面',
      'blk-digits': '数字',
      'blk-status': '状況',
      'blk-actions': '操作',
      'palette-cb': '色覚サポート配色がオンのあいだは、見分けやすい決まった配色を使い、プレイヤーごとに記号と模様も付きます。自分で色を選ぶには、先に「設定」でオフにしてください。',
      'intro-skip': 'スキップ',
      'btn-same': 'もう一度',
      'btn-tune': '入れ替え',
      'btn-guide': 'ガイド',
      'guide-title': '対局ガイド',
      'guide-close': '閉じる',
      'guide-tip': '対局中はいつでも、プレイヤーのアイコンをタップして色を変えられます。',
      'btn-new': '新しい対局',
      'btn-cert': '勝利の証',
      'btn-stats-reset': 'リセット',
      'cert-save': '画像を保存',
      'cert-share': '共有',
      'btn-prev': '戻る',
      'foot': 'オフラインで動き、データは集めません。色や設定、対局の記録はこのブラウザにだけ保存されます。'
    },
    hint: 'プレイヤーの駒をタップすると色を変えられます',
    menuNow: function (mines, level) { return '現在：地雷' + mines + '、コンピュータは「' + level + '」。「設定」で変更できます'; },
    nameSets: {
      2: ['山海', '竜虎', '陰陽', '日月'],
      3: ['松竹梅', '雪月花', '甲乙丙', '真善美'],
      4: ['春夏秋冬', '東西南北', '花鳥風月']
    },
    you: '私',
    pc: '💻',
    pcSay: 'コンピュータ',
    tag: function (kind, label) { return kind === 'you' ? 'あなた' : kind === 'pc' ? 'コンピュータ' : '【' + label + '】'; },

    paletteTitle: function (who) { return who + 'の色を選ぶ'; },
    paletteTaken: function (who) { return ' ' + who; },
    paletteNames: ['ミストブルー', 'スレートブルー', 'レイクグリーン', 'セージグリーン', 'モスグリーン', 'マスタード', 'テラコッタ', 'ココアブラウン', 'ドライローズ', 'ワインレッド', 'プラム', '藤色'],

    relay: function (who) { return who + 'が出したのは'; },
    pcThinking: 'コンピュータが考えています',
    bannerFirst: function (who, mines) { return who + 'の番です。数字キーを押して' + (mines ? '地雷を置きましょう' : 'しりとりを始めましょう'); },
    bannerPreview: function (who, d, prod) { return who + '：もう一度 ' + d + ' を押すと' + (prod ? ' ' + prod + ' に置きます' : '、この数字で始めます') + '。青い点線は次の人が選べるマスです'; },
    bannerBomb: function (who) { return who + 'は「黒たまご」。地雷を踏んで脱落です'; },
    bannerSteal: function (who) { return who + 'はマスを奪うか、自分のマスに戻れます（取られたばかりのマスは除く）'; },
    bannerPlay: function (who, d, mines) { return who + 'の番です。前の人の ' + d + ' に掛ける数字を選んで' + (mines ? '地雷を置きましょう' : 'マスを取りましょう'); },

    winLatent: function (w, n) { return w + 'の勝ちです。人数が減って、ちょうど ' + n + ' 目並びになりました'; },
    winMine: function (out, w) { return out + 'が地雷を踏んで脱落。' + w + 'の勝ちです'; },
    winLine: function (w, n) { return w + 'が ' + n + ' 目並べて勝ちました'; },
    outMine: function (out) { return out + 'が地雷を踏んで脱落しました'; },
    outBridge: function (p, n, out) { return p + 'が ' + n + ' 目並べ、' + out + 'が脱落しました'; },

    eqNone: 'まだ誰も打っていません',
    eqFirst: function (who, d) { return who + 'が最初に ' + d + ' を出しました'; },

    gStartNoMines: function (total) { return total + ' 人で対局、今回は地雷なしです。数字キーから好きな数字を選んで始めましょう。次の人がその数字に掛け算をして、答えのマスを取ります。'; },
    gAfterFirstNoMines: function (d) { return '最初の数字【' + d + '】に掛ける数字を選びましょう。答えのマスがあなたのものになります。'; },
    gStart: function (total) { return total + ' 人で対局するので、先に黒い地雷を ' + (total - 1) + ' 個置きます。数字キーから数字を選びましょう。その数字と次の人の数字を掛けた答えのマスが、黒い地雷になります。'; },
    gPick: '金色の枠のマスが、この手で選べる場所です。1回目のタップは下見で、青い点線が次の人の選べるマスを示します。同じ数字をもう一度押すと確定、何もないところをタップすると取り消しです。キーボードの 1〜9 も使えます。',
    gOver: '対局終了です。「もう一度」で同じ盤面をやり直すか、「新しい対局」で盤面と遊び方を変えられます。',
    gLatent: function (w) { return '脱落者が出ると、必要な並びが 1 目増えます。' + w + 'は並べすぎていた列が、ちょうどの長さになりました。'; },
    gAfterFirst: function (d) { return '最初の数字【' + d + '】に掛ける数字を選びましょう。答えのマスが黒い地雷になります。'; },
    gMoreMines: function (prod, left, d) { return '【' + prod + '】が地雷になりました。あと ' + left + ' 個です。【' + d + '】から続けて掛けましょう。'; },
    gMinesDone: function (d) { return '地雷を置き終わりました。ここからはマスの取り合いです。前の人の【' + d + '】に掛ける数字を選びましょう。地雷になる数字は選べません。'; },
    gBoom: function (out, count, need) { return out + 'が地雷を踏んで脱落し、取っていたマスは空きに戻りました。残り ' + count + ' 人、ここからはちょうど ' + need + ' 目並べます。'; },
    gStole: function (p, from, prod) { return p + 'が' + from + 'のマス【' + prod + '】を奪いました。'; },
    gReturned: function (p, prod) { return p + 'が自分のマス【' + prod + '】に戻りました。'; },
    gLast: function (prev, d, prod) { return '前の数字は【' + prev + '】、続いて【' + d + '】。答えは【' + prod + '】です。'; },
    gBridge: function (out, p, n, count, need) { return out + 'の数字で' + p + 'が ' + n + ' 目並べたため、' + out + 'は脱落です。残り ' + count + ' 人、ここからはちょうど ' + need + ' 目並べます。'; },
    gBombHint: function (d, who) { return '【' + d + '】に何を掛けても空きマスには届かず、地雷にしかなりません。これが「黒たまご」です。' + who + 'は地雷の数字を押して脱落します。'; },
    gStealHint: function (d, who) { return '【' + d + '】に何を掛けても、空きマスにも地雷にも届きません。' + who + 'はほかの人のマスを奪うか、自分のマスに戻れます。取られたばかりのマスは奪えません。'; },
    gNeed: function (count, need) { return count + ' 人のときは、縦・横・斜めのどれかでちょうど ' + need + ' 目並べると、その手のきっかけを作った前の人を脱落させられます。'; },

    blocksLabel: '読み上げるエリアを選ぶ',
    ruleTag: 'ルール：',
    vPage: function (i, n) { return 'ルール説明、' + n + ' ページ中 ' + i + ' ページ目'; },
    gameOver: 'ゲーム終了',
    vTimes: 'かける',
    vEquals: 'は',
    vRulesEnd: 'ルールは以上です。「遊ぶ」か「閉じる」で閉じます。',
    vComma: '、',
    vSep: '。',
    vSep2: '。',
    pos: function (r, c) { return r + '行' + c + '列'; },
    vCell: function (pos, value) { return pos + 'の' + value; },
    vBoardHead: '盤面は6行6列です。',
    vOwn: function (who, n, list) { return n ? who + 'の陣地は' + n + 'マス。' + list + '。' : who + 'の陣地はまだありません。'; },
    vMines: function (n, list) { return '地雷は' + n + 'マス。' + list + '。'; },
    vPicks: function (list) { return 'いま置けるマスは、' + list + '。'; },
    vDigits: function (last) { return last ? '直前の数字は' + last + 'です。' : ''; },
    vDigitOpt: function (d, product, pos) { return d + (product ? 'で' + product : '') + (pos ? '、' + pos : ''); },
    vDigitList: function (list) { return list ? '押せる数字は、' + list + '。' : 'いま押せる数字はありません。'; },
    vAgain: '同じ数字を2回押すと確定します。',
    vWait: 'いまは数字を出せません。',
    vActions: function (list) { return '使えるボタンは、' + list + '。'; },
    vMove: function (who, d, pos) { return who + 'が' + d + 'を出しました' + (pos ? '。場所は' + pos : '') + '。'; },
    vPreview: function (d, product, pos) { return d + (product ? 'で' + product : '') + (pos ? '、' + pos : '') + '。もう一度押すと確定します。'; },
    digitLast: function (d, who) { return d + '、' + who + 'が直前に出した数字'; },
    seatAria: function (label, alive) { return 'プレイヤー' + label + (alive ? '' : '（脱落）') + '、タップで色を変更'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? '、地雷' : state === 'owned' ? '、' + owner + 'のマス' : '、空き') + (canPick ? '、選べます' : '');
    },
    deck: function (who) { return '次は' + who + 'の番です'; },
    undo: '待った',
    tuneBanner: function (on, left, below) { return !on ? (below ? '始める前に、盤の下の【入れ替え】でマスを交換できます' : '始める前に【入れ替え】でマスを交換できます') : left >= 3 ? '好きな2マスをタップして入れ替えます。3回までできます。［完了］でいつでも終了' : '入れ替えはあと ' + left + ' 回'; },
    tuneDone: '完了',
    tuneStart: '対局開始',
    tuneHint: ['1~9を押して', '対局開始'],
    stats: function (s) { return !s.total ? 'まだ対局の記録はありません' : '対局 ' + s.total + ' 回' + (s.win + s.lose ? '、コンピュータ戦 ' + s.win + ' 勝 ' + s.lose + ' 敗' : ''); },
    confirmNew: ['新しい対局を始めますか？', 'この対局はまだ終わっていません。メニューに戻ると残りません。', '新しい対局', '続ける'],
    confirmSame: ['途中の対局をやめますか？', '', '確定', 'キャンセル', ['同じ盤面で最初からやり直す'], ['対局に戻る。【待った】で一手ずつ戻せます']],
    confirmReset: ['対局の記録をリセットしますか？', '対局数、勝敗、連勝がすべて消えます。元には戻せません。', 'リセット', 'キャンセル'],
    certTitle: '勝利の証',
    certVsPc: function (level) { return 'コンピュータ「' + level + '」に勝利'; },
    certMulti: function (name, n) { return name + ' が ' + n + ' 人対局で勝利'; },
    certMoves: ['全 ', ' 手'],
    certNth: function (n) { return '第 ' + n + ' 局'; },
    certStreak: function (n) { return n + ' 連勝'; },
    certHint: 'このブラウザでは画像を直接共有できません。【画像を保存】を押してから送ってください。',
    certSaved: '画像をダウンロードフォルダに保存しました。',
    orderNow: function (you) { return (you ? 'あなたが先手です。' : 'コンピュータが先手です。'); },
    tuneWaitPc: 'この対局はコンピュータが先手です。準備ができたら【対局開始】を押してください。',
    swapCellAria: function (value, picked) { return value + (picked ? '、選択中。もう一度押すと取り消し' : '、入れ替えできます'); },
    swapGuide: ['盤面の数字は毎回ランダムに並びます。あなたとコンピュータは同じ盤面を使います。', '好きな2マスをタップすると位置が入れ替わります。同じマスを2回タップすると取り消しです。入れ替えは3回まで。3回目が終わると自動で終了し、【完了】でいつでも終えられます。'],
    undoBack: '1手戻す',
    undoWith: function (who, prod) { return '待った（' + prod + '）'; },

    stepCount: function (i, n) { return 'ルール説明　' + i + ' / ' + n; },
    next: '次へ',
    startPlay: '遊ぶ',
    skip: 'スキップ',

    /* 剛進畫面的邊玩邊學：小棋盤上實際點一次 */
    tour: {
      count: function (i, n) { return '遊びながら覚える　' + i + ' / ' + n; },
      steps: [
        { title: '盤を見る', ask: '盤の数字は、どれも九九の答えです。3 × 7 はどこでしょう。そのマスをタップしてください。', done: '見つかりました。21 です。かけ算で、マスを自分の陣地にしていきます。' },
        { title: 'マスを入れ替える', ask: '使いやすいマスを近づけたいときは、21、18 の順にタップして入れ替えます。', mid: '21 を選びました。次は 18 をタップしてください。', done: '入れ替わりました。対局が始まる前に【入れ替え】を押すと、3回までできます。' },
        { title: '数字を出す', ask: 'コンピュータが 3 を出しました。その数字にかけ算します。24 を取るには、どの数字を押しますか。', done: '3 × 8 = 24。このマスはあなたの陣地です。次はコンピュータが、あなたの 8 にかけ算します。' },
        { title: '五つ並べる', ask: '42 を取れば、ちょうど五つ並びます。コンピュータは 6 を出しました。どの数字を押しますか。', done: '五つ並んで、あなたの勝ちです。黒いマスは地雷で、踏むと脱落します。準備ができたら始めましょう。' }
      ],
      again: function (d) { return '1回目はプレビューです。もう一度 ' + d + ' を押すと決まります。'; },
      miss: function (v) { return 'それは ' + v + ' です。もう一度探してみましょう。'; },
      wrong: function (a, d, want) { return a + ' × ' + d + ' = ' + (a * d) + ' で、' + want + ' ではありません。もう一度どうぞ。'; },
      full: 'ルール全文'
    },
    close: '閉じる',

    steps: [
      {
        title: 'どんなゲーム？',
        lines: [
          '九九のかけ算をしりとりのようにつないでマスを取り、一列に並べるゲームです。',
          '盤面には 36 個の数字のマスがあり、どれも九九の答えです。',
          '最初に「ちょうど」の数で並べた人、または最後まで残った人の勝ちです。'
        ],
        example: '2人なら 5 目、3人なら 4 目、4人なら 3 目をちょうど並べます。縦・横・斜めのどれでもかまいませんが、1 目でも多いと数えません。'
      },
      {
        title: 'ステップ1：地雷を置く',
        lines: [
          '最初の人が数字キーで数字を1つ選びます。盤面はまだ変わりません。',
          '次の人も数字を1つ選びます。2つの数字を掛けた答えのマスが、黒い地雷になります。',
          '地雷は2人なら 1 個、3人なら 2 個、4人なら 3 個です。',
          '右上の「設定」で地雷を「なし」にすると、最初の人が数字を出したあと、次の人からすぐにマスを取り始めます。'
        ],
        example: '例：Aさんが 9、Bさんが 5 を押すと、9 × 5 = 45。45 が地雷になります。'
      },
      {
        title: 'ステップ2：かけ算をつないでマスを取る',
        lines: [
          '地雷を置き終わったら、毎回、前の人が押した数字に掛け算をします。前の人のアイコンがその数字の上に乗っています。',
          '答えのマスがあなたの色に変わり、あなたのマスになります。',
          '金色の枠のマスが、この手で選べる場所です。それ以外のマスは薄く表示されます。答えを考えて、数字キーで選びましょう。',
          '1回目のタップは下見です。その手を打ったあと次の人が選べるマスを、青い点線で示します。同じ数字をもう一度押すと確定です。何もないところをタップすると取り消せます。',
          '数字を押すたびに、画面の左上に 3 × 7 = 21 のような大きな式が出ます。声に出して読むと覚えやすくなります。'
        ],
        example: '例：Bさんが 5 を押したあと、Aさんが 8 を押すと 5 × 8 = 40。40 はAさんのマスです。続いてBさんが 3 を押すと 8 × 3 = 24。24 はBさんのマスです。'
      },
      {
        title: 'ステップ3：並べて、前の人を脱落させる',
        lines: [
          'だれかがちょうどの数で並べると、その手のきっかけを作った前の人が脱落し、その人のマスはすべて空きに戻ります。',
          '人数が1人減ると、必要な並びが 1 目増えます。',
          '最後の1人になった人が勝ちです。2人のときは、先に 5 目並べた人がそのまま勝ちです。'
        ],
        example: '例：4人のとき、だれかが 3 目並べると前の人が脱落して3人になり、ここからは 4 目並べます。'
      },
      {
        title: '黒たまご：地雷を踏むしかない',
        lines: [
          '黒たまごとは黒い地雷のことです。前の人の数字に何を掛けても空きマスに届かず、地雷にしかならないとき、「黒たまご」になります。',
          'パスはできず、マスを奪うこともできません。地雷になる数字を押して、脱落します。',
          '脱落した人のマスは、すべて空きに戻ります。2人以上残っていれば対局は続き、必要な並びが 1 目増えます。',
          '残りが1人になったら、その人の勝ちです。'
        ],
        example: '例：前の人が 1 を押しました。1 から 8 はすべて取られていて、9 は地雷です。押せるのは 9 だけなので、黒たまごで脱落です。'
      },
      {
        title: '取れるマスがないとき：マスを奪う',
        lines: [
          '空きマスにも地雷にも届かないときは、ほかの人のマスを奪うか、自分のマスに戻ることができます。',
          '前の人が取ったばかりのマスは奪えません。',
          '奪ったマスでちょうど並べば、それも有効です。'
        ],
        example: 'このとき、画面の上に「マスを奪うか、自分のマスに戻れます」と表示され、金色の枠が奪えるマスを示します。'
      },
      {
        title: 'ボタンの使い方',
        lines: [
          '待った：1手戻します。コンピュータと対戦しているときは、自分の前の手まで戻ります。',
          'もう一度：同じ盤面でやり直します。新しい対局：盤面と遊び方を変えます。コンピュータ対戦では、最初の一手の前に「先後を入れ替える」を押すと先手が交代します。盤面はそのままです。',
          '丸いプレイヤーの駒をタップするとパレットが開き、色を変えられます。右上の「設定」では、地雷、コンピュータの強さ、ダークとライト、効果音、BGM、言語を変えられます。「ルール」でこの説明をもう一度見られます。',
          '盤面のマスは、かけ算の練習になるように、最初は直接タップできません。タップで選びたいときは「設定」でオンにできます。'
        ],
        example: 'キーボードの 1〜9 も使えます。同じ数字を2回押すと確定です。Enter で確定、Esc で下見を取り消します。'
      }
    ]
  };

  window.MG = window.MG || {};
  window.MG.TEXT = { zh: zh, en: en, ja: ja };
})();
