/* DP MATH WORLD — UPSC CSAT (Paper II) Visual Shortcut & Concept Study Guides
 * 10 strict-XML Light/Dark high-contrast SVG Infographics + CSAT Exam Trap / Speed Trick boxes.
 * Registers via window.DP_STUDY_REGISTER so guides open inside #dpStudyModal before every quiz.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  var S = 'style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;"';

  function card(aria, title, body, foot, h) {
    var H = h || 236;
    return '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ' + H + '" ' + S + ' role="img" aria-label="' + aria + '">' +
      '<rect x="1" y="1" width="638" height="' + (H - 2) + '" rx="13" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
      '<rect x="12" y="10" width="616" height="34" rx="8" fill="#0f234c"/>' +
      '<text x="320" y="31" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">' + title + '</text>' +
      body +
      '<rect x="12" y="' + (H - 36) + '" width="616" height="26" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<text x="320" y="' + (H - 19) + '" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">' + foot + '</text>' +
    '</svg></div>';
  }

  function wrapGuide(badge, title, sub, topics, svgHtml, bullets, example, trap) {
    return '' +
      '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Visual Shortcut Infographic</h4><p>Master the core CSAT rule in 20 seconds before attempting the quiz.</p></div></div>' +
        svgHtml +
      '</section>' +
      '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">2</span><div><h4>High-Yield Formulas &amp; Concepts</h4><p>Exact methods tested repeatedly in UPSC CSAT Paper II.</p></div></div>' +
        '<div class="sr-explain-box"><ul class="sr-ml-list">' + bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul></div>' +
        '<div class="sr-solved"><h5>💡 Worked CSAT Example</h5><p>' + example + '</p></div>' +
        '<div class="sr-callout is-red"><strong>⚠️ CSAT Exam Trap / Speed Trick:</strong> ' + trap + '</div>' +
      '</section>';
  }

  window.DP_STUDY_REGISTER([
    {
      match: /divisibility.*remainder|csat.*number\s*system/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 1',
      title: 'Number System, Divisibility & Remainders',
      subtitle: 'Cyclicity, trailing zeroes, factors, divisibility & remainder theorems.',
      readTime: '3–4 min visual read',
      topics: ['Divisibility', 'Unit Digit', 'Trailing Zeroes', 'Remainders'],
      html: function () {
        var svg = card(
          'UPSC CSAT Number System divisibility cyclicity and trailing zeroes',
          'UPSC CSAT • NUMBER SYSTEM, DIVISIBILITY &amp; REMAINDERS',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">CYCLICITY OF UNIT DIGITS</text>' +
          '<text x="165" y="98" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Cycle 1:  0, 1, 5, 6 (always same!)</text>' +
          '<text x="165" y="120" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Cycle 2:  4 (4,6)   |   9 (9,1)</text>' +
          '<text x="165" y="142" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Cycle 4:  2, 3, 7, 8 (mod 4 rule)</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">If power mod 4 = 0, use power = 4!</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">DIVISIBILITY &amp; ZEROES</text>' +
          '<text x="475" y="98" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">8: last 3 digits  |  9: sum of digits</text>' +
          '<text x="475" y="120" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">11: |odd sum − even sum| = 0 or 11k</text>' +
          '<text x="475" y="142" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Trailing 0s in n!: ⌊n/5⌋+⌊n/25⌋+…</text>' +
          '<text x="475" y="168" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">Factors of pᵃqᵇ = (a+1)(b+1)</text>',
          'Fermat: a^(p−1) ≡ 1 (mod p) for prime p (gcd(a,p)=1)  |  72 = 8 × 9,  88 = 8 × 11',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Split Composite Divisors:</strong> To test 72 check 8 &amp; 9; for 88 check 8 &amp; 11; for 99 check 9 &amp; 11 (coprime factors only!).',
            '<strong>Unit Digit Shortcut:</strong> Divide exponent by 4; replace remainder 0 with 4 (for bases 2, 3, 7, 8).',
            '<strong>Trailing Zeroes in n!:</strong> Count powers of 5: <code>⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …</code>',
            '<strong>Negative Remainder Trick:</strong> <code>(a × b) mod m = ((a mod m) × (b mod m)) mod m</code> — e.g. <code>26 ≡ −1 (mod 27)</code>!'
          ],
          'Unit digit of <code>7²⁴³</code>: <code>243 ÷ 4</code> leaves remainder <code>3</code> ⇒ same as <code>7³ = 343</code> ⇒ unit digit is <strong>3</strong>.',
          'Never assume divisibility by 12 means check 2 &amp; 6 (not coprime!). Always pick coprime pairs like 3 &amp; 4!'
        );
      }
    },
    {
      match: /percentage.*profit.*ratio|csat.*percentage/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 2',
      title: 'Percentage, Profit & Ratio',
      subtitle: 'Successive % change, price-consumption inverse, marked price & partnership.',
      readTime: '3–4 min visual read',
      topics: ['Successive %', 'Profit & Loss', 'Price–Usage', 'Ratio'],
      html: function () {
        var svg = card(
          'UPSC CSAT Percentage Profit Loss and Ratio shortcuts',
          'UPSC CSAT • PERCENTAGE, PROFIT &amp; RATIO',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">PERCENTAGE SPEED LAWS</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Net %:  a + b + (a·b / 100)</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">+x% price ⇒ −[100x/(100+x)]% usage</text>' +
          '<text x="165" y="145" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">1/6 = 16⅔%  |  1/7 = 14.28%  |  1/8 = 12.5%</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">+x% then −x% ⇒ ALWAYS −(x²/100)%</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">PROFIT, DISCOUNT &amp; RATIO</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">CP : MP  =  (100 − D%) : (100 + P%)</text>' +
          '<text x="475" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">False wt profit = (Error / Given) × 100</text>' +
          '<text x="475" y="145" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Partnership:  Profit ∝ Capital × Time</text>' +
          '<text x="475" y="168" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">Same SP, +x% &amp; −x% ⇒ Loss x²/100 %</text>',
          'Always take Base = 100 for unknown Cost Price or original population to solve in 15 sec!',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Successive Change:</strong> <code>+a%</code> then <code>+b%</code> gives <code>a + b + ab/100</code> (put minus signs for discounts/drops!).',
            '<strong>CP : MP Ratio Shortcut:</strong> Directly write <code>(100 − Discount%) : (100 + Profit%)</code> to bypass algebra.',
            '<strong>Fraction Equivalents:</strong> Memorize <code>1/3=33⅓%, 1/6=16⅔%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%, 1/11=9.09%</code>.',
            '<strong>Ratio Merging:</strong> For <code>A:B = 2:3</code> and <code>B:C = 4:5</code>, match B = 12 ⇒ <code>A:B:C = 8:12:15</code>.'
          ],
          'Price rises by <code>25%</code>; keep spending unchanged by reducing usage by <code>100×25 ÷ 125 =</code> <strong>20%</strong>.',
          'Profit % is ALWAYS on <strong>CP</strong>, while Discount % is ALWAYS on <strong>MP</strong>. Mixing the base is the #1 CSAT trap!'
        );
      }
    },
    {
      match: /averages.*ages.*mixtures|alligation/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 3',
      title: 'Averages, Ages & Mixtures',
      subtitle: 'Weighted average, deviation method, alligation cross & repeated replacement.',
      readTime: '3–4 min visual read',
      topics: ['Weighted Avg', 'Deviation', 'Alligation', 'Replacement'],
      html: function () {
        var svg = card(
          'UPSC CSAT Averages Ages Mixtures and Alligation rule',
          'UPSC CSAT • AVERAGES, AGES &amp; MIXTURES',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">ALLIGATION CROSS</text>' +
          '<text x="72" y="102" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Cheap (C)</text>' +
          '<text x="256" y="102" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="800">Dear (D)</text>' +
          '<circle cx="165" cy="126" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
          '<text x="165" y="130" text-anchor="middle" fill="#92400e" font-size="11" font-weight="900">M</text>' +
          '<line x1="100" y1="106" x2="148" y2="122" stroke="#334155" stroke-width="1.8"/>' +
          '<line x1="226" y1="106" x2="182" y2="122" stroke="#334155" stroke-width="1.8"/>' +
          '<line x1="148" y1="132" x2="100" y2="152" stroke="#334155" stroke-width="1.8"/>' +
          '<line x1="182" y1="132" x2="226" y2="152" stroke="#334155" stroke-width="1.8"/>' +
          '<text x="78" y="168" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">D − M</text>' +
          '<text x="250" y="168" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">M − C</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">AVERAGES &amp; REPLACEMENT</text>' +
          '<text x="475" y="100" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Total = Average × Count</text>' +
          '<text x="475" y="123" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">New age diff = ALWAYS constant!</text>' +
          '<text x="475" y="148" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="800">Pure left = V × (1 − x / V)ⁿ</text>' +
          '<text x="475" y="170" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">Mean always satisfies: C &lt; M &lt; D</text>',
          'Ratio of Cheap : Dear = (D − M) : (M − C)  |  If all items +k, average also +k!',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Alligation Rule:</strong> Quantity ratio is <code>(Dear − Mean) : (Mean − Cheap)</code> — all 3 values MUST be in the same unit!',
            '<strong>Age Difference Constant:</strong> The gap between two people’s ages NEVER changes with time.',
            '<strong>Repeated Replacement:</strong> Replacing <code>x</code> from volume <code>V</code> with water <code>n</code> times leaves <code>V(1 − x/V)ⁿ</code> pure.',
            '<strong>Average Shift:</strong> Adding/multiplying every observation by <code>k</code> shifts/multiplies the average by <code>k</code>.'
          ],
          'Mix ₹40/kg and ₹60/kg rice to get ₹46/kg: ratio = <code>(60 − 46) : (46 − 40) = 14 : 6 =</code> <strong>7 : 3</strong>.',
          'Never average two averages directly when group sizes differ — always weight by count: <code>(n₁A₁ + n₂A₂)/(n₁ + n₂)</code>!'
        );
      }
    },
    {
      match: /time.*speed.*distance|relative\s*speed/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 4',
      title: 'Time, Speed, Distance & Relative Speed',
      subtitle: 'Harmonic mean avg speed, trains, boats & streams, circular tracks.',
      readTime: '3–4 min visual read',
      topics: ['Avg Speed', 'Relative Speed', 'Trains', 'Boats'],
      html: function () {
        var svg = card(
          'UPSC CSAT Time Speed Distance Trains Boats and Relative Speed',
          'UPSC CSAT • TIME, SPEED, DISTANCE &amp; RELATIVE SPEED',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">CONVERSIONS &amp; AVG SPEED</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">km/h → m/s:  × 5/18  |  reverse: × 18/5</text>' +
          '<text x="165" y="123" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Equal dist:  Avg = 2xy / (x + y)</text>' +
          '<text x="165" y="146" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Equal time:  Avg = (x + y) / 2</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">Same D ⇒ S₁/S₂ = T₂/T₁ (inverse!)</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#5b21b6" font-size="11.2" font-weight="800">RELATIVE, TRAINS &amp; BOATS</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Opposite dir:  S₁ + S₂   |   Same: |S₁−S₂|</text>' +
          '<text x="475" y="123" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Platform pass: D = L_train + L_plat</text>' +
          '<text x="475" y="146" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Boat D = B + S   |   Up U = B − S</text>' +
          '<text x="475" y="168" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">B = (D + U)/2   |   S = (D − U)/2</text>',
          'Late/Early Trick:  Distance = (S₁ × S₂ / |S₁ − S₂|) × Δt (hours)',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Unit Conversion:</strong> Always convert km/h to m/s (<code>× 5/18</code>) before solving train-passing-pole problems!',
            '<strong>Average Speed Trap:</strong> For equal distances going &amp; returning, use <code>2xy/(x+y)</code>, NEVER <code>(x+y)/2</code>.',
            '<strong>Circular Track:</strong> First meet anywhere = <code>L / S_rel</code>; meet at START = <code>LCM(L/S₁, L/S₂)</code>.',
            '<strong>Boats &amp; Streams:</strong> Add D &amp; U and halve for boat speed; subtract and halve for stream speed.'
          ],
          'Go at 60 km/h and return at 40 km/h: avg speed = <code>(2×60×40)/(60+40) =</code> <strong>48 km/h</strong> (NOT 50!).',
          'When two trains cross each other, total distance is ALWAYS <code>L₁ + L₂</code> whether going same OR opposite direction!'
        );
      }
    },
    {
      match: /time.*work.*pipe|pipes.*cisterns/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 5',
      title: 'Time & Work, Pipes & Cisterns',
      subtitle: 'Zero-fraction LCM efficiency method, MDH formula, alternating days & leaks.',
      readTime: '3–4 min visual read',
      topics: ['LCM Method', 'MDH Formula', 'Alt Days', 'Leaks'],
      html: function () {
        var svg = card(
          'UPSC CSAT Time and Work LCM efficiency and Pipes Cisterns',
          'UPSC CSAT • TIME &amp; WORK, PIPES &amp; CISTERNS',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">LCM EFFICIENCY METHOD</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">1. Total Work = LCM(days)</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">2. Rate (units/day) = Work ÷ Days</text>' +
          '<text x="165" y="145" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">3. Together Time = Work ÷ Sum(Rates)</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">Outlet / Leak = NEGATIVE rate (−)</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">MDH &amp; WAGES RULE</text>' +
          '<text x="475" y="102" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="900">M₁D₁H₁ / W₁ = M₂D₂H₂ / W₂</text>' +
          '<text x="475" y="127" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Wages ∝ Total Work DONE (not time!)</text>' +
          '<text x="475" y="150" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">A+B quick: (a × b) / (a + b)</text>' +
          '<text x="475" y="170" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">Alt days: count FULL 2-day cycles first!</text>',
          'Efficiency ∝ 1 / Days  (2× faster worker takes ½ the days!)',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>LCM Method:</strong> Assume Total Work = LCM of individual days — eliminates messy fractions completely!',
            '<strong>MDH Chain Rule:</strong> <code>(Men × Days × Hours) ÷ Work</code> stays constant across situations.',
            '<strong>Pipes with Leak:</strong> If inlet fills in <code>a</code> hrs &amp; with leak takes <code>b</code> hrs, leak alone empties in <code>ab ÷ (b − a)</code> hrs.',
            '<strong>Leaving Midway:</strong> If someone leaves <code>k</code> days early, pretend they stayed and add their <code>k</code>-day work to Total Work.'
          ],
          'A finishes in 12 days, B in 18 days ⇒ LCM = 36 units; rates = 3 &amp; 2 ⇒ together = <code>36 ÷ 5 =</code> <strong>7.2 days</strong>.',
          'In alternate-day problems, NEVER overshoot the tank/work — stop just BEFORE full completion and finish the last partial day!'
        );
      }
    },
    {
      match: /permutation.*combination.*probability|p&c/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 6',
      title: 'Permutation, Combination & Probability',
      subtitle: 'nPr vs nCr, circular seating, string/tie method, coins, dice & complement rule.',
      readTime: '3–4 min visual read',
      topics: ['nPr vs nCr', 'Circular', 'Vowels Together', 'Probability'],
      html: function () {
        var svg = card(
          'UPSC CSAT Permutation Combination and Probability',
          'UPSC CSAT • PERMUTATION, COMBINATION &amp; PROBABILITY',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">ORDER MATTERS?  nPr vs nCr</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">Arrange (Order YES): nPr = n!/(n−r)!</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">Choose (Order NO):  nCr = n!/[r!(n−r)!]</text>' +
          '<text x="165" y="145" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Circular n people:  (n − 1)!</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">Repeats: n! / (p! q! r!)  |  nCr = nC(n−r)</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#991b1b" font-size="11.2" font-weight="800">PROBABILITY TRICKS</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">P(at least 1) = 1 − P(none)</text>' +
          '<text x="475" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">AND → Multiply (×)  |  OR → Add (+)</text>' +
          '<text x="475" y="145" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">2 dice: 36  |  3 coins: 8  |  Cards: 52</text>' +
          '<text x="475" y="168" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">Handshakes (n): n(n−1)/2</text>',
          'Tie Method: group "always together" items as 1 block, then × internal arrangements!',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>AND vs OR Rule:</strong> Independent sequential steps use <code>×</code> (AND); mutually exclusive options use <code>+</code> (OR).',
            '<strong>Always Together:</strong> Tie the required items into 1 bundle, arrange bundles, then multiply by internal factorial.',
            '<strong>Never Together:</strong> Total arrangements minus Always Together (or use the gap method!).',
            '<strong>At Least One:</strong> Almost always faster as <code>1 − P(none)</code>!'
          ],
          'Probability of at least 1 head in 3 coin tosses = <code>1 − (1/2)³ = 1 − 1/8 =</code> <strong>7/8</strong>.',
          'For necklaces/garlands (flippable!), divide circular permutations by 2: <code>(n − 1)! ÷ 2</code>!'
        );
      }
    },
    {
      match: /venn\s*diagram|syllogism/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 7',
      title: 'Venn Diagrams & Syllogisms',
      subtitle: '2-set & 3-set formulas, max-min overlap & All/Some/No/Only-a-few rules.',
      readTime: '3–4 min visual read',
      topics: ['2/3-Set Venn', 'Max-Min', 'Syllogism', 'Either-Or'],
      html: function () {
        var svg = card(
          'UPSC CSAT Venn Diagrams inclusion exclusion and Syllogisms',
          'UPSC CSAT • VENN DIAGRAMS &amp; SYLLOGISMS',
          '<circle cx="118" cy="118" r="46" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2.2"/>' +
          '<circle cx="174" cy="118" r="46" fill="#dcfce7" fill-opacity="0.7" stroke="#16a34a" stroke-width="2.2"/>' +
          '<text x="96" y="122" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Only A</text>' +
          '<text x="146" y="122" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">A∩B</text>' +
          '<text x="196" y="122" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">Only B</text>' +
          '<text x="146" y="182" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">n(A∪B) = n(A)+n(B)−n(A∩B)</text>' +
          '<rect x="278" y="54" width="346" height="134" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="451" y="75" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">SYLLOGISM GOLDEN RULES</text>' +
          '<text x="296" y="99" fill="#0f172a" font-size="10.8" font-weight="700">• All A are B  ⇒  Some B are A (NOT All B!)</text>' +
          '<text x="296" y="122" fill="#0f172a" font-size="10.8" font-weight="700">• No A is B    ⇒  No B is A (mutual block)</text>' +
          '<text x="296" y="145" fill="#0f172a" font-size="10.8" font-weight="700">• Only a few A are B ⇒ Some A + Some NOT</text>' +
          '<text x="296" y="168" fill="#b91c1c" font-size="10.4" font-weight="800">• Two "Some" statements ⇒ NO definite link!</text>',
          'Either-Or pairs: (Some + No) OR (Some + Some not) with same elements &amp; both false!',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Always Fill Center First:</strong> In 3-set Venn puzzles, fill the innermost overlap <code>A∩B∩C</code> first and work outward.',
            '<strong>None Region:</strong> Remember <code>Total = n(A∪B) + None</code>! Don’t forget people outside all circles.',
            '<strong>Minimum Overlap:</strong> <code>min(A∩B) = max(0, A + B − Total)</code>; <code>max(A∩B) = min(A, B)</code>.',
            '<strong>Definite vs Possible:</strong> A conclusion follows ONLY if it holds in <em>every</em> valid Venn diagram!'
          ],
          '60% pass Maths, 70% pass English, 10% fail both ⇒ at least <code>60 + 70 − 90 =</code> <strong>40%</strong> pass both.',
          'Never assume "All A are B" means "All B are A" — draw B as the BIGGER outer circle!'
        );
      }
    },
    {
      match: /clock.*calendar.*direction|blood\s*relation/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 8',
      title: 'Clocks, Calendar, Direction & Blood Relations',
      subtitle: 'Clock angle formula, odd days, shadow rule & family-tree notation.',
      readTime: '3–4 min visual read',
      topics: ['Clocks', 'Calendar', 'Direction', 'Blood Rel.'],
      html: function () {
        var svg = card(
          'UPSC CSAT Clocks Calendar Direction and Blood Relations',
          'UPSC CSAT • CLOCKS, CALENDAR, DIRECTION &amp; BLOOD REL.',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">CLOCKS &amp; CALENDAR</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="900">θ = |30H − 5.5M|</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="700">12 hrs: Coincide 11 | Opp 11 | 90° 22</text>' +
          '<text x="165" y="145" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="700">Odd days: 100y=5 | 200y=3 | 300y=1 | 400y=0</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">Leap yr: ÷4 (centuries ÷400 only!)</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">DIRECTION &amp; BLOOD TREE</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Morning Sun: E → Shadow falls W</text>' +
          '<text x="475" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Evening Sun: W → Shadow falls E</text>' +
          '<text x="475" y="145" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Shortest Dist = √(Δx² + Δy²)</text>' +
          '<text x="475" y="168" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">+ Male, − Female | = Spouse | | Parent</text>',
          'Always take smaller angle: if θ &gt; 180°, use (360° − θ)!',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Clock Formula:</strong> <code>θ = |30H − 5.5M|</code>. Hands gain <code>5.5°</code> per minute relative to each other.',
            '<strong>Calendar Repeat:</strong> Leap year repeats in <code>+28</code> yrs; Leap+1 in <code>+6</code>; Leap+2/3 in <code>+11</code> (within same century!).',
            '<strong>Shadow Trick:</strong> Morning shadow on your LEFT ⇒ facing NORTH; on your RIGHT ⇒ facing SOUTH.',
            '<strong>Blood Relations:</strong> Decode backwards from "my" / speaker, marking gender clearly (never guess gender from a name!).'
          ],
          'Angle at <code>3:30</code>: <code>|30(3) − 5.5(30)| = |90 − 165| =</code> <strong>75°</strong>.',
          '<strong>1900</strong> was NOT a leap year (century years must be divisible by <strong>400</strong>, like 2000 &amp; 2400)!'
        );
      }
    },
    {
      match: /seating\s*arrangement|logical\s*puzzle/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 9',
      title: 'Seating Arrangement & Logical Puzzles',
      subtitle: 'Row/circle rules, ranking formula, painted cube cuts & truth-teller strategy.',
      readTime: '3–4 min visual read',
      topics: ['Seating', 'Ranking', 'Cube Cuts', 'Puzzles'],
      html: function () {
        var svg = card(
          'UPSC CSAT Seating Arrangement Ranking and Painted Cube formulas',
          'UPSC CSAT • SEATING, RANKING &amp; LOGICAL PUZZLES',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#5b21b6" font-size="11.2" font-weight="800">SEATING &amp; RANKING</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Total = Left + Right − 1</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="700">Facing CENTRE: Right = Anti-clockwise</text>' +
          '<text x="165" y="145" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="700">Facing OUT: Right = Clockwise</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">"Who" links nearest; "And" links 1st!</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">PAINTED n × n × n CUBE</text>' +
          '<text x="475" y="99" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="800">3 faces (corners): ALWAYS 8</text>' +
          '<text x="475" y="122" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">2 faces (edges): 12 × (n − 2)</text>' +
          '<text x="475" y="145" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">1 face (centers): 6 × (n − 2)²</text>' +
          '<text x="475" y="168" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">0 faces (inner): (n − 2)³</text>',
          'Truth/Liar Puzzles: pick a contradictory pair — one MUST tell truth &amp; one MUST lie!',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Start with Definite Clues:</strong> Fix concrete anchors (ends, exact opposite, 3rd floor) before touching negative clues.',
            '<strong>Connector Trap:</strong> "A is left of B, <em>who</em> is next to C" → <em>who</em> refers to <strong>B</strong>; "<em>and</em>" refers to <strong>A</strong>.',
            '<strong>Minimum Cuts for n³ Pieces:</strong> <code>3(n − 1)</code> total cuts (e.g., 64 cubes ⇒ <code>n=4</code> ⇒ 9 cuts!).',
            '<strong>Truth-Tellers:</strong> Test Case 1 assuming A is truth-teller; if contradiction appears, A is definitely the liar.'
          ],
          'In a <code>4×4×4</code> painted cube: 2-face painted = <code>12(4−2) =</code> <strong>24</strong>; 0-face painted = <code>(4−2)³ =</code> <strong>8</strong>.',
          'Check BOTH clockwise &amp; anti-clockwise possibilities before locking a circular arrangement — hidden symmetry traps appear often!'
        );
      }
    },
    {
      match: /data\s*sufficiency|coding.*decoding/i,
      grade: 'upsc',
      badge: 'UPSC CSAT PAPER II · TOPIC 10',
      title: 'Data Sufficiency & Coding–Decoding',
      subtitle: 'Unique-answer test, Statement I/II independence & EJOTY letter positions.',
      readTime: '3–4 min visual read',
      topics: ['Data Sufficiency', 'EJOTY', 'Reverse Pair', 'Operators'],
      html: function () {
        var svg = card(
          'UPSC CSAT Data Sufficiency decision flow and EJOTY coding',
          'UPSC CSAT • DATA SUFFICIENCY &amp; CODING–DECODING',
          '<rect x="16" y="54" width="298" height="134" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
          '<text x="165" y="75" text-anchor="middle" fill="#991b1b" font-size="11.2" font-weight="800">DATA SUFFICIENCY FLOW</text>' +
          '<text x="165" y="99" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">1. Test Stmt I ALONE (ignore II!)</text>' +
          '<text x="165" y="122" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">2. Test Stmt II ALONE (forget I!)</text>' +
          '<text x="165" y="145" text-anchor="middle" fill="#0f172a" font-size="10.6" font-weight="700">3. Only if BOTH fail → combine I + II</text>' +
          '<text x="165" y="168" text-anchor="middle" fill="#15803d" font-size="10.2" font-weight="800">YES/NO Q: Definite "NO" = SUFFICIENT!</text>' +
          '<rect x="326" y="54" width="298" height="134" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
          '<text x="475" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">CODING POSITION SHORTCUTS</text>' +
          '<text x="475" y="100" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="900">E=5  J=10  O=15  T=20  Y=25</text>' +
          '<text x="475" y="124" text-anchor="middle" fill="#0f172a" font-size="10.8" font-weight="700">Opposite Letter: Left + Right = 27</text>' +
          '<text x="475" y="147" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="700">A↔Z (1+26) | B↔Y (2+25) | M↔N (13+14)</text>' +
          '<text x="475" y="169" text-anchor="middle" fill="#b91c1c" font-size="10.2" font-weight="800">Always apply BODMAS after swapping!</text>',
          'Unique Answer Test: x² = 9 gives x = ±3 ⇒ NOT sufficient unless "x &gt; 0" is stated!',
          236
        );
        return wrapGuide(
          '', '', '', [], svg,
          [
            '<strong>Never Solve Completely:</strong> In Data Sufficiency, stop the instant you know a UNIQUE answer is guaranteed — save 40 seconds!',
            '<strong>Definite "NO" Is Sufficient:</strong> If Question asks "Is x even?" and Statement proves "x is definitely odd", that statement IS sufficient.',
            '<strong>EJOTY Anchor:</strong> Memorize <code>E=5, J=10, O=15, T=20, Y=25</code> and opposite pairs summing to <code>27</code>.',
            '<strong>Mind Contamination:</strong> When testing Statement II, completely erase Statement I from your head!'
          ],
          'Q: What is x? (I) <code>x² = 16</code> → ±4 (not unique). (II) <code>x &gt; 0</code> → infinitely many. Combined I+II → <strong>x = 4 (Both together sufficient!)</strong>',
          'Never treat <code>x² = 16</code> as giving <code>x = 4</code> alone — forgetting the negative root is the most famous UPSC CSAT trap!'
        );
      }
    }
  ]);
})();
