/* 九九乘法接龍五子棋：中文與英文的介面文字 */
(function () {
  'use strict';

  var zh = {
    htmlLang: 'zh-Hant',
    title: '九九乘法接龍五子棋',
    other: 'English',
    otherAria: 'Switch to English',
    statics: {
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
      'level-title': '電腦的程度',
      'level-easy': '簡單',
      'level-normal': '普通',
      'level-hard': '困難',
      'btn-rule': '看規則',
      'btn-same': '此局重玩',
      'btn-new': '開創新局',
      'btn-prev': '上一步',
      'foot': '不連網、不蒐集資料，顏色、深淺色、語言、音效、音樂和玩法設定只記在這台裝置的瀏覽器裡。'
    },
    hint: '點玩家方塊可以換顏色',
    themeTo: function (dark) { return dark ? '亮色' : '深色'; },
    soundLabel: function (on) { return on ? '音效開' : '音效關'; },
    musicLabel: function (on) { return on ? '音樂開' : '音樂關'; },
    musicAria: function (on) { return on ? '背景音樂開著，按一下關掉' : '背景音樂關著，按一下打開'; },
    soundAria: function (on) { return on ? '音效開著，按一下關掉' : '音效關著，按一下打開'; },
    themeAria: function (dark) { return dark ? '切換成亮色' : '切換成深色'; },
    nameSets: {
      2: ['山海', '右左', '龍虎', '陰陽'],
      3: ['福祿壽', '智仁勇', '甲乙丙', '真善美'],
      4: ['春夏秋冬', '男女老幼', '東南西北', '士農工商']
    },
    you: '你',
    pc: '腦',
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

    seatAria: function (label, alive) { return '玩家' + label + (alive ? '' : '（出局）') + '，點一下換顏色'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? '，地雷' : state === 'owned' ? '，' + owner + '的地' : '，空格') + (canPick ? '，可以選' : '');
    },
    deck: function (who) { return '下一位' + who + '請準備'; },
    undo: '悔棋',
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
          '選玩法時也可以選「不設地雷」，第一位起頭後，下一位就直接開始佔地。'
        ],
        example: '例：甲按 9，乙按 5，9 × 5 = 45，45 變成地雷。'
      },
      {
        title: '第二步：接龍佔地',
        lines: [
          '地雷設完後，每一手都接上家剛按的數字來乘。',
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
          '點圓形的玩家方塊會打開色盤，可以換顏色。右上角可以切換語言、深色與亮色、音效和背景音樂，也能再看一次規則。'
        ],
        example: '鍵盤的 1 到 9 也可以直接按，同一個數字按兩次下子。Enter 是確定，Esc 是取消預覽。'
      }
    ]
  };

  var en = {
    htmlLang: 'en',
    title: 'Multiplication Chain Gomoku',
    other: '中文',
    otherAria: '切換成中文',
    statics: {
      'btn-palette-default': 'Default colors',
      'btn-palette-close': 'Close',
      'menu-title': 'Choose a mode',
      'mode-pc-first': 'vs Computer, computer first',
      'mode-you-first': 'vs Computer, you first',
      'mode-2': '2 players',
      'mode-3': '3 players',
      'mode-4': '4 players',
      'mines-title': 'Mines',
      'mines-on': 'With mines',
      'mines-off': 'No mines',
      'level-title': 'Computer level',
      'level-easy': 'Easy',
      'level-normal': 'Normal',
      'level-hard': 'Hard',
      'btn-rule': 'Rules',
      'btn-same': 'Replay board',
      'btn-new': 'New game',
      'btn-prev': 'Back',
      'foot': 'Works offline and collects no data. Colors, theme, language, sound, music and game settings are saved only in this browser.'
    },
    hint: 'Tap a player token to change its color',
    themeTo: function (dark) { return dark ? 'Light' : 'Dark'; },
    soundLabel: function (on) { return on ? 'Sound on' : 'Sound off'; },
    musicLabel: function (on) { return on ? 'Music on' : 'Music off'; },
    musicAria: function (on) { return on ? 'Background music is on, tap to turn it off' : 'Background music is off, tap to turn it on'; },
    soundAria: function (on) { return on ? 'Sound is on, tap to turn it off' : 'Sound is off, tap to turn it on'; },
    themeAria: function (dark) { return dark ? 'Switch to light theme' : 'Switch to dark theme'; },
    nameSets: { 2: ['AB'], 3: ['ABC'], 4: ['ABCD'] },
    you: 'Me',
    pc: 'PC',
    tag: function (kind, label) { return kind === 'you' ? 'You' : kind === 'pc' ? 'Computer' : 'Player ' + label; },

    paletteTitle: function (who) { return who + ' pick a lacquer color'; },
    paletteTaken: function (who) { return ' ' + who; },
    paletteNames: ['Mist blue', 'Slate blue', 'Lake teal', 'Sage', 'Moss', 'Mustard', 'Terracotta', 'Cocoa', 'Dried rose', 'Wine', 'Plum', 'Wisteria'],

    relay: function (who) { return who + ' played'; },
    pcThinking: 'Computer is thinking',
    bannerFirst: function (who, mines) { return who + (mines ? ': tap a number on the keypad to start setting mines' : ': tap a number on the keypad to start the chain'); },
    bannerPreview: function (who, d, prod) { return who + (prod ? ': tap ' + d + ' again to play ' + prod : ': tap ' + d + ' again to start with it') + '. Blue dotted tiles are what the next player could choose'; },
    bannerBomb: function (who) { return who + ': black egg. Only a mine can be reached. Tap it and leave the game'; },
    bannerSteal: function (who) { return who + ': take another tile or return to an owned one (not the tile just claimed)'; },
    bannerPlay: function (who, d, mines) { return who + ': tap a number to multiply by ' + d + (mines ? ' and set a mine' : ' and claim a tile'); },

    winLatent: function (w, n) { return 'Winner: ' + w + '. With fewer players, exactly ' + n + ' in a row'; },
    winMine: function (out, w) { return out + ' hit a mine. Winner: ' + w; },
    winLine: function (w, n) { return 'Winner: ' + w + ' with ' + n + ' in a row'; },
    outMine: function (out) { return out + ' hit a mine and left the game'; },
    outBridge: function (p, n, out) { return p + ': ' + n + ' in a row. ' + out + ' leaves the game'; },

    eqNone: 'No moves yet',
    eqFirst: function (who, d) { return who + ' tapped ' + d + ' first'; },

    gStartNoMines: function (total) { return 'With ' + total + ' players and no mines this game. Tap a number on the keypad to begin. The next player multiplies from that number and claims the product tile.'; },
    gAfterFirstNoMines: function (d) { return 'Continue from the first number [' + d + ']. Tap a number to multiply. The product tile becomes yours.'; },
    gStart: function (total) { return 'With ' + total + ' players, first set ' + (total - 1) + (total - 1 === 1 ? ' black mine' : ' black mines') + '. Tap a number on the keypad to begin. That number times the next player\'s number gives the mine, which turns black on the board.'; },
    gPick: 'Tiles with a gold frame are the ones you can choose this turn. The first tap is a preview: blue dotted tiles show what the next player could choose. Tap the same number again to play it, or tap an empty area to cancel. Use the keypad, the tile itself, or keys 1 to 9.',
    gOver: 'This game is over. Tap "Replay board" to play the same board again, or "New game" for a new board and mode.',
    gLatent: function (w) { return 'After a player left, one more in a row is needed. ' + w + ' had too many in a row before, and now the line is exact.'; },
    gAfterFirst: function (d) { return 'Continue from the first number [' + d + ']. Tap a number to multiply. The product turns into a black mine on the board.'; },
    gMoreMines: function (prod, left, d) { return 'A mine was set on [' + prod + ']. ' + left + ' more to set. Continue from [' + d + '].'; },
    gMinesDone: function (d) { return 'All mines are set. Now claim tiles. Tap a number to multiply by the last number [' + d + ']. The product must not be a mine.'; },
    gBoom: function (out, count, need) { return out + ' hit a mine and left the game. Those tiles are empty again. ' + count + ' players remain, and now exactly ' + need + ' in a row is needed.'; },
    gStole: function (p, from, prod) { return p + ' took tile [' + prod + '] from ' + from + '.'; },
    gReturned: function (p, prod) { return p + ' returned to an owned tile [' + prod + '].'; },
    gLast: function (prev, d, prod) { return '[' + prev + '] was tapped, then [' + d + ']. The product is [' + prod + '].'; },
    gBridge: function (out, p, n, count, need) { return p + ' completed ' + n + ' in a row with help from ' + out + ', who leaves the game. ' + count + ' players remain, and now exactly ' + need + ' in a row is needed.'; },
    gBombHint: function (d, who) { return 'From [' + d + '] no empty tile can be reached, only mines. ' + who + ' must tap a mine number and leave the game.'; },
    gStealHint: function (d, who) { return 'From [' + d + '] neither an empty tile nor a mine can be reached. ' + who + ' may take another player\'s tile or return to an owned tile, except the tile just claimed.'; },
    gNeed: function (count, need) { return 'With ' + count + ' players, complete exactly ' + need + ' in a row (across, down or diagonal) to knock out the player whose move set up your line.'; },

    seatAria: function (label, alive) { return 'Player ' + label + (alive ? '' : ' (out)') + ', tap to change color'; },
    cellAria: function (value, state, owner, canPick) {
      return value + (state === 'mine' ? ', mine' : state === 'owned' ? ', owned by ' + owner : ', empty') + (canPick ? ', can be chosen' : '');
    },
    deck: function (who) { return 'Next up: ' + who; },
    undo: 'Undo',
    undoBack: 'Back one step',
    undoWith: function (who, prod) { return 'Undo ' + prod; },

    stepCount: function (i, n) { return 'Rules  ' + i + ' / ' + n; },
    next: 'Next',
    startPlay: 'Play',
    skip: 'Skip',
    close: 'Close',

    steps: [
      {
        title: 'What is this game',
        lines: [
          'A line-up game where you claim tiles by chaining multiplications.',
          'The board has 36 number tiles. Each one is a product from the times tables.',
          'Complete an exact line first, or be the last player left, and you win.'
        ],
        example: 'With 2 players you need exactly 5 in a row, with 3 players 4, with 4 players 3. Across, down and diagonal all count. One extra tile does not count.'
      },
      {
        title: 'Step 1: Set the mines',
        lines: [
          'The first player taps a number on the keypad to start. The board does not change.',
          'The next player taps a number too. The two numbers are multiplied and that tile turns into a black mine.',
          'Set 1 mine with 2 players, 2 with 3 players, 3 with 4 players.',
          'You can also choose "No mines" on the menu. Then the second player claims a tile right away.'
        ],
        example: 'Example: A taps 9, B taps 5. 9 × 5 = 45, so 45 becomes a mine.'
      },
      {
        title: 'Step 2: Chain and claim',
        lines: [
          'After the mines are set, every move multiplies the number the last player tapped.',
          'The product tile turns to your color. It is yours.',
          'Tiles with a gold frame are your choices this turn and the others fade. Tap the keypad or the tile itself.',
          'The first tap is only a preview: blue dotted tiles show what the next player could choose after your move. Tap the same number again to play it. Tap an empty area to cancel.',
          'Each tap shows a big equation at the top left, such as 3 × 7 = 21. Say it out loud to remember it.'
        ],
        example: 'Example: B just tapped 5. A taps 8, 5 × 8 = 40, and 40 is A\'s tile. Then B taps 3, 8 × 3 = 24, and 24 is B\'s tile.'
      },
      {
        title: 'Step 3: Line up and knock out',
        lines: [
          'When someone completes an exact line, the player whose move set it up is out, and that player\'s tiles become empty again.',
          'With one player fewer, the line needs one more tile.',
          'The last player left wins. With 2 players, the first to get exactly 5 in a row wins.'
        ],
        example: 'Example: with 4 players someone gets 3 in a row. The player before is out, 3 remain, and now 4 in a row is needed.'
      },
      {
        title: 'Black egg: forced onto a mine',
        lines: [
          'A "black egg" is a black mine. If the last number can reach no empty tile and only mines, you are stuck with the black egg.',
          'You cannot skip or take another tile instead. You must tap the mine number, and then you are out.',
          'Your tiles become empty again. If two or more players remain, play goes on and the line needs one more tile.',
          'If one player is left, that player wins.'
        ],
        example: 'Example: the last number is 1. Tiles 1 to 8 are taken and 9 is a mine, so the only move is 9 and you are out.'
      },
      {
        title: 'No empty tile: Take one',
        lines: [
          'If you can reach neither an empty tile nor a mine, you may take another player\'s tile or return to one of your own.',
          'You cannot take the tile that was just claimed.',
          'If taking a tile completes an exact line, it counts.'
        ],
        example: 'The message at the top will say you may take a tile, and the gold frames show which ones.'
      },
      {
        title: 'Buttons',
        lines: [
          'Undo: go back one move. Against the computer, it goes back to your own last move.',
          'Replay board: play the same board again. New game: new board and mode.',
          'Tap a round player token to open the palette and change its color. At the top right you can switch language, theme, sound and music, or read the rules again.'
        ],
        example: 'You can also press keys 1 to 9, twice to play. Enter confirms and Esc cancels the preview.'
      }
    ]
  };

  window.MG = window.MG || {};
  window.MG.TEXT = { zh: zh, en: en };
})();
