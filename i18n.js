/* 九九乘法接龍五子棋：中文、英文與日文的介面文字 */
(function () {
  'use strict';

  var zh = {
    htmlLang: 'zh-Hant',
    title: '九九乘法接龍五子棋',
    statics: {
      'btn-settings': '設定',
      'btn-settings-close': '完成',
      'settings-note': '地雷等重玩或下一局才生效。',
      'theme-title': '畫面',
      'theme-dark': '深色',
      'theme-light': '亮色',
      'sound-title': '音效',
      'music-title': '背景音樂',
      'music-random': '隨機播放',
      'music-mountain': '山',
      'music-village': '村',
      'music-bamboo': '竹',
      'music-rice': '禾',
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
      'rules-demo': '動畫版',
      'rules-text': '文字版',
      'lang-title': '語言',
      'btn-privacy': '隱私聲明',
      'boardtap-title': '允許直接點擊棋盤棋子',
      'set-game': '遊戲設定',
      'set-ui': '介面設定',
      'cb-title': '色盲色彩輔助',
      'voice-title': '語音輔助（指定區塊朗讀）',
      'voice-none': '這台裝置沒有中文的離線語音，「遊戲朗讀」不會出聲。可到系統的語音設定加裝，或改用「手機朗讀」。',
      'voice-reader': '手機朗讀',
      'voice-speak': '遊戲朗讀',
      'blk-board': '棋盤\n(三十六天罡)',
      'blk-digits': '數字格1~9\n(地久)',
      'blk-status': '戰況',
      'blk-actions': '操作',
      'palette-cb': '色盲色彩輔助開啟時，使用固定的高辨識配色，每位玩家另有記號和底紋。要自己選顏色，請先到「設定」關閉。',
      'intro-skip': '略過',
      'btn-same': '重玩此局',
      'btn-tune': '微調\n棋子佈局',
      'btn-tune-done': '完成微調',
      'btn-start': '開始對局',
      'btn-close': '關閉',
      'btn-new': '開創新局',
      'btn-menu': '回選單',
      'btn-cert': '戰勝證明',
      'btn-stats-reset': '重新設定',
      'cert-save': '儲存圖片',
      'cert-share': '分享',
      'btn-prev': '上一步',
      'foot': '遊戲載入後不用連網，也不蒐集資料。設定和對局記錄只存在這台裝置的瀏覽器裡。'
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
    tag: function (kind, label) { return '【' + label + '】'; },
    /* 朗讀時，名字前面都加上「玩家」 */
    sayPlayer: '玩家',

    paletteTitle: function (who) { return who + '選木漆顏色'; },
    paletteTaken: function (who) { return ' ' + who; },
    paletteNames: ['霧藍', '石板藍', '湖水綠', '鼠尾草綠', '苔綠', '芥末黃', '陶土橘', '可可棕', '乾燥玫瑰', '酒紅', '梅紫', '藤紫'],

    relay: function (who) { return '上家' + who + '出了'; },
    pcThinking: '【💻】想一下',
    bannerFirst: function (who, mines) { return who + (mines ? '請按數字格 1~9 開始設地雷' : '請按數字格 1~9 開始接龍'); },
    bannerPreview: function (who, d, prod) { return who + (prod ? '再按一次 ' + d + ' 就下在 ' + prod : '再按一次 ' + d + ' 確定起頭') + '。藍色虛線是下一位可以選的位置'; },
    bannerBomb: function (who) { return who + '要抱蛋了🥚準備爆彈吧！💥'; },
    bannerSteal: function (who) { return who + '可搶地或回自己的地（剛佔的地除外）'; },
    bannerPlay: function (who, d, mines) { return who + '請選一個數字與上家選的 ' + d + ' 相乘' + (mines ? '設地雷' : '佔土地'); },

    andMark: '和',
    winLatent: function (w, n) { return '贏家出現了：' + w + '人數減少後剛好 ' + n + ' 子連線'; },
    winMine: function (out, w) { return out + '踩到地雷出局，贏家是' + w; },
    winLine: function (w, n) { return '贏家出現了：' + w + '完成 ' + n + ' 子連線'; },
    outMine: function (out) { return out + '踩到地雷出局了'; },
    outBridge: function (p, n, out) { return p + n + ' 子連線，' + out + '出局'; },

    eqNone: '還沒有人出手',
    eqFirst: function (who, d) { return who + '先按了 ' + d; },


    /* 提示框下緣的戰況詞：只放當下判斷用得到的，名稱和「規則」的標題一致 */
    terms: {
      mines: function (left, first) { return (first ? '要設' : '還要設') + ['', '一', '兩', '三'][left] + '處地雷'; },
      claim: '佔地接龍',
      bomb: '抱蛋',
      steal: '搶地',
      bridge: '過河拆橋',
      win: function (n) { return '剛好連' + ['', '', '二', '三', '四', '五'][n] + '子者勝'; },
      need: function (n) { return '目標→剛好' + ['', '', '二', '三', '四', '五'][n] + '子連線'; }
    },

    /* 語音輔助：座標、各區塊的摘要和每一手的播報 */
    blocksLabel: '選擇要朗讀的區塊',
    vPage: function (i, n) { return '規則說明，第 ' + i + ' 頁，共 ' + n + ' 頁'; },
    gameOver: '遊戲結束',
    /* 隱私聲明：標題和每一段；用到新的授權素材時要加進來 */
    privacy: [
      ['不蒐集資料', [
        '遊戲不用註冊，也不蒐集姓名、電子郵件、位置或任何個人資料。沒有廣告、沒有付費項目，也沒有統計或追蹤工具，小朋友可以放心玩。'
      ]],
      ['存在裝置裡的東西', [
        '為了下次打開時維持原樣，這些會存在你的裝置裡：棋子顏色、深淺色、語言、音效、背景音樂、地雷和電腦對手等玩法設定、輔助功能、規則看動畫版或文字版，還有對局次數、勝敗和連勝。',
        '網頁版存在瀏覽器，App 版存在 App 裡，都不會傳出去。'
      ]],
      ['怎麼刪除', [
        '對局記錄在首頁按【重新設定】就能歸零。要全部刪除，網頁版請清除瀏覽器裡這個網站的資料，App 版請清除 App 的資料或解除安裝。'
      ]],
      ['網路連線', [
        '遊戲載入後不需要網路。App 版沒有連網功能，也不要求任何手機權限。',
        '網頁版放在 GitHub Pages。打開網頁時，GitHub 會收到一般的連線資訊，例如 IP 位址，由 GitHub 依它的隱私政策處理，遊戲本身看不到，也不會保存。'
      ]],
      ['朗讀和分享', [
        '【遊戲朗讀】只用裝置裡的離線語音，文字不會送到網路上。【手機朗讀】由手機本身的螢幕朗讀功能負責。',
        '戰勝證明的圖片在你的裝置上產生，只有你按下分享或儲存，才會交給你選的 App 或存進裝置。'
      ]],
      ['使用的授權素材', [
        '箏和豎琴的錄音（音樂「山」）：Versilian Community Sample Library，Versilian Studios LLC，CC0 1.0 公有領域。github.com/sgossner/VCSL',
        '標題字「九五龍棋」：以 Noto Serif TC（思源宋體）改刻成圖形，SIL Open Font License 1.1。github.com/notofonts/noto-cjk',
        '其他文字用的是裝置內建的字型，遊戲沒有附上字型檔。'
      ]],
      ['自己製作的部分', [
        '標誌、黑檀木紋、棋子、動畫、音效，以及音樂「村」「竹」「禾」和「山」的曲子，都是為這個遊戲製作的，沒有使用其他外部套件。'
      ]],
      ['版本資訊', [
        '版本：1.23',
        '作者：阿里爸爸, BambooGo (Ting-Li (Delia), Lin)*'
      ]],
      ['更新日期', [
        '2027 年 1 月 2 日'
      ]]
    ],

    vEnter: '再按一次進入',
    vMinus: '減',
    vTimes: '成',
    vEquals: '等於',
    vRulesEnd: '規則唸完了，按【開始玩】或【關閉】就能關掉。',
    vComma: '，',
    vSep: '。',
    vSep2: '。',
    pos: function (r, c) { return '第 ' + r + ' 列第 ' + c + ' 欄'; },
    vCell: function (pos, value) { return pos + '的 ' + value; },
    vBoardHead: '棋盤，三十六天罡，六列六欄。',
    vOwn: function (who, n, list) { return n ? who + '佔 ' + n + ' 格：' + list + '。' : who + '還沒有佔地。'; },
    vMines: function (n, list) { return '地雷 ' + n + ' 格：' + list + '。'; },
    vPicks: function (list) { return '現在可以下的位置：' + list + '。'; },
    vDigitsHead: '數字格，地久。',
    vDigits: function (last) { return last ? '上家出的是 ' + last + '。' : ''; },
    vDigitOpt: function (d, product, pos) { return d + (product ? '，得 ' + product : '') + (pos ? '，在' + pos : ''); },
    vDigitList: function (list) { return list ? '可以按的數字：' + list + '。' : '現在沒有可以按的數字。'; },
    vOnMine: '，那裡是地雷',
    vOnOwn: '，是自己的地',
    vOnOther: function (who) { return '，可搶' + who + '的地'; },
    vUndone: '已經悔棋',
    vSwapped: function (a, b) { return a + ' 和 ' + b + ' 換好了'; },
    vAgain: '同一個數字按兩次才會下子。',
    vWait: '現在不能出數字。',
    vActions: function (list) { return '可以用的按鈕：' + list + '。'; },
    vMove: function (who, d, pos) { return who + '出 ' + d + (pos ? '，落在' + pos : '') + '。'; },
    vPreview: function (d, product, pos) { return d + (product ? '，得 ' + product : '') + (pos ? '，在' + pos : '') + '。再按一次確定。'; },
    digitLast: function (d, who) { return d + '，上家玩家' + who + '剛出的數字'; },
    seatAria: function (label, alive) { return '玩家' + label + (alive ? '' : '（出局）') + '，點一下換顏色'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? '，地雷' : state === 'owned' ? '，玩家' + owner + '的地' : '，空格') + (canPick ? '，可以選' : '');
    },
    deck: function (who) { return '下一位' + who + '請準備'; },
    undo: '悔棋',
    /* 開局前的提示，you 是玩家先下。\u200b 是可以換行的地方，\u2060 是不能換行的地方，讓橫幅照詞組斷行 */
    openBanner: function (you) { return you ? '【我】先下，\u200b請按數字格\u00a01~9 開局' : '【💻】先下，\u200b請按\u2060【開始對局】'; },
    tuneBanner: function (left) { return left >= 3 ? '任意點選兩子互換，有三次機會。隨時可按［完成微調］' : '互換機會剩 ' + left + ' 次'; },
    stats: function (s) { return !s.total ? '還沒有對局記錄' : '對局 ' + s.total + ' 局' + (s.win + s.lose ? '，與電腦 ' + s.win + ' 勝 ' + s.lose + ' 敗' : ''); },
    confirmNew: ['要中止進行中的棋局嗎？', '按「是」會換一個新棋盤，用同樣的玩法再來一局，這一局不會保留。', '是', '否'],
    confirmMenu: ['要中止進行中的棋局嗎？', '按「是」會回到選單，這一局不會保留。', '是', '否'],
    confirmSame: ['確定要放棄未完成的棋局嗎？', '', '確定', '取消', ['同一個棋盤，', '直接從頭開始'], ['回到棋局，可按', '【悔棋】一步步退回']],
    minesNow: function (on) { return on ? '這一局改為設地雷' : '這一局改為不設地雷'; },
    confirmMines: function (on, mid) { return ['地雷改為「' + (on ? '設地雷' : '不設地雷') + '」', '要用同一個棋盤重玩嗎？' + (mid ? '按「是」，這一局不會保留。' : '') + '按「否」，等重玩或開創新局才生效。', '是', '否']; },
    confirmReset: ['要把對局記錄歸零嗎？', '對局次數、勝敗和連勝都會清掉，清掉之後無法復原。', '歸零', '取消'],
    certTitle: '戰勝證明',
    certVsPc: function (level) { return '戰勝電腦對手「' + level + '」'; },
    certMulti: function (name, n) { return name + ' 在 ' + n + ' 人對局中獲勝'; },
    certMoves: ['共下 ', ' 手'],
    certNth: function (n) { return '第 ' + n + ' 局'; },
    certStreak: function (n) { return '連勝 ' + n + ' 局'; },
    certHint: '這個瀏覽器不能直接分享圖片，請按【儲存圖片】，再自己傳給朋友。',
    certHintIos: '按【儲存圖片】，再選［儲存影像］，就會存進「照片」。',
    certSavedIos: '圖片在「檔案」App 的「下載項目」裡。找不到的話，請改用 Safari 打開這個網頁再存一次。',
    certSaved: '圖片已經存到下載的資料夾。',
    orderNow: function (you) { return '這一局' + (you ? '玩家我先下，按數字就開始。' : '玩家電腦先下，準備好了就按【開始對局】。'); },
    swapCellAria: function (value, picked) { return value + (picked ? '，已選取，再按一次取消' : '，可以交換'); },
    undoBack: '回到上一步',
    undoWith: function (who, prod) { return who + prod + ' 可悔棋'; },

    stepCount: function (i, n) { return i + ' / ' + n; },
    next: '下一步',
    startPlay: '開始玩',
    skip: '跳過',

    /* 剛進畫面的邊玩邊學：小棋盤上實際點一次 */
    tour: {
      count: function (i, n) { return '邊玩邊學　' + i + ' / ' + n; },
      steps: [
        { title: '看棋盤', ask: '棋盤上的數字，都是九九乘法的答案。3 × 7 在哪裡？點一下那顆棋子。', done: '找到了，就是 21。下棋就是用乘法把棋子變成你的地。' },
        { title: '微調位置', ask: '想讓好用的棋子靠近一點？先點 21，再點 18，讓它們互換。', mid: '選好 21 了，再點 18。', done: '換好了。對局開始前按【微調棋子佈局】就能這樣換，最多三次。' },
        { title: '下一手', ask: '電腦剛出了 3，你要接著乘。想佔 24，該按幾？', done: '3 × 8 = 24，這顆是你的了。換電腦接著你的 8 來乘。' },
        { title: '連成五子', ask: '再佔到 42 就剛好五子連線。電腦剛出了 6，該按幾？', done: '五子連線，你贏了。黑色的是地雷，踩到就出局。準備好就開始玩吧。' }
      ],
      again: function (d) { return '第一下是預覽，再按一次 ' + d + ' 才會下子。'; },
      miss: function (v) { return '這顆是 ' + v + '，再找找看。'; },
      wrong: function (a, d, want) { return a + ' × ' + d + ' = ' + (a * d) + '，不是 ' + want + '，再試一次。'; },
      full: '完整規則'
    },
    close: '關閉',

    /* 規則的動畫版；每一幕的畫面在 demo.js，say 的順序要和那邊一樣 */
    demo: {
      navLabel: '規則目錄',
      nextRule: '下一條規則',
      names: ['甲', '乙', '丙', '丁'],
      words: { part: '截取棋盤以片面代全作說明', win: '甲獲勝', over: '多一子不算', outD: '丁出局', both: '乙、丙都獲勝', outA: '甲出局', steal: '可以搶地' },
      rules: [
        { nav: ['認識', '棋盤'], title: '認識棋盤', say: [
          '棋盤又叫三十六天罡（罡讀作剛），三十六格都是九九乘法的答案。',
          '下方的數字格 1~9 又叫地久，每一手都從這裡按。'
        ] },
        { nav: ['設地雷'], title: '設地雷', say: [
          '開局要先設地雷。二人玩設 1 枚，三人 2 枚，四人 3 枚。',
          '甲按 9 起頭，棋盤還不會變。',
          '下家乙按 5，45 變成黑色地雷。設完就開始佔地。'
        ] },
        { nav: ['接龍', '佔地'], title: '佔地接龍', say: [
          '乙剛按了 5，換甲接著乘。金框是甲能選的格子。',
          '甲想佔 15，先按一下 3 預覽。藍色虛線是下家能選的格子。',
          '同一個數字再按一次，15 就是甲的地。',
          '換乙接著甲的 3，按 8 佔到 24。跟著唸一遍算式更好記。'
        ] },
        { nav: ['剛好', '連線'], title: '剛好連線', say: [
          '7 減人數，就是要連幾子。二人玩要連 5 子，甲已經有 4 子。',
          '乙剛按 6，甲按 7 佔到 42，剛好連成 5 子。',
          '二人玩，先連線的人獲勝。',
          '三人玩連 4 子，四人玩連 3 子。橫、縱、斜都算。',
          '四人玩要剛好 3 子，這裡連了 4 子，多一子，所以不算。'
        ] },
        { nav: ['過河', '拆橋'], title: '過河拆橋', say: [
          '四人玩要剛好連 3 子。丁按 3，佔到 12。',
          '甲接著丁的 3，按 8 佔到 24，剛好連成 3 子。',
          '丁是甲的上家，所以丁出局，佔的地全部翻回空白。',
          '剩三人，接下來要剛好連 4 子。這樣玩下去，留到最後的人獲勝。'
        ] },
        { nav: ['當場', '獲勝'], title: '當場獲勝', say: [
          '四人玩要剛好連 3 子。乙連了 4 子，多一子，所以還不算。',
          '甲按 8 連成 3 子，上家丁出局。',
          '剩三人，改成要連 4 子。乙的 4 子變成剛好，當場獲勝。',
          '如果丙也連了 4 子，就和乙一起獲勝。要不要再分高下，由玩家自己決定。'
        ] },
        { nav: ['抱蛋'], title: '抱蛋(爆彈)、玩蛋了', say: [
          '丙剛按了 1，換甲接著乘。1 到 8 都有人佔了。',
          '只剩 9 可以按，而 9 是地雷，這就是抱蛋。不能跳過，也不能搶地。',
          '甲按下 9 就出局，佔的地全部翻回空白。',
          '剩乙和丙繼續玩，改成要連 5 子。'
        ] },
        { nav: ['搶地'], title: '搶地', say: [
          '丙剛按了 1，佔到 3，換甲接著乘。1 到 9 都有人佔了，也沒有地雷。',
          '這時可以搶別人的地，或回到自己的地。只有丙剛佔的 3 不能搶。',
          '甲按 5，把乙的 5 搶過來。搶到之後剛好連線，一樣算數。'
        ] }
      ]
    },

    steps: [
      {
        title: '這是什麼遊戲',
        lines: [
          '用九九乘法接龍來佔地的連線棋。',
          '棋盤又叫「三十六天罡」（罡讀作剛），三十六格都是九九乘法的乘積，每一局隨機排列。',
          '數字格 1~9 又叫「地久」，每一手都從這裡按。',
          '「地久」又稱「龍之九子」。每次按完「龍之九子」接龍（這叫「乘龍快續」），就會得到「乘積」，出現在三十六天罡棋盤上，這稱「飛龍在天」。',
          '先完成「剛好」的連線，或是留到最後一位的人獲勝。'
        ],
        example: '二人玩要剛好 5 子，三人玩 4 子，四人玩 3 子。橫、縱、斜都算，多一子不算。'
      },
      {
        title: '第一步：設地雷',
        lines: [
          '第一位在數字格按一個數字起頭，棋盤不會變。',
          '下一位也按一個數字，兩個數字相乘，乘積那個方塊翻成黑色地雷。',
          '二人玩設 1 枚，三人玩 2 枚，四人玩 3 枚。',
          '右上角的「設定」可以改成「不設地雷」，第一位起頭後，下一位就直接開始佔地。'
        ],
        example: '例：甲按 9，乙按 5，9 × 5 = 45，45 變成地雷。'
      },
      {
        title: '第二步：佔地接龍',
        lines: [
          '地雷設完後，每一手都接上家剛按的數字來乘。上家的圖示會站在那個數字上。',
          '乘積那個方塊翻成你的顏色，就是你的地。',
          '金框的方塊是這一手可以選的，其他方塊會先變淡。算出乘積後，在數字格按數字。',
          '按第一下只是預覽：藍色虛線標出你這樣下之後，下一位可以選哪些方塊。同一個數字再按一次才會下子。點空白處可以取消。',
          '每按一次，遊戲名稱下方會跳出大大的算式，例如 3 × 7 = 21，跟著唸一遍更好記。'
        ],
        example: '例：乙剛按 5，甲按 8，5 × 8 = 40，40 是甲的地。換乙按 3，8 × 3 = 24，24 是乙的地。'
      },
      {
        title: '第三步：連線，過河拆橋',
        lines: [
          '有人完成剛好的連線時，讓他連成線的上家出局，上家的地全部翻回空白。',
          '人數少一位，連子數就多一子。原本多一子的連線如果變成剛好，就直接獲勝。好幾人同時符合就都算贏，要不要再分高下，由玩家自己決定。',
          '玩到剩下一人，就是贏家。二人玩時，先連成 5 子的人直接獲勝。'
        ],
        example: '例：四人玩有人連成 3 子，上家出局剩三人，接下來要連 4 子。'
      },
      {
        title: '抱蛋(爆彈)、玩蛋了',
        lines: [
          '黑蛋就是黑色地雷。接上家的數字，乘不出任何空格、只乘得出地雷時，就要抱蛋。',
          '抱蛋不能跳過，也不能改去搶地，只能按出地雷的數字，然後出局。',
          '出局的人，佔的地全部翻回空白。還有兩人以上就繼續玩，連線要多一子。',
          '剩下一人時，那個人就是贏家。'
        ],
        example: '例：上家按 1，1 到 8 都有人佔了，9 是地雷，這時只能按 9，抱蛋出局。'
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
          '重玩此局：同一個棋盤再玩一次，可以先到「設定」改成設地雷或不設地雷。開創新局：同樣的玩法，換一個新棋盤再來一局。回選單：回去換玩法。\u200b和電腦玩時，第一手之前可以按「對調先後順序」換另一方先下，棋盤不變。',
          '和電腦玩時，第一手之前可以按上方的「微調棋子佈局」，點兩顆棋子就會互換位置，最多三次。同一顆點兩次是取消，隨時可以按「完成微調」。',
          '自己先下，直接按數字格 1~9 就開局；電腦先下，按「開始對局」它才會出手。',
          '點圓形的玩家方塊會打開色盤，可以換顏色。右上角的「設定」可以改地雷、電腦對手、深色與亮色、音效、背景音樂和語言，「規則」可以再看一次說明。',
          '棋盤預設無法直接點擊棋子，以方便進行乘法計算；如需直接點擊棋盤棋子，可至「設定」中開啟。'
        ],
        keys: '鍵盤的 1 到 9 也可以直接按，同一個數字按兩次下子。Enter 是確定，Esc 是取消預覽。'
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
      'settings-note': 'Mine changes apply on replay or in a new game.',
      'theme-title': 'Theme',
      'theme-dark': 'Dark',
      'theme-light': 'Light',
      'sound-title': 'Sound',
      'music-title': 'Music',
      'music-random': 'Random',
      'music-mountain': 'Mountain',
      'music-village': 'Village',
      'music-bamboo': 'Bamboo',
      'music-rice': 'Rice field',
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
      'rules-demo': 'Animated',
      'rules-text': 'Text',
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
      'btn-tune': 'Adjust\nlayout',
      'btn-tune-done': 'Done',
      'btn-start': 'Start',
      'btn-close': 'Close',
      'btn-new': 'New game',
      'btn-menu': 'Menu',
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
    bannerBomb: function (who) { return who + ': you\'ve stepped on a mine. It\'s about to explode! 💥'; },
    bannerSteal: function (who) { return who + ': no open tiles. Steal one or go back to your own, but not the tile just taken'; },
    bannerPlay: function (who, d, mines) { return who + ': pick a number to multiply by ' + d + (mines ? ' and place a mine' : ' and claim a tile'); },

    andMark: ' and ',
    winLatent: function (w, n, many) { return many ? w + ' win. With fewer players, their lines are now exactly ' + n + ' in a row' : wins(w) + '. With fewer players, that line is now exactly ' + n + ' in a row'; },
    winMine: function (out, w) { return out + ' hit a mine. ' + wins(w); },
    winLine: function (w, n) { return wins(w) + ' with ' + n + ' in a row'; },
    outMine: function (out) { return out + ' hit a mine. ' + isOut(out); },
    outBridge: function (p, n, out) { return p + ' made ' + n + ' in a row. ' + isOut(out); },

    eqNone: 'No moves yet',
    eqFirst: function (who, d) { return who + ' started with ' + d; },


    terms: {
      mines: function (left, first) { return 'Place ' + left + (first ? left > 1 ? ' mines' : ' mine' : ' more'); },
      claim: 'Claim a tile',
      bomb: 'Black egg',
      steal: 'Steal',
      bridge: 'Knocked out',
      win: function (n) { return 'Exactly ' + n + ' wins'; },
      need: function (n) { return 'Goal → exactly ' + n; }
    },

    blocksLabel: 'Choose an area to hear',
    vPage: function (i, n) { return 'Rules, page ' + i + ' of ' + n; },
    gameOver: 'Game over',
    /* 隱私聲明：標題和每一段；用到新的授權素材時要加進來 */
    privacy: [
      ['No data collected', [
        'There is no sign-up, and the game never asks for your name, email, location or any other personal details. No ads, no purchases, no analytics and no tracking, so it’s safe for kids.'
      ]],
      ['What stays on your device', [
        'To keep things the way you left them, the game saves these on your device: tile colors, theme, language, sound, music, game options such as mines and computer level, accessibility settings, your choice of animated or text rules, and your games played, wins, losses and streak.',
        'The web version keeps them in your browser and the app keeps them inside the app. None of it is sent anywhere.'
      ]],
      ['How to delete it', [
        'Tap Reset on the home screen to clear your game record. To remove everything, clear this site’s data in your browser, or clear the app’s data or uninstall the app.'
      ]],
      ['Network use', [
        'Once loaded, the game doesn’t need the internet. The app can’t go online and asks for no permissions.',
        'The web version is hosted on GitHub Pages. When you open it, GitHub receives ordinary connection details such as your IP address and handles them under its own privacy policy. The game never sees or stores them.'
      ]],
      ['Reading aloud and sharing', [
        '“Read aloud” only uses offline voices on your device, so no text is sent online. “Screen reader” relies on your device’s own screen reader.',
        'Victory certificates are made on your device. They only leave the game when you choose to share or save one.'
      ]],
      ['Licensed materials', [
        'Zither and harp recordings (the song “Mountain”): Versilian Community Sample Library by Versilian Studios LLC, CC0 1.0 public domain. github.com/sgossner/VCSL',
        'The 九五龍棋 title lettering: recarved from Noto Serif TC, SIL Open Font License 1.1. github.com/notofonts/noto-cjk',
        'All other text uses fonts already on your device. No font files are included.'
      ]],
      ['Made for this game', [
        'The logo, ebony texture, tiles, animations, sound effects and all four songs were made for this game. No other outside libraries are used.'
      ]],
      ['Version information', [
        'Version 1.23',
        'Authors: 阿里爸爸, BambooGo (Ting-Li (Delia), Lin)*'
      ]],
      ['Last updated', [
        'January 2, 2027'
      ]]
    ],

    vEnter: 'Press again to open',
    vMinus: ' minus ',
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
    vDigitsHead: '',
    vDigits: function (last) { return last ? 'The last number played was ' + last + '. ' : ''; },
    vDigitOpt: function (d, product, pos) { return d + (product ? ' makes ' + product : '') + (pos ? ', ' + pos : ''); },
    vDigitList: function (list) { return list ? 'Numbers you can press: ' + list + '.' : 'There is no number to press right now.'; },
    vOnMine: ', a mine',
    vOnOwn: ', your own tile',
    vOnOther: function (who) { return ', taking it from ' + who; },
    vUndone: 'Move undone',
    vSwapped: function (a, b) { return a + ' and ' + b + ' swapped'; },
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
    openBanner: function (you) { return you ? 'You go first. Tap any number from 1 to 9 to begin' : 'The computer goes first. Tap Start when you are ready'; },
    tuneBanner: function (left) { return left >= 3 ? 'Tap any two tiles to swap them. You get three swaps. Tap Done at any time' : left === 1 ? '1 swap left' : left + ' swaps left'; },
    stats: function (s) { return !s.total ? 'No games played yet' : 'Games played: ' + s.total + (s.win + s.lose ? ' · vs computer: ' + s.win + ' won, ' + s.lose + ' lost' : ''); },
    confirmNew: ['Stop the game in progress?', 'Yes starts a new game on a new board in the same mode. This game will not be kept.', 'Yes', 'No'],
    confirmMenu: ['Stop the game in progress?', 'Yes takes you back to the menu. This game will not be kept.', 'Yes', 'No'],
    confirmSame: ['Give up this unfinished game?', '', 'Yes', 'Cancel', ['Same board, start over right away'], ['Back to the game; Undo steps back move by move']],
    minesNow: function (on) { return on ? 'Mines are on for this game' : 'No mines in this game'; },
    confirmMines: function (on, mid) { return [on ? 'Mines are now on' : 'Mines are now off', 'Replay the same board this way? ' + (mid ? 'Yes ends the current game. ' : '') + 'No saves the change for your next replay or new game.', 'Yes', 'No']; },
    confirmReset: ['Reset your game record?', 'Games played, wins, losses and your winning streak will all be cleared. This cannot be undone.', 'Reset', 'Cancel'],
    certTitle: 'Victory Card',
    certVsPc: function (level) { return 'Beat the computer on ' + level; },
    certMulti: function (name, n) { return name + ' won a ' + n + '-player game'; },
    certMoves: ['in ', ' moves'],
    certNth: function (n) { return 'Game no. ' + n; },
    certStreak: function (n) { return n + ' wins in a row'; },
    certHint: 'This browser cannot share images directly. Tap Save image, then send it yourself.',
    certHintIos: 'Tap Save image, then choose Save Image to keep it in Photos.',
    certSavedIos: 'Look in the Files app, under Downloads. If it is not there, open this page in Safari and save again.',
    certSaved: 'The image was saved to your downloads.',
    orderNow: function (you) { return (you ? 'You go first. Tap a number to begin.' : 'The computer goes first. Tap Start when you are ready.'); },
    swapCellAria: function (value, picked) { return value + (picked ? ', selected, press again to cancel' : ', can be swapped'); },
    undoBack: 'Undo one move',
    undoWith: function (who, prod) { return 'Undo ' + prod; },

    stepCount: function (i, n) { return i + ' / ' + n; },
    next: 'Next',
    startPlay: 'Play',
    skip: 'Skip',

    /* 剛進畫面的邊玩邊學：小棋盤上實際點一次 */
    tour: {
      count: function (i, n) { return 'Learn by playing　' + i + ' / ' + n; },
      steps: [
        { title: 'Read the board', ask: 'Every number here is a times-table answer. Where is 3 × 7? Tap that tile.', done: 'That is it, 21. You claim tiles by multiplying your way to them.' },
        { title: 'Adjust the board', ask: 'Want useful tiles closer together? Tap 21, then 18, to swap them.', mid: '21 is selected. Now tap 18.', done: 'Swapped. Tap Adjust layout before a game starts to do this, up to three times.' },
        { title: 'Make a move', ask: 'The computer just played 3, and you multiply from there. Which number gets you 24?', done: '3 × 8 = 24, so this tile is yours. Now the computer has to multiply your 8.' },
        { title: 'Get five in a row', ask: 'Claim 42 and you have exactly five in a row. The computer just played 6. Which number do you need?', done: 'Five in a row. You win! The black tile is a mine: hit it and you are out. Ready to play?' }
      ],
      again: function (d) { return 'The first tap is a preview. Tap ' + d + ' again to play it.'; },
      miss: function (v) { return 'That one is ' + v + '. Keep looking.'; },
      wrong: function (a, d, want) { return a + ' × ' + d + ' = ' + (a * d) + ', not ' + want + '. Try again.'; },
      full: 'Full rules'
    },
    close: 'Close',

    /* 規則的動畫版；每一幕的畫面在 demo.js，say 的順序要和那邊一樣 */
    demo: {
      navLabel: 'Rules menu',
      nextRule: 'Next rule',
      names: ['A', 'B', 'C', 'D'],
      words: { part: 'Part of the full board', win: 'A wins', over: 'One too many', outD: 'D is out', both: 'B and C win', outA: 'A is out', steal: 'Time to steal' },
      rules: [
        { nav: ['Board'], title: 'The board', say: [
          'Every tile on the board is a times-table answer.',
          'Use the number keys 1 to 9 below. Every move starts here.'
        ] },
        { nav: ['Mines'], title: 'Place the mines', say: [
          'Mines go down first: 1 with 2 players, 2 with 3 players, 3 with 4 players.',
          'A picks 9 to start. The board doesn’t change yet.',
          'B picks 5, so 45 becomes a black mine. Now the race for tiles begins.'
        ] },
        { nav: ['Chain'], title: 'Keep the chain going', say: [
          'B just picked 5, so A multiplies by 5. Gold tiles are the ones A can reach.',
          'A wants 15 and taps 3 once to preview. Dashed blue tiles are what B could reach next.',
          'A taps 3 again, and 15 belongs to A.',
          'Now B multiplies A’s 3. Picking 8 gets 24. Say it out loud and it sticks.'
        ] },
        { nav: ['Line'], title: 'Make an exact line', say: [
          '7 minus the number of players is the line you need. With 2 players, that’s 5. A has 4.',
          'B just picked 6. A picks 7 to get 42, and that makes exactly 5.',
          'With 2 players, the first exact line wins.',
          '3 players need 4 in a row, and 4 players need 3. Any direction counts.',
          '4 players need exactly 3. This line has 4, one too many, so it doesn’t count.'
        ] },
        { nav: ['Knock ', 'out'], title: 'Knock a player out', say: [
          '4 players need exactly 3 in a row. D picks 3 and gets 12.',
          'A multiplies D’s 3 by 8 to get 24. That makes exactly 3.',
          'D played just before A, so D is out. All of D’s tiles open up again.',
          'With 3 players left, a line takes exactly 4. The last player standing wins.'
        ] },
        { nav: ['Instant ', 'win'], title: 'Win on the spot', say: [
          '4 players need exactly 3. B has 4 in a row, one too many, so it doesn’t count yet.',
          'A picks 8 and makes 3 in a row, so D is out.',
          'Now 3 players need 4 in a row. B’s line is suddenly exact, and B wins.',
          'If C had 4 in a row too, B and C would both win. Play a tiebreaker if you like.'
        ] },
        { nav: ['Black ', 'egg'], title: 'Black egg: a mine about to explode', say: [
          'C just picked 1, and A is next. Tiles 1 to 8 are all taken.',
          'Only 9 is left, and it’s a mine. That’s the black egg. No passing, no stealing.',
          'A has to pick 9 and is out. All of A’s tiles open up again.',
          'B and C play on, and now a line takes 5.'
        ] },
        { nav: ['Steal'], title: 'Steal a tile', say: [
          'C just picked 1 and got 3. A is next. Tiles 1 to 9 are all taken, and none is a mine.',
          'Now A can steal a tile or go back to one of A’s own. Only 3, which C just claimed, is off limits.',
          'A picks 5 and takes it from B. If a steal completes an exact line, it counts.'
        ] }
      ]
    },

    steps: [
      {
        title: 'How it works',
        lines: [
          'Claim tiles by chaining multiplication facts, then line them up.',
          'The board has 36 tiles, one for every answer in the times tables.',
          'The number keys 1 to 9 are also called the Nine Sons of the Dragon. Press one to carry the chain on ("riding the dragon") and the answer appears on the board: "the dragon takes flight".',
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
          'With one player fewer, a line takes one more tile. If a line that was one too long is now exact, its owner wins right away. If that happens to several players, they all win. Play a tiebreaker if you like.',
          'The last player standing wins. With 2 players, the first to get exactly 5 in a row wins.'
        ],
        example: 'Example: with 4 players, someone gets 3 in a row. The player before them is out. Now 3 players are left, and it takes 4 in a row.'
      },
      {
        title: 'Black egg: a mine about to explode',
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
          '"Replay board" starts over on the same board. "New game" deals a new board in the same mode. "Menu" takes you back to pick another mode. Against the computer, "Swap turn order" changes who goes first before the first move; the board stays the same.',
          'Against the computer, you can tap Adjust layout at the top before the first move, then tap two tiles to swap them, up to three times. Tap the same tile twice to cancel, or Done to finish.',
          'If you go first, just tap a number to begin. If the computer goes first, tap Start.',
          'Tap a player to change their color. Mines, computer player, theme, sound, music and language are all in Settings. Rules opens this guide again.',
          'You can\'t tap tiles on the board by default, so you get to practice the multiplication. To allow it, turn on "Tap tiles on the board" in Settings.'
        ],
        keys: 'On a keyboard, press a number twice to play it. Enter confirms and Esc cancels.'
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
      'settings-note': '地雷の設定は「もう一度」か次の対局から。',
      'theme-title': '画面',
      'theme-dark': 'ダーク',
      'theme-light': 'ライト',
      'sound-title': '効果音',
      'music-title': 'BGM',
      'music-random': 'ランダム',
      'music-mountain': '山',
      'music-village': '村',
      'music-bamboo': '竹',
      'music-rice': '稲',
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
      'rules-demo': '動く図',
      'rules-text': '文章',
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
      'btn-tune': '配置を\n入れ替え',
      'btn-tune-done': '完了',
      'btn-start': '対局開始',
      'btn-close': '閉じる',
      'btn-new': '新しい対局',
      'btn-menu': 'メニュー',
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
    bannerBomb: function (who) { return who + 'は地雷を踏みました。まもなく爆発します！💥'; },
    bannerSteal: function (who) { return who + 'はマスを奪うか、自分のマスに戻れます（取られたばかりのマスは除く）'; },
    bannerPlay: function (who, d, mines) { return who + 'の番です。前の人の ' + d + ' に掛ける数字を選んで' + (mines ? '地雷を置きましょう' : 'マスを取りましょう'); },

    andMark: 'と',
    winLatent: function (w, n) { return w + 'の勝ちです。人数が減って、ちょうど ' + n + ' 目並びになりました'; },
    winMine: function (out, w) { return out + 'が地雷を踏んで脱落。' + w + 'の勝ちです'; },
    winLine: function (w, n) { return w + 'が ' + n + ' 目並べて勝ちました'; },
    outMine: function (out) { return out + 'が地雷を踏んで脱落しました'; },
    outBridge: function (p, n, out) { return p + 'が ' + n + ' 目並べ、' + out + 'が脱落しました'; },

    eqNone: 'まだ誰も打っていません',
    eqFirst: function (who, d) { return who + 'が最初に ' + d + ' を出しました'; },


    terms: {
      mines: function (left, first) { return (first ? '地雷を' : '地雷をあと') + left + '個置く'; },
      claim: 'マスを取る',
      bomb: '黒たまご',
      steal: 'マスを奪う',
      bridge: '前の人が脱落',
      win: function (n) { return 'ちょうど' + n + '目で勝ち'; },
      need: function (n) { return '目標→ちょうど' + n + '目'; }
    },

    blocksLabel: '読み上げるエリアを選ぶ',
    vPage: function (i, n) { return 'ルール説明、' + n + ' ページ中 ' + i + ' ページ目'; },
    gameOver: 'ゲーム終了',
    /* 隱私聲明：標題和每一段；用到新的授權素材時要加進來 */
    privacy: [
      ['データは集めません', [
        '登録は不要です。名前、メールアドレス、位置情報などの個人情報は集めません。広告、課金、アクセス解析、追跡もないので、お子さまも安心して遊べます。'
      ]],
      ['端末に保存するもの', [
        '次に開いたときも同じ状態で遊べるように、次のものを端末に保存します。マスの色、ダークとライト、言語、効果音、BGM、地雷やコンピュータの強さなどの遊び方、補助機能、ルールの表示方法、対局数、勝敗、連勝の記録です。',
        'ウェブ版はブラウザの中、アプリ版はアプリの中に保存し、外には送りません。'
      ]],
      ['削除のしかた', [
        '対局の記録は、最初の画面の【リセット】で消せます。すべて消すには、ウェブ版はブラウザでこのサイトのデータを、アプリ版はアプリのデータを消去するか、アプリを削除してください。'
      ]],
      ['通信', [
        '読み込んだあとは、インターネットがなくても遊べます。アプリ版は通信せず、権限も求めません。',
        'ウェブ版は GitHub Pages で公開しています。ページを開くと、IP アドレスなどの通常の接続情報が GitHub に届き、GitHub のプライバシーポリシーに沿って扱われます。ゲームがそれを見たり保存したりすることはありません。'
      ]],
      ['読み上げと共有', [
        '「ゲームが読む」は端末内のオフライン音声だけを使い、文章をネットに送りません。「端末の読み上げ」は、端末の読み上げ機能を使います。',
        '勝利の証明書は端末の中で作ります。共有や保存を選んだときだけ、選んだアプリや端末に渡されます。'
      ]],
      ['使用しているライセンス素材', [
        '箏とハープの録音（BGM「山」）：Versilian Community Sample Library、Versilian Studios LLC、CC0 1.0（パブリックドメイン）。github.com/sgossner/VCSL',
        'タイトル文字「九五龍棋」：Noto Serif TC を彫り直して図形化、SIL Open Font License 1.1。github.com/notofonts/noto-cjk',
        'そのほかの文字は端末のフォントで表示し、フォントファイルは含めていません。'
      ]],
      ['このゲームのために作ったもの', [
        'ロゴ、黒檀の木目、マス、アニメーション、効果音、4曲の BGM は、このゲームのために作りました。ほかの外部ライブラリは使っていません。'
      ]],
      ['バージョン情報', [
        'バージョン：1.23',
        '作者：阿里爸爸, BambooGo (Ting-Li (Delia), Lin)*'
      ]],
      ['更新日', [
        '2027年1月2日'
      ]]
    ],

    vEnter: 'もう一度押すと開きます',
    vMinus: ' ひく ',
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
    vDigitsHead: '',
    vDigits: function (last) { return last ? '直前の数字は' + last + 'です。' : ''; },
    vDigitOpt: function (d, product, pos) { return d + (product ? 'で' + product : '') + (pos ? '、' + pos : ''); },
    vDigitList: function (list) { return list ? '押せる数字は、' + list + '。' : 'いま押せる数字はありません。'; },
    vOnMine: '、地雷です',
    vOnOwn: '、自分のマスです',
    vOnOther: function (who) { return '、' + who + 'のマスを奪います'; },
    vUndone: '一手戻しました',
    vSwapped: function (a, b) { return a + 'と' + b + 'を入れ替えました'; },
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
    openBanner: function (you) { return you ? 'あなたが先手です。数字キー 1〜9 を押して始めましょう' : 'コンピュータが先手です。【対局開始】を押してください'; },
    tuneBanner: function (left) { return left >= 3 ? '好きな2マスをタップして入れ替えます。3回までできます。［完了］でいつでも終了' : '入れ替えはあと ' + left + ' 回'; },
    stats: function (s) { return !s.total ? 'まだ対局の記録はありません' : '対局 ' + s.total + ' 回' + (s.win + s.lose ? '、コンピュータ戦 ' + s.win + ' 勝 ' + s.lose + ' 敗' : ''); },
    confirmNew: ['途中の対局をやめますか？', '「はい」を押すと、同じ遊び方のまま新しい盤面で始めます。この対局は残りません。', 'はい', 'いいえ'],
    confirmMenu: ['途中の対局をやめますか？', '「はい」を押すとメニューに戻ります。この対局は残りません。', 'はい', 'いいえ'],
    confirmSame: ['途中の対局をやめますか？', '', '確定', 'キャンセル', ['同じ盤面で最初からやり直す'], ['対局に戻る。【待った】で一手ずつ戻せます']],
    minesNow: function (on) { return on ? 'この対局は地雷あり' : 'この対局は地雷なし'; },
    confirmMines: function (on, mid) { return [on ? '「地雷あり」に変更しました' : '「地雷なし」に変更しました', '同じ盤面でもう一度始めますか？' + (mid ? '「はい」を押すと、この対局は残りません。' : '') + '「いいえ」なら、「もう一度」か新しい対局から反映されます。', 'はい', 'いいえ']; },
    confirmReset: ['対局の記録をリセットしますか？', '対局数、勝敗、連勝がすべて消えます。元には戻せません。', 'リセット', 'キャンセル'],
    certTitle: '勝利の証',
    certVsPc: function (level) { return 'コンピュータ「' + level + '」に勝利'; },
    certMulti: function (name, n) { return name + ' が ' + n + ' 人対局で勝利'; },
    certMoves: ['全 ', ' 手'],
    certNth: function (n) { return '第 ' + n + ' 局'; },
    certStreak: function (n) { return n + ' 連勝'; },
    certHint: 'このブラウザでは画像を直接共有できません。【画像を保存】を押してから送ってください。',
    certHintIos: '【画像を保存】を押し、［画像を保存］を選ぶと「写真」に入ります。',
    certSavedIos: '「ファイル」アプリの「ダウンロード」にあります。見つからないときは、Safariでこのページを開いて保存し直してください。',
    certSaved: '画像をダウンロードフォルダに保存しました。',
    orderNow: function (you) { return (you ? 'あなたが先手です。' : 'コンピュータが先手です。'); },
    swapCellAria: function (value, picked) { return value + (picked ? '、選択中。もう一度押すと取り消し' : '、入れ替えできます'); },
    undoBack: '1手戻す',
    undoWith: function (who, prod) { return '待った（' + prod + '）'; },

    stepCount: function (i, n) { return i + ' / ' + n; },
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

    /* 規則的動畫版；每一幕的畫面在 demo.js，say 的順序要和那邊一樣 */
    demo: {
      navLabel: 'ルールの目次',
      nextRule: '次のルール',
      names: ['A', 'B', 'C', 'D'],
      words: { part: '盤面の一部で説明します', win: 'Aさんの勝ち', over: '1 目多い', outD: 'Dさん脱落', both: 'BさんとCさんの勝ち', outA: 'Aさん脱落', steal: '奪えます' },
      rules: [
        { nav: ['盤'], title: '盤を見る', say: [
          '盤のマスは、どれも九九の答えです。',
          '下の 1〜9 の数字キーを使います。どの手も、ここから押します。'
        ] },
        { nav: ['地雷'], title: '地雷を置く', say: [
          '最初に地雷を置きます。2人なら 1 個、3人なら 2 個、4人なら 3 個です。',
          'Aさんが 9 を押して始めます。盤はまだ変わりません。',
          '次のBさんが 5 を押すと、45 が黒い地雷になります。ここからマスを取り合います。'
        ] },
        { nav: ['つなぐ'], title: 'かけ算をつなぐ', say: [
          'Bさんが 5 を押しました。次はAさんです。金色の枠が、Aさんの選べるマスです。',
          '15 がほしいので、3 を1回押して下見します。青い点線は、次の人が選べるマスです。',
          '同じ数字をもう一度押すと、15 はAさんのマスになります。',
          'Bさんは、Aさんの 3 に 8 をかけて 24 を取ります。式を声に出すと覚えやすくなります。'
        ] },
        { nav: ['並べる'], title: 'ちょうど並べる', say: [
          '7 から人数を引くと、並べる数です。2人なら 5 目で、Aさんは今 4 目です。',
          'Bさんが 6 を押しました。Aさんは 7 で 42 を取り、ちょうど 5 目です。',
          '2人のときは、先に並べた人の勝ちです。',
          '3人なら 4 目、4人なら 3 目です。縦、横、斜めのどれでもかまいません。',
          '4人のときは、ちょうど 3 目です。これは 4 目で 1 目多いので、数えません。'
        ] },
        { nav: ['脱落'], title: '前の人が脱落', say: [
          '4人のときは、ちょうど 3 目です。Dさんが 3 を押して、12 を取りました。',
          'AさんはDさんの 3 に 8 をかけて 24 を取り、ちょうど 3 目並べました。',
          'DさんはAさんの前の人なので脱落です。Dさんのマスは、すべて空きに戻ります。',
          '残りは3人。ここからは、ちょうど 4 目です。最後まで残った人が勝ちです。'
        ] },
        { nav: ['即勝ち'], title: 'その場で勝ち', say: [
          '4人のときは 3 目です。Bさんは 4 目で、1 目多いのでまだ数えません。',
          'Aさんが 8 を押して 3 目並べ、前のDさんが脱落しました。',
          '3人になり、並べる数は 4 目です。Bさんの列がちょうどになり、その場で勝ちです。',
          'Cさんも 4 目なら、Bさんと一緒に勝ちです。決着をつけるかどうかは自由です。'
        ] },
        { nav: ['黒', 'たまご'], title: '黒たまご：地雷を踏んで、まもなく爆発', say: [
          'Cさんが 1 を押しました。次はAさんですが、1 から 8 はもう取られています。',
          '残りは 9 だけで、9 は地雷です。これが黒たまごです。パスも、奪うこともできません。',
          'Aさんは 9 を押して脱落します。Aさんのマスは、すべて空きに戻ります。',
          'BさんとCさんで続けます。ここからは 5 目です。'
        ] },
        { nav: ['奪う'], title: 'マスを奪う', say: [
          'Cさんが 1 を押して 3 を取りました。次はAさんです。1 から 9 は全部取られ、地雷もありません。',
          'こんなときは、人のマスを奪うか、自分のマスに戻れます。取られたばかりの 3 は奪えません。',
          'Aさんは 5 を押して、Bさんの 5 を奪いました。これでちょうど並べば、それも有効です。'
        ] }
      ]
    },

    steps: [
      {
        title: 'どんなゲーム？',
        lines: [
          '九九のかけ算をしりとりのようにつないでマスを取り、一列に並べるゲームです。',
          '盤面には 36 個の数字のマスがあり、どれも九九の答えです。並びは毎回変わります。',
          '数字キー 1～9 は「竜の九つの子」とも呼びます。押してしりとりをつなぐと（「乗竜快続」）、掛け算の答えが盤面に現れます。これを「飛竜天に在り」といいます。',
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
          '数字を押すたびに、ゲーム名の下に 3 × 7 = 21 のような大きな式が出ます。声に出して読むと覚えやすくなります。'
        ],
        example: '例：Bさんが 5 を押したあと、Aさんが 8 を押すと 5 × 8 = 40。40 はAさんのマスです。続いてBさんが 3 を押すと 8 × 3 = 24。24 はBさんのマスです。'
      },
      {
        title: 'ステップ3：並べて、前の人を脱落させる',
        lines: [
          'だれかがちょうどの数で並べると、その手のきっかけを作った前の人が脱落し、その人のマスはすべて空きに戻ります。',
          '人数が1人減ると、必要な並びが 1 目増えます。1 目多かった並びがちょうどになった人は、その場で勝ちです。何人もいれば全員が勝ちで、決着をつけるかどうかは自由です。',
          '最後の1人になった人が勝ちです。2人のときは、先に 5 目並べた人がそのまま勝ちです。'
        ],
        example: '例：4人のとき、だれかが 3 目並べると前の人が脱落して3人になり、ここからは 4 目並べます。'
      },
      {
        title: '黒たまご：地雷を踏んで、まもなく爆発',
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
          'もう一度：同じ盤面でやり直します。新しい対局：同じ遊び方のまま、新しい盤面で始めます。メニュー：戻って遊び方を変えます。コンピュータ対戦では、最初の一手の前に「先後を入れ替える」を押すと先手が交代します。盤面はそのままです。',
          'コンピュータ対戦では、最初の一手の前に上の「配置を入れ替え」を押すと、2つのマスを3回まで入れ替えられます。同じマスを2回タップすると取り消し、「完了」でいつでも終えられます。',
          '自分が先手なら数字キーを押すとすぐに始まります。コンピュータが先手なら「対局開始」を押してください。',
          '丸いプレイヤーの駒をタップするとパレットが開き、色を変えられます。右上の「設定」では、地雷、コンピュータの強さ、ダークとライト、効果音、BGM、言語を変えられます。「ルール」でこの説明をもう一度見られます。',
          '盤面のマスは、かけ算の練習になるように、最初は直接タップできません。タップで選びたいときは「設定」でオンにできます。'
        ],
        keys: 'キーボードの 1〜9 も使えます。同じ数字を2回押すと確定です。Enter で確定、Esc で下見を取り消します。'
      }
    ]
  };

  window.MG = window.MG || {};
  window.MG.TEXT = { zh: zh, en: en, ja: ja };
})();
