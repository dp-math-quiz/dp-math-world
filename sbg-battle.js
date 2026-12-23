/* DP MATH WORLD — Strong Base Maths 2-Player Battle Mode (sbg-battle.js)
 * Built for Interactive Smartboards, Tablets & Siblings at Home!
 * Features:
 *   - Simultaneous Multi-Touch dual 3D keypads (pointerdown — 2 kids tap together!)
 *   - 3 Original Indian-Themed Live Arenas:
 *       1. Vallam Kali (Kerala Snake Boat Race)
 *       2. Space Race (Blue vs Orange Rocket Duel to the Moon)
 *       3. Vadamvali (Classic Tug of War)
 *   - Works across ALL 3 Worlds (LKG-2, 3-5, 6-8) & ALL 7 Topics!
 */
(function (global) {
  'use strict';

  var BATTLE_GAMES = [
    { id: 'boat', icon: '🚤', name: 'Vallam Kali', sub: 'Boat Race · First to 7', target: 7 },
    { id: 'spacerace', icon: '🚀', name: 'Space Race', sub: 'Rocket Duel · First to 7', target: 7 },
    { id: 'tug', icon: '🪢', name: 'Vadamvali', sub: 'Tug of War · Pull to Win!', target: 5 }
  ];

  var BATTLE_TEXT = {
    en: {
      mode1: '1-Player HD Games',
      mode2: '2-Player Battle',
      p1: 'Player 1',
      p2: 'Player 2',
      score: 'Score',
      go: 'GO',
      clear: 'C',
      wins: 'Wins!',
      rematch: 'Rematch',
      lobby: 'Back to Lobby',
      pickBattle: 'PICK A 2-PLAYER BATTLE',
      startBattle: 'Start Battle',
      boatGoal: 'Answer fast to row your Chundan Vallam to the finish!',
      spaceGoal: 'Answer fast to launch your rocket to the Moon first!',
      tugGoal: 'Pull the golden knot to your side to win Vadamvali!',
      boat: 'Vallam Kali',
      spacerace: 'Space Race',
      tug: 'Vadamvali'
    },
    ml: {
      mode1: '1-പ്ലെയർ HD ഗെയിമുകൾ',
      mode2: '2-പ്ലെയർ ബാറ്റിൽ',
      p1: 'കളിക്കാരൻ 1',
      p2: 'കളിക്കാരൻ 2',
      score: 'സ്കോർ',
      go: 'GO',
      clear: 'C',
      wins: 'വിജയിച്ചു!',
      rematch: 'വീണ്ടും കളിക്കൂ',
      lobby: 'ലോബിയിലേക്ക്',
      pickBattle: '2-പ്ലെയർ ഗെയിം തിരഞ്ഞെടുക്കൂ',
      startBattle: 'മത്സരം തുടങ്ങൂ',
      boatGoal: 'ശരിയുത്തരം നൽകി ചുണ്ടൻവള്ളം ആദ്യം ഫിനിഷിലെത്തിക്കൂ!',
      spaceGoal: 'വേഗത്തിൽ ഉത്തരം നൽകി റോക്കറ്റ് ആദ്യം ചന്ദ്രനിൽ എത്തിക്കൂ!',
      tugGoal: 'കയർ നിങ്ങളുടെ ഭാഗത്തേക്ക് വലിച്ച് വടംവലി ജയിക്കൂ!',
      boat: 'വള്ളംകളി',
      spacerace: 'സ്പേസ് റേസ്',
      tug: 'വടംവലി'
    },
    hi: {
      mode1: '1-प्लेयर HD गेम्स',
      mode2: '2-प्लेयर बैटल',
      p1: 'खिलाड़ी 1',
      p2: 'खिलाड़ी 2',
      score: 'स्कोर',
      go: 'GO',
      clear: 'C',
      wins: 'जीते!',
      rematch: 'फिर से खेलें',
      lobby: 'लॉबी में जाएं',
      pickBattle: '2-प्लेयर बैटल चुनें',
      startBattle: 'बैटल शुरू करें',
      boatGoal: 'सही उत्तर देकर अपनी नाव पहले फ़िनिश तक पहुँचाएँ!',
      spaceGoal: 'तेज़ उत्तर देकर अपना रॉकेट पहले चाँद पर पहुँचाएँ!',
      tugGoal: 'रस्सी अपनी ओर खींचकर जीतें!',
      boat: 'बोट रेस',
      spacerace: 'स्पेस रेस',
      tug: 'रस्साकशी'
    },
    ta: {
      mode1: '1-வீரர் HD விளையாட்டுகள்',
      mode2: '2-வீரர் போட்டி',
      p1: 'வீரர் 1',
      p2: 'வீரர் 2',
      score: 'மதிப்பெண்',
      go: 'GO',
      clear: 'C',
      wins: 'வெற்றி!',
      rematch: 'மீண்டும் விளையாடு',
      lobby: 'முகப்புக்குச் செல்',
      pickBattle: '2-வீரர் போட்டியைத் தேர்ந்தெடுக்கவும்',
      startBattle: 'போட்டியைத் தொடங்கு',
      boatGoal: 'சரியான விடை அளித்து படகை முதலில் இலக்கிற்குச் செலுத்துங்கள்!',
      spaceGoal: 'வேகமாக விடையளித்து ராக்கெட்டை நிலவுக்கு முதலில் அனுப்புங்கள்!',
      tugGoal: 'கயிற்றை உங்கள் பக்கம் இழுத்து வெல்லுங்கள்!',
      boat: 'படகுப் போட்டி',
      spacerace: 'விண்வெளிப் போட்டி',
      tug: 'கயிறு இழுத்தல்'
    },
    te: {
      mode1: '1-ప్లేయర్ HD గేమ్‌లు',
      mode2: '2-ప్లేయర్ బ్యాటిల్',
      p1: 'ప్లేయర్ 1',
      p2: 'ప్లేయర్ 2',
      score: 'స్కోర్',
      go: 'GO',
      clear: 'C',
      wins: 'గెలిచారు!',
      rematch: 'మళ్లీ ఆడు',
      lobby: 'లాబీకి వెళ్ళు',
      pickBattle: '2-ప్లేయర్ గేమ్ ఎంచుకోండి',
      startBattle: 'బ్యాటిల్ ప్రారంభించు',
      boatGoal: 'సరైన జవాబు ఇచ్చి మీ పడవను ముందుగా గమ్యానికి చేర్చండి!',
      spaceGoal: 'వేగంగా జవాబు ఇచ్చి రాకెట్‌ను ముందుగా చంద్రుని వద్దకు పంపండి!',
      tugGoal: 'తాడును మీ వైపు లాగి గెలవండి!',
      boat: 'బోట్ రేస్',
      spacerace: 'స్పేస్ రేస్',
      tug: 'తాడులాగుడు'
    }
  };

  function getLang() {
    return typeof global.sbgLang === 'function' ? global.sbgLang() : 'en';
  }
  function T() {
    return BATTLE_TEXT[getLang()] || BATTLE_TEXT.en;
  }

  var mode = 'single'; // 'single' | 'battle'
  var pickedGame = 'boat';
  var battle = null;

  function genQ(section, world) {
    if (typeof global.fmGenerate === 'function') {
      return global.fmGenerate(section, world);
    }
    var a = 2 + Math.floor(Math.random() * 8);
    var b = 1 + Math.floor(Math.random() * 9);
    return { text: a + ' + ' + b + ' = ?', answer: a + b };
  }

  function playSfx(kind) {
    if (global.sbgHD && typeof global.sbgHD.playSound === 'function') {
      if (kind === 'right') global.sbgHD.playSound('tap-pop', 2);
      else if (kind === 'win') global.sbgHD.playSound('combo', 5);
      else if (kind === 'boat') global.sbgHD.playSound('frog-splash', 1);
      else if (kind === 'rocket') global.sbgHD.playSound('rocket-blast', 2);
      else global.sbgHD.playSound('wrong', 0);
    } else if (typeof global.sbgSound === 'function') {
      global.sbgSound(kind === 'wrong' ? 'wrong' : 'correct');
    }
  }

  function modeSwitchHtml() {
    var t = T();
    return '<div class="sbg-mode-switch" role="tablist" aria-label="Game Mode">' +
      '<button type="button" role="tab" aria-selected="' + (mode === 'single') + '" class="' + (mode === 'single' ? 'is-active' : '') + '" onclick="sbgBattle.setMode(\'single\')">👤 ' + t.mode1 + '</button>' +
      '<button type="button" role="tab" aria-selected="' + (mode === 'battle') + '" class="' + (mode === 'battle' ? 'is-active is-battle' : '') + '" onclick="sbgBattle.setMode(\'battle\')">⚔️ ' + t.mode2 + '</button>' +
      '</div>';
  }

  function battleCardsHtml() {
    var t = T();
    return '<div class="sbg-battle-grid">' + BATTLE_GAMES.map(function (g) {
      var sel = pickedGame === g.id;
      return '<button type="button" class="sbg-battle-card' + (sel ? ' sbg-sel' : '') + '" aria-pressed="' + sel + '" onclick="sbgBattle.pickGame(\'' + g.id + '\')">' +
        '<span class="sbg-bico" aria-hidden="true">' + g.icon + '</span>' +
        '<b>' + (t[g.id] || g.name) + '</b>' +
        '<span>' + g.sub + '</span></button>';
    }).join('') + '</div>';
  }

  function setMode(next) {
    mode = (next === 'battle') ? 'battle' : 'single';
    if (typeof global.sbgRender === 'function') global.sbgRender();
  }

  function pickGame(id) {
    pickedGame = id;
    if (typeof global.sbgRender === 'function') global.sbgRender();
  }

  function boatSvg(hull, stripe) {
    return '<svg viewBox="0 0 64 118" aria-hidden="true">' +
      '<path d="M32 4 C20 26 14 54 18 92 L32 114 L46 92 C50 54 44 26 32 4 Z" fill="' + hull + '" stroke="#fef08a" stroke-width="2.5"/>' +
      '<path d="M32 14 C25 32 22 56 24 88 L32 102 L40 88 C42 56 39 32 32 14 Z" fill="' + stripe + '"/>' +
      '<line x1="12" y1="42" x2="52" y2="42" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="10" y1="62" x2="54" y2="62" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="12" y1="80" x2="52" y2="80" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="32" cy="52" r="5" fill="#fff"/></svg>';
  }

  function rocketSvg(c1, c2) {
    return '<svg viewBox="0 0 64 112" aria-hidden="true">' +
      '<path class="bt-flame" d="M23 82 Q32 110 41 82 Z" fill="#fb923c"/>' +
      '<path d="M18 62 L6 86 L20 78 Z" fill="' + c2 + '"/>' +
      '<path d="M46 62 L58 86 L44 78 Z" fill="' + c2 + '"/>' +
      '<path d="M32 6 C18 24 16 52 19 82 L45 82 C48 52 46 24 32 6 Z" fill="' + c1 + '" stroke="#fff" stroke-width="2"/>' +
      '<path d="M32 6 C23 18 20 30 20 34 L44 34 C44 30 41 18 32 6 Z" fill="' + c2 + '"/>' +
      '<circle cx="32" cy="52" r="8" fill="#0f172a"/><circle cx="32" cy="52" r="5.5" fill="#7dd3fc"/></svg>';
  }

  function centerArenaHtml(st) {
    var t = T();
    var p1Pct = Math.min(82, 4 + (st.p1.score / st.target) * 78);
    var p2Pct = Math.min(82, 4 + (st.p2.score / st.target) * 78);

    if (st.game === 'boat') {
      return '<div class="bt-arena bt-boat" id="btArena">' +
        '<div class="bt-finish-line"><span>🏁 FINISH</span></div>' +
        '<div class="bt-lane bt-lane-1"><div class="bt-mover" id="btMover1" style="bottom:' + p1Pct + '%">' + boatSvg('#0284c7', '#38bdf8') + '</div></div>' +
        '<div class="bt-lane-divider"></div>' +
        '<div class="bt-lane bt-lane-2"><div class="bt-mover" id="btMover2" style="bottom:' + p2Pct + '%">' + boatSvg('#ea580c', '#fbbf24') + '</div></div>' +
        '</div>';
    }
    if (st.game === 'spacerace') {
      return '<div class="bt-arena bt-space" id="btArena">' +
        '<div class="bt-moon">🌕</div>' +
        '<div class="bt-lane"><div class="bt-mover" id="btMover1" style="bottom:' + p1Pct + '%">' + rocketSvg('#38bdf8', '#1d4ed8') + '</div></div>' +
        '<div class="bt-lane-divider is-space"></div>' +
        '<div class="bt-lane"><div class="bt-mover" id="btMover2" style="bottom:' + p2Pct + '%">' + rocketSvg('#fbbf24', '#dc2626') + '</div></div>' +
        '</div>';
    }
    // Vadamvali (Tug of War)
    var tugPct = 50 + (st.tugPos / st.target) * 34; // negative pulls left (P1), positive pulls right (P2)
    return '<div class="bt-arena bt-tug" id="btArena">' +
      '<div class="bt-tug-goal is-p1">' + t.p1 + '</div>' +
      '<div class="bt-tug-goal is-p2">' + t.p2 + '</div>' +
      '<div class="bt-tug-center-line"></div>' +
      '<div class="bt-rope-wrap">' +
      '<div class="bt-rope" id="btRope" style="left:' + tugPct + '%">' +
      '<span class="bt-team is-left">🧑‍🤝‍🧑</span>' +
      '<span class="bt-knot">🚩</span>' +
      '<span class="bt-team is-right">🧑‍🤝‍🧑</span>' +
      '</div></div>' +
      '<div class="bt-tug-score">' + Math.abs(st.tugPos) + ' / ' + st.target + '</div>' +
      '</div>';
  }

  function keypadHtml(pNum, st) {
    var t = T();
    var p = pNum === 1 ? st.p1 : st.p2;
    var allowNeg = st.section === 'integers';
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'GO'];
    var kHtml = keys.map(function (k) {
      var cls = 'bt-key' + (k === 'C' ? ' is-clear' : k === 'GO' ? ' is-go' : '');
      return '<button type="button" class="' + cls + '" onpointerdown="sbgBattle.key(' + pNum + ',\'' + k + '\',event)">' + (k === 'C' ? t.clear : k === 'GO' ? t.go : k) + '</button>';
    }).join('');
    var negBtn = allowNeg
      ? '<button type="button" class="bt-neg-btn" onpointerdown="sbgBattle.key(' + pNum + ',\'-\',event)">± Negative (−)</button>'
      : '';
    var scoreText = st.game === 'tug'
      ? (t.score + ': ' + p.score)
      : (t.score + ': ' + p.score + ' / ' + st.target);
    return '<div class="bt-pad bt-p' + pNum + '" id="btPad' + pNum + '">' +
      '<div class="bt-p-badge">' + (pNum === 1 ? '🔵 ' + t.p1 : '🟠 ' + t.p2) + '</div>' +
      '<div class="bt-q" id="btQ' + pNum + '">' + p.q.text + '</div>' +
      '<div class="bt-input" id="btIn' + pNum + '" aria-live="polite">' + (p.input || '&nbsp;') + '</div>' +
      '<div class="bt-keys">' + kHtml + '</div>' + negBtn +
      '<div class="bt-score" id="btScore' + pNum + '">' + scoreText + '</div>' +
      '</div>';
  }

  function render() {
    var st = battle;
    if (!st) return;
    var t = T();
    var player = document.getElementById('fmPlayer');
    if (!player) return;
    var setup = document.getElementById('fmSetup');
    if (setup) setup.style.display = 'none';
    player.style.display = 'block';

    var winHtml = '';
    if (st.winner) {
      var wName = st.winner === 1 ? ('🔵 ' + t.p1) : ('🟠 ' + t.p2);
      winHtml = '<div class="bt-win-overlay">' +
        (typeof global.sbgConfetti === 'function' ? global.sbgConfetti() : '') +
        '<div class="bt-win-card">' +
        '<div class="bt-win-trophy">🏆</div>' +
        '<h2>' + wName + ' ' + t.wins + '</h2>' +
        '<p>' + t.p1 + ': <b>' + st.p1.score + '</b> &nbsp;•&nbsp; ' + t.p2 + ': <b>' + st.p2.score + '</b></p>' +
        '<div class="bt-win-btns">' +
        '<button type="button" class="sbg-play-cta" onclick="sbgBattle.rematch()">🔄 ' + t.rematch + '</button>' +
        '<button type="button" class="bt-lobby-btn" onclick="sbgBattle.quit()">← ' + t.lobby + '</button>' +
        '</div></div></div>';
    }

    player.innerHTML =
      '<div class="bt-stage" id="btStage">' +
      '<div class="bt-head">' +
      '<span>⚔️ ' + (t[st.game] || st.game) + '</span>' +
      '<span class="bt-goal">' + (t[st.game + 'Goal'] || '') + '</span>' +
      '<button type="button" class="bt-exit" onclick="sbgBattle.quit()">✕ ' + t.lobby + '</button>' +
      '</div>' +
      '<div class="bt-board">' +
      keypadHtml(1, st) +
      centerArenaHtml(st) +
      keypadHtml(2, st) +
      '</div>' + winHtml + '</div>';
  }

  function start(gameId) {
    var pick = global.sbgPick || { world: 1, section: 'addition' };
    var gId = gameId || pickedGame || 'boat';
    var meta = BATTLE_GAMES.filter(function (g) { return g.id === gId; })[0] || BATTLE_GAMES[0];
    pickedGame = meta.id;
    battle = {
      game: meta.id,
      target: meta.target,
      world: pick.world || 1,
      section: pick.section || 'addition',
      tugPos: 0,
      winner: 0,
      p1: { q: genQ(pick.section || 'addition', pick.world || 1), input: '', score: 0 },
      p2: { q: genQ(pick.section || 'addition', pick.world || 1), input: '', score: 0 }
    };
    if (typeof global.sbgSyncTopBar === 'function') global.sbgSyncTopBar();
    render();
  }

  function rematch() {
    if (!battle) return;
    start(battle.game);
  }

  function quit() {
    battle = null;
    var player = document.getElementById('fmPlayer');
    var setup = document.getElementById('fmSetup');
    if (player) { player.innerHTML = ''; player.style.display = 'none'; }
    if (setup) setup.style.display = '';
    if (typeof global.sbgRender === 'function') global.sbgRender();
    if (typeof global.sbgSyncTopBar === 'function') global.sbgSyncTopBar();
  }

  function pulsePad(pNum, cls) {
    var el = document.getElementById('btPad' + pNum);
    if (!el) return;
    el.classList.remove('is-good', 'is-bad');
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, 360);
  }

  function key(pNum, k, ev) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    var st = battle;
    if (!st || st.winner) return;
    var p = pNum === 1 ? st.p1 : st.p2;
    var t = T();

    if (k === 'C') {
      p.input = '';
    } else if (k === '-') {
      p.input = p.input.indexOf('-') === 0 ? p.input.slice(1) : '-' + p.input;
    } else if (k === 'GO') {
      if (p.input === '' || p.input === '-') return;
      var val = Number(p.input);
      if (val === p.q.answer) {
        p.score++;
        p.input = '';
        pulsePad(pNum, 'is-good');
        if (st.game === 'tug') {
          st.tugPos += (pNum === 1 ? -1 : 1);
          playSfx('right');
          var rope = document.getElementById('btRope');
          if (rope) rope.style.left = (50 + (st.tugPos / st.target) * 34) + '%';
          var ts = document.querySelector('.bt-tug-score');
          if (ts) ts.textContent = Math.abs(st.tugPos) + ' / ' + st.target;
          if (Math.abs(st.tugPos) >= st.target) {
            st.winner = st.tugPos < 0 ? 1 : 2;
            playSfx('win');
            render();
            return;
          }
        } else {
          playSfx(st.game === 'boat' ? 'boat' : 'rocket');
          var mv = document.getElementById('btMover' + pNum);
          if (mv) mv.style.bottom = Math.min(82, 4 + (p.score / st.target) * 78) + '%';
          if (p.score >= st.target) {
            st.winner = pNum;
            playSfx('win');
            render();
            return;
          }
        }
        p.q = genQ(st.section, st.world);
        var qEl = document.getElementById('btQ' + pNum);
        if (qEl) qEl.textContent = p.q.text;
        var scEl = document.getElementById('btScore' + pNum);
        if (scEl) scEl.textContent = st.game === 'tug' ? (t.score + ': ' + p.score) : (t.score + ': ' + p.score + ' / ' + st.target);
      } else {
        p.input = '';
        pulsePad(pNum, 'is-bad');
        playSfx('wrong');
      }
    } else if (p.input.length < 5) {
      p.input += k;
    }

    var inEl = document.getElementById('btIn' + pNum);
    if (inEl) inEl.innerHTML = p.input || '&nbsp;';
  }

  global.sbgBattle = {
    getMode: function () { return mode; },
    getPickedGame: function () { return pickedGame; },
    isActive: function () { return !!battle; },
    modeSwitchHtml: modeSwitchHtml,
    battleCardsHtml: battleCardsHtml,
    setMode: setMode,
    pickGame: pickGame,
    start: start,
    rematch: rematch,
    quit: quit,
    key: key,
    T: T
  };
})(window);
