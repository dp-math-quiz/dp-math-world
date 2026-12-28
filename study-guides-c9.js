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
  function svgBox(inner, label, h) {
    var vh = h || 245;
    return '<div class="sr-svg-box"><svg viewBox="0 0 640 ' + vh + '" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="' + label + '">' +
      '<rect x="1" y="1" width="638" height="' + (vh - 2) + '" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      inner + '</svg></div>';
  }
  function tipBox(isMl, mistake, trick) {
    return '<div class="sr-callout is-red" style="margin:.75rem 0 0;"><strong>⚠️ ' + (isMl ? 'പരീക്ഷയിൽ ശ്രദ്ധിക്കേണ്ടത് / ഓർമ്മസൂത്രം:' : 'Common Exam Mistake &amp; Memory Trick:') + '</strong> ' + mistake + (trick ? '<br><strong style="color:#92400e;">💡 ' + (isMl ? 'ഓർമ്മസൂത്രം:' : 'Memory Trick:') + '</strong> ' + trick : '') + '</div>';
  }

  /* 1. Pairs of Equations */
  window.SSLC_DEEP_GUIDES['c9-ch1'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'സമവാക്യജോടികൾ: നീക്കംചെയ്യൽ രീതിയും ഗ്രാഫ് സംഗമവും' : 'Pairs of Equations: Elimination Method &amp; Intersection') + '</text>' +
      /* Left card: Elimination Steps */
      '<rect x="20" y="58" width="318" height="142" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<rect x="20" y="58" width="318" height="24" rx="10" fill="#dbeafe"/>' +
      '<text x="179" y="74" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">' + (isMl ? 'ഘട്ടം 1: രണ്ടു സമവാക്യങ്ങളും കൂട്ടുക' : 'Step 1: Add to Eliminate y') + '</text>' +
      '<text x="112" y="106" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="800">x + y = 10</text>' +
      '<text x="112" y="129" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="800">x − y =  4</text>' +
      '<line x1="60" y1="138" x2="164" y2="138" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="108" y1="95" x2="122" y2="133" stroke="#dc2626" stroke-width="2.2"/>' +
      '<text x="112" y="161" text-anchor="middle" fill="#166534" font-size="15" font-weight="900">2x = 14</text>' +
      '<text x="112" y="185" text-anchor="middle" fill="#15803d" font-size="13.5" font-weight="800">⇒ x = 7</text>' +
      '<line x1="184" y1="92" x2="184" y2="188" stroke="#e2e8f0" stroke-width="1.5"/>' +
      '<rect x="198" y="96" width="126" height="90" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="261" y="118" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">' + (isMl ? 'ഘട്ടം 2: y കാണുക' : 'Step 2: Find y') + '</text>' +
      '<text x="261" y="142" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="800">7 + y = 10</text>' +
      '<text x="261" y="168" text-anchor="middle" fill="#15803d" font-size="14" font-weight="900">y = 3  ✓</text>' +
      /* Right card: Intersection Graph */
      '<rect x="356" y="58" width="264" height="142" rx="11" fill="#ffffff" stroke="#86efac" stroke-width="1.8"/>' +
      '<rect x="356" y="58" width="264" height="24" rx="10" fill="#dcfce7"/>' +
      '<text x="488" y="74" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">' + (isMl ? 'രേഖകൾ മുറിക്കുന്ന ബിന്ദു = ഉത്തരം' : 'Lines Intersect at Solution') + '</text>' +
      '<line x1="386" y1="176" x2="594" y2="176" stroke="#475569" stroke-width="1.8"/>' +
      '<line x1="398" y1="90" x2="398" y2="188" stroke="#475569" stroke-width="1.8"/>' +
      '<line x1="406" y1="98" x2="546" y2="178" stroke="#2563eb" stroke-width="2.6"/>' +
      '<line x1="448" y1="178" x2="548" y2="108" stroke="#dc2626" stroke-width="2.6"/>' +
      '<circle cx="496" cy="149" r="5.5" fill="#16a34a" stroke="#0f172a" stroke-width="1.4"/>' +
      '<line x1="496" y1="149" x2="496" y2="176" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>' +
      '<line x1="398" y1="149" x2="496" y2="149" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>' +
      '<text x="530" y="148" fill="#0f172a" font-size="11.5" font-weight="900">(7, 3)</text>' +
      '<text x="422" y="102" fill="#1e3a8a" font-size="10.5" font-weight="800">x+y=10</text>' +
      '<text x="530" y="106" fill="#991b1b" font-size="10.5" font-weight="800">x−y=4</text>' +
      '<text x="496" y="191" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">7</text>' +
      '<text x="387" y="153" text-anchor="end" fill="#334155" font-size="10" font-weight="700">3</text>' +
      /* Bottom formula strip */
      '<rect x="20" y="210" width="600" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'തുക = S, വ്യത്യാസം = D  ⇒  വലിയ സംഖ്യ = (S + D) / 2   |   ചെറിയ സംഖ്യ = (S − D) / 2' : 'Shortcut (Sum = S, Diff = D):   Larger = (S + D) / 2   |   Smaller = (S − D) / 2') + '</text>',
      'Solving pair of equations by elimination and graph', 250);
    return sec(1, isMl ? 'സമവാക്യജോടികൾ (നീക്കംചെയ്യൽ രീതി)' : 'Pairs of Equations (Elimination Method)', isMl ? 'രണ്ട് ചരങ്ങളുള്ള രണ്ട് സമവാക്യങ്ങൾ ചേർത്ത് കൂട്ടിയോ കുറച്ചോ ഒരു ചരത്തെ നീക്കം ചെയ്ത് പരിഹരിക്കാം!' : 'Add or subtract two equations to eliminate one variable and solve instantly!', svg +
      checks([[isMl ? 'തുക 20 ഉം വ്യത്യാസം 6 ഉം ആയ രണ്ട് സംഖ്യകൾ?' : 'Two numbers with sum 20 and diff 6?', isMl ? 'ഉത്തരം: 13, 7!' : 'Answer: 13 and 7!', '2x = 26 ⇒ x = 13, y = 7.']]) +
      tipBox(isMl,
        isMl ? 'സമവാക്യങ്ങൾ കുറയ്ക്കുമ്പോൾ രണ്ടാമത്തെ സമവാക്യത്തിലെ <strong>എല്ലാ</strong> ചിഹ്നങ്ങളും മാറ്റാൻ മറക്കരുത്.' : 'When subtracting equations, flip the sign of <strong>EVERY</strong> term in the second equation — not just the first term!',
        isMl ? 'കിട്ടിയ (x, y) വിലകൾ ആദ്യത്തെ രണ്ടു സമവാക്യങ്ങളിലും ഇട്ട് ശരിയാണെന്ന് ഉറപ്പാക്കുക.' : 'Always plug (x, y) back into <strong>both</strong> original equations to verify in 5 seconds!'));
  };

  /* 2. New Numbers */
  window.SSLC_DEEP_GUIDES['c9-ch2'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'പുതിയ സംഖ്യകൾ: √2, √3, π സംഖ്യാരേഖയിൽ' : 'New Numbers: Geometry of √2, √3 &amp; Irrational Roots') + '</text>' +
      /* Left: Right Triangle Spiral */
      '<rect x="20" y="58" width="265" height="142" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<polygon points="62,172 178,172 178,94" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>' +
      '<polygon points="62,172 178,94 232,126" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<rect x="165" y="159" width="13" height="13" fill="none" stroke="#0f172a" stroke-width="1.4"/>' +
      '<text x="120" y="190" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="900">1</text>' +
      '<text x="190" y="138" fill="#166534" font-size="12" font-weight="900">1</text>' +
      '<text x="108" y="122" fill="#dc2626" font-size="13" font-weight="900">√2</text>' +
      '<text x="218" y="102" fill="#92400e" font-size="11.5" font-weight="800">1</text>' +
      '<text x="164" y="160" fill="#92400e" font-size="12" font-weight="900">√3</text>' +
      '<text x="152" y="79" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">' + (isMl ? 'പൈതഗോറസ് നിർമ്മാണം: 1² + 1² = (√2)²' : '1² + 1² = 2 ⇒ √2   |   (√2)² + 1² = 3 ⇒ √3') + '</text>' +
      /* Right: Compare Rational vs Irrational + Number line */
      '<rect x="303" y="58" width="317" height="72" rx="11" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>' +
      '<text x="461" y="79" text-anchor="middle" fill="#854d0e" font-size="12.5" font-weight="800">' + (isMl ? 'അപരിമേയ സംഖ്യകൾ (Irrationals)' : 'Irrational Numbers (Non-terminating, Non-repeating)') + '</text>' +
      '<text x="461" y="103" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">√2 ≈ 1.414…  ·  √3 ≈ 1.732…  ·  π ≈ 3.141…</text>' +
      '<text x="461" y="121" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">' + (isMl ? 'p/q ഭിന്നസംഖ്യാ രൂപത്തിൽ എഴുതാൻ കഴിയില്ല!' : 'Cannot be written as a fraction p/q (q ≠ 0)') + '</text>' +
      /* Number Line box */
      '<rect x="303" y="138" width="317" height="62" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>' +
      '<line x1="326" y1="168" x2="598" y2="168" stroke="#0f172a" stroke-width="2.2"/>' +
      '<circle cx="340" cy="168" r="4" fill="#334155"/><text x="340" y="186" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">1</text>' +
      '<circle cx="386" cy="168" r="5.5" fill="#dc2626"/><text x="386" y="156" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="900">√2</text>' +
      '<circle cx="422" cy="168" r="5.5" fill="#d97706"/><text x="422" y="186" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="900">√3</text>' +
      '<circle cx="452" cy="168" r="4" fill="#334155"/><text x="452" y="156" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">2</text>' +
      '<circle cx="536" cy="168" r="4" fill="#334155"/><text x="536" y="186" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">3</text>' +
      '<circle cx="556" cy="168" r="5.5" fill="#2563eb"/><text x="556" y="156" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="900">π</text>' +
      /* Bottom formula strip */
      '<rect x="20" y="210" width="600" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'സമചതുര വികർണ്ണം = a√2   |   സമഭുജത്രികോണ ഉയരം = (√3 / 2)a   |   വിസ്തീർണ്ണം = (√3 / 4)a²' : 'Square Diagonal = a√2   |   Equilateral △ Height = (√3 / 2)a   |   Area = (√3 / 4)a²') + '</text>',
      'Square root of 2 and 3 construction and number line', 250);
    return sec(1, isMl ? 'പുതിയ സംഖ്യകൾ (√2, √3, π)' : 'New Numbers (Irrational Roots)', isMl ? '1 cm വശമുള്ള സമചതുരത്തിന്റെ വികർണ്ണം = <strong>√2 cm</strong>!' : 'The diagonal of a unit square is <strong>√2</strong> — a brand-new kind of number!', svg +
      checks([[isMl ? '√2 പരിമേയമാണോ അപരിമേയമാണോ?' : 'Is √2 rational or irrational?', isMl ? 'അപരിമേയം!' : 'Irrational!', 'Decimal never ends & never repeats.']]) +
      tipBox(isMl,
        isMl ? '√4 = 2, √9 = 3 എന്നിവ <strong>പരിമേയ</strong> സംഖ്യകളാണ്! എല്ലാ വർഗ്ഗമൂലങ്ങളും അപരിമേയമല്ല. കൂടാതെ 22/7 എന്നത് π-യുടെ ഏകദേശവില മാത്രമാണ്.' : 'Not every square root is irrational! <code>√4 = 2</code> and <code>√9 = 3</code> are <strong>rational</strong>. Also, <code>22/7</code> is only an approximation of <code>π</code>.',
        isMl ? 'പൂർണ്ണവർഗ്ഗമല്ലാത്ത സംഖ്യകളുടെ വർഗ്ഗമൂലങ്ങൾ (√2, √3, √5…) മാത്രമാണ് അപരിമേയം.' : 'Only roots of <strong>non-perfect squares</strong> (√2, √3, √5…) are irrational!'));
  };

  /* 3. Parallel Lines */
  window.SSLC_DEEP_GUIDES['c9-ch3'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'സമാന്തരവരകൾ: അനുപാത വിഭജന നിയമം' : 'Parallel Lines: Proportional Division &amp; Triangle Law') + '</text>' +
      /* Left: 3 parallel lines + 2 transversals */
      '<rect x="20" y="58" width="320" height="142" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<line x1="40" y1="84" x2="320" y2="84" stroke="#2563eb" stroke-width="2.4"/><polygon points="295,79 306,84 295,89" fill="#2563eb"/>' +
      '<line x1="40" y1="126" x2="320" y2="126" stroke="#2563eb" stroke-width="2.4"/><polygon points="295,121 306,126 295,131" fill="#2563eb"/>' +
      '<line x1="40" y1="176" x2="320" y2="176" stroke="#2563eb" stroke-width="2.4"/><polygon points="295,171 306,176 295,181" fill="#2563eb"/>' +
      '<line x1="88" y1="70" x2="138" y2="190" stroke="#dc2626" stroke-width="2.8"/>' +
      '<line x1="230" y1="70" x2="258" y2="190" stroke="#16a34a" stroke-width="2.8"/>' +
      '<text x="86" y="109" fill="#991b1b" font-size="13.5" font-weight="900">a</text>' +
      '<text x="108" y="156" fill="#991b1b" font-size="13.5" font-weight="900">b</text>' +
      '<text x="252" y="109" fill="#166534" font-size="13.5" font-weight="900">c</text>' +
      '<text x="264" y="156" fill="#166534" font-size="13.5" font-weight="900">d</text>' +
      '<text x="180" y="75" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">l₁ ∥ l₂ ∥ l₃</text>' +
      /* Right: Triangle parallel line + Formula box */
      '<rect x="356" y="58" width="264" height="142" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<polygon points="434,76 378,162 490,162" fill="#ffffff" stroke="#15803d" stroke-width="2.2"/>' +
      '<line x1="408" y1="116" x2="460" y2="116" stroke="#dc2626" stroke-width="2.2"/>' +
      '<text x="434" y="72" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">A</text>' +
      '<text x="372" y="168" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">B</text>' +
      '<text x="496" y="168" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">C</text>' +
      '<text x="396" y="118" text-anchor="end" fill="#dc2626" font-size="10.5" font-weight="800">D</text>' +
      '<text x="470" y="118" fill="#dc2626" font-size="10.5" font-weight="800">E</text>' +
      '<text x="434" y="182" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">DE ∥ BC</text>' +
      '<text x="554" y="102" text-anchor="middle" fill="#166534" font-size="13.5" font-weight="900">a / b = c / d</text>' +
      '<text x="554" y="128" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">AD/DB = AE/EC</text>' +
      '<text x="554" y="156" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">' + (isMl ? 'a = b ⇒ c = d' : 'Equal gap ⇒') + '</text>' +
      '<text x="554" y="172" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">' + (isMl ? '(മധ്യബിന്ദു നിയമം)' : 'equal intercepts!') + '</text>' +
      /* Bottom formula strip */
      '<rect x="20" y="210" width="600" height="28" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'a : b = c : d   |   a : (a+b) = c : (c+d)   |   മധ്യബിന്ദുക്കൾ യോജിപ്പിക്കുന്ന വര മൂന്നാം വശത്തിന് സമാന്തരവും പകുതിയുമാണ്!' : 'Also valid: a / (a+b) = c / (c+d)   |   Midpoint Theorem: DE = ½ BC when D, E are midpoints') + '</text>',
      'Parallel lines proportional division and triangle intercept theorem', 250);
    return sec(1, isMl ? 'സമാന്തരവരകൾ (അനുപാത നിയമം)' : 'Parallel Lines & Proportional Division', isMl ? 'മൂന്നോ അതിലധികമോ സമാന്തരവരകൾ ഏത് കുറുകെവരയെയും ഒരേ അനുപാതത്തിൽ ഭാഗിക്കുന്നു.' : 'Three or more parallel lines divide any transversal in the exact same ratio!', svg +
      checks([[isMl ? 'a=3, b=6, c=4 ആയാൽ d എത്ര?' : 'If a=3, b=6, c=4, find d.', isMl ? 'ഉത്തരം: 8!' : 'Answer: 8!', '3/6 = 4/d ⇒ d = 8.']]) +
      tipBox(isMl,
        isMl ? 'എപ്പോഴും സമാന്തരവരകൾക്കിടയിലെ <strong>ഒരേ സ്ഥാനത്തുള്ള</strong> കഷണങ്ങൾ തമ്മിൽ താരതമ്യം ചെയ്യുക (മുകൾ/താഴെ = മുകൾ/താഴെ).' : 'Always match segments in the <strong>same position</strong> between the parallel lines (<code>top / bottom = top / bottom</code>) — never cross-match <code>a / d</code>!',
        isMl ? 'a : b = 3 : 6 (ഇരട്ടി) ആയാൽ c : d യും ഇരട്ടിയായിരിക്കും (4 → 8)!' : 'Spot the multiplier! If <code>b</code> is double <code>a</code>, then <code>d</code> is instantly double <code>c</code>!'));
  };

  /* 4. Multiplication Identities */
  window.SSLC_DEEP_GUIDES['c9-ch4'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'ഗുണന സർവ്വസമതകൾ: വിസ്തീർണ്ണ തെളിവ്' : 'Multiplication Identities: Visual Area Proof') + '</text>' +
      /* Left: (a+b)^2 geometric proof */
      '<rect x="20" y="58" width="218" height="146" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<text x="129" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">(a + b)² Area Split</text>' +
      '<rect x="64" y="92" width="76" height="62" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="102" y="128" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="900">a²</text>' +
      '<rect x="140" y="92" width="46" height="62" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="163" y="128" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">ab</text>' +
      '<rect x="64" y="154" width="76" height="38" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="102" y="178" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">ab</text>' +
      '<rect x="140" y="154" width="46" height="38" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="163" y="178" text-anchor="middle" fill="#166534" font-size="13" font-weight="900">b²</text>' +
      '<text x="102" y="88" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">a</text><text x="163" y="88" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">b</text>' +
      '<text x="53" y="126" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">a</text><text x="53" y="176" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">b</text>' +
      /* Right: Master Formula Navy Board */
      '<rect x="256" y="58" width="364" height="146" rx="11" fill="#0f234c" stroke="#f59e0b" stroke-width="2.2"/>' +
      '<text x="438" y="86" text-anchor="middle" fill="#fde68a" font-size="14.5" font-weight="900">(a + b)²  =  a² + 2ab + b²</text>' +
      '<line x1="286" y1="98" x2="590" y2="98" stroke="#334155" stroke-width="1.2"/>' +
      '<text x="438" y="122" text-anchor="middle" fill="#ffffff" font-size="14.5" font-weight="800">(a − b)²  =  a² − 2ab + b²</text>' +
      '<line x1="286" y1="134" x2="590" y2="134" stroke="#334155" stroke-width="1.2"/>' +
      '<text x="438" y="158" text-anchor="middle" fill="#93c5fd" font-size="14.5" font-weight="900">a² − b²  =  (a + b)(a − b)</text>' +
      '<line x1="286" y1="170" x2="590" y2="170" stroke="#334155" stroke-width="1.2"/>' +
      '<text x="438" y="192" text-anchor="middle" fill="#86efac" font-size="12.5" font-weight="800">(x + a)(x + b)  =  x² + (a+b)x + ab</text>' +
      /* Bottom quick example strip */
      '<rect x="20" y="213" width="600" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="320" y="232" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'എളുപ്പവഴി: 102² = (100+2)² = 10000 + 400 + 4 = 10404   |   51² − 49² = (51+49)(51−49) = 200' : 'Mental Maths: 102² = (100+2)² = 10000 + 400 + 4 = 10404   |   51² − 49² = (100)(2) = 200') + '</text>',
      'Multiplication identity geometric square proof and formulas', 252);
    return sec(1, isMl ? 'ഗുണന സർവ്വസമതകൾ' : 'Multiplication Identities', isMl ? 'മനഃപാഠമാക്കേണ്ട 3 പ്രധാന ഗുണന സർവ്വസമതകൾ!' : 'Three master algebraic identities with square area proof!', svg +
      '<div class="sr-solved"><h5>✅ 102 × 98 = (100+2)(100−2)</h5><p><code>100² − 2² = 10000 − 4 = 9996</code> ✅</p></div>' +
      tipBox(isMl,
        isMl ? '(a + b)² ≠ a² + b²! നടുവിലെ <strong>2ab</strong> എപ്പോഴും മറക്കാതെ എഴുതുക. (a − b)²-ന്റെ അവസാനം <strong>+b²</strong> ആണ് (−b² അല്ല).' : '<code>(a + b)²</code> is <strong>NOT</strong> <code>a² + b²</code> — never drop the middle <code>2ab</code> term! And <code>(a − b)²</code> ends with <strong><code>+b²</code></strong>, not <code>−b²</code>.',
        isMl ? 'രണ്ട് ചതുരങ്ങളുടെ വ്യത്യാസം കാണുമ്പോൾ എപ്പോഴും (തുക) × (വ്യത്യാസം) ഉപയോഗിക്കുക!' : 'For <code>a² − b²</code>, just multiply <strong>(Sum) × (Difference)</strong>!'));
  };

  /* 5. Irrational Multiplication */
  window.SSLC_DEEP_GUIDES['c9-ch5'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'അപരിമേയ ഗുണനം, ഹരണം &amp; ലളിതവൽക്കരണം' : 'Irrational Multiplication, Division &amp; Rationalizing') + '</text>' +
      /* 4 Cards Grid */
      '<rect x="20" y="58" width="290" height="68" rx="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="165" y="84" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="900">√a × √b = √(ab)</text>' +
      '<text x="165" y="110" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">e.g. √2 × √8 = √16 = 4</text>' +
      '<rect x="330" y="58" width="290" height="68" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="475" y="84" text-anchor="middle" fill="#166534" font-size="15" font-weight="900">√a ÷ √b = √(a / b)</text>' +
      '<text x="475" y="110" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">e.g. √18 ÷ √2 = √9 = 3</text>' +
      '<rect x="20" y="136" width="290" height="68" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
      '<text x="165" y="160" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">' + (isMl ? 'ലളിതമാക്കൽ (Simplify)' : 'Simplify Surds (Pull out pairs!)') + '</text>' +
      '<text x="165" y="187" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">√50 = √(25×2) = 5√2</text>' +
      '<rect x="330" y="136" width="290" height="68" rx="11" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.8"/>' +
      '<text x="475" y="160" text-anchor="middle" fill="#5b21b6" font-size="12.5" font-weight="800">' + (isMl ? 'ഛേദം പരിമേയമാക്കൽ (Rationalize)' : 'Rationalize Denominator') + '</text>' +
      '<text x="475" y="187" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">1/√2 = (1×√2)/(√2×√2) = √2/2</text>' +
      /* Bottom Like-Surd Strip */
      '<rect x="20" y="213" width="600" height="28" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
      '<text x="320" y="232" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">✅ 3√2 + 5√2 = 8√2   |   (√a)² = a   |   ❌ √2 + √3 ≠ √5</text>',
      'Irrational multiplication, division, simplifying and rationalizing rules', 252);
    return sec(1, isMl ? 'അപരിമേയ ഗുണനങ്ങൾ' : 'Irrational Multiplication & Simplification', isMl ? 'വർഗ്ഗമൂലങ്ങൾ ഗുണിക്കാനും ഹരിക്കാനും ലളിതമാക്കാനും ഉള്ള നിയമങ്ങൾ:' : 'Combine, simplify & rationalize square roots effortlessly!', svg +
      checks([[isMl ? '√3 × √12 എത്ര?' : 'Simplify √3 × √12.', isMl ? 'ഉത്തരം: 6!' : 'Answer: 6!', '√(3×12) = √36 = 6.']]) +
      tipBox(isMl,
        isMl ? '√2 × √3 = √6 ശരിയാണ്, പക്ഷേ <strong>√2 + √3 ≠ √5</strong>! ഒരേ വർഗ്ഗമൂലമുള്ള പദങ്ങൾ മാത്രമേ കൂട്ടാനാവൂ.' : 'You CAN multiply inside roots (<code>√2 × √3 = √6</code>), but <strong>NEVER</strong> add inside roots (<code>√2 + √3 ≠ √5</code>)!',
        isMl ? 'ഛേദത്തിൽ √a കണ്ടാൽ മുകളിലും താഴെയും √a കൊണ്ട് ഗുണിക്കുക.' : 'Think of <code>√2</code> like <code>x</code>: <code>3x + 5x = 8x</code>, so <code>3√2 + 5√2 = 8√2</code>!'));
  };

  /* 6. Similar Triangles */
  window.SSLC_DEEP_GUIDES['c9-ch6'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'സദൃശത്രികോണങ്ങൾ: തുല്യകോണും അനുപാതവശങ്ങളും' : 'Similar Triangles: Equal Angles ⇒ Proportional Sides') + '</text>' +
      /* Left: two scaled triangles with colored angle arcs */
      '<rect x="20" y="58" width="380" height="142" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<polygon points="48,176 148,176 98,104" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
      '<circle cx="62" cy="171" r="4" fill="#dc2626"/><circle cx="134" cy="171" r="4" fill="#16a34a"/><circle cx="98" cy="119" r="4" fill="#d97706"/>' +
      '<text x="98" y="191" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">a</text>' +
      '<text x="64" y="138" text-anchor="end" fill="#1e3a8a" font-size="11.5" font-weight="800">b</text>' +
      '<text x="132" y="138" fill="#1e3a8a" font-size="11.5" font-weight="800">c</text>' +
      '<text x="176" y="144" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">× k →</text>' +
      '<polygon points="206,184 378,184 292,70" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>' +
      '<circle cx="222" cy="178" r="5" fill="#dc2626"/><circle cx="362" cy="178" r="5" fill="#16a34a"/><circle cx="292" cy="88" r="5" fill="#d97706"/>' +
      '<text x="292" y="196" text-anchor="middle" fill="#92400e" font-size="12" font-weight="900">ka</text>' +
      '<text x="242" y="124" text-anchor="end" fill="#92400e" font-size="12" font-weight="900">kb</text>' +
      '<text x="342" y="124" fill="#92400e" font-size="12" font-weight="900">kc</text>' +
      /* Right: Ratio Card */
      '<rect x="416" y="58" width="204" height="142" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="518" y="82" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="900">' + (isMl ? 'പ്രധാന അനുപാതങ്ങൾ' : 'Key Ratios (scale k)') + '</text>' +
      '<text x="518" y="108" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'വശങ്ങൾ:' : 'Sides:') + '  1 : k</text>' +
      '<text x="518" y="132" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'ചുറ്റളവ്:' : 'Perimeter:') + '  1 : k</text>' +
      '<rect x="434" y="148" width="168" height="36" rx="8" fill="#0f234c"/>' +
      '<text x="518" y="171" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="900">' + (isMl ? 'വിസ്തീർണ്ണം:' : 'Area:') + '  1 : k²</text>' +
      /* Bottom formula strip */
      '<rect x="20" y="210" width="600" height="28" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">△ABC ~ △PQR  ⇒  ∠A=∠P, ∠B=∠Q, ∠C=∠R   &amp;   AB/PQ = BC/QR = AC/PR = 1/k</text>',
      'Similar triangles angle matching and side/area ratios', 250);
    return sec(1, isMl ? 'സദൃശത്രികോണങ്ങൾ' : 'Similar Triangles', isMl ? 'ഒരേ കോണുകളുള്ള രണ്ട് ത്രികോണങ്ങളുടെ എതിർവശങ്ങൾ ഒരേ അനുപാതത്തിലായിരിക്കും!' : 'If two triangles have equal angles, their corresponding sides are proportional!', svg +
      checks([[isMl ? 'വശങ്ങളുടെ അനുപാതം 1 : 3 ആയാൽ ചുറ്റളവ് അനുപാതം?' : 'Side ratio 1 : 3. Perimeter ratio?', isMl ? 'ഉത്തരം: 1 : 3!' : 'Answer: 1 : 3!', 'Area ratio = 1² : 3² = 1 : 9!']]) +
      tipBox(isMl,
        isMl ? 'വശങ്ങൾ ഇടതും വലതും നോക്കി യോജിപ്പിക്കരുത് — <strong>തുല്യ കോണുകൾക്ക് എതിരെയുള്ള</strong> വശങ്ങളാണ് അനുപാതത്തിൽ!' : 'Do NOT match sides by left/right position! Always match sides <strong>opposite EQUAL angles</strong>. And Area scales by <strong><code>k²</code></strong>, not <code>k</code>!',
        isMl ? 'ഒരേ നിറമുള്ള ബിന്ദുക്കൾ (കോണുകൾ) നോക്കി എതിർവശം തിരഞ്ഞെടുക്കുക.' : 'Sides &amp; Perimeter = <code>k</code> (1D); Area = <code>k²</code> (2D)!'));
  };

  /* 7. Negative Numbers */
  window.SSLC_DEEP_GUIDES['c9-ch7'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'നെഗറ്റീവ് സംഖ്യകൾ: സംഖ്യാരേഖയും ചിഹ്ന നിയമങ്ങളും' : 'Negative Numbers: Number Line &amp; Sign Rules') + '</text>' +
      /* Top: Number line with jump arrows */
      '<rect x="20" y="58" width="600" height="82" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>' +
      '<text x="115" y="76" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="800">' + (isMl ? '← കുറയുന്നു (−)' : '← Smaller (Left)') + '</text>' +
      '<text x="525" y="76" text-anchor="middle" fill="#16a34a" font-size="11.5" font-weight="800">' + (isMl ? 'കൂടുന്നു (+) →' : 'Larger (Right) →') + '</text>' +
      '<path d="M 220 104 Q 345 64 470 104" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3"/>' +
      '<text x="345" y="81" text-anchor="middle" fill="#166534" font-size="11" font-weight="900">−2 + 5 = +3</text>' +
      '<line x1="56" y1="108" x2="584" y2="108" stroke="#0f172a" stroke-width="2.6"/>' +
      '<circle cx="70" cy="108" r="4" fill="#dc2626"/><text x="70" y="128" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">−5</text>' +
      '<circle cx="120" cy="108" r="4" fill="#dc2626"/><text x="120" y="128" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">−4</text>' +
      '<circle cx="170" cy="108" r="4" fill="#dc2626"/><text x="170" y="128" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">−3</text>' +
      '<circle cx="220" cy="108" r="5" fill="#dc2626"/><text x="220" y="128" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="900">−2</text>' +
      '<circle cx="270" cy="108" r="4" fill="#dc2626"/><text x="270" y="128" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">−1</text>' +
      '<circle cx="320" cy="108" r="6" fill="#0f172a"/><text x="320" y="129" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="900">0</text>' +
      '<circle cx="370" cy="108" r="4" fill="#16a34a"/><text x="370" y="128" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">+1</text>' +
      '<circle cx="420" cy="108" r="4" fill="#16a34a"/><text x="420" y="128" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">+2</text>' +
      '<circle cx="470" cy="108" r="5" fill="#16a34a"/><text x="470" y="128" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="900">+3</text>' +
      '<circle cx="520" cy="108" r="4" fill="#16a34a"/><text x="520" y="128" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">+4</text>' +
      '<circle cx="570" cy="108" r="4" fill="#16a34a"/><text x="570" y="128" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">+5</text>' +
      /* Bottom 2×2 Sign Rules + Subtraction */
      '<rect x="20" y="150" width="142" height="52" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' +
      '<text x="91" y="181" text-anchor="middle" fill="#166534" font-size="14" font-weight="900">(+) × (+) = +</text>' +
      '<rect x="172" y="150" width="142" height="52" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' +
      '<text x="243" y="181" text-anchor="middle" fill="#166534" font-size="14" font-weight="900">(−) × (−) = +</text>' +
      '<rect x="324" y="150" width="142" height="52" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>' +
      '<text x="395" y="181" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="900">(+) × (−) = −</text>' +
      '<rect x="476" y="150" width="144" height="52" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>' +
      '<text x="548" y="181" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="900">(−) × (+) = −</text>' +
      '<rect x="20" y="211" width="600" height="27" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">a − (−b) = a + b   |   −(a + b) = −a − b   |   −a &lt; −b  when  a &gt; b  (e.g. −5 &lt; −2)</text>',
      'Negative numbers number line and multiplication sign laws', 248);
    return sec(1, isMl ? 'നെഗറ്റീവ് സംഖ്യകൾ' : 'Negative Numbers & Sign Laws', isMl ? 'രണ്ട് നെഗറ്റീവ് സംഖ്യകളുടെ ഗുണനഫലം പോസിറ്റീവ് (+) ആണ്!' : 'Same signs give (+); opposite signs give (−)!', svg +
      checks([[isMl ? '(−5) × (−6) = ?' : '(−5) × (−6) = ?', '+30', 'Negative × Negative = Positive!']]) +
      tipBox(isMl,
        isMl ? '<strong>−3² = −9</strong> ആണ്, പക്ഷേ <strong>(−3)² = +9</strong> ആണ്! ബ്രാക്കറ്റ് പ്രത്യേകം ശ്രദ്ധിക്കുക. −5 എന്നത് −2-നേക്കാൾ ചെറുതാണ്.' : 'Watch the brackets! <code>−3² = −9</code> (square first, then minus), while <code>(−3)² = +9</code>! Also <code>−5 &lt; −2</code>.',
        isMl ? 'ഒരേ ചിഹ്നം = (+), വ്യത്യസ്ത ചിഹ്നം = (−)!' : '<strong>S</strong>ame signs = <strong>P</strong>lus; <strong>D</strong>ifferent signs = <strong>M</strong>inus (multiply &amp; divide)!'));
  };

  /* 8. Circle Measures */
  window.SSLC_DEEP_GUIDES['c9-ch8'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'വൃത്ത അളവുകൾ: ചുറ്റളവും വിസ്തീർണ്ണവും' : 'Circle Measures: Circumference, Area &amp; Semicircle') + '</text>' +
      /* Left: Annotated Circle */
      '<rect x="20" y="58" width="260" height="142" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<circle cx="150" cy="129" r="56" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3"/>' +
      '<circle cx="150" cy="129" r="4" fill="#0f172a"/><text x="140" y="123" fill="#0f172a" font-size="11" font-weight="900">O</text>' +
      '<line x1="150" y1="129" x2="206" y2="129" stroke="#dc2626" stroke-width="2.6"/>' +
      '<text x="178" y="123" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="900">r</text>' +
      '<line x1="94" y1="129" x2="150" y2="129" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4,3"/>' +
      '<text x="122" y="143" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="800">d = 2r</text>' +
      '<text x="150" y="160" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Area = πr²</text>' +
      '<text x="150" y="69" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">Rim = C = 2πr</text>' +
      /* Right: Formulas + Semicircle */
      '<rect x="298" y="58" width="322" height="142" rx="11" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>' +
      '<text x="459" y="88" text-anchor="middle" fill="#854d0e" font-size="15" font-weight="900">C = 2πr = πd</text>' +
      '<text x="459" y="114" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="900">Area = πr²</text>' +
      '<line x1="322" y1="128" x2="596" y2="128" stroke="#fde047" stroke-width="1.5"/>' +
      '<path d="M 332 178 A 34 34 0 0 1 400 178 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>' +
      '<text x="500" y="156" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">' + (isMl ? 'അർദ്ധവൃത്തം (Semicircle):' : 'Semicircle:') + '</text>' +
      '<text x="500" y="176" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">P = πr + 2r  |  A = ½πr²</text>' +
      /* Bottom strip */
      '<rect x="20" y="210" width="600" height="28" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'π ≈ 22/7 (r 7-ന്റെ ഗുണിതമാണെങ്കിൽ)  |  π ≈ 3.14  |  വൃത്തവലയം (Ring) = π(R² − r²)' : 'Use π ≈ 22/7 when r is a multiple of 7  |  Otherwise π ≈ 3.14  |  Ring Area = π(R² − r²)') + '</text>',
      'Circle circumference, area, and semicircle formulas', 250);
    return sec(1, isMl ? 'വൃത്ത അളവുകൾ (ചുറ്റളവും വിസ്തീർണ്ണവും)' : 'Circle Measures (Circumference & Area)', isMl ? 'ആരം r ആയാൽ ചുറ്റളവ് = <strong>2πr</strong>, വിസ്തീർണ്ണം = <strong>πr²</strong>.' : 'Radius r ⇒ Perimeter = <strong>2πr</strong>, Area = <strong>πr²</strong> (π ≈ 22/7 or 3.14).', svg +
      checks([[isMl ? 'ആരം 7 cm ആയാൽ വിസ്തീർണ്ണം?' : 'Area of circle with radius 7 cm?', '154 cm²', '(22/7) × 7 × 7 = 154 cm².']]) +
      tipBox(isMl,
        isMl ? 'വ്യാസം (d) തന്നാൽ വിസ്തീർണ്ണം കാണുന്നതിനു മുമ്പ് <strong>പകുതിയാക്കി ആരം r = d/2</strong> കാണുക! അർദ്ധവൃത്തത്തിന്റെ ചുറ്റളവിൽ വ്യാസവും (+2r) കൂട്ടണം.' : 'If diameter <code>d</code> is given, <strong>always halve it first</strong> (<code>r = d/2</code>)! And semicircle perimeter is <code>πr + 2r</code> (don’t forget the straight base).',
        isMl ? 'ചുറ്റളവിന്റെ ഏകകം cm; വിസ്തീർണ്ണത്തിന് cm²!' : '<code>r = 7</code> ⇒ <code>C = 44</code>, <code>A = 154</code> (famous Kerala exam pair!).'));
  };

  /* 9. Real Numbers */
  window.SSLC_DEEP_GUIDES['c9-ch9'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'യഥാർത്ഥ സംഖ്യാവ്യൂഹവും കേവലവിലയും |x|' : 'Real Number System (Nested Diagram) &amp; Absolute Value') + '</text>' +
      /* Left: Nested Real Number System Circles/Rects */
      '<rect x="20" y="56" width="356" height="148" rx="14" fill="#e0e7ff" stroke="#1e3a8a" stroke-width="2.2"/>' +
      '<text x="198" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="900">REAL NUMBERS (ℝ)</text>' +
      /* Rational nested ovals */
      '<rect x="32" y="83" width="222" height="110" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="143" y="99" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="800">ℚ Rational (½, −0.75, 0.3̄)</text>' +
      '<rect x="44" y="105" width="198" height="79" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.7"/>' +
      '<text x="143" y="120" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">ℤ Integers (…−2, −1, 0, 1…)</text>' +
      '<rect x="58" y="126" width="170" height="50" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="143" y="140" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">𝕎 Whole (0, 1, 2…)</text>' +
      '<rect x="78" y="145" width="130" height="24" rx="9" fill="#ffffff" stroke="#ea580c" stroke-width="1.5"/>' +
      '<text x="143" y="161" text-anchor="middle" fill="#9a3412" font-size="10" font-weight="900">ℕ Natural (1, 2, 3…)</text>' +
      /* Irrational box inside ℝ */
      '<rect x="266" y="83" width="98" height="110" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>' +
      '<text x="315" y="110" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="900">Irrational</text>' +
      '<text x="315" y="135" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">√2, √3</text>' +
      '<text x="315" y="155" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">√5, π</text>' +
      '<text x="315" y="177" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700">no p/q</text>' +
      /* Right: Absolute value distance line */
      '<rect x="392" y="56" width="228" height="148" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<text x="506" y="79" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">' + (isMl ? 'കേവലവില |x| = 0-ൽ നിന്നുള്ള ദൂരം' : 'Absolute Value |x| = Distance') + '</text>' +
      '<line x1="414" y1="138" x2="598" y2="138" stroke="#0f172a" stroke-width="2.4"/>' +
      '<circle cx="430" cy="138" r="5" fill="#dc2626"/><text x="430" y="156" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">−5</text>' +
      '<circle cx="506" cy="138" r="5.5" fill="#0f172a"/><text x="506" y="156" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">0</text>' +
      '<circle cx="582" cy="138" r="5" fill="#16a34a"/><text x="582" y="156" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">+5</text>' +
      '<path d="M 430 128 Q 468 96 506 128" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<path d="M 506 128 Q 544 96 582 128" fill="none" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="468" y="108" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="900">5 units</text>' +
      '<text x="544" y="108" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="900">5 units</text>' +
      '<text x="506" y="183" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="900">|−5| = |+5| = 5 (≥ 0)</text>' +
      /* Bottom strip */
      '<rect x="20" y="214" width="600" height="27" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="320" y="232" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Distance between x &amp; y = |x − y|   |   ℕ ⊂ 𝕎 ⊂ ℤ ⊂ ℚ ⊂ ℝ   |   |x| is NEVER negative!</text>',
      'Nested real number system diagram and absolute value distance', 252);
    return sec(1, isMl ? 'യഥാർത്ഥ സംഖ്യകളും കേവലവിലയും' : 'Real Numbers & Absolute Value', isMl ? 'കേവലവില |x| = സംഖ്യാരേഖയിൽ 0-ൽ നിന്നുള്ള ദൂരം (എപ്പോഴും ≥ 0)!' : 'Absolute value |x| is the distance from 0 on the number line (never negative!).', svg +
      checks([[isMl ? '|−7| + |3| = ?' : '|−7| + |3| = ?', '10', '7 + 3 = 10.']]) +
      tipBox(isMl,
        isMl ? '<strong>|−7| + |3|</strong> = 7 + 3 = 10 (|−7 + 3| = 4 അല്ല!). കൂടാതെ <strong>0</strong> അഖണ്ഡസംഖ്യയാണ്, എണ്ണൽസംഖ്യയല്ല.' : 'Do NOT merge bars: <code>|−7| + |3| = 7 + 3 = 10</code> (NOT <code>|−7+3| = 4</code>)! Also <code>0</code> is Whole, Integer &amp; Rational — not Natural.',
        isMl ? 'ℕ-ൽ നിന്ന് ℝ-ലേക്ക് ഓരോ വട്ടവും വലുതാകുന്നു; പക്ഷേ അപരിമേയ സംഖ്യകൾ ℚ-ന് പുറത്താണ്!' : 'Distance can NEVER be negative, so <code>|anything| ≥ 0</code> always!'));
  };

  /* 10. Polynomials */
  window.SSLC_DEEP_GUIDES['c9-ch10'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'ബഹുപദങ്ങൾ: പദങ്ങൾ, കൃതി, വർഗ്ഗീകരണം' : 'Polynomials: Anatomy, Degree &amp; Types') + '</text>' +
      /* Top Anatomy Box */
      '<rect x="20" y="58" width="600" height="82" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<text x="320" y="101" text-anchor="middle" fill="#0f172a" font-size="24" font-weight="900">p(x) = <tspan fill="#2563eb">3</tspan>x<tspan fill="#dc2626" dy="-9" font-size="15">2</tspan><tspan dy="9"> </tspan><tspan fill="#16a34a">− 5</tspan>x + <tspan fill="#d97706">2</tspan></text>' +
      '<text x="275" y="128" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">' + (isMl ? 'ഗുണകം (3)' : 'Lead Coeff = 3') + '</text>' +
      '<text x="315" y="74" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="900">' + (isMl ? 'കൃതി (Degree) = 2 ↓' : 'Highest Power = Degree 2 ↓') + '</text>' +
      '<text x="380" y="128" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">' + (isMl ? 'x-ന്റെ ഗുണകം = −5' : 'Coeff of x = −5') + '</text>' +
      '<text x="478" y="128" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">' + (isMl ? 'സ്ഥിരപദം = 2' : 'Constant = 2') + '</text>' +
      /* 4 Type Cards */
      '<rect x="20" y="150" width="142" height="50" rx="9" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>' +
      '<text x="91" y="170" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="900">Degree 0</text><text x="91" y="188" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">Constant: 7</text>' +
      '<rect x="172" y="150" width="142" height="50" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="243" y="170" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="900">Degree 1</text><text x="243" y="188" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Linear: 2x + 1</text>' +
      '<rect x="324" y="150" width="142" height="50" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
      '<text x="395" y="170" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="900">Degree 2</text><text x="395" y="188" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Quadratic: x²−4</text>' +
      '<rect x="476" y="150" width="144" height="50" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="548" y="170" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="900">Degree 3</text><text x="548" y="188" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">Cubic: x³+2x</text>' +
      /* Bottom Valid vs Invalid */
      '<rect x="20" y="210" width="600" height="28" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">✅ Whole powers only: √3·x + 2, x²   |   ❌ NOT Polynomial: 1/x (x⁻¹), √x (x¹ᐟ²)</text>',
      'Polynomial anatomy, degree classification and valid vs invalid forms', 250);
    return sec(1, isMl ? 'ബഹുപദങ്ങൾ (Polynomials)' : 'Polynomials — Terms, Degree & Value', isMl ? 'ഒരു ബഹുപദത്തിലെ ഏറ്റവും വലിയ കൃതിയാണ് അതിന്റെ <strong>കൃതി (Degree)</strong>.' : 'Evaluate p(a) by replacing every x with a!', svg +
      checks([[isMl ? 'p(x) = x² + 3x ആയാൽ p(2) എത്ര?' : 'If p(x) = x² + 3x, find p(2).', '10', '4 + 6 = 10.']]) +
      tipBox(isMl,
        isMl ? '<code>x</code>-ന്റെ കൃതി <strong>ഭിന്നസംഖ്യയോ നെഗറ്റീവോ</strong> ആയാൽ അത് ബഹുപദമല്ല (<code>1/x, √x</code>)! കൂടാതെ ഗുണകം എഴുതുമ്പോൾ <strong>ചിഹ്നവും</strong> (<code>−5</code>) ചേർത്ത് എഴുതുക.' : 'Powers of <code>x</code> must be whole numbers (<code>0, 1, 2…</code>): <code>√x</code> and <code>1/x</code> are <strong>NOT</strong> polynomials, though <code>√3·x</code> IS! Keep the minus sign with coefficients (<code>−5</code>).',
        isMl ? 'p(a) കാണാൻ x ഉള്ളിടത്തെല്ലാം ബ്രാക്കറ്റിൽ a ഇടുക!' : 'To find <code>p(a)</code>, wrap <code>(a)</code> in brackets when substituting so negatives don’t flip!'));
  };

  /* 11. Parts of Circles */
  window.SSLC_DEEP_GUIDES['c9-ch11'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'വൃത്തഭാഗങ്ങൾ: ചാപനീളവും സെക്ടർ വിസ്തീർണ്ണവും' : 'Parts of Circles: Arc Length, Sector Area &amp; Angle Fractions') + '</text>' +
      /* Left: Sector Visual */
      '<rect x="20" y="58" width="248" height="142" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<circle cx="136" cy="129" r="56" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<path d="M 136 129 L 184 100 A 56 56 0 0 1 184 158 Z" fill="#fef08a" stroke="#d97706" stroke-width="2.2"/>' +
      '<path d="M 184 100 A 56 56 0 0 1 184 158" fill="none" stroke="#dc2626" stroke-width="4"/>' +
      '<circle cx="136" cy="129" r="3.5" fill="#0f172a"/><text x="125" y="133" fill="#0f172a" font-size="11" font-weight="900">O</text>' +
      '<text x="159" y="134" fill="#92400e" font-size="11.5" font-weight="900">θ</text>' +
      '<text x="158" y="109" fill="#92400e" font-size="10.5" font-weight="800">r</text>' +
      '<text x="201" y="133" fill="#dc2626" font-size="11" font-weight="900">Arc l</text>' +
      '<text x="136" y="196" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">Yellow = Sector</text>' +
      /* Right: Formulas */
      '<rect x="284" y="58" width="336" height="142" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="452" y="88" text-anchor="middle" fill="#166534" font-size="14.5" font-weight="900">Arc Length  l = (θ / 360) × 2πr</text>' +
      '<text x="452" y="116" text-anchor="middle" fill="#0f172a" font-size="14.5" font-weight="900">Sector Area  A = (θ / 360) × πr²</text>' +
      '<rect x="330" y="132" width="244" height="34" rx="8" fill="#0f234c"/>' +
      '<text x="452" y="154" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">Shortcut:  A = ½ × l × r</text>' +
      '<text x="452" y="187" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="800">Sector Perimeter = l + 2r</text>' +
      /* Bottom angle fraction badges */
      '<rect x="20" y="210" width="600" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="320" y="229" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Quick Fractions:   60° = ⅙   |   90° = ¼   |   120° = ⅓   |   180° = ½   |   270° = ¾</text>',
      'Circle arc length, sector area and central angle fractions', 250);
    return sec(1, isMl ? 'വൃത്തഭാഗങ്ങൾ (ചാപവും സെക്ടറും)' : 'Parts of Circles (Arc & Sector)', isMl ? 'കേന്ദ്രകോൺ θ ആയാൽ ചാപനീളവും സെക്ടർ വിസ്തീർണ്ണവും:' : 'Fraction of the full 360° circle!', svg +
      checks([[isMl ? '90° സെക്ടർ വൃത്തത്തിന്റെ എത്ര ഭാഗമാണ്?' : 'What fraction of a circle is a 90° sector?', isMl ? '¼ ഭാഗം!' : 'One-quarter (¼)!', '90 ÷ 360 = ¼.']]) +
      tipBox(isMl,
        isMl ? '<strong>ചാപനീളത്തിന് 2πr</strong>, <strong>വിസ്തീർണ്ണത്തിന് πr²</strong> — മാറിപ്പോകരുത്! സെക്ടർ ചുറ്റളവിൽ <strong>+2r</strong> കൂട്ടാൻ മറക്കരുത്.' : 'Use <code>2πr</code> for <strong>Arc length</strong> (1D) and <code>πr²</code> for <strong>Sector area</strong> (2D)! And Sector perimeter = <code>l + 2r</code>, NOT just <code>l</code>.',
        isMl ? 'ചാപനീളം l തന്നിട്ടുണ്ടെങ്കിൽ Area = ½ × l × r എന്ന സൂത്രവാക്യം ഉപയോഗിക്കുക!' : 'Know the arc length? Skip θ completely with <code>Area = ½ × l × r</code>!'));
  };

  /* 12. Prisms */
  window.SSLC_DEEP_GUIDES['c9-ch12'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'പ്രിസങ്ങൾ: വ്യാപ്തവും പ്രതലവിസ്തീർണ്ണവും (LSA, TSA)' : 'Prisms &amp; Cylinders: Universal Volume, LSA &amp; TSA Poster') + '</text>' +
      /* 3D-style Rectangular Prism */
      '<rect x="20" y="58" width="142" height="106" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.6"/>' +
      '<rect x="46" y="96" width="64" height="44" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<polygon points="46,96 72,76 136,76 110,96" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>' +
      '<polygon points="110,96 136,76 136,120 110,140" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.8"/>' +
      '<text x="91" y="156" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">Cuboid (l·b·h)</text>' +
      /* 3D-style Triangular Prism */
      '<rect x="174" y="58" width="142" height="106" rx="10" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/>' +
      '<polygon points="196,138 244,138 220,94" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<polygon points="220,94 268,78 292,122 244,138" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>' +
      '<line x1="244" y1="138" x2="292" y2="122" stroke="#15803d" stroke-width="1.8"/>' +
      '<text x="245" y="156" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">Triangular Prism</text>' +
      /* 3D-style Cylinder */
      '<rect x="328" y="58" width="136" height="106" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.6"/>' +
      '<rect x="364" y="84" width="64" height="54" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
      '<ellipse cx="396" cy="84" rx="32" ry="9" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>' +
      '<ellipse cx="396" cy="138" rx="32" ry="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
      '<text x="396" y="156" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">Cylinder (πr²h)</text>' +
      /* Unfolded Net mini card */
      '<rect x="476" y="58" width="144" height="106" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.6"/>' +
      '<text x="548" y="77" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="900">Unfolded LSA Net</text>' +
      '<rect x="494" y="88" width="108" height="44" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.8"/>' +
      '<text x="548" y="114" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">P × h</text>' +
      '<text x="548" y="148" text-anchor="middle" fill="#5b21b6" font-size="9.5" font-weight="700">Width = Base Perimeter</text>' +
      /* Universal Formula Banner */
      '<rect x="20" y="174" width="600" height="68" rx="10" fill="#0f234c" stroke="#f59e0b" stroke-width="2"/>' +
      '<text x="320" y="198" text-anchor="middle" fill="#fde68a" font-size="13.5" font-weight="900">' + (isMl ? 'വ്യാപ്തം = പാദവിസ്തീർണ്ണം × ഉയരം   |   പാർശ്വതലം = പാദചുറ്റളവ് × ഉയരം' : 'Volume = Base Area × Height   |   LSA = Base Perimeter × Height') + '</text>' +
      '<text x="320" y="224" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">' + (isMl ? 'ആകെ പ്രതലവിസ്തീർണ്ണം (TSA) = LSA + 2 × പാദവിസ്തീർണ്ണം   |   1 ലിറ്റർ = 1000 cm³' : 'TSA = LSA + 2 × Base Area   |   Cylinder CSA = 2πrh   |   1 Litre = 1000 cm³') + '</text>',
      'Prisms and cylinder 3D formulas and unfolded LSA net', 254);
    return sec(1, isMl ? 'പ്രിസങ്ങൾ (വ്യാപ്തവും പ്രതലവിസ്തീർണ്ണവും)' : 'Prisms — Volume & Lateral Surface Area', isMl ? 'ചതുരപ്രിസം, ത്രികോണപ്രിസം, സിലിണ്ടർ — എല്ലാത്തിനും ഒരൊറ്റ സൂത്രവാക്യം!' : 'One universal formula works for EVERY prism and cylinder!', svg +
      tipBox(isMl,
        isMl ? 'ഗുണിക്കുന്നതിനു മുമ്പ് എല്ലാ അളവുകളും <strong>ഒരേ ഏകകത്തിലേക്ക്</strong> (cm അല്ലെങ്കിൽ m) മാറ്റുക! ലിറ്ററിലേക്ക് മാറ്റാൻ <code>1 m³ = 1000 L</code>, <code>1 L = 1000 cm³</code>.' : 'Always convert <strong>all dimensions to the same unit</strong> before computing! Remember <code>LSA</code> is side walls only; <code>TSA = LSA + 2 × Base Area</code>.',
        isMl ? 'വ്യാപ്തം = Base Area × h; പാർശ്വതലം = Base Perimeter × h!' : '1000 cm³ = 1 Litre &amp; 1 m³ = 1000 Litres!'));
  };

  /* 13. Polynomial Pictures */
  window.SSLC_DEEP_GUIDES['c9-ch13'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'ബഹുപദ ചിത്രങ്ങൾ: രേഖീയ &amp; രണ്ടാംകൃതി ഗ്രാഫുകൾ' : 'Polynomial Pictures: Straight Line vs Parabola Zeroes') + '</text>' +
      /* Left: Linear Graph */
      '<rect x="20" y="58" width="286" height="148" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<text x="163" y="76" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">' + (isMl ? 'രേഖീയ ബഹുപദം: നേർരേഖ' : 'Linear: p(x) = x + 1 (1 Zero)') + '</text>' +
      '<line x1="46" y1="150" x2="280" y2="150" stroke="#475569" stroke-width="1.8"/>' +
      '<line x1="163" y1="86" x2="163" y2="196" stroke="#475569" stroke-width="1.8"/>' +
      '<line x1="78" y1="188" x2="246" y2="96" stroke="#16a34a" stroke-width="3"/>' +
      '<circle cx="147" cy="150" r="5" fill="#dc2626"/>' +
      '<circle cx="163" cy="141" r="4" fill="#2563eb"/>' +
      '<text x="122" y="168" fill="#991b1b" font-size="10.5" font-weight="800">(−1, 0)</text>' +
      '<text x="172" y="136" fill="#1e3a8a" font-size="10.5" font-weight="800">(0, 1)</text>' +
      /* Right: Quadratic Parabola */
      '<rect x="322" y="58" width="298" height="148" rx="11" fill="#ffffff" stroke="#fcd34d" stroke-width="1.8"/>' +
      '<text x="471" y="76" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">' + (isMl ? 'രണ്ടാംകൃതി: പരാബോള (2 പൂജ്യങ്ങൾ)' : 'Quadratic: p(x) = x² − 4 (2 Zeroes)') + '</text>' +
      '<line x1="346" y1="146" x2="596" y2="146" stroke="#475569" stroke-width="1.8"/>' +
      '<line x1="471" y1="86" x2="471" y2="196" stroke="#475569" stroke-width="1.8"/>' +
      '<path d="M 384 90 Q 471 268 558 90" fill="none" stroke="#2563eb" stroke-width="3"/>' +
      '<circle cx="426" cy="146" r="5.5" fill="#dc2626"/>' +
      '<circle cx="516" cy="146" r="5.5" fill="#dc2626"/>' +
      '<circle cx="471" cy="179" r="4.5" fill="#d97706"/>' +
      '<text x="405" y="137" fill="#991b1b" font-size="10.5" font-weight="800">−2</text>' +
      '<text x="530" y="137" fill="#991b1b" font-size="10.5" font-weight="800">+2</text>' +
      '<text x="471" y="196" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">Vertex (0, −4)</text>' +
      /* Bottom Strip */
      '<rect x="20" y="215" width="600" height="28" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="320" y="234" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">' + (isMl ? 'ഗ്രാഫ് x-അക്ഷത്തെ മുറിക്കുന്ന x-വിലകൾ = പൂജ്യങ്ങൾ!   |   a &gt; 0 ⇒ U-രൂപം   |   a &lt; 0 ⇒ ∩-രൂപം' : 'Zeroes = x-axis crossings (y = 0)   |   a &gt; 0 opens UP (∪)   |   a &lt; 0 opens DOWN (∩)') + '</text>',
      'Linear and quadratic polynomial graphs showing zeroes and vertex', 254);
    return sec(1, isMl ? 'ബഹുപദ ചിത്രങ്ങൾ (ഗ്രാഫുകൾ)' : 'Polynomial Pictures (Graphs)', isMl ? 'ഒരു രേഖീയ ബഹുപദം നേർരേഖയും രണ്ടാംകൃതി ബഹുപദം പരാബോളയും (U-രൂപം) നൽകുന്നു!' : 'Linear = straight line; Quadratic = U-shaped parabola!', svg +
      tipBox(isMl,
        isMl ? 'പൂജ്യങ്ങൾ (Zeroes) കണ്ടുപിടിക്കാൻ <strong>x-അക്ഷത്തെ</strong> മുറിക്കുന്ന ബിന്ദുക്കൾ മാത്രം നോക്കുക — y-അക്ഷത്തിലുള്ള ബിന്ദുവല്ല!' : 'Zeroes are where the graph crosses the horizontal <strong><code>x</code>-axis</strong> (<code>y = 0</code>), NOT the vertical <code>y</code>-axis!',
        isMl ? 'x²-ന്റെ ഗുണകം പോസിറ്റീവ് (+) ⇒ U-രൂപം; നെഗറ്റീവ് (−) ⇒ ∩-രൂപം!' : 'Degree 1 → max 1 zero; Degree 2 → max 2 zeroes!'));
  };

  /* 14. Proportion */
  window.SSLC_DEEP_GUIDES['c9-ch14'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'അനുപാതം: നേർ അനുപാതം vs വിപരീത അനുപാതം' : 'Direct vs Inverse Proportion: Graphs &amp; Formulas') + '</text>' +
      /* Left: Direct Proportion */
      '<rect x="20" y="58" width="290" height="146" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="165" y="79" text-anchor="middle" fill="#166534" font-size="13" font-weight="900">' + (isMl ? 'നേർ അനുപാതം (y = kx)' : 'DIRECT: y = kx  (x ↑ ⇒ y ↑)') + '</text>' +
      '<line x1="56" y1="166" x2="154" y2="166" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="56" y1="92" x2="56" y2="166" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="56" y1="166" x2="146" y2="96" stroke="#16a34a" stroke-width="3"/>' +
      '<circle cx="56" cy="166" r="3.5" fill="#0f172a"/>' +
      '<text x="234" y="114" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">x₁ / y₁ = x₂ / y₂</text>' +
      '<text x="234" y="138" text-anchor="middle" fill="#14532d" font-size="11" font-weight="700">' + (isMl ? 'അനുപാതം സ്ഥിരം' : 'Ratio stays constant') + '</text>' +
      '<text x="234" y="160" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">' + (isMl ? 'ഉദാ: പുസ്തകം ↔ വില' : 'e.g. Books ↔ Cost') + '</text>' +
      '<text x="105" y="186" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">Line through (0, 0)</text>' +
      /* Right: Inverse Proportion */
      '<rect x="330" y="58" width="290" height="146" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
      '<text x="475" y="79" text-anchor="middle" fill="#92400e" font-size="13" font-weight="900">' + (isMl ? 'വിപരീത അനുപാതം (xy = k)' : 'INVERSE: xy = k  (x ↑ ⇒ y ↓)') + '</text>' +
      '<line x1="366" y1="166" x2="464" y2="166" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="366" y1="92" x2="366" y2="166" stroke="#334155" stroke-width="1.8"/>' +
      '<path d="M 378 96 Q 392 146 460 158" fill="none" stroke="#d97706" stroke-width="3"/>' +
      '<text x="544" y="114" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">x₁ y₁ = x₂ y₂</text>' +
      '<text x="544" y="138" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700">' + (isMl ? 'ഗുണനഫലം സ്ഥിരം' : 'Product stays constant') + '</text>' +
      '<text x="544" y="160" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">' + (isMl ? 'ഉദാ: തൊഴിലാളി ↔ ദിവസം' : 'e.g. Workers ↔ Days') + '</text>' +
      '<text x="415" y="186" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">Smooth Curve</text>' +
      /* Bottom Example Strip */
      '<rect x="20" y="214" width="600" height="27" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="320" y="232" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">' + (isMl ? '6 പേർക്ക് 10 ദിവസം ⇒ 12 പേർക്ക്?  6 × 10 = 12 × d  ⇒  d = 5 ദിവസം! (വിപരീതം)' : '6 workers take 10 days ⇒ 12 workers?  6 × 10 = 12 × d  ⇒  d = 5 days! (Inverse)') + '</text>',
      'Direct vs Inverse proportion graphs and formulas', 252);
    return sec(1, isMl ? 'അനുപാതം (നേർ & വിപരീത)' : 'Direct & Inverse Proportion', isMl ? 'ഒന്ന് കൂടുമ്പോൾ മറ്റേതും കൂടിയാൽ നേർ അനുപാതം; കുറഞ്ഞാൽ വിപരീത അനുപാതം!' : 'Both rise together = Direct; one rises & other drops = Inverse!', svg +
      tipBox(isMl,
        isMl ? 'തൊഴിലാളികളും ദിവസങ്ങളും, വേഗതയും സമയവും (ഒരേ ദൂരത്തിന്) <strong>വിപരീത അനുപാതമാണ്</strong>! ജോലിക്കാർ ഇരട്ടിയായാൽ ദിവസങ്ങൾ പകുതിയാകും.' : 'Workers &amp; Days (and Speed &amp; Time for a fixed distance) are <strong>INVERSE</strong>! Double the workers = <strong>HALF</strong> the days (use <code>x₁y₁ = x₂y₂</code>).',
        isMl ? 'നേർ: ഹരണഫലം (y/x) സ്ഥിരം  |  വിപരീതം: ഗുണനഫലം (x×y) സ്ഥിരം!' : 'Before solving, ask: <em>"If I double one, does the other double or halve?"</em>'));
  };

  /* 15. Statistics */
  window.SSLC_DEEP_GUIDES['c9-ch15'] = function (isMl) {
    var svg = svgBox(
      '<rect x="16" y="14" width="608" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="35" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + (isMl ? 'സ്ഥിതിവിവരക്കണക്ക്: ഹിസ്റ്റോഗ്രാമും ശരാശരിയും' : 'Statistics: Histogram Chart &amp; Measures of Central Tendency') + '</text>' +
      /* Left: Histogram with gridlines & Mean line */
      '<rect x="20" y="58" width="358" height="146" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>' +
      '<line x1="60" y1="78" x2="358" y2="78" stroke="#e2e8f0" stroke-width="1"/>' +
      '<line x1="60" y1="104" x2="358" y2="104" stroke="#e2e8f0" stroke-width="1"/>' +
      '<line x1="60" y1="130" x2="358" y2="130" stroke="#e2e8f0" stroke-width="1"/>' +
      '<line x1="60" y1="156" x2="358" y2="156" stroke="#e2e8f0" stroke-width="1"/>' +
      /* Bars touching like a histogram */
      '<rect x="74" y="143" width="52" height="39" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.4"/><text x="100" y="138" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">3</text>' +
      '<rect x="126" y="104" width="52" height="78" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.4"/><text x="152" y="99" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">6</text>' +
      '<rect x="178" y="78" width="52" height="104" fill="#16a34a" stroke="#14532d" stroke-width="1.4"/><text x="204" y="73" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">8</text>' +
      '<rect x="230" y="117" width="52" height="65" fill="#f59e0b" stroke="#92400e" stroke-width="1.4"/><text x="256" y="112" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">5</text>' +
      '<rect x="282" y="156" width="52" height="26" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.4"/><text x="308" y="151" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">2</text>' +
      /* Axes */
      '<line x1="60" y1="70" x2="60" y2="182" stroke="#0f172a" stroke-width="2"/>' +
      '<line x1="60" y1="182" x2="358" y2="182" stroke="#0f172a" stroke-width="2"/>' +
      '<line x1="60" y1="120" x2="358" y2="120" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>' +
      '<text x="354" y="115" text-anchor="end" fill="#dc2626" font-size="9.5" font-weight="900">Mean</text>' +
      '<text x="100" y="196" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">0–10</text>' +
      '<text x="152" y="196" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">10–20</text>' +
      '<text x="204" y="196" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">20–30</text>' +
      '<text x="256" y="196" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">30–40</text>' +
      '<text x="308" y="196" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">40–50</text>' +
      '<text x="52" y="185" text-anchor="end" fill="#334155" font-size="9.5" font-weight="700">0</text>' +
      '<text x="52" y="133" text-anchor="end" fill="#334155" font-size="9.5" font-weight="700">4</text>' +
      '<text x="52" y="81" text-anchor="end" fill="#334155" font-size="9.5" font-weight="700">8</text>' +
      /* Right: 4 Formula Tiles */
      '<rect x="394" y="58" width="226" height="44" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>' +
      '<text x="507" y="76" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="900">' + (isMl ? 'ശരാശരി (Mean)' : 'Mean (x̄)') + '</text>' +
      '<text x="507" y="94" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">Σx ÷ n   |   Σfx ÷ Σf</text>' +
      '<rect x="394" y="109" width="226" height="44" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' +
      '<text x="507" y="127" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="900">' + (isMl ? 'മധ്യമം (Median)' : 'Median') + '</text>' +
      '<text x="507" y="145" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">' + (isMl ? 'ക്രമപ്പെടുത്തിയ നടുവിലത്തെ വില' : 'Middle value (sort first!)') + '</text>' +
      '<rect x="394" y="160" width="226" height="44" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
      '<text x="507" y="178" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="900">' + (isMl ? 'ബഹുലകം &amp; വ്യാപ്തി' : 'Mode &amp; Range') + '</text>' +
      '<text x="507" y="196" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Most frequent  |  Max − Min</text>' +
      /* Bottom Strip */
      '<rect x="20" y="214" width="600" height="27" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="320" y="232" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">' + (isMl ? 'ക്ലാസ് മധ്യബിന്ദു x = (താഴെ + മുകളെ) / 2   |   ശരാശരി × n = ആകെ തുക (Sum)' : 'Class Midpoint x = (Lower + Upper) / 2   |   Total Sum = Mean × Count (n)') + '</text>',
      'Statistics histogram chart with mean line and summary formulas', 252);
    return sec(1, isMl ? 'സ്ഥിതിവിവരക്കണക്ക് (ശരാശരി)' : 'Statistics — Mean & Frequency Tables', isMl ? 'എല്ലാ വിലകളുടെയും തുകയെ ആകെ എണ്ണം കൊണ്ട് ഹരിച്ചാൽ ശരാശരി (Mean) ലഭിക്കും.' : 'Sum of all observations ÷ total count = Mean!', svg +
      tipBox(isMl,
        isMl ? 'വർഗ്ഗീകരിച്ച ഡാറ്റയ്ക്ക് <strong>ക്ലാസ് മധ്യബിന്ദു</strong> കൊണ്ട് ഗുണിച്ച് <strong>Σf</strong> (ആകെ എണ്ണം) കൊണ്ടാണ് ഹരിക്കേണ്ടത് — ക്ലാസുകളുടെ എണ്ണം കൊണ്ടല്ല! മധ്യമം കാണാൻ ആദ്യം <strong>ക്രമപ്പെടുത്തുക</strong>.' : 'For grouped data, multiply <code>f</code> by the <strong>class midpoint</strong> and divide by <strong><code>Σf</code></strong> (total frequency), NOT the number of classes! Always <strong>sort</strong> first for Median.',
        isMl ? 'ഹിസ്റ്റോഗ്രാമിൽ കട്ടകൾ തമ്മിൽ വിടവ് ഉണ്ടാകില്ല (ചേർന്നുനിൽക്കും).' : 'Sum = <code>Mean × n</code> is the #1 shortcut for “new average after adding one student” problems!'));
  };
})();
