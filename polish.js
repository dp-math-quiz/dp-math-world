/* DP MATH WORLD — polish.js: theme toggle + streak/badge pure logic.
   Load before </body>: <script src="polish.js" defer></script>
   To avoid a flash of the wrong theme, also put this tiny snippet in <head>
   (before polish.css): try{var t=localStorage.getItem('dpMathTheme');
   document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark'}catch(e){}
   Dark is the default; light is explicit-toggle only and stops the
   background animation to save data/load (Dibin, 2026-12-20). */
(function (global) {
  'use strict';
  var THEME_KEY = 'dpMathTheme';

  /* ---------- Theme (pure) ---------- */
  function resolveTheme(stored, prefersLight) {
    if (stored === 'light' || stored === 'dark') return stored;
    return 'dark'; // first visit: dark navy brand theme (2026-12-20; OS-light default surprised Dibin and hid Legends/hero contrast)
  }
  function nextTheme(current) { return current === 'light' ? 'dark' : 'light'; }

  /* ---------- Streaks (pure) ---------- */
  // Accepts 'YYYY-MM-DD', ISO strings, Date objects, epoch ms, or {date|createdAt|timestamp}.
  function dayKey(input) {
    if (input == null) return null;
    if (typeof input === 'object' && !(input instanceof Date)) {
      return dayKey(input.date != null ? input.date
        : input.createdAt != null ? input.createdAt : input.timestamp);
    }
    if (typeof input === 'string') {
      var m = input.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (m) return m[1] + '-' + m[2] + '-' + m[3]; // calendar day as written, no TZ shift
    }
    var d = input instanceof Date ? input : new Date(input);
    if (isNaN(d.getTime())) return null;
    var p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); // local day
  }
  function dayNumber(key) { // days since epoch for a YYYY-MM-DD key (UTC math, DST-proof)
    var a = key.split('-');
    return Math.round(Date.UTC(+a[0], +a[1] - 1, +a[2]) / 86400000);
  }
  function computeStreaks(scoreDates, today) {
    var list = Array.isArray(scoreDates) ? scoreDates : [];
    var days = [];
    var seen = {};
    list.forEach(function (item) {
      var k = dayKey(item);
      if (k && !seen[k]) { seen[k] = true; days.push(dayNumber(k)); }
    });
    days.sort(function (a, b) { return a - b; });
    var longest = 0, run = 0, prev = null;
    days.forEach(function (d) {
      run = (prev !== null && d === prev + 1) ? run + 1 : 1;
      if (run > longest) longest = run;
      prev = d;
    });
    var todayNum = dayNumber(dayKey(today == null ? new Date() : today));
    var current = 0;
    if (days.length) {
      var last = days[days.length - 1];
      if (last === todayNum || last === todayNum - 1) { // alive if practised today or yesterday
        current = 1;
        for (var i = days.length - 1; i > 0 && days[i - 1] === days[i] - 1; i--) current++;
      }
    }
    return {
      currentStreak: current,
      longestStreak: longest,
      totalDays: days.length,
      totalTests: list.filter(function (i) { return dayKey(i); }).length,
      lastActiveDay: days.length ? new Date(days[days.length - 1] * 86400000).toISOString().slice(0, 10) : null,
      practisedToday: days.length > 0 && days[days.length - 1] === todayNum
    };
  }

  /* ---------- Badges (pure) ---------- */
  var STREAK_BADGES = [
    { id: 'streak-3', kind: 'streak', threshold: 3, icon: '🔥', label: '3-day streak' },
    { id: 'streak-7', kind: 'streak', threshold: 7, icon: '⚡', label: '7-day streak' },
    { id: 'streak-14', kind: 'streak', threshold: 14, icon: '🌟', label: '14-day streak' },
    { id: 'streak-30', kind: 'streak', threshold: 30, icon: '👑', label: '30-day streak' }
  ];
  var TEST_BADGES = [
    { id: 'tests-1', kind: 'tests', threshold: 1, icon: '🎯', label: 'First test' },
    { id: 'tests-10', kind: 'tests', threshold: 10, icon: '📚', label: '10 tests' },
    { id: 'tests-25', kind: 'tests', threshold: 25, icon: '🧠', label: '25 tests' },
    { id: 'tests-50', kind: 'tests', threshold: 50, icon: '🏅', label: '50 tests' },
    { id: 'tests-100', kind: 'tests', threshold: 100, icon: '🏆', label: '100 tests' }
  ];
  function computeBadges(stats) {
    stats = stats || {};
    // Streak badges key off the LONGEST streak so an earned badge is never lost.
    var values = { streak: stats.longestStreak || 0, tests: stats.totalTests || 0 };
    var all = STREAK_BADGES.concat(TEST_BADGES).map(function (b) {
      var value = values[b.kind];
      return { id: b.id, kind: b.kind, threshold: b.threshold, icon: b.icon, label: b.label,
               earned: value >= b.threshold, progress: Math.min(value, b.threshold) };
    });
    var next = null;
    all.forEach(function (b) {
      if (!b.earned && (!next || (b.threshold - b.progress) < (next.threshold - next.progress))) next = b;
    });
    return { badges: all, earned: all.filter(function (b) { return b.earned; }), next: next };
  }
  function summarise(scoreDates, today) {
    var streaks = computeStreaks(scoreDates, today);
    var badges = computeBadges(streaks);
    return { streaks: streaks, badges: badges.badges, earnedBadges: badges.earned, nextBadge: badges.next };
  }
  function streakBadgeHTML(summary) { // pairs with .dp-streak / .dp-badge in polish.css
    var s = summary.streaks;
    var html = '<span class="dp-streak' + (s.currentStreak ? '' : ' dp-streak--cold') + '">' +
      '<span class="dp-streak__flame" aria-hidden="true">🔥</span>' +
      s.currentStreak + '-day streak</span>';
    if (summary.earnedBadges.length) {
      html += ' <span class="dp-badges">' + summary.earnedBadges.map(function (b) {
        return '<span class="dp-badge"><span class="dp-badge__icon" aria-hidden="true">' + b.icon +
          '</span>' + b.label + '</span>';
      }).join('') + '</span>';
    }
    return html;
  }

  var api = { THEME_KEY: THEME_KEY, resolveTheme: resolveTheme, nextTheme: nextTheme,
    dayKey: dayKey, computeStreaks: computeStreaks, computeBadges: computeBadges,
    summarise: summarise, streakBadgeHTML: streakBadgeHTML,
    STREAK_BADGES: STREAK_BADGES, TEST_BADGES: TEST_BADGES };

  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  global.DpPolish = api;

  /* ---------- Browser glue (skipped in Node) ---------- */
  if (typeof document === 'undefined') return;
  function storedTheme() {
    try { return global.localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    // Background loops (index.html) start in dark / stop in light, no reload.
    try {
      global.dispatchEvent(new global.CustomEvent('dp-theme-change', { detail: { theme: theme } }));
    } catch (e) {}
    if (persist) { try { global.localStorage.setItem(THEME_KEY, theme); } catch (e) {} }
    var btn = document.querySelector('.dp-theme-toggle');
    if (btn) {
      var toLight = theme === 'dark';
      // Icon shows the mode you switch TO, with fixed colours (emoji glyphs
      // rendered pale/yellow and felt reversed): dark mode -> gold sun,
      // light mode -> navy moon.
      btn.innerHTML = toLight
        ? '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><g fill="none" stroke="#e8930c" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8"/></g><circle cx="12" cy="12" r="4.6" fill="#f5b301" stroke="#e8930c" stroke-width="1.6"/></svg>'
        : '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M20.6 14.2A8.8 8.8 0 1 1 9.8 3.4a7.2 7.2 0 1 0 10.8 10.8Z" fill="#0b2a5b"/></svg>';
      btn.setAttribute('aria-label', toLight
        ? 'Switch to light mode'
        : 'Switch to dark mode');
      btn.setAttribute('aria-pressed', String(theme === 'light'));
      btn.title = btn.getAttribute('aria-label');
    }
    return theme;
  }
  api.applyTheme = applyTheme;
  api.toggleTheme = function () {
    return applyTheme(nextTheme(document.documentElement.dataset.theme || 'dark'), true);
  };
  function init() {
    var mq = global.matchMedia ? global.matchMedia('(prefers-color-scheme: light)') : null;
    applyTheme(resolveTheme(storedTheme(), !!(mq && mq.matches)), false);
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function (e) {
        if (!storedTheme()) applyTheme(resolveTheme(null, e.matches), false);
      });
    }
    var header = document.querySelector('.portal-header');
    if (header && !header.querySelector('.dp-theme-toggle')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dp-theme-toggle';
      btn.addEventListener('click', api.toggleTheme);
      // Sit beside the existing header actions (GK / session buttons) when present.
      var actions = header.querySelector('#sessionBar');
      (actions && actions.parentElement ? actions.parentElement : header).appendChild(btn);
      applyTheme(document.documentElement.dataset.theme, false); // label the new button
    }
    initZeroScrollCourseTabs();
  }

  /* ---------- Zero-Scroll Desktop Course Tabs (SSC & CTET) ---------- */
  function buildSectionTabs(sectionId, tabDefs, headingSelector) {
    var section = document.getElementById(sectionId);
    if (!section || section.dataset.dpTabbed === '1') return;
    var headings = Array.prototype.slice.call(section.querySelectorAll(headingSelector));
    if (headings.length < tabDefs.length) return;
    var panels = [];
    tabDefs.forEach(function (def, i) {
      var h = headings[i];
      var p = h.nextElementSibling;
      var grid = p && p.classList.contains('lp-grid') ? p : (p ? p.nextElementSibling : null);
      if (grid && grid.classList.contains('lp-grid')) {
        var note = (p && p !== grid && p.classList.contains('lp-note')) ? p : null;
        panels.push({ def: def, h: h, note: note, grid: grid });
      }
    });
    if (panels.length < 2) return;
    section.dataset.dpTabbed = '1';
    section.classList.add('dp-ws-tabbed');

    var bar = document.createElement('div');
    bar.className = 'dp-ws-tabs';
    bar.setAttribute('role', 'tablist');
    var firstHeading = panels[0].h;
    var insertBeforeEl = (sectionId === 'sscTopics' && panels[0].note) ? panels[0].grid : firstHeading;
    section.insertBefore(bar, insertBeforeEl);

    function activate(idx) {
      panels.forEach(function (pn, j) {
        var show = j === idx;
        if (sectionId === 'sscTopics' && j === 0) {
          // Keep main SSC heading as panel title inside workspace header
          pn.h.classList.remove('dp-ws-hidden');
        } else {
          pn.h.classList.toggle('dp-ws-hidden', !show);
        }
        if (pn.note) pn.note.classList.toggle('dp-ws-hidden', !show);
        pn.grid.classList.toggle('dp-ws-hidden', !show);
      });
      Array.prototype.forEach.call(bar.querySelectorAll('button'), function (b, j) {
        var active = j === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    }

    panels.forEach(function (pn, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dp-ws-tab';
      btn.setAttribute('role', 'tab');
      btn.textContent = pn.def.label;
      btn.addEventListener('click', function () { activate(idx); });
      bar.appendChild(btn);
    });
    // SSC: also wrap heading + intro note cleanly if first panel is Quant
    if (sectionId === 'sscTopics') {
      panels[0].grid.before(bar);
      section.insertBefore(bar, panels[0].note || panels[0].grid);
    }
    activate(0);
  }

  function enhanceBriefingLayout() {
    var card = document.getElementById('studentBriefingCard');
    if (!card || card.dataset.dpWsBuilt === '1') return;
    var children = Array.prototype.slice.call(card.children);
    var lvl = document.getElementById('levelSelectorBox');
    var lang = document.getElementById('languageSelectorBox');
    var board = document.getElementById('boardRevisionBox');
    var town = document.getElementById('mathsTownGameBtn');
    if (!lvl) return;
    card.dataset.dpWsBuilt = '1';
    card.classList.add('dp-brief-ws');
    var grid = document.createElement('div');
    grid.className = 'dp-brief-grid';
    var left = document.createElement('div');
    left.className = 'dp-brief-col';
    var right = document.createElement('div');
    right.className = 'dp-brief-col';
    // Move setup controls to left, policy/trophies/actions to right
    var h3 = children[0];
    var sub = children[1];
    if (town) left.appendChild(town); // chapter game first, clearly visible (Classes 7-10)
    if (board) left.appendChild(board);
    left.appendChild(lvl);
    if (lang) left.appendChild(lang);
    Array.prototype.slice.call(card.children).forEach(function (el) {
      if (el === h3 || el === sub || el === grid) return;
      right.appendChild(el);
    });
    grid.appendChild(left);
    grid.appendChild(right);
    card.appendChild(grid);
  }

  function initZeroScrollCourseTabs() {
    buildSectionTabs('sscTopics', [
      { label: '📐 Quant (15)' },
      { label: '🧠 Reasoning (10)' },
      { label: '📚 English (10)' },
      { label: '🌏 General Awareness (10)' }
    ], 'h3.lp-h');
    buildSectionTabs('ctetStructure', [
      { label: '📘 Paper I · Classes 1–5' },
      { label: '📗 Paper II · Classes 6–8' }
    ], ':scope > h4');
    enhanceBriefingLayout();
  }
  api.initZeroScrollCourseTabs = initZeroScrollCourseTabs;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);

/* ===== Touch panel scroll buttons + mode cleanup (2027-01-02) =====
   Classroom interactive panels may deliver touch as mouse-drag, which
   does not scroll the page, and show no usable scrollbar. These large
   fixed buttons appear only on long list pages and never during a
   game/quiz (sbg-fullscreen / focus-mode / quiz-clean-mode). */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  var wrap = null;
  function inPlay() {
    var b = document.body;
    return b && (b.classList.contains('sbg-fullscreen') ||
      b.classList.contains('focus-mode') ||
      b.classList.contains('quiz-clean-mode'));
  }
  function cleanupStuckModes() {
    /* Safety net: leaving Strong Base / a quiz must restore scrolling. */
    var b = document.body; if (!b) return;
    var fv = document.getElementById('foundationView');
    if (b.classList.contains('sbg-fullscreen') && fv &&
        getComputedStyle(fv).display === 'none') {
      b.classList.remove('sbg-fullscreen');
    }
    var qa = document.getElementById('questionArea');
    var qc = document.getElementById('quizCard');
    var quizGone = (!qc || getComputedStyle(qc).display === 'none') &&
                   (!qa || getComputedStyle(qa).display === 'none');
    if (quizGone && b.classList.contains('focus-mode')) {
      b.classList.remove('focus-mode');
    }
  }
  function ensure() {
    if (wrap) return wrap;
    wrap = document.createElement('div');
    wrap.id = 'dpScrollBtns';
    wrap.setAttribute('aria-label', 'Scroll');
    [['▲', 'Scroll up', -1], ['▼', 'Scroll down', 1]].forEach(function (cfg) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = cfg[0];
      btn.setAttribute('aria-label', cfg[1]);
      btn.addEventListener('click', function () {
        window.scrollBy({ top: cfg[2] * window.innerHeight * 0.8, behavior: 'smooth' });
      });
      wrap.appendChild(btn);
    });
    document.body.appendChild(wrap);
    return wrap;
  }
  function update() {
    cleanupStuckModes();
    var el = ensure();
    var longPage = document.documentElement.scrollHeight > window.innerHeight * 1.6;
    el.classList.toggle('dp-show', !!longPage && !inPlay());
  }
  var timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(update, 250); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else { schedule(); }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  if (window.MutationObserver && document.body) {
    new MutationObserver(schedule).observe(document.body,
      { attributes: true, attributeFilter: ['class'], childList: true, subtree: true });
  }
  setInterval(update, 3000);
})();
