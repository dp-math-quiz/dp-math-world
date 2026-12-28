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
        '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 278" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Chapter 2 Polynomials 1-Page Board Exam Revision Poster">' +
          '<rect x="1" y="1" width="638" height="276" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<rect x="14" y="12" width="612" height="40" rx="9" fill="#0f234c"/>' +
          '<text x="320" y="27" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="45" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">Ch 2 · Polynomials — Zeroes, Vieta Formulas &amp; Graphs</text>' +
          /* Row 1 Left: Key Formulas */
          '<rect x="16" y="62" width="298" height="96" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>' +
          '<rect x="16" y="62" width="298" height="22" rx="9" fill="#dbeafe"/>' +
          '<text x="165" y="77" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">KEY FORMULAS  (ax² + bx + c,  a ≠ 0)</text>' +
          '<text x="28" y="100" fill="#0f172a" font-size="11.5" font-weight="800">Sum of zeroes:   α + β = −b / a</text>' +
          '<text x="28" y="118" fill="#0f172a" font-size="11.5" font-weight="800">Product:   α · β = c / a</text>' +
          '<text x="28" y="135" fill="#1e3a8a" font-size="11" font-weight="800">Form p(x):   k[x² − (α+β)x + αβ]</text>' +
          '<text x="28" y="151" fill="#334155" font-size="10.5" font-weight="700">Identity:  α² + β² = (α+β)² − 2αβ</text>' +
          /* Row 1 Right: 3 Graph Cases */
          '<rect x="326" y="62" width="298" height="96" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
          '<rect x="326" y="62" width="298" height="22" rx="9" fill="#fde68a"/>' +
          '<text x="475" y="77" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">GRAPH ZEROES = x-AXIS HITS</text>' +
          /* mini parabola 1: 2 hits */
          '<line x1="340" y1="120" x2="418" y2="120" stroke="#475569" stroke-width="1.3"/>' +
          '<path d="M349 93 Q379 144 409 93" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
          '<circle cx="364" cy="120" r="3" fill="#dc2626"/><circle cx="394" cy="120" r="3" fill="#dc2626"/>' +
          '<text x="379" y="136" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">2 zeroes</text>' +
          /* mini parabola 2: 1 hit */
          '<line x1="436" y1="120" x2="514" y2="120" stroke="#475569" stroke-width="1.3"/>' +
          '<path d="M445 91 Q475 149 505 91" fill="none" stroke="#b45309" stroke-width="2.2"/>' +
          '<circle cx="475" cy="120" r="3" fill="#dc2626"/>' +
          '<text x="475" y="136" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">1 zero</text>' +
          /* mini parabola 3: 0 hits */
          '<line x1="532" y1="120" x2="610" y2="120" stroke="#475569" stroke-width="1.3"/>' +
          '<path d="M541 90 Q571 130 601 90" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
          '<text x="571" y="136" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">0 zeroes</text>' +
          '<text x="475" y="151" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">a &gt; 0 ⇒ opens UP (∪)   |   a &lt; 0 ⇒ opens DOWN (∩)</text>' +
          /* Row 2: 4-step flow */
          '<rect x="16" y="168" width="608" height="58" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="320" y="183" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">FASTEST 4-STEP BOARD SOLVING FLOW</text>' +
          '<rect x="28" y="189" width="126" height="30" rx="7" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>' +
          '<text x="91" y="202" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">1. Reorder</text>' +
          '<text x="91" y="214" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">ax² + bx + c</text>' +
          '<text x="165" y="209" text-anchor="middle" fill="#166534" font-size="14" font-weight="900">→</text>' +
          '<rect x="176" y="189" width="132" height="30" rx="7" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>' +
          '<text x="242" y="202" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">2. Split Middle</text>' +
          '<text x="242" y="214" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">p·q = ac,  p+q = b</text>' +
          '<text x="319" y="209" text-anchor="middle" fill="#166534" font-size="14" font-weight="900">→</text>' +
          '<rect x="330" y="189" width="132" height="30" rx="7" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>' +
          '<text x="396" y="202" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">3. Find α &amp; β</text>' +
          '<text x="396" y="214" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">Each factor = 0</text>' +
          '<text x="473" y="209" text-anchor="middle" fill="#166534" font-size="14" font-weight="900">→</text>' +
          '<rect x="484" y="189" width="128" height="30" rx="7" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>' +
          '<text x="548" y="202" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">4. Verify</text>' +
          '<text x="548" y="214" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">−b/a &amp; c/a check</text>' +
          /* Row 3: Conditions bar */
          '<rect x="16" y="236" width="608" height="30" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>' +
          '<text x="320" y="255" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">VALIDITY: Variable powers = whole numbers (0, 1, 2…)  |  NO √x, 1/x, x⁻¹  |  Max zeroes = degree n</text>' +
        '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> In <code>k[x² − Sx + P]</code>, students often forget the <strong>minus sign</strong> before <code>S</code> (sum). Also, a non-zero constant like <code>8</code> has degree <strong>0</strong>, while the zero polynomial <code>0</code> has <strong>undefined</strong> degree!<br><strong style="color:#92400e;">💡 Memory Trick:</strong> Chant <em>“Minus-B over A for Sum, Plus-C over A for Product”</em> (<code>α+β = −b/a</code>, <code>αβ = c/a</code>).</div>' +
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
        '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 278" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Chapter 3 Pair of Linear Equations 1-Page Board Exam Revision Poster">' +
          '<rect x="1" y="1" width="638" height="276" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<rect x="14" y="12" width="612" height="40" rx="9" fill="#0f234c"/>' +
          '<text x="320" y="27" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="45" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">Ch 3 · Pair of Linear Equations — Ratios, Graphs &amp; Methods</text>' +
          /* Row 1: 3 Graph/Ratio Cases */
          '<rect x="16" y="62" width="196" height="102" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="114" y="79" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="800">INTERSECTING · 1 Sol</text>' +
          '<line x1="60" y1="122" x2="168" y2="87" stroke="#15803d" stroke-width="2.4"/>' +
          '<line x1="60" y1="90" x2="168" y2="122" stroke="#2563eb" stroke-width="2.4"/>' +
          '<circle cx="114" cy="105" r="4" fill="#dc2626"/>' +
          '<text x="114" y="140" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">a₁/a₂ ≠ b₁/b₂</text>' +
          '<text x="114" y="156" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700">Consistent (Independent)</text>' +

          '<rect x="222" y="62" width="196" height="102" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="320" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">COINCIDENT · ∞ Sol</text>' +
          '<line x1="266" y1="121" x2="374" y2="89" stroke="#1e3a8a" stroke-width="4.5"/>' +
          '<line x1="266" y1="121" x2="374" y2="89" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6,5"/>' +
          '<text x="320" y="140" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">a₁/a₂ = b₁/b₂ = c₁/c₂</text>' +
          '<text x="320" y="156" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="700">Consistent (Dependent)</text>' +

          '<rect x="428" y="62" width="196" height="102" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="526" y="79" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">PARALLEL · NO Sol</text>' +
          '<line x1="472" y1="112" x2="580" y2="86" stroke="#991b1b" stroke-width="2.4"/>' +
          '<line x1="472" y1="126" x2="580" y2="100" stroke="#2563eb" stroke-width="2.4"/>' +
          '<text x="526" y="140" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">a₁/a₂ = b₁/b₂ ≠ c₁/c₂</text>' +
          '<text x="526" y="156" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700">Inconsistent (No common pt)</text>' +
          /* Row 2: Elimination Flow */
          '<rect x="16" y="174" width="608" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="320" y="188" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">ELIMINATION STEP FLOW  (FASTEST METHOD FOR BOARDS)</text>' +
          '<rect x="28" y="193" width="128" height="28" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="92" y="206" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">1. Align Terms</text>' +
          '<text x="92" y="217" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">ax + by + c = 0</text>' +
          '<text x="166" y="211" text-anchor="middle" fill="#b45309" font-size="13" font-weight="900">→</text>' +
          '<rect x="176" y="193" width="130" height="28" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="241" y="206" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">2. Match Coeff.</text>' +
          '<text x="241" y="217" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">LCM of x or y</text>' +
          '<text x="317" y="211" text-anchor="middle" fill="#b45309" font-size="13" font-weight="900">→</text>' +
          '<rect x="328" y="193" width="132" height="28" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="394" y="206" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">3. S-S / O-A Rule</text>' +
          '<text x="394" y="217" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">Same: −  |  Opp: +</text>' +
          '<text x="471" y="211" text-anchor="middle" fill="#b45309" font-size="13" font-weight="900">→</text>' +
          '<rect x="482" y="193" width="130" height="28" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="547" y="206" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">4. Plug &amp; Verify</text>' +
          '<text x="547" y="217" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">Check both eqns!</text>' +
          /* Row 3: Word Problem Setups */
          '<rect x="16" y="237" width="608" height="29" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>' +
          '<text x="320" y="255" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">SETUPS:  2-digit = 10x+y (rev: 10y+x)  |  Fixed+Rate = x + k·y  |  Fraction = x/y  |  Ages = x±n, y±n</text>' +
        '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> When subtracting equations in elimination, flip the sign of <strong>EVERY</strong> term in Eq 2 (including the constant!). And <code>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</code> means <strong>NO solution</strong> even though the first two ratios match.<br><strong style="color:#92400e;">💡 Memory Trick:</strong> <strong>“S-S, O-A”</strong> — <strong>S</strong>ame sign → <strong>S</strong>ubtract; <strong>O</strong>pposite signs → <strong>A</strong>dd!</div>' +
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
        '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 278" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Chapter 4 Quadratic Equations 1-Page Board Exam Revision Poster">' +
          '<rect x="1" y="1" width="638" height="276" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<rect x="14" y="12" width="612" height="40" rx="9" fill="#0f234c"/>' +
          '<text x="320" y="27" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="45" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">Ch 4 · Quadratic Equations — Formula, Discriminant &amp; Roots</text>' +
          /* Row 1: Formula Card */
          '<rect x="16" y="62" width="608" height="58" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="320" y="81" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">STANDARD FORM:   ax² + bx + c = 0   (a ≠ 0)   ·   SRIDHARACHARYA FORMULA</text>' +
          '<text x="320" y="106" text-anchor="middle" fill="#0f172a" font-size="14.5" font-weight="900">x = [ −b ± √(b² − 4ac) ] / 2a     |     D = b² − 4ac</text>' +
          /* Row 2: 3 Discriminant Cases */
          '<rect x="16" y="130" width="196" height="68" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="114" y="152" text-anchor="middle" fill="#14532d" font-size="15" font-weight="900">D &gt; 0</text>' +
          '<text x="114" y="170" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">2 Distinct Real Roots</text>' +
          '<text x="114" y="186" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="700">Perfect □ D ⇒ Rational</text>' +

          '<rect x="222" y="130" width="196" height="68" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="320" y="152" text-anchor="middle" fill="#92400e" font-size="15" font-weight="900">D = 0</text>' +
          '<text x="320" y="170" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">2 Equal Real Roots</text>' +
          '<text x="320" y="186" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="700">Both roots = −b / 2a</text>' +

          '<rect x="428" y="130" width="196" height="68" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="526" y="152" text-anchor="middle" fill="#991b1b" font-size="15" font-weight="900">D &lt; 0</text>' +
          '<text x="526" y="170" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">No Real Roots</text>' +
          '<text x="526" y="186" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700">√(negative) is not real</text>' +
          /* Row 3: Solving Flow */
          '<rect x="16" y="208" width="608" height="58" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>' +
          '<text x="320" y="223" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">BOARD SOLVING &amp; WORD-PROBLEM FLOW</text>' +
          '<rect x="28" y="229" width="128" height="29" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>' +
          '<text x="92" y="242" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">1. Standard Form</text>' +
          '<text x="92" y="253" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">Set RHS = 0</text>' +
          '<text x="166" y="248" text-anchor="middle" fill="#334155" font-size="13" font-weight="900">→</text>' +
          '<rect x="176" y="229" width="130" height="29" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="241" y="242" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">2. Compute D</text>' +
          '<text x="241" y="253" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">Bracket (−b)²!</text>' +
          '<text x="317" y="248" text-anchor="middle" fill="#334155" font-size="13" font-weight="900">→</text>' +
          '<rect x="328" y="229" width="132" height="29" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="394" y="242" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">3. Factor / Formula</text>' +
          '<text x="394" y="253" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">Split or Sridharacharya</text>' +
          '<text x="471" y="248" text-anchor="middle" fill="#334155" font-size="13" font-weight="900">→</text>' +
          '<rect x="482" y="229" width="130" height="29" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>' +
          '<text x="547" y="242" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">4. Check Validity</text>' +
          '<text x="547" y="253" text-anchor="middle" fill="#334155" font-size="8.6" font-weight="700">Reject −ve age/speed</text>' +
        '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> Always wrap negative <code>b</code> in brackets: for <code>b = −7</code>, write <code>(−7)² = +49</code> (NOT <code>−7² = −49</code>)! Also, if a candidate value of <code>k</code> makes the <code>x²</code> coefficient <code>a = 0</code>, <strong>reject it</strong> (it stops being quadratic!).<br><strong style="color:#92400e;">💡 Memory Trick:</strong> <strong>“D Decides Destiny”</strong> — <code>D &gt; 0</code> (2 distinct), <code>D = 0</code> (2 equal = <code>−b/2a</code>), <code>D &lt; 0</code> (0 real).</div>' +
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
        '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 278" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Chapter 5 Arithmetic Progressions 1-Page Board Exam Revision Poster">' +
          '<rect x="1" y="1" width="638" height="276" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<rect x="14" y="12" width="612" height="40" rx="9" fill="#0f234c"/>' +
          '<text x="320" y="27" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="45" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">Ch 5 · Arithmetic Progressions (AP) — Terms, Jumps &amp; Sums</text>' +
          /* Row 1 Left: Core Formulas */
          '<rect x="16" y="62" width="304" height="96" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<rect x="16" y="62" width="304" height="22" rx="9" fill="#dbeafe"/>' +
          '<text x="168" y="77" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">CORE AP FORMULAS</text>' +
          '<text x="28" y="100" fill="#0f172a" font-size="11.2" font-weight="800">Common diff:   d = aₙ − aₙ₋₁</text>' +
          '<text x="28" y="117" fill="#0f172a" font-size="11.2" font-weight="800">nth Term:   aₙ = a + (n − 1)d</text>' +
          '<text x="28" y="134" fill="#1e3a8a" font-size="11" font-weight="800">From END:   l − (n − 1)d</text>' +
          '<text x="28" y="151" fill="#0f172a" font-size="10.5" font-weight="800">Sum:  Sₙ = n/2[2a+(n−1)d] = n/2(a+l)</text>' +
          /* Row 1 Right: Visual Jump Diagram */
          '<rect x="330" y="62" width="294" height="96" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
          '<rect x="330" y="62" width="294" height="22" rx="9" fill="#bbf7d0"/>' +
          '<text x="477" y="77" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">JUMP MODEL  (n − 1 jumps of d)</text>' +
          '<circle cx="364" cy="117" r="16" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="364" y="121" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">a</text>' +
          '<circle cx="428" cy="117" r="16" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="428" y="121" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="800">a+d</text>' +
          '<circle cx="492" cy="117" r="16" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="492" y="121" text-anchor="middle" fill="#0f172a" font-size="8.6" font-weight="800">a+2d</text>' +
          '<text x="539" y="121" text-anchor="middle" fill="#334155" font-size="13" font-weight="800">…</text>' +
          '<circle cx="585" cy="117" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="585" y="121" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">aₙ</text>' +
          '<path d="M377 104 Q396 86 415 104" fill="none" stroke="#15803d" stroke-width="1.8"/>' +
          '<text x="396" y="94" text-anchor="middle" fill="#166534" font-size="8.5" font-weight="800">+d</text>' +
          '<path d="M441 104 Q460 86 479 104" fill="none" stroke="#15803d" stroke-width="1.8"/>' +
          '<text x="460" y="94" text-anchor="middle" fill="#166534" font-size="8.5" font-weight="800">+d</text>' +
          '<text x="477" y="149" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">From Sₙ formula:   aₙ = Sₙ − Sₙ₋₁</text>' +
          /* Row 2: Gauss & Smart Tricks */
          '<rect x="16" y="168" width="608" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="320" y="183" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">FAST BOARD SHORTCUTS &amp; GAUSS SUMS</text>' +
          '<rect x="28" y="189" width="138" height="30" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="97" y="202" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">1+2+…+n</text>' +
          '<text x="97" y="214" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">n(n + 1) / 2</text>' +
          '<rect x="176" y="189" width="136" height="30" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="244" y="202" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">First n odds</text>' +
          '<text x="244" y="214" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">1+3+5+… = n²</text>' +
          '<rect x="322" y="189" width="138" height="30" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="391" y="202" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">First n evens</text>' +
          '<text x="391" y="214" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">n(n + 1)</text>' +
          '<rect x="470" y="189" width="142" height="30" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/>' +
          '<text x="541" y="202" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">3 AP Terms</text>' +
          '<text x="541" y="214" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">a−d,  a,  a+d</text>' +
          /* Row 3: Conditions Bar */
          '<rect x="16" y="236" width="608" height="30" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>' +
          '<text x="320" y="255" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">CHECK: n MUST be a positive integer (1, 2, 3…)  |  d can be +, −, 0, or fraction  |  AP test: a₂−a₁ = a₃−a₂</text>' +
        '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> Common difference <code>d = a₂ − a₁</code> can be <strong>negative, zero, or fractional</strong> — NEVER take <code>|a₂ − a₁|</code>! Also, term position <code>n</code> must ALWAYS be a <strong>positive integer</strong> (if solving gives <code>n = 12.5</code> or negative, that value is NOT a term of the AP!).<br><strong style="color:#92400e;">💡 Memory Trick:</strong> Think <strong>“(n − 1) gaps”</strong> — 10th term is <code>a + 9d</code>, 25th is <code>a + 24d</code>; from the <em>end</em>, flip <code>+</code> to <code>−</code>: <code>l − (n − 1)d</code>!</div>' +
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
        '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 278" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Chapter 6 Triangles and Similarity 1-Page Board Exam Revision Poster">' +
          '<rect x="1" y="1" width="638" height="276" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<rect x="14" y="12" width="612" height="40" rx="9" fill="#0f234c"/>' +
          '<text x="320" y="27" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="45" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">Ch 6 · Triangles &amp; Similarity — BPT (Thales) &amp; Criteria</text>' +
          /* Row 1 Left: BPT Triangle Diagram */
          '<rect x="16" y="62" width="236" height="104" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<polygon points="134,76 58,153 210,153" fill="#ffffff" stroke="#1e3a8a" stroke-width="2"/>' +
          '<line x1="96" y1="115" x2="172" y2="115" stroke="#dc2626" stroke-width="2.4"/>' +
          '<text x="134" y="72" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">A</text>' +
          '<text x="48" y="158" fill="#1e3a8a" font-size="10.5" font-weight="800">B</text>' +
          '<text x="215" y="158" fill="#1e3a8a" font-size="10.5" font-weight="800">C</text>' +
          '<text x="82" y="117" fill="#dc2626" font-size="10.5" font-weight="800">D</text>' +
          '<text x="178" y="117" fill="#dc2626" font-size="10.5" font-weight="800">E</text>' +
          '<text x="134" y="147" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="800">DE ∥ BC</text>' +
          /* Row 1 Right: BPT Ratios */
          '<rect x="262" y="62" width="362" height="104" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
          '<rect x="262" y="62" width="362" height="22" rx="9" fill="#fde68a"/>' +
          '<text x="443" y="77" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">BPT (THALES THEOREM) &amp; CONVERSE</text>' +
          '<text x="278" y="102" fill="#0f172a" font-size="11.5" font-weight="800">✓   AD / DB  =  AE / EC</text>' +
          '<text x="278" y="121" fill="#0f172a" font-size="11.5" font-weight="800">✓   AD / AB  =  AE / AC  =  DE / BC</text>' +
          '<text x="278" y="139" fill="#166534" font-size="10.8" font-weight="800">✓   △ADE ∼ △ABC   (by AA similarity)</text>' +
          '<text x="278" y="156" fill="#991b1b" font-size="10.5" font-weight="800">✗   TRAP:  AD / DB  ≠  DE / BC</text>' +
          /* Row 2: 3 Similarity Criteria */
          '<rect x="16" y="176" width="608" height="50" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="320" y="191" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">3 SIMILARITY CRITERIA  (VERTEX ORDER MATTERS!)</text>' +
          '<rect x="28" y="197" width="184" height="22" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="120" y="212" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">AA / AAA:  2 ∠s equal</text>' +
          '<rect x="226" y="197" width="188" height="22" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="320" y="212" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">SSS:  3 sides proportional</text>' +
          '<rect x="428" y="197" width="184" height="22" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="520" y="212" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">SAS:  2 sides + INCLUDED ∠</text>' +
          /* Row 3: Ratio Banner */
          '<rect x="16" y="236" width="608" height="30" rx="8" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.5"/>' +
          '<text x="320" y="255" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">If △ABC ∼ △DEF &amp; Side = a : b   ⇒   Perimeter = a : b   |   Area = a² : b²</text>' +
        '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> In BPT, <code>AD/DB = AE/EC</code> and <code>AD/AB = DE/BC</code> are both TRUE — but <strong><code>AD/DB = DE/BC</code> is FALSE</strong> (classic 1-mark trap!). For <strong>SAS</strong>, the equal angle MUST sit <em>between</em> the two proportional sides.<br><strong style="color:#92400e;">💡 Memory Trick:</strong> Match <strong>vertex order</strong> letter-for-letter (<code>△ABC ∼ △DEF</code> ⇒ <code>∠A=∠D, ∠B=∠E, ∠C=∠F</code>), and jump from <strong>Side (<code>a:b</code>) → Area (<code>a²:b²</code>)</strong> by squaring!</div>' +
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
        '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 278" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Class 10 Chapter 7 Coordinate Geometry 1-Page Board Exam Revision Poster">' +
          '<rect x="1" y="1" width="638" height="276" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<rect x="14" y="12" width="612" height="40" rx="9" fill="#0f234c"/>' +
          '<text x="320" y="27" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="800" letter-spacing="1">CLASS 10 BOARD • 1-PAGE REVISION POSTER</text>' +
          '<text x="320" y="45" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">Ch 7 · Coordinate Geometry — Distance, Section &amp; Midpoint</text>' +
          /* Row 1 Left: 4 Quadrants */
          '<rect x="16" y="62" width="206" height="104" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<line x1="36" y1="110" x2="202" y2="110" stroke="#334155" stroke-width="1.6"/>' +
          '<line x1="119" y1="72" x2="119" y2="146" stroke="#334155" stroke-width="1.6"/>' +
          '<text x="160" y="94" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="800">Q I (+, +)</text>' +
          '<text x="78" y="94" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="800">Q II (−, +)</text>' +
          '<text x="78" y="131" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">Q III (−, −)</text>' +
          '<text x="160" y="131" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="800">Q IV (+, −)</text>' +
          '<text x="119" y="158" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">x-axis: (x, 0)  |  y-axis: (0, y)</text>' +
          /* Row 1 Right: 4 Must-Know Formulas */
          '<rect x="232" y="62" width="392" height="104" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
          '<rect x="232" y="62" width="392" height="22" rx="9" fill="#fde68a"/>' +
          '<text x="428" y="77" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">4 MUST-KNOW COORDINATE FORMULAS</text>' +
          '<text x="246" y="100" fill="#0f172a" font-size="10.8" font-weight="800">Distance:  d = √[(x₂ − x₁)² + (y₂ − y₁)²]</text>' +
          '<text x="246" y="117" fill="#1e3a8a" font-size="10.5" font-weight="800">Origin (0,0) → (x,y):  d = √(x² + y²)</text>' +
          '<text x="246" y="134" fill="#0f172a" font-size="10.2" font-weight="800">Section (m₁:m₂):  ((m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂))</text>' +
          '<text x="246" y="152" fill="#334155" font-size="10.2" font-weight="800">Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2)  |  Centroid: (Σx/3, Σy/3)</text>' +
          /* Row 2: Step Flow */
          '<rect x="16" y="176" width="608" height="50" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="320" y="191" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">FASTEST BOARD RATIO &amp; GEOMETRY FLOW</text>' +
          '<rect x="28" y="196" width="132" height="23" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="94" y="211" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">1. Label (x₁,y₁),(x₂,y₂)</text>' +
          '<text x="170" y="212" text-anchor="middle" fill="#166534" font-size="13" font-weight="900">→</text>' +
          '<rect x="180" y="196" width="124" height="23" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="242" y="211" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">2. Unknown? Use k : 1</text>' +
          '<text x="314" y="212" text-anchor="middle" fill="#166534" font-size="13" font-weight="900">→</text>' +
          '<rect x="324" y="196" width="136" height="23" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="392" y="211" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">3. Cross-Mul m₁→x₂</text>' +
          '<text x="470" y="212" text-anchor="middle" fill="#166534" font-size="13" font-weight="900">→</text>' +
          '<rect x="480" y="196" width="132" height="23" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
          '<text x="546" y="211" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">4. Collinear: AB+BC=AC</text>' +
          /* Row 3: Conditions Bar */
          '<rect x="16" y="236" width="608" height="30" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>' +
          '<text x="320" y="255" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">DISTANCE TO AXES:  from x-axis = |y|   |   from y-axis = |x|   |   Parallelogram: same diagonal midpoint</text>' +
        '</svg></div>' +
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
          '<div class="sr-callout is-red"><strong>⚠️ Board Exam Trap / Memory Trick:</strong> A point on the <strong>x-axis</strong> is <code>(x, 0)</code> (NOT <code>(0, x)</code>), and on the <strong>y-axis</strong> is <code>(0, y)</code>! Also, in distance problems, always drop negative distances — lengths are non-negative.<br><strong style="color:#92400e;">💡 Memory Trick:</strong> Section formula uses <strong>cross-multiplication</strong> (<code>m₁</code> hugs <code>x₂</code>, <code>m₂</code> hugs <code>x₁</code>); quadrants go <strong>anti-clockwise</strong>: <code>(+,+), (−,+), (−,−), (+,−)</code>!</div>' +
        '</section>' +

        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Self-Check (Tap to Reveal Answer!)</h4></div></div>' +
          '<details class="sr-check"><summary>Q1. Find the distance between (−5, 7) and (−1, 3).</summary><p><strong>Answer: 4√2!</strong> <code>√[(−1+5)² + (3−7)²] = √[16 + 16] = √32 = 4√2</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. What is the midpoint of (−2, 6) and (8, 4)?</summary><p><strong>Answer: (3, 5)!</strong> <code>((−2+8)/2, (6+4)/2) = (3, 5)</code>.</p></details>' +
        '</section>';
      }
    }
  ]);
})();
