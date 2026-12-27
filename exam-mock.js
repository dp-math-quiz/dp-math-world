/* DP MATH WORLD — Full exam mocks (exam-mock.js)
 * Idea phase (2026-12-27): SSC + CTET full mocks in exam pattern,
 * built from the existing verified banks (no duplicated data).
 * Kerala PSC already has its 100-Q OMR mock (kerala-psc-mock.js).
 *
 * SSC (CGL Tier-1 pattern): 100 questions · 60 minutes ·
 *   4 sections × 25 (Quant / Reasoning / English / GA) ·
 *   +2 correct, −0.5 wrong, 0 skipped.
 * CTET Paper II subject mock: 120 questions · 120 minutes ·
 *   CDP / Maths / Science / SST × 30 · +1 correct, no negative.
 *   (Language I/II are not part of this site, so this is honestly
 *   labelled a subject mock, not the full 150-question paper.)
 *
 * Exam-hall behaviour: one overall timer (auto-submit at 0),
 * question palette, mark-for-review, clear answer, no feedback
 * until submit, then score + section breakdown + full review
 * with explanations. CTET bilingual items get an EN/हिन्दी toggle.
 * Access is gated by the caller (Premium / Free Mode / PIN /
 * Admin Preview); this file loads only when a mock is opened,
 * so the landing page downloads 0 bytes for it.
 */
