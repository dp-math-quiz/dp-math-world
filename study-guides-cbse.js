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
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> Never include negative or fractional powers (like <code>1/x</code> or <code>√x</code>). <strong>Sign Trap:</strong> In <code>α + β = −b/a</code>, don’t drop the leading minus when <em>b</em> is negative (e.g. if <code>b = −5</code>, then <code>−b = +5</code>)!</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 205" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Three cases of linear equation graphs: intersecting, coincident, and parallel">' +
            '<rect x="2" y="2" width="636" height="201" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="26" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">Pair of Linear Equations — 3 Graph Cases</text>' +
            '<rect x="18" y="38" width="192" height="142" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="114" y="56" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">Intersecting Lines</text>' +
            '<line x1="48" y1="95" x2="180" y2="95" stroke="#94a3b8" stroke-width="1.4"/><line x1="114" y1="64" x2="114" y2="128" stroke="#94a3b8" stroke-width="1.4"/>' +
            '<line x1="62" y1="125" x2="166" y2="65" stroke="#2563eb" stroke-width="2.6"/><line x1="66" y1="65" x2="162" y2="125" stroke="#dc2626" stroke-width="2.6"/>' +
            '<circle cx="114" cy="95" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>' +
            '<text x="114" y="144" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">a₁/a₂ ≠ b₁/b₂</text>' +
            '<text x="114" y="159" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Unique (1 Solution)</text>' +
            '<text x="114" y="173" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">Consistent</text>' +
            '<rect x="224" y="38" width="192" height="142" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
            '<text x="320" y="56" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">Coincident Lines</text>' +
            '<line x1="254" y1="95" x2="386" y2="95" stroke="#94a3b8" stroke-width="1.4"/><line x1="320" y1="64" x2="320" y2="128" stroke="#94a3b8" stroke-width="1.4"/>' +
            '<line x1="268" y1="123" x2="372" y2="67" stroke="#16a34a" stroke-width="5"/>' +
            '<line x1="268" y1="123" x2="372" y2="67" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="6,5"/>' +
            '<text x="320" y="144" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">a₁/a₂ = b₁/b₂ = c₁/c₂</text>' +
            '<text x="320" y="159" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="700">Infinite Solutions</text>' +
            '<text x="320" y="173" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">Dependent Consistent</text>' +
            '<rect x="430" y="38" width="192" height="142" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
            '<text x="526" y="56" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">Parallel Lines</text>' +
            '<line x1="460" y1="95" x2="592" y2="95" stroke="#94a3b8" stroke-width="1.4"/><line x1="526" y1="64" x2="526" y2="128" stroke="#94a3b8" stroke-width="1.4"/>' +
            '<line x1="472" y1="112" x2="566" y2="66" stroke="#2563eb" stroke-width="2.6"/>' +
            '<line x1="486" y1="128" x2="580" y2="82" stroke="#dc2626" stroke-width="2.6"/>' +
            '<text x="526" y="144" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">a₁/a₂ = b₁/b₂ ≠ c₁/c₂</text>' +
            '<text x="526" y="159" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">No Solution (0)</text>' +
            '<text x="526" y="173" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">Inconsistent</text>' +
            '<text x="320" y="196" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Balance Rule: LHS = RHS — apply the exact same operation to both sides!</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 212" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Discriminant D greater than 0, equal to 0, and less than 0 parabola cases">' +
            '<rect x="2" y="2" width="636" height="208" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="26" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">Discriminant D = b² − 4ac — Visual Root Predictor (a &gt; 0)</text>' +
            '<rect x="18" y="38" width="192" height="144" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="114" y="56" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">D &gt; 0</text>' +
            '<line x1="46" y1="100" x2="182" y2="100" stroke="#64748b" stroke-width="1.6"/><line x1="114" y1="62" x2="114" y2="130" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 64 64 Q 114 176 164 64" fill="none" stroke="#2563eb" stroke-width="2.8"/>' +
            '<circle cx="84.1" cy="100" r="4.5" fill="#dc2626"/><circle cx="143.9" cy="100" r="4.5" fill="#dc2626"/>' +
            '<text x="114" y="144" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">2 Distinct Real Roots</text>' +
            '<text x="114" y="159" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="700">Crosses x-axis twice</text>' +
            '<text x="114" y="173" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">x² − 5x + 6 = 0 (D = 1)</text>' +
            '<rect x="224" y="38" width="192" height="144" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
            '<text x="320" y="56" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">D = 0</text>' +
            '<line x1="252" y1="112" x2="388" y2="112" stroke="#64748b" stroke-width="1.6"/><line x1="320" y1="62" x2="320" y2="130" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 270 64 Q 320 160 370 64" fill="none" stroke="#16a34a" stroke-width="2.8"/>' +
            '<circle cx="320" cy="112" r="5" fill="#dc2626"/>' +
            '<text x="320" y="144" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">2 Equal Real Roots</text>' +
            '<text x="320" y="159" text-anchor="middle" fill="#166534" font-size="10.2" font-weight="700">Touches at x = −b / 2a</text>' +
            '<text x="320" y="173" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">x² − 4x + 4 = 0 (D = 0)</text>' +
            '<rect x="430" y="38" width="192" height="144" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
            '<text x="526" y="56" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">D &lt; 0</text>' +
            '<line x1="458" y1="116" x2="594" y2="116" stroke="#64748b" stroke-width="1.6"/><line x1="526" y1="62" x2="526" y2="130" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 476 64 Q 526 142 576 64" fill="none" stroke="#d97706" stroke-width="2.8"/>' +
            '<text x="526" y="144" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">No Real Roots</text>' +
            '<text x="526" y="159" text-anchor="middle" fill="#92400e" font-size="10.2" font-weight="700">Never touches x-axis</text>' +
            '<text x="526" y="173" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">x² + 4x + 5 = 0 (D = −4)</text>' +
            '<text x="320" y="201" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">x = (−b ± √D) / 2a  ·  Sum of roots = −b/a  ·  Product = c/a</text>' +
          '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> Divide the <u>entire</u> numerator <code>(−b ± √D)</code> by <code>2a</code> — not just <code>√D</code>! Always include <code>±</code> and keep the signs of <em>a, b, c</em> intact.</div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> Common difference is <strong>d = a₂ − a₁</strong> (NOT <code>a₁ − a₂</code>)! <strong>Memory Trick:</strong> Term 1 already has 0 jumps of <em>d</em>, so the <em>n</em>th term has <strong>(n − 1)</strong> jumps, never <em>n</em>!</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 130" width="100%" role="img" aria-label="Angle sum 180 and 3-4-5 right triangle">' +
            '<polygon points="75,108 245,108 165,24" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
            '<text x="165" y="18" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">∠A</text><text x="64" y="114" fill="#1e3a8a" font-size="11.5" font-weight="800">∠B</text><text x="252" y="114" fill="#1e3a8a" font-size="11.5" font-weight="800">∠C</text>' +
            '<text x="162" y="92" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">∠A+∠B+∠C = 180°</text>' +
            '<polygon points="385,108 515,108 515,24" fill="#dcfce7" stroke="#16a34a" stroke-width="2.4"/>' +
            '<rect x="501" y="94" width="14" height="14" fill="none" stroke="#334155" stroke-width="1.6"/>' +
            '<text x="450" y="124" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">4</text><text x="526" y="70" fill="#166534" font-size="12" font-weight="800">3</text><text x="436" y="60" fill="#dc2626" font-size="13" font-weight="900">5</text>' +
            '<text x="568" y="66" fill="#0f172a" font-size="11" font-weight="800">3²+4² = 5²</text><text x="568" y="82" fill="#475569" font-size="10.5">9+16 = 25</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 210" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Right triangle SOH-CAH-TOA labels and angle of elevation equals angle of depression">' +
            '<rect x="2" y="2" width="636" height="206" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<rect x="18" y="16" width="295" height="178" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="165" y="38" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">Right Triangle &amp; SOH-CAH-TOA</text>' +
            '<polygon points="55,142 232,142 232,60" fill="#dbeafe" stroke="#1e3a8a" stroke-width="2.4"/>' +
            '<rect x="218" y="128" width="14" height="14" fill="none" stroke="#334155" stroke-width="1.6"/>' +
            '<path d="M 87 142 A 32 32 0 0 0 83.8 128" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
            '<text x="97" y="137" fill="#dc2626" font-size="12.5" font-weight="900">θ</text>' +
            '<text x="128" y="90" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="800">Hypotenuse (h)</text>' +
            '<text x="143" y="158" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Adjacent (b)</text>' +
            '<text x="239" y="100" fill="#166534" font-size="11" font-weight="800">Opposite</text>' +
            '<text x="255" y="114" fill="#166534" font-size="10.5" font-weight="800">(p)</text>' +
            '<rect x="30" y="166" width="271" height="20" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1.2"/>' +
            '<text x="165" y="180" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">sin = O/H  ·  cos = A/H  ·  tan = O/A</text>' +
            '<rect x="327" y="16" width="295" height="178" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
            '<text x="474" y="38" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">Angle of Elevation = Depression</text>' +
            '<line x1="352" y1="74" x2="594" y2="74" stroke="#b45309" stroke-width="1.8" stroke-dasharray="5,4"/>' +
            '<line x1="352" y1="148" x2="594" y2="148" stroke="#475569" stroke-width="2"/>' +
            '<rect x="538" y="74" width="20" height="74" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
            '<text x="578" y="115" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">Tower</text>' +
            '<line x1="388" y1="148" x2="538" y2="74" stroke="#dc2626" stroke-width="2.4"/>' +
            '<circle cx="388" cy="148" r="4" fill="#0f172a"/><circle cx="538" cy="74" r="4" fill="#0f172a"/>' +
            '<path d="M 418 148 A 30 30 0 0 0 414.9 134.7" fill="none" stroke="#2563eb" stroke-width="2"/>' +
            '<text x="424" y="142" fill="#1e3a8a" font-size="10.2" font-weight="800">θ (elev.)</text>' +
            '<path d="M 508 74 A 30 30 0 0 0 511.1 87.3" fill="none" stroke="#2563eb" stroke-width="2"/>' +
            '<text x="476" y="90" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">θ (depr.)</text>' +
            '<text x="474" y="169" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">Horizontal lines are ∥ ⇒ ∠elev = ∠depr</text>' +
            '<text x="474" y="183" text-anchor="middle" fill="#78350f" font-size="10" font-weight="700">Always measure θ from the horizontal line!</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">sin θ = Opp/Hyp &nbsp;|&nbsp; cos θ = Adj/Hyp &nbsp;|&nbsp; tan θ = Opp/Adj</div>' +
          '<table class="sr-table"><thead><tr><th>Ratio</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr></thead><tbody>' +
            '<tr><td><strong>sin θ</strong></td><td>0</td><td>½</td><td>1/√2</td><td>√3/2</td><td>1</td></tr>' +
            '<tr><td><strong>cos θ</strong></td><td>1</td><td>√3/2</td><td>1/√2</td><td>½</td><td>0</td></tr>' +
            '<tr><td><strong>tan θ</strong></td><td>0</td><td>1/√3</td><td>1</td><td>√3</td><td>Not defined</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>Finger / √ Trick for sin θ:</strong> Write <code>√0/2, √1/2, √2/2, √3/2, √4/2</code> → gives <strong>0, ½, 1/√2, √3/2, 1</strong>! Reverse the row to get cos θ!</div>' +
          '<div class="sr-explain-box"><strong>3 Golden Identities:</strong><br>① <code>sin²θ + cos²θ = 1</code> &nbsp;|&nbsp; ② <code>1 + tan²θ = sec²θ</code> &nbsp;|&nbsp; ③ <code>1 + cot²θ = cosec²θ</code></div>' +
          '<div class="sr-solved"><h5>✅ Heights &amp; Distances Example</h5><p>Shadow of a tower = 10 m when Sun elevation = 45°. Height = ?<br><code>tan 45° = Height / 10 ⇒ 1 = Height / 10 ⇒ Height = 10 m</code> ✓</p></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> <em>Opposite</em> and <em>Adjacent</em> <strong>swap</strong> when you switch acute angles — always label sides relative to <em>θ</em>! Also <code>sin²θ = (sin θ)²</code>, NOT <code>sin(θ²)</code>.</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 215" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Cartesian quadrants and distance formula right triangle from (1,1) to (4,5)">' +
            '<rect x="2" y="2" width="636" height="211" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<rect x="165" y="26" width="128" height="110" fill="#dcfce7" opacity="0.65"/>' +
            '<rect x="45" y="26" width="120" height="110" fill="#eff6ff" opacity="0.75"/>' +
            '<rect x="45" y="136" width="120" height="58" fill="#fef3c7" opacity="0.7"/>' +
            '<rect x="165" y="136" width="128" height="58" fill="#fee2e2" opacity="0.65"/>' +
            '<line x1="38" y1="136" x2="300" y2="136" stroke="#334155" stroke-width="2"/><polygon points="300,136 292,131 292,141" fill="#334155"/><text x="305" y="140" fill="#0f172a" font-size="11.5" font-weight="800">x</text>' +
            '<line x1="165" y1="198" x2="165" y2="20" stroke="#334155" stroke-width="2"/><polygon points="165,20 160,28 170,28" fill="#334155"/><text x="171" y="24" fill="#0f172a" font-size="11.5" font-weight="800">y</text>' +
            '<text x="287" y="40" text-anchor="end" fill="#166534" font-size="10.5" font-weight="800">Q I (+,+)</text>' +
            '<text x="51" y="40" fill="#1e3a8a" font-size="10.5" font-weight="800">Q II (−,+)</text>' +
            '<text x="51" y="185" fill="#92400e" font-size="10.5" font-weight="800">Q III (−,−)</text>' +
            '<text x="287" y="185" text-anchor="end" fill="#991b1b" font-size="10.5" font-weight="800">Q IV (+,−)</text>' +
            '<line x1="181" y1="120" x2="229" y2="120" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<line x1="229" y1="120" x2="229" y2="56" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<rect x="220" y="111" width="9" height="9" fill="none" stroke="#334155" stroke-width="1.3"/>' +
            '<line x1="181" y1="120" x2="229" y2="56" stroke="#dc2626" stroke-width="2.6"/>' +
            '<circle cx="181" cy="120" r="4" fill="#1e3a8a"/><text x="174" y="132" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">A(1,1)</text>' +
            '<circle cx="229" cy="56" r="4" fill="#1e3a8a"/><text x="234" y="59" fill="#0f172a" font-size="9.5" font-weight="800">B(4,5)</text>' +
            '<circle cx="205" cy="88" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.2"/><text x="198" y="84" text-anchor="end" fill="#92400e" font-size="9.5" font-weight="800">M(2.5,3)</text>' +
            '<text x="205" y="132" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">3</text>' +
            '<text x="235" y="92" fill="#166534" font-size="10" font-weight="800">4</text>' +
            '<text x="190" y="101" fill="#dc2626" font-size="9.5" font-weight="800">d=5</text>' +
            '<text x="159" y="150" text-anchor="end" fill="#334155" font-size="9.5" font-weight="700">(0,0)</text>' +
            '<rect x="324" y="20" width="298" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="473" y="38" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Distance Formula</text>' +
            '<text x="473" y="55" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">d = √((x₂ − x₁)² + (y₂ − y₁)²)</text>' +
            '<text x="473" y="69" text-anchor="middle" fill="#475569" font-size="9.8" font-weight="700">A(1,1) → B(4,5): √(3² + 4²) = √25 = 5</text>' +
            '<rect x="324" y="82" width="298" height="54" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
            '<text x="473" y="100" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Midpoint Formula</text>' +
            '<text x="473" y="117" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">M = ((x₁ + x₂)/2 , (y₁ + y₂)/2)</text>' +
            '<text x="473" y="131" text-anchor="middle" fill="#475569" font-size="9.8" font-weight="700">Midpoint of A(1,1) &amp; B(4,5) = (2.5 , 3)</text>' +
            '<rect x="324" y="144" width="298" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
            '<text x="473" y="162" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Section Formula (ratio m₁ : m₂)</text>' +
            '<text x="473" y="179" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="800">x = (m₁x₂ + m₂x₁) / (m₁ + m₂)</text>' +
            '<text x="473" y="192" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="800">y = (m₁y₂ + m₂y₁) / (m₁ + m₂)</text>' +
          '</svg></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Quadrant Signs</h5><p>I: <strong>(+, +)</strong> &nbsp;|&nbsp; II: <strong>(−, +)</strong><br>III: <strong>(−, −)</strong> &nbsp;|&nbsp; IV: <strong>(+, −)</strong></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>On the Axes</h5><p>Point on <strong>x-axis</strong>: <strong>(x, 0)</strong><br>Point on <strong>y-axis</strong>: <strong>(0, y)</strong></p></div>' +
          '</div>' +
          '<div class="sr-formula-banner">Distance = √((x₂−x₁)² + (y₂−y₁)²) &nbsp;|&nbsp; Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)</div>' +
          '<div class="sr-explain-box"><strong>Section Formula (ratio m₁ : m₂):</strong> <code>x = (m₁x₂ + m₂x₁)/(m₁+m₂)</code>, &nbsp; <code>y = (m₁y₂ + m₂y₁)/(m₁+m₂)</code></div>' +
          '<div class="sr-solved"><h5>✅ Example: Distance from (0, 0) to (6, 8)</h5><p><code>d = √(6² + 8²) = √(36 + 64) = √100 = 10 units</code> ✓</p></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> Always write <strong>(x, y)</strong> — <em>“walk along the corridor (x), then climb the stairs (y)”</em>! In Section Formula, <strong>cross-multiply</strong>: pair <code>m₁</code> with <code>x₂</code> and <code>m₂</code> with <code>x₁</code>.</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 155" width="100%" role="img" aria-label="Circle anatomy: radius, diameter, chord, arc, tangent">' +
            '<circle cx="195" cy="78" r="56" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
            '<circle cx="195" cy="78" r="4" fill="#0f172a"/><text x="180" y="75" fill="#0f172a" font-size="11.5" font-weight="800">O</text>' +
            '<line x1="195" y1="78" x2="251" y2="78" stroke="#2563eb" stroke-width="2.4"/><text x="220" y="72" fill="#1e3a8a" font-size="11" font-weight="800">r</text>' +
            '<line x1="149" y1="45" x2="241" y2="45" stroke="#16a34a" stroke-width="2.4"/><text x="195" y="38" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">Chord</text>' +
            '<line x1="251" y1="22" x2="251" y2="134" stroke="#dc2626" stroke-width="2.8"/><text x="260" y="42" fill="#dc2626" font-size="11" font-weight="800">Tangent</text>' +
            '<rect x="239" y="78" width="12" height="12" fill="none" stroke="#334155" stroke-width="1.5"/>' +
            '<rect x="335" y="20" width="285" height="114" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2"/>' +
            '<text x="477" y="48" text-anchor="middle" fill="#854d0e" font-size="12.5" font-weight="800">Circle Quick Facts</text>' +
            '<text x="477" y="72" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Diameter d = 2r (longest chord!)</text>' +
            '<text x="477" y="95" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Circumference C = 2πr = πd</text>' +
            '<text x="477" y="118" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">Tangent ⊥ Radius (90°) always</text>' +
          '</svg></div>' +
          '<div class="sr-steps">' +
            '<div><b>Rule 1</b> A tangent touches a circle at <strong>exactly 1 point</strong> and is ALWAYS <strong>perpendicular (90°)</strong> to the radius at that point!</div>' +
            '<div><b>Rule 2</b> Two tangents drawn from the same external point P have <strong>equal length (PA = PB)</strong>.</div>' +
            '<div><b>Rule 3</b> Perpendicular from the centre to any chord <strong>bisects</strong> the chord into 2 equal halves.</div>' +
            '<div><b>Rule 4</b> Angle at the centre = <strong>2 ×</strong> angle at the circumference; angle in a semicircle = <strong>90°</strong>.</div>' +
          '</div>' +
          '<div class="sr-formula-banner">Arc = (θ/360°) × 2πr &nbsp;|&nbsp; Sector Area = (θ/360°) × πr²</div>' +
          '<div class="sr-solved"><h5>✅ Tangent Length Example</h5><p>Distance from centre = 13 cm, radius = 5 cm. By Pythagoras: <code>t = √(13² − 5²) = √144 = 12 cm</code> ✓</p></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> In <code>Arc = (θ/360°)×2πr</code> and <code>Sector = (θ/360°)×πr²</code>, <em>θ</em> must be the <strong>central angle at O</strong> — not an angle on the circumference! Use <code>πr²</code> for area and <code>2πr</code> for length.</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 100" width="100%" role="img" aria-label="2D and 3D shape gallery">' +
            '<rect x="28" y="28" width="54" height="44" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="42" y="16" width="54" height="44" fill="rgba(37,99,235,0.22)" stroke="#1e3a8a" stroke-width="1.8"/><text x="62" y="90" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Cuboid / Cube</text>' +
            '<ellipse cx="220" cy="24" rx="34" ry="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/><line x1="186" y1="24" x2="186" y2="68" stroke="#16a34a" stroke-width="2"/><line x1="254" y1="24" x2="254" y2="68" stroke="#16a34a" stroke-width="2"/><path d="M186 68 A34 10 0 0 0 254 68" fill="none" stroke="#16a34a" stroke-width="2"/><text x="220" y="90" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">Cylinder</text>' +
            '<polygon points="380,14 342,68 418,68" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><ellipse cx="380" cy="68" rx="38" ry="8" fill="rgba(245,158,11,0.3)" stroke="#b45309" stroke-width="1.8"/><text x="380" y="90" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">Cone</text>' +
            '<circle cx="535" cy="44" r="30" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/><ellipse cx="535" cy="44" rx="30" ry="10" fill="none" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4,3"/><text x="535" y="90" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">Sphere</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 210" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Mean, Median, Mode dot plot and Probability scale from 0 to 1">' +
            '<rect x="2" y="2" width="636" height="206" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<rect x="18" y="16" width="296" height="178" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="166" y="37" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">Mean, Median &amp; Mode — Visualised</text>' +
            '<text x="166" y="53" text-anchor="middle" fill="#475569" font-size="10.2" font-weight="700">Sorted data:  1,  2,  2,  4,  5,  10</text>' +
            '<line x1="34" y1="144" x2="298" y2="144" stroke="#334155" stroke-width="2"/>' +
            '<line x1="42" y1="141" x2="42" y2="147" stroke="#334155" stroke-width="1.5"/><text x="42" y="159" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">0</text>' +
            '<line x1="90" y1="141" x2="90" y2="147" stroke="#334155" stroke-width="1.5"/><text x="90" y="159" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">2</text>' +
            '<line x1="138" y1="141" x2="138" y2="147" stroke="#334155" stroke-width="1.5"/><text x="138" y="159" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">4</text>' +
            '<line x1="186" y1="141" x2="186" y2="147" stroke="#334155" stroke-width="1.5"/><text x="186" y="159" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">6</text>' +
            '<line x1="234" y1="141" x2="234" y2="147" stroke="#334155" stroke-width="1.5"/><text x="234" y="159" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">8</text>' +
            '<line x1="282" y1="141" x2="282" y2="147" stroke="#334155" stroke-width="1.5"/><text x="282" y="159" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="700">10</text>' +
            '<circle cx="66" cy="134" r="6.5" fill="#2563eb"/><circle cx="90" cy="134" r="6.5" fill="#16a34a"/><circle cx="90" cy="118" r="6.5" fill="#16a34a"/>' +
            '<circle cx="138" cy="134" r="6.5" fill="#2563eb"/><circle cx="162" cy="134" r="6.5" fill="#2563eb"/><circle cx="282" cy="134" r="6.5" fill="#2563eb"/>' +
            '<text x="72" y="96" text-anchor="middle" fill="#166534" font-size="9.8" font-weight="800">Mode = 2</text>' +
            '<line x1="78" y1="100" x2="87" y2="111" stroke="#16a34a" stroke-width="1.6"/>' +
            '<line x1="114" y1="78" x2="114" y2="142" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<text x="114" y="73" text-anchor="middle" fill="#92400e" font-size="9.8" font-weight="800">Median = 3</text>' +
            '<polygon points="138,144 132,152 144,152" fill="#dc2626"/>' +
            '<text x="172" y="96" text-anchor="middle" fill="#991b1b" font-size="9.8" font-weight="800">Mean = 4</text>' +
            '<line x1="164" y1="100" x2="142" y2="126" stroke="#dc2626" stroke-width="1.6"/>' +
            '<rect x="28" y="167" width="276" height="20" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1.2"/>' +
            '<text x="166" y="181" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">Mode = 2 (most) · Med = 3 (mid) · Mean = 24÷6 = 4</text>' +
            '<rect x="326" y="16" width="296" height="178" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
            '<text x="474" y="37" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">Probability Scale: 0 ≤ P(E) ≤ 1</text>' +
            '<rect x="364" y="88" width="110" height="18" rx="4" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>' +
            '<rect x="474" y="88" width="110" height="18" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>' +
            '<circle cx="364" cy="97" r="6" fill="#dc2626"/><text x="364" y="79" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="900">0</text>' +
            '<circle cx="474" cy="97" r="6" fill="#d97706"/><text x="474" y="79" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="900">½ (0.5)</text>' +
            '<circle cx="584" cy="97" r="6" fill="#16a34a"/><text x="584" y="79" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="900">1</text>' +
            '<text x="364" y="124" text-anchor="middle" fill="#991b1b" font-size="10" font-weight="800">Impossible</text><text x="364" y="137" text-anchor="middle" fill="#475569" font-size="9.2" font-weight="700">e.g. 7 on die</text>' +
            '<text x="474" y="124" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">Equally Likely</text><text x="474" y="137" text-anchor="middle" fill="#475569" font-size="9.2" font-weight="700">e.g. Coin Head</text>' +
            '<text x="584" y="124" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">Sure / Certain</text><text x="584" y="137" text-anchor="middle" fill="#475569" font-size="9.2" font-weight="700">e.g. Sun rises</text>' +
            '<rect x="342" y="149" width="264" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="474" y="165" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">P(E) + P(not E) = 1</text>' +
            '<text x="474" y="179" text-anchor="middle" fill="#78350f" font-size="9.8" font-weight="700">P(E) = Favourable Outcomes ÷ Total</text>' +
          '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> <strong>ALWAYS sort data</strong> smallest → largest before finding the Median! Probability can <strong>never</strong> be negative or greater than 1 (e.g. <code>1.2</code> or <code>120%</code> is impossible!).</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 130" width="100%" role="img" aria-label="Equivalent fractions 1/2 equals 2/4 equals 3/6">' +
            '<rect x="20" y="24" width="170" height="44" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/><rect x="20" y="24" width="85" height="44" rx="6" fill="#2563eb"/><text x="105" y="92" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">1 / 2</text>' +
            '<text x="212" y="52" text-anchor="middle" fill="#0f172a" font-size="18" font-weight="900">=</text>' +
            '<rect x="235" y="24" width="170" height="44" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/><rect x="235" y="24" width="85" height="44" rx="6" fill="#16a34a"/><line x1="277.5" y1="24" x2="277.5" y2="68" stroke="#fff" stroke-width="2"/><line x1="320" y1="24" x2="320" y2="68" stroke="#334155" stroke-width="1.5"/><line x1="362.5" y1="24" x2="362.5" y2="68" stroke="#334155" stroke-width="1.5"/><text x="320" y="92" text-anchor="middle" fill="#166534" font-size="13" font-weight="800">2 / 4</text>' +
            '<text x="427" y="52" text-anchor="middle" fill="#0f172a" font-size="18" font-weight="900">=</text>' +
            '<rect x="450" y="24" width="170" height="44" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/><rect x="450" y="24" width="85" height="44" rx="6" fill="#ea580c"/><line x1="478" y1="24" x2="478" y2="68" stroke="#fff" stroke-width="1.8"/><line x1="506" y1="24" x2="506" y2="68" stroke="#fff" stroke-width="1.8"/><line x1="535" y1="24" x2="535" y2="68" stroke="#334155" stroke-width="1.5"/><line x1="563" y1="24" x2="563" y2="68" stroke="#334155" stroke-width="1.5"/><line x1="591" y1="24" x2="591" y2="68" stroke="#334155" stroke-width="1.5"/><text x="535" y="92" text-anchor="middle" fill="#c2410c" font-size="13" font-weight="800">3 / 6 (= 0.5)</text>' +
            '<text x="320" y="118" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">Multiply top &amp; bottom by the same number ⇒ Equivalent Fraction (same shaded size!)</text>' +
          '</svg></div>' +
          '<div class="sr-steps">' +
            '<div><b>Add / Sub</b> Same denominator? Combine tops directly. Different denominators? Take <strong>LCM</strong> first! (e.g. <code>2/3 + 1/6 = 4/6 + 1/6 = 5/6</code>)</div>' +
            '<div><b>Multiply</b> Top × Top, Bottom × Bottom. Simplify early! (e.g. <code>2/3 × 3/5 = 2/5</code>)</div>' +
            '<div><b>Divide</b> <strong>Keep – Change – Flip!</strong> <code>(a/b) ÷ (c/d) = (a/b) × (d/c)</code></div>' +
            '<div><b>Decimals</b> Line up the decimal dots for +/−. When multiplying, count total digits after the dots!</div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>Must-Know Conversions:</strong> ½ = 0.5 · ¼ = 0.25 · ¾ = 0.75 · ⅕ = 0.2 · ⅛ = 0.125 · ⅓ = 0.333…</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> <strong>NEVER</strong> add denominators directly (<code>1/2 + 1/3 ≠ 2/5</code>; correct is <code>3/6 + 2/6 = 5/6</code>)! <strong>Division Trick:</strong> <strong>KCF</strong> — Keep, Change (÷→×), Flip!</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 110" width="100%" role="img" aria-label="Integers number line from minus 5 to plus 5">' +
            '<line x1="40" y1="56" x2="600" y2="56" stroke="#0f172a" stroke-width="3"/>' +
            '<polygon points="40,56 54,48 54,64" fill="#dc2626"/><polygon points="600,56 586,48 586,64" fill="#16a34a"/>' +
            '<text x="150" y="24" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="800">← Subtract / Smaller (−)</text>' +
            '<text x="490" y="24" text-anchor="middle" fill="#16a34a" font-size="11.5" font-weight="800">Add / Bigger (+) →</text>' +
            '<circle cx="90" cy="56" r="5" fill="#dc2626"/><text x="90" y="80" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">−5</text>' +
            '<circle cx="136" cy="56" r="5" fill="#dc2626"/><text x="136" y="80" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">−4</text>' +
            '<circle cx="182" cy="56" r="5" fill="#dc2626"/><text x="182" y="80" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">−3</text>' +
            '<circle cx="228" cy="56" r="6.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/><text x="228" y="80" text-anchor="middle" fill="#78350f" font-size="12" font-weight="900">−2</text>' +
            '<circle cx="274" cy="56" r="5" fill="#dc2626"/><text x="274" y="80" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">−1</text>' +
            '<circle cx="320" cy="56" r="7" fill="#0f172a"/><text x="320" y="82" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">0</text>' +
            '<circle cx="366" cy="56" r="5" fill="#16a34a"/><text x="366" y="80" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">+1</text>' +
            '<circle cx="412" cy="56" r="5" fill="#16a34a"/><text x="412" y="80" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">+2</text>' +
            '<circle cx="458" cy="56" r="5" fill="#16a34a"/><text x="458" y="80" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">+3</text>' +
            '<circle cx="504" cy="56" r="5" fill="#16a34a"/><text x="504" y="80" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">+4</text>' +
            '<circle cx="550" cy="56" r="5" fill="#16a34a"/><text x="550" y="80" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">+5</text>' +
            '<text x="320" y="102" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">Example: −2 sits RIGHT of −5 ⇒ −2 &gt; −5!</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">(+)(+) = + &nbsp;|&nbsp; (−)(−) = + &nbsp;|&nbsp; (+)(−) = − &nbsp;|&nbsp; (−)(+) = −</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Addition / Subtraction</h5><p>Same signs: <strong>ADD</strong> &amp; keep sign.<br>Different signs: <strong>SUBTRACT</strong> &amp; keep larger number’s sign!<br><em>e.g.</em> −8 + 5 = −3</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Double Minus Magic</h5><p><code>a − (−b) = a + b</code><br><em>e.g.</em> 4 − (−3) = 4 + 3 = <strong>7</strong><br>Zero is neither + nor −!</p></div>' +
          '</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> <code>−5</code> is <strong>smaller</strong> than <code>−2</code> (more debt = less money!). Don’t confuse <code>−3 − 4 = −7</code> (adding same signs) with <code>(−3) × (−4) = +12</code> (multiplying signs)!</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 105" width="100%" role="img" aria-label="CP to Profit or Loss to SP and MP to Discount to SP flow">' +
            '<rect x="20" y="28" width="115" height="48" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="77" y="57" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="900">CP (Buy)</text>' +
            '<line x1="135" y1="52" x2="225" y2="52" stroke="#16a34a" stroke-width="2.6"/><polygon points="225,46 236,52 225,58" fill="#16a34a"/>' +
            '<text x="180" y="42" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="800">+Profit% / −Loss%</text>' +
            '<rect x="240" y="28" width="135" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.4"/><text x="307" y="57" text-anchor="middle" fill="#166534" font-size="13" font-weight="900">SP (Selling)</text>' +
            '<line x1="475" y1="52" x2="386" y2="52" stroke="#dc2626" stroke-width="2.6"/><polygon points="386,46 375,52 386,58" fill="#dc2626"/>' +
            '<text x="430" y="42" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">−Discount%</text>' +
            '<rect x="478" y="28" width="140" height="48" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="548" y="57" text-anchor="middle" fill="#92400e" font-size="13" font-weight="900">MP (Tag Price)</text>' +
            '<text x="320" y="96" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">Profit/Loss % is ALWAYS on CP  ·  Discount % is ALWAYS on MP!</text>' +
          '</svg></div>' +
          '<table class="sr-table"><thead><tr><th>Topic</th><th>Formula</th><th>Base / Trap</th></tr></thead><tbody>' +
            '<tr><td><strong>% Change</strong></td><td>(Change ÷ Original) × 100</td><td>ALWAYS divide by <u>Original</u>!</td></tr>' +
            '<tr><td><strong>Profit / Loss %</strong></td><td>(Profit or Loss ÷ CP) × 100</td><td>ALWAYS on Cost Price (CP)!</td></tr>' +
            '<tr><td><strong>Discount %</strong></td><td>(Discount ÷ MP) × 100</td><td>ALWAYS on Marked Price (MP)!</td></tr>' +
            '<tr><td><strong>Simple Interest</strong></td><td>SI = (P × R × T) ÷ 100</td><td>Amount = P + SI</td></tr>' +
            '<tr><td><strong>Compound Interest</strong></td><td>A = P(1 + R/100)ᵀ</td><td>CI = A − P (2 yr diff = P(R/100)²)</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>Speed Fraction Table:</strong> 50%=½ · 25%=¼ · 20%=⅕ · 10%=⅒ · 12.5%=⅛ · 33⅓%=⅓ · 16⅔%=⅙ · 66⅔%=⅔.</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> A 20% increase followed by a 20% decrease does <strong>NOT</strong> return to original — it gives a <strong>4% loss</strong> (<code>100 → 120 → 96</code>)! Profit/Loss % is ALWAYS on <strong>CP</strong>; Discount % is ALWAYS on <strong>MP</strong>.</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 150" width="100%" role="img" aria-label="Parallel lines cut by a transversal">' +
            '<line x1="60" y1="45" x2="340" y2="45" stroke="#2563eb" stroke-width="3"/><text x="44" y="50" fill="#1e3a8a" font-size="12" font-weight="800">l</text>' +
            '<line x1="60" y1="108" x2="340" y2="108" stroke="#2563eb" stroke-width="3"/><text x="44" y="113" fill="#1e3a8a" font-size="12" font-weight="800">m</text>' +
            '<line x1="150" y1="12" x2="255" y2="138" stroke="#dc2626" stroke-width="2.8"/>' +
            '<circle cx="177" cy="45" r="4" fill="#0f172a"/><circle cx="230" cy="108" r="4" fill="#0f172a"/>' +
            '<text x="193" y="38" fill="#dc2626" font-size="12" font-weight="800">a</text>' +
            '<text x="159" y="61" fill="#16a34a" font-size="12" font-weight="800">b</text>' +
            '<text x="246" y="101" fill="#dc2626" font-size="12" font-weight="800">a</text>' +
            '<text x="210" y="124" fill="#16a34a" font-size="12" font-weight="800">b</text>' +
            '<rect x="375" y="18" width="245" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
            '<text x="497" y="45" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">When l ∥ m:</text>' +
            '<text x="497" y="68" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Corresponding: a = a, b = b</text>' +
            '<text x="497" y="90" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="700">Alternate Interior (Z): equal!</text>' +
            '<text x="497" y="112" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700">Co-interior (C): a + b = 180°</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">Interior Sum = (n − 2) × 180° &nbsp;|&nbsp; Exterior Sum (ALL polygons) = 360°</div>' +
          '<div class="sr-steps">' +
            '<div><b>Linear Pair</b> Two adjacent angles on a straight line sum to <strong>180°</strong>.</div>' +
            '<div><b>Complementary</b> Sum = <strong>90°</strong> &nbsp;|&nbsp; <b>Supplementary</b> Sum = <strong>180°</strong>.</div>' +
            '<div><b>Parallel + Transversal</b> Corresponding &amp; Alternate interior angles are <strong>equal</strong>; Co-interior angles sum to <strong>180°</strong>!</div>' +
            '<div><b>Special Areas</b> Trapezium = ½(a+b)h · Rhombus = ½ × d₁ × d₂ · Parallelogram = b × h.</div>' +
          '</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> <strong>C–S Alphabet Trick:</strong> <strong>C</strong>omplementary = <strong>90°</strong> (C comes first), <strong>S</strong>upplementary = <strong>180°</strong> (S comes after)! For regular polygons, <code>Exterior Angle = 360° ÷ n</code> is the fastest shortcut.</div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 160" width="100%" role="img" aria-label="Visual geometric proof of (a+b) squared equals a squared plus 2ab plus b squared">' +
            '<rect x="120" y="16" width="84" height="84" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="162" y="63" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="900">a²</text>' +
            '<rect x="204" y="16" width="46" height="84" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="227" y="63" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">ab</text>' +
            '<rect x="120" y="100" width="84" height="44" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/><text x="162" y="127" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">ab</text>' +
            '<rect x="204" y="100" width="46" height="44" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/><text x="227" y="127" text-anchor="middle" fill="#166534" font-size="13" font-weight="900">b²</text>' +
            '<text x="162" y="12" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">a</text><text x="227" y="12" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">b</text>' +
            '<text x="108" y="62" text-anchor="end" fill="#1e3a8a" font-size="11" font-weight="800">a</text><text x="108" y="126" text-anchor="end" fill="#166534" font-size="11" font-weight="800">b</text>' +
            '<rect x="305" y="34" width="310" height="92" rx="12" fill="#0f234c" stroke="#f59e0b" stroke-width="2"/>' +
            '<text x="460" y="66" text-anchor="middle" fill="#fde68a" font-size="15" font-weight="900">(a + b)² = a² + 2ab + b²</text>' +
            '<text x="460" y="96" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">Look at the square! Area = a² + ab + ab + b²</text>' +
            '<text x="460" y="114" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">NEVER forget the middle 2ab!</text>' +
          '</svg></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Algebraic Identities</h5><p>(a+b)² = a² + 2ab + b²<br>(a−b)² = a² − 2ab + b²<br>a² − b² = (a+b)(a−b)<br>(x+a)(x+b) = x² + (a+b)x + ab</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Laws of Exponents</h5><p>aᵐ · aⁿ = aᵐ⁺ⁿ<br>aᵐ ÷ aⁿ = aᵐ⁻ⁿ<br>(aᵐ)ⁿ = aᵐⁿ<br>a⁰ = 1 &nbsp;|&nbsp; a⁻ⁿ = 1/aⁿ</p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Shortcut Example: 98 × 102</h5><p><code>(100 − 2)(100 + 2) = 100² − 2² = 10,000 − 4 = 9,996</code> ✓</p></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Mistake / Memory Trick:</strong> <code>(a + b)² ≠ a² + b²</code> — <strong>never</strong> drop the middle <code>2ab</code>! Also <code>a⁰ = 1</code> (for <em>a ≠ 0</em>, NOT <code>0</code>), and <code>aᵐ · aⁿ = aᵐ⁺ⁿ</code> (<strong>add</strong> powers, don’t multiply!).</div>' +
        '</section>';
      }
    }
  ]);
})();
