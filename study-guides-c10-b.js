/* DP MATH WORLD — CBSE Class 10 Board Special Visual Guides: Chapters 8–14 (study-guides-c10-b.js)
 * Real Numbers-level zero-to-hero guides with custom SVG diagrams, step-by-step solved NCERT examples,
 * comparison tables, board traps, and interactive tap-to-reveal self-check questions.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  window.DP_STUDY_REGISTER([
    /* ============ CHAPTER 8: INTRODUCTION TO TRIGONOMETRY ============ */
    {
      match: /chapter\s*8\s*:\s*introduction to trig|^introduction to trig/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 8 · TRIGONOMETRY (12 MARKS) · ⭐ BOARD FOCUS',
      title: 'Introduction to Trigonometry — Complete Visual Guide',
      subtitle: 'Right-triangle SVG showing Opposite/Adjacent/Hypotenuse, SOH-CAH-TOA, full value table & 3 identities.',
      readTime: '8–9 min visual read',
      topics: ['Opp / Adj / Hyp SVG', '6 Ratios', '0°–90° Table', '√n/2 Trick', '3 Identities'],
      html: function () {
        return '' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Board 1-Page Revision Poster for Chapter 8 Introduction to Trigonometry" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">' +
          '<rect x="1" y="1" width="638" height="258" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
          '<rect x="10" y="10" width="620" height="44" rx="10" fill="#0f234c"/>' +
          '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="44" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">Ch 8: Introduction to Trigonometry — Ratios, Table &amp; Identities</text>' +

          '<rect x="10" y="62" width="194" height="142" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<text x="107" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="900">1. 6 TRIG RATIOS</text>' +
          '<polygon points="24,132 82,132 82,92" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.6"/>' +
          '<rect x="74" y="124" width="8" height="8" fill="none" stroke="#334155" stroke-width="1.1"/>' +
          '<text x="36" y="128" fill="#c2410c" font-size="9" font-weight="900">θ</text>' +
          '<text x="53" y="142" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">A (Base)</text>' +
          '<text x="86" y="114" fill="#15803d" font-size="8.5" font-weight="800">O</text>' +
          '<text x="45" y="108" fill="#dc2626" font-size="8.5" font-weight="800">H</text>' +
          '<text x="104" y="99" fill="#0f172a" font-size="9" font-weight="800">sin θ = O/H</text>' +
          '<text x="104" y="113" fill="#0f172a" font-size="9" font-weight="800">cos θ = A/H</text>' +
          '<text x="104" y="127" fill="#0f172a" font-size="9" font-weight="800">tan θ = O/A</text>' +
          '<text x="104" y="141" fill="#475569" font-size="8.5" font-weight="700">cosec = H/O</text>' +
          '<line x1="20" y1="150" x2="194" y2="150" stroke="#bfdbfe" stroke-width="1"/>' +
          '<text x="107" y="165" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">sec θ = H/A  |  cot θ = A/O</text>' +
          '<text x="107" y="180" text-anchor="middle" fill="#1e40af" font-size="9" font-weight="700">tan θ = sin θ / cos θ</text>' +
          '<text x="107" y="195" text-anchor="middle" fill="#1e40af" font-size="9" font-weight="700">cot θ = cos θ / sin θ</text>' +

          '<rect x="212" y="62" width="216" height="142" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>' +
          '<text x="320" y="79" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="900">2. STANDARD ANGLES (0°–90°)</text>' +
          '<rect x="220" y="86" width="200" height="18" rx="4" fill="#fef08a"/>' +
          '<text x="239" y="99" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="900">θ</text>' +
          '<text x="272" y="99" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="900">0°</text>' +
          '<text x="305" y="99" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="900">30°</text>' +
          '<text x="340" y="99" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="900">45°</text>' +
          '<text x="375" y="99" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="900">60°</text>' +
          '<text x="405" y="99" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="900">90°</text>' +
          '<text x="239" y="119" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="800">sin</text>' +
          '<text x="272" y="119" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">0</text>' +
          '<text x="305" y="119" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1/2</text>' +
          '<text x="340" y="119" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1/√2</text>' +
          '<text x="375" y="119" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">√3/2</text>' +
          '<text x="405" y="119" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1</text>' +
          '<line x1="222" y1="126" x2="418" y2="126" stroke="#fde047" stroke-width="1"/>' +
          '<text x="239" y="140" text-anchor="middle" fill="#15803d" font-size="9" font-weight="800">cos</text>' +
          '<text x="272" y="140" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1</text>' +
          '<text x="305" y="140" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">√3/2</text>' +
          '<text x="340" y="140" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1/√2</text>' +
          '<text x="375" y="140" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1/2</text>' +
          '<text x="405" y="140" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">0</text>' +
          '<line x1="222" y1="147" x2="418" y2="147" stroke="#fde047" stroke-width="1"/>' +
          '<text x="239" y="161" text-anchor="middle" fill="#b91c1c" font-size="9" font-weight="800">tan</text>' +
          '<text x="272" y="161" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">0</text>' +
          '<text x="305" y="161" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1/√3</text>' +
          '<text x="340" y="161" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">1</text>' +
          '<text x="375" y="161" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">√3</text>' +
          '<text x="405" y="161" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="800">N.D.</text>' +
          '<rect x="224" y="172" width="192" height="22" rx="6" fill="#fef9c3" stroke="#facc15" stroke-width="1"/>' +
          '<text x="320" y="186" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="800">sin θ = √n/2  (n = 0, 1, 2, 3, 4)</text>' +

          '<rect x="436" y="62" width="194" height="142" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
          '<text x="533" y="79" text-anchor="middle" fill="#166534" font-size="10" font-weight="900">3. KEY RELATIONS &amp; RANGE</text>' +
          '<text x="448" y="99" fill="#0f172a" font-size="9.5" font-weight="700">• sin θ · cosec θ = 1</text>' +
          '<text x="448" y="116" fill="#0f172a" font-size="9.5" font-weight="700">• cos θ · sec θ = 1</text>' +
          '<text x="448" y="133" fill="#0f172a" font-size="9.5" font-weight="700">• tan θ · cot θ = 1</text>' +
          '<line x1="446" y1="143" x2="620" y2="143" stroke="#bbf7d0" stroke-width="1"/>' +
          '<text x="448" y="159" fill="#0f172a" font-size="9.2" font-weight="700">• 0 ≤ sin θ, cos θ ≤ 1</text>' +
          '<text x="448" y="175" fill="#0f172a" font-size="9.2" font-weight="700">• sec θ ≥ 1, cosec θ ≥ 1</text>' +
          '<text x="448" y="191" fill="#15803d" font-size="9.2" font-weight="800">• sin θ = cos θ at θ = 45°</text>' +

          '<rect x="10" y="212" width="620" height="38" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>' +
          '<text x="320" y="227" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="900" letter-spacing="0.6">3 PYTHAGOREAN IDENTITIES (MEMORIZE!)</text>' +
          '<text x="320" y="243" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="900">sin²θ + cos²θ = 1    |    1 + tan²θ = sec²θ  (sec²θ − tan²θ = 1)    |    1 + cot²θ = cosec²θ</text>' +
        '</svg>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Side Names Depend on Angle θ! (Visual SVG)</h4><p>The <strong>Hypotenuse</strong> is always opposite 90°. The side <em>facing</em> θ is <strong>Opposite</strong>; the side <em>touching</em> θ is <strong>Adjacent</strong>.</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Right triangle showing Opposite, Adjacent and Hypotenuse relative to theta">' +
            '<polygon points="90,140 310,140 310,28" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
            '<rect x="292" y="122" width="18" height="18" fill="none" stroke="#334155" stroke-width="1.8"/>' +
            '<path d="M 132 140 A 42 42 0 0 0 126 121" fill="none" stroke="#ea580c" stroke-width="2.5"/>' +
            '<text x="142" y="132" fill="#c2410c" font-size="14" font-weight="900">θ</text>' +
            '<text x="200" y="158" text-anchor="middle" fill="#1e40af" font-size="12.5" font-weight="800">Adjacent (Base)</text>' +
            '<text x="322" y="88" fill="#15803d" font-size="12.5" font-weight="800">Opposite (Perp)</text>' +
            '<text x="176" y="72" fill="#dc2626" font-size="12.5" font-weight="800">Hypotenuse</text>' +
            '<rect x="405" y="18" width="220" height="130" rx="12" fill="#0f234c" stroke="#f59e0b" stroke-width="2"/>' +
            '<text x="515" y="42" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="800">SOH · CAH · TOA</text>' +
            '<text x="515" y="66" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">sin θ = O/H  ↔  cosec θ = H/O</text>' +
            '<text x="515" y="90" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">cos θ = A/H  ↔  sec θ = H/A</text>' +
            '<text x="515" y="114" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">tan θ = O/A  ↔  cot θ = A/O</text>' +
            '<text x="515" y="136" text-anchor="middle" fill="#93c5fd" font-size="11" font-weight="700">tan θ = sin θ / cos θ</text>' +
          '</svg></div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Complete Standard Angles Table (0° – 90°)</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Ratio</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody>' +
            '<tr><td><strong>sin θ</strong></td><td>0</td><td>½</td><td>1/√2</td><td>√3/2</td><td>1</td></tr>' +
            '<tr><td><strong>cos θ</strong></td><td>1</td><td>√3/2</td><td>1/√2</td><td>½</td><td>0</td></tr>' +
            '<tr><td><strong>tan θ</strong></td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>Not def.</td></tr>' +
            '<tr><td><strong>cosec θ</strong></td><td>Not def.</td><td>2</td><td>√2</td><td>2/√3</td><td>1</td></tr>' +
            '<tr><td><strong>sec θ</strong></td><td>1</td><td>2/√3</td><td>√2</td><td>2</td><td>Not def.</td></tr>' +
            '<tr><td><strong>cot θ</strong></td><td>Not def.</td><td>√3</td><td>1</td><td>1/√3</td><td>0</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>✋ 5-Second Memory Trick:</strong> Write <code>√0/2, √1/2, √2/2, √3/2, √4/2</code> → gives <strong>sin θ</strong>! Flip the order for <strong>cos θ</strong>! Divide sin ÷ cos for <strong>tan θ</strong>!</div>' +
          '<div class="sr-formula-banner">sin²θ + cos²θ = 1 &nbsp;|&nbsp; 1 + tan²θ = sec²θ &nbsp;|&nbsp; 1 + cot²θ = cosec²θ</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Trap:</strong> <code>sin(A + B)</code> is <strong>NOT</strong> equal to <code>sin A + sin B</code>! (Test A = 30°, B = 60°: sin 90° = 1, but ½ + √3/2 ≈ 1.37!)</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> <code>sin²θ</code> means <code>(sin θ)²</code>, <strong>NOT</strong> <code>sin(θ²)</code> — and never cancel <code>sin</code> from <code>sin A / sin B</code> (it is a function, not multiplication)! Memory trick: <em>“Some People Have, Curly Brown Hair, Through Proper Brushing”</em> (sin = P/H, cos = B/H, tan = P/B).</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. Evaluate: 2 tan²45° + cos²30° − sin²60°.</summary><p><strong>Answer: 2!</strong> <code>2(1)² + (√3/2)² − (√3/2)² = 2 + 0 = 2</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. If sin A = 3/5, find cos A and tan A.</summary><p><strong>Answer:</strong> Adjacent = √(5² − 3²) = 4 ⇒ <strong>cos A = 4/5, tan A = 3/4</strong>.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 9: SOME APPLICATIONS OF TRIGONOMETRY ============ */
    {
      match: /chapter\s*9\s*:\s*some applications|applications of trig/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 9 · HEIGHTS & DISTANCES (12 MARKS) · ⭐ BOARD FOCUS',
      title: 'Some Applications of Trigonometry — Visual Guide',
      subtitle: 'Angle of Elevation vs Depression SVG, 3-step drawing blueprint & double-triangle examples.',
      readTime: '6–7 min visual read',
      topics: ['Elevation vs Depression', '3-Step Method', '30°/45°/60° Ratios', 'Double Triangle'],
      html: function () {
        return '' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Board 1-Page Revision Poster for Chapter 9 Some Applications of Trigonometry" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">' +
          '<rect x="1" y="1" width="638" height="248" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
          '<rect x="10" y="10" width="620" height="44" rx="10" fill="#0f234c"/>' +
          '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="44" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">Ch 9: Heights &amp; Distances — Elevation, Depression &amp; Shortcuts</text>' +

          '<rect x="10" y="62" width="200" height="136" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<text x="110" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="900">1. HORIZONTAL RULE</text>' +
          '<line x1="24" y1="164" x2="192" y2="164" stroke="#475569" stroke-width="2"/>' +
          '<rect x="158" y="96" width="20" height="68" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>' +
          '<line x1="42" y1="164" x2="158" y2="96" stroke="#2563eb" stroke-width="2.2"/>' +
          '<line x1="88" y1="96" x2="158" y2="96" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>' +
          '<path d="M 68 164 A 26 26 0 0 0 64 151" fill="none" stroke="#16a34a" stroke-width="2"/>' +
          '<text x="72" y="157" fill="#15803d" font-size="8.5" font-weight="800">Elev. θ</text>' +
          '<path d="M 134 96 A 24 24 0 0 0 137 109" fill="none" stroke="#dc2626" stroke-width="2"/>' +
          '<text x="86" y="110" fill="#991b1b" font-size="8.5" font-weight="800">Dep. θ</text>' +
          '<text x="184" y="133" fill="#0f172a" font-size="8.5" font-weight="800">h</text>' +
          '<text x="100" y="176" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">d (ground)</text>' +
          '<text x="110" y="190" text-anchor="middle" fill="#1e40af" font-size="9" font-weight="800">∠Elev = ∠Dep (alt. interior)</text>' +

          '<rect x="220" y="62" width="200" height="136" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>' +
          '<text x="320" y="79" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="900">2. FAST △ RATIOS (h : d : hyp)</text>' +
          '<rect x="230" y="88" width="180" height="24" rx="6" fill="#fef9c3" stroke="#facc15" stroke-width="1"/>' +
          '<text x="320" y="104" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">30° → 1 : √3 : 2   (d = h√3)</text>' +
          '<rect x="230" y="117" width="180" height="24" rx="6" fill="#fef9c3" stroke="#facc15" stroke-width="1"/>' +
          '<text x="320" y="133" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">45° → 1 : 1 : √2   (h = d)</text>' +
          '<rect x="230" y="146" width="180" height="24" rx="6" fill="#fef9c3" stroke="#facc15" stroke-width="1"/>' +
          '<text x="320" y="162" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">60° → √3 : 1 : 2   (h = d√3)</text>' +
          '<text x="320" y="187" text-anchor="middle" fill="#854d0e" font-size="9.2" font-weight="800">√2 ≈ 1.414   |   √3 ≈ 1.732</text>' +

          '<rect x="430" y="62" width="200" height="136" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
          '<text x="530" y="79" text-anchor="middle" fill="#166534" font-size="10" font-weight="900">3. PICK THE RIGHT RATIO</text>' +
          '<text x="442" y="100" fill="#0f172a" font-size="9.5" font-weight="800">• Height &amp; Base → tan θ = h/d</text>' +
          '<text x="442" y="119" fill="#0f172a" font-size="9.5" font-weight="800">• Height &amp; Slant → sin θ = h/l</text>' +
          '<text x="442" y="138" fill="#0f172a" font-size="9.5" font-weight="800">• Base &amp; Slant → cos θ = d/l</text>' +
          '<line x1="440" y1="149" x2="620" y2="149" stroke="#bbf7d0" stroke-width="1"/>' +
          '<text x="530" y="165" text-anchor="middle" fill="#166534" font-size="9" font-weight="800">2-Angle (same side, θ₁ &lt; θ₂):</text>' +
          '<text x="530" y="182" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">d = h (cot θ₁ − cot θ₂)</text>' +

          '<rect x="10" y="206" width="620" height="34" rx="9" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>' +
          '<text x="320" y="227" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">EXAM STEPS:  ① Draw labelled figure  →  ② Mark horizontal ∠s  →  ③ Solve &amp; rationalize (1/√3 = √3/3)</text>' +
        '</svg>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Angle of Elevation vs Angle of Depression (SVG!)</h4><p>BOTH angles are ALWAYS measured from the <strong>HORIZONTAL line of sight</strong> — never from the vertical wall/tower!</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Angle of elevation looking up and angle of depression looking down">' +
            '<line x1="90" y1="140" x2="550" y2="140" stroke="#475569" stroke-width="2.5"/>' +
            '<rect x="440" y="28" width="44" height="112" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
            '<line x1="150" y1="140" x2="440" y2="30" stroke="#2563eb" stroke-width="3"/>' +
            '<line x1="250" y1="30" x2="440" y2="30" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,5"/>' +
            '<path d="M 195 140 A 45 45 0 0 0 189 124" fill="none" stroke="#16a34a" stroke-width="2.5"/>' +
            '<text x="205" y="131" fill="#15803d" font-size="11.5" font-weight="800">Elevation (looking UP)</text>' +
            '<path d="M 390 30 A 50 50 0 0 0 398 46" fill="none" stroke="#dc2626" stroke-width="2.5"/>' +
            '<text x="278" y="49" fill="#991b1b" font-size="11.5" font-weight="800">Depression (looking DOWN)</text>' +
            '<text x="495" y="88" fill="#0f172a" font-size="12" font-weight="800">Tower (h)</text>' +
            '<text x="300" y="156" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">Alternate interior angles rule ⇒ Angle of Depression = Angle of Elevation!</text>' +
          '</svg></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>3 Quick Ratio Shortcuts</h5><p><strong>45°:</strong> Height = Distance (tan 45° = 1)<br><strong>30°:</strong> d = h√3 (tan 30° = 1/√3)<br><strong>60°:</strong> h = d√3 (tan 60° = √3)</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>3-Step Exam Blueprint</h5><p>① Draw a neat right triangle.<br>② Label known side &amp; unknown (h / x).<br>③ Pick <code>tan</code> (Opp/Adj) or <code>sin</code> (Opp/Hyp) &amp; solve!</p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Quick Example: Kite string 60 m long at 60° elevation</h5><p><code>sin 60° = h / 60 ⇒ √3/2 = h / 60 ⇒ h = 30√3 m</code> ✓ (Use <code>√3 = 1.732</code> only if asked!)</p></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> NEVER measure Elevation or Depression from the <strong>vertical tower/wall</strong> — always from the <strong>horizontal line</strong>! And if an observer’s eye height (e.g., 1.5 m) is given, <strong>add it back</strong> to get total tower height! Memory trick: <em>“Bigger angle = Closer to the tower!”</em></div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. When the shadow of a pole equals its height, what is the Sun’s angle of elevation?</summary><p><strong>Answer: 45°!</strong> <code>tan θ = h / h = 1 ⇒ θ = 45°</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. From 15 m away, the top of a tower makes 60° elevation. Find height.</summary><p><strong>Answer: 15√3 m (≈ 25.98 m)!</strong> <code>tan 60° = h/15 ⇒ h = 15√3 m</code>.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 10: CIRCLES ============ */
    {
      match: /chapter\s*10\s*:\s*circle/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 10 · GEOMETRY (15 MARKS) · ⭐ BOARD FOCUS',
      title: 'Circles & Tangents — Complete Visual Guide',
      subtitle: 'Secant vs Tangent SVG, OP ⊥ AB (90°), equal external tangents PA = PB & angle sum 180°.',
      readTime: '6–7 min visual read',
      topics: ['Secant vs Tangent', 'Theorem 10.1 (90°)', 'Theorem 10.2 (PA=PB)', '∠AOB + ∠APB = 180°'],
      html: function () {
        return '' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Board 1-Page Revision Poster for Chapter 10 Circles" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">' +
          '<rect x="1" y="1" width="638" height="248" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
          '<rect x="10" y="10" width="620" height="44" rx="10" fill="#0f234c"/>' +
          '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="44" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">Ch 10: Circles — Tangents, Theorems &amp; Pythagorean Triples</text>' +

          '<rect x="10" y="62" width="200" height="136" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<text x="110" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="900">1. TANGENT GEOMETRY</text>' +
          '<circle cx="78" cy="128" r="34" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.8"/>' +
          '<circle cx="78" cy="128" r="2.8" fill="#0f172a"/>' +
          '<text x="64" y="131" fill="#0f172a" font-size="9" font-weight="800">O</text>' +
          '<line x1="78" y1="128" x2="97" y2="100" stroke="#2563eb" stroke-width="1.6"/>' +
          '<line x1="78" y1="128" x2="97" y2="156" stroke="#2563eb" stroke-width="1.6"/>' +
          '<line x1="78" y1="128" x2="176" y2="128" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>' +
          '<line x1="97" y1="100" x2="176" y2="128" stroke="#dc2626" stroke-width="2.2"/>' +
          '<line x1="97" y1="156" x2="176" y2="128" stroke="#dc2626" stroke-width="2.2"/>' +
          '<circle cx="176" cy="128" r="3.2" fill="#dc2626"/>' +
          '<text x="182" y="131" fill="#991b1b" font-size="9.5" font-weight="900">P</text>' +
          '<text x="97" y="91" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-weight="800">A (90°)</text>' +
          '<text x="97" y="170" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-weight="800">B (90°)</text>' +
          '<text x="110" y="188" text-anchor="middle" fill="#0f172a" font-size="8.6" font-weight="800">OA ⊥ PA  •  PA = PB  •  OA²+PA²=OP²</text>' +

          '<rect x="220" y="62" width="200" height="136" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>' +
          '<text x="320" y="79" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="900">2. KEY THEOREMS</text>' +
          '<text x="232" y="99" fill="#0f172a" font-size="9.2" font-weight="700">• Thm 10.1: Radius ⊥ Tangent</text>' +
          '<text x="232" y="116" fill="#0f172a" font-size="9.2" font-weight="700">• Thm 10.2: PA = PB (ext. pt)</text>' +
          '<text x="232" y="133" fill="#0f172a" font-size="9.2" font-weight="800">• ∠AOB + ∠APB = 180°</text>' +
          '<text x="232" y="150" fill="#0f172a" font-size="9.2" font-weight="700">• OP bisects ∠AOB &amp; ∠APB</text>' +
          '<text x="232" y="167" fill="#0f172a" font-size="9.2" font-weight="700">• △OAP ≅ △OBP (RHS)</text>' +
          '<text x="232" y="185" fill="#854d0e" font-size="9.1" font-weight="800">• Concentric chord = 2√(R²−r²)</text>' +

          '<rect x="430" y="62" width="200" height="136" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
          '<text x="530" y="79" text-anchor="middle" fill="#166534" font-size="10" font-weight="900">3. COUNTS &amp; SPECIALS</text>' +
          '<text x="442" y="100" fill="#0f172a" font-size="9.3" font-weight="700">• Pt inside circle → 0 tangents</text>' +
          '<text x="442" y="118" fill="#0f172a" font-size="9.3" font-weight="700">• Pt on circle → 1 tangent</text>' +
          '<text x="442" y="136" fill="#0f172a" font-size="9.3" font-weight="700">• Pt outside → 2 tangents</text>' +
          '<text x="442" y="154" fill="#0f172a" font-size="9.3" font-weight="700">• Max parallel tangents = 2</text>' +
          '<line x1="440" y1="163" x2="620" y2="163" stroke="#bbf7d0" stroke-width="1"/>' +
          '<text x="530" y="177" text-anchor="middle" fill="#166534" font-size="8.8" font-weight="800">Quad circumscribing circle:</text>' +
          '<text x="530" y="191" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="900">AB + CD = BC + AD</text>' +

          '<rect x="10" y="206" width="620" height="34" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>' +
          '<text x="320" y="227" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">FAST TRIPLES (r, t, OP):   (3, 4, 5)  •  (5, 12, 13)  •  (6, 8, 10)  •  (7, 24, 25)  •  (8, 15, 17)</text>' +
        '</svg>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Two Super Theorems of Tangents (SVG Visual!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 175" width="100%" role="img" aria-label="Circle with center O and two equal tangents PA and PB">' +
            '<circle cx="190" cy="88" r="62" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
            '<circle cx="190" cy="88" r="4.5" fill="#0f172a"/><text x="172" y="92" fill="#0f172a" font-size="13" font-weight="800">O</text>' +
            '<line x1="190" y1="88" x2="225" y2="37" stroke="#2563eb" stroke-width="2.2"/>' +
            '<line x1="190" y1="88" x2="225" y2="139" stroke="#2563eb" stroke-width="2.2"/>' +
            '<line x1="225" y1="37" x2="365" y2="88" stroke="#dc2626" stroke-width="3"/>' +
            '<line x1="225" y1="139" x2="365" y2="88" stroke="#dc2626" stroke-width="3"/>' +
            '<circle cx="365" cy="88" r="5.5" fill="#dc2626"/><text x="376" y="93" fill="#991b1b" font-size="13.5" font-weight="900">P</text>' +
            '<text x="220" y="26" fill="#1e3a8a" font-size="13" font-weight="800">A (90°)</text>' +
            '<text x="220" y="159" fill="#1e3a8a" font-size="13" font-weight="800">B (90°)</text>' +
            '<rect x="415" y="22" width="210" height="132" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2"/>' +
            '<text x="520" y="48" text-anchor="middle" fill="#854d0e" font-size="12.5" font-weight="800">ALWAYS TRUE:</text>' +
            '<text x="520" y="72" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">① OA ⊥ PA &amp; OB ⊥ PB (90°)</text>' +
            '<text x="520" y="96" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="800">② PA = PB (Equal!)</text>' +
            '<text x="520" y="120" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">③ ∠AOB + ∠APB = 180°</text>' +
            '<text x="520" y="142" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">OP bisects ∠APB &amp; ∠AOB!</text>' +
          '</svg></div>' +
          '<div class="sr-solved"><h5>✅ Classic Board Example</h5><p>Two tangents PA and PB incline at 80°. Find ∠POA.<br><code>∠AOB = 180° − 80° = 100° ⇒ ∠POA = 100° ÷ 2 = 50°</code> ✓</p></div>' +
          '<div class="sr-callout is-gold"><strong>Count of Tangents:</strong> Point <em>inside</em> circle = <strong>0</strong> · <em>On</em> circle = <strong>1</strong> · <em>Outside</em> circle = <strong>2</strong>! Max parallel tangents to a circle = <strong>2</strong>.</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> A <strong>secant</strong> cuts a circle at <strong>2 points</strong>, while a <strong>tangent</strong> touches at <strong>exactly 1 point</strong>. In <code>OA² + PA² = OP²</code>, the <strong>hypotenuse is ALWAYS OP</strong> (centre to external point), never the tangent PA! Memory trick: <em>“Centre-to-Point = Longest side!”</em></div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. Concentric circles have radii 5 cm and 3 cm. Find chord of larger touching smaller.</summary><p><strong>Answer: 8 cm!</strong> Half-chord = √(5² − 3²) = 4 cm ⇒ Full chord = 2 × 4 = <strong>8 cm</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. From Q, tangent length is 24 cm and distance from centre is 25 cm. Radius?</summary><p><strong>Answer: 7 cm!</strong> Pythagorean triple (7, 24, 25): <code>√(25² − 24²) = 7 cm</code>.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 11: AREAS RELATED TO CIRCLES ============ */
    {
      match: /chapter\s*11\s*:\s*areas related|areas related to circles/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 11 · MENSURATION (10 MARKS)',
      title: 'Areas Related to Circles — Complete Visual Guide',
      subtitle: 'Shaded Sector vs Segment SVG, Arc length, Clock-hand 6° rule & Segment = Sector − Triangle.',
      readTime: '6–7 min visual read',
      topics: ['Sector SVG', 'Arc Length', 'Segment Formula', 'Clock Minute Hand'],
      html: function () {
        return '' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Board 1-Page Revision Poster for Chapter 11 Areas Related to Circles" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">' +
          '<rect x="1" y="1" width="638" height="248" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
          '<rect x="10" y="10" width="620" height="44" rx="10" fill="#0f234c"/>' +
          '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="44" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">Ch 11: Areas Related to Circles — Sector, Segment &amp; Clock</text>' +

          '<rect x="10" y="62" width="200" height="136" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<text x="110" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="900">1. SECTOR &amp; ARC</text>' +
          '<circle cx="64" cy="120" r="28" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.6"/>' +
          '<path d="M 64 120 L 86 103 A 28 28 0 0 1 86 137 Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>' +
          '<text x="64" y="159" text-anchor="middle" fill="#1e3a8a" font-size="8.2" font-weight="800">Sector</text>' +
          '<circle cx="154" cy="120" r="28" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.6"/>' +
          '<path d="M 154 120 L 176 103 A 28 28 0 0 1 176 137 Z" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>' +
          '<path d="M 176 103 A 28 28 0 0 1 176 137 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/>' +
          '<text x="154" y="159" text-anchor="middle" fill="#166534" font-size="8.2" font-weight="800">Segment</text>' +
          '<text x="110" y="176" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">Arc l = (θ/360) × 2πr</text>' +
          '<text x="110" y="191" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">Area = (θ/360)×πr² = ½·l·r</text>' +

          '<rect x="220" y="62" width="200" height="136" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>' +
          '<text x="320" y="79" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="900">2. SEGMENT &amp; △ SHORTCUTS</text>' +
          '<text x="232" y="99" fill="#0f172a" font-size="9.1" font-weight="800">• Minor Seg = Sector − Area(△)</text>' +
          '<text x="232" y="116" fill="#0f172a" font-size="9.1" font-weight="700">• Major Seg = πr² − Minor Seg</text>' +
          '<line x1="230" y1="126" x2="410" y2="126" stroke="#fde047" stroke-width="1"/>' +
          '<text x="320" y="141" text-anchor="middle" fill="#854d0e" font-size="8.8" font-weight="900">Area of △OAB shortcuts:</text>' +
          '<text x="234" y="157" fill="#0f172a" font-size="9.3" font-weight="800">• θ = 60°  → (√3 / 4) r²</text>' +
          '<text x="234" y="173" fill="#0f172a" font-size="9.3" font-weight="800">• θ = 90°  → ½ r²</text>' +
          '<text x="234" y="189" fill="#0f172a" font-size="9.3" font-weight="800">• θ = 120° → (√3 / 4) r²</text>' +

          '<rect x="430" y="62" width="200" height="136" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
          '<text x="530" y="79" text-anchor="middle" fill="#166534" font-size="10" font-weight="900">3. SPECIAL ARCS &amp; CLOCK</text>' +
          '<text x="442" y="100" fill="#0f172a" font-size="9.2" font-weight="700">• Semicircle (180°): ½πr²</text>' +
          '<text x="442" y="117" fill="#0f172a" font-size="9.2" font-weight="700">• Quadrant (90°): ¼πr²</text>' +
          '<text x="442" y="134" fill="#0f172a" font-size="9.2" font-weight="700">• Major θ = 360° − θ_minor</text>' +
          '<line x1="440" y1="145" x2="620" y2="145" stroke="#bbf7d0" stroke-width="1"/>' +
          '<text x="442" y="162" fill="#166534" font-size="9.3" font-weight="800">• Minute hand: 6° / min</text>' +
          '<text x="442" y="178" fill="#0f172a" font-size="9.1" font-weight="700">  (5 min = 30°, 15 min = 90°)</text>' +
          '<text x="442" y="192" fill="#166534" font-size="9.1" font-weight="800">• Hour hand: 0.5° / min</text>' +

          '<rect x="10" y="206" width="620" height="34" rx="9" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>' +
          '<text x="320" y="227" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="800">SECTOR PERIMETER = l + 2r   •   RING = π(R² − r²)   •   WHEEL REVS = Dist / (2πr)   •   π = 22/7 or 3.14</text>' +
        '</svg>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Sector vs Segment (Visual SVG!)</h4><p><strong>Sector</strong> = pizza slice (2 radii + arc). <strong>Segment</strong> = dome cap (1 chord + arc).</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Circle showing minor sector and shaded segment">' +
            '<circle cx="170" cy="85" r="64" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.2"/>' +
            '<path d="M 170 85 L 222 48 A 64 64 0 0 1 222 122 Z" fill="rgba(245,158,11,0.38)" stroke="#d97706" stroke-width="2"/>' +
            '<text x="195" y="90" fill="#78350f" font-size="11.5" font-weight="800">Sector</text>' +
            '<text x="170" y="160" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Minor Sector (pizza slice)</text>' +
            '<circle cx="460" cy="85" r="64" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.2"/>' +
            '<path d="M 460 85 L 512 48 A 64 64 0 0 1 512 122 Z" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<path d="M 512 48 A 64 64 0 0 1 512 122 Z" fill="rgba(22,163,74,0.45)" stroke="#15803d" stroke-width="2"/>' +
            '<line x1="512" y1="48" x2="512" y2="122" stroke="#15803d" stroke-width="2.5"/>' +
            '<text x="460" y="160" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Segment = Sector − Triangle</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">Arc = (θ/360) × 2πr &nbsp;|&nbsp; Sector = (θ/360) × πr² &nbsp;|&nbsp; Segment = Sector − Area(△)</div>' +
          '<div class="sr-callout is-gold"><strong>🕒 Clock Trick (Board Favourite!):</strong> Minute hand turns <strong>360° in 60 min = 6° per minute!</strong> (In 5 minutes = 30°; in 15 min = 90° quadrant!)</div>' +
          '<div class="sr-solved"><h5>✅ Solved Example</h5><p>Find area of a sector with r = 7 cm and θ = 60° (π = 22/7).<br><code>(60/360) × (22/7) × 7 × 7 = (1/6) × 154 = 77/3 ≈ 25.67 cm²</code> ✓</p></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> The <strong>perimeter</strong> of a sector or semicircle is NOT just the curved arc — always add <strong><code>+ 2r</code></strong> (the two straight radii/diameter)! Also use <code>π = 3.14</code> whenever specified. Memory trick: <em>“△OAB = (√3/4)r² works for BOTH 60° and 120°!”</em></div>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 12: SURFACE AREAS & VOLUMES ============ */
    {
      match: /chapter\s*12\s*:\s*surface areas|^surface areas and volumes/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 12 · MENSURATION (10 MARKS)',
      title: 'Surface Areas & Volumes — Complete Visual Guide',
      subtitle: 'Combined solids golden rule (exposed surfaces only!), complete 3D table & recasting rule.',
      readTime: '7 min visual read',
      topics: ['3D Formula Table', 'Combined Solids Rule', 'Melting / Recasting', 'Unit Traps'],
      html: function () {
        return '' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 268" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Board 1-Page Revision Poster for Chapter 12 Surface Areas and Volumes" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">' +
          '<rect x="1" y="1" width="638" height="266" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
          '<rect x="10" y="10" width="620" height="44" rx="10" fill="#0f234c"/>' +
          '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="44" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">Ch 12: Surface Areas &amp; Volumes — 3D Solids &amp; Rules</text>' +

          '<rect x="10" y="62" width="446" height="126" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<rect x="10" y="62" width="446" height="22" rx="10" fill="#dbeafe"/>' +
          '<rect x="10" y="74" width="446" height="10" fill="#dbeafe"/>' +
          '<text x="74" y="77" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="900">SOLID</text>' +
          '<text x="180" y="77" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="900">CSA / LSA</text>' +
          '<text x="296" y="77" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="900">TSA</text>' +
          '<text x="404" y="77" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="900">VOLUME</text>' +
          '<text x="74" y="99" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Cube (a)</text>' +
          '<text x="180" y="99" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">4a²</text>' +
          '<text x="296" y="99" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">6a²</text>' +
          '<text x="404" y="99" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">a³</text>' +
          '<line x1="18" y1="104" x2="448" y2="104" stroke="#e2e8f0" stroke-width="1"/>' +
          '<text x="74" y="116" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Cuboid (l,b,h)</text>' +
          '<text x="180" y="116" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">2h(l + b)</text>' +
          '<text x="296" y="116" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">2(lb + bh + hl)</text>' +
          '<text x="404" y="116" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">lbh</text>' +
          '<line x1="18" y1="121" x2="448" y2="121" stroke="#e2e8f0" stroke-width="1"/>' +
          '<text x="74" y="133" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Cylinder (r,h)</text>' +
          '<text x="180" y="133" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">2πrh</text>' +
          '<text x="296" y="133" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">2πr(r + h)</text>' +
          '<text x="404" y="133" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">πr²h</text>' +
          '<line x1="18" y1="138" x2="448" y2="138" stroke="#e2e8f0" stroke-width="1"/>' +
          '<text x="74" y="150" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Cone (r,h,l)</text>' +
          '<text x="180" y="150" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">πrl</text>' +
          '<text x="296" y="150" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">πr(r + l)</text>' +
          '<text x="404" y="150" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">⅓πr²h</text>' +
          '<line x1="18" y1="155" x2="448" y2="155" stroke="#e2e8f0" stroke-width="1"/>' +
          '<text x="74" y="167" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Sphere (r)</text>' +
          '<text x="180" y="167" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">4πr²</text>' +
          '<text x="296" y="167" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">4πr²</text>' +
          '<text x="404" y="167" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">⁴⁄₃πr³</text>' +
          '<line x1="18" y1="172" x2="448" y2="172" stroke="#e2e8f0" stroke-width="1"/>' +
          '<text x="74" y="183" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Hemisphere (r)</text>' +
          '<text x="180" y="183" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">2πr²</text>' +
          '<text x="296" y="183" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">3πr²</text>' +
          '<text x="404" y="183" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">²⁄₃πr³</text>' +

          '<rect x="464" y="62" width="166" height="126" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<text x="547" y="79" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="900">VISUAL SHAPES</text>' +
          '<ellipse cx="502" cy="99" rx="16" ry="5" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.3"/>' +
          '<line x1="486" y1="99" x2="486" y2="132" stroke="#1e3a8a" stroke-width="1.3"/>' +
          '<line x1="518" y1="99" x2="518" y2="132" stroke="#1e3a8a" stroke-width="1.3"/>' +
          '<path d="M 486 132 A 16 5 0 0 0 518 132" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.3"/>' +
          '<text x="502" y="148" text-anchor="middle" fill="#0f172a" font-size="8" font-weight="800">Cylinder (r,h)</text>' +
          '<polygon points="562,132 590,94 614,132" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.3"/>' +
          '<ellipse cx="588" cy="132" rx="26" ry="5" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.2"/>' +
          '<line x1="590" y1="94" x2="588" y2="132" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="2,2"/>' +
          '<text x="588" y="148" text-anchor="middle" fill="#0f172a" font-size="8" font-weight="800">Cone (r,h,l)</text>' +
          '<rect x="476" y="158" width="142" height="22" rx="6" fill="#ffffff" stroke="#60a5fa" stroke-width="1"/>' +
          '<text x="547" y="172" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="900">l = √(r² + h²)</text>' +

          '<rect x="10" y="196" width="200" height="62" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
          '<text x="110" y="212" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="900">COMBINED SOLIDS (SA)</text>' +
          '<text x="110" y="227" text-anchor="middle" fill="#0f172a" font-size="8.8" font-weight="700">Exposed surfaces only!</text>' +
          '<text x="110" y="240" text-anchor="middle" fill="#0f172a" font-size="8.8" font-weight="800">Toy (Cone+Hemi): πrl + 2πr²</text>' +
          '<text x="110" y="252" text-anchor="middle" fill="#0f172a" font-size="8.8" font-weight="800">Capsule: 2πrh + 4πr²</text>' +

          '<rect x="220" y="196" width="200" height="62" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>' +
          '<text x="320" y="212" text-anchor="middle" fill="#854d0e" font-size="9.5" font-weight="900">VOLUME &amp; RECASTING</text>' +
          '<text x="320" y="227" text-anchor="middle" fill="#0f172a" font-size="8.8" font-weight="700">Combined: V₁ + V₂</text>' +
          '<text x="320" y="240" text-anchor="middle" fill="#0f172a" font-size="8.8" font-weight="700">Scooped: V_outer − V_inner</text>' +
          '<text x="320" y="252" text-anchor="middle" fill="#0f172a" font-size="8.8" font-weight="800">Melted: V_old = n × V_new</text>' +

          '<rect x="430" y="196" width="200" height="62" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>' +
          '<text x="530" y="212" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="900">UNITS &amp; RADIUS CHECK</text>' +
          '<text x="530" y="227" text-anchor="middle" fill="#0f172a" font-size="8.9" font-weight="800">1 m³ = 1000 L = 10⁶ cm³</text>' +
          '<text x="530" y="240" text-anchor="middle" fill="#0f172a" font-size="8.9" font-weight="700">1000 cm³ = 1 L</text>' +
          '<text x="530" y="252" text-anchor="middle" fill="#dc2626" font-size="8.9" font-weight="800">Always convert d → r = d/2</text>' +
        '</svg>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Complete 3D Solid Formulas</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Solid</th><th>CSA / LSA</th><th>TSA</th><th>Volume</th></tr></thead><tbody>' +
            '<tr><td><strong>Cuboid</strong></td><td>2h(l+b)</td><td>2(lb+bh+hl)</td><td>lbh</td></tr>' +
            '<tr><td><strong>Cube</strong></td><td>4a²</td><td>6a²</td><td>a³</td></tr>' +
            '<tr><td><strong>Cylinder</strong></td><td>2πrh</td><td>2πr(r+h)</td><td>πr²h</td></tr>' +
            '<tr><td><strong>Cone</strong> (l=√(r²+h²))</td><td>πrl</td><td>πr(r+l)</td><td>⅓πr²h</td></tr>' +
            '<tr><td><strong>Sphere</strong></td><td>4πr²</td><td>4πr²</td><td>⁴⁄₃πr³</td></tr>' +
            '<tr><td><strong>Hemisphere</strong></td><td>2πr²</td><td>3πr²</td><td>²⁄₃πr³</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>🎨 Painting / Surface Rule</h5><p>Add ONLY the <strong>exposed (visible) curved surfaces!</strong> Never include hidden glued circles inside a toy/capsule.</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>🔥 Melting / Recasting Rule</h5><p><strong>Volume stays EQUAL!</strong><br><code>Volume(old) = n × Volume(new)</code><br>Example: 1 sphere melted into small balls.</p></div>' +
          '</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Biggest Board Mistake:</strong> Putting <strong>diameter</strong> instead of <strong>radius (r = d/2)</strong>! Also remember: <strong>1 m³ = 1000 L</strong>, <strong>1000 cm³ = 1 L</strong>.</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> When a hemisphere or cone is <strong>scooped out</strong> from a solid, its <strong>Volume SUBTRACTS</strong>, but its inner <strong>curved Surface Area ADDS</strong> (paint can reach inside!). Memory trick: <em>“Paint every face your hand can touch — never subtract the curved area of a cavity!”</em></div>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 13: STATISTICS ============ */
    {
      match: /chapter\s*13\s*:\s*statistic|^statistics/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 13 · STATISTICS & PROBABILITY (11 MARKS)',
      title: 'Statistics (Grouped Data) — Complete Visual Guide',
      subtitle: 'Mean (Direct / Assumed), Grouped Median & Mode formulas clearly decoded + empirical formula.',
      readTime: '7–8 min visual read',
      topics: ['Class Mark xᵢ', '3 Mean Methods', 'Grouped Median', 'Grouped Mode', 'Empirical Rule'],
      html: function () {
        return '' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 258" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Board 1-Page Revision Poster for Chapter 13 Statistics" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">' +
          '<rect x="1" y="1" width="638" height="256" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
          '<rect x="10" y="10" width="620" height="44" rx="10" fill="#0f234c"/>' +
          '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="44" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">Ch 13: Statistics (Grouped Data) — Mean, Median &amp; Mode</text>' +

          '<rect x="10" y="62" width="200" height="142" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<text x="110" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="900">1. MEAN (3 METHODS)</text>' +
          '<text x="20" y="99" fill="#1e40af" font-size="8.8" font-weight="800">Direct:</text>' +
          '<text x="20" y="113" fill="#0f172a" font-size="9.5" font-weight="800">x̄ = Σ(fᵢxᵢ) / Σfᵢ</text>' +
          '<text x="20" y="131" fill="#1e40af" font-size="8.8" font-weight="800">Assumed Mean (dᵢ = xᵢ − a):</text>' +
          '<text x="20" y="145" fill="#0f172a" font-size="9.5" font-weight="800">x̄ = a + Σ(fᵢdᵢ) / Σfᵢ</text>' +
          '<text x="20" y="163" fill="#1e40af" font-size="8.8" font-weight="800">Step-Dev (uᵢ = (xᵢ − a)/h):</text>' +
          '<text x="20" y="177" fill="#0f172a" font-size="9.5" font-weight="800">x̄ = a + h · [Σ(fᵢuᵢ) / Σfᵢ]</text>' +
          '<text x="110" y="196" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="700">Class Mark xᵢ = (L + U) ÷ 2</text>' +

          '<rect x="220" y="62" width="200" height="142" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>' +
          '<text x="320" y="79" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="900">2. MEDIAN (GROUPED)</text>' +
          '<text x="232" y="99" fill="#0f172a" font-size="9" font-weight="700">① Compute N/2 (N = Σfᵢ)</text>' +
          '<text x="232" y="114" fill="#0f172a" font-size="9" font-weight="700">② Pick class with cf ≥ N/2</text>' +
          '<rect x="228" y="123" width="184" height="24" rx="6" fill="#fef9c3" stroke="#facc15" stroke-width="1.2"/>' +
          '<text x="320" y="139" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="900">l + [(N/2 − cf) / f] × h</text>' +
          '<text x="232" y="162" fill="#0f172a" font-size="8.8" font-weight="700">• l = lower limit of class</text>' +
          '<text x="232" y="176" fill="#dc2626" font-size="8.8" font-weight="800">• cf = PREV class cum. freq!</text>' +
          '<text x="232" y="190" fill="#0f172a" font-size="8.8" font-weight="700">• f = freq, h = class size</text>' +

          '<rect x="430" y="62" width="200" height="142" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
          '<text x="530" y="79" text-anchor="middle" fill="#166534" font-size="10" font-weight="900">3. MODE (GROUPED)</text>' +
          '<text x="442" y="99" fill="#0f172a" font-size="9" font-weight="700">① Modal class = max freq (f₁)</text>' +
          '<text x="442" y="114" fill="#0f172a" font-size="9" font-weight="700">② f₀ = prev freq, f₂ = next freq</text>' +
          '<rect x="438" y="123" width="184" height="24" rx="6" fill="#dcfce7" stroke="#4ade80" stroke-width="1.2"/>' +
          '<text x="530" y="139" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="900">l + [(f₁−f₀)/(2f₁−f₀−f₂)] × h</text>' +
          '<text x="442" y="162" fill="#0f172a" font-size="8.8" font-weight="700">• Needs continuous classes!</text>' +
          '<text x="442" y="176" fill="#0f172a" font-size="8.6" font-weight="700">  1–10, 11–20 → 0.5–10.5,</text>' +
          '<text x="442" y="190" fill="#0f172a" font-size="8.6" font-weight="800">  10.5–20.5  (h = 10, not 9!)</text>' +

          '<rect x="10" y="212" width="620" height="36" rx="9" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>' +
          '<text x="320" y="227" text-anchor="middle" fill="#4c1d95" font-size="9" font-weight="900">EMPIRICAL RELATION (NCERT)</text>' +
          '<text x="320" y="242" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="900">3 Median = Mode + 2 Mean   |   Sanity Check: Median &amp; Mode lie inside [l, l + h]</text>' +
        '</svg>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Grouped Data Cheat Sheet (Know Every Symbol!)</h4><p>Class Mark <strong>xᵢ = (Lower + Upper) ÷ 2</strong> · Class Size <strong>h = Upper − Lower</strong>.</p></div></div>' +
          '<div class="sr-steps">' +
            '<div><b>Mean (Direct)</b> <code>x̄ = Σ(fᵢ · xᵢ) ÷ Σfᵢ</code> (best for small numbers!)</div>' +
            '<div><b>Assumed Mean</b> <code>x̄ = a + (Σfᵢdᵢ ÷ Σfᵢ)</code> where <code>dᵢ = xᵢ − a</code> (saves time!)</div>' +
            '<div><b>Median</b> First find <strong>N/2</strong>, pick the class whose cumulative frequency <strong>cf ≥ N/2</strong>:<br><code>Median = l + [(N/2 − cf) / f] × h</code> (<em>cf = previous class cf!</em>)</div>' +
            '<div><b>Mode</b> Pick the class with the <strong>highest frequency (f₁)</strong>:<br><code>Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h</code></div>' +
          '</div>' +
          '<div class="sr-formula-banner">3 Median = Mode + 2 Mean</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Trap:</strong> In the Median formula, <strong>cf</strong> is the cumulative frequency of the class <u>PRECEDING</u> (above) the median class — NOT the median class itself!</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> For <strong>inclusive classes</strong> like <code>11–20, 21–30</code>, convert to continuous bounds (<code>10.5–20.5, 20.5–30.5</code>) first so <strong><code>h = 10</code></strong>, NOT <code>9</code>! Memory trick: <em>“3 Med = Mode + 2 Mean”</em> — and always verify your Median/Mode lies strictly inside its chosen class <code>[l, l+h]</code>!</div>' +
          '<details class="sr-check"><summary>Q1. If Mean = 25 and Mode = 28, find the Median.</summary><p><strong>Answer: 26!</strong> <code>3 Median = 28 + 2(25) = 78 ⇒ Median = 78 ÷ 3 = 26</code>.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 14: PROBABILITY ============ */
    {
      match: /chapter\s*14\s*:\s*probabilit|^probability/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 14 · STATISTICS & PROBABILITY (11 MARKS)',
      title: 'Probability — Complete Visual Guide',
      subtitle: 'Probability scale SVG, 52 Playing Cards Tree SVG, Dice & Coins chart + exam traps.',
      readTime: '6–7 min visual read',
      topics: ['0–1 Scale SVG', '52 Cards Tree SVG', '2 Dice Grid', 'Complementary P(not E)'],
      html: function () {
        return '' +
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 258" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Board 1-Page Revision Poster for Chapter 14 Probability" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">' +
          '<rect x="1" y="1" width="638" height="256" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
          '<rect x="10" y="10" width="620" height="44" rx="10" fill="#0f234c"/>' +
          '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="44" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="900">Ch 14: Probability — Core Rules, Coins, Dice &amp; Cards</text>' +

          '<rect x="10" y="62" width="200" height="140" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
          '<text x="110" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="900">1. CORE FORMULAS</text>' +
          '<rect x="20" y="88" width="180" height="24" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1"/>' +
          '<text x="110" y="104" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="900">P(E) = Favourable / Total</text>' +
          '<text x="22" y="130" fill="#0f172a" font-size="9.4" font-weight="800">• 0 ≤ P(E) ≤ 1  (Always!)</text>' +
          '<text x="22" y="147" fill="#0f172a" font-size="9.4" font-weight="800">• P(E) + P(not E) = 1</text>' +
          '<text x="22" y="164" fill="#991b1b" font-size="9.2" font-weight="700">• Impossible event: P = 0</text>' +
          '<text x="22" y="180" fill="#15803d" font-size="9.2" font-weight="700">• Sure / Certain: P = 1</text>' +
          '<text x="22" y="195" fill="#475569" font-size="8.6" font-weight="700">• Sum of all elem. P = 1</text>' +

          '<rect x="220" y="62" width="200" height="140" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>' +
          '<text x="320" y="79" text-anchor="middle" fill="#854d0e" font-size="10" font-weight="900">2. COINS &amp; DICE</text>' +
          '<text x="232" y="99" fill="#0f172a" font-size="9.2" font-weight="700">• 1 Coin → 2  (H, T)</text>' +
          '<text x="232" y="116" fill="#0f172a" font-size="9.2" font-weight="700">• 2 Coins → 4 (HH,HT,TH,TT)</text>' +
          '<text x="232" y="133" fill="#0f172a" font-size="9.2" font-weight="700">• 3 Coins → 8 outcomes</text>' +
          '<line x1="230" y1="142" x2="410" y2="142" stroke="#fde047" stroke-width="1"/>' +
          '<text x="232" y="158" fill="#0f172a" font-size="9.1" font-weight="700">• 1 Die → 6 | Primes: {2,3,5}</text>' +
          '<text x="232" y="175" fill="#0f172a" font-size="9.2" font-weight="800">• 2 Dice → 36 outcomes</text>' +
          '<text x="232" y="192" fill="#854d0e" font-size="9" font-weight="800">• Doublets: 6 | Sum 7: 6 (max)</text>' +

          '<rect x="430" y="62" width="200" height="140" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
          '<text x="530" y="79" text-anchor="middle" fill="#166534" font-size="10" font-weight="900">3. 52 PLAYING CARDS</text>' +
          '<text x="442" y="99" fill="#b91c1c" font-size="9.2" font-weight="800">• 26 Red: 13♥ Hearts, 13♦ Diam.</text>' +
          '<text x="442" y="116" fill="#0f172a" font-size="9.2" font-weight="800">• 26 Black: 13♠ Spades, 13♣ Club</text>' +
          '<line x1="440" y1="126" x2="620" y2="126" stroke="#bbf7d0" stroke-width="1"/>' +
          '<text x="442" y="143" fill="#0f172a" font-size="9.2" font-weight="700">• Face (J, Q, K): 12 (6 R, 6 B)</text>' +
          '<text x="442" y="160" fill="#0f172a" font-size="9.2" font-weight="700">• Aces: 4   |   Kings: 4</text>' +
          '<text x="442" y="177" fill="#0f172a" font-size="9.2" font-weight="700">• Number (2–10): 36 (9 × 4)</text>' +
          '<text x="530" y="194" text-anchor="middle" fill="#166534" font-size="9" font-weight="800">Check: 12 + 4 + 36 = 52 ✓</text>' +

          '<rect x="10" y="210" width="620" height="38" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>' +
          '<text x="320" y="226" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="900">IMPOSSIBLE P(E) &amp; YEAR TRICKS</text>' +
          '<text x="320" y="241" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Never P(E): −0.2, 1.5, 15/14, 120%    |    Non-leap 53 Sun: 1/7  •  Leap yr (366 = 52w+2d) 53 Sun: 2/7</text>' +
        '</svg>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Probability Scale (Visual SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 86" width="100%" role="img" aria-label="Probability scale from 0 impossible to 1 sure event">' +
            '<defs><linearGradient id="pGrad" x1="0" x2="1"><stop offset="0%" stop-color="#dc2626"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#16a34a"/></linearGradient></defs>' +
            '<rect x="55" y="28" width="530" height="16" rx="8" fill="url(#pGrad)"/>' +
            '<circle cx="63" cy="36" r="10" fill="#7f1d1d" stroke="#fff" stroke-width="2"/>' +
            '<circle cx="320" cy="36" r="10" fill="#92400e" stroke="#fff" stroke-width="2"/>' +
            '<circle cx="577" cy="36" r="10" fill="#14532d" stroke="#fff" stroke-width="2"/>' +
            '<text x="63" y="65" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">0 · Impossible</text>' +
            '<text x="320" y="65" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">0.5 (½) · Equally Likely</text>' +
            '<text x="577" y="65" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">1 · Sure Event</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">P(E) = Favourable / Total &nbsp;|&nbsp; P(E) + P(not E) = 1 &nbsp;|&nbsp; 0 ≤ P(E) ≤ 1</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>52 Playing Cards Visual Breakdown (Exam Gold!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 140" width="100%" role="img" aria-label="52 playing cards tree">' +
            '<rect x="220" y="8" width="200" height="32" rx="10" fill="#0f234c"/><text x="320" y="29" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">52 Playing Cards</text>' +
            '<line x1="270" y1="40" x2="160" y2="62" stroke="#475569" stroke-width="2"/><line x1="370" y1="40" x2="480" y2="62" stroke="#475569" stroke-width="2"/>' +
            '<rect x="55" y="62" width="210" height="64" rx="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
            '<text x="160" y="84" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">26 RED Cards</text>' +
            '<text x="160" y="103" text-anchor="middle" fill="#b91c1c" font-size="11.5">♥ Hearts (13) · ♦ Diamonds (13)</text>' +
            '<text x="160" y="119" text-anchor="middle" fill="#475569" font-size="10.5">6 Red Face Cards (J, Q, K × 2)</text>' +
            '<rect x="375" y="62" width="210" height="64" rx="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>' +
            '<text x="480" y="84" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">26 BLACK Cards</text>' +
            '<text x="480" y="103" text-anchor="middle" fill="#334155" font-size="11.5">♠ Spades (13) · ♣ Clubs (13)</text>' +
            '<text x="480" y="119" text-anchor="middle" fill="#475569" font-size="10.5">6 Black Face Cards (J, Q, K × 2)</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-gold"><strong>Totals to Remember:</strong> Face Cards (J, Q, K) = <strong>12</strong> (Ace is NOT a face card!) · Aces = <strong>4</strong> · 2 coins = <strong>4</strong> outcomes · 2 dice = <strong>36</strong> outcomes (doubles = 6).</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> <strong>1 is NOT prime</strong> (die primes are <code>{2, 3, 5}</code> → <code>P = 3/6 = 1/2</code>), and an <strong>Ace is NOT a face card</strong>! Watch phrasing: <em>“at least 1 head”</em> on 2 coins = <strong>3/4</strong>, while <em>“exactly 1 head”</em> = <strong>2/4 = 1/2</strong>. Memory trick: <em>“12 Face + 4 Ace + 36 Number = 52!”</em></div>' +
          '<details class="sr-check"><summary>Q1. Can −0.5 or 1.2 or 15/14 ever be the probability of an event?</summary><p><strong>Answer: NO!</strong> Probability is always between <strong>0 and 1 inclusive</strong> (never negative, never &gt; 1).</p></details>' +
          '<details class="sr-check"><summary>Q2. If P(E) = 0.05, what is the probability of “not E”?</summary><p><strong>Answer: 0.95!</strong> <code>1 − 0.05 = 0.95</code>.</p></details>' +
        '</section>';
      }
    }
  ]);
})();
