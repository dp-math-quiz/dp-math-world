/* DP MATH WORLD — Zero-to-Hero Visual Study Guides: SSC, RRB & CTET (study-guides-exams.js)
 * Registered into window.DP_STUDY_REGISTER for read-only modal study before any quiz.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  window.DP_STUDY_REGISTER([
    /* TIME & WORK / PIPES */
    {
      match: /time.*work|pipe|cistern/i,
      badge: 'SSC & RRB · SPEED GUIDE',
      title: 'Time & Work / Pipes & Cisterns — Complete Guide',
      subtitle: 'Master the LCM Efficiency method — solve any work or tank problem in 20 seconds!',
      readTime: '5 min read',
      topics: ['Work Rate', 'LCM Method', 'Two Workers', 'Inlet/Outlet Pipes'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The Magic LCM Method (Zero Fractions!)</h4><p>Instead of messy <code>1/10 + 1/15</code> fractions, set <strong>Total Work = LCM of days</strong>!</p></div></div>' +
          '<div class="sr-formula-banner">Work = Efficiency × Time &nbsp;|&nbsp; Together = (x × y) / (x + y) days</div>' +
          '<div class="sr-solved"><h5>✅ Solved Example: A takes 12 days, B takes 18 days. Together?</h5><ol>' +
            '<li>Total Work = LCM(12, 18) = <strong>36 units</strong>.</li>' +
            '<li>Daily Efficiency: A = 36÷12 = <strong>3 units/day</strong> | B = 36÷18 = <strong>2 units/day</strong>.</li>' +
            '<li>Together = 3 + 2 = <strong>5 units/day</strong> ⇒ Time = 36 ÷ 5 = <strong>7.2 days</strong> ✓.</li>' +
          '</ol></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Pipes Trap:</strong> Inlet (filling) pipes are <strong>+ve</strong> efficiency; outlet/leak (emptying) pipes are <strong>−ve</strong> efficiency!</div>' +
        '</section>';
      }
    },

    /* TIME, SPEED, DISTANCE, TRAINS & BOATS */
    {
      match: /speed|distance|train|boat|stream/i,
      badge: 'SSC & RRB · SPEED GUIDE',
      title: 'Speed, Distance, Trains & Boats — Complete Guide',
      subtitle: 'Unit conversions, relative speed, platform crossing & downstream/upstream rules.',
      readTime: '5–6 min read',
      topics: ['5/18 Trick', 'Average Speed', 'Relative Speed', 'Trains & Boats'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Golden Speed &amp; Conversion Rules</h4></div></div>' +
          '<div class="sr-formula-banner">km/h → m/s: × 5/18 &nbsp;|&nbsp; m/s → km/h: × 18/5</div>' +
          '<table class="sr-table"><thead><tr><th>Case</th><th>Formula / Distance</th></tr></thead><tbody>' +
            '<tr><td><strong>Equal Distance Avg Speed</strong></td><td>2xy / (x + y) &nbsp;(NOT (x+y)/2!)</td></tr>' +
            '<tr><td><strong>Same Direction Relative Speed</strong></td><td>|S₁ − S₂|</td></tr>' +
            '<tr><td><strong>Opposite Direction Relative Speed</strong></td><td>S₁ + S₂</td></tr>' +
            '<tr><td><strong>Train Crossing Pole / Person</strong></td><td>Distance = Train Length only</td></tr>' +
            '<tr><td><strong>Train Crossing Platform / Bridge</strong></td><td>Distance = Train Length + Platform Length</td></tr>' +
            '<tr><td><strong>Boat Downstream / Upstream</strong></td><td>Down = u + v &nbsp;|&nbsp; Up = u − v</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-solved"><h5>✅ Example: Convert 90 km/h to m/s</h5><p><code>90 × 5/18 = 5 × 5 = 25 m/s</code> ✓</p></div>' +
        '</section>';
      }
    },

    /* AVERAGE, MIXTURE & ALLIGATION */
    {
      match: /average|mixture|alligation/i,
      badge: 'SSC & RRB · SHORTCUT GUIDE',
      title: 'Averages, Mixtures & Alligation — Complete Guide',
      subtitle: 'Sum tricks, replacement rules & the cross-diagram alligation shortcut.',
      readTime: '5 min read',
      topics: ['Average Shift', 'Weighted Avg', 'Alligation Cross'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Fast Average &amp; Alligation Rules</h4></div></div>' +
          '<div class="sr-formula-banner">Average = Sum ÷ Count &nbsp;|&nbsp; Cheaper : Dearer = (D − M) : (M − C)</div>' +
          '<div class="sr-callout is-gold"><strong>Shortcut Rule:</strong> If EVERY number increases by <em>k</em>, the average increases by <em>k</em>. If every number is multiplied by <em>k</em>, average multiplies by <em>k</em>!</div>' +
          '<div class="sr-solved"><h5>✅ Alligation Example</h5><p>Mix ₹40/kg rice with ₹60/kg rice to get ₹48/kg.<br>Ratio = (60 − 48) : (48 − 40) = <strong>12 : 8 = 3 : 2</strong> ✓</p></div>' +
        '</section>';
      }
    },

    /* NUMBER SYSTEM, SIMPLIFICATION, LCM/HCF FOR EXAMS */
    {
      match: /number\s*system|simplification|bodmas|lcm|hcf|we the travellers|large number|place value|whole number|prime time|factor|multiple/i,
      badge: 'NUMBER SYSTEM · ZERO-TO-HERO',
      title: 'Number System, Place Value, BODMAS & Divisibility',
      subtitle: 'Complete basics: Indian/International place value, divisibility rules, BODMAS & HCF/LCM.',
      readTime: '6–7 min read',
      topics: ['Place Value', 'Divisibility Rules', 'BODMAS', 'HCF × LCM'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Quick Divisibility Test Table</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Divisor</th><th>Fast Test Rule</th></tr></thead><tbody>' +
            '<tr><td><strong>2 / 5 / 10</strong></td><td>Last digit even / 0 or 5 / 0</td></tr>' +
            '<tr><td><strong>3 &amp; 9</strong></td><td>Sum of digits divisible by 3 / 9</td></tr>' +
            '<tr><td><strong>4 &amp; 8</strong></td><td>Last 2 digits ÷ 4 / Last 3 digits ÷ 8</td></tr>' +
            '<tr><td><strong>6</strong></td><td>Divisible by BOTH 2 and 3</td></tr>' +
            '<tr><td><strong>11</strong></td><td>(Sum of odd-place digits) − (Sum of even-place digits) = 0 or multiple of 11</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-formula-banner">BODMAS: Brackets → Orders → Division/Multiplication → Addition/Subtraction</div>' +
          '<div class="sr-callout is-blue"><strong>Place Value Bridge:</strong> 1 Lakh = 10⁵ (100 Thousand) · 10 Lakh = 1 Million (10⁶) · 1 Crore = 10⁷ (10 Million)!</div>' +
          '<div class="sr-callout is-gold"><strong>HCF vs LCM:</strong> HCF = common primes, lowest power (≤ numbers) · LCM = all primes, highest power (≥ numbers) · <strong>HCF × LCM = a × b</strong> (for 2 numbers).</div>' +
        '</section>';
      }
    },

    /* REASONING & MENTAL ABILITY */
    {
      match: /reasoning|coding|analogy|direction|blood|odd|syllogism|non-verbal|ranking|seating|series|clock|calendar/i,
      badge: 'SSC & RRB REASONING · VISUAL GUIDE',
      title: 'Reasoning & Mental Ability — Complete Cheat Sheet',
      subtitle: 'EJOTY letter codes, opposite letters, directions, blood relations & clock/calendar formulas.',
      readTime: '6 min read',
      topics: ['EJOTY (A–Z)', 'Opposite Pairs', 'Directions', 'Blood Relations', 'Clock Angle'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Alphabet Coding &amp; Clock/Direction Tricks</h4></div></div>' +
          '<div class="sr-formula-banner">E=5 · J=10 · O=15 · T=20 · Y=25 &nbsp;|&nbsp; Clock Angle = |30H − 5.5M|</div>' +
          '<div class="sr-two-col">' +
            '<div class="sr-mini-card is-blue"><h5>Opposite Letter Sum = 27</h5><p>A↔Z (1+26), B↔Y (2+25), C↔X, D↔W, M↔N (13+14). Always subtract from 27!</p></div>' +
            '<div class="sr-mini-card is-amber"><h5>Directions &amp; Pythagoras</h5><p>N↑ S↓ E→ W←. Right turn from N = E. Shortest distance = <code>√(dx² + dy²)</code>.</p></div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>Blood Relations Tip:</strong> Draw a mini family tree (+ male, − female, = married couple, | child). Always solve backwards from “my”!</div>' +
        '</section>';
      }
    },

    /* CTET PEDAGOGY */
    {
      match: /pedagog|cdp|child|learning|teaching|ctet/i,
      badge: 'CTET PAPER II · HIGH-YIELD GUIDE',
      title: 'Mathematics & Child Pedagogy — Complete Visual Guide',
      subtitle: 'Piaget, Vygotsky, Bruner CPA, Van Hiele Geometry levels & error diagnosis.',
      readTime: '6–7 min read',
      topics: ['Piaget 4 Stages', 'Vygotsky ZPD', 'CPA Model', 'Van Hiele', 'Assessment'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Top Exam Theorists &amp; Models</h4></div></div>' +
          '<table class="sr-table"><thead><tr><th>Theorist / Model</th><th>Core Idea to Remember</th></tr></thead><tbody>' +
            '<tr><td><strong>Piaget</strong></td><td>4 stages: Sensorimotor (0–2) → Pre-operational (2–7) → Concrete (7–11) → Formal (11+)</td></tr>' +
            '<tr><td><strong>Vygotsky</strong></td><td>Social constructivism: <strong>ZPD</strong> (Zone of Proximal Development) + <strong>Scaffolding</strong></td></tr>' +
            '<tr><td><strong>Bruner (CPA)</strong></td><td><strong>Concrete → Pictorial → Abstract</strong> (physical blocks → drawing → formula)</td></tr>' +
            '<tr><td><strong>Van Hiele</strong></td><td>Geometry levels: Visualization → Analysis → Informal Deduction → Deduction → Rigor</td></tr>' +
            '<tr><td><strong>NCF 2005 Goal</strong></td><td><strong>Mathematisation</strong> of the child’s thought process (NOT rote memorisation!)</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-callout is-red"><strong>⚠️ CTET Option Trap:</strong> Reject options promoting <em>rote learning, punishment, fear, or gender stereotypes</em>. Always pick <strong>diagnostic, hands-on, inclusive, real-life</strong> options!</div>' +
        '</section>';
      }
    },

    /* ENGLISH, GA, SST, SCIENCE, POLITY, HISTORY, GEOGRAPHY */
    {
      match: /english|grammar|comprehension|synonym|antonym|idiom|vocabulary|sst|social|history|geography|polity|civics|economy|science|general\s*awareness|gk|culture|computer/i,
      badge: 'COMPETITIVE EXAM · STRATEGY & STUDY GUIDE',
      title: 'High-Accuracy Exam Study & Elimination Guide',
      subtitle: 'Core subject rules, elimination tactics, keyword traps & memory anchors.',
      readTime: '5 min read',
      topics: ['Grammar Rules', 'Keyword Traps', '50-50 Elimination', 'Timer Pacing'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Smart Reading &amp; 50–50 Elimination Method</h4></div></div>' +
          '<div class="sr-steps">' +
            '<div><b>Step 1</b> Read the question fully — circle trap words: <strong>NOT, EXCEPT, INCORRECT, FIRST, ONLY, ALL, ALWAYS</strong>.</div>' +
            '<div><b>Step 2</b> Cancel the 2 clearly wrong options first — your accuracy jumps from <strong>25% → 50%</strong> immediately!</div>' +
            '<div><b>Step 3</b> For English Grammar: check <strong>Subject-Verb Agreement</strong>, <strong>Tense consistency</strong>, and <strong>Prepositions</strong> first.</div>' +
            '<div><b>Step 4</b> Review every wrong answer right after the quiz — writing 1 short line locks it into long-term memory.</div>' +
          '</div>' +
          '<div class="sr-callout is-gold"><strong>⏱ Timer Strategy:</strong> Never spend more than 35 seconds stuck on one MCQ. Mark/guess logically if no negative marking, or skip wisely when negative marking (−0.33 / −0.5) applies!</div>' +
        '</section>';
      }
    }
  ]);
})();
