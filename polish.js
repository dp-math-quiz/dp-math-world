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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
