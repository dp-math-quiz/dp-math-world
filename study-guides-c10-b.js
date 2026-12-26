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
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Grouped Data Cheat Sheet (Know Every Symbol!)</h4><p>Class Mark <strong>xᵢ = (Lower + Upper) ÷ 2</strong> · Class Size <strong>h = Upper − Lower</strong>.</p></div></div>' +
          '<div class="sr-steps">' +
            '<div><b>Mean (Direct)</b> <code>x̄ = Σ(fᵢ · xᵢ) ÷ Σfᵢ</code> (best for small numbers!)</div>' +
            '<div><b>Assumed Mean</b> <code>x̄ = a + (Σfᵢdᵢ ÷ Σfᵢ)</code> where <code>dᵢ = xᵢ − a</code> (saves time!)</div>' +
            '<div><b>Median</b> First find <strong>N/2</strong>, pick the class whose cumulative frequency <strong>cf ≥ N/2</strong>:<br><code>Median = l + [(N/2 − cf) / f] × h</code> (<em>cf = previous class cf!</em>)</div>' +
            '<div><b>Mode</b> Pick the class with the <strong>highest frequency (f₁)</strong>:<br><code>Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h</code></div>' +
          '</div>' +
          '<div class="sr-formula-banner">3 Median = Mode + 2 Mean</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Trap:</strong> In the Median formula, <strong>cf</strong> is the cumulative frequency of the class <u>PRECEDING</u> (above) the median class — NOT the median class itself!</div>' +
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
          '<details class="sr-check"><summary>Q1. Can −0.5 or 1.2 or 15/14 ever be the probability of an event?</summary><p><strong>Answer: NO!</strong> Probability is always between <strong>0 and 1 inclusive</strong> (never negative, never &gt; 1).</p></details>' +
          '<details class="sr-check"><summary>Q2. If P(E) = 0.05, what is the probability of “not E”?</summary><p><strong>Answer: 0.95!</strong> <code>1 − 0.05 = 0.95</code>.</p></details>' +
        '</section>';
      }
    }
  ]);
})();
