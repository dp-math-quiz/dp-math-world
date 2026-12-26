/* DP MATH WORLD — Kerala SCERT (Class 9 & SSLC) Bilingual SVG Visual Study Guides
 * Authentic SCERT Kerala English & Malayalam Medium terms + custom SVG diagrams + solved examples + traps.
 * Strictly labeled SSLC (never Class 10). Opened inside the Read-Only Protected Reader (#dpStudyModal).
 */
(function () {
  'use strict';

  var SVG = {
    ap: '<div class="sr-svg-box"><svg viewBox="0 0 640 105" width="100%" role="img" aria-label="Arithmetic Sequence jumps">' +
      '<circle cx="85" cy="60" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="85" y="65" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">x₁</text>' +
      '<circle cx="215" cy="60" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="215" y="65" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">x₁+d</text>' +
      '<circle cx="345" cy="60" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="345" y="65" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">x₁+2d</text>' +
      '<circle cx="475" cy="60" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="475" y="65" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">x₁+3d</text>' +
      '<circle cx="575" cy="60" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="575" y="65" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">xₙ</text>' +
      '<path d="M109 42 Q150 8 191 42" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="150" y="21" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+d</text>' +
      '<path d="M239 42 Q280 8 321 42" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="280" y="21" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+d</text>' +
      '<path d="M369 42 Q410 8 451 42" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="410" y="21" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+d</text>' +
      '<text x="320" y="98" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">xₙ = x₁ + (n − 1)d  |  xₙ − xₘ = (n − m)d</text>' +
    '</svg></div>',

    circleAngles: '<div class="sr-svg-box"><svg viewBox="0 0 640 160" width="100%" role="img" aria-label="Central angle equals twice inscribed angle">' +
      '<circle cx="170" cy="82" r="62" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<circle cx="170" cy="82" r="4" fill="#0f172a"/><text x="154" y="88" fill="#0f172a" font-size="12" font-weight="800">O</text>' +
      '<line x1="170" y1="82" x2="122" y2="122" stroke="#dc2626" stroke-width="2.2"/><line x1="170" y1="82" x2="218" y2="122" stroke="#dc2626" stroke-width="2.2"/>' +
      '<line x1="170" y1="20" x2="122" y2="122" stroke="#2563eb" stroke-width="2.2"/><line x1="170" y1="20" x2="218" y2="122" stroke="#2563eb" stroke-width="2.2"/>' +
      '<text x="170" y="106" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">2x°</text>' +
      '<text x="170" y="45" text-anchor="middle" fill="#2563eb" font-size="12" font-weight="800">x°</text>' +
      '<circle cx="465" cy="82" r="62" fill="#fefce8" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<polygon points="425,38 512,44 504,128 418,118" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="2.2"/>' +
      '<text x="438" y="60" fill="#166534" font-size="11.5" font-weight="800">A</text><text x="492" y="118" fill="#166534" font-size="11.5" font-weight="800">C</text>' +
      '<text x="465" y="156" text-anchor="middle" fill="#854d0e" font-size="11.5" font-weight="800">Cyclic Quad: ∠A + ∠C = 180° &amp; ∠B + ∠D = 180°</text>' +
      '<text x="170" y="156" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Central = 2 × Inscribed (Semicircle = 90°)</text>' +
    '</svg></div>',

    trig: '<div class="sr-svg-box"><svg viewBox="0 0 640 148" width="100%" role="img" aria-label="SCERT 30-60-90 and 45-45-90 triangle ratios">' +
      '<polygon points="65,126 235,126 235,34" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<rect x="220" y="111" width="15" height="15" fill="none" stroke="#334155" stroke-width="1.6"/>' +
      '<text x="106" y="117" fill="#dc2626" font-size="11.5" font-weight="800">30°</text>' +
      '<text x="210" y="60" fill="#dc2626" font-size="11.5" font-weight="800">60°</text>' +
      '<text x="150" y="142" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">√3</text>' +
      '<text x="247" y="84" fill="#15803d" font-size="12" font-weight="800">1</text>' +
      '<text x="138" y="72" fill="#dc2626" font-size="12" font-weight="800">2</text>' +
      '<polygon points="395,126 525,126 525,26" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>' +
      '<rect x="510" y="111" width="15" height="15" fill="none" stroke="#334155" stroke-width="1.6"/>' +
      '<text x="424" y="117" fill="#92400e" font-size="11.5" font-weight="800">45°</text>' +
      '<text x="498" y="54" fill="#92400e" font-size="11.5" font-weight="800">45°</text>' +
      '<text x="460" y="142" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">1</text>' +
      '<text x="537" y="80" fill="#15803d" font-size="12" font-weight="800">1</text>' +
      '<text x="444" y="68" fill="#dc2626" font-size="12" font-weight="800">√2</text>' +
    '</svg></div>',

    tangent: '<div class="sr-svg-box"><svg viewBox="0 0 640 150" width="100%" role="img" aria-label="Tangent perpendicular to radius and PA equals PB">' +
      '<circle cx="190" cy="76" r="54" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<circle cx="190" cy="76" r="4" fill="#0f172a"/><text x="174" y="80" fill="#0f172a" font-size="12" font-weight="800">O</text>' +
      '<line x1="190" y1="76" x2="220" y2="31" stroke="#2563eb" stroke-width="2.2"/><line x1="190" y1="76" x2="220" y2="121" stroke="#2563eb" stroke-width="2.2"/>' +
      '<line x1="220" y1="31" x2="365" y2="76" stroke="#dc2626" stroke-width="2.8"/><line x1="220" y1="121" x2="365" y2="76" stroke="#dc2626" stroke-width="2.8"/>' +
      '<text x="374" y="80" fill="#991b1b" font-size="13" font-weight="900">P</text><text x="215" y="21" fill="#1e3a8a" font-size="12" font-weight="800">A (90°)</text><text x="215" y="140" fill="#1e3a8a" font-size="12" font-weight="800">B (90°)</text>' +
      '<rect x="420" y="24" width="200" height="102" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="520" y="52" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">PA = PB</text>' +
      '<text x="520" y="76" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">OA ⊥ PA (90°)</text>' +
      '<text x="520" y="100" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">∠AOB + ∠APB = 180°</text>' +
    '</svg></div>',

    coords: '<div class="sr-svg-box"><svg viewBox="0 0 640 135" width="100%" role="img" aria-label="Distance formula and slope">' +
      '<line x1="70" y1="108" x2="290" y2="108" stroke="#2563eb" stroke-width="2.5"/>' +
      '<line x1="290" y1="108" x2="290" y2="28" stroke="#16a34a" stroke-width="2.5"/>' +
      '<line x1="70" y1="108" x2="290" y2="28" stroke="#dc2626" stroke-width="3"/>' +
      '<text x="180" y="124" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">|x₂ − x₁|</text>' +
      '<text x="302" y="72" fill="#15803d" font-size="11.5" font-weight="800">|y₂ − y₁|</text>' +
      '<text x="165" y="58" fill="#dc2626" font-size="12.5" font-weight="900">d</text>' +
      '<rect x="380" y="20" width="240" height="96" rx="11" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="500" y="47" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">d = √((x₂−x₁)² + (y₂−y₁)²)</text>' +
      '<text x="500" y="72" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Slope m = (y₂−y₁) / (x₂−x₁)</text>' +
      '<text x="500" y="96" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)</text>' +
    '</svg></div>',

    solids: '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Square pyramid slant height triangle">' +
      '<polygon points="155,18 90,104 220,104" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<line x1="155" y1="18" x2="155" y2="104" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="4,3"/>' +
      '<text x="162" y="70" fill="#15803d" font-size="12" font-weight="800">h</text>' +
      '<text x="200" y="60" fill="#dc2626" font-size="12" font-weight="800">l (slant)</text>' +
      '<text x="188" y="116" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">a/2 or r</text>' +
      '<rect x="285" y="18" width="330" height="86" rx="11" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<text x="450" y="46" text-anchor="middle" fill="#854d0e" font-size="12.5" font-weight="800">Square Pyramid: l² = h² + (a/2)²</text>' +
      '<text x="450" y="70" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">Cone: l² = h² + r²  |  V = ⅓πr²h</text>' +
      '<text x="450" y="92" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Sphere: SA = 4πr²  |  V = ⁴⁄₃πr³</text>' +
    '</svg></div>',

    parallel: '<div class="sr-svg-box"><svg viewBox="0 0 640 130" width="100%" role="img" aria-label="Parallel lines cutting transversals proportionally">' +
      '<line x1="70" y1="26" x2="360" y2="26" stroke="#2563eb" stroke-width="2.5"/>' +
      '<line x1="70" y1="68" x2="360" y2="68" stroke="#2563eb" stroke-width="2.5"/>' +
      '<line x1="70" y1="110" x2="360" y2="110" stroke="#2563eb" stroke-width="2.5"/>' +
      '<line x1="130" y1="14" x2="175" y2="122" stroke="#dc2626" stroke-width="2.8"/>' +
      '<line x1="270" y1="14" x2="295" y2="122" stroke="#16a34a" stroke-width="2.8"/>' +
      '<text x="142" y="52" fill="#991b1b" font-size="12" font-weight="800">a</text><text x="158" y="94" fill="#991b1b" font-size="12" font-weight="800">b</text>' +
      '<text x="292" y="52" fill="#166534" font-size="12" font-weight="800">c</text><text x="302" y="94" fill="#166534" font-size="12" font-weight="800">d</text>' +
      '<rect x="400" y="22" width="215" height="86" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="507" y="54" text-anchor="middle" fill="#166534" font-size="14" font-weight="900">a : b = c : d</text>' +
      '<text x="507" y="80" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">Equal intercepts ⇒ equal ratio!</text>' +
    '</svg></div>',

    chords: '<div class="sr-svg-box"><svg viewBox="0 0 640 135" width="100%" role="img" aria-label="Intersecting chords PA times PB equals PC times PD">' +
      '<circle cx="170" cy="68" r="56" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<line x1="118" y1="50" x2="222" y2="86" stroke="#dc2626" stroke-width="2.6"/>' +
      '<line x1="145" y1="116" x2="195" y2="18" stroke="#16a34a" stroke-width="2.6"/>' +
      '<circle cx="170" cy="68" r="4.5" fill="#0f172a"/><text x="176" y="64" fill="#0f172a" font-size="11.5" font-weight="800">P</text>' +
      '<text x="108" y="48" fill="#991b1b" font-size="11.5" font-weight="800">A</text><text x="228" y="92" fill="#991b1b" font-size="11.5" font-weight="800">B</text>' +
      '<text x="132" y="124" fill="#166534" font-size="11.5" font-weight="800">C</text><text x="198" y="16" fill="#166534" font-size="11.5" font-weight="800">D</text>' +
      '<rect x="300" y="22" width="315" height="90" rx="11" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<text x="457" y="54" text-anchor="middle" fill="#854d0e" font-size="14" font-weight="900">PA × PB = PC × PD</text>' +
      '<text x="457" y="82" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">If AB is diameter &amp; CD ⊥ AB: PC² = PA × PB</text>' +
    '</svg></div>',

    prob: '<div class="sr-svg-box"><svg viewBox="0 0 640 82" width="100%" role="img" aria-label="Probability scale 0 to 1">' +
      '<defs><linearGradient id="kProbG" x1="0" x2="1"><stop offset="0%" stop-color="#dc2626"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#16a34a"/></linearGradient></defs>' +
      '<rect x="60" y="26" width="520" height="15" rx="8" fill="url(#kProbG)"/>' +
      '<text x="68" y="62" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">0 · Impossible</text>' +
      '<text x="320" y="62" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">½ (0.5) · Equal Chance</text>' +
      '<text x="572" y="62" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">1 · Sure Event</text>' +
    '</svg></div>'
  };

  var MAP = {
    'sslc-ch1': { svg: SVG.ap, mlTip: '<strong>⚠️ ബോർഡ് പരീക്ഷാ ടിപ്പ്:</strong> പൊതുവ്യത്യാസം <em>d</em> നെഗറ്റീവ് ആകാം! രണ്ട് പദങ്ങൾക്കിടയിലെ സ്ഥാന വ്യത്യാസം × d = പദങ്ങളുടെ വ്യത്യാസം.', enTip: '<strong>⚠️ SSLC Board Tip:</strong> Always check if <em>d</em> is positive, zero, or negative. Jump formula: <code>(xₙ − xₘ) ÷ (n − m) = d</code>!' },
    'sslc-ch2': { svg: SVG.circleAngles, mlTip: '<strong>⚠️ ചക്രീയ ചതുർഭുജം:</strong> നാലു മൂലകളും വൃത്തത്തിലാണെങ്കിൽ എതിർകോണുകളുടെ തുക എപ്പോഴും <strong>180°</strong>!', enTip: '<strong>⚠️ Cyclic Quad Rule:</strong> All 4 vertices on a circle ⇒ opposite angles ALWAYS add up to <strong>180°</strong>!' },
    'sslc-ch3': { svg: SVG.ap, mlTip: '<strong>⚡ ഷോർട്ട്കട്ട്:</strong> <em>xₙ = an + b</em> ആണെങ്കിൽ <strong>d = a</strong> ഉം <strong>x₁ = a + b</strong> ഉം ഉടനെ കണ്ടെത്താം!', enTip: '<strong>⚡ Instant Trick:</strong> If <code>xₙ = an + b</code>, then common difference <strong>d = a</strong> and first term <strong>x₁ = a + b</strong>!' },
    'sslc-ch4': { svg: SVG.prob, mlTip: '<strong>🎲 ഓർമ്മിക്കുക:</strong> 1 നാണയം = 2, 2 നാണയം = 4, 1 പകിട = 6, 2 പകിട = 36!', enTip: '<strong>🎲 Remember:</strong> Probability is ALWAYS between <strong>0 and 1</strong> (never negative, never &gt; 1)!' },
    'sslc-ch5': { svg: '', mlTip: '<strong>📌 വിവേചകം (D = b² − 4ac):</strong> D &gt; 0 ⇒ 2 വ്യത്യസ്ത മൂലങ്ങൾ · D = 0 ⇒ തുല്യ മൂലങ്ങൾ · D &lt; 0 ⇒ യഥാർത്ഥ മൂലമില്ല.', enTip: '<strong>📌 Discriminant (D = b² − 4ac):</strong> D &gt; 0 (2 roots), D = 0 (1 equal root), D &lt; 0 (no real roots).' },
    'sslc-ch6': { svg: SVG.trig, mlTip: '<strong>📐 SCERT ഗോൾഡൻ അനുപാതം:</strong> 30°–60°–90° ⇒ <strong>1 : √3 : 2</strong> | 45°–45°–90° ⇒ <strong>1 : 1 : √2</strong>.', enTip: '<strong>📐 Golden Ratios:</strong> 30°–60°–90° ⇒ <strong>1 : √3 : 2</strong> | 45°–45°–90° ⇒ <strong>1 : 1 : √2</strong>.' },
    'sslc-ch7': { svg: SVG.coords, mlTip: '<strong>📍 അക്ഷങ്ങളിൽ:</strong> x-അക്ഷത്തിൽ <strong>y = 0</strong>, y-അക്ഷത്തിൽ <strong>x = 0</strong>.', enTip: '<strong>📍 On Axes:</strong> On x-axis, <strong>y = 0</strong>; on y-axis, <strong>x = 0</strong>.' },
    'sslc-ch8': { svg: SVG.tangent, mlTip: '<strong>⚠️ പ്രധാന നിയമം:</strong> ബാഹ്യബിന്ദുവിൽ നിന്ന് വരയ്ക്കുന്ന രണ്ട് തൊടുവരകളുടെ നീളം തുല്യം (<strong>PA = PB</strong>).', enTip: '<strong>⚠️ Key Theorem:</strong> Radius is perpendicular to tangent (90°), and external tangents satisfy <strong>PA = PB</strong>.' },
    'sslc-ch9': { svg: '', mlTip: '<strong>✅ ഫാക്ടർ തിയറം:</strong> <em>p(a) = 0</em> ആണെങ്കിൽ <strong>(x − a)</strong> എന്നത് <em>p(x)</em>-ന്റെ ഘടകമാണ്!', enTip: '<strong>✅ Factor Theorem:</strong> If <code>p(a) = 0</code>, then <strong>(x − a)</strong> is a factor of <code>p(x)</code>!' },
    'sslc-ch10': { svg: SVG.chords, mlTip: '<strong>⭕ ഞാൻ നിയമം:</strong> വൃത്തത്തിനുള്ളിൽ മുറിക്കുന്ന രണ്ട് ഞാണുകൾക്ക് <strong>PA × PB = PC × PD</strong>.', enTip: '<strong>⭕ Chord Product Rule:</strong> For two chords crossing at P inside a circle, <strong>PA × PB = PC × PD</strong>.' },
    'sslc-ch11': { svg: SVG.coords, mlTip: '<strong>📊 ചരിവ് (Slope):</strong> ഒരേ നേർരേഖയിലുള്ള ബിന്ദുക്കൾക്ക് ചരിവ് (m) തുല്യമായിരിക്കും!', enTip: '<strong>📊 Collinearity:</strong> Points lie on the same straight line if the slope <em>m</em> between every pair is equal!' },
    'sslc-ch12': { svg: SVG.solids, mlTip: '<strong>🔺 ചെരിവുയരം (l):</strong> സമചതുര പിരമിഡ് <strong>l² = h² + (a/2)²</strong> · വൃത്തസ്തൂപിക <strong>l² = h² + r²</strong>.', enTip: '<strong>🔺 Slant Height (l):</strong> Square pyramid <code>l² = h² + (a/2)²</code> · Cone <code>l² = h² + r²</code>.' },
    'sslc-ch13': { svg: '', mlTip: '<strong>📈 മധ്യമം (Median):</strong> ആദ്യം സംഖ്യകൾ ആരോഹണക്രമത്തിൽ (ചെറുതിൽ നിന്ന് വലുതിലേക്ക്) എഴുതുക!', enTip: '<strong>📈 Median Rule:</strong> ALWAYS sort data smallest → largest before finding the middle value!' },
    'c9-ch3': { svg: SVG.parallel, mlTip: '<strong>∥ സമാന്തരവരകൾ:</strong> മൂന്ന് സമാന്തരവരകൾ ഏത് മുറിക്കുന്ന വരയെയും ഒരേ അനുപാതത്തിൽ ഭാഗിക്കുന്നു.', enTip: '<strong>∥ Parallel Lines:</strong> Three or more parallel lines divide any transversal in the <strong>same ratio</strong>!' },
    'c9-ch6': { svg: SVG.parallel, mlTip: '<strong>△ സദൃശത്രികോണങ്ങൾ:</strong> കോണുകൾ തുല്യമായാൽ എതിർവശങ്ങളുടെ അനുപാതം തുല്യമായിരിക്കും!', enTip: '<strong>△ Similar Triangles:</strong> Equal angles ⇒ corresponding sides have the exact same ratio!' },
    'c9-ch10': { svg: '', mlTip: '<strong>📘 ബഹുപദം:</strong> ചരത്തിന്റെ കൃതികൾ എല്ലാം പൂർണ്ണസംഖ്യകൾ (0, 1, 2, 3…) ആയിരിക്കണം.', enTip: '<strong>📘 Polynomial Rule:</strong> All variable exponents must be whole numbers (0, 1, 2, 3…).' },
    'c9-ch11': { svg: SVG.circleAngles, mlTip: '<strong>⭕ വൃത്തഭാഗം:</strong> ചാപനീളം = <strong>(θ/360) × 2πr</strong> · സെക്ടർ വിസ്തീർണ്ണം = <strong>(θ/360) × πr²</strong>.', enTip: '<strong>⭕ Circle Parts:</strong> Arc = <code>(θ/360)×2πr</code> · Sector Area = <code>(θ/360)×πr²</code>.' },
    'c9-ch12': { svg: SVG.solids, mlTip: '<strong>📦 പ്രിസങ്ങൾ:</strong> വ്യാപ്തം = <strong>പാദവിസ്തീർണ്ണം × ഉയരം</strong> · പാർശ്വതലവിസ്തീർണ്ണം = <strong>പാദചുറ്റളവ് × ഉയരം</strong>.', enTip: '<strong>📦 Prisms:</strong> Volume = <code>Base Area × Height</code> · LSA = <code>Base Perimeter × Height</code>.' },
    'c9-ch15': { svg: '', mlTip: '<strong>📊 ശരാശരി:</strong> എല്ലാ വിലകളുടെയും തുക ÷ ആകെ എണ്ണം.', enTip: '<strong>📊 Mean:</strong> Sum of all observations ÷ total count.' }
  };

  window.getKeralaScertGuideHtml = function (chId, isMl, noteObj) {
    if (window.SSLC_DEEP_GUIDES && typeof window.SSLC_DEEP_GUIDES[chId] === 'function') {
      var deepHtml = window.SSLC_DEEP_GUIDES[chId](isMl);
      var fExtra = (noteObj && noteObj.f && noteObj.f.length)
        ? '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">★</span><div><h4>' +
            (isMl ? 'ദ്രുത സൂത്രവാക്യ പട്ടിക (Quick Formula Sheet)' : 'Quick Formula Recap Sheet') +
            '</h4></div></div><div class="sr-explain-box"><ul class="sr-ml-list">' +
            noteObj.f.map(function (ln) { return '<li>' + ln + '</li>'; }).join('') +
          '</ul></div></section>'
        : '';
      return deepHtml + fExtra;
    }
    var extra = MAP[chId] || null;
    var fList = (noteObj && noteObj.f) ? noteObj.f : [];
    var exTxt = (noteObj && noteObj.ex) ? noteObj.ex : '';
    var tipTxt = (noteObj && noteObj.tip) ? noteObj.tip : '';
    var html = '';
    if (extra && extra.svg) {
      html += '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>' +
        (isMl ? 'ദൃശ്യരൂപത്തിലുള്ള ആശയം (Visual Infographic)' : 'Visual Concept Infographic') +
        '</h4><p>' + (isMl ? 'ഈ ചിത്രം നോക്കി പ്രധാന നിയമം മനസ്സിൽ ഉറപ്പിക്കൂ:' : 'Study this diagram to lock the core theorem into memory:') + '</p></div></div>' +
        extra.svg +
      '</section>';
    }
    html += '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">' + (extra && extra.svg ? '2' : '1') + '</span><div><h4>' +
      (isMl ? 'പ്രധാന സൂത്രവാക്യങ്ങളും ആശയങ്ങളും' : 'Key Formulas &amp; Step-by-Step Concepts') +
      '</h4><p>' + (isMl ? 'SCERT കേരള പാഠപുസ്തകത്തിലെ പ്രധാന നിയമങ്ങൾ:' : 'Core SCERT Kerala textbook rules:') + '</p></div></div>' +
      '<div class="sr-explain-box"><ul class="sr-ml-list">' + fList.map(function (ln) { return '<li>' + ln + '</li>'; }).join('') + '</ul></div>' +
      (exTxt ? '<div class="sr-solved"><h5>' + (isMl ? '💡 വിശദമായ ഉദാഹരണം (Solved Example)' : '💡 Worked Example') + '</h5><p>' + exTxt + '</p></div>' : '') +
      (tipTxt ? '<div class="sr-callout is-gold"><strong>' + (isMl ? '⚠️ പരീക്ഷാ ടിപ്പ്:' : '⚠️ Exam Tip:') + '</strong> ' + tipTxt + '</div>' : '') +
      (extra ? '<div class="sr-callout is-blue">' + (isMl ? extra.mlTip : extra.enTip) + '</div>' : '') +
    '</section>';
    return html;
  };
})();
