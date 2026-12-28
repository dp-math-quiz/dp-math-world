/* DP MATH WORLD — Kerala SCERT (Class 9 & SSLC) Bilingual SVG Visual Study Guides
 * Authentic SCERT Kerala English & Malayalam Medium terms + custom SVG infographics + solved examples + traps.
 * Covers all 15 Class 9 chapters (c9-ch1..c9-ch15) & 13 SSLC fallback entries (sslc-ch1..sslc-ch13).
 * Strictly labeled SSLC (never Class 10). Opened inside the Read-Only Protected Reader (#dpStudyModal).
 */
(function () {
  'use strict';

  var SVG_STYLE = 'style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;"';

  function wrapCard(aria, title, body, foot, h) {
    var H = h || 212;
    return '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ' + H + '" ' + SVG_STYLE + ' role="img" aria-label="' + aria + '">' +
      '<rect x="1" y="1" width="638" height="' + (H - 2) + '" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="12" y="10" width="616" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="30" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">' + title + '</text>' +
      body +
      '<rect x="12" y="' + (H - 34) + '" width="616" height="24" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>' +
      '<text x="320" y="' + (H - 18) + '" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">' + foot + '</text>' +
    '</svg></div>';
  }

  var SVG = {
    /* --- Preserved original 9 SCERT geometry/concept SVGs (upgraded with xmlns + responsive style) --- */
    ap: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 105" ' + SVG_STYLE + ' role="img" aria-label="Arithmetic Sequence jumps">' +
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

    circleAngles: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" ' + SVG_STYLE + ' role="img" aria-label="Central angle equals twice inscribed angle">' +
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

    trig: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 148" ' + SVG_STYLE + ' role="img" aria-label="SCERT 30-60-90 and 45-45-90 triangle ratios">' +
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

    tangent: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 150" ' + SVG_STYLE + ' role="img" aria-label="Tangent perpendicular to radius and PA equals PB">' +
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

    coords: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 135" ' + SVG_STYLE + ' role="img" aria-label="Distance formula and slope">' +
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

    solids: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 120" ' + SVG_STYLE + ' role="img" aria-label="Square pyramid slant height triangle">' +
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

    parallel: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 130" ' + SVG_STYLE + ' role="img" aria-label="Parallel lines cutting transversals proportionally">' +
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

    chords: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 135" ' + SVG_STYLE + ' role="img" aria-label="Intersecting chords PA times PB equals PC times PD">' +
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

    prob: '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 82" ' + SVG_STYLE + ' role="img" aria-label="Probability scale 0 to 1">' +
      '<defs><linearGradient id="kProbG" x1="0" x2="1"><stop offset="0%" stop-color="#dc2626"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#16a34a"/></linearGradient></defs>' +
      '<rect x="60" y="26" width="520" height="15" rx="8" fill="url(#kProbG)"/>' +
      '<text x="68" y="62" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">0 · Impossible</text>' +
      '<text x="320" y="62" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">½ (0.5) · Equal Chance</text>' +
      '<text x="572" y="62" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">1 · Sure Event</text>' +
    '</svg></div>',

    /* --- 13 NEW high-contrast SCERT infographic cards (0 missing SVGs across all 28 chapters!) --- */
    pairs: wrapCard(
      'SCERT Class 9 Pairs of Equations elimination and sum-difference trick',
      'CLASS 9 SCERT • PAIRS OF EQUATIONS (സമവാക്യജോടികൾ)',
      '<rect x="16" y="52" width="298" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">SUM &amp; DIFFERENCE SHORTCUT</text>' +
      '<text x="165" y="96" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">x + y = S    and    x − y = D</text>' +
      '<text x="165" y="120" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">Larger: x = (S + D) ÷ 2</text>' +
      '<text x="165" y="142" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="800">Smaller: y = (S − D) ÷ 2</text>' +
      '<rect x="326" y="52" width="298" height="114" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="475" y="74" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">ELIMINATION METHOD</text>' +
      '<text x="475" y="96" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">1. Match one coefficient (LCM)</text>' +
      '<text x="475" y="118" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">2. Same sign ⇒ Subtract | Opp ⇒ Add</text>' +
      '<text x="475" y="140" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">3. Plug back to find the 2nd variable</text>',
      'Ex: x+y=12, x−y=4  ⇒  x=(12+4)/2=8,  y=(12−4)/2=4  (Check: 8+4=12, 8−4=4)',
      210
    ),

    irrat: wrapCard(
      'SCERT Class 9 New Numbers irrational square roots on unit square',
      'CLASS 9 SCERT • NEW NUMBERS (പുതിയ സംഖ്യകൾ)',
      '<rect x="44" y="64" width="84" height="84" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<line x1="44" y1="148" x2="128" y2="64" stroke="#dc2626" stroke-width="3"/>' +
      '<text x="86" y="164" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">1</text>' +
      '<text x="138" y="110" fill="#1e3a8a" font-size="11" font-weight="800">1</text>' +
      '<text x="72" y="98" fill="#b91c1c" font-size="13" font-weight="900">√2</text>' +
      '<rect x="172" y="52" width="452" height="114" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
      '<text x="398" y="74" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">FAMOUS IRRATIONAL APPROXIMATIONS</text>' +
      '<text x="200" y="100" fill="#0f172a" font-size="11.5" font-weight="800">√2 ≈ 1.414   (side 1 square diagonal)</text>' +
      '<text x="200" y="122" fill="#0f172a" font-size="11.5" font-weight="800">√3 ≈ 1.732   (side 2 equilateral altitude)</text>' +
      '<text x="200" y="144" fill="#0f172a" font-size="11.5" font-weight="800">√5 ≈ 2.236   |   π ≈ 3.14159 (non-repeating)</text>',
      'Square of side s: diagonal = s√2  |  Non-perfect-square root ⇒ ALWAYS irrational',
      210
    ),

    identities: wrapCard(
      'SCERT Class 9 Multiplication Identities visual square area proof',
      'CLASS 9 SCERT • MULTIPLICATION IDENTITIES (ഗുണന സർവ്വസമതകൾ)',
      '<rect x="28" y="56" width="76" height="76" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2"/>' +
      '<text x="66" y="98" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">a²</text>' +
      '<rect x="104" y="56" width="38" height="76" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="123" y="98" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">ab</text>' +
      '<rect x="28" y="132" width="76" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="66" y="154" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">ab</text>' +
      '<rect x="104" y="132" width="38" height="36" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<text x="123" y="154" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">b²</text>' +
      '<rect x="172" y="52" width="452" height="118" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="192" y="76" fill="#0f172a" font-size="11.5" font-weight="800">(a + b)²  =  a² + 2ab + b²</text>' +
      '<text x="192" y="99" fill="#0f172a" font-size="11.5" font-weight="800">(a − b)²  =  a² − 2ab + b²</text>' +
      '<text x="192" y="122" fill="#b91c1c" font-size="11.5" font-weight="800">a² − b²   =  (a + b)(a − b)</text>' +
      '<text x="192" y="145" fill="#166534" font-size="11.2" font-weight="800">a² + b²   =  (a + b)² − 2ab   |   (a−b)² + 4ab = (a+b)²</text>',
      'Speed Trick: 102 × 98 = (100+2)(100−2) = 10000 − 4 = 9996',
      214
    ),

    surds: wrapCard(
      'SCERT Class 9 Irrational Multiplication rules and rationalizing',
      'CLASS 9 SCERT • IRRATIONAL MULTIPLICATION (അപരിമേയ ഗുണനങ്ങൾ)',
      '<rect x="16" y="52" width="298" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">PRODUCT &amp; QUOTIENT LAWS</text>' +
      '<text x="165" y="98" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">√a × √b  =  √(a × b)</text>' +
      '<text x="165" y="120" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">√a ÷ √b  =  √(a ÷ b)</text>' +
      '<text x="165" y="144" text-anchor="middle" fill="#15803d" font-size="11.2" font-weight="800">Ex: √2 × √8 = √16 = 4</text>' +
      '<rect x="326" y="52" width="298" height="114" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>' +
      '<text x="475" y="74" text-anchor="middle" fill="#5b21b6" font-size="11.5" font-weight="800">RATIONALIZING &amp; SIMPLIFYING</text>' +
      '<text x="475" y="98" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">a/√b  =  (a√b) / b   (Ex: 6/√3 = 2√3)</text>' +
      '<text x="475" y="120" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">√18 = √(9×2) = 3√2</text>' +
      '<text x="475" y="144" text-anchor="middle" fill="#b91c1c" font-size="11.2" font-weight="800">(√a+b)(√a−b) = a − b²</text>',
      'TRAP: √(a + b) ≠ √a + √b  (Always test: √(9+16) = 5, NOT 3+4 = 7!)',
      210
    ),

    negatives: wrapCard(
      'SCERT Class 9 Negative Numbers sign rules and number line',
      'CLASS 9 SCERT • NEGATIVE NUMBERS (നെഗറ്റീവ് സംഖ്യകൾ)',
      '<rect x="16" y="52" width="298" height="114" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="165" y="74" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">MULTIPLY &amp; DIVIDE SIGNS</text>' +
      '<text x="165" y="97" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">(+) × (+) = (+)   |   (−) × (−) = (+)</text>' +
      '<text x="165" y="121" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="800">(+) × (−) = (−)   |   (−) × (+) = (−)</text>' +
      '<text x="165" y="145" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Same signs → +   |   Different signs → −</text>' +
      '<rect x="326" y="52" width="298" height="114" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
      '<text x="475" y="74" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">SUBTRACTION &amp; POWERS</text>' +
      '<text x="475" y="98" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">a − (−b)  =  a + b   (−8−(−12)=4)</text>' +
      '<text x="475" y="121" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="800">(−3)² = +9   (even power → +)</text>' +
      '<text x="475" y="145" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">−3² = −9   (brackets change sign!)</text>',
      'Number Line Rule: Moving RIGHT adds (+), moving LEFT subtracts (−)',
      210
    ),

    circleMeasures: wrapCard(
      'SCERT Class 9 Circle Measures circumference, area, arc and sector',
      'CLASS 9 SCERT • CIRCLE MEASURES (വൃത്ത അളവുകൾ)',
      '<circle cx="102" cy="112" r="50" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<path d="M102 112 L102 62 A50 50 0 0 1 146 88 Z" fill="#fde68a" stroke="#d97706" stroke-width="2"/>' +
      '<text x="118" y="95" fill="#92400e" font-size="10.5" font-weight="800">θ°</text>' +
      '<text x="84" y="125" fill="#1e3a8a" font-size="11" font-weight="800">r</text>' +
      '<rect x="176" y="52" width="448" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="196" y="77" fill="#0f172a" font-size="11.8" font-weight="800">Circumference (ചുറ്റളവ്):   C = 2πr = πd</text>' +
      '<text x="196" y="100" fill="#0f172a" font-size="11.8" font-weight="800">Area (വിസ്തീർണ്ണം):         A = πr²</text>' +
      '<text x="196" y="123" fill="#166534" font-size="11.5" font-weight="800">Arc Length (ചാപനീളം):     l = (θ / 360) × 2πr</text>' +
      '<text x="196" y="146" fill="#92400e" font-size="11.5" font-weight="800">Sector Area:               (θ / 360) × πr²  =  ½lr</text>',
      'Scaling Law: Double radius (2r) ⇒ Circumference ×2, Area ×4 (since A ∝ r²)!',
      210
    ),

    realLine: wrapCard(
      'SCERT Class 9 Real Numbers absolute value distance and midpoint',
      'CLASS 9 SCERT • REAL NUMBERS (യഥാർത്ഥ സംഖ്യകൾ)',
      '<line x1="48" y1="96" x2="592" y2="96" stroke="#1e3a8a" stroke-width="3"/>' +
      '<circle cx="150" cy="96" r="6" fill="#dc2626"/><text x="150" y="118" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">x = −3</text>' +
      '<circle cx="320" cy="96" r="6" fill="#16a34a"/><text x="320" y="118" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Midpoint = 1</text>' +
      '<circle cx="490" cy="96" r="6" fill="#2563eb"/><text x="490" y="118" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">y = 5</text>' +
      '<path d="M150 74 Q320 46 490 74" fill="none" stroke="#d97706" stroke-width="2.2"/>' +
      '<text x="320" y="64" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Distance = |y − x| = |5 − (−3)| = 8</text>' +
      '<rect x="28" y="130" width="286" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="171" y="152" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">|a| ≥ 0 always  (|−7.5| = 7.5)</text>' +
      '<rect x="326" y="130" width="286" height="36" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
      '<text x="469" y="152" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Midpoint = (x + y) ÷ 2</text>',
      'Tip: Between 2 and 3? Square them → 4 and 9 ⇒ √5, √6, √7, √8 lie strictly inside!',
      210
    ),

    polys: wrapCard(
      'SCERT Polynomials degree, exponents, Remainder and Factor Theorem',
      'SCERT • POLYNOMIALS (ബഹുപദങ്ങൾ) — DEGREE &amp; FACTOR RULE',
      '<rect x="16" y="52" width="298" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">POLYNOMIAL CHECKLIST</text>' +
      '<text x="165" y="96" text-anchor="middle" fill="#15803d" font-size="11.2" font-weight="800">✓ Powers: 0, 1, 2, 3… (whole numbers)</text>' +
      '<text x="165" y="118" text-anchor="middle" fill="#b91c1c" font-size="11.2" font-weight="800">✗ NOT poly: 1/x, √x, x⁻²</text>' +
      '<text x="165" y="142" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Degree = highest power | const 7 ⇒ deg 0</text>' +
      '<rect x="326" y="52" width="298" height="114" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
      '<text x="475" y="74" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">REMAINDER &amp; FACTOR THEOREM</text>' +
      '<text x="475" y="96" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">Divide p(x) by (x − a) ⇒ Rem = p(a)</text>' +
      '<text x="475" y="118" text-anchor="middle" fill="#15803d" font-size="11.2" font-weight="800">If p(a) = 0 ⇒ (x − a) is a FACTOR!</text>' +
      '<text x="475" y="142" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Sum of coeffs = p(1)  |  Const = p(0)</text>',
      'TRAP: For divisor (x + 3), flip sign and evaluate p(−3), NOT p(+3)!',
      210
    ),

    chordBisect: wrapCard(
      'SCERT Class 9 Parts of Circles perpendicular from centre bisects chord',
      'CLASS 9 SCERT • PARTS OF CIRCLES (വൃത്തഭാഗങ്ങൾ)',
      '<circle cx="145" cy="112" r="54" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/>' +
      '<line x1="99" y1="138" x2="191" y2="138" stroke="#dc2626" stroke-width="2.8"/>' +
      '<line x1="145" y1="112" x2="145" y2="138" stroke="#16a34a" stroke-width="2.4"/>' +
      '<line x1="145" y1="112" x2="191" y2="138" stroke="#2563eb" stroke-width="2.4"/>' +
      '<circle cx="145" cy="112" r="3.5" fill="#0f172a"/>' +
      '<text x="132" y="106" fill="#0f172a" font-size="11" font-weight="800">O</text>' +
      '<text x="132" y="130" fill="#15803d" font-size="11" font-weight="800">d</text>' +
      '<text x="174" y="121" fill="#1e3a8a" font-size="11" font-weight="800">r</text>' +
      '<text x="168" y="153" text-anchor="middle" fill="#b91c1b" font-size="10.5" font-weight="800">c/2</text>' +
      '<rect x="236" y="52" width="388" height="114" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="430" y="76" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">PYTHAGORAS CHORD FORMULA</text>' +
      '<text x="430" y="102" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">r²  =  d² + (c / 2)²</text>' +
      '<text x="430" y="126" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Equal chords ⇔ Equal distance from centre O</text>' +
      '<text x="430" y="148" text-anchor="middle" fill="#b91c1b" font-size="11" font-weight="800">Longest chord = Diameter (2r)</text>',
      'Ex: r = 5 cm, d = 3 cm ⇒ half-chord = √(25−9) = 4 cm ⇒ FULL chord = 8 cm!',
      210
    ),

    polyGraph: wrapCard(
      'SCERT Class 9 Polynomial Pictures straight line graph and intercepts',
      'CLASS 9 SCERT • POLYNOMIAL PICTURES (ബഹുപദ ചിത്രങ്ങൾ)',
      '<line x1="40" y1="128" x2="210" y2="128" stroke="#334155" stroke-width="2"/>' +
      '<line x1="90" y1="54" x2="90" y2="162" stroke="#334155" stroke-width="2"/>' +
      '<line x1="46" y1="154" x2="188" y2="62" stroke="#2563eb" stroke-width="3"/>' +
      '<circle cx="90" cy="126" r="4" fill="#dc2626"/><circle cx="150" cy="87" r="4" fill="#16a34a"/>' +
      '<text x="115" y="110" fill="#b91c1b" font-size="10" font-weight="800">(0, b)</text>' +
      '<text x="195" y="68" fill="#1e3a8a" font-size="10" font-weight="800">y=ax+b</text>' +
      '<rect x="236" y="52" width="388" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="430" y="76" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">DEGREE → GRAPH SHAPE</text>' +
      '<text x="256" y="100" fill="#0f172a" font-size="11.5" font-weight="800">1st degree (ax + b)  →  Straight Line</text>' +
      '<text x="256" y="122" fill="#0f172a" font-size="11.5" font-weight="800">2nd degree (ax²+…)   →  Parabola (U-curve)</text>' +
      '<text x="256" y="144" fill="#166534" font-size="11.2" font-weight="800">y-cut: put x=0  |  x-cut: put y=0</text>',
      'Ex: y = 2x + 3 cuts y-axis at (0, 3)  |  y = x − 5 cuts x-axis at (5, 0)',
      210
    ),

    proportion: wrapCard(
      'SCERT Class 9 Direct and Inverse Proportion comparison',
      'CLASS 9 SCERT • PROPORTION (അനുപാതം) — DIRECT vs INVERSE',
      '<rect x="16" y="52" width="298" height="114" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="165" y="74" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">DIRECT PROPORTION (നേർ അനുപാതം)</text>' +
      '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">y = k·x   ⇔   y / x = k</text>' +
      '<text x="165" y="122" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">x ↑  ⇒  y ↑   (both grow together)</text>' +
      '<text x="165" y="144" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Ex: Books &amp; Cost  |  Time &amp; Distance</text>' +
      '<rect x="326" y="52" width="298" height="114" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
      '<text x="475" y="74" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">INVERSE PROPORTION (വിപരീത അനുപാതം)</text>' +
      '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">x · y = k   ⇔   x₁y₁ = x₂y₂</text>' +
      '<text x="475" y="122" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">x ↑  ⇒  y ↓   (one rises, one falls)</text>' +
      '<text x="475" y="144" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Ex: Speed &amp; Time  |  Workers &amp; Days</text>',
      'Ex: 4 workers → 12 days ⇒ 6 workers → (4 × 12) ÷ 6 = 8 days',
      210
    ),

    quadratic: wrapCard(
      'SCERT SSLC Second Degree Equations formula and discriminant cases',
      'SSLC SCERT • SECOND DEGREE EQUATIONS (രണ്ടാംകൃതി സമവാക്യങ്ങൾ)',
      '<rect x="16" y="52" width="298" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">QUADRATIC FORMULA</text>' +
      '<text x="165" y="98" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">ax² + bx + c = 0   (a ≠ 0)</text>' +
      '<text x="165" y="126" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">x = (−b ± √(b² − 4ac)) / 2a</text>' +
      '<text x="165" y="148" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Completing square: add (b/2)²</text>' +
      '<rect x="326" y="52" width="298" height="114" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
      '<text x="475" y="74" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">DISCRIMINANT  D = b² − 4ac</text>' +
      '<text x="475" y="98" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="800">D &gt; 0  ⇒  2 distinct real roots</text>' +
      '<text x="475" y="121" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">D = 0  ⇒  1 equal real root (−b/2a)</text>' +
      '<text x="475" y="144" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">D &lt; 0  ⇒  No real roots</text>',
      'Sum of roots = −b/a   |   Product of roots = c/a   |   Write equation = 0 first!',
      210
    ),

    stats: wrapCard(
      'SCERT Statistics Mean, Median, Class Mark and Width',
      'SCERT • STATISTICS (സ്ഥിതിവിവരക്കണക്ക്) — MEAN &amp; MEDIAN',
      '<rect x="16" y="52" width="298" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">MEAN &amp; CLASS INTERVAL</text>' +
      '<text x="165" y="98" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">Mean = Sum of Values ÷ Count</text>' +
      '<text x="165" y="121" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">Class Mark = (Lower + Upper) ÷ 2</text>' +
      '<text x="165" y="144" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">Class Width = Upper − Lower</text>' +
      '<rect x="326" y="52" width="298" height="114" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="475" y="74" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">MEDIAN (മധ്യമം)</text>' +
      '<text x="475" y="98" text-anchor="middle" fill="#b91c1c" font-size="11.2" font-weight="800">1. SORT smallest → largest FIRST!</text>' +
      '<text x="475" y="121" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">Odd n: middle value ((n+1)/2 th)</text>' +
      '<text x="475" y="144" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">Even n: average of 2 middle terms</text>',
      'Total Sum = Mean × Count  (Ex: Mean of 4 nos = 15 ⇒ Sum = 60)',
      210
    )
  };

  var MAP = {
    /* --- SSLC fallback map (all 13 chapters covered with SVG) --- */
    'sslc-ch1': { svg: SVG.ap, mlTip: '<strong>⚠️ SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> പൊതുവ്യത്യാസം <em>d</em> നെഗറ്റീവ് ആകാം! രണ്ട് പദങ്ങൾക്കിടയിലെ സ്ഥാന വ്യത്യാസം × d = പദങ്ങളുടെ വ്യത്യാസം.', enTip: '<strong>⚠️ SSLC Board Tip:</strong> Always check if <em>d</em> is positive, zero, or negative. Jump formula: <code>(xₙ − xₘ) ÷ (n − m) = d</code>!' },
    'sslc-ch2': { svg: SVG.circleAngles, mlTip: '<strong>⚠️ SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> ചക്രീയ ചതുർഭുജത്തിന്റെ നാലു മൂലകളും വൃത്തത്തിലാണെങ്കിൽ എതിർകോണുകളുടെ തുക എപ്പോഴും <strong>180°</strong>!', enTip: '<strong>⚠️ Cyclic Quad Rule:</strong> All 4 vertices on a circle ⇒ opposite angles ALWAYS add up to <strong>180°</strong>!' },
    'sslc-ch3': { svg: SVG.ap, mlTip: '<strong>⚡ ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> <em>xₙ = an + b</em> ആണെങ്കിൽ <strong>d = a</strong> ഉം <strong>x₁ = a + b</strong> ഉം ഉടനെ കണ്ടെത്താം!', enTip: '<strong>⚡ Instant Trick:</strong> If <code>xₙ = an + b</code>, then common difference <strong>d = a</strong> and first term <strong>x₁ = a + b</strong>!' },
    'sslc-ch4': { svg: SVG.prob, mlTip: '<strong>🎲 SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> 1 നാണയം = 2, 2 നാണയം = 4, 1 പകിട = 6, 2 പകിട = 36! സാധ്യത 0–1 ഇടയിൽ മാത്രം.', enTip: '<strong>🎲 Remember:</strong> Probability is ALWAYS between <strong>0 and 1</strong> (never negative, never &gt; 1)!' },
    'sslc-ch5': { svg: SVG.quadratic, mlTip: '<strong>📌 SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> D = b² − 4ac! D &gt; 0 ⇒ 2 വ്യത്യസ്ത മൂലങ്ങൾ · D = 0 ⇒ തുല്യ മൂലങ്ങൾ · D &lt; 0 ⇒ യഥാർത്ഥ മൂലമില്ല.', enTip: '<strong>📌 Discriminant Trap (D = b² − 4ac):</strong> Always move terms to one side (= 0) before reading <em>a, b, c</em>!' },
    'sslc-ch6': { svg: SVG.trig, mlTip: '<strong>📐 SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> 30°–60°–90° ⇒ <strong>1 : √3 : 2</strong> | 45°–45°–90° ⇒ <strong>1 : 1 : √2</strong>.', enTip: '<strong>📐 Golden Ratios:</strong> 30°–60°–90° ⇒ <strong>1 : √3 : 2</strong> | 45°–45°–90° ⇒ <strong>1 : 1 : √2</strong>.' },
    'sslc-ch7': { svg: SVG.coords, mlTip: '<strong>📍 SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> x-അക്ഷത്തിൽ <strong>y = 0</strong>, y-അക്ഷത്തിൽ <strong>x = 0</strong>!', enTip: '<strong>📍 On Axes:</strong> On x-axis, <strong>y = 0</strong>; on y-axis, <strong>x = 0</strong>.' },
    'sslc-ch8': { svg: SVG.tangent, mlTip: '<strong>⚠️ SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> ബാഹ്യബിന്ദുവിൽ നിന്ന് വരയ്ക്കുന്ന രണ്ട് തൊടുവരകളുടെ നീളം തുല്യം (<strong>PA = PB</strong>); OP ആണ് കർണ്ണം!', enTip: '<strong>⚠️ Key Theorem:</strong> Radius is perpendicular to tangent (90°), OP is hypotenuse, and external tangents satisfy <strong>PA = PB</strong>.' },
    'sslc-ch9': { svg: SVG.polys, mlTip: '<strong>✅ SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> (x + a) കൊണ്ട് ഹരിക്കുമ്പോൾ ശിഷ്ടം <strong>p(−a)</strong> ആണ്, p(+a) അല്ല!', enTip: '<strong>✅ Factor Theorem Trap:</strong> For divisor <code>(x + a)</code>, flip the sign and plug in <strong>p(−a)</strong>!' },
    'sslc-ch10': { svg: SVG.chords, mlTip: '<strong>⭕ SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> വൃത്തത്തിനുള്ളിൽ മുറിക്കുന്ന രണ്ട് ഞാണുകൾക്ക് <strong>PA × PB = PC × PD</strong>.', enTip: '<strong>⭕ Chord Product Rule:</strong> For two chords crossing at P inside a circle, <strong>PA × PB = PC × PD</strong>.' },
    'sslc-ch11': { svg: SVG.coords, mlTip: '<strong>📊 SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> ചരിവിൽ എപ്പോഴും മുകളിൽ y-വ്യത്യാസം (y₂ − y₁) ഇടുക!', enTip: '<strong>📊 Slope Trap:</strong> Always put <code>(y₂ − y₁)</code> on TOP — rise over run!' },
    'sslc-ch12': { svg: SVG.solids, mlTip: '<strong>🔺 SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> സമചതുര പിരമിഡ് <strong>l² = h² + (a/2)²</strong> · വൃത്തസ്തൂപിക <strong>l² = h² + r²</strong>.', enTip: '<strong>🔺 Slant Height (l):</strong> Square pyramid <code>l² = h² + (a/2)²</code> · Cone <code>l² = h² + r²</code>.' },
    'sslc-ch13': { svg: SVG.stats, mlTip: '<strong>📈 SSLC Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> മധ്യമം കാണാൻ ആദ്യം സംഖ്യകൾ ചെറുതിൽ നിന്ന് വലുതിലേക്ക് (ആരോഹണക്രമത്തിൽ) എഴുതുക!', enTip: '<strong>📈 Median Trap:</strong> ALWAYS sort data smallest → largest before finding the middle value!' },

    /* --- ALL 15 Class 9 SCERT chapters (100% covered with strict-XML SVGs + traps) --- */
    'c9-ch1': { svg: SVG.pairs, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> രണ്ട് സമവാക്യങ്ങൾ കുറയ്ക്കുമ്പോൾ രണ്ടാമത്തെ സമവാക്യത്തിലെ എല്ലാ ചിഹ്നങ്ങളും മാറ്റാൻ മറക്കരുത്!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> When subtracting equations, flip the sign of EVERY term in the bottom equation!' },
    'c9-ch2': { svg: SVG.irrat, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> √4 = 2 ഉം √9 = 3 ഉം പരിമേയ സംഖ്യകളാണ്; പൂർണ്ണവർഗ്ഗമല്ലാത്തവയുടെ വർഗ്ഗമൂലം മാത്രം അപരിമേയമാണ്!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> √4 = 2 and √9 = 3 are rational! Only non-perfect-square roots like √2, √3, √5 are irrational.' },
    'c9-ch3': { svg: SVG.parallel, mlTip: '<strong>∥ ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> മൂന്ന് സമാന്തരവരകൾ ഏത് മുറിക്കുന്ന വരയെയും ഒരേ അനുപാതത്തിൽ ഭാഗിക്കുന്നു; മധ്യബിന്ദുക്കളെ യോജിപ്പിക്കുന്ന വര മൂന്നാം വശത്തിന്റെ പകുതിയാണ്!', enTip: '<strong>∥ Parallel Lines:</strong> Three or more parallel lines divide any transversal in the <strong>same ratio</strong>; Midpoint line = half the base!' },
    'c9-ch4': { svg: SVG.identities, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> (x + 5)² = x² + 10x + 25; നടുവിലുള്ള <strong>2ab</strong> പദം ഒരിക്കലും വിട്ടുപോകരുത്!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> Never forget the middle term! <code>(x + 5)² = x² + 10x + 25</code>, NOT <code>x² + 25</code>!' },
    'c9-ch5': { svg: SVG.surds, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> √a × √b = √(ab) ശരിയാണ്, പക്ഷേ √(a + b) ≠ √a + √b!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> <code>√a × √b = √(ab)</code> works, but NEVER split addition: <code>√(9 + 16) = 5 ≠ 3 + 4</code>!' },
    'c9-ch6': { svg: SVG.parallel, mlTip: '<strong>△ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> വശങ്ങളുടെ അനുപാതം 2 : 3 ആണെങ്കിൽ ചുറ്റളവ് അനുപാതം 2 : 3 ഉം, വിസ്തീർണ്ണ അനുപാതം <strong>4 : 9</strong> ഉം ആയിരിക്കും!', enTip: '<strong>△ Exam Trap / Memory Tip:</strong> Side ratio <code>2 : 3</code> ⇒ Perimeter ratio <code>2 : 3</code>, Area ratio <strong><code>2² : 3² = 4 : 9</code></strong>!' },
    'c9-ch7': { svg: SVG.negatives, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> രണ്ട് നെഗറ്റീവ് സംഖ്യകളുടെ ഗുണനഫലം പോസിറ്റീവ് ആണ്: (−6) × (−5) = +30; (−3)² = +9!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> Negative × Negative = Positive! Always bracket negatives when squaring: <code>(−3)² = +9</code>.' },
    'c9-ch8': { svg: SVG.circleMeasures, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> വ്യാസം (d) തന്നാൽ ആദ്യം ആരം (r = d ÷ 2) കണ്ടെത്തുക! ആരം ഇരട്ടിച്ചാൽ വിസ്തീർണ്ണം 4 മടങ്ങാകും.', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> Given diameter? Halve it to get <code>r = d ÷ 2</code> first! Doubling <em>r</em> multiplies Area by <strong>4</strong>.' },
    'c9-ch9': { svg: SVG.realLine, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> −3 ഉം 5 ഉം തമ്മിലുള്ള ദൂരം |5 − (−3)| = 8 ആണ്; ദൂരം ഒരിക്കലും നെഗറ്റീവ് ആവില്ല!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> Distance is ALWAYS non-negative: <code>|5 − (−3)| = |8| = 8</code> (never 2 or −8)!' },
    'c9-ch10': { svg: SVG.polys, mlTip: '<strong>📘 Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> ചരത്തിന്റെ കൃതികൾ എല്ലാം പൂർണ്ണസംഖ്യകൾ (0, 1, 2, 3…) ആയിരിക്കണം; p(x)=7 എന്ന സ്ഥിരബഹുപദത്തിന്റെ കൃതി <strong>0</strong> ആണ്.', enTip: '<strong>📘 Exam Trap / Memory Tip:</strong> Variable exponents must be whole numbers (0, 1, 2, 3…). Constant polynomial <code>7</code> has degree <strong>0</strong>!' },
    'c9-ch11': { svg: SVG.chordBisect, mlTip: '<strong>⭕ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> പൈതഗോറസ് നിയമം തരുന്നത് ഞാണിന്റെ <strong>പകുതി</strong> മാത്രമാണ് — മുഴുവൻ ഞാണിന്റെ നീളത്തിന് 2 കൊണ്ട് ഗുണിക്കുക!', enTip: '<strong>⭕ Exam Trap / Memory Tip:</strong> Pythagoras gives ONLY the <strong>half-chord</strong>! Always multiply by 2 for full chord length.' },
    'c9-ch12': { svg: SVG.solids, mlTip: '<strong>📦 ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> പ്രിസത്തിന്റെ വ്യാപ്തം = <strong>പാദവിസ്തീർണ്ണം × ഉയരം</strong> · പാർശ്വതലവിസ്തീർണ്ണം = <strong>പാദചുറ്റളവ് × ഉയരം</strong>.', enTip: '<strong>📦 Prisms:</strong> Volume = <code>Base Area × Height</code> · LSA = <code>Base Perimeter × Height</code>. Check cm³ vs cm²!' },
    'c9-ch13': { svg: SVG.polyGraph, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> y-അക്ഷത്തിൽ മുറിക്കുന്ന ബിന്ദുവിൽ x = 0 ആണ്; (0, 3) എന്നും (3, 0) എന്നും മാറിപ്പോകരുത്!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> On the y-axis, <code>x = 0</code> ⇒ <code>(0, b)</code>. On the x-axis, <code>y = 0</code> ⇒ <code>(a, 0)</code>!' },
    'c9-ch14': { svg: SVG.proportion, mlTip: '<strong>⚠️ Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> ജോലിക്കാർ കൂടിയാൽ ദിവസങ്ങൾ കുറയും — അത് <strong>വിപരീത അനുപാതം</strong> (x₁y₁ = x₂y₂) ആണ്!', enTip: '<strong>⚠️ Exam Trap / Memory Tip:</strong> More workers = FEWER days ⇒ INVERSE proportion (<code>x₁y₁ = x₂y₂</code>), NOT cross-multiply!' },
    'c9-ch15': { svg: SVG.stats, mlTip: '<strong>📊 Exam Trap / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> വർഗ്ഗമധ്യം = (താഴ്ന്ന അതിര് + ഉയർന്ന അതിര്) ÷ 2; വർഗ്ഗവ്യത്യാസം = ഉയർന്ന അതിര് − താഴ്ന്ന അതിര്.', enTip: '<strong>📊 Exam Trap / Memory Tip:</strong> Class mark = average of limits <code>(L+U)/2</code>; Class width = difference <code>U − L</code>!' }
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
      (extra ? '<div class="sr-callout is-red">' + (isMl ? extra.mlTip : extra.enTip) + '</div>' : '') +
    '</section>';
    return html;
  };
})();
