/* DP MATH WORLD — Shared Quiz Hub for Kerala PSC (LDC, Malayalam-only)
 * and Kerala State Syllabus (SCERT — Class 9 & SSLC).
 */
(function () {
  'use strict';

  var state = {
    psc: { subjectId: null, subtopicId: null, showNotes: false, idx: 0, picked: null, correct: 0, wrong: 0, negMode: true, done: false, customQs: null, sessionQs: null, timeLeft: 45, timer: null, timeOut: false },
    scert: { grade: 'class9', medium: 'en', chapterId: null, showNotes: false, idx: 0, picked: null, correct: 0, done: false, customQs: null, sessionQs: null, sessionPerms: null }
  };
  var PSC_TIME_PER_Q = 45;

  /* Honest Access Gating (matches rest of DP MATH WORLD:
   *   Admin Preview -> all open (no save)
   *   Free Mode + logged in -> all open
   *   Active paid pack -> all open
   *   Registered free tier -> first 2 subjects/chapters open,
   *   1 quiz/day, max 10 questions (same daily_free_quiz server
   *   claim as classes), rest locked behind Premium (Kerala PSC ₹99/month, Kerala SCERT ₹29/month).
   *   SCERT has its own pack (kerala-scert); Class 9/10 Premium
   *   also unlocks SCERT as a bonus. No guest mode: guests get
   *   the login screen, never questions.) */
  function isKhFreeMode() {
    try { return typeof isFreeMode === 'function' && isFreeMode(); } catch (e) { return false; }
  }
  function isKhLoggedIn() {
    // Real login only: legacy GK_OPEN guest identity never counts.
    try {
      return typeof activeStudent !== 'undefined' && !!activeStudent &&
        activeStudent.pin !== 'GK_OPEN' &&
        (activeStudent.adminPreview === true ||
         activeStudent.studentType === 'EXTERNAL' || !!activeStudent.pin);
    } catch (e) { return false; }
  }
  function khLoginGateHtml(isMl) {
    return '<div class="kh-lock-box" style="margin:1rem auto;max-width:460px;text-align:center" lang="' + (isMl ? 'ml' : 'en') + '">' +
      '<div style="font-size:2rem;margin-bottom:.35rem">🔐</div>' +
      '<h4>' + (isMl ? 'ലോഗിൻ ആവശ്യമാണ്' : 'Login Required') + '</h4>' +
      '<p>' + (isMl ? 'കളിക്കാൻ login/register ചെയ്യൂ. Trial Free Mode-ൽ login ചെയ്താൽ എല്ലാം free ആണ്.' : 'Login/register to practise. During the trial Free Mode everything is free after login.') + '</p>' +
      '<div class="kh-lock-btns"><button type="button" class="lp-btn lp-btn-primary" onclick="if(typeof dpRequireLogin===\'function\')dpRequireLogin(\'kerala-psc\',\'kerala-psc\');">' +
      (isMl ? '🔐 ഇപ്പോൾ ലോഗിൻ ചെയ്യൂ' : '🔐 Login / Register Free') + '</button></div></div>';
  }
  function isKhAdminPreview() {
    try { return typeof dpAdminPreviewActive === 'function' && dpAdminPreviewActive(); } catch (e) { return false; }
  }
  function isKhPackUnlocked(packId) {
    if (isKhAdminPreview()) return true;
    if (!isKhLoggedIn()) return false;
    if (isKhFreeMode()) return true;
    try {
      if (typeof isPackActiveForMember === 'function' && isPackActiveForMember(packId)) return true;
    } catch (e) {}
    return false;
  }
  function khScertUnlocked(gKey) {
    // Own SCERT pack, or Class 9 / Class 10 Premium as bonus.
    if (isKhPackUnlocked('kerala-scert')) return true;
    return isKhPackUnlocked(gKey === 'sslc' ? 'class10' : 'class9');
  }
  function khIsFreeTierMember() {
    // Payment Mode registered member without Premium for this hub:
    // daily 1-quiz / 10-question cap applies (classes model).
    if (isKhAdminPreview() || isKhFreeMode() || !isKhLoggedIn()) return false;
    try {
      return typeof activeStudent !== 'undefined' && !!activeStudent &&
        activeStudent.studentType === 'EXTERNAL';
    } catch (e) { return false; }
  }
  async function khClaimDailyFreeQuiz(isMl, packId) {
    // Same server-enforced daily_free_quiz claim as class quizzes.
    if (!khIsFreeTierMember()) return true;
    var uid = '';
    try { uid = (activeStudent && activeStudent.uid) || ''; } catch (e) {}
    if (!uid || typeof window.firebaseClaimDailyFreeQuiz !== 'function' ||
        typeof istDateString !== 'function') {
      alert(isMl ? '⚠️ Free quiz ഇപ്പോൾ verify ചെയ്യാൻ കഴിഞ്ഞില്ല. കുറച്ച് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കൂ.'
                 : '⚠️ Free quiz could not be verified just now. Please wait a few seconds and try again.');
      return false;
    }
    try {
      var result = await window.firebaseClaimDailyFreeQuiz(uid, istDateString());
      if (result && result.allowed) return true;
      alert(isMl ? '🌙 ഇന്നത്തെ free quiz കഴിഞ്ഞു. Free members-ന് ദിവസം 1 quiz (10 ചോദ്യങ്ങൾ) — നാളെ വരൂ, അല്ലെങ്കിൽ Premium (' + (packId === 'kerala-scert' ? '₹29' : '₹99') + '/മാസം) എടുക്കൂ.'
                 : "🌙 Today's free quiz is done. Free members get 1 quiz (10 questions) per day — come back tomorrow, or Go Premium (" + (packId === 'kerala-scert' ? "₹29" : "₹99") + "/month) for unlimited quizzes.");
      return false;
    } catch (err) {
      console.warn('Kerala hub daily free quiz claim failed.', err);
      alert(isMl ? '⚠️ Free quiz verify ചെയ്യാൻ കഴിഞ്ഞില്ല. Internet check ചെയ്ത് വീണ്ടും ശ്രമിക്കൂ.'
                 : '⚠️ Free quiz could not be verified just now. Check your internet and try again.');
      return false;
    }
  }
  function khFlagBtnHtml(id) {
    if (!isKhAdminPreview()) return '';
    return '<button type="button" class="kh-mini-back" id="' + id +
      '" style="border-color:#fca5a5;background:#fef2f2;color:#b91c1c" onclick="window.' +
      (id === 'khPscFlagBtn' ? 'khPscFlagCurrent' : 'khScertFlagCurrent') +
      '()">🚩 Flag</button>';
  }
  function khSubjectIndex(list, id) {
    if (!list) return 999;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return i;
    return 999;
  }
  function khPromptUnlock(isMl, packId) {
    var price = packId === 'kerala-scert' ? '₹29' : '₹99';
    var msg = isKhFreeMode()
      ? (isMl ? 'ഈ ഭാഗം തുറക്കാൻ ദയവായി സൗജന്യമായി ലോഗിൻ ചെയ്യൂ!' : 'Please login free (Launch Offer) to unlock all chapters & unlimited practice!')
      : (isMl ? 'ഈ ഭാഗം Premium (' + price + '/മാസം) ആണ്! ആദ്യ 2 വിഷയങ്ങൾ registered members-ന് free ആണ്.' : 'First 2 chapters are free for registered members. Go Premium (' + price + '/month) to unlock all chapters.');
    var old = document.getElementById('khLockToast');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var div = document.createElement('div');
    div.id = 'khLockToast';
    div.className = 'kh-lock-modal';
    var waHref = 'https://wa.me/919747955576?text=' + encodeURIComponent('Namaste, I want to unlock DP MATH WORLD ' + (packId === 'kerala-psc' ? 'Kerala PSC LDC' : 'Kerala SCERT (Class 9 / SSLC)') + ' pack at Rs ' + (packId === 'kerala-scert' ? '29' : '99') + '/month.');
    div.innerHTML =
      '<div class="kh-lock-box" lang="' + (isMl ? 'ml' : 'en') + '">' +
        '<div style="font-size:2rem;margin-bottom:.35rem">🔒</div>' +
        '<h4>' + (isKhFreeMode() ? (isMl ? 'സൗജന്യ ലോഗിൻ ആവശ്യമാണ്' : 'Free Login Required') : (isMl ? 'Premium അൺലോക്ക് ചെയ്യൂ' : 'Unlock Full Access')) + '</h4>' +
        '<p>' + esc(msg) + '</p>' +
        '<div class="kh-lock-btns">' +
          (!isKhLoggedIn() ? '<button type="button" class="lp-btn lp-btn-primary" onclick="document.getElementById(\'khLockToast\').remove(); if(typeof lpGoPortalLogin===\'function\') lpGoPortalLogin(\'external\');">' + (isMl ? '🔐 ഇപ്പോൾ ലോഗിൻ ചെയ്യൂ' : '🔐 Login Free') + '</button>' : '') +
          (!isKhFreeMode() ? '<a class="lp-btn lp-btn-wa" target="_blank" rel="noopener" href="' + waHref + '">' + (isMl ? '⭐ ' + price + '/മാസം — WhatsApp' : '⭐ Go Premium — ' + price + '/month') + '</a>' : '') +
          '<button type="button" class="lp-btn lp-btn-navy" onclick="document.getElementById(\'khLockToast\').remove()">' + (isMl ? 'അടയ്ക്കുക' : 'Close') + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(div);
  }

  /* Fisher-Yates Option Shuffler (eliminates 80.9% Option B bias!) */
  function makePerm(len) {
    var p = [];
    for (var i = 0; i < len; i++) p.push(i);
    for (var j = len - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = p[j]; p[j] = p[k]; p[k] = tmp;
    }
    return p;
  }
  function shufflePscList(list) {
    return list.map(function (q) {
      var perm = makePerm(q.o.length);
      var newO = perm.map(function (idx) { return q.o[idx]; });
      var newA = perm.indexOf(q.a);
      return { q: q.q, o: newO, a: newA, e: q.e };
    });
  }

  /* Per-user progress tracker (green tick for completed PSC subtopics / subjects)
   * Saves instantly to localStorage AND syncs to Firestore kpsc_progress/{uid}
   * for signed-in Google members so green ticks follow them across devices. */
  var cloudSync = { uid: '', loaded: false, loading: false };
  function currentPscUid() {
    try {
      if (typeof activeStudent !== 'undefined' && activeStudent && activeStudent.uid && !activeStudent.adminPreview) {
        return String(activeStudent.uid);
      }
    } catch (e) {}
    return '';
  }
  function pscProgressKey() {
    var uid = '';
    try {
      if (typeof activeStudent !== 'undefined' && activeStudent && (activeStudent.uid || activeStudent.email)) {
        uid = String(activeStudent.uid || activeStudent.email).toLowerCase().replace(/[^a-z0-9]/g, '');
      }
    } catch (e) {}
    return 'dpKpscDone_v1_' + (uid || 'guest');
  }
  function loadPscDone() {
    try { return JSON.parse(localStorage.getItem(pscProgressKey()) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function mergePscMaps(localMap, remoteMap) {
    var merged = Object.assign({}, localMap || {});
    Object.keys(remoteMap || {}).forEach(function (k) {
      var r = remoteMap[k];
      var l = merged[k];
      if (!r || typeof r !== 'object') return;
      if (!l || (Number(r.ts || 0) >= Number(l.ts || 0))) {
        merged[k] = { pct: Math.max(0, Math.min(100, Number(r.pct || 0))), ts: Number(r.ts || 0) };
      }
    });
    return merged;
  }
  function savePscDone(subjectId, subtopicId, pct) {
    if (isKhAdminPreview()) return; // preview: no local/cloud save
    try {
      var map = loadPscDone();
      var k = subjectId + '::' + (subtopicId || '__all__');
      var cleanPct = Math.max(0, Math.min(100, Math.round(Number(pct || 0))));
      map[k] = { pct: cleanPct, ts: Date.now() };
      localStorage.setItem(pscProgressKey(), JSON.stringify(map));
      var uid = currentPscUid();
      if (uid && typeof window.firebaseSaveKpscProgress === 'function') {
        window.firebaseSaveKpscProgress(uid, map).catch(function (err) {
          console.warn('KPSC cloud save skipped (publish updated firestore.rules):', err && err.code);
        });
      }
    } catch (e) {}
  }
  function ensurePscCloudSynced() {
    if (isKhAdminPreview()) return;
    var uid = currentPscUid();
    if (!uid || typeof window.firebaseGetKpscProgress !== 'function') return;
    if (cloudSync.uid === uid && (cloudSync.loaded || cloudSync.loading)) return;
    cloudSync.uid = uid;
    cloudSync.loading = true;
    cloudSync.loaded = false;
    window.firebaseGetKpscProgress(uid).then(function (data) {
      cloudSync.loading = false;
      cloudSync.loaded = true;
      var remoteDone = (data && data.done && typeof data.done === 'object') ? data.done : null;
      if (!remoteDone) return;
      var localMap = loadPscDone();
      var merged = mergePscMaps(localMap, remoteDone);
      localStorage.setItem(pscProgressKey(), JSON.stringify(merged));
      var pscView = document.getElementById('keralaPscView');
      if (pscView && pscView.style.display !== 'none' && !state.psc.done && state.psc.picked === null && !state.psc.showNotes) {
        renderPsc();
      }
    }).catch(function () {
      cloudSync.loading = false;
      cloudSync.loaded = true;
    });
  }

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
    if (!isKhLoggedIn()) { root.innerHTML = khLoginGateHtml(true); return; }
    root.setAttribute('lang', 'ml');

    if (!state.psc.subjectId) {
      stopPscTimer();
      ensurePscCloudSynced();
      var doneMap = loadPscDone();
      var pscUnlocked = isKhPackUnlocked('kerala-psc');
      root.innerHTML =
        '<div class="kh-head">' +
          '<span class="lp-status lp-status-live">LIVE · ⏱ 45s/ചോദ്യം · മലയാളം മാത്രം</span>' +
          '<h3 class="lp-h">🏛️ കേരള പിഎസ്‌സി — LD Clerk (LDC)</h3>' +
          '<p class="lp-note">' + esc(d.subtitle) + ' സബ്‌ടോപ്പിക്കുകൾ തിരിച്ച് തുടർച്ചയായി പ്രാക്ടീസ് ചെയ്യാം!' + (!pscUnlocked ? ' (ആദ്യ 2 വിഷയങ്ങൾ members-ന് free — ബാക്കിയുള്ളവ ലോഗിൻ/' + (isKhFreeMode() ? 'ഫ്രീ മോഡ്' : '₹99/മാസം') + ')' : '') + '</p>' +
          '<label class="kh-neg-toggle">' +
            '<input type="checkbox" ' + (state.psc.negMode ? 'checked' : '') + ' onchange="window.khPscToggleNeg(this.checked)" />' +
            '<span><strong>OMR നെഗറ്റീവ് മാർക്കിംഗ് (−0.33)</strong> ഓൺ ചെയ്യൂ</span>' +
          '</label>' +
          (window.KERALA_GEN
            ? '<div class="kh-gen-row" style="display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center">' +
                '<button type="button" class="kh-gen-btn" onclick="window.khPscStartGen()">' + (pscUnlocked ? '♾️ അനന്തമായ ഗണിത പ്രാക്ടീസ് (പുതിയ ചോദ്യങ്ങൾ!)' : '🔒 അനന്തമായ ഗണിത പ്രാക്ടീസ് (' + (isKhFreeMode() ? 'ലോഗിൻ ചെയ്യൂ' : '₹99/മാസം') + ')') + '</button>' +
                (typeof window.khStartPscMock === 'function' ? '<button type="button" class="kh-gen-btn kpm-launch-btn" onclick="window.khStartPscMock()">' + (pscUnlocked ? '📝 100-Q ഫുൾ മോക്ക് ടെസ്റ്റ് (75 മിനിറ്റ് · OMR)' : '🔒 100-Q മോക്ക് ടെസ്റ്റ് (' + (isKhFreeMode() ? 'ലോഗിൻ ചെയ്യൂ' : '₹99/മാസം') + ')') + '</button>' : '') +
              '</div>'
            : '') +
        '</div>' +
        '<div class="kh-grid">' +
          d.subjects.map(function (s, sIdx) {
            var locked = !pscUnlocked && sIdx >= 2;
            var subs = typeof window.getPscSubtopics === 'function' ? window.getPscSubtopics(s) : [];
            var doneCount = subs.filter(function (st) { return !!doneMap[s.id + '::' + st.id]; }).length;
            var allDone = subs.length > 0 && doneCount === subs.length;
            var progBadge = locked
              ? '<span class="kh-lock-pill">🔒 ' + (isKhFreeMode() ? 'ലോഗിൻ' : '₹99/മാസം') + '</span>'
              : doneCount > 0
                ? '<span class="' + (allDone ? 'kh-done-pill' : 'kh-prog-pill') + '">' + (allDone ? '✅ ' : '') + doneCount + ' / ' + subs.length + '</span>'
                : '<span class="kh-badge">' + (sIdx < 2 && !pscUnlocked ? '🆓 Free' : esc(s.marks)) + '</span>';
            return '<div class="kh-card' + (allDone ? ' is-done' : '') + (locked ? ' is-locked' : '') + '">' +
              '<span class="kh-card-top"><span class="kh-ico">' + s.icon + '</span>' + progBadge + '</span>' +
              '<strong>' + esc(s.name) + '</strong>' +
              '<span class="kh-desc">' + esc(s.desc) + '</span>' +
              '<div class="kh-card-btns">' +
                '<button type="button" class="kh-btn-note" onclick="window.khPscNotes(\'' + s.id + '\')">' + (locked ? '🔒 പഠിക്കൂ' : '📖 പഠിക്കൂ') + '</button>' +
                '<button type="button" class="kh-btn-quiz" onclick="window.khPscOpenSubject(\'' + s.id + '\')">' + (locked ? '🔒 അൺലോക്ക്' : '📂 സബ്‌ടോപ്പിക്കുകൾ') + '</button>' +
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

    /* Subtopic Picker Screen inside each subject */
    if (!state.psc.showNotes && state.psc.subjectId !== '__gen__' && !state.psc.subtopicId) {
      stopPscTimer();
      var doneMapSub = loadPscDone();
      var subtopics = typeof window.getPscSubtopics === 'function' ? window.getPscSubtopics(sub) : [];
      var fullDone = doneMapSub[sub.id + '::__all__'];
      root.innerHTML =
        '<div class="kh-sub-bar">' +
          '<button type="button" class="kh-mini-back" onclick="window.khPscBack()">← എല്ലാ വിഷയങ്ങളും</button>' +
          '<button type="button" class="kh-btn-note" style="flex:0 0 auto;padding:.45rem .95rem" onclick="window.khPscNotes(\'' + sub.id + '\')">📖 പഠനക്കുറിപ്പ്</button>' +
        '</div>' +
        '<div class="kh-head">' +
          '<span class="lp-status lp-status-live">' + esc(sub.marks || '') + ' · സബ്‌ടോപ്പിക്ക് തിരഞ്ഞെടുക്കൂ</span>' +
          '<h3 class="lp-h">' + sub.icon + ' ' + esc(sub.name) + '</h3>' +
          '<p class="lp-note">ഓരോ സബ്‌ടോപ്പിക്കും പ്രത്യേകം പ്രാക്ടീസ് ചെയ്യാം. പൂർത്തിയാക്കിയ ഭാഗങ്ങളിൽ <strong>✅ ഗ്രീൻ ടിക്ക്</strong> തെളിയും!</p>' +
        '</div>' +
        '<div class="kh-grid">' +
          subtopics.map(function (st) {
            var dInfo = doneMapSub[sub.id + '::' + st.id];
            return '<div class="kh-card' + (dInfo ? ' is-done' : '') + '">' +
              '<span class="kh-card-top"><span class="kh-ico">' + st.icon + '</span>' +
                (dInfo ? '<span class="kh-done-pill">✅ പൂർത്തിയായി · ' + dInfo.pct + '%</span>' : '<span class="kh-badge">Ready</span>') +
              '</span>' +
              '<strong>' + esc(st.name) + '</strong>' +
              '<div class="kh-card-btns">' +
                '<button type="button" class="kh-btn-quiz" onclick="window.khPscStart(\'' + sub.id + '\',\'' + st.id + '\')">' + (dInfo ? '🔄 വീണ്ടും പ്രാക്ടീസ്' : '▶ പ്രാക്ടീസ് തുടങ്ങൂ') + '</button>' +
              '</div>' +
            '</div>';
          }).join('') +
          '<div class="kh-card' + (fullDone ? ' is-done' : '') + '">' +
            '<span class="kh-card-top"><span class="kh-ico">🎯</span>' +
              (fullDone ? '<span class="kh-done-pill">✅ പൂർത്തിയായി · ' + fullDone.pct + '%</span>' : '<span class="kh-badge">FULL</span>') +
            '</span>' +
            '<strong>' + esc(sub.name) + ' — എല്ലാം ഒന്നിച്ച് (Mixed)</strong>' +
            '<div class="kh-card-btns">' +
              '<button type="button" class="kh-btn-quiz" onclick="window.khPscStart(\'' + sub.id + '\',\'__all__\')">▶ ഫുൾ മിക്സ് ക്വിസ്</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    var activeQs = state.psc.sessionQs || sub.qs;
    var activeLabel = sub.name;
    if (state.psc.subjectId !== '__gen__' && state.psc.subtopicId && state.psc.subtopicId !== '__all__' && typeof window.getPscSubtopics === 'function') {
      var stList = window.getPscSubtopics(sub);
      for (var si = 0; si < stList.length; si++) {
        if (stList[si].id === state.psc.subtopicId) {
          activeLabel = sub.name + ' · ' + stList[si].name;
          break;
        }
      }
    }

    if (state.psc.showNotes) {
      stopPscTimer();
      var pNotes = (window.KERALA_NOTES && window.KERALA_NOTES.psc && window.KERALA_NOTES.psc[sub.id]) || [];
      if (typeof window.dpOpenRawGuide === 'function') {
        var deepPscHtml = (typeof window.getPscDeepGuideHtml === 'function')
          ? window.getPscDeepGuideHtml(sub.id, pNotes)
          : '';
        window.dpOpenRawGuide({
          lang: 'ml',
          badge: 'കേരള പിഎസ്‌സി LDC · READ-ONLY · ' + esc(sub.marks || ''),
          title: sub.icon + ' ' + sub.name + ' — സബ്‌ടോപ്പിക്ക് പഠനക്കുറിപ്പ്',
          subtitle: 'ക്വിസ് എടുക്കുന്നതിന് മുമ്പ് സബ്‌ടോപ്പിക്ക് തിരിച്ചുള്ള ഈ ഡീറ്റെയിൽഡ് മലയാളം പഠനക്കുറിപ്പ് വായിക്കൂ. (Download / Copy disabled)',
          topics: ['സബ്‌ടോപ്പിക്ക് നോട്ടുകൾ', 'പട്ടിക & ടൈംലൈൻ', 'OMR −0.33', '45s ടൈമർ'],
          bodyHtml: (deepPscHtml ||
            '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>പ്രധാന പഠന പോയിന്റുകൾ (Key Revision Facts)</h4><p>ഓരോ പോയിന്റും പരീക്ഷയിൽ ആവർത്തിച്ച് ചോദിക്കുന്ന പ്രധാന വിവരങ്ങളാണ്:</p></div></div>' +
              '<div class="sr-explain-box"><ul class="sr-ml-list">' + pNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' +
            '</section>') +
            '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">★</span><div><h4>OMR പരീക്ഷാ തന്ത്രം &amp; സമയം</h4></div></div>' +
              '<div class="sr-two-col">' +
                '<div class="sr-mini-card is-blue"><h5>✅ ശരിയായ ഉത്തരം</h5><p>ഓരോ ശരിയായ ഉത്തരത്തിനും <strong>+1 മാർക്ക്</strong> ലഭിക്കും.</p></div>' +
                '<div class="sr-mini-card is-amber"><h5>⚠️ നെഗറ്റീവ് മാർക്കിംഗ്</h5><p>തെറ്റിയാൽ <strong>−0.33 മാർക്ക്</strong> കുറയും. ഉറപ്പില്ലാത്തവ ഒഴിവാക്കുക!</p></div>' +
              '</div>' +
              '<div class="sr-callout is-gold"><strong>⏱ 45 സെക്കൻഡ് ടൈമർ:</strong> സമയം കഴിഞ്ഞാൽ ചോദ്യം unattempted ആയി കണക്കാക്കും (നെഗറ്റീവ് മാർക്ക് കുറയില്ല).</div>' +
            '</section>',
          ctaLabel: '✅ പഠിച്ചു കഴിഞ്ഞു — സബ്‌ടോപ്പിക്കുകൾ കാണൂ →',
          onStartQuiz: function () { window.khPscOpenSubject(sub.id); }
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
      var pct = Math.round((state.psc.correct / activeQs.length) * 100);
      if (state.psc.subjectId !== '__gen__') savePscDone(sub.id, state.psc.subtopicId || '__all__', pct);
      root.innerHTML =
        '<div class="kh-done">' +
          '<div class="kh-trophy">' + (pct >= 75 ? '🏆' : pct >= 50 ? '🎯' : '💪') + '</div>' +
          '<h3>' + esc(activeLabel) + ' — ഫലം</h3>' +
          '<div class="kh-score-grid">' +
            '<div><b>' + state.psc.correct + '</b><span>ശരി (+1)</span></div>' +
            '<div><b>' + state.psc.wrong + '</b><span>തെറ്റ്' + (state.psc.negMode ? ' (−0.33)' : '') + '</span></div>' +
            '<div class="is-main"><b>' + (state.psc.negMode ? finalScore : state.psc.correct) + ' / ' + activeQs.length + '</b><span>' + (state.psc.negMode ? 'OMR സ്കോർ' : 'ആകെ മാർക്ക്') + '</span></div>' +
          '</div>' +
          '<div class="kh-done-btns">' +
            '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khPscStart(\'' + sub.id + '\',\'' + (state.psc.subtopicId || '__all__') + '\')">🔄 വീണ്ടും ശ്രമിക്കൂ</button>' +
            (state.psc.subjectId !== '__gen__' ? '<button type="button" class="lp-btn lp-btn-navy" onclick="window.khPscOpenSubject(\'' + sub.id + '\')">📂 മറ്റ് സബ്‌ടോപ്പിക്കുകൾ</button>' : '') +
            '<button type="button" class="lp-btn lp-btn-navy" onclick="window.khPscBack()">📚 മറ്റ് വിഷയങ്ങൾ</button>' +
          '</div>' +
        '</div>';
      return;
    }

    var q = activeQs[state.psc.idx];
    if (!q) { state.psc.idx = 0; q = activeQs[0]; }
    var pctBar = Math.round(((state.psc.idx + (state.psc.picked !== null ? 1 : 0)) / activeQs.length) * 100);
    var opts = ['A', 'B', 'C', 'D'];
    root.innerHTML =
      '<div class="kh-quiz">' +
        '<div class="kh-qtop">' +
          '<button type="button" class="kh-mini-back" onclick="' + (state.psc.subjectId === '__gen__' ? 'window.khPscBack()' : 'window.khPscOpenSubject(\'' + sub.id + '\')') + '">← ' + (state.psc.subjectId === '__gen__' ? 'വിഷയങ്ങൾ' : 'സബ്‌ടോപ്പിക്കുകൾ') + '</button>' +
          '<span class="kh-qtitle">' + sub.icon + ' ' + esc(activeLabel) + ' · ' + (state.psc.idx + 1) + ' / ' + activeQs.length + '</span>' +
          '<span class="kh-timer' + (state.psc.timeLeft <= 8 ? ' is-danger' : state.psc.timeLeft <= 15 ? ' is-warn' : '') + '" id="khPscTimer">⏱ ' + Math.max(0, state.psc.timeLeft) + 's</span>' +
          '<span class="kh-qscore">✅ ' + state.psc.correct + ' · ❌ ' + state.psc.wrong + '</span>' +
          khFlagBtnHtml('khPscFlagBtn') +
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
                (state.psc.idx + 1 >= activeQs.length ? '📊 ഫലം കാണൂ' : 'അടുത്ത ചോദ്യം →') +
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
  window.khPscOpenSubject = function (id) {
    var d = window.KPSC_LDC_DATA;
    if (!isKhPackUnlocked('kerala-psc') && d && khSubjectIndex(d.subjects, id) >= 2) {
      khPromptUnlock(true, 'kerala-psc');
      return;
    }
    stopPscTimer();
    state.psc.subjectId = id; state.psc.subtopicId = null; state.psc.showNotes = false; state.psc.done = false; state.psc.picked = null; state.psc.sessionQs = null;
    renderPsc();
  };
  window.khPscNotes = function (id) {
    var d = window.KPSC_LDC_DATA;
    if (!isKhPackUnlocked('kerala-psc') && d && khSubjectIndex(d.subjects, id) >= 2) {
      khPromptUnlock(true, 'kerala-psc');
      return;
    }
    stopPscTimer();
    state.psc.subjectId = id; state.psc.showNotes = true; state.psc.done = false; state.psc.picked = null;
    renderPsc();
  };
  window.khPscStart = async function (id, subtopicId) {
    if (id === '__gen__') { window.khPscStartGen(); return; }
    var d = window.KPSC_LDC_DATA;
    if (!isKhPackUnlocked('kerala-psc') && d && khSubjectIndex(d.subjects, id) >= 2) {
      khPromptUnlock(true, 'kerala-psc');
      return;
    }
    var pscFreeTier = !isKhPackUnlocked('kerala-psc');
    if (pscFreeTier && !(await khClaimDailyFreeQuiz(true, 'kerala-psc'))) return;
    stopPscTimer();
    var sub = getPscSubject(id);
    var rawList = (sub ? sub.qs : []);
    if (sub && subtopicId && subtopicId !== '__all__' && typeof window.getPscSubtopics === 'function') {
      var stList = window.getPscSubtopics(sub);
      for (var si = 0; si < stList.length; si++) {
        if (stList[si].id === subtopicId) { rawList = stList[si].qs; break; }
      }
    }
    state.psc.subjectId = id; state.psc.subtopicId = subtopicId || '__all__'; state.psc.showNotes = false; state.psc.customQs = null;
    state.psc.sessionQs = shufflePscList(rawList);
    if (pscFreeTier) state.psc.sessionQs = state.psc.sessionQs.slice(0, 10);
    state.psc.idx = 0; state.psc.picked = null; state.psc.correct = 0; state.psc.wrong = 0; state.psc.done = false; state.psc.timeLeft = PSC_TIME_PER_Q; state.psc.timeOut = false;
    renderPsc();
  };
  window.khPscStartGen = function () {
    if (!isKhPackUnlocked('kerala-psc')) { khPromptUnlock(true, 'kerala-psc'); return; }
    if (!window.KERALA_GEN) return;
    stopPscTimer();
    state.psc.subjectId = '__gen__'; state.psc.subtopicId = '__gen__'; state.psc.customQs = shufflePscList(window.KERALA_GEN.pscMathBatch(10));
    state.psc.sessionQs = state.psc.customQs;
    state.psc.idx = 0; state.psc.picked = null; state.psc.correct = 0; state.psc.wrong = 0; state.psc.done = false; state.psc.timeLeft = PSC_TIME_PER_Q; state.psc.timeOut = false;
    renderPsc();
  };
  function currentPscQs() {
    if (state.psc.sessionQs && state.psc.sessionQs.length) return state.psc.sessionQs;
    if (state.psc.subjectId === '__gen__') return state.psc.customQs || [];
    var sub = getPscSubject(state.psc.subjectId);
    if (!sub) return [];
    if (state.psc.subtopicId && state.psc.subtopicId !== '__all__' && typeof window.getPscSubtopics === 'function') {
      var stList = window.getPscSubtopics(sub);
      for (var i = 0; i < stList.length; i++) if (stList[i].id === state.psc.subtopicId) return stList[i].qs;
    }
    return sub.qs;
  }
  window.khPscPick = function (i) {
    if (state.psc.picked !== null) return;
    var list = currentPscQs();
    if (!list || !list[state.psc.idx]) return;
    stopPscTimer();
    state.psc.picked = i;
    state.psc.timeOut = false;
    if (i === list[state.psc.idx].a) state.psc.correct++;
    else state.psc.wrong++;
    renderPsc();
  };
  window.khPscNext = function () {
    stopPscTimer();
    var list = currentPscQs();
    if (!list || !list.length) return;
    if (state.psc.idx + 1 >= list.length) state.psc.done = true;
    else { state.psc.idx++; state.psc.picked = null; state.psc.timeLeft = PSC_TIME_PER_Q; state.psc.timeOut = false; }
    renderPsc();
  };
  window.khPscBack = function () { stopPscTimer(); state.psc.subjectId = null; state.psc.subtopicId = null; state.psc.showNotes = false; renderPsc(); };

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
    if (!isKhLoggedIn()) { root.innerHTML = khLoginGateHtml(state.scert.medium === 'ml'); return; }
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
      var scertUnlocked = khScertUnlocked(gKey);
      var qCountTxt = gKey === 'sslc'
        ? (isMl ? '65 verified ചോദ്യങ്ങൾ (EN/ML) + അനന്തമായ ഗണിത ജനറേറ്റർ' : '65 verified Qs (EN/ML) + unlimited Maths generator')
        : (isMl ? '60 verified ചോദ്യങ്ങൾ (EN/ML) + അനന്തമായ ഗണിത ജനറേറ്റർ' : '60 verified Qs (EN/ML) + unlimited Maths generator');
      root.innerHTML =
        '<div class="kh-head">' +
          '<span class="lp-status lp-status-live">' + esc(gBadge) + '</span>' +
          '<h3 class="lp-h">' + headingText + '</h3>' +
          '<p class="lp-note">' + (isMl ? 'SCERT കേരള പാഠപുസ്തകത്തിലെ മലയാളം മീഡിയം പദങ്ങൾ ഉപയോഗിച്ചുള്ള അധ്യായം തിരിച്ചുള്ള പരിശീലനം. (' : 'Chapter-wise practice aligned to the latest SCERT Kerala Mathematics textbook. (') + '<strong>' + qCountTxt + '</strong>' + (!scertUnlocked ? (isMl ? ' · ആദ്യ 2 അധ്യായങ്ങൾ members-ന് free' : ' · First 2 chapters free for members') : '') + ')</p>' +
          '<div class="kh-switch-row">' +
            '<div class="kh-tabs kh-med-tabs" role="tablist" aria-label="Medium">' +
              '<button type="button" class="kh-tab kh-tab-med' + (!isMl ? ' is-active' : '') + '" onclick="window.khScertMedium(\'en\')">English Medium</button>' +
              '<button type="button" class="kh-tab kh-tab-med' + (isMl ? ' is-active' : '') + '" lang="ml" onclick="window.khScertMedium(\'ml\')">മലയാളം മീഡിയം</button>' +
            '</div>' +
          '</div>' +
          '<div class="kh-gen-row" style="display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;">' +
            '<button type="button" class="kh-gen-btn" style="background:linear-gradient(135deg,#0f234c,#1e3a8a);border-color:#f59e0b;color:#fde68a;" onclick="window.khScertStartMock()">' +
              (scertUnlocked
                ? (gKey === 'sslc'
                    ? (isMl ? '🏆 SSLC ബോർഡ് മോക്ക് പരീക്ഷ (40 Qs · 13 അദ്ധ്യായങ്ങൾ)' : '🏆 SSLC Board Mock (40 Qs · All 13 Ch)')
                    : (isMl ? '🏆 സമ്പൂർണ്ണ മോക്ക് പരീക്ഷ (30 Qs · 15 അദ്ധ്യായങ്ങൾ)' : '🏆 Full-Syllabus Mock (30 Qs · All 15 Ch)'))
                : (gKey === 'sslc'
                    ? (isMl ? '🔒 SSLC ബോർഡ് മോക്ക് (' + (isKhFreeMode() ? 'ലോഗിൻ ചെയ്യൂ' : '₹29/മാസം') + ')' : '🔒 SSLC Board Mock (' + (isKhFreeMode() ? 'Login Free' : '₹29/month') + ')')
                    : (isMl ? '🔒 സമ്പൂർണ്ണ മോക്ക് (' + (isKhFreeMode() ? 'ലോഗിൻ ചെയ്യൂ' : '₹29/മാസം') + ')' : '🔒 Full-Syllabus Mock (' + (isKhFreeMode() ? 'Login Free' : '₹29/month') + ')'))) +
            '</button>' +
            (window.KERALA_GEN
              ? '<button type="button" class="kh-gen-btn" onclick="window.khScertStartGen()">' +
                  (scertUnlocked ? (isMl ? '♾️ അനന്തമായ പ്രാക്ടീസ് (പുതിയ ചോദ്യങ്ങൾ!)' : '♾️ Unlimited Practice (New Questions!)') : (isMl ? '🔒 അനന്തമായ പ്രാക്ടീസ് (' + (isKhFreeMode() ? 'ലോഗിൻ ചെയ്യൂ' : '₹29/മാസം') + ')' : '🔒 Unlimited Practice (' + (isKhFreeMode() ? 'Login Free' : '₹29/month') + ')')) +
                '</button>'
              : '') +
          '</div>' +
        '</div>' +
        '<div class="kh-grid">' +
          g.chapters.map(function (c, cIdx) {
            var locked = !scertUnlocked && cIdx >= 2;
            return '<div class="kh-card' + (locked ? ' is-locked' : '') + '">' +
              '<span class="kh-card-top"><span class="kh-ico">📐</span>' + (locked ? '<span class="kh-lock-pill">🔒 ' + (isKhFreeMode() ? (isMl ? 'ലോഗിൻ' : 'Login') : '₹29/mo') + '</span>' : '<span class="kh-badge">' + (cIdx < 2 && !scertUnlocked ? '🆓 Free' : esc(gName) + ' · ' + (isMl ? 'മലയാളം' : 'EN')) + '</span>') + '</span>' +
              '<strong>' + esc(chLabel(c)) + '</strong>' +
              '<span class="kh-desc" lang="' + (isMl ? 'en' : 'ml') + '">' + esc(chSub(c)) + '</span>' +
              '<div class="kh-card-btns">' +
                '<button type="button" class="kh-btn-note" onclick="window.khScertNotes(\'' + c.id + '\')">' + (locked ? (isMl ? '🔒 പഠിക്കൂ' : '🔒 Study') : (isMl ? '📖 പഠിക്കൂ' : '📖 Study')) + '</button>' +
                '<button type="button" class="kh-btn-quiz" onclick="window.khScertStart(\'' + c.id + '\')">' + (locked ? (isMl ? '🔒 അൺലോക്ക്' : '🔒 Unlock') : (isMl ? '▶ ക്വിസ്' : '▶ Quiz')) + '</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
      return;
    }

    var isGen = state.scert.chapterId === '__gen__';
    var isMock = state.scert.chapterId === '__mock__';
    var chFull = (isGen || isMock) ? null : getScertChapter(gKey, state.scert.chapterId);
    var ch = isGen
      ? { id: '__gen__', name: isMl ? 'അനന്തമായ പ്രാക്ടീസ്' : 'Unlimited Practice', ml: 'അനന്തമായ പ്രാക്ടീസ്', qs: state.scert.customQs || [] }
      : isMock
        ? { id: '__mock__', name: gKey === 'sslc' ? 'SSLC Board Mock (40 Qs)' : 'Full-Syllabus Mock (30 Qs)', ml: gKey === 'sslc' ? 'SSLC ബോർഡ് മോക്ക് (40 Qs)' : 'സമ്പൂർണ്ണ മോക്ക് (30 Qs)', qs: state.scert.customQs || [] }
        : (chFull && state.scert.sessionQs
            ? { id: chFull.id, name: chFull.name, ml: chFull.ml, qs: state.scert.sessionQs }
            : chFull);
    if (!ch || !ch.qs.length) { state.scert.chapterId = null; renderScert(); return; }

    if (state.scert.showNotes && !isGen) {
      var nAll = (window.KERALA_NOTES && window.KERALA_NOTES.scert && window.KERALA_NOTES.scert[ch.id]) || null;
      var noteObj = nAll ? (isMl ? nAll.ml : nAll.en) : null;
      if (typeof window.dpOpenRawGuide === 'function' && (noteObj || typeof window.getKeralaScertGuideHtml === 'function')) {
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
    var mlQ = (isMl && baseQ._ml) ? baseQ._ml : ((!isGen && !isMock && isMl && mlMap[ch.id] && mlMap[ch.id][state.scert.idx]) ? mlMap[ch.id][state.scert.idx] : null);
    var qText = mlQ ? mlQ.q : baseQ.q;
    var rawOpts = mlQ ? mlQ.o : baseQ.o;
    var perm = (state.scert.sessionPerms && state.scert.sessionPerms[state.scert.idx]) || [0, 1, 2, 3];
    var qOpts = perm.map(function (idx) { return rawOpts[idx]; });
    var ansIdx = perm.indexOf(baseQ.a);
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
          khFlagBtnHtml('khScertFlagBtn') +
        '</div>' +
        '<div class="kh-prog"><i style="width:' + pctBar + '%"></i></div>' +
        '<div class="kh-qtext">' + esc(qText) + '</div>' +
        '<div class="kh-opts">' +
          qOpts.map(function (opt, i) {
            var cls = 'kh-opt';
            if (state.scert.picked !== null) {
              if (i === ansIdx) cls += ' is-right';
              else if (i === state.scert.picked) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" ' + (state.scert.picked !== null ? 'disabled' : '') + ' onclick="window.khScertPick(' + i + ')">' +
              '<b>' + opts[i] + '</b><span>' + esc(opt) + '</span></button>';
          }).join('') +
        '</div>' +
        (state.scert.picked !== null
          ? '<div class="kh-exp ' + (state.scert.picked === ansIdx ? 'is-right' : 'is-wrong') + '">' +
              '<strong>' + (state.scert.picked === ansIdx
                ? (isMl ? '✅ ശരിയായ ഉത്തരം!' : '✅ Correct!')
                : (isMl ? '❌ ശരിയായ ഉത്തരം: ' + opts[ansIdx] : '❌ Correct Answer: ' + opts[ansIdx])) + '</strong>' +
              '<p>' + esc(qExp) + '</p>' +
              '<button type="button" class="lp-btn lp-btn-primary" onclick="window.khScertNext()">' +
                (state.scert.idx + 1 >= ch.qs.length
                  ? (isMl ? '📊 സ്കോർ കാണൂ' : '📊 See Score')
                  : (isMl ? 'അടുത്ത ചോദ്യം →' : 'Next Question →')) +
              '</button>' +
            '</div>'
          : '') +
      '</div>';
  }

  window.khScertMedium = function (m) {
    state.scert.medium = (m === 'ml' ? 'ml' : 'en');
    if (state.scert.chapterId === '__gen__' && window.KERALA_GEN) {
      state.scert.customQs = window.KERALA_GEN.scertBatch(state.scert.grade, state.scert.medium === 'ml', 10);
      state.scert.sessionPerms = state.scert.customQs.map(function (q) { return makePerm(q.o.length); });
      state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    }
    renderScert();
  };
  window.khScertGrade = function (gKey) { state.scert.grade = gKey; state.scert.chapterId = null; state.scert.customQs = null; state.scert.sessionQs = null; renderScert(); };
  window.khOpenScert = function (gKey) {
    state.scert.grade = (gKey === 'sslc' ? 'sslc' : 'class9');
    state.scert.chapterId = null;
    state.scert.customQs = null;
    state.scert.sessionQs = null;
    state.scert.done = false;
    if (typeof window.lpShowView === 'function') window.lpShowView('kerala-scert');
    else renderScert();
  };
  window.khScertNotes = function (id) {
    var g = window.KERALA_SCERT_DATA && window.KERALA_SCERT_DATA.grades[state.scert.grade];
    if (!khScertUnlocked(state.scert.grade) && g && khSubjectIndex(g.chapters, id) >= 2) {
      khPromptUnlock(state.scert.medium === 'ml', 'kerala-scert');
      return;
    }
    state.scert.chapterId = id; state.scert.showNotes = true; state.scert.customQs = null; state.scert.done = false;
    renderScert();
  };
  window.khScertStart = async function (id) {
    if (id === '__gen__') { window.khScertStartGen(); return; }
    if (id === '__mock__') { window.khScertStartMock(); return; }
    var g = window.KERALA_SCERT_DATA && window.KERALA_SCERT_DATA.grades[state.scert.grade];
    if (!khScertUnlocked(state.scert.grade) && g && khSubjectIndex(g.chapters, id) >= 2) {
      khPromptUnlock(state.scert.medium === 'ml', 'kerala-scert');
      return;
    }
    var scertFreeTier = !khScertUnlocked(state.scert.grade);
    if (scertFreeTier && !(await khClaimDailyFreeQuiz(state.scert.medium === 'ml', 'kerala-scert'))) return;
    var ch = getScertChapter(state.scert.grade, id);
    state.scert.sessionQs = ch ? (scertFreeTier ? ch.qs.slice(0, 10) : ch.qs.slice()) : null;
    state.scert.sessionPerms = state.scert.sessionQs ? state.scert.sessionQs.map(function (q) { return makePerm(q.o.length); }) : null;
    state.scert.chapterId = id; state.scert.showNotes = false; state.scert.customQs = null; state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    renderScert();
  };
  window.khScertStartGen = function () {
    if (!khScertUnlocked(state.scert.grade)) { khPromptUnlock(state.scert.medium === 'ml', 'kerala-scert'); return; }
    if (!window.KERALA_GEN) return;
    state.scert.chapterId = '__gen__'; state.scert.sessionQs = null;
    state.scert.customQs = window.KERALA_GEN.scertBatch(state.scert.grade, state.scert.medium === 'ml', 10);
    state.scert.sessionPerms = state.scert.customQs.map(function (q) { return makePerm(q.o.length); });
    state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    renderScert();
  };
  function shuffleList(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  window.khScertStartMock = function () {
    var gKey = state.scert.grade;
    if (!khScertUnlocked(gKey)) { khPromptUnlock(state.scert.medium === 'ml', 'kerala-scert'); return; }
    var d = window.KERALA_SCERT_DATA;
    var g = d && d.grades && d.grades[gKey];
    if (!g || !g.chapters || !g.chapters.length) return;
    var mlMap = window.KERALA_SCERT_ML || {};
    var perCh = gKey === 'sslc' ? 3 : 2;
    var target = gKey === 'sslc' ? 40 : 30;
    var picked = [], leftover = [];
    g.chapters.forEach(function (c) {
      var mArr = mlMap[c.id] || [];
      var items = c.qs.map(function (q, qi) {
        return { q: q.q, o: q.o, a: q.a, e: q.e, _ml: mArr[qi] || null };
      });
      var sh = shuffleList(items);
      sh.slice(0, perCh).forEach(function (x) { picked.push(x); });
      sh.slice(perCh).forEach(function (x) { leftover.push(x); });
    });
    if (picked.length < target && leftover.length) {
      shuffleList(leftover).slice(0, target - picked.length).forEach(function (x) { picked.push(x); });
    }
    picked = shuffleList(picked).slice(0, target);
    state.scert.chapterId = '__mock__'; state.scert.sessionQs = null;
    state.scert.customQs = picked;
    state.scert.sessionPerms = picked.map(function (q) { return makePerm(q.o.length); });
    state.scert.idx = 0; state.scert.picked = null; state.scert.correct = 0; state.scert.done = false;
    renderScert();
  };
  window.khScertPick = function (i) {
    if (state.scert.picked !== null) return;
    var ch = (state.scert.chapterId === '__gen__' || state.scert.chapterId === '__mock__') ? { qs: state.scert.customQs || [] }
      : { qs: state.scert.sessionQs || (getScertChapter(state.scert.grade, state.scert.chapterId) || {}).qs || [] };
    if (!ch || !ch.qs[state.scert.idx]) return;
    var perm = (state.scert.sessionPerms && state.scert.sessionPerms[state.scert.idx]) || [0, 1, 2, 3];
    var ansIdx = perm.indexOf(ch.qs[state.scert.idx].a);
    state.scert.picked = i;
    if (i === ansIdx) state.scert.correct++;
    renderScert();
  };
  window.khScertNext = function () {
    var ch = (state.scert.chapterId === '__gen__' || state.scert.chapterId === '__mock__') ? { qs: state.scert.customQs || [] }
      : { qs: state.scert.sessionQs || (getScertChapter(state.scert.grade, state.scert.chapterId) || {}).qs || [] };
    if (!ch) return;
    if (state.scert.idx + 1 >= ch.qs.length) state.scert.done = true;
    else { state.scert.idx++; state.scert.picked = null; }
    renderScert();
  };
  window.khScertBack = function () { state.scert.chapterId = null; state.scert.sessionQs = null; state.scert.showNotes = false; renderScert(); };

  window.khPscFlagCurrent = function () {
    if (typeof window.dpFlagQuestionPayload !== 'function') return;
    var list = currentPscQs();
    var q = list && list[state.psc.idx];
    if (!q) return;
    var sub = getPscSubject(state.psc.subjectId);
    window.dpFlagQuestionPayload({
      course: 'kerala-psc',
      chapter: sub ? sub.name : 'Kerala PSC',
      topic: state.psc.subtopicId || '',
      question: q.q || '', options: q.o || [],
      correct: (typeof q.a === 'number') ? q.a : 0,
      explanation: q.e || ''
    }, document.getElementById('khPscFlagBtn'));
  };
  window.khScertFlagCurrent = function () {
    if (typeof window.dpFlagQuestionPayload !== 'function') return;
    var ch = getScertChapter(state.scert.grade, state.scert.chapterId);
    var list = state.scert.sessionQs || (ch && ch.qs) || [];
    var q = list[state.scert.idx];
    if (!q) return;
    var isMl = state.scert.medium === 'ml';
    var mlMap = window.KERALA_SCERT_ML || {};
    var mlQ = (isMl && ch && mlMap[ch.id] && mlMap[ch.id][state.scert.idx]) ? mlMap[ch.id][state.scert.idx] : null;
    window.dpFlagQuestionPayload({
      course: 'kerala-scert',
      chapter: ch ? ch.name : 'Kerala SCERT',
      topic: state.scert.grade + (isMl ? ' · ML' : ' · EN'),
      question: mlQ ? mlQ.q : (q.q || ''),
      options: mlQ ? mlQ.o : (q.o || []),
      correct: (typeof q.a === 'number') ? q.a : 0,
      explanation: mlQ ? mlQ.e : (q.e || '')
    }, document.getElementById('khScertFlagBtn'));
  };
  window.khCheckPscAccess = function () {
    if (isKhPackUnlocked('kerala-psc')) return true;
    khPromptUnlock(true, 'kerala-psc');
    return false;
  };
  window.khRenderPsc = renderPsc;
  window.khRenderScert = renderScert;
  // Auto-render if user landed directly on #kerala-psc or #kerala-scert before deferred scripts ran
  if (location.hash === '#kerala-psc') renderPsc();
  if (location.hash === '#kerala-scert') renderScert();
})();
