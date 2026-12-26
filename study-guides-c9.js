/* DP MATH WORLD — Kerala SCERT Class 9 Full Zero-to-Hero Bilingual SVG Study Guides (c9-ch1..c9-ch15)
 * English Medium + authentic SCERT Kerala മലയാളം മീഡിയം terms.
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
  function svgBox(inner, label) {
    return '<div class="sr-svg-box"><svg viewBox="0 0 640 130" width="100%" role="img" aria-label="' + label + '">' + inner + '</svg></div>';
  }

  /* 1. Pairs of Equations */
  window.SSLC_DEEP_GUIDES['c9-ch1'] = function (isMl) {
    var svg = svgBox(
      '<rect x="35" y="24" width="220" height="80" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
      '<text x="145" y="56" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="800">x + y = 10</text>' +
      '<text x="145" y="82" text-anchor="middle" fill="#1e40af" font-size="15" font-weight="800">x − y = 4</text>' +
      '<line x1="255" y1="64" x2="310" y2="64" stroke="#16a34a" stroke-width="3"/><polygon points="310,58 322,64 310,70" fill="#16a34a"/>' +
      '<rect x="330" y="24" width="275" height="80" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>' +
      '<text x="467" y="54" text-anchor="middle" fill="#166534" font-size="13.5" font-weight="800">' + (isMl ? 'കൂട്ടിയാൽ: 2x = 14 ⇒ x = 7' : 'Add both: 2x = 14 ⇒ x = 7') + '</text>' +
      '<text x="467" y="82" text-anchor="middle" fill="#15803d" font-size="13" font-weight="800">y = 10 − 7 = 3  ✓</text>', 'Solving pair of equations');
    return sec(1, isMl ? 'സമവാക്യജോടികൾ (നീക്കംചെയ്യൽ രീതി)' : 'Pairs of Equations (Elimination Method)', isMl ? 'രണ്ട് ചരങ്ങളുള്ള രണ്ട് സമവാക്യങ്ങൾ ചേർത്ത് കൂട്ടിയോ കുറച്ചോ ഒരു ചരത്തെ നീക്കം ചെയ്ത് പരിഹരിക്കാം!' : 'Add or subtract two equations to eliminate one variable and solve instantly!', svg +
      checks([[isMl ? 'തുക 20 ഉം വ്യത്യാസം 6 ഉം ആയ രണ്ട് സംഖ്യകൾ?' : 'Two numbers with sum 20 and diff 6?', isMl ? 'ഉത്തരം: 13, 7!' : 'Answer: 13 and 7!', '2x = 26 ⇒ x = 13, y = 7.']]));
  };

  /* 2. New Numbers */
  window.SSLC_DEEP_GUIDES['c9-ch2'] = function (isMl) {
    var svg = svgBox(
      '<polygon points="150,108 265,108 265,24" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
      '<rect x="251" y="94" width="14" height="14" fill="none" stroke="#334155" stroke-width="1.6"/>' +
      '<text x="208" y="124" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">1</text>' +
      '<text x="276" y="70" fill="#15803d" font-size="12" font-weight="800">1</text>' +
      '<text x="190" y="60" fill="#dc2626" font-size="13.5" font-weight="900">√2 ≈ 1.414</text>' +
      '<rect x="330" y="20" width="285" height="90" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<text x="472" y="48" text-anchor="middle" fill="#854d0e" font-size="12.5" font-weight="800">' + (isMl ? 'അപരിമേയ സംഖ്യകൾ (Irrationals)' : 'Irrational Numbers') + '</text>' +
      '<text x="472" y="74" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">√2 = 1.414… · √3 = 1.732… · π = 3.141…</text>' +
      '<text x="472" y="96" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">' + (isMl ? 'ഭിന്നസംഖ്യാ രൂപത്തിൽ എഴുതാൻ കഴിയില്ല!' : 'Cannot be written as fraction p/q!') + '</text>', 'Square root of 2 diagonal');
    return sec(1, isMl ? 'പുതിയ സംഖ്യകൾ (√2, √3, π)' : 'New Numbers (Irrational Roots)', isMl ? '1 cm വശമുള്ള സമചതുരത്തിന്റെ വികർണ്ണം = <strong>√2 cm</strong>!' : 'The diagonal of a unit square is <strong>√2</strong> — a brand-new kind of number!', svg +
      checks([[isMl ? '√2 പരിമേയമാണോ അപരിമേയമാണോ?' : 'Is √2 rational or irrational?', isMl ? 'അപരിമേയം!' : 'Irrational!', 'Decimal never ends & never repeats.']]));
  };

  /* 3. Parallel Lines */
  window.SSLC_DEEP_GUIDES['c9-ch3'] = function (isMl) {
    var svg = svgBox(
      '<line x1="70" y1="24" x2="355" y2="24" stroke="#2563eb" stroke-width="2.5"/><line x1="70" y1="65" x2="355" y2="65" stroke="#2563eb" stroke-width="2.5"/><line x1="70" y1="106" x2="355" y2="106" stroke="#2563eb" stroke-width="2.5"/>' +
      '<line x1="125" y1="12" x2="170" y2="118" stroke="#dc2626" stroke-width="2.8"/><line x1="270" y1="12" x2="295" y2="118" stroke="#16a34a" stroke-width="2.8"/>' +
      '<text x="135" y="49" fill="#991b1b" font-size="12" font-weight="800">a</text><text x="151" y="90" fill="#991b1b" font-size="12" font-weight="800">b</text>' +
      '<text x="291" y="49" fill="#166534" font-size="12" font-weight="800">c</text><text x="302" y="90" fill="#166534" font-size="12" font-weight="800">d</text>' +
      '<rect x="395" y="20" width="215" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="502" y="55" text-anchor="middle" fill="#166534" font-size="15" font-weight="900">a : b = c : d</text>' +
      '<text x="502" y="84" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">' + (isMl ? 'ഒരേ അനുപാതത്തിൽ ഭാഗിക്കുന്നു!' : 'Same ratio on every transversal!') + '</text>', 'Parallel lines proportional division');
    return sec(1, isMl ? 'സമാന്തരവരകൾ (അനുപാത നിയമം)' : 'Parallel Lines & Proportional Division', isMl ? 'മൂന്നോ അതിലധികമോ സമാന്തരവരകൾ ഏത് കുറുകെവരയെയും ഒരേ അനുപാതത്തിൽ ഭാഗിക്കുന്നു.' : 'Three or more parallel lines divide any transversal in the exact same ratio!', svg +
      checks([[isMl ? 'a=3, b=6, c=4 ആയാൽ d എത്ര?' : 'If a=3, b=6, c=4, find d.', isMl ? 'ഉത്തരം: 8!' : 'Answer: 8!', '3/6 = 4/d ⇒ d = 8.']]));
  };

  /* 4. Multiplication Identities */
  window.SSLC_DEEP_GUIDES['c9-ch4'] = function (isMl) {
    var svg = svgBox(
      '<rect x="105" y="14" width="66" height="66" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="138" y="51" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="900">a²</text>' +
      '<rect x="171" y="14" width="38" height="66" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="190" y="51" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">ab</text>' +
      '<rect x="105" y="80" width="66" height="36" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="138" y="103" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">ab</text>' +
      '<rect x="171" y="80" width="38" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="190" y="103" text-anchor="middle" fill="#166534" font-size="12" font-weight="900">b²</text>' +
      '<rect x="275" y="18" width="335" height="94" rx="12" fill="#0f234c" stroke="#f59e0b" stroke-width="2"/>' +
      '<text x="442" y="48" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="800">(a+b)² = a² + 2ab + b²</text>' +
      '<text x="442" y="72" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">(a−b)² = a² − 2ab + b²</text>' +
      '<text x="442" y="96" text-anchor="middle" fill="#93c5fd" font-size="13" font-weight="800">a² − b² = (a+b)(a−b)</text>', 'Multiplication identity square proof');
    return sec(1, isMl ? 'ഗുണന സർവ്വസമതകൾ' : 'Multiplication Identities', isMl ? 'മനഃപാഠമാക്കേണ്ട 3 പ്രധാന ഗുണന സർവ്വസമതകൾ!' : 'Three master algebraic identities with square area proof!', svg +
      '<div class="sr-solved"><h5>✅ 102 × 98 = (100+2)(100−2)</h5><p><code>100² − 2² = 10000 − 4 = 9996</code> ✅</p></div>');
  };

  /* 5. Irrational Multiplication */
  window.SSLC_DEEP_GUIDES['c9-ch5'] = function (isMl) {
    var svg = svgBox(
      '<rect x="40" y="22" width="265" height="84" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="172" y="56" text-anchor="middle" fill="#1e3a8a" font-size="14.5" font-weight="900">√a × √b = √(ab)</text>' +
      '<text x="172" y="84" text-anchor="middle" fill="#1e40af" font-size="12">e.g. √2 × √8 = √16 = 4</text>' +
      '<rect x="335" y="22" width="265" height="84" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="467" y="56" text-anchor="middle" fill="#166534" font-size="14.5" font-weight="900">√a ÷ √b = √(a/b)</text>' +
      '<text x="467" y="84" text-anchor="middle" fill="#15803d" font-size="12">e.g. √18 ÷ √2 = √9 = 3</text>', 'Irrational multiplication rules');
    return sec(1, isMl ? 'അപരിമേയ ഗുണനങ്ങൾ' : 'Irrational Multiplication & Simplification', isMl ? 'വർഗ്ഗമൂലങ്ങൾ ഗുണിക്കാനും ഹരിക്കാനും ലളിതമാക്കാനും ഉള്ള നിയമങ്ങൾ:' : 'Combine, simplify & rationalize square roots effortlessly!', svg +
      checks([[isMl ? '√3 × √12 എത്ര?' : 'Simplify √3 × √12.', isMl ? 'ഉത്തരം: 6!' : 'Answer: 6!', '√(3×12) = √36 = 6.']]));
  };

  /* 6. Similar Triangles */
  window.SSLC_DEEP_GUIDES['c9-ch6'] = function (isMl) {
    var svg = svgBox(
      '<polygon points="60,108 165,108 112,32" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
      '<polygon points="220,114 395,114 307,14" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>' +
      '<text x="112" y="92" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">a, b, c</text>' +
      '<text x="307" y="88" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">ka, kb, kc</text>' +
      '<rect x="430" y="20" width="185" height="90" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="522" y="52" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">' + (isMl ? 'വശങ്ങളുടെ അനുപാതം = തുല്യം' : 'Equal Angles ⇒') + '</text>' +
      '<text x="522" y="78" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">a/ka = b/kb = c/kc</text>', 'Similar triangles scaled copy');
    return sec(1, isMl ? 'സദൃശത്രികോണങ്ങൾ' : 'Similar Triangles', isMl ? 'ഒരേ കോണുകളുള്ള രണ്ട് ത്രികോണങ്ങളുടെ എതിർവശങ്ങൾ ഒരേ അനുപാതത്തിലായിരിക്കും!' : 'If two triangles have equal angles, their corresponding sides are proportional!', svg +
      checks([[isMl ? 'വശങ്ങളുടെ അനുപാതം 1 : 3 ആയാൽ ചുറ്റളവ് അനുപാതം?' : 'Side ratio 1 : 3. Perimeter ratio?', isMl ? 'ഉത്തരം: 1 : 3!' : 'Answer: 1 : 3!', 'Area ratio = 1² : 3² = 1 : 9!']]));
  };

  /* 7. Negative Numbers */
  window.SSLC_DEEP_GUIDES['c9-ch7'] = function (isMl) {
    var svg = svgBox(
      '<line x1="45" y1="62" x2="595" y2="62" stroke="#0f172a" stroke-width="3"/>' +
      '<text x="150" y="28" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">← − (Left)</text>' +
      '<text x="490" y="28" text-anchor="middle" fill="#16a34a" font-size="12" font-weight="800">+ (Right) →</text>' +
      '<circle cx="150" cy="62" r="6" fill="#dc2626"/><text x="150" y="88" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">−3</text>' +
      '<circle cx="320" cy="62" r="7" fill="#0f172a"/><text x="320" y="88" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">0</text>' +
      '<circle cx="490" cy="62" r="6" fill="#16a34a"/><text x="490" y="88" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">+3</text>' +
      '<text x="320" y="114" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">(−)(−) = +  |  (+)(−) = −  |  a − (−b) = a + b</text>', 'Negative numbers number line');
    return sec(1, isMl ? 'നെഗറ്റീവ് സംഖ്യകൾ' : 'Negative Numbers & Sign Laws', isMl ? 'രണ്ട് നെഗറ്റീവ് സംഖ്യകളുടെ ഗുണനഫലം പോസിറ്റീവ് (+) ആണ്!' : 'Same signs give (+); opposite signs give (−)!', svg +
      checks([[isMl ? '(−5) × (−6) = ?' : '(−5) × (−6) = ?', '+30', 'Negative × Negative = Positive!']]));
  };

  /* 8. Circle Measures */
  window.SSLC_DEEP_GUIDES['c9-ch8'] = function (isMl) {
    var svg = svgBox(
      '<circle cx="180" cy="65" r="48" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<line x1="180" y1="65" x2="228" y2="65" stroke="#dc2626" stroke-width="2.6"/><text x="204" y="59" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">r</text>' +
      '<rect x="295" y="18" width="315" height="94" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<text x="452" y="52" text-anchor="middle" fill="#854d0e" font-size="14" font-weight="900">C = 2πr = πd</text>' +
      '<text x="452" y="84" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="900">Area = πr²</text>', 'Circle circumference and area');
    return sec(1, isMl ? 'വൃത്ത അളവുകൾ (ചുറ്റളവും വിസ്തീർണ്ണവും)' : 'Circle Measures (Circumference & Area)', isMl ? 'ആരം r ആയാൽ ചുറ്റളവ് = <strong>2πr</strong>, വിസ്തീർണ്ണം = <strong>πr²</strong>.' : 'Radius r ⇒ Perimeter = <strong>2πr</strong>, Area = <strong>πr²</strong> (π ≈ 22/7 or 3.14).', svg +
      checks([[isMl ? 'ആരം 7 cm ആയാൽ വിസ്തീർണ്ണം?' : 'Area of circle with radius 7 cm?', '154 cm²', '(22/7) × 7 × 7 = 154 cm².']]));
  };

  /* 9. Real Numbers */
  window.SSLC_DEEP_GUIDES['c9-ch9'] = function (isMl) {
    var svg = svgBox(
      '<rect x="20" y="26" width="180" height="76" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="110" y="58" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">Rational (ℚ)</text><text x="110" y="82" text-anchor="middle" fill="#1e40af" font-size="11">−3, 0, 2/5, 0.75</text>' +
      '<text x="220" y="70" text-anchor="middle" fill="#0f172a" font-size="18" font-weight="900">∪</text>' +
      '<rect x="242" y="26" width="180" height="76" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="332" y="58" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">Irrational</text><text x="332" y="82" text-anchor="middle" fill="#b91c1c" font-size="11">√2, √3, π</text>' +
      '<text x="444" y="70" text-anchor="middle" fill="#0f172a" font-size="18" font-weight="900">=</text>' +
      '<rect x="466" y="26" width="154" height="76" rx="12" fill="#0f234c" stroke="#f59e0b" stroke-width="2.2"/><text x="543" y="60" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">REAL (ℝ)</text><text x="543" y="82" text-anchor="middle" fill="#e2e8f0" font-size="10.5">|−5| = |+5| = 5</text>', 'Real numbers union');
    return sec(1, isMl ? 'യഥാർത്ഥ സംഖ്യകളും കേവലവിലയും' : 'Real Numbers & Absolute Value', isMl ? 'കേവലവില |x| = സംഖ്യാരേഖയിൽ 0-ൽ നിന്നുള്ള ദൂരം (എപ്പോഴും ≥ 0)!' : 'Absolute value |x| is the distance from 0 on the number line (never negative!).', svg +
      checks([[isMl ? '|−7| + |3| = ?' : '|−7| + |3| = ?', '10', '7 + 3 = 10.']]));
  };

  /* 10. Polynomials */
  window.SSLC_DEEP_GUIDES['c9-ch10'] = function (isMl) {
    var svg = svgBox(
      '<rect x="40" y="22" width="560" height="84" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="320" y="54" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="900">p(x) = 3x² − 5x + 2</text>' +
      '<text x="320" y="84" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">' + (isMl ? 'കൃതി (Degree) = 2 · പൂർണ്ണസംഖ്യാ കൃതികൾ മാത്രം (0, 1, 2, 3…)' : 'Degree = 2 · Whole-number powers ONLY (0, 1, 2, 3…)') + '</text>', 'Polynomial anatomy');
    return sec(1, isMl ? 'ബഹുപദങ്ങൾ (Polynomials)' : 'Polynomials — Terms, Degree & Value', isMl ? 'ഒരു ബഹുപദത്തിലെ ഏറ്റവും വലിയ കൃതിയാണ് അതിന്റെ <strong>കൃതി (Degree)</strong>.' : 'Evaluate p(a) by replacing every x with a!', svg +
      checks([[isMl ? 'p(x) = x² + 3x ആയാൽ p(2) എത്ര?' : 'If p(x) = x² + 3x, find p(2).', '10', '4 + 6 = 10.']]));
  };

  /* 11. Parts of Circles */
  window.SSLC_DEEP_GUIDES['c9-ch11'] = function (isMl) {
    var svg = svgBox(
      '<circle cx="185" cy="65" r="48" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<path d="M 185 65 L 226 40 A 48 48 0 0 1 226 90 Z" fill="rgba(245,158,11,0.4)" stroke="#d97706" stroke-width="2"/>' +
      '<text x="206" y="70" fill="#78350f" font-size="10.5" font-weight="800">θ</text>' +
      '<rect x="295" y="18" width="315" height="94" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="452" y="52" text-anchor="middle" fill="#166534" font-size="13.5" font-weight="900">Arc = (θ/360) × 2πr</text>' +
      '<text x="452" y="84" text-anchor="middle" fill="#15803d" font-size="13.5" font-weight="900">Sector = (θ/360) × πr²</text>', 'Circle arc and sector');
    return sec(1, isMl ? 'വൃത്തഭാഗങ്ങൾ (ചാപവും സെക്ടറും)' : 'Parts of Circles (Arc & Sector)', isMl ? 'കേന്ദ്രകോൺ θ ആയാൽ ചാപനീളവും സെക്ടർ വിസ്തീർണ്ണവും:' : 'Fraction of the full 360° circle!', svg +
      checks([[isMl ? '90° സെക്ടർ വൃത്തത്തിന്റെ എത്ര ഭാഗമാണ്?' : 'What fraction of a circle is a 90° sector?', isMl ? '¼ ഭാഗം!' : 'One-quarter (¼)!', '90 ÷ 360 = ¼.']]));
  };

  /* 12. Prisms */
  window.SSLC_DEEP_GUIDES['c9-ch12'] = function (isMl) {
    var svg = svgBox(
      '<rect x="90" y="34" width="88" height="62" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><rect x="116" y="16" width="88" height="62" fill="rgba(37,99,235,0.22)" stroke="#1e3a8a" stroke-width="1.8"/>' +
      '<rect x="280" y="18" width="330" height="92" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<text x="445" y="50" text-anchor="middle" fill="#854d0e" font-size="13" font-weight="900">' + (isMl ? 'വ്യാപ്തം = പാദവിസ്തീർണ്ണം × ഉയരം' : 'Volume = Base Area × Height') + '</text>' +
      '<text x="445" y="80" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">' + (isMl ? 'പാർശ്വതലം = പാദചുറ്റളവ് × ഉയരം' : 'LSA = Base Perimeter × Height') + '</text>', 'Prism volume and LSA');
    return sec(1, isMl ? 'പ്രിസങ്ങൾ (വ്യാപ്തവും പ്രതലവിസ്തീർണ്ണവും)' : 'Prisms — Volume & Lateral Surface Area', isMl ? 'ചതുരപ്രിസം, ത്രികോണപ്രിസം, സിലിണ്ടർ — എല്ലാത്തിനും ഒരൊറ്റ സൂത്രവാക്യം!' : 'One universal formula works for EVERY prism and cylinder!', svg);
  };

  /* 13. Polynomial Pictures */
  window.SSLC_DEEP_GUIDES['c9-ch13'] = function (isMl) {
    var svg = svgBox(
      '<line x1="60" y1="90" x2="580" y2="90" stroke="#64748b" stroke-width="2"/><line x1="320" y1="12" x2="320" y2="118" stroke="#64748b" stroke-width="2"/>' +
      '<path d="M 195 16 Q 320 155 445 16" fill="none" stroke="#2563eb" stroke-width="3.2"/>' +
      '<circle cx="253" cy="90" r="6" fill="#dc2626"/><circle cx="387" cy="90" r="6" fill="#dc2626"/>' +
      '<text x="320" y="114" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">' + (isMl ? 'ഗ്രാഫ് x-അക്ഷത്തെ മുറിക്കുന്നിടങ്ങൾ = പൂജ്യങ്ങൾ (Zeroes)!' : 'Where graph crosses x-axis = Zeroes!') + '</text>', 'Parabola polynomial graph');
    return sec(1, isMl ? 'ബഹുപദ ചിത്രങ്ങൾ (ഗ്രാഫുകൾ)' : 'Polynomial Pictures (Graphs)', isMl ? 'ഒരു രേഖീയ ബഹുപദം നേർരേഖയും രണ്ടാംകൃതി ബഹുപദം പരാബോളയും (U-രൂപം) നൽകുന്നു!' : 'Linear = straight line; Quadratic = U-shaped parabola!', svg);
  };

  /* 14. Proportion */
  window.SSLC_DEEP_GUIDES['c9-ch14'] = function (isMl) {
    var svg = svgBox(
      '<rect x="40" y="22" width="265" height="84" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="172" y="54" text-anchor="middle" fill="#166534" font-size="13" font-weight="800">' + (isMl ? 'നേർ അനുപാതം (y = kx)' : 'Direct: y = kx') + '</text>' +
      '<text x="172" y="80" text-anchor="middle" fill="#15803d" font-size="11.5">x₁/y₁ = x₂/y₂</text>' +
      '<rect x="335" y="22" width="265" height="84" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<text x="467" y="54" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">' + (isMl ? 'വിപരീത അനുപാതം (xy = k)' : 'Inverse: xy = k') + '</text>' +
      '<text x="467" y="80" text-anchor="middle" fill="#b45309" font-size="11.5">x₁y₁ = x₂y₂</text>', 'Direct vs Inverse proportion');
    return sec(1, isMl ? 'അനുപാതം (നേർ & വിപരീത)' : 'Direct & Inverse Proportion', isMl ? 'ഒന്ന് കൂടുമ്പോൾ മറ്റേതും കൂടിയാൽ നേർ അനുപാതം; കുറഞ്ഞാൽ വിപരീത അനുപാതം!' : 'Both rise together = Direct; one rises & other drops = Inverse!', svg);
  };

  /* 15. Statistics */
  window.SSLC_DEEP_GUIDES['c9-ch15'] = function (isMl) {
    var svg = svgBox(
      '<rect x="110" y="68" width="46" height="40" fill="#93c5fd"/><rect x="180" y="42" width="46" height="66" fill="#2563eb"/><rect x="250" y="22" width="46" height="86" fill="#16a34a"/><rect x="320" y="52" width="46" height="56" fill="#f59e0b"/><rect x="390" y="76" width="46" height="32" fill="#ef4444"/>' +
      '<line x1="80" y1="108" x2="470" y2="108" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="540" y="56" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">' + (isMl ? 'ശരാശരി =' : 'Mean =') + '</text>' +
      '<text x="540" y="76" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Σx ÷ n</text>', 'Statistics bar chart and mean');
    return sec(1, isMl ? 'സ്ഥിതിവിവരക്കണക്ക് (ശരാശരി)' : 'Statistics — Mean & Frequency Tables', isMl ? 'എല്ലാ വിലകളുടെയും തുകയെ ആകെ എണ്ണം കൊണ്ട് ഹരിച്ചാൽ ശരാശരി (Mean) ലഭിക്കും.' : 'Sum of all observations ÷ total count = Mean!', svg);
  };
})();
