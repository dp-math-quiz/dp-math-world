/* DP MATH WORLD — Live Voice & Ambient Sound Engine (sbg-audio.js)
 * Zero-dependency Web Audio API + Web Speech API (works offline, 0 MP3 bloat!).
 * Features:
 *   - Spoken countdown ("Three, Two, One, GO!") & Victory announcements
 *   - Live looping ambient soundscapes:
 *       boat      -> flowing Kerala backwaters + lapping river waves
 *       kite      -> breezy sunlit sky wind
 *       spacerace -> soft cosmic spacecraft hum
 *       tug       -> open stadium breeze
 *   - Action SFX: oar splash (+ Chenda beat at 7+!), kite whoosh & string zip,
 *                 rocket turbo roar, rope tug pull, crowd applause cheer!
 *   - Instantly respects global Mute toggle (localStorage dpStrongBaseSound).
 */
(function (global) {
  'use strict';

  var ambNode = null;
  var ambGain = null;
  var ambLfo = null;
  var ambGame = null;
  var chendaTimer = null;
  var pendingTimers = [];
  var audioGen = 0;
  function later(fn, ms) {
    var gen = audioGen;
    var id = setTimeout(function () {
      pendingTimers = pendingTimers.filter(function (x) { return x !== id; });
      if (gen === audioGen) fn();
    }, ms);
    pendingTimers.push(id);
    return id;
  }

  /* ---- Pro Hybrid Real Audio Layer (124 live Gemini TTS clips across 8 languages — ₹0 studio quality!) ----
   * VOICE_MANIFEST lists exact uploaded WAV clips so missing clips NEVER trigger 404 errors.
   * 7 real CC0 Foley SFX (.ogg) live in audio/sfx/ with automatic Web Audio fallback for iOS/Safari. */
  var REAL_SFX_ENABLED = false;
  var SFX_VER = '20261227-sbgsfx1';
  var activeAmbEl = null;
  var canOgg = false;
  try { canOgg = !!(document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"')); } catch (e) {}
  function playSfxOgg(file, vol, loop, fallbackFn) {
    if (!soundOn()) return false;
    if (!canOgg) { if (fallbackFn) fallbackFn(); return false; }
    try {
      var path = 'audio/sfx/' + file + '?v=' + SFX_VER;
      var a = mp3Cache[path];
      if (!a) { a = new Audio(path); a.preload = 'auto'; mp3Cache[path] = a; }
      a.loop = !!loop;
      a.volume = typeof vol === 'number' ? vol : 0.85;
      a.currentTime = 0;
      if (loop) activeAmbEl = a;
      var p = a.play();
      if (p && p.catch) p.catch(function () { if (fallbackFn) fallbackFn(); });
      return true;
    } catch (e) { if (fallbackFn) fallbackFn(); return false; }
  }
  var ALL_CLIPS = ['countdown-1','countdown-2','countdown-3','countdown-go','new-best','nice-catch','p1-wins','p2-wins','praise-1','praise-2','streak','hero-catcher','hero-buddy','hero-frog'];
  var EXT_CLIPS = ALL_CLIPS.concat(['praise-3','praise-4','nice-catch-2','streak-2']);
  var VOICE_MANIFEST = {
    ml: ALL_CLIPS,
    en: ALL_CLIPS,
    hi: ALL_CLIPS,
    ta: ALL_CLIPS,
    te: ALL_CLIPS,
    kn: EXT_CLIPS,
    mr: EXT_CLIPS,
    bn: EXT_CLIPS
  };
  var AUDIO_VER = '20270102-voice8lang1';
  var lastPickedClip = {};
  var mp3Cache = {};
  var activeVoiceEl = null;
  var unlocked = false;
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    try { ctxGet(); } catch (e) {}
    try {
      var probe = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
      probe.volume = 0.01;
      var pp = probe.play();
      if (pp && pp.catch) pp.catch(function () {});
    } catch (e) {}
    try {
      var lang = typeof global.sbgLang === 'function' ? global.sbgLang() : 'en';
      var list = VOICE_MANIFEST[lang] || [];
      ['countdown-3', 'praise-1', 'new-best'].forEach(function (nm) {
        if (list.indexOf(nm) === -1) return;
        var path = 'audio/voice/' + lang + '/' + nm + '.wav?v=' + AUDIO_VER;
        if (!mp3Cache[path]) { var el = new Audio(path); el.preload = 'auto'; mp3Cache[path] = el; }
      });
    } catch (e) {}
  }
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function (ev) {
    try { global.addEventListener(ev, unlock, { once: true, passive: true }); } catch (e) {}
  });
  function playMp3(path, vol, loop) {
    if (!REAL_SFX_ENABLED || !soundOn()) return false;
    try {
      var a = mp3Cache[path];
      if (!a) { a = new Audio(path); a.preload = 'auto'; mp3Cache[path] = a; }
      a.loop = !!loop;
      a.volume = typeof vol === 'number' ? vol : 0.9;
      a.currentTime = 0;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      return true;
    } catch (e) { return false; }
  }
  function playVoiceClip(name, fallbackText) {
    if (!soundOn()) return false;
    var lang = typeof global.sbgLang === 'function' ? global.sbgLang() : 'en';
    var list = VOICE_MANIFEST[lang] || [];
    if (list.indexOf(name) === -1) return false;
    try {
      stopVoice();
      var path = 'audio/voice/' + lang + '/' + name + '.wav?v=' + AUDIO_VER;
      var a = mp3Cache[path];
      if (!a) { a = new Audio(path); a.preload = 'auto'; mp3Cache[path] = a; }
      a.volume = 1.0;
      a.currentTime = 0;
      activeVoiceEl = a;
      var p = a.play();
      if (p && p.catch) {
        p.catch(function (err) {
          if (err && err.name === 'AbortError') return;
          try { console.warn('[DP Audio] WAV play failed:', path, err); } catch (e) {}
          if (fallbackText) speak(fallbackText);
        });
      }
      return true;
    } catch (e) {
      if (fallbackText) speak(fallbackText);
      return false;
    }
  }
  function pickNoRepeat(lang, slot, candidates) {
    var avail = VOICE_MANIFEST[lang] || [];
    var pool = candidates.filter(function (c) { return avail.indexOf(c) !== -1; });
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    var key = lang + ':' + slot;
    var last = lastPickedClip[key];
    var filtered = pool.filter(function (c) { return c !== last; });
    var chosen = filtered[Math.floor(Math.random() * filtered.length)] || pool[0];
    lastPickedClip[key] = chosen;
    return chosen;
  }
  function playCheer(kind, streak, fallbackText) {
    if (!soundOn()) return false;
    var lang = typeof global.sbgLang === 'function' ? global.sbgLang() : 'en';
    var clip = null;
    if (kind === 'newbest') clip = pickNoRepeat(lang, 'newbest', ['new-best']);
    else if (kind === 'catch') clip = pickNoRepeat(lang, 'catch', ['nice-catch', 'nice-catch-2']);
    else if (streak >= 3) clip = pickNoRepeat(lang, 'streak', ['streak', 'streak-2']);
    else clip = pickNoRepeat(lang, 'praise', ['praise-1', 'praise-2', 'praise-3', 'praise-4']);
    return clip ? playVoiceClip(clip, fallbackText) : false;
  }

  function soundOn() {
    try { return localStorage.getItem('dpStrongBaseSound') !== 'off'; } catch (e) { return true; }
  }

  function ctxGet() {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!global.sbgAudioCtx) global.sbgAudioCtx = new AC();
    if (global.sbgAudioCtx.state === 'suspended') {
      try { global.sbgAudioCtx.resume(); } catch (e) {}
    }
    return global.sbgAudioCtx;
  }

  function makeNoiseBuffer(ctx, secs) {
    var len = Math.max(1, Math.floor(ctx.sampleRate * secs));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      // Soft pink-ish smoothing for warm natural water/wind texture
      last = (last + 0.06 * white) / 1.06;
      d[i] = last * 2.6;
    }
    return buf;
  }

  function tone(ctx, freq, at, dur, type, vol, slideTo) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.setValueAtTime(freq, at);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), at + dur);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol || 0.16, at + Math.min(0.025, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(at); o.stop(at + dur + 0.04);
  }

  function noiseSweep(ctx, at, dur, fStart, fEnd, q, vol) {
    var src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(ctx, dur + 0.05);
    var filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(fStart, at);
    if (fEnd) filt.frequency.exponentialRampToValueAtTime(Math.max(80, fEnd), at + dur);
    filt.Q.setValueAtTime(q || 1.2, at);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol || 0.18, at + Math.min(0.06, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(filt); filt.connect(g); g.connect(ctx.destination);
    src.start(at); src.stop(at + dur + 0.05);
  }

  /* ---- Cute Character Audio (Kid voices + Cartoon Frog Ribbit!) ---- */
  function frogRibbit() {
    if (!soundOn()) return;
    var ctx = ctxGet();
    if (!ctx) return;
    var t = ctx.currentTime;
    // Two bouncy bubbly cartoon frog "rib-bit!" croaks
    [0, 0.16].forEach(function (off, i) {
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sawtooth';
      var f0 = i === 0 ? 185 : 220;
      o.frequency.setValueAtTime(f0, t + off);
      o.frequency.exponentialRampToValueAtTime(f0 * 1.9, t + off + 0.055);
      o.frequency.exponentialRampToValueAtTime(f0 * 0.92, t + off + 0.12);
      var lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.setValueAtTime(680, t + off);
      lp.Q.setValueAtTime(2.6, t + off);
      g.gain.setValueAtTime(0.0001, t + off);
      g.gain.exponentialRampToValueAtTime(0.18, t + off + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + off + 0.13);
      o.connect(lp); lp.connect(g); g.connect(ctx.destination);
      o.start(t + off); o.stop(t + off + 0.15);
    });
  }

  function kidChime(isLittle) {
    if (!soundOn()) return;
    var ctx = ctxGet();
    if (!ctx) return;
    var t = ctx.currentTime;
    var notes = isLittle ? [698, 880, 1046] : [523, 659, 784];
    notes.forEach(function (f, i) {
      tone(ctx, f, t + i * 0.055, 0.11, 'sine', 0.10);
    });
  }

  /* ---- Spoken Voice (Web Speech API — age-matched kid & frog profiles!) ---- */
  function speak(text, rate, pitch, who) {
    if (!soundOn()) return;
    var delay = 0;
    if (who === 'frog') { frogRibbit(); delay = 260; }
    else if (who === 'catcher') { kidChime(true); delay = 140; }
    else if (who === 'buddy') { kidChime(false); delay = 120; }

    var profile = who === 'frog' ? { rate: 1.14, pitch: 1.92 }
      : who === 'catcher' ? { rate: 1.12, pitch: 1.82 }
      : who === 'buddy' ? { rate: 1.08, pitch: 1.62 }
      : { rate: rate || 1.08, pitch: pitch || 1.68 };

    var run = function () {
      if (!soundOn()) return;
      try {
        if (!('speechSynthesis' in global)) return;
        global.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(String(text));
        u.rate = rate || profile.rate;
        u.pitch = pitch || profile.pitch;
        u.volume = 0.94;
        var lang = typeof global.sbgLang === 'function' ? global.sbgLang() : 'en';
        var preferred = lang === 'ml' ? 'ml-IN' : lang === 'hi' ? 'hi-IN' : lang === 'ta' ? 'ta-IN' : lang === 'te' ? 'te-IN' : lang === 'kn' ? 'kn-IN' : lang === 'mr' ? 'mr-IN' : lang === 'bn' ? 'bn-IN' : 'en-IN';
        var voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
        var code = preferred.slice(0, 2);
        var match = null, femaleMatch = null;
        for (var i = 0; i < voices.length; i++) {
          var v = voices[i];
          if (v.lang && v.lang.toLowerCase().indexOf(code) === 0) {
            if (!match) match = v;
            var nm = String(v.name || '').toLowerCase();
            if (/kid|child|girl|female|woman|lekha|sobhana|vani|kalpana|shruti|pallavi|heera|zira|samantha|aria|google/.test(nm)) {
              femaleMatch = v;
              if (/kid|child|girl|female|lekha|sobhana|vani|kalpana|shruti|pallavi|heera|zira|samantha|aria/.test(nm)) break;
            }
          }
        }
        var chosen = femaleMatch || match;
        if (chosen) { u.voice = chosen; u.lang = chosen.lang; }
        else { u.lang = preferred; }
        global.speechSynthesis.speak(u);
      } catch (e) {}
    };
    if (delay > 0) later(run, delay);
    else run();
  }

  function stopVoice() {
    try { if (activeVoiceEl && activeVoiceEl.pause) { activeVoiceEl.pause(); activeVoiceEl.currentTime = 0; } } catch (e) {}
    activeVoiceEl = null;
    try { if ('speechSynthesis' in global) global.speechSynthesis.cancel(); } catch (e) {}
  }

  /* Central audio stop (Dibin 2026-12-26): voice/TTS, clips, ambient
   * loops and every delayed voice timer stop immediately on exit. */
  function stopAll() {
    audioGen++;
    pendingTimers.forEach(function (id) { clearTimeout(id); });
    pendingTimers = [];
    stopAmbient();
    stopVoice();
    Object.keys(mp3Cache).forEach(function (k) {
      try { mp3Cache[k].pause(); mp3Cache[k].currentTime = 0; } catch (e) {}
    });
  }

  /* ---- Looping Ambient Soundscapes ---- */
  function stopAmbient() {
    if (chendaTimer) { clearInterval(chendaTimer); chendaTimer = null; }
    try { if (activeAmbEl && activeAmbEl.pause) { activeAmbEl.pause(); activeAmbEl.currentTime = 0; } } catch (e) {}
    activeAmbEl = null;
    try { if (ambNode && ambNode.stop) ambNode.stop(); } catch (e) {}
    try { if (ambLfo && ambLfo.stop) ambLfo.stop(); } catch (e) {}
    try { if (ambGain) ambGain.disconnect(); } catch (e) {}
    ambNode = null; ambGain = null; ambLfo = null; ambGame = null;
  }

  function startAmbient(gameId) {
    stopAmbient();
    if (!soundOn()) return;
    var ctx = ctxGet();
    if (!ctx) return;
    try {
      ambGame = gameId;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.connect(ctx.destination);
      ambGain = g;

      if (gameId === 'boat') {
        ambGame = 'boat';
        var boatSynth = function () {
          if (ambGame !== 'boat' || !soundOn()) return;
          try {
            var src = ctx.createBufferSource();
            src.buffer = makeNoiseBuffer(ctx, 4.0);
            src.loop = true;
            var lp = ctx.createBiquadFilter();
            lp.type = 'bandpass';
            lp.frequency.setValueAtTime(960, ctx.currentTime);
            lp.Q.setValueAtTime(1.4, ctx.currentTime);
            var lfo = ctx.createOscillator();
            var lfoGain = ctx.createGain();
            lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
            lfoGain.gain.setValueAtTime(85, ctx.currentTime);
            lfo.connect(lfoGain); lfoGain.connect(lp.frequency);
            src.connect(lp); lp.connect(g);
            g.gain.exponentialRampToValueAtTime(0.022, ctx.currentTime + 0.6);
            src.start(); lfo.start();
            ambNode = src; ambLfo = lfo;
          } catch (e) {}
        };
        if (playSfxOgg('river-loop.ogg', 0.22, true, boatSynth)) return;
        boatSynth();
      } else if (gameId === 'tug') {
        // Vadamvali: no wind/air loop. Quiet ground; rope strain + cheering happen on each pull.
        ambGame = gameId;
        return;
      } else if (gameId === 'kite' || gameId === 'gilli' || gameId === 'kancha') {
        // Breezy sunlit sky wind with gentle paper-flutter modulation for Patangbaazi!
        if (gameId === 'kite' && playMp3('audio/sfx/kite-wind.mp3', 0.42, true)) return;
        var wSrc = ctx.createBufferSource();
        wSrc.buffer = makeNoiseBuffer(ctx, 4.0);
        wSrc.loop = true;
        var bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(gameId === 'kite' ? 760 : 420, ctx.currentTime);
        bp.Q.setValueAtTime(gameId === 'kite' ? 1.15 : 0.9, ctx.currentTime);
        var wlfo = ctx.createOscillator();
        var wlfoG = ctx.createGain();
        wlfo.frequency.setValueAtTime(gameId === 'kite' ? 0.55 : 0.22, ctx.currentTime);
        wlfoG.gain.setValueAtTime(gameId === 'kite' ? 380 : 120, ctx.currentTime);
        wlfo.connect(wlfoG); wlfoG.connect(bp.frequency);
        wSrc.connect(bp); bp.connect(g);
        g.gain.exponentialRampToValueAtTime(gameId === 'kite' ? 0.085 : 0.04, ctx.currentTime + 0.7);
        wSrc.start(); wlfo.start();
        ambNode = wSrc; ambLfo = wlfo;
      } else if (gameId === 'spacerace') {
        // Soft deep-space hum
        var osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(84, ctx.currentTime);
        var slfo = ctx.createOscillator();
        var slfoG = ctx.createGain();
        slfo.frequency.setValueAtTime(0.5, ctx.currentTime);
        slfoG.gain.setValueAtTime(6, ctx.currentTime);
        slfo.connect(slfoG); slfoG.connect(osc.frequency);
        osc.connect(g);
        g.gain.exponentialRampToValueAtTime(0.032, ctx.currentTime + 0.8);
        osc.start(); slfo.start();
        ambNode = osc; ambLfo = slfo;
      }
    } catch (e) {}
  }

  /* ---- Energetic Chenda-style festive pulse when boat race hits 7+ / 10! ---- */
  function startChendaSprint() {
    if (chendaTimer || !soundOn()) return;
    chendaTimer = setInterval(function () {
      if (!soundOn() || ambGame !== 'boat') {
        clearInterval(chendaTimer); chendaTimer = null; return;
      }
      var ctx = ctxGet();
      if (!ctx) return;
      var t = ctx.currentTime;
      tone(ctx, 130, t, 0.08, 'triangle', 0.14, 72);
      noiseSweep(ctx, t, 0.05, 1100, 700, 1.5, 0.07);
    }, 340);
  }

  /* ---- Game-Specific Action SFX ---- */
  function oarSplash(isTurbo) {
    if (!soundOn()) return;
    if (isTurbo) startChendaSprint();
    var synth = function () {
      var ctx = ctxGet(); if (!ctx) return; var t = ctx.currentTime;
      noiseSweep(ctx, t, 0.34, 1400, 380, 0.9, isTurbo ? 0.28 : 0.22);
      noiseSweep(ctx, t + 0.07, 0.22, 850, 1900, 1.2, 0.11);
      tone(ctx, isTurbo ? 659 : 523, t + 0.03, 0.14, 'triangle', 0.15, isTurbo ? 880 : 659);
    };
    playSfxOgg('oar-splash.ogg', isTurbo ? 0.85 : 0.65, false, synth);
  }

  function kiteWhoosh() {
    if (!soundOn()) return;
    if (playMp3('audio/sfx/kite-zip.mp3', 0.85, false)) return;
    var ctx = ctxGet();
    if (!ctx) return;
    var t = ctx.currentTime;
    // Crisp sky wind whoosh + fluttering paper flap + wooden charkhi spool clicks!
    noiseSweep(ctx, t, 0.42, 340, 2300, 1.05, 0.24);
    noiseSweep(ctx, t + 0.14, 0.12, 920, 520, 2.0, 0.14);
    [0, 0.045, 0.09].forEach(function (off) {
      tone(ctx, 1320 + off * 2200, t + off, 0.03, 'square', 0.06, 880);
    });
    tone(ctx, 740, t + 0.05, 0.12, 'sine', 0.12, 1340);
    tone(ctx, 1046, t + 0.14, 0.22, 'triangle', 0.13);
  }

  function rocketTurbo() {
    if (!soundOn()) return;
    var synth = function () {
      var ctx = ctxGet(); if (!ctx) return; var t = ctx.currentTime;
      noiseSweep(ctx, t, 0.56, 260, 920, 0.65, 0.28);
      tone(ctx, 98, t, 0.42, 'sawtooth', 0.07, 230);
    };
    playSfxOgg('rocket-blast.ogg', 0.72, false, synth);
  }

  function ropeTug() {
    if (!soundOn()) return;
    var synth = function () {
      var ctx = ctxGet(); if (!ctx) return; var t = ctx.currentTime;
      noiseSweep(ctx, t, 0.28, 520, 240, 2.2, 0.20);
      tone(ctx, 140, t, 0.22, 'sawtooth', 0.07, 88);
    };
    playSfxOgg('rope-creak.ogg', 0.88, false, synth);
  }

  function gilliHit() {
    if (!soundOn()) return;
    var synth = function () {
      var ctx = ctxGet(); if (!ctx) return; var t = ctx.currentTime;
      noiseSweep(ctx, t, 0.06, 2200, 900, 2.4, 0.28);
      tone(ctx, 360, t, 0.08, 'square', 0.12, 160);
    };
    playSfxOgg('gilli-wood.ogg', 0.92, false, synth);
  }

  function kanchaClink() {
    if (!soundOn()) return;
    var synth = function () {
      var ctx = ctxGet(); if (!ctx) return; var t = ctx.currentTime;
      tone(ctx, 2150, t, 0.09, 'sine', 0.18, 1780);
      tone(ctx, 3340, t + 0.008, 0.07, 'sine', 0.10, 2900);
    };
    playSfxOgg('kancha-hit.ogg', 0.9, false, synth);
  }

  function coinClink() {
    if (!soundOn()) return;
    var synth = function () {
      var ctx = ctxGet(); if (!ctx) return; var t = ctx.currentTime;
      tone(ctx, 1318, t, 0.08, 'sine', 0.14);
      tone(ctx, 1760, t + 0.05, 0.14, 'sine', 0.12);
    };
    playSfxOgg('coin-clink.ogg', 0.8, false, synth);
  }

  function victoryCheer(winnerNum) {
    stopAmbient();
    if (!soundOn()) return;
    var ctx = ctxGet();
    if (ctx) {
      var t = ctx.currentTime;
      // Triumphant brassy fanfare
      [523, 659, 784, 1047, 1319].forEach(function (f, i) {
        tone(ctx, f, t + i * 0.11, 0.42, 'triangle', 0.18);
      });
      // Rhythmic crowd applause & cheer bursts!
      for (var c = 0; c < 10; c++) {
        noiseSweep(ctx, t + 0.15 + c * 0.11, 0.24, 1200 + (c % 3) * 350, 900, 0.85, 0.14);
      }
    }
    var winClip = winnerNum === 1 ? 'p1-wins' : 'p2-wins';
    var phrase = winnerNum === 1 ? 'Player 1 wins!' : 'Player 2 wins!';
    later(function () { if (!playVoiceClip(winClip, phrase)) speak(phrase, 1.10, 1.72); }, 320);
  }

  function countdownStep(n) {
    if (!soundOn()) return;
    var ctx = ctxGet();
    if (ctx) {
      var t = ctx.currentTime;
      if (n > 0) {
        tone(ctx, n === 3 ? 523 : n === 2 ? 622 : 740, t, 0.18, 'triangle', 0.18);
      } else {
        tone(ctx, 1046, t, 0.36, 'triangle', 0.22);
        tone(ctx, 1318, t + 0.06, 0.36, 'sine', 0.15);
      }
    }
    var cdClip = n === 3 ? 'countdown-3' : n === 2 ? 'countdown-2' : n === 1 ? 'countdown-1' : 'countdown-go';
    var word = n === 3 ? 'Three' : n === 2 ? 'Two' : n === 1 ? 'One' : 'Go!';
    if (!playVoiceClip(cdClip, word)) speak(word, 1.12, n === 0 ? 1.82 : 1.66);
  }

  function wrong() {
    if (!soundOn()) return;
    var ctx = ctxGet();
    if (!ctx) return;
    var t = ctx.currentTime;
    tone(ctx, 250, t, 0.16, 'sine', 0.12, 195);
    tone(ctx, 190, t + 0.12, 0.22, 'sine', 0.10, 145);
  }

  function syncMute() {
    if (!soundOn()) stopAll();
  }

  global.sbgAudio = {
    startAmbient: startAmbient,
    stopAmbient: stopAmbient,
    stopVoice: stopVoice,
    stopAll: stopAll,
    startChendaSprint: startChendaSprint,
    countdownStep: countdownStep,
    oarSplash: oarSplash,
    kiteWhoosh: kiteWhoosh,
    rocketTurbo: rocketTurbo,
    ropeTug: ropeTug,
    gilliHit: gilliHit,
    kanchaClink: kanchaClink,
    coinClink: coinClink,
    victoryCheer: victoryCheer,
    frogRibbit: frogRibbit,
    kidChime: kidChime,
    wrong: wrong,
    speak: speak,
    playMp3: playMp3,
    playVoiceClip: playVoiceClip,
    playCheer: playCheer,
    unlock: unlock,
    setRealAudioEnabled: function (on) { REAL_SFX_ENABLED = !!on; },
    syncMute: syncMute
  };
})(window);
