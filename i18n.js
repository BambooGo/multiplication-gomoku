/* 九九乘法接龍五子棋：中文與英文的介面文字 */
(function () {
  'use strict';

  var zh = {
    htmlLang: 'zh-Hant',
    title: '九九乘法接龍五子棋',
    other: 'English',
    otherAria: 'Switch to English',
    statics: {
      'btn-settings': '設定',
      'btn-settings-close': '完成',
      'settings-note': '地雷從下一局開始生效，其他馬上生效。',
      'theme-title': '畫面',
      'theme-dark': '深色',
      'theme-light': '亮色',
      'sound-title': '音效',
      'music-title': '背景音樂',
      'on': '開',
      'off': '關',
      'btn-palette-default': '恢復預設顏色',
      'btn-palette-close': '關閉',
      'menu-title': '選一種玩法',
      'mode-pc-first': '與電腦玩，電腦先',
      'mode-you-first': '與電腦玩，你先下',
      'mode-2': '兩人玩',
      'mode-3': '三人玩',
      'mode-4': '四人玩',
      'mines-title': '地雷',
      'mines-on': '設地雷',
      'mines-off': '不設地雷',
      'level-title': '電腦對手',
      'level-easy': '簡單',
      'level-normal': '普通',
      'level-hard': '困難',
      'level-marshal': '元帥',
      'btn-rule': '看規則',
      'intro-skip': '略過',
      'btn-same': '此局重玩',
      'btn-tune': '微調',
      'btn-guide': '指引',
      'guide-title': '戰況指引',
      'guide-close': '關閉',
      'btn-new': '開創新局',
      'btn-prev': '上一步',
      'foot': '不連網、不蒐集資料，顏色、深淺色、語言、音效、音樂和玩法設定只記在這台裝置的瀏覽器裡。'
    },
    hint: '點玩家方塊可以換顏色',
    menuNow: function (mines, level) { return '目前：' + mines + '，電腦選' + level + '，按「設定」可以改'; },
    nameSets: {
      2: ['山海', '龍虎', '陰陽', '日月'],
      3: ['福祿壽', '智仁勇', '甲乙丙', '真善美'],
      4: ['春夏秋冬', '東南西北', '士農工商']
    },
    you: '你',
    pc: '💻',
    tag: function (kind, label) { return '【' + label + '】'; },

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
    gPick: '金框的格子是這一手可以選的位置。按第一下是預覽，藍色虛線會標出下一位可以選的位置；同一個數字再按一次才會下子，點空白處可以取消。按九宮格或直接點格子都可以，鍵盤的 1 到 9 也能用。',
    gOver: '這一局結束了。可以按「此局重玩」用同一個棋盤再玩一次，或按「開創新局」換棋盤、換玩法。',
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

    digitLast: function (d, who) { return d + '，上家' + who + '剛出的數字'; },
    seatAria: function (label, alive) { return '玩家' + label + (alive ? '' : '（出局）') + '，點一下換顏色'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? '，地雷' : state === 'owned' ? '，' + owner + '的地' : '，空格') + (canPick ? '，可以選' : '');
    },
    deck: function (who) { return '下一位' + who + '請準備'; },
    undo: '悔棋',
    tuneBanner: function (on, left) { return !on ? '開始前可按【微調】互換棋子位置' : left >= 3 ? '任意點選兩子互換，有三次機會。隨時可按［完成微調］' : '互換機會剩 ' + left + ' 次'; },
    tuneDone: '完成微調',
    tuneStart: '開始對局',
    tuneWaitPc: '這一局電腦先下，準備好了就按【開始對局】。',
    swapCellAria: function (value, picked) { return value + (picked ? '，已選取，再按一次取消' : '，可以交換'); },
    swapGuide: ['棋盤上的數字每一局都是隨機排的，你和電腦用的是同一個棋盤。', '任意點兩顆棋子就會互換位置，同一顆點兩次是取消。最多換三次，換完第三次自動結束，也可以隨時按【完成微調】。'],
    undoBack: '回到上一步',
    undoWith: function (who, prod) { return who + prod + ' 可悔棋'; },

    stepCount: function (i, n) { return '規則說明　第 ' + i + ' 頁，共 ' + n + ' 頁'; },
    next: '下一步',
    startPlay: '開始玩',
    skip: '跳過',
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
          '金框的方塊是這一手可以選的，其他方塊會先變淡。按九宮格或直接點方塊都可以。',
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
          '此局重玩：同一個棋盤再玩一次。開創新局：換棋盤、換玩法。',
          '點圓形的玩家方塊會打開色盤，可以換顏色。右上角的「設定」可以改地雷、電腦對手、深色與亮色、音效、背景音樂和語言，「看規則」可以再看一次說明。'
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
    other: '中文',
    otherAria: '切換成中文',
    statics: {
      'btn-settings': 'Settings',
      'btn-settings-close': 'Done',
      'settings-note': 'Mine changes start with the next game. Everything else takes effect right away.',
      'theme-title': 'Theme',
      'theme-dark': 'Dark',
      'theme-light': 'Light',
      'sound-title': 'Sound',
      'music-title': 'Music',
      'on': 'On',
      'off': 'Off',
      'btn-palette-default': 'Reset colors',
      'btn-palette-close': 'Close',
      'menu-title': 'Choose how to play',
      'mode-pc-first': 'Play the computer (it goes first)',
      'mode-you-first': 'Play the computer (you go first)',
      'mode-2': '2 players',
      'mode-3': '3 players',
      'mode-4': '4 players',
      'mines-title': 'Mines',
      'mines-on': 'On',
      'mines-off': 'Off',
      'level-title': 'Computer',
      'level-easy': 'Easy',
      'level-normal': 'Normal',
      'level-hard': 'Hard',
      'level-marshal': 'Marshal',
      'btn-rule': 'Rules',
      'intro-skip': 'Skip',
      'btn-same': 'Replay board',
      'btn-tune': 'Adjust',
      'btn-guide': 'Guide',
      'guide-title': 'What just happened',
      'guide-close': 'Close',
      'btn-new': 'New game',
      'btn-prev': 'Back',
      'foot': 'Works offline and collects no data. Your colors and settings stay in this browser.'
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
    gPick: 'Gold tiles are the ones you can reach this turn. Tap once to preview: dashed blue tiles are the next player\'s options. Tap the same number again to play it, or tap an empty spot to cancel. Use the keypad, the tiles, or keys 1 to 9.',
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

    digitLast: function (d, who) { return d + ', just played by ' + who; },
    seatAria: function (label, alive) { return 'Player ' + label + (alive ? '' : ' (out)') + ', tap to change color'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? ', mine' : state === 'owned' ? ', owned by ' + owner : ', open') + (canPick ? ', in reach' : '');
    },
    deck: function (who) { return 'Next up: ' + who; },
    undo: 'Undo',
    tuneBanner: function (on, left) { return !on ? 'Before you start, tap Adjust to swap tiles' : left >= 3 ? 'Tap any two tiles to swap them. You get three swaps. Tap Done at any time' : left === 1 ? '1 swap left' : left + ' swaps left'; },
    tuneDone: 'Done',
    tuneStart: 'Start',
    tuneWaitPc: 'The computer goes first this game. Tap Start when you are ready.',
    swapCellAria: function (value, picked) { return value + (picked ? ', selected, press again to cancel' : ', can be swapped'); },
    swapGuide: ['The board is shuffled at random every game, and you and the computer play on the same one.', 'Tap any two tiles to swap them, or tap the same tile twice to cancel. You get up to three swaps. The third one ends it automatically, or tap Done at any time.'],
    undoBack: 'Undo one move',
    undoWith: function (who, prod) { return 'Undo ' + prod; },

    stepCount: function (i, n) { return 'Rules  ' + i + ' / ' + n; },
    next: 'Next',
    startPlay: 'Play',
    skip: 'Skip',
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
          'Gold tiles are the ones you can reach this turn. Tap the keypad or the tile itself.',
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
          '"Replay board" starts over on the same board. "New game" gives you a new board and mode.',
          'Tap a player to change their color. Mines, computer player, theme, sound, music and language are all in Settings. Rules opens this guide again.'
        ],
        example: 'On a keyboard, press a number twice to play it. Enter confirms and Esc cancels.'
      }
    ]
  };

  window.MG = window.MG || {};
  window.MG.TEXT = { zh: zh, en: en };
})();
