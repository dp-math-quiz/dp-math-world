/* DP MATH WORLD — Maths Town sound (Audio phase, 2026-12-27)
   Default ON (Dibin decision); one unified mute key shared with
   Strong Base / quiz / 3D: dpStrongBaseSound ("off" = muted).
   Procedural Web Audio only — no files, loads only on town pages.
   Feedback is detected from the game's own ✅/❌/win messages so
   every chapter game gets sound without changing game logic. */
(function () {
  "use strict";
  var ctx = null, lastAt = 0, lastKind = "";
  function soundOn() {
    try { return localStorage.getItem("dpStrongBaseSound") !== "off"; }
    catch (e) { return true; }
  }
  function tone(freq, at, dur, type, vol) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "triangle";
    o.frequency.setValueAtTime(freq, at);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol || 0.14, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(at); o.stop(at + dur + 0.05);
  }
  function play(kind) {
    if (!soundOn()) return;
    var now = Date.now();
    if (kind === lastKind && now - lastAt < 350) return; // de-dupe observer bursts
    lastKind = kind; lastAt = now;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ctx) ctx = new AC();
      if (ctx.state === "suspended") ctx.resume();
      var t = ctx.currentTime + 0.01;
      if (kind === "correct") { tone(660, t, 0.18); tone(880, t + 0.1, 0.22); tone(1320, t + 0.2, 0.16, "sine", 0.1); } // + coin sparkle
      else if (kind === "wrong") { tone(233, t, 0.2, "sine", 0.1); tone(185, t + 0.15, 0.28, "sine", 0.1); }
      else if (kind === "win") { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, t + i * 0.14, 0.32); }); }
      else if (kind === "click") { tone(700, t, 0.08, "triangle", 0.07); }
    } catch (e) {}
  }
  function classify(text) {
    if (!text) return "";
    if (/🏆|Congratulations|You have \d+ of \d+ stars|Level complete|Town complete/i.test(text)) return "win";
    if (text.indexOf("❌") >= 0 || /^\s*(Wrong|Try again|Not quite|Oops)/i.test(text)) return "wrong";
    if (text.indexOf("✅") >= 0 || /^\s*(Correct|Well done|Great|Excellent|Perfect)/i.test(text)) return "correct";
    return "";
  }
  function scan(node) {
    if (!node) return;
    var text = node.nodeType === 3 ? node.nodeValue : (node.textContent || "");
    if (text.length > 400) text = text.slice(0, 400);
    var kind = classify(text);
    if (kind) play(kind);
  }
  function init() {
    // Unified mute button (default ON, tap to OFF — saved on device)
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "dpTownSoundBtn";
    btn.setAttribute("aria-label", "Sound on or off");
    btn.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:9999;width:44px;height:44px;" +
      "border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(10,25,78,.88);" +
      "color:#fff;font-size:20px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)";
    function paint() {
      btn.textContent = soundOn() ? "🔊" : "🔇";
      btn.setAttribute("aria-pressed", String(soundOn()));
    }
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var on = !soundOn();
      try { localStorage.setItem("dpStrongBaseSound", on ? "on" : "off"); } catch (e) {}
      paint();
      if (on) play("click");
      else if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) {} }
    });
    document.body.appendChild(btn);
    paint();

    // Gentle click on game buttons (not the mute button itself)
    document.addEventListener("click", function (ev) {
      var el = ev.target;
      if (el && el !== btn && el.closest && el.closest("button")) play("click");
    }, true);

    // Feedback sounds from the game's own messages
    if (window.MutationObserver) {
      var obs = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === "characterData") scan(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) scan(m.addedNodes[j]);
        }
      });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    // Stop everything on exit / tab hide
    function stopAll() {
      if (window.speechSynthesis) { try { speechSynthesis.cancel(); } catch (e) {} }
      if (ctx && ctx.state === "running") { try { ctx.suspend(); } catch (e) {} }
    }
    window.addEventListener("pagehide", stopAll);
    document.addEventListener("visibilitychange", function () { if (document.hidden) stopAll(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.dpTownSound = play;
})();