(function (global) {
  'use strict';

  var OPTS = ['A', 'B', 'C', 'D'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function poolFromTopics(topicsObj) {
    var out = [];
    if (!topicsObj) return out;
    Object.keys(topicsObj).forEach(function (k) {
      (topicsObj[k] || []).forEach(function (q) { out.push(q); });
    });
    return out;
  }
  /* Normalise one bank item (plain or EN/HI bilingual) and shuffle
   * its options so correct positions stay balanced. */
  function normalise(q, section) {
    var en = q.en || q;
    var hi = q.hi || null;
    var perm = shuffle([0, 1, 2, 3]);
    function mapSide(side) {
      if (!side || !side.options) return null;
      return {
        question: side.question,
        options: perm.map(function (i) { return side.options[i]; }),
        explanation: side.explanation || ''
      };
    }
    return {
      section: section,
      topic: q.topic || section,
      correct: perm.indexOf(q.correct),
      en: mapSide(en),
      hi: mapSide(hi)
    };
  }
  function buildPaper(sections) {
    var paper = [];
    sections.forEach(function (sec) {
      var pool = shuffle(sec.pool || []);
      var seen = {};
      var taken = 0;
      for (var i = 0; i < pool.length && taken < sec.count; i++) {
        var key = String((pool[i].en || pool[i]).question || '');
        if (seen[key]) continue;
        seen[key] = true;
        paper.push(normalise(pool[i], sec.name));
        taken++;
      }
    });
    return paper;
  }
  function scorePaper(paper, answers, marks) {
    var correct = 0, wrong = 0, skipped = 0, score = 0;
    var bySection = {};
    paper.forEach(function (q, i) {
      if (!bySection[q.section]) bySection[q.section] = { total: 0, correct: 0, wrong: 0, skipped: 0, score: 0 };
      var s = bySection[q.section];
      s.total++;
      if (answers[i] == null) { skipped++; s.skipped++; }
      else if (answers[i] === q.correct) { correct++; s.correct++; score += marks.correct; s.score += marks.correct; }
      else { wrong++; s.wrong++; score += marks.wrong; s.score += marks.wrong; }
    });
    return {
      correct: correct, wrong: wrong, skipped: skipped,
      score: Math.round(score * 100) / 100,
      max: paper.length * marks.correct,
      bySection: bySection
    };
  }

  function bank(name) {
    try {
      if (name === 'SSC_TOPICS' && typeof SSC_TOPICS !== 'undefined') return SSC_TOPICS;
      if (name === 'SSC_REASONING_TOPICS' && typeof SSC_REASONING_TOPICS !== 'undefined') return SSC_REASONING_TOPICS;
      if (name === 'SSC_ENGLISH_TOPICS' && typeof SSC_ENGLISH_TOPICS !== 'undefined') return SSC_ENGLISH_TOPICS;
      if (name === 'SSC_GA_TOPICS' && typeof SSC_GA_TOPICS !== 'undefined') return SSC_GA_TOPICS;
      if (name === 'CTET_PAPER2_MATHS' && typeof CTET_PAPER2_MATHS !== 'undefined') return CTET_PAPER2_MATHS;
      if (name === 'CTET_PAPER2_SST' && typeof CTET_PAPER2_SST !== 'undefined') return CTET_PAPER2_SST;
    } catch (e) {}
    return global[name] || null;
  }

  var CONFIGS = {
    ssc: {
      title: '🏆 SSC Full Mock — CGL Tier-1 Pattern',
      minutes: 60,
      marks: { correct: 2, wrong: -0.5 },
      marksText: '+2 correct · −0.5 wrong · 0 skipped',
      sections: function () {
        return [
          { name: 'Quantitative Aptitude', count: 25, pool: poolFromTopics(bank('SSC_TOPICS')) },
          { name: 'Reasoning', count: 25, pool: poolFromTopics(bank('SSC_REASONING_TOPICS')) },
          { name: 'English', count: 25, pool: poolFromTopics(bank('SSC_ENGLISH_TOPICS')) },
          { name: 'General Awareness', count: 25, pool: poolFromTopics(bank('SSC_GA_TOPICS')) }
        ];
      }
    },
    ctet: {
      title: '🎓 CTET Paper II — Subject Full Mock',
      minutes: 120,
      marks: { correct: 1, wrong: 0 },
      marksText: '+1 correct · no negative marking · Language I/II not included',
      sections: function () {
        return [
          { name: 'Child Development & Pedagogy', count: 30, pool: bank('CTET_PAPER2_CDP') || [] },
          { name: 'Mathematics', count: 30, pool: bank('CTET_PAPER2_MATHS') || [] },
          { name: 'Science', count: 30, pool: bank('CTET_PAPER2_SCIENCE') || [] },
          { name: 'Social Studies', count: 30, pool: bank('CTET_PAPER2_SST') || [] }
        ];
      }
    }
  };

  /* ---------------- UI ---------------- */
  var m = null;

  function isLight() {
    try { return document.documentElement.getAttribute('data-theme') === 'light'; } catch (e) { return false; }
  }
  function ensureStyle() {
    if (document.getElementById('dpExamMockStyle')) return;
    var st = document.createElement('style');
    st.id = 'dpExamMockStyle';
    st.textContent = [
      '.dpm-wrap{position:fixed;inset:0;z-index:9999;overflow-y:auto;padding:16px;',
      'background:radial-gradient(1200px 600px at 50% -10%,#1e3a8a 0%,#070d24 55%,#04081a 100%);color:#e2e8f0;font-family:inherit}',
      '.dpm-wrap.light{background:linear-gradient(180deg,#eff6ff,#f8fafc);color:#0a194e}',
      '.dpm-card{max-width:860px;margin:0 auto;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);',
      'border-radius:20px;padding:22px;box-shadow:0 24px 60px rgba(0,0,0,.35)}',
      '.dpm-wrap.light .dpm-card{background:#fff;border-color:#dbeafe;box-shadow:0 18px 44px rgba(10,25,78,.12)}',
      '.dpm-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px}',
      '.dpm-timer{font-size:1.35rem;font-weight:900;padding:6px 16px;border-radius:999px;background:rgba(56,189,248,.16);border:1.5px solid #38bdf8}',
      '.dpm-timer.low{background:rgba(239,68,68,.18);border-color:#ef4444;color:#fca5a5}',
      '.dpm-wrap.light .dpm-timer.low{color:#b91c1c}',
      '.dpm-sec{font-weight:800;opacity:.85}',
      '.dpm-q{font-size:1.12rem;font-weight:700;line-height:1.55;margin:10px 0 16px;white-space:pre-wrap}',
      '.dpm-opt{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;margin:0 0 10px;padding:13px 15px;',
      'border-radius:14px;border:1.5px solid rgba(255,255,255,.22);background:rgba(255,255,255,.05);color:inherit;',
      'font:inherit;font-weight:600;cursor:pointer}',
      '.dpm-wrap.light .dpm-opt{border-color:#cbd5e1;background:#f8fafc}',
      '.dpm-opt.sel{border-color:#22c55e;background:rgba(34,197,94,.16)}',
      '.dpm-opt.right{border-color:#22c55e;background:rgba(34,197,94,.22)}',
      '.dpm-opt.wrong{border-color:#ef4444;background:rgba(239,68,68,.18)}',
      '.dpm-key{flex:0 0 auto;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;',
      'background:linear-gradient(135deg,#f59e0b,#ec4899,#3b82f6);color:#fff;font-weight:900}',
      '.dpm-row{display:flex;flex-wrap:wrap;gap:9px;margin-top:16px}',
      '.dpm-btn{border:0;border-radius:999px;padding:11px 20px;font:inherit;font-weight:800;cursor:pointer;',
      'background:linear-gradient(135deg,#f59e0b,#ec4899,#3b82f6);color:#fff}',
      '.dpm-btn.ghost{background:transparent;border:1.5px solid rgba(148,163,184,.7);color:inherit}',
      '.dpm-btn:disabled{opacity:.45;cursor:not-allowed}',
      '.dpm-pal{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:7px;margin-top:18px}',
      '.dpm-pal button{height:40px;border-radius:10px;border:1.5px solid rgba(148,163,184,.55);background:transparent;',
      'color:inherit;font:inherit;font-weight:800;cursor:pointer}',
      '.dpm-pal button.ans{background:#16a34a;border-color:#16a34a;color:#fff}',
      '.dpm-pal button.mark{background:#f59e0b;border-color:#f59e0b;color:#fff}',
      '.dpm-pal button.cur{outline:3px solid #38bdf8;outline-offset:1px}',
      '.dpm-table{width:100%;border-collapse:collapse;margin:14px 0}',
      '.dpm-table th,.dpm-table td{padding:9px 8px;border-bottom:1px solid rgba(148,163,184,.35);text-align:left}',
      '.dpm-expl{margin:4px 0 18px;padding:12px 14px;border-radius:12px;background:rgba(56,189,248,.12);line-height:1.55}',
      '.dpm-score{font-size:2.2rem;font-weight:900;text-align:center;margin:8px 0}',
      '@media(max-width:560px){.dpm-card{padding:16px}.dpm-q{font-size:1.02rem}}'
    ].join('');
    document.head.appendChild(st);
  }

  function fmt(s) {
    var h = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return (h > 0 ? h + ':' + p(mm) : p(mm)) + ':' + p(ss);
  }
  function stopTimer() { if (m && m.timer) { clearInterval(m.timer); m.timer = null; } }
  function close() {
    stopTimer();
    if (m && m.el && m.el.parentNode) m.el.parentNode.removeChild(m.el);
    m = null;
    document.removeEventListener('keydown', onKey);
  }
  function side(q) { return (m.lang === 'hi' && q.hi) ? q.hi : q.en; }

  function render() {
    if (!m) return;
    var cfg = m.cfg;
    if (m.phase === 'intro') {
      var total = m.paper.length;
      m.el.innerHTML =
        '<div class="dpm-card"><h2 style="margin:0 0 8px">' + esc(cfg.title) + '</h2>' +
        '<p style="line-height:1.6;opacity:.9">' + total + ' questions · ' + cfg.minutes + ' minutes · ' + esc(cfg.marksText) + '<br>' +
        m.sections.map(function (s) { return esc(s.name) + ' — ' + s.count; }).join(' · ') + '</p>' +
        '<p style="line-height:1.6;opacity:.9">Exam-hall rules: the timer runs for the whole paper and submits automatically at 0. ' +
        'Use the palette to jump, mark questions for review, and clear answers. Results and explanations come only after submit.</p>' +
        '<div class="dpm-row"><button type="button" class="dpm-btn" id="dpmStart">▶ Start Mock</button>' +
        '<button type="button" class="dpm-btn ghost" id="dpmExit">✕ Exit</button></div></div>';
      document.getElementById('dpmStart').onclick = begin;
      document.getElementById('dpmExit').onclick = close;
      return;
    }
    if (m.phase === 'result') { renderResult(); return; }
    var q = m.paper[m.idx];
    var sd = side(q);
    var answered = m.answers.filter(function (v) { return v != null; }).length;
    var html =
      '<div class="dpm-card">' +
      '<div class="dpm-top"><span class="dpm-sec">' + esc(q.section) + ' · Q ' + (m.idx + 1) + ' / ' + m.paper.length + '</span>' +
      '<span class="dpm-timer' + (m.secs <= 300 ? ' low' : '') + '" id="dpmTimer">⏱ ' + fmt(m.secs) + '</span></div>' +
      (q.hi ? '<div class="dpm-row" style="margin:0 0 6px"><button type="button" class="dpm-btn ghost" id="dpmLang">' +
        (m.lang === 'hi' ? 'View in English' : 'हिन्दी में देखें') + '</button></div>' : '') +
      '<div class="dpm-q">' + esc(sd.question) + '</div>' +
      sd.options.map(function (opt, i) {
        return '<button type="button" class="dpm-opt' + (m.answers[m.idx] === i ? ' sel' : '') +
          '" data-opt="' + i + '"><span class="dpm-key">' + OPTS[i] + '</span><span>' + esc(opt) + '</span></button>';
      }).join('') +
      '<div class="dpm-row">' +
      '<button type="button" class="dpm-btn ghost" id="dpmPrev"' + (m.idx === 0 ? ' disabled' : '') + '>← Previous</button>' +
      '<button type="button" class="dpm-btn ghost" id="dpmClear">✖ Clear</button>' +
      '<button type="button" class="dpm-btn ghost" id="dpmMark">' + (m.marked[m.idx] ? '⭐ Marked' : '☆ Mark for review') + '</button>' +
      '<button type="button" class="dpm-btn" id="dpmNext">' + (m.idx === m.paper.length - 1 ? 'Last question' : 'Next →') + '</button>' +
      '<button type="button" class="dpm-btn" id="dpmSubmit">✅ Submit (' + answered + '/' + m.paper.length + ')</button>' +
      '<button type="button" class="dpm-btn ghost" id="dpmQuit">✕ Quit</button></div>' +
      '<div class="dpm-pal">' + m.paper.map(function (_, i) {
        var cls = (m.answers[i] != null ? 'ans' : '') + (m.marked[i] ? ' mark' : '') + (i === m.idx ? ' cur' : '');
        return '<button type="button" class="' + cls.trim() + '" data-go="' + i + '">' + (i + 1) + '</button>';
      }).join('') + '</div></div>';
    m.el.innerHTML = html;
    Array.prototype.forEach.call(m.el.querySelectorAll('[data-opt]'), function (b) {
      b.onclick = function () { m.answers[m.idx] = Number(b.getAttribute('data-opt')); render(); };
    });
    Array.prototype.forEach.call(m.el.querySelectorAll('[data-go]'), function (b) {
      b.onclick = function () { m.idx = Number(b.getAttribute('data-go')); render(); m.el.scrollTop = 0; };
    });
    var langBtn = document.getElementById('dpmLang');
    if (langBtn) langBtn.onclick = function () { m.lang = m.lang === 'hi' ? 'en' : 'hi'; render(); };
    document.getElementById('dpmPrev').onclick = function () { if (m.idx > 0) { m.idx--; render(); } };
    document.getElementById('dpmNext').onclick = function () { if (m.idx < m.paper.length - 1) { m.idx++; render(); } };
    document.getElementById('dpmClear').onclick = function () { m.answers[m.idx] = null; render(); };
    document.getElementById('dpmMark').onclick = function () { m.marked[m.idx] = !m.marked[m.idx]; render(); };
    document.getElementById('dpmSubmit').onclick = function () {
      var left = m.paper.length - m.answers.filter(function (v) { return v != null; }).length;
      if (left > 0 && !global.confirm(left + ' question(s) are unanswered. Submit the mock now?')) return;
      finish();
    };
    document.getElementById('dpmQuit').onclick = function () {
      if (global.confirm('Quit this mock? Your answers will be lost.')) close();
    };
  }

  function renderResult() {
    var r = m.result;
    var rows = Object.keys(r.bySection).map(function (name) {
      var s = r.bySection[name];
      return '<tr><td>' + esc(name) + '</td><td>' + s.correct + '/' + s.total + '</td><td>' +
        s.wrong + '</td><td>' + s.skipped + '</td><td><strong>' + s.score + '</strong></td></tr>';
    }).join('');
    var review = '';
    if (m.showReview) {
      review = m.paper.map(function (q, i) {
        var sd = side(q);
        var mine = m.answers[i];
        return '<div class="dpm-q" style="font-size:1rem">Q' + (i + 1) + ' · ' + esc(q.section) + '<br>' + esc(sd.question) + '</div>' +
          sd.options.map(function (opt, oi) {
            var cls = oi === q.correct ? ' right' : (oi === mine ? ' wrong' : '');
            return '<div class="dpm-opt' + cls + '"><span class="dpm-key">' + OPTS[oi] + '</span><span>' + esc(opt) +
              (oi === q.correct ? ' ✓' : (oi === mine ? ' ✕ your answer' : '')) + '</span></div>';
          }).join('') +
          (mine == null ? '<p style="opacity:.85">Skipped.</p>' : '') +
          (sd.explanation ? '<div class="dpm-expl">💡 ' + esc(sd.explanation) + '</div>' : '');
      }).join('');
    }
    m.el.innerHTML =
      '<div class="dpm-card"><h2 style="margin:0;text-align:center">' + esc(m.cfg.title) + '</h2>' +
      '<div class="dpm-score">' + r.score + ' / ' + r.max + '</div>' +
      '<p style="text-align:center;opacity:.9">✅ ' + r.correct + ' correct · ❌ ' + r.wrong + ' wrong · ⏭ ' + r.skipped + ' skipped</p>' +
      '<table class="dpm-table"><tr><th>Section</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Marks</th></tr>' + rows + '</table>' +
      '<div class="dpm-row"><button type="button" class="dpm-btn" id="dpmReview">' +
      (m.showReview ? '🔼 Hide review' : '📖 Review all answers') + '</button>' +
      '<button type="button" class="dpm-btn" id="dpmRetry">🔄 New mock</button>' +
      '<button type="button" class="dpm-btn ghost" id="dpmDone">← Back</button></div>' + review + '</div>';
    document.getElementById('dpmReview').onclick = function () { m.showReview = !m.showReview; render(); };
    document.getElementById('dpmRetry').onclick = function () { start(m.kind); };
    document.getElementById('dpmDone').onclick = close;
    m.el.scrollTop = 0;
  }

  function begin() {
    m.phase = 'exam';
    m.secs = m.cfg.minutes * 60;
    render();
    stopTimer();
    m.timer = setInterval(function () {
      if (!m || m.phase !== 'exam') { stopTimer(); return; }
      m.secs--;
      var t = document.getElementById('dpmTimer');
      if (t) {
        t.textContent = '⏱ ' + fmt(Math.max(0, m.secs));
        if (m.secs <= 300) t.classList.add('low');
      }
      if (m.secs <= 0) finish();
    }, 1000);
  }
  function finish() {
    if (!m || m.phase === 'result') return;
    stopTimer();
    m.result = scorePaper(m.paper, m.answers, m.cfg.marks);
    m.phase = 'result';
    m.showReview = false;
    if (typeof global.dpQuizSound === 'function') { try { global.dpQuizSound('finish'); } catch (e) {} }
    render();
  }
  function onKey(e) {
    if (!m || m.phase !== 'exam') return;
    if (['1', '2', '3', '4'].indexOf(e.key) !== -1) { m.answers[m.idx] = Number(e.key) - 1; render(); }
    else if (e.key === 'ArrowRight' && m.idx < m.paper.length - 1) { m.idx++; render(); }
    else if (e.key === 'ArrowLeft' && m.idx > 0) { m.idx--; render(); }
  }

  function start(kind) {
    var cfg = CONFIGS[kind];
    if (!cfg) return false;
    var sections = cfg.sections();
    var paper = buildPaper(sections);
    var expected = sections.reduce(function (a, s) { return a + s.count; }, 0);
    if (paper.length < expected) {
      global.alert('Mock questions could not be loaded fully. Please check your internet and try again.');
      return false;
    }
    ensureStyle();
    close();
    var el = document.createElement('div');
    el.className = 'dpm-wrap' + (isLight() ? ' light' : '');
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', cfg.title);
    document.body.appendChild(el);
    m = {
      kind: kind, cfg: cfg, sections: sections, paper: paper,
      answers: paper.map(function () { return null; }),
      marked: paper.map(function () { return false; }),
      idx: 0, secs: cfg.minutes * 60, timer: null,
      phase: 'intro', lang: 'en', showReview: false, result: null, el: el
    };
    document.addEventListener('keydown', onKey);
    render();
    el.scrollTop = 0;
    return true;
  }

  global.dpExamMock = { start: start, close: close, CONFIGS: CONFIGS };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { buildPaper: buildPaper, scorePaper: scorePaper, normalise: normalise, CONFIGS: CONFIGS };
  }
})(typeof window !== 'undefined' ? window : globalThis);
