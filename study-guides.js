/* DP MATH WORLD — Protected Visual Study Guide Reader (study-guides.js)
 * Read-only, infographic-rich chapter textbook guides (NO download/copy/print).
 * Flagship complete zero-to-hero guide: Class 10 CBSE — Chapter 1: Real Numbers.
 * Designed so even a student with zero prior knowledge understands every concept
 * (Factors, Prime/Composite, HCF, LCM, Decimals, Irrationals, √2 Proof) before
 * taking the quiz. Non-blocking: students who already revised can start directly.
 */
(function () {
  'use strict';

  var fontScale = 100;
  var currentChapter = null;

  var GUIDES = [
    {
      match: /real\s*number/i,
      grade: 10,
      badge: 'CBSE CLASS 10 · CHAPTER 1 · 6 MARKS',
      title: 'Real Numbers — Complete Visual Guide',
      subtitle: 'Learn from zero! Step-by-step concepts, visual diagrams, solved examples & exam traps.',
      readTime: '8–10 min visual read',
      topics: ['Number Types', 'Prime & Factor Trees', 'HCF', 'LCM', 'HCF × LCM Formula', 'Decimals', '√2 Proof'],
      html: function () {
        return '' +
        /* ---- SECTION 1: NUMBER FAMILY TREE ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">1</span><div><h4>What are Real Numbers? (Number Family)</h4><p>Every number you can place on a number line — positive, negative, zero, fractions, or roots — is a <strong>Real Number (ℝ)</strong>.</p></div></div>' +
          '<div class="sr-svg-box">' +
            '<svg viewBox="0 0 680 250" width="100%" role="img" aria-label="Real Number Classification Tree">' +
              '<rect x="235" y="10" width="210" height="44" rx="12" fill="#0f234c" stroke="#f59e0b" stroke-width="2.5"/>' +
              '<text x="340" y="37" text-anchor="middle" fill="#fde68a" font-size="16" font-weight="800">REAL NUMBERS (ℝ)</text>' +
              '<line x1="290" y1="54" x2="195" y2="88" stroke="#64748b" stroke-width="2.2"/>' +
              '<line x1="390" y1="54" x2="505" y2="88" stroke="#64748b" stroke-width="2.2"/>' +
              '<rect x="55" y="88" width="280" height="46" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
              '<text x="195" y="109" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">Rational Numbers (ℚ)</text>' +
              '<text x="195" y="126" text-anchor="middle" fill="#1e40af" font-size="11.5">p/q form (q ≠ 0) · e.g. 3, −5, 2/3, 0.25</text>' +
              '<rect x="375" y="88" width="265" height="46" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
              '<text x="507" y="109" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="800">Irrational Numbers</text>' +
              '<text x="507" y="126" text-anchor="middle" fill="#b91c1c" font-size="11.5">Never stop, never repeat · √2, √3, π</text>' +
              '<line x1="195" y1="134" x2="195" y2="162" stroke="#2563eb" stroke-width="2"/>' +
              '<rect x="20" y="162" width="110" height="72" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
              '<text x="75" y="185" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">Natural (ℕ)</text>' +
              '<text x="75" y="204" text-anchor="middle" fill="#15803d" font-size="11.5">1, 2, 3, 4…</text>' +
              '<text x="75" y="221" text-anchor="middle" fill="#475569" font-size="10">Counting numbers</text>' +
              '<rect x="140" y="162" width="110" height="72" rx="11" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.8"/>' +
              '<text x="195" y="185" text-anchor="middle" fill="#854d0e" font-size="12.5" font-weight="800">Whole (𝕎)</text>' +
              '<text x="195" y="204" text-anchor="middle" fill="#a16207" font-size="11.5">0, 1, 2, 3…</text>' +
              '<text x="195" y="221" text-anchor="middle" fill="#475569" font-size="10">0 + Natural</text>' +
              '<rect x="260" y="162" width="120" height="72" rx="11" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>' +
              '<text x="320" y="185" text-anchor="middle" fill="#3730a3" font-size="12.5" font-weight="800">Integers (ℤ)</text>' +
              '<text x="320" y="204" text-anchor="middle" fill="#4338ca" font-size="11.5">…−2, −1, 0, 1, 2…</text>' +
              '<text x="320" y="221" text-anchor="middle" fill="#475569" font-size="10">Negative + Whole</text>' +
              '<rect x="405" y="162" width="235" height="72" rx="11" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/>' +
              '<text x="522" y="186" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Quick Memory Rule</text>' +
              '<text x="522" y="205" text-anchor="middle" fill="#334155" font-size="11.5">Every integer is rational (5 = 5/1).</text>' +
              '<text x="522" y="222" text-anchor="middle" fill="#334155" font-size="11.5">No number is both rational &amp; irrational!</text>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        /* ---- SECTION 2: PRIME NUMBERS & FACTOR TREES ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Prime Numbers &amp; Prime Factorisation (Factor Trees)</h4><p>A <strong>factor</strong> divides a number completely with remainder 0. Breaking any number down into <em>prime</em> factors is the master key for HCF and LCM!</p></div></div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>⭐ Prime Number</h5><p>Has <strong>EXACTLY 2 factors</strong>: 1 and itself.<br><em>Examples:</em> <strong>2, 3, 5, 7, 11, 13, 17, 19, 23…</strong><br>🎯 <strong>2</strong> is the ONLY even prime!</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>🧱 Composite Number</h5><p>Has <strong>MORE than 2 factors</strong>.<br><em>Examples:</em> <strong>4, 6, 8, 9, 10, 12, 15…</strong><br>⚠️ <strong>1</strong> is <u>neither</u> prime nor composite!</p></div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>📜 Fundamental Theorem of Arithmetic:</strong> Every composite number can be written as a product of prime numbers in <strong>only ONE unique way</strong> (if we ignore order). Example: <strong>12 = 2 × 2 × 3 = 2² × 3</strong> always!</div>' +
          '<div class="sr-svg-box">' +
            '<svg viewBox="0 0 680 190" width="100%" role="img" aria-label="Prime Factor Trees for 36 and 140">' +
              /* Tree 1: 36 */
              '<text x="160" y="20" text-anchor="middle" fill="#0f234c" font-size="13" font-weight="800">Factor Tree of 36</text>' +
              '<circle cx="160" cy="48" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="160" y="53" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">36</text>' +
              '<line x1="145" y1="64" x2="105" y2="96" stroke="#475569" stroke-width="2"/>' +
              '<line x1="175" y1="64" x2="215" y2="96" stroke="#475569" stroke-width="2"/>' +
              '<circle cx="105" cy="108" r="18" fill="#16a34a" stroke="#14532d" stroke-width="2"/><text x="105" y="113" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">2</text>' +
              '<circle cx="215" cy="108" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="215" y="113" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">18</text>' +
              '<line x1="202" y1="122" x2="170" y2="148" stroke="#475569" stroke-width="2"/>' +
              '<line x1="228" y1="122" x2="258" y2="148" stroke="#475569" stroke-width="2"/>' +
              '<circle cx="170" cy="158" r="16" fill="#16a34a" stroke="#14532d" stroke-width="2"/><text x="170" y="163" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">2</text>' +
              '<circle cx="258" cy="158" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="258" y="163" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">9</text>' +
              '<text x="305" y="163" fill="#475569" font-size="12" font-weight="700">(= 3×3)</text>' +
              '<text x="160" y="185" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">36 = 2 × 2 × 3 × 3 = 2² × 3²</text>' +
              /* Divider */
              '<line x1="355" y1="20" x2="355" y2="180" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>' +
              /* Tree 2: 140 */
              '<text x="515" y="20" text-anchor="middle" fill="#0f234c" font-size="13" font-weight="800">Factor Tree of 140</text>' +
              '<circle cx="515" cy="48" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><text x="515" y="53" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">140</text>' +
              '<line x1="500" y1="64" x2="460" y2="96" stroke="#475569" stroke-width="2"/>' +
              '<line x1="530" y1="64" x2="570" y2="96" stroke="#475569" stroke-width="2"/>' +
              '<circle cx="460" cy="108" r="18" fill="#16a34a" stroke="#14532d" stroke-width="2"/><text x="460" y="113" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">2</text>' +
              '<circle cx="570" cy="108" r="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="570" y="113" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">70</text>' +
              '<line x1="557" y1="122" x2="520" y2="148" stroke="#475569" stroke-width="2"/>' +
              '<line x1="583" y1="122" x2="620" y2="148" stroke="#475569" stroke-width="2"/>' +
              '<circle cx="520" cy="158" r="16" fill="#16a34a" stroke="#14532d" stroke-width="2"/><text x="520" y="163" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">2</text>' +
              '<circle cx="620" cy="158" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="620" y="163" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">35</text>' +
              '<text x="641" y="163" fill="#475569" font-size="10.5" font-weight="700">5×7</text>' +
              '<text x="515" y="185" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">140 = 2² × 5 × 7 (Green = Prime)</text>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        /* ---- SECTION 3: WHAT IS HCF? ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">3</span><div><h4>What is HCF? (Highest Common Factor)</h4><p>Also called <strong>GCD (Greatest Common Divisor)</strong> — it is the <strong>LARGEST number</strong> that divides two or more numbers evenly (remainder = 0).</p></div></div>' +
          '<div class="sr-explain-box">' +
            '<p><strong>Easy Real-Life Meaning:</strong> You have a <strong>12 m</strong> blue ribbon and an <strong>18 m</strong> red ribbon. You want to cut BOTH into equal pieces of the <em>longest possible length</em> with zero waste.</p>' +
            '<ul>' +
              '<li>Factors of 12: <strong>1, 2, 3, 4, 6, 12</strong></li>' +
              '<li>Factors of 18: <strong>1, 2, 3, 6, 9, 18</strong></li>' +
              '<li>Common factors: <strong>1, 2, 3, 6</strong> → Highest one = <strong>6 m!</strong> So <strong>HCF(12, 18) = 6</strong>.</li>' +
            '</ul>' +
            '<p class="sr-rule">⚡ <strong>Prime Factor Shortcut Rule for HCF:</strong> Pick ONLY the <u>common</u> prime factors, each with its <strong>SMALLEST power</strong>.<br>12 = 2² × 3¹ &nbsp;|&nbsp; 18 = 2¹ × 3² &nbsp;⇒&nbsp; HCF = 2¹ × 3¹ = <strong>6</strong>.</p>' +
          '</div>' +
        '</section>' +

        /* ---- SECTION 4: WHAT IS LCM? + VENN DIAGRAM ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">4</span><div><h4>What is LCM? (Lowest Common Multiple)</h4><p>The <strong>SMALLEST positive number</strong> that is a multiple of (divisible by) BOTH numbers.</p></div></div>' +
          '<div class="sr-explain-box">' +
            '<p><strong>Easy Real-Life Meaning:</strong> One bell rings every <strong>12 minutes</strong> and another rings every <strong>18 minutes</strong>. If they ring together at 8:00 AM, when do they ring together next?</p>' +
            '<ul>' +
              '<li>Multiples of 12: <strong>12, 24, 36, 48, 60…</strong></li>' +
              '<li>Multiples of 18: <strong>18, 36, 54, 72…</strong></li>' +
              '<li>First (lowest) common multiple = <strong>36 minutes!</strong> So <strong>LCM(12, 18) = 36</strong> (they ring together at 8:36 AM!).</li>' +
            '</ul>' +
            '<p class="sr-rule">⚡ <strong>Prime Factor Shortcut Rule for LCM:</strong> Take <u>ALL</u> prime factors that appear in either number, each with its <strong>HIGHEST power</strong>.<br>12 = 2² × 3¹ &nbsp;|&nbsp; 18 = 2¹ × 3² &nbsp;⇒&nbsp; LCM = 2² × 3² = 4 × 9 = <strong>36</strong>.</p>' +
          '</div>' +
          /* Venn Overlap Visual */
          '<div class="sr-svg-box">' +
            '<svg viewBox="0 0 680 185" width="100%" role="img" aria-label="Venn Diagram comparing HCF and LCM of 12 and 18">' +
              '<text x="340" y="20" text-anchor="middle" fill="#0f234c" font-size="13.5" font-weight="800">Visual Memory Trick: Prime Factor Venn Diagram (12 &amp; 18)</text>' +
              '<circle cx="275" cy="100" r="68" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2.5"/>' +
              '<circle cx="405" cy="100" r="68" fill="rgba(234,88,12,0.15)" stroke="#ea580c" stroke-width="2.5"/>' +
              '<text x="235" y="64" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">12 = 2×2×3</text>' +
              '<text x="445" y="64" text-anchor="middle" fill="#9a3412" font-size="12.5" font-weight="800">18 = 2×3×3</text>' +
              '<circle cx="242" cy="108" r="18" fill="#2563eb"/><text x="242" y="114" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">2</text>' +
              '<circle cx="340" cy="88" r="18" fill="#16a34a"/><text x="340" y="94" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">2</text>' +
              '<circle cx="340" cy="128" r="18" fill="#16a34a"/><text x="340" y="134" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">3</text>' +
              '<circle cx="438" cy="108" r="18" fill="#ea580c"/><text x="438" y="114" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">3</text>' +
              '<text x="115" y="102" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">MIDDLE (GREEN)</text>' +
              '<text x="115" y="120" text-anchor="middle" fill="#15803d" font-size="13" font-weight="800">HCF = 2 × 3 = 6</text>' +
              '<text x="568" y="102" text-anchor="middle" fill="#7c2d12" font-size="12" font-weight="800">ALL CIRCLES</text>' +
              '<text x="568" y="120" text-anchor="middle" fill="#c2410c" font-size="13" font-weight="800">LCM = 2×2×3×3 = 36</text>' +
              '<text x="340" y="178" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="700">Notice: HCF divides LCM evenly (36 ÷ 6 = 6) · And HCF ≤ Numbers ≤ LCM!</text>' +
            '</svg>' +
          '</div>' +
          '<table class="sr-table">' +
            '<thead><tr><th>Feature</th><th>HCF (Highest Common Factor)</th><th>LCM (Lowest Common Multiple)</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>Key Word in Questions</strong></td><td>Maximum, largest, greatest, equal length pieces</td><td>Minimum, least, bells ringing / runners meeting again</td></tr>' +
              '<tr><td><strong>Prime Power Rule</strong></td><td><strong>Common primes</strong> with <strong>SMALLEST power</strong></td><td><strong>ALL primes</strong> with <strong>HIGHEST power</strong></td></tr>' +
              '<tr><td><strong>Size vs Numbers</strong></td><td>Always ≤ the smallest number</td><td>Always ≥ the largest number</td></tr>' +
              '<tr><td><strong>If Co-prime (e.g. 8, 9)</strong></td><td>HCF = <strong>1</strong></td><td>LCM = <strong>8 × 9 = 72</strong> (product!)</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</section>' +

        /* ---- SECTION 5: GOLDEN FORMULA ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">5</span><div><h4>The Golden Formula Connecting HCF &amp; LCM</h4><p>For ANY <strong>two</strong> positive integers <em>a</em> and <em>b</em>:</p></div></div>' +
          '<div class="sr-formula-banner">HCF(a, b) × LCM(a, b) = a × b</div>' +
          '<div class="sr-solved">' +
            '<h5>✅ Solved Board Example (NCERT Classic!)</h5>' +
            '<p><strong>Problem:</strong> Given that HCF(306, 657) = 9, find LCM(306, 657).</p>' +
            '<ol>' +
              '<li>Write formula: <strong>LCM = (a × b) ÷ HCF</strong></li>' +
              '<li>Substitute values: <strong>LCM = (306 × 657) ÷ 9</strong></li>' +
              '<li>Simplify first! <strong>306 ÷ 9 = 34</strong> (saves time!)</li>' +
              '<li>Multiply: <strong>34 × 657 = 22,338</strong> ✅</li>' +
            '</ol>' +
          '</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Common Board Trap:</strong> <code>HCF × LCM = a × b</code> works <strong>ONLY for TWO numbers!</strong> For three numbers (a, b, c), it is generally <strong>NOT equal</strong> to a × b × c. Always use prime factorisation for 3 numbers.</div>' +
        '</section>' +

        /* ---- SECTION 6: DECIMALS FLOWCHART ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">6</span><div><h4>Terminating vs Non-Terminating Repeating Decimals</h4><p>How to tell if a fraction <strong>p/q</strong> stops after a few digits — <em>WITHOUT dividing!</em></p></div></div>' +
          '<div class="sr-svg-box">' +
            '<svg viewBox="0 0 680 145" width="100%" role="img" aria-label="Decision flowchart for terminating and repeating decimals">' +
              '<rect x="10" y="42" width="138" height="60" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>' +
              '<text x="79" y="68" text-anchor="middle" fill="#312e81" font-size="12" font-weight="800">Step 1: Simplify</text>' +
              '<text x="79" y="86" text-anchor="middle" fill="#3730a3" font-size="11">Cancel common factors</text>' +
              '<line x1="148" y1="72" x2="176" y2="72" stroke="#475569" stroke-width="2.2"/><polygon points="176,66 186,72 176,78" fill="#475569"/>' +
              '<rect x="188" y="42" width="150" height="60" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
              '<text x="263" y="68" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">Step 2: Factor q</text>' +
              '<text x="263" y="86" text-anchor="middle" fill="#b45309" font-size="11">Only 2ᵐ × 5ⁿ factors?</text>' +
              '<line x1="338" y1="58" x2="395" y2="35" stroke="#16a34a" stroke-width="2.2"/><text x="362" y="38" fill="#15803d" font-size="11" font-weight="800">YES</text>' +
              '<line x1="338" y1="86" x2="395" y2="110" stroke="#dc2626" stroke-width="2.2"/><text x="362" y="112" fill="#b91c1c" font-size="11" font-weight="800">NO</text>' +
              '<rect x="398" y="10" width="270" height="52" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
              '<text x="533" y="32" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">✅ TERMINATING DECIMAL</text>' +
              '<text x="533" y="49" text-anchor="middle" fill="#15803d" font-size="11">Ends in max(m, n) places · e.g. 13/8 (8=2³) = 1.625</text>' +
              '<rect x="398" y="82" width="270" height="52" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
              '<text x="533" y="104" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">🔁 REPEATING DECIMAL</text>' +
              '<text x="533" y="121" text-anchor="middle" fill="#b91c1c" font-size="11">Has 3, 7, 11… in q · e.g. 1/3 = 0.333…</text>' +
            '</svg>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>💡 Sneaky Exam Trick:</strong> What about <strong>6/15</strong>? Wait — 15 = 3 × 5, so is it repeating? <strong>NO!</strong> First simplify: 6/15 = <strong>2/5</strong>. Denominator is now 5¹ → <strong>Terminating (0.4)!</strong> Always simplify FIRST!</div>' +
        '</section>' +

        /* ---- SECTION 7: IRRATIONAL NUMBERS & √2 PROOF ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">7</span><div><h4>Irrational Numbers &amp; Easy 5-Step Proof that √2 is Irrational</h4><p>A <strong>key theorem</strong>: If a prime <em>p</em> divides <em>a²</em>, then <em>p</em> must also divide <em>a</em>. (Proof by contradiction!)</p></div></div>' +
          '<div class="sr-steps">' +
            '<div><b>Step 1</b> Assume the opposite: suppose <strong>√2 = a/b</strong> is rational, where <em>a, b</em> are <strong>co-prime</strong> (no common factor except 1) and <em>b ≠ 0</em>.</div>' +
            '<div><b>Step 2</b> Square both sides: <strong>2 = a²/b² &nbsp;⇒&nbsp; a² = 2b²</strong>.</div>' +
            '<div><b>Step 3</b> Since 2 divides a², prime theorem says <strong>2 divides a</strong>. So let <strong>a = 2c</strong> (for some integer c).</div>' +
            '<div><b>Step 4</b> Put a = 2c into a² = 2b²: <strong>4c² = 2b² &nbsp;⇒&nbsp; b² = 2c²</strong>. Therefore <strong>2 divides b</strong> as well!</div>' +
            '<div><b>Step 5</b> <strong>Contradiction!</strong> Both <em>a</em> and <em>b</em> have common factor 2 — contradicting that they are co-prime! Hence <strong>√2 is irrational.</strong> ✓</div>' +
          '</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>➕ Adding / Subtracting</h5><p>Rational ± Irrational = <strong>ALWAYS Irrational</strong><br><em>e.g.</em> 3 + √2, &nbsp; 5 − √3</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>✖️ Multiplying / Dividing</h5><p>Non-zero Rational × Irrational = <strong>Irrational</strong><br><em>e.g.</em> 3√5, &nbsp; 1/√2</p></div>' +
          '</div>' +
        '</section>' +

        /* ---- SECTION 8: SELF-CHECK TAP-TO-REVEAL ---- */
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">8</span><div><h4>Quick Self-Check (Tap to Reveal Answer!)</h4><p>Test your understanding right here before starting the quiz:</p></div></div>' +
          '<details class="sr-check"><summary>Q1. Can 6ⁿ end with the digit 0 for any natural number n?</summary><p><strong>Answer: NO!</strong> To end in 0, a number must be divisible by 10 = 2 × 5 (needs BOTH 2 and 5 as prime factors). Since 6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ, the prime <strong>5</strong> is missing. So 6ⁿ can NEVER end with 0.</p></details>' +
          '<details class="sr-check"><summary>Q2. Find the HCF and LCM of 26 and 91, and verify HCF × LCM = 26 × 91.</summary><p><strong>Answer:</strong> 26 = 2 × 13 &nbsp;|&nbsp; 91 = 7 × 13.<br>HCF = <strong>13</strong> (common prime, lowest power) &nbsp;|&nbsp; LCM = 2 × 7 × 13 = <strong>182</strong>.<br>Check: 13 × 182 = <strong>2,366</strong> = 26 × 91 ✓</p></details>' +
          '<details class="sr-check"><summary>Q3. What is the HCF of any two consecutive even numbers (like 8 &amp; 10, or 14 &amp; 16)?</summary><p><strong>Answer: 2!</strong> Every even number is divisible by 2, and consecutive even numbers differ by 2, so no factor larger than 2 can divide both.</p></details>' +
        '</section>';
      }
    }
  ];

  function findGuide(chapter) {
    var name = String((chapter && chapter.name) || '');
    var pack = chapter && chapter.packId ? String(chapter.packId) : '';
    var g = chapter && chapter.grade ? Number(chapter.grade) : 0;
    var i;
    if (pack) {
      for (i = 0; i < GUIDES.length; i++) {
        if (GUIDES[i].grade === pack && GUIDES[i].match.test(name)) return GUIDES[i];
      }
    }
    if (g) {
      for (i = 0; i < GUIDES.length; i++) {
        if (GUIDES[i].grade === g && GUIDES[i].match.test(name)) return GUIDES[i];
      }
    }
    for (i = 0; i < GUIDES.length; i++) {
      if (!GUIDES[i].grade && GUIDES[i].match.test(name)) return GUIDES[i];
    }
    for (i = 0; i < GUIDES.length; i++) {
      if (GUIDES[i].match.test(name)) return GUIDES[i];
    }
    return null;
  }

  window.DP_STUDY_REGISTER = function (list) {
    if (!Array.isArray(list)) return;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].match && typeof list[i].html === 'function') {
        GUIDES.push(list[i]);
      }
    }
  };

  window.dpOpenRawGuide = function (spec) {
    if (!spec) return;
    var m = ensureModal();
    var titleEl = document.getElementById('dpSrTitle');
    var contentEl = document.getElementById('dpSrContent');
    var scroller = document.getElementById('dpSrScroll');
    var bar = document.getElementById('dpSrProgBar');
    var sheet = document.getElementById('dpSrSheet');
    if (sheet) sheet.setAttribute('lang', spec.lang === 'ml' ? 'ml' : 'en');
    titleEl.textContent = spec.title || 'Study Guide';
    var footerBtn = m.querySelector('.dp-sr-start-btn');
    if (footerBtn) {
      footerBtn.textContent = spec.ctaLabel || (spec.lang === 'ml' ? '✅ പഠിച്ചു കഴിഞ്ഞു — ക്വിസ് തുടങ്ങൂ →' : '✅ I Understood — Go to Quiz →');
      footerBtn.onclick = function () {
        window.dpCloseStudyGuide(false);
        if (typeof spec.onStartQuiz === 'function') spec.onStartQuiz();
      };
    }
    contentEl.innerHTML =
      '<div class="sr-hero">' +
        '<span class="sr-badge">' + (spec.badge || 'READ-ONLY VISUAL STUDY GUIDE') + '</span>' +
        '<h2>' + (spec.title || '') + '</h2>' +
        (spec.subtitle ? '<p>' + spec.subtitle + '</p>' : '') +
        (spec.topics && spec.topics.length ? '<div class="sr-chips">' + spec.topics.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') +
      '</div>' + (spec.bodyHtml || '');
    contentEl.style.fontSize = fontScale + '%';
    if (scroller) scroller.scrollTop = 0;
    if (bar) bar.style.width = '0%';
    m.style.display = 'flex';
    document.body.classList.add('dp-sr-open');
  };

  function ensureModal() {
    var m = document.getElementById('dpStudyModal');
    if (m) return m;
    m = document.createElement('div');
    m.id = 'dpStudyModal';
    m.className = 'dp-sr-overlay';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.style.display = 'none';
    m.oncontextmenu = function () { return false; };
    m.oncopy = function () { return false; };
    m.oncut = function () { return false; };
    m.ondragstart = function () { return false; };
    m.innerHTML =
      '<div class="dp-sr-shell">' +
        '<div class="dp-sr-topbar">' +
          '<div class="dp-sr-titlewrap">' +
            '<span class="dp-sr-lock">🔒 READ-ONLY STUDY GUIDE</span>' +
            '<strong id="dpSrTitle">Chapter Study Guide</strong>' +
          '</div>' +
          '<div class="dp-sr-controls">' +
            '<button type="button" onclick="window.dpStudyFont(-10)" title="Smaller text">A−</button>' +
            '<button type="button" onclick="window.dpStudyFont(10)" title="Larger text">A+</button>' +
            '<button type="button" class="dp-sr-close" onclick="window.dpCloseStudyGuide()">✕ Close</button>' +
          '</div>' +
        '</div>' +
        '<div class="dp-sr-prog"><i id="dpSrProgBar"></i></div>' +
        '<div class="dp-sr-scroll" id="dpSrScroll">' +
          '<div class="dp-study-sheet" id="dpSrSheet">' +
            '<div class="dp-sr-watermark" aria-hidden="true"></div>' +
            '<div id="dpSrContent" class="dp-sr-content"></div>' +
            '<div class="dp-sr-footer">' +
              '<span>🔒 Protected Study Material — DP MATH WORLD (Read inside website only; download &amp; print disabled)</span>' +
              '<button type="button" class="dp-sr-start-btn" onclick="window.dpCloseStudyGuide(true)">✅ I Understood — Go to Quiz →</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);

    var scroller = m.querySelector('#dpSrScroll');
    scroller.addEventListener('scroll', function () {
      var bar = document.getElementById('dpSrProgBar');
      if (!bar) return;
      var max = scroller.scrollHeight - scroller.clientHeight;
      var pct = max > 0 ? Math.min(100, Math.round((scroller.scrollTop / max) * 100)) : 100;
      bar.style.width = pct + '%';
    });

    document.addEventListener('keydown', function (e) {
      var modal = document.getElementById('dpStudyModal');
      if (!modal || modal.style.display === 'none') return;
      if (e.key === 'Escape') { window.dpCloseStudyGuide(); return; }
      if ((e.ctrlKey || e.metaKey) && /[spcu]/i.test(e.key)) {
        e.preventDefault();
        return false;
      }
    });
    return m;
  }

  window.dpHasDetailedGuide = function (chapter) {
    return !!findGuide(chapter);
  };

  window.dpGetGuideMeta = function (chapter) {
    return findGuide(chapter);
  };

  window.dpOpenStudyGuide = function (chapterOverride) {
    var ch = chapterOverride || (typeof selectedChapter !== 'undefined' ? selectedChapter : null) || currentChapter;
    currentChapter = ch;
    var g = findGuide(ch);
    var m = ensureModal();
    var titleEl = document.getElementById('dpSrTitle');
    var contentEl = document.getElementById('dpSrContent');
    var scroller = document.getElementById('dpSrScroll');
    var bar = document.getElementById('dpSrProgBar');

    if (g) {
      titleEl.textContent = g.title;
      contentEl.innerHTML =
        '<div class="sr-hero">' +
          '<span class="sr-badge">' + g.badge + ' · ' + g.readTime + '</span>' +
          '<h2>' + g.title + '</h2>' +
          '<p>' + g.subtitle + '</p>' +
          '<div class="sr-chips">' + g.topics.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
        '</div>' + g.html();
    } else if (typeof window.getPortalChapterNotes === 'function') {
      var c = window.getPortalChapterNotes(ch);
      titleEl.textContent = (ch && ch.name) || c.t;
      contentEl.innerHTML =
        '<div class="sr-hero">' +
          '<span class="sr-badge">KEY CONCEPTS &amp; REVISION SHEET · READ-ONLY</span>' +
          '<h2>' + c.t + '</h2>' +
          '<p>Read these core rules and worked example carefully before starting your quiz. Detailed illustrated guides for more chapters are being added in batches!</p>' +
        '</div>' +
        '<section class="sr-sec">' +
          '<div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Core Formulas &amp; Rules</h4></div></div>' +
          '<div class="sr-explain-box"><ul>' + c.f.map(function (ln) { return '<li>' + ln + '</li>'; }).join('') + '</ul></div>' +
          '<div class="sr-solved"><h5>✅ Worked Example</h5><p>' + c.ex + '</p></div>' +
          '<div class="sr-callout is-gold"><strong>⚠️ Exam Tip:</strong> ' + c.tip + '</div>' +
          (ch && ch.board && ch.revision
            ? '<div class="sr-callout is-blue" style="margin-top:.75rem;"><strong>📌 CBSE Board Focus:</strong> ' + ch.revision +
              (ch.unit ? ' (' + ch.unit + ' — ' + ch.unitMarks + ' marks of 80)' : '') + '</div>'
            : '') +
        '</section>';
    }

    contentEl.style.fontSize = fontScale + '%';
    if (scroller) scroller.scrollTop = 0;
    if (bar) bar.style.width = '0%';
    m.style.display = 'flex';
    document.body.classList.add('dp-sr-open');
  };

  window.dpCloseStudyGuide = function (focusQuiz) {
    var m = document.getElementById('dpStudyModal');
    if (m) m.style.display = 'none';
    document.body.classList.remove('dp-sr-open');
    if (focusQuiz) {
      var lvl = document.getElementById('levelSelectorBox') || document.getElementById('studentBriefingCard');
      if (lvl && lvl.scrollIntoView) lvl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  window.dpStudyFont = function (delta) {
    fontScale = Math.max(85, Math.min(130, fontScale + delta));
    var c = document.getElementById('dpSrContent');
    if (c) c.style.fontSize = fontScale + '%';
  };
})();
