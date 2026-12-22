/* DP MATH WORLD — Site-Wide Trilingual UI Engine (English · हिन्दी · മലയാളം)
 * Step 4 (2026-12-22): Non-destructive DOM translation layer covering header,
 * hero, courses, exams, pricing, legends gallery, course tabs, footer, and
 * synced Strong Base Maths language (dpStrongBaseGameLang).
 * Special rule: Kerala PSC remains strictly Malayalam-focused.
 */
(function (global) {
  'use strict';
  var LANG_KEY = 'dpSiteLang';
  var SBG_KEY = 'dpStrongBaseGameLang';
  var VALID = { en: 1, hi: 1, ml: 1 };

  var STRINGS = {
    en: {
      tagline: 'Maths Made Easy',
      btnRamanujan: '🏆 Sanjivani Ramanujan Quiz',
      btnGk: '🌿 Monthly GK Quiz',
      btnContinue: 'Continue',
      btnProfile: '👤 My Profile',
      btnSignOut: 'Sign Out',
      heroH2: 'Maths Practice for LKG–Class 12<br/>and Competitive Exams',
      heroSub: 'Chapter-wise tests • Instant scores • Explanations • Weak-area reports',
      heroLead: 'Practice maths at home, without tuition timings. Login and try a free 10-question test for your class or exam, and see your score and weak areas instantly.',
      heroTrust: 'By <strong>Dibin P Haridasan</strong> (DP — Dibin Palliyali) · Dedicated to the World of Mathematics',
      ctaTryFree: '▶ Try Free',
      ctaExploreClasses: 'Explore LKG–Class 12',
      entryTryDesc: '10 Questions • For all grades • SSC • CTET',
      entryTryBtn: 'Try Free',
      entryMemberTitle: '👤 Member Login',
      entryMemberDesc: 'For outside students & aspirants. Continue with Google.',
      entryMemberBtn: 'Member Login',
      entrySchoolTitle: '🏫 DP Students',
      entrySchoolDesc: 'PIN Login',
      entrySchoolBtn: 'PIN Login',
      examStripH3: '🏆 Competitive Exams',
      sbCaption: 'Strong base. Easy maths.',
      sbFreeBtn: '▶ Free Preview',
      schoolHeading: '📚 School Maths — Classes 5 to 12',
      schoolNote: 'Chapter-wise practice tests with instant scores and explanations. Only classes marked “Available” have live tests today.',
      compHeading: '🏆 Competitive Exams',
      compNote: 'Focused topic-wise tests with instant scores, explanations, and weak-area reports. Every exam pack is ₹99/month — try a free 10-question test after login.',
      pricingHeading: '💳 Pricing — Free vs Premium ₹99/month',
      legendsEyebrow: 'HERITAGE OF BHARAT',
      legendsTitle: 'Legends of Indian Mathematics',
      backHome: '← Back to Home',
      loginPractice: 'Login to Practice',
      goPremium: '⭐ Go Premium — ₹99/month',
      tryFreeShort: 'Try Free',
      exploreSsc: 'Explore SSC Topics',
      exploreCtet: 'Explore CTET Sections',
      exploreRrb: 'Explore RRB Topics',
      joinWaitlist: 'Join Waitlist — ₹99/month',
      startTopicTest: 'Start Topic Test',
      footerTag: 'Maths Made Easy · Dedicated to the World of Mathematics',
      sscTabs: ['📐 Quant (15)', '🧠 Reasoning (10)', '📚 English (10)', '🌏 General Awareness (10)'],
      ctetTabs: ['📘 Paper I · Classes 1–5', '📗 Paper II · Classes 6–8']
    },
    hi: {
      tagline: 'गणित अब आसान',
      btnRamanujan: '🏆 संजीवनी रामानुजन क्विज़',
      btnGk: '🌿 मासिक GK क्विज़',
      btnContinue: 'जारी रखें',
      btnProfile: '👤 मेरी प्रोफ़ाइल',
      btnSignOut: 'साइन आउट',
      heroH2: 'LKG–कक्षा 12 और प्रतियोगी परीक्षाओं के लिए<br/>गणित अभ्यास',
      heroSub: 'अध्यायवार टेस्ट • तुरंत स्कोर • व्याख्या • कमज़ोर विषयों की रिपोर्ट',
      heroLead: 'बिना ट्यूशन समय के घर पर ही गणित का अभ्यास करें। लॉगिन करें, अपनी कक्षा या परीक्षा का मुफ़्त 10-सवालों वाला टेस्ट दें और तुरंत अपना स्कोर जानें।',
      heroTrust: '<strong>डिबिन पी हरिदासन</strong> (DP — Dibin Palliyali) द्वारा · गणित की दुनिया को समर्पित',
      ctaTryFree: '▶ मुफ़्त टेस्ट दें',
      ctaExploreClasses: 'LKG–कक्षा 12 देखें',
      entryTryDesc: '10 सवाल • सभी कक्षाएँ • SSC • CTET',
      entryTryBtn: 'मुफ़्त टेस्ट',
      entryMemberTitle: '👤 सदस्य लॉगिन',
      entryMemberDesc: 'बाहरी छात्रों और अभ्यर्थियों के लिए। Google से आगे बढ़ें।',
      entryMemberBtn: 'सदस्य लॉगिन',
      entrySchoolTitle: '🏫 DP छात्र',
      entrySchoolDesc: 'PIN लॉगिन',
      entrySchoolBtn: 'PIN लॉगिन',
      examStripH3: '🏆 प्रतियोगी परीक्षाएँ',
      sbCaption: 'मज़बूत नींव। आसान गणित।',
      sbFreeBtn: '▶ मुफ़्त प्रीव्यू',
      schoolHeading: '📚 स्कूल गणित — कक्षा 5 से 12',
      schoolNote: 'तुरंत स्कोर और व्याख्या के साथ अध्यायवार अभ्यास टेस्ट। केवल “Available” कक्षाओं में अभी लाइव टेस्ट उपलब्ध हैं।',
      compHeading: '🏆 प्रतियोगी परीक्षाएँ',
      compNote: 'तुरंत स्कोर, व्याख्या और कमज़ोर विषयों की रिपोर्ट के साथ विषयवार टेस्ट। हर पैक ₹99/माह — लॉगिन के बाद 10 सवालों का मुफ़्त टेस्ट दें।',
      pricingHeading: '💳 मूल्य — मुफ़्त बनाम प्रीमियम ₹99/माह',
      legendsEyebrow: 'भारत की गणितीय धरोहर',
      legendsTitle: 'भारतीय गणित के महान दिग्गज',
      backHome: '← होम पर वापस',
      loginPractice: 'अभ्यास हेतु लॉगिन',
      goPremium: '⭐ प्रीमियम लें — ₹99/माह',
      tryFreeShort: 'मुफ़्त टेस्ट',
      exploreSsc: 'SSC विषय देखें',
      exploreCtet: 'CTET सेक्शन देखें',
      exploreRrb: 'RRB विषय देखें',
      joinWaitlist: 'वेटलिस्ट जुड़ें — ₹99/माह',
      startTopicTest: 'टेस्ट शुरू करें',
      footerTag: 'गणित अब आसान · गणित की दुनिया को समर्पित',
      sscTabs: ['📐 गणित / Quant (15)', '🧠 रीजनिंग (10)', '📚 अंग्रेज़ी (10)', '🌏 सामान्य जागरूकता (10)'],
      ctetTabs: ['📘 पेपर I · कक्षा 1–5', '📗 पेपर II · कक्षा 6–8']
    },
    ml: {
      tagline: 'ഗണിതം ഇനി എളുപ്പം',
      btnRamanujan: '🏆 സഞ്ജീവനി രാമാനുജൻ ക്വിസ്',
      btnGk: '🌿 പ്രതിമാസ GK ക്വിസ്',
      btnContinue: 'തുടരുക',
      btnProfile: '👤 എന്റെ പ്രൊഫൈൽ',
      btnSignOut: 'സൈൻ ഔട്ട്',
      heroH2: 'LKG–ക്ലാസ് 12 & മത്സരപരീക്ഷകൾക്കായുള്ള<br/>ഗണിത പരിശീലനം',
      heroSub: 'ചാപ്റ്റർ തിരിച്ചുള്ള ടെസ്റ്റുകൾ • ഉടനടി സ്കോർ • വിശദീകരണങ്ങൾ • പുരോഗതി റിപ്പോർട്ട്',
      heroLead: 'ട്യൂഷൻ സമയമില്ലാതെ വീട്ടിലിരുന്ന് ഗണിതം പരിശീലിക്കാം. ലോഗിൻ ചെയ്ത് നിങ്ങളുടെ ക്ലാസിന്റെയോ പരീക്ഷയുടെയോ 10 ചോദ്യങ്ങളുള്ള സൗജന്യ ടെസ്റ്റ് എടുത്ത് സ്കോർ ഉടൻ അറിയൂ.',
      heroTrust: '<strong>ദിബിൻ പി ഹരിദാസൻ</strong> (DP — Dibin Palliyali) · ഗണിതലോകത്തിനായി സമർപ്പിച്ചത്',
      ctaTryFree: '▶ സൗജന്യമായി പരീക്ഷിക്കൂ',
      ctaExploreClasses: 'LKG–ക്ലാസ് 12 കാണൂ',
      entryTryDesc: '10 ചോദ്യങ്ങൾ • എല്ലാ ക്ലാസുകൾക്കും • SSC • CTET',
      entryTryBtn: 'സൗജന്യ ടെസ്റ്റ്',
      entryMemberTitle: '👤 മെമ്പർ ലോഗിൻ',
      entryMemberDesc: 'പുറത്തുള്ള വിദ്യാർത്ഥികൾക്കും ഉദ്യോഗാർത്ഥികൾക്കും. Google വഴി ലോഗിൻ ചെയ്യാം.',
      entryMemberBtn: 'മെമ്പർ ലോഗിൻ',
      entrySchoolTitle: '🏫 DP വിദ്യാർത്ഥികൾ',
      entrySchoolDesc: 'PIN ലോഗിൻ',
      entrySchoolBtn: 'PIN ലോഗിൻ',
      examStripH3: '🏆 മത്സരപരീക്ഷകൾ',
      sbCaption: 'ശക്തമായ അടിത്തറ. എളുപ്പമുള്ള ഗണിതം.',
      sbFreeBtn: '▶ സൗജന്യ പ്രിവ്യൂ',
      schoolHeading: '📚 സ്കൂൾ ഗണിതം — ക്ലാസ് 5 മുതൽ 12 വരെ',
      schoolNote: 'ഉടനടി സ്കോറും വിശദീകരണവുമുള്ള ചാപ്റ്റർ തിരിച്ചുള്ള പരിശീലന ടെസ്റ്റുകൾ. “Available” എന്ന് കാണിച്ച ക്ലാസുകളിലാണ് ഇപ്പോൾ ലൈവ് ടെസ്റ്റുകളുള്ളത്.',
      compHeading: '🏆 മത്സരപരീക്ഷകൾ',
      compNote: 'ഉടനടി സ്കോർ, വിശദീകരണം, ദുർബല വിഷയ റിപ്പോർട്ട് എന്നിവയോടെ ടോപ്പിക്ക് തിരിച്ചുള്ള ടെസ്റ്റുകൾ. എല്ലാ പാക്കുകളും ₹99/മാസം.',
      pricingHeading: '💳 നിരക്ക് — സൗജന്യം & പ്രീമിയം ₹99/മാസം',
      legendsEyebrow: 'ഭാരതത്തിന്റെ ഗണിത പൈതൃകം',
      legendsTitle: 'ഭാരതീയ ഗണിത ശാസ്ത്രജ്ഞർ',
      backHome: '← ഹോമിലേക്ക് മടങ്ങൂ',
      loginPractice: 'പരിശീലിക്കാൻ ലോഗിൻ',
      goPremium: '⭐ പ്രീമിയം — ₹99/മാസം',
      tryFreeShort: 'സൗജന്യ ടെസ്റ്റ്',
      exploreSsc: 'SSC വിഷയങ്ങൾ കാണൂ',
      exploreCtet: 'CTET വിഭാഗങ്ങൾ കാണൂ',
      exploreRrb: 'RRB വിഷയങ്ങൾ കാണൂ',
      joinWaitlist: 'വെയ്റ്റ്‌ലിസ്റ്റ് — ₹99/മാസം',
      startTopicTest: 'ടെസ്റ്റ് തുടങ്ങൂ',
      footerTag: 'ഗണിതം ഇനി എളുപ്പം · ഗണിതലോകത്തിനായി സമർപ്പിച്ചത്',
      sscTabs: ['📐 ക്വാണ്ട് (15)', '🧠 റീസണിംഗ് (10)', '📚 ഇംഗ്ലീഷ് (10)', '🌏 പൊതുവിജ്ഞാനം (10)'],
      ctetTabs: ['📘 പേപ്പർ I · ക്ലാസ് 1–5', '📗 പേപ്പർ II · ക്ലാസ് 6–8']
    }
  };

  function getLang() {
    try {
      var l = global.localStorage.getItem(LANG_KEY) || global.localStorage.getItem(SBG_KEY);
      return VALID[l] ? l : 'en';
    } catch (e) { return 'en'; }
  }

  function setText(sel, text) {
    var el = document.querySelector(sel);
    if (el && text !== undefined) el.textContent = text;
  }
  function setHtml(sel, html) {
    var el = document.querySelector(sel);
    if (el && html !== undefined) el.innerHTML = html;
  }

  function applyLang(lang, persist) {
    if (!VALID[lang]) lang = 'en';
    var t = STRINGS[lang];
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.dataset.lang = lang;

    if (persist) {
      try {
        global.localStorage.setItem(LANG_KEY, lang);
        global.localStorage.setItem(SBG_KEY, lang);
      } catch (e) {}
      if (typeof global.sbgSyncTopBar === 'function') global.sbgSyncTopBar();
      if (typeof global.sbgRender === 'function' && document.getElementById('sbgRoot')) {
        if (!global.sbgState) global.sbgRender();
      }
    }

    // Header
    setText('#headerTagline', t.tagline);
    setText('#headerRamanujanBtn', t.btnRamanujan);
    setText('#headerGkBtn', t.btnGk);
    setText('#continueSessionBtn', t.btnContinue);

    // Switcher active state
    document.querySelectorAll('.dp-lang-switch button').forEach(function (b) {
      var active = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    // Hero
    setHtml('.lp-hero > h2', t.heroH2);
    setText('.lp-hero > .lp-sub', t.heroSub);
    setText('.lp-hero > p.lp-lead', t.heroLead);
    setHtml('.lp-hero > p.lp-trust', t.heroTrust);
    setText('.lp-hero .lp-cta-row a.lp-btn-primary', t.ctaTryFree);
    setText('.lp-hero .lp-cta-row a.lp-btn-ghost', t.ctaExploreClasses);

    var entries = document.querySelectorAll('.lp-hero .lp-entry');
    if (entries[0]) {
      var s0 = entries[0].querySelector('span'); if (s0) s0.textContent = t.entryTryDesc;
      var a0 = entries[0].querySelector('a'); if (a0) a0.textContent = t.entryTryBtn;
    }
    if (entries[1]) {
      var st1 = entries[1].querySelector('strong'); if (st1) st1.textContent = t.entryMemberTitle;
      var s1 = entries[1].querySelector('span'); if (s1) s1.textContent = t.entryMemberDesc;
      var b1 = entries[1].querySelector('button'); if (b1) b1.textContent = t.entryMemberBtn;
    }
    if (entries[2]) {
      var st2 = entries[2].querySelector('strong'); if (st2) st2.textContent = t.entrySchoolTitle;
      var s2 = entries[2].querySelector('span'); if (s2) s2.textContent = t.entrySchoolDesc;
      var b2 = entries[2].querySelector('button'); if (b2) b2.textContent = t.entrySchoolBtn;
    }
    setText('#heroExamStrip > h3', t.examStripH3);

    // Strong Base banner
    setText('#foundationMaths .sb-caption', t.sbCaption);
    setText('#foundationMaths .sb-free', t.sbFreeBtn);

    // Section Headings & Notes
    setText('#schoolMaths > h3.lp-h', t.schoolHeading);
    setText('#schoolMaths > p.lp-note', t.schoolNote);
    setText('#competitiveExams > h3.lp-h', t.compHeading);
    setText('#competitiveExams > p.lp-note', t.compNote);
    setText('#pricing > h3.lp-h', t.pricingHeading);

    // Action buttons inside School & Exam cards
    document.querySelectorAll('#schoolMaths .lp-btn-primary').forEach(function (b) { b.textContent = t.loginPractice; });
    document.querySelectorAll('#schoolMaths .lp-tile:not(#class-11):not(#class-12) .lp-btn-wa, #competitiveExams .lp-tile:not(#exam-banking):not(#exam-upsc):not(#exam-kerala-psc) .lp-btn-wa').forEach(function (a) { a.textContent = t.goPremium; });
    document.querySelectorAll('#class-11 .lp-btn-wa, #class-12 .lp-btn-wa').forEach(function (a) { a.textContent = t.joinWaitlist; });
    document.querySelectorAll('#competitiveExams .lp-btn-navy').forEach(function (b) { b.textContent = t.tryFreeShort; });
    document.querySelectorAll('#competitiveExams button[onclick*="ssc"]').forEach(function (b) { if (b.classList.contains('lp-btn-primary')) b.textContent = t.exploreSsc; });
    document.querySelectorAll('#competitiveExams button[onclick*="ctet"]').forEach(function (b) { if (b.classList.contains('lp-btn-primary')) b.textContent = t.exploreCtet; });
    document.querySelectorAll('#competitiveExams button[onclick*="rrb"]').forEach(function (b) { if (b.classList.contains('lp-btn-primary')) b.textContent = t.exploreRrb; });
    document.querySelectorAll('#exam-banking .lp-btn-wa, #exam-upsc .lp-btn-wa').forEach(function (a) { a.textContent = t.joinWaitlist; });

    // Kerala PSC special rule: always emphasize Malayalam-only in all modes
    var kpscP = document.querySelector('#exam-kerala-psc p');
    if (kpscP) {
      kpscP.innerHTML = 'മലയാളത്തിൽ മാത്രം ഗണിതവും മെന്റൽ എബിലിറ്റി പരിശീലനവും. <strong>പ്രീമിയം ₹99/മാസം.</strong>';
    }
    var kpscBtn = document.querySelector('#exam-kerala-psc .lp-btn-wa');
    if (kpscBtn) kpscBtn.textContent = 'വെയ്റ്റ്‌ലിസ്റ്റിൽ ചേരൂ — ₹99/മാസം';

    // Legends Gallery
    setText('#legendsMobileStrip .legends-strip-eyebrow', t.legendsEyebrow);
    setText('#legendsMobileStrip .legends-strip-title', t.legendsTitle);

    // Back buttons & course tab labels
    document.querySelectorAll('.lp-back-btn').forEach(function (b) { b.textContent = t.backHome; });
    document.querySelectorAll('#sscTopics .dp-ws-tab').forEach(function (b, i) { if (t.sscTabs[i]) b.textContent = t.sscTabs[i]; });
    document.querySelectorAll('#ctetStructure .dp-ws-tab').forEach(function (b, i) { if (t.ctetTabs[i]) b.textContent = t.ctetTabs[i]; });
    document.querySelectorAll('#sscTopics .lp-tile .lp-btn-primary, #rrbTopics .lp-tile .lp-btn-primary').forEach(function (b) { b.textContent = t.startTopicTest; });
    document.querySelectorAll('#sscTopics .lp-tile .lp-btn-navy, #rrbTopics .lp-tile .lp-btn-navy, #ctetStructure .lp-tile .lp-btn-navy').forEach(function (b) { b.textContent = t.tryFreeShort; });

    // Footer tagline
    var fTag = document.querySelector('#portalFooter .footer-rights > span:first-of-type');
    if (fTag) fTag.textContent = t.footerTag;

    try { global.dispatchEvent(new global.CustomEvent('dp-site-lang-change', { detail: { lang: lang } })); } catch (e) {}
    return lang;
  }

  function injectHeaderSwitcher() {
    var header = document.querySelector('.portal-header');
    if (!header || header.querySelector('.dp-lang-switch')) return;
    var wrap = document.createElement('div');
    wrap.className = 'dp-lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language selector');
    [['en', 'EN', 'English'], ['hi', 'हि', 'हिन्दी'], ['ml', 'മ', 'മലയാളം']].forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-lang', p[0]);
      btn.setAttribute('lang', p[0]);
      btn.title = p[2];
      btn.textContent = p[1];
      btn.addEventListener('click', function () { applyLang(p[0], true); });
      wrap.appendChild(btn);
    });
    var actions = header.querySelector('#sessionBar');
    var target = actions && actions.parentElement ? actions.parentElement : header;
    var themeBtn = target.querySelector('.dp-theme-toggle');
    if (themeBtn) target.insertBefore(wrap, themeBtn);
    else target.appendChild(wrap);
  }

  function init() {
    injectHeaderSwitcher();
    applyLang(getLang(), false);
  }

  global.DpI18n = { getLang: getLang, applyLang: applyLang, STRINGS: STRINGS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
