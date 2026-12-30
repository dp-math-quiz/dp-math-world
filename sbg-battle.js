/* DP MATH WORLD — Strong Base Maths 2-Player Battle 2.0 (sbg-battle.js)
 * All-India Smartboard Edition — Multi-Touch Simultaneous Play!
 *   1. Vallam Kali  (Kerala Snake Boat Race)   — First to 10
 *   2. Patangbaazi  (North India Kite Battle)  — First to 10
 *   3. Space Race   (ISRO Rocket Duel)         — First to 10
 *   4. Vadamvali    (Classic Tug of War)       — Pull 6
 * Includes Easy / Moderate / Hard difficulty + animated 3-2-1-GO countdown!
 */
(function (global) {
  'use strict';

  var BATTLE_GAMES = [
    { id: 'boat', icon: '🚤', name: 'Vallam Kali', sub: 'Kerala Boat Race · First to 10', target: 10 },
    { id: 'kite', icon: '🪁', name: 'Patangbaazi', sub: 'Kite Battle · First to 10', target: 10 },
    { id: 'gilli', icon: '🪵', name: 'Gilli Danda', sub: 'Village Classic · First to 10', target: 10 },
    { id: 'kancha', icon: '🔮', name: 'Kancha', sub: 'Glass Marbles · First to 10', target: 10 },
    { id: 'spacerace', icon: '🚀', name: 'Space Race', sub: 'Rocket Duel · First to 10', target: 10 },
    { id: 'tug', icon: '🪢', name: 'Vadamvali', sub: 'Tug of War · Pull 6', target: 6 }
  ];

  var BATTLE_TEXT = {
    en: {
      mode1: '1-Player HD Games', mode2: '2-Player Battle',
      diffLabel: 'DIFFICULTY', easy: 'Easy', moderate: 'Moderate', hard: 'Hard',
      p1: 'Player 1', p2: 'Player 2', score: 'Score', go: 'GO', clear: 'C',
      wins: 'Wins!', rematch: 'Rematch', lobby: 'Back to Lobby',
      pickBattle: 'PICK A 2-PLAYER BATTLE', startBattle: 'Start Battle',
      boatGoal: 'Row your Chundan Vallam to the finish! First to 10 wins!',
      kiteGoal: 'Soar your festive Patang higher! First to 10 wins!',
      gilliGoal: 'Flip your Gilli past the 100m flag! First to 10 wins!',
      kanchaGoal: 'Roll your glass Kancha into the golden ring! First to 10 wins!',
      spaceGoal: 'Blast your rocket to the Moon first! First to 10 wins!',
      tugGoal: 'Pull the golden knot to your side! Pull 6 to win!',
      boat: 'Vallam Kali', kite: 'Patangbaazi', gilli: 'Gilli Danda', kancha: 'Kancha', spacerace: 'Space Race', tug: 'Vadamvali',
      vsComputer: 'Play with Computer', vsPlayer: 'Play with Another Player', computer: 'Computer', thinking: '🤖 thinking…',
      cdGo: 'GO! 🏁'
    },
    ml: {
      mode1: '1-Player HD Games', mode2: '2-Player Battle',
      diffLabel: 'ലെവൽ', easy: 'ഈസി', moderate: 'മോഡറേറ്റ്', hard: 'ഹാർഡ്',
      p1: 'കളിക്കാരൻ 1', p2: 'കളിക്കാരൻ 2', score: 'സ്കോർ', go: 'GO', clear: 'C',
      wins: 'വിജയിച്ചു!', rematch: 'വീണ്ടും കളിക്കൂ', lobby: 'ലോബിയിലേക്ക്',
      pickBattle: '2-പ്ലെയർ ഗെയിം തിരഞ്ഞെടുക്കൂ', startBattle: 'മത്സരം തുടങ്ങൂ',
      boatGoal: 'ചുണ്ടൻവള്ളം ആദ്യം ഫിനിഷിലെത്തിക്കൂ! ആദ്യം 10!',
      kiteGoal: 'നിങ്ങളുടെ പട്ടം ഉയരത്തിൽ പറത്തൂ! ആദ്യം 10!',
      gilliGoal: 'ഗില്ലി അടിച്ച് 100m കൊടിയിലേക്ക് എത്തിക്കൂ! ആദ്യം 10!',
      kanchaGoal: 'നിങ്ങളുടെ ഗോലി സ്വർണ്ണ വട്ടത്തിലേക്ക് ഉരുട്ടൂ! ആദ്യം 10!',
      spaceGoal: 'റോക്കറ്റ് ആദ്യം ചന്ദ്രനിൽ എത്തിക്കൂ! ആദ്യം 10!',
      tugGoal: 'കയർ നിങ്ങളുടെ ഭാഗത്തേക്ക് വലിക്കൂ! 6 വലിച്ചാൽ വിജയം!',
      boat: 'വള്ളംകളി', kite: 'പട്ടംപറത്തൽ', gilli: 'ഗില്ലി ദണ്ഡ', kancha: 'ഗോലികളി (കഞ്ചാ)', spacerace: 'സ്പേസ് റേസ്', tug: 'വടംവലി',
      vsComputer: 'Computer-നോട് കളിക്കൂ', vsPlayer: 'മറ്റൊരു കളിക്കാരനോട്', computer: 'Computer', thinking: '🤖 ആലോചിക്കുന്നു…',
      cdGo: 'GO! 🏁'
    },
    hi: {
      mode1: '1-प्लेयर HD गेम्स', mode2: '2-प्लेयर बैटल',
      diffLabel: 'स्तर', easy: 'आसान', moderate: 'मध्यम', hard: 'कठिन',
      p1: 'खिलाड़ी 1', p2: 'खिलाड़ी 2', score: 'स्कोर', go: 'GO', clear: 'C',
      wins: 'जीते!', rematch: 'फिर से खेलें', lobby: 'लॉबी में जाएं',
      pickBattle: '2-प्लेयर बैटल चुनें', startBattle: 'बैटल शुरू करें',
      boatGoal: 'अपनी नाव पहले फ़िनिश तक पहुँचाएँ! पहले 10!',
      kiteGoal: 'अपनी पतंग सबसे ऊँची उड़ाएँ! पहले 10!',
      gilliGoal: 'डंडे से गिल्ली को 100m झंडे तक उड़ाएँ! पहले 10!',
      kanchaGoal: 'अपना कंचा सुनहरे गोल घेरे में पहुँचाएँ! पहले 10!',
      spaceGoal: 'अपना रॉकेट पहले चाँद पर पहुँचाएँ! पहले 10!',
      tugGoal: 'रस्सी अपनी ओर खींचें! 6 पर जीत!',
      boat: 'बोट रेस', kite: 'पतंगबाज़ी', gilli: 'गिल्ली-डंडा', kancha: 'कंचा (गोली)', spacerace: 'स्पेस रेस', tug: 'रस्साकशी',
      cdGo: 'GO! 🏁'
    },
    ta: {
      mode1: '1-வீரர் HD விளையாட்டுகள்', mode2: '2-வீரர் போட்டி',
      diffLabel: 'நிலை', easy: 'எளிது', moderate: 'நடுத்தரம்', hard: 'கடினம்',
      p1: 'வீரர் 1', p2: 'வீரர் 2', score: 'மதிப்பெண்', go: 'GO', clear: 'C',
      wins: 'வெற்றி!', rematch: 'மீண்டும் விளையாடு', lobby: 'முகப்புக்குச் செல்',
      pickBattle: '2-வீரர் போட்டியைத் தேர்ந்தெடுக்கவும்', startBattle: 'போட்டியைத் தொடங்கு',
      boatGoal: 'படகை முதலில் இலக்கிற்குச் செலுத்துங்கள்! முதலில் 10!',
      kiteGoal: 'உங்கள் பட்டத்தை உயரப் பறக்கவிடுங்கள்! முதலில் 10!',
      gilliGoal: 'கிட்டிப்புல்லை 100m கொடி வரை அடியுங்கள்! முதலில் 10!',
      kanchaGoal: 'உங்கள் கோலிக்குண்டை தங்க வளையத்திற்குள் உருட்டுங்கள்! முதலில் 10!',
      spaceGoal: 'ராக்கெட்டை நிலவுக்கு முதலில் அனுப்புங்கள்! முதலில் 10!',
      tugGoal: 'கயிற்றை உங்கள் பக்கம் இழுங்கள்! 6 இல் வெற்றி!',
      boat: 'படகுப் போட்டி', kite: 'பட்டம் பறத்தல்', gilli: 'கில்லி தண்டா', kancha: 'கோலிக்குண்டு', spacerace: 'விண்வெளிப் போட்டி', tug: 'கயிறு இழுத்தல்',
      cdGo: 'GO! 🏁'
    },
    te: {
      mode1: '1-ప్లేయర్ HD గేమ్‌లు', mode2: '2-ప్లేయర్ బ్యాటిల్',
      diffLabel: 'స్థాయి', easy: 'సులభం', moderate: 'మధ్యస్థం', hard: 'కఠినం',
      p1: 'ప్లేయర్ 1', p2: 'ప్లేయర్ 2', score: 'స్కోర్', go: 'GO', clear: 'C',
      wins: 'గెలిచారు!', rematch: 'మళ్లీ ఆడు', lobby: 'లాబీకి వెళ్ళు',
      pickBattle: '2-ప్లేయర్ గేమ్ ఎంచుకోండి', startBattle: 'బ్యాటిల్ ప్రారంభించు',
      boatGoal: 'మీ పడవను ముందుగా గమ్యానికి చేర్చండి! ముందుగా 10!',
      kiteGoal: 'మీ గాలిపటాన్ని ఎత్తుకు ఎగరవేయండి! ముందుగా 10!',
      gilliGoal: 'గిల్లిని 100m జెండా వద్దకు కొట్టండి! ముందుగా 10!',
      kanchaGoal: 'మీ గోలీని బంగారు వలయంలోకి దొర్లించండి! ముందుగా 10!',
      spaceGoal: 'రాకెట్‌ను ముందుగా చంద్రుని వద్దకు పంపండి! ముందుగా 10!',
      tugGoal: 'తాడును మీ వైపు లాగండి! 6 తో విజయం!',
      boat: 'బోట్ రేస్', kite: 'పతంగుల పోటీ', gilli: 'గిల్లి దండ', kancha: 'గోలీల ఆట', spacerace: 'స్పేస్ రేస్', tug: 'తాడులాగుడు',
      cdGo: 'GO! 🏁'
    }
  };

  function getLang() { return typeof global.sbgLang === 'function' ? global.sbgLang() : 'en'; }
  function T() { return BATTLE_TEXT[getLang()] || BATTLE_TEXT.en; }

  var mode = 'single';
  var opponent = 'player'; // 'player' = same-device 2P (classroom PIN default, unchanged); 'computer' = bot
  var botTimers = [];
  var BOT_LEVELS = {
    1: { minMs: 4500, maxMs: 7000, accuracy: 0.55 },
    2: { minMs: 3200, maxMs: 4800, accuracy: 0.75 },
    3: { minMs: 2000, maxMs: 3200, accuracy: 0.90 }
  };
  var pickedGame = 'boat';
  var difficulty = 1; // 1 = Easy, 2 = Moderate, 3 = Hard
  var battle = null;
  var cdTimer = null;

  function genQ(section, diff) {
    if (typeof global.fmGenerate === 'function') return global.fmGenerate(section, diff);
    var a = 2 + Math.floor(Math.random() * 8);
    var b = 1 + Math.floor(Math.random() * 9);
    return { text: a + ' + ' + b + ' = ?', answer: a + b };
  }

  function beep(freq, dur, vol) {
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (localStorage.getItem('dpStrongBaseSound') === 'off') return;
      if (!global.sbgAudioCtx) global.sbgAudioCtx = new AC();
      var ctx = global.sbgAudioCtx;
      if (ctx.state === 'suspended') ctx.resume();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(freq, ctx.currentTime);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(vol || 0.18, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime); o.stop(ctx.currentTime + dur + 0.05);
    } catch (e) {}
  }

  function playSfx(kind) {
    if (global.sbgHD && typeof global.sbgHD.playSound === 'function') {
      if (kind === 'right') global.sbgHD.playSound('tap-pop', 2);
      else if (kind === 'win') global.sbgHD.playSound('combo', 5);
      else if (kind === 'boat') global.sbgHD.playSound('frog-splash', 1);
      else if (kind === 'kite') global.sbgHD.playSound('balloon-pop', 2);
      else if (kind === 'rocket') global.sbgHD.playSound('rocket-blast', 2);
      else global.sbgHD.playSound('wrong', 0);
    }
  }

  function modeSwitchHtml() {
    var t = T();
    return '<div class="sbg-mode-switch" role="tablist" aria-label="Game Mode">' +
      '<button type="button" role="tab" aria-selected="' + (mode === 'single') + '" class="' + (mode === 'single' ? 'is-active' : '') + '" onclick="sbgBattle.setMode(\'single\')">👤 ' + t.mode1 + '</button>' +
      '<button type="button" role="tab" aria-selected="' + (mode === 'battle') + '" class="' + (mode === 'battle' ? 'is-active is-battle' : '') + '" onclick="sbgBattle.setMode(\'battle\')">⚔️ ' + t.mode2 + '</button>' +
      '</div>';
  }

  function diffSwitchHtml() {
    var t = T();
    var opts = [
      { v: 1, icon: '🟢', label: t.easy, cls: 'is-easy' },
      { v: 2, icon: '🟡', label: t.moderate, cls: 'is-mod' },
      { v: 3, icon: '🔴', label: t.hard, cls: 'is-hard' }
    ];
    return '<div class="sbg-diff-switch" role="group" aria-label="Difficulty">' +
      opts.map(function (o) {
        var act = difficulty === o.v;
        return '<button type="button" aria-pressed="' + act + '" class="' + o.cls + (act ? ' is-active' : '') + '" onclick="sbgBattle.setDifficulty(' + o.v + ')">' + o.icon + ' ' + o.label + '</button>';
      }).join('') + '</div>';
  }

  function battleCardsHtml() {
    var t = T();
    var guestBt = typeof global.dpGuestIsGuest === 'function' && global.dpGuestIsGuest();
    return '<div class="sbg-battle-grid">' + BATTLE_GAMES.filter(function (g) { return !guestBt || g.id === 'boat'; }).map(function (g) {
      var sel = pickedGame === g.id;
      var thumbMap = {
        boat: 'images/bt-boat-blue-3d.png',
        kite: 'images/bt-kite-blue-3d.png',
        gilli: 'images/bt-gilli-blue-3d.png',
        kancha: 'images/bt-kancha-blue-3d.png',
        spacerace: 'images/bt-rocket-blue-3d.png',
        tug: 'images/bt-tug-blue-3d.svg'
      };
      var icoHtml = thumbMap[g.id]
        ? '<img loading="lazy" class="sbg-bthumb' + (g.id === 'tug' ? ' is-wide' : '') + '" src="' + thumbMap[g.id] + '?v=20261226-sbgalive1" alt="" width="44" height="44" decoding="async"/>'
        : '<span class="sbg-bico" aria-hidden="true">' + g.icon + '</span>';
      return '<button type="button" class="sbg-battle-card' + (sel ? ' sbg-sel' : '') + '" aria-pressed="' + sel + '" onclick="sbgBattle.pickGame(\'' + g.id + '\')">' +
        icoHtml +
        '<b>' + (t[g.id] || g.name) + '</b>' +
        '<span>' + g.sub + '</span></button>';
    }).join('') + '</div>';
  }

  function opponentSwitchHtml() {
    var t = T();
    return '<div class="sbg-mode-switch sbg-opp-switch" role="tablist" aria-label="Opponent">' +
      '<button type="button" role="tab" aria-selected="' + (opponent === 'computer') + '" class="' + (opponent === 'computer' ? 'is-active' : '') + '" onclick="sbgBattle.setOpponent(\'computer\')">🤖 ' + (t.vsComputer || 'Play with Computer') + '</button>' +
      '<button type="button" role="tab" aria-selected="' + (opponent === 'player') + '" class="' + (opponent === 'player' ? 'is-active is-battle' : '') + '" onclick="sbgBattle.setOpponent(\'player\')">👥 ' + (t.vsPlayer || 'Play with Another Player') + '</button>' +
      '</div>';
  }
  function setOpponent(next) {
    opponent = (next === 'computer') ? 'computer' : 'player';
    if (typeof global.sbgRender === 'function') global.sbgRender();
  }
  function clearBotTimers() {
    botTimers.forEach(function (id) { clearTimeout(id); });
    botTimers = [];
  }
  function botDelayMs(level, rand) {
    var L = BOT_LEVELS[level] || BOT_LEVELS[1];
    return Math.round(L.minMs + (rand === undefined ? Math.random() : rand) * (L.maxMs - L.minMs));
  }
  function scheduleBot() {
    clearBotTimers();
    if (!battle || battle.opponent !== 'computer' || battle.winner || battle.countdown !== null) return;
    var id = setTimeout(botAnswer, botDelayMs(battle.difficulty));
    botTimers.push(id);
  }
  function botAnswer() {
    var st = battle;
    if (!st || st.opponent !== 'computer' || st.winner || st.countdown !== null) return;
    var L = BOT_LEVELS[st.difficulty] || BOT_LEVELS[1];
    var correct = Math.random() < L.accuracy;
    var ans = st.p2.q.answer;
    st.p2.input = String(correct ? ans : ans + (Math.random() < 0.5 ? 1 : -1));
    var inEl = document.getElementById('btIn2');
    if (inEl) inEl.innerHTML = st.p2.input;
    var id = setTimeout(function () { key(2, 'GO', null, true); }, 380);
    botTimers.push(id);
  }
  function setMode(next) {
    mode = (next === 'battle') ? 'battle' : 'single';
    if (typeof global.sbgRender === 'function') global.sbgRender();
  }
  function pickGame(id) {
    if (typeof global.dpGuestIsGuest === 'function' && global.dpGuestIsGuest() && id !== 'boat') {
      if (typeof global.dpRequireLogin === 'function') global.dpRequireLogin('foundation', 'foundation');
      return;
    }
    pickedGame = id;
    if (typeof global.sbgRender === 'function') global.sbgRender();
  }
  function setDifficulty(lvl) {
    difficulty = (lvl === 2 || lvl === 3) ? lvl : 1;
    if (typeof global.sbgRender === 'function') global.sbgRender();
  }

  /* Detailed 3D-shaded Kerala Chundan Vallam (snake boat) with gilded prow,
   * dark teak hull ribs, 6 pairs of uniformed rowers & animated wooden oars! */
  function chundanVallamSvg(jersey, accent, uid) {
    var rowers = '';
    var ys = [34, 44, 54, 64, 74, 84];
    for (var i = 0; i < ys.length; i++) {
      var y = ys[i];
      var animCls = i % 2 === 0 ? 'bt-oar-a' : 'bt-oar-b';
      rowers +=
        // animated wooden oars
        '<g class="' + animCls + '">' +
        '<line x1="20" y1="' + y + '" x2="3" y2="' + (y + 6) + '" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>' +
        '<ellipse cx="3" cy="' + (y + 6) + '" rx="2.6" ry="1.3" fill="#d97706" transform="rotate(24 3 ' + (y + 6) + ')"/>' +
        '<line x1="52" y1="' + y + '" x2="69" y2="' + (y + 6) + '" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>' +
        '<ellipse cx="69" cy="' + (y + 6) + '" rx="2.6" ry="1.3" fill="#d97706" transform="rotate(-24 69 ' + (y + 6) + ')"/>' +
        '</g>' +
        // left & right rower shoulders + white Kerala headband
        '<circle cx="28" cy="' + y + '" r="3.8" fill="' + jersey + '" stroke="#ffffff" stroke-width="0.9"/>' +
        '<circle cx="28" cy="' + (y - 1) + '" r="1.9" fill="#f2c49b"/>' +
        '<circle cx="44" cy="' + y + '" r="3.8" fill="' + jersey + '" stroke="#ffffff" stroke-width="0.9"/>' +
        '<circle cx="44" cy="' + (y - 1) + '" r="1.9" fill="#f2c49b"/>';
    }
    return '<svg viewBox="0 0 72 132" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="hull' + uid + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0%" stop-color="#3b1d0a"/><stop offset="35%" stop-color="#7c3f1c"/>' +
      '<stop offset="68%" stop-color="#5c2d11"/><stop offset="100%" stop-color="#291205"/></linearGradient>' +
      '<linearGradient id="gold' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#f59e0b"/>' +
      '<stop offset="100%" stop-color="#92400e"/></linearGradient>' +
      '<linearGradient id="wake' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="rgba(255,255,255,0.65)"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/></linearGradient>' +
      '</defs>' +
      // V-shaped water wake foam trailing behind the boat
      '<path class="bt-wake" d="M24 96 L8 130 L36 118 L64 130 L48 96 Z" fill="url(#wake' + uid + ')"/>' +
      // Main sculpted dark teak hull
      '<path d="M36 6 C25 22 19 46 20 82 C21 102 28 118 36 124 C44 118 51 102 52 82 C53 46 47 22 36 6 Z" fill="url(#hull' + uid + ')" stroke="url(#gold' + uid + ')" stroke-width="2.4"/>' +
      // Inner carved deck
      '<path d="M36 18 C28 32 25 52 25 80 C26 96 31 108 36 112 C41 108 46 96 47 80 C47 52 44 32 36 18 Z" fill="' + accent + '" opacity="0.28"/>' +
      // Raised gilded front prow (Aniyam) & ceremonial brass crest
      '<path d="M36 2 L31 19 L36 15 L41 19 Z" fill="url(#gold' + uid + ')"/>' +
      '<circle cx="36" cy="9" r="3" fill="#fef08a" stroke="#78350f" stroke-width="1"/>' +
      // Brass stern finial (Amaram/Chundan) + silk pennants
      '<circle cx="36" cy="117" r="4.5" fill="url(#gold' + uid + ')" stroke="#78350f" stroke-width="1"/>' +
      '<path d="M36 112 L27 104 L36 106 L45 104 Z" fill="' + jersey + '" stroke="#fde047" stroke-width="1"/>' +
      rowers +
      // Center helmsperson (Amarakkaran)
      '<circle cx="36" cy="96" r="4.4" fill="#fde047" stroke="#78350f" stroke-width="1"/>' +
      '<circle cx="36" cy="95" r="2.2" fill="#f2c49b"/>' +
      '</svg>';
  }

  /* Glossy 3D Festive Makar Sankranti Patang (Diamond Kite) */
  function patangSvg(c1, c2, uid) {
    return '<svg viewBox="0 0 80 128" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="pt' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + c1 + '"/><stop offset="100%" stop-color="' + c2 + '"/></linearGradient>' +
      '</defs>' +
      // Swirling festive tail ribbon + little bows
      '<path class="bt-kite-tail" d="M40 76 Q26 92 42 104 Q56 114 38 124" fill="none" stroke="' + c1 + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<polygon points="33,92 26,88 26,96" fill="#fde047"/><polygon points="33,92 40,88 40,96" fill="#fde047"/>' +
      '<polygon points="44,108 38,104 38,112" fill="#ffffff"/><polygon points="44,108 50,104 50,112" fill="#ffffff"/>' +
      // Kite diamond glossy body
      '<polygon points="40,6 72,42 40,76 8,42" fill="url(#pt' + uid + ')" stroke="#fef08a" stroke-width="2.6"/>' +
      // Specular inner facet
      '<polygon points="40,6 40,42 8,42" fill="rgba(255,255,255,0.22)"/>' +
      // Cross bamboo spars
      '<line x1="40" y1="6" x2="40" y2="76" stroke="#78350f" stroke-width="2"/>' +
      '<path d="M8 42 Q40 24 72 42" fill="none" stroke="#78350f" stroke-width="2"/>' +
      // Festive center diamond emblem
      '<polygon points="40,30 50,42 40,54 30,42" fill="#fef08a" stroke="#78350f" stroke-width="1.2"/>' +
      '<circle cx="40" cy="42" r="3.5" fill="' + c2 + '"/>' +
      '</svg>';
  }

  function rocketSvg(c1, c2, uid) {
    return '<svg viewBox="0 0 68 120" aria-hidden="true">' +
      '<defs><linearGradient id="rk' + uid + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0%" stop-color="#f8fafc"/><stop offset="40%" stop-color="' + c1 + '"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>' +
      '<path class="bt-flame" d="M23 88 Q34 118 45 88 Q34 100 23 88 Z" fill="#fb923c"/>' +
      '<path class="bt-flame" d="M28 88 Q34 106 40 88 Z" fill="#fef08a"/>' +
      '<path d="M18 66 L5 92 L21 84 Z" fill="' + c2 + '" stroke="#fef08a" stroke-width="1.2"/>' +
      '<path d="M50 66 L63 92 L47 84 Z" fill="' + c2 + '" stroke="#fef08a" stroke-width="1.2"/>' +
      '<path d="M34 6 C18 26 16 56 20 88 L48 88 C52 56 50 26 34 6 Z" fill="url(#rk' + uid + ')" stroke="#fff" stroke-width="1.8"/>' +
      '<path d="M34 6 C24 20 21 32 21 36 L47 36 C47 32 44 20 34 6 Z" fill="' + c2 + '"/>' +
      '<circle cx="34" cy="54" r="9.5" fill="#0f172a"/><circle cx="34" cy="54" r="6.8" fill="#7dd3fc"/>' +
      '<ellipse cx="31.5" cy="51.5" rx="2.2" ry="3.4" fill="rgba(255,255,255,.7)" transform="rotate(-22 31.5 51.5)"/></svg>';
  }

  /* Glossy 3D-shaded Hindi-heartland Gilli (double-tapered wooden peg) + motion trail */
  function gilliSvg(c1, c2, uid) {
    return '<svg viewBox="0 0 84 84" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="gl' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#fde68a"/><stop offset="48%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></linearGradient>' +
      '<linearGradient id="gband' + uid + '" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0%" stop-color="' + c1 + '"/><stop offset="100%" stop-color="' + c2 + '"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="42" cy="70" rx="22" ry="6" fill="rgba(67,20,7,0.28)"/>' +
      '<path d="M22 60 Q42 74 62 60" fill="none" stroke="rgba(254,240,138,0.65)" stroke-width="3" stroke-dasharray="4 4"/>' +
      '<g transform="rotate(-24 42 40)">' +
      '<polygon points="8,40 22,29 62,29 76,40 62,51 22,51" fill="url(#gl' + uid + ')" stroke="#fef3c7" stroke-width="1.8"/>' +
      '<rect x="31" y="29" width="22" height="22" fill="url(#gband' + uid + ')"/>' +
      '<rect x="39" y="29" width="6" height="22" fill="#fde047" opacity="0.88"/>' +
      '<line x1="20" y1="34" x2="64" y2="34" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/>' +
      '</g></svg>';
  }

  /* Glossy 3D Translucent Glass Kancha (Cat's-eye Marble) */
  function kanchaSvg(c1, c2, uid) {
    return '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<defs>' +
      '<radialGradient id="kn' + uid + '" cx="32%" cy="28%" r="72%">' +
      '<stop offset="0%" stop-color="#ffffff"/><stop offset="28%" stop-color="' + c1 + '"/>' +
      '<stop offset="76%" stop-color="' + c2 + '"/><stop offset="100%" stop-color="#0f172a"/></radialGradient>' +
      '<linearGradient id="krib' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#ffffff"/><stop offset="100%" stop-color="' + c1 + '"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="40" cy="68" rx="22" ry="6" fill="rgba(15,23,42,0.34)"/>' +
      '<circle cx="40" cy="39" r="27" fill="url(#kn' + uid + ')" stroke="rgba(255,255,255,0.7)" stroke-width="2"/>' +
      '<path d="M22 44 Q40 24 58 34 Q42 54 22 44 Z" fill="url(#krib' + uid + ')" opacity="0.82"/>' +
      '<path d="M27 52 Q42 40 54 48" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2.5" stroke-linecap="round"/>' +
      '<ellipse cx="30" cy="26" rx="8" ry="5" fill="rgba(255,255,255,0.78)" transform="rotate(-28 30 26)"/>' +
      '<circle cx="47" cy="24" r="2.6" fill="rgba(255,255,255,0.75)"/>' +
      '</svg>';
  }

  function centerArenaHtml(st) {
    var t = T();
    var p1Pct = Math.min(78, 3 + (st.p1.score / st.target) * 75);
    var p2Pct = Math.min(78, 3 + (st.p2.score / st.target) * 75);

    if (st.game === 'gilli') {
      var ticks = '<div class="bt-gilli-ticks" aria-hidden="true"><span>100m</span><span>75m</span><span>50m</span><span>25m</span><span>0m</span></div>';
      return '<div class="bt-arena bt-gilli" id="btArena">' +
        '<div class="bt-finish-line is-gilli"><span>🚩 100m BOUNDARY · ' + st.target + '</span></div>' +
        ticks +
        '<div class="bt-lane"><div class="bt-danda" style="bottom:2%"></div>' +
        '<div class="bt-mover bt-mover-gilli is-3d" id="btMover1" style="bottom:' + p1Pct + '%">' +
        '<img class="bt-asset-img" src="images/bt-gilli-blue-3d.png?v=20261226-sbgalive1" alt="Blue Gilli" draggable="false" decoding="async"/></div></div>' +
        '<div class="bt-lane-divider is-gilli"></div>' +
        '<div class="bt-lane"><div class="bt-danda is-p2" style="bottom:2%"></div>' +
        '<div class="bt-mover bt-mover-gilli is-3d" id="btMover2" style="bottom:' + p2Pct + '%">' +
        '<img class="bt-asset-img" src="images/bt-gilli-orange-3d.png?v=20261226-sbgalive1" alt="Orange Gilli" draggable="false" decoding="async"/></div></div>' +
        '</div>';
    }
    if (st.game === 'kancha') {
      return '<div class="bt-arena bt-kancha" id="btArena">' +
        '<div class="bt-kancha-pit" aria-hidden="true"><span>🏆 ' + st.target + '</span></div>' +
        '<div class="bt-kancha-ring" aria-hidden="true"></div>' +
        '<div class="bt-lane"><div class="bt-kancha-track" id="btStr1" style="height:' + (p1Pct + 4) + '%"></div>' +
        '<div class="bt-mover bt-mover-kancha is-3d" id="btMover1" style="bottom:' + p1Pct + '%">' +
        '<img class="bt-asset-img" src="images/bt-kancha-blue-3d.png?v=20261226-sbgalive1" alt="Blue Kancha" draggable="false" decoding="async"/></div></div>' +
        '<div class="bt-lane-divider is-kancha"></div>' +
        '<div class="bt-lane"><div class="bt-kancha-track is-p2" id="btStr2" style="height:' + (p2Pct + 4) + '%"></div>' +
        '<div class="bt-mover bt-mover-kancha is-3d" id="btMover2" style="bottom:' + p2Pct + '%">' +
        '<img class="bt-asset-img" src="images/bt-kancha-orange-3d.png?v=20261226-sbgalive1" alt="Orange Kancha" draggable="false" decoding="async"/></div></div>' +
        '</div>';
    }

    if (st.game === 'boat') {
      return '<div class="bt-arena bt-boat" id="btArena">' +
        '<div class="bt-finish-line"><span>🏁 FINISH · ' + st.target + '</span></div>' +
        '<div class="bt-bank is-l" aria-hidden="true">🌴<br/>🌴<br/>🌴<br/>🌴</div>' +
        '<div class="bt-bank is-r" aria-hidden="true">🌴<br/>🌴<br/>🌴<br/>🌴</div>' +
        '<div class="bt-lane bt-lane-1"><div class="bt-mover bt-mover-boat is-3d" id="btMover1" style="bottom:' + p1Pct + '%">' +
        '<span class="bt-boat-wake" aria-hidden="true"></span>' +
        '<img class="bt-boat-img" src="images/bt-boat-blue-3d.png?v=20261226-sbgalive1" alt="Blue Chundan Vallam" draggable="false" decoding="async"/></div></div>' +
        '<div class="bt-lane-divider"></div>' +
        '<div class="bt-lane bt-lane-2"><div class="bt-mover bt-mover-boat is-3d" id="btMover2" style="bottom:' + p2Pct + '%">' +
        '<span class="bt-boat-wake" aria-hidden="true"></span>' +
        '<img class="bt-boat-img" src="images/bt-boat-orange-3d.png?v=20261226-sbgalive1" alt="Orange Chundan Vallam" draggable="false" decoding="async"/></div></div>' +
        '</div>';
    }
  /* Cute illustrated kid standing at the bottom holding the wooden Charkhi (kite spool) */
  function kiteKidSvg(jersey, uid) {
    return '<svg class="bt-kite-kid" viewBox="0 0 64 78" aria-hidden="true">' +
      // Legs & shoes
      '<rect x="22" y="54" width="7" height="18" rx="3.5" fill="#1e293b"/>' +
      '<rect x="35" y="54" width="7" height="18" rx="3.5" fill="#1e293b"/>' +
      '<ellipse cx="25" cy="73" rx="5.5" ry="3.2" fill="#f8fafc"/>' +
      '<ellipse cx="39" cy="73" rx="5.5" ry="3.2" fill="#f8fafc"/>' +
      // Shirt/body leaning back cheerfully
      '<rect x="19" y="31" width="26" height="25" rx="9" fill="' + jersey + '" stroke="#fff" stroke-width="1.5"/>' +
      // Head looking up at the kite!
      '<circle cx="32" cy="19" r="12" fill="#f2c49b"/>' +
      '<path d="M20 17 Q24 5 36 8 Q44 9 44 18 Q36 12 20 17 Z" fill="#1f130d"/>' +
      '<circle cx="29" cy="17" r="1.8" fill="#1f130d"/><circle cx="37" cy="17" r="1.8" fill="#1f130d"/>' +
      '<path d="M29 24 Q33 27 37 23" fill="none" stroke="#9a3412" stroke-width="1.6" stroke-linecap="round"/>' +
      // Raised arms holding Charkhi (wooden kite spool)
      '<line x1="42" y1="36" x2="50" y2="26" stroke="' + jersey + '" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="22" y1="38" x2="46" y2="30" stroke="' + jersey + '" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="bt-charkhi">' +
      '<circle cx="51" cy="25" r="7" fill="#d97706" stroke="#fef3c7" stroke-width="1.6"/>' +
      '<rect x="49" y="19" width="4" height="12" rx="1" fill="#fef08a"/>' +
      '</g></svg>';
  }

    if (st.game === 'kite') {
      return '<div class="bt-arena bt-kite" id="btArena">' +
        '<div class="bt-clouds" aria-hidden="true"><span>☁️</span><span>☁️</span><span>☁️</span></div>' +
        '<div class="bt-finish-line is-sky"><span>☁️ SKY TOP · ' + st.target + '</span></div>' +
        '<div class="bt-lane"><div class="bt-kite-string" id="btStr1" style="height:' + (p1Pct + 8) + '%"></div>' +
        '<div class="bt-mover bt-mover-kite is-3d" id="btMover1" style="bottom:' + Math.max(12, p1Pct) + '%">' +
        '<img class="bt-asset-img bt-kite-float" src="images/bt-kite-blue-3d.png?v=20261226-sbgalive1" alt="Blue Patang" draggable="false" decoding="async"/></div>' +
        kiteKidSvg('#0284c7', 'kk1') + '</div>' +
        '<div class="bt-lane-divider is-kite"></div>' +
        '<div class="bt-lane"><div class="bt-kite-string is-p2" id="btStr2" style="height:' + (p2Pct + 8) + '%"></div>' +
        '<div class="bt-mover bt-mover-kite is-3d" id="btMover2" style="bottom:' + Math.max(12, p2Pct) + '%">' +
        '<img class="bt-asset-img bt-kite-float is-delay" src="images/bt-kite-orange-3d.png?v=20261226-sbgalive1" alt="Orange Patang" draggable="false" decoding="async"/></div>' +
        kiteKidSvg('#ea580c', 'kk2') + '</div>' +
        '</div>';
    }
    if (st.game === 'spacerace') {
      return '<div class="bt-arena bt-space" id="btArena">' +
        '<div class="bt-moon">🌕</div>' +
        '<div class="bt-lane"><div class="bt-mover bt-mover-rocket is-3d" id="btMover1" style="bottom:' + p1Pct + '%">' +
        '<img class="bt-asset-img" src="images/bt-rocket-blue-3d.png?v=20261226-sbgalive1" alt="Blue Rocket" draggable="false" decoding="async"/></div></div>' +
        '<div class="bt-lane-divider is-space"></div>' +
        '<div class="bt-lane"><div class="bt-mover bt-mover-rocket is-3d" id="btMover2" style="bottom:' + p2Pct + '%">' +
        '<img class="bt-asset-img" src="images/bt-rocket-orange-3d.png?v=20261226-sbgalive1" alt="Orange Rocket" draggable="false" decoding="async"/></div></div>' +
        '</div>';
    }
    var tugPct = 50 + (st.tugPos / st.target) * 16; // 6 pulls, small natural steps, kids stay on their side
    return '<div class="bt-arena bt-tug" id="btArena">' +
      '<div class="bt-tug-goal is-p1">🔵 ' + t.p1 + '</div>' +
      '<div class="bt-tug-goal is-p2">' + (st.opponent === 'computer' ? '🤖 ' + (t.computer || 'Computer') : '🟠 ' + t.p2) + '</div>' +
      '<div class="bt-tug-center-line"></div>' +
      '<div class="bt-rope-wrap">' +
      '<div class="bt-rope is-3d" id="btRope" style="left:' + tugPct + '%">' +
      '<img class="bt-tug-img is-left' + (st.winner === 1 ? ' is-winner' : '') + '" src="images/bt-tug-blue-3d.svg?v=20261226-vadamvali2" alt="Player 1 Team" draggable="false" decoding="async"/>' +
      '<span class="bt-rope-mid"><span class="bt-red-marker" aria-hidden="true"></span></span>' +
      '<img class="bt-tug-img is-right' + (st.winner === 2 ? ' is-winner' : '') + '" src="images/bt-tug-orange-3d.png?v=20261226-vadamvali2" alt="Player 2 Team" draggable="false" decoding="async"/>' +
      '</div></div>' +
      '<div class="bt-tug-score">' + Math.abs(st.tugPos) + ' / ' + st.target + '</div>' +
      '</div>';
  }

  function keypadHtml(pNum, st) {
    var t = T();
    var p = pNum === 1 ? st.p1 : st.p2;
    var allowNeg = st.section === 'integers';
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'GO'];
    var isBot = pNum === 2 && st.opponent === 'computer';
    var kHtml = keys.map(function (k) {
      var cls = 'bt-key' + (k === 'C' ? ' is-clear' : k === 'GO' ? ' is-go' : '');
      return '<button type="button" class="' + cls + '"' + (isBot ? ' disabled aria-disabled="true"' : '') + ' onpointerdown="sbgBattle.key(' + pNum + ',\'' + k + '\',event)">' + (k === 'C' ? t.clear : k === 'GO' ? t.go : k) + '</button>';
    }).join('');
    var negBtn = allowNeg ? '<button type="button" class="bt-neg-btn" onpointerdown="sbgBattle.key(' + pNum + ',\'-\',event)">± Negative (−)</button>' : '';
    var scoreText = st.game === 'tug' ? (t.score + ': ' + p.score) : (t.score + ': ' + p.score + ' / ' + st.target);
    return '<div class="bt-pad bt-p' + pNum + (isBot ? ' is-bot' : '') + '" id="btPad' + pNum + '">' +
      '<div class="bt-p-badge">' + (pNum === 1 ? '🔵 ' + t.p1 : isBot ? '🤖 ' + (t.computer || 'Computer') : '🟠 ' + t.p2) + '</div>' +
      (isBot ? '<div class="bt-bot-thinking">' + (t.thinking || '🤖 thinking…') + '</div>' : '') +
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

    var diffBadge = st.difficulty === 1 ? ('🟢 ' + t.easy) : st.difficulty === 2 ? ('🟡 ' + t.moderate) : ('🔴 ' + t.hard);

    var cdHtml = '';
    if (st.countdown !== null && st.countdown !== undefined) {
      var label = st.countdown > 0 ? String(st.countdown) : t.cdGo;
      cdHtml = '<div class="bt-countdown-overlay" id="btCountdown">' +
        '<div class="bt-cd-num' + (st.countdown === 0 ? ' is-go' : '') + '" id="btCdNum" style="display:block;opacity:1;color:' + (st.countdown === 0 ? '#4ade80' : '#fde047') + '">' + label + '</div>' +
        '</div>';
    }

    var winHtml = '';
    if (st.winner) {
      var wName = st.winner === 1 ? ('🔵 ' + t.p1) : st.opponent === 'computer' ? ('🤖 ' + (t.computer || 'Computer')) : ('🟠 ' + t.p2);
      winHtml = '<div class="bt-win-overlay">' +
        (typeof global.sbgConfetti === 'function' ? global.sbgConfetti() : '') +
        '<div class="bt-win-card">' +
        '<div class="bt-win-trophy">🏆</div>' +
        (typeof global.sbgPartyHtml === 'function' ? global.sbgPartyHtml(true) : '') +
        '<h2>' + wName + ' ' + t.wins + '</h2>' +
        '<p>' + t.p1 + ': <b>' + st.p1.score + '</b> &nbsp;•&nbsp; ' + (st.opponent === 'computer' ? (t.computer || 'Computer') : t.p2) + ': <b>' + st.p2.score + '</b></p>' +
        '<div class="bt-win-btns">' +
        '<button type="button" class="sbg-play-cta" onclick="sbgBattle.rematch()">🔄 ' + t.rematch + '</button>' +
        '<button type="button" class="bt-lobby-btn" onclick="sbgBattle.quit()">← ' + t.lobby + '</button>' +
        '</div></div></div>';
    }

    player.innerHTML =
      '<div class="bt-stage" id="btStage">' +
      '<div class="bt-head">' +
      '<span>⚔️ ' + (t[st.game] || st.game) + ' · ' + diffBadge + '</span>' +
      '<span class="bt-goal">' + (t[st.game + 'Goal'] || '') + '</span>' +
      '<button type="button" class="bt-exit" onclick="sbgBattle.quit()">✕ ' + t.lobby + '</button>' +
      '</div>' +
      '<div class="bt-board">' +
      keypadHtml(1, st) + centerArenaHtml(st) + keypadHtml(2, st) +
      '</div>' + cdHtml + winHtml + '</div>';
  }

  function runCountdown() {
    if (cdTimer) { clearInterval(cdTimer); cdTimer = null; }
    if (global.sbgAudio) global.sbgAudio.countdownStep(3);
    else beep(523, 0.14, 0.16);
    var ov0 = document.getElementById('btCountdown');
    if (ov0 && battle) {
      ov0.innerHTML = '<div class="bt-cd-num" id="btCdNum" style="display:block;opacity:1;color:#fde047">' + battle.countdown + '</div>';
    }
    cdTimer = setInterval(function () {
      if (!battle) { clearInterval(cdTimer); cdTimer = null; return; }
      battle.countdown--;
      var ov = document.getElementById('btCountdown');
      if (battle.countdown > 0) {
        if (global.sbgAudio) global.sbgAudio.countdownStep(battle.countdown);
        else beep(battle.countdown === 2 ? 622 : 740, 0.14, 0.17);
        if (ov) ov.innerHTML = '<div class="bt-cd-num" id="btCdNum" style="display:block;opacity:1;color:#fde047">' + battle.countdown + '</div>';
      } else if (battle.countdown === 0) {
        if (global.sbgAudio) {
          global.sbgAudio.countdownStep(0);
          global.sbgAudio.startAmbient(battle.game);
        } else { beep(1046, 0.34, 0.2); }
        if (ov) ov.innerHTML = '<div class="bt-cd-num is-go" id="btCdNum" style="display:block;opacity:1;color:#4ade80">' + T().cdGo + '</div>';
      } else {
        clearInterval(cdTimer); cdTimer = null;
        battle.countdown = null;
        if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
        scheduleBot();
      }
    }, 900);
  }

  function start(gameId) {
    // Guest Demo: Vallam Kali battle only (2-Player same device +
    // computer opponent, Addition); other battle games login-only.
    if (typeof global.dpGuestIsGuest === 'function' && global.dpGuestIsGuest() &&
        (gameId || pickedGame || 'boat') !== 'boat') {
      if (typeof global.dpRequireLogin === 'function') global.dpRequireLogin('foundation', 'foundation');
      return;
    }
    var pick = global.sbgPick || { world: 1, section: 'addition' };
    var gId = gameId || pickedGame || 'boat';
    var meta = BATTLE_GAMES.filter(function (g) { return g.id === gId; })[0] || BATTLE_GAMES[0];
    pickedGame = meta.id;
    clearBotTimers();
    battle = {
      opponent: opponent,
      game: meta.id,
      target: meta.target,
      difficulty: difficulty,
      world: pick.world || 1,
      section: pick.section || 'addition',
      tugPos: 0,
      winner: 0,
      countdown: 3,
      p1: { q: genQ(pick.section || 'addition', difficulty), input: '', score: 0 },
      p2: { q: genQ(pick.section || 'addition', difficulty), input: '', score: 0 }
    };
    if (typeof global.sbgSyncTopBar === 'function') global.sbgSyncTopBar();
    render();
    runCountdown();
  }

  function rematch() {
    if (!battle) return;
    start(battle.game);
  }

  function quit() {
    if (cdTimer) { clearInterval(cdTimer); cdTimer = null; }
    clearBotTimers();
    if (global.sbgAudio) {
      if (typeof global.sbgAudio.stopAll === 'function') global.sbgAudio.stopAll();
      else global.sbgAudio.stopAmbient();
    }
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

  function key(pNum, k, ev, fromBot) {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    var st = battle;
    if (!st || st.winner || st.countdown !== null) return;
    if (pNum === 2 && st.opponent === 'computer' && !fromBot) return;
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
          if (global.sbgAudio) global.sbgAudio.ropeTug(); else playSfx('right');
          var rope = document.getElementById('btRope');
          if (rope) rope.style.left = (50 + (st.tugPos / st.target) * 16) + '%';
          var arena = document.getElementById('btArena');
          if (arena) { arena.classList.remove('bt-pull-p1', 'bt-pull-p2'); void arena.offsetWidth; arena.classList.add(pNum === 1 ? 'bt-pull-p1' : 'bt-pull-p2'); }
          var ts = document.querySelector('.bt-tug-score');
          if (ts) ts.textContent = Math.abs(st.tugPos) + ' / ' + st.target;
          if (Math.abs(st.tugPos) >= st.target) {
            st.winner = st.tugPos < 0 ? 1 : 2;
            if (global.sbgAudio) global.sbgAudio.victoryCheer(st.winner); else playSfx('win');
            render();
            return;
          }
        } else {
          if (global.sbgAudio) {
            if (st.game === 'boat') global.sbgAudio.oarSplash(p.score >= 7);
            else if (st.game === 'kite') global.sbgAudio.kiteWhoosh();
            else if (st.game === 'gilli' && typeof global.sbgAudio.gilliHit === 'function') global.sbgAudio.gilliHit();
            else if (st.game === 'kancha' && typeof global.sbgAudio.kanchaClink === 'function') global.sbgAudio.kanchaClink();
            else global.sbgAudio.rocketTurbo();
          } else {
            playSfx(st.game === 'boat' ? 'boat' : st.game === 'kite' ? 'kite' : 'rocket');
          }
          var pct = Math.min(78, 3 + (p.score / st.target) * 75);
          var mv = document.getElementById('btMover' + pNum);
          if (mv) {
            mv.style.bottom = (st.game === 'kite' ? Math.max(12, pct) : pct) + '%';
            var popCls = st.game === 'gilli' ? 'bt-gilli-spin'
              : st.game === 'kancha' ? 'bt-kancha-roll'
              : st.game === 'kite' ? 'bt-kite-surge'
              : 'bt-hit-pop';
            mv.classList.remove('bt-hit-pop', 'bt-gilli-spin', 'bt-kancha-roll', 'bt-kite-surge');
            void mv.offsetWidth;
            mv.classList.add(popCls);
          }
          var ks = document.getElementById('btStr' + pNum);
          if (ks) ks.style.height = (pct + 6) + '%';
          if (p.score >= st.target) {
            st.winner = pNum;
            if (global.sbgAudio) global.sbgAudio.victoryCheer(st.winner); else playSfx('win');
            render();
            return;
          }
        }
        p.q = genQ(st.section, st.difficulty);
        var qEl = document.getElementById('btQ' + pNum);
        if (qEl) qEl.textContent = p.q.text;
        var scEl = document.getElementById('btScore' + pNum);
        if (scEl) scEl.textContent = st.game === 'tug' ? (t.score + ': ' + p.score) : (t.score + ': ' + p.score + ' / ' + st.target);
      } else {
        p.input = '';
        pulsePad(pNum, 'is-bad');
        if (global.sbgAudio) global.sbgAudio.wrong(); else playSfx('wrong');
      }
    } else if (p.input.length < 5) {
      p.input += k;
    }

    var inEl = document.getElementById('btIn' + pNum);
    if (inEl) inEl.innerHTML = p.input || '&nbsp;';
    if (fromBot && k === 'GO' && battle && !battle.winner) scheduleBot();
    if (battle && battle.winner) clearBotTimers();
  }

  global.sbgBattle = {
    getMode: function () { return mode; },
    getOpponent: function () { return opponent; },
    setOpponent: setOpponent,
    opponentSwitchHtml: opponentSwitchHtml,
    BOT_LEVELS: BOT_LEVELS,
    botDelayMs: botDelayMs,
    stopAll: function () { clearBotTimers(); if (cdTimer) { clearInterval(cdTimer); cdTimer = null; } },
    getDifficulty: function () { return difficulty; },
    getPickedGame: function () { return pickedGame; },
    isActive: function () { return !!battle; },
    modeSwitchHtml: modeSwitchHtml,
    diffSwitchHtml: diffSwitchHtml,
    battleCardsHtml: battleCardsHtml,
    setMode: setMode,
    setDifficulty: setDifficulty,
    pickGame: pickGame,
    start: start,
    rematch: rematch,
    quit: quit,
    key: key,
    T: T
  };
})(window);
