/* DP MATH WORLD — Maths Town uniform shell (Batch 1 theme, 2026-12-28)
   Theme toggle writes the website's own key (dpMathTheme) so the
   choice is shared with the main site; default is dark, set inline
   in <head> before paint. Moves How-to-play above the game card.
   Game logic / gating / audio untouched. */
(function () {
  "use strict";
  function theme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }
  function init() {
    var btn = document.querySelector(".dp-theme-btn");
    function paint() {
      if (!btn) return;
      var dark = theme() === "dark";
      btn.textContent = dark ? "☀️" : "🌙";
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      btn.title = dark ? "Light theme" : "Dark theme";
    }
    if (btn) {
      btn.addEventListener("click", function () {
        var next = theme() === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("dpMathTheme", next); } catch (e) {}
        paint();
      });
      paint();
    }
    // How-to-play above the game on every page
    var howto = document.querySelector(".dp-howto");
    var card = document.querySelector("main .card");
    if (howto && card && howto.parentNode === card.parentNode &&
        (howto.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_PRECEDING)) {
      card.parentNode.insertBefore(howto, card);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
