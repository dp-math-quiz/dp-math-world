/* DP MATH WORLD — Zero-to-Hero Visual Study Guides: SSC, RRB & CTET (study-guides-exams.js)
 * Complete visual guides with custom SVG diagrams, step-by-step solved examples,
 * exam traps, and tap-to-reveal self-check questions.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  function checks(items) {
    return items.map(function (c, i) {
      return '<details class="sr-check"><summary>Q' + (i + 1) + '. ' + c[0] + '</summary><p><strong>' + c[1] + '</strong> ' + c[2] + '</p></details>';
    }).join('');
  }

  window.DP_STUDY_REGISTER([
    /* 1. TIME & WORK / PIPES */
    {
      match: /time.*work|pipe|cistern/i,
      badge: 'SSC & RRB · VISUAL SPEED GUIDE',
      title: 'Time & Work / Pipes & Cisterns — Visual Guide',
      subtitle: 'Master the LCM Efficiency method — solve any work or tank problem in 20 seconds!',
      readTime: '6 min read',
      topics: ['LCM Bar SVG', 'Efficiency', 'Two Workers', 'Inlet/Outlet Pipes'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The Magic LCM Method (Zero Fractions!)</h4><p>Set <strong>Total Work = LCM of days</strong> instead of messy fractions!</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 125" width="100%" role="img" aria-label="LCM Efficiency bar diagram">' +
            '<rect x="35" y="18" width="570" height="32" rx="8" fill="#0f234c"/><text x="320" y="39" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">Total Work = LCM(12, 18) = 36 units</text>' +
            '<rect x="35" y="64" width="342" height="28" rx="7" fill="#2563eb"/><text x="206" y="83" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">A = 36 ÷ 12 = 3 units/day</text>' +
            '<rect x="383" y="64" width="222" height="28" rx="7" fill="#16a34a"/><text x="494" y="83" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">B = 36 ÷ 18 = 2 units/day</text>' +
            '<text x="320" y="114" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Together = 3 + 2 = 5 units/day  ⇒  36 ÷ 5 = 7.2 days ✓</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">Work = Efficiency × Time &nbsp;|&nbsp; Together = (x × y) / (x + y) days</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Pipes Trap:</strong> Inlet (filling) pipes are <strong>+ve</strong> efficiency; outlet/leak (emptying) pipes are <strong>−ve</strong> efficiency!</div>' +
          checks([
            ['A fills a tank in 6 hrs, B empties it in 12 hrs. Both open — time to fill?', 'Answer: 12 hours!', 'LCM = 12. Net = +2 − 1 = +1 unit/hr ⇒ 12 ÷ 1 = 12 hrs.'],
            ['A takes 10 days, B takes 15 days. Working together?', 'Answer: 6 days!', '(10 × 15) ÷ (10 + 15) = 150 ÷ 25 = 6 days.']
          ]) +
        '</section>';
      }
    },

    /* 2. TIME, SPEED, DISTANCE, TRAINS & BOATS */
    {
      match: /speed|distance|train|boat|stream/i,
      badge: 'SSC & RRB · VISUAL SPEED GUIDE',
      title: 'Speed, Distance, Trains & Boats — Visual Guide',
      subtitle: 'Train crossing SVG, 5/18 conversion, relative speed & downstream/upstream rules.',
      readTime: '6 min read',
      topics: ['Train Crossing SVG', '5/18 Trick', 'Relative Speed', 'Boats & Streams'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Train Crossing a Platform (Visual Distance Rule!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Train length plus platform length equals total distance">' +
            '<rect x="35" y="34" width="190" height="36" rx="8" fill="#2563eb"/><text x="130" y="57" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">Train (L₁)</text>' +
            '<rect x="225" y="54" width="290" height="22" rx="4" fill="#d97706"/><text x="370" y="70" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">Platform / Bridge (L₂)</text>' +
            '<line x1="35" y1="90" x2="515" y2="90" stroke="#0f172a" stroke-width="2.4"/><polygon points="35,90 47,84 47,96" fill="#0f172a"/><polygon points="515,90 503,84 503,96" fill="#0f172a"/>' +
            '<text x="275" y="110" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">Total Distance = L₁ + L₂ (Pole only = L₁!)</text>' +
            '<rect x="530" y="28" width="95" height="58" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
            '<text x="577" y="51" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">BOAT:</text>' +
            '<text x="577" y="66" text-anchor="middle" fill="#15803d" font-size="10">Down: u+v</text><text x="577" y="80" text-anchor="middle" fill="#15803d" font-size="10">Up: u−v</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">km/h → m/s: × 5/18 &nbsp;|&nbsp; m/s → km/h: × 18/5</div>' +
          '<table class="sr-table"><thead><tr><th>Case</th><th>Formula</th></tr></thead><tbody>' +
            '<tr><td><strong>Equal Distance Avg Speed</strong></td><td>2xy / (x + y) &nbsp;(NOT (x+y)/2!)</td></tr>' +
            '<tr><td><strong>Same / Opposite Direction</strong></td><td>Same: |S₁ − S₂| &nbsp;|&nbsp; Opposite: S₁ + S₂</td></tr>' +
          '</tbody></table>' +
          checks([
            ['Convert 72 km/h to m/s.', 'Answer: 20 m/s!', '72 × 5/18 = 4 × 5 = 20 m/s.'],
            ['A 150 m train crosses a 250 m platform in 20 s. Speed?', 'Answer: 20 m/s (72 km/h)!', 'Total distance = 150 + 250 = 400 m ⇒ 400 ÷ 20 = 20 m/s.']
          ]) +
        '</section>';
      }
    },

    /* 3. AVERAGE, MIXTURE & ALLIGATION */
    {
      match: /average|mixture|alligation/i,
      badge: 'SSC & RRB · SHORTCUT GUIDE',
      title: 'Averages, Mixtures & Alligation — Visual Guide',
      subtitle: 'Cross-diagram alligation SVG, sum tricks & replacement rules.',
      readTime: '5 min read',
      topics: ['Alligation Cross SVG', 'Average Shift', 'Weighted Avg'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The Cross-Diagram Alligation Rule (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 145" width="100%" role="img" aria-label="Alligation cross diagram mixing 40 and 60 to get 48">' +
            '<rect x="130" y="14" width="90" height="34" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="175" y="36" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">₹40 (C)</text>' +
            '<rect x="420" y="14" width="90" height="34" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="465" y="36" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">₹60 (D)</text>' +
            '<line x1="220" y1="40" x2="290" y2="66" stroke="#475569" stroke-width="2"/><line x1="420" y1="40" x2="350" y2="66" stroke="#475569" stroke-width="2"/>' +
            '<circle cx="320" cy="74" r="24" fill="#0f234c" stroke="#f59e0b" stroke-width="2.5"/><text x="320" y="79" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="900">₹48</text>' +
            '<line x1="294" y1="88" x2="215" y2="112" stroke="#16a34a" stroke-width="2.4"/><line x1="346" y1="88" x2="425" y2="112" stroke="#16a34a" stroke-width="2.4"/>' +
            '<rect x="115" y="102" width="110" height="30" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="170" y="122" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">60−48 = 12</text>' +
            '<rect x="415" y="102" width="110" height="30" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="470" y="122" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">48−40 = 8</text>' +
            '<text x="320" y="128" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">Ratio = 12 : 8 = 3 : 2 ✓</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-gold"><strong>Average Shift Rule:</strong> If EVERY number increases by <em>k</em>, the average increases by <em>k</em>. If multiplied by <em>k</em>, average multiplies by <em>k</em>!</div>' +
          checks([
            ['Average of 5 numbers is 20. If each increases by 4, new average?', 'Answer: 24!', '20 + 4 = 24 instantly!']
          ]) +
        '</section>';
      }
    },

    /* 4. NUMBER SYSTEM, BODMAS & DIVISIBILITY */
    {
      match: /number\s*system|simplification|bodmas|lcm|hcf|we the travellers|large number|place value|whole number|prime time|factor|multiple/i,
      badge: 'NUMBER SYSTEM · ZERO-TO-HERO',
      title: 'Number System, BODMAS & Divisibility — Visual Guide',
      subtitle: 'BODMAS order SVG, divisibility rules table, Indian/International place value & HCF/LCM.',
      readTime: '6–7 min read',
      topics: ['BODMAS SVG', 'Divisibility Rules', 'Place Value', 'HCF × LCM'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>BODMAS Priority Ladder (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 84" width="100%" role="img" aria-label="BODMAS execution order">' +
            '<rect x="18" y="20" width="90" height="44" rx="10" fill="#dc2626"/><text x="63" y="42" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">B</text><text x="63" y="57" text-anchor="middle" fill="#fee2e2" font-size="9.5">Brackets</text>' +
            '<text x="119" y="47" text-anchor="middle" fill="#334155" font-size="16" font-weight="900">→</text>' +
            '<rect x="130" y="20" width="90" height="44" rx="10" fill="#ea580c"/><text x="175" y="42" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">O</text><text x="175" y="57" text-anchor="middle" fill="#ffedd5" font-size="9.5">Orders / √</text>' +
            '<text x="231" y="47" text-anchor="middle" fill="#334155" font-size="16" font-weight="900">→</text>' +
            '<rect x="242" y="20" width="175" height="44" rx="10" fill="#2563eb"/><text x="329" y="42" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">D / M (Left→Right)</text><text x="329" y="57" text-anchor="middle" fill="#dbeafe" font-size="9.5">Divide &amp; Multiply</text>' +
            '<text x="428" y="47" text-anchor="middle" fill="#334155" font-size="16" font-weight="900">→</text>' +
            '<rect x="440" y="20" width="180" height="44" rx="10" fill="#16a34a"/><text x="530" y="42" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">A / S (Left→Right)</text><text x="530" y="57" text-anchor="middle" fill="#dcfce7" font-size="9.5">Add &amp; Subtract</text>' +
          '</svg></div>' +
          '<table class="sr-table"><thead><tr><th>Divisor</th><th>Fast Test Rule</th></tr></thead><tbody>' +
            '<tr><td><strong>2 / 5 / 10</strong></td><td>Last digit even / 0 or 5 / 0</td></tr>' +
            '<tr><td><strong>3 &amp; 9</strong></td><td>Sum of digits divisible by 3 / 9</td></tr>' +
            '<tr><td><strong>4 &amp; 8</strong></td><td>Last 2 digits ÷ 4 / Last 3 digits ÷ 8</td></tr>' +
            '<tr><td><strong>6</strong></td><td>Divisible by BOTH 2 and 3</td></tr>' +
            '<tr><td><strong>11</strong></td><td>(Odd-place sum) − (Even-place sum) = 0 or multiple of 11</td></tr>' +
          '</tbody></table>' +
          checks([
            ['Evaluate: 20 − 6 ÷ 2 × 3', 'Answer: 11!', '6 ÷ 2 = 3; 3 × 3 = 9; 20 − 9 = 11 (NOT 20 − 1 = 19!).'],
            ['Is 72,819 divisible by 9?', 'Answer: YES!', '7+2+8+1+9 = 27, which is divisible by 9!']
          ]) +
        '</section>';
      }
    },

    /* 5. REASONING & MENTAL ABILITY */
    {
      match: /reasoning|coding|analogy|direction|blood|odd|syllogism|non-verbal|ranking|seating|series|clock|calendar/i,
      badge: 'SSC & RRB REASONING · VISUAL GUIDE',
      title: 'Reasoning & Mental Ability — Visual Cheat Sheet',
      subtitle: 'Compass Rose SVG, EJOTY codes, opposite letters, blood relations & clock angle.',
      readTime: '6 min read',
      topics: ['Directions SVG', 'EJOTY (A–Z)', 'Opposite = 27', 'Clock Angle'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Compass Rose &amp; Shortest Distance (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 135" width="100%" role="img" aria-label="Compass rose and 3-4-5 direction distance">' +
            '<line x1="120" y1="18" x2="120" y2="118" stroke="#0f172a" stroke-width="2.4"/><line x1="70" y1="68" x2="170" y2="68" stroke="#0f172a" stroke-width="2.4"/>' +
            '<text x="120" y="13" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="900">N ↑</text>' +
            '<text x="120" y="131" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="900">S ↓</text>' +
            '<text x="180" y="72" fill="#15803d" font-size="12" font-weight="900">E →</text>' +
            '<text x="58" y="72" text-anchor="end" fill="#b45309" font-size="12" font-weight="900">← W</text>' +
            '<line x1="300" y1="108" x2="300" y2="34" stroke="#2563eb" stroke-width="2.6"/><line x1="300" y1="34" x2="410" y2="34" stroke="#16a34a" stroke-width="2.6"/>' +
            '<line x1="300" y1="108" x2="410" y2="34" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/>' +
            '<text x="275" y="74" fill="#1e3a8a" font-size="11.5" font-weight="800">3 km</text><text x="355" y="25" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="800">4 km</text><text x="372" y="84" fill="#dc2626" font-size="12" font-weight="900">5 km</text>' +
            '<rect x="460" y="22" width="160" height="88" rx="10" fill="#0f234c"/><text x="540" y="52" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">E=5 J=10 O=15</text><text x="540" y="74" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">T=20 Y=25</text><text x="540" y="96" text-anchor="middle" fill="#93c5fd" font-size="10.5">Opposite sum = 27</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">Clock Angle = |30H − 5.5M|</div>' +
          checks([
            ['Find the angle between clock hands at 3:00.', 'Answer: 90°!', '|30×3 − 5.5×0| = 90°.'],
            ['Which letter is opposite to G (7th letter)?', 'Answer: T (20th)!', '27 − 7 = 20 = T.']
          ]) +
        '</section>';
      }
    },

    /* 6. CTET PEDAGOGY */
    {
      match: /pedagog|cdp|child|learning|teaching|ctet/i,
      badge: 'CTET PAPER II · VISUAL HIGH-YIELD GUIDE',
      title: 'Mathematics & Child Pedagogy — Visual Guide',
      subtitle: 'Bruner CPA staircase SVG, Piaget, Vygotsky ZPD, Van Hiele & NCF 2005.',
      readTime: '6–7 min read',
      topics: ['CPA Staircase SVG', 'Piaget', 'Vygotsky ZPD', 'Van Hiele'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Bruner’s CPA Learning Staircase (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Concrete Pictorial Abstract staircase">' +
            '<rect x="35" y="72" width="170" height="36" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="120" y="95" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">1. Concrete (Objects)</text>' +
            '<rect x="235" y="44" width="170" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="320" y="80" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">2. Pictorial (Draw)</text>' +
            '<rect x="435" y="16" width="170" height="92" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="520" y="66" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">3. Abstract (Formula)</text>' +
          '</svg></div>' +
          '<table class="sr-table"><thead><tr><th>Theorist / Model</th><th>Core Exam Keyword</th></tr></thead><tbody>' +
            '<tr><td><strong>Piaget</strong></td><td>Sensorimotor (0–2) → Pre-op (2–7) → Concrete (7–11) → Formal (11+)</td></tr>' +
            '<tr><td><strong>Vygotsky</strong></td><td><strong>ZPD</strong> + <strong>Scaffolding</strong> (social learning)</td></tr>' +
            '<tr><td><strong>Van Hiele</strong></td><td>Visualization → Analysis → Informal Deduction → Deduction → Rigor</td></tr>' +
            '<tr><td><strong>NCF 2005</strong></td><td><strong>Mathematisation</strong> of child’s thinking (NOT rote memorisation!)</td></tr>' +
          '</tbody></table>' +
          checks([
            ['According to NCF 2005, what is the main goal of school maths?', 'Mathematisation of thinking!', 'Never rote memorisation or speed drills alone.']
          ]) +
        '</section>';
      }
    },

    /* 7. ENGLISH, GA, SST, SCIENCE */
    {
      match: /english|grammar|comprehension|synonym|antonym|idiom|vocabulary|sst|social|history|geography|polity|civics|economy|science|general\s*awareness|gk|culture|computer/i,
      badge: 'COMPETITIVE EXAM · STRATEGY VISUAL GUIDE',
      title: 'High-Accuracy Exam Study & Elimination Guide',
      subtitle: '50–50 Elimination Funnel SVG, grammar checks, keyword traps & timer pacing.',
      readTime: '5 min read',
      topics: ['Elimination SVG', 'Keyword Traps', 'Grammar Rules', 'Timer Pacing'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The 50–50 Elimination Funnel (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 105" width="100%" role="img" aria-label="50-50 elimination funnel from 4 options to 1 answer">' +
            '<rect x="20" y="26" width="150" height="52" rx="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="95" y="49" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">4 Options</text><text x="95" y="67" text-anchor="middle" fill="#b91c1c" font-size="11">25% blind chance</text>' +
            '<text x="190" y="57" text-anchor="middle" fill="#475569" font-size="18" font-weight="900">→</text>' +
            '<rect x="210" y="26" width="180" height="52" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="300" y="49" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">Cut 2 Clearly Wrong</text><text x="300" y="67" text-anchor="middle" fill="#b45309" font-size="11">Jumps to 50% accuracy!</text>' +
            '<text x="410" y="57" text-anchor="middle" fill="#475569" font-size="18" font-weight="900">→</text>' +
            '<rect x="430" y="26" width="190" height="52" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="525" y="49" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">Pick Best Match ✓</text><text x="525" y="67" text-anchor="middle" fill="#15803d" font-size="11">Check NOT / EXCEPT / ONLY</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-gold"><strong>⏱ Timer Strategy:</strong> Never stall over 35s on one MCQ. Always check <strong>Subject–Verb Agreement</strong>, <strong>Tense</strong>, and <strong>Prepositions</strong> first in English!</div>' +
        '</section>';
      }
    }
  ]);
})();
