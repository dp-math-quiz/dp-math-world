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
    return sec(1, isMl ? 'തൊടുവരകളുടെ പ്രധാന സിദ്ധാന്തങ്ങൾ' : 'Key Tangent Theorems (SSLC Favourite)', isMl ? 'വൃത്തത്തെ ഒരു ബിന്ദുവിൽ മാത്രം സ്പർശിക്കുന്ന വരയാണ് <strong>തൊടുവര (Tangent)</strong>.' : 'A tangent touches a circle at <strong>exactly one point</strong> and meets the radius at <strong>90°</strong>.', svg +
      '<div class="sr-formula-banner">r = Area ÷ s (Incircle!) &nbsp;|&nbsp; PA = PB &nbsp;|&nbsp; ∠AOB + ∠APB = 180°</div>' +
      '<div class="sr-solved"><h5>✅ ' + (isMl ? 'ഉദാഹരണം: OP = 13 cm, r = 5 cm ആയാൽ PA എത്ര?' : 'Example: OP = 13 cm, r = 5 cm. Find tangent PA.') + '</h5><p><code>PA = √(13² − 5²) = √144 = 12 cm</code> ✅</p></div>' +
      checks([
        [isMl ? 'PA ഉം PB ഉം തമ്മിലുള്ള കോൺ 70° ആയാൽ ∠AOB എത്ര?' : 'If angle between tangents PA & PB is 70°, find ∠AOB.', isMl ? 'ഉത്തരം: 110°!' : 'Answer: 110°!', '180° − 70° = 110°.'],
        [isMl ? 'ബാഹ്യബിന്ദുവിൽ നിന്ന് ഒരു വൃത്തത്തിന് എത്ര തൊടുവരകൾ വരയ്ക്കാം?' : 'How many tangents from an external point?', isMl ? 'ഉത്തരം: 2!' : 'Answer: 2!', 'And both have equal length!']
      ]));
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
    return sec(1, isMl ? 'ശിഷ്ടസിദ്ധാന്തവും ഘടകസിദ്ധാന്തവും' : 'Remainder & Factor Theorems', isMl ? 'ദീർഘഹരണം കൂടാതെ തന്നെ ശിഷ്ടവും ഘടകവും കണ്ടെത്താം!' : 'Find remainders and factors without long division!', svg +
      '<div class="sr-solved"><h5>✅ ' + (isMl ? 'p(x) = x² − 5x + 6 നെ (x − 1) കൊണ്ട് ഹരിച്ചാൽ ശിഷ്ടം?' : 'Remainder when x² − 5x + 6 is divided by (x − 1)?') + '</h5><p><code>p(1) = 1 − 5 + 6 = 2</code> ✅ | <code>p(2) = 4 − 10 + 6 = 0</code> ⇒ <strong>(x − 2)</strong> ' + (isMl ? 'ഘടകമാണ്!' : 'is a factor!') + '</p></div>' +
      checks([
        [isMl ? 'p(x) = x² − 9-ന്റെ ഘടകങ്ങൾ ഏവ?' : 'Factors of x² − 9?', isMl ? 'ഉത്തരം: (x − 3)(x + 3)!' : 'Answer: (x − 3)(x + 3)!', 'Identity a² − b².'],
        [isMl ? '(x + 2) ഘടകമാണെങ്കിൽ p(−2) എത്ര?' : 'If (x + 2) is a factor, what is p(−2)?', isMl ? 'ഉത്തരം: 0!' : 'Answer: 0!', 'Because x + 2 = 0 ⇒ x = −2.']
      ]));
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
    return sec(1, isMl ? 'ഞാണുകളുടെ ഗുണന നിയമം' : 'Intersecting Chords Product Rule', isMl ? 'ഒരു വൃത്തത്തിനുള്ളിൽ മുറിച്ചുകടക്കുന്ന രണ്ട് ഞാണുകളുടെ കഷ്ണങ്ങളുടെ ഗുണനഫലം തുല്യമായിരിക്കും!' : 'When two chords cross at P (inside or outside), the products of their segments are equal!', svg +
      '<div class="sr-solved"><h5>✅ PA = 4, PB = 9, PC = 6 ⇒ PD = ?</h5><p><code>4 × 9 = 6 × PD ⇒ PD = 36 ÷ 6 = 6 cm</code> ✅</p></div>' +
      checks([
        [isMl ? 'വ്യാസത്തിന്മേൽ PA = 4 cm, PB = 9 cm ആയാൽ ലംബം PC എത്ര?' : 'PA = 4 cm, PB = 9 cm on diameter, CD ⊥ AB. Find PC.', isMl ? 'ഉത്തരം: 6 cm!' : 'Answer: 6 cm!', 'PC = √(4 × 9) = √36 = 6 cm.']
      ]));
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
    return sec(1, isMl ? 'ചരിവ്, രേഖാസമവാക്യം, വൃത്തസമവാക്യം' : 'Slope, Line & Circle Equations', isMl ? 'രണ്ട് ബിന്ദുക്കളെ ബന്ധിപ്പിക്കുന്ന വരയുടെ ചരിവും വൃത്തത്തിന്റെ ബീജഗണിത രൂപവും:' : 'Connecting geometry directly to algebra!', svg +
      '<div class="sr-callout is-gold"><strong>' + (isMl ? 'സമാന്തരരേഖാ നിയമം:' : 'Parallel Lines Rule:') + '</strong> ' + (isMl ? 'സമാന്തര വരകൾക്ക് ഒരേ ചരിവ് (m₁ = m₂) ആയിരിക്കും! മൂന്ന് ബിന്ദുക്കൾ ഒരേ വരയിലാണെങ്കിൽ (collinear) ചരിവുകൾ തുല്യമായിരിക്കും.' : 'Equal slopes (m₁ = m₂) ⇒ parallel or collinear! Same centre (a, b) with radius r gives <code>(x−a)² + (y−b)² = r²</code>.') + '</div>' +
      checks([
        [isMl ? 'x² + y² = 25 എന്ന വൃത്തത്തിന്റെ കേന്ദ്രവും ആരവും?' : 'Centre and radius of x² + y² = 25?', isMl ? 'ഉത്തരം: (0, 0), r = 5!' : 'Answer: (0, 0), r = 5!', '√25 = 5.']
      ]));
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
    return sec(1, isMl ? 'ഘനരൂപങ്ങൾ — ചെരിവുയരവും വ്യാപ്തവും' : 'Solids — Slant Height, Surface Area & Volume', isMl ? 'പിരമിഡ്, വൃത്തസ്തൂപിക, ഗോളം, അർദ്ധഗോളം എന്നിവയുടെ പ്രധാന സൂത്രവാക്യങ്ങൾ:' : 'Master Square Pyramid, Cone, Sphere & Hemisphere in one clean sheet!', svg +
      '<div class="sr-callout is-red"><strong>⚠️ ' + (isMl ? 'പ്രധാന കെണി:' : 'Classic Trap:') + '</strong> ' + (isMl ? 'അർദ്ധഗോളത്തിന്റെ ആകെ പ്രതലവിസ്തീർണ്ണം <strong>3πr²</strong> (2πr² + πr²)! പാർശ്വവൃത്തതലം മാത്രം = 2πr².' : 'TSA of a solid Hemisphere is <strong>3πr²</strong> (curved 2πr² + flat base πr²)!') + '</div>' +
      checks([
        [isMl ? 'വൃത്തസ്തൂപികയുടെ r = 3 cm, h = 4 cm ആയാൽ ചെരിവുയരം (l) എത്ര?' : 'Cone with r = 3 cm, h = 4 cm. Find slant height l.', isMl ? 'ഉത്തരം: 5 cm!' : 'Answer: 5 cm!', 'l = √(3² + 4²) = 5 cm.']
      ]));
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
    return sec(1, isMl ? 'മധ്യമവും മാധ്യവും (Mean & Median)' : 'Mean & Median Made Effortless', isMl ? 'മാധ്യം (Mean) = തുക ÷ എണ്ണം | മധ്യമം (Median) = അടുക്കിവെച്ചാൽ നടുവിലുള്ള വില.' : 'Mean = Sum ÷ Count | Median = Exact middle sorted value.', svg +
      '<div class="sr-formula-banner">' + (isMl ? 'ഒറ്റ എണ്ണം n: (n+1)/2-ാം പദം | ഇരട്ട n: നടുവിലെ രണ്ടിന്റെ ശരാശരി' : 'Odd n: (n+1)/2th term | Even n: average of middle 2 terms') + '</div>' +
      checks([
        [isMl ? '7, 3, 9, 5, 11 എന്നിവയുടെ മധ്യമം എത്ര?' : 'Find median of 7, 3, 9, 5, 11.', isMl ? 'ഉത്തരം: 7!' : 'Answer: 7!', 'Sort: 3, 5, 7, 9, 11 ⇒ middle = 7!']
      ]));
  };
})();
