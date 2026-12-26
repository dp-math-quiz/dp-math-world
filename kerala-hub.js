/* DP MATH WORLD — Shared Quiz Hub for Kerala PSC (LDC, Malayalam-only)
 * and Kerala State Syllabus (SCERT — Class 9 & SSLC).
 */
(function () {
  'use strict';

  var state = {
    psc: { subjectId: null, showNotes: false, idx: 0, picked: null, correct: 0, wrong: 0, negMode: true, done: false, customQs: null, timeLeft: 45, timer: null, timeOut: false },
    scert: { grade: 'class9', medium: 'en', chapterId: null, showNotes: false, idx: 0, picked: null, correct: 0, done: false, customQs: null }
  };
  var PSC_TIME_PER_Q = 45;

  function stopPscTimer() {
    if (state.psc.timer) { clearInterval(state.psc.timer); state.psc.timer = null; }
  }
  function startPscTimer() {
    stopPscTimer();
    state.psc.timeLeft = PSC_TIME_PER_Q;
    state.psc.timeOut = false;
    state.psc.timer = setInterval(function () {
      var root = document.getElementById('keralaPscRoot');
      if (!root || !state.psc.subjectId || state.psc.done || state.psc.picked !== null) { stopPscTimer(); return; }
      var view = document.getElementById('keralaPscView');
      if (view && view.style.display === 'none') { stopPscTimer(); return; }
      state.psc.timeLeft -= 1;
      var el = document.getElementById('khPscTimer');
      if (el) {
        el.textContent = '⏱ ' + Math.max(0, state.psc.timeLeft) + 's';
        el.className = 'kh-timer' + (state.psc.timeLeft <= 8 ? ' is-danger' : state.psc.timeLeft <= 15 ? ' is-warn' : '');
      }
      if (state.psc.timeLeft <= 0) {
        stopPscTimer();
        state.psc.picked = -1; // unattempted timeout (no -0.33 penalty!)
        state.psc.timeOut = true;
        renderPsc();
      }
    }, 1000);
  }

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
      stopPscTimer();
      root.innerHTML =
        '<div class="kh-head">' +
          '<span class="lp-status lp-status-live">LIVE · ⏱ 45s/ചോദ്യം · മലയാളം മാത്രം</span>' +
          '<h3 class="lp-h">🏛️ കേരള പിഎസ്‌സി — LD Clerk (LDC)</h3>' +
          '<p class="lp-note">' + esc(d.subtitle) + '</p>' +
          '<label class="kh-neg-toggle">' +
            '<input type="checkbox" ' + (state.psc.negMode ? 'checked' : '') + ' onchange="window.khPscToggleNeg(this.checked)" />' +
            '<span><strong>OMR നെഗറ്റീവ് മാർക്കിംഗ് (−0.33)</strong> ഓൺ ചെയ്യൂ</span>' +
          '</label>' +
          (window.KERALA_GEN
            ? '<div class="kh-gen-row"><button type="button" class="kh-gen-btn" onclick="window.khPscStartGen()">♾️ അനന്തമായ ഗണിത പ്രാക്ടീസ് (പുതിയ ചോദ്യങ്ങൾ!)</button></div>'
            : '') +
        '</div>' +
        '<div class="kh-grid">' +
          d.subjects.map(function (s) {
            return '<div class="kh-card">' +
              '<span class="kh-card-top"><span class="kh-ico">' + s.icon + '</span><span class="kh-badge">' + esc(s.marks) + '</span></span>' +
              '<strong>' + esc(s.name) + '</strong>' +
              '<span class="kh-desc">' + esc(s.desc) + '</span>' +
              '<div class="kh-card-btns">' +
                '<button type="button" class="kh-btn-note" onclick="window.khPscNotes(\'' + s.id + '\')">📖 പഠിക്കൂ</button>' +
                '<button type="button" class="kh-btn-quiz" onclick="window.khPscStart(\'' + s.id + '\')">▶ ക്വിസ്</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
      return;
    }

    var sub = state.psc.subjectId === '__gen__'
      ? { id: '__gen__', name: 'അനന്തമായ ഗണിത പ്രാക്ടീസ്', icon: '♾️', qs: state.psc.customQs || [] }
      : getPscSubject(state.psc.subjectId);
    if (!sub || !sub.qs.length) { state.psc.subjectId = null; renderPsc(); return; }

    if (state.psc.showNotes) {
      stopPscTimer();
      var pNotes = (window.KERALA_NOTES && window.KERALA_NOTES.psc && window.KERALA_NOTES.psc[sub.id]) || [];
      if (typeof window.dpOpenRawGuide === 'function') {
        window.dpOpenRawGuide({
          lang: 'ml',
          badge: 'കേരള പിഎസ്‌സി LDC · READ-ONLY · ' + esc(sub.marks || ''),
          title: sub.icon + ' ' + sub.name + ' — പഠനക്കുറിപ്പ്',
          subtitle: 'ക്വിസ് എടുക്കുന്നതിന് മുമ്പ് ഈ പ്രധാന വസ്തുതകളും പരീക്ഷാ പോയിന്റുകളും ശ്രദ്ധയോടെ പഠിക്കൂ. (Download / Copy disabled)',
          topics: ['പ്രധാന വസ്തുതകൾ', 'PYQ പോയിന്റുകൾ', 'OMR −0.33', '45s ടൈമർ'],
          bodyHtml:
            '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>പ്രധാന പഠന പോയിന്റുകൾ (Key Revision Facts)</h4><p>ഓരോ പോയിന്റും പരീക്ഷയിൽ ആവർത്തിച്ച് ചോദിക്കുന്ന പ്രധാന വിവരങ്ങളാണ്:</p></div></div>' +
              '<div class="sr-explain-box"><ul class="sr-ml-list">' + pNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' +
            '</section>' +
            '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>OMR പരീക്ഷാ തന്ത്രം &amp; സമയം</h4></div></div>' +
              '<div class="sr-two-col">' +
                '<div class="sr-mini-card is-blue"><h5>✅ ശരിയായ ഉത്തരം</h5><p>ഓരോ ശരിയായ ഉത്തരത്തിനും <strong>+1 മാർക്ക്</strong> ലഭിക്കും.</p></div>' +
                '<div class="sr-mini-card is-amber"><h5>⚠️ നെഗറ്റീവ് മാർക്കിംഗ്</h5><p>തെറ്റിയാൽ <strong>−0.33 മാർക്ക്</strong> കുറയും. ഉറപ്പില്ലാത്തവ ഒഴിവാക്കുക!</p></div>' +
              '</div>' +
              '<div class="sr-callout is-gold"><strong>⏱ 45 സെക്കൻഡ് ടൈമർ:</strong> സമയം കഴിഞ്ഞാൽ ചോദ്യം unattempted ആയി കണക്കാക്കും (നെഗറ്റീവ് മാർക്ക് കുറയില്ല).</div>' +
            '</section>',
          ctaLabel: '✅ പഠിച്ചു കഴിഞ്ഞു — ക്വിസ് തുടങ്ങൂ →',
          onStartQuiz: function () { window.khPscStart(sub.id); }
        });
        state.psc.showNotes = false;
        state.psc.subjectId = null;
        renderPsc();
        return;
      }
      root.innerHTML =
        '<div class="kh-notes-wrap">' +
          '<div class="kh-qtop"><button type="button" class="kh-mini-back" onclick="window.khPscBack()">← വിഷയങ്ങൾ</button><span class="kh-badge">' + esc(sub.marks || '') + '</span></div>' +
          '<h3 class="kh-notes-title">' + sub.icon + ' ' + esc(sub.name) + ' — പ്രധാന പോയിന്റുകൾ</h3>' +
          '<p class="kh-notes-sub">ക്വിസ് എടുക്കുന്നതിന് മുമ്പ് ഈ 1-മിനിറ്റ് റിവിഷൻ കാർഡ് വായിച്ച് ഓർക്കുക:</p>' +
          '<ul class="kh-notes-list">' + pNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' +
          '<div class="kh-done-btns">' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khPscStart(\'' + sub.id + '\')">▶ ഇനി ക്വിസ് എടുക്കൂ →</button>' +
            '<button type="button" class="lp-btn lp-btn-navy" onclick="window.khPscBack()">📚 മറ്റ് വിഷയങ്ങൾ</button>' +
          '</div>' +
        '</div>';
      return;
    }

    if (state.psc.done) {
      stopPscTimer();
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
          '<span class="kh-timer' + (state.psc.timeLeft <= 8 ? ' is-danger' : state.psc.timeLeft <= 15 ? ' is-warn' : '') + '" id="khPscTimer">⏱ ' + Math.max(0, state.psc.timeLeft) + 's</span>' +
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
              '<strong>' + (state.psc.timeOut ? '⏰ സമയം കഴിഞ്ഞു! ശരിയായ ഉത്തരം: ' + opts[q.a] : state.psc.picked === q.a ? '✅ ശരിയായ ഉത്തരം!' : '❌ തെറ്റിപ്പോയി! ശരിയായ ഉത്തരം: ' + opts[q.a]) + '</strong>' +
              '<p>' + esc(q.e) + '</p>' +
              '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khPscNext()">' +
                (state.psc.idx + 1 >= sub.qs.length ? '📊 ഫലം കാണൂ' : 'അടുത്ത ചോദ്യം →') +
              '</button>' +
            '</div>'
          : '') +
      '</div>';
    if (state.psc.picked === null && !state.psc.done) {
      if (!state.psc.timer) startPscTimer();
    } else {
      stopPscTimer();
    }
  }

  window.khPscToggleNeg = function (val) { state.psc.negMode = !!val; };
  window.khPscNotes = function (id) {
    stopPscTimer();
    state.psc.subjectId = id; state.psc.showNotes = true; state.psc.done = false; state.psc.picked = null;
    renderPsc();
  };
  window.khPscStart = function (id) {
    if (id === '__gen__') { window.khPscStartGen(); return; }
    stopPscTimer();
    state.psc.subjectId = id; state.psc.showNotes = false; state.psc.customQs = null; state.psc.idx = 0; state.psc.picked = null; state.psc.correct = 0; state.psc.wrong = 0; state.psc.done = false; state.psc.timeLeft = PSC_TIME_PER_Q; state.psc.timeOut = false;
    renderPsc();
  };
  window.khPscStartGen = function () {
    if (!window.KERALA_GEN) return;
    stopPscTimer();
    state.psc.subjectId = '__gen__'; state.psc.customQs = window.KERALA_GEN.pscMathBatch(10);
    state.psc.idx = 0; state.psc.picked = null; state.psc.correct = 0; state.psc.wrong = 0; state.psc.done = false; state.psc.timeLeft = PSC_TIME_PER_Q; state.psc.timeOut = false;
    renderPsc();
  };
  window.khPscPick = function (i) {
    if (state.psc.picked !== null) return;
    var sub = state.psc.subjectId === '__gen__' ? { qs: state.psc.customQs || [] } : getPscSubject(state.psc.subjectId);
    if (!sub || !sub.qs[state.psc.idx]) return;
    stopPscTimer();
    state.psc.picked = i;
    state.psc.timeOut = false;
    if (i === sub.qs[state.psc.idx].a) state.psc.correct++;
    else state.psc.wrong++;
    renderPsc();
  };
  window.khPscNext = function () {
    stopPscTimer();
    var sub = state.psc.subjectId === '__gen__' ? { qs: state.psc.customQs || [] } : getPscSubject(state.psc.subjectId);
    if (!sub) return;
    if (state.psc.idx + 1 >= sub.qs.length) state.psc.done = true;
    else { state.psc.idx++; state.psc.picked = null; state.psc.timeLeft = PSC_TIME_PER_Q; state.psc.timeOut = false; }
    renderPsc();
  };
  window.khPscBack = function () { stopPscTimer(); state.psc.subjectId = null; state.psc.showNotes = false; renderPsc(); };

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
    var med = state.scert.medium;
    var isMl = med === 'ml';
    var g = d.grades[gKey];
    var mlMap = window.KERALA_SCERT_ML || {};
    root.setAttribute('lang', isMl ? 'ml' : 'en');
    var chNum = function (c) { var m = c.name.match(/^(\d+)\./); return m ? m[1] + '. ' : ''; };
    var chLabel = function (c) { return isMl ? chNum(c) + c.ml : c.name; };
    var chSub = function (c) { return isMl ? c.name.replace(/^\d+\.\s*/, '') : c.ml; };
    var gBadge = isMl
      ? (gKey === 'class9' ? 'SCERT പുതിയ സിലബസ് · മലയാളം മീഡിയം' : 'SSLC ബോർഡ് സ്പെഷ്യൽ · മലയാളം മീഡിയം')
      : (gKey === 'class9' ? 'SCERT NEW SYLLABUS · ENGLISH MEDIUM' : 'SSLC BOARD SPECIAL · ENGLISH MEDIUM');
    var gName = isMl ? (gKey === 'class9' ? 'Class 9' : 'SSLC') : g.label;
    var headingText = gKey === 'sslc'
      ? (isMl ? '🏆 കേരള SSLC — ഗണിതം' : '🏆 Kerala SSLC — Mathematics')
      : (isMl ? '📘 കേരള SCERT — Class 9 ഗണിതം' : '📘 Kerala SCERT — Class 9 Mathematics');

    if (!state.scert.chapterId) {
      root.innerHTML =
        '<div class="kh-head">' +
          '<span class="lp-status lp-status-live">' + esc(gBadge) + '</span>' +
          '<h3 class="lp-h">' + headingText + '</h3>' +
          '<p class="lp-note">' + (isMl ? 'SCERT കേരള പാഠപുസ്തകത്തിലെ മലയാളം മീഡിയം പദങ്ങൾ ഉപയോഗിച്ചുള്ള അധ്യായം തിരിച്ചുള്ള പരിശീലനം.' : 'Chapter-wise practice aligned to the latest SCERT Kerala Mathematics textbook.') + '</p>' +
          '<div class="kh-switch-row">' +
            '<div class="kh-tabs kh-med-tabs" role="tablist" aria-label="Medium">' +
              '<button type="button" class="kh-tab kh-tab-med' + (!isMl ? ' is-active' : '') + '" onclick="window.khScertMedium(\'en\')">English Medium</button>' +
              '<button type="button" class="kh-tab kh-tab-med' + (isMl ? ' is-active' : '') + '" lang="ml" onclick="window.khScertMedium(\'ml\')">മലയാളം മീഡിയം</button>' +
            '</div>' +
          '</div>' +
          (window.KERALA_GEN
            ? '<div class="kh-gen-row"><button type="button" class="kh-gen-btn" onclick="window.khScertStartGen()">' +
                (isMl ? '♾️ അനന്തമായ പ്രാക്ടീസ് (പുതിയ ചോദ്യങ്ങൾ!)' : '♾️ Unlimited Practice (New Questions!)') +
              '</button></div>'
            : '') +
        '</div>' +
        '<div class="kh-grid">' +
          g.chapters.map(function (c) {
            return '<div class="kh-card">' +
              '<span class="kh-card-top"><span class="kh-ico">📐</span><span class="kh-badge">' + esc(gName) + ' · ' + (isMl ? 'മലയാളം' : 'EN') + '</span></span>' +
              '<strong>' + esc(chLabel(c)) + '</strong>' +
              '<span class="kh-desc" lang="' + (isMl ? 'en' : 'ml') + '">' + esc(chSub(c)) + '</span>' +
              '<div class="kh-card-btns">' +
                '<button type="button" class="kh-btn-note" onclick="window.khScertNotes(\'' + c.id + '\')">' + (isMl ? '📖 പഠിക്കൂ' : '📖 Study') + '</button>' +
                '<button type="button" class="kh-btn-quiz" onclick="window.khScertStart(\'' + c.id + '\')">' + (isMl ? '▶ ക്വിസ്' : '▶ Quiz') + '</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
      return;
    }

    var isGen = state.scert.chapterId === '__gen__';
    var ch = isGen
      ? { id: '__gen__', name: isMl ? 'അനന്തമായ പ്രാക്ടീസ്' : 'Unlimited Practice', ml: 'അനന്തമായ പ്രാക്ടീസ്', qs: state.scert.customQs || [] }
      : getScertChapter(gKey, state.scert.chapterId);
    if (!ch || !ch.qs.length) { state.scert.chapterId = null; renderScert(); return; }

    if (state.scert.showNotes && !isGen) {
      var nAll = (window.KERALA_NOTES && window.KERALA_NOTES.scert && window.KERALA_NOTES.scert[ch.id]) || null;
      var noteObj = nAll ? (isMl ? nAll.ml : nAll.en) : null;
      if (typeof window.dpOpenRawGuide === 'function' && noteObj) {
        var kBodyHtml = (typeof window.getKeralaScertGuideHtml === 'function')
          ? window.getKeralaScertGuideHtml(ch.id, isMl, noteObj)
          : '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>' + (isMl ? 'പ്രധാന സൂത്രവാക്യങ്ങളും ആശയങ്ങളും' : 'Key Formulas &amp; Concepts') + '</h4></div></div>' +
              '<div class="sr-explain-box"><ul class="sr-ml-list">' + noteObj.f.map(function (ln) { return '<li>' + esc(ln) + '</li>'; }).join('') + '</ul></div>' +
              '<div class="sr-solved"><h5>' + (isMl ? '💡 വിശദമായ ഉദാഹരണം' : '💡 Worked Example') + '</h5><p>' + esc(noteObj.ex) + '</p></div>' +
              '<div class="sr-callout is-gold"><strong>' + (isMl ? '⚠️ പരീക്ഷാ ടിപ്പ്:' : '⚠️ Exam Tip:') + '</strong> ' + esc(noteObj.tip) + '</div>' +
            '</section>';
        window.dpOpenRawGuide({
          lang: isMl ? 'ml' : 'en',
          badge: (gKey === 'sslc' ? 'കേരള SSLC' : 'കേരള SCERT Class 9') + ' · READ-ONLY · ' + (isMl ? 'മലയാളം മീഡിയം' : 'ENGLISH MEDIUM'),
          title: '📖 ' + chLabel(ch),
          subtitle: isMl ? 'SCERT കേരള പാഠപുസ്തകത്തിലെ ചിത്രങ്ങൾ, ആശയങ്ങൾ, സൂത്രവാക്യങ്ങൾ, ഉദാഹരണം & പരീക്ഷാ ടിപ്പ് (Download / Copy disabled).' : 'SCERT Kerala textbook-aligned visual diagrams, concepts, formulas, worked example & exam tip (Download / Copy disabled).',
          topics: isMl ? ['SVG ചിത്രം', 'സൂത്രവാക്യങ്ങൾ', 'ഉദാഹരണം', 'പരീക്ഷാ ടിപ്പ്'] : ['Visual SVG', 'Key Formulas', 'Solved Example', 'Exam Tip'],
          bodyHtml: kBodyHtml,
          ctaLabel: isMl ? '✅ പഠിച്ചു കഴിഞ്ഞു — ക്വിസ് തുടങ്ങൂ →' : '✅ I Understood — Take Chapter Quiz →',
          onStartQuiz: function () { window.khScertStart(ch.id); }
        });
        state.scert.showNotes = false;
        state.scert.chapterId = null;
        renderScert();
        return;
      }
      root.innerHTML =
        '<div class="kh-notes-wrap">' +
          '<div class="kh-qtop">' +
            '<button type="button" class="kh-mini-back" onclick="window.khScertBack()">← ' + esc(gName) + '</button>' +
            '<button type="button" class="kh-mini-back kh-med-inline" onclick="window.khScertMedium(\'' + (isMl ? 'en' : 'ml') + '\')">' + (isMl ? '🌐 English' : '🌐 മലയാളം') + '</button>' +
          '</div>' +
          '<h3 class="kh-notes-title">📖 ' + esc(chLabel(ch)) + '</h3>' +
          (noteObj
            ? '<div class="kh-note-sec"><h4>' + (isMl ? 'പ്രധാന സൂത്രവാക്യങ്ങളും ആശയങ്ങളും' : 'Key Formulas &amp; Concepts') + '</h4>' +
                '<ul class="kh-notes-list">' + noteObj.f.map(function (ln) { return '<li>' + esc(ln) + '</li>'; }).join('') + '</ul></div>' +
              '<div class="kh-note-ex"><strong>' + (isMl ? '💡 ഉദാഹരണം:' : '💡 Solved Example:') + '</strong> ' + esc(noteObj.ex) + '</div>' +
              '<div class="kh-note-tip"><strong>' + (isMl ? '⚠️ പരീക്ഷാ ടിപ്പ്:' : '⚠️ Exam Tip:') + '</strong> ' + esc(noteObj.tip) + '</div>'
            : '<p class="kh-notes-sub">' + (isMl ? 'ചാപ്റ്റർ ക്വിസ് നേരിട്ട് തുടങ്ങൂ.' : 'Ready to practice this chapter!') + '</p>') +
          '<div class="kh-done-btns" style="margin-top:1rem">' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khScertStart(\'' + ch.id + '\')">' + (isMl ? '▶ ഇനി ക്വിസ് എടുക്കൂ →' : '▶ Take Chapter Quiz →') + '</button>' +
            '<button type="button" class="lp-btn lp-btn-navy" onclick="window.khScertBack()">' + (isMl ? '📚 എല്ലാ അധ്യായങ്ങളും' : '📚 All Chapters') + '</button>' +
          '</div>' +
        '</div>';
      return;
    }

    if (state.scert.done) {
      var pct = Math.round((state.scert.correct / ch.qs.length) * 100);
      root.innerHTML =
        '<div class="kh-done">' +
          '<div class="kh-trophy">' + (pct >= 80 ? '🏆' : pct >= 50 ? '🎯' : '💪') + '</div>' +
          '<h3>' + esc(gName) + ' · ' + esc(chLabel(ch)) + '</h3>' +
          '<div class="kh-score-grid">' +
            '<div class="is-main"><b>' + state.scert.correct + ' / ' + ch.qs.length + '</b><span>' + (isMl ? 'സ്കോർ (' + pct + '%)' : 'Score (' + pct + '%)') + '</span></div>' +
          '</div>' +
          '<div class="kh-done-btns">' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khScertStart(\'' + ch.id + '\')">' + (isMl ? '🔄 വീണ്ടും ശ്രമിക്കൂ' : '🔄 Retry Chapter') + '</button>' +
            '<button type="button" class="lp-btn lp-btn-navy" onclick="window.khScertBack()">' + (isMl ? '📚 എല്ലാ അധ്യായങ്ങളും' : '📚 All ' + esc(g.label) + ' Chapters') + '</button>' +
          '</div>' +
        '</div>';
      return;
    }

    var baseQ = ch.qs[state.scert.idx];
    var mlQ = (!isGen && isMl && mlMap[ch.id] && mlMap[ch.id][state.scert.idx]) ? mlMap[ch.id][state.scert.idx] : null;
    var qText = mlQ ? mlQ.q : baseQ.q;
    var qOpts = mlQ ? mlQ.o : baseQ.o;
    var qExp = mlQ ? mlQ.e : baseQ.e;
    var pctBar = Math.round(((state.scert.idx + (state.scert.picked !== null ? 1 : 0)) / ch.qs.length) * 100);
    var opts = ['A', 'B', 'C', 'D'];
    root.innerHTML =
      '<div class="kh-quiz">' +
        '<div class="kh-qtop">' +
          '<button type="button" class="kh-mini-back" onclick="window.khScertBack()">← ' + esc(gName) + '</button>' +
          '<span class="kh-qtitle">' + esc(chLabel(ch)) + ' · ' + (isMl ? 'ചോദ്യം ' : 'Q ') + (state.scert.idx + 1) + ' / ' + ch.qs.length + '</span>' +
          '<button type="button" class="kh-mini-back kh-med-inline" onclick="window.khScertMedium(\'' + (isMl ? 'en' : 'ml') + '\')">' + (isMl ? '🌐 English' : '🌐 മലയാളം') + '</button>' +
          '<span class="kh-qscore">✅ ' + state.scert.correct + '</span>' +
        '</div>' +
        '<div class="kh-prog"><i style="width:' + pctBar + '%"></i></div>' +
        '<div class="kh-qtext">' + esc(qText) + '</div>' +
        '<div class="kh-opts">' +
          qOpts.map(function (opt, i) {
            var cls = 'kh-opt';
            if (state.scert.picked !== null) {
              if (i === baseQ.a) cls += ' is-right';
              else if (i === state.scert.picked) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" ' + (state.scert.picked !== null ? 'disabled' : '') + ' onclick="window.khScertPick(' + i + ')">' +
              '<b>' + opts[i] + '</b><span>' + esc(opt) + '</span></button>';
          }).join('') +
        '</div>' +
        (state.scert.picked !== null
          ? '<div class="kh-exp ' + (state.scert.picked === baseQ.a ? 'is-right' : 'is-wrong') + '">' +
              '<strong>' + (state.scert.picked === baseQ.a
                ? (isMl ? '✅ ശരിയായ ഉത്തരം!' : '✅ Correct!')
                : (isMl ? '❌ ശരിയായ ഉത്തരം: ' + opts[baseQ.a] : '❌ Correct Answer: ' + opts[baseQ.a])) + '</strong>' +
              '<p>' + esc(qExp) + '</p>' +
              '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khScertNext()">' +
                (state.scert.idx + 1 >= ch.qs.length
                  ? (isMl ? '📊 സ്കോർ കാണൂ' : '📊 See Score')
                  : (isMl ? 'അടുത്ത ചോദ്യം →' : 'Next Question →')) +
              '</button>' +
            '</div>'
          : '') +
      '</div>';
    if (state.psc.picked === null && !state.psc.done) {
      if (!state.psc.timer) startPscTimer();
    } else {
      stopPscTimer();
    }
  }

  window.khScertMedium = function (m) {
    state.scert.medium = (m === 'ml' ? 'ml' : 'en');
    if (state.scert.chapterId === '__gen__' && window.KERALA_GEN) {
      state.scert.customQs = window.KERALA_GEN.scertBatch(state.scert.grade, state.scert.medium === 'ml', 10);
      state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    }
    renderScert();
  };
  window.khScertGrade = function (gKey) { state.scert.grade = gKey; state.scert.chapterId = null; state.scert.customQs = null; renderScert(); };
  window.khOpenScert = function (gKey) {
    state.scert.grade = (gKey === 'sslc' ? 'sslc' : 'class9');
    state.scert.chapterId = null;
    state.scert.customQs = null;
    state.scert.done = false;
    if (typeof window.lpShowView === 'function') window.lpShowView('kerala-scert');
    else renderScert();
  };
  window.khScertNotes = function (id) {
    state.scert.chapterId = id; state.scert.showNotes = true; state.scert.customQs = null; state.scert.done = false;
    renderScert();
  };
  window.khScertStart = function (id) {
    if (id === '__gen__') { window.khScertStartGen(); return; }
    state.scert.chapterId = id; state.scert.showNotes = false; state.scert.customQs = null; state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    renderScert();
  };
  window.khScertStartGen = function () {
    if (!window.KERALA_GEN) return;
    state.scert.chapterId = '__gen__';
    state.scert.customQs = window.KERALA_GEN.scertBatch(state.scert.grade, state.scert.medium === 'ml', 10);
    state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    renderScert();
  };
  window.khScertPick = function (i) {
    if (state.scert.picked !== null) return;
    var ch = state.scert.chapterId === '__gen__' ? { qs: state.scert.customQs || [] } : getScertChapter(state.scert.grade, state.scert.chapterId);
    if (!ch || !ch.qs[state.scert.idx]) return;
    state.scert.picked = i;
    if (i === ch.qs[state.scert.idx].a) state.scert.correct++;
    renderScert();
  };
  window.khScertNext = function () {
    var ch = state.scert.chapterId === '__gen__' ? { qs: state.scert.customQs || [] } : getScertChapter(state.scert.grade, state.scert.chapterId);
    if (!ch) return;
    if (state.scert.idx + 1 >= ch.qs.length) state.scert.done = true;
    else { state.scert.idx++; state.scert.picked = null; }
    renderScert();
  };
  window.khScertBack = function () { state.scert.chapterId = null; state.scert.showNotes = false; renderScert(); };

  window.khRenderPsc = renderPsc;
  window.khRenderScert = renderScert;
  // Auto-render if user landed directly on #kerala-psc or #kerala-scert before deferred scripts ran
  if (location.hash === '#kerala-psc') renderPsc();
  if (location.hash === '#kerala-scert') renderScert();
})();
