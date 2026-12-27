/* DP MATH WORLD — 3D Beta shared extras (dp3d-extras.js)
 * Idea phase (2026-12-27): kid voice + topic-wise questions for
 * Vallam Kali & Patangbaazi.
 * Voice reuses the Strong Base recorded clips (audio/voice/en|ml,
 * same 70-clip set) with Web Speech TTS fallback for encouragement.
 * One unified mute: localStorage dpStrongBaseSound, default ON —
 * the same key as Strong Base / Maths Town / quizzes / 3D SFX.
 * Topic selector: Mixed / Addition / Subtraction / Multiplication /
 * Division / Missing Number, saved on the device (dp3dTopic) and
 * shared by both 3D games. Difficulty still controls number range.
 * Loaded only on the 3D pages; home visitors download 0 bytes.
 */
(function (global) {
  'use strict';

  var CLIP_VER = '20261227-voiceclean1';
  var activeClip = null;

  function soundOn() {
    try { return localStorage.getItem('dpStrongBaseSound') !== 'off'; } catch (e) { return true; }
  }
  function normLang(lang) { return lang === 'ml' ? 'ml' : 'en'; }

  function speak(text, lang) {
    if (!soundOn() || !('speechSynthesis' in global)) return;
    try {
      global.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = normLang(lang) === 'ml' ? 'ml-IN' : 'en-IN';
      u.rate = 1.05;
      u.pitch = 1.5;
      u.volume = 0.95;
      var voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
      var code = u.lang.slice(0, 2);
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(code) === 0) { u.voice = voices[i]; break; }
      }
      global.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function stop() {
    try { if (activeClip) { activeClip.pause(); activeClip.currentTime = 0; } } catch (e) {}
    activeClip = null;
    try { if ('speechSynthesis' in global) global.speechSynthesis.cancel(); } catch (e) {}
  }

  function clip(name, lang, fallbackText) {
    if (!soundOn()) return false;
    try {
      stop();
      var a = new Audio('../audio/voice/' + normLang(lang) + '/' + name + '.wav?v=' + CLIP_VER);
      a.volume = 1.0;
      activeClip = a;
      var p = a.play();
      if (p && p.catch) {
        p.catch(function (err) {
          if (err && err.name === 'AbortError') return;
          if (fallbackText) speak(fallbackText, lang);
        });
      }
      return true;
    } catch (e) {
      if (fallbackText) speak(fallbackText, lang);
      return false;
    }
  }

  var PRAISE_FALLBACK = {
    en: ['Great job!', 'Superb!', 'Well done!'],
    ml: ['കൊള്ളാം!', 'സൂപ്പർ!', 'നന്നായി ചെയ്തു!']
  };
  var ENCOURAGE = {
    en: ['Good try! Next one!', 'Almost! Keep going!', 'You can do it!'],
    ml: ['നല്ല ശ്രമം! അടുത്തത് നോക്കൂ!', 'കുറച്ചുകൂടി! തുടരൂ!', 'നിനക്ക് കഴിയും!']
  };
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  var voice = {
    countdown: function (n, lang) {
      var name = n >= 1 ? 'countdown-' + n : 'countdown-go';
      var word = normLang(lang) === 'ml'
        ? (n >= 1 ? String(n) : 'പോ!')
        : (n === 3 ? 'Three' : n === 2 ? 'Two' : n === 1 ? 'One' : 'Go!');
      clip(name, lang, word);
    },
    praise: function (lang, streak) {
      if (streak >= 3) clip('streak', lang, pick(PRAISE_FALLBACK[normLang(lang)]));
      else clip(Math.random() < 0.5 ? 'praise-1' : 'praise-2', lang, pick(PRAISE_FALLBACK[normLang(lang)]));
    },
    encourage: function (lang) { speak(pick(ENCOURAGE[normLang(lang)]), lang); },
    win: function (winnerNum, lang) {
      var n = winnerNum === 2 ? 2 : 1;
      clip('p' + n + '-wins', lang,
        normLang(lang) === 'ml' ? ('കളിക്കാരൻ ' + n + ' ജയിച്ചു!') : ('Player ' + n + ' wins!'));
    },
    stop: stop,
    soundOn: soundOn
  };

  /* ---- Topic-wise questions ---- */
  var TOPICS = ['mixed', 'add', 'sub', 'mul', 'div', 'missing'];
  var TOPIC_LABELS = {
    en: { label: '🎯 Topic', mixed: '🎲 Mixed', add: '➕ Addition', sub: '➖ Subtraction', mul: '✖️ Multiplication', div: '➗ Division', missing: '❓ Missing Number' },
    ml: { label: '🎯 വിഷയം', mixed: '🎲 എല്ലാം', add: '➕ കൂട്ടൽ', sub: '➖ കുറയ്ക്കൽ', mul: '✖️ ഗുണനം', div: '➗ ഹരണം', missing: '❓ വിട്ട സംഖ്യ' }
  };
  function currentTopic() {
    try {
      var t = localStorage.getItem('dp3dTopic');
      return TOPICS.indexOf(t) !== -1 ? t : 'mixed';
    } catch (e) { return 'mixed'; }
  }
  function ri(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }

  function genQ(diff) {
    var topic = currentTopic();
    var d = diff === 2 || diff === 3 ? diff : 1;
    var maxA = d === 1 ? 10 : d === 2 ? 20 : 40;
    var op = topic;
    if (op === 'mixed') {
      var ops = d === 1 ? ['add', 'sub'] : ['add', 'sub', 'mul', 'div'];
      op = ops[Math.floor(Math.random() * ops.length)];
    }
    var a, b, ans, text;
    if (op === 'add') {
      a = ri(2, maxA); b = ri(2, maxA); ans = a + b; text = a + ' + ' + b + ' = ?';
    } else if (op === 'sub') {
      a = ri(5, maxA + 5); b = ri(1, a - 1); ans = a - b; text = a + ' − ' + b + ' = ?';
    } else if (op === 'mul') {
      a = ri(2, d === 1 ? 5 : d === 2 ? 9 : 12); b = ri(2, d === 1 ? 5 : 9);
      ans = a * b; text = a + ' × ' + b + ' = ?';
    } else if (op === 'div') {
      b = ri(2, d === 1 ? 5 : 9); ans = ri(2, d === 1 ? 5 : d === 2 ? 10 : 15);
      a = b * ans; text = a + ' ÷ ' + b + ' = ?';
    } else { /* missing */
      var kind = d === 1 ? 'add' : pick(['add', 'sub', 'mul']);
      if (kind === 'add') {
        a = ri(2, maxA); ans = ri(2, maxA); text = a + ' + ? = ' + (a + ans);
      } else if (kind === 'sub') {
        ans = ri(5, maxA + 5); b = ri(1, ans - 1); text = '? − ' + b + ' = ' + (ans - b);
      } else {
        a = ri(2, d === 2 ? 9 : 12); ans = ri(2, 9); text = a + ' × ? = ' + (a * ans);
      }
    }
    var set = {};
    set[ans] = true;
    var options = [ans];
    var guard = 0;
    while (options.length < 4 && guard++ < 200) {
      var delta = ri(1, 7) * (Math.random() < 0.5 ? -1 : 1);
      var v = ans + delta;
      if (v >= 0 && !set[v]) { set[v] = true; options.push(v); }
    }
    while (options.length < 4) { var w = ans + options.length + 7; if (!set[w]) { set[w] = true; options.push(w); } }
    options.sort(function () { return Math.random() - 0.5; });
    return { text: text, answer: ans, options: options, topic: topic };
  }

  /* ---- Topic selector wiring (self-contained; pages only add the row) ---- */
  function siteLang() {
    try { return localStorage.getItem('dpSiteLang') === 'ml' ? 'ml' : 'en'; } catch (e) { return 'en'; }
  }
  function paintTopicRow() {
    var wrap = document.getElementById('topicWrap');
    if (!wrap) return;
    var labels = TOPIC_LABELS[siteLang()];
    var label = document.getElementById('topicLabel');
    if (label) label.textContent = labels.label;
    var cur = currentTopic();
    var btns = wrap.querySelectorAll('[data-topic]');
    for (var i = 0; i < btns.length; i++) {
      var t = btns[i].getAttribute('data-topic');
      btns[i].textContent = labels[t] || t;
      btns[i].classList.toggle('is-on', t === cur);
      btns[i].setAttribute('aria-pressed', String(t === cur));
    }
  }
  function wireTopicRow() {
    var wrap = document.getElementById('topicWrap');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-topic]') : null;
      if (!btn) return;
      try { localStorage.setItem('dp3dTopic', btn.getAttribute('data-topic')); } catch (err) {}
      paintTopicRow();
    });
    var langBtn = document.getElementById('langBtn');
    if (langBtn) langBtn.addEventListener('click', function () { setTimeout(paintTopicRow, 0); });
    paintTopicRow();
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireTopicRow);
    else wireTopicRow();
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
    global.addEventListener('pagehide', stop);
  }

  global.dp3dExtras = {
    voice: voice,
    genQ: genQ,
    currentTopic: currentTopic,
    TOPICS: TOPICS
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { genQ: genQ, TOPICS: TOPICS, currentTopic: currentTopic };
  }
})(typeof window !== 'undefined' ? window : globalThis);
