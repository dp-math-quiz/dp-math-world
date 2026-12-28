/* DP MATH WORLD — Kerala SSLC Full Zero-to-Hero Visual Study Guides: Chapters 8–13
 * Bilingual (English Medium + authentic SCERT Kerala മലയാളം മീഡിയം).
 * Strictly labeled SSLC (never Class 10).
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
  function poster(aria, title, cards, footer) {
    var coords = [
      [16, 56], [326, 56],
      [16, 152], [326, 152]
    ];
    var body = cards.map(function (c, i) {
      var x = coords[i][0], y = coords[i][1], cx = x + 149;
      return '<rect x="' + x + '" y="' + y + '" width="298" height="86" rx="11" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' +
        '<rect x="' + x + '" y="' + y + '" width="298" height="6" rx="3" fill="' + c[1] + '"/>' +
        '<text x="' + cx + '" y="' + (y + 26) + '" text-anchor="middle" fill="' + c[2] + '" font-size="12" font-weight="800">' + c[3] + '</text>' +
        '<text x="' + cx + '" y="' + (y + 49) + '" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">' + c[4] + '</text>' +
        '<text x="' + cx + '" y="' + (y + 70) + '" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="600">' + c[5] + '</text>';
    }).join('');
    return '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 284" role="img" aria-label="' + aria + '" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;">' +
      '<rect x="1" y="1" width="638" height="282" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<rect x="0" y="0" width="640" height="44" rx="14" fill="#0f234c"/>' +
      '<rect x="0" y="24" width="640" height="20" fill="#0f234c"/>' +
      '<text x="320" y="28" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="900">' + title + '</text>' +
      body +
      '<rect x="16" y="248" width="608" height="26" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="265" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">' + footer + '</text>' +
    '</svg></div>';
  }

  /* ---- SSLC CH 8: TANGENTS / തൊടുവരകൾ ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch8'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 155" width="100%" role="img" aria-label="Tangent perpendicular to radius and PA equals PB">' +
      '<circle cx="190" cy="78" r="55" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<circle cx="190" cy="78" r="4" fill="#0f172a"/><text x="174" y="82" fill="#0f172a" font-size="12" font-weight="800">O</text>' +
      '<line x1="190" y1="78" x2="220" y2="32" stroke="#2563eb" stroke-width="2.3"/><line x1="190" y1="78" x2="220" y2="124" stroke="#2563eb" stroke-width="2.3"/>' +
      '<line x1="220" y1="32" x2="365" y2="78" stroke="#dc2626" stroke-width="2.8"/><line x1="220" y1="124" x2="365" y2="78" stroke="#dc2626" stroke-width="2.8"/>' +
      '<text x="374" y="82" fill="#991b1b" font-size="13" font-weight="900">P</text><text x="215" y="21" fill="#1e3a8a" font-size="12" font-weight="800">A (90°)</text><text x="215" y="143" fill="#1e3a8a" font-size="12" font-weight="800">B (90°)</text>' +
      '<rect x="420" y="22" width="200" height="110" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="520" y="50" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">PA = PB</text>' +
      '<text x="520" y="75" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">OA ⊥ PA (90°)</text>' +
      '<text x="520" y="100" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">∠AOB + ∠APB = 180°</text>' +
    '</svg></div>';
    var revPoster = poster(
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ പാഠം 8 തൊടുവരകൾ' : 'SSLC Revision Poster Chapter 8 Tangents',
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ — പാഠം 8: തൊടുവരകൾ' : 'SSLC 1-Page Revision Poster — Ch 8: Tangents',
      [
        ['#eff6ff', '#2563eb', '#1e3a8a',
          isMl ? '1. ആരം ⊥ തൊടുവര' : '1. Radius ⊥ Tangent',
          isMl ? '∠OAP = ∠OBP = 90°' : '∠OAP = 90° · ∠OBP = 90°',
          isMl ? 'OP² = OA² + PA² (പൈതഗോറസ്)' : 'OP² = OA² + PA² (Pythagoras)'],
        ['#f0fdf4', '#16a34a', '#166534',
          isMl ? '2. ബാഹ്യബിന്ദു തൊടുവരകൾ' : '2. External Point Tangents',
          isMl ? 'PA = PB (നീളം തുല്യം)' : 'PA = PB (Equal lengths)',
          '∠AOB + ∠APB = 180°'],
        ['#fffbeb', '#d97706', '#92400e',
          isMl ? '3. അന്തർവൃത്ത ആരം (r)' : '3. Incircle of Triangle',
          isMl ? 'r = വിസ്തീർണ്ണം ÷ s' : 'r = Area ÷ s  (s = (a+b+c)÷2)',
          isMl ? 'മട്ട△: r = (a + b − c) ÷ 2' : 'Right △: r = (a + b − c) ÷ 2'],
        ['#f5f3ff', '#7c3aed', '#5b21b6',
          isMl ? '4. തൊടുവര–ഞാൺ കോൺ' : '4. Tangent–Chord Theorem',
          isMl ? 'തൊടുവരയും ഞാണും ചേരുന്ന കോൺ' : 'Angle between tangent &amp; chord',
          isMl ? '= മറുവൃത്തഖണ്ഡത്തിലെ കോൺ' : '= Angle in alternate segment']
      ],
      isMl ? 'ദ്രുതപരിശോധന: OP = 13, r = 5 ⇒ PA = 12 cm · OAPB ചക്രീയ ചതുർഭുജം' : 'Quick Check: OP = 13, r = 5 ⇒ PA = √(169 − 25) = 12 cm · OAPB is cyclic'
    );
    return sec(1, isMl ? 'തൊടുവരകളുടെ പ്രധാന സിദ്ധാന്തങ്ങൾ' : 'Key Tangent Theorems (SSLC Favourite)', isMl ? 'വൃത്തത്തെ ഒരു ബിന്ദുവിൽ മാത്രം സ്പർശിക്കുന്ന വരയാണ് <strong>തൊടുവര (Tangent)</strong>.' : 'A tangent touches a circle at <strong>exactly one point</strong> and meets the radius at <strong>90°</strong>.', svg +
      '<div class="sr-formula-banner">r = Area ÷ s (Incircle!) &nbsp;|&nbsp; PA = PB &nbsp;|&nbsp; ∠AOB + ∠APB = 180°</div>' +
      '<div class="sr-solved"><h5>✅ ' + (isMl ? 'ഉദാഹരണം: OP = 13 cm, r = 5 cm ആയാൽ PA എത്ര?' : 'Example: OP = 13 cm, r = 5 cm. Find tangent PA.') + '</h5><p><code>PA = √(13² − 5²) = √144 = 12 cm</code> ✅</p></div>' +
      '<div class="sr-callout is-red"><strong>⚠️ ' + (isMl ? 'SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:' : 'SSLC Exam Trap / Memory Tip:') + '</strong> ' + (isMl ? 'മട്ടത്രികോണം OAP-ൽ 90° സ്പർശനബിന്ദുവിലായതിനാൽ <strong>കർണ്ണം OP</strong> ആണ് (തൊടുവര PA അല്ല!): <code>PA = √(OP² − r²)</code>. അന്തർവൃത്ത ആരം കാണുമ്പോൾ <code>s = (a+b+c) ÷ 2</code> (അർദ്ധചുറ്റളവ്) എടുക്കാൻ മറക്കരുത്!' : 'In right triangle OAP, the 90° angle is at point of contact A — so <strong>OP is the hypotenuse</strong>, NOT tangent PA: <code>PA = √(OP² − r²)</code>! For incircle radius, always use semi-perimeter <code>s = (a+b+c) ÷ 2</code>.') + '</div>' +
      checks([
        [isMl ? 'PA ഉം PB ഉം തമ്മിലുള്ള കോൺ 70° ആയാൽ ∠AOB എത്ര?' : 'If angle between tangents PA & PB is 70°, find ∠AOB.', isMl ? 'ഉത്തരം: 110°!' : 'Answer: 110°!', '180° − 70° = 110°.'],
        [isMl ? 'ബാഹ്യബിന്ദുവിൽ നിന്ന് ഒരു വൃത്തത്തിന് എത്ര തൊടുവരകൾ വരയ്ക്കാം?' : 'How many tangents from an external point?', isMl ? 'ഉത്തരം: 2!' : 'Answer: 2!', 'And both have equal length!']
      ])) +
      sec(2, isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'പരീക്ഷയ്ക്ക് മുമ്പ് വേഗത്തിൽ ഓർമ്മിക്കാൻ!' : 'Save &amp; review all key tangent theorems at a glance!', revPoster);
  };

  /* ---- SSLC CH 9: POLYNOMIALS & EQUATIONS / ബഹുപദങ്ങളും സമവാക്യങ്ങളും ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch9'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Remainder and Factor theorem flow">' +
      '<rect x="18" y="28" width="175" height="62" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="105" y="54" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">p(x) ÷ (x − a)</text>' +
      '<text x="105" y="75" text-anchor="middle" fill="#1e40af" font-size="11">' + (isMl ? 'ശിഷ്ടം = p(a)' : 'Remainder = p(a)') + '</text>' +
      '<line x1="193" y1="59" x2="230" y2="59" stroke="#475569" stroke-width="2.2"/><polygon points="230,53 242,59 230,65" fill="#475569"/>' +
      '<rect x="245" y="28" width="165" height="62" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<text x="327" y="55" text-anchor="middle" fill="#92400e" font-size="13" font-weight="900">p(a) = 0 ?</text>' +
      '<text x="327" y="75" text-anchor="middle" fill="#b45309" font-size="11">' + (isMl ? 'ശിഷ്ടം പൂജ്യമോ?' : 'Zero remainder?') + '</text>' +
      '<line x1="410" y1="59" x2="447" y2="59" stroke="#16a34a" stroke-width="2.2"/><polygon points="447,53 459,59 447,65" fill="#16a34a"/>' +
      '<rect x="462" y="28" width="160" height="62" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="542" y="55" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">' + (isMl ? '(x−a) ഘടകമാണ്!' : '(x−a) is a Factor!') + '</text>' +
      '<text x="542" y="75" text-anchor="middle" fill="#15803d" font-size="11">' + (isMl ? 'a ഒരു മൂലം' : 'x = a is a solution') + '</text>' +
    '</svg></div>';
    var revPoster = poster(
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ പാഠം 9 ബഹുപദങ്ങളും സമവാക്യങ്ങളും' : 'SSLC Revision Poster Chapter 9 Polynomials and Equations',
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ — പാഠം 9: ബഹുപദങ്ങളും സമവാക്യങ്ങളും' : 'SSLC 1-Page Revision Poster — Ch 9: Polynomials &amp; Equations',
      [
        ['#eff6ff', '#2563eb', '#1e3a8a',
          isMl ? '1. ശിഷ്ടസിദ്ധാന്തം' : '1. Remainder Theorem',
          isMl ? 'p(x) ÷ (x − a) ⇒ ശിഷ്ടം = p(a)' : 'p(x) ÷ (x − a) ⇒ Rem = p(a)',
          isMl ? 'p(x) ÷ (x + a) ⇒ ശിഷ്ടം = p(−a)' : 'p(x) ÷ (x + a) ⇒ Rem = p(−a)'],
        ['#f0fdf4', '#16a34a', '#166534',
          isMl ? '2. ഘടകസിദ്ധാന്തം' : '2. Factor Theorem',
          isMl ? '(x − a) ഘടകം ⇔ p(a) = 0' : '(x − a) factor ⇔ p(a) = 0',
          isMl ? 'p(x) = (x − a) · q(x)' : 'Then p(x) = (x − a) · q(x)'],
        ['#fffbeb', '#d97706', '#92400e',
          isMl ? '3. ഗുണാംഗങ്ങളുടെ തുക' : '3. Sum of Coefficients',
          isMl ? 'p(1) = ഗുണാംഗങ്ങളുടെ തുക' : 'p(1) = sum of coefficients',
          isMl ? 'p(0) = സ്ഥിരപദം' : 'p(0) = constant term'],
        ['#f5f3ff', '#7c3aed', '#5b21b6',
          isMl ? '4. ദ്വിമാന ഘടകരൂപം' : '4. Quadratic Factor Form',
          '(x − α)(x − β) = x² − (α+β)x + αβ',
          'α + β = −b/a · αβ = c/a']
      ],
      isMl ? 'രേഖീയ ഹരണം: p(x) ÷ (ax + b) ⇒ ശിഷ്ടം = p(−b/a)' : 'Linear Divisor Rule: p(x) ÷ (ax + b) ⇒ Remainder = p(−b/a)'
    );
    return sec(1, isMl ? 'ശിഷ്ടസിദ്ധാന്തവും ഘടകസിദ്ധാന്തവും' : 'Remainder & Factor Theorems', isMl ? 'ദീർഘഹരണം കൂടാതെ തന്നെ ശിഷ്ടവും ഘടകവും കണ്ടെത്താം!' : 'Find remainders and factors without long division!', svg +
      '<div class="sr-solved"><h5>✅ ' + (isMl ? 'p(x) = x² − 5x + 6 നെ (x − 1) കൊണ്ട് ഹരിച്ചാൽ ശിഷ്ടം?' : 'Remainder when x² − 5x + 6 is divided by (x − 1)?') + '</h5><p><code>p(1) = 1 − 5 + 6 = 2</code> ✅ | <code>p(2) = 4 − 10 + 6 = 0</code> ⇒ <strong>(x − 2)</strong> ' + (isMl ? 'ഘടകമാണ്!' : 'is a factor!') + '</p></div>' +
      '<div class="sr-callout is-red"><strong>⚠️ ' + (isMl ? 'SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:' : 'SSLC Exam Trap / Memory Tip:') + '</strong> ' + (isMl ? 'ഹരിക്കുമ്പോൾ എപ്പോഴും <strong>ചിഹ്നം മാറ്റണം!</strong> <code>(x + 3)</code> കൊണ്ട് ഹരിക്കുമ്പോൾ <code>p(−3)</code> ആണ് കണ്ടെത്തേണ്ടത് (<code>p(3)</code> അല്ല!). <code>(x − 1)</code> ആകുമ്പോൾ <code>p(1)</code> = സ്ഥിരപദം ഉൾപ്പെടെയുള്ള എല്ലാ ഗുണാംഗങ്ങളുടെയും തുക.' : 'Always <strong>flip the sign</strong>! Dividing by <code>(x + 3)</code> means plugging in <code>x = −3</code> (NOT +3). Dividing by <code>(x − 1)</code> gives remainder <code>p(1)</code> — the sum of all coefficients including the constant term!') + '</div>' +
      checks([
        [isMl ? 'p(x) = x² − 9-ന്റെ ഘടകങ്ങൾ ഏവ?' : 'Factors of x² − 9?', isMl ? 'ഉത്തരം: (x − 3)(x + 3)!' : 'Answer: (x − 3)(x + 3)!', 'Identity a² − b².'],
        [isMl ? '(x + 2) ഘടകമാണെങ്കിൽ p(−2) എത്ര?' : 'If (x + 2) is a factor, what is p(−2)?', isMl ? 'ഉത്തരം: 0!' : 'Answer: 0!', 'Because x + 2 = 0 ⇒ x = −2.']
      ])) +
      sec(2, isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'പരീക്ഷയ്ക്ക് മുമ്പ് വേഗത്തിൽ ഓർമ്മിക്കാൻ!' : 'Save &amp; revise Remainder &amp; Factor theorems in seconds!', revPoster);
  };

  /* ---- SSLC CH 10: CIRCLES AND LINES / വൃത്തങ്ങളും വരകളും ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch10'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 140" width="100%" role="img" aria-label="Intersecting chords PA times PB equals PC times PD">' +
      '<circle cx="170" cy="70" r="56" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<line x1="118" y1="52" x2="222" y2="88" stroke="#dc2626" stroke-width="2.6"/>' +
      '<line x1="145" y1="118" x2="195" y2="20" stroke="#16a34a" stroke-width="2.6"/>' +
      '<circle cx="170" cy="70" r="4.5" fill="#0f172a"/><text x="176" y="65" fill="#0f172a" font-size="11.5" font-weight="800">P</text>' +
      '<text x="106" y="50" fill="#991b1b" font-size="11.5" font-weight="800">A</text><text x="228" y="94" fill="#991b1b" font-size="11.5" font-weight="800">B</text>' +
      '<text x="132" y="126" fill="#166534" font-size="11.5" font-weight="800">C</text><text x="198" y="17" fill="#166534" font-size="11.5" font-weight="800">D</text>' +
      '<rect x="295" y="22" width="320" height="96" rx="11" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<text x="455" y="54" text-anchor="middle" fill="#854d0e" font-size="14" font-weight="900">PA × PB = PC × PD</text>' +
      '<text x="455" y="80" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">' + (isMl ? 'വ്യാസത്തിന് ലംബമായാൽ: PC² = PA × PB' : 'If CD ⊥ Diameter AB: PC² = PA × PB') + '</text>' +
      '<text x="455" y="102" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">' + (isMl ? '√ab നീളം വരയ്ക്കാൻ ഇത് ഉപയോഗിക്കുന്നു!' : 'Used to draw √ab geometrically!') + '</text>' +
    '</svg></div>';
    var revPoster = poster(
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ പാഠം 10 വൃത്തങ്ങളും വരകളും' : 'SSLC Revision Poster Chapter 10 Circles and Lines',
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ — പാഠം 10: വൃത്തങ്ങളും വരകളും' : 'SSLC 1-Page Revision Poster — Ch 10: Circles &amp; Lines',
      [
        ['#eff6ff', '#2563eb', '#1e3a8a',
          isMl ? '1. ഉള്ളിൽ മുറിക്കുന്ന ഞാണുകൾ' : '1. Chords Cross Inside',
          'PA × PB = PC × PD',
          isMl ? 'കഷ്ണങ്ങളുടെ ഗുണനഫലം തുല്യം' : 'Same product of segments'],
        ['#f0fdf4', '#16a34a', '#166534',
          isMl ? '2. വ്യാസത്തിന് ലംബമായ ഞാൺ' : '2. Perpendicular to Diameter',
          isMl ? 'AB വ്യാസം, CD ⊥ AB (P)' : 'AB diameter, CD ⊥ AB at P',
          'PC² = PA × PB'],
        ['#fffbeb', '#d97706', '#92400e',
          isMl ? '3. പുറത്തേക്ക് നീട്ടിയ ഞാണുകൾ' : '3. Chords Extended Outside',
          'PA × PB = PC × PD',
          isMl ? 'തൊടുവര PT: PA × PB = PT²' : 'Secant + Tangent: PA × PB = PT²'],
        ['#f5f3ff', '#7c3aed', '#5b21b6',
          isMl ? '4. √n നീളം വരയ്ക്കൽ' : '4. Drawing √n Length',
          isMl ? 'PA = a, PB = b നേർവരയിൽ' : 'Mark PA = a, PB = b on line',
          isMl ? 'അർദ്ധവൃത്തം ⇒ PC = √(ab)' : 'Semicircle on AB ⇒ PC = √(ab)']
      ],
      isMl ? 'വിസ്തീർണ്ണ ബന്ധം: a × b ചതുരം = √(ab) സമചതുരം (4 × 9 = 6²)' : 'Area Link: Rectangle a × b = Square of side √(ab)  (e.g. 4 × 9 = 6²)'
    );
    return sec(1, isMl ? 'ഞാണുകളുടെ ഗുണന നിയമം' : 'Intersecting Chords Product Rule', isMl ? 'ഒരു വൃത്തത്തിനുള്ളിൽ മുറിച്ചുകടക്കുന്ന രണ്ട് ഞാണുകളുടെ കഷ്ണങ്ങളുടെ ഗുണനഫലം തുല്യമായിരിക്കും!' : 'When two chords cross at P (inside or outside), the products of their segments are equal!', svg +
      '<div class="sr-solved"><h5>✅ PA = 4, PB = 9, PC = 6 ⇒ PD = ?</h5><p><code>4 × 9 = 6 × PD ⇒ PD = 36 ÷ 6 = 6 cm</code> ✅</p></div>' +
      '<div class="sr-callout is-red"><strong>⚠️ ' + (isMl ? 'SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:' : 'SSLC Exam Trap / Memory Tip:') + '</strong> ' + (isMl ? 'ഞാണുകൾ വൃത്തത്തിന് <strong>പുറത്ത്</strong> P-യിൽ മുട്ടുമ്പോൾ, രണ്ട് നീളങ്ങളും <strong>P മുതൽ തന്നെ</strong> അളക്കണം (<code>PB = PA + AB</code> — മുഴുവൻ നീളം!). ഒരിക്കലും <code>PA × AB</code> എന്ന് എഴുതരുത്!' : 'When chords meet <strong>outside</strong> the circle at P, measure <strong>BOTH lengths from P</strong> (<code>PA</code> and the <strong>whole</strong> <code>PB = PA + AB</code>) — never multiply <code>PA × AB</code>! Same rule for tangent–secant: <code>PT² = PA × PB</code>.') + '</div>' +
      checks([
        [isMl ? 'വ്യാസത്തിന്മേൽ PA = 4 cm, PB = 9 cm ആയാൽ ലംബം PC എത്ര?' : 'PA = 4 cm, PB = 9 cm on diameter, CD ⊥ AB. Find PC.', isMl ? 'ഉത്തരം: 6 cm!' : 'Answer: 6 cm!', 'PC = √(4 × 9) = √36 = 6 cm.']
      ])) +
      sec(2, isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'പരീക്ഷയ്ക്ക് മുമ്പ് വേഗത്തിൽ ഓർമ്മിക്കാൻ!' : 'Save &amp; review all chord product rules in one view!', revPoster);
  };

  /* ---- SSLC CH 11: GEOMETRY AND ALGEBRA / ജ്യാമിതിയും ബീജഗണിതവും ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch11'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Slope and circle equation">' +
      '<line x1="65" y1="92" x2="275" y2="28" stroke="#2563eb" stroke-width="3"/><circle cx="115" cy="77" r="5" fill="#dc2626"/><circle cx="225" cy="43" r="5" fill="#dc2626"/>' +
      '<text x="170" y="108" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? 'ചരിവ് m = (y₂−y₁) ÷ (x₂−x₁)' : 'Slope m = (y₂−y₁) ÷ (x₂−x₁)') + '</text>' +
      '<rect x="330" y="18" width="290" height="84" rx="11" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="475" y="48" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">Circle: (x − a)² + (y − b)² = r²</text>' +
      '<text x="475" y="76" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">' + (isMl ? 'മധ്യബിന്ദു = ((x₁+x₂)/2, (y₁+y₂)/2)' : 'Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)') + '</text>' +
    '</svg></div>';
    var revPoster = poster(
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ പാഠം 11 ജ്യാമിതിയും ബീജഗണിതവും' : 'SSLC Revision Poster Chapter 11 Geometry and Algebra',
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ — പാഠം 11: ജ്യാമിതിയും ബീജഗണിതവും' : 'SSLC 1-Page Revision Poster — Ch 11: Geometry &amp; Algebra',
      [
        ['#eff6ff', '#2563eb', '#1e3a8a',
          isMl ? '1. ചരിവും നേർവരയും' : '1. Slope &amp; Collinearity',
          'm = (y₂ − y₁) ÷ (x₂ − x₁)',
          isMl ? 'm തുല്യം ⇒ സമാന്തരം / ഒരേ വര' : 'Equal m ⇒ Parallel / Collinear'],
        ['#f0fdf4', '#16a34a', '#166534',
          isMl ? '2. വിഭജനബിന്ദു (m : n)' : '2. Section Ratio (m : n)',
          'x = (mx₂ + nx₁) ÷ (m + n)',
          isMl ? 'മധ്യം: ((x₁+x₂)/2, (y₁+y₂)/2)' : 'Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2)'],
        ['#fffbeb', '#d97706', '#92400e',
          isMl ? '3. നേർവരയുടെ സമവാക്യം' : '3. Equation of a Line',
          'y − y₁ = m(x − x₁)',
          isMl ? 'പൊതുരൂപം: ax + by + c = 0' : 'General form: ax + by + c = 0'],
        ['#f5f3ff', '#7c3aed', '#5b21b6',
          isMl ? '4. വൃത്തത്തിന്റെ സമവാക്യം' : '4. Equation of a Circle',
          '(x − a)² + (y − b)² = r²',
          isMl ? 'കേന്ദ്രം (0, 0): x² + y² = r²' : 'Centre (0, 0): x² + y² = r²']
      ],
      isMl ? 'സാമാന്തരികം: A + C = B + D  (x₁+x₃ = x₂+x₄, y₁+y₃ = y₂+y₄)' : 'Parallelogram Rule: A + C = B + D  (x₁+x₃ = x₂+x₄, y₁+y₃ = y₂+y₄)'
    );
    return sec(1, isMl ? 'ചരിവ്, രേഖാസമവാക്യം, വൃത്തസമവാക്യം' : 'Slope, Line & Circle Equations', isMl ? 'രണ്ട് ബിന്ദുക്കളെ ബന്ധിപ്പിക്കുന്ന വരയുടെ ചരിവും വൃത്തത്തിന്റെ ബീജഗണിത രൂപവും:' : 'Connecting geometry directly to algebra!', svg +
      '<div class="sr-callout is-gold"><strong>' + (isMl ? 'സമാന്തരരേഖാ നിയമം:' : 'Parallel Lines Rule:') + '</strong> ' + (isMl ? 'സമാന്തര വരകൾക്ക് ഒരേ ചരിവ് (m₁ = m₂) ആയിരിക്കും! മൂന്ന് ബിന്ദുക്കൾ ഒരേ വരയിലാണെങ്കിൽ (collinear) ചരിവുകൾ തുല്യമായിരിക്കും.' : 'Equal slopes (m₁ = m₂) ⇒ parallel or collinear! Same centre (a, b) with radius r gives <code>(x−a)² + (y−b)² = r²</code>.') + '</div>' +
      '<div class="sr-callout is-red"><strong>⚠️ ' + (isMl ? 'SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:' : 'SSLC Exam Trap / Memory Tip:') + '</strong> ' + (isMl ? 'ചരിവിൽ <code>(y₂ − y₁)</code> എപ്പോഴും <strong>മുകളിൽ</strong> (അംശം) വയ്ക്കണം! വൃത്തസമവാക്യം <code>(x − 2)² + (y + 3)² = 16</code> ആണെങ്കിൽ കേന്ദ്രം <strong>(2, −3)</strong> (ചിഹ്നം മാറ്റുക!), ആരം <strong>√16 = 4</strong> (16 അല്ല!).' : 'In slope <code>m = (y₂ − y₁) ÷ (x₂ − x₁)</code>, keep <strong>y on TOP</strong> and the point order matching! In <code>(x − 2)² + (y + 3)² = 16</code>, centre is <strong>(2, −3)</strong> (flip signs!) and radius is <strong>√16 = 4</strong> (NOT 16!).') + '</div>' +
      checks([
        [isMl ? 'x² + y² = 25 എന്ന വൃത്തത്തിന്റെ കേന്ദ്രവും ആരവും?' : 'Centre and radius of x² + y² = 25?', isMl ? 'ഉത്തരം: (0, 0), r = 5!' : 'Answer: (0, 0), r = 5!', '√25 = 5.']
      ])) +
      sec(2, isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'പരീക്ഷയ്ക്ക് മുമ്പ് വേഗത്തിൽ ഓർമ്മിക്കാൻ!' : 'Save &amp; review slope, line &amp; circle formulas at a glance!', revPoster);
  };

  /* ---- SSLC CH 12: SOLIDS / ഘനരൂപങ്ങൾ ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch12'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 125" width="100%" role="img" aria-label="Pyramid slant height and cone formulas">' +
      '<polygon points="150,18 85,106 215,106" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<line x1="150" y1="18" x2="150" y2="106" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="4,3"/>' +
      '<text x="157" y="70" fill="#15803d" font-size="12" font-weight="800">h</text><text x="197" y="60" fill="#dc2626" font-size="12" font-weight="800">l</text>' +
      '<text x="182" y="119" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">a/2 ' + (isMl ? 'അല്ലെങ്കിൽ' : 'or') + ' r</text>' +
      '<rect x="285" y="18" width="335" height="90" rx="11" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<text x="452" y="45" text-anchor="middle" fill="#854d0e" font-size="12" font-weight="800">' + (isMl ? 'സമചതുര പിരമിഡ്' : 'Square Pyramid') + ': l² = h² + (a/2)² · V = ⅓a²h</text>' +
      '<text x="452" y="70" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">' + (isMl ? 'വൃത്തസ്തൂപിക' : 'Cone') + ': l² = h² + r² · CSA = πrl · V = ⅓πr²h</text>' +
      '<text x="452" y="94" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">' + (isMl ? 'ഗോളം' : 'Sphere') + ': SA = 4πr² · V = ⁴⁄₃πr³</text>' +
    '</svg></div>';
    var revPoster = poster(
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ പാഠം 12 ഘനരൂപങ്ങൾ' : 'SSLC Revision Poster Chapter 12 Solids',
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ — പാഠം 12: ഘനരൂപങ്ങൾ' : 'SSLC 1-Page Revision Poster — Ch 12: Solids',
      [
        ['#eff6ff', '#2563eb', '#1e3a8a',
          isMl ? '1. സമചതുര പിരമിഡ് (a)' : '1. Square Pyramid (base a)',
          'l² = h² + (a/2)² · LSA = 2al',
          'TSA = a² + 2al · V = ⅓a²h'],
        ['#f0fdf4', '#16a34a', '#166534',
          isMl ? '2. വൃത്തസ്തൂപിക (r, h)' : '2. Cone (radius r, height h)',
          'l² = h² + r² · CSA = πrl',
          'TSA = πr(l + r) · V = ⅓πr²h'],
        ['#fffbeb', '#d97706', '#92400e',
          isMl ? '3. ഗോളം (ആരം r)' : '3. Sphere (radius r)',
          isMl ? 'പ്രതലവിസ്തീർണ്ണം = 4πr²' : 'Surface Area = 4πr²',
          isMl ? 'വ്യാപ്തം = ⁴⁄₃πr³' : 'Volume = ⁴⁄₃πr³'],
        ['#f5f3ff', '#7c3aed', '#5b21b6',
          isMl ? '4. അർദ്ധഗോളം (ആരം r)' : '4. Hemisphere (radius r)',
          'CSA = 2πr² · TSA = 3πr²',
          isMl ? 'വ്യാപ്തം = ²⁄₃πr³' : 'Volume = ²⁄₃πr³']
      ],
      isMl ? 'വൃത്താംശം → സ്തൂപിക: R = l · θ/360 = r/l · e² = l² + (a/2)²' : 'Sector → Cone: Sector R = Cone l · θ/360 = r/l · Slant edge e² = l² + (a/2)²'
    );
    return sec(1, isMl ? 'ഘനരൂപങ്ങൾ — ചെരിവുയരവും വ്യാപ്തവും' : 'Solids — Slant Height, Surface Area & Volume', isMl ? 'പിരമിഡ്, വൃത്തസ്തൂപിക, ഗോളം, അർദ്ധഗോളം എന്നിവയുടെ പ്രധാന സൂത്രവാക്യങ്ങൾ:' : 'Master Square Pyramid, Cone, Sphere & Hemisphere in one clean sheet!', svg +
      '<div class="sr-callout is-red"><strong>⚠️ ' + (isMl ? 'SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:' : 'SSLC Exam Trap / Memory Tip:') + '</strong> ' + (isMl ? 'അർദ്ധഗോളത്തിന്റെ ആകെ പ്രതലവിസ്തീർണ്ണം <strong>3πr²</strong> (2πr² + πr²)! പാർശ്വവൃത്തതലം മാത്രം = 2πr². പിരമിഡിൽ <strong>h</strong>, <strong>l</strong> (ചെരിവുയരം), <strong>e</strong> (ചരിവുഅരിക്) എന്നിവ പരസ്പരം മാറിപ്പോകരുത്!' : 'TSA of a solid Hemisphere is <strong>3πr²</strong> (curved 2πr² + flat base πr²)! Also, in a Square Pyramid, never confuse vertical height <strong>h</strong>, slant height <strong>l</strong>, and slant edge <strong>e</strong>!') + '</div>' +
      checks([
        [isMl ? 'വൃത്തസ്തൂപികയുടെ r = 3 cm, h = 4 cm ആയാൽ ചെരിവുയരം (l) എത്ര?' : 'Cone with r = 3 cm, h = 4 cm. Find slant height l.', isMl ? 'ഉത്തരം: 5 cm!' : 'Answer: 5 cm!', 'l = √(3² + 4²) = 5 cm.']
      ])) +
      sec(2, isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'പരീക്ഷയ്ക്ക് മുമ്പ് വേഗത്തിൽ ഓർമ്മിക്കാൻ!' : 'Save &amp; revise all solid formulas on one crisp poster!', revPoster);
  };

  /* ---- SSLC CH 13: STATISTICS / സ്ഥിതിവിവരക്കണക്ക് ---- */
  window.SSLC_DEEP_GUIDES['sslc-ch13'] = function (isMl) {
    var svg = '<div class="sr-svg-box"><svg viewBox="0 0 640 115" width="100%" role="img" aria-label="Sorting numbers to find median">' +
      '<rect x="60" y="28" width="60" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="90" y="54" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">12</text>' +
      '<rect x="145" y="28" width="60" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="175" y="54" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">18</text>' +
      '<rect x="230" y="20" width="76" height="54" rx="10" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/><text x="268" y="45" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">24</text><text x="268" y="64" text-anchor="middle" fill="#dcfce7" font-size="10" font-weight="800">MEDIAN</text>' +
      '<rect x="331" y="28" width="60" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="361" y="54" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">30</text>' +
      '<rect x="416" y="28" width="60" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="446" y="54" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">36</text>' +
      '<text x="320" y="102" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">' + (isMl ? 'ആദ്യം ചെറുതിൽ നിന്ന് വലുതിലേക്ക് അടുക്കുക! ഒത്ത നടുവിലുള്ളതാണ് മധ്യമം.' : 'ALWAYS sort ascending first! Middle value = Median.') + '</text>' +
    '</svg></div>';
    var revPoster = poster(
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ പാഠം 13 സ്ഥിതിവിവരക്കണക്ക്' : 'SSLC Revision Poster Chapter 13 Statistics',
      isMl ? 'SSLC റിവിഷൻ പോസ്റ്റർ — പാഠം 13: സ്ഥിതിവിവരക്കണക്ക്' : 'SSLC 1-Page Revision Poster — Ch 13: Statistics',
      [
        ['#eff6ff', '#2563eb', '#1e3a8a',
          isMl ? '1. മാധ്യം (ശരാശരി)' : '1. Mean (Average)',
          isMl ? 'x̄ = തുക ÷ എണ്ണം = Σx ÷ n' : 'Mean = Sum ÷ Count = Σx ÷ n',
          isMl ? 'ആവൃത്തി: x̄ = Σ(fx) ÷ Σf' : 'Grouped: x̄ = Σ(fx) ÷ Σf'],
        ['#f0fdf4', '#16a34a', '#166534',
          isMl ? '2. മധ്യമം (Raw Data)' : '2. Median (Raw Data)',
          isMl ? '1. ആദ്യം ചെറുതിൽ നിന്ന് വലുത്!' : '1. Sort ascending FIRST!',
          isMl ? 'ഒറ്റ: (n+1)/2 · ഇരട്ട: നടുവിലെ 2 ശരാശരി' : 'Odd: (n+1)/2th · Even: avg mid 2'],
        ['#fffbeb', '#d97706', '#92400e',
          isMl ? '3. വിഭാഗീകൃത മധ്യമം' : '3. Grouped Median',
          'M = l + ((n/2 − c) ÷ f) × w',
          isMl ? 'l = താഴ്ന്ന അതിർത്തി, w = വീതി' : 'l = lower limit, w = class width'],
        ['#f5f3ff', '#7c3aed', '#5b21b6',
          isMl ? '4. ബഹുലകവും റേഞ്ചും' : '4. Mode &amp; Range',
          isMl ? 'Mode = കൂടുതൽ ആവർത്തിക്കുന്നത്' : 'Mode = most frequent value',
          isMl ? 'Range = പരമാവധി − കുറഞ്ഞത്' : 'Range = Max − Min']
      ],
      isMl ? 'ടിപ്പ്: വിഭാഗീകൃത മാധ്യത്തിന് ആദ്യം മധ്യവില x = (L + U) ÷ 2 കാണുക!' : 'Grouped Mean Tip: Find midpoint x = (L + U) ÷ 2 of each class FIRST!'
    );
    return sec(1, isMl ? 'മധ്യമവും മാധ്യവും (Mean & Median)' : 'Mean & Median Made Effortless', isMl ? 'മാധ്യം (Mean) = തുക ÷ എണ്ണം | മധ്യമം (Median) = അടുക്കിവെച്ചാൽ നടുവിലുള്ള വില.' : 'Mean = Sum ÷ Count | Median = Exact middle sorted value.', svg +
      '<div class="sr-formula-banner">' + (isMl ? 'ഒറ്റ എണ്ണം n: (n+1)/2-ാം പദം | ഇരട്ട n: നടുവിലെ രണ്ടിന്റെ ശരാശരി' : 'Odd n: (n+1)/2th term | Even n: average of middle 2 terms') + '</div>' +
      '<div class="sr-callout is-red"><strong>⚠️ ' + (isMl ? 'SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:' : 'SSLC Exam Trap / Memory Tip:') + '</strong> ' + (isMl ? 'സംഖ്യകൾ ചെറുതിൽ നിന്ന് വലുതിലേക്ക് <strong>ക്രമീകരിക്കാതെ</strong> ഒരിക്കലും മധ്യമം കാണരുത്! വിഭാഗീകൃത മധ്യമത്തിൽ <code>c</code> എന്നത് മധ്യമവർഗ്ഗത്തിന് <strong>മുമ്പുള്ള</strong> വർഗ്ഗത്തിന്റെ സഞ്ചിത ആവൃത്തിയാണ് (മധ്യമവർഗ്ഗത്തിന്റേതല്ല!).' : 'NEVER find the median of <strong>unsorted</strong> numbers! In grouped median <code>l + ((n/2 − c) ÷ f) × w</code>, <code>c</code> is the cumulative frequency of the class <strong>BEFORE</strong> the median class (NOT the median class itself!).') + '</div>' +
      checks([
        [isMl ? '7, 3, 9, 5, 11 എന്നിവയുടെ മധ്യമം എത്ര?' : 'Find median of 7, 3, 9, 5, 11.', isMl ? 'ഉത്തരം: 7!' : 'Answer: 7!', 'Sort: 3, 5, 7, 9, 11 ⇒ middle = 7!']
      ])) +
      sec(2, isMl ? '1-പേജ് SSLC പരീക്ഷാ റിവിഷൻ പോസ്റ്റർ' : '1-Page SSLC Exam Revision Poster', isMl ? 'പരീക്ഷയ്ക്ക് മുമ്പ് വേഗത്തിൽ ഓർമ്മിക്കാൻ!' : 'Save &amp; review Mean, Median, Mode &amp; Range at a glance!', revPoster);
  };
})();
