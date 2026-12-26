/* DP MATH WORLD — Zero-to-Hero Visual Study Guides: CBSE Classes 5–10 (study-guides-cbse.js)
 * Complete illustrated, read-only guides registered into window.DP_STUDY_REGISTER.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  window.DP_STUDY_REGISTER([
    /* 1. POLYNOMIALS */
    {
      match: /polynomial/i,
      badge: 'CBSE ALGEBRA · VISUAL GUIDE',
      title: 'Polynomials — Complete Visual Guide',
      subtitle: 'Understand terms, degree, zeroes, graphs & splitting the middle term from scratch.',
      readTime: '6–8 min read',
      topics: ['Terms & Degree', 'Types', 'Zeroes', 'Parabola Graphs', 'Sum & Product'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>What is a Polynomial?</h4><p>An algebraic expression built using variables and constants with <strong>whole-number powers</strong> (0, 1, 2, 3…).</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>✅ Polynomials</h5><p><code>3x + 5</code>, <code>x² − 4x + 7</code>, <code>9</code> (constant), <code>√2·x + 1</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>❌ NOT Polynomials</h5><p><code>1/x</code> (power −1), <code>√x</code> (power ½), <code>x² + 2/x</code></p></div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>Degree:</strong> The <u>highest power</u> of the variable! Example: in <code>4x³ − 7x + 2</code>, the degree is <strong>3</strong>.</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Types by Degree &amp; Number of Zeroes</h4><p>A <strong>zero</strong> of p(x) is the value of <em>x</em> that makes <strong>p(x) = 0</strong> (where its graph touches/crosses the x-axis!).</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Type</th><th>General Form</th><th>Degree</th><th>Max Zeroes</th></tr></thead><tbody>' +
            '<tr><td><strong>Linear</strong></td><td>ax + b (a ≠ 0)</td><td>1</td><td>1 (straight line)</td></tr>' +
            '<tr><td><strong>Quadratic</strong></td><td>ax² + bx + c (a ≠ 0)</td><td>2</td><td>2 (U-shaped parabola)</td></tr>' +
            '<tr><td><strong>Cubic</strong></td><td>ax³ + bx² + cx + d</td><td>3</td><td>3 (S-curve)</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 160" width="100%" role="img" aria-label="Parabola crossing x-axis at 2 zeroes">' +
            '<line x1="60" y1="100" x2="580" y2="100" stroke="#64748b" stroke-width="2"/><text x="590" y="104" fill="#334155" font-size="12" font-weight="800">x</text>' +
            '<line x1="320" y1="15" x2="320" y2="145" stroke="#64748b" stroke-width="2"/><text x="326" y="24" fill="#334155" font-size="12" font-weight="800">y</text>' +
            '<path d="M 190 22 Q 320 220 450 22" fill="none" stroke="#2563eb" stroke-width="3.5"/>' +
            '<circle cx="242" cy="100" r="7" fill="#dc2626"/><text x="225" y="122" fill="#991b1b" font-size="12" font-weight="800">Zero α</text>' +
            '<circle cx="398" cy="100" r="7" fill="#dc2626"/><text x="380" y="122" fill="#991b1b" font-size="12" font-weight="800">Zero β</text>' +
            '<text x="320" y="152" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="700">Graph crosses x-axis 2 times ⇒ 2 real zeroes! (Touch only = 1 zero · No touch = 0 zeroes)</text>' +
          '</svg></div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Golden Formulas for Quadratic Zeroes (α &amp; β)</h4></div></div>' +
          '<div class="sr-formula-banner">α + β = −b / a &nbsp;&nbsp;|&nbsp;&nbsp; α × β = c / a</div>' +
          '<div class="sr-solved"><h5>✅ Solved Example: Find zeroes of x² − 5x + 6</h5><ol>' +
            '<li>Find two numbers whose <strong>sum = −5</strong> and <strong>product = +6</strong> → <strong>−2 and −3</strong>.</li>' +
            '<li>Split middle term: <code>x² − 2x − 3x + 6 = x(x−2) − 3(x−2) = (x−2)(x−3)</code>.</li>' +
            '<li>Set each = 0 → zeroes are <strong>α = 2, β = 3</strong>!</li>' +
            '<li>Check: <code>2+3 = 5 = −(−5)/1</code> ✓ and <code>2×3 = 6 = 6/1</code> ✓.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-blue"><strong>Forming a Quadratic from Zeroes:</strong> <code>k[x² − (Sum)x + Product]</code>.</div>' +
          '<details class="sr-check"><summary>Q1. How many zeroes can a polynomial of degree 4 have at most?</summary><p><strong>Answer: 4!</strong> A polynomial of degree <em>n</em> can have at most <em>n</em> zeroes.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find sum &amp; product of zeroes of 2x² − 8x + 6.</summary><p><strong>Answer:</strong> a=2, b=−8, c=6 ⇒ Sum = −(−8)/2 = <strong>4</strong>; Product = 6/2 = <strong>3</strong>.</p></details>' +
        '</section>';
      }
    },

    /* 2. LINEAR EQUATIONS / PAIRS OF EQUATIONS */
    {
      match: /linear\s*equation|pair.*equation|simple\s*equation/i,
      badge: 'ALGEBRA · VISUAL GUIDE',
      title: 'Linear Equations & Pairs — Complete Visual Guide',
      subtitle: 'Learn balancing equations, graph lines, unique/no/infinite solutions & substitution/elimination.',
      readTime: '6–8 min read',
      topics: ['Balance Rule', 'a₁/a₂ Table', 'Substitution', 'Elimination', 'Word Problems'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>What is a Linear Equation?</h4><p>An equation whose highest power is <strong>1</strong> — when drawn on a graph, it ALWAYS forms a <strong>straight line</strong>! Think of it as a <em>balance scale</em>: whatever you do to one side, do to the other.</p></div></div>' +
          '<div class="sr-explain-box"><p>General form of a pair in 2 variables:</p><strong>a₁x + b₁y + c₁ = 0 &nbsp;&nbsp;and&nbsp;&nbsp; a₂x + b₂y + c₂ = 0</strong></div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Master Ratio Table (Board Exam Favourite!)</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Ratio Test</th><th>Graph Lines</th><th>Solutions</th><th>Type</th></tr></thead><tbody>' +
            '<tr><td><strong>a₁/a₂ ≠ b₁/b₂</strong></td><td>Intersecting (1 point)</td><td><strong>Exactly 1 (Unique)</strong></td><td>Consistent</td></tr>' +
            '<tr><td><strong>a₁/a₂ = b₁/b₂ = c₁/c₂</strong></td><td>Coincident (overlap)</td><td><strong>Infinitely many</strong></td><td>Dependent Consistent</td></tr>' +
            '<tr><td><strong>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</strong></td><td>Parallel (never meet)</td><td><strong>No solution (0)</strong></td><td>Inconsistent</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-solved"><h5>✅ Elimination Method Example: x + y = 10 and x − y = 4</h5><ol>' +
            '<li>Add both equations to cancel <em>y</em>: <code>2x = 14 ⇒ x = 7</code>.</li>' +
            '<li>Plug x = 7 into x + y = 10: <code>7 + y = 10 ⇒ y = 3</code>.</li>' +
            '<li>Check: <code>7 + 3 = 10</code> ✓ and <code>7 − 3 = 4</code> ✓!</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Watch the Sign!</strong> When multiplying an equation by −1 or moving a term across “=”, change <u>every</u> term’s sign (+ becomes −, − becomes +).</div>' +
          '<details class="sr-check"><summary>Q1. Are lines 2x + 3y = 5 and 4x + 6y = 10 parallel or coincident?</summary><p><strong>Answer: Coincident!</strong> 2/4 = 3/6 = 5/10 = ½ ⇒ Infinitely many solutions.</p></details>' +
        '</section>';
      }
    },

    /* 3. QUADRATIC EQUATIONS */
    {
      match: /quadratic|second\s*degree/i,
      badge: 'ALGEBRA · BOARD SPECIAL',
      title: 'Quadratic Equations — Complete Visual Guide',
      subtitle: 'Standard form, Quadratic Formula, Discriminant D = b²−4ac & nature of roots made easy.',
      readTime: '6–7 min read',
      topics: ['ax²+bx+c=0', 'Quadratic Formula', 'Discriminant', 'Nature of Roots'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Standard Form &amp; Quadratic Formula</h4><p>Any equation of degree 2 written as <strong>ax² + bx + c = 0</strong> (with <em>a ≠ 0</em>) has roots given by Sridharacharya’s famous formula:</p></div></div>' +
          '<div class="sr-formula-banner">x = (−b ± √(b² − 4ac)) / 2a</div>' +
          '<div class="sr-callout is-gold"><strong>🇮🇳 Indian Heritage:</strong> Mathematician <strong>Sridharacharya</strong> (c. 870 CE) and <strong>Brahmagupta</strong> solved quadratic equations centuries before Europe!</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Discriminant (D = b² − 4ac) — Predict Roots Without Solving!</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Value of D</th><th>Nature of Roots</th><th>Visual Meaning</th></tr></thead><tbody>' +
            '<tr><td><strong>D &gt; 0</strong></td><td>2 distinct real roots</td><td>Crosses x-axis twice</td></tr>' +
            '<tr><td><strong>D = 0</strong></td><td>2 equal real roots (−b/2a)</td><td>Just touches x-axis once</td></tr>' +
            '<tr><td><strong>D &lt; 0</strong></td><td>No real roots (imaginary)</td><td>Floats above/below x-axis</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-solved"><h5>✅ Solved Example: Find k so 2x² + kx + 3 = 0 has equal roots</h5><ol>' +
            '<li>Equal roots means <strong>D = 0 ⇒ b² − 4ac = 0</strong>.</li>' +
            '<li>Here a=2, b=k, c=3: <code>k² − 4(2)(3) = 0 ⇒ k² = 24</code>.</li>' +
            '<li>Take square root: <strong>k = ±√24 = ±2√6</strong> ✓.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. For x² + 4x + 5 = 0, how many real roots exist?</summary><p><strong>Answer: Zero!</strong> D = 4² − 4(1)(5) = 16 − 20 = −4 (&lt; 0) ⇒ No real roots.</p></details>' +
        '</section>';
      }
    },

    /* 4. ARITHMETIC PROGRESSIONS */
    {
      match: /arithmetic\s*progression|sequence|pattern|progression/i,
      badge: 'SEQUENCES · BOARD SPECIAL',
      title: 'Arithmetic Progressions (AP) — Complete Visual Guide',
      subtitle: 'Common difference, nth term, sum of n terms & real-life stair/saving problems.',
      readTime: '6 min read',
      topics: ['First term a', 'Common Diff d', 'nth Term aₙ', 'Sum Sₙ', 'Shortcuts'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>What is an AP?</h4><p>A list of numbers where you add the <strong>exact same step (d)</strong> every time! Example: <strong>3, 7, 11, 15, 19…</strong> (first term <em>a = 3</em>, common difference <em>d = +4</em>).</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 95" width="100%" role="img" aria-label="AP jumps of +4">' +
            '<circle cx="80" cy="58" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="80" y="64" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">3</text>' +
            '<circle cx="210" cy="58" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="210" y="64" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">7</text>' +
            '<circle cx="340" cy="58" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="340" y="64" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">11</text>' +
            '<circle cx="470" cy="58" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="470" y="64" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">15</text>' +
            '<circle cx="575" cy="58" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="575" y="64" text-anchor="middle" fill="#92400e" font-size="15" font-weight="800">aₙ</text>' +
            '<path d="M104 42 Q145 8 186 42" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="145" y="22" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+4</text>' +
            '<path d="M234 42 Q275 8 316 42" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="275" y="22" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+4</text>' +
            '<path d="M364 42 Q405 8 446 42" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="405" y="22" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+4</text>' +
            '<text x="522" y="62" text-anchor="middle" fill="#475569" font-size="16" font-weight="800">…</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">aₙ = a + (n − 1)d &nbsp;&nbsp;|&nbsp;&nbsp; Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)</div>' +
          '<div class="sr-solved"><h5>✅ Solved Example: Find 15th term &amp; sum of 15 terms for 3, 7, 11…</h5><ol>' +
            '<li><code>a = 3, d = 7 − 3 = 4, n = 15</code>.</li>' +
            '<li><code>a₁₅ = 3 + (15 − 1)×4 = 3 + 56 = 59</code>.</li>' +
            '<li><code>S₁₅ = (15/2)(3 + 59) = (15/2)×62 = 15×31 = 465</code> ✓.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-gold"><strong>Quick Sums:</strong> 1+2+…+n = <strong>n(n+1)/2</strong> &nbsp;|&nbsp; First n odd numbers = <strong>n²</strong> &nbsp;|&nbsp; Common difference d can be <strong>positive, negative, or zero</strong>!</div>' +
        '</section>';
      }
    },

    /* 5. TRIANGLES & SIMILARITY */
    {
      match: /triangle|congruen|similar|pythagor/i,
      badge: 'GEOMETRY · VISUAL GUIDE',
      title: 'Triangles — Angles, Congruence & Similarity Guide',
      subtitle: 'Angle sum, exterior angle, BPT/Thales theorem, similarity ratios & Pythagoras.',
      readTime: '6 min read',
      topics: ['Angle Sum 180°', 'Exterior Angle', 'Congruence vs Similarity', 'BPT', 'Pythagoras'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Congruent (≅) vs Similar (∼)</h4><p><strong>Congruent</strong> = exact same shape AND exact same size. <strong>Similar</strong> = same shape (equal angles), sides in proportion (zoomed copy!).</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Property</th><th>Criteria</th><th>Side / Area Ratio</th></tr></thead><tbody>' +
            '<tr><td><strong>Congruence (≅)</strong></td><td>SSS, SAS, ASA, AAS, RHS</td><td>Sides 1:1 · Areas 1:1</td></tr>' +
            '<tr><td><strong>Similarity (∼)</strong></td><td>AAA (AA), SSS, SAS</td><td>Sides a:b ⇒ <strong>Areas a²:b²</strong></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-formula-banner">Angle Sum = 180° &nbsp;|&nbsp; Pythagoras: h² = b² + p² &nbsp;|&nbsp; BPT: AD/DB = AE/EC</div>' +
          '<div class="sr-callout is-blue"><strong>Must-Know Pythagorean Triples:</strong> <strong>(3, 4, 5)</strong>, <strong>(5, 12, 13)</strong>, <strong>(6, 8, 10)</strong>, <strong>(7, 24, 25)</strong>, <strong>(8, 15, 17)</strong>.</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Triangle Inequality Trap:</strong> Sum of ANY 2 sides must be <u>strictly greater</u> than the 3rd side! (e.g. 2, 3, 5 CANNOT form a triangle.)</div>' +
          '<details class="sr-check"><summary>Q1. Two similar triangles have sides in ratio 2:3. What is the ratio of their areas?</summary><p><strong>Answer: 4 : 9!</strong> Area ratio = square of side ratio = 2² : 3².</p></details>' +
        '</section>';
      }
    },

    /* 6. TRIGONOMETRY */
    {
      match: /trigonometr|height.*dist/i,
      badge: 'TRIGONOMETRY · BOARD SPECIAL',
      title: 'Trigonometry & Heights/Distances — Visual Guide',
      subtitle: 'SOH-CAH-TOA ratios, complete 0°–90° value table, identities & elevation/depression.',
      readTime: '7 min read',
      topics: ['sin/cos/tan', 'Standard Table', '3 Identities', 'Heights & Distances'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Right Triangle Ratios (SOH-CAH-TOA)</h4><p>For acute angle <strong>θ</strong> inside a right-angled triangle:</p></div></div>' +
          '<div class="sr-formula-banner">sin θ = Opp/Hyp &nbsp;|&nbsp; cos θ = Adj/Hyp &nbsp;|&nbsp; tan θ = Opp/Adj</div>' +
          '<table class="sr-table"><thead><tr><th>Ratio</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody>' +
            '<tr><td><strong>sin θ</strong></td><td>0</td><td>½</td><td>1/√2</td><td>√3/2</td><td>1</td></tr>' +
            '<tr><td><strong>cos θ</strong></td><td>1</td><td>√3/2</td><td>1/√2</td><td>½</td><td>0</td></tr>' +
            '<tr><td><strong>tan θ</strong></td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>Not defined</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>Finger / √ Trick for sin θ:</strong> Write <code>√0/2, √1/2, √2/2, √3/2, √4/2</code> → gives <strong>0, ½, 1/√2, √3/2, 1</strong>! Reverse the row to get cos θ!</div>' +
          '<div class="sr-explain-box"><strong>3 Golden Identities:</strong><br>① <code>sin²θ + cos²θ = 1</code> &nbsp;|&nbsp; ② <code>1 + tan²θ = sec²θ</code> &nbsp;|&nbsp; ③ <code>1 + cot²θ = cosec²θ</code></div>' +
          '<div class="sr-solved"><h5>✅ Heights &amp; Distances Example</h5><p>Shadow of a tower = 10 m when Sun elevation = 45°. Height = ?<br><code>tan 45° = Height / 10 ⇒ 1 = Height / 10 ⇒ Height = 10 m</code> ✓</p></div>' +
        '</section>';
      }
    },

    /* 7. COORDINATE GEOMETRY */
    {
      match: /coordinate|graph|cartesian/i,
      badge: 'GEOMETRY · VISUAL GUIDE',
      title: 'Coordinate Geometry — Complete Visual Guide',
      subtitle: 'Quadrants, Distance formula, Section formula, Midpoint & slope explained visually.',
      readTime: '5–6 min read',
      topics: ['4 Quadrants', 'Distance', 'Section Formula', 'Midpoint'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Quadrants &amp; Essential Formulas</h4><p>Every point is written <strong>(x, y)</strong>: <em>x</em> = horizontal distance (abscissa), <em>y</em> = vertical distance (ordinate).</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Quadrant Signs</h5><p>I: <strong>(+, +)</strong> &nbsp;|&nbsp; II: <strong>(−, +)</strong><br>III: <strong>(−, −)</strong> &nbsp;|&nbsp; IV: <strong>(+, −)</strong></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>On the Axes</h5><p>Point on <strong>x-axis</strong>: <strong>(x, 0)</strong><br>Point on <strong>y-axis</strong>: <strong>(0, y)</strong></p></div>' +
          '</div>' +
          '<div class="sr-formula-banner">Distance = √((x₂−x₁)² + (y₂−y₁)²) &nbsp;|&nbsp; Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)</div>' +
          '<div class="sr-explain-box"><strong>Section Formula (ratio m₁ : m₂):</strong> <code>x = (m₁x₂ + m₂x₁)/(m₁+m₂)</code>, &nbsp; <code>y = (m₁y₂ + m₂y₁)/(m₁+m₂)</code></div>' +
          '<div class="sr-solved"><h5>✅ Example: Distance from (0, 0) to (6, 8)</h5><p><code>d = √(6² + 8²) = √(36 + 64) = √100 = 10 units</code> ✓</p></div>' +
        '</section>';
      }
    },

    /* 8. CIRCLES, TANGENTS & SECTORS */
    {
      match: /circle|chord|tangent|arc|sector/i,
      badge: 'GEOMETRY · VISUAL GUIDE',
      title: 'Circles, Tangents & Sectors — Complete Visual Guide',
      subtitle: 'Radius-tangent 90° rule, equal external tangents, arc length & sector area.',
      readTime: '6 min read',
      topics: ['Chord Rules', 'Tangent ⊥ Radius', 'PA = PB', 'Sector & Arc'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Core Circle &amp; Tangent Theorems</h4></div></div>' +
          '<div class="sr-steps">' +
            '<div><b>Rule 1</b> A tangent touches a circle at <strong>exactly 1 point</strong> and is ALWAYS <strong>perpendicular (90°)</strong> to the radius at that point!</div>' +
            '<div><b>Rule 2</b> Two tangents drawn from the same external point P have <strong>equal length (PA = PB)</strong>.</div>' +
            '<div><b>Rule 3</b> Perpendicular from the centre to any chord <strong>bisects</strong> the chord into 2 equal halves.</div>' +
            '<div><b>Rule 4</b> Angle at the centre = <strong>2 ×</strong> angle at the circumference; angle in a semicircle = <strong>90°</strong>.</div>' +
          '</div>' +
          '<div class="sr-formula-banner">Arc = (θ/360°) × 2πr &nbsp;|&nbsp; Sector Area = (θ/360°) × πr²</div>' +
          '<div class="sr-solved"><h5>✅ Tangent Length Example</h5><p>Distance from centre = 13 cm, radius = 5 cm. By Pythagoras: <code>t = √(13² − 5²) = √144 = 12 cm</code> ✓</p></div>' +
        '</section>';
      }
    },

    /* 9. MENSURATION / SURFACE AREA & VOLUME */
    {
      match: /perimeter|area|mensuration|volume|surface|solid|prism|cylinder|cone|sphere|cube/i,
      badge: 'MENSURATION · COMPLETE CHEAT SHEET',
      title: 'Areas, Surface Areas & Volumes — Complete Guide',
      subtitle: 'Every 2D & 3D shape formula side-by-side with unit conversion tricks.',
      readTime: '6–7 min read',
      topics: ['2D Shapes', 'Cuboid/Cube', 'Cylinder/Cone', 'Sphere/Hemisphere', 'Units'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>3D Solids Master Formula Table</h4><p><strong>CSA</strong> = Curved/Lateral surface (walls only). <strong>TSA</strong> = Total surface (walls + top + bottom).</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Solid</th><th>CSA / LSA</th><th>TSA</th><th>Volume</th></tr></thead><tbody>' +
            '<tr><td><strong>Cuboid</strong></td><td>2h(l + b)</td><td>2(lb + bh + hl)</td><td>l × b × h</td></tr>' +
            '<tr><td><strong>Cube</strong></td><td>4a²</td><td>6a²</td><td>a³</td></tr>' +
            '<tr><td><strong>Cylinder</strong></td><td>2πrh</td><td>2πr(r + h)</td><td>πr²h</td></tr>' +
            '<tr><td><strong>Cone</strong> (l=√(r²+h²))</td><td>πrl</td><td>πr(r + l)</td><td>⅓πr²h</td></tr>' +
            '<tr><td><strong>Sphere</strong></td><td>4πr²</td><td>4πr²</td><td>⁴⁄₃πr³</td></tr>' +
            '<tr><td><strong>Hemisphere</strong></td><td>2πr²</td><td>3πr²</td><td>²⁄₃πr³</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-red"><strong>⚠️ Unit Check:</strong> Length = cm | Area = cm² | Volume = cm³ | <strong>1 m³ = 1000 Litres</strong> | <strong>1000 cm³ = 1 Litre</strong>! Always use radius <em>r = d/2</em>, never diameter!</div>' +
        '</section>';
      }
    },

    /* 10. STATISTICS & PROBABILITY */
    {
      match: /data|statistic|mean|median|mode|probabilit|chance/i,
      badge: 'STATS & PROBABILITY · VISUAL GUIDE',
      title: 'Statistics & Probability — Complete Visual Guide',
      subtitle: 'Mean, Median, Mode, empirical relation & probability rules explained simply.',
      readTime: '6 min read',
      topics: ['Mean', 'Median', 'Mode', '3 Median = Mode + 2 Mean', 'Probability'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Mean, Median &amp; Mode Made Effortless</h4></div></div>' +
          '<div class="sr-explain-box"><ul>' +
            '<li><strong>Mean (Average):</strong> Sum of all values ÷ total count.</li>' +
            '<li><strong>Median:</strong> Exact <u>middle value</u> AFTER sorting smallest → largest!</li>' +
            '<li><strong>Mode:</strong> Value that appears the <u>most times</u>.</li>' +
          '</ul></div>' +
          '<div class="sr-formula-banner">3 Median = Mode + 2 Mean &nbsp;|&nbsp; P(E) = Favourable / Total Outcomes</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Probability Limits</h5><p><strong>0 ≤ P(E) ≤ 1</strong> always!<br>Impossible = 0 · Sure = 1<br><code>P(E) + P(not E) = 1</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Quick Sample Spaces</h5><p>1 coin = 2 · 2 coins = 4<br>1 die = 6 · 2 dice = 36<br>Cards = 52 (4 suits × 13)</p></div>' +
          '</div>' +
        '</section>';
      }
    },

    /* 11. FRACTIONS & DECIMALS */
    {
      match: /fraction|decimal/i,
      badge: 'FOUNDATION & MIDDLE · VISUAL GUIDE',
      title: 'Fractions & Decimals — Zero-to-Hero Visual Guide',
      subtitle: 'Numerator/denominator, LCM addition, keep-change-flip division & decimal shifts.',
      readTime: '6 min read',
      topics: ['Proper/Improper', 'Add/Subtract', 'Multiply/Divide', 'Decimal Places'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Fraction Operations Step-by-Step</h4><p>A fraction <strong>a/b</strong> means <em>a equal parts out of b total equal parts</em> (b ≠ 0).</p></div></div>' +
          '<div class="sr-steps">' +
            '<div><b>Add / Sub</b> Same denominator? Combine tops directly. Different denominators? Take <strong>LCM</strong> first! (e.g. <code>2/3 + 1/6 = 4/6 + 1/6 = 5/6</code>)</div>' +
            '<div><b>Multiply</b> Top × Top, Bottom × Bottom. Simplify early! (e.g. <code>2/3 × 3/5 = 2/5</code>)</div>' +
            '<div><b>Divide</b> <strong>Keep – Change – Flip!</strong> <code>(a/b) ÷ (c/d) = (a/b) × (d/c)</code></div>' +
            '<div><b>Decimals</b> Line up the decimal dots for +/−. When multiplying, count total digits after the dots!</div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>Must-Know Conversions:</strong> ½ = 0.5 · ¼ = 0.25 · ¾ = 0.75 · ⅕ = 0.2 · ⅛ = 0.125 · ⅓ = 0.333…</div>' +
        '</section>';
      }
    },

    /* 12. INTEGERS */
    {
      match: /integer/i,
      badge: 'CLASSES 6–7 · VISUAL GUIDE',
      title: 'Integers — Number Line & Sign Rules Guide',
      subtitle: 'Master negative numbers, adding/subtracting jumps & sign multiplication forever.',
      readTime: '5 min read',
      topics: ['Number Line', 'Adding Signs', 'Minus Minus', '× and ÷ Signs'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Number Line Rule</h4><p>Moving <strong>RIGHT → increases (+)</strong>. Moving <strong>LEFT ← decreases (−)</strong>. That’s why <strong>−2 is GREATER than −7</strong>!</p></div></div>' +
          '<div class="sr-formula-banner">(+)(+) = + &nbsp;|&nbsp; (−)(−) = + &nbsp;|&nbsp; (+)(−) = − &nbsp;|&nbsp; (−)(+) = −</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Addition / Subtraction</h5><p>Same signs: <strong>ADD</strong> &amp; keep sign.<br>Different signs: <strong>SUBTRACT</strong> &amp; keep larger number’s sign!<br><em>e.g.</em> −8 + 5 = −3</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Double Minus Magic</h5><p><code>a − (−b) = a + b</code><br><em>e.g.</em> 4 − (−3) = 4 + 3 = <strong>7</strong><br>Zero is neither + nor −!</p></div>' +
          '</div>' +
        '</section>';
      }
    },

    /* 13. COMMERCIAL MATHS (Percentage, Ratio, Profit/Loss, Interest) */
    {
      match: /percentage|percent|profit|loss|discount|interest|ratio|proportion|comparing\s*quantit/i,
      badge: 'COMMERCIAL MATHS · VISUAL GUIDE',
      title: 'Percentage, Ratio, Profit-Loss & Interest Guide',
      subtitle: 'Fast mental fractions, base rules (CP vs MP), SI & CI formulas made crystal clear.',
      readTime: '7 min read',
      topics: ['% Fraction Table', 'Profit/Loss/Discount', 'SI & CI', 'Ratio Tricks'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Core Commercial Maths Formulas</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Topic</th><th>Formula</th><th>Base / Trap</th></tr></thead><tbody>' +
            '<tr><td><strong>% Change</strong></td><td>(Change ÷ Original) × 100</td><td>ALWAYS divide by <u>Original</u>!</td></tr>' +
            '<tr><td><strong>Profit / Loss %</strong></td><td>(Profit or Loss ÷ CP) × 100</td><td>ALWAYS on Cost Price (CP)!</td></tr>' +
            '<tr><td><strong>Discount %</strong></td><td>(Discount ÷ MP) × 100</td><td>ALWAYS on Marked Price (MP)!</td></tr>' +
            '<tr><td><strong>Simple Interest</strong></td><td>SI = (P × R × T) ÷ 100</td><td>Amount = P + SI</td></tr>' +
            '<tr><td><strong>Compound Interest</strong></td><td>A = P(1 + R/100)ᵀ</td><td>CI = A − P (2 yr diff = P(R/100)²)</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>Speed Fraction Table:</strong> 50%=½ · 25%=¼ · 20%=⅕ · 10%=⅒ · 12.5%=⅛ · 33⅓%=⅓ · 16⅔%=⅙ · 66⅔%=⅔.</div>' +
        '</section>';
      }
    },

    /* 14. LINES, ANGLES, QUADRILATERALS & SYMMETRY */
    {
      match: /angle|lines|parallel|transversal|symmetry|quadrilateral|polygon|parallelogram|rhombus|trapezium|shape/i,
      badge: 'GEOMETRY · VISUAL GUIDE',
      title: 'Lines, Angles, Polygons & Symmetry Guide',
      subtitle: 'Parallel line pairs, polygon angle sums, diagonals & rotational/line symmetry.',
      readTime: '6 min read',
      topics: ['Angle Pairs', 'Parallel Lines', 'Polygon Sums', 'Quadrilaterals'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Angle Pairs &amp; Polygon Master Rules</h4></div></div>' +
          '<div class="sr-formula-banner">Interior Sum = (n − 2) × 180° &nbsp;|&nbsp; Exterior Sum (ALL polygons) = 360°</div>' +
          '<div class="sr-steps">' +
            '<div><b>Linear Pair</b> Two adjacent angles on a straight line sum to <strong>180°</strong>.</div>' +
            '<div><b>Complementary</b> Sum = <strong>90°</strong> &nbsp;|&nbsp; <b>Supplementary</b> Sum = <strong>180°</strong>.</div>' +
            '<div><b>Parallel + Transversal</b> Corresponding &amp; Alternate interior angles are <strong>equal</strong>; Co-interior angles sum to <strong>180°</strong>!</div>' +
            '<div><b>Special Areas</b> Trapezium = ½(a+b)h · Rhombus = ½ × d₁ × d₂ · Parallelogram = b × h.</div>' +
          '</div>' +
        '</section>';
      }
    },

    /* 15. ALGEBRAIC EXPRESSIONS & EXPONENTS */
    {
      match: /algebra|expression|identit|factoris|exponent|power|surd/i,
      badge: 'ALGEBRA · VISUAL GUIDE',
      title: 'Algebraic Identities & Exponents — Visual Guide',
      subtitle: 'Master all 4 standard identities, common factorisation & laws of exponents.',
      readTime: '5–6 min read',
      topics: ['4 Identities', 'Laws of Exponents', 'Negative Powers', 'Tips'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Must-Memorize Identities &amp; Laws of Exponents</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Algebraic Identities</h5><p>(a+b)² = a² + 2ab + b²<br>(a−b)² = a² − 2ab + b²<br>a² − b² = (a+b)(a−b)<br>(x+a)(x+b) = x² + (a+b)x + ab</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Laws of Exponents</h5><p>aᵐ · aⁿ = aᵐ⁺ⁿ<br>aᵐ ÷ aⁿ = aᵐ⁻ⁿ<br>(aᵐ)ⁿ = aᵐⁿ<br>a⁰ = 1 &nbsp;|&nbsp; a⁻ⁿ = 1/aⁿ</p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Shortcut Example: 98 × 102</h5><p><code>(100 − 2)(100 + 2) = 100² − 2² = 10,000 − 4 = 9,996</code> ✓</p></div>' +
        '</section>';
      }
    }
  ]);
})();
