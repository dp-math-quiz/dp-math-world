/* DP MATH WORLD — Kerala SSLC Full Zero-to-Hero Visual Study Guides: Chapters 1–7
 * Bilingual (English Medium + authentic SCERT Kerala മലയാളം മീഡിയം).
 * Every chapter includes: SVG infographic, zero-to-hero concepts, formula banner,
 * step-by-step solved examples, SSLC board traps & tap-to-reveal self-check Qs.
 */
(function () {
  'use strict';
  window.SSLC_DEEP_GUIDES = window.SSLC_DEEP_GUIDES || {};

  function sec(num, title, sub, body) {
    return '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">' + num + '</span><div><h4>' + title + '</h4>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></div>' + body + '</section>';
  }
  function checks(items) {
    return items.map(function (c, i) {
      return '<details class="sr-check"><summary>Q' + (i + 1) + '. ' + c[0] + '</summary><p><strong>' + c[1] + '</strong> ' + c[2] + '</p></details>';
    }).join('');
  }
  function posterSvg(inner, label, h) {
    var vh = h || 296;
    return '<div class="sr-svg-box"><svg viewBox="0 0 640 ' + vh + '" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="' + label + '">' +
      '<rect x="1" y="1" width="638" height="' + (vh - 2) + '" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      inner + '</svg></div>';
  }
  function trapBox(isMl, trap, tip) {
    return '<div class="sr-callout is-red" style="margin:.7rem 0 0;"><strong>⚠️ ' + (isMl ? 'SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:' : 'SSLC Exam Trap &amp; Memory Tip:') + '</strong> ' + trap + (tip ? '<br><strong style="color:#92400e;">💡 ' + (isMl ? 'ഓർമ്മിക്കാം:' : 'Quick Tip:') + '</strong> ' + tip : '') + '</div>';
  }

  /* ---- SSLC CH 1: ARITHMETIC SEQUENCES / സമാന്തരശ്രേണികൾ ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch1'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Arithmetic Sequence jumps">' +
      '<circle cx="75" cy="64" r="25" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="75" y="70" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="900">5</text>' +
      '<circle cx="205" cy="64" r="25" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="205" y="70" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="900">9</text>' +
      '<circle cx="335" cy="64" r="25" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="335" y="70" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="900">13</text>' +
      '<circle cx="465" cy="64" r="25" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="465" y="70" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="900">17</text>' +
      '<circle cx="575" cy="64" r="25" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="575" y="70" text-anchor="middle" fill="#92400e" font-size="13.5" font-weight="900">xₙ</text>' +
      '<path d="M100 45 Q140 8 180 45" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="140" y="21" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+4</text>' +
      '<path d="M230 45 Q270 8 310 45" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="270" y="21" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+4</text>' +
      '<path d="M360 45 Q400 8 440 45" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="400" y="21" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+4</text>' +
      '<text x="320" y="110" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">d = 4 (Common Difference / പൊതുവ്യത്യാസം) · x₁ = 5</text>' +
    '</svg></div>';
    var poster = posterSvg(
      '<rect x="16" y="14" width="608" height="40" rx="9" fill="#0f234c"/>' +
      '<text x="320" y="32" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'SSLC അധ്യായം 1: സമാന്തരശ്രേണികൾ — 1-പേജ് റിവിഷൻ' : 'SSLC CH 1: ARITHMETIC SEQUENCES — 1-PAGE REVISION') + '</text>' +
      '<text x="320" y="48" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">' + (isMl ? 'Kerala SCERT · പ്രധാന സൂത്രവാക്യങ്ങളും പദപരിശോധനയും' : 'Kerala SCERT · Core Formulas, Gap Rule &amp; Term Position Test') + '</text>' +
      '<rect x="18" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="19" y="65" width="294" height="23" rx="9" fill="#dbeafe"/>' +
      '<text x="166" y="81" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? '1. പ്രധാന സൂത്രവാക്യം' : '1. Core Term Formula') + '</text>' +
      '<text x="166" y="109" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">xₙ = x₁ + (n − 1)d</text>' +
      '<text x="166" y="129" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">d = x₂ − x₁  (+, −, or 0)</text>' +
      '<text x="166" y="148" text-anchor="middle" fill="#1e40af" font-size="10.8" font-weight="800">' + (isMl ? 'ബീജഗണിതം: xₙ = dn + (x₁ − d)' : 'Algebraic: xₙ = dn + (x₁ − d)') + '</text>' +
      '<rect x="326" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="327" y="65" width="294" height="23" rx="9" fill="#dcfce7"/>' +
      '<text x="474" y="81" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '2. പദവ്യത്യാസ നിയമം' : '2. Term-Gap Shortcut') + '</text>' +
      '<text x="474" y="109" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">xₙ − xₘ = (n − m)d</text>' +
      '<text x="474" y="129" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">d = (xₙ − xₘ) ÷ (n − m)</text>' +
      '<text x="474" y="148" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="800">x₃=14, x₇=30 ⇒ d=(30−14)/4 = 4 ✓</text>' +
      '<rect x="18" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<rect x="19" y="169" width="294" height="23" rx="9" fill="#fef3c7"/>' +
      '<text x="166" y="185" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '3. പദ പരിശോധന (Term Test)' : '3. Is T a Term of the AP?') + '</text>' +
      '<text x="166" y="213" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">' + (isMl ? '(T − x₁) ÷ d നിശ്ശേഷം ഹരിക്കാമോ?' : 'Is (T − x₁) ÷ d a whole number?') + '</text>' +
      '<text x="166" y="234" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">5, 9, 13… · 41: (41−5)÷4 = 9 ⇒ x₁₀ ✓</text>' +
      '<rect x="326" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<rect x="327" y="169" width="294" height="23" rx="9" fill="#fee2e2"/>' +
      '<text x="474" y="185" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '4. മധ്യപദവും തുല്യജോടികളും' : '4. Middle Term &amp; Equal Pairs') + '</text>' +
      '<text x="474" y="213" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">a, b, c ⇒ b = (a + c) ÷ 2</text>' +
      '<text x="474" y="234" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">x₁ + xₙ = x₂ + xₙ₋₁ (constant)</text>' +
      '<rect x="18" y="256" width="604" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="320" y="274" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">' + (isMl ? 'പദവ്യത്യാസം ÷ സ്ഥാനവ്യത്യാസം = d  |  മധ്യപദം = (x₁ + xₙ) ÷ 2' : 'SSLC Key: Term gap ÷ Position gap = d  |  Middle term of odd count = Sum ÷ n') + '</text>',
      'SSLC Chapter 1 Arithmetic Sequences 1-Page Exam Revision Poster', 296);
    var trap = trapBox(isMl,
      isMl ? '<strong>5, 9, 13…</strong> എന്ന ശ്രേണിയിൽ 41 എത്രാം പദമാണ്? <code>(41−5) ÷ 4 = 9</code> എന്ന് കിട്ടുന്നത് 9-ാം പദമല്ല — <strong>+1 കൂട്ടി 10-ാം പദം</strong> എന്നെഴുതണം!' : 'In <strong>5, 9, 13…</strong>, <code>(41−5) ÷ 4 = 9</code> means <strong>41 is the 10th term</strong> (NOT the 9th!) — always add 1 for the position!',
      isMl ? 'സ്ഥാനം കിട്ടിയാൽ <code>x₁ + (n−1)d</code> ഉപയോഗിച്ച് 2 സെക്കൻഡിൽ തിരിച്ചു പരിശോധിക്കാം.' : 'Plug your answer <code>n</code> back into <code>x₁ + (n−1)d</code> to verify in 2 seconds! Also remember <code>d</code> can be negative.');
    if (isMl) {
      return sec(1, 'എന്താണ് സമാന്തരശ്രേണി? (ആദ്യം മുതൽ പഠിക്കാം)', 'ഓരോ പദത്തോടും ഒരേ നിശ്ചിത സംഖ്യ കൂട്ടിക്കിട്ടുന്ന സംഖ്യാശ്രേണിയാണ് <strong>സമാന്തരശ്രേണി</strong>.', svg +
        '<div class="sr-two-col"><div class="sr-mini-card is-blue"><h5>ആദ്യപദം (x₁ / f)</h5><p>ശ്രേണി തുടങ്ങുന്ന സംഖ്യ. ഉദാ: <strong>5, 9, 13, 17…</strong> → <strong>x₁ = 5</strong>.</p></div>' +
        '<div class="sr-mini-card is-amber"><h5>പൊതുവ്യത്യാസം (d)</h5><p>രണ്ടാം പദം − ഒന്നാം പദം. ഇവിടെ <strong>d = 9 − 5 = 4</strong> (പോസിറ്റീവോ നെഗറ്റീവോ 0-ഓ ആകാം!).</p></div></div>') +
      sec(2, 'പ്രധാന സൂത്രവാക്യങ്ങൾ', 'പദങ്ങൾ തമ്മിലുള്ള വ്യത്യാസം = സ്ഥാനവ്യത്യാസം × പൊതുവ്യത്യാസം.', '<div class="sr-formula-banner">xₙ = x₁ + (n − 1)d &nbsp;|&nbsp; (xₙ − xₘ) = (n − m)d</div>' +
        '<div class="sr-explain-box"><ul><li><strong>തുടക്കത്തിലെ സ്ഥാനം മുതൽ n-ാം പദം:</strong> xₙ = dn + (x₁ − d).</li><li><strong>ഒറ്റസംഖ്യാ എണ്ണമുള്ള പദങ്ങളുടെ മധ്യപദം:</strong> ആദ്യപദത്തിന്റെയും അവസാനപദത്തിന്റെയും ശരാശരി!</li><li><strong>ശ്രേണിയിലെ രണ്ട് പദങ്ങളുടെ വ്യത്യാസം:</strong> എപ്പോഴും പൊതുവ്യത്യാസത്തിന്റെ (d) ഗുണിതമായിരിക്കും!</li></ul></div>') +
      sec(3, 'വിശദമായി പരിഹരിച്ച ബോർഡ് ഉദാഹരണങ്ങൾ', '', '<div class="sr-solved"><h5>✅ ഉദാഹരണം 1: x₃ = 14, x₇ = 30 ആയാൽ d ഉം x₁₀ ഉം കണ്ടെത്തുക.</h5><ol><li>സ്ഥാനവ്യത്യാസം = 7 − 3 = <strong>4</strong> | പദവ്യത്യാസം = 30 − 14 = <strong>16</strong>.</li><li><strong>d = 16 ÷ 4 = 4</strong>.</li><li>x₁₀ = x₇ + 3d = 30 + 3×4 = <strong>42</strong> ✅.</li></ol></div>' +
        '<div class="sr-callout is-red"><strong>⚠️ SSLC പരീക്ഷാ കെണി:</strong> 10, 15, 20… എന്ന ശ്രേണിയിൽ <strong>102</strong> ഒരു പദമാണോ? വ്യത്യാസം = 102 − 10 = 92. 92-നെ 5 കൊണ്ട് നിശ്ശേഷം ഹരിക്കാൻ കഴിയില്ല → <strong>അല്ല!</strong></div>') +
      sec(4, 'സ്വയം പരിശോധന (ഉത്തരം കാണാൻ ക്ലിക്ക് ചെയ്യൂ)', '', checks([
        ['3, 7, 11,… എന്ന ശ്രേണിയിലെ 20-ാം പദം എത്ര?', 'ഉത്തരം: 79!', 'x₂₀ = 3 + 19×4 = 3 + 76 = 79.'],
        ['x₅ = 20, x₉ = 36 ആയാൽ പൊതുവ്യത്യാസം (d) എത്ര?', 'ഉത്തരം: 4!', 'd = (36 − 20) ÷ (9 − 5) = 16 ÷ 4 = 4.'],
        ['x₁ = 12, d = −3 ആയാൽ 5-ാം പദം എത്ര?', 'ഉത്തരം: 0!', '12 + 4×(−3) = 12 − 12 = 0.']
      ])) +
      sec('★', '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ', 'പരീക്ഷയുടെ തലേന്ന് വേഗം ഓർത്തെടുക്കാൻ ഈ ഒരൊറ്റ കാർഡ് മതി!', poster + trap);
    }
    return sec(1, 'What is an Arithmetic Sequence? (From Zero)', 'A number sequence where you add the <strong>exact same constant (d)</strong> every step is an Arithmetic Sequence.', svg +
      '<div class="sr-two-col"><div class="sr-mini-card is-blue"><h5>First Term (x₁)</h5><p>The starting number. In <strong>5, 9, 13, 17…</strong> → <strong>x₁ = 5</strong>.</p></div>' +
      '<div class="sr-mini-card is-amber"><h5>Common Difference (d)</h5><p>Any term minus the previous term: <strong>d = 9 − 5 = 4</strong> (can be +, −, or 0!).</p></div></div>') +
    sec(2, 'Golden SSLC Formulas', 'Term difference is always proportional to position difference!', '<div class="sr-formula-banner">xₙ = x₁ + (n − 1)d &nbsp;|&nbsp; (xₙ − xₘ) = (n − m)d</div>' +
      '<div class="sr-explain-box"><ul><li><strong>Position test:</strong> Difference of ANY two terms in the sequence MUST be divisible by <em>d</em>.</li><li><strong>Middle term rule:</strong> For 3 consecutive terms (a, b, c): <strong>b = (a + c) ÷ 2</strong>.</li><li><strong>Equal-pair sums:</strong> x₁ + xₙ = x₂ + xₙ₋₁ = constant!</li></ul></div>') +
    sec(3, 'Solved SSLC Board Examples', '', '<div class="sr-solved"><h5>✅ Example 1: If 3rd term = 14 and 7th term = 30, find d and 10th term.</h5><ol><li>Position gap = 7 − 3 = <strong>4</strong> | Term gap = 30 − 14 = <strong>16</strong>.</li><li><strong>d = 16 ÷ 4 = 4</strong>.</li><li>x₁₀ = x₇ + 3d = 30 + 12 = <strong>42</strong> ✅.</li></ol></div>' +
      '<div class="sr-callout is-red"><strong>⚠️ Classic Board Trap:</strong> Is 102 a term of 10, 15, 20…? Check (102 − 10) ÷ 5 = 92 ÷ 5 (not exact!) → <strong>NO!</strong></div>') +
    sec(4, 'Self-Check (Tap to Reveal!)', '', checks([
      ['Find the 20th term of 3, 7, 11, …', 'Answer: 79!', 'x₂₀ = 3 + 19×4 = 79.'],
      ['If x₅ = 20 and x₉ = 36, find d.', 'Answer: 4!', 'd = (36 − 20) ÷ (9 − 5) = 4.'],
      ['If x₁ = 12 and d = −3, find x₅.', 'Answer: 0!', '12 + 4×(−3) = 0.']
    ])) +
    sec('★', '1-Page SSLC Exam Revision Poster', 'Everything in Chapter 1 on one crisp last-minute revision card!', poster + trap);
  };

  /* ---- SSLC CH 2: CIRCLES AND ANGLES / വൃത്തങ്ങളും കോണുകളും ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch2'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Central angle 2x and Cyclic Quadrilateral">' +
      '<circle cx="165" cy="80" r="60" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<circle cx="165" cy="80" r="4" fill="#0f172a"/><text x="148" y="84" fill="#0f172a" font-size="12" font-weight="800">O</text>' +
      '<line x1="165" y1="80" x2="118" y2="118" stroke="#dc2626" stroke-width="2.3"/><line x1="165" y1="80" x2="212" y2="118" stroke="#dc2626" stroke-width="2.3"/>' +
      '<line x1="165" y1="20" x2="118" y2="118" stroke="#2563eb" stroke-width="2.3"/><line x1="165" y1="20" x2="212" y2="118" stroke="#2563eb" stroke-width="2.3"/>' +
      '<text x="165" y="106" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="900">2x°</text>' +
      '<text x="165" y="45" text-anchor="middle" fill="#2563eb" font-size="12.5" font-weight="900">x°</text>' +
      '<text x="165" y="156" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Central = 2 × Inscribed</text>' +
      '<circle cx="465" cy="80" r="60" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<polygon points="424,38 512,44 504,124 418,116" fill="rgba(22,163,74,0.18)" stroke="#16a34a" stroke-width="2.3"/>' +
      '<text x="412" y="34" fill="#166534" font-size="12" font-weight="800">A</text><text x="518" y="42" fill="#166534" font-size="12" font-weight="800">B</text>' +
      '<text x="508" y="138" fill="#166534" font-size="12" font-weight="800">C</text><text x="405" y="128" fill="#166534" font-size="12" font-weight="800">D</text>' +
      '<text x="465" y="156" text-anchor="middle" fill="#854d0e" font-size="11.5" font-weight="800">∠A + ∠C = 180°  ·  ∠B + ∠D = 180°</text>' +
    '</svg></div>';
    var poster = posterSvg(
      '<rect x="16" y="14" width="608" height="40" rx="9" fill="#0f234c"/>' +
      '<text x="320" y="32" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'SSLC അധ്യായം 2: വൃത്തങ്ങളും കോണുകളും — 1-പേജ് റിവിഷൻ' : 'SSLC CH 2: CIRCLES &amp; ANGLES — 1-PAGE REVISION') + '</text>' +
      '<text x="320" y="48" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">' + (isMl ? 'Kerala SCERT · 4 പ്രധാന സിദ്ധാന്തങ്ങളും ബിന്ദുവിന്റെ സ്ഥാനവും' : 'Kerala SCERT · 4 Core Theorems &amp; Point Position Test') + '</text>' +
      '<rect x="18" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="19" y="65" width="294" height="23" rx="9" fill="#dbeafe"/>' +
      '<text x="166" y="81" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? '1. കേന്ദ്രകോണും ചാപകോണും' : '1. Central &amp; Inscribed Angles') + '</text>' +
      '<circle cx="68" cy="123" r="25" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.8"/>' +
      '<line x1="68" y1="123" x2="49" y2="139" stroke="#dc2626" stroke-width="1.8"/><line x1="68" y1="123" x2="87" y2="139" stroke="#dc2626" stroke-width="1.8"/>' +
      '<line x1="68" y1="98" x2="49" y2="139" stroke="#2563eb" stroke-width="1.8"/><line x1="68" y1="98" x2="87" y2="139" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="68" y="114" text-anchor="middle" fill="#2563eb" font-size="8.5" font-weight="900">x</text><text x="68" y="137" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="900">2x</text>' +
      '<text x="204" y="112" text-anchor="middle" fill="#0f172a" font-size="11.8" font-weight="900">' + (isMl ? 'കേന്ദ്രകോൺ = 2 × മറുചാപം' : 'Central = 2 × Alternate') + '</text>' +
      '<text x="204" y="131" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">∠O = 100° ⇒ Top = 50°</text>' +
      '<text x="204" y="148" text-anchor="middle" fill="#dc2626" font-size="10.2" font-weight="800">' + (isMl ? 'അതേ ചാപത്തിൽ = 180° − x' : 'Same arc = 180° − x') + '</text>' +
      '<rect x="326" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="327" y="65" width="294" height="23" rx="9" fill="#dcfce7"/>' +
      '<text x="474" y="81" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '2. അർദ്ധവൃത്തവും ഒരേ ചാപവും' : '2. Semicircle &amp; Same Arc') + '</text>' +
      '<path d="M 352 138 A 26 26 0 0 1 404 138 Z" fill="#f0fdf4" stroke="#166534" stroke-width="1.8"/>' +
      '<polyline points="352,138 378,112 404,138" fill="none" stroke="#15803d" stroke-width="1.8"/>' +
      '<text x="378" y="131" text-anchor="middle" fill="#166534" font-size="9" font-weight="900">90°</text>' +
      '<text x="512" y="114" text-anchor="middle" fill="#0f172a" font-size="11.8" font-weight="900">' + (isMl ? 'അർദ്ധവൃത്തകോൺ = 90°' : 'Semicircle Angle = 90°') + '</text>' +
      '<text x="512" y="134" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">' + (isMl ? 'ഒരേ ചാപത്തിലെ എല്ലാ' : 'All angles in the same') + '</text>' +
      '<text x="512" y="149" text-anchor="middle" fill="#15803d" font-size="10.8" font-weight="800">' + (isMl ? 'കോണുകളും തുല്യം!' : 'segment are EQUAL ✓') + '</text>' +
      '<rect x="18" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<rect x="19" y="169" width="294" height="23" rx="9" fill="#fef3c7"/>' +
      '<text x="166" y="185" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '3. ചക്രീയ ചതുർഭുജം' : '3. Cyclic Quadrilateral') + '</text>' +
      '<text x="166" y="213" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">∠A + ∠C = 180° · ∠B + ∠D = 180°</text>' +
      '<text x="166" y="234" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">' + (isMl ? 'ബാഹ്യകോൺ = എതിർ അകത്തെ കോൺ' : 'Exterior ∠ = Opposite Interior ∠') + '</text>' +
      '<rect x="326" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<rect x="327" y="169" width="294" height="23" rx="9" fill="#fee2e2"/>' +
      '<text x="474" y="185" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '4. വ്യാസവും ബിന്ദുസ്ഥാനവും' : '4. Point Position vs Diameter') + '</text>' +
      '<text x="474" y="213" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">' + (isMl ? 'വൃത്തത്തിൽ: = 90° | അകത്ത്: &gt; 90°' : 'On circle: = 90°  |  Inside: &gt; 90°') + '</text>' +
      '<text x="474" y="234" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">' + (isMl ? 'പുറത്ത്: &lt; 90° (ന്യൂനകോൺ)' : 'Outside circle: &lt; 90° (acute)') + '</text>' +
      '<rect x="18" y="256" width="604" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="320" y="274" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">' + (isMl ? 'ചക്രീയ സാമാന്തരികം = ചതുരം  |  ചക്രീയ ലംബകം = സമപാർശ്വലംബകം' : 'Cyclic parallelogram = Rectangle  |  Cyclic trapezium = Isosceles  |  Cyclic rhombus = Square') + '</text>',
      'SSLC Chapter 2 Circles and Angles 1-Page Exam Revision Poster', 296);
    var trap = trapBox(isMl,
      isMl ? 'കേന്ദ്രകോൺ 120° ആയാൽ <strong>മറുചാപത്തിലെ</strong> കോണാണ് 60° — അതേ ചാപത്തിൽ തന്നെയുള്ള കോൺ <code>180° − 60° = 120°</code> ആയിരിക്കും!' : 'If central angle is 120°, the angle on the <strong>alternate (major) arc</strong> is 60° — the angle on the <strong>same (minor) arc</strong> is <code>180° − 60° = 120°</code>!',
      isMl ? 'മൂല ഞാണിന്റെ എതിർഭാഗത്താണോ അതോ അതേ ഭാഗത്താണോ എന്ന് ആദ്യം നോക്കുക: എതിർ ⇒ ½∠O; അതേ ⇒ 180° − ½∠O.' : 'Opposite side of chord → ½∠O. Same side of chord → 180° − ½∠O!');
    if (isMl) {
      return sec(1, 'വൃത്തവും കോണുകളും — 4 പ്രധാന സിദ്ധാന്തങ്ങൾ', 'ഏത് ചാപവും കേന്ദ്രത്തിൽ ഉണ്ടാക്കുന്ന കോൺ, മറുവൃത്തഖണ്ഡത്തിലുണ്ടാക്കുന്ന കോണിന്റെ ഇരട്ടിയാണ്.', svg +
        '<div class="sr-steps">' +
          '<div><b>നിയമം 1</b> കേന്ദ്രകോൺ = <strong>2 ×</strong> ചാപത്തിലെ മറ്റേ കോൺ (ഉദാ: 100° ആണെങ്കിൽ മുകളിൽ <strong>50°</strong>).</div>' +
          '<div><b>നിയമം 2</b> <strong>അർദ്ധവൃത്തത്തിലെ കോൺ</strong> എപ്പോഴും <strong>90°</strong> (മട്ടകോൺ)!</div>' +
          '<div><b>നിയമം 3</b> ഒരേ ചാപം ഉണ്ടാക്കുന്ന എല്ലാ കോണുകളും <strong>തുല്യമാണ്</strong>.</div>' +
          '<div><b>നിയമം 4</b> <strong>ചക്രീയ ചതുർഭുജം:</strong> 4 മൂലകളും വൃത്തത്തിലായാൽ എതിർകോണുകളുടെ തുക = <strong>180°</strong>.</div>' +
        '</div>') +
      sec(2, 'പരിഹരിച്ച ഉദാഹരണവും പരീക്ഷാ കെണിയും', '', '<div class="sr-solved"><h5>✅ ഉദാഹരണം: ഒരു ചക്രീയ ചതുർഭുജത്തിൽ ∠A = 72° ആയാൽ ∠C എത്ര?</h5><p>എതിർകോണുകളുടെ തുക 180° ⇒ <code>∠C = 180° − 72° = 108°</code> ✅</p></div>' +
        '<div class="sr-callout is-red"><strong>⚠️ ശ്രദ്ധിക്കുക:</strong> ചക്രീയ ചതുർഭുജത്തിന്റെ <u>ബാഹ്യകോൺ</u> എപ്പോഴും അകത്തെ എതിർകോണിന് തുല്യമായിരിക്കും!</div>') +
      sec(3, 'സ്വയം പരിശോധന', '', checks([
        ['കേന്ദ്രകോൺ 130° ആയാൽ അതേ ചാപം മറുഭാഗത്തുണ്ടാക്കുന്ന കോൺ?', 'ഉത്തരം: 65°!', '130° ÷ 2 = 65°.'],
        ['ഒരു സാമാന്തരികം ചക്രീയമായാൽ അത് എന്ത് രൂപമായിരിക്കും?', 'ഉത്തരം: ചതുരം (Rectangle)!', 'എതിർകോണുകൾ തുല്യവും തുക 180°-ഉം ആയതിനാൽ ഓരോ കോണും 90°.']
      ])) +
      sec('★', '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ', 'വൃത്തങ്ങളിലെ എല്ലാ പ്രധാന സിദ്ധാന്തങ്ങളും ഒരൊറ്റ കാർഡിൽ!', poster + trap);
    }
    return sec(1, '4 Super Theorems of Circles & Angles', 'The angle made by an arc at the centre is ALWAYS <strong>double</strong> the angle it makes on the remaining circle.', svg +
      '<div class="sr-steps">' +
        '<div><b>Rule 1</b> Central Angle = <strong>2 ×</strong> Inscribed Angle on the alternate arc.</div>' +
        '<div><b>Rule 2</b> Angle in a <strong>semicircle</strong> is ALWAYS <strong>90°</strong> (right angle).</div>' +
        '<div><b>Rule 3</b> Angles in the same arc (segment) are <strong>equal</strong>.</div>' +
        '<div><b>Rule 4</b> <strong>Cyclic Quadrilateral:</strong> Opposite angles ALWAYS sum to <strong>180°</strong>!</div>' +
      '</div>') +
    sec(2, 'Solved Example & Trap', '', '<div class="sr-solved"><h5>✅ In cyclic quad ABCD, if ∠A = 72°, find ∠C.</h5><p><code>∠C = 180° − 72° = 108°</code> ✅</p></div>' +
      '<div class="sr-callout is-red"><strong>⚠️ Trap:</strong> A point <em>inside</em> the circle makes an angle &gt; 90° with a diameter; a point <em>outside</em> makes &lt; 90°!</div>') +
    sec(3, 'Self-Check (Tap to Reveal!)', '', checks([
      ['Central angle = 130°. Find alternate inscribed angle.', 'Answer: 65°!', '130° ÷ 2 = 65°.'],
      ['If a parallelogram is cyclic, what shape is it?', 'Answer: Rectangle!', 'Opposite angles are equal AND sum to 180° ⇒ each is 90°.']
    ])) +
    sec('★', '1-Page SSLC Exam Revision Poster', 'All 4 circle theorems + point position test on one card!', poster + trap);
  };

  /* ---- SSLC CH 3: ARITHMETIC SEQUENCES & ALGEBRA ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch3'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 110" width="100%" role="img" aria-label="Gauss pairing sum of 1 to 10">' +
      '<text x="320" y="22" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">Gauss Sum Pairing: First + Last = Constant!</text>' +
      '<rect x="70" y="42" width="52" height="34" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="96" y="64" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">1</text>' +
      '<rect x="160" y="42" width="52" height="34" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="186" y="64" text-anchor="middle" fill="#166534" font-size="14" font-weight="800">2</text>' +
      '<text x="320" y="64" text-anchor="middle" fill="#475569" font-size="16" font-weight="900">+ … +</text>' +
      '<rect x="428" y="42" width="52" height="34" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="454" y="64" text-anchor="middle" fill="#166534" font-size="14" font-weight="800">9</text>' +
      '<rect x="518" y="42" width="52" height="34" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="544" y="64" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">10</text>' +
      '<path d="M96 76 Q320 112 544 76" fill="none" stroke="#2563eb" stroke-width="2"/><text x="320" y="102" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">5 pairs × 11 = 55  ⇒  n/2 × (x₁ + xₙ)</text>' +
    '</svg></div>';
    var poster = posterSvg(
      '<rect x="16" y="14" width="608" height="40" rx="9" fill="#0f234c"/>' +
      '<text x="320" y="32" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'SSLC അധ്യായം 3: ബീജഗണിതവും തുകയും — 1-പേജ് റിവിഷൻ' : 'SSLC CH 3: AP &amp; ALGEBRA — 1-PAGE REVISION') + '</text>' +
      '<text x="320" y="48" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">' + (isMl ? 'Kerala SCERT · ബീജഗണിതരൂപം, തുക (Sₙ), എളുപ്പവഴികൾ' : 'Kerala SCERT · Algebraic Term, Sum Sₙ &amp; Instant Shortcuts') + '</text>' +
      '<rect x="18" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="19" y="65" width="294" height="23" rx="9" fill="#dbeafe"/>' +
      '<text x="166" y="81" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? '1. ബീജഗണിതരൂപം' : '1. Algebraic Form') + '</text>' +
      '<text x="166" y="109" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">xₙ = an + b</text>' +
      '<text x="166" y="129" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">d = a   |   x₁ = a + b</text>' +
      '<text x="166" y="148" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Ex: xₙ = 4n+3 ⇒ d=4, x₁=7 ✓</text>' +
      '<rect x="326" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="327" y="65" width="294" height="23" rx="9" fill="#dcfce7"/>' +
      '<text x="474" y="81" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '2. തുകയുടെ സൂത്രവാക്യങ്ങൾ' : '2. Sum Formulas (Sₙ)') + '</text>' +
      '<text x="474" y="109" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="900">Sₙ = (n/2)(x₁ + xₙ)</text>' +
      '<text x="474" y="129" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">Sₙ = (n/2)[2x₁ + (n−1)d]</text>' +
      '<text x="474" y="148" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Ex: S₁₀ = 5(7 + 43) = 250 ✓</text>' +
      '<rect x="18" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<rect x="19" y="169" width="294" height="23" rx="9" fill="#fef3c7"/>' +
      '<text x="166" y="185" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '3. തുകയിൽ നിന്ന് പദങ്ങളിലേക്ക്' : '3. Reverse: From Sₙ to AP') + '</text>' +
      '<text x="166" y="213" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">Sₙ = pn² + qn ⇒ d = 2p, x₁ = p + q</text>' +
      '<text x="166" y="234" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Sₙ = 2n²+3n ⇒ d = 4, x₁ = 5 ✓</text>' +
      '<rect x="326" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<rect x="327" y="169" width="294" height="23" rx="9" fill="#fee2e2"/>' +
      '<text x="474" y="185" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '4. പ്രധാന പ്രത്യേക തുകകൾ' : '4. Fast Standard Sums') + '</text>' +
      '<text x="474" y="213" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1+2+…+n = n(n+1)/2</text>' +
      '<text x="474" y="234" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">' + (isMl ? 'ഒറ്റ = n²  |  ഇരട്ട = n(n+1)' : 'Odds = n²  |  Evens = n(n+1)') + '</text>' +
      '<rect x="18" y="256" width="604" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="320" y="274" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">' + (isMl ? 'ഒറ്റയെണ്ണം പദങ്ങൾ ⇒ തുക = n × മധ്യപദം  |  Sₙ = pn² + qn (സ്ഥിരസംഖ്യ പാടില്ല!)' : 'Odd n terms ⇒ Sum = n × middle term  |  Sₙ has NO constant term (c = 0)!') + '</text>',
      'SSLC Chapter 3 Arithmetic Sequences and Algebra 1-Page Exam Revision Poster', 296);
    var trap = trapBox(isMl,
      isMl ? '<code>Sₙ = 2n² + 3n</code> തരുമ്പോൾ പലരും <strong>d = 2</strong> എന്നാണ് എഴുതുന്നത് — തെറ്റ്! ശരി <strong>d = 2p = 4</strong>, <strong>x₁ = p + q = 5</strong>. സ്ഥിരസംഖ്യയുള്ള <code>3n² + 5n + 2</code> ഒരു സമാന്തരശ്രേണിയുടെ തുകയല്ല!' : 'Given <code>Sₙ = 2n² + 3n</code>, never write <code>d = 2</code>! It is <strong><code>d = 2p = 4</code></strong> and <strong><code>x₁ = p + q = 5</code></strong>. Also, <code>3n² + 5n + 2</code> is NOT an AP sum (constant term +2)!',
      isMl ? 'സംശയമുണ്ടെങ്കിൽ <code>S₁</code> ഉം <code>S₂</code> ഉം കാണുക: <code>x₁ = S₁</code>, <code>x₂ = S₂ − S₁</code>, <code>d = x₂ − x₁</code>.' : 'When unsure, plug <code>n = 1, 2</code>: <code>x₁ = S₁</code>, <code>x₂ = S₂ − S₁</code>, then <code>d = x₂ − x₁</code>.');
    return sec(1, isMl ? 'ബീജഗണിതരൂപവും തുകയുടെ സൂത്രവാക്യവും' : 'Algebraic Form & Sum Formula', isMl ? 'ഏതൊരു സമാന്തരശ്രേണിയുടെയും n-ാം പദം <strong>xₙ = an + b</strong> രൂപത്തിലായിരിക്കും.' : 'Every AP’s nth term looks like <strong>xₙ = an + b</strong> — where <strong>d = a</strong> instantly!', svg +
      '<div class="sr-formula-banner">xₙ = an + b ⇒ d = a, x₁ = a + b &nbsp;|&nbsp; Sₙ = n/2 × (x₁ + xₙ)</div>' +
      '<div class="sr-two-col"><div class="sr-mini-card is-blue"><h5>' + (isMl ? 'എളുപ്പമുള്ള തുകകൾ' : 'Instant Sum Shortcuts') + '</h5><p>1+2+…+n = <strong>n(n+1)/2</strong><br>' + (isMl ? 'ആദ്യ n ഒറ്റസംഖ്യകൾ' : 'First n odd numbers') + ' = <strong>n²</strong><br>' + (isMl ? 'ആദ്യ n ഇരട്ടസംഖ്യകൾ' : 'First n even numbers') + ' = <strong>n(n+1)</strong></p></div>' +
      '<div class="sr-mini-card is-amber"><h5>' + (isMl ? 'തുകയിൽ നിന്ന് പദം!' : 'From Sum Sₙ Back to Term!') + '</h5><p><strong>Sₙ = pn² + qn</strong> ⇒<br><strong>d = 2p</strong> &nbsp;|&nbsp; <strong>x₁ = p + q</strong>!</p></div></div>') +
    sec(2, isMl ? 'പരിഹരിച്ച ഉദാഹരണം & സ്വയം പരിശോധന' : 'Solved Example & Self-Check', '', '<div class="sr-solved"><h5>✅ ' + (isMl ? 'xₙ = 4n + 3 ആയാൽ d, x₁, ആദ്യ 10 പദങ്ങളുടെ തുക?' : 'If xₙ = 4n + 3, find d, x₁, and S₁₀.') + '</h5><p>d = <strong>4</strong> · x₁ = 4+3 = <strong>7</strong> · x₁₀ = 43 ⇒ S₁₀ = (10/2)(7+43) = 5×50 = <strong>250</strong> ✅</p></div>' +
      checks([
        [isMl ? 'ആദ്യ 15 ഒറ്റസംഖ്യകളുടെ തുക എത്ര?' : 'Sum of first 15 odd numbers?', isMl ? 'ഉത്തരം: 225!' : 'Answer: 225!', '15² = 225.'],
        [isMl ? 'Sₙ = 2n² + 3n ആയാൽ പൊതുവ്യത്യാസം (d) എത്ര?' : 'If Sₙ = 2n² + 3n, find d.', isMl ? 'ഉത്തരം: 4!' : 'Answer: 4!', 'd = 2p = 2 × 2 = 4.']
      ])) +
    sec('★', isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'ബീജഗണിതരൂപവും തുക സൂത്രവാക്യങ്ങളും ഒറ്റനോട്ടത്തിൽ!' : 'Algebraic form, sum formulas &amp; reverse shortcut in one view!', poster + trap);
  };

  /* ---- SSLC CH 4: MATHEMATICS OF CHANCE / സാധ്യതകളുടെ ഗണിതം ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch4'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 88" width="100%" role="img" aria-label="Probability scale 0 to 1">' +
      '<defs><linearGradient id="slProb" x1="0" x2="1"><stop offset="0%" stop-color="#dc2626"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#16a34a"/></linearGradient></defs>' +
      '<rect x="55" y="28" width="530" height="16" rx="8" fill="url(#slProb)"/>' +
      '<circle cx="63" cy="36" r="9" fill="#7f1d1d"/><circle cx="320" cy="36" r="9" fill="#92400e"/><circle cx="577" cy="36" r="9" fill="#14532d"/>' +
      '<text x="63" y="66" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '0 · അസാധ്യം' : '0 · Impossible') + '</text>' +
      '<text x="320" y="66" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '½ · തുല്യ സാധ്യത' : '½ · Equal Chance') + '</text>' +
      '<text x="577" y="66" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '1 · ഉറപ്പായ സംഭവം' : '1 · Sure Event') + '</text>' +
    '</svg></div>';
    var poster = posterSvg(
      '<rect x="16" y="14" width="608" height="40" rx="9" fill="#0f234c"/>' +
      '<text x="320" y="32" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'SSLC അധ്യായം 4: സാധ്യതകളുടെ ഗണിതം — 1-പേജ് റിവിഷൻ' : 'SSLC CH 4: MATHEMATICS OF CHANCE — 1-PAGE REVISION') + '</text>' +
      '<text x="320" y="48" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">' + (isMl ? 'Kerala SCERT · എണ്ണൽ നിയമങ്ങൾ, പൂരകസാധ്യത, വിസ്തീർണ്ണസാധ്യത' : 'Kerala SCERT · Counting Rules, Complements &amp; Geometric Area') + '</text>' +
      '<rect x="18" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="19" y="65" width="294" height="23" rx="9" fill="#dbeafe"/>' +
      '<text x="166" y="81" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? '1. പ്രധാന സൂത്രവാക്യം' : '1. Core Probability Law') + '</text>' +
      '<text x="166" y="109" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">' + (isMl ? 'P(E) = അനുകൂലം ÷ ആകെ' : 'P(E) = Favourable ÷ Total') + '</text>' +
      '<text x="166" y="129" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">0 ≤ P(E) ≤ 1</text>' +
      '<text x="166" y="148" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="800">P(E) + P(not E) = 1</text>' +
      '<rect x="326" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="327" y="65" width="294" height="23" rx="9" fill="#dcfce7"/>' +
      '<text x="474" y="81" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '2. ആകെ ഫലങ്ങളുടെ എണ്ണം' : '2. Standard Outcome Counts') + '</text>' +
      '<text x="474" y="109" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">' + (isMl ? 'നാണയം: 1→2 · 2→4 · 3→8' : 'Coins: 1→2  ·  2→4  ·  3→8') + '</text>' +
      '<text x="474" y="129" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">' + (isMl ? 'പകിട: 1→6 · 2→36' : 'Dice: 1→6  ·  2→36') + '</text>' +
      '<text x="474" y="148" text-anchor="middle" fill="#15803d" font-size="10.8" font-weight="800">' + (isMl ? 'ജോടികളുടെ എണ്ണം = m × n' : 'Pair count = m × n') + '</text>' +
      '<rect x="18" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<rect x="19" y="169" width="294" height="23" rx="9" fill="#fef3c7"/>' +
      '<text x="166" y="185" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '3. ജ്യാമിതീയ സാധ്യത' : '3. Geometric Probability') + '</text>' +
      '<rect x="34" y="198" width="38" height="38" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>' +
      '<circle cx="53" cy="217" r="18" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>' +
      '<text x="196" y="213" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">' + (isMl ? 'കുത്തുന്ന ഭാഗം ÷ ആകെ വിസ്തീർണ്ണം' : 'Shaded Area ÷ Total Area') + '</text>' +
      '<text x="196" y="233" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">' + (isMl ? 'സമചതുരത്തിലെ വൃത്തം: π ÷ 4' : 'Circle inside square: π ÷ 4') + '</text>' +
      '<rect x="326" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<rect x="327" y="169" width="294" height="23" rx="9" fill="#fee2e2"/>' +
      '<text x="474" y="185" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '4. രണ്ട് പകിട — മാതൃക' : '4. Two Dice Quick Check') + '</text>' +
      '<text x="474" y="213" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">' + (isMl ? 'തുക 7: (1,6)(2,5)(3,4)(4,3)(5,2)(6,1)' : 'Sum = 7: (1,6)(2,5)(3,4)(4,3)(5,2)(6,1)') + '</text>' +
      '<text x="474" y="234" text-anchor="middle" fill="#991b1b" font-size="11.2" font-weight="900">' + (isMl ? '6 ജോടി ÷ 36 = 1/6 ✓' : '6 ÷ 36 = 1/6  ✓') + '</text>' +
      '<rect x="18" y="256" width="604" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="320" y="274" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">' + (isMl ? 'കുറഞ്ഞത് 1 = 1 − P(ഒന്നുമില്ല)  |  സാധ്യത: 0 മുതൽ 1 വരെ മാത്രം!' : 'P(at least 1) = 1 − P(none)  |  Probability is NEVER negative or &gt; 1!') + '</text>',
      'SSLC Chapter 4 Mathematics of Chance 1-Page Exam Revision Poster', 296);
    var trap = trapBox(isMl,
      isMl ? 'രണ്ട് പകിടകൾ ഇടുമ്പോൾ <strong>(2, 5)</strong> ഉം <strong>(5, 2)</strong> ഉം <strong>രണ്ട് വ്യത്യസ്ത ഫലങ്ങളാണ്!</strong> അതിനാൽ ആകെ ഫലങ്ങൾ എപ്പോഴും <strong>36</strong> ആണ് — 21 അല്ല.' : 'With two dice, <strong>(2, 5)</strong> and <strong>(5, 2)</strong> are <strong>TWO distinct outcomes</strong>! Total outcomes is ALWAYS <strong>36</strong>, never 21!',
      isMl ? '“കുറഞ്ഞത് ഒന്ന്” എന്ന ചോദ്യത്തിന് എപ്പോഴും പൂരകരീതി ഉപയോഗിക്കുക: <code>1 − P(ഒന്നും കിട്ടാതിരിക്കൽ)</code>.' : 'For “at least one” questions, always use the shortcut <code>1 − P(none)</code> — zero missed cases!');
    return sec(1, isMl ? 'സാധ്യത (Probability) എങ്ങനെ കണക്കാക്കാം?' : 'How Probability Works (From Zero)', isMl ? 'സാധ്യത = അനുകൂല ഫലങ്ങളുടെ എണ്ണം ÷ ആകെ ഫലങ്ങളുടെ എണ്ണം.' : 'Probability = Favourable Outcomes ÷ Total Possible Outcomes.', svg +
      '<div class="sr-formula-banner">P(E) = Favourable / Total &nbsp;|&nbsp; P(E) + P(not E) = 1</div>' +
      '<div class="sr-two-col"><div class="sr-mini-card is-blue"><h5>' + (isMl ? 'നാണയവും പകിടയും' : 'Coins & Dice Counts') + '</h5><p>' + (isMl ? '1 നാണയം = 2 · 2 നാണയം = 4<br>1 പകിട = 6 · 2 പകിട = 36' : '1 coin = 2 · 2 coins = 4<br>1 die = 6 · 2 dice = 36') + '</p></div>' +
      '<div class="sr-mini-card is-amber"><h5>' + (isMl ? 'ജ്യാമിതീയ സാധ്യത' : 'Geometric Probability') + '</h5><p>' + (isMl ? 'കുത്തുന്ന വിസ്തീർണ്ണം ÷ ആകെ വിസ്തീർണ്ണം!' : 'Shaded Area ÷ Total Area!') + '</p></div></div>') +
    sec(2, isMl ? 'സ്വയം പരിശോധന' : 'Self-Check (Tap to Reveal!)', '', checks([
      [isMl ? 'ഒരു സഞ്ചിയിൽ 4 ചുവപ്പും 6 നീലയും മുത്തുകളുണ്ട്. ചുവപ്പ് കിട്ടാനുള്ള സാധ്യത?' : '4 red & 6 blue beads. Probability of drawing red?', isMl ? 'ഉത്തരം: 2/5!' : 'Answer: 2/5!', '4 ÷ (4 + 6) = 4/10 = 2/5.'],
      [isMl ? 'രണ്ട് പകിടകൾ ഇടുമ്പോൾ രണ്ടിലും ഒരേ സംഖ്യ കിട്ടാനുള്ള സാധ്യത?' : 'Two dice rolled. Probability of getting a doublet?', isMl ? 'ഉത്തരം: 1/6!' : 'Answer: 1/6!', '6 doublets ÷ 36 = 1/6.']
    ])) +
    sec('★', isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'സാധ്യതകളുടെ ഗണിതത്തിലെ പ്രധാന നിയമങ്ങളും എണ്ണൽ കുറുക്കുവഴികളും!' : 'Counting counts, complements &amp; geometric probability in one view!', poster + trap);
  };

  /* ---- SSLC CH 5: SECOND DEGREE EQUATIONS / രണ്ടാംകൃതി സമവാക്യങ്ങൾ ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch5'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 105" width="100%" role="img" aria-label="Discriminant D cases">' +
      '<rect x="12" y="10" width="194" height="84" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="109" y="38" text-anchor="middle" fill="#166534" font-size="16" font-weight="900">b²−4ac &gt; 0</text><text x="109" y="64" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="800">' + (isMl ? '2 വ്യത്യസ്ത മൂലങ്ങൾ' : '2 Distinct Solutions') + '</text>' +
      '<rect x="223" y="10" width="194" height="84" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="320" y="38" text-anchor="middle" fill="#92400e" font-size="16" font-weight="900">b²−4ac = 0</text><text x="320" y="64" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="800">' + (isMl ? '1 തുല്യ മൂലം (−b/2a)' : '1 Equal Solution') + '</text>' +
      '<rect x="434" y="10" width="194" height="84" rx="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="531" y="38" text-anchor="middle" fill="#991b1b" font-size="16" font-weight="900">b²−4ac &lt; 0</text><text x="531" y="64" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">' + (isMl ? 'യഥാർത്ഥ മൂലമില്ല' : 'No Real Solution') + '</text>' +
    '</svg></div>';
    var poster = posterSvg(
      '<rect x="16" y="14" width="608" height="40" rx="9" fill="#0f234c"/>' +
      '<text x="320" y="32" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'SSLC അധ്യായം 5: രണ്ടാംകൃതി സമവാക്യങ്ങൾ — 1-പേജ് റിവിഷൻ' : 'SSLC CH 5: SECOND DEGREE EQUATIONS — 1-PAGE REVISION') + '</text>' +
      '<text x="320" y="48" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">' + (isMl ? 'Kerala SCERT · വർഗ്ഗപൂർത്തിയാക്കൽ, സൂത്രവാക്യം, വിവേചകം (D)' : 'Kerala SCERT · Quadratic Formula, Completing Square &amp; Discriminant') + '</text>' +
      '<rect x="18" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="19" y="65" width="294" height="23" rx="9" fill="#dbeafe"/>' +
      '<text x="166" y="81" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? '1. പ്രധാന സൂത്രവാക്യം' : '1. Quadratic Formula') + '</text>' +
      '<text x="166" y="108" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">ax² + bx + c = 0  (a ≠ 0)</text>' +
      '<text x="166" y="130" text-anchor="middle" fill="#1e3a8a" font-size="12.2" font-weight="900">x = [−b ± √(b² − 4ac)] / 2a</text>' +
      '<text x="166" y="148" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">D = b² − 4ac</text>' +
      '<rect x="326" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="327" y="65" width="294" height="23" rx="9" fill="#dcfce7"/>' +
      '<text x="474" y="81" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '2. വർഗ്ഗപൂർത്തിയാക്കൽ' : '2. Completing the Square') + '</text>' +
      '<text x="474" y="108" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="900">x² + bx + (b/2)² = (x + b/2)²</text>' +
      '<text x="474" y="129" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">x² + 6x = 16 ⇒ add (6/2)² = 9</text>' +
      '<text x="474" y="148" text-anchor="middle" fill="#15803d" font-size="10.6" font-weight="800">(x+3)² = 25 ⇒ x = 2 or −8 ✓</text>' +
      '<rect x="18" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<rect x="19" y="169" width="294" height="23" rx="9" fill="#fef3c7"/>' +
      '<text x="166" y="185" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '3. മൂലങ്ങളുടെ സ്വഭാവം (D)' : '3. Nature of Roots (D)') + '</text>' +
      '<text x="166" y="207" text-anchor="middle" fill="#15803d" font-size="10.6" font-weight="800">' + (isMl ? 'D &gt; 0 : 2 വ്യത്യസ്ത മൂലങ്ങൾ' : 'D &gt; 0 : 2 distinct real roots') + '</text>' +
      '<text x="166" y="223" text-anchor="middle" fill="#92400e" font-size="10.6" font-weight="800">' + (isMl ? 'D = 0 : 1 തുല്യ മൂലം (−b/2a)' : 'D = 0 : 1 equal root (−b/2a)') + '</text>' +
      '<text x="166" y="239" text-anchor="middle" fill="#991b1b" font-size="10.6" font-weight="800">' + (isMl ? 'D &lt; 0 : യഥാർത്ഥ മൂലമില്ല' : 'D &lt; 0 : No real roots') + '</text>' +
      '<rect x="326" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<rect x="327" y="169" width="294" height="23" rx="9" fill="#fee2e2"/>' +
      '<text x="474" y="185" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '4. വേഗത്തിലുള്ള ഘടകക്രിയ' : '4. Sum &amp; Product Shortcut') + '</text>' +
      '<text x="474" y="213" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">x² − 5x + 6 = 0 ⇒ (x−2)(x−3) = 0</text>' +
      '<text x="474" y="234" text-anchor="middle" fill="#991b1b" font-size="10.6" font-weight="800">' + (isMl ? 'തുക = 5 · ഗുണനഫലം = 6 ⇒ 2, 3 ✓' : 'Sum = −b/a · Product = c/a ⇒ 2, 3 ✓') + '</text>' +
      '<rect x="18" y="256" width="604" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="320" y="274" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">' + (isMl ? 'ax² + bx + c = 0 രൂപത്തിലാക്കുക  |  നീളം/വയസ്സ് ≥ 0 മാത്രം!' : 'Always rewrite as ax² + bx + c = 0 first  |  Reject negative length/age in word problems!') + '</text>',
      'SSLC Chapter 5 Second Degree Equations 1-Page Exam Revision Poster', 296);
    var trap = trapBox(isMl,
      isMl ? '<code>(x + 3)² = 25</code> ആയാൽ <strong>+5 മാത്രമല്ല, −5 ഉം</strong> എടുക്കണം! കൂടാതെ സൂത്രവാക്യത്തിൽ മുഴുവൻ അംശത്തെയും <code>2a</code> കൊണ്ടാണ് ഹരിക്കേണ്ടത് — <code>√D</code> മാത്രം പോരാ!' : 'From <code>(x + 3)² = 25</code>, take BOTH <strong>+5 and −5</strong>! And divide the <strong>ENTIRE</strong> numerator <code>−b ± √D</code> by <code>2a</code> — not just <code>√D</code>!',
      isMl ? '<code>b</code> നെഗറ്റീവ് ആകുമ്പോൾ <code>−b</code> പോസിറ്റീവായിരിക്കും; <code>b²</code> എപ്പോഴും ബ്രാക്കറ്റിട്ട് <code>(−6)² = +36</code> എന്ന് എഴുതുക.' : 'Bracket negative <code>b</code>: <code>(−6)² = +36</code> and <code>−(−6) = +6</code> — stops 90% of sign mistakes!');
    return sec(1, isMl ? 'വർഗ്ഗപൂർത്തിയാക്കലും സൂത്രവാക്യവും' : 'Completing the Square & Quadratic Formula', isMl ? '<strong>ax² + bx + c = 0</strong> (a ≠ 0) എന്ന രൂപത്തിലുള്ള സമവാക്യത്തിന്റെ പരിഹാരം:' : 'Solve any equation of the form <strong>ax² + bx + c = 0</strong>:', svg +
      '<div class="sr-formula-banner">x = [ −b ± √(b² − 4ac) ] / 2a</div>' +
      '<div class="sr-callout is-gold"><strong>' + (isMl ? '💡 വർഗ്ഗപൂർത്തിയാക്കൽ ട്രിക്ക്:' : '💡 Completing Square Trick:') + '</strong> ' + (isMl ? 'x² + bx-നോട് <strong>(b/2)²</strong> കൂട്ടിയാൽ പൂർണ്ണവർഗ്ഗം <strong>(x + b/2)²</strong> കിട്ടും!' : 'Add <strong>(b/2)²</strong> to <code>x² + bx</code> to form the perfect square <strong>(x + b/2)²</strong>!') + '</div>' +
      '<div class="sr-solved"><h5>✅ x² − 6x + 5 = 0</h5><p><code>a=1, b=−6, c=5 ⇒ D = 36−20 = 16 ⇒ x = (6 ± 4)/2</code> → <strong>x = 5</strong> ' + (isMl ? 'അല്ലെങ്കിൽ' : 'or') + ' <strong>1</strong> ✅</p></div>') +
    sec(2, isMl ? 'സ്വയം പരിശോധന' : 'Self-Check (Tap to Reveal!)', '', checks([
      [isMl ? 'x² + 8x-നെ പൂർണ്ണവർഗ്ഗമാക്കാൻ എന്ത് കൂട്ടണം?' : 'What must be added to x² + 8x to make a perfect square?', isMl ? 'ഉത്തരം: 16!' : 'Answer: 16!', '(8 ÷ 2)² = 4² = 16 ⇒ (x + 4)².'],
      [isMl ? 'രണ്ട് തുടർച്ചയായ എണ്ണൽസംഖ്യകളുടെ ഗുണനഫലം 72 ആയാൽ സംഖ്യകൾ?' : 'Product of two consecutive naturals is 72. Find them.', isMl ? 'ഉത്തരം: 8, 9!' : 'Answer: 8 and 9!', 'x(x+1) = 72 ⇒ x = 8.']
    ])) +
    sec('★', isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'രണ്ടാംകൃതി സമവാക്യത്തിലെ സൂത്രവാക്യവും D-നിയമങ്ങളും ഒറ്റനോട്ടത്തിൽ!' : 'Formula, completing the square &amp; discriminant on one card!', poster + trap);
  };

  /* ---- SSLC CH 6: TRIGONOMETRY / ത്രികോണമിതി ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch6'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 148" width="100%" role="img" aria-label="30-60-90 and 45-45-90 triangle ratios">' +
      '<polygon points="65,126 235,126 235,34" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/><rect x="220" y="111" width="15" height="15" fill="none" stroke="#334155" stroke-width="1.6"/>' +
      '<text x="106" y="117" fill="#dc2626" font-size="11.5" font-weight="800">30°</text><text x="208" y="60" fill="#dc2626" font-size="11.5" font-weight="800">60°</text>' +
      '<text x="150" y="142" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">√3</text><text x="247" y="84" fill="#15803d" font-size="12" font-weight="800">1</text><text x="138" y="72" fill="#dc2626" font-size="12" font-weight="800">2</text>' +
      '<polygon points="395,126 525,126 525,26" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/><rect x="510" y="111" width="15" height="15" fill="none" stroke="#334155" stroke-width="1.6"/>' +
      '<text x="424" y="117" fill="#92400e" font-size="11.5" font-weight="800">45°</text><text x="498" y="54" fill="#92400e" font-size="11.5" font-weight="800">45°</text>' +
      '<text x="460" y="142" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">1</text><text x="537" y="80" fill="#15803d" font-size="12" font-weight="800">1</text><text x="444" y="68" fill="#dc2626" font-size="12" font-weight="800">√2</text>' +
    '</svg></div>';
    var poster = posterSvg(
      '<rect x="16" y="14" width="608" height="40" rx="9" fill="#0f234c"/>' +
      '<text x="320" y="32" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'SSLC അധ്യായം 6: ത്രികോണമിതി — 1-പേജ് റിവിഷൻ' : 'SSLC CH 6: TRIGONOMETRY — 1-PAGE REVISION') + '</text>' +
      '<text x="320" y="48" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">' + (isMl ? 'Kerala SCERT · 30°-60°-90°, 45°-45°-90°, പട്ടിക, മേൽക്കോൺ' : 'Kerala SCERT · Golden Triangles, Ratios Table &amp; Heights') + '</text>' +
      '<rect x="18" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="19" y="65" width="294" height="23" rx="9" fill="#dbeafe"/>' +
      '<text x="166" y="81" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? '1. പ്രധാന ത്രികോണ അനുപാതങ്ങൾ' : '1. Golden Triangle Ratios') + '</text>' +
      '<text x="166" y="109" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">30°–60°–90°  →  1 : √3 : 2</text>' +
      '<text x="166" y="129" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">45°–45°–90°  →  1 : 1 : √2</text>' +
      '<text x="166" y="148" text-anchor="middle" fill="#1e40af" font-size="10.4" font-weight="800">' + (isMl ? '30°-ക്ക് എതിർവശം = കർണ്ണത്തിന്റെ പകുതി!' : 'Side opposite 30° = ½ × Hypotenuse') + '</text>' +
      '<rect x="326" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="327" y="65" width="294" height="23" rx="9" fill="#dcfce7"/>' +
      '<text x="474" y="81" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '2. പ്രധാന വിലകളുടെ പട്ടിക' : '2. Standard Angles Table') + '</text>' +
      '<line x1="342" y1="108" x2="606" y2="108" stroke="#cbd5e1" stroke-width="1"/>' +
      '<line x1="342" y1="126" x2="606" y2="126" stroke="#cbd5e1" stroke-width="1"/>' +
      '<line x1="342" y1="142" x2="606" y2="142" stroke="#cbd5e1" stroke-width="1"/>' +
      '<text x="372" y="103" text-anchor="middle" fill="#475569" font-size="10" font-weight="800">θ</text><text x="438" y="103" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">30°</text><text x="506" y="103" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">45°</text><text x="572" y="103" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">60°</text>' +
      '<text x="372" y="121" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="900">sin</text><text x="438" y="121" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">1/2</text><text x="506" y="121" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">1/√2</text><text x="572" y="121" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">√3/2</text>' +
      '<text x="372" y="138" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="900">cos</text><text x="438" y="138" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">√3/2</text><text x="506" y="138" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">1/√2</text><text x="572" y="138" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">1/2</text>' +
      '<text x="372" y="153" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="900">tan</text><text x="438" y="153" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">1/√3</text><text x="506" y="153" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="900">1</text><text x="572" y="153" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">√3</text>' +
      '<rect x="18" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<rect x="19" y="169" width="294" height="23" rx="9" fill="#fef3c7"/>' +
      '<text x="166" y="185" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '3. അനുപാതങ്ങളും ഞാണിന്റെ നീളവും' : '3. Ratios &amp; Chord Formula') + '</text>' +
      '<text x="166" y="213" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">sin = Opp/Hyp · cos = Adj/Hyp · tan = Opp/Adj</text>' +
      '<text x="166" y="234" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="900">' + (isMl ? 'ഞാൺ = 2r sin(θ/2)' : 'Chord Length = 2r sin(θ/2)') + '</text>' +
      '<rect x="326" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<rect x="327" y="169" width="294" height="23" rx="9" fill="#fee2e2"/>' +
      '<text x="474" y="185" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '4. മേൽക്കോണും കീഴ്ക്കോണും' : '4. Elevation &amp; Depression') + '</text>' +
      '<line x1="348" y1="204" x2="394" y2="204" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3,2"/>' +
      '<line x1="348" y1="234" x2="404" y2="234" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3,2"/>' +
      '<line x1="394" y1="204" x2="348" y2="234" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="380" y="215" fill="#dc2626" font-size="9" font-weight="900">θ</text><text x="364" y="231" fill="#dc2626" font-size="9" font-weight="900">θ</text>' +
      '<text x="514" y="213" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="900">' + (isMl ? 'മേൽക്കോൺ = കീഴ്ക്കോൺ' : 'Elevation = Depression') + '</text>' +
      '<text x="514" y="233" text-anchor="middle" fill="#991b1b" font-size="10.4" font-weight="800">' + (isMl ? 'എപ്പോഴും തിരശ്ചീനരേഖയിൽ നിന്ന്!' : 'Always from HORIZONTAL line!') + '</text>' +
      '<rect x="18" y="256" width="604" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="320" y="274" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">sin 30° = cos 60° = 1/2   |   tan 45° = 1   |   √3 ≈ 1.73   |   √2 ≈ 1.41</text>',
      'SSLC Chapter 6 Trigonometry 1-Page Exam Revision Poster', 296);
    var trap = trapBox(isMl,
      isMl ? 'മേൽക്കോണും കീഴ്ക്കോണും ഒരിക്കലും <strong>കുത്തനെയുള്ള ചുവരിൽ നിന്ന്</strong> അളക്കരുത് — എപ്പോഴും <strong>തിരശ്ചീനരേഖയിൽ (Horizontal line)</strong> നിന്നാകണം! 30°–60°–90°-ൽ <code>1</code> എപ്പോഴും <strong>30°-ക്ക് എതിർവശം</strong> തന്നെയാണ്.' : 'Never measure Elevation or Depression from the <strong>vertical wall</strong> — ALWAYS from the <strong>horizontal line of sight</strong>! And in 30°–60°–90°, <code>1</code> is opposite <strong>30°</strong> and <code>√3</code> is opposite <strong>60°</strong> (don’t swap them!).',
      isMl ? 'ചെറിയ കോണിന് എതിർവശം ചെറിയ വശം: <code>1 &lt; √2 ≈ 1.41 &lt; √3 ≈ 1.73 &lt; 2</code>.' : 'Small angle faces small side: <code>1 &lt; √2 (1.41) &lt; √3 (1.73) &lt; 2</code>!');
    return sec(1, isMl ? 'SCERT ത്രികോണമിതി അനുപാതങ്ങൾ (30°/45°/60°)' : 'Golden Triangle Ratios (30°/45°/60°)', isMl ? '30°–60°–90° വശങ്ങളുടെ അനുപാതം <strong>1 : √3 : 2</strong> | 45°–45°–90° ⇒ <strong>1 : 1 : √2</strong>.' : 'Memorize these 2 triangles and solve 90% of SSLC Trigonometry instantly!', svg +
      '<div class="sr-formula-banner">sin = Opp/Hyp &nbsp;|&nbsp; cos = Adj/Hyp &nbsp;|&nbsp; tan = Opp/Adj</div>' +
      '<div class="sr-callout is-gold"><strong>' + (isMl ? '⚠️ മേൽക്കോൺ vs കീഴ്ക്കോൺ:' : '⚠️ Elevation vs Depression:') + '</strong> ' + (isMl ? 'രണ്ടും എപ്പോഴും <strong>തിരശ്ചീനരേഖയിൽ (Horizontal line)</strong> നിന്നാണ് അളക്കേണ്ടത്!' : 'Both angles are ALWAYS measured from the <strong>horizontal line of sight</strong>!') + '</div>') +
    sec(2, isMl ? 'സ്വയം പരിശോധന' : 'Self-Check (Tap to Reveal!)', '', checks([
      [isMl ? 'ഒരു സ്തൂപത്തിന്റെ ഉയരവും നിഴലിന്റെ നീളവും തുല്യമായാൽ സൂര്യന്റെ മേൽക്കോൺ?' : 'Shadow equals height of tower. Sun elevation angle?', isMl ? 'ഉത്തരം: 45°!' : 'Answer: 45°!', 'tan 45° = 1 (1 : 1 : √2 triangle).'],
      [isMl ? 'കേന്ദ്രകോൺ 120° ഉം ആരം 6 cm ഉം ആയാൽ ഞാണിന്റെ നീളം?' : 'Chord of radius 6 cm subtends 120° at centre. Chord length?', isMl ? 'ഉത്തരം: 6√3 cm!' : 'Answer: 6√3 cm!', 'Two 30-60-90 triangles ⇒ half chord = 3√3 ⇒ full = 6√3 cm.']
    ])) +
    sec('★', isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'അനുപാതങ്ങളും പട്ടികയും മേൽക്കോൺ നിയമവും ഒരൊറ്റ കാർഡിൽ!' : 'Golden ratios, value table, chord rule &amp; sight lines in one card!', poster + trap);
  };

  /* ---- SSLC CH 7: COORDINATES / സൂചകസംഖ്യകൾ ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch7'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 138" width="100%" role="img" aria-label="Coordinate plane distance formula">' +
      '<line x1="70" y1="108" x2="290" y2="108" stroke="#2563eb" stroke-width="2.5"/><line x1="290" y1="108" x2="290" y2="28" stroke="#16a34a" stroke-width="2.5"/><line x1="70" y1="108" x2="290" y2="28" stroke="#dc2626" stroke-width="3"/>' +
      '<text x="180" y="124" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">|x₂ − x₁|</text><text x="302" y="72" fill="#15803d" font-size="11.5" font-weight="800">|y₂ − y₁|</text><text x="165" y="58" fill="#dc2626" font-size="12.5" font-weight="900">d</text>' +
      '<rect x="380" y="20" width="240" height="96" rx="11" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="500" y="48" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">d = √((x₂−x₁)² + (y₂−y₁)²)</text>' +
      '<text x="500" y="74" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">x-axis: y = 0  |  y-axis: x = 0</text>' +
      '<text x="500" y="98" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Origin: (0, 0)</text>' +
    '</svg></div>';
    var poster = posterSvg(
      '<rect x="16" y="14" width="608" height="40" rx="9" fill="#0f234c"/>' +
      '<text x="320" y="32" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'SSLC അധ്യായം 7: സൂചകസംഖ്യകൾ — 1-പേജ് റിവിഷൻ' : 'SSLC CH 7: COORDINATES — 1-PAGE REVISION') + '</text>' +
      '<text x="320" y="48" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="700">' + (isMl ? 'Kerala SCERT · ചതുർത്ഥാംശങ്ങൾ, ദൂരസൂത്രവാക്യം, അക്ഷനിയമങ്ങൾ' : 'Kerala SCERT · Quadrants, Distance Formula &amp; Axes Rules') + '</text>' +
      '<rect x="18" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="19" y="65" width="294" height="23" rx="9" fill="#dbeafe"/>' +
      '<text x="166" y="81" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? '1. ചതുർത്ഥാംശങ്ങളിലെ ചിഹ്നങ്ങൾ' : '1. Quadrant Signs') + '</text>' +
      '<line x1="166" y1="95" x2="166" y2="151" stroke="#475569" stroke-width="1.6"/>' +
      '<line x1="68" y1="123" x2="264" y2="123" stroke="#475569" stroke-width="1.6"/>' +
      '<text x="118" y="113" text-anchor="middle" fill="#92400e" font-size="11" font-weight="900">Q2  (−, +)</text>' +
      '<text x="214" y="113" text-anchor="middle" fill="#15803d" font-size="11" font-weight="900">Q1  (+, +)</text>' +
      '<text x="118" y="142" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="900">Q3  (−, −)</text>' +
      '<text x="214" y="142" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="900">Q4  (+, −)</text>' +
      '<rect x="326" y="64" width="296" height="94" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="327" y="65" width="294" height="23" rx="9" fill="#dcfce7"/>' +
      '<text x="474" y="81" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? '2. ദൂര സൂത്രവാക്യം' : '2. Distance Formula') + '</text>' +
      '<text x="474" y="108" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="900">d = √[(x₂ − x₁)² + (y₂ − y₁)²]</text>' +
      '<text x="474" y="128" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">' + (isMl ? '(0,0)-ൽ നിന്ന്: d = √(x² + y²)' : 'From origin (0,0): d = √(x² + y²)') + '</text>' +
      '<text x="474" y="148" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="800">Ex: (1,2) to (4,6) = √(3²+4²) = 5 ✓</text>' +
      '<rect x="18" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<rect x="19" y="169" width="294" height="23" rx="9" fill="#fef3c7"/>' +
      '<text x="166" y="185" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">' + (isMl ? '3. അക്ഷങ്ങളും സമാന്തരരേഖകളും' : '3. Axes &amp; Parallel Distances') + '</text>' +
      '<text x="166" y="211" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">' + (isMl ? 'x-അക്ഷം: y = 0  |  y-അക്ഷം: x = 0' : 'On x-axis: y = 0  |  On y-axis: x = 0') + '</text>' +
      '<text x="166" y="233" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="700">' + (isMl ? 'ഒരേ y ⇒ |x₂−x₁|  ·  ഒരേ x ⇒ |y₂−y₁|' : 'Same y ⇒ |x₂−x₁|  ·  Same x ⇒ |y₂−y₁|') + '</text>' +
      '<rect x="326" y="168" width="296" height="80" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.8"/>' +
      '<rect x="327" y="169" width="294" height="23" rx="9" fill="#fee2e2"/>' +
      '<text x="474" y="185" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">' + (isMl ? '4. മധ്യബിന്ദുവും 4-ാം മൂലയും' : '4. Midpoint &amp; 4th Vertex') + '</text>' +
      '<text x="474" y="212" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">M = ((x₁+x₂)/2 , (y₁+y₂)/2)</text>' +
      '<text x="474" y="233" text-anchor="middle" fill="#991b1b" font-size="10.6" font-weight="800">' + (isMl ? 'സാമാന്തരികം: D = A + C − B' : 'Parallelogram 4th vertex: D = A + C − B') + '</text>' +
      '<rect x="18" y="256" width="604" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="320" y="274" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">' + (isMl ? 'x-അക്ഷദൂരം = |y|  |  y-അക്ഷദൂരം = |x|  |  മൂലബിന്ദു = (0, 0)' : 'Distance from x-axis = |y|   |   Distance from y-axis = |x|   |   Origin = (0, 0)') + '</text>',
      'SSLC Chapter 7 Coordinates 1-Page Exam Revision Poster', 296);
    var trap = trapBox(isMl,
      isMl ? '<strong>x-അക്ഷത്തിൽ നിന്നുള്ള ദൂരം</strong> എന്ന് ചോദിച്ചാൽ <code>|x|</code> അല്ല — <strong><code>|y|</code></strong> ആണ്! അതുപോലെ y-അക്ഷത്തിൽ നിന്നുള്ള ദൂരം <strong><code>|x|</code></strong>. ദൂരം എപ്പോഴും <strong>പോസിറ്റീവ്</strong> ആയിരിക്കണം!' : 'Distance from the <strong>x-axis</strong> is <strong><code>|y|</code></strong> (NOT <code>|x|</code>!), and distance from the <strong>y-axis</strong> is <strong><code>|x|</code></strong>! Always drop negative signs — distance is NEVER negative!',
      isMl ? 'രേഖാചിത്രം ചെറുതായി വരച്ചുനോക്കിയാൽ x-ഉം y-ഉം ഒരിക്കലും മാറില്ല; <code>(x, y)</code> എഴുതുമ്പോൾ <code>x</code> ആദ്യം.' : 'Sketch a tiny <code>+</code> cross: right/up is +, left/down is −, and always write <code>(x, y)</code> — horizontal first!');
    return sec(1, isMl ? 'സൂചകസംഖ്യകളും ദൂര സൂത്രവാക്യവും' : 'Coordinates & Distance Formula', isMl ? 'ഒരു ബിന്ദുവിന്റെ സ്ഥാനം <strong>(x, y)</strong> എന്ന് കുറിക്കുന്നു; അക്ഷങ്ങളിൽ നിന്ന് ലംബദൂരമാണ്!' : 'Every point is <strong>(x, y)</strong>. Distance formula is simply Pythagoras in disguise!', svg +
      '<div class="sr-solved"><h5>✅ (0, 0) ' + (isMl ? 'ഉം' : 'and') + ' (6, 8) ' + (isMl ? 'തമ്മിലുള്ള ദൂരം' : 'distance') + '</h5><p><code>√(6² + 8²) = √(36 + 64) = √100 = 10</code> ✅</p></div>' +
      checks([
        [isMl ? 'x-അക്ഷത്തിലെ ഏതൊരു ബിന്ദുവിന്റെയും y-സൂചകസംഖ്യ?' : 'y-coordinate of ANY point on the x-axis?', isMl ? 'ഉത്തരം: 0!' : 'Answer: 0!', 'Always (x, 0).'],
        [isMl ? '(−3, 4) എന്ന ബിന്ദുവിൽ നിന്ന് മൂലബിന്ദുവിലേക്കുള്ള ദൂരം?' : 'Distance of (−3, 4) from origin?', isMl ? 'ഉത്തരം: 5!' : 'Answer: 5!', '√(9 + 16) = 5.']
      ])) +
    sec('★', isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'ചതുർത്ഥാംശങ്ങളും ദൂരസൂത്രവാക്യവും അക്ഷനിയമങ്ങളും ഒറ്റനോട്ടത്തിൽ!' : 'Quadrants, distance formula, midpoint &amp; axis rules in one card!', poster + trap);
  };
})();
