/* DP MATH WORLD — Banking Exams (IBPS / SBI / RRB PO & Clerk) Visual Shortcut Study Guides
 * 12 strict-XML Light/Dark high-contrast SVG Infographics + Bank Exam Trap / Speed Trick boxes.
 * Registers via window.DP_STUDY_REGISTER with grade: 'banking' (prioritized by packId match).
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  var S = 'style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;"';

  function card(aria, title, body, foot, h) {
    var H = h || 226;
    return '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ' + H + '" ' + S + ' role="img" aria-label="' + aria + '">' +
      '<rect x="1" y="1" width="638" height="' + (H - 2) + '" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="12" y="10" width="616" height="32" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="30" text-anchor="middle" fill="#fde68a" font-size="11.2" font-weight="800">' + title + '</text>' +
      body +
      '<rect x="12" y="' + (H - 34) + '" width="616" height="24" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>' +
      '<text x="320" y="' + (H - 18) + '" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">' + foot + '</text>' +
    '</svg></div>';
  }

  function build(svgHtml, bullets, example, trap) {
    return '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Bank Prelims Speed Infographic</h4><p>Master this 20-second IBPS / SBI shortcut before starting the test.</p></div></div>' +
      svgHtml + '</section>' +
      '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>Key Formulas &amp; Speed Tricks</h4></div></div>' +
      '<div class="sr-explain-box"><ul class="sr-ml-list">' + bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul></div>' +
      '<div class="sr-solved"><h5>💡 Worked Prelims Example</h5><p>' + example + '</p></div>' +
      '<div class="sr-callout is-red"><strong>⚠️ Bank Exam Trap / Speed Trick:</strong> ' + trap + '</div></section>';
  }

  window.DP_STUDY_REGISTER([
    {
      match: /simplification|approximation/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 1', title: 'Simplification & Approximation',
      subtitle: 'VBODMAS, digital sum, fraction % table & rapid root estimation.',
      readTime: '2–3 min read', topics: ['VBODMAS', 'Roots', 'Fractions', 'Approximation'],
      html: function () {
        var svg = card('Banking Simplification VBODMAS and speed table', 'BANKING • SIMPLIFICATION &amp; APPROXIMATION',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">VBODMAS ORDER</text>' +
          '<text x="165" y="98" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">V (Bar) → B () → O (of / power)</text>' +
          '<text x="165" y="121" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">D (÷) → M (×) → A (+) → S (−)</text>' +
          '<text x="165" y="148" text-anchor="middle" fill="#b91c1c" font-size="10.4" font-weight="800">Solve ÷ &amp; × LEFT → RIGHT!</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="475" y="74" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">POWER &amp; % SHORTCUTS</text>' +
          '<text x="475" y="98" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Squares: 1–30 | Cubes: 1–15</text>' +
          '<text x="475" y="121" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">a% of b = b% of a (swap for speed!)</text>' +
          '<text x="475" y="148" text-anchor="middle" fill="#1e3a8a" font-size="10.4" font-weight="800">1/8=12.5% | 3/8=37.5% | 5/8=62.5%</text>',
          'Always round ONLY in Approximation questions — keep EXACT values in Simplification!');
        return build(svg, [
          '<strong>Swap Trick:</strong> <code>36% of 25 = 25% of 36 = 9</code> instantly!',
          '<strong>Ends-in-5 Square:</strong> <code>65² = (6×7)25 = 4225</code>.',
          '<strong>Digital Sum Check:</strong> Use mod-9 sum to eliminate wrong Simplification options fast.'
        ], '<code>37.5% of 640 + √784 = (3/8)×640 + 28 = 240 + 28 =</code> <strong>268</strong>.', 'Never confuse "of" with normal "×" when a "÷" precedes it — e.g., <code>24 ÷ 3 of 2 = 24 ÷ 6 = 4</code>, NOT 16!');
      }
    },
    {
      match: /number\s*series/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 2', title: 'Number Series (Missing & Wrong)',
      subtitle: 'Difference, double-difference, ×n±k & wrong-number patterns.',
      readTime: '2–3 min read', topics: ['Difference', '×n ± k', 'Cubes', 'Wrong Term'],
      html: function () {
        var svg = card('Banking Number Series pattern decision tree', 'BANKING • NUMBER SERIES (MISSING &amp; WRONG)',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="165" y="74" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">SLOW GROWTH → DIFFERENCE</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">1st gap: AP, primes, squares (n²)</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">2nd gap: Double-difference rule</text>' +
          '<text x="165" y="148" text-anchor="middle" fill="#15803d" font-size="10.4" font-weight="800">Zig-zag? Check alternating series!</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<text x="475" y="74" text-anchor="middle" fill="#5b21b6" font-size="11.2" font-weight="800">FAST GROWTH → MULTIPLY</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Drop to half then rise? ×0.5, ×1, ×1.5</text>' +
          '<text x="475" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Steep jump: ×2+1, ×3−1, n³±n</text>' +
          '<text x="475" y="148" text-anchor="middle" fill="#b91c1c" font-size="10.4" font-weight="800">Check from the BIGGEST end first!</text>',
          'If 2nd term is ~half of 1st term (e.g. 12, 6, 6, 9, 18…), ALWAYS test ×0.5 series!');
        return build(svg, [
          '<strong>Start from the Right:</strong> Ratio between the last two numbers immediately reveals whether it’s <code>+</code> or <code>×</code>.',
          '<strong>Famous Bank Traps:</strong> <code>n² ± 1</code>, <code>n³ ± n</code>, and prime differences (<code>2, 3, 5, 7, 11, 13</code>).'
        ], '<code>12, 6, 6, 9, 18, ?</code> → multipliers <code>×0.5, ×1, ×1.5, ×2, ×2.5</code> ⇒ <code>18 × 2.5 =</code> <strong>45</strong>.', 'In Wrong-Number series, one bad term breaks TWO consecutive differences — pinpoint their shared middle number!');
      }
    },
    {
      match: /quadratic\s*inequal/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 3', title: 'Quadratic Inequalities (x vs y)',
      subtitle: 'Sign-table 5-second rule & instant CND (No Relation) check.',
      readTime: '2–3 min read', topics: ['Sign Table', 'CND Trick', 'Roots', 'Comparison'],
      html: function () {
        var svg = card('Banking Quadratic Inequalities sign table trick', 'BANKING • QUADRATIC INEQUALITIES (5-SEC SIGN TABLE)',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">EQUATION SIGNS → ROOT SIGNS</text>' +
          '<text x="165" y="98" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">(+ , +)  ⇒  (− , −)</text>' +
          '<text x="165" y="120" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">(− , +)  ⇒  (+ , +)</text>' +
          '<text x="165" y="142" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">(+ , −)  ⇒  (−big , +small)</text>' +
          '<text x="165" y="164" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">(− , −)  ⇒  (+big , −small)</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="475" y="74" text-anchor="middle" fill="#991b1b" font-size="11.2" font-weight="800">INSTANT CND SHORTCUT</text>' +
          '<text x="475" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">If BOTH equations have</text>' +
          '<text x="475" y="124" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="900">constant term c &lt; 0</text>' +
          '<text x="475" y="150" text-anchor="middle" fill="#15803d" font-size="10.8" font-weight="800">⇒ ALWAYS No Relation (CND)!</text>',
          'Always divide roots by coefficient "a" (or cross-multiply) when a ≠ 1!');
        return build(svg, [
          '<strong>Cross-Comparison:</strong> Compare ALL 4 pairs: <code>(x₁,y₁), (x₁,y₂), (x₂,y₁), (x₂,y₂)</code>.',
          '<strong>Even vs Odd Power:</strong> <code>x² = 16 ⇒ x = +4, −4</code>, whereas <code>x = √16 ⇒ x = +4 ONLY!</code>'
        ], '<code>x² + 5x + 6 = 0 ⇒ x = −2, −3</code>; <code>y² − 5y + 6 = 0 ⇒ y = +2, +3</code>. Sign table says (−,−) &lt; (+,+) ⇒ <strong>x &lt; y</strong> in 3 sec!', 'Forgetting to divide by leading coefficient <code>a</code> (e.g. <code>2x²</code>) causes instant negative marks!');
      }
    },
    {
      match: /data\s*interpretation/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 4', title: 'Data Interpretation (Tables, % & Ratios)',
      subtitle: 'Quick base-difference, % more/less & average deviation shortcuts.',
      readTime: '2–3 min read', topics: ['% More/Less', 'Ratio', 'Avg Deviation', 'Growth'],
      html: function () {
        var svg = card('Banking Data Interpretation percentage and average shortcuts', 'BANKING • DATA INTERPRETATION SHORTCUTS',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="165" y="74" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">CORE DI FORMULAS</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">A is what % of B = (A/B) × 100</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">% more/less = (|A−B| / Base) × 100</text>' +
          '<text x="165" y="148" text-anchor="middle" fill="#b91c1c" font-size="10.4" font-weight="800">"than / from / of" ⇒ Denominator!</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="475" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">10% / 1% MENTAL SPLIT</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">10% = shift dot 1 left | 1% = 2 left</text>' +
          '<text x="475" y="122" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">5% = half of 10% | 15% = 10% + 5%</text>' +
          '<text x="475" y="148" text-anchor="middle" fill="#15803d" font-size="10.4" font-weight="800">Pie 100% = 360° ⇒ 1% = 3.6°</text>',
          'Always check units (thousands / lakhs / %) in the table header before computing!');
        return build(svg, [
          '<strong>Denominator Rule:</strong> In "A is what % more than B?", the value after <em>than</em> (<code>B</code>) ALWAYS goes at the bottom!',
          '<strong>Skip Total Multiplication:</strong> Cancel common zeroes/factors first when comparing ratios.'
        ], '<code>240</code> is what % more than <code>200</code>? <code>(40/200)×100 =</code> <strong>20%</strong> (NOT 40/240!).', 'Read "percentage points" vs "percentage increase" carefully — 20% → 25% is +5 points, but a <strong>25% relative increase!</strong>');
      }
    },
    {
      match: /^percentage|^\d+\.\s*percentage$/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 5', title: 'Percentage — Fraction Mastery',
      subtitle: 'Successive changes, election, price-consumption & pass/fail shortcuts.',
      readTime: '2–3 min read', topics: ['Fractions', 'Successive %', 'Election', 'Usage'],
      html: function () {
        var svg = card('Banking Percentage fraction equivalents and net change', 'BANKING • PERCENTAGE — FRACTION MASTERY',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="74" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">MUST-KNOW FRACTIONS</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">1/6 = 16.66%  |  1/7 = 14.28%</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">1/8 = 12.5%   |  1/9 = 11.11%</text>' +
          '<text x="165" y="148" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">1/11 = 9.09%  |  1/12 = 8.33%</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="475" y="74" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">SUCCESSIVE &amp; INVERSE</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">Net % = a + b + (ab / 100)</text>' +
          '<text x="475" y="122" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">+x% then −x% = −(x²/100)% loss</text>' +
          '<text x="475" y="148" text-anchor="middle" fill="#15803d" font-size="10.4" font-weight="800">Pass%: (Diff marks) ÷ (Diff %)</text>',
          'Fraction multiplier beats decimals: +16.66% ⇒ × 7/6  |  −12.5% ⇒ × 7/8!');
        return build(svg, [
          '<strong>Ratio Multiplier:</strong> Increase by <code>12.5%</code> (1/8) means <code>8 → 9</code>; decrease by <code>14.28%</code> (1/7) means <code>7 → 6</code>.',
          '<strong>Election Valid Votes:</strong> First subtract invalid votes from total voters before splitting winner/loser %!'
        ], 'A scores 30% and fails by 20; B scores 40% and gets 30 extra ⇒ <code>10% = 50 ⇒ Max marks =</code> <strong>500</strong>.', 'Never confuse "spent 20% of <em>remaining</em>" with "spent 20% of <em>total</em>"!');
      }
    },
    {
      match: /profit.*loss|discount/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 6', title: 'Profit, Loss & Discount',
      subtitle: 'CP:MP direct ratio, dishonest dealer & successive discount.',
      readTime: '2–3 min read', topics: ['CP:MP', 'Discount', 'False Weight', 'Markup'],
      html: function () {
        var svg = card('Banking Profit Loss Discount CP MP ratio', 'BANKING • PROFIT, LOSS &amp; DISCOUNT',
          '<rect x="16" y="52" width="608" height="128" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="320" y="77" text-anchor="middle" fill="#166534" font-size="12" font-weight="900">CP : MP  =  (100 − Discount%) : (100 + Profit%)</text>' +
          '<text x="320" y="106" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Successive Discounts (d₁%, d₂%):  Net = d₁ + d₂ − (d₁·d₂)/100</text>' +
          '<text x="320" y="132" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">False Weight Gain%:  [(True Wt − False Wt) ÷ False Wt] × 100</text>' +
          '<text x="320" y="158" text-anchor="middle" fill="#b91c1c" font-size="10.8" font-weight="800">Buy X get Y free ⇒ Discount% = [Y ÷ (X + Y)] × 100</text>',
          'Same SP, one sold +x% profit &amp; one −x% loss ⇒ ALWAYS net LOSS of (x²/100)%!');
        return build(svg, [
          '<strong>Always Check the Base:</strong> Profit/Loss % sits on <strong>CP</strong>; Discount % sits on <strong>MP</strong>.',
          '<strong>False Weight Base:</strong> Divide the saved weight by the weight <strong>actually given</strong> (e.g. 200/800 = 25%, NOT 20%!).'
        ], '20% discount still gives 20% profit ⇒ <code>CP : MP = 80 : 120 = 2 : 3</code> ⇒ markup = <strong>50%</strong>!', 'Buy 3 Get 1 Free is <code>1/4 = 25%</code> discount (divide by TOTAL items 4, NOT 3!).');
      }
    },
    {
      match: /simple.*compound|si\s*&\s*ci/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 7', title: 'Simple & Compound Interest',
      subtitle: 'Exact 2-year & 3-year CI−SI difference and half-yearly rules.',
      readTime: '2–3 min read', topics: ['CI−SI 2 yr', 'CI−SI 3 yr', 'Half-Yearly', 'Effective Rate'],
      html: function () {
        var svg = card('Banking Simple and Compound Interest difference formulas', 'BANKING • SIMPLE &amp; COMPOUND INTEREST',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">CI − SI DIFFERENCE</text>' +
          '<text x="165" y="102" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="900">2 yrs:  P × (R / 100)²</text>' +
          '<text x="165" y="130" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">3 yrs:  P(R/100)² × (300 + R)/100</text>' +
          '<text x="165" y="156" text-anchor="middle" fill="#15803d" font-size="10.4" font-weight="800">2-yr CI% = 2R + R²/100</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">COMPOUNDING FREQUENCY</text>' +
          '<text x="475" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Half-yearly:  R ÷ 2 ,  T × 2</text>' +
          '<text x="475" y="128" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Quarterly:    R ÷ 4 ,  T × 4</text>' +
          '<text x="475" y="154" text-anchor="middle" fill="#b91c1c" font-size="10.4" font-weight="800">SI = (P×R×T)/100 (constant/yr!)</text>',
          'For 1st year only, SI = CI (when compounded annually)!');
        return build(svg, [
          '<strong>Tree Method:</strong> Convert R to fraction (e.g. 10% = 1/10) and take Principal = <code>10ⁿ</code> for zero decimals.',
          '<strong>Ratio Shortcut:</strong> For CI, amount ratios stay identical in equal time intervals (e.g. doubles in 5 yrs → 8× in 15 yrs!).'
        ], 'CI − SI on ₹10,000 at 10% for 2 yrs = <code>10000 × (10/100)² =</code> <strong>₹100</strong>.', 'Under <strong>SI</strong> doubling in 5 yrs means 3× in 10 yrs (adds +P); under <strong>CI</strong> it means 4× in 10 yrs (multiplies ×2)!');
      }
    },
    {
      match: /ratio.*proportion.*partnership|partnership/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 8', title: 'Ratio, Proportion & Partnership',
      subtitle: 'Chain merging, Capital × Time profit split & coins bag formula.',
      readTime: '2–3 min read', topics: ['Merging', 'Partnership', 'Proportion', 'Coins'],
      html: function () {
        var svg = card('Banking Ratio Proportion and Partnership formulas', 'BANKING • RATIO, PROPORTION &amp; PARTNERSHIP',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#5b21b6" font-size="11.2" font-weight="800">PROPORTIONALS</text>' +
          '<text x="165" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Mean prop of a, b = √(ab)</text>' +
          '<text x="165" y="128" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Third prop of a, b = b² / a</text>' +
          '<text x="165" y="154" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Fourth prop of a, b, c = bc / a</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">PARTNERSHIP RULE</text>' +
          '<text x="475" y="105" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="900">Profit₁ : Profit₂ = C₁T₁ : C₂T₂</text>' +
          '<text x="475" y="132" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Active partner: deduct salary FIRST</text>' +
          '<text x="475" y="156" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">Split remaining profit by C×T ratio!</text>',
          'If capital changes midway, sum each segment: C_old × m₁ + C_new × m₂!');
        return build(svg, [
          '<strong>Cross-Product Shortcut:</strong> For Income-Expenditure shifts with equal savings, equalize the ratio gap!',
          '<strong>Coins Bag:</strong> Multiply coin count ratio by coin value (₹1, ₹0.50, ₹0.25) to get total value ratio.'
        ], 'A invests ₹4000 for 12m, B invests ₹6000 for 8m ⇒ Profit ratio = <code>48 : 48 =</code> <strong>1 : 1</strong>.', 'Always convert <em>paise</em> &amp; <em>rupees</em> to the SAME unit in coin-ratio problems!');
      }
    },
    {
      match: /time.*work.*pipe|pipes/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 9', title: 'Time & Work, Pipes & Cisterns',
      subtitle: 'Zero-fraction LCM method, MDH chain rule & alternate-day trick.',
      readTime: '2–3 min read', topics: ['LCM Method', 'MDH', 'Pipes', 'Wages'],
      html: function () {
        var svg = card('Banking Time and Work LCM efficiency and Pipes', 'BANKING • TIME &amp; WORK, PIPES &amp; CISTERNS',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">LCM EFFICIENCY</text>' +
          '<text x="165" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Work = LCM(days) | Rate = Work/Day</text>' +
          '<text x="165" y="128" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">A+B = ab/(a+b) | Leak = ab/(b−a)</text>' +
          '<text x="165" y="154" text-anchor="middle" fill="#b91c1c" font-size="10.4" font-weight="800">Outlet / Leak = Negative rate (−)</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">MDH &amp; WAGES</text>' +
          '<text x="475" y="105" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="900">M₁D₁H₁ / W₁ = M₂D₂H₂ / W₂</text>' +
          '<text x="475" y="132" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Wages ∝ Actual Work Done</text>' +
          '<text x="475" y="156" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">Left k days early? Add k-day work!</text>',
          'Always compute wages by each worker’s total units completed, NOT days worked!');
        return build(svg, [
          '<strong>LCM beats fractions:</strong> Always pick Total Work = LCM of all given days/hours.',
          '<strong>Men/Women/Boys:</strong> Convert everyone to ONE unit using the efficiency equation first.'
        ], 'Pipe A fills in 10h, with leak fills in 15h ⇒ leak empties in <code>(10×15)/(15−10) =</code> <strong>30 hours</strong>.', 'Check who starts first on alternate days — A-first vs B-first can change the final answer by half a day!');
      }
    },
    {
      match: /time.*speed.*train|trains.*boat/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 10', title: 'Time, Speed, Trains & Boats',
      subtitle: 'km/h↔m/s, harmonic mean, relative speed & boat downstream/upstream.',
      readTime: '2–3 min read', topics: ['Trains', 'Boats', 'Relative Speed', 'Races'],
      html: function () {
        var svg = card('Banking Time Speed Distance Trains and Boats', 'BANKING • TIME, SPEED, TRAINS &amp; BOATS',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">TRAINS &amp; CONVERSION</text>' +
          '<text x="165" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">km/h × 5/18 = m/s | × 18/5 reverse</text>' +
          '<text x="165" y="128" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Platform: D = L_train + L_platform</text>' +
          '<text x="165" y="154" text-anchor="middle" fill="#b91c1c" font-size="10.4" font-weight="800">Opposite: S₁+S₂ | Same: |S₁−S₂|</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">BOATS &amp; AVG SPEED</text>' +
          '<text x="475" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Down D = B + S  |  Up U = B − S</text>' +
          '<text x="475" y="128" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">B = (D+U)/2  |  S = (D−U)/2</text>' +
          '<text x="475" y="154" text-anchor="middle" fill="#1e3a8a" font-size="10.4" font-weight="800">Equal D: Avg = 2xy / (x+y)</text>',
          'Late/Early Dist = (S₁ × S₂ / |S₁ − S₂|) × Δt (hours)!');
        return build(svg, [
          '<strong>Two Trains Crossing:</strong> Distance is ALWAYS <code>L₁ + L₂</code> regardless of direction!',
          '<strong>36 km/h Anchor:</strong> <code>18 km/h = 5 m/s</code>, <code>36 = 10 m/s</code>, <code>54 = 15 m/s</code>, <code>72 = 20 m/s</code>.'
        ], 'A 200 m train at 72 km/h (20 m/s) crosses a 300 m platform in <code>(200+300)/20 =</code> <strong>25 sec</strong>.', 'Stoppage time/hr = <code>(Fast − Slow) ÷ Fast × 60 min</code> — don’t divide by Slow!');
      }
    },
    {
      match: /averages.*ages.*mixtures/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 11', title: 'Averages, Ages & Mixtures',
      subtitle: 'Alligation cross, repeated dilution & replacement shortcut.',
      readTime: '2–3 min read', topics: ['Alligation', 'Dilution', 'Replacement', 'Ages'],
      html: function () {
        var svg = card('Banking Averages Ages Mixtures and Alligation', 'BANKING • AVERAGES, AGES &amp; MIXTURES',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">ALLIGATION CROSS</text>' +
          '<text x="165" y="102" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Cheap : Dear = (D − M) : (M − C)</text>' +
          '<text x="165" y="128" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Pure left = V × (1 − x / V)ⁿ</text>' +
          '<text x="165" y="154" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">Always put water cost = ₹0!</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">AVERAGE REPLACEMENT</text>' +
          '<text x="475" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">New = Old ± (N × ΔAvg)</text>' +
          '<text x="475" y="128" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">Bowling Avg = Runs ÷ Wickets</text>' +
          '<text x="475" y="154" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">Lower bowling avg = BETTER!</text>',
          'Age gap between any two people is FOREVER constant!');
        return build(svg, [
          '<strong>Weighted Average:</strong> Use alligation whenever two groups/prices blend into one mean!',
          '<strong>Repeated Replacement:</strong> Apply <code>V(1 − x/V)ⁿ</code> directly — check <em>remaining pure</em> vs <em>ratio to water</em>.'
        ], 'Replacing 1 of 10 boys raises avg age by 2 yrs ⇒ New = Old + <code>10×2 = Old + 20</code>!', 'In milk-water mixtures, selling at CP with added water gives Profit% = <code>(Water/Milk)×100</code>.');
      }
    },
    {
      match: /probability.*permutation|permutation.*combination/i, grade: 'banking',
      badge: 'BANKING QUANT · TOPIC 12', title: 'Probability & P&C',
      subtitle: 'nPr vs nCr, balls without replacement, cards & at-least-one rule.',
      readTime: '2–3 min read', topics: ['nPr / nCr', 'Balls', 'Cards', 'Complement'],
      html: function () {
        var svg = card('Banking Probability and Permutation Combination', 'BANKING • PROBABILITY &amp; P&amp;C',
          '<rect x="16" y="52" width="298" height="128" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#991b1b" font-size="11.2" font-weight="800">PROBABILITY ESSENTIALS</text>' +
          '<text x="165" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">P(at least 1) = 1 − P(none)</text>' +
          '<text x="165" y="128" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">2 balls from N:  use C(N, 2)!</text>' +
          '<text x="165" y="154" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">52 cards: 12 face | 4 aces | 26 red</text>' +
          '<rect x="326" y="52" width="298" height="128" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">COUNTING SHORTCUTS</text>' +
          '<text x="475" y="102" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Arrange: nPr | Choose: nCr</text>' +
          '<text x="475" y="128" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Repeats: n! / (p! q! r!)</text>' +
          '<text x="475" y="154" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">Circular: (n − 1)! | Ties: × int!</text>',
          'Always compute "at least 1" via 1 − P(none) to avoid messy cases!');
        return build(svg, [
          '<strong>Drawing 2+ Balls:</strong> Without replacement = <code>C(fav, r) ÷ C(total, r)</code>.',
          '<strong>Vowels Together:</strong> Tie all vowels as 1 unit; multiply by vowel internal permutations (divide repeats!).'
        ], 'From 4 Red &amp; 5 Blue, P(at least 1 Red in 2 draws) = <code>1 − C(5,2)/C(9,2) = 1 − 10/36 =</code> <strong>13/18</strong>.', '<strong>Ace is NOT a face card!</strong> Face cards are ONLY J, Q, K (3 × 4 = 12 cards total).');
      }
    }
  ]);
})();
