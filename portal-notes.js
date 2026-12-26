/* DP MATH WORLD — Universal Pre-Quiz Study Notes & Revision Cards (portal-notes.js)
 * Automatically displays a crisp "Quick Study — Key Concepts & Formulas" card
 * BEFORE starting ANY quiz inside #studentBriefingCard:
 *   CBSE Classes 5, 6, 7, 8, 9, 10 + SSC + CTET + RRB (50+ topic cards!).
 * Non-blocking: students can revise first OR jump straight to the quiz.
 */
(function () {
  'use strict';

  var CARDS = [
    { k: /we the travellers|large number|place value|number system|knowing our numbers|whole number|real number|simplification|lcm|hcf|prime time|factors|multiple/i,
      t: 'Number System, Place Value, Factors & LCM/HCF',
      f: ['Place value: 1 Lakh = 10⁵ · 1 Crore = 10⁷ · 1 Million = 10⁶.', 'HCF × LCM = Product of the two numbers (for any two numbers).', 'Prime numbers have exactly 2 factors (1 and itself); 2 is the only even prime.'],
      ex: 'LCM(12, 18) = 36 and HCF(12, 18) = 6 ⇒ 36 × 6 = 216 = 12 × 18.',
      tip: '1 is neither prime nor composite. Check divisibility by 3 using sum of digits!' },

    { k: /fraction/i,
      t: 'Fractions — Operations & Simplification',
      f: ['Like fractions: add/subtract numerators directly.', 'Unlike fractions: take LCM of denominators first.', 'a/b ÷ c/d = a/b × d/c (invert the second fraction!).'],
      ex: '2/3 + 1/6 = 4/6 + 1/6 = 5/6 · (3/4) ÷ (1/2) = (3/4) × 2 = 3/2.',
      tip: 'Always reduce final answer to lowest terms using HCF.' },

    { k: /decimal/i,
      t: 'Decimals — Place Value & Operations',
      f: ['Line up the decimal points before adding or subtracting.', 'Multiplying by 10/100 shifts the decimal right by 1/2 places.', 'Dividing by 10/100 shifts the decimal left by 1/2 places.'],
      ex: '0.25 = 25/100 = 1/4 · 3.4 × 1.2 = 4.08 (1+1 = 2 decimal places).',
      tip: 'Count total decimal digits carefully when multiplying decimals!' },

    { k: /integer/i,
      t: 'Integers — Number Line & Sign Rules',
      f: ['Moving right on the number line adds (+); moving left subtracts (−).', 'Same signs multiply/divide to (+); opposite signs to (−).', 'a − (−b) = a + b.'],
      ex: '−5 + 8 = +3 · (−4) × (−6) = +24 · (−18) ÷ 3 = −6.',
      tip: 'On the number line, −2 is GREATER than −7 (it sits further right!).' },

    { k: /percentage|percent/i,
      t: 'Percentage Shortcuts & Conversions',
      f: ['x% of y = (x × y) / 100 · % Change = (Change / Original) × 100.', 'Key values: 25% = 1/4 · 20% = 1/5 · 50% = 1/2 · 12.5% = 1/8 · 33⅓% = 1/3.', 'Successive changes a%, b%: net = a + b + (ab/100)%.'],
      ex: '20% of 350 = 70 · +10% then −10% = −1% net change.',
      tip: 'Base of % change is ALWAYS the original value, never the new value!' },

    { k: /profit|loss|discount/i,
      t: 'Profit, Loss & Discount',
      f: ['Profit = SP − CP · Profit% = (Profit / CP) × 100.', 'Loss = CP − SP · Loss% = (Loss / CP) × 100.', 'Discount = MP − SP · Discount% = (Discount / MP) × 100.'],
      ex: 'CP = ₹400, SP = ₹460 ⇒ Profit = ₹60 ⇒ (60/400) × 100 = 15%.',
      tip: 'Profit/Loss % is always on CP; Discount % is always on Marked Price (MP)!' },

    { k: /interest|instalment|depreciation/i,
      t: 'Simple & Compound Interest',
      f: ['SI = (P × R × T) / 100 · Amount = P + SI.', 'CI Amount: A = P(1 + R/100)ᵀ · CI = A − P.', '2-year CI − SI difference = P(R/100)².'],
      ex: 'P=₹2000, R=10%, T=2 ⇒ SI = ₹400 · CI = ₹420 (diff = ₹20).',
      tip: 'For 1 year compounded annually, SI and CI are equal!' },

    { k: /ratio|proportion|partnership|age|unitary/i,
      t: 'Ratio, Proportion & Ages',
      f: ['If a:b = c:d, then a × d = b × c (product of extremes = means).', 'Dividing amount T in ratio a:b gives aT/(a+b) and bT/(a+b).', 'Inverse proportion: x₁y₁ = x₂y₂.'],
      ex: '₹600 in 2:3 ⇒ parts are (2/5)×600 = ₹240 and ₹360.',
      tip: 'Always convert both quantities to the same unit before finding ratio!' },

    { k: /average|mixture|alligation/i,
      t: 'Averages, Mixtures & Alligation',
      f: ['Average = Sum of observations / Number of observations.', 'Sum = Average × Count.', 'Alligation ratio (cheaper : dearer) = (D − M) : (M − C).'],
      ex: 'Average of 10, 20, 30, 40 = 100/4 = 25.',
      tip: 'If every value increases by k, the average also increases by k!' },

    { k: /time.*work|pipe|cistern/i,
      t: 'Time & Work / Pipes & Cisterns',
      f: ['Work rate = 1 / Days taken.', 'A (x days) and B (y days) together = xy / (x + y) days.', 'Use LCM of days as total work units to avoid fractions!'],
      ex: 'A=10 days, B=15 days ⇒ together = 150/25 = 6 days.',
      tip: 'Inlet pipes add (+) work; outlet/leak pipes subtract (−) work.' },

    { k: /speed|distance|train|boat|stream/i,
      t: 'Time, Speed, Distance, Trains & Boats',
      f: ['Distance = Speed × Time · Average speed (equal dist.) = 2xy/(x+y).', 'km/h → m/s: multiply by 5/18 · m/s → km/h: multiply by 18/5.', 'Boats: Downstream = u + v · Upstream = u − v.'],
      ex: '72 km/h = 72 × 5/18 = 20 m/s.',
      tip: 'Train crossing a platform travels (Train Length + Platform Length)!' },

    { k: /perimeter|area|mensuration|volume|surface|solid|prism|cylinder|cone|sphere|cube/i,
      t: 'Perimeter, Area, Surface Area & Volume',
      f: ['Rectangle: P = 2(l+b), A = l×b · Triangle: A = ½×b×h · Circle: C = 2πr, A = πr².', 'Cuboid: V = lbh, TSA = 2(lb+bh+hl) · Cube: V = a³, TSA = 6a².', 'Cylinder V = πr²h · Cone V = ⅓πr²h, CSA = πrl · Sphere SA = 4πr², V = ⁴⁄₃πr³.'],
      ex: 'r = 7 cm (π=22/7) ⇒ Circumference = 44 cm, Area = 154 cm².',
      tip: 'Check units: Length (cm), Area (cm²), Volume (cm³)!' },

    { k: /angle|lines|parallel|transversal|symmetry|turn|rotation|mirror/i,
      t: 'Lines, Angles & Symmetry',
      f: ['Linear pair sums to 180° · Vertically opposite angles are equal.', 'Complementary = sum 90° · Supplementary = sum 180°.', 'Parallel lines: corresponding & alternate interior angles are equal.'],
      ex: 'If one angle in a linear pair is 65°, the other = 180° − 65° = 115°.',
      tip: 'Co-interior (same side) angles add up to 180°, not equal!' },

    { k: /triangle|congruen|similar|intersecting|pythagor|height/i,
      t: 'Triangles — Angle Sum, Congruence & Similarity',
      f: ['Angle sum of a triangle = 180° · Exterior angle = sum of 2 interior opposite angles.', 'Pythagoras (right △): h² = b² + p² (triples: 3-4-5, 5-12-13, 6-8-10).', 'Similar △: side ratio a:b ⇒ area ratio a²:b².'],
      ex: 'Right triangle legs 6 and 8 ⇒ hypotenuse = √(36+64) = 10.',
      tip: 'Triangle inequality: sum of any 2 sides MUST be greater than the 3rd!' },

    { k: /circle|chord|tangent|arc|sector|cyclic/i,
      t: 'Circles, Chords, Tangents & Sectors',
      f: ['Perpendicular from centre bisects the chord · Tangent ⊥ radius (90°).', 'Sector Area = (θ/360)πr² · Arc Length = (θ/360)2πr.', 'Inscribed angle = ½ × central angle · Semicircle angle = 90°.'],
      ex: 'External tangents PA = PB · If d=13, r=5 ⇒ tangent = 12 cm.',
      tip: 'In a cyclic quadrilateral, opposite angles sum to 180°!' },

    { k: /quadrilateral|polygon|parallelogram|rhombus|trapezium|shape/i,
      t: 'Quadrilaterals & Polygons',
      f: ['Interior angle sum of n-gon = (n − 2) × 180°.', 'Exterior angle sum of ANY convex polygon = 360°.', 'Trapezium Area = ½(a + b)h · Rhombus Area = ½ × d₁ × d₂.'],
      ex: 'Regular hexagon (n=6): sum = 4×180° = 720°, each angle = 120°.',
      tip: 'Each exterior angle of a regular n-gon = 360° / n!' },

    { k: /algebra|expression|equation|polynomial|linear|quadratic|identit|factoris|surd|exponent|power/i,
      t: 'Algebra, Equations, Polynomials & Exponents',
      f: ['(a+b)² = a²+2ab+b² · (a−b)² = a²−2ab+b² · a²−b² = (a+b)(a−b).', 'Laws of exponents: aᵐ·aⁿ = aᵐ⁺ⁿ · aᵐ/aⁿ = aᵐ⁻ⁿ · a⁰ = 1.', 'Quadratic x²+bx+c=0: Discriminant D = b²−4ac; D=0 ⇒ equal roots.'],
      ex: '102 × 98 = (100+2)(100−2) = 10000 − 4 = 9996.',
      tip: 'When transposing across “=”, change + to −, × to ÷!' },

    { k: /arithmetic progression|sequence|pattern|series|progressions/i,
      t: 'Arithmetic Progressions & Number Patterns',
      f: ['aₙ = a + (n − 1)d · Common difference d = a₂ − a₁.', 'Sum Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l).', 'Sum of first n naturals = n(n+1)/2 · first n odds = n².'],
      ex: 'AP 3, 7, 11,… ⇒ a₁₀ = 3 + 9×4 = 39.',
      tip: 'Check if d stays identical between every consecutive pair!' },

    { k: /trigonometr/i,
      t: 'Trigonometry & Heights/Distances',
      f: ['sin θ = opp/hyp · cos θ = adj/hyp · tan θ = opp/adj.', 'sin 30°=½, sin 45°=1/√2, sin 60°=√3/2, tan 45°=1.', 'Identities: sin²θ + cos²θ = 1 · 1 + tan²θ = sec²θ.'],
      ex: 'Hyp = 10, θ = 30° ⇒ Opposite = 10 × ½ = 5.',
      tip: 'Remember SOH-CAH-TOA and keep elevation/depression horizontal!' },

    { k: /coordinate|graph|map|location/i,
      t: 'Coordinate Geometry & Graphs',
      f: ['Distance = √((x₂−x₁)² + (y₂−y₁)²) · Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2).', 'Quadrants: I (+,+), II (−,+), III (−,−), IV (+,−).', 'Slope m = (y₂−y₁)/(x₂−x₁).'],
      ex: 'Distance between (0, 0) and (3, 4) = √(9+16) = 5.',
      tip: 'On the x-axis, y = 0; on the y-axis, x = 0!' },

    { k: /data|statistic|mean|median|mode|probabilit|chance|bar|pie|pictograph/i,
      t: 'Data Handling, Statistics & Probability',
      f: ['Mean = Sum / Count · Median = middle sorted value · Mode = most frequent.', 'Range = Max − Min · Class mark = (Lower + Upper)/2.', 'Probability P(E) = Favourable / Total (always 0 ≤ P ≤ 1).'],
      ex: 'Data 2, 5, 7, 8, 8 ⇒ Mean = 6, Median = 7, Mode = 8.',
      tip: 'ALWAYS sort the data ascending before finding the Median!' },

    { k: /time|calendar|clock|weight|capacity|measure|money|shopping|length/i,
      t: 'Measurement, Time, Money & Calendars',
      f: ['1 km = 1000 m · 1 m = 100 cm · 1 kg = 1000 g · 1 L = 1000 mL.', '1 hour = 60 min · 1 day = 24 hrs · Leap year = 366 days.', 'Clock angle between hands = |30H − 5.5M|.'],
      ex: 'At 3:00, angle = |30×3 − 0| = 90° · 2.5 kg = 2500 g.',
      tip: 'Convert all units to the same scale before adding or comparing!' },

    { k: /reasoning|coding|analogy|direction|blood|odd|syllogism|non-verbal|ranking|seating/i,
      t: 'Reasoning & Mental Ability Shortcuts',
      f: ['Alphabet positions (EJOTY): E=5, J=10, O=15, T=20, Y=25.', 'Opposite letters sum to 27 (A↔Z, B↔Y, C↔X).', 'Directions: N↑, S↓, E→, W←; use Pythagoras for shortest distance.'],
      ex: '4 km North + 3 km East ⇒ shortest distance = √(16+9) = 5 km.',
      tip: 'Draw a quick mini diagram for direction and blood-relation questions!' },

    { k: /pedagog|cdp|child|learning|teaching|bloom|vygotsky|piaget/i,
      t: 'Teaching & Mathematics Pedagogy',
      f: ['Piaget stages: Sensorimotor, Pre-operational, Concrete, Formal.', 'Vygotsky: Zone of Proximal Development (ZPD) & Scaffolding.', 'Move from Concrete → Pictorial → Abstract (CPA) for deep understanding.'],
      ex: 'Using physical blocks before introducing 2x + 3 follows Concrete → Abstract.',
      tip: 'Error analysis helps diagnose misconceptions — never punish mistakes!' },

    { k: /history|geography|civics|sst|social|polity|economy|science|english|grammar|comprehension|hindi/i,
      t: 'Key Exam Revision Strategy',
      f: ['Read the full question and eliminate clearly wrong options first.', 'Watch keywords like NOT, EXCEPT, FIRST, ONLY, and units.', 'Revise wrong answers immediately after the quiz to lock in memory.'],
      ex: 'Eliminating 2 wrong options lifts your accuracy chance from 25% to 50%!',
      tip: 'Accuracy + steady pace beats rushing under the 40-second timer!' }
  ];

  window.getPortalChapterNotes = function (chapter) {
    var name = String((chapter && chapter.name) || '');
    for (var i = 0; i < CARDS.length; i++) {
      if (CARDS[i].k.test(name)) return CARDS[i];
    }
    return {
      t: name || 'Key Concepts',
      f: ['Read the question carefully and identify what is given vs. what is asked.', 'Write down the main formula/rule before calculating.', 'Double-check signs (+ / −), units, and decimal places before picking an option.'],
      ex: 'Solve step-by-step on rough paper, then verify your answer against the choices.',
      tip: 'Review every explanation right after answering — mistakes are your fastest teacher!'
    };
  };

  window.renderPortalNotesHtml = function (chapter) {
    var c = window.getPortalChapterNotes(chapter);
    var guide = (typeof window.dpGetGuideMeta === 'function') ? window.dpGetGuideMeta(chapter) : null;
    var isMl = document.documentElement.lang === 'ml';
    var hTitle = isMl ? '📖 പ്രധാന ആശയങ്ങളും സൂത്രവാക്യങ്ങളും (ക്വിസിന് മുമ്പ് വായിക്കൂ)' : '📖 Quick Study — Key Concepts &amp; Formulas';
    var exLbl = isMl ? '💡 ഉദാഹരണം:' : '💡 Worked Example:';
    var tipLbl = isMl ? '⚠️ പരീക്ഷാ ടിപ്പ്:' : '⚠️ Exam Tip:';
    var extraBoard = (chapter && chapter.board && chapter.revision)
      ? '<div style="margin-top:.55rem;padding-top:.5rem;border-top:1px dashed #93c5fd;font-size:.86rem;"><strong>📌 Board Focus:</strong> ' + chapter.revision +
        (chapter.unit ? '<br><small>CBSE unit: ' + chapter.unit + ' (' + chapter.unitMarks + ' marks of 80)' + (chapter.boardFocus ? ' • ⭐ High weightage' : '') + '</small>' : '') + '</div>'
      : '';
    var readerBanner = guide
      ? '<div class="dp-guide-cta">' +
          '<div class="dp-guide-cta__txt">' +
            '<span class="dp-guide-cta__badge">✨ ILLUSTRATED · READ-ONLY · ZERO-TO-HERO</span>' +
            '<strong>' + guide.title + '</strong>' +
            '<small>' + guide.subtitle + ' (' + guide.readTime + ' · No download)</small>' +
            '<div class="dp-guide-cta__chips">' + guide.topics.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
          '</div>' +
          '<button type="button" class="dp-guide-cta__btn" onclick="window.dpOpenStudyGuide()">📖 Open Full Visual Study Guide</button>' +
          '<div class="dp-guide-cta__skip">Already studied this chapter? Scroll down and start the quiz directly ↓</div>' +
        '</div>'
      : '<div class="dp-guide-cta is-compact">' +
          '<div class="dp-guide-cta__txt"><span class="dp-guide-cta__badge">🔒 READ-ONLY STUDY GUIDE</span><strong>' + c.t + '</strong><small>Open key concepts, worked example &amp; exam tips before taking the quiz.</small></div>' +
          '<button type="button" class="dp-guide-cta__btn" onclick="window.dpOpenStudyGuide()">📖 Open Study Guide</button>' +
        '</div>';
    return readerBanner +
      '<details class="dp-study-card">' +
      '<summary>' + hTitle + ' — <span>' + c.t + '</span></summary>' +
      '<div class="dp-study-body">' +
        '<ul>' + c.f.map(function (ln) { return '<li>' + ln + '</li>'; }).join('') + '</ul>' +
        '<div class="dp-study-ex"><strong>' + exLbl + '</strong> ' + c.ex + '</div>' +
        '<div class="dp-study-tip"><strong>' + tipLbl + '</strong> ' + c.tip + '</div>' +
        extraBoard +
      '</div>' +
    '</details>';
  };
})();
