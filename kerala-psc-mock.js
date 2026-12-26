/* DP MATH WORLD — Kerala PSC LD Clerk (LDC) 100-Question Full OMR Mock Test (kerala-psc-mock.js)
 * Real exam-hall simulation: 100 weighted Malayalam questions, 75:00 countdown timer,
 * Fisher-Yates shuffled options (~25% A/B/C/D), 1-100 OMR palette, Clear Answer,
 * +1 / -0.33 OMR scoring, subject-wise breakdown & full explanation review.
 */
(function () {
  'use strict';

  var TOTAL_SECS = 75 * 60; // 75 minutes
  var WEIGHTS = [
    ['kerala-admin', 17], ['maths', 10], ['english', 10], ['malayalam', 10],
    ['biology', 8], ['history', 7], ['geography', 7], ['economics', 7],
    ['constitution', 7], ['computer', 7], ['physics', 5], ['chemistry', 5]
  ];
  var OPTS = ['A', 'B', 'C', 'D'];

  var m = { active: false, qs: [], ans: [], idx: 0, secs: TOTAL_SECS, timer: null, done: false, showReview: false };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function shuffleOpts(q, subName) {
    var perm = shuffle([0, 1, 2, 3]);
    return {
      sub: subName,
      q: q.q,
      o: perm.map(function (idx) { return q.o[idx]; }),
      a: perm.indexOf(q.a),
      e: q.e || ''
    };
  }
  function buildPaper() {
    var data = window.KPSC_LDC_DATA;
    if (!data || !data.subjects) return [];
    var byId = {};
    data.subjects.forEach(function (s) { byId[s.id] = s; });
    var picked = [];
    var used = {};
    WEIGHTS.forEach(function (pair) {
      var s = byId[pair[0]];
      if (!s || !s.qs) return;
      var pool = shuffle(s.qs);
      var take = Math.min(pair[1], pool.length);
      for (var i = 0; i < take; i++) {
        used[pool[i].q] = true;
        picked.push(shuffleOpts(pool[i], s.name));
      }
    });
    if (picked.length < 100) {
      var extra = [];
      data.subjects.forEach(function (s) {
        (s.qs || []).forEach(function (q) { if (!used[q.q]) extra.push({ s: s.name, q: q }); });
      });
      shuffle(extra).slice(0, 100 - picked.length).forEach(function (x) {
        picked.push(shuffleOpts(x.q, x.s));
      });
    }
    return shuffle(picked).slice(0, 100);
  }

  function stopTimer() {
    if (m.timer) { clearInterval(m.timer); m.timer = null; }
  }
  function fmtTime(s) {
    var mm = Math.floor(s / 60);
    var ss = s % 60;
    return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
  }
  function startTimer() {
    stopTimer();
    m.timer = setInterval(function () {
      if (!m.active || m.done) { stopTimer(); return; }
      m.secs -= 1;
      var el = document.getElementById('kpmTimer');
      if (el) {
        el.textContent = '⏱ ' + fmtTime(Math.max(0, m.secs));
        el.className = 'kh-timer' + (m.secs <= 300 ? ' is-danger' : m.secs <= 900 ? ' is-warn' : '');
      }
      if (m.secs <= 0) {
        stopTimer();
        m.done = true;
        renderMock();
      }
    }, 1000);
  }

  function renderMock() {
    var root = document.getElementById('keralaPscRoot');
    if (!root) return;
    root.setAttribute('lang', 'ml');

    if (m.done) {
      stopTimer();
      var correct = 0, wrong = 0, skip = 0;
      var bySub = {};
      m.qs.forEach(function (q, i) {
        if (!bySub[q.sub]) bySub[q.sub] = { c: 0, w: 0, s: 0, t: 0 };
        bySub[q.sub].t++;
        if (m.ans[i] === null) { skip++; bySub[q.sub].s++; }
        else if (m.ans[i] === q.a) { correct++; bySub[q.sub].c++; }
        else { wrong++; bySub[q.sub].w++; }
      });
      var score = Math.max(0, correct - wrong * (1 / 3)).toFixed(2);
      var rowsHtml = Object.keys(bySub).map(function (k) {
        var b = bySub[k];
        return '<tr><td><strong>' + esc(k) + '</strong></td><td>' + b.c + '</td><td>' + b.w + '</td><td>' + b.s + '</td><td>' + Math.round(b.c * 100 / b.t) + '%</td></tr>';
      }).join('');
      var reviewHtml = m.showReview
        ? '<div class="kpm-review">' + m.qs.map(function (q, i) {
            var u = m.ans[i];
            var cls = u === null ? 'is-skip' : u === q.a ? 'is-right' : 'is-wrong';
            return '<div class="kpm-rev-item ' + cls + '">' +
              '<strong>' + (i + 1) + '. ' + esc(q.q) + '</strong>' +
              '<div>' + (u === null ? '⏭ ഒഴിവാക്കി' : 'നിങ്ങൾ: ' + OPTS[u] + ' (' + esc(q.o[u]) + ')') + ' · ശരി: <b>' + OPTS[q.a] + ' (' + esc(q.o[q.a]) + ')</b></div>' +
              (q.e ? '<small>' + esc(q.e) + '</small>' : '') +
            '</div>';
          }).join('') + '</div>'
        : '';
      root.innerHTML =
        '<div class="kh-done">' +
          '<div class="kh-trophy">' + (Number(score) >= 65 ? '🏆' : Number(score) >= 45 ? '🎯' : '💪') + '</div>' +
          '<h3>📝 100-Q OMR മോക്ക് ടെസ്റ്റ് — ഫലം</h3>' +
          '<div class="kh-score-grid">' +
            '<div><b>' + correct + '</b><span>ശരി (+1)</span></div>' +
            '<div><b>' + wrong + '</b><span>തെറ്റ് (−0.33)</span></div>' +
            '<div><b>' + skip + '</b><span>ഒഴിവാക്കി (0)</span></div>' +
            '<div class="is-main"><b>' + score + ' / 100</b><span>OMR സ്കോർ</span></div>' +
          '</div>' +
          '<table class="sr-table" style="margin:1rem 0;text-align:left"><thead><tr><th>വിഷയം</th><th>ശരി</th><th>തെറ്റ്</th><th>ഒഴിവാക്കി</th><th>കൃത്യം</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
          '<div class="kh-done-btns">' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.kpmToggleReview()">' + (m.showReview ? '🔼 റിവ്യൂ മറയ്ക്കൂ' : '📖 എല്ലാ ഉത്തരങ്ങളും കാണൂ') + '</button>' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khStartPscMock()">🔄 പുതിയ 100-Q ടെസ്റ്റ്</button>' +
            '<button type="button" class="lp-btn lp-btn-navy" onclick="window.kpmExit()">← PSC വിഷയങ്ങൾ</button>' +
          '</div>' +
          reviewHtml +
        '</div>';
      return;
    }

    var q = m.qs[m.idx];
    var picked = m.ans[m.idx];
    var answeredCount = m.ans.filter(function (v) { return v !== null; }).length;
    root.innerHTML =
      '<div class="kpm-wrap">' +
        '<div class="kh-qtop">' +
          '<button type="button" class="kh-mini-back" onclick="window.kpmExit()">✕ നിർത്തൂ</button>' +
          '<span class="kh-qtitle">📝 LDC മോക്ക് · ' + (m.idx + 1) + ' / 100 · <small>' + esc(q.sub) + '</small></span>' +
          '<span class="kh-timer' + (m.secs <= 300 ? ' is-danger' : m.secs <= 900 ? ' is-warn' : '') + '" id="kpmTimer">⏱ ' + fmtTime(Math.max(0, m.secs)) + '</span>' +
          '<button type="button" class="kpm-submit-btn" onclick="window.kpmSubmit()">✅ Submit (' + answeredCount + '/100)</button>' +
        '</div>' +
        '<div class="kh-prog"><i style="width:' + answeredCount + '%"></i></div>' +
        '<div class="kh-qtext">' + (m.idx + 1) + '. ' + esc(q.q) + '</div>' +
        '<div class="kh-opts">' +
          q.o.map(function (opt, i) {
            var sel = picked === i ? ' is-selected' : '';
            return '<button type="button" class="kh-opt' + sel + '" onclick="window.kpmPick(' + i + ')"><b>' + OPTS[i] + '</b><span>' + esc(opt) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="kpm-nav">' +
          '<button type="button" class="kh-mini-back" ' + (m.idx === 0 ? 'disabled' : '') + ' onclick="window.kpmGo(' + (m.idx - 1) + ')">← മുമ്പത്തേത്</button>' +
          '<button type="button" class="kh-mini-back" onclick="window.kpmClear()">✖ ഉത്തരം മാറ്റൂ</button>' +
          '<button type="button" class="lp-btn lp-btn-primary" style="min-height:40px;padding:.45rem 1.1rem" onclick="window.kpmGo(' + Math.min(99, m.idx + 1) + ')">' + (m.idx === 99 ? 'അവസാനം' : 'അടുത്തത് →') + '</button>' +
        '</div>' +
        '<div class="kpm-palette-wrap">' +
          '<div class="kpm-pal-head">OMR ചോദ്യ പട്ടിക (പച്ച = ഉത്തരം നൽകി · ചാര = ഒഴിവാക്കി)</div>' +
          '<div class="kpm-palette">' +
            m.qs.map(function (_, i) {
              var cls = 'kpm-dot' + (m.ans[i] !== null ? ' is-ans' : '') + (i === m.idx ? ' is-cur' : '');
              return '<button type="button" class="' + cls + '" onclick="window.kpmGo(' + i + ')">' + (i + 1) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';
    if (!m.timer) startTimer();
  }

  window.khStartPscMock = function () {
    if (typeof window.khCheckPscAccess === 'function' && !window.khCheckPscAccess()) return;
    var paper = buildPaper();
    if (!paper.length) return;
    m.active = true;
    m.qs = paper;
    m.ans = paper.map(function () { return null; });
    m.idx = 0;
    m.secs = TOTAL_SECS;
    m.done = false;
    m.showReview = false;
    stopTimer();
    renderMock();
  };
  window.kpmPick = function (i) { m.ans[m.idx] = i; renderMock(); };
  window.kpmClear = function () { m.ans[m.idx] = null; renderMock(); };
  window.kpmGo = function (i) { if (i >= 0 && i < m.qs.length) { m.idx = i; renderMock(); } };
  window.kpmSubmit = function () {
    var answered = m.ans.filter(function (v) { return v !== null; }).length;
    if (!confirm('നിങ്ങൾ ' + answered + ' / 100 ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകി. ഇപ്പോൾ Submit ചെയ്യണോ?')) return;
    stopTimer();
    m.done = true;
    renderMock();
  };
  window.kpmToggleReview = function () { m.showReview = !m.showReview; renderMock(); };
  window.kpmExit = function () {
    if (!m.done && !confirm('മോക്ക് ടെസ്റ്റ് അവസാനിപ്പിച്ച് PSC വിഷയങ്ങളിലേക്ക് മടങ്ങണോ?')) return;
    stopTimer();
    m.active = false;
    if (typeof window.khRenderPsc === 'function') window.khRenderPsc();
  };
})();
