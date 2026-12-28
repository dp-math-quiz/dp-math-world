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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Arrow mapping diagram comparing a valid function and a non-function">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="14" y="12" width="298" height="152" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="163" y="31" text-anchor="middle" fill="#065f46" font-size="12" font-weight="800">✓ VALID FUNCTION f : A → B</text>' +
            '<ellipse cx="86" cy="96" rx="34" ry="50" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
            '<text x="86" y="42" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">Domain A</text>' +
            '<ellipse cx="232" cy="96" rx="40" ry="54" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
            '<text x="232" y="38" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">Co-domain B</text>' +
            '<ellipse cx="232" cy="83" rx="26" ry="26" fill="#ffffff" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<text x="232" y="142" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="700">Range = {a, b}</text>' +
            '<text x="82" y="72" text-anchor="end" fill="#0f172a" font-size="11.5" font-weight="800">1</text><circle cx="92" cy="68" r="4" fill="#2563eb"/>' +
            '<text x="82" y="100" text-anchor="end" fill="#0f172a" font-size="11.5" font-weight="800">2</text><circle cx="92" cy="96" r="4" fill="#2563eb"/>' +
            '<text x="82" y="128" text-anchor="end" fill="#0f172a" font-size="11.5" font-weight="800">3</text><circle cx="92" cy="124" r="4" fill="#2563eb"/>' +
            '<circle cx="220" cy="68" r="4" fill="#16a34a"/><text x="230" y="72" fill="#0f172a" font-size="11.5" font-weight="800">a</text>' +
            '<circle cx="220" cy="94" r="4" fill="#16a34a"/><text x="230" y="98" fill="#0f172a" font-size="11.5" font-weight="800">b</text>' +
            '<circle cx="220" cy="122" r="4" fill="#64748b"/><text x="230" y="126" fill="#475569" font-size="11.5" font-weight="700">c</text>' +
            '<line x1="96" y1="68" x2="212" y2="68" stroke="#16a34a" stroke-width="2.2"/><polygon points="216,68 208,63 208,73" fill="#16a34a"/>' +
            '<line x1="96" y1="96" x2="212" y2="94" stroke="#16a34a" stroke-width="2.2"/><polygon points="216,94 208,89 208,99" fill="#16a34a"/>' +
            '<line x1="96" y1="124" x2="212" y2="97" stroke="#16a34a" stroke-width="2.2"/><polygon points="216,96 207,93 210,102" fill="#16a34a"/>' +
            '<rect x="328" y="12" width="298" height="152" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
            '<text x="477" y="31" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">✗ NOT A FUNCTION</text>' +
            '<ellipse cx="400" cy="96" rx="34" ry="50" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>' +
            '<text x="400" y="42" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">Set A</text>' +
            '<ellipse cx="546" cy="96" rx="36" ry="50" fill="#ffffff" stroke="#64748b" stroke-width="2"/>' +
            '<text x="546" y="42" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="800">Set B</text>' +
            '<text x="396" y="72" text-anchor="end" fill="#991b1b" font-size="11.5" font-weight="800">1</text><circle cx="406" cy="68" r="4.5" fill="#dc2626"/>' +
            '<text x="396" y="100" text-anchor="end" fill="#0f172a" font-size="11.5" font-weight="800">2</text><circle cx="406" cy="96" r="4" fill="#2563eb"/>' +
            '<text x="396" y="128" text-anchor="end" fill="#991b1b" font-size="11.5" font-weight="800">3</text><circle cx="406" cy="124" r="4.5" fill="#f59e0b" stroke="#991b1b" stroke-width="1.4"/>' +
            '<circle cx="536" cy="68" r="4" fill="#0f172a"/><text x="546" y="72" fill="#0f172a" font-size="11.5" font-weight="800">a</text>' +
            '<circle cx="536" cy="94" r="4" fill="#0f172a"/><text x="546" y="98" fill="#0f172a" font-size="11.5" font-weight="800">b</text>' +
            '<circle cx="536" cy="122" r="4" fill="#0f172a"/><text x="546" y="126" fill="#0f172a" font-size="11.5" font-weight="800">c</text>' +
            '<line x1="410" y1="68" x2="528" y2="68" stroke="#dc2626" stroke-width="2.2"/><polygon points="532,68 524,63 524,73" fill="#dc2626"/>' +
            '<line x1="410" y1="70" x2="528" y2="93" stroke="#dc2626" stroke-width="2.2"/><polygon points="532,94 525,88 523,97" fill="#dc2626"/>' +
            '<line x1="410" y1="96" x2="528" y2="121" stroke="#2563eb" stroke-width="2"/><polygon points="532,122 525,116 523,125" fill="#2563eb"/>' +
            '<text x="476" y="142" text-anchor="middle" fill="#991b1b" font-size="9.2" font-weight="700">1 has 2 images &amp; 3 has none!</text>' +
            '<rect x="14" y="170" width="612" height="20" rx="6" fill="#eff6ff"/>' +
            '<text x="320" y="184" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">Rule: Every x ∈ A has EXACTLY ONE image in B  ·  Range ⊆ Co-domain  ·  Vertical line test: ≤ 1 hit</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 205" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Permutations and Combinations decision tree: Does order matter?">' +
            '<rect x="0" y="0" width="640" height="205" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="205" y="12" width="230" height="32" rx="16" fill="#0f172a"/>' +
            '<text x="320" y="32" text-anchor="middle" fill="#fef3c7" font-size="12" font-weight="800">Choose r from n distinct items</text>' +
            '<line x1="320" y1="44" x2="320" y2="56" stroke="#475569" stroke-width="2"/><polygon points="320,60 315,52 325,52" fill="#475569"/>' +
            '<rect x="220" y="60" width="200" height="30" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
            '<text x="320" y="79" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Does ORDER matter?</text>' +
            '<line x1="220" y1="75" x2="155" y2="75" stroke="#2563eb" stroke-width="2.2"/><line x1="155" y1="75" x2="155" y2="96" stroke="#2563eb" stroke-width="2.2"/><polygon points="155,101 150,93 160,93" fill="#2563eb"/>' +
            '<rect x="164" y="61" width="46" height="17" rx="5" fill="#2563eb"/><text x="187" y="73" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800">YES</text>' +
            '<line x1="420" y1="75" x2="485" y2="75" stroke="#d97706" stroke-width="2.2"/><line x1="485" y1="75" x2="485" y2="96" stroke="#d97706" stroke-width="2.2"/><polygon points="485,101 480,93 490,93" fill="#d97706"/>' +
            '<rect x="430" y="61" width="46" height="17" rx="5" fill="#d97706"/><text x="453" y="73" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800">NO</text>' +
            '<rect x="24" y="102" width="262" height="66" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="155" y="121" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">PERMUTATION  ⁿPᵣ = n! / (n − r)!</text>' +
            '<text x="155" y="139" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Keywords: PIN · rank · word · seating</text>' +
            '<text x="155" y="156" text-anchor="middle" fill="#1e3a8a" font-size="10.4" font-weight="700">AB ≠ BA  →  ⁵P₂ = 5 × 4 = 20</text>' +
            '<rect x="354" y="102" width="262" height="66" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
            '<text x="485" y="121" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">COMBINATION  ⁿCᵣ = n! / [r!(n−r)!]</text>' +
            '<text x="485" y="139" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Keywords: team · committee · cards</text>' +
            '<text x="485" y="156" text-anchor="middle" fill="#92400e" font-size="10.4" font-weight="700">AB = BA  →  ⁵C₂ = (5 × 4) / 2 = 10</text>' +
            '<line x1="286" y1="135" x2="354" y2="135" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<rect x="292" y="124" width="56" height="20" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/>' +
            '<text x="320" y="138" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="800">÷ r! →</text>' +
            '<rect x="24" y="176" width="592" height="21" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.2"/>' +
            '<text x="320" y="190" text-anchor="middle" fill="#0f172a" font-size="10.3" font-weight="700">Bridge: ⁿPᵣ = ⁿCᵣ × r!  (Select first, then arrange)   ·   AND ⇒ Multiply (×)   ·   OR ⇒ Add (+)</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 212" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Pascals triangle from row n=0 to n=5 with row sums 2 to the n">' +
            '<rect x="0" y="0" width="640" height="212" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<text x="320" y="21" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Pascal’s Triangle — Binomial Coefficients ⁿCᵣ (each inner number = sum of 2 above)</text>' +
            '<text x="72" y="42" fill="#475569" font-size="10" font-weight="800">Row n</text>' +
            '<text x="556" y="42" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">Row Sum = 2ⁿ</text>' +
            '<text x="72" y="59" fill="#1e3a8a" font-size="10.2" font-weight="800">n = 0</text>' +
            '<rect x="302" y="43" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="320" y="57" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<text x="556" y="57" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">2⁰ = 1</text>' +
            '<text x="72" y="84" fill="#1e3a8a" font-size="10.2" font-weight="800">n = 1</text>' +
            '<rect x="278" y="68" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="296" y="82" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<rect x="326" y="68" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="344" y="82" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<text x="556" y="82" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">2¹ = 2</text>' +
            '<text x="72" y="109" fill="#1e3a8a" font-size="10.2" font-weight="800">n = 2</text>' +
            '<rect x="254" y="93" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="272" y="107" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<rect x="302" y="93" width="36" height="20" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><text x="320" y="107" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">2</text>' +
            '<rect x="350" y="93" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="368" y="107" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<text x="556" y="107" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">2² = 4</text>' +
            '<text x="72" y="134" fill="#1e3a8a" font-size="10.2" font-weight="800">n = 3</text>' +
            '<rect x="230" y="118" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="248" y="132" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<rect x="278" y="118" width="36" height="20" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><text x="296" y="132" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">3</text>' +
            '<rect x="326" y="118" width="36" height="20" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><text x="344" y="132" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">3</text>' +
            '<rect x="374" y="118" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="392" y="132" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<text x="556" y="132" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">2³ = 8</text>' +
            '<line x1="278" y1="113" x2="291" y2="118" stroke="#d97706" stroke-width="1.6"/>' +
            '<line x1="314" y1="113" x2="301" y2="118" stroke="#d97706" stroke-width="1.6"/>' +
            '<text x="72" y="159" fill="#1e3a8a" font-size="10.2" font-weight="800">n = 4</text>' +
            '<rect x="206" y="143" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="224" y="157" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<rect x="254" y="143" width="36" height="20" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/><text x="272" y="157" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">4</text>' +
            '<rect x="302" y="143" width="36" height="20" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/><text x="320" y="157" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">6</text>' +
            '<rect x="350" y="143" width="36" height="20" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/><text x="368" y="157" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">4</text>' +
            '<rect x="398" y="143" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="416" y="157" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<text x="556" y="157" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">2⁴ = 16</text>' +
            '<line x1="278" y1="163" x2="291" y2="168" stroke="#16a34a" stroke-width="1.6"/>' +
            '<line x1="314" y1="163" x2="301" y2="168" stroke="#16a34a" stroke-width="1.6"/>' +
            '<text x="72" y="184" fill="#1e3a8a" font-size="10.2" font-weight="800">n = 5</text>' +
            '<rect x="182" y="168" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="200" y="182" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<rect x="230" y="168" width="36" height="20" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="248" y="182" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">5</text>' +
            '<rect x="278" y="168" width="36" height="20" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/><text x="296" y="182" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">10</text>' +
            '<rect x="326" y="168" width="36" height="20" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/><text x="344" y="182" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">10</text>' +
            '<rect x="374" y="168" width="36" height="20" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="392" y="182" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">5</text>' +
            '<rect x="422" y="168" width="36" height="20" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><text x="440" y="182" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1</text>' +
            '<text x="556" y="182" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">2⁵ = 32</text>' +
            '<text x="320" y="203" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">Example: 4 + 6 = 10 (Pascal’s Identity: ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ)  ·  (a+b)³ = 1a³ + 3a²b + 3ab² + 1b³</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="AP linear growth vs GP exponential growth comparison bar chart">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="296" height="148" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="164" y="31" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">AP: Add constant d (+3) — Linear</text>' +
            '<line x1="36" y1="138" x2="294" y2="138" stroke="#475569" stroke-width="1.6"/>' +
            '<rect x="52" y="128" width="28" height="10" rx="3" fill="#2563eb"/><text x="66" y="124" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">2</text><text x="66" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=1</text>' +
            '<rect x="102" y="113" width="28" height="25" rx="3" fill="#2563eb"/><text x="116" y="109" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">5</text><text x="116" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=2</text>' +
            '<rect x="152" y="98" width="28" height="40" rx="3" fill="#2563eb"/><text x="166" y="94" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">8</text><text x="166" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=3</text>' +
            '<rect x="202" y="83" width="28" height="55" rx="3" fill="#2563eb"/><text x="216" y="79" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">11</text><text x="216" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=4</text>' +
            '<rect x="252" y="68" width="28" height="70" rx="3" fill="#2563eb"/><text x="266" y="64" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">14</text><text x="266" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=5</text>' +
            '<line x1="66" y1="128" x2="266" y2="68" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>' +
            '<text x="42" y="53" fill="#1e3a8a" font-size="10" font-weight="800">Straight line (aₙ = 2 + 3(n−1))</text>' +
            '<rect x="328" y="12" width="296" height="148" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="476" y="31" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">GP: Multiply ratio r (×2) — Exponential</text>' +
            '<line x1="348" y1="138" x2="606" y2="138" stroke="#475569" stroke-width="1.6"/>' +
            '<rect x="364" y="133" width="28" height="5" rx="2" fill="#d97706"/><text x="378" y="129" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">2</text><text x="378" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=1</text>' +
            '<rect x="414" y="128" width="28" height="10" rx="2" fill="#d97706"/><text x="428" y="124" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">4</text><text x="428" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=2</text>' +
            '<rect x="464" y="118" width="28" height="20" rx="3" fill="#d97706"/><text x="478" y="114" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">8</text><text x="478" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=3</text>' +
            '<rect x="514" y="98" width="28" height="40" rx="3" fill="#d97706"/><text x="528" y="94" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">16</text><text x="528" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=4</text>' +
            '<rect x="564" y="58" width="28" height="80" rx="3" fill="#d97706"/><text x="578" y="54" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">32</text><text x="578" y="151" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">n=5</text>' +
            '<path d="M 378 133 Q 515 128 578 58" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>' +
            '<text x="364" y="64" fill="#92400e" font-size="10" font-weight="800">Explosive curve (aₙ = 2 · 2ⁿ⁻¹)</text>' +
            '<rect x="16" y="168" width="608" height="22" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.2"/>' +
            '<text x="320" y="183" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">Convergent GP (|r| &lt; 1): 1 + ½ + ¼ + ⅛ + … → S∞ = 1/(1−½) = 2   ·   Always: (a + b)/2 ≥ √(ab)</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Straight line slope-intercept rise over run and intercept form with perpendicular distance">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="296" height="150" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="164" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Slope–Intercept Form: y = mx + c</text>' +
            '<line x1="34" y1="126" x2="294" y2="126" stroke="#475569" stroke-width="1.6"/><text x="299" y="130" fill="#0f172a" font-size="10" font-weight="800">x</text>' +
            '<line x1="112" y1="38" x2="112" y2="152" stroke="#475569" stroke-width="1.6"/><text x="117" y="44" fill="#0f172a" font-size="10" font-weight="800">y</text>' +
            '<line x1="42" y1="138" x2="274" y2="22" stroke="#2563eb" stroke-width="2.8"/>' +
            '<path d="M 88 126 A 22 22 0 0 0 85 116" fill="none" stroke="#dc2626" stroke-width="2"/>' +
            '<text x="92" y="121" fill="#dc2626" font-size="10" font-weight="800">θ</text>' +
            '<circle cx="112" cy="103" r="4.5" fill="#d97706"/><text x="99" y="96" text-anchor="end" fill="#92400e" font-size="10" font-weight="800">(0, c)</text>' +
            '<line x1="164" y1="77" x2="224" y2="77" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,2"/>' +
            '<line x1="224" y1="77" x2="224" y2="47" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>' +
            '<rect x="217" y="70" width="7" height="7" fill="none" stroke="#475569" stroke-width="1.2"/>' +
            '<text x="194" y="91" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">run (Δx)</text>' +
            '<text x="230" y="65" fill="#991b1b" font-size="9.5" font-weight="800">rise (Δy)</text>' +
            '<text x="164" y="150" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">m = Δy/Δx = tan θ   ·   c = y-intercept</text>' +
            '<rect x="328" y="12" width="296" height="150" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="476" y="30" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Intercept (x/a + y/b = 1) &amp; Distance p</text>' +
            '<line x1="358" y1="132" x2="594" y2="132" stroke="#475569" stroke-width="1.6"/><text x="600" y="136" fill="#0f172a" font-size="10" font-weight="800">x</text>' +
            '<line x1="382" y1="38" x2="382" y2="148" stroke="#475569" stroke-width="1.6"/><text x="387" y="45" fill="#0f172a" font-size="10" font-weight="800">y</text>' +
            '<line x1="364" y1="40" x2="550" y2="146" stroke="#d97706" stroke-width="2.8"/>' +
            '<circle cx="382" cy="50" r="4.5" fill="#2563eb"/><text x="392" y="50" fill="#1e3a8a" font-size="10" font-weight="800">(0, b)</text>' +
            '<circle cx="525" cy="132" r="4.5" fill="#2563eb"/><text x="525" y="147" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">(a, 0)</text>' +
            '<line x1="382" y1="132" x2="417" y2="70" stroke="#dc2626" stroke-width="2.2"/>' +
            '<path d="M 412 79 L 421 84 L 426 75" fill="none" stroke="#dc2626" stroke-width="1.4"/>' +
            '<text x="408" y="110" fill="#991b1b" font-size="10.2" font-weight="800">p</text>' +
            '<text x="502" y="84" fill="#92400e" font-size="9.8" font-weight="800">Ax + By + C = 0</text>' +
            '<text x="502" y="98" fill="#0f172a" font-size="9.2" font-weight="700">slope = −A/B</text>' +
            '<text x="476" y="154" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">p = |C| / √(A² + B²)   (from origin)</text>' +
            '<rect x="16" y="170" width="608" height="20" rx="6" fill="#ecfdf5"/>' +
            '<text x="320" y="184" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">Point (x₁,y₁) to line: d = |Ax₁+By₁+C|/√(A²+B²)   ·   Parallel: m₁ = m₂   ·   Perpendicular: m₁·m₂ = −1</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 202" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="3D coordinate axes showing point P(x,y,z) in Octant I and octant sign guide">' +
            '<rect x="0" y="0" width="640" height="202" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="322" height="178" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="177" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">3D Axes &amp; Point P(x, y, z) in Octant I (+, +, +)</text>' +
            '<line x1="160" y1="112" x2="160" y2="178" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<line x1="160" y1="112" x2="56" y2="112" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<line x1="160" y1="112" x2="232" y2="73" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<polygon points="160,112 114,137 192,137 238,112" fill="#fef3c7" fill-opacity="0.7" stroke="none"/>' +
            '<line x1="160" y1="112" x2="160" y2="38" stroke="#dc2626" stroke-width="2.2"/><polygon points="160,34 155,42 165,42" fill="#dc2626"/><text x="168" y="45" fill="#991b1b" font-size="10.5" font-weight="800">+z</text>' +
            '<line x1="160" y1="112" x2="306" y2="112" stroke="#16a34a" stroke-width="2.2"/><polygon points="310,112 302,107 302,117" fill="#16a34a"/><text x="308" y="127" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="800">+y</text>' +
            '<line x1="160" y1="112" x2="72" y2="160" stroke="#2563eb" stroke-width="2.2"/><polygon points="68,162 77,163 72,154" fill="#2563eb"/><text x="58" y="172" fill="#1e3a8a" font-size="10.5" font-weight="800">+x</text>' +
            '<line x1="114" y1="137" x2="192" y2="137" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>' +
            '<line x1="238" y1="112" x2="192" y2="137" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>' +
            '<line x1="192" y1="137" x2="192" y2="73" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3,2"/>' +
            '<line x1="160" y1="48" x2="114" y2="73" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="160" y1="48" x2="238" y2="48" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="114" y1="73" x2="192" y2="73" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="238" y1="48" x2="192" y2="73" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="114" y1="137" x2="114" y2="73" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="238" y1="112" x2="238" y2="48" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="160" y1="112" x2="192" y2="73" stroke="#0f172a" stroke-width="2.2"/>' +
            '<circle cx="160" cy="112" r="3.5" fill="#0f172a"/><text x="148" y="106" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">O</text>' +
            '<circle cx="192" cy="73" r="5" fill="#dc2626"/><text x="200" y="70" fill="#991b1b" font-size="10.5" font-weight="800">P(x, y, z)</text>' +
            '<text x="198" y="149" fill="#92400e" font-size="9" font-weight="800">XY-plane (z=0)</text>' +
            '<text x="114" y="150" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">x</text>' +
            '<text x="242" y="124" fill="#065f46" font-size="9" font-weight="700">y</text>' +
            '<text x="199" y="106" fill="#991b1b" font-size="9" font-weight="700">z</text>' +
            '<rect x="352" y="12" width="272" height="178" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="488" y="30" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Octant Sign Compass (Top View)</text>' +
            '<rect x="372" y="42" width="110" height="44" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>' +
            '<text x="427" y="60" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">II: (−, +, +)</text>' +
            '<text x="427" y="76" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700">VI: (−, +, −)</text>' +
            '<rect x="494" y="42" width="110" height="44" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>' +
            '<text x="549" y="60" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="800">I: (+, +, +)</text>' +
            '<text x="549" y="76" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="700">V: (+, +, −)</text>' +
            '<rect x="372" y="94" width="110" height="44" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>' +
            '<text x="427" y="112" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">III: (−, −, +)</text>' +
            '<text x="427" y="128" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700">VII: (−, −, −)</text>' +
            '<rect x="494" y="94" width="110" height="44" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/>' +
            '<text x="549" y="112" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">IV: (+, −, +)</text>' +
            '<text x="549" y="128" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700">VIII: (+, −, −)</text>' +
            '<rect x="372" y="148" width="232" height="32" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>' +
            '<text x="488" y="162" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">Flip z (+ → −): add 4 to octant number!</text>' +
            '<text x="488" y="175" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">OP = √(x² + y² + z²)  ·  XY-plane: z = 0</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Limit convergence LHL equals RHL and Derivative tangent slope from secant line">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="296" height="174" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="164" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Limit Exists iff LHL = RHL = L</text>' +
            '<line x1="40" y1="142" x2="290" y2="142" stroke="#475569" stroke-width="1.5"/><text x="295" y="146" fill="#0f172a" font-size="9.5" font-weight="800">x</text>' +
            '<line x1="56" y1="42" x2="56" y2="154" stroke="#475569" stroke-width="1.5"/><text x="61" y="48" fill="#0f172a" font-size="9.5" font-weight="800">y</text>' +
            '<path d="M 68 122 Q 112 72 162 72 Q 214 72 272 48" fill="none" stroke="#2563eb" stroke-width="2.6"/>' +
            '<line x1="164" y1="78" x2="164" y2="142" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<line x1="56" y1="72" x2="158" y2="72" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<circle cx="164" cy="72" r="5.5" fill="#ffffff" stroke="#dc2626" stroke-width="2.4"/>' +
            '<text x="164" y="156" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">a</text>' +
            '<text x="48" y="76" text-anchor="end" fill="#0f172a" font-size="10" font-weight="800">L</text>' +
            '<line x1="94" y1="132" x2="150" y2="132" stroke="#16a34a" stroke-width="2.4"/><polygon points="154,132 146,127 146,137" fill="#16a34a"/>' +
            '<text x="122" y="125" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="800">LHL (a⁻)</text>' +
            '<line x1="234" y1="132" x2="178" y2="132" stroke="#d97706" stroke-width="2.4"/><polygon points="174,132 182,127 182,137" fill="#d97706"/>' +
            '<text x="206" y="125" text-anchor="middle" fill="#92400e" font-size="9.2" font-weight="800">RHL (a⁺)</text>' +
            '<text x="164" y="176" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">Approach value L matters, NOT f(a)!</text>' +
            '<rect x="328" y="12" width="296" height="174" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="476" y="30" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="800">Derivative = Tangent Slope (h → 0)</text>' +
            '<line x1="350" y1="152" x2="606" y2="152" stroke="#475569" stroke-width="1.5"/><text x="611" y="156" fill="#0f172a" font-size="9.5" font-weight="800">x</text>' +
            '<line x1="364" y1="40" x2="364" y2="160" stroke="#475569" stroke-width="1.5"/>' +
            '<path d="M 365 138 Q 455 145 590 32" fill="none" stroke="#0f172a" stroke-width="2.4"/>' +
            '<line x1="378" y1="146" x2="528" y2="97" stroke="#dc2626" stroke-width="2.3"/>' +
            '<line x1="434" y1="128" x2="538" y2="72" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>' +
            '<line x1="434" y1="128" x2="538" y2="128" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>' +
            '<line x1="538" y1="128" x2="538" y2="72" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3,2"/>' +
            '<circle cx="434" cy="128" r="4.5" fill="#dc2626"/><text x="424" y="121" text-anchor="end" fill="#991b1b" font-size="9.5" font-weight="800">P(x, f(x))</text>' +
            '<circle cx="538" cy="72" r="4.5" fill="#2563eb"/><text x="545" y="69" fill="#1e3a8a" font-size="9.2" font-weight="800">Q(x+h)</text>' +
            '<text x="486" y="140" text-anchor="middle" fill="#475569" font-size="9" font-weight="800">h → 0</text>' +
            '<text x="544" y="104" fill="#475569" font-size="8.6" font-weight="800">Δf</text>' +
            '<text x="415" y="96" fill="#dc2626" font-size="9" font-weight="800">Tangent</text>' +
            '<text x="466" y="76" fill="#1e3a8a" font-size="9" font-weight="800">Secant</text>' +
            '<text x="476" y="176" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">f′(x) = limₕ→₀ [f(x+h) − f(x)] / h</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 192" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Statistics spread and standard deviation visual for dataset 6, 8, 10, 12, 14 with mean 10 and SD 2.83">' +
            '<rect x="0" y="0" width="640" height="192" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="420" height="168" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="226" y="31" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Spread About the Mean: {6, 8, 10, 12, 14}</text>' +
            '<rect x="139" y="54" width="174" height="90" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4,2"/>' +
            '<text x="226" y="68" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">x̄ ± 1σ  [7.17 to 12.83]</text>' +
            '<line x1="226" y1="40" x2="226" y2="148" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<text x="226" y="166" text-anchor="middle" fill="#991b1b" font-size="9.8" font-weight="800">Mean x̄ = 10</text>' +
            '<line x1="48" y1="126" x2="404" y2="126" stroke="#475569" stroke-width="2"/>' +
            '<circle cx="102" cy="126" r="6" fill="#2563eb"/><text x="102" y="146" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">6</text>' +
            '<circle cx="164" cy="126" r="6" fill="#2563eb"/><text x="164" y="146" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">8</text>' +
            '<circle cx="226" cy="126" r="6.5" fill="#dc2626"/><text x="226" y="146" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">10</text>' +
            '<circle cx="288" cy="126" r="6" fill="#2563eb"/><text x="288" y="146" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">12</text>' +
            '<circle cx="350" cy="126" r="6" fill="#2563eb"/><text x="350" y="146" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">14</text>' +
            '<line x1="226" y1="90" x2="106" y2="90" stroke="#991b1b" stroke-width="1.6"/><polygon points="102,90 109,86 109,94" fill="#991b1b"/><text x="164" y="85" text-anchor="middle" fill="#991b1b" font-size="9" font-weight="800">d = −4</text>' +
            '<line x1="226" y1="108" x2="168" y2="108" stroke="#d97706" stroke-width="1.6"/><polygon points="164,108 171,104 171,112" fill="#d97706"/><text x="195" y="104" text-anchor="middle" fill="#92400e" font-size="8.8" font-weight="800">−2</text>' +
            '<line x1="226" y1="108" x2="284" y2="108" stroke="#d97706" stroke-width="1.6"/><polygon points="288,108 281,104 281,112" fill="#d97706"/><text x="257" y="104" text-anchor="middle" fill="#92400e" font-size="8.8" font-weight="800">+2</text>' +
            '<line x1="226" y1="90" x2="346" y2="90" stroke="#16a34a" stroke-width="1.6"/><polygon points="350,90 343,86 343,94" fill="#16a34a"/><text x="288" y="85" text-anchor="middle" fill="#065f46" font-size="9" font-weight="800">d = +4</text>' +
            '<rect x="448" y="12" width="176" height="168" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="536" y="31" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Variance &amp; SD</text>' +
            '<rect x="462" y="42" width="148" height="40" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>' +
            '<text x="536" y="59" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">σ² = 40 / 5 = 8</text>' +
            '<text x="536" y="75" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="800">σ = √8 = 2√2 ≈ 2.83</text>' +
            '<rect x="462" y="92" width="148" height="36" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/>' +
            '<text x="536" y="107" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800">Add / Subtract k:</text>' +
            '<text x="536" y="121" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="700">σ² &amp; σ DO NOT change!</text>' +
            '<rect x="462" y="136" width="148" height="36" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>' +
            '<text x="536" y="151" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="800">Multiply by k:</text>' +
            '<text x="536" y="165" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="700">σ → |k|σ   ·   σ² → k²σ²</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Sample space S with mutually exclusive vs overlapping events and probability scale 0 to 1">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="296" height="132" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="32" y="29" fill="#1e3a8a" font-size="11" font-weight="800">Sample Space S — Mutually Exclusive</text>' +
            '<circle cx="108" cy="80" r="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="108" y="84" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">A</text>' +
            '<circle cx="218" cy="80" r="36" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="218" y="84" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">B</text>' +
            '<text x="163" y="84" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">∅</text>' +
            '<text x="164" y="133" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">P(A ∩ B) = 0  ⇒  P(A ∪ B) = P(A) + P(B)</text>' +
            '<rect x="328" y="12" width="296" height="132" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="344" y="29" fill="#065f46" font-size="11" font-weight="800">Sample Space S — Overlapping Events</text>' +
            '<circle cx="448" cy="79" r="36" fill="#dbeafe" fill-opacity="0.72" stroke="#2563eb" stroke-width="2"/>' +
            '<circle cx="496" cy="79" r="36" fill="#fef3c7" fill-opacity="0.72" stroke="#d97706" stroke-width="2"/>' +
            '<path d="M 472 52 A 36 36 0 0 1 472 106 A 36 36 0 0 1 472 52 Z" fill="#f59e0b" fill-opacity="0.55"/>' +
            '<text x="431" y="83" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">A−B</text>' +
            '<text x="472" y="83" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">A∩B</text>' +
            '<text x="513" y="83" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">B−A</text>' +
            '<text x="576" y="64" text-anchor="middle" fill="#475569" font-size="9.2" font-weight="800">A′∩B′</text>' +
            '<text x="576" y="76" text-anchor="middle" fill="#475569" font-size="8.6" font-weight="700">(neither)</text>' +
            '<text x="476" y="133" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">P(neither) = 1 − P(A ∪ B)   ·   P(A) + P(A′) = 1</text>' +
            '<rect x="16" y="152" width="608" height="36" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>' +
            '<line x1="88" y1="168" x2="552" y2="168" stroke="#475569" stroke-width="2.5"/>' +
            '<circle cx="88" cy="168" r="5" fill="#dc2626"/><text x="88" y="183" text-anchor="middle" fill="#991b1b" font-size="9.3" font-weight="800">0 (Impossible)</text>' +
            '<circle cx="320" cy="168" r="5" fill="#d97706"/><text x="320" y="183" text-anchor="middle" fill="#92400e" font-size="9.3" font-weight="800">0.5 (Equally likely)</text>' +
            '<circle cx="552" cy="168" r="5" fill="#16a34a"/><text x="552" y="183" text-anchor="middle" fill="#065f46" font-size="9.3" font-weight="800">1 (Certain: P(S))</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Visual comparison of Injective, Surjective, and Bijective function mappings plus Equivalence relation triad">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="14" y="12" width="194" height="146" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="111" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">One-One (Injective)</text>' +
            '<ellipse cx="64" cy="86" rx="22" ry="42" fill="#ffffff" stroke="#2563eb" stroke-width="1.7"/>' +
            '<ellipse cx="158" cy="86" rx="22" ry="44" fill="#ffffff" stroke="#2563eb" stroke-width="1.7"/>' +
            '<circle cx="64" cy="64" r="3.5" fill="#2563eb"/><text x="56" y="68" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">1</text>' +
            '<circle cx="64" cy="86" r="3.5" fill="#2563eb"/><text x="56" y="90" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">2</text>' +
            '<circle cx="64" cy="108" r="3.5" fill="#2563eb"/><text x="56" y="112" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">3</text>' +
            '<circle cx="158" cy="58" r="3.5" fill="#16a34a"/><text x="166" y="62" fill="#0f172a" font-size="9.5" font-weight="800">a</text>' +
            '<circle cx="158" cy="77" r="3.5" fill="#16a34a"/><text x="166" y="81" fill="#0f172a" font-size="9.5" font-weight="800">b</text>' +
            '<circle cx="158" cy="96" r="3.5" fill="#16a34a"/><text x="166" y="100" fill="#0f172a" font-size="9.5" font-weight="800">c</text>' +
            '<circle cx="158" cy="115" r="3.5" fill="#94a3b8"/><text x="166" y="119" fill="#64748b" font-size="9.5" font-weight="700">d</text>' +
            '<line x1="68" y1="64" x2="150" y2="58" stroke="#2563eb" stroke-width="1.8"/><polygon points="154,58 147,54 147,62" fill="#2563eb"/>' +
            '<line x1="68" y1="86" x2="150" y2="77" stroke="#2563eb" stroke-width="1.8"/><polygon points="154,77 147,73 148,81" fill="#2563eb"/>' +
            '<line x1="68" y1="108" x2="150" y2="96" stroke="#2563eb" stroke-width="1.8"/><polygon points="154,96 146,93 148,101" fill="#2563eb"/>' +
            '<text x="111" y="148" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="700">Distinct inputs → distinct outputs</text>' +
            '<rect x="223" y="12" width="194" height="146" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="320" y="30" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">Onto (Surjective)</text>' +
            '<ellipse cx="273" cy="86" rx="22" ry="42" fill="#ffffff" stroke="#d97706" stroke-width="1.7"/>' +
            '<ellipse cx="367" cy="86" rx="22" ry="34" fill="#ffffff" stroke="#d97706" stroke-width="1.7"/>' +
            '<circle cx="273" cy="64" r="3.5" fill="#d97706"/><text x="265" y="68" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">1</text>' +
            '<circle cx="273" cy="86" r="3.5" fill="#d97706"/><text x="265" y="90" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">2</text>' +
            '<circle cx="273" cy="108" r="3.5" fill="#d97706"/><text x="265" y="112" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">3</text>' +
            '<circle cx="367" cy="72" r="3.5" fill="#16a34a"/><text x="375" y="76" fill="#0f172a" font-size="9.5" font-weight="800">a</text>' +
            '<circle cx="367" cy="100" r="3.5" fill="#16a34a"/><text x="375" y="104" fill="#0f172a" font-size="9.5" font-weight="800">b</text>' +
            '<line x1="277" y1="64" x2="359" y2="72" stroke="#d97706" stroke-width="1.8"/><polygon points="363,72 356,67 355,75" fill="#d97706"/>' +
            '<line x1="277" y1="86" x2="359" y2="99" stroke="#d97706" stroke-width="1.8"/><polygon points="363,100 356,95 355,103" fill="#d97706"/>' +
            '<line x1="277" y1="108" x2="359" y2="101" stroke="#d97706" stroke-width="1.8"/><polygon points="363,100 355,97 356,105" fill="#d97706"/>' +
            '<text x="320" y="148" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="700">Every B hit (Range = Co-domain)</text>' +
            '<rect x="432" y="12" width="194" height="146" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="529" y="30" text-anchor="middle" fill="#065f46" font-size="11.2" font-weight="800">Bijective (1–1 &amp; Onto)</text>' +
            '<ellipse cx="482" cy="86" rx="22" ry="42" fill="#ffffff" stroke="#16a34a" stroke-width="1.7"/>' +
            '<ellipse cx="576" cy="86" rx="22" ry="42" fill="#ffffff" stroke="#16a34a" stroke-width="1.7"/>' +
            '<circle cx="482" cy="64" r="3.5" fill="#16a34a"/><text x="474" y="68" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">1</text>' +
            '<circle cx="482" cy="86" r="3.5" fill="#16a34a"/><text x="474" y="90" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">2</text>' +
            '<circle cx="482" cy="108" r="3.5" fill="#16a34a"/><text x="474" y="112" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="800">3</text>' +
            '<circle cx="576" cy="64" r="3.5" fill="#16a34a"/><text x="584" y="68" fill="#0f172a" font-size="9.5" font-weight="800">a</text>' +
            '<circle cx="576" cy="86" r="3.5" fill="#16a34a"/><text x="584" y="90" fill="#0f172a" font-size="9.5" font-weight="800">b</text>' +
            '<circle cx="576" cy="108" r="3.5" fill="#16a34a"/><text x="584" y="112" fill="#0f172a" font-size="9.5" font-weight="800">c</text>' +
            '<line x1="486" y1="64" x2="568" y2="64" stroke="#16a34a" stroke-width="1.9"/><polygon points="572,64 565,60 565,68" fill="#16a34a"/>' +
            '<line x1="486" y1="86" x2="568" y2="86" stroke="#16a34a" stroke-width="1.9"/><polygon points="572,86 565,82 565,90" fill="#16a34a"/>' +
            '<line x1="486" y1="108" x2="568" y2="108" stroke="#16a34a" stroke-width="1.9"/><polygon points="572,108 565,104 565,112" fill="#16a34a"/>' +
            '<text x="529" y="148" text-anchor="middle" fill="#065f46" font-size="9.2" font-weight="800">Perfect pair: n(A)=n(B) ⇒ n! maps</text>' +
            '<rect x="14" y="166" width="612" height="22" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.1"/>' +
            '<text x="320" y="181" text-anchor="middle" fill="#0f172a" font-size="10.1" font-weight="700">Equivalence Relation = Reflexive (a,a)  +  Symmetric (a,b)⇒(b,a)  +  Transitive (a,b),(b,c)⇒(a,c)</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Inverse trigonometric principal value branch unit circle arcs for right half minus pi/2 to pi/2 and top half 0 to pi">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="296" height="150" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="164" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Odd Branch: Right Half [−π/2, π/2]</text>' +
            '<circle cx="96" cy="96" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>' +
            '<line x1="42" y1="96" x2="152" y2="96" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<line x1="96" y1="42" x2="96" y2="150" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 96 50 A 46 46 0 0 1 96 142" fill="none" stroke="#2563eb" stroke-width="5.5" stroke-linecap="round"/>' +
            '<circle cx="96" cy="50" r="4.5" fill="#2563eb"/><text x="108" y="51" fill="#1e3a8a" font-size="9.5" font-weight="800">+π/2</text>' +
            '<circle cx="96" cy="142" r="4.5" fill="#2563eb"/><text x="108" y="147" fill="#1e3a8a" font-size="9.5" font-weight="800">−π/2</text>' +
            '<text x="148" y="92" fill="#0f172a" font-size="9.2" font-weight="800">0</text>' +
            '<text x="166" y="64" fill="#0f172a" font-size="10.2" font-weight="800">sin⁻¹x : [−π/2, π/2]</text>' +
            '<text x="166" y="84" fill="#0f172a" font-size="10.2" font-weight="800">tan⁻¹x : (−π/2, π/2)</text>' +
            '<text x="166" y="104" fill="#0f172a" font-size="10" font-weight="800">cosec⁻¹x : [−π/2, π/2]−{0}</text>' +
            '<rect x="164" y="118" width="136" height="24" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1"/>' +
            '<text x="232" y="134" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">f(−x) = −f(x)</text>' +
            '<rect x="328" y="12" width="296" height="150" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="476" y="30" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">π-Shift Branch: Top Half [0, π]</text>' +
            '<circle cx="408" cy="96" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>' +
            '<line x1="354" y1="96" x2="464" y2="96" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<line x1="408" y1="42" x2="408" y2="150" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 362 96 A 46 46 0 0 1 454 96" fill="none" stroke="#d97706" stroke-width="5.5" stroke-linecap="round"/>' +
            '<circle cx="454" cy="96" r="4.5" fill="#d97706"/><text x="454" y="112" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">0</text>' +
            '<circle cx="362" cy="96" r="4.5" fill="#d97706"/><text x="362" y="112" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">π</text>' +
            '<text x="408" y="45" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="800">π/2</text>' +
            '<text x="474" y="64" fill="#0f172a" font-size="10.2" font-weight="800">cos⁻¹x : [0, π]</text>' +
            '<text x="474" y="84" fill="#0f172a" font-size="10.2" font-weight="800">cot⁻¹x : (0, π)</text>' +
            '<text x="474" y="104" fill="#0f172a" font-size="10" font-weight="800">sec⁻¹x : [0, π]−{π/2}</text>' +
            '<rect x="474" y="118" width="136" height="24" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1"/>' +
            '<text x="542" y="134" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">f(−x) = π − f(x)</text>' +
            '<rect x="16" y="170" width="608" height="20" rx="6" fill="#ecfdf5"/>' +
            '<text x="320" y="184" text-anchor="middle" fill="#0f172a" font-size="10.1" font-weight="700">Complementary Pairs: sin⁻¹x + cos⁻¹x = π/2   ·   tan⁻¹x + cot⁻¹x = π/2   ·   sec⁻¹x + cosec⁻¹x = π/2</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Matrix multiplication row by column arrow visual computing 2x3 times 3x2 equals 2x2">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<text x="320" y="21" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Matrix Multiplication: Row of A × Column of B (Inner Dimensions MUST Match!)</text>' +
            '<rect x="44" y="42" width="136" height="68" rx="8" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>' +
            '<rect x="50" y="48" width="124" height="28" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="72" y="67" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">1</text>' +
            '<text x="112" y="67" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">2</text>' +
            '<text x="152" y="67" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">3</text>' +
            '<text x="72" y="99" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">4</text>' +
            '<text x="112" y="99" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">0</text>' +
            '<text x="152" y="99" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">5</text>' +
            '<text x="112" y="128" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">A  (2 × 3)</text>' +
            '<text x="206" y="82" text-anchor="middle" fill="#0f172a" font-size="19" font-weight="800">×</text>' +
            '<rect x="232" y="34" width="94" height="90" rx="8" fill="#f8fafc" stroke="#d97706" stroke-width="2"/>' +
            '<rect x="238" y="40" width="40" height="78" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="258" y="59" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">2</text>' +
            '<text x="258" y="84" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">0</text>' +
            '<text x="258" y="109" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">4</text>' +
            '<text x="302" y="59" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">1</text>' +
            '<text x="302" y="84" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">3</text>' +
            '<text x="302" y="109" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">2</text>' +
            '<text x="279" y="140" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">B  (3 × 2)</text>' +
            '<line x1="176" y1="62" x2="232" y2="62" stroke="#2563eb" stroke-width="2"/><polygon points="236,62 228,57 228,67" fill="#2563eb"/>' +
            '<text x="366" y="82" text-anchor="middle" fill="#0f172a" font-size="20" font-weight="800">=</text>' +
            '<rect x="404" y="42" width="112" height="68" rx="8" fill="#f8fafc" stroke="#16a34a" stroke-width="2"/>' +
            '<rect x="410" y="48" width="48" height="28" rx="5" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>' +
            '<text x="434" y="67" text-anchor="middle" fill="#065f46" font-size="13.5" font-weight="800">14</text>' +
            '<text x="486" y="67" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">13</text>' +
            '<text x="434" y="99" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">28</text>' +
            '<text x="486" y="99" text-anchor="middle" fill="#475569" font-size="13" font-weight="700">14</text>' +
            '<text x="460" y="128" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800">AB  (2 × 2)</text>' +
            '<line x1="328" y1="62" x2="398" y2="62" stroke="#16a34a" stroke-width="2"/><polygon points="402,62 394,57 394,67" fill="#16a34a"/>' +
            '<rect x="530" y="44" width="94" height="64" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="577" y="63" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">Order Rule</text>' +
            '<text x="577" y="80" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">(2×3)(3×2)</text>' +
            '<text x="577" y="97" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="800">→ 2 × 2 ✓</text>' +
            '<rect x="26" y="152" width="588" height="34" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>' +
            '<text x="320" y="166" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">Entry c₁₁ = (Row 1 of A) · (Col 1 of B) = (1)(2) + (2)(0) + (3)(4) = 2 + 0 + 12 = 14 ✓</text>' +
            '<text x="320" y="180" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Check rest: c₁₂ = 1+6+6 = 13  ·  c₂₁ = 8+0+20 = 28  ·  c₂₂ = 4+0+10 = 14</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 192" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="2x2 determinant cross rule, 3x3 cofactor sign grid, and adjoint inverse pipeline">' +
            '<rect x="0" y="0" width="640" height="192" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="14" y="12" width="186" height="168" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="107" y="31" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">2×2 Determinant</text>' +
            '<line x1="60" y1="48" x2="60" y2="112" stroke="#0f172a" stroke-width="2.2"/>' +
            '<line x1="154" y1="48" x2="154" y2="112" stroke="#0f172a" stroke-width="2.2"/>' +
            '<line x1="78" y1="62" x2="136" y2="98" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>' +
            '<line x1="136" y1="62" x2="78" y2="98" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,3" stroke-linecap="round"/>' +
            '<circle cx="80" cy="64" r="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/><text x="80" y="69" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">a</text>' +
            '<circle cx="134" cy="64" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/><text x="134" y="69" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">b</text>' +
            '<circle cx="80" cy="98" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/><text x="80" y="103" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">c</text>' +
            '<circle cx="134" cy="98" r="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/><text x="134" y="103" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">d</text>' +
            '<text x="107" y="135" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">|A| = ad − bc</text>' +
            '<text x="107" y="154" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Example: |3 2; 5 4|</text>' +
            '<text x="107" y="168" text-anchor="middle" fill="#065f46" font-size="9.8" font-weight="800">= 12 − 10 = 2</text>' +
            '<rect x="214" y="12" width="212" height="168" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="320" y="31" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">3×3 Cofactor Sign Grid (−1)ⁱ⁺ʲ</text>' +
            '<rect x="262" y="42" width="36" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/><text x="280" y="64" text-anchor="middle" fill="#065f46" font-size="18" font-weight="800">+</text>' +
            '<rect x="302" y="42" width="36" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><text x="320" y="64" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="800">−</text>' +
            '<rect x="342" y="42" width="36" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/><text x="360" y="64" text-anchor="middle" fill="#065f46" font-size="18" font-weight="800">+</text>' +
            '<rect x="262" y="78" width="36" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><text x="280" y="100" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="800">−</text>' +
            '<rect x="302" y="78" width="36" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/><text x="320" y="100" text-anchor="middle" fill="#065f46" font-size="18" font-weight="800">+</text>' +
            '<rect x="342" y="78" width="36" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><text x="360" y="100" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="800">−</text>' +
            '<rect x="262" y="114" width="36" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/><text x="280" y="136" text-anchor="middle" fill="#065f46" font-size="18" font-weight="800">+</text>' +
            '<rect x="302" y="114" width="36" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><text x="320" y="136" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="800">−</text>' +
            '<rect x="342" y="114" width="36" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/><text x="360" y="136" text-anchor="middle" fill="#065f46" font-size="18" font-weight="800">+</text>' +
            '<text x="320" y="166" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">R₁: +a₁₁M₁₁ − a₁₂M₁₂ + a₁₃M₁₃</text>' +
            '<rect x="440" y="12" width="186" height="168" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="533" y="31" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="800">Inverse A⁻¹ Pipeline</text>' +
            '<rect x="462" y="42" width="142" height="24" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/><text x="533" y="58" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">1. Find Minors Mᵢⱼ</text>' +
            '<line x1="533" y1="66" x2="533" y2="75" stroke="#16a34a" stroke-width="1.8"/><polygon points="533,78 529,72 537,72" fill="#16a34a"/>' +
            '<rect x="462" y="78" width="142" height="24" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.3"/><text x="533" y="94" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">2. Apply Sign Grid → Cᵢⱼ</text>' +
            '<line x1="533" y1="102" x2="533" y2="111" stroke="#16a34a" stroke-width="1.8"/><polygon points="533,114 529,108 537,108" fill="#16a34a"/>' +
            '<rect x="462" y="114" width="142" height="24" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/><text x="533" y="130" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">3. Transpose → adj(A)</text>' +
            '<line x1="533" y1="138" x2="533" y2="147" stroke="#16a34a" stroke-width="1.8"/><polygon points="533,150 529,144 537,144" fill="#16a34a"/>' +
            '<rect x="462" y="150" width="142" height="24" rx="6" fill="#0f172a"/><text x="533" y="166" text-anchor="middle" fill="#fef3c7" font-size="10" font-weight="800">4. A⁻¹ = adj(A) / |A|</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 192" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Three graphs illustrating Continuous function, Jump Discontinuity, and sharp corner continuous but not differentiable absolute value x">' +
            '<rect x="0" y="0" width="640" height="192" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="14" y="12" width="194" height="146" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="111" y="30" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800">✓ Continuous at x = c</text>' +
            '<line x1="30" y1="118" x2="192" y2="118" stroke="#475569" stroke-width="1.4"/>' +
            '<line x1="111" y1="42" x2="111" y2="122" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<path d="M 34 102 Q 82 54 111 76 Q 140 98 186 52" fill="none" stroke="#16a34a" stroke-width="2.6"/>' +
            '<circle cx="111" cy="76" r="5" fill="#16a34a"/>' +
            '<text x="111" y="131" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">c</text>' +
            '<text x="111" y="148" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">LHL = RHL = f(c)</text>' +
            '<rect x="223" y="12" width="194" height="146" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
            '<text x="320" y="30" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">✗ Jump Discontinuity</text>' +
            '<line x1="239" y1="118" x2="401" y2="118" stroke="#475569" stroke-width="1.4"/>' +
            '<line x1="320" y1="42" x2="320" y2="122" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<path d="M 244 104 Q 282 96 315 92" fill="none" stroke="#dc2626" stroke-width="2.6"/>' +
            '<circle cx="320" cy="92" r="4.8" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>' +
            '<path d="M 325 60 Q 362 56 394 46" fill="none" stroke="#dc2626" stroke-width="2.6"/>' +
            '<circle cx="320" cy="60" r="4.8" fill="#dc2626"/>' +
            '<text x="320" y="131" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">c</text>' +
            '<text x="320" y="148" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="800">LHL ≠ RHL (Break!)</text>' +
            '<rect x="432" y="12" width="194" height="146" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="529" y="30" text-anchor="middle" fill="#92400e" font-size="10.6" font-weight="800">⚠ Continuous, NOT Diff.</text>' +
            '<line x1="448" y1="114" x2="610" y2="114" stroke="#475569" stroke-width="1.4"/>' +
            '<line x1="529" y1="42" x2="529" y2="120" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<polyline points="468,54 529,114 590,54" fill="none" stroke="#d97706" stroke-width="2.8" stroke-linejoin="miter"/>' +
            '<circle cx="529" cy="114" r="4.5" fill="#dc2626"/>' +
            '<text x="484" y="92" fill="#92400e" font-size="9" font-weight="800">LHD=−1</text>' +
            '<text x="546" y="92" fill="#92400e" font-size="9" font-weight="800">RHD=+1</text>' +
            '<text x="529" y="131" text-anchor="middle" fill="#0f172a" font-size="9.3" font-weight="800">y = |x| at x = 0</text>' +
            '<text x="529" y="148" text-anchor="middle" fill="#92400e" font-size="9.4" font-weight="800">LHD ≠ RHD (Corner!)</text>' +
            '<rect x="14" y="165" width="612" height="20" rx="6" fill="#eff6ff"/>' +
            '<text x="320" y="179" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">Golden Rule: Differentiable ⇒ Continuous (ALWAYS)   ·   Converse is FALSE (e.g. |x| at x = 0)</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 202" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Curve of f(x) = x cubed minus 3x showing increasing interval, local maximum at x=-1, decreasing interval, inflection at x=0, local minimum at x=1, and increasing again">' +
            '<rect x="0" y="0" width="640" height="202" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<text x="320" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">First &amp; Second Derivative Visual: f(x) = x³ − 3x  ⇒  f′(x) = 3(x − 1)(x + 1)</text>' +
            '<line x1="76" y1="86" x2="564" y2="86" stroke="#64748b" stroke-width="1.3"/><text x="570" y="90" fill="#475569" font-size="9.5" font-weight="800">x</text>' +
            '<line x1="320" y1="28" x2="320" y2="144" stroke="#64748b" stroke-width="1.3"/>' +
            '<line x1="225" y1="42" x2="225" y2="152" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="415" y1="130" x2="415" y2="152" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<polyline points="135,120 152,92 168,70 184,54 197,49 211,43 225,42 244,44 273,56 296,70 320,86 344,102 368,116 396,128 415,130 429,129 444,124 458,118 472,102 488,80 505,52" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<line x1="186" y1="42" x2="264" y2="42" stroke="#16a34a" stroke-width="2.2"/>' +
            '<circle cx="225" cy="42" r="5.5" fill="#16a34a"/>' +
            '<text x="225" y="34" text-anchor="middle" fill="#065f46" font-size="9.6" font-weight="800">Local MAX (−1, 2) · f″&lt;0</text>' +
            '<circle cx="320" cy="86" r="4.5" fill="#d97706"/>' +
            '<text x="330" y="81" fill="#92400e" font-size="9" font-weight="800">Inflection (0, 0)</text>' +
            '<line x1="376" y1="130" x2="454" y2="130" stroke="#dc2626" stroke-width="2.2"/>' +
            '<circle cx="415" cy="130" r="5.5" fill="#dc2626"/>' +
            '<text x="415" y="145" text-anchor="middle" fill="#991b1b" font-size="9.6" font-weight="800">Local MIN (1, −2) · f″&gt;0</text>' +
            '<text x="130" y="72" text-anchor="middle" fill="#065f46" font-size="9.6" font-weight="800">↗ Increasing</text>' +
            '<text x="284" y="106" text-anchor="middle" fill="#991b1b" font-size="9.4" font-weight="800">↘ Decr.</text>' +
            '<text x="515" y="72" text-anchor="middle" fill="#065f46" font-size="9.6" font-weight="800">↗ Increasing</text>' +
            '<rect x="76" y="156" width="149" height="26" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.3"/>' +
            '<text x="150" y="173" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">f′(x) &gt; 0   (+)</text>' +
            '<rect x="225" y="156" width="190" height="26" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>' +
            '<text x="320" y="173" text-anchor="middle" fill="#991b1b" font-size="10.2" font-weight="800">f′(x) &lt; 0   (−)</text>' +
            '<rect x="415" y="156" width="149" height="26" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.3"/>' +
            '<text x="489" y="173" text-anchor="middle" fill="#065f46" font-size="10.2" font-weight="800">f′(x) &gt; 0   (+)</text>' +
            '<text x="225" y="195" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">x = −1 (+ → −)</text>' +
            '<text x="415" y="195" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">x = +1 (− → +)</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Kings rule reflection symmetry, even vs odd definite integrals, and ILATE priority bar">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="14" y="12" width="296" height="134" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="162" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">King’s Rule: ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx</text>' +
            '<line x1="42" y1="118" x2="282" y2="118" stroke="#475569" stroke-width="1.5"/>' +
            '<line x1="162" y1="40" x2="162" y2="122" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3"/>' +
            '<path d="M 62 118 L 62 96 Q 108 38 162 66 Q 214 92 262 74 L 262 118 Z" fill="#2563eb" fill-opacity="0.18"/>' +
            '<path d="M 62 96 Q 108 38 162 66 Q 214 92 262 74" fill="none" stroke="#2563eb" stroke-width="2.5"/>' +
            '<path d="M 62 74 Q 110 92 162 66 Q 216 38 262 96" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5,3"/>' +
            '<text x="62" y="131" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">0</text>' +
            '<text x="162" y="131" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">a/2</text>' +
            '<text x="262" y="131" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">a</text>' +
            '<text x="108" y="47" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="800">f(x)</text>' +
            '<text x="216" y="47" text-anchor="middle" fill="#92400e" font-size="9" font-weight="800">f(a−x)</text>' +
            '<text x="162" y="141" text-anchor="middle" fill="#0f172a" font-size="8.9" font-weight="700">Mirror across x = a/2 → identical area!</text>' +
            '<rect x="326" y="12" width="144" height="134" rx="12" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>' +
            '<text x="398" y="30" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800">EVEN: f(−x)=f(x)</text>' +
            '<line x1="342" y1="108" x2="454" y2="108" stroke="#475569" stroke-width="1.3"/>' +
            '<line x1="398" y1="42" x2="398" y2="112" stroke="#475569" stroke-width="1.2"/>' +
            '<path d="M 358 108 L 358 56 Q 398 108 438 56 L 438 108 Z" fill="#16a34a" fill-opacity="0.22"/>' +
            '<path d="M 358 56 Q 398 108 438 56" fill="none" stroke="#16a34a" stroke-width="2.4"/>' +
            '<text x="378" y="97" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">+A</text>' +
            '<text x="418" y="97" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">+A</text>' +
            '<text x="398" y="126" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">∫₋ₐᵃ = 2∫₀ᵃ f(x)dx</text>' +
            '<text x="398" y="139" text-anchor="middle" fill="#065f46" font-size="8.8" font-weight="700">(e.g. x², cos x)</text>' +
            '<rect x="482" y="12" width="144" height="134" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
            '<text x="554" y="30" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">ODD: f(−x)=−f(x)</text>' +
            '<line x1="498" y1="78" x2="610" y2="78" stroke="#475569" stroke-width="1.3"/>' +
            '<line x1="554" y1="40" x2="554" y2="114" stroke="#475569" stroke-width="1.2"/>' +
            '<path d="M 516 78 L 516 106 Q 536 104 554 78 Z" fill="#dc2626" fill-opacity="0.22"/>' +
            '<path d="M 554 78 Q 572 52 592 50 L 592 78 Z" fill="#16a34a" fill-opacity="0.22"/>' +
            '<path d="M 516 106 Q 536 104 554 78 Q 572 52 592 50" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
            '<text x="534" y="96" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="800">−A</text>' +
            '<text x="574" y="68" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">+A</text>' +
            '<text x="554" y="126" text-anchor="middle" fill="#991b1b" font-size="10.2" font-weight="800">∫₋ₐᵃ f(x)dx = 0!</text>' +
            '<text x="554" y="139" text-anchor="middle" fill="#991b1b" font-size="8.8" font-weight="700">(e.g. x³, sin x)</text>' +
            '<rect x="14" y="155" width="612" height="32" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>' +
            '<text x="88" y="175" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">ILATE (pick u):</text>' +
            '<rect x="148" y="160" width="84" height="22" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><text x="190" y="175" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">I · Inverse</text>' +
            '<text x="239" y="175" text-anchor="middle" fill="#d97706" font-size="11" font-weight="800">→</text>' +
            '<rect x="246" y="160" width="76" height="22" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><text x="284" y="175" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">L · Log</text>' +
            '<text x="329" y="175" text-anchor="middle" fill="#d97706" font-size="11" font-weight="800">→</text>' +
            '<rect x="336" y="160" width="84" height="22" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><text x="378" y="175" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">A · Algebra</text>' +
            '<text x="427" y="175" text-anchor="middle" fill="#d97706" font-size="11" font-weight="800">→</text>' +
            '<rect x="434" y="160" width="78" height="22" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><text x="473" y="175" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">T · Trig</text>' +
            '<text x="519" y="175" text-anchor="middle" fill="#d97706" font-size="11" font-weight="800">→</text>' +
            '<rect x="526" y="160" width="88" height="22" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.2"/><text x="570" y="175" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">E · Exp (eˣ)</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="First-order differential equation classification flowchart: Variable Separable, Homogeneous, and Linear DE">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="195" y="12" width="250" height="30" rx="15" fill="#0f172a"/>' +
            '<text x="320" y="31" text-anchor="middle" fill="#fef3c7" font-size="11.5" font-weight="800">1st-Order Differential Equation Classifier</text>' +
            '<line x1="320" y1="42" x2="112" y2="59" stroke="#2563eb" stroke-width="1.8"/><polygon points="108,60 116,55 117,63" fill="#2563eb"/>' +
            '<line x1="320" y1="42" x2="320" y2="57" stroke="#d97706" stroke-width="1.8"/><polygon points="320,61 315,53 325,53" fill="#d97706"/>' +
            '<line x1="320" y1="42" x2="528" y2="59" stroke="#16a34a" stroke-width="1.8"/><polygon points="532,60 523,63 524,55" fill="#16a34a"/>' +
            '<rect x="16" y="61" width="188" height="44" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="110" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10.8" font-weight="800">1. Variable Separable?</text>' +
            '<text x="110" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">dy/dx = f(x) · g(y)</text>' +
            '<line x1="110" y1="105" x2="110" y2="118" stroke="#2563eb" stroke-width="2"/><polygon points="110,122 105,114 115,114" fill="#2563eb"/>' +
            '<rect x="16" y="122" width="188" height="40" rx="9" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>' +
            '<text x="110" y="139" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">Separate &amp; Integrate:</text>' +
            '<text x="110" y="154" text-anchor="middle" fill="#1e3a8a" font-size="9.8" font-weight="800">∫ dy/g(y) = ∫ f(x) dx + C</text>' +
            '<line x1="204" y1="83" x2="222" y2="83" stroke="#64748b" stroke-width="1.8"/><polygon points="226,83 219,79 219,87" fill="#64748b"/>' +
            '<rect x="226" y="61" width="188" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
            '<text x="320" y="79" text-anchor="middle" fill="#92400e" font-size="10.8" font-weight="800">2. Homogeneous DE?</text>' +
            '<text x="320" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">dy/dx = F(y / x)</text>' +
            '<line x1="320" y1="105" x2="320" y2="118" stroke="#d97706" stroke-width="2"/><polygon points="320,122 315,114 325,114" fill="#d97706"/>' +
            '<rect x="226" y="122" width="188" height="40" rx="9" fill="#ffffff" stroke="#d97706" stroke-width="1.4"/>' +
            '<text x="320" y="139" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">Put y = vx  (then separate)</text>' +
            '<text x="320" y="154" text-anchor="middle" fill="#92400e" font-size="9.8" font-weight="800">dy/dx = v + x(dv/dx)</text>' +
            '<line x1="414" y1="83" x2="432" y2="83" stroke="#64748b" stroke-width="1.8"/><polygon points="436,83 429,79 429,87" fill="#64748b"/>' +
            '<rect x="436" y="61" width="188" height="44" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>' +
            '<text x="530" y="79" text-anchor="middle" fill="#065f46" font-size="10.8" font-weight="800">3. Linear DE?</text>' +
            '<text x="530" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">dy/dx + P(x)y = Q(x)</text>' +
            '<line x1="530" y1="105" x2="530" y2="118" stroke="#16a34a" stroke-width="2"/><polygon points="530,122 525,114 535,114" fill="#16a34a"/>' +
            '<rect x="436" y="122" width="188" height="40" rx="9" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>' +
            '<text x="530" y="139" text-anchor="middle" fill="#065f46" font-size="9.8" font-weight="800">IF = e^(∫P dx)</text>' +
            '<text x="530" y="154" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">y·IF = ∫(Q·IF)dx + C</text>' +
            '<rect x="16" y="170" width="608" height="20" rx="6" fill="#eff6ff"/>' +
            '<text x="320" y="184" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Order = highest derivative  ·  Degree = its power (only if polynomial in derivatives!)  ·  nᵗʰ order ⇒ n constants</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 198" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="Vector dot product projection diagram vs cross product right-hand normal rule">' +
            '<rect x="0" y="0" width="640" height="198" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="296" height="150" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="164" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Dot Product: Scalar Projection</text>' +
            '<line x1="56" y1="118" x2="270" y2="118" stroke="#0f172a" stroke-width="2.6"/><polygon points="276,118 267,113 267,123" fill="#0f172a"/>' +
            '<text x="278" y="114" fill="#0f172a" font-size="11" font-weight="800">b⃗</text>' +
            '<line x1="56" y1="118" x2="188" y2="118" stroke="#16a34a" stroke-width="5.5" stroke-linecap="round"/>' +
            '<line x1="56" y1="118" x2="184" y2="52" stroke="#2563eb" stroke-width="2.8"/><polygon points="190,49 180,49 185,57" fill="#2563eb"/>' +
            '<text x="112" y="75" fill="#1e3a8a" font-size="11.5" font-weight="800">a⃗</text>' +
            '<line x1="190" y1="49" x2="190" y2="118" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>' +
            '<rect x="182" y="110" width="8" height="8" fill="none" stroke="#475569" stroke-width="1.3"/>' +
            '<path d="M 96 118 A 40 40 0 0 0 91 100" fill="none" stroke="#d97706" stroke-width="2"/>' +
            '<text x="103" y="109" fill="#92400e" font-size="10.2" font-weight="800">θ</text>' +
            '<text x="123" y="135" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">Proj of a⃗ on b⃗ = (a⃗·b⃗)/|b⃗|</text>' +
            '<text x="164" y="152" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">a⃗ · b⃗ = |a⃗||b⃗| cos θ   ·   ⊥ ⇔ a⃗ · b⃗ = 0</text>' +
            '<rect x="328" y="12" width="296" height="150" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="476" y="30" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Cross Product: Right-Hand Normal</text>' +
            '<polygon points="414,122 544,122 586,92 456,92" fill="#fde68a" fill-opacity="0.7" stroke="#d97706" stroke-width="1.5"/>' +
            '<line x1="414" y1="122" x2="538" y2="122" stroke="#2563eb" stroke-width="2.6"/><polygon points="544,122 535,117 535,127" fill="#2563eb"/>' +
            '<text x="480" y="136" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">a⃗</text>' +
            '<line x1="414" y1="122" x2="451" y2="95" stroke="#16a34a" stroke-width="2.6"/><polygon points="456,92 446,93 452,100" fill="#16a34a"/>' +
            '<text x="424" y="102" fill="#065f46" font-size="11" font-weight="800">b⃗</text>' +
            '<line x1="414" y1="122" x2="414" y2="48" stroke="#dc2626" stroke-width="3"/><polygon points="414,42 409,51 419,51" fill="#dc2626"/>' +
            '<text x="424" y="54" fill="#991b1b" font-size="10.8" font-weight="800">a⃗ × b⃗ (n̂)</text>' +
            '<rect x="414" y="114" width="8" height="8" fill="none" stroke="#dc2626" stroke-width="1.3"/>' +
            '<path d="M 456 122 A 42 42 0 0 0 444 102" fill="none" stroke="#0f172a" stroke-width="1.5"/>' +
            '<text x="459" y="112" fill="#0f172a" font-size="9.5" font-weight="800">θ</text>' +
            '<text x="512" y="110" text-anchor="middle" fill="#92400e" font-size="9.2" font-weight="800">Area = |a⃗×b⃗|</text>' +
            '<text x="476" y="152" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">a⃗ × b⃗ = |a⃗||b⃗| sin θ n̂   ·   ∥ ⇔ a⃗ × b⃗ = 0⃗</text>' +
            '<rect x="16" y="170" width="608" height="20" rx="6" fill="#ecfdf5"/>' +
            '<text x="320" y="184" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">Cyclic Cross: î×ĵ = k̂  ·  ĵ×k̂ = î  ·  k̂×î = ĵ  (reverse gives −)   |   Dot: î·î = ĵ·ĵ = k̂·k̂ = 1, mixed = 0</text>' +
          '</svg></div>' +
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
          '<div class="sr-svg-box"><svg viewBox="0 0 640 192" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" font-family="system-ui,-apple-system,sans-serif" role="img" aria-label="3D skew lines shortest distance diagram with unique common perpendicular segment PQ">' +
            '<rect x="0" y="0" width="640" height="192" rx="14" fill="#ffffff" stroke="#dbe4f0" stroke-width="1.5"/>' +
            '<rect x="16" y="12" width="356" height="168" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<text x="194" y="30" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Skew Lines in 3D (Non-Parallel, Non-Intersecting)</text>' +
            '<line x1="68" y1="142" x2="342" y2="92" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/><polygon points="348,91 339,88 340,97" fill="#16a34a"/>' +
            '<text x="308" y="84" fill="#065f46" font-size="9.8" font-weight="800">L₂: r⃗ = a⃗₂ + μb⃗₂</text>' +
            '<line x1="56" y1="74" x2="314" y2="56" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><polygon points="320,56 311,51 312,61" fill="#2563eb"/>' +
            '<text x="278" y="47" fill="#1e3a8a" font-size="9.8" font-weight="800">L₁: r⃗ = a⃗₁ + λb⃗₁</text>' +
            '<circle cx="96" cy="71" r="4.5" fill="#2563eb"/><text x="90" y="61" text-anchor="middle" fill="#1e3a8a" font-size="9.4" font-weight="800">A₁(a⃗₁)</text>' +
            '<circle cx="288" cy="102" r="4.5" fill="#16a34a"/><text x="306" y="116" text-anchor="middle" fill="#065f46" font-size="9.4" font-weight="800">A₂(a⃗₂)</text>' +
            '<line x1="96" y1="71" x2="288" y2="102" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,3"/>' +
            '<text x="242" y="84" fill="#475569" font-size="9.2" font-weight="800">a⃗₂ − a⃗₁</text>' +
            '<line x1="168" y1="66" x2="168" y2="124" stroke="#dc2626" stroke-width="3.2"/>' +
            '<rect x="168" y="66" width="8" height="8" fill="none" stroke="#dc2626" stroke-width="1.3"/>' +
            '<rect x="168" y="116" width="8" height="8" fill="none" stroke="#dc2626" stroke-width="1.3"/>' +
            '<circle cx="168" cy="66" r="4.5" fill="#dc2626"/><text x="168" y="55" text-anchor="middle" fill="#991b1b" font-size="9.4" font-weight="800">P</text>' +
            '<circle cx="168" cy="124" r="4.5" fill="#dc2626"/><text x="168" y="140" text-anchor="middle" fill="#991b1b" font-size="9.4" font-weight="800">Q</text>' +
            '<rect x="86" y="90" width="76" height="19" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>' +
            '<text x="124" y="103" text-anchor="middle" fill="#991b1b" font-size="9.2" font-weight="800">SD (⊥ both)</text>' +
            '<text x="194" y="168" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="700">Normal direction to both lines = b⃗₁ × b⃗₂</text>' +
            '<rect x="388" y="12" width="236" height="168" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
            '<text x="506" y="31" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Shortest Distance Formulas</text>' +
            '<rect x="402" y="44" width="208" height="44" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>' +
            '<text x="506" y="61" text-anchor="middle" fill="#991b1b" font-size="9.8" font-weight="800">Skew Lines (b⃗₁ ∦ b⃗₂)</text>' +
            '<text x="506" y="79" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">|(a⃗₂ − a⃗₁) · (b⃗₁ × b⃗₂)| / |b⃗₁ × b⃗₂|</text>' +
            '<rect x="402" y="96" width="208" height="40" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/>' +
            '<text x="506" y="112" text-anchor="middle" fill="#065f46" font-size="9.8" font-weight="800">Parallel Lines (same b⃗)</text>' +
            '<text x="506" y="128" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">|b⃗ × (a⃗₂ − a⃗₁)| / |b⃗|</text>' +
            '<rect x="402" y="144" width="208" height="24" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.2"/>' +
            '<text x="506" y="160" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">Coplanar / Intersect ⇔ SD = 0</text>' +
          '</svg></div>' +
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
