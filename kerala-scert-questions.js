/* DP MATH WORLD — SCERT Kerala State Syllabus Maths Bank (New Syllabus)
 * Class 9: 15 chapters x 10 verified MCQs = 150 Qs
 * SSLC:    13 chapters x 10 verified MCQs = 130 Qs (strictly labeled "SSLC")
 * Total: 280 mathematically verified MCQs across all 28 chapters.
 */
window.KERALA_SCERT_DATA = {
  title: 'Kerala State Syllabus (SCERT) — Mathematics',
  subtitle: 'Latest SCERT Kerala textbook-aligned chapter-wise practice tests for Class 9 and SSLC.',
  grades: {
    class9: {
      label: 'Class 9',
      badge: 'SCERT NEW SYLLABUS · 15 CHAPTERS · 150 Q',
      chapters: [
        {
          id: 'c9-ch1', name: '1. Pairs of Equations', ml: 'സമവാക്യജോടികൾ',
          qs: [
            { q: 'If x + y = 12 and x − y = 4, what is the value of x?', o: ['4', '6', '8', '10'], a: 2, e: 'Adding both equations: 2x = 16 ⇒ x = 8.' },
            { q: 'The sum of two numbers is 20 and their difference is 6. What is the smaller number?', o: ['7', '8', '13', '14'], a: 0, e: 'x + y = 20, x − y = 6 ⇒ 2y = 14 ⇒ y = 7.' },
            { q: '2 pens and 1 notebook cost ₹40; 1 pen and 1 notebook cost ₹30. What is the cost of 1 pen?', o: ['₹5', '₹10', '₹15', '₹20'], a: 1, e: 'Subtracting: (2p + n) − (p + n) = 40 − 30 ⇒ p = ₹10.' },
            { q: 'If 3x + y = 17 and y = 5, find x.', o: ['3', '4', '5', '6'], a: 1, e: '3x + 5 = 17 ⇒ 3x = 12 ⇒ x = 4.' }
          ,
            {"q": "If x + y = 12 and x − y = 4, what is (x, y)?", "o": ["(6, 6)", "(8, 4)", "(7, 5)", "(9, 3)"], "a": 1, "e": "Adding gives 2x = 16, so x = 8 and y = 12 − 8 = 4."},
            {"q": "If 2x + 3y = 13 and x = 2, what is y?", "o": ["1", "2", "3", "4"], "a": 2, "e": "4 + 3y = 13, so 3y = 9 and y = 3."},
            {"q": "Two numbers add to 30 and differ by 6. What is the larger number?", "o": ["18", "15", "12", "20"], "a": 0, "e": "The larger number is (30 + 6) ÷ 2 = 18."},
            {"q": "If 5x − 2y = 15 and y = 5, what is x?", "o": ["2", "3", "4", "5"], "a": 3, "e": "5x − 10 = 15, so 5x = 25 and x = 5."},
            {"q": "How many solutions do x + y = 5 and 2x + 2y = 10 have together?", "o": ["No solution", "Infinitely many", "Exactly one", "Exactly two"], "a": 1, "e": "The second equation is twice the first, so both describe the same line."},
            {"q": "A father's age is 3 times his son's age and their ages add to 40. What are their ages (father, son)?", "o": ["(20, 20)", "(25, 15)", "(30, 10)", "(32, 8)"], "a": 2, "e": "If the son is y, then 3y + y = 40, so y = 10 and the father is 30."}
          ]
        },
        {
          id: 'c9-ch2', name: '2. New Numbers', ml: 'പുതിയ സംഖ്യകൾ',
          qs: [
            { q: 'What is the length of the diagonal of a square of side 1 cm?', o: ['1 cm', '√2 cm', '2 cm', '√3 cm'], a: 1, e: 'By Pythagoras theorem: √(1² + 1²) = √2 cm.' },
            { q: 'Which of the following is an irrational number?', o: ['√4', '√9', '√5', '0.75'], a: 2, e: '5 is not a perfect square, so √5 is irrational.' },
            { q: 'The perimeter of a square of area 9 cm² is:', o: ['6 cm', '9 cm', '12 cm', '18 cm'], a: 2, e: 'Side = √9 = 3 cm ⇒ Perimeter = 4 × 3 = 12 cm.' },
            { q: 'If √2 ≈ 1.414, what is the approximate value of 3√2?', o: ['2.828', '4.242', '4.414', '5.656'], a: 1, e: '3 × 1.414 = 4.242.' }
          ,
            {"q": "What is √49?", "o": ["7", "49", "14", "√7"], "a": 0, "e": "7 × 7 = 49, so √49 = 7."},
            {"q": "Which of these is irrational?", "o": ["3/4", "√2", "0.5", "−2"], "a": 1, "e": "√2 cannot be written as a fraction of integers; the others can."},
            {"q": "What is √(144/25)?", "o": ["12/25", "5/12", "12/5", "144/5"], "a": 2, "e": "√144 = 12 and √25 = 5, so the value is 12/5."},
            {"q": "Between which two consecutive integers does √50 lie?", "o": ["5 and 6", "6 and 7", "8 and 9", "7 and 8"], "a": 3, "e": "7² = 49 and 8² = 64, and 50 lies between 49 and 64."},
            {"q": "What is the cube root of 27?", "o": ["3", "9", "27", "1/3"], "a": 0, "e": "3 × 3 × 3 = 27, so the cube root of 27 is 3."},
            {"q": "√18 in simplest form is:", "o": ["2√3", "9√2", "3√2", "6√2"], "a": 2, "e": "√18 = √(9 × 2) = 3√2."}
          ]
        },
        {
          id: 'c9-ch3', name: '3. Parallel Lines', ml: 'സമാന്തരവരകൾ',
          qs: [
            { q: 'If three equally spaced parallel lines cut a line into segments and one segment is 5 cm, the other segment is:', o: ['2.5 cm', '5 cm', '10 cm', '15 cm'], a: 1, e: 'Equally spaced parallel lines cut any transversal into equal parts.' },
            { q: 'A line joining the midpoints of two sides of a triangle of base 14 cm has length:', o: ['3.5 cm', '7 cm', '14 cm', '28 cm'], a: 1, e: 'Midpoint theorem: it is half the third side = 14 / 2 = 7 cm.' },
            { q: 'If a transversal cuts two parallel lines and one corresponding angle is 65°, the other is:', o: ['25°', '65°', '115°', '180°'], a: 1, e: 'Corresponding angles formed by parallel lines are equal.' },
            { q: 'The sum of interior angles on the same side of a transversal between two parallel lines is:', o: ['90°', '120°', '180°', '360°'], a: 2, e: 'Co-interior angles are supplementary (sum = 180°).' }
          ,
            {"q": "Parallel lines are cut by a transversal. If one corresponding angle is 65°, the other corresponding angle is:", "o": ["115°", "65°", "25°", "90°"], "a": 1, "e": "Corresponding angles formed by parallel lines are equal."},
            {"q": "For parallel lines, one co-interior angle is 110°. The other co-interior angle is:", "o": ["110°", "90°", "70°", "20°"], "a": 2, "e": "Co-interior angles add to 180°, so the other is 180° − 110° = 70°."},
            {"q": "For parallel lines, one alternate interior angle is 48°. The other alternate interior angle is:", "o": ["48°", "132°", "42°", "90°"], "a": 0, "e": "Alternate interior angles formed by parallel lines are equal."},
            {"q": "Two angles on a straight line are 125° and x. What is x?", "o": ["125°", "65°", "35°", "55°"], "a": 3, "e": "Angles on a straight line add to 180°, so x = 180° − 125° = 55°."},
            {"q": "Which condition proves that two lines cut by a transversal are parallel?", "o": ["Alternate angles add to 90°", "Corresponding angles are equal", "Co-interior angles are equal", "Vertically opposite angles add to 180°"], "a": 1, "e": "Equal corresponding angles is a test for parallel lines."},
            {"q": "For parallel lines, co-interior angles are 80° and (x + 20)°. What is x?", "o": ["60", "70", "80", "100"], "a": 2, "e": "80 + x + 20 = 180, so x = 80."}
          ]
        },
        {
          id: 'c9-ch4', name: '4. Multiplication Identities', ml: 'ഗുണന സർവ്വസമതകൾ',
          qs: [
            { q: 'What is (x + 5)²?', o: ['x² + 25', 'x² + 5x + 25', 'x² + 10x + 25', 'x² − 10x + 25'], a: 2, e: '(x + a)² = x² + 2ax + a² ⇒ x² + 10x + 25.' },
            { q: 'Evaluate 102 × 98 using identity:', o: ['9986', '9994', '9996', '10004'], a: 2, e: '(100 + 2)(100 − 2) = 100² − 2² = 10000 − 4 = 9996.' },
            { q: 'If x + y = 9 and xy = 20, find x² + y².', o: ['31', '41', '51', '61'], a: 1, e: 'x² + y² = (x + y)² − 2xy = 81 − 40 = 41.' },
            { q: 'What is (a − b)² + 4ab?', o: ['(a − b)²', '(a + b)²', 'a² − b²', '2ab'], a: 1, e: 'a² − 2ab + b² + 4ab = a² + 2ab + b² = (a + b)².' }
          ,
            {"q": "(x + 5)² equals:", "o": ["x² + 25", "x² + 5x + 25", "x² + 10x + 25", "x² + 10x + 5"], "a": 2, "e": "(x + 5)² = x² + 2·x·5 + 5² = x² + 10x + 25."},
            {"q": "(a − b)² equals:", "o": ["a² − 2ab + b²", "a² − b²", "a² + 2ab + b²", "a² − 2ab − b²"], "a": 0, "e": "(a − b)² = a² − 2ab + b²."},
            {"q": "(x + 3)(x − 3) equals:", "o": ["x² + 9", "x² − 9", "x² − 6x + 9", "x² + 6x − 9"], "a": 1, "e": "(x + 3)(x − 3) = x² − 3² = x² − 9."},
            {"q": "Using an identity, 102² equals:", "o": ["10204", "10400", "10004", "10404"], "a": 3, "e": "102² = (100 + 2)² = 10000 + 400 + 4 = 10404."},
            {"q": "(2x + 1)(2x − 1) equals:", "o": ["4x² − 1", "4x² + 1", "2x² − 1", "4x² − 4x + 1"], "a": 0, "e": "(2x + 1)(2x − 1) = (2x)² − 1² = 4x² − 1."},
            {"q": "If x + 1/x = 5, then x² + 1/x² equals:", "o": ["25", "27", "23", "21"], "a": 2, "e": "Squaring gives x² + 2 + 1/x² = 25, so x² + 1/x² = 23."}
          ]
        },
        {
          id: 'c9-ch5', name: '5. Irrational Multiplication', ml: 'അപരിമേയ ഗുണനങ്ങൾ',
          qs: [
            { q: 'What is √2 × √8?', o: ['2', '4', '8', '√10'], a: 1, e: '√(2 × 8) = √16 = 4.' },
            { q: 'Rationalize the denominator of 6 / √3:', o: ['2√3', '3√2', '6√3', '√3'], a: 0, e: '(6√3) / 3 = 2√3.' },
            { q: 'Simplify √18:', o: ['2√3', '3√2', '6√2', '9√2'], a: 1, e: '√18 = √(9 × 2) = 3√2.' },
            { q: 'What is (√5 + 1)(√5 − 1)?', o: ['2', '4', '5', '6'], a: 1, e: '(√5)² − 1² = 5 − 1 = 4.' }
          ,
            {"q": "√3 × √12 equals:", "o": ["3", "6", "12", "36"], "a": 1, "e": "√3 × √12 = √36 = 6."},
            {"q": "√2 × √8 equals:", "o": ["4", "16", "√10", "2"], "a": 0, "e": "√2 × √8 = √16 = 4."},
            {"q": "(√5)² equals:", "o": ["25", "√5", "5", "10"], "a": 2, "e": "Squaring a square root gives the number itself: (√5)² = 5."},
            {"q": "√18 ÷ √2 equals:", "o": ["9", "6", "2", "3"], "a": 3, "e": "√18 ÷ √2 = √9 = 3."},
            {"q": "(1 + √2)(1 − √2) equals:", "o": ["1", "−1", "3", "−3"], "a": 1, "e": "(1 + √2)(1 − √2) = 1 − 2 = −1."},
            {"q": "Rationalising the denominator, 1/√3 equals:", "o": ["√3", "1/3", "√3/3", "3"], "a": 2, "e": "Multiply numerator and denominator by √3: 1/√3 = √3/3."}
          ]
        },
        {
          id: 'c9-ch6', name: '6. Similar Triangles', ml: 'സദൃശത്രികോണങ്ങൾ',
          qs: [
            { q: 'Two triangles are similar if their corresponding angles are:', o: ['Different', 'Equal', 'Right angles', 'Obtuse'], a: 1, e: 'AAA / AA similarity: equal angles guarantee similar triangles.' },
            { q: 'If two similar triangles have sides in the ratio 2 : 3, their perimeters are in the ratio:', o: ['2 : 3', '4 : 9', '8 : 27', '3 : 2'], a: 0, e: 'Perimeter ratio equals the scale factor (2 : 3).' },
            { q: 'If sides of two similar triangles are in ratio 2 : 3, their areas are in the ratio:', o: ['2 : 3', '4 : 9', '4 : 6', '8 : 27'], a: 1, e: 'Area ratio = square of side ratio = 2² : 3² = 4 : 9.' },
            { q: 'If △ABC ~ △DEF with AB = 4, DE = 8, and BC = 5, find EF.', o: ['8', '9', '10', '12'], a: 2, e: 'Scale factor is 8/4 = 2 ⇒ EF = 5 × 2 = 10.' }
          ,
            {"q": "Two similar triangles have corresponding sides in the ratio 2 : 3. The ratio of their areas is:", "o": ["2 : 3", "3 : 2", "4 : 9", "8 : 27"], "a": 2, "e": "Areas of similar figures are in the ratio of the squares of corresponding sides: 2² : 3² = 4 : 9."},
            {"q": "A triangle similar to a 3-4-5 triangle is drawn with scale factor 2. Its hypotenuse is:", "o": ["10", "5", "7", "20"], "a": 0, "e": "The hypotenuse also doubles: 5 × 2 = 10."},
            {"q": "In two similar triangles, corresponding sides are 6 cm and 9 cm. The ratio smaller : larger is:", "o": ["3 : 2", "2 : 3", "6 : 3", "1 : 3"], "a": 1, "e": "6 : 9 simplifies by dividing by 3 to 2 : 3."},
            {"q": "A 1.5 m stick casts a 2 m shadow. At the same time a tree casts a 12 m shadow. The tree's height is:", "o": ["6 m", "8 m", "12 m", "9 m"], "a": 3, "e": "Height : shadow = 1.5 : 2, so for a 12 m shadow the height is 1.5 × 6 = 9 m."},
            {"q": "Which condition guarantees that two triangles are similar?", "o": ["One angle of one equals one angle of the other", "Two angles of one equal two angles of the other", "One side of one equals one side of the other", "Their perimeters are equal"], "a": 1, "e": "Two pairs of equal angles (AA) guarantee similarity."},
            {"q": "Similar triangles have perimeters 12 cm and 18 cm. A side of the smaller is 4 cm. The corresponding side of the larger is:", "o": ["5 cm", "8 cm", "6 cm", "9 cm"], "a": 2, "e": "The scale factor is 18/12 = 1.5, so the side is 4 × 1.5 = 6 cm."}
          ]
        },
        {
          id: 'c9-ch7', name: '7. Negative Numbers', ml: 'നെഗറ്റീവ് സംഖ്യകൾ',
          qs: [
            { q: 'Evaluate (−6) × (−5):', o: ['−30', '−11', '11', '30'], a: 3, e: 'Product of two negative numbers is positive: 30.' },
            { q: 'Find the value of −8 − (−12):', o: ['−20', '−4', '4', '20'], a: 2, e: '−8 + 12 = 4.' },
            { q: 'If x = −3, what is x² + 2x?', o: ['−15', '−3', '3', '15'], a: 2, e: '(−3)² + 2(−3) = 9 − 6 = 3.' },
            { q: 'Evaluate (−36) ÷ 9:', o: ['−4', '−3', '3', '4'], a: 0, e: 'Negative ÷ positive = negative: −4.' }
          ,
            {"q": "−7 + 12 equals:", "o": ["5", "−5", "19", "−19"], "a": 0, "e": "12 − 7 = 5, so −7 + 12 = 5."},
            {"q": "(−6) × (−4) equals:", "o": ["−24", "24", "−10", "10"], "a": 1, "e": "The product of two negative numbers is positive: 6 × 4 = 24."},
            {"q": "(−20) ÷ 5 equals:", "o": ["4", "−15", "−4", "−25"], "a": 2, "e": "20 ÷ 5 = 4, and a negative divided by a positive is negative."},
            {"q": "The temperature is −3°C and rises by 8°C. The new temperature is:", "o": ["−11°C", "11°C", "−5°C", "5°C"], "a": 3, "e": "−3 + 8 = 5, so the temperature is 5°C."},
            {"q": "Which is the smallest of −9, −2, 0 and 3?", "o": ["−9", "−2", "0", "3"], "a": 0, "e": "On the number line −9 is furthest to the left, so it is the smallest."},
            {"q": "(−5) − (−8) equals:", "o": ["−13", "−3", "3", "13"], "a": 2, "e": "Subtracting −8 is adding 8: −5 + 8 = 3."}
          ]
        },
        {
          id: 'c9-ch8', name: '8. Circle Measures', ml: 'വൃത്ത അളവുകൾ',
          qs: [
            { q: 'The circumference of a circle of radius 7 cm is (π = 22/7):', o: ['22 cm', '44 cm', '88 cm', '154 cm'], a: 1, e: 'C = 2πr = 2 × (22/7) × 7 = 44 cm.' },
            { q: 'The area of a circle of radius 7 cm is (π = 22/7):', o: ['44 cm²', '88 cm²', '154 cm²', '308 cm²'], a: 2, e: 'A = πr² = (22/7) × 49 = 154 cm².' },
            { q: 'Length of an arc with central angle 90° in a circle of radius 14 cm (π = 22/7):', o: ['11 cm', '22 cm', '44 cm', '88 cm'], a: 1, e: '(90/360) × 2 × (22/7) × 14 = (1/4) × 88 = 22 cm.' },
            { q: 'If the radius of a circle is doubled, its area becomes:', o: ['2 times', '3 times', '4 times', 'Half'], a: 2, e: 'Area ∝ r² ⇒ (2r)² = 4r².' }
          ,
            {"q": "The circumference of a circle of radius 7 cm (π = 22/7) is:", "o": ["22 cm", "44 cm", "154 cm", "14 cm"], "a": 1, "e": "Circumference = 2πr = 2 × (22/7) × 7 = 44 cm."},
            {"q": "The area of a circle of radius 7 cm (π = 22/7) is:", "o": ["44 cm²", "77 cm²", "154 cm²", "308 cm²"], "a": 2, "e": "Area = πr² = (22/7) × 49 = 154 cm²."},
            {"q": "A circle has diameter 18 cm. Its radius is:", "o": ["9 cm", "18 cm", "36 cm", "6 cm"], "a": 0, "e": "Radius is half the diameter: 18 ÷ 2 = 9 cm."},
            {"q": "A sector of a circle of radius 14 cm has central angle 90° (π = 22/7). Its area is:", "o": ["77 cm²", "308 cm²", "44 cm²", "154 cm²"], "a": 3, "e": "The sector is a quarter of the circle: (1/4) × (22/7) × 196 = 154 cm²."},
            {"q": "An arc of a circle of radius 21 cm subtends 60° at the centre (π = 22/7). Its length is:", "o": ["11 cm", "22 cm", "44 cm", "66 cm"], "a": 1, "e": "Arc length = (60/360) × 2πr = (1/6) × 132 = 22 cm."},
            {"q": "A circle has circumference 62.8 cm (π = 3.14). Its radius is:", "o": ["5 cm", "20 cm", "10 cm", "31.4 cm"], "a": 2, "e": "2 × 3.14 × r = 62.8, so r = 62.8 ÷ 6.28 = 10 cm."}
          ]
        },
        {
          id: 'c9-ch9', name: '9. Real Numbers', ml: 'യഥാർത്ഥ സംഖ്യകൾ',
          qs: [
            { q: 'What is |−7.5|?', o: ['−7.5', '0', '7', '7.5'], a: 3, e: 'Absolute value is always non-negative distance from 0.' },
            { q: 'The distance between −3 and 5 on the number line is:', o: ['2', '5', '8', '−8'], a: 2, e: '|5 − (−3)| = |8| = 8.' },
            { q: 'The midpoint of −4 and 10 on the number line is:', o: ['2', '3', '6', '7'], a: 1, e: '(−4 + 10) / 2 = 6 / 2 = 3.' },
            { q: 'Which number lies strictly between 2 and 3?', o: ['√3', '√6', '√10', '√12'], a: 1, e: '2² = 4, 3² = 9; 6 lies between 4 and 9, so 2 < √6 < 3.' }
          ,
            {"q": "A rational number added to an irrational number always gives:", "o": ["A rational number", "An integer", "An irrational number", "Zero"], "a": 2, "e": "The sum of a rational and an irrational number is always irrational."},
            {"q": "The decimal 0.333… (repeating) is:", "o": ["Rational", "Irrational", "An integer", "A natural number"], "a": 0, "e": "0.333… = 1/3, a fraction of integers, so it is rational."},
            {"q": "Which of the following numbers is irrational?", "o": ["22/7", "π", "3.14", "0"], "a": 1, "e": "π is irrational; 22/7 and 3.14 are only approximations to it."},
            {"q": "√16 is:", "o": ["Irrational", "A negative integer", "A proper fraction", "A natural number"], "a": 3, "e": "√16 = 4, which is a natural number."},
            {"q": "Which rational number lies between 2 and 3?", "o": ["5/2", "7/2", "3/2", "9/2"], "a": 0, "e": "5/2 = 2.5, which lies between 2 and 3."},
            {"q": "√2 × √2 equals a number that is:", "o": ["Irrational", "Negative", "Rational", "Not real"], "a": 2, "e": "√2 × √2 = 2, which is rational."}
          ]
        },
        {
          id: 'c9-ch10', name: '10. Polynomials', ml: 'ബഹുപദങ്ങൾ',
          qs: [
            { q: 'What is the degree of the polynomial 5x³ − 2x² + x − 9?', o: ['1', '2', '3', '5'], a: 2, e: 'The highest power of x is 3.' },
            { q: 'If p(x) = x² + 3x + 2, find p(1).', o: ['4', '5', '6', '7'], a: 2, e: 'p(1) = 1 + 3 + 2 = 6.' },
            { q: 'What is the degree of a non-zero constant polynomial like p(x) = 7?', o: ['0', '1', '7', 'Undefined'], a: 0, e: '7 = 7x⁰, so its degree is 0.' },
            { q: 'If p(x) = 2x − 8, what is the value of x for which p(x) = 0?', o: ['2', '3', '4', '8'], a: 2, e: '2x − 8 = 0 ⇒ x = 4.' }
          ,
            {"q": "The degree of the polynomial 3x⁴ − 2x + 7 is:", "o": ["3", "4", "2", "7"], "a": 1, "e": "The highest power of x is 4, so the degree is 4."},
            {"q": "If p(x) = x² − 3x + 2, then p(2) equals:", "o": ["0", "2", "4", "6"], "a": 0, "e": "p(2) = 4 − 6 + 2 = 0."},
            {"q": "The zero of the polynomial x − 7 is:", "o": ["−7", "0", "7", "1"], "a": 2, "e": "x − 7 = 0 gives x = 7."},
            {"q": "The coefficient of x² in 5x² − 3x + 1 is:", "o": ["−3", "1", "3", "5"], "a": 3, "e": "The number multiplying x² is 5."},
            {"q": "The zero of p(x) = 2x + 6 is:", "o": ["3", "−3", "6", "−6"], "a": 1, "e": "2x + 6 = 0 gives 2x = −6, so x = −3."},
            {"q": "How many terms does x³ + 2x + 1 have?", "o": ["1", "2", "3", "4"], "a": 2, "e": "The terms are x³, 2x and 1 — three terms."}
          ]
        },
        {
          id: 'c9-ch11', name: '11. Parts of Circles', ml: 'വൃത്തഭാഗങ്ങൾ',
          qs: [
            { q: 'The perpendicular from the centre of a circle to a chord:', o: ['Doubles it', 'Bisects it', 'Is parallel to it', 'Equals the diameter'], a: 1, e: 'It always bisects the chord into two equal halves.' },
            { q: 'In a circle of radius 5 cm, a chord is 3 cm from the centre. Its length is:', o: ['4 cm', '6 cm', '8 cm', '10 cm'], a: 2, e: 'Half-chord = √(5² − 3²) = 4 cm ⇒ Full chord = 8 cm.' },
            { q: 'Equal chords of a circle are always:', o: ['Perpendicular', 'Equidistant from the centre', 'Diameters', 'Parallel'], a: 1, e: 'Equal chords lie at equal distances from the centre.' },
            { q: 'What is the longest chord of a circle of radius 6 cm?', o: ['6 cm', '9 cm', '12 cm', '18 cm'], a: 2, e: 'The longest chord is the diameter = 2 × 6 = 12 cm.' }
          ,
            {"q": "The longest chord of a circle is its:", "o": ["Diameter", "Radius", "Arc", "Tangent"], "a": 0, "e": "The diameter passes through the centre and is the longest chord."},
            {"q": "A chord passing through the centre of a circle is called a:", "o": ["Radius", "Diameter", "Arc", "Tangent"], "a": 1, "e": "A chord through the centre is a diameter."},
            {"q": "The perpendicular from the centre of a circle to a chord:", "o": ["Doubles the chord", "Is parallel to the chord", "Bisects the chord", "Equals the chord"], "a": 2, "e": "The perpendicular from the centre to a chord bisects the chord."},
            {"q": "The angle in a semicircle is:", "o": ["45°", "60°", "180°", "90°"], "a": 3, "e": "Any angle in a semicircle is a right angle, 90°."},
            {"q": "Equal chords of a circle are:", "o": ["Always diameters", "Equidistant from the centre", "Always through the centre", "Perpendicular to each other"], "a": 1, "e": "Equal chords are at equal distances from the centre."},
            {"q": "A chord is 3 cm from the centre of a circle of radius 5 cm. The chord's length is:", "o": ["4 cm", "6 cm", "8 cm", "10 cm"], "a": 2, "e": "Half the chord is √(5² − 3²) = 4 cm, so the chord is 8 cm."}
          ]
        },
        {
          id: 'c9-ch12', name: '12. Prisms', ml: 'പ്രിസങ്ങൾ',
          qs: [
            { q: 'The volume of a prism with base area 20 cm² and height 6 cm is:', o: ['26 cm³', '60 cm³', '120 cm³', '240 cm³'], a: 2, e: 'Volume = Base Area × Height = 20 × 6 = 120 cm³.' },
            { q: 'Lateral surface area of a prism with base perimeter 18 cm and height 5 cm:', o: ['45 cm²', '90 cm²', '108 cm²', '180 cm²'], a: 1, e: 'LSA = Base Perimeter × Height = 18 × 5 = 90 cm².' },
            { q: 'How many rectangular lateral faces does a triangular prism have?', o: ['2', '3', '4', '5'], a: 1, e: 'A triangular base has 3 sides ⇒ 3 rectangular lateral faces.' },
            { q: 'Volume of a cylinder of radius 7 cm and height 10 cm (π = 22/7):', o: ['440 cm³', '1100 cm³', '1540 cm³', '3080 cm³'], a: 2, e: 'V = πr²h = (22/7) × 49 × 10 = 1540 cm³.' }
          ,
            {"q": "A triangular prism has base area 20 cm² and length 10 cm. Its volume is:", "o": ["30 cm³", "100 cm³", "200 cm³", "400 cm³"], "a": 2, "e": "Volume = base area × length = 20 × 10 = 200 cm³."},
            {"q": "A rectangular prism measures 3 cm × 4 cm × 5 cm. Its volume is:", "o": ["60 cm³", "12 cm³", "47 cm³", "120 cm³"], "a": 0, "e": "Volume = 3 × 4 × 5 = 60 cm³."},
            {"q": "How many faces does a triangular prism have?", "o": ["4", "5", "6", "7"], "a": 1, "e": "It has 2 triangular faces and 3 rectangular faces, 5 in all."},
            {"q": "How many edges does a triangular prism have?", "o": ["6", "7", "8", "9"], "a": 3, "e": "Each triangle has 3 edges and 3 edges join them: 3 + 3 + 3 = 9."},
            {"q": "A square prism has base side 4 cm and height 10 cm. Its volume is:", "o": ["40 cm³", "160 cm³", "80 cm³", "400 cm³"], "a": 1, "e": "Base area = 4 × 4 = 16 cm²; volume = 16 × 10 = 160 cm³."},
            {"q": "The volume of a prism equals base area multiplied by its:", "o": ["Perimeter", "Diagonal", "Length (height)", "Surface area"], "a": 2, "e": "For any prism, volume = area of base × length (height)."}
          ]
        },
        {
          id: 'c9-ch13', name: '13. Polynomial Pictures', ml: 'ബഹുപദ ചിത്രങ്ങൾ',
          qs: [
            { q: 'Where does the line y = 2x + 3 cut the y-axis?', o: ['(0, 2)', '(0, 3)', '(3, 0)', '(−3, 0)'], a: 1, e: 'On the y-axis, x = 0 ⇒ y = 3.' },
            { q: 'The graph of a linear polynomial p(x) = ax + b (a ≠ 0) is a:', o: ['Circle', 'Straight line', 'Parabola', 'Triangle'], a: 1, e: 'First-degree equations always graph as straight lines.' },
            { q: 'Which point lies on the line y = x + 4?', o: ['(1, 3)', '(2, 6)', '(3, 5)', '(0, 0)'], a: 1, e: 'When x = 2, y = 2 + 4 = 6.' },
            { q: 'What is the x-intercept of y = x − 5?', o: ['(−5, 0)', '(0, −5)', '(5, 0)', '(0, 5)'], a: 2, e: 'Set y = 0 ⇒ x = 5.' }
          ,
            {"q": "The graph of y = x is a straight line that passes through:", "o": ["The origin", "(0, 5)", "(5, 0) only", "No points"], "a": 0, "e": "When x = 0, y = 0, so the line passes through the origin."},
            {"q": "The graph of y = x² is a parabola that opens:", "o": ["Downward", "Upward", "To the left", "To the right"], "a": 1, "e": "x² is never negative and grows as |x| grows, so the parabola opens upward."},
            {"q": "The graph of y = 2x + 3 crosses the y-axis at:", "o": ["2", "0", "3", "−3"], "a": 2, "e": "When x = 0, y = 3, so it crosses the y-axis at 3."},
            {"q": "The graph of y = −x²:", "o": ["Opens upward", "Is a straight line", "Crosses the y-axis at 1", "Opens downward"], "a": 3, "e": "−x² is never positive, so the parabola opens downward."},
            {"q": "On the graph of y = 3x − 1, when x = 2, y equals:", "o": ["3", "5", "7", "−1"], "a": 1, "e": "y = 3 × 2 − 1 = 5."},
            {"q": "The graph of y = x² − 4 crosses the x-axis at:", "o": ["0 and 4", "−4 and 4", "−2 and 2", "2 only"], "a": 2, "e": "x² − 4 = 0 gives x² = 4, so x = −2 or x = 2."}
          ]
        },
        {
          id: 'c9-ch14', name: '14. Proportion', ml: 'അനുപാതം',
          qs: [
            { q: 'If y is directly proportional to x and y = 12 when x = 3, find y when x = 5.', o: ['15', '18', '20', '25'], a: 2, e: 'k = y/x = 4 ⇒ y = 4 × 5 = 20.' },
            { q: 'If 4 workers finish a job in 12 days, how many days will 6 workers take?', o: ['6 days', '8 days', '9 days', '18 days'], a: 1, e: 'Inverse proportion: 4 × 12 = 6 × d ⇒ d = 8 days.' },
            { q: 'In direct proportion y = kx, the constant k is called:', o: ['Slope', 'Constant of proportionality', 'Median', 'Factor'], a: 1, e: 'k = y/x is the constant of proportionality.' },
            { q: 'Speed and time for a fixed distance are in:', o: ['Direct proportion', 'Inverse proportion', 'No relation', 'Equal ratio'], a: 1, e: 'Higher speed means less time — inverse proportion.' }
          ,
            {"q": "If 2 : 3 = x : 12, then x equals:", "o": ["6", "8", "9", "18"], "a": 1, "e": "x = 2 × 12 ÷ 3 = 8."},
            {"q": "₹500 is divided in the ratio 2 : 3. The larger share is:", "o": ["₹200", "₹250", "₹300", "₹350"], "a": 2, "e": "There are 5 parts of ₹100; the larger share is 3 × ₹100 = ₹300."},
            {"q": "5 pens cost ₹75. At the same rate, 8 pens cost:", "o": ["₹120", "₹100", "₹80", "₹150"], "a": 0, "e": "One pen costs ₹15, so 8 pens cost 8 × ₹15 = ₹120."},
            {"q": "6 workers finish a job in 10 days. Working at the same rate, 5 workers finish it in:", "o": ["8 days", "10 days", "15 days", "12 days"], "a": 3, "e": "The job needs 6 × 10 = 60 worker-days; 60 ÷ 5 = 12 days."},
            {"q": "The ratio 15 : 20 in simplest form is:", "o": ["5 : 4", "3 : 4", "15 : 4", "1 : 2"], "a": 1, "e": "Dividing both terms by 5 gives 3 : 4."},
            {"q": "If a : b = 2 : 3 and b : c = 3 : 5, then a : c is:", "o": ["3 : 5", "2 : 3", "2 : 5", "5 : 2"], "a": 2, "e": "With b = 3 in both, a : b : c = 2 : 3 : 5, so a : c = 2 : 5."}
          ]
        },
        {
          id: 'c9-ch15', name: '15. Statistics', ml: 'സ്ഥിതിവിവരക്കണക്ക്',
          qs: [
            { q: 'Find the arithmetic mean of 4, 8, 10, 12, 16:', o: ['8', '9', '10', '12'], a: 2, e: 'Sum = 50; Mean = 50 / 5 = 10.' },
            { q: 'The class mark (midpoint) of the class interval 20–30 is:', o: ['20', '25', '30', '50'], a: 1, e: '(20 + 30) / 2 = 25.' },
            { q: 'If the mean of 4 numbers is 15, what is their total sum?', o: ['45', '50', '60', '75'], a: 2, e: 'Sum = Mean × Count = 15 × 4 = 60.' },
            { q: 'The width of the class interval 40–55 is:', o: ['10', '15', '20', '95'], a: 1, e: '55 − 40 = 15.' }
          ,
            {"q": "The mean of 4, 6, 8 and 10 is:", "o": ["6", "8", "7", "28"], "a": 2, "e": "Sum = 28; mean = 28 ÷ 4 = 7."},
            {"q": "The median of 3, 7, 5, 9, 1 is:", "o": ["5", "7", "3", "9"], "a": 0, "e": "In order: 1, 3, 5, 7, 9. The middle value is 5."},
            {"q": "The mode of 2, 3, 3, 5, 3, 7 is:", "o": ["2", "3", "5", "7"], "a": 1, "e": "3 occurs three times, more often than any other value."},
            {"q": "The range of 12, 5, 20, 8 is:", "o": ["20", "5", "12", "15"], "a": 3, "e": "Range = largest − smallest = 20 − 5 = 15."},
            {"q": "The mean of 5 numbers is 20. Their sum is:", "o": ["25", "100", "4", "15"], "a": 1, "e": "Sum = mean × count = 20 × 5 = 100."},
            {"q": "The median of 2, 4, 6, 8 is:", "o": ["4", "6", "5", "10"], "a": 2, "e": "The two middle values are 4 and 6; their mean is (4 + 6) ÷ 2 = 5."}
          ]
        }
      ]
    },
    sslc: {
      label: 'SSLC',
      badge: 'SCERT NEW SYLLABUS · 13 CHAPTERS · 130 Q',
      chapters: [
        {
          id: 'sslc-ch1', name: '1. Arithmetic Sequences', ml: 'സമാന്തരശ്രേണികൾ',
          qs: [
            { q: 'Find the 10th term of the AP: 3, 7, 11, 15, …', o: ['37', '39', '41', '43'], a: 1, e: 'aₙ = a + (n−1)d = 3 + 9×4 = 3 + 36 = 39.' },
            { q: 'What is the common difference of the sequence 12, 9, 6, 3, …?', o: ['3', '−3', '−2', '6'], a: 1, e: 'd = 9 − 12 = −3.' },
            { q: 'If the 5th term is 20 and 9th term is 36, find the common difference.', o: ['3', '4', '5', '6'], a: 1, e: 'd = (36 − 20) / (9 − 5) = 16 / 4 = 4.' },
            { q: 'Find the sum of the first 20 natural numbers.', o: ['190', '200', '210', '220'], a: 2, e: 'Sₙ = n(n+1)/2 = 20 × 21 / 2 = 210.' },
            { q: 'In an AP, if 3 terms are x, 10, 18, what is x?', o: ['0', '2', '4', '6'], a: 1, e: 'Common difference d = 18 − 10 = 8 ⇒ x = 10 − 8 = 2.' }
          ,
            {"q": "What is the 20th term of the arithmetic sequence 7, 10, 13, ...?", "o": ["61", "64", "67", "70"], "a": 1, "e": "a=7 and d=3, so the 20th term is 7+19×3=64."},
            {"q": "What is the sum of the first 15 terms of 4, 7, 10, ...?", "o": ["375", "360", "390", "405"], "a": 0, "e": "S15 = 15/2 × (2×4 + 14×3) = 15/2 × 50 = 375."},
            {"q": "Which term of the sequence 5, 8, 11, ... is 50?", "o": ["14th", "15th", "17th", "16th"], "a": 3, "e": "5+(n−1)×3=50 gives 3(n−1)=45, so n−1=15 and n=16."},
            {"q": "The nth term of an arithmetic sequence is 3n+2. What is its common difference?", "o": ["2", "5", "3", "6"], "a": 2, "e": "Consecutive terms differ by 3, since (3(n+1)+2)−(3n+2)=3."},
            {"q": "What is the sum of the first 10 terms of 25, 20, 15, ...?", "o": ["0", "25", "50", "−25"], "a": 1, "e": "S10 = 10/2 × (2×25 + 9×(−5)) = 5 × 5 = 25."}
          ]
        },
        {
          id: 'sslc-ch2', name: '2. Circles and Angles', ml: 'വൃത്തങ്ങളും കോണുകളും',
          qs: [
            { q: 'If a central angle of an arc is 80°, what angle does it subtend on the remaining circle?', o: ['40°', '80°', '100°', '160°'], a: 0, e: 'Inscribed angle is half the central angle: 80° / 2 = 40°.' },
            { q: 'Any angle in a semicircle is always:', o: ['45°', '60°', '90°', '180°'], a: 2, e: 'Central angle is 180° ⇒ inscribed angle = 90°.' },
            { q: 'In a cyclic quadrilateral ABCD, if ∠A = 75°, find ∠C.', o: ['75°', '95°', '105°', '115°'], a: 2, e: 'Opposite angles are supplementary: 180° − 75° = 105°.' },
            { q: 'Angles subtended by the same arc in the same segment are:', o: ['Complementary', 'Equal', 'Supplementary', 'Right angles'], a: 1, e: 'All angles in the same arc/segment are equal.' },
            { q: 'If ∠A = 90° in a cyclic quadrilateral, what is ∠C?', o: ['45°', '60°', '90°', '180°'], a: 2, e: '180° − 90° = 90°.' }
          ,
            {"q": "A central angle of a circle is 80°. What is the angle subtended by the same arc at a point on the remaining part of the circle?", "o": ["80°", "160°", "40°", "20°"], "a": 2, "e": "The angle at the circumference is half the central angle: 80°/2=40°."},
            {"q": "One angle of a cyclic quadrilateral is 95°. What is its opposite angle?", "o": ["85°", "95°", "105°", "75°"], "a": 0, "e": "Opposite angles of a cyclic quadrilateral are supplementary: 180°−95°=85°."},
            {"q": "What is the measure of an angle in a semicircle?", "o": ["45°", "90°", "60°", "180°"], "a": 1, "e": "An angle in a semicircle is always a right angle, 90°."},
            {"q": "What is the length of an arc of radius 14 cm with central angle 90°? (Take π=22/7)", "o": ["11 cm", "44 cm", "28 cm", "22 cm"], "a": 3, "e": "Arc length = 90/360 × 2πr = 1/4 × 2 × 22/7 × 14 = 22 cm."},
            {"q": "An exterior angle of a cyclic quadrilateral is 110°. What is the interior opposite angle?", "o": ["70°", "90°", "110°", "140°"], "a": 2, "e": "The exterior angle of a cyclic quadrilateral equals the interior opposite angle, so it is 110°."}
          ]
        },
        {
          id: 'sslc-ch3', name: '3. Arithmetic Sequences & Algebra', ml: 'സമാന്തരശ്രേണികളും ബീജഗണിതവും',
          qs: [
            { q: 'For the AP xₙ = 5n + 2, what is the common difference?', o: ['2', '3', '5', '7'], a: 2, e: 'The coefficient of n is always the common difference: 5.' },
            { q: 'For xₙ = 3n − 1, find the 6th term.', o: ['15', '17', '18', '19'], a: 1, e: 'x₆ = 3(6) − 1 = 17.' },
            { q: 'If Sₙ = n² + 2n, what is the first term x₁?', o: ['1', '2', '3', '4'], a: 2, e: 'x₁ = S₁ = 1² + 2(1) = 3.' },
            { q: 'If xₙ = 4n + 1, which term equals 41?', o: ['9th', '10th', '11th', '12th'], a: 1, e: '4n + 1 = 41 ⇒ 4n = 40 ⇒ n = 10.' },
            { q: 'If Sₙ = 2n² + 3n, what is the common difference?', o: ['2', '3', '4', '5'], a: 2, e: 'If Sₙ = pn² + qn, common difference d = 2p = 4.' }
          ,
            {"q": "The sum of the first n odd numbers is 144. What is n?", "o": ["10", "11", "12", "13"], "a": 2, "e": "The sum of the first n odd numbers is n². Since 12²=144, n=12."},
            {"q": "The first term of an arithmetic sequence is 3 and the sum of its first 10 terms is 165. What is the common difference?", "o": ["2", "3", "4", "5"], "a": 1, "e": "10/2 × (2×3+9d)=165 gives 6+9d=33, so 9d=27 and d=3."},
            {"q": "The 3rd term of an arithmetic sequence is 12 and the 7th term is 28. What is the first term?", "o": ["4", "2", "6", "8"], "a": 0, "e": "The difference over 4 steps is 28−12=16, so d=4. Then a=12−2×4=4."},
            {"q": "What is 1+4+7+... up to 13 terms?", "o": ["234", "260", "221", "247"], "a": 3, "e": "The 13th term is 1+12×3=37. Sum = 13/2 × (1+37) = 247."},
            {"q": "Three consecutive terms of an arithmetic sequence add up to 36. What is the middle term?", "o": ["10", "14", "12", "18"], "a": 2, "e": "If the terms are a−d, a, a+d, their sum is 3a=36, so the middle term a=12."}
          ]
        },
        {
          id: 'sslc-ch4', name: '4. Mathematics of Chance', ml: 'സാധ്യതകളുടെ ഗണിതം',
          qs: [
            { q: 'Probability of getting a head when tossing a fair coin:', o: ['0', '1/4', '1/2', '1'], a: 2, e: '1 favourable outcome out of 2 = 1/2.' },
            { q: 'Probability of rolling an even number on a standard die:', o: ['1/6', '1/3', '1/2', '2/3'], a: 2, e: 'Even faces: {2, 4, 6} ⇒ 3/6 = 1/2.' },
            { q: 'A bag has 3 red and 7 blue balls. Probability of picking a red ball:', o: ['3/7', '3/10', '7/10', '1/3'], a: 1, e: '3 red out of 10 total = 3/10.' },
            { q: 'Two coins are tossed. Probability of getting two heads:', o: ['1/2', '1/3', '1/4', '3/4'], a: 2, e: 'Sample space: {HH, HT, TH, TT} ⇒ 1/4.' },
            { q: 'The probability of an impossible event is always:', o: ['−1', '0', '1/2', '1'], a: 1, e: 'Impossible events have probability 0.' }
          ,
            {"q": "A bag contains 5 red balls and 3 blue balls. One ball is drawn at random. What is the probability that it is red?", "o": ["3/8", "5/8", "5/3", "8/5"], "a": 1, "e": "There are 8 balls in total and 5 are red, so the probability is 5/8."},
            {"q": "A die is thrown once. What is the probability of getting a prime number?", "o": ["1/3", "2/3", "1/6", "1/2"], "a": 3, "e": "The prime faces are 2, 3 and 5: 3 out of 6, which is 1/2."},
            {"q": "One card is drawn from a pack of 52 cards. What is the probability that it is a king?", "o": ["1/13", "1/52", "4/13", "1/4"], "a": 0, "e": "There are 4 kings in 52 cards, so the probability is 4/52=1/13."},
            {"q": "Two coins are tossed together. What is the probability of getting heads on both?", "o": ["1/2", "3/4", "1/4", "1/3"], "a": 2, "e": "The outcomes are HH, HT, TH, TT. Only one is HH, so the probability is 1/4."},
            {"q": "A number is chosen at random from 1 to 20. What is the probability that it is a multiple of 5?", "o": ["1/4", "1/5", "1/10", "4/5"], "a": 1, "e": "The multiples of 5 are 5, 10, 15, 20: 4 out of 20, which is 1/5."}
          ]
        },
        {
          id: 'sslc-ch5', name: '5. Second Degree Equations', ml: 'രണ്ടാംകൃതി സമവാക്യങ്ങൾ',
          qs: [
            { q: 'Solve x² − 9 = 0:', o: ['3 only', '−3 only', '3 and −3', '9 and −9'], a: 2, e: 'x² = 9 ⇒ x = ±3.' },
            { q: 'Roots of x² − 5x + 6 = 0 are:', o: ['1 and 6', '2 and 3', '−2 and −3', '2 and −3'], a: 1, e: '(x − 2)(x − 3) = 0 ⇒ x = 2 or 3.' },
            { q: 'For ax² + bx + c = 0, the discriminant is:', o: ['b² + 4ac', 'b² − 4ac', 'b − 4ac', '4ac − b²'], a: 1, e: 'Discriminant D = b² − 4ac.' },
            { q: 'If a quadratic equation has equal roots, its discriminant D is:', o: ['< 0', '= 0', '> 0', '= 1'], a: 1, e: 'D = b² − 4ac = 0 gives two equal real roots.' },
            { q: 'The product of two consecutive positive integers is 56. The smaller integer is:', o: ['6', '7', '8', '9'], a: 1, e: 'n(n+1) = 56 ⇒ 7 × 8 = 56 ⇒ n = 7.' }
          ,
            {"q": "What are the roots of x²−5x+6=0?", "o": ["1 and 6", "−2 and −3", "2 and 3", "−1 and 6"], "a": 2, "e": "x²−5x+6=(x−2)(x−3), so the roots are 2 and 3."},
            {"q": "What is the discriminant of x²+4x+4=0?", "o": ["0", "16", "8", "−16"], "a": 0, "e": "Discriminant = b²−4ac = 16−4×1×4 = 0."},
            {"q": "What is the sum of the roots of 2x²−8x+3=0?", "o": ["−4", "3/2", "8", "4"], "a": 3, "e": "Sum of roots = −b/a = 8/2 = 4."},
            {"q": "What is the product of the roots of x²−7x+12=0?", "o": ["−12", "12", "7", "−7"], "a": 1, "e": "Product of roots = c/a = 12/1 = 12."},
            {"q": "Which equation has roots 3 and −2?", "o": ["x²+x−6=0", "x²−x+6=0", "x²−x−6=0", "x²+x+6=0"], "a": 2, "e": "Sum of roots is 1 and product is −6, giving x²−x−6=0."}
          ]
        },
        {
          id: 'sslc-ch6', name: '6. Trigonometry', ml: 'ത്രികോണമിതി',
          qs: [
            { q: 'What is the value of sin 30°?', o: ['0', '1/2', '√3/2', '1'], a: 1, e: 'Standard angle: sin 30° = 1/2.' },
            { q: 'What is the value of tan 45°?', o: ['0', '1/√3', '1', '√3'], a: 2, e: 'sin 45° / cos 45° = 1.' },
            { q: 'In a right triangle with hypotenuse 10 cm and angle 30°, the opposite side is:', o: ['5 cm', '5√3 cm', '10 cm', '20 cm'], a: 0, e: 'Opposite = 10 × sin 30° = 10 × 1/2 = 5 cm.' },
            { q: 'If cos θ = 1/2 (acute), what is θ?', o: ['30°', '45°', '60°', '90°'], a: 2, e: 'cos 60° = 1/2.' },
            { q: 'Evaluate sin² 60° + cos² 60°:', o: ['0', '1/2', '1', '2'], a: 2, e: 'Pythagorean identity: sin² θ + cos² θ = 1.' }
          ,
            {"q": "What is sin30°+cos60°?", "o": ["1", "1/2", "√3/2", "2"], "a": 0, "e": "sin30°=1/2 and cos60°=1/2, so the sum is 1."},
            {"q": "If sinθ=3/5 and θ is acute, what is cosθ?", "o": ["3/5", "5/4", "4/5", "4/3"], "a": 2, "e": "cos²θ=1−9/25=16/25, and θ is acute, so cosθ=4/5."},
            {"q": "1+tan²θ is equal to which of the following?", "o": ["cosec²θ", "sec²θ", "sin²θ", "cot²θ"], "a": 1, "e": "The standard identity is 1+tan²θ=sec²θ."},
            {"q": "The height of a pole equals the length of its shadow. What is the angle of elevation of the sun?", "o": ["30°", "60°", "90°", "45°"], "a": 3, "e": "tan(angle)=height/shadow=1, so the angle is 45°."},
            {"q": "What is the value of sin60°?", "o": ["1/2", "√3/2", "1/√2", "√3"], "a": 1, "e": "The standard value sin60°=√3/2."}
          ]
        },
        {
          id: 'sslc-ch7', name: '7. Coordinates', ml: 'സൂചകസംഖ്യകൾ',
          qs: [
            { q: 'What is the distance between (0, 0) and (3, 4)?', o: ['4', '5', '6', '7'], a: 1, e: '√(3² + 4²) = √25 = 5.' },
            { q: 'The midpoint of (2, 4) and (6, 8) is:', o: ['(3, 5)', '(4, 6)', '(4, 8)', '(8, 12)'], a: 1, e: '((2+6)/2, (4+8)/2) = (4, 6).' },
            { q: 'In which quadrant does (−3, 5) lie?', o: ['I', 'II', 'III', 'IV'], a: 1, e: 'x < 0 and y > 0 lies in Quadrant II.' },
            { q: 'Distance between (1, 2) and (1, 9):', o: ['5', '6', '7', '8'], a: 2, e: 'Same x-coordinate ⇒ |9 − 2| = 7.' },
            { q: 'Any point on the x-axis has which coordinate equal to 0?', o: ['x', 'y', 'Both', 'Neither'], a: 1, e: 'Points on x-axis have the form (x, 0).' }
          ,
            {"q": "What is the distance between the points (0,0) and (6,8)?", "o": ["8", "12", "14", "10"], "a": 3, "e": "Distance = √(6²+8²)=√100=10."},
            {"q": "What is the midpoint of the segment joining (2,4) and (6,10)?", "o": ["(4,6)", "(4,7)", "(8,14)", "(2,3)"], "a": 1, "e": "Midpoint = ((2+6)/2, (4+10)/2) = (4,7)."},
            {"q": "What is the slope of the line through (1,2) and (3,8)?", "o": ["3", "1/3", "2", "6"], "a": 0, "e": "Slope = (8−2)/(3−1) = 6/2 = 3."},
            {"q": "What is the centroid of the triangle with vertices (0,0), (6,0) and (0,9)?", "o": ["(3,3)", "(2,2)", "(2,3)", "(6,9)"], "a": 2, "e": "Centroid = ((0+6+0)/3, (0+0+9)/3) = (2,3)."},
            {"q": "A line has slope 2. What is the slope of a line perpendicular to it?", "o": ["2", "−2", "1/2", "−1/2"], "a": 3, "e": "Perpendicular slopes multiply to −1, so the slope is −1/2."}
          ]
        },
        {
          id: 'sslc-ch8', name: '8. Tangents', ml: 'തൊടുവരകൾ',
          qs: [
            { q: 'Angle between a tangent and the radius at the point of contact:', o: ['45°', '60°', '90°', '180°'], a: 2, e: 'A tangent is always perpendicular (90°) to the radius at contact.' },
            { q: 'Two tangents from an external point P to a circle have lengths:', o: ['Different', 'Equal', 'Double radius', 'Half radius'], a: 1, e: 'PA = PB always from an external point P.' },
            { q: 'A point P is 13 cm from the centre of a circle of radius 5 cm. Length of tangent from P:', o: ['8 cm', '10 cm', '12 cm', '14 cm'], a: 2, e: '√(13² − 5²) = √(169 − 25) = √144 = 12 cm.' },
            { q: 'How many tangents can be drawn to a circle from an external point?', o: ['0', '1', '2', 'Infinite'], a: 2, e: 'Exactly 2 tangents can be drawn from any outside point.' },
            { q: 'In a circle, if ∠APB = 70° between two tangents, find central angle ∠AOB.', o: ['70°', '90°', '110°', '140°'], a: 2, e: '∠APB + ∠AOB = 180° ⇒ ∠AOB = 110°.' }
          ,
            {"q": "What is the angle between a tangent to a circle and the radius at the point of contact?", "o": ["45°", "90°", "60°", "180°"], "a": 1, "e": "The radius to the point of contact is perpendicular to the tangent, so the angle is 90°."},
            {"q": "Two tangents PA and PB are drawn from an external point P to a circle. If PA=7 cm, what is PB?", "o": ["5 cm", "6 cm", "7 cm", "14 cm"], "a": 2, "e": "Tangents drawn from the same external point are equal, so PB=7 cm."},
            {"q": "The radius of a circle is 5 cm and the distance from its centre to an external point is 13 cm. What is the length of a tangent from that point?", "o": ["12 cm", "8 cm", "18 cm", "√194 cm"], "a": 0, "e": "Tangent length = √(13²−5²)=√144=12 cm."},
            {"q": "The angle between a tangent and a chord through the point of contact is 65°. What is the angle in the alternate segment?", "o": ["25°", "115°", "90°", "65°"], "a": 3, "e": "By the alternate segment theorem, the two angles are equal, so it is 65°."},
            {"q": "A tangent to a circle of radius 6 cm has length 8 cm. What is the distance from the centre to the external point?", "o": ["14 cm", "10 cm", "2 cm", "√28 cm"], "a": 1, "e": "Distance = √(6²+8²)=√100=10 cm."}
          ]
        },
        {
          id: 'sslc-ch9', name: '9. Polynomials & Equations', ml: 'ബഹുപദങ്ങളും സമവാക്യങ്ങളും',
          qs: [
            { q: 'If x − 2 is a factor of p(x), what is p(2)?', o: ['−2', '0', '2', '4'], a: 1, e: 'Factor Theorem: x − a is a factor iff p(a) = 0.' },
            { q: 'Remainder when p(x) = x² + 5 is divided by (x − 2):', o: ['5', '7', '9', '11'], a: 2, e: 'Remainder = p(2) = 2² + 5 = 9.' },
            { q: 'Factors of x² − 16 are:', o: ['(x−4)²', '(x+4)²', '(x−4)(x+4)', '(x−8)(x+2)'], a: 2, e: 'Difference of squares: (x − 4)(x + 4).' },
            { q: 'If p(x) = (x − 1)(x + 3), its zeros are:', o: ['1 and 3', '−1 and 3', '1 and −3', '−1 and −3'], a: 2, e: 'x − 1 = 0 ⇒ 1; x + 3 = 0 ⇒ −3.' },
            { q: 'Sum of the zeros of x² − 7x + 12:', o: ['−7', '7', '12', '−12'], a: 1, e: 'Zeros are 3 and 4 ⇒ Sum = 7 (= −b/a).' }
          ,
            {"q": "If p(x)=x²−3x+2, what is p(2)?", "o": ["2", "4", "0", "−2"], "a": 2, "e": "p(2)=4−6+2=0."},
            {"q": "What is the degree of the polynomial 4x³−2x²+7x−1?", "o": ["1", "2", "4", "3"], "a": 3, "e": "The highest power of x is 3, so the degree is 3."},
            {"q": "What is the zero of the polynomial 2x−6?", "o": ["−3", "3", "2", "6"], "a": 1, "e": "2x−6=0 gives 2x=6, so x=3."},
            {"q": "What is the sum of the zeroes of x²−9x+20?", "o": ["9", "20", "−9", "5"], "a": 0, "e": "For x²−9x+20, the sum of zeroes is 9 (the zeroes are 4 and 5)."},
            {"q": "If x=2 is a root of x²+kx−8=0, what is k?", "o": ["−2", "4", "2", "0"], "a": 2, "e": "Substituting x=2: 4+2k−8=0, so 2k=4 and k=2."}
          ]
        },
        {
          id: 'sslc-ch10', name: '10. Circles and Lines', ml: 'വൃത്തങ്ങളും വരകളും',
          qs: [
            { q: 'If two chords AB and CD intersect at P inside a circle, then PA × PB equals:', o: ['PC + PD', 'PC × PD', 'PC / PD', 'PC − PD'], a: 1, e: 'Intersecting chords theorem: PA × PB = PC × PD.' },
            { q: 'In a circle, PA = 4, PB = 6, PC = 3. Find PD.', o: ['5', '6', '8', '9'], a: 2, e: '4 × 6 = 3 × PD ⇒ PD = 24 / 3 = 8.' },
            { q: 'If diameter AB is perpendicular to chord CD at P, then:', o: ['PA × PB = PC²', 'PA + PB = PC', 'PA = PC', 'PB = PC'], a: 0, e: 'Since PC = PD, PA × PB = PC × PD = PC².' },
            { q: 'If PA = 9 and PB = 4 along diameter AB, what is half-chord PC?', o: ['5', '6', '7', '13'], a: 1, e: 'PC² = 9 × 4 = 36 ⇒ PC = 6.' },
            { q: 'A chord perpendicular to a diameter is divided into:', o: ['Unequal parts', 'Two equal parts', '3 parts', 'Tangents'], a: 1, e: 'Perpendicular from centre bisects the chord.' }
          ,
            {"q": "The distance from the centre of a circle to a line is less than the radius. In how many points does the line meet the circle?", "o": ["Two points", "One point", "No points", "Infinitely many points"], "a": 0, "e": "A line closer to the centre than the radius cuts the circle at two points."},
            {"q": "A chord of a circle of radius 10 cm is at a distance of 6 cm from the centre. What is the length of the chord?", "o": ["8 cm", "12 cm", "16 cm", "20 cm"], "a": 2, "e": "Half the chord is √(10²−6²)=8 cm, so the chord is 16 cm."},
            {"q": "A perpendicular from the centre of a circle to a chord of length 24 cm meets the chord at its midpoint. How long is each part?", "o": ["24 cm", "12 cm", "6 cm", "18 cm"], "a": 1, "e": "The perpendicular from the centre bisects the chord: 24/2=12 cm each."},
            {"q": "What is the length of the longest chord of a circle of radius 9 cm?", "o": ["9 cm", "27 cm", "36 cm", "18 cm"], "a": 3, "e": "The longest chord is the diameter: 2×9=18 cm."},
            {"q": "Two circles have radii 5 cm and 3 cm, and the distance between their centres is 8 cm. How do the circles meet?", "o": ["They touch externally", "They touch internally", "They are separate", "One lies inside the other"], "a": 0, "e": "The sum of the radii is 5+3=8 cm, equal to the distance between centres, so they touch externally."}
          ]
        },
        {
          id: 'sslc-ch11', name: '11. Geometry and Algebra', ml: 'ജ്യാമിതിയും ബീജഗണിതവും',
          qs: [
            { q: 'What is the slope of the line joining (1, 2) and (3, 8)?', o: ['2', '3', '4', '6'], a: 1, e: 'm = (8 − 2) / (3 − 1) = 6 / 2 = 3.' },
            { q: 'Slope of a horizontal line (parallel to x-axis):', o: ['0', '1', '−1', 'Undefined'], a: 0, e: 'No vertical rise ⇒ slope = 0.' },
            { q: 'Equation of the line with slope 2 passing through (0, 5):', o: ['y = 2x + 5', 'y = 5x + 2', 'y = 2x − 5', 'x = 2y + 5'], a: 0, e: 'y = mx + c ⇒ y = 2x + 5.' },
            { q: 'Two non-vertical lines are parallel when their slopes are:', o: ['Opposite', 'Equal', 'Reciprocal', 'Zero'], a: 1, e: 'Parallel lines always have equal slopes.' },
            { q: 'Point dividing segment from (0, 0) to (10, 10) in ratio 1 : 4:', o: ['(2, 2)', '(4, 4)', '(5, 5)', '(8, 8)'], a: 0, e: '((1×10)/5, (1×10)/5) = (2, 2).' }
          ,
            {"q": "Two similar triangles have corresponding sides in the ratio 2:1 (larger to smaller). What is the ratio of their areas?", "o": ["2:1", "4:1", "8:1", "16:1"], "a": 1, "e": "Areas of similar triangles are in the square of the side ratio: 2²:1²=4:1."},
            {"q": "The legs of a right triangle are 6 cm and 8 cm. What is the hypotenuse?", "o": ["7 cm", "12 cm", "14 cm", "10 cm"], "a": 3, "e": "Hypotenuse = √(6²+8²)=√100=10 cm."},
            {"q": "What is the area of a circle of radius 7 cm? (Take π=22/7)", "o": ["154 cm²", "44 cm²", "77 cm²", "308 cm²"], "a": 0, "e": "Area = πr² = 22/7 × 49 = 154 cm²."},
            {"q": "The legs of a right triangle are 9 cm and 12 cm. What is the hypotenuse?", "o": ["13 cm", "21 cm", "15 cm", "12 cm"], "a": 2, "e": "Hypotenuse = √(9²+12²)=√225=15 cm."},
            {"q": "Corresponding sides of two similar triangles are 4 cm and 12 cm. What is the ratio of the area of the smaller to the area of the larger?", "o": ["1:3", "1:9", "3:1", "9:1"], "a": 1, "e": "The side ratio is 4:12=1:3, so the area ratio is 1²:3²=1:9."}
          ]
        },
        {
          id: 'sslc-ch12', name: '12. Solids', ml: 'ഘനരൂപങ്ങൾ',
          qs: [
            { q: 'Curved surface area of a cone with radius r and slant height l:', o: ['πr²', 'πrl', '2πrh', '4πr²'], a: 1, e: 'CSA of a cone = πrl.' },
            { q: 'Slant height l of a cone of radius 6 cm and height 8 cm:', o: ['9 cm', '10 cm', '12 cm', '14 cm'], a: 1, e: 'l = √(6² + 8²) = √100 = 10 cm.' },
            { q: 'Surface area of a sphere of radius 7 cm (π = 22/7):', o: ['154 cm²', '308 cm²', '616 cm²', '1232 cm²'], a: 2, e: 'SA = 4πr² = 4 × (22/7) × 49 = 616 cm².' },
            { q: 'Volume of a cone compared to a cylinder with same base and height:', o: ['Equal', '1/2', '1/3', '1/4'], a: 2, e: 'V(cone) = (1/3)πr²h.' },
            { q: 'Volume of a hemisphere of radius r is:', o: ['(4/3)πr³', '(2/3)πr³', 'πr³', '2πr²'], a: 1, e: 'Half of a sphere = (2/3)πr³.' }
          ,
            {"q": "What is the volume of a cylinder of radius 7 cm and height 10 cm? (Take π=22/7)", "o": ["440 cm³", "770 cm³", "1540 cm³", "3080 cm³"], "a": 2, "e": "Volume = πr²h = 22/7 × 49 × 10 = 1540 cm³."},
            {"q": "A cone has base radius 3 cm and height 4 cm. What is its slant height?", "o": ["5 cm", "6 cm", "7 cm", "25 cm"], "a": 0, "e": "Slant height = √(3²+4²)=√25=5 cm."},
            {"q": "What is the volume of a sphere of radius 3 cm?", "o": ["12π cm³", "18π cm³", "27π cm³", "36π cm³"], "a": 3, "e": "Volume = 4/3 πr³ = 4/3 π × 27 = 36π cm³."},
            {"q": "What is the total surface area of a cube of edge 5 cm?", "o": ["25 cm²", "150 cm²", "125 cm²", "100 cm²"], "a": 1, "e": "Surface area = 6×5² = 6×25 = 150 cm²."},
            {"q": "What is the curved surface area of a hemisphere of radius 7 cm? (Take π=22/7)", "o": ["154 cm²", "616 cm²", "308 cm²", "88 cm²"], "a": 2, "e": "Curved surface area = 2πr² = 2 × 22/7 × 49 = 308 cm²."}
          ]
        },
        {
          id: 'sslc-ch13', name: '13. Statistics', ml: 'സ്ഥിതിവിവരക്കണക്ക്',
          qs: [
            { q: 'Find the median of: 3, 7, 9, 12, 15:', o: ['7', '9', '10', '12'], a: 1, e: 'Already sorted; middle (3rd) value is 9.' },
            { q: 'Median of 4, 8, 10, 14:', o: ['8', '9', '10', '11'], a: 1, e: 'Average of middle two values: (8 + 10) / 2 = 9.' },
            { q: 'If scores are arranged in ascending order and n = 11, which position is the median?', o: ['5th', '6th', '7th', '8th'], a: 1, e: '(n + 1)/2 = 12/2 = 6th score.' },
            { q: 'The most frequently occurring value in a dataset is the:', o: ['Mean', 'Median', 'Mode', 'Range'], a: 2, e: 'Mode = most frequent value.' },
            { q: 'Range of the numbers 12, 5, 19, 8, 25:', o: ['12', '17', '20', '25'], a: 2, e: 'Range = Max − Min = 25 − 5 = 20.' }
          ,
            {"q": "What is the mean of 4, 6, 8, 10, 12?", "o": ["6", "10", "12", "8"], "a": 3, "e": "Sum = 40, and there are 5 numbers, so the mean is 40/5=8."},
            {"q": "What is the median of 3, 7, 5, 9, 11?", "o": ["5", "7", "9", "11"], "a": 1, "e": "In order: 3, 5, 7, 9, 11. The middle value is 7."},
            {"q": "What is the mode of 2, 4, 4, 6, 4, 8?", "o": ["4", "2", "6", "8"], "a": 0, "e": "The value 4 occurs three times, more than any other, so the mode is 4."},
            {"q": "What is the range of the data 4, 9, 15, 7?", "o": ["4", "15", "11", "19"], "a": 2, "e": "Range = largest − smallest = 15−4 = 11."},
            {"q": "The mean of 5 numbers is 20. What is their sum?", "o": ["20", "25", "80", "100"], "a": 3, "e": "Sum = mean × number of values = 20×5 = 100."}
          ]
        }
      ]
    }
  }
};
