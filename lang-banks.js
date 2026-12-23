/* DP MATH WORLD — Multilingual Quiz Question Engine (5 Languages)
 * Coverage rules:
 *   - Malayalam (ml): Classes 5–12 + Kerala PSC
 *   - Tamil (ta):     Classes 5–10
 *   - Telugu (te):    Classes 5–10
 *   - Hindi (hi):     Classes 5–10 + CTET Paper II SST
 *   - English (en):   All classes & exams
 *
 * How it works:
 *   1. Exact per-question overrides in window.DP_TRANSLATIONS[lang][grade][chapterId][q.id]
 *      (loaded on demand from lang/<lang>-class<grade>.js when registered in DP_LANG_PACKS).
 *   2. Exact zero-error mathematical pattern translators for verified NCERT Class 6 Ch.1
 *      sequence/shape-number questions so ML/TA/TE/HI work live immediately with 100% accuracy.
 *   3. Clean localized notice when a question is not yet translated (falls back to English).
 */
(function (global) {
  'use strict';

  global.DP_TRANSLATIONS = global.DP_TRANSLATIONS || { ml: {}, ta: {}, te: {}, hi: {} };
  /* Register future full-class translated files here as they are verified:
     e.g. 'ml:6': 'lang/ml-class6.js', 'ta:6': 'lang/ta-class6.js', 'te:6': 'lang/te-class6.js' */
  global.DP_LANG_PACKS = global.DP_LANG_PACKS || {};
  global.DP_LANG_PACKS['ml:6'] = [
    'lang/c6-ch1.js?v=20261223-c6ch67',
    'lang/c6-ch2.js?v=20261223-c6ch67',
    'lang/c6-ch3.js?v=20261223-c6ch67',
    'lang/c6-ch4.js?v=20261223-c6ch67',
    'lang/c6-ch5.js?v=20261223-c6ch67',
    'lang/c6-ch6.js?v=20261223-c6ch67',
    'lang/c6-ch7.js?v=20261223-c6ch67'
  ];
  global.DP_LANG_PACKS['ta:6'] = [
    'lang/c6-ch1.js?v=20261223-c6ch67',
    'lang/c6-ch2.js?v=20261223-c6ch67',
    'lang/c6-ch3.js?v=20261223-c6ch67',
    'lang/c6-ch4.js?v=20261223-c6ch67',
    'lang/c6-ch5.js?v=20261223-c6ch67',
    'lang/c6-ch6.js?v=20261223-c6ch67',
    'lang/c6-ch7.js?v=20261223-c6ch67'
  ];
  global.DP_LANG_PACKS['te:6'] = [
    'lang/c6-ch1.js?v=20261223-c6ch67',
    'lang/c6-ch2.js?v=20261223-c6ch67',
    'lang/c6-ch3.js?v=20261223-c6ch67',
    'lang/c6-ch4.js?v=20261223-c6ch67',
    'lang/c6-ch5.js?v=20261223-c6ch67',
    'lang/c6-ch6.js?v=20261223-c6ch67',
    'lang/c6-ch7.js?v=20261223-c6ch67'
  ];
  var packCache = {};

  var LANG_LABELS = {
    en: { native: 'English', short: 'EN' },
    ml: { native: 'മലയാളം', short: 'മ' },
    ta: { native: 'தமிழ்', short: 'த' },
    te: { native: 'తెలుగు', short: 'తె' },
    hi: { native: 'हिन्दी', short: 'हि' }
  };

  var COVERAGE = {
    ml: [5, 6, 7, 8, 9, 10, 11, 12],
    ta: [5, 6, 7, 8, 9, 10],
    te: [5, 6, 7, 8, 9, 10],
    hi: [5, 6, 7, 8, 9, 10]
  };

  var FALLBACK_NOTICE = {
    ml: 'ഈ ചോദ്യം ഇപ്പോൾ ഇംഗ്ലീഷിലാണ് ലഭ്യം — മലയാളം പരിഭാഷ ഉടൻ വരും!',
    ta: 'இந்தக் கேள்வி தற்போது ஆங்கிலத்தில் உள்ளது — தமிழ் மொழிபெயர்ப்பு விரைவில்!',
    te: 'ఈ ప్రశ్న ప్రస్తుతానికి ఇంగ్లీష్‌లో ఉంది — తెలుగు అనువాదం త్వరలో!',
    hi: 'यह प्रश्न अभी अंग्रेज़ी में उपलब्ध है — हिन्दी अनुवाद जल्द ही!'
  };

  var TOGGLE_TO_LANG = {
    ml: 'മലയാളത്തിൽ കാണൂ',
    ta: 'தமிழில் காண்க',
    te: 'తెలుగులో చూడండి',
    hi: 'हिन्दी में देखें'
  };

  function isGradeSupported(lang, grade) {
    if (lang === 'en') return true;
    var g = parseInt(grade, 10);
    if (isNaN(g)) return false;
    var list = COVERAGE[lang];
    return !!(list && list.indexOf(g) !== -1);
  }

  function loadOnePack(url) {
    if (packCache[url]) return packCache[url];
    packCache[url] = new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = url;
      s.async = true;
      s.onload = function () { resolve(true); };
      s.onerror = function () { delete packCache[url]; resolve(false); };
      document.head.appendChild(s);
    });
    return packCache[url];
  }

  function loadPackIfAvailable(lang, grade) {
    var key = lang + ':' + grade;
    var entry = global.DP_LANG_PACKS[key];
    if (!entry) return Promise.resolve(false);
    var urls = Array.isArray(entry) ? entry : [entry];
    return Promise.all(urls.map(loadOnePack)).then(function () { return true; });
  }

  /* Verified exact pattern translators for Class 6 Ch.1 (Patterns in Mathematics) */
  function translatePattern(q, lang) {
    var text = q && q.question ? String(q.question) : '';
    var exp = q && q.explanation ? String(q.explanation) : '';
    var m;

    // 1. Odd number sequence
    m = text.match(/^What is the next odd number in the sequence ([\d,\s]+)\.\.\.\?$/);
    if (m) {
      var seq1 = m[1].trim();
      var em1 = exp.match(/(\d+)\s*\+\s*2\s*=\s*(\d+)/);
      var a1 = em1 ? em1[1] : '', r1 = em1 ? em1[2] : '';
      if (lang === 'ml') return {
        topic: 'ഒറ്റ സംഖ്യകളും ഇരട്ട സംഖ്യകളും',
        question: seq1 + '... എന്ന ശ്രേണിയിലെ അടുത്ത ഒറ്റ സംഖ്യ ഏതാണ്?',
        explanation: 'തുടർച്ചയായ ഒറ്റ സംഖ്യകൾ തമ്മിലുള്ള വ്യത്യാസം 2 ആണ്. അതിനാൽ ' + a1 + ' + 2 = ' + r1 + '.'
      };
      if (lang === 'ta') return {
        topic: 'ஒற்றை மற்றும் இரட்டை எண்கள்',
        question: seq1 + '... என்ற தொடரின் அடுத்த ஒற்றை எண் எது?',
        explanation: 'அடுத்தடுத்த ஒற்றை எண்களுக்கு இடையே உள்ள வேறுபாடு 2. எனவே ' + a1 + ' + 2 = ' + r1 + '.'
      };
      if (lang === 'te') return {
        topic: 'బేసి మరియు సరి సంఖ్యలు',
        question: seq1 + '... శ్రేణిలోని తదుపరి బేసి సంఖ్య ఏది?',
        explanation: 'వరుస బేసి సంఖ్యల మధ్య తేడా 2. కాబట్టి ' + a1 + ' + 2 = ' + r1 + '.'
      };
      if (lang === 'hi') return {
        topic: 'विषम और सम संख्याएँ',
        question: seq1 + '... क्रम में अगली विषम संख्या कौन-सी है?',
        explanation: 'लगातार विषम संख्याओं में 2 का अंतर होता है, इसलिए ' + a1 + ' + 2 = ' + r1 + '.'
      };
    }

    // 2. Even number sequence
    m = text.match(/^What is the next even number in the sequence ([\d,\s]+)\.\.\.\?$/);
    if (m) {
      var seq2 = m[1].trim();
      var em2 = exp.match(/(\d+)\s*\+\s*2\s*=\s*(\d+)/);
      var a2 = em2 ? em2[1] : '', r2 = em2 ? em2[2] : '';
      if (lang === 'ml') return {
        topic: 'ഒറ്റ സംഖ്യകളും ഇരട്ട സംഖ്യകളും',
        question: seq2 + '... എന്ന ശ്രേണിയിലെ അടുത്ത ഇരട്ട സംഖ്യ ഏതാണ്?',
        explanation: 'തുടർച്ചയായ ഇരട്ട സംഖ്യകൾ തമ്മിലുള്ള വ്യത്യാസം 2 ആണ്. അതിനാൽ ' + a2 + ' + 2 = ' + r2 + '.'
      };
      if (lang === 'ta') return {
        topic: 'ஒற்றை மற்றும் இரட்டை எண்கள்',
        question: seq2 + '... என்ற தொடரின் அடுத்த இரட்டை எண் எது?',
        explanation: 'அடுத்தடுத்த இரட்டை எண்களுக்கு இடையே உள்ள வேறுபாடு 2. எனவே ' + a2 + ' + 2 = ' + r2 + '.'
      };
      if (lang === 'te') return {
        topic: 'బేసి మరియు సరి సంఖ్యలు',
        question: seq2 + '... శ్రేణిలోని తదుపరి సరి సంఖ్య ఏది?',
        explanation: 'వరుస సరి సంఖ్యల మధ్య తేడా 2. కాబట్టి ' + a2 + ' + 2 = ' + r2 + '.'
      };
      if (lang === 'hi') return {
        topic: 'विषम और सम संख्याएँ',
        question: seq2 + '... क्रम में अगली सम संख्या कौन-सी है?',
        explanation: 'लगातार सम संख्याओं में 2 का अंतर होता है, इसलिए ' + a2 + ' + 2 = ' + r2 + '.'
      };
    }

    // 3. Counting in equal steps
    m = text.match(/^A counter shows ([\d,\s]+)\.\.\. counting in equal steps\. What number comes next\?$/);
    if (m) {
      var seq3 = m[1].trim();
      var em3 = exp.match(/adds (\d+), so (\d+)\s*\+\s*(\d+)\s*=\s*(\d+)/);
      var d3 = em3 ? em3[1] : '', a3 = em3 ? em3[2] : '', r3 = em3 ? em3[4] : '';
      if (lang === 'ml') return {
        topic: 'സമ അളവിൽ എണ്ണൽ',
        question: 'ഒരു കൗണ്ടർ ' + seq3 + '... എന്നിങ്ങനെ തുല്യ ചുവടുകളിൽ എണ്ണുന്നു. അടുത്ത സംഖ്യ ഏതാണ്?',
        explanation: 'ഓരോ ചുവടിലും ' + d3 + ' കൂട്ടുന്നു. അതിനാൽ ' + a3 + ' + ' + d3 + ' = ' + r3 + '.'
      };
      if (lang === 'ta') return {
        topic: 'சம இடைவெளியில் எண்ணுதல்',
        question: 'ஒரு கவுண்டர் ' + seq3 + '... என சம படிகளில் எண்ணுகிறது. அடுத்து வரும் எண் எது?',
        explanation: 'ஒவ்வொரு படியிலும் ' + d3 + ' கூட்டப்படுகிறது. எனவே ' + a3 + ' + ' + d3 + ' = ' + r3 + '.'
      };
      if (lang === 'te') return {
        topic: 'సమాన అడుగుల్లో లెక్కింపు',
        question: 'ఒక కౌంటర్ ' + seq3 + '... అని సమాన అడుగులలో లెక్కిస్తోంది. తర్వాత వచ్చే సంఖ్య ఏది?',
        explanation: 'ప్రతి అడుగులో ' + d3 + ' కలుపుతారు. కాబట్టి ' + a3 + ' + ' + d3 + ' = ' + r3 + '.'
      };
      if (lang === 'hi') return {
        topic: 'समान चरणों में गिनती',
        question: 'एक काउंटर समान चरणों में ' + seq3 + '... दिखा रहा है। अगली संख्या क्या होगी?',
        explanation: 'हर चरण में ' + d3 + ' जुड़ता है, इसलिए ' + a3 + ' + ' + d3 + ' = ' + r3 + '.'
      };
    }

    // 4. Triangular numbers
    m = text.match(/^Dots are arranged in a triangle with (\d+) rows:/);
    if (m) {
      var n4 = m[1];
      var em4 = exp.match(/=\s*(\d+)/);
      var r4 = em4 ? em4[1] : '';
      if (lang === 'ml') return {
        topic: 'ത്രികോണ സംഖ്യകൾ',
        question: n4 + ' വരികളുള്ള ഒരു ത്രികോണത്തിൽ കുത്തുകൾ നിരത്തിയിരിക്കുന്നു: ആദ്യ വരിയിൽ 1, രണ്ടാം വരിയിൽ 2 എന്നിങ്ങനെ. ആകെ എത്ര കുത്തുകൾ ഉണ്ട്?',
        explanation: 'വരികൾ കൂട്ടുക: 1 + 2 + ... + ' + n4 + ' = ' + r4 + ' (ത്രികോണ സംഖ്യ).'
      };
      if (lang === 'ta') return {
        topic: 'முக்கோண எண்கள்',
        question: n4 + ' வரிசைகள் கொண்ட முக்கோணத்தில் புள்ளிகள் அடுக்கப்பட்டுள்ளன: முதல் வரிசையில் 1, இரண்டாம் வரிசையில் 2 எனத் தொடர்கிறது. மொத்தம் எத்தனை புள்ளிகள்?',
        explanation: 'வரிசைகளைக் கூட்டுக: 1 + 2 + ... + ' + n4 + ' = ' + r4 + '.'
      };
      if (lang === 'te') return {
        topic: 'త్రిభుజ సంఖ్యలు',
        question: n4 + ' వరుసలతో ఒక త్రిభుజంలో చుక్కలు అమర్చబడ్డాయి: మొదటి వరుసలో 1, రెండవ వరుసలో 2 ఇలా ఉన్నాయి. మొత్తం ఎన్ని చుక్కలు ఉన్నాయి?',
        explanation: 'వరుసలను కలపండి: 1 + 2 + ... + ' + n4 + ' = ' + r4 + '.'
      };
      if (lang === 'hi') return {
        topic: 'त्रिकोणीय संख्याएँ',
        question: n4 + ' पंक्तियों वाले त्रिभुज में बिंदु रखे गए हैं: पहली पंक्ति में 1, दूसरी में 2 और इसी तरह। कुल कितने बिंदु हैं?',
        explanation: 'पंक्तियों को जोड़ें: 1 + 2 + ... + ' + n4 + ' = ' + r4 + '.'
      };
    }

    // 5. Square numbers
    m = text.match(/^A square tile pattern has (\d+) tiles along each side\./);
    if (m) {
      var n5 = m[1];
      var r5 = Number(n5) * Number(n5);
      if (lang === 'ml') return {
        topic: 'വർഗ്ഗ സംഖ്യകൾ',
        question: 'ഒരു സമചതുര ടൈൽ പാറ്റേണിൽ ഓരോ വശത്തും ' + n5 + ' ടൈലുകൾ വീതമുണ്ട്. ആകെ എത്ര ടൈലുകൾ ഉണ്ട്?',
        explanation: n5 + ' × ' + n5 + ' = ' + r5 + ' ടൈലുകൾ.'
      };
      if (lang === 'ta') return {
        topic: 'சதுர எண்கள்',
        question: 'ஒரு சதுர ஓடு அமைப்பில் ஒவ்வொரு பக்கத்திலும் ' + n5 + ' ஓடுகள் உள்ளன. முழு சதுரத்தில் மொத்தம் எத்தனை ஓடுகள்?',
        explanation: n5 + ' × ' + n5 + ' = ' + r5 + ' ஓடுகள்.'
      };
      if (lang === 'te') return {
        topic: 'వర్గ సంఖ్యలు',
        question: 'ఒక చతురస్రాకార టైల్ నమూనాలో ప్రతి వైపు ' + n5 + ' టైల్స్ ఉన్నాయి. మొత్తం చతురస్రంలో ఎన్ని టైల్స్ ఉన్నాయి?',
        explanation: n5 + ' × ' + n5 + ' = ' + r5 + ' టైల్స్.'
      };
      if (lang === 'hi') return {
        topic: 'वर्ग संख्याएँ',
        question: 'एक वर्गाकार टाइल पैटर्न में हर भुजा पर ' + n5 + ' टाइलें हैं। पूरे वर्ग में कुल कितनी टाइलें हैं?',
        explanation: n5 + ' × ' + n5 + ' = ' + r5 + ' टाइलें।'
      };
    }

    // 6. Cube numbers
    m = text.match(/^A solid cube is built from small cubes, (\d+) along each edge\./);
    if (m) {
      var n6 = m[1];
      var r6 = Number(n6) * Number(n6) * Number(n6);
      if (lang === 'ml') return {
        topic: 'ഘന സംഖ്യകൾ',
        question: 'ഓരോ അരികിലും ' + n6 + ' ചെറിയ ക്യൂബുകൾ വീതമുള്ള ഒരു വലിയ ഘനം (cube) നിർമ്മിച്ചിരിക്കുന്നു. ആകെ എത്ര ചെറിയ ക്യൂബുകൾ വേണം?',
        explanation: n6 + ' × ' + n6 + ' × ' + n6 + ' = ' + r6 + ' ചെറിയ ക്യൂബുകൾ.'
      };
      if (lang === 'ta') return {
        topic: 'கன எண்கள்',
        question: 'ஒவ்வொரு விளிம்பிலும் ' + n6 + ' சிறிய கனசதுரங்கள் வைத்து ஒரு பெரிய கனசதுரம் கட்டப்பட்டுள்ளது. மொத்தம் எத்தனை சிறிய கனசதுரங்கள்?',
        explanation: n6 + ' × ' + n6 + ' × ' + n6 + ' = ' + r6 + ' சிறிய கனசதுரங்கள்.'
      };
      if (lang === 'te') return {
        topic: 'ఘన సంఖ్యలు',
        question: 'ప్రతి అంచున ' + n6 + ' చిన్న ఘనాలతో ఒక పెద్ద ఘనం నిర్మించబడింది. మొత్తం ఎన్ని చిన్న ఘనాలు ఉపయోగించబడ్డాయి?',
        explanation: n6 + ' × ' + n6 + ' × ' + n6 + ' = ' + r6 + ' చిన్న ఘనాలు.'
      };
      if (lang === 'hi') return {
        topic: 'घन संख्याएँ',
        question: 'हर किनारे पर ' + n6 + ' छोटे घन रखकर एक ठोस घन बनाया गया है। कुल कितने छोटे घन लगे?',
        explanation: n6 + ' × ' + n6 + ' × ' + n6 + ' = ' + r6 + ' छोटे घन।'
      };
    }

    return null;
  }

  function resolveTranslation(q, lang, grade, chapterId) {
    if (!q || !lang || lang === 'en') return null;
    // 1. Existing bilingual object (e.g., CTET Paper II SST)
    if (q.en && q[lang]) return q[lang];
    // 2. Explicit registered translation override
    var tbl = global.DP_TRANSLATIONS && global.DP_TRANSLATIONS[lang];
    if (tbl && grade && chapterId && tbl[grade] && tbl[grade][chapterId] && tbl[grade][chapterId][q.id]) {
      return tbl[grade][chapterId][q.id];
    }
    // 3. Verified mathematical pattern translator
    if (!q.en) return translatePattern(q, lang);
    return null;
  }

  function preferredLang() {
    if (global.DpI18n && typeof global.DpI18n.getLang === 'function') {
      return global.DpI18n.getLang();
    }
    try {
      var l = global.localStorage.getItem('dpSiteLang');
      return LANG_LABELS[l] ? l : 'en';
    } catch (e) { return 'en'; }
  }

  global.DpQBankLang = {
    LANG_LABELS: LANG_LABELS,
    COVERAGE: COVERAGE,
    FALLBACK_NOTICE: FALLBACK_NOTICE,
    TOGGLE_TO_LANG: TOGGLE_TO_LANG,
    isGradeSupported: isGradeSupported,
    loadPackIfAvailable: loadPackIfAvailable,
    resolveTranslation: resolveTranslation,
    preferredLang: preferredLang
  };
})(typeof window !== 'undefined' ? window : globalThis);
