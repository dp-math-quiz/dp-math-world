/* DP MATH WORLD — Shared Quiz Hub for Kerala PSC (LDC, Malayalam-only)
 * and Kerala State Syllabus (SCERT — Class 9 & SSLC).
 */
(function () {
  'use strict';

  var state = {
    psc: { subjectId: null, idx: 0, picked: null, correct: 0, wrong: 0, negMode: true, done: false },
    scert: { grade: 'class9', chapterId: null, idx: 0, picked: null, correct: 0, done: false }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------------- KERALA PSC (LD Clerk — Malayalam Only) ---------------- */
  function getPscSubject(id) {
    var d = window.KPSC_LDC_DATA;
    if (!d) return null;
    for (var i = 0; i < d.subjects.length; i++) if (d.subjects[i].id === id) return d.subjects[i];
    return null;
  }

  function renderPsc() {
    var root = document.getElementById('keralaPscRoot');
    var d = window.KPSC_LDC_DATA;
    if (!root || !d) return;
    root.setAttribute('lang', 'ml');

    if (!state.psc.subjectId) {
      var total = d.subjects.reduce(function (acc, s) { return acc + s.qs.length; }, 0);
      root.innerHTML =
        '<div class="kh-head">' +
          '<span class="lp-status lp-status-live">LIVE · ' + total + ' ചോദ്യങ്ങൾ · മലയാളം മാത്രം</span>' +
          '<h3 class="lp-h">🏛️ കേരള പിഎസ്‌സി — LD Clerk (LDC)</h3>' +
          '<p class="lp-note">' + esc(d.subtitle) + '</p>' +
          '<label class="kh-neg-toggle">' +
            '<input type="checkbox" ' + (state.psc.negMode ? 'checked' : '') + ' onchange="window.khPscToggleNeg(this.checked)" />' +
            '<span><strong>OMR നെഗറ്റീവ് മാർക്കിംഗ് (−0.33)</strong> ഓൺ ചെയ്യൂ</span>' +
          '</label>' +
        '</div>' +
        '<div class="kh-grid">' +
          d.subjects.map(function (s) {
            return '<button type="button" class="kh-card" onclick="window.khPscStart(\'' + s.id + '\')">' +
              '<span class="kh-card-top"><span class="kh-ico">' + s.icon + '</span><span class="kh-badge">' + esc(s.marks) + '</span></span>' +
              '<strong>' + esc(s.name) + '</strong>' +
              '<span class="kh-desc">' + esc(s.desc) + '</span>' +
              '<span class="kh-meta">' + s.qs.length + ' ചോദ്യങ്ങൾ · തുടങ്ങൂ →</span>' +
            '</button>';
          }).join('') +
        '</div>';
      return;
    }

    var sub = getPscSubject(state.psc.subjectId);
    if (!sub) { state.psc.subjectId = null; renderPsc(); return; }

    if (state.psc.done) {
      var raw = state.psc.correct - (state.psc.negMode ? state.psc.wrong * (1 / 3) : 0);
      var finalScore = Math.max(0, raw).toFixed(2);
      var pct = Math.round((state.psc.correct / sub.qs.length) * 100);
      root.innerHTML =
        '<div class="kh-done">' +
          '<div class="kh-trophy">' + (pct >= 75 ? '🏆' : pct >= 50 ? '🎯' : '💪') + '</div>' +
          '<h3>' + esc(sub.name) + ' — ഫലം</h3>' +
          '<div class="kh-score-grid">' +
            '<div><b>' + state.psc.correct + '</b><span>ശരി (+1)</span></div>' +
            '<div><b>' + state.psc.wrong + '</b><span>തെറ്റ്' + (state.psc.negMode ? ' (−0.33)' : '') + '</span></div>' +
            '<div class="is-main"><b>' + (state.psc.negMode ? finalScore : state.psc.correct) + ' / ' + sub.qs.length + '</b><span>' + (state.psc.negMode ? 'OMR സ്കോർ' : 'ആകെ മാർക്ക്') + '</span></div>' +
          '</div>' +
          '<div class="kh-done-btns">' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khPscStart(\'' + sub.id + '\')">🔄 വീണ്ടും ശ്രമിക്കൂ</button>' +
            '<button type="button" class="lp-btn lp-btn-navy" onclick="window.khPscBack()">📚 മറ്റ് വിഷയങ്ങൾ</button>' +
          '</div>' +
        '</div>';
      return;
    }

    var q = sub.qs[state.psc.idx];
    var pctBar = Math.round(((state.psc.idx + (state.psc.picked !== null ? 1 : 0)) / sub.qs.length) * 100);
    var opts = ['A', 'B', 'C', 'D'];
    root.innerHTML =
      '<div class="kh-quiz">' +
        '<div class="kh-qtop">' +
          '<button type="button" class="kh-mini-back" onclick="window.khPscBack()">← വിഷയങ്ങൾ</button>' +
          '<span class="kh-qtitle">' + sub.icon + ' ' + esc(sub.name) + ' · ' + (state.psc.idx + 1) + ' / ' + sub.qs.length + '</span>' +
          '<span class="kh-qscore">✅ ' + state.psc.correct + ' · ❌ ' + state.psc.wrong + '</span>' +
        '</div>' +
        '<div class="kh-prog"><i style="width:' + pctBar + '%"></i></div>' +
        '<div class="kh-qtext">' + esc(q.q) + '</div>' +
        '<div class="kh-opts">' +
          q.o.map(function (opt, i) {
            var cls = 'kh-opt';
            if (state.psc.picked !== null) {
              if (i === q.a) cls += ' is-right';
              else if (i === state.psc.picked) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" ' + (state.psc.picked !== null ? 'disabled' : '') + ' onclick="window.khPscPick(' + i + ')">' +
              '<b>' + opts[i] + '</b><span>' + esc(opt) + '</span></button>';
          }).join('') +
        '</div>' +
        (state.psc.picked !== null
          ? '<div class="kh-exp ' + (state.psc.picked === q.a ? 'is-right' : 'is-wrong') + '">' +
              '<strong>' + (state.psc.picked === q.a ? '✅ ശരിയായ ഉത്തരം!' : '❌ തെറ്റിപ്പോയി! ശരിയായ ഉത്തരം: ' + opts[q.a]) + '</strong>' +
              '<p>' + esc(q.e) + '</p>' +
              '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khPscNext()">' +
                (state.psc.idx + 1 >= sub.qs.length ? '📊 ഫലം കാണൂ' : 'അടുത്ത ചോദ്യം →') +
              '</button>' +
            '</div>'
          : '') +
      '</div>';
  }

  window.khPscToggleNeg = function (val) { state.psc.negMode = !!val; };
  window.khPscStart = function (id) {
    state.psc.subjectId = id; state.psc.idx = 0; state.psc.picked = null; state.psc.correct = 0; state.psc.wrong = 0; state.psc.done = false;
    renderPsc();
  };
  window.khPscPick = function (i) {
    if (state.psc.picked !== null) return;
    var sub = getPscSubject(state.psc.subjectId);
    if (!sub) return;
    state.psc.picked = i;
    if (i === sub.qs[state.psc.idx].a) state.psc.correct++;
    else state.psc.wrong++;
    renderPsc();
  };
  window.khPscNext = function () {
    var sub = getPscSubject(state.psc.subjectId);
    if (!sub) return;
    if (state.psc.idx + 1 >= sub.qs.length) state.psc.done = true;
    else { state.psc.idx++; state.psc.picked = null; }
    renderPsc();
  };
  window.khPscBack = function () { state.psc.subjectId = null; renderPsc(); };

  /* ---------------- KERALA SCERT (Class 9 & SSLC) ---------------- */
  function getScertChapter(grade, id) {
    var g = window.KERALA_SCERT_DATA && window.KERALA_SCERT_DATA.grades[grade];
    if (!g) return null;
    for (var i = 0; i < g.chapters.length; i++) if (g.chapters[i].id === id) return g.chapters[i];
    return null;
  }

  function renderScert() {
    var root = document.getElementById('keralaScertRoot');
    var d = window.KERALA_SCERT_DATA;
    if (!root || !d) return;
    var gKey = state.scert.grade;
    var g = d.grades[gKey];

    if (!state.scert.chapterId) {
      root.innerHTML =
        '<div class="kh-head">' +
          '<span class="lp-status lp-status-live">' + esc(g.badge) + '</span>' +
          '<h3 class="lp-h">📘 Kerala State Syllabus (SCERT) — Class 9 &amp; SSLC</h3>' +
          '<p class="lp-note">' + esc(d.subtitle) + '</p>' +
          '<div class="kh-tabs" role="tablist">' +
            '<button type="button" class="kh-tab' + (gKey === 'class9' ? ' is-active' : '') + '" onclick="window.khScertGrade(\'class9\')">Class 9 (15 Ch · 60 Q)</button>' +
            '<button type="button" class="kh-tab' + (gKey === 'sslc' ? ' is-active' : '') + '" onclick="window.khScertGrade(\'sslc\')">SSLC (13 Ch · 65 Q)</button>' +
          '</div>' +
        '</div>' +
        '<div class="kh-grid">' +
          g.chapters.map(function (c) {
            return '<button type="button" class="kh-card" onclick="window.khScertStart(\'' + c.id + '\')">' +
              '<span class="kh-card-top"><span class="kh-ico">📐</span><span class="kh-badge">' + esc(g.label) + '</span></span>' +
              '<strong>' + esc(c.name) + '</strong>' +
              '<span class="kh-desc" lang="ml">' + esc(c.ml) + '</span>' +
              '<span class="kh-meta">' + c.qs.length + ' verified Qs · Start →</span>' +
            '</button>';
          }).join('') +
        '</div>';
      return;
    }

    var ch = getScertChapter(gKey, state.scert.chapterId);
    if (!ch) { state.scert.chapterId = null; renderScert(); return; }

    if (state.scert.done) {
      var pct = Math.round((state.scert.correct / ch.qs.length) * 100);
      root.innerHTML =
        '<div class="kh-done">' +
          '<div class="kh-trophy">' + (pct >= 80 ? '🏆' : pct >= 50 ? '🎯' : '💪') + '</div>' +
          '<h3>' + esc(g.label) + ' · ' + esc(ch.name) + '</h3>' +
          '<div class="kh-score-grid">' +
            '<div class="is-main"><b>' + state.scert.correct + ' / ' + ch.qs.length + '</b><span>Score (' + pct + '%)</span></div>' +
          '</div>' +
          '<div class="kh-done-btns">' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khScertStart(\'' + ch.id + '\')">🔄 Retry Chapter</button>' +
            '<button type="button" class="lp-btn lp-btn-navy" onclick="window.khScertBack()">📚 All ' + esc(g.label) + ' Chapters</button>' +
          '</div>' +
        '</div>';
      return;
    }

    var q = ch.qs[state.scert.idx];
    var pctBar = Math.round(((state.scert.idx + (state.scert.picked !== null ? 1 : 0)) / ch.qs.length) * 100);
    var opts = ['A', 'B', 'C', 'D'];
    root.innerHTML =
      '<div class="kh-quiz">' +
        '<div class="kh-qtop">' +
          '<button type="button" class="kh-mini-back" onclick="window.khScertBack()">← ' + esc(g.label) + '</button>' +
          '<span class="kh-qtitle">' + esc(ch.name) + ' · Q ' + (state.scert.idx + 1) + ' / ' + ch.qs.length + '</span>' +
          '<span class="kh-qscore">✅ ' + state.scert.correct + '</span>' +
        '</div>' +
        '<div class="kh-prog"><i style="width:' + pctBar + '%"></i></div>' +
        '<div class="kh-qtext">' + esc(q.q) + '</div>' +
        '<div class="kh-opts">' +
          q.o.map(function (opt, i) {
            var cls = 'kh-opt';
            if (state.scert.picked !== null) {
              if (i === q.a) cls += ' is-right';
              else if (i === state.scert.picked) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" ' + (state.scert.picked !== null ? 'disabled' : '') + ' onclick="window.khScertPick(' + i + ')">' +
              '<b>' + opts[i] + '</b><span>' + esc(opt) + '</span></button>';
          }).join('') +
        '</div>' +
        (state.scert.picked !== null
          ? '<div class="kh-exp ' + (state.scert.picked === q.a ? 'is-right' : 'is-wrong') + '">' +
              '<strong>' + (state.scert.picked === q.a ? '✅ Correct!' : '❌ Correct Answer: ' + opts[q.a]) + '</strong>' +
              '<p>' + esc(q.e) + '</p>' +
              '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khScertNext()">' +
                (state.scert.idx + 1 >= ch.qs.length ? '📊 See Score' : 'Next Question →') +
              '</button>' +
            '</div>'
          : '') +
      '</div>';
  }

  window.khScertGrade = function (gKey) { state.scert.grade = gKey; state.scert.chapterId = null; renderScert(); };
  window.khScertStart = function (id) {
    state.scert.chapterId = id; state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    renderScert();
  };
  window.khScertPick = function (i) {
    if (state.scert.picked !== null) return;
    var ch = getScertChapter(state.scert.grade, state.scert.chapterId);
    if (!ch) return;
    state.scert.picked = i;
    if (i === ch.qs[state.scert.idx].a) state.scert.correct++;
    renderScert();
  };
  window.khScertNext = function () {
    var ch = getScertChapter(state.scert.grade, state.scert.chapterId);
    if (!ch) return;
    if (state.scert.idx + 1 >= ch.qs.length) state.scert.done = true;
    else { state.scert.idx++; state.scert.picked = null; }
    renderScert();
  };
  window.khScertBack = function () { state.scert.chapterId = null; renderScert(); };

  window.khRenderPsc = renderPsc;
  window.khRenderScert = renderScert;
  // Auto-render if user landed directly on #kerala-psc or #kerala-scert before deferred scripts ran
  if (location.hash === '#kerala-psc') renderPsc();
  if (location.hash === '#kerala-scert') renderScert();
})();
