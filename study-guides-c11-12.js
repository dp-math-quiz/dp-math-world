/* DP MATH WORLD — Zero-to-Hero Visual Formula Guides: CBSE Class 11 & Class 12 (study-guides-c11-12.js)
 * Complete illustrated, read-only NCERT formula & key-point guides for ALL 14 Class 11 chapters
 * and ALL 13 Class 12 chapters (27 dedicated guides), registered into window.DP_STUDY_REGISTER.
 * Each guide specifies `grade: 11` or `grade: 12` so shared chapter names (Relations & Functions,
 * Three Dimensional Geometry, Probability) resolve cleanly without regex collisions.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  window.DP_STUDY_REGISTER([
    /* ======================================================================
     *  CBSE CLASS 11 MATHS — ALL 14 CHAPTERS (grade: 11)
     * ====================================================================== */

    /* 11.1 SETS */
    {
      match: /chapter\s*1\s*:\s*sets|\bsets\b/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 1 · FORMULA GUIDE',
      title: 'Sets — Complete Visual Guide',
      subtitle: 'Roster & set-builder forms, subsets, intervals, Venn diagrams, De Morgan’s laws & cardinality.',
      readTime: '6–7 min read',
      topics: ['Notation & Types', 'Subsets & Intervals', 'Venn Diagrams', 'De Morgan’s Laws', 'n(A∪B)'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Representation, Subsets &amp; Real Intervals</h4><p>A <strong>set</strong> is a well-defined collection of distinct objects (order and repetition do not matter).</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Roster vs Set-Builder</h5><p><strong>Roster:</strong> <code>{2, 4, 6, 8}</code><br><strong>Set-builder:</strong> <code>{x : x = 2n, n ∈ ℕ, n ≤ 4}</code><br>Empty set: <code>∅</code> or <code>{}</code> (note: <code>{∅}</code> is NOT empty!).</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Subsets &amp; Power Set</h5><p>If <code>n(A) = n</code>, then:<br>Total subsets = <strong>2ⁿ</strong><br>Proper subsets = <strong>2ⁿ − 1</strong><br>Power set <code>n(P(A)) = 2ⁿ</code></p></div>' +
          '</div>' +
          '<table class="sr-table"><thead><tr><th>Interval</th><th>Set-Builder Form</th><th>Endpoints Included?</th></tr></thead><tbody>' +
            '<tr><td><code>(a, b)</code></td><td>{x ∈ ℝ : a &lt; x &lt; b}</td><td>Neither a nor b (open)</td></tr>' +
            '<tr><td><code>[a, b]</code></td><td>{x ∈ ℝ : a ≤ x ≤ b}</td><td>Both a and b (closed)</td></tr>' +
            '<tr><td><code>[a, b)</code> / <code>(a, b]</code></td><td>a ≤ x &lt; b / a &lt; x ≤ b</td><td>Only bracketed endpoint</td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Set Operations, Venn Diagrams &amp; De Morgan’s Laws</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Venn diagram showing Union, Intersection, and Difference">' +
            '<rect x="20" y="15" width="180" height="120" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>' +
            '<circle cx="90" cy="75" r="38" fill="rgba(37,99,235,0.35)" stroke="#2563eb" stroke-width="2"/>' +
            '<circle cx="130" cy="75" r="38" fill="rgba(37,99,235,0.35)" stroke="#2563eb" stroke-width="2"/>' +
            '<text x="110" y="154" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">A ∪ B (Union: in A or B)</text>' +
            '<rect x="230" y="15" width="180" height="120" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>' +
            '<circle cx="300" cy="75" r="38" fill="none" stroke="#2563eb" stroke-width="2"/>' +
            '<circle cx="340" cy="75" r="38" fill="none" stroke="#dc2626" stroke-width="2"/>' +
            '<path d="M 320 42.5 A 38 38 0 0 1 320 107.5 A 38 38 0 0 1 320 42.5 Z" fill="rgba(217,119,6,0.55)"/>' +
            '<text x="320" y="154" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">A ∩ B (Intersection: common)</text>' +
            '<rect x="440" y="15" width="180" height="120" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>' +
            '<circle cx="510" cy="75" r="38" fill="rgba(22,163,74,0.4)" stroke="#16a34a" stroke-width="2"/>' +
            '<circle cx="550" cy="75" r="38" fill="#f8fafc" stroke="#dc2626" stroke-width="2"/>' +
            '<text x="530" y="154" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">A − B (Only in A, not B)</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">(A ∪ B)′ = A′ ∩ B′ &nbsp;&nbsp;|&nbsp;&nbsp; (A ∩ B)′ = A′ ∪ B′ &nbsp;&nbsp;|&nbsp;&nbsp; A − B = A ∩ B′</div>' +
          '<div class="sr-formula-banner">n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</div>' +
          '<div class="sr-explain-box"><ul>' +
            '<li><strong>Disjoint sets:</strong> <code>A ∩ B = ∅</code> ⇒ <code>n(A ∪ B) = n(A) + n(B)</code>.</li>' +
            '<li><strong>3-set identity:</strong> <code>n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C)</code>.</li>' +
            '<li><strong>Distributive laws:</strong> <code>A ∪ (B∩C) = (A∪B) ∩ (A∪C)</code> and <code>A ∩ (B∪C) = (A∩B) ∪ (A∩C)</code>.</li>' +
          '</ul></div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Solved Example &amp; Exam Checks</h4></div></div>' +
          '<div class="sr-solved"><h5>✅ Example: In a class of 50 students, 30 like Maths, 25 like Physics, and 10 like both. How many like neither?</h5><ol>' +
            '<li><code>n(M ∪ P) = n(M) + n(P) − n(M ∩ P) = 30 + 25 − 10 = 45</code>.</li>' +
            '<li>Students liking neither = <code>50 − 45 = 5</code>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Trap:</strong> <code>∈</code> connects an <em>element</em> to a set (<code>2 ∈ {1,2}</code>); <code>⊂</code> connects a <em>set</em> to a set (<code>{2} ⊂ {1,2}</code>).</div>' +
          '<details class="sr-check"><summary>Q1. How many subsets does A = {1, 2, 3, 4} have?</summary><p><strong>Answer:</strong> <code>2⁴ = 16</code> subsets (15 proper subsets).</p></details>' +
          '<details class="sr-check"><summary>Q2. Simplify (A′)′ and A ∪ A′.</summary><p><strong>Answer:</strong> <code>(A′)′ = A</code> and <code>A ∪ A′ = U</code> (universal set).</p></details>' +
        '</section>';
      }
    },

    /* 11.2 RELATIONS AND FUNCTIONS (Class 11) */
    {
      match: /chapter\s*2\s*:\s*relations|relations\s*(and|&)\s*functions/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 2 · FORMULA GUIDE',
      title: 'Relations & Functions (Class 11) — Foundations Guide',
      subtitle: 'Cartesian product, number of relations, domain/co-domain/range & standard real functions.',
      readTime: '6–8 min read',
      topics: ['Cartesian Product', 'Relation Basics', 'Domain & Range', 'Standard Graphs', 'Algebra of Functions'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Cartesian Product &amp; Relations</h4><p>Ordered pairs <code>(a, b) = (c, d)</code> iff <code>a = c</code> AND <code>b = d</code>.</p></div></div>' +
          '<div class="sr-formula-banner">n(A × B) = n(A) × n(B) &nbsp;&nbsp;|&nbsp;&nbsp; Total relations A → B = 2^(n(A)·n(B))</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Relation R from A to B</h5><p>Any subset <code>R ⊆ A × B</code>.<br><strong>Domain:</strong> set of all first elements.<br><strong>Range:</strong> set of all second elements.<br><strong>Co-domain:</strong> entire set B (<code>Range ⊆ Co-domain</code>).</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>When is R a Function?</h5><p>Every element of A has <strong>EXACTLY ONE</strong> image in B.<br>No repeated first coordinate with different outputs!<br><strong>Vertical line test:</strong> hits graph at most once.</p></div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Standard Real Functions (Domain &amp; Range)</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Function</th><th>Definition</th><th>Domain</th><th>Range</th></tr></thead><tbody>' +
            '<tr><td><strong>Identity</strong></td><td>f(x) = x</td><td>ℝ</td><td>ℝ</td></tr>' +
            '<tr><td><strong>Constant</strong></td><td>f(x) = c</td><td>ℝ</td><td>{c}</td></tr>' +
            '<tr><td><strong>Modulus</strong></td><td>f(x) = |x|</td><td>ℝ</td><td>[0, ∞)</td></tr>' +
            '<tr><td><strong>Signum</strong></td><td>1 (x&gt;0), 0 (x=0), −1 (x&lt;0)</td><td>ℝ</td><td>{−1, 0, 1}</td></tr>' +
            '<tr><td><strong>Greatest Integer</strong></td><td>f(x) = [x] (floor)</td><td>ℝ</td><td>ℤ (integers)</td></tr>' +
            '<tr><td><strong>Square Root</strong></td><td>f(x) = √x</td><td>[0, ∞)</td><td>[0, ∞)</td></tr>' +
            '<tr><td><strong>Reciprocal</strong></td><td>f(x) = 1/x</td><td>ℝ − {0}</td><td>ℝ − {0}</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>Class 11 → Class 12 Bridge:</strong> In Class 12 Ch 1, these foundations build directly into <em>Reflexive, Symmetric, Transitive &amp; Equivalence relations</em>, plus <em>One-one (Injective), Onto (Surjective) &amp; Bijective functions</em>.</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Domain Rules &amp; Solved Example</h4></div></div>' +
          '<div class="sr-solved"><h5>✅ Example: Find domain &amp; range of f(x) = √(9 − x²)</h5><ol>' +
            '<li>For real √, we need <code>9 − x² ≥ 0 ⇒ x² ≤ 9 ⇒ −3 ≤ x ≤ 3</code>.</li>' +
            '<li><strong>Domain:</strong> <code>[−3, 3]</code>.</li>' +
            '<li>Since <code>0 ≤ 9 − x² ≤ 9</code>, taking square root gives <strong>Range:</strong> <code>[0, 3]</code>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-blue"><strong>Algebra of Functions:</strong> <code>(f±g)(x) = f(x)±g(x)</code>, <code>(fg)(x) = f(x)g(x)</code>, <code>(f/g)(x) = f(x)/g(x)</code> (where <code>g(x) ≠ 0</code>).</div>' +
          '<details class="sr-check"><summary>Q1. If n(A)=3 and n(B)=2, how many relations exist from A to B?</summary><p><strong>Answer:</strong> <code>2^(3×2) = 2⁶ = 64</code> relations.</p></details>' +
          '<details class="sr-check"><summary>Q2. Evaluate [−2.3] + [2.3] (greatest integer function).</summary><p><strong>Answer:</strong> <code>[−2.3] = −3</code> and <code>[2.3] = 2</code> ⇒ <code>−3 + 2 = −1</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.3 TRIGONOMETRIC FUNCTIONS */
    {
      match: /chapter\s*3\s*:\s*trigonometric|^(?!.*inverse).*trigonometric\s*functions/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 3 · FORMULA GUIDE',
      title: 'Trigonometric Functions — Complete Visual Guide',
      subtitle: 'Radians, ASTC quadrant rule, allied angles, compound/double/triple angles & C–D formulas.',
      readTime: '7–9 min read',
      topics: ['Radians & Arc', 'ASTC Rule', 'Compound Angles', 'Double & Triple', 'C–D Identities'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Angles, Radians &amp; ASTC Sign Rule</h4><p>Always know when to switch between degrees and radians: <code>π rad = 180°</code>.</p></div></div>' +
          '<div class="sr-formula-banner">l = rθ (θ in rad) &nbsp;&nbsp;|&nbsp;&nbsp; rad = deg × (π/180) &nbsp;&nbsp;|&nbsp;&nbsp; deg = rad × (180/π)</div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="ASTC Quadrant Sign Rule diagram">' +
            '<line x1="160" y1="82" x2="480" y2="82" stroke="#64748b" stroke-width="2"/>' +
            '<line x1="320" y1="12" x2="320" y2="152" stroke="#64748b" stroke-width="2"/>' +
            '<rect x="328" y="18" width="142" height="56" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
            '<text x="399" y="42" text-anchor="middle" fill="#166534" font-size="14" font-weight="800">Q1: A (All +)</text>' +
            '<text x="399" y="61" text-anchor="middle" fill="#15803d" font-size="11">0 to π/2</text>' +
            '<rect x="170" y="18" width="142" height="56" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="241" y="42" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">Q2: S (sin, cosec +)</text>' +
            '<text x="241" y="61" text-anchor="middle" fill="#1e40af" font-size="11">π/2 to π</text>' +
            '<rect x="170" y="90" width="142" height="56" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
            '<text x="241" y="114" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">Q3: T (tan, cot +)</text>' +
            '<text x="241" y="133" text-anchor="middle" fill="#b45309" font-size="11">π to 3π/2</text>' +
            '<rect x="328" y="90" width="142" height="56" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>' +
            '<text x="399" y="114" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="800">Q4: C (cos, sec +)</text>' +
            '<text x="399" y="133" text-anchor="middle" fill="#b91c1c" font-size="11">3π/2 to 2π</text>' +
            '<text x="320" y="162" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">“Add Sugar To Coffee” · π/2, 3π/2 flip ratio (sin↔cos); π, 2π keep ratio!</text>' +
          '</svg></div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Master Trig Identities (Exam Gold!)</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Family</th><th>Key Formulas</th></tr></thead><tbody>' +
            '<tr><td><strong>Even / Odd</strong></td><td><code>cos(−x) = cos x</code>, <code>sec(−x) = sec x</code>; all others odd: <code>sin(−x) = −sin x</code>, <code>tan(−x) = −tan x</code></td></tr>' +
            '<tr><td><strong>Compound</strong></td><td><code>sin(A±B) = sinA cosB ± cosA sinB</code><br><code>cos(A±B) = cosA cosB ∓ sinA sinB</code><br><code>tan(A±B) = (tanA ± tanB)/(1 ∓ tanA tanB)</code></td></tr>' +
            '<tr><td><strong>Double Angle</strong></td><td><code>sin 2x = 2 sinx cosx = 2tanx/(1+tan²x)</code><br><code>cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x = (1−tan²x)/(1+tan²x)</code><br><code>tan 2x = 2tanx/(1−tan²x)</code></td></tr>' +
            '<tr><td><strong>Triple Angle</strong></td><td><code>sin 3x = 3sinx − 4sin³x</code> · <code>cos 3x = 4cos³x − 3cosx</code><br><code>tan 3x = (3tanx − tan³x)/(1 − 3tan²x)</code></td></tr>' +
            '<tr><td><strong>Sum ↔ Product</strong></td><td><code>sinC + sinD = 2sin((C+D)/2)cos((C−D)/2)</code><br><code>sinC − sinD = 2cos((C+D)/2)sin((C−D)/2)</code><br><code>cosC + cosD = 2cos((C+D)/2)cos((C−D)/2)</code><br><code>cosC − cosD = −2sin((C+D)/2)sin((C−D)/2)</code></td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Solved Example &amp; Exam Traps</h4></div></div>' +
          '<div class="sr-solved"><h5>✅ Example: Find exact value of sin 75°</h5><ol>' +
            '<li>Write <code>75° = 45° + 30°</code>.</li>' +
            '<li><code>sin(45°+30°) = sin45°cos30° + cos45°sin30° = (1/√2)(√3/2) + (1/√2)(1/2)</code>.</li>' +
            '<li>Result: <strong>(√3 + 1)/(2√2) = (√6 + √2)/4</strong>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-gold"><strong>Half-Angle Shortcut:</strong> <code>1 + cos 2x = 2cos²x</code> and <code>1 − cos 2x = 2sin²x</code> — used everywhere in Class 12 Calculus too!</div>' +
          '<details class="sr-check"><summary>Q1. Find cos(−1710°).</summary><p><strong>Answer:</strong> <code>cos(−1710°) = cos(1710°) = cos(4×360° + 270°) = cos 270° = 0</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. What is the range of f(x) = sin x and f(x) = tan x?</summary><p><strong>Answer:</strong> Range of <code>sin x</code> is <code>[−1, 1]</code>; range of <code>tan x</code> is <code>ℝ</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.4 COMPLEX NUMBERS AND QUADRATIC EQUATIONS */
    {
      match: /complex\s*numbers/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 4 · FORMULA GUIDE',
      title: 'Complex Numbers & Quadratic Equations — Visual Guide',
      subtitle: 'Powers of i, algebra of z = a + ib, conjugate, modulus, multiplicative inverse & Argand plane.',
      readTime: '6–7 min read',
      topics: ['Powers of i', 'Modulus & Conjugate', 'Inverse z⁻¹', 'Argand Plane', 'Quadratic Formula'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Imaginary Unit <em>i</em> &amp; Standard Form</h4><p>Defined by <code>i = √(−1)</code>, so <code>i² = −1</code>. Every complex number is written <strong>z = a + ib</strong> (a = Re(z), b = Im(z)).</p></div></div>' +
          '<div class="sr-formula-banner">i¹ = i &nbsp;|&nbsp; i² = −1 &nbsp;|&nbsp; i³ = −i &nbsp;|&nbsp; i⁴ = 1 &nbsp;|&nbsp; i⁴ᵏ⁺ʳ = iʳ</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Classic Trap:</strong> For positive reals <code>a, b &gt; 0</code>, <code>√(−a)·√(−b) = (i√a)(i√b) = i²√(ab) = −√(ab)</code> — NOT <code>+√(ab)</code>!</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Modulus, Conjugate, Inverse &amp; Argand Plane</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 165" width="100%" role="img" aria-label="Argand plane plotting z = a + ib and conjugate">' +
            '<line x1="170" y1="88" x2="470" y2="88" stroke="#64748b" stroke-width="2"/><text x="480" y="92" fill="#334155" font-size="11.5" font-weight="800">Re (x)</text>' +
            '<line x1="270" y1="15" x2="270" y2="155" stroke="#64748b" stroke-width="2"/><text x="276" y="22" fill="#334155" font-size="11.5" font-weight="800">Im (y)</text>' +
            '<line x1="270" y1="88" x2="390" y2="34" stroke="#2563eb" stroke-width="3"/>' +
            '<line x1="390" y1="34" x2="390" y2="88" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>' +
            '<line x1="270" y1="88" x2="390" y2="142" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>' +
            '<circle cx="390" cy="34" r="6" fill="#2563eb"/><text x="400" y="34" fill="#1e3a8a" font-size="12" font-weight="800">z = a + ib</text>' +
            '<circle cx="390" cy="142" r="5" fill="#dc2626"/><text x="400" y="146" fill="#991b1b" font-size="12" font-weight="800">z̄ = a − ib</text>' +
            '<text x="315" y="54" fill="#1d4ed8" font-size="11.5" font-weight="800">|z| = √(a²+b²)</text>' +
            '<text x="330" y="103" text-anchor="middle" fill="#475569" font-size="11">a</text><text x="398" y="65" fill="#475569" font-size="11">b</text>' +
          '</svg></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Key Properties</h5><p><code>z̄ = a − ib</code><br><code>|z| = √(a² + b²)</code><br><code>z · z̄ = |z|² = a² + b²</code><br><code>|z₁z₂| = |z₁||z₂|</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Multiplicative Inverse</h5><p><code>z⁻¹ = 1/z = z̄ / |z|²</code><br><code>= (a − ib) / (a² + b²)</code><br>Always rationalize denominator using conjugate!</p></div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Solved Example &amp; Self-Checks</h4></div></div>' +
          '<div class="sr-solved"><h5>✅ Example: Find multiplicative inverse of z = 3 − 4i</h5><ol>' +
            '<li><code>z̄ = 3 + 4i</code> and <code>|z|² = 3² + (−4)² = 9 + 16 = 25</code>.</li>' +
            '<li><code>z⁻¹ = (3 + 4i)/25 = 3/25 + (4/25)i</code>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-gold"><strong>Note (Rationalised NCERT):</strong> Complex roots of <code>ax² + bx + c = 0</code> (with <code>D = b² − 4ac &lt; 0</code>) are <code>x = (−b ± i√|D|)/(2a)</code>.</div>' +
          '<details class="sr-check"><summary>Q1. Simplify i⁹ + i¹⁹.</summary><p><strong>Answer:</strong> <code>i⁹ = i^(4·2+1) = i</code>; <code>i¹⁹ = i^(4·4+3) = i³ = −i</code> ⇒ Sum = <code>i − i = 0</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find the modulus of (1 + i)/(1 − i).</summary><p><strong>Answer:</strong> <code>|1+i|/|1−i| = √2/√2 = 1</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.5 LINEAR INEQUALITIES */
    {
      match: /linear\s*inequalit/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 5 · FORMULA GUIDE',
      title: 'Linear Inequalities — Complete Visual Guide',
      subtitle: 'Algebraic sign-flip rules, interval notation & number-line graphing made crystal clear.',
      readTime: '5–6 min read',
      topics: ['Sign-Flip Rule', 'Number Line', 'Interval Notation', 'Word Problems'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Golden Rules for Solving Inequalities</h4><p>Almost identical to solving equations — with ONE critical exception!</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>✅ Sign Stays the Same</h5><p>Add or subtract any real number on both sides.<br>Multiply or divide both sides by a <strong>positive</strong> number.</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>🔄 FLIP the Inequality Sign!</h5><p>Multiply or divide both sides by a <strong>NEGATIVE</strong> number!<br><code>−2x &lt; 8 ⇒ x &gt; −4</code><br><code>&lt;</code> ↔ <code>&gt;</code> and <code>≤</code> ↔ <code>≥</code></p></div>' +
          '</div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 110" width="100%" role="img" aria-label="Number line showing open circle for x > 2 and closed circle for x <= -1">' +
            '<line x1="60" y1="55" x2="580" y2="55" stroke="#475569" stroke-width="2.2"/>' +
            '<line x1="60" y1="55" x2="250" y2="55" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>' +
            '<circle cx="250" cy="55" r="8" fill="#2563eb"/>' +
            '<text x="155" y="34" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">x ≤ −1 ⇒ (−∞, −1]</text>' +
            '<text x="250" y="84" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Filled dot = included</text>' +
            '<line x1="400" y1="55" x2="580" y2="55" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>' +
            '<circle cx="400" cy="55" r="8" fill="#fff" stroke="#dc2626" stroke-width="3"/>' +
            '<text x="490" y="34" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">x &gt; 2 ⇒ (2, ∞)</text>' +
            '<text x="400" y="84" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">Hollow dot = excluded</text>' +
          '</svg></div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Double Inequalities &amp; Infinity Bracket Rule</h4></div></div>' +
          '<div class="sr-formula-banner">−∞ and +∞ ALWAYS take open parentheses ( ) — never [ ]!</div>' +
          '<div class="sr-solved"><h5>✅ Example: Solve −12 &lt; 4 − (3x)/(−5) ≤ 2</h5><ol>' +
            '<li>Simplify minus sign: <code>−12 &lt; 4 + 3x/5 ≤ 2</code>.</li>' +
            '<li>Subtract 4 from all parts: <code>−16 &lt; 3x/5 ≤ −2</code>.</li>' +
            '<li>Multiply by 5/3 (positive, no flip): <code>−80/3 &lt; x ≤ −10/3</code>.</li>' +
            '<li>Solution set: <strong>(−80/3, −10/3]</strong>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Trap:</strong> Never cross-multiply an inequality if the denominator can be negative or zero without splitting cases!</div>' +
          '<details class="sr-check"><summary>Q1. Solve 5x − 3 &lt; 7 when x is a natural number.</summary><p><strong>Answer:</strong> <code>5x &lt; 10 ⇒ x &lt; 2</code>. Since <code>x ∈ ℕ</code>, solution is <code>{1}</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Solve −3x + 12 ≤ 0 for real x.</summary><p><strong>Answer:</strong> <code>−3x ≤ −12 ⇒ x ≥ 4</code> (flipped!) ⇒ <code>[4, ∞)</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.6 PERMUTATIONS AND COMBINATIONS */
    {
      match: /permutation|combination/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 6 · FORMULA GUIDE',
      title: 'Permutations & Combinations — Complete Visual Guide',
      subtitle: 'Fundamental counting principle, factorials, ⁿPᵣ vs ⁿCᵣ, repeated objects & Pascal’s identity.',
      readTime: '6–8 min read',
      topics: ['Counting Principle', 'Factorials', 'ⁿPᵣ (Order Matters)', 'ⁿCᵣ (Selection)', 'Word Arrangements'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Fundamental Principle of Counting &amp; Factorial</h4><p><strong>AND → Multiply</strong> (sequential choices) &nbsp;|&nbsp; <strong>OR → Add</strong> (mutually exclusive choices).</p></div></div>' +
          '<div class="sr-formula-banner">n! = n(n−1)(n−2)···3·2·1 &nbsp;&nbsp;|&nbsp;&nbsp; 0! = 1 &nbsp;&nbsp;|&nbsp;&nbsp; 1! = 1</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Permutation (Arrangement)</h5><p><strong>Order MATTERS!</strong> (PINs, ranks, words)<br><code>ⁿPᵣ = n! / (n − r)!</code><br><code>ⁿPₙ = n!</code>, &nbsp;<code>ⁿP₀ = 1</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Combination (Selection)</h5><p><strong>Order does NOT matter!</strong> (Teams, committees)<br><code>ⁿCᵣ = n! / [r!(n − r)!] = ⁿPᵣ / r!</code><br><code>ⁿC₀ = ⁿCₙ = 1</code></p></div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Essential Identities &amp; Special Cases</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Rule / Case</th><th>Formula</th></tr></thead><tbody>' +
            '<tr><td><strong>Symmetry</strong></td><td><code>ⁿCᵣ = ⁿCₙ₋ᵣ</code></td></tr>' +
            '<tr><td><strong>Equality Rule</strong></td><td>If <code>ⁿCₓ = ⁿCᵧ</code>, then <code>x = y</code> OR <code>x + y = n</code></td></tr>' +
            '<tr><td><strong>Pascal’s Identity</strong></td><td><code>ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ</code></td></tr>' +
            '<tr><td><strong>Alike Objects</strong></td><td>Arrangements of <em>n</em> objects with p₁, p₂, …, pₖ alike: <code>n! / (p₁! p₂! ··· pₖ!)</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-solved"><h5>✅ Example: Distinct arrangements of the letters of “MISSISSIPPI”</h5><ol>' +
            '<li>Total letters = 11 (M:1, I:4, S:4, P:2).</li>' +
            '<li>Distinct permutations = <code>11! / (4! · 4! · 2!) = 39,916,800 / (24 × 24 × 2) = 34,650</code>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-gold"><strong>“Together” vs “Not Together”:</strong> Tie grouped items as 1 unit (multiply by internal arrangements). For “never together”, do <code>Total − Together</code> (or gap method)!</div>' +
          '<details class="sr-check"><summary>Q1. If ⁿC₈ = ⁿC₂, find ⁿC₂.</summary><p><strong>Answer:</strong> Since <code>8 ≠ 2</code>, <code>n = 8 + 2 = 10</code> ⇒ <code>¹⁰C₂ = (10×9)/2 = 45</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. In how many ways can a committee of 3 be chosen from 7 students?</summary><p><strong>Answer:</strong> Order doesn’t matter ⇒ <code>⁷C₃ = (7×6×5)/(3×2×1) = 35</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.7 BINOMIAL THEOREM */
    {
      match: /binomial\s*theorem/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 7 · FORMULA GUIDE',
      title: 'Binomial Theorem — Complete Visual Guide',
      subtitle: 'Expanding (a + b)ⁿ, Pascal’s triangle, number of terms & quick binomial shortcuts.',
      readTime: '5–7 min read',
      topics: ['(a+b)ⁿ Expansion', 'Pascal’s Triangle', 'Special Cases', 'General Term Tip'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The Binomial Expansion Formula</h4><p>For any positive integer <em>n</em> and any real/complex numbers <em>a, b</em>:</p></div></div>' +
          '<div class="sr-formula-banner">(a + b)ⁿ = Σᵣ₌₀ⁿ ⁿCᵣ · aⁿ⁻ʳ · bʳ</div>' +
          '<div class="sr-explain-box"><ul>' +
            '<li><strong>Total terms:</strong> Exactly <strong>n + 1</strong> terms.</li>' +
            '<li><strong>Sum of powers:</strong> In every term, power of <em>a</em> + power of <em>b</em> = <strong>n</strong> (power of <em>a</em> decreases, <em>b</em> increases).</li>' +
            '<li><strong>Equidistant coefficients:</strong> <code>ⁿCᵣ = ⁿCₙ₋ᵣ</code> (symmetric like Pascal’s triangle!).</li>' +
            '<li><strong>Alternating signs:</strong> For <code>(a − b)ⁿ</code>, replace <code>b → −b</code> so terms carry <code>(−1)ʳ</code>.</li>' +
          '</ul></div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Pascal’s Triangle &amp; Shortcut Substitutions</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>n</th><th>Coefficients ⁿC₀, ⁿC₁, …, ⁿCₙ</th><th>Sum (= 2ⁿ)</th></tr></thead><tbody>' +
            '<tr><td>0</td><td>1</td><td>1</td></tr>' +
            '<tr><td>1</td><td>1, 1</td><td>2</td></tr>' +
            '<tr><td>2</td><td>1, 2, 1</td><td>4</td></tr>' +
            '<tr><td>3</td><td>1, 3, 3, 1</td><td>8</td></tr>' +
            '<tr><td>4</td><td>1, 4, 6, 4, 1</td><td>16</td></tr>' +
            '<tr><td>5</td><td>1, 5, 10, 10, 5, 1</td><td>32</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Sum of All Coefficients</h5><p>Put <code>x = 1</code> in <code>(1 + x)ⁿ</code>:<br><code>ⁿC₀ + ⁿC₁ + ··· + ⁿCₙ = 2ⁿ</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Alternating Sum</h5><p>Put <code>x = −1</code> in <code>(1 + x)ⁿ</code>:<br><code>ⁿC₀ − ⁿC₁ + ⁿC₂ − ··· = 0</code></p></div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Solved Example &amp; Bonus Term Formula</h4></div></div>' +
          '<div class="sr-solved"><h5>✅ Example: Compute (101)⁴ using Binomial Theorem</h5><ol>' +
            '<li>Write <code>101⁴ = (100 + 1)⁴</code>.</li>' +
            '<li><code>= 1(100⁴) + 4(100³) + 6(100²) + 4(100¹) + 1(1)</code>.</li>' +
            '<li><code>= 100,000,000 + 4,000,000 + 60,000 + 400 + 1 = 104,060,401</code>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-gold"><strong>General Term (JEE/Bonus):</strong> The <code>(r+1)ᵗʰ</code> term is <code>Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ</code>. Even <em>n</em> → 1 middle term <code>T_(n/2+1)</code>; Odd <em>n</em> → 2 middle terms <code>T_((n+1)/2)</code> &amp; <code>T_((n+3)/2)</code>.</div>' +
          '<details class="sr-check"><summary>Q1. Which is larger: (1.01)¹⁰⁰⁰⁰⁰⁰ or 10,000?</summary><p><strong>Answer: (1.01)¹⁰⁰⁰⁰⁰⁰!</strong> First two terms of <code>(1 + 0.01)¹⁰⁰⁰⁰⁰⁰</code> are already <code>1 + 1,000,000×0.01 = 10,001 &gt; 10,000</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find the number of terms in (2x + 3y)⁹.</summary><p><strong>Answer:</strong> <code>9 + 1 = 10</code> terms.</p></details>' +
        '</section>';
      }
    },

    /* 11.8 SEQUENCES AND SERIES */
    {
      match: /sequences?\s*(and|&)\s*series/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 8 · FORMULA GUIDE',
      title: 'Sequences & Series — Complete Visual Guide',
      subtitle: 'AP & GP master formulas, Geometric Mean, AM–GM inequality & infinite GP sum.',
      readTime: '6–7 min read',
      topics: ['AP Formulas', 'GP Formulas', 'Infinite GP', 'AM–GM Inequality', 'Power Sums'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>AP vs GP — Complete Comparison Table</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Property</th><th>Arithmetic Progression (AP)</th><th>Geometric Progression (GP)</th></tr></thead><tbody>' +
            '<tr><td><strong>Pattern</strong></td><td>a, a+d, a+2d, … (common diff <em>d</em>)</td><td>a, ar, ar², … (common ratio <em>r</em>)</td></tr>' +
            '<tr><td><strong>nᵗʰ Term (aₙ)</strong></td><td><code>a + (n − 1)d</code></td><td><code>a · rⁿ⁻¹</code></td></tr>' +
            '<tr><td><strong>Sum of n Terms (Sₙ)</strong></td><td><code>(n/2)[2a + (n−1)d] = (n/2)(a + l)</code></td><td><code>a(rⁿ − 1)/(r − 1)</code> (r≠1); <code>na</code> (r=1)</td></tr>' +
            '<tr><td><strong>Mean of a &amp; b</strong></td><td><code>AM = (a + b) / 2</code></td><td><code>GM = √(ab)</code> (for a, b &gt; 0)</td></tr>' +
            '<tr><td><strong>3-term choice</strong></td><td><code>a−d, a, a+d</code></td><td><code>a/r, a, ar</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-formula-banner">S∞ = a / (1 − r) &nbsp;(for |r| &lt; 1) &nbsp;&nbsp;|&nbsp;&nbsp; AM ≥ GM (a, b &gt; 0)</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>AM–GM Relationship &amp; Bonus Summation Formulas</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Inserting n Means</h5><p><strong>n AMs</strong> between a, b: <code>d = (b − a)/(n + 1)</code><br><strong>n GMs</strong> between a, b: <code>r = (b/a)^(1/(n+1))</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Classic Sums (Bonus)</h5><p><code>Σk = n(n+1)/2</code><br><code>Σk² = n(n+1)(2n+1)/6</code><br><code>Σk³ = [n(n+1)/2]²</code></p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Example: If AM = 10 and GM = 8 for two positive numbers, find the numbers</h5><ol>' +
            '<li><code>(a + b)/2 = 10 ⇒ a + b = 20</code>; <code>√(ab) = 8 ⇒ ab = 64</code>.</li>' +
            '<li>Quadratic: <code>x² − 20x + 64 = 0 ⇒ (x − 16)(x − 4) = 0</code>.</li>' +
            '<li>Numbers are <strong>4 and 16</strong> (check: AM = 10, GM = √64 = 8 ✓).</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. Find the sum of the infinite GP: 1 + 1/3 + 1/9 + 1/27 + …</summary><p><strong>Answer:</strong> <code>a = 1, r = 1/3 (|r|&lt;1)</code> ⇒ <code>S∞ = 1/(1 − 1/3) = 3/2</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Which relation between aₙ and Sₙ always holds?</summary><p><strong>Answer:</strong> <code>aₙ = Sₙ − Sₙ₋₁</code> (with <code>a₁ = S₁</code>).</p></details>' +
        '</section>';
      }
    },

    /* 11.9 STRAIGHT LINES */
    {
      match: /straight\s*lines?/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 9 · FORMULA GUIDE',
      title: 'Straight Lines — Complete Visual Guide',
      subtitle: 'Slope, angle between lines, all 6 line equations & perpendicular distance formulas.',
      readTime: '6–7 min read',
      topics: ['Slope & Angles', '6 Line Forms', 'General Form', 'Point–Line Distance', 'Parallel Lines'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Slope &amp; Angle Between Two Lines</h4><p>Slope <code>m = tan θ = (y₂ − y₁)/(x₂ − x₁)</code> (θ = inclination from +x axis, 0° ≤ θ &lt; 180°).</p></div></div>' +
          '<div class="sr-formula-banner">tan φ = |(m₂ − m₁) / (1 + m₁m₂)| &nbsp;&nbsp;|&nbsp;&nbsp; ∥ : m₁ = m₂ &nbsp;&nbsp;|&nbsp;&nbsp; ⊥ : m₁·m₂ = −1</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>All Equations of a Straight Line</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Form</th><th>Equation</th><th>When to Use</th></tr></thead><tbody>' +
            '<tr><td><strong>Slope–Intercept</strong></td><td><code>y = mx + c</code></td><td>Slope m &amp; y-intercept c known</td></tr>' +
            '<tr><td><strong>Point–Slope</strong></td><td><code>y − y₁ = m(x − x₁)</code></td><td>1 point &amp; slope known</td></tr>' +
            '<tr><td><strong>Two-Point</strong></td><td><code>y − y₁ = [(y₂−y₁)/(x₂−x₁)](x − x₁)</code></td><td>2 points known</td></tr>' +
            '<tr><td><strong>Intercept</strong></td><td><code>x/a + y/b = 1</code></td><td>x-int a &amp; y-int b known</td></tr>' +
            '<tr><td><strong>Normal</strong></td><td><code>x cosω + y sinω = p</code></td><td>Perpendicular p &amp; angle ω</td></tr>' +
            '<tr><td><strong>General</strong></td><td><code>Ax + By + C = 0</code></td><td>Slope <code>= −A/B</code>, y-int <code>= −C/B</code></td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Distance Formulas &amp; Solved Example</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Point (x₁, y₁) to Line</h5><p><code>d = |Ax₁ + By₁ + C| / √(A² + B²)</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Two Parallel Lines</h5><p>Make A, B identical first!<br><code>d = |C₁ − C₂| / √(A² + B²)</code></p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Example: Distance between 3x − 4y + 7 = 0 and 3x − 4y + 5 = 0</h5><ol>' +
            '<li>A = 3, B = −4, C₁ = 7, C₂ = 5.</li>' +
            '<li><code>d = |7 − 5| / √(3² + (−4)²) = 2 / 5 = 0.4 units</code>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Trap:</strong> For <code>6x − 8y + 10 = 0</code> and <code>3x − 4y + 7 = 0</code>, divide the first by 2 so both share the exact same A, B before applying <code>|C₁−C₂|/√(A²+B²)</code>!</div>' +
          '<details class="sr-check"><summary>Q1. Find the slope of a line perpendicular to 2x + 5y = 9.</summary><p><strong>Answer:</strong> Given slope <code>m₁ = −2/5</code> ⇒ perpendicular slope <code>m₂ = 5/2</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. What is the equation of a line with equal intercepts passing through (2, 3)?</summary><p><strong>Answer:</strong> <code>x/a + y/a = 1 ⇒ x + y = a</code> ⇒ <code>a = 5</code> ⇒ <code>x + y = 5</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.10 CONIC SECTIONS */
    {
      match: /conic\s*sections?/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 10 · FORMULA GUIDE',
      title: 'Conic Sections — Complete Visual Guide',
      subtitle: 'One master comparison table for Circle, Parabola, Ellipse & Hyperbola + eccentricity visual.',
      readTime: '7–8 min read',
      topics: ['Circle', 'Parabola (4 Forms)', 'Ellipse', 'Hyperbola', 'Eccentricity e'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Eccentricity (<em>e</em>) — Identify Any Conic Instantly</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 130" width="100%" role="img" aria-label="Four conic shapes: circle, ellipse, parabola, hyperbola">' +
            '<circle cx="85" cy="58" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
            '<text x="85" y="114" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Circle (e = 0)</text>' +
            '<ellipse cx="245" cy="58" rx="52" ry="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
            '<text x="245" y="114" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Ellipse (0 &lt; e &lt; 1)</text>' +
            '<path d="M 370 22 Q 450 58 370 94" fill="none" stroke="#d97706" stroke-width="3"/>' +
            '<circle cx="400" cy="58" r="3.5" fill="#dc2626"/>' +
            '<text x="405" y="114" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Parabola (e = 1)</text>' +
            '<path d="M 515 24 Q 548 58 515 92" fill="none" stroke="#dc2626" stroke-width="2.8"/>' +
            '<path d="M 595 24 Q 562 58 595 92" fill="none" stroke="#dc2626" stroke-width="2.8"/>' +
            '<text x="555" y="114" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">Hyperbola (e &gt; 1)</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-blue"><strong>Circle:</strong> <code>(x − h)² + (y − k)² = r²</code> (centre (h,k), radius r). General form <code>x² + y² + 2gx + 2fy + c = 0</code> → centre <code>(−g, −f)</code>, radius <code>√(g² + f² − c)</code>.</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Master Conic Sections Table</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Conic</th><th>Standard Equation</th><th>c Relation &amp; e</th><th>Foci / Latus Rectum</th></tr></thead><tbody>' +
            '<tr><td><strong>Parabola (right)</strong></td><td><code>y² = 4ax</code></td><td>e = 1; directrix <code>x = −a</code></td><td>Focus <code>(a, 0)</code> · LR = <code>4a</code></td></tr>' +
            '<tr><td><strong>Parabola (up)</strong></td><td><code>x² = 4ay</code></td><td>e = 1; directrix <code>y = −a</code></td><td>Focus <code>(0, a)</code> · LR = <code>4a</code></td></tr>' +
            '<tr><td><strong>Ellipse (horiz.)</strong></td><td><code>x²/a² + y²/b² = 1</code> (a&gt;b)</td><td><code>c² = a² − b²</code>, <code>e = c/a &lt; 1</code></td><td>Foci <code>(±c, 0)</code> · LR = <code>2b²/a</code></td></tr>' +
            '<tr><td><strong>Hyperbola (horiz.)</strong></td><td><code>x²/a² − y²/b² = 1</code></td><td><code>c² = a² + b²</code>, <code>e = c/a &gt; 1</code></td><td>Foci <code>(±c, 0)</code> · LR = <code>2b²/a</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>Vertical Orientation Swap:</strong> For vertical ellipse <code>x²/b² + y²/a² = 1</code> (a&gt;b), foci are <code>(0, ±c)</code>. For vertical hyperbola <code>y²/a² − x²/b² = 1</code>, foci are <code>(0, ±c)</code>. For left/down parabolas, put minus sign: <code>y² = −4ax</code>, <code>x² = −4ay</code>.</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Solved Example &amp; Self-Checks</h4></div></div>' +
          '<div class="sr-solved"><h5>✅ Example: Find foci, e &amp; LR of x²/25 + y²/9 = 1</h5><ol>' +
            '<li>Here <code>a² = 25 (a=5)</code>, <code>b² = 9 (b=3)</code> ⇒ major axis along x-axis.</li>' +
            '<li><code>c = √(25 − 9) = 4</code> ⇒ Foci <strong>(±4, 0)</strong>, Eccentricity <strong>e = 4/5</strong>.</li>' +
            '<li>Latus rectum = <code>2b²/a = 2(9)/5 = 18/5</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. For hyperbola x²/16 − y²/9 = 1, find c and e.</summary><p><strong>Answer:</strong> <code>c² = a² + b² = 16 + 9 = 25 ⇒ c = 5</code>, <code>e = c/a = 5/4</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find the focus and latus rectum of x² = −12y.</summary><p><strong>Answer:</strong> Compare with <code>x² = −4ay</code> ⇒ <code>a = 3</code>. Focus: <code>(0, −3)</code>, LR = <code>4a = 12</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.11 INTRODUCTION TO THREE DIMENSIONAL GEOMETRY */
    {
      match: /introduction\s*to\s*three\s*dimensional|three\s*dimensional\s*geometry|3d\s*geometry/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 11 · FORMULA GUIDE',
      title: 'Intro to 3D Geometry (Class 11) — Visual Guide',
      subtitle: '8 octants sign chart, coordinates on axes/planes, 3D distance formula & section formula.',
      readTime: '5–6 min read',
      topics: ['Axes & Planes', '8 Octants Table', '3D Distance', 'Section Formula'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Coordinates, Planes &amp; the 8 Octants</h4><p>Any point in space is written as an ordered triple <strong>P(x, y, z)</strong>. The three coordinate planes divide space into <strong>8 octants</strong>.</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Points on Axes</h5><p>x-axis: <code>(x, 0, 0)</code><br>y-axis: <code>(0, y, 0)</code><br>z-axis: <code>(0, 0, z)</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Points on Planes</h5><p>XY-plane: <code>(x, y, 0)</code><br>YZ-plane: <code>(0, y, z)</code><br>ZX-plane: <code>(x, 0, z)</code></p></div>' +
          '</div>' +
          '<table class="sr-table"><thead><tr><th>Octant</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>V</th><th>VI</th><th>VII</th><th>VIII</th></tr></thead><tbody>' +
            '<tr><td><strong>x</strong></td><td>+</td><td>−</td><td>−</td><td>+</td><td>+</td><td>−</td><td>−</td><td>+</td></tr>' +
            '<tr><td><strong>y</strong></td><td>+</td><td>+</td><td>−</td><td>−</td><td>+</td><td>+</td><td>−</td><td>−</td></tr>' +
            '<tr><td><strong>z</strong></td><td>+</td><td>+</td><td>+</td><td>+</td><td>−</td><td>−</td><td>−</td><td>−</td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Distance &amp; Section Formulas in 3D</h4></div></div>' +
          '<div class="sr-formula-banner">PQ = √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²]</div>' +
          '<div class="sr-explain-box"><ul>' +
            '<li><strong>Distance from origin:</strong> <code>OP = √(x² + y² + z²)</code>.</li>' +
            '<li><strong>Internal section (m : n):</strong> <code>((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n), (mz₂+nz₁)/(m+n))</code>.</li>' +
            '<li><strong>Midpoint:</strong> <code>((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2)</code>.</li>' +
            '<li><strong>External section (m : n):</strong> Replace <code>+</code> with <code>−</code> in the internal formula.</li>' +
          '</ul></div>' +
          '<div class="sr-callout is-gold"><strong>Class 11 → Class 12 Bridge:</strong> Class 12 Ch 11 extends this to <em>Direction Cosines/Ratios, Line Equations in Space, Angles &amp; Shortest Distance Between Skew Lines</em>.</div>' +
          '<div class="sr-solved"><h5>✅ Example: Distance of P(3, −4, 5) from x-axis and XY-plane</h5><ol>' +
            '<li>Foot on x-axis is <code>(3, 0, 0)</code> ⇒ distance = <code>√((−4)² + 5²) = √41</code>.</li>' +
            '<li>Distance from XY-plane = <code>|z| = 5</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. Name the octant in which (−3, 1, −2) lies.</summary><p><strong>Answer:</strong> Signs are <code>(−, +, −)</code> ⇒ <strong>Octant VI</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find the distance between (2, 3, 5) and (4, 3, 1).</summary><p><strong>Answer:</strong> <code>√((4−2)² + (3−3)² + (1−5)²) = √(4 + 0 + 16) = √20 = 2√5</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.12 LIMITS AND DERIVATIVES */
    {
      match: /limits?\s*(and|&)\s*derivatives?/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 12 · FORMULA GUIDE',
      title: 'Limits & Derivatives — Complete Visual Guide',
      subtitle: 'Left/right hand limits, standard trigonometric & algebraic limits, first principle & rules.',
      readTime: '7–8 min read',
      topics: ['Existence of Limit', 'Standard Limits', 'First Principle', 'Product & Quotient', 'Trig Derivatives'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Limits &amp; Indeterminate Forms</h4><p><code>limₓ→ₐ f(x)</code> exists iff <strong>LHL = RHL</strong> (finite). Never stop at <code>0/0</code> — factor, rationalise, or use a standard limit!</p></div></div>' +
          '<div class="sr-formula-banner">limₓ→ₐ (xⁿ−aⁿ)/(x−a) = n·aⁿ⁻¹ &nbsp;|&nbsp; limₓ→₀ (sin x)/x = 1 &nbsp;|&nbsp; limₓ→₀ (1−cos x)/x = 0</div>' +
          '<div class="sr-explain-box"><ul>' +
            '<li><strong>Useful trig limit:</strong> <code>limₓ→₀ (tan x)/x = 1</code> and <code>limₓ→₀ (1 − cos x)/x² = 1/2</code>.</li>' +
            '<li><strong>Exponential limit:</strong> <code>limₓ→₀ (eˣ − 1)/x = 1</code> and <code>limₓ→₀ log(1+x)/x = 1</code>.</li>' +
          '</ul></div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Derivative Rules (First Principle &amp; Shortcuts)</h4><p>First principle: <code>f′(x) = limₕ→₀ [f(x + h) − f(x)] / h</code> (= slope of tangent at x).</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Rule / Function</th><th>Derivative d/dx</th></tr></thead><tbody>' +
            '<tr><td><strong>Constant / Power</strong></td><td><code>d/dx(c) = 0</code> · <code>d/dx(xⁿ) = n·xⁿ⁻¹</code></td></tr>' +
            '<tr><td><strong>Product Rule</strong></td><td><code>(uv)′ = u′v + uv′</code></td></tr>' +
            '<tr><td><strong>Quotient Rule</strong></td><td><code>(u/v)′ = (u′v − uv′) / v²</code></td></tr>' +
            '<tr><td><strong>sin x / cos x / tan x</strong></td><td><code>cos x</code> / <code>−sin x</code> / <code>sec²x</code></td></tr>' +
            '<tr><td><strong>cot x / sec x / cosec x</strong></td><td><code>−cosec²x</code> / <code>sec x tan x</code> / <code>−cosec x cot x</code></td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">3</span><div><h4>Solved Example &amp; Exam Checks</h4></div></div>' +
          '<div class="sr-solved"><h5>✅ Example: Evaluate limₓ→₀ (sin 4x) / (sin 2x)</h5><ol>' +
            '<li>Multiply &amp; divide by <code>4x</code> and <code>2x</code>: <code>[(sin 4x)/(4x)] · [(2x)/(sin 2x)] · (4/2)</code>.</li>' +
            '<li>As <code>x → 0</code>, each standard ratio → 1 ⇒ Answer = <strong>4/2 = 2</strong>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Quotient Rule Sign:</strong> Numerator is <strong>u′v − uv′</strong> (differentiate top first!), divided by <code>v²</code>.</div>' +
          '<details class="sr-check"><summary>Q1. Evaluate limₓ→₂ (x³ − 8)/(x − 2).</summary><p><strong>Answer:</strong> Use <code>n·aⁿ⁻¹</code> with <code>n=3, a=2</code>: <code>3(2)² = 12</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Differentiate x² sin x.</summary><p><strong>Answer:</strong> By product rule: <code>2x sin x + x² cos x</code>.</p></details>' +
        '</section>';
      }
    },

    /* 11.13 STATISTICS */
    {
      match: /chapter\s*13\s*:\s*statistic|\bstatistics\b/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 13 · FORMULA GUIDE',
      title: 'Statistics — Complete Visual Guide',
      subtitle: 'Mean deviation (about mean & median), variance, standard deviation & shortcut formula.',
      readTime: '6–7 min read',
      topics: ['Mean Deviation', 'Variance (σ²)', 'Standard Deviation (σ)', 'Shortcut Formula'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Measures of Dispersion</h4><p>Central tendency (mean/median) tells the <em>centre</em>; dispersion (MD, σ², σ) tells how <em>spread out</em> the data is.</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Measure</th><th>Ungrouped Data (n items)</th><th>Grouped Data (N = Σfᵢ)</th></tr></thead><tbody>' +
            '<tr><td><strong>MD about Mean (x̄)</strong></td><td><code>(1/n) Σ|xᵢ − x̄|</code></td><td><code>(1/N) Σfᵢ|xᵢ − x̄|</code></td></tr>' +
            '<tr><td><strong>MD about Median (M)</strong></td><td><code>(1/n) Σ|xᵢ − M|</code></td><td><code>(1/N) Σfᵢ|xᵢ − M|</code></td></tr>' +
            '<tr><td><strong>Variance (σ²)</strong></td><td><code>(1/n) Σ(xᵢ − x̄)²</code></td><td><code>(1/N) Σfᵢ(xᵢ − x̄)²</code></td></tr>' +
            '<tr><td><strong>Std. Deviation (σ)</strong></td><td><code>√[(1/n) Σ(xᵢ − x̄)²]</code></td><td><code>√[(1/N) Σfᵢ(xᵢ − x̄)²]</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-formula-banner">Shortcut: σ² = (1/N) Σfᵢxᵢ² − (x̄)² &nbsp;&nbsp;|&nbsp;&nbsp; σ = √Variance</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Step-Deviation &amp; Shifting/Scaling Effects</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Add / Subtract Constant k</h5><p>Mean shifts by <code>±k</code>.<br><strong>Variance &amp; SD DO NOT change!</strong></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Multiply by Constant k</h5><p>Mean scales by <code>k</code>.<br><strong>SD scales by |k|</strong>; <strong>Variance scales by k²</strong>.</p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Example: Find variance &amp; SD of 6, 8, 10, 12, 14</h5><ol>' +
            '<li>Mean <code>x̄ = (6+8+10+12+14)/5 = 50/5 = 10</code>.</li>' +
            '<li>Squared deviations: <code>(−4)² + (−2)² + 0² + 2² + 4² = 16+4+0+4+16 = 40</code>.</li>' +
            '<li><code>σ² = 40/5 = 8</code>, <code>σ = √8 = 2√2 ≈ 2.83</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. If every observation of a dataset with σ = 5 is multiplied by 3 and increased by 7, what is the new SD?</summary><p><strong>Answer:</strong> Adding 7 does nothing; multiplying by 3 scales SD ⇒ <code>3 × 5 = 15</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. What is the variance of the first n natural numbers?</summary><p><strong>Answer:</strong> <code>(n² − 1) / 12</code> (classic exam shortcut!).</p></details>' +
        '</section>';
      }
    },

    /* 11.14 PROBABILITY (Class 11) */
    {
      match: /chapter\s*14\s*:\s*probabilit|\bprobability\b/i,
      grade: 11,
      badge: 'CBSE CLASS 11 · CH 14 · FORMULA GUIDE',
      title: 'Probability (Class 11) — Axiomatic Foundations',
      subtitle: 'Sample space, types of events, addition theorem & set-probability translations.',
      readTime: '5–6 min read',
      topics: ['Sample Space', 'Types of Events', 'Addition Theorem', 'Set Translations'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Axioms &amp; Types of Events</h4><p>For equally likely outcomes: <code>P(E) = n(E) / n(S)</code>, with <code>0 ≤ P(E) ≤ 1</code> and <code>P(S) = 1</code>.</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Mutually Exclusive</h5><p>Cannot happen together: <code>A ∩ B = ∅</code><br>⇒ <code>P(A ∩ B) = 0</code><br>⇒ <code>P(A ∪ B) = P(A) + P(B)</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Exhaustive Events</h5><p>Together cover sample space:<br><code>A ∪ B ∪ ··· = S</code><br>If also mutually exclusive: <code>ΣP(Eᵢ) = 1</code>.</p></div>' +
          '</div>' +
          '<div class="sr-formula-banner">P(A ∪ B) = P(A) + P(B) − P(A ∩ B) &nbsp;&nbsp;|&nbsp;&nbsp; P(not A) = 1 − P(A)</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Word → Probability Translation Table</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>English Phrase</th><th>Formula</th></tr></thead><tbody>' +
            '<tr><td>At least one of A or B</td><td><code>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</code></td></tr>' +
            '<tr><td>Both A and B</td><td><code>P(A ∩ B)</code></td></tr>' +
            '<tr><td>A but not B (only A)</td><td><code>P(A − B) = P(A) − P(A ∩ B)</code></td></tr>' +
            '<tr><td>Neither A nor B</td><td><code>P(A′ ∩ B′) = 1 − P(A ∪ B)</code></td></tr>' +
            '<tr><td>Not both A and B</td><td><code>P(A′ ∪ B′) = 1 − P(A ∩ B)</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-gold"><strong>Class 11 → Class 12 Bridge:</strong> In Class 12 Ch 13, you extend this to <em>Conditional Probability P(A|B), Independence, Law of Total Probability &amp; Bayes’ Theorem</em>.</div>' +
          '<div class="sr-solved"><h5>✅ Example: P(A)=0.4, P(B)=0.5, P(A∩B)=0.2. Find P(neither A nor B).</h5><ol>' +
            '<li><code>P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7</code>.</li>' +
            '<li><code>P(neither) = 1 − 0.7 = 0.3</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. Can P(A)=0.6, P(B)=0.5 if A and B are mutually exclusive?</summary><p><strong>Answer: NO!</strong> Their sum would be <code>1.1 &gt; 1</code>, impossible.</p></details>' +
          '<details class="sr-check"><summary>Q2. Probability of drawing a red face card from a 52-card deck?</summary><p><strong>Answer:</strong> 6 red face cards (J, Q, K of hearts &amp; diamonds) ⇒ <code>6/52 = 3/26</code>.</p></details>' +
        '</section>';
      }
    },

    /* ======================================================================
     *  CBSE CLASS 12 MATHS — ALL 13 CHAPTERS (grade: 12)
     * ====================================================================== */

    /* 12.1 RELATIONS AND FUNCTIONS (Class 12) */
    {
      match: /chapter\s*1\s*:\s*relations|relations\s*(and|&)\s*functions/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 1 · BOARD GUIDE',
      title: 'Relations & Functions (Class 12) — Board Guide',
      subtitle: 'Equivalence relations (R, S, T), equivalence classes & injective/surjective/bijective functions.',
      readTime: '6–8 min read',
      topics: ['Reflexive / Sym / Trans', 'Equivalence Class', 'One-One & Onto', 'Bijective Check', 'Counting'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Types of Relations on Set A</h4><p>A relation R on A is an <strong>Equivalence Relation</strong> iff it satisfies ALL THREE properties below:</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Property</th><th>Formal Condition (∀ a, b, c ∈ A)</th><th>Quick Counterexample Check</th></tr></thead><tbody>' +
            '<tr><td><strong>Reflexive</strong></td><td><code>(a, a) ∈ R</code> for EVERY <code>a ∈ A</code></td><td>Even 1 missing diagonal pair fails!</td></tr>' +
            '<tr><td><strong>Symmetric</strong></td><td>If <code>(a, b) ∈ R</code>, then <code>(b, a) ∈ R</code></td><td>Must be reversed for every pair</td></tr>' +
            '<tr><td><strong>Transitive</strong></td><td>If <code>(a, b) ∈ R</code> and <code>(b, c) ∈ R</code>, then <code>(a, c) ∈ R</code></td><td>If no chain exists, it’s vacuously true!</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-blue"><strong>Class 11 Foundation:</strong> Domain, Co-domain, Range &amp; <code>n(A×B) = n(A)n(B)</code> from Class 11 Ch 2 underlie all proofs here. Equivalence classes partition set A into disjoint subsets.</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Types of Functions: f : A → B</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>One-One (Injective)</h5><p>Different inputs → different outputs.<br><strong>Test:</strong> <code>f(x₁) = f(x₂) ⇒ x₁ = x₂</code>.<br>Horizontal line hits graph <strong>at most once</strong>.</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Onto (Surjective)</h5><p><strong>Range = Co-domain (B)</strong>.<br><strong>Test:</strong> Set <code>y = f(x)</code>, solve for <code>x</code> in terms of <code>y</code>, verify <code>x ∈ A</code> for EVERY <code>y ∈ B</code>.</p></div>' +
          '</div>' +
          '<div class="sr-formula-banner">Bijective = Injective (1–1) + Surjective (Onto) &nbsp;⇒&nbsp; n(A) = n(B) (finite sets)</div>' +
          '<div class="sr-solved"><h5>✅ Board Proof Pattern: Prove f : ℝ → ℝ, f(x) = 3x − 5 is bijective</h5><ol>' +
            '<li><strong>One-one:</strong> <code>f(x₁) = f(x₂) ⇒ 3x₁−5 = 3x₂−5 ⇒ x₁ = x₂</code> ✓.</li>' +
            '<li><strong>Onto:</strong> Let <code>y ∈ ℝ</code>. Solve <code>y = 3x − 5 ⇒ x = (y+5)/3 ∈ ℝ</code>, and <code>f(x) = y</code> ✓.</li>' +
            '<li>Both hold ⇒ <strong>f is bijective</strong>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. For n(A)=3 and n(B)=3, how many bijections exist from A to B?</summary><p><strong>Answer:</strong> <code>3! = 6</code> bijections. (If <code>n(A) ≠ n(B)</code>, 0 bijections!)</p></details>' +
          '<details class="sr-check"><summary>Q2. Is f : ℝ → ℝ, f(x) = x² one-one or onto?</summary><p><strong>Answer: Neither!</strong> <code>f(−1)=f(1)=1</code> (not 1–1), and range <code>[0,∞) ≠ ℝ</code> (not onto).</p></details>' +
        '</section>';
      }
    },

    /* 12.2 INVERSE TRIGONOMETRIC FUNCTIONS */
    {
      match: /inverse\s*trigonometric/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 2 · BOARD GUIDE',
      title: 'Inverse Trigonometric Functions — Visual Guide',
      subtitle: 'Principal value branches, negative-argument identities & board simplification tricks.',
      readTime: '6–7 min read',
      topics: ['Domains & Ranges', 'Negative Rules', 'Complementary', 'Substitution Tricks'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Principal Value Branch Table (Must Memorise!)</h4><p>Restricting trig domains makes them bijective so their inverses exist uniquely.</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Function</th><th>Domain</th><th>Principal Value Range</th><th>Negative Rule</th></tr></thead><tbody>' +
            '<tr><td><code>sin⁻¹x</code></td><td><code>[−1, 1]</code></td><td><code>[−π/2, π/2]</code></td><td><code>−sin⁻¹x</code></td></tr>' +
            '<tr><td><code>cos⁻¹x</code></td><td><code>[−1, 1]</code></td><td><code>[0, π]</code></td><td><code>π − cos⁻¹x</code></td></tr>' +
            '<tr><td><code>tan⁻¹x</code></td><td><code>ℝ</code></td><td><code>(−π/2, π/2)</code></td><td><code>−tan⁻¹x</code></td></tr>' +
            '<tr><td><code>cot⁻¹x</code></td><td><code>ℝ</code></td><td><code>(0, π)</code></td><td><code>π − cot⁻¹x</code></td></tr>' +
            '<tr><td><code>sec⁻¹x</code></td><td><code>ℝ − (−1, 1)</code></td><td><code>[0, π] − {π/2}</code></td><td><code>π − sec⁻¹x</code></td></tr>' +
            '<tr><td><code>cosec⁻¹x</code></td><td><code>ℝ − (−1, 1)</code></td><td><code>[−π/2, π/2] − {0}</code></td><td><code>−cosec⁻¹x</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-red"><strong>⚠️ Biggest Board Trap:</strong> <code>sin⁻¹(sin x) = x</code> ONLY when <code>x ∈ [−π/2, π/2]</code>! Example: <code>sin⁻¹(sin 2π/3) = sin⁻¹(sin(π−π/3)) = π/3</code> (NOT 2π/3!).</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Substitution Cheatsheet &amp; Solved Example</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Complementary Identities</h5><p><code>sin⁻¹x + cos⁻¹x = π/2</code><br><code>tan⁻¹x + cot⁻¹x = π/2</code><br><code>sec⁻¹x + cosec⁻¹x = π/2</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Algebraic Substitutions</h5><p><code>√(a² − x²)</code> → put <code>x = a sinθ</code><br><code>√(a² + x²)</code> → put <code>x = a tanθ</code><br><code>√(x² − a²)</code> → put <code>x = a secθ</code></p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Example: Principal value of cos⁻¹(−1/2) + 2 sin⁻¹(1/2)</h5><ol>' +
            '<li><code>cos⁻¹(−1/2) = π − cos⁻¹(1/2) = π − π/3 = 2π/3</code>.</li>' +
            '<li><code>2 sin⁻¹(1/2) = 2(π/6) = π/3</code> ⇒ Total = <code>2π/3 + π/3 = π</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. Evaluate tan⁻¹(tan 3π/4).</summary><p><strong>Answer:</strong> <code>3π/4 ∉ (−π/2, π/2)</code>. Write <code>tan(π − π/4) = −tan(π/4) = tan(−π/4)</code> ⇒ <strong>−π/4</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Evaluate sin(π/3 − sin⁻¹(−1/2)).</summary><p><strong>Answer:</strong> <code>sin(π/3 − (−π/6)) = sin(π/2) = 1</code>.</p></details>' +
        '</section>';
      }
    },

    /* 12.3 MATRICES */
    {
      match: /\bmatrices\b|\bmatrix\b/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 3 · BOARD GUIDE',
      title: 'Matrices — Complete Visual Guide',
      subtitle: 'Order, multiplication rules, transpose, symmetric/skew-symmetric decomposition & invertibility.',
      readTime: '6–7 min read',
      topics: ['Order & Types', 'Multiplication', 'Transpose', 'Sym & Skew-Sym', 'Inverse'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Matrix Operations &amp; Multiplication Rule</h4><p>Two matrices <code>A</code> and <code>B</code> can be multiplied as <code>AB</code> ONLY when <strong>columns of A = rows of B</strong>.</p></div></div>' +
          '<div class="sr-formula-banner">A_(m×n) × B_(n×p) = (AB)_(m×p) &nbsp;&nbsp;|&nbsp;&nbsp; Generally AB ≠ BA!</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Transpose Rules</h5><p><code>(A′)′ = A</code><br><code>(kA)′ = kA′</code><br><code>(A ± B)′ = A′ ± B′</code><br><code>(AB)′ = B′A′</code> <em>(reversal!)</em></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Special Square Matrices</h5><p><strong>Diagonal:</strong> non-diagonal = 0<br><strong>Scalar:</strong> diagonal entries equal<br><strong>Identity (I):</strong> diagonal = 1, else 0<br><code>AI = IA = A</code></p></div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Symmetric &amp; Skew-Symmetric Decomposition</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Type</th><th>Condition</th><th>Key Board Property</th></tr></thead><tbody>' +
            '<tr><td><strong>Symmetric</strong></td><td><code>A′ = A</code> (aᵢⱼ = aⱼᵢ)</td><td><code>A + A′</code> is always symmetric</td></tr>' +
            '<tr><td><strong>Skew-Symmetric</strong></td><td><code>A′ = −A</code> (aᵢⱼ = −aⱼᵢ)</td><td>All <strong>diagonal elements MUST be 0!</strong></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-formula-banner">A = ½(A + A′) [Symmetric] + ½(A − A′) [Skew-Symmetric]</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Non-Commutativity:</strong> <code>(A + B)² = A² + AB + BA + B²</code> (do NOT write <code>2AB</code> unless <code>AB = BA</code>!). Also <code>(AB)⁻¹ = B⁻¹A⁻¹</code>.</div>' +
          '<div class="sr-solved"><h5>✅ Example: If A has 12 elements, list all possible orders of A.</h5><ol>' +
            '<li>Factor pairs of 12: <strong>1×12, 12×1, 2×6, 6×2, 3×4, 4×3</strong> (6 orders total).</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. Prove diagonal elements of a skew-symmetric matrix are 0.</summary><p><strong>Answer:</strong> For <code>i = j</code>, <code>aᵢᵢ = −aᵢᵢ ⇒ 2aᵢᵢ = 0 ⇒ aᵢᵢ = 0</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. How many 3×3 matrices have entries only from {0, 1}?</summary><p><strong>Answer:</strong> 9 positions, 2 choices each ⇒ <code>2⁹ = 512</code> matrices.</p></details>' +
        '</section>';
      }
    },

    /* 12.4 DETERMINANTS */
    {
      match: /\bdeterminants?\b/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 4 · BOARD GUIDE',
      title: 'Determinants — Complete Visual Guide',
      subtitle: '2×2 & 3×3 expansion, minors/cofactors, adjoint, inverse, triangle area & matrix method.',
      readTime: '6–8 min read',
      topics: ['|A| Expansion', 'Cofactors & adj A', 'Key |A| Formulas', 'Area of Triangle', 'Matrix Method'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Evaluation, Minors, Cofactors &amp; Adjoint</h4><p>For <code>2×2</code>: <code>|a b; c d| = ad − bc</code>. For <code>3×3</code>, expand along any row/column using cofactor signs <code>+ − + / − + − / + − +</code>.</p></div></div>' +
          '<div class="sr-formula-banner">Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ &nbsp;&nbsp;|&nbsp;&nbsp; adj(A) = [Cᵢⱼ]′ &nbsp;&nbsp;|&nbsp;&nbsp; A⁻¹ = (1 / |A|) · adj(A)</div>' +
          '<table class="sr-table"><thead><tr><th>Property (n × n square matrix A)</th><th>Formula</th></tr></thead><tbody>' +
            '<tr><td><strong>Scalar multiple</strong></td><td><code>|kA| = kⁿ |A|</code> &nbsp;(e.g. 3×3: <code>|2A| = 8|A|</code>!)</td></tr>' +
            '<tr><td><strong>Adjoint product</strong></td><td><code>A(adj A) = (adj A)A = |A|·I</code></td></tr>' +
            '<tr><td><strong>Determinant of adjoint</strong></td><td><code>|adj A| = |A|ⁿ⁻¹</code></td></tr>' +
            '<tr><td><strong>Product &amp; inverse</strong></td><td><code>|AB| = |A||B|</code> · <code>|A⁻¹| = 1/|A|</code> · <code>|A′| = |A|</code></td></tr>' +
            '<tr><td><strong>Area of triangle</strong></td><td><code>Area = ½ |det[[x₁,y₁,1],[x₂,y₂,1],[x₃,y₃,1]]|</code> (collinear iff 0)</td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Solving Linear System AX = B (Matrix Method)</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Non-Singular (|A| ≠ 0)</h5><p>Consistent &amp; <strong>Unique solution</strong>:<br><code>X = A⁻¹B</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Singular (|A| = 0)</h5><p>Check <code>(adj A)B</code>:<br>If <code>≠ O</code> → <strong>No solution (inconsistent)</strong><br>If <code>= O</code> → Consistent (infinitely many) or inconsistent</p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Example: Quick 2×2 Inverse of A = [[3, 2], [5, 4]]</h5><ol>' +
            '<li><code>|A| = (3)(4) − (2)(5) = 12 − 10 = 2 ≠ 0</code>.</li>' +
            '<li>Swap main diagonal, negate off-diagonal: <code>adj A = [[4, −2], [−5, 3]]</code>.</li>' +
            '<li><code>A⁻¹ = ½ [[4, −2], [−5, 3]]</code>.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Trap:</strong> For a 3×3 matrix with <code>|A| = 5</code>, <code>|adj A| = 5^(3−1) = 25</code> and <code>|3A| = 3³(5) = 135</code>!</div>' +
          '<details class="sr-check"><summary>Q1. Value of determinant of a skew-symmetric matrix of odd order (3×3)?</summary><p><strong>Answer: Always 0!</strong> Because <code>|A| = |A′| = |−A| = (−1)³|A| = −|A| ⇒ 2|A| = 0</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. If A is 3×3 and |A| = 4, find |2 adj A|.</summary><p><strong>Answer:</strong> <code>|2 adj A| = 2³ |adj A| = 8 · 4² = 8 × 16 = 128</code>.</p></details>' +
        '</section>';
      }
    },

    /* 12.5 CONTINUITY AND DIFFERENTIABILITY */
    {
      match: /continuity|differentiability/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 5 · BOARD GUIDE',
      title: 'Continuity & Differentiability — Visual Guide',
      subtitle: 'Continuity test, chain rule, implicit/logarithmic/parametric & second-order derivatives.',
      readTime: '7–9 min read',
      topics: ['Continuity', 'Chain Rule', 'Inverse Trig d/dx', 'Log & Parametric', 'd²y/dx²'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Continuity &amp; Differentiability</h4><p>Continuous at <code>x = c</code> iff <strong>LHL = RHL = f(c)</strong>. Differentiable at <code>x = c</code> iff <strong>LHD = RHD</strong> (finite). Every differentiable function is continuous (converse is FALSE — e.g. <code>|x|</code> at <code>x = 0</code>!).</p></div></div>' +
          '<table class="sr-table"><thead><tr><th>Function</th><th>Derivative d/dx</th><th>Function</th><th>Derivative d/dx</th></tr></thead><tbody>' +
            '<tr><td><code>eˣ</code> / <code>aˣ</code></td><td><code>eˣ</code> / <code>aˣ log a</code></td><td><code>log|x|</code></td><td><code>1 / x</code></td></tr>' +
            '<tr><td><code>sin⁻¹x</code></td><td><code>1 / √(1 − x²)</code></td><td><code>cos⁻¹x</code></td><td><code>−1 / √(1 − x²)</code></td></tr>' +
            '<tr><td><code>tan⁻¹x</code></td><td><code>1 / (1 + x²)</code></td><td><code>cot⁻¹x</code></td><td><code>−1 / (1 + x²)</code></td></tr>' +
            '<tr><td><code>sec⁻¹x</code></td><td><code>1 / (|x|√(x² − 1))</code></td><td><code>cosec⁻¹x</code></td><td><code>−1 / (|x|√(x² − 1))</code></td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>5 Core Differentiation Techniques</h4></div></div>' +
          '<div class="sr-explain-box"><ul>' +
            '<li><strong>Chain Rule:</strong> <code>d/dx[f(g(x))] = f′(g(x)) · g′(x)</code>.</li>' +
            '<li><strong>Implicit:</strong> Differentiate term-by-term wrt <em>x</em>, multiplying every <em>y</em>-derivative by <code>dy/dx</code>.</li>' +
            '<li><strong>Logarithmic (for <code>u(x)^v(x)</code>):</strong> Take <code>log y = v log u</code>, differentiate: <code>(1/y)(dy/dx) = v′log u + v(u′/u)</code>.</li>' +
            '<li><strong>Parametric (x(t), y(t)):</strong> <code>dy/dx = (dy/dt) / (dx/dt)</code>.</li>' +
            '<li><strong>2nd Order Parametric:</strong> <code>d²y/dx² = [d/dt(dy/dx)] / (dx/dt)</code> <em>(don’t forget dividing by dx/dt!)</em></li>' +
          '</ul></div>' +
          '<div class="sr-solved"><h5>✅ Example: Differentiate y = xˣ (x &gt; 0)</h5><ol>' +
            '<li><code>log y = x log x</code>.</li>' +
            '<li>Differentiate wrt x: <code>(1/y)(dy/dx) = 1·log x + x(1/x) = 1 + log x</code>.</li>' +
            '<li>Multiply by y: <strong>dy/dx = xˣ(1 + log x)</strong>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. For f(x) = {kx+1, x≤5; 3x−5, x&gt;5} to be continuous at x=5, find k.</summary><p><strong>Answer:</strong> <code>5k + 1 = 3(5) − 5 = 10 ⇒ 5k = 9 ⇒ k = 9/5</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Differentiate e^(sin⁻¹x) wrt x.</summary><p><strong>Answer:</strong> <code>e^(sin⁻¹x) / √(1 − x²)</code>.</p></details>' +
        '</section>';
      }
    },

    /* 12.6 APPLICATION OF DERIVATIVES */
    {
      match: /application.*derivatives?/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 6 · BOARD GUIDE',
      title: 'Application of Derivatives — Complete Visual Guide',
      subtitle: 'Rate of change, increasing/decreasing intervals, local & absolute maxima/minima tests.',
      readTime: '6–7 min read',
      topics: ['Rate of Change', 'Increasing/Decreasing', '2nd Derivative Test', 'Absolute Max/Min'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Rate of Change &amp; Monotonicity</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Rate of Change</h5><p><code>dy/dt = (dy/dx)·(dx/dt)</code><br>Marginal cost = <code>dC/dx</code><br>Marginal revenue = <code>dR/dx</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Increasing / Decreasing</h5><p><strong>Strictly ↑:</strong> <code>f′(x) &gt; 0</code><br><strong>Strictly ↓:</strong> <code>f′(x) &lt; 0</code><br>Find critical points via <code>f′(x) = 0</code> &amp; test sign on number line!</p></div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Local Maxima / Minima — Second Derivative Test</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>At Critical Point c (f′(c) = 0)</th><th>Conclusion</th><th>1st Derivative Sign Check</th></tr></thead><tbody>' +
            '<tr><td><code>f″(c) &lt; 0</code></td><td><strong>Local MAXIMUM</strong> (value f(c))</td><td><code>f′</code> changes <strong>+ → −</strong></td></tr>' +
            '<tr><td><code>f″(c) &gt; 0</code></td><td><strong>Local MINIMUM</strong> (value f(c))</td><td><code>f′</code> changes <strong>− → +</strong></td></tr>' +
            '<tr><td><code>f″(c) = 0</code></td><td>Test fails! Use 1st derivative test</td><td>No sign change = inflection point</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-blue"><strong>Absolute Max / Min on [a, b]:</strong> Evaluate <code>f(x)</code> at ALL critical points inside <code>(a, b)</code> <strong>AND</strong> at endpoints <code>x = a, x = b</code>. Largest = abs max, smallest = abs min!</div>' +
          '<div class="sr-solved"><h5>✅ Example: Find two positive numbers with sum 16 and sum of squares minimum</h5><ol>' +
            '<li>Let numbers be <code>x</code> and <code>16 − x</code>; <code>S(x) = x² + (16 − x)²</code>.</li>' +
            '<li><code>S′(x) = 2x − 2(16 − x) = 4x − 32 = 0 ⇒ x = 8</code>.</li>' +
            '<li><code>S″(x) = 4 &gt; 0</code> ⇒ minimum! Numbers are <strong>8 and 8</strong> (min sum of squares = 128).</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. For f(x) = x² − 4x + 6, on which interval is f strictly increasing?</summary><p><strong>Answer:</strong> <code>f′(x) = 2x − 4 &gt; 0 ⇒ x &gt; 2</code> ⇒ <code>(2, ∞)</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Does f(x) = x³ have a local extremum at x = 0?</summary><p><strong>Answer: NO!</strong> <code>f′(x) = 3x² ≥ 0</code> never changes sign; <code>x = 0</code> is a point of inflection.</p></details>' +
        '</section>';
      }
    },

    /* 12.7 INTEGRALS */
    {
      match: /chapter\s*7\s*:\s*integrals?|^(?!.*application).*integrals?/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 7 · BOARD GUIDE',
      title: 'Integrals — Complete Formula Master Guide',
      subtitle: 'All standard integrals, special quadratic forms, by parts (ILATE), partial fractions & King’s rule.',
      readTime: '8–10 min read',
      topics: ['Standard Table', 'Special Forms', 'By Parts (ILATE)', 'Partial Fractions', 'Definite Props'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Essential Indefinite Integrals (Don’t Forget + C!)</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Integral</th><th>Result (+ C)</th><th>Integral</th><th>Result (+ C)</th></tr></thead><tbody>' +
            '<tr><td><code>∫ xⁿ dx</code> (n≠−1)</td><td><code>xⁿ⁺¹ / (n+1)</code></td><td><code>∫ (1/x) dx</code></td><td><code>log|x|</code></td></tr>' +
            '<tr><td><code>∫ eˣ dx</code> / <code>∫ aˣ dx</code></td><td><code>eˣ</code> / <code>aˣ/log a</code></td><td><code>∫ tan x dx</code></td><td><code>log|sec x|</code></td></tr>' +
            '<tr><td><code>∫ cot x dx</code></td><td><code>log|sin x|</code></td><td><code>∫ sec x dx</code></td><td><code>log|sec x + tan x|</code></td></tr>' +
            '<tr><td><code>∫ cosec x dx</code></td><td><code>log|cosec x − cot x|</code></td><td><code>∫ sec²x dx</code></td><td><code>tan x</code></td></tr>' +
            '<tr><td><code>∫ dx/(x² + a²)</code></td><td><code>(1/a) tan⁻¹(x/a)</code></td><td><code>∫ dx/√(a² − x²)</code></td><td><code>sin⁻¹(x/a)</code></td></tr>' +
            '<tr><td><code>∫ dx/(x² − a²)</code></td><td><code>(1/2a) log|(x−a)/(x+a)|</code></td><td><code>∫ dx/(a² − x²)</code></td><td><code>(1/2a) log|(a+x)/(a−x)|</code></td></tr>' +
            '<tr><td><code>∫ dx/√(x² ± a²)</code></td><td><code>log|x + √(x² ± a²)|</code></td><td><code>∫ √(a²−x²) dx</code></td><td><code>(x/2)√(a²−x²)+(a²/2)sin⁻¹(x/a)</code></td></tr>' +
          '</tbody></table>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>By Parts (ILATE), Special eˣ &amp; Definite Integral Properties</h4></div></div>' +
          '<div class="sr-formula-banner">∫ u·v dx = u∫v dx − ∫[u′·∫v dx] dx &nbsp;|&nbsp; ∫ eˣ[f(x) + f′(x)] dx = eˣ·f(x) + C</div>' +
          '<div class="sr-explain-box"><ul>' +
            '<li><strong>ILATE (choice of u):</strong> <strong>I</strong>nverse trig → <strong>L</strong>og → <strong>A</strong>lgebraic → <strong>T</strong>rig → <strong>E</strong>xponential.</li>' +
            '<li><strong>King’s Property (P4):</strong> <code>∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx</code> (and <code>∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx</code>).</li>' +
            '<li><strong>Even / Odd (P7):</strong> For <code>∫₋ₐᵃ f(x) dx</code>: Even (<code>f(−x)=f(x)</code>) → <code>2∫₀ᵃ f(x)dx</code>; Odd (<code>f(−x)=−f(x)</code>) → <strong>0!</strong></li>' +
          '</ul></div>' +
          '<div class="sr-solved"><h5>✅ Board Classic: Evaluate I = ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx</h5><ol>' +
            '<li>Apply King’s rule (<code>x → π/2 − x</code>): <code>I = ∫₀^(π/2) [√cos x / (√cos x + √sin x)] dx</code>.</li>' +
            '<li>Add both equations: <code>2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4</code>!</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. Evaluate ∫₋₁¹ (x³ cos x + x) dx.</summary><p><strong>Answer: 0!</strong> Both <code>x³cos x</code> and <code>x</code> are odd functions on a symmetric interval.</p></details>' +
          '<details class="sr-check"><summary>Q2. Evaluate ∫ eˣ(tan⁻¹x + 1/(1+x²)) dx.</summary><p><strong>Answer:</strong> Since <code>f(x)=tan⁻¹x</code> and <code>f′(x)=1/(1+x²)</code> ⇒ <code>eˣ tan⁻¹x + C</code>.</p></details>' +
        '</section>';
      }
    },

    /* 12.8 APPLICATION OF INTEGRALS */
    {
      match: /application.*integrals?/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 8 · BOARD GUIDE',
      title: 'Application of Integrals — Area Under Curves',
      subtitle: 'Vertical & horizontal strips, symmetry shortcuts, modulus splitting & standard curve areas.',
      readTime: '5–6 min read',
      topics: ['Area Formulas', 'Symmetry', 'Circle & Ellipse', 'Two-Curve Area'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Area Formulas &amp; Visual Strip Method</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 150" width="100%" role="img" aria-label="Area under curve between x=a and x=b">' +
            '<line x1="120" y1="120" x2="520" y2="120" stroke="#475569" stroke-width="2"/><text x="530" y="124" fill="#334155" font-size="11.5" font-weight="800">x</text>' +
            '<line x1="160" y1="20" x2="160" y2="132" stroke="#475569" stroke-width="2"/><text x="166" y="26" fill="#334155" font-size="11.5" font-weight="800">y</text>' +
            '<path d="M 220 120 L 220 75 Q 320 15 430 62 L 430 120 Z" fill="rgba(37,99,235,0.25)" stroke="none"/>' +
            '<path d="M 180 95 Q 320 8 480 78" fill="none" stroke="#2563eb" stroke-width="3"/>' +
            '<rect x="315" y="42" width="14" height="78" fill="rgba(217,119,6,0.65)" stroke="#92400e" stroke-width="1"/>' +
            '<text x="220" y="138" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">a</text>' +
            '<text x="430" y="138" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">b</text>' +
            '<text x="322" y="34" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">y·dx</text>' +
          '</svg></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Vertical Strip (wrt x)</h5><p><code>Area = ∫ₐᵇ |y| dx</code><br>Between 2 curves: <code>∫ₐᵇ [y_upper − y_lower] dx</code></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Horizontal Strip (wrt y)</h5><p><code>Area = ∫cᵈ |x| dy</code><br>Between 2 curves: <code>∫cᵈ [x_right − x_left] dy</code></p></div>' +
          '</div>' +
          '<div class="sr-formula-banner">Circle x²+y²=a² : Area = πa² &nbsp;&nbsp;|&nbsp;&nbsp; Ellipse x²/a²+y²/b²=1 : Area = πab</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Solved Example &amp; Sign Trap</h4></div></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Never Leave Area Negative!</strong> If a curve dips below the x-axis, split the integral at its x-intercept and take the absolute value <code>|...|</code> of each region before adding.</div>' +
          '<div class="sr-solved"><h5>✅ Example: Area bounded by ellipse x²/16 + y²/9 = 1</h5><ol>' +
            '<li>By symmetry, total area = <code>4 × (1st quadrant area)</code>.</li>' +
            '<li><code>y = (3/4)√(16 − x²)</code> ⇒ <code>Area = 4 · (3/4) ∫₀⁴ √(16 − x²) dx = 3 · [π·4² / 4] = 12π sq. units</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. Area bounded by y = cos x and x-axis from x = 0 to x = π?</summary><p><strong>Answer:</strong> Split at <code>π/2</code>: <code>|∫₀^(π/2) cos x dx| + |∫_(π/2)^π cos x dx| = |1| + |−1| = 2 sq. units</code> (NOT 0!).</p></details>' +
          '<details class="sr-check"><summary>Q2. Remember: ∫₀ᵃ √(a² − x²) dx = ?</summary><p><strong>Answer:</strong> Quarter-circle area = <strong>πa² / 4</strong> — instant check for circle &amp; ellipse problems!</p></details>' +
        '</section>';
      }
    },

    /* 12.9 DIFFERENTIAL EQUATIONS */
    {
      match: /differential\s*equations?/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 9 · BOARD GUIDE',
      title: 'Differential Equations — Complete Visual Guide',
      subtitle: 'Order vs degree traps, variable separable, homogeneous & linear DE with integrating factor.',
      readTime: '6–8 min read',
      topics: ['Order & Degree', 'Variable Separable', 'Homogeneous DE', 'Linear DE & IF'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Order vs Degree</h4><p><strong>Order:</strong> highest-order derivative present. <strong>Degree:</strong> highest power of that highest-order derivative (<em>ONLY defined when the DE is polynomial in derivatives!</em>).</p></div></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Degree Not Defined Example:</strong> <code>y″ + sin(y′) = 0</code> → Order = <strong>2</strong>, Degree = <strong>Not defined</strong> (because of <code>sin(y′)</code>).</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>All 3 Solving Methods</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Type</th><th>Recognition Form</th><th>Method / Formula</th></tr></thead><tbody>' +
            '<tr><td><strong>Variable Separable</strong></td><td><code>dy/dx = f(x)·g(y)</code></td><td>Write <code>dy/g(y) = f(x)dx</code> &amp; integrate both sides</td></tr>' +
            '<tr><td><strong>Homogeneous</strong></td><td><code>dy/dx = F(y/x)</code></td><td>Put <code>y = vx ⇒ dy/dx = v + x(dv/dx)</code>, then separate!</td></tr>' +
            '<tr><td><strong>Linear (Type 1)</strong></td><td><code>dy/dx + P(x)y = Q(x)</code></td><td><code>IF = e^(∫P dx)</code> · Solution: <code>y·IF = ∫(Q·IF)dx + C</code></td></tr>' +
            '<tr><td><strong>Linear (Type 2)</strong></td><td><code>dx/dy + P(y)x = Q(y)</code></td><td><code>IF = e^(∫P dy)</code> · Solution: <code>x·IF = ∫(Q·IF)dy + C</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-solved"><h5>✅ Example: Solve x(dy/dx) + 2y = x² (x &gt; 0)</h5><ol>' +
            '<li>Divide by x for standard form: <code>dy/dx + (2/x)y = x</code> → <code>P = 2/x, Q = x</code>.</li>' +
            '<li><code>IF = e^(∫(2/x)dx) = e^(2 log x) = e^(log x²) = x²</code>.</li>' +
            '<li><code>y·x² = ∫(x·x²)dx + C = x⁴/4 + C ⇒ y = x²/4 + C/x²</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. How many arbitrary constants are in the general vs particular solution of a 3rd-order DE?</summary><p><strong>Answer:</strong> General solution has <strong>3</strong> constants; particular solution has <strong>0</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find IF for dy/dx + y tan x = sec x.</summary><p><strong>Answer:</strong> <code>IF = e^(∫tan x dx) = e^(log|sec x|) = sec x</code>.</p></details>' +
        '</section>';
      }
    },

    /* 12.10 VECTOR ALGEBRA */
    {
      match: /vector\s*algebra|\bvectors?\b/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 10 · BOARD GUIDE',
      title: 'Vector Algebra — Complete Visual Guide',
      subtitle: 'Magnitude, unit vectors, direction cosines, dot & cross products, projection & area formulas.',
      readTime: '6–7 min read',
      topics: ['Unit Vector & DCs', 'Dot Product', 'Projection', 'Cross Product', 'Areas'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Basics, Unit Vector &amp; Direction Cosines</h4><p>For <code>a⃗ = xî + yĵ + zk̂</code>: magnitude <code>|a⃗| = √(x² + y² + z²)</code> and unit vector <code>â = a⃗ / |a⃗|</code>.</p></div></div>' +
          '<div class="sr-formula-banner">l = x/|a⃗|, m = y/|a⃗|, n = z/|a⃗| &nbsp;&nbsp;|&nbsp;&nbsp; l² + m² + n² = 1</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Dot (Scalar) vs Cross (Vector) Product</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Property</th><th>Dot Product (a⃗ · b⃗)</th><th>Cross Product (a⃗ × b⃗)</th></tr></thead><tbody>' +
            '<tr><td><strong>Definition</strong></td><td><code>|a⃗||b⃗| cos θ</code> (a scalar)</td><td><code>|a⃗||b⃗| sin θ n̂</code> (⊥ vector)</td></tr>' +
            '<tr><td><strong>Component Form</strong></td><td><code>a₁b₁ + a₂b₂ + a₃b₃</code></td><td><code>det[[î,ĵ,k̂],[a₁,a₂,a₃],[b₁,b₂,b₃]]</code></td></tr>' +
            '<tr><td><strong>Commutative?</strong></td><td>YES: <code>a⃗·b⃗ = b⃗·a⃗</code></td><td>NO: <code>a⃗×b⃗ = −(b⃗×a⃗)</code></td></tr>' +
            '<tr><td><strong>Zero Condition</strong></td><td><strong>Perpendicular:</strong> <code>a⃗·b⃗ = 0</code></td><td><strong>Parallel:</strong> <code>a⃗×b⃗ = 0⃗</code></td></tr>' +
            '<tr><td><strong>Basis Rules</strong></td><td><code>î·î = ĵ·ĵ = k̂·k̂ = 1</code>, mixed = 0</td><td><code>î×ĵ = k̂</code>, <code>ĵ×k̂ = î</code>, <code>k̂×î = ĵ</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Scalar Projection</h5><p>Projection of <strong>a⃗ on b⃗</strong> = <code>(a⃗ · b⃗) / |b⃗|</code><br><em>(“ON” goes in the denominator!)</em></p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Area Formulas</h5><p>Parallelogram (adj sides): <code>|a⃗ × b⃗|</code><br>Triangle: <code>½ |a⃗ × b⃗|</code><br>Parallelogram (diagonals d₁, d₂): <code>½ |d⃗₁ × d⃗₂|</code></p></div>' +
          '</div>' +
          '<div class="sr-solved"><h5>✅ Example: Find λ so a⃗ = 2î + λĵ + k̂ and b⃗ = î − 2ĵ + 3k̂ are perpendicular</h5><ol>' +
            '<li><code>a⃗ · b⃗ = 0 ⇒ 2(1) + λ(−2) + 1(3) = 0 ⇒ 5 − 2λ = 0 ⇒ λ = 5/2</code>.</li>' +
          '</ol></div>' +
          '<details class="sr-check"><summary>Q1. If |a⃗×b⃗| = |a⃗·b⃗|, find angle θ between a⃗ and b⃗.</summary><p><strong>Answer:</strong> <code>sin θ = cos θ ⇒ tan θ = 1 ⇒ θ = π/4 (45°)</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find projection of 2î + 3ĵ + 2k̂ on î + 2ĵ + k̂.</summary><p><strong>Answer:</strong> <code>(2 + 6 + 2) / √(1+4+1) = 10/√6 = 5√6/3</code>.</p></details>' +
        '</section>';
      }
    },

    /* 12.11 THREE DIMENSIONAL GEOMETRY (Class 12) */
    {
      match: /chapter\s*11\s*:\s*three|three\s*dimensional\s*geometry|3d\s*geometry/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 11 · BOARD GUIDE',
      title: 'Three Dimensional Geometry (Class 12) — Board Guide',
      subtitle: 'DCs & DRs, vector/Cartesian line equations, angle between lines & shortest distance.',
      readTime: '6–8 min read',
      topics: ['DCs & DRs', 'Line Equations', 'Angle Between Lines', 'Skew Lines SD', 'Parallel Lines SD'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Direction Cosines (DCs) &amp; Ratios (DRs)</h4><p>If a line makes angles α, β, γ with +x, +y, +z axes: <code>l = cos α, m = cos β, n = cos γ</code>.</p></div></div>' +
          '<div class="sr-formula-banner">l² + m² + n² = 1 &nbsp;&nbsp;|&nbsp;&nbsp; l = ±a / √(a²+b²+c²) &nbsp;&nbsp;(DRs: a, b, c)</div>' +
          '<div class="sr-callout is-blue"><strong>Class 11 Foundation:</strong> Octants, 3D distance <code>√(Δx²+Δy²+Δz²)</code> &amp; section formula from Class 11 Ch 11 connect directly here. DRs of line through <code>(x₁,y₁,z₁)</code> and <code>(x₂,y₂,z₂)</code> are <code>(x₂−x₁, y₂−y₁, z₂−z₁)</code>.</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Equations of a Line &amp; Shortest Distance</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Concept</th><th>Vector Form</th><th>Cartesian Form</th></tr></thead><tbody>' +
            '<tr><td><strong>Point + parallel vector</strong></td><td><code>r⃗ = a⃗ + λb⃗</code></td><td><code>(x−x₁)/a = (y−y₁)/b = (z−z₁)/c</code></td></tr>' +
            '<tr><td><strong>Through 2 points</strong></td><td><code>r⃗ = a⃗ + λ(b⃗ − a⃗)</code></td><td><code>(x−x₁)/(x₂−x₁) = (y−y₁)/(y₂−y₁) = (z−z₁)/(z₂−z₁)</code></td></tr>' +
            '<tr><td><strong>Angle cos θ</strong></td><td><code>|b⃗₁ · b⃗₂| / (|b⃗₁||b⃗₂|)</code></td><td><code>|a₁a₂+b₁b₂+c₁c₂| / (√Σa₁² √Σa₂²)</code></td></tr>' +
          '</tbody></table>' +
          '<div class="sr-formula-banner">Skew SD = |(a⃗₂−a⃗₁) · (b⃗₁×b⃗₂)| / |b⃗₁×b⃗₂| &nbsp;|&nbsp; Parallel SD = |b⃗ × (a⃗₂−a⃗₁)| / |b⃗|</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Trap:</strong> Before reading DRs from Cartesian form, make coefficients of <code>x, y, z</code> equal to <strong>+1</strong>! E.g. <code>(2x−4)/6 = (x−2)/3</code> ⇒ DR = <code>3</code> (not 6!).</div>' +
          '<details class="sr-check"><summary>Q1. When do two lines in 3D space intersect (skew SD = 0)?</summary><p><strong>Answer:</strong> When <code>(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂) = 0</code> (provided lines aren’t parallel).</p></details>' +
          '<details class="sr-check"><summary>Q2. Find the DCs of a line equally inclined to all three axes.</summary><p><strong>Answer:</strong> <code>3l² = 1 ⇒ l = m = n = ±1/√3</code>.</p></details>' +
        '</section>';
      }
    },

    /* 12.12 LINEAR PROGRAMMING */
    {
      match: /linear\s*programming|\blpp\b/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 12 · BOARD GUIDE',
      title: 'Linear Programming (LPP) — Visual Corner-Point Guide',
      subtitle: 'Objective function, feasible region shading, bounded vs unbounded test & multiple optima.',
      readTime: '5–6 min read',
      topics: ['Formulation', 'Feasible Region', 'Corner-Point Method', 'Unbounded Test'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Graphical Corner-Point Method (5 Guaranteed Steps)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 155" width="100%" role="img" aria-label="Bounded feasible region polygon with corner points">' +
            '<line x1="150" y1="125" x2="500" y2="125" stroke="#475569" stroke-width="2"/><text x="508" y="129" fill="#334155" font-size="11.5" font-weight="800">x</text>' +
            '<line x1="180" y1="18" x2="180" y2="140" stroke="#475569" stroke-width="2"/><text x="186" y="25" fill="#334155" font-size="11.5" font-weight="800">y</text>' +
            '<polygon points="180,125 360,125 310,60 180,45" fill="rgba(22,163,74,0.28)" stroke="#16a34a" stroke-width="2.5"/>' +
            '<circle cx="180" cy="125" r="5" fill="#dc2626"/><text x="166" y="140" fill="#991b1b" font-size="10.5" font-weight="800">O</text>' +
            '<circle cx="360" cy="125" r="5" fill="#dc2626"/><text x="360" y="140" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">A</text>' +
            '<circle cx="310" cy="60" r="5" fill="#dc2626"/><text x="322" y="56" fill="#991b1b" font-size="10.5" font-weight="800">B</text>' +
            '<circle cx="180" cy="45" r="5" fill="#dc2626"/><text x="168" y="42" text-anchor="end" fill="#991b1b" font-size="10.5" font-weight="800">C</text>' +
            '<text x="248" y="96" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Feasible</text>' +
            '<text x="248" y="110" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Region</text>' +
          '</svg></div>' +
          '<div class="sr-steps">' +
            '<div><b>Step 1</b> Convert each constraint inequality into a boundary line equation and plot it (solid for ≤/≥).</div>' +
            '<div><b>Step 2</b> Test origin <code>(0, 0)</code> (if not on line): true → shade toward origin; false → away. Remember <code>x ≥ 0, y ≥ 0</code> stays in Quadrant I!</div>' +
            '<div><b>Step 3</b> Identify the common shaded <strong>feasible region</strong> and find all <strong>corner points</strong> (solve pairs of intersecting lines).</div>' +
            '<div><b>Step 4</b> Evaluate objective function <code>Z = ax + by</code> at EVERY corner point in a neat table.</div>' +
            '<div><b>Step 5</b> Pick max <code>M</code> / min <code>m</code> — if unbounded, perform the open half-plane check below!</div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Bounded vs Unbounded &amp; Special Cases</h4></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Bounded Region</h5><p>Both maximum <strong>AND</strong> minimum of <code>Z</code> are GUARANTEED to exist at corner points.</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Unbounded Check</h5><p>For Max <code>M</code>: graph <code>ax + by &gt; M</code> (dashed).<br>For Min <code>m</code>: graph <code>ax + by &lt; m</code>.<br>No overlap with feasible region ⇒ optimal exists! Overlap ⇒ NO max/min.</p></div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>Infinitely Many Optimal Solutions:</strong> If <code>Z</code> attains the exact same max/min at <strong>two adjacent corner points</strong>, then EVERY point on the line segment joining them is optimal!</div>' +
          '<details class="sr-check"><summary>Q1. Maximise Z = 3x + 4y with corners (0,0), (4,0), (2,3), (0,4) (bounded).</summary><p><strong>Answer:</strong> Values: <code>0, 12, 18, 16</code> ⇒ Maximum <strong>Z = 18 at (2, 3)</strong>.</p></details>' +
          '<details class="sr-check"><summary>Q2. Can an LPP have a feasible region with no optimal solution?</summary><p><strong>Answer: YES!</strong> Only if the feasible region is <strong>unbounded</strong> (and the open half-plane overlaps it).</p></details>' +
        '</section>';
      }
    },

    /* 12.13 PROBABILITY (Class 12) */
    {
      match: /chapter\s*13\s*:\s*probabilit|\bprobability\b/i,
      grade: 12,
      badge: 'CBSE CLASS 12 · CH 13 · BOARD GUIDE',
      title: 'Probability (Class 12) — Conditional & Bayes Guide',
      subtitle: 'Conditional probability, multiplication rule, independence, total probability & Bayes’ theorem.',
      readTime: '7–8 min read',
      topics: ['P(E|F)', 'Independence', 'Total Probability', 'Bayes’ Theorem', 'Tree Visual'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Conditional Probability, Multiplication &amp; Independence</h4></div></div>' +
          '<div class="sr-formula-banner">P(E | F) = P(E ∩ F) / P(F) &nbsp;(P(F) &gt; 0) &nbsp;&nbsp;|&nbsp;&nbsp; P(E ∩ F) = P(E)·P(F | E)</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Independent Events</h5><p>Occurrence of one doesn’t affect the other:<br><code>P(E ∩ F) = P(E) · P(F)</code><br><code>P(E | F) = P(E)</code><br>If E, F independent ⇒ E′, F′ also independent!</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Independent vs Mutually Exclusive</h5><p>⚠️ <strong>NOT the same!</strong><br>If P(E)&gt;0, P(F)&gt;0:<br>Mutually exclusive ⇒ <code>P(E∩F)=0</code><br>Independent ⇒ <code>P(E∩F)=P(E)P(F)&gt;0</code></p></div>' +
          '</div>' +
        '</section>' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Total Probability &amp; Bayes’ Theorem (Reverse Probability!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 140" width="100%" role="img" aria-label="Probability tree leading to Bayes theorem">' +
            '<circle cx="70" cy="70" r="10" fill="#0f234c"/>' +
            '<line x1="80" y1="66" x2="250" y2="30" stroke="#2563eb" stroke-width="2.5"/>' +
            '<line x1="80" y1="74" x2="250" y2="110" stroke="#16a34a" stroke-width="2.5"/>' +
            '<rect x="250" y="14" width="90" height="32" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="295" y="34" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">E₁ · P(E₁)</text>' +
            '<rect x="250" y="94" width="90" height="32" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><text x="295" y="114" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">E₂ · P(E₂)</text>' +
            '<line x1="340" y1="30" x2="480" y2="62" stroke="#d97706" stroke-width="2.5"/>' +
            '<line x1="340" y1="110" x2="480" y2="78" stroke="#d97706" stroke-width="2.5"/>' +
            '<rect x="480" y="50" width="125" height="40" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="542" y="74" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">Observed A</text>' +
            '<text x="415" y="36" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">P(A|E₁)</text>' +
            '<text x="415" y="108" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="700">P(A|E₂)</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">Total: P(A) = Σ P(Eⱼ)·P(A | Eⱼ) &nbsp;|&nbsp; Bayes: P(Eᵢ | A) = P(Eᵢ)·P(A | Eᵢ) / P(A)</div>' +
          '<div class="sr-solved"><h5>✅ Board Classic: Bag I has 3R, 4B; Bag II has 5R, 6B. A bag is picked randomly and a Red ball is drawn. Find P(Bag II | Red).</h5><ol>' +
            '<li><code>P(E₁) = P(E₂) = 1/2</code>; <code>P(R|E₁) = 3/7</code>; <code>P(R|E₂) = 5/11</code>.</li>' +
            '<li>Numerator: <code>(1/2)(5/11) = 5/22</code>.</li>' +
            '<li>Denominator: <code>(1/2)(3/7) + (1/2)(5/11) = (33 + 35)/154 = 68/154</code>.</li>' +
            '<li><code>P(E₂|R) = (5/22) ÷ (68/154) = (5×7)/68 = 35/68</code>!</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-blue"><strong>Class 11 Foundation:</strong> Addition rule <code>P(A∪B) = P(A)+P(B)−P(A∩B)</code> and complement <code>P(A′) = 1−P(A)</code> from Class 11 Ch 14 apply everywhere here.</div>' +
          '<details class="sr-check"><summary>Q1. If P(A)=0.4, P(B)=0.8, P(B|A)=0.6, find P(A∩B) and P(A|B).</summary><p><strong>Answer:</strong> <code>P(A∩B) = 0.4×0.6 = 0.24</code>; <code>P(A|B) = 0.24/0.8 = 0.3</code>.</p></details>' +
          '<details class="sr-check"><summary>Q2. If A and B are independent with P(A)=0.3, P(B)=0.4, find P(A∪B).</summary><p><strong>Answer:</strong> <code>P(A∩B) = 0.12</code> ⇒ <code>P(A∪B) = 0.3 + 0.4 − 0.12 = 0.58</code>.</p></details>' +
        '</section>';
      }
    }
  ]);
})();
