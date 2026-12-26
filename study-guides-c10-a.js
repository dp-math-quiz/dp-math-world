/* DP MATH WORLD — CBSE Class 10 Board Special Visual Guides: Chapters 2–7 (study-guides-c10-a.js)
 * Real Numbers-level zero-to-hero guides with custom SVG diagrams, step-by-step solved NCERT examples,
 * comparison tables, board traps, and interactive tap-to-reveal self-check questions.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  window.DP_STUDY_REGISTER([
    /* ============ CHAPTER 2: POLYNOMIALS ============ */
    {
      match: /chapter\s*2\s*:\s*polynomial|^polynomials/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 2 · ALGEBRA (20 MARKS) · ⭐ BOARD FOCUS',
      title: 'Polynomials — Complete Visual Guide',
      subtitle: 'Zero-to-hero guide: anatomy of a polynomial, graph zeroes, splitting middle term & Vieta formulas.',
      readTime: '7–9 min visual read',
      topics: ['Terms & Degree', 'Graph Zeroes', 'α+β & αβ', 'Forming Quadratic', 'Self-Checks'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>What is a Polynomial? (Term &amp; Degree Anatomy)</h4><p>A polynomial combines constants and variables using <strong>+, −, ×</strong> where every variable exponent is a <strong>whole number (0, 1, 2, 3…)</strong>.</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>✅ Valid Polynomials</h5><p><code>5x² − 3x + 7</code> (degree 2)<br><code>√3·x + 2</code> (constant √3 is fine!)<br><code>8</code> (constant polynomial, degree 0)</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>❌ NOT Polynomials</h5><p><code>1/x = x⁻¹</code> (negative power)<br><code>√x = x¹ᐟ²</code> (fractional power)<br><code>x + 3/(x−1)</code> (variable in denominator)</p></div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>Degree:</strong> The <u>highest exponent</u> of x. In <code>2x³ − 7x² + 5x − 9</code>: leading coefficient = <strong>2</strong>, constant term = <strong>−9</strong>, degree = <strong>3</strong> (Cubic).</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Geometrical Meaning of Zeroes (3-Graph Visual!)</h4><p>A <strong>zero of p(x)</strong> is any x-value where <strong>p(x) = 0</strong>. On a graph, simply <strong>count how many points touch or cross the horizontal x-axis!</strong></p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 680 155" width="100%" role="img" aria-label="Three parabola cases showing 2, 1 and 0 zeroes">' +
            /* Case 1: 2 zeroes */
            '<rect x="10" y="10" width="206" height="135" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.8"/>' +
            '<line x1="25" y1="95" x2="201" y2="95" stroke="#64748b" stroke-width="1.6"/>' +
            '<line x1="113" y1="26" x2="113" y2="122" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 55 34 Q 113 158 171 34" fill="none" stroke="#2563eb" stroke-width="3"/>' +
            '<circle cx="77" cy="95" r="5.5" fill="#dc2626"/><circle cx="149" cy="95" r="5.5" fill="#dc2626"/>' +
            '<text x="113" y="136" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">2 Distinct Zeroes (crosses twice)</text>' +
            /* Case 2: 1 zero */
            '<rect x="237" y="10" width="206" height="135" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="1.8"/>' +
            '<line x1="252" y1="95" x2="428" y2="95" stroke="#64748b" stroke-width="1.6"/>' +
            '<line x1="340" y1="26" x2="340" y2="122" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 282 32 Q 340 158 398 32" fill="none" stroke="#ca8a04" stroke-width="3"/>' +
            '<circle cx="340" cy="95" r="5.5" fill="#dc2626"/>' +
            '<text x="340" y="136" text-anchor="middle" fill="#854d0e" font-size="11.5" font-weight="800">1 Zero (vertex touches x-axis)</text>' +
            /* Case 3: 0 zeroes */
            '<rect x="464" y="10" width="206" height="135" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.8"/>' +
            '<line x1="479" y1="95" x2="655" y2="95" stroke="#64748b" stroke-width="1.6"/>' +
            '<line x1="567" y1="26" x2="567" y2="122" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 509 28 Q 567 118 625 28" fill="none" stroke="#dc2626" stroke-width="3"/>' +
            '<text x="567" y="136" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">0 Real Zeroes (never touches)</text>' +
          '</svg></div>' +
          '<p style="font-size:.88rem;color:#475569;margin:.3rem 0 0;">🎯 <strong>Tip:</strong> For <code>ax² + bx + c</code>, if <strong>a &gt; 0</strong> the parabola opens <strong>UP (∪)</strong>; if <strong>a &lt; 0</strong> it opens <strong>DOWN (∩)</strong>.</p>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Relationship Between Zeroes &amp; Coefficients (Board Gold!)</h4><p>If <strong>α</strong> and <strong>β</strong> are zeroes of <code>ax² + bx + c</code> (<em>a ≠ 0</em>):</p></div></div>' +
          '<div class="sr-formula-banner">α + β = −b / a &nbsp;&nbsp;|&nbsp;&nbsp; α · β = c / a</div>' +
          '<div class="sr-callout is-blue"><strong>Reverse Formula (Forming a Quadratic):</strong> If Sum (S) and Product (P) are given → <strong>p(x) = k[x² − Sx + P]</strong> (any non-zero k).</div>' +
          '<div class="sr-solved"><h5>✅ Solved Example (NCERT Classic!)</h5><p>Find the zeroes of <code>6x² − 3 − 7x</code> and verify the relation.</p><ol>' +
            '<li><strong>Reorder first!</strong> Standard form: <code>6x² − 7x − 3</code> → a = 6, b = −7, c = −3.</li>' +
            '<li>Product <code>a×c = −18</code>, Sum <code>b = −7</code> → numbers are <strong>−9 and +2</strong>.</li>' +
            '<li>Split: <code>6x² − 9x + 2x − 3 = 3x(2x−3) + 1(2x−3) = (2x−3)(3x+1)</code>.</li>' +
            '<li>Zeroes: <strong>α = 3/2, β = −1/3</strong>.</li>' +
            '<li>Verify: <code>3/2 − 1/3 = 7/6 = −(−7)/6</code> ✓ &nbsp;|&nbsp; <code>(3/2)(−1/3) = −1/2 = −3/6</code> ✓.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Board Trap:</strong> Questions often shuffle the order (like <code>6x² − 3 − 7x</code>)! Always rearrange to <strong>ax² + bx + c</strong> before picking a, b, c. Also remember useful identity: <strong>α² + β² = (α+β)² − 2αβ</strong>.</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">4</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. Find a quadratic polynomial whose zeroes have Sum = 1/4 and Product = −1.</summary><p><strong>Answer:</strong> <code>k[x² − (1/4)x − 1]</code>. Choose k = 4 to clear fraction → <strong>4x² − x − 4</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. If one zero of (k−1)x² + kx + 1 is −3, find k.</summary><p><strong>Answer:</strong> Plug x = −3 → <code>(k−1)(9) − 3k + 1 = 0 ⇒ 6k − 8 = 0 ⇒ k = 4/3</code>.</p></details>' +
          '<details class="sr-check"><summary>Q3. Can a quadratic polynomial have 3 zeroes?</summary><p><strong>Answer: NO!</strong> A polynomial of degree <em>n</em> can have at most <em>n</em> zeroes, so degree 2 has at most 2.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 3: PAIR OF LINEAR EQUATIONS ============ */
    {
      match: /chapter\s*3\s*:\s*pair of linear|pair of linear equations/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 3 · ALGEBRA (20 MARKS) · ⭐ BOARD FOCUS',
      title: 'Pair of Linear Equations — Complete Visual Guide',
      subtitle: 'Understand 3 graph cases visually, a₁/a₂ ratio test, Substitution & Elimination + word problems.',
      readTime: '8–9 min visual read',
      topics: ['3 Graph Cases', 'Ratio Table', 'Substitution', 'Elimination', 'Word Problems'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Three Possible Pictures of Two Lines (SVG!)</h4><p>Each equation <code>a₁x + b₁y + c₁ = 0</code> draws a <strong>straight line</strong>. Two lines in a plane behave in only 3 ways:</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 680 155" width="100%" role="img" aria-label="Intersecting, Coincident and Parallel lines">' +
            '<rect x="10" y="10" width="206" height="135" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
            '<line x1="35" y1="108" x2="188" y2="30" stroke="#15803d" stroke-width="3"/>' +
            '<line x1="38" y1="36" x2="188" y2="108" stroke="#2563eb" stroke-width="3"/>' +
            '<circle cx="112" cy="69" r="6" fill="#dc2626"/>' +
            '<text x="113" y="122" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="800">Intersecting = 1 Solution</text>' +
            '<text x="113" y="137" text-anchor="middle" fill="#166534" font-size="10.5">a₁/a₂ ≠ b₁/b₂ (Consistent)</text>' +

            '<rect x="237" y="10" width="206" height="135" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
            '<line x1="262" y1="106" x2="418" y2="32" stroke="#1e3a8a" stroke-width="6"/>' +
            '<line x1="262" y1="106" x2="418" y2="32" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="8,6"/>' +
            '<text x="340" y="122" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Coincident = ∞ Solutions</text>' +
            '<text x="340" y="137" text-anchor="middle" fill="#1e40af" font-size="10.5">a₁/a₂ = b₁/b₂ = c₁/c₂</text>' +

            '<rect x="464" y="10" width="206" height="135" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>' +
            '<line x1="489" y1="86" x2="645" y2="28" stroke="#991b1b" stroke-width="3"/>' +
            '<line x1="489" y1="112" x2="645" y2="54" stroke="#2563eb" stroke-width="3"/>' +
            '<text x="567" y="122" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">Parallel = NO Solution</text>' +
            '<text x="567" y="137" text-anchor="middle" fill="#b91c1c" font-size="10.5">a₁/a₂ = b₁/b₂ ≠ c₁/c₂</text>' +
          '</svg></div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Two Algebraic Methods (Pick the Fastest!)</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>1. Substitution Method</h5><p>① Express one variable (say <code>x = 14 − y</code>) from Eq 1.<br>② Substitute into Eq 2 and solve.<br>③ Plug back to get the other variable!</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>2. Elimination Method ⭐</h5><p>① Multiply equations to make x (or y) coefficients equal.<br>② <strong>Same sign → Subtract</strong>; <strong>Opposite signs → Add</strong>.<br>③ Solve remaining variable &amp; back-substitute.</p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Solved Elimination Example</h5><p>Solve: <code>2x + 3y = 13</code> and <code>3x − y = 3</code></p><ol>' +
            '<li>Multiply Eq 2 by <strong>3</strong> so y matches 3y: <code>9x − 3y = 9</code>.</li>' +
            '<li>Opposite signs (+3y, −3y) → <strong>ADD!</strong> <code>(2x+9x) = 13+9 ⇒ 11x = 22 ⇒ x = 2</code>.</li>' +
            '<li>Put x = 2 into Eq 2: <code>6 − y = 3 ⇒ y = 3</code>. Check Eq 1: <code>4 + 9 = 13</code> ✓!</li>' +
          '</ol></div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Word Problem Setup Cheat Table</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Problem Type</th><th>Smart Variable Setup</th></tr></thead><tbody>' +
            '<tr><td><strong>2-digit number</strong></td><td>Units digit = y, Tens digit = x ⇒ Number = <strong>10x + y</strong> (reversed: <strong>10y + x</strong>)</td></tr>' +
            '<tr><td><strong>Ages</strong></td><td>Present ages x, y ⇒ 5 years ago: (x−5, y−5) · 5 years hence: (x+5, y+5)</td></tr>' +
            '<tr><td><strong>Fixed + Variable Charge</strong></td><td>Taxi/Library: <strong>Fixed (x) + rate × km/days (y)</strong></td></tr>' +
            '<tr><td><strong>Fractions</strong></td><td>Let fraction = <strong>x / y</strong>; update numerator/denominator separately</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Trap:</strong> Move constants to the <strong>same side</strong> in both equations before comparing <code>c₁/c₂</code>!</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">4</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. For what value of k do kx + 3y = 10 and 2x + y = 5 have NO solution?</summary><p><strong>Answer: k = 6!</strong> Parallel needs k/2 = 3/1 ≠ 10/5 ⇒ k = 6 (and 3 ≠ 2 ✓).</p></details>' +
          '<details class="sr-check"><summary>Q2. The sum of two numbers is 27 and their difference is 5. Find them.</summary><p><strong>Answer: 16 and 11!</strong> Add both: 2x = 32 ⇒ x = 16, y = 27 − 16 = 11.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 4: QUADRATIC EQUATIONS ============ */
    {
      match: /chapter\s*4\s*:\s*quadratic|^quadratic equations/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 4 · ALGEBRA (20 MARKS) · ⭐ BOARD FOCUS',
      title: 'Quadratic Equations — Complete Visual Guide',
      subtitle: 'Zero-to-hero: Sridharacharya formula, Discriminant D = b²−4ac, nature of roots & word problems.',
      readTime: '7–8 min visual read',
      topics: ['ax²+bx+c=0', 'Factorisation', 'Quadratic Formula', 'Discriminant D', 'Word Problems'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Standard Form &amp; Sridharacharya Quadratic Formula</h4><p>Any equation of degree 2 written as <strong>ax² + bx + c = 0</strong> (<em>a ≠ 0</em>) has roots:</p></div></div>' +
          '<div class="sr-formula-banner">x = [ −b ± √(b² − 4ac) ] / 2a &nbsp;&nbsp;|&nbsp;&nbsp; Discriminant D = b² − 4ac</div>' +
          '<div class="sr-callout is-gold"><strong>🇮🇳 Indian Heritage:</strong> Ancient Indian mathematician <strong>Sridharacharya</strong> derived this exact formula centuries before Europe!</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Nature of Roots (Visual Discriminant Guide!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 680 120" width="100%" role="img" aria-label="Discriminant D cases">' +
            '<rect x="10" y="10" width="206" height="100" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
            '<text x="113" y="38" text-anchor="middle" fill="#166534" font-size="16" font-weight="900">D &gt; 0</text>' +
            '<text x="113" y="62" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">2 Distinct Real Roots</text>' +
            '<text x="113" y="84" text-anchor="middle" fill="#334155" font-size="10.5">Perfect square D ⇒ rational roots</text>' +

            '<rect x="237" y="10" width="206" height="100" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
            '<text x="340" y="38" text-anchor="middle" fill="#92400e" font-size="16" font-weight="900">D = 0</text>' +
            '<text x="340" y="62" text-anchor="middle" fill="#b45309" font-size="12" font-weight="800">2 Equal Real Roots</text>' +
            '<text x="340" y="84" text-anchor="middle" fill="#334155" font-size="10.5">Both roots = −b / 2a</text>' +

            '<rect x="464" y="10" width="206" height="100" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
            '<text x="567" y="38" text-anchor="middle" fill="#991b1b" font-size="16" font-weight="900">D &lt; 0</text>' +
            '<text x="567" y="62" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="800">No Real Roots</text>' +
            '<text x="567" y="84" text-anchor="middle" fill="#334155" font-size="10.5">√(negative) is not real</text>' +
          '</svg></div>' +
          '<div class="sr-solved"><h5>✅ Solved Example: Solve 2x² − 7x + 3 = 0 using Formula</h5><ol>' +
            '<li><code>a = 2, b = −7, c = 3</code>.</li>' +
            '<li><code>D = (−7)² − 4(2)(3) = 49 − 24 = 25</code> (&gt; 0 ⇒ 2 distinct real roots!).</li>' +
            '<li><code>x = [7 ± √25] / 4 = [7 ± 5] / 4</code> → <strong>x = 12/4 = 3</strong> or <strong>x = 2/4 = 1/2</strong> ✓.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Trap:</strong> In word problems (age, length, speed), ALWAYS <strong>reject negative values</strong> if length/age/speed cannot be negative! And never cancel <code>x</code> from both sides (you lose the root <code>x = 0</code>!).</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. Find k so kx(x − 2) + 6 = 0 has two equal roots.</summary><p><strong>Answer: k = 6!</strong> Expand: <code>kx² − 2kx + 6 = 0</code>. D = 0 ⇒ <code>4k² − 24k = 0 ⇒ 4k(k−6) = 0</code>. Reject k = 0 (no longer quadratic!) ⇒ <strong>k = 6</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Product of two consecutive positive integers is 306. Find them.</summary><p><strong>Answer: 17 and 18!</strong> <code>x(x+1) = 306 ⇒ x² + x − 306 = 0 ⇒ (x+18)(x−17) = 0 ⇒ x = 17</code>.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 5: ARITHMETIC PROGRESSIONS ============ */
    {
      match: /chapter\s*5\s*:\s*arithmetic progression|^arithmetic progressions/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 5 · ALGEBRA (20 MARKS) · ⭐ BOARD FOCUS',
      title: 'Arithmetic Progressions (AP) — Complete Visual Guide',
      subtitle: 'Step-jumps SVG, nth term from start & end, Gauss sum proof, and real-life word problems.',
      readTime: '7–8 min visual read',
      topics: ['First Term & d', 'nth Term aₙ', 'From the End', 'Gauss Sum Sₙ', 'Shortcuts'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>What is an AP? (Visual Jump Diagram)</h4><p>A sequence where the difference <strong>d = aₙ − aₙ₋₁</strong> between every two consecutive terms stays constant!</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 660 110" width="100%" role="img" aria-label="AP jump diagram a, a+d, a+2d, a+3d">' +
            '<circle cx="80" cy="68" r="26" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="80" y="73" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">a</text>' +
            '<circle cx="215" cy="68" r="26" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="215" y="73" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">a+d</text>' +
            '<circle cx="350" cy="68" r="26" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="350" y="73" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">a+2d</text>' +
            '<circle cx="485" cy="68" r="26" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/><text x="485" y="73" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">a+3d</text>' +
            '<circle cx="595" cy="68" r="26" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="595" y="73" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">aₙ</text>' +
            '<path d="M106 50 Q147 12 189 50" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="147" y="25" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+d</text>' +
            '<path d="M241 50 Q282 12 324 50" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="282" y="25" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+d</text>' +
            '<path d="M376 50 Q417 12 459 50" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="417" y="25" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">+d</text>' +
            '<text x="540" y="72" text-anchor="middle" fill="#475569" font-size="16" font-weight="800">…</text>' +
            '<text x="330" y="104" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">Notice: to reach term #n, you make (n − 1) jumps of d! ⇒ aₙ = a + (n − 1)d</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">aₙ = a + (n − 1)d &nbsp;|&nbsp; Sₙ = n/2[2a + (n − 1)d] = n/2(a + l)</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>From the Last Term (l)</h5><p>nth term from the END = <strong>l − (n − 1)d</strong><br>Finding Sₙ → aₙ = <strong>Sₙ − Sₙ₋₁</strong>!</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Gauss Instant Sum Trick</h5><p>Sum of 1+2+…+n = <strong>n(n+1)/2</strong><br>1+3+5+… (n odds) = <strong>n²</strong><br>2+4+6+… (n evens) = <strong>n(n+1)</strong></p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Board Example: How many 2-digit numbers are divisible by 3?</h5><ol>' +
            '<li>First = <strong>12</strong>, last = <strong>99</strong>, d = <strong>3</strong>.</li>' +
            '<li><code>99 = 12 + (n−1)×3 ⇒ 87 = 3(n−1) ⇒ n−1 = 29 ⇒ n = 30</code> numbers ✓.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-gold"><strong>Smart Term Choice:</strong> If a question says “3 terms of an AP have sum 21”, write them as <strong>(a − d), a, (a + d)</strong> — the <em>d</em> cancels immediately (3a = 21 ⇒ a = 7)!</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. Find the 11th term from the last of the AP: 10, 7, 4, …, −62.</summary><p><strong>Answer: −32!</strong> l = −62, d = −3 ⇒ <code>l − (11−1)d = −62 − 10(−3) = −62 + 30 = −32</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Which term of AP 3, 8, 13, 18… is 78?</summary><p><strong>Answer: 16th term!</strong> <code>78 = 3 + (n−1)×5 ⇒ 75 = 5(n−1) ⇒ n = 16</code>.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 6: TRIANGLES ============ */
    {
      match: /chapter\s*6\s*:\s*triangle/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 6 · GEOMETRY (15 MARKS) · ⭐ BOARD FOCUS',
      title: 'Triangles & Similarity — Complete Visual Guide',
      subtitle: 'Basic Proportionality Theorem (Thales/BPT) SVG, AA/SSS/SAS similarity & area ratio traps.',
      readTime: '7–8 min visual read',
      topics: ['BPT / Thales SVG', 'Converse of BPT', 'Similarity Criteria', 'Perimeter & Area Ratios'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Basic Proportionality Theorem (Thales Theorem / BPT)</h4><p>If a line is drawn <strong>parallel to one side</strong> of a triangle intersecting the other two sides, it divides them in the <strong>same ratio!</strong></p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Triangle ABC with parallel line DE showing BPT">' +
            '<polygon points="180,20 80,145 280,145" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>' +
            '<line x1="125" y1="88" x2="235" y2="88" stroke="#dc2626" stroke-width="3"/>' +
            '<text x="180" y="14" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">A</text>' +
            '<text x="68" y="152" fill="#1e3a8a" font-size="13" font-weight="800">B</text>' +
            '<text x="288" y="152" fill="#1e3a8a" font-size="13" font-weight="800">C</text>' +
            '<text x="108" y="88" fill="#dc2626" font-size="13" font-weight="800">D</text>' +
            '<text x="242" y="88" fill="#dc2626" font-size="13" font-weight="800">E</text>' +
            '<rect x="335" y="25" width="290" height="118" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2"/>' +
            '<text x="480" y="52" text-anchor="middle" fill="#854d0e" font-size="13" font-weight="800">DE ∥ BC  ⇒  BPT Ratios:</text>' +
            '<text x="480" y="78" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">AD / DB = AE / EC</text>' +
            '<text x="480" y="102" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">Also: AD / AB = AE / AC = DE / BC</text>' +
            '<text x="480" y="124" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="800">△ADE ∼ △ABC (by AA Similarity!)</text>' +
          '</svg></div>' +
          '<table class="sr-table"><thead><tr><th>Criterion</th><th>Condition</th><th>Order matters?</th></tr></thead><tbody>' +
            '<tr><td><strong>AA (AAA)</strong></td><td>2 pairs of corresponding angles equal</td><td>YES — match vertex order!</td></tr>' +
            '<tr><td><strong>SSS</strong></td><td>All 3 pairs of sides proportional</td><td>YES</td></tr>' +
            '<tr><td><strong>SAS</strong></td><td>2 sides proportional + <strong>included angle</strong> equal</td><td>Angle MUST sit between the 2 sides!</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-formula-banner">Side Ratio = a : b &nbsp;⇒&nbsp; Perimeter Ratio = a : b &nbsp;|&nbsp; Area Ratio = a² : b²</div>' +
          '<div class="sr-solved"><h5>✅ BPT Example</h5><p>In △ABC, DE ∥ BC, AD = 1.5 cm, DB = 3 cm, AE = 1 cm. Find EC.<br><code>1.5 / 3 = 1 / EC ⇒ 1/2 = 1/EC ⇒ EC = 2 cm</code> ✓</p></div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. △ABC ∼ △DEF with AB = 3 cm, DE = 6 cm. If Area(△ABC) = 18 cm², find Area(△DEF).</summary><p><strong>Answer: 72 cm²!</strong> Side ratio = 1:2 ⇒ Area ratio = 1:4 ⇒ 18 × 4 = <strong>72 cm²</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. A vertical stick 12 m casts an 8 m shadow; a tower casts a 40 m shadow. Tower height?</summary><p><strong>Answer: 60 m!</strong> Similar triangles: <code>12/8 = h/40 ⇒ h = 12 × 5 = 60 m</code>.</p></details>' +
        '</section>';
      }
    },

    /* ============ CHAPTER 7: COORDINATE GEOMETRY ============ */
    {
      match: /chapter\s*7\s*:\s*coordinate|^coordinate geometry/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CH 7 · COORDINATE GEOMETRY (6 MARKS)',
      title: 'Coordinate Geometry — Complete Visual Guide',
      subtitle: 'Cartesian plane SVG, Distance formula (Pythagoras view!), Section formula & Midpoint.',
      readTime: '6–7 min visual read',
      topics: ['4 Quadrants SVG', 'Distance Formula', 'Section Formula', 'Midpoint & Centroid'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The Cartesian Plane &amp; Distance Formula (Visual!)</h4><p>The distance formula is just <strong>Pythagoras Theorem</strong> drawn between two points <strong>A(x₁, y₁)</strong> and <strong>B(x₂, y₂)</strong>!</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 660 170" width="100%" role="img" aria-label="4 quadrants and right triangle distance formula">' +
            /* Left: Quadrants */
            '<line x1="25" y1="85" x2="255" y2="85" stroke="#334155" stroke-width="2"/><line x1="140" y1="15" x2="140" y2="155" stroke="#334155" stroke-width="2"/>' +
            '<text x="196" y="48" text-anchor="middle" fill="#15803d" font-size="13" font-weight="800">Q I (+, +)</text>' +
            '<text x="84" y="48" text-anchor="middle" fill="#2563eb" font-size="13" font-weight="800">Q II (−, +)</text>' +
            '<text x="84" y="128" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="800">Q III (−, −)</text>' +
            '<text x="196" y="128" text-anchor="middle" fill="#b45309" font-size="13" font-weight="800">Q IV (+, −)</text>' +
            '<text x="261" y="89" fill="#0f172a" font-size="11" font-weight="800">x</text><text x="145" y="18" fill="#0f172a" font-size="11" font-weight="800">y</text>' +
            /* Right: Distance right triangle */
            '<line x1="340" y1="130" x2="540" y2="130" stroke="#2563eb" stroke-width="2.5"/>' +
            '<line x1="540" y1="130" x2="540" y2="38" stroke="#16a34a" stroke-width="2.5"/>' +
            '<line x1="340" y1="130" x2="540" y2="38" stroke="#dc2626" stroke-width="3.2"/>' +
            '<rect x="526" y="116" width="14" height="14" fill="none" stroke="#334155" stroke-width="1.6"/>' +
            '<circle cx="340" cy="130" r="6" fill="#0f172a"/><text x="315" y="148" fill="#0f172a" font-size="11.5" font-weight="800">A(x₁, y₁)</text>' +
            '<circle cx="540" cy="38" r="6" fill="#0f172a"/><text x="548" y="34" fill="#0f172a" font-size="11.5" font-weight="800">B(x₂, y₂)</text>' +
            '<text x="440" y="148" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">x₂ − x₁</text>' +
            '<text x="568" y="88" fill="#15803d" font-size="11.5" font-weight="800">y₂ − y₁</text>' +
            '<text x="422" y="72" fill="#dc2626" font-size="12.5" font-weight="900">d</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">d = √[(x₂ − x₁)² + (y₂ − y₁)²] &nbsp;|&nbsp; From Origin: √(x² + y²)</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Section Formula &amp; Midpoint (Cross-Multiply Trick!)</h4><p>Point <strong>P(x, y)</strong> dividing AB internally in ratio <strong>m₁ : m₂</strong>:</p></div></div>' +
          '<div class="sr-explain-box"><strong>Section Formula:</strong> <code>x = (m₁x₂ + m₂x₁) / (m₁ + m₂)</code> &nbsp;|&nbsp; <code>y = (m₁y₂ + m₂y₁) / (m₁ + m₂)</code><br><strong>Midpoint (1 : 1):</strong> <code>M = ((x₁ + x₂)/2, (y₁ + y₂)/2)</code><br><strong>Centroid of △:</strong> <code>G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)</code></div>' +
          '<div class="sr-callout is-gold"><strong>💡 Smart Tip:</strong> Always assume unknown ratio as <strong>k : 1</strong>! Then you solve for only <u>one</u> letter <em>k</em> instead of two (m₁, m₂).</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Trap:</strong> Distance of point (3, 4) from the <strong>x-axis</strong> is <strong>|y| = 4</strong> (NOT 3!), and from the <strong>y-axis</strong> is <strong>|x| = 3</strong>!</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. Find the distance between (−5, 7) and (−1, 3).</summary><p><strong>Answer: 4√2!</strong> <code>√[(−1+5)² + (3−7)²] = √[16 + 16] = √32 = 4√2</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. What is the midpoint of (−2, 6) and (8, 4)?</summary><p><strong>Answer: (3, 5)!</strong> <code>((−2+8)/2, (6+4)/2) = (3, 5)</code>.</p></details>' +
        '</section>';
      }
    }
  ]);
})();
