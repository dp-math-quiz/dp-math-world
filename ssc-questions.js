/* DP MATH WORLD SSC Quantitative Aptitude bank — Batch 1+2+3+4+5+6+Final (2026-12-21)
 * Percentage, Ratio, Profit-Loss & Discount, Time & Work, Average/Mixture,
 * Time-Speed-Distance, Simple & Compound Interest, Number System,
 * Algebra & Surds, Geometry: Triangles, Geometry: Circles & Quadrilaterals,
 * Mensuration 2D, Mensuration 3D, Trigonometry & Heights and Distances,
 * Data Interpretation, Statistics & Probability — 100 each (1500 total, complete).
 * Each topic: 30 Easy + 40 Moderate + 30 Difficult. Original questions,
 * answers recomputed programmatically at generation time. */
const SSC_TOPICS = {
 "percentage": [
  {
   "question": "What is 15% of 240?",
   "options": [
    "44",
    "36",
    "32",
    "40"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "15% of 240 = 15/100 × 240 = 36. Shortcut: 10% of 240 is 24; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "Calculate 12.5% of 640?",
   "options": [
    "72",
    "64",
    "88",
    "80"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "12.5% of 640 = 12.5/100 × 640 = 80. Shortcut: 10% of 640 is 64; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "Find 35% of 420?",
   "options": [
    "147",
    "192",
    "177",
    "162"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "35% of 420 = 35/100 × 420 = 147. Shortcut: 10% of 420 is 42; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "What is 8% of 1,250?",
   "options": [
    "90",
    "100",
    "80",
    "70"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "8% of 1,250 = 8/100 × 1,250 = 100. Shortcut: 10% of 1,250 is 125; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "Calculate 45% of 360?",
   "options": [
    "130",
    "178",
    "194",
    "162"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "45% of 360 = 45/100 × 360 = 162. Shortcut: 10% of 360 is 36; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "Find 6% of 950?",
   "options": [
    "57",
    "69",
    "51",
    "63"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "6% of 950 = 6/100 × 950 = 57. Shortcut: 10% of 950 is 95; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "What is 75% of 480?",
   "options": [
    "324",
    "360",
    "288",
    "396"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "75% of 480 = 75/100 × 480 = 360. Shortcut: 10% of 480 is 48; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "Calculate 18% of 750?",
   "options": [
    "163",
    "177",
    "135",
    "149"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "18% of 750 = 18/100 × 750 = 135. Shortcut: 10% of 750 is 75; scale it.",
   "topic": "Percentage"
  },
  {
   "question": "Express 1/8 as a percentage.",
   "options": [
    "10%",
    "12.5%",
    "7.5%",
    "5%"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "1/8 × 100 = 12.5%. Shortcut: make the denominator 100.",
   "topic": "Percentage"
  },
  {
   "question": "Express 3/20 as a percentage.",
   "options": [
    "15%",
    "17.5%",
    "10%",
    "20%"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "3/20 × 100 = 15%. Shortcut: make the denominator 100.",
   "topic": "Percentage"
  },
  {
   "question": "Express 7/25 as a percentage.",
   "options": [
    "30.5%",
    "25.5%",
    "28%",
    "33%"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "7/25 × 100 = 28%. Shortcut: make the denominator 100.",
   "topic": "Percentage"
  },
  {
   "question": "Express 5/16 as a percentage.",
   "options": [
    "28.75%",
    "33.75%",
    "26.25%",
    "31.25%"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "5/16 × 100 = 31.25%. Shortcut: make the denominator 100.",
   "topic": "Percentage"
  },
  {
   "question": "Express 9/40 as a percentage.",
   "options": [
    "30%",
    "27.5%",
    "25%",
    "22.5%"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "9/40 × 100 = 22.5%. Shortcut: make the denominator 100.",
   "topic": "Percentage"
  },
  {
   "question": "Express 13/50 as a percentage.",
   "options": [
    "23.5%",
    "18.5%",
    "26%",
    "21%"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "13/50 × 100 = 26%. Shortcut: make the denominator 100.",
   "topic": "Percentage"
  },
  {
   "question": "Express 37.5% as a fraction in its simplest form.",
   "options": [
    "5/8",
    "3/8",
    "3/4",
    "3/10"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "37.5% = 37.5/100, which simplifies to 3/8.",
   "topic": "Percentage"
  },
  {
   "question": "Express 62.5% as a fraction in its simplest form.",
   "options": [
    "7/10",
    "3/5",
    "5/8",
    "5/6"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "62.5% = 62.5/100, which simplifies to 5/8.",
   "topic": "Percentage"
  },
  {
   "question": "Express 87.5% as a fraction in its simplest form.",
   "options": [
    "8/9",
    "3/4",
    "7/8",
    "7/10"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "87.5% = 87.5/100, which simplifies to 7/8.",
   "topic": "Percentage"
  },
  {
   "question": "Express 45% as a fraction in its simplest form.",
   "options": [
    "9/25",
    "9/20",
    "4/9",
    "2/5"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "45% = 45/100, which simplifies to 9/20.",
   "topic": "Percentage"
  },
  {
   "question": "The price of an article is ₹800. It increases by 15%. What is the new price?",
   "options": [
    "₹920",
    "₹800",
    "₹120",
    "₹680"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Multiply by 1.15: 800 × 1.15 = ₹920. Shortcut: use the multiplier, not two separate steps.",
   "topic": "Percentage"
  },
  {
   "question": "A monthly salary of ₹25,000 is increased by 12%. What is the new salary?",
   "options": [
    "₹3,000",
    "₹22,000",
    "₹25,000",
    "₹28,000"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Multiply by 1.12: 25,000 × 1.12 = ₹28,000. Shortcut: use the multiplier, not two separate steps.",
   "topic": "Percentage"
  },
  {
   "question": "A number 640 is decreased by 25%. What is the resulting number?",
   "options": [
    "480",
    "640",
    "800",
    "160"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Multiply by 0.75: 640 × 0.75 = 480. Shortcut: use the multiplier, not two separate steps.",
   "topic": "Percentage"
  },
  {
   "question": "A machine worth ₹45,000 loses 10% of its value in a year. What is its value after the year?",
   "options": [
    "₹45,000",
    "₹4,500",
    "₹40,500",
    "₹49,500"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Multiply by 0.9: 45,000 × 0.9 = ₹40,500. Shortcut: use the multiplier, not two separate steps.",
   "topic": "Percentage"
  },
  {
   "question": "The population of a town is 12,000. It increases by 8% in a year. What is the population after the year?",
   "options": [
    "12,960",
    "960",
    "12,000",
    "11,040"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Multiply by 1.08: 12,000 × 1.08 = 12,960. Shortcut: use the multiplier, not two separate steps.",
   "topic": "Percentage"
  },
  {
   "question": "A book priced at ₹350 is sold at a 20% discount. What is the selling price?",
   "options": [
    "₹70",
    "₹420",
    "₹350",
    "₹280"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Multiply by 0.8: 350 × 0.8 = ₹280. Shortcut: use the multiplier, not two separate steps.",
   "topic": "Percentage"
  },
  {
   "question": "A student scores 450 marks out of 600. What is the percentage of marks obtained?",
   "options": [
    "65%",
    "85%",
    "75%",
    "80%"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "450/600 × 100 = 75%. Shortcut: 450/600 simplifies to 3/4 = 75%.",
   "topic": "Percentage"
  },
  {
   "question": "A student obtains 68% marks in an examination of 500 marks. How many marks did the student obtain?",
   "options": [
    "320 marks",
    "340 marks",
    "380 marks",
    "360 marks"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "68% of 500 = 68/100 × 500 = 340 marks.",
   "topic": "Percentage"
  },
  {
   "question": "The pass percentage in an examination of 750 marks is 40%. How many marks are needed to pass?",
   "options": [
    "350 marks",
    "200 marks",
    "250 marks",
    "300 marks"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "40% of 750 = 300 marks.",
   "topic": "Percentage"
  },
  {
   "question": "30 is what percentage of 120?",
   "options": [
    "25%",
    "40%",
    "20%",
    "30%"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "30/120 × 100 = 25%. The base (denominator) is 120.",
   "topic": "Percentage"
  },
  {
   "question": "By what percentage is 90 more than 75?",
   "options": [
    "15%",
    "25%",
    "20%",
    "16.67%"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Increase = 15 on a base of 75: 15/75 × 100 = 20%.",
   "topic": "Percentage"
  },
  {
   "question": "By what percentage is 60 less than 80?",
   "options": [
    "25%",
    "20%",
    "30%",
    "33.33%"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Decrease = 20 on a base of 80: 20/80 × 100 = 25%.",
   "topic": "Percentage"
  },
  {
   "question": "The price of an article is ₹2,000. It first increases by 10% and then decreases by 10%. What is the final price?",
   "options": [
    "₹2,200",
    "₹1,800",
    "₹2,000",
    "₹1,980"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Final = 2,000 × 1.1 × 0.9 = ₹1,980. Shortcut: multiply the two multipliers together first.",
   "topic": "Percentage"
  },
  {
   "question": "A number is first increased by 20% and then increased by 25%. What is the net percentage increase?",
   "options": [
    "50%",
    "20%",
    "45%",
    "25%"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Net multiplier = 1.2 × 1.25 = 1.5, so the net increase is 50%. Shortcut: successive % changes multiply; never add them.",
   "topic": "Percentage"
  },
  {
   "question": "The value of an item is ₹5,000. It decreases by 20% and then again by 10%. What is its final value?",
   "options": [
    "₹3,600",
    "₹3,500",
    "₹4,000",
    "₹4,500"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Final = 5,000 × 0.8 × 0.9 = ₹3,600. Shortcut: multiply the two multipliers together first.",
   "topic": "Percentage"
  },
  {
   "question": "A salary of ₹40,000 is increased by 15% and later reduced by 10%. What is the final salary?",
   "options": [
    "₹42,000",
    "₹41,400",
    "₹36,000",
    "₹46,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Final = 40,000 × 1.15 × 0.9 = ₹41,400. Shortcut: multiply the two multipliers together first.",
   "topic": "Percentage"
  },
  {
   "question": "An article priced at ₹1,600 is marked up by 25% and then discounted by 20%. What is the final price?",
   "options": [
    "₹1,680",
    "₹1,600",
    "₹1,280",
    "₹2,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Final = 1,600 × 1.25 × 0.8 = ₹1,600. Shortcut: multiply the two multipliers together first.",
   "topic": "Percentage"
  },
  {
   "question": "A value first decreases by 30% and then increases by 20%. What is the net percentage change?",
   "options": [
    "-16%",
    "-10%",
    "-20%",
    "-14%"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Net multiplier = 0.70 × 1.20 = 0.84, so the net change is -16% (a 16% decrease).",
   "topic": "Percentage"
  },
  {
   "question": "The population of a town is 50,000. It grows by 10% per year. What will the population be after 2 years?",
   "options": [
    "55,000",
    "60,000",
    "60,500",
    "66,550"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "After 2 years: 50,000 × (1.1)² = 60,500. Shortcut: compound change means squaring the yearly multiplier.",
   "topic": "Percentage"
  },
  {
   "question": "A machine worth ₹80,000 depreciates by 10% per year. What is its value after 2 years?",
   "options": [
    "₹64,000",
    "₹64,800",
    "₹58,320",
    "₹72,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "After 2 years: 80,000 × (0.9)² = ₹64,800. Shortcut: compound change means squaring the yearly multiplier.",
   "topic": "Percentage"
  },
  {
   "question": "A car bought for ₹6,00,000 depreciates by 15% per year. What is its value after 2 years?",
   "options": [
    "₹510,000",
    "₹368,475",
    "₹433,500",
    "₹420,000"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "After 2 years: 600,000 × (0.85)² = ₹433,500. Shortcut: compound change means squaring the yearly multiplier.",
   "topic": "Percentage"
  },
  {
   "question": "The population of a city is 1,50,000. It decreases by 4% per year. What will the population be after 2 years?",
   "options": [
    "144,000",
    "138,240",
    "138,000",
    "132,710.4"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "After 2 years: 150,000 × (0.96)² = 138,240. Shortcut: compound change means squaring the yearly multiplier.",
   "topic": "Percentage"
  },
  {
   "question": "The population of a village is 25,000. It grows by 20% per year. What will the population be after 2 years?",
   "options": [
    "30,000",
    "35,000",
    "36,000",
    "43,200"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "After 2 years: 25,000 × (1.2)² = 36,000. Shortcut: compound change means squaring the yearly multiplier.",
   "topic": "Percentage"
  },
  {
   "question": "A person earns ₹60,000 per month and spends 75% of it. How much does the person save per month?",
   "options": [
    "₹12,000",
    "₹15,000",
    "₹18,000",
    "₹45,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Saving = 25% of ₹60,000 = ₹15,000.",
   "topic": "Percentage"
  },
  {
   "question": "A person spends 80% of the monthly income and saves ₹12,000. What is the monthly income?",
   "options": [
    "₹72,000",
    "₹60,000",
    "₹50,000",
    "₹48,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Saving is 20% of income, so income = 12,000/0.20 = ₹60,000.",
   "topic": "Percentage"
  },
  {
   "question": "A person's income is ₹50,000 and expenditure is ₹40,000. If income increases by 20% and expenditure increases by 10%, by what percentage do the savings increase?",
   "options": [
    "40%",
    "10%",
    "60%",
    "20%"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Old saving ₹10,000; new saving = ₹60,000 − ₹44,000 = ₹16,000. Increase = 6,000/10,000 × 100 = 60%.",
   "topic": "Percentage"
  },
  {
   "question": "Out of a monthly income of ₹70,000, a person spends 30% on rent and 45% on food. How much money is left?",
   "options": [
    "₹21,000",
    "₹31,500",
    "₹14,000",
    "₹17,500"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Left = 25% of ₹70,000 = ₹17,500.",
   "topic": "Percentage"
  },
  {
   "question": "A person's expenditure is ₹36,000 and the savings are 20% of the expenditure. What is the income?",
   "options": [
    "₹28,800",
    "₹43,200",
    "₹40,000",
    "₹45,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Saving = 20% of ₹36,000 = ₹7,200; income = ₹36,000 + ₹7,200 = ₹43,200.",
   "topic": "Percentage"
  },
  {
   "question": "From a salary of ₹80,000, a person pays 10% as tax and then saves 20% of the remaining amount. How much is left for other expenses?",
   "options": [
    "₹56,000",
    "₹64,000",
    "₹72,000",
    "₹57,600"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Left = 80,000 × 0.90 × 0.80 = ₹57,600. Shortcut: apply the multipliers in sequence.",
   "topic": "Percentage"
  },
  {
   "question": "An employee's salary is reduced by 20%. By what percentage must the reduced salary be increased to restore the original salary?",
   "options": [
    "25%",
    "30%",
    "22.5%",
    "20%"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Take salary as 100 → 80. To return, increase 20 on a base of 80: 20/80 × 100 = 25%. Shortcut: to undo a fall of x%, rise by x/(100−x) × 100.",
   "topic": "Percentage"
  },
  {
   "question": "After a 25% increase, an employee's salary becomes ₹45,000. What was the salary before the increase?",
   "options": [
    "₹33,750",
    "₹40,000",
    "₹36,000",
    "₹37,500"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Original = 45,000/1.25 = ₹36,000. Shortcut: divide by the multiplier; do not subtract 25%.",
   "topic": "Percentage"
  },
  {
   "question": "A's salary is 20% more than B's salary. By what percentage is B's salary less than A's salary?",
   "options": [
    "15%",
    "20%",
    "25%",
    "16.67%"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Take B = 100, A = 120. B is less by 20 on a base of 120: 20/120 × 100 = 16.67%.",
   "topic": "Percentage"
  },
  {
   "question": "A's salary is 30% less than B's salary. By what percentage is B's salary more than A's salary?",
   "options": [
    "30%",
    "42.86%",
    "40%",
    "35%"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Take B = 100, A = 70. B is more by 30 on a base of 70: 30/70 × 100 = 42.86%.",
   "topic": "Percentage"
  },
  {
   "question": "A student scores 35% marks and fails by 20 marks. The pass percentage is 40%. What are the maximum marks?",
   "options": [
    "400 marks",
    "500 marks",
    "350 marks",
    "450 marks"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The gap is 5% of maximum marks = 20, so maximum = 20/0.05 = 400 marks.",
   "topic": "Percentage"
  },
  {
   "question": "A student scores 72% marks, which is 540 marks. What are the maximum marks?",
   "options": [
    "800 marks",
    "700 marks",
    "750 marks",
    "650 marks"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Maximum = 540/0.72 = 750 marks.",
   "topic": "Percentage"
  },
  {
   "question": "The pass percentage is 40%. A candidate scores 180 marks and fails by 20 marks. What are the maximum marks?",
   "options": [
    "600 marks",
    "500 marks",
    "450 marks",
    "550 marks"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Pass marks = 200 = 40% of maximum, so maximum = 200/0.40 = 500 marks.",
   "topic": "Percentage"
  },
  {
   "question": "To pass an examination of 500 marks, a student needs 50%. The student scores 210 marks. How many more marks are needed to pass?",
   "options": [
    "40 marks",
    "60 marks",
    "50 marks",
    "30 marks"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Pass marks = 250; shortfall = 250 − 210 = 40 marks.",
   "topic": "Percentage"
  },
  {
   "question": "In an examination of 500 marks, A scores 80% and B scores 65%. By how many marks does A score more than B?",
   "options": [
    "100 marks",
    "60 marks",
    "75 marks",
    "90 marks"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Difference = 15% of 500 = 75 marks.",
   "topic": "Percentage"
  },
  {
   "question": "In an election between two candidates, 50,000 votes are cast. The winner gets 60% of the votes. By how many votes does the winner win?",
   "options": [
    "20,000 votes",
    "15,000 votes",
    "5,000 votes",
    "10,000 votes"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Margin = (60% − 40%) of 50,000 = 10,000 votes.",
   "topic": "Percentage"
  },
  {
   "question": "In an election between two candidates, the winner gets 54% of the votes and wins by 3,200 votes. How many votes are cast in total?",
   "options": [
    "40,000 votes",
    "32,000 votes",
    "36,000 votes",
    "48,000 votes"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Margin is 8% of total votes, so total = 3,200/0.08 = 40,000 votes.",
   "topic": "Percentage"
  },
  {
   "question": "A candidate gets 45% of the 80,000 votes cast in an election. How many votes does the candidate get?",
   "options": [
    "24,000 votes",
    "32,000 votes",
    "36,000 votes",
    "28,000 votes"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "45% of 80,000 = 36,000 votes.",
   "topic": "Percentage"
  },
  {
   "question": "In an election, 50,000 votes are cast and 10% are invalid. The winner gets 60% of the valid votes. How many votes does the winner get?",
   "options": [
    "25,000 votes",
    "30,000 votes",
    "27,000 votes",
    "24,000 votes"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Valid votes = 45,000; winner = 60% of 45,000 = 27,000 votes.",
   "topic": "Percentage"
  },
  {
   "question": "A 40-litre salt solution contains 10% salt. How many litres of salt does it contain?",
   "options": [
    "3 L",
    "6 L",
    "5 L",
    "4 L"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "10% of 40 L = 4 L.",
   "topic": "Percentage"
  },
  {
   "question": "A 60-litre mixture of milk and water contains 80% milk. How many litres of water does it contain?",
   "options": [
    "12 L",
    "48 L",
    "15 L",
    "10 L"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Water is 20% of 60 L = 12 L.",
   "topic": "Percentage"
  },
  {
   "question": "How many litres of water must be added to 50 litres of a 20% salt solution to make it a 10% salt solution?",
   "options": [
    "50 L",
    "25 L",
    "40 L",
    "100 L"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Salt = 10 L stays fixed. For 10%, total must be 10/0.10 = 100 L, so add 50 L of water.",
   "topic": "Percentage"
  },
  {
   "question": "A 30 kg alloy contains 70% copper and the rest is another metal. How many kilograms of the other metal are there?",
   "options": [
    "7 kg",
    "21 kg",
    "12 kg",
    "9 kg"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Other metal is 30% of 30 kg = 9 kg.",
   "topic": "Percentage"
  },
  {
   "question": "The price of sugar increases by 25%. By what percentage should a family reduce its consumption so that the expenditure remains the same?",
   "options": [
    "15%",
    "20%",
    "25%",
    "30%"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Reduction = 25/125 × 100 = 20%. Shortcut: for a price rise of x%, cut consumption by x/(100+x) × 100.",
   "topic": "Percentage"
  },
  {
   "question": "The price of rice decreases by 20%. By what percentage can consumption be increased so that the expenditure remains the same?",
   "options": [
    "20%",
    "30%",
    "16.67%",
    "25%"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Increase = 20/80 × 100 = 25%. Shortcut: for a price fall of x%, raise consumption by x/(100−x) × 100.",
   "topic": "Percentage"
  },
  {
   "question": "The price of an item increases by 20% and its consumption decreases by 10%. What is the percentage increase in expenditure?",
   "options": [
    "8%",
    "2%",
    "12%",
    "10%"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Expenditure multiplier = 1.20 × 0.90 = 1.08, so expenditure increases by 8%.",
   "topic": "Percentage"
  },
  {
   "question": "The price of an item increases by 10% and its consumption decreases by 10%. What is the percentage decrease in expenditure?",
   "options": [
    "0%",
    "10%",
    "2%",
    "1%"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Expenditure multiplier = 1.10 × 0.90 = 0.99, so expenditure decreases by 1%.",
   "topic": "Percentage"
  },
  {
   "question": "The price of petrol falls by 25%. By what percentage must consumption increase so that the expenditure remains the same?",
   "options": [
    "30%",
    "40%",
    "33.33%",
    "25%"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Increase = 25/75 × 100 = 33.33%.",
   "topic": "Percentage"
  },
  {
   "question": "A length is measured as 48 cm instead of the actual 50 cm. What is the percentage error?",
   "options": [
    "5%",
    "4.17%",
    "2%",
    "4%"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Error = 2 cm on an actual 50 cm: 2/50 × 100 = 4%. The base is the actual value.",
   "topic": "Percentage"
  },
  {
   "question": "The price of an article first increases by 20% and then decreases by 10%. If the final price is ₹10,800, what was the original price?",
   "options": [
    "₹10,000",
    "₹12,000",
    "₹9,720",
    "₹9,000"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Original = 10,800/(1.20 × 0.90) = 10,800/1.08 = ₹10,000.",
   "topic": "Percentage"
  },
  {
   "question": "Three successive discounts of 30%, 20% and 10% are given on an article. What is the net percentage discount?",
   "options": [
    "60%",
    "45%",
    "50.4%",
    "49.6%"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Payable fraction = 0.70 × 0.80 × 0.90 = 0.504, so the net discount is 49.6%.",
   "topic": "Percentage"
  },
  {
   "question": "A value increases by 10%, then decreases by 10%, and then increases by 10% again. What is the net percentage increase?",
   "options": [
    "8.9%",
    "9.9%",
    "0%",
    "10%"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Net multiplier = 1.10 × 0.90 × 1.10 = 1.089, so the net increase is 8.9%.",
   "topic": "Percentage"
  },
  {
   "question": "The price of a share falls by 30%. By what percentage must it rise from the reduced price to return to its original price?",
   "options": [
    "42.86%",
    "30%",
    "45%",
    "35%"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Take price as 100 → 70. Rise needed = 30/70 × 100 = 42.86%.",
   "topic": "Percentage"
  },
  {
   "question": "A's income is 30% more than B's income, and B's income is 20% less than C's income. By what percentage is A's income more than C's income?",
   "options": [
    "10%",
    "2%",
    "6%",
    "4%"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Take C = 100, then B = 80 and A = 1.30 × 80 = 104. So A is 4% more than C.",
   "topic": "Percentage"
  },
  {
   "question": "A number is decreased by 20% and then increased by 30%. If the final number is 1,040, what was the original number?",
   "options": [
    "1,040",
    "800",
    "1,000",
    "1,200"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Original = 1,040/(0.80 × 1.30) = 1,040/1.04 = 1,000.",
   "topic": "Percentage"
  },
  {
   "question": "The population of a town grows by 10% per year. If the population after 2 years is 1,21,000, what was the population 2 years ago?",
   "options": [
    "110,000",
    "105,000",
    "99,000",
    "100,000"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Earlier population = 1,21,000/(1.10)² = 1,21,000/1.21 = 100,000.",
   "topic": "Percentage"
  },
  {
   "question": "A machine depreciates by 10% per year. If its value after 3 years is ₹72,900, what was its original value?",
   "options": [
    "₹110,000",
    "₹100,000",
    "₹90,000",
    "₹81,000"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Original = 72,900/(0.90)³ = 72,900/0.729 = ₹100,000.",
   "topic": "Percentage"
  },
  {
   "question": "The population of a town is 80,000. It increases by 10% in the first year and decreases by 5% in the second year. What is the population after 2 years?",
   "options": [
    "88,000",
    "83,600",
    "80,000",
    "84,000"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Population = 80,000 × 1.10 × 0.95 = 83,600.",
   "topic": "Percentage"
  },
  {
   "question": "A machine worth ₹5,00,000 depreciates by 20% in the first year and by 10% in the second year. What is its value after 2 years?",
   "options": [
    "₹350,000",
    "₹360,000",
    "₹450,000",
    "₹400,000"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Value = 5,00,000 × 0.80 × 0.90 = ₹360,000.",
   "topic": "Percentage"
  },
  {
   "question": "The population of a city is 1,00,000. It grows by 10% in the first year and by 20% in the second year. What is the population after 2 years?",
   "options": [
    "110,000",
    "132,000",
    "120,000",
    "130,000"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Population = 1,00,000 × 1.10 × 1.20 = 132,000.",
   "topic": "Percentage"
  },
  {
   "question": "A person saves 20% of the income. If the income increases by 30% and the expenditure increases by 20%, by what percentage do the savings increase?",
   "options": [
    "30%",
    "10%",
    "70%",
    "50%"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Take income 100: expenditure 80, saving 20. New saving = 130 − 96 = 34. Increase = 14/20 × 100 = 70%. Shortcut: assume income = 100.",
   "topic": "Percentage"
  },
  {
   "question": "A person spends 60% of the income, and then spends 75% of the remaining amount. What percentage of the original income is saved?",
   "options": [
    "5%",
    "10%",
    "15%",
    "25%"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Remaining after first spending = 40%; saving = 25% of 40% = 10% of income.",
   "topic": "Percentage"
  },
  {
   "question": "A person saves 30% of the income. If the income increases by 20% and the expenditure increases by 10%, by what percentage do the savings increase?",
   "options": [
    "20%",
    "10%",
    "30%",
    "43.33%"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Take income 100: expenditure 70, saving 30. New saving = 120 − 77 = 43. Increase = 13/30 × 100 = 43.33%.",
   "topic": "Percentage"
  },
  {
   "question": "A person spends 25% of the income on rent and 20% of the remaining income on food. What percentage of the income is saved?",
   "options": [
    "75%",
    "65%",
    "60%",
    "55%"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "After rent, 75% remains; food takes 20% of 75% = 15%, so saving = 75% − 15% = 60%.",
   "topic": "Percentage"
  },
  {
   "question": "A person saves 40% of the income. If the income increases by 25% and the expenditure increases by 10%, by what percentage do the savings increase?",
   "options": [
    "60%",
    "47.5%",
    "25%",
    "35%"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Take income 100: expenditure 60, saving 40. New saving = 125 − 66 = 59. Increase = 19/40 × 100 = 47.5%.",
   "topic": "Percentage"
  },
  {
   "question": "In an examination, a student scoring 30% marks fails by 30 marks, while another student scoring 42% marks gets 42 marks more than the pass marks. What are the maximum marks?",
   "options": [
    "500 marks",
    "700 marks",
    "550 marks",
    "600 marks"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The difference of 12% of maximum marks equals 30 + 42 = 72, so maximum = 72/0.12 = 600 marks.",
   "topic": "Percentage"
  },
  {
   "question": "The pass percentage in an examination is 45%. A student scores 32% marks and fails by 65 marks. What are the maximum marks?",
   "options": [
    "500 marks",
    "550 marks",
    "450 marks",
    "600 marks"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The gap is 13% of maximum marks = 65, so maximum = 65/0.13 = 500 marks.",
   "topic": "Percentage"
  },
  {
   "question": "A student scores 280 marks and fails by 20 marks. If the pass percentage is 50%, what are the maximum marks?",
   "options": [
    "600 marks",
    "500 marks",
    "560 marks",
    "700 marks"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Pass marks = 300 = 50% of maximum, so maximum = 600 marks.",
   "topic": "Percentage"
  },
  {
   "question": "A student must score 60% in aggregate in 5 subjects of 100 marks each. The student scores 55, 62, 58 and 64 in four subjects. How many marks are needed in the fifth subject?",
   "options": [
    "61 marks",
    "59 marks",
    "65 marks",
    "60 marks"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Total needed = 60% of 500 = 300. Already scored 239, so 61 marks are needed.",
   "topic": "Percentage"
  },
  {
   "question": "In an election between two candidates, 20% of the votes cast are invalid. The winner gets 55% of the valid votes and wins by 4,000 votes. How many votes are cast in total?",
   "options": [
    "60,000 votes",
    "40,000 votes",
    "45,000 votes",
    "50,000 votes"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Valid votes are 80% of cast; the margin is 10% of valid votes = 8% of cast. Total cast = 4,000/0.08 = 50,000 votes.",
   "topic": "Percentage"
  },
  {
   "question": "In an election, 60,000 votes are cast and 10% are invalid. The winner gets 62% of the valid votes. How many votes does the winner get?",
   "options": [
    "37,200 votes",
    "30,000 votes",
    "33,480 votes",
    "32,400 votes"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Valid votes = 54,000; winner = 62% of 54,000 = 33,480 votes.",
   "topic": "Percentage"
  },
  {
   "question": "In an election between two candidates, 500 votes are invalid. The winner gets 60% of the valid votes and wins by 6,000 votes. How many votes are cast in total?",
   "options": [
    "30,000 votes",
    "25,000 votes",
    "30,500 votes",
    "31,000 votes"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Margin is 20% of valid votes, so valid votes = 30,000. Total cast = 30,000 + 500 = 30,500 votes.",
   "topic": "Percentage"
  },
  {
   "question": "In an election between two candidates, 80,000 votes are cast and 10% are invalid. Candidate A gets 40% of the total votes cast, and candidate B gets the remaining valid votes. By how many votes does B win?",
   "options": [
    "10,000 votes",
    "8,000 votes",
    "16,000 votes",
    "7,200 votes"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Valid votes = 72,000. A gets 32,000, so B gets 40,000. Margin = 8,000 votes.",
   "topic": "Percentage"
  },
  {
   "question": "How many litres of water must be added to 60 litres of a 25% acid solution to make it a 20% acid solution?",
   "options": [
    "12 L",
    "15 L",
    "10 L",
    "20 L"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Acid = 15 L stays fixed. For 20%, total must be 15/0.20 = 75 L, so add 15 L of water.",
   "topic": "Percentage"
  },
  {
   "question": "How many litres of water must be added to 80 litres of milk containing 90% milk to make the mixture 80% milk?",
   "options": [
    "8 L",
    "16 L",
    "20 L",
    "10 L"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Milk = 72 L stays fixed. For 80%, total must be 72/0.80 = 90 L, so add 10 L of water.",
   "topic": "Percentage"
  },
  {
   "question": "A student multiplies a number by 5/4 instead of 4/5. What is the percentage error in the result?",
   "options": [
    "20%",
    "45%",
    "56.25%",
    "25%"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Correct factor 0.80, used factor 1.25. Error = 0.45/0.80 × 100 = 56.25%.",
   "topic": "Percentage"
  },
  {
   "question": "The price of an item increases by 50% and its consumption decreases by 40%. What is the percentage decrease in expenditure?",
   "options": [
    "10%",
    "0%",
    "20%",
    "5%"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Expenditure multiplier = 1.50 × 0.60 = 0.90, so expenditure decreases by 10%.",
   "topic": "Percentage"
  },
  {
   "question": "A's salary is 25% more than B's salary, and B's salary is 20% more than C's salary. By what percentage is A's salary more than C's salary?",
   "options": [
    "45%",
    "55%",
    "40%",
    "50%"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Take C = 100, then B = 120 and A = 1.25 × 120 = 150. So A is 50% more than C.",
   "topic": "Percentage"
  },
  {
   "question": "The length of a rectangle is increased by 20% and its width is decreased by 10%. What is the percentage increase in its area?",
   "options": [
    "12%",
    "10%",
    "8%",
    "2%"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Area multiplier = 1.20 × 0.90 = 1.08, so the area increases by 8%.",
   "topic": "Percentage"
  }
 ],
 "ratio": [
  {
   "question": "Simplify the ratio 18:24 to its lowest terms.",
   "options": [
    "1:1",
    "3:5",
    "4:3",
    "3:4"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Divide both terms by their HCF 6: 18÷6 : 24÷6 = 3:4.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Simplify the ratio 40:56 to its lowest terms.",
   "options": [
    "6:7",
    "5:8",
    "7:5",
    "5:7"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Divide both terms by their HCF 8: 40÷8 : 56÷8 = 5:7.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Simplify the ratio 28:63 to its lowest terms.",
   "options": [
    "5:9",
    "2:5",
    "9:4",
    "4:9"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Divide both terms by their HCF 7: 28÷7 : 63÷7 = 4:9.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Simplify the ratio 35:55 to its lowest terms.",
   "options": [
    "7:11",
    "8:11",
    "7:12",
    "11:7"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Divide both terms by their HCF 5: 35÷5 : 55÷5 = 7:11.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Simplify the ratio 45:72 to its lowest terms.",
   "options": [
    "3:4",
    "5:8",
    "5:9",
    "8:5"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Divide both terms by their HCF 9: 45÷9 : 72÷9 = 5:8.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Simplify the ratio 36:56 to its lowest terms.",
   "options": [
    "5:7",
    "3:5",
    "9:14",
    "14:9"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Divide both terms by their HCF 4: 36÷4 : 56÷4 = 9:14.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹5,000 is divided between Asha and Ravi in the ratio 2:3. How much does Ravi get?",
   "options": [
    "₹3,000",
    "₹2,000",
    "₹4,000",
    "₹3,100"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "One part = ₹5,000÷5 = ₹1,000; Ravi gets 3×₹1,000 = ₹3,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹9,600 is divided between Meera and Arun in the ratio 3:5. How much does Meera get?",
   "options": [
    "₹6,000",
    "₹4,800",
    "₹3,600",
    "₹2,400"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "One part = ₹9,600÷8 = ₹1,200; Meera gets 3×₹1,200 = ₹3,600.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹11,000 is divided between Kiran and Divya in the ratio 4:7. How much does Divya get?",
   "options": [
    "₹4,000",
    "₹8,000",
    "₹6,000",
    "₹7,000"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "One part = ₹11,000÷11 = ₹1,000; Divya gets 7×₹1,000 = ₹7,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹13,200 is divided between Rahul and Sneha in the ratio 5:6. How much does Rahul get?",
   "options": [
    "₹7,200",
    "₹4,800",
    "₹6,000",
    "₹6,500"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "One part = ₹13,200÷11 = ₹1,200; Rahul gets 5×₹1,200 = ₹6,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹15,000 is divided between Anita and Vijay in the ratio 7:8. How much does Vijay get?",
   "options": [
    "₹7,000",
    "₹8,000",
    "₹9,000",
    "₹8,500"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "One part = ₹15,000÷15 = ₹1,000; Vijay gets 8×₹1,000 = ₹8,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The ages of Kiran and Divya are in the ratio 3:5 and their ages add up to 64 years. What is Divya's age?",
   "options": [
    "24 years",
    "48 years",
    "32 years",
    "40 years"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "One part = 64÷8 = 8 years, so Divya is 5×8 = 40 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The ages of Rahul and Sneha are in the ratio 4:7 and their ages add up to 66 years. What is Rahul's age?",
   "options": [
    "42 years",
    "30 years",
    "18 years",
    "24 years"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "One part = 66÷11 = 6 years, so Rahul is 4×6 = 24 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The ages of Anita and Vijay are in the ratio 5:9 and their ages add up to 84 years. What is Vijay's age?",
   "options": [
    "54 years",
    "30 years",
    "60 years",
    "48 years"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "One part = 84÷14 = 6 years, so Vijay is 9×6 = 54 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The ages of Priya and Manoj are in the ratio 7:10 and their ages add up to 85 years. What is Priya's age?",
   "options": [
    "35 years",
    "50 years",
    "40 years",
    "30 years"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "One part = 85÷17 = 5 years, so Priya is 7×5 = 35 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the fourth proportional to 4, 6 and 10.",
   "options": [
    "18",
    "12",
    "15",
    "16"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "If 4:6 :: 10:x, then x = (6×10)÷4 = 15.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the fourth proportional to 5, 8 and 15.",
   "options": [
    "27",
    "24",
    "21",
    "18"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "If 5:8 :: 15:x, then x = (8×15)÷5 = 24.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the fourth proportional to 6, 9 and 14.",
   "options": [
    "24",
    "21",
    "18",
    "17"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "If 6:9 :: 14:x, then x = (9×14)÷6 = 21.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the fourth proportional to 8, 12 and 18.",
   "options": [
    "30",
    "27",
    "24",
    "22"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "If 8:12 :: 18:x, then x = (12×18)÷8 = 27.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Anita and Vijay invest ₹40,000 and ₹60,000 respectively in a business for one year. If the annual profit is ₹25,000, what is Vijay's share?",
   "options": [
    "₹10,000",
    "₹15,000",
    "₹20,000",
    "₹16,000"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Capital ratio = 2:3; one part = ₹25,000÷5 = ₹5,000, so Vijay gets ₹15,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Priya and Manoj invest ₹30,000 and ₹50,000 respectively in a business for one year. If the annual profit is ₹32,000, what is Priya's share?",
   "options": [
    "₹20,000",
    "₹16,000",
    "₹8,000",
    "₹12,000"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Capital ratio = 3:5; one part = ₹32,000÷8 = ₹4,000, so Priya gets ₹12,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Nikhil and Kavya invest ₹60,000 and ₹90,000 respectively in a business for one year. If the annual profit is ₹45,000, what is Kavya's share?",
   "options": [
    "₹18,000",
    "₹36,000",
    "₹28,000",
    "₹27,000"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Capital ratio = 2:3; one part = ₹45,000÷5 = ₹9,000, so Kavya gets ₹27,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Reena and Sanjay invest ₹25,000 and ₹35,000 respectively in a business for one year. If the annual profit is ₹24,000, what is Reena's share?",
   "options": [
    "₹14,000",
    "₹12,000",
    "₹8,000",
    "₹10,000"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Capital ratio = 5:7; one part = ₹24,000÷12 = ₹2,000, so Reena gets ₹10,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 64 litres of a milk-and-water mixture, milk and water are in the ratio 5:3. How much milk is there?",
   "options": [
    "24 litres",
    "40 litres",
    "48 litres",
    "32 litres"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "One part = 64÷8 = 8 litres; milk = 5×8 = 40 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 88 litres of a milk-and-water mixture, milk and water are in the ratio 7:4. How much milk is there?",
   "options": [
    "56 litres",
    "32 litres",
    "64 litres",
    "48 litres"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "One part = 88÷11 = 8 litres; milk = 7×8 = 56 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 84 litres of a milk-and-water mixture, milk and water are in the ratio 9:5. How much milk is there?",
   "options": [
    "54 litres",
    "30 litres",
    "60 litres",
    "48 litres"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "One part = 84÷14 = 6 litres; milk = 9×6 = 54 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "What is the duplicate ratio of 3:5?",
   "options": [
    "3:5",
    "9:25",
    "9:5",
    "3:25"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Duplicate ratio squares each term: 3²:5² = 9:25.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "What is the duplicate ratio of 4:7?",
   "options": [
    "4:7",
    "16:49",
    "16:7",
    "4:49"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Duplicate ratio squares each term: 4²:7² = 16:49.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The sides of a triangle are in the ratio 3:4:5 and its perimeter is 60 cm. What is the length of the longest side?",
   "options": [
    "20 cm",
    "15 cm",
    "30 cm",
    "25 cm"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "One part = 60÷12 = 5 cm; longest side = 5×5 = 25 cm.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The length and breadth of a rectangle are in the ratio 5:3 and its perimeter is 64 cm. What is its length?",
   "options": [
    "12 cm",
    "20 cm",
    "24 cm",
    "16 cm"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "2×(5+3) parts = 64 cm, so one part = 4 cm and length = 5×4 = 20 cm.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The incomes of Asha and Ravi are in the ratio 7:5 and their expenditures are in the ratio 5:3. If each of them saves ₹2,000 a month, what is Asha's monthly income?",
   "options": [
    "₹5,000",
    "₹8,000",
    "₹7,000",
    "₹6,000"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Let incomes be 7x, 5x and expenditures 5y, 3y. From 7x−5y = 5x−3y = 2,000, x = 1,000; hence Asha's income is ₹7,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The incomes of Meera and Arun are in the ratio 9:7 and their expenditures are in the ratio 7:5. If each of them saves ₹3,000 a month, what is Arun's monthly income?",
   "options": [
    "₹13,500",
    "₹12,000",
    "₹9,000",
    "₹10,500"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Let incomes be 9x, 7x and expenditures 7y, 5y. From 9x−7y = 7x−5y = 3,000, x = 1,500; hence Arun's income is ₹10,500.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The incomes of Kiran and Divya are in the ratio 8:5 and their expenditures are in the ratio 5:2. If each of them saves ₹4,500 a month, what is Kiran's monthly income?",
   "options": [
    "₹7,500",
    "₹13,500",
    "₹12,000",
    "₹10,500"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Let incomes be 8x, 5x and expenditures 5y, 2y. From 8x−5y = 5x−2y = 4,500, x = 1,500; hence Kiran's income is ₹12,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The incomes of Rahul and Sneha are in the ratio 11:8 and their expenditures are in the ratio 8:5. If each of them saves ₹6,000 a month, what is Sneha's monthly income?",
   "options": [
    "₹16,000",
    "₹22,000",
    "₹18,000",
    "₹14,000"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Let incomes be 11x, 8x and expenditures 8y, 5y. From 11x−8y = 8x−5y = 6,000, x = 2,000; hence Sneha's income is ₹16,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The incomes of Anita and Vijay are in the ratio 6:5 and their expenditures are in the ratio 4:3. If each of them saves ₹2,500 a month, what is Anita's monthly income?",
   "options": [
    "₹7,500",
    "₹6,250",
    "₹8,750",
    "₹8,000"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Let incomes be 6x, 5x and expenditures 4y, 3y. From 6x−4y = 5x−3y = 2,500, x = 1,250; hence Anita's income is ₹7,500.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A bag contains ₹1, 50 paise and 25 paise coins in the ratio 2:3:5. If the total value of the coins is ₹190, how many 50 paise coins are there?",
   "options": [
    "200",
    "123",
    "117",
    "120"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "One set is worth 2×100+3×50+5×25 = 475 paise; ₹190 gives 40 sets, so 50 paise coins = 3×40 = 120.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A bag contains ₹1, 50 paise and 25 paise coins in the ratio 3:4:6. If the total value of the coins is ₹195, how many ₹1 coins are there?",
   "options": [
    "120",
    "93",
    "90",
    "87"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "One set is worth 3×100+4×50+6×25 = 650 paise; ₹195 gives 30 sets, so ₹1 coins = 3×30 = 90.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A bag contains ₹1, 50 paise and 25 paise coins in the ratio 5:3:4. If the total value of the coins is ₹180, how many 25 paise coins are there?",
   "options": [
    "120",
    "96",
    "100",
    "92"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "One set is worth 5×100+3×50+4×25 = 750 paise; ₹180 gives 24 sets, so 25 paise coins = 4×24 = 96.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A bag contains ₹1, 50 paise and 25 paise coins in the ratio 4:5:8. If the total value of the coins is ₹170, how many 50 paise coins are there?",
   "options": [
    "100",
    "160",
    "105",
    "95"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "One set is worth 4×100+5×50+8×25 = 850 paise; ₹170 gives 20 sets, so 50 paise coins = 5×20 = 100.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A bag contains ₹1, 50 paise and 25 paise coins in the ratio 6:5:10. If the total value of the coins is ₹165, how many coins are there in all?",
   "options": [
    "336",
    "294",
    "315",
    "165"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "One set is worth 1100 paise, so there are 15 sets; total coins = (6+5+10)×15 = 315.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The present ages of Rahul and Sneha are in the ratio 3:5. After 6 years, their ages will be in the ratio 2:3. What is Sneha's present age?",
   "options": [
    "30 years",
    "18 years",
    "36 years",
    "24 years"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Let present ages be 3x and 5x. (3x+6)/(5x+6) = 2/3 gives x = 6, so Sneha is 5×6 = 30 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The present ages of Anita and Vijay are in the ratio 4:7. After 5 years, their ages will be in the ratio 5:8. What is Anita's present age?",
   "options": [
    "35 years",
    "25 years",
    "15 years",
    "20 years"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Let present ages be 4x and 7x. (4x+5)/(7x+5) = 5/8 gives x = 5, so Anita is 4×5 = 20 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The present ages of Priya and Manoj are in the ratio 5:8. After 4 years, their ages will be in the ratio 2:3. What is the sum of their present ages?",
   "options": [
    "32 years",
    "52 years",
    "56 years",
    "48 years"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Let present ages be 5x and 8x. (5x+4)/(8x+4) = 2/3 gives x = 4; sum = 13×4 = 52 years.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The present ages of Nikhil and Kavya are in the ratio 2:5. After 7 years, their ages will be in the ratio 1:2. What is Kavya's present age?",
   "options": [
    "14 years",
    "35 years",
    "42 years",
    "28 years"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Let present ages be 2x and 5x. (2x+7)/(5x+7) = 1/2 gives x = 7, so Kavya is 5×7 = 35 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The present ages of Reena and Sanjay are in the ratio 7:9. After 6 years, their ages will be in the ratio 9:11. What is Reena's present age?",
   "options": [
    "21 years",
    "27 years",
    "24 years",
    "18 years"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Let present ages be 7x and 9x. (7x+6)/(9x+6) = 9/11 gives x = 3, so Reena is 7×3 = 21 years old.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the mean proportional between 9 and 25.",
   "options": [
    "18",
    "12",
    "17",
    "15"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Mean proportional = √(9×25) = √225 = 15.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the mean proportional between 16 and 36.",
   "options": [
    "27",
    "21",
    "26",
    "24"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Mean proportional = √(16×36) = √576 = 24.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the mean proportional between 12 and 27.",
   "options": [
    "21",
    "15",
    "18",
    "19"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Mean proportional = √(12×27) = √324 = 18.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the mean proportional between 20 and 45.",
   "options": [
    "33",
    "27",
    "30",
    "32"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Mean proportional = √(20×45) = √900 = 30.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the third proportional to 4 and 6.",
   "options": [
    "9",
    "11",
    "7",
    "8"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "If 4:6 :: 6:x, then x = 6²÷4 = 9.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the third proportional to 5 and 10.",
   "options": [
    "22",
    "18",
    "20",
    "15"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "If 5:10 :: 10:x, then x = 10²÷5 = 20.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Find the third proportional to 8 and 12.",
   "options": [
    "18",
    "20",
    "16",
    "19"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "If 8:12 :: 12:x, then x = 12²÷8 = 18.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Meera invests ₹30,000 for 12 months and Arun invests ₹45,000 for 8 months in a business. If the total profit is ₹32,000, what is Arun's share?",
   "options": [
    "₹32,000",
    "₹16,000",
    "₹17,000",
    "₹15,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Profit ratio = 30,000×12 : 45,000×8 = 1:1; one part = ₹16,000, so Arun gets ₹16,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Kiran invests ₹50,000 for 12 months and Divya invests ₹60,000 for 8 months in a business. If the total profit is ₹27,000, what is Kiran's share?",
   "options": [
    "₹12,000",
    "₹18,000",
    "₹16,000",
    "₹15,000"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Profit ratio = 50,000×12 : 60,000×8 = 5:4; one part = ₹3,000, so Kiran gets ₹15,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Rahul invests ₹24,000 for 10 months and Sneha invests ₹36,000 for 5 months in a business. If the total profit is ₹21,000, what is Sneha's share?",
   "options": [
    "₹12,000",
    "₹6,000",
    "₹9,000",
    "₹9,500"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Profit ratio = 24,000×10 : 36,000×5 = 4:3; one part = ₹3,000, so Sneha gets ₹9,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Anita invests ₹70,000 for 6 months and Vijay invests ₹50,000 for 12 months in a business. If the total profit is ₹51,000, what is Anita's share?",
   "options": [
    "₹30,000",
    "₹21,000",
    "₹24,000",
    "₹18,000"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Profit ratio = 70,000×6 : 50,000×12 = 7:10; one part = ₹3,000, so Anita gets ₹21,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Priya invests ₹36,000 for 8 months and Manoj invests ₹48,000 for 9 months in a business. If the total profit is ₹36,000, what is Manoj's share?",
   "options": [
    "₹21,600",
    "₹14,400",
    "₹28,800",
    "₹22,600"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Profit ratio = 36,000×8 : 48,000×9 = 2:3; one part = ₹7,200, so Manoj gets ₹21,600.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Nikhil invests ₹90,000 for 8 months and Kavya invests ₹60,000 for 10 months in a business. If the total profit is ₹55,000, what is Nikhil's share?",
   "options": [
    "₹25,000",
    "₹35,000",
    "₹30,000",
    "₹31,000"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Profit ratio = 90,000×8 : 60,000×10 = 6:5; one part = ₹5,000, so Nikhil gets ₹30,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "If A:B = 2:3 and B:C = 4:5, what is A:B:C?",
   "options": [
    "2:3:5",
    "8:12:15",
    "8:12:16",
    "9:12:15"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Make B common (12): A:B = 8:12 and B:C = 12:15, so A:B:C = 8:12:15.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "If A:B = 3:4 and B:C = 6:7, what is A:B:C?",
   "options": [
    "3:4:7",
    "9:12:15",
    "9:12:14",
    "10:12:14"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Make B common (12): A:B = 9:12 and B:C = 12:14, so A:B:C = 9:12:14.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "If A:B = 5:6 and B:C = 4:7, what is A:B:C?",
   "options": [
    "5:6:7",
    "10:12:22",
    "11:12:21",
    "10:12:21"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Make B common (12): A:B = 10:12 and B:C = 12:21, so A:B:C = 10:12:21.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹10,000 is divided among A, B and C so that A:B = 2:3 and B:C = 3:5. How much does C get?",
   "options": [
    "₹5,000",
    "₹2,000",
    "₹6,000",
    "₹4,000"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "A:B:C = 2:3:5; one part = ₹10,000÷10 = ₹1,000, so C gets ₹5,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹14,500 is divided among A, B and C so that A:B = 4:5 and B:C = 10:11. How much does B get?",
   "options": [
    "₹5,000",
    "₹5,500",
    "₹4,500",
    "₹6,000"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "A:B:C = 8:10:11; one part = ₹14,500÷29 = ₹500, so B gets ₹5,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 64 litres of a mixture, milk and water are in the ratio 5:3. How much water must be added to make the ratio of milk to water 5:4?",
   "options": [
    "8 litres",
    "16 litres",
    "10 litres",
    "12 litres"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Initially milk = 40 L and water = 24 L. For 5:4, water must be 32 L, so add 8 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 72 litres of a mixture, milk and water are in the ratio 7:5. How much milk must be added to make the ratio of milk to water 3:2?",
   "options": [
    "9 litres",
    "5 litres",
    "3 litres",
    "4 litres"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Initially milk = 42 L and water = 30 L. For 3:2, milk must be 45 L, so add 3 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 65 litres of a mixture, milk and water are in the ratio 9:4. How much water must be added to make the ratio of milk to water 9:5?",
   "options": [
    "5 litres",
    "10 litres",
    "7 litres",
    "9 litres"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Initially milk = 45 L and water = 20 L. For 9:5, water must be 25 L, so add 5 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 50 litres of a mixture, milk and water are in the ratio 3:2. How much milk must be added to make the ratio of milk to water 2:1?",
   "options": [
    "20 litres",
    "12 litres",
    "10 litres",
    "14 litres"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Initially milk = 30 L and water = 20 L. For 2:1, milk must be 40 L, so add 10 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "What is the triplicate ratio of 2:3?",
   "options": [
    "8:27",
    "4:9",
    "2:3",
    "8:9"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Triplicate ratio cubes each term: 2³:3³ = 8:27.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "What is the triplicate ratio of 3:5?",
   "options": [
    "27:125",
    "9:25",
    "3:5",
    "27:25"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Triplicate ratio cubes each term: 3³:5³ = 27:125.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "What is the sub-duplicate ratio of 16:25?",
   "options": [
    "8:25",
    "4:5",
    "16:5",
    "5:4"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Sub-duplicate ratio takes square roots: √16:√25 = 4:5.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The monthly incomes of Priya and Manoj are in the ratio 9:7 and their monthly expenditures are in the ratio 6:5. Priya saves ₹9,000 and Manoj saves ₹6,500 a month. What is Manoj's monthly income?",
   "options": [
    "₹18,000",
    "₹15,000",
    "₹14,000",
    "₹13,000"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Let incomes be 9x, 7x and expenditures 6y, 5y. Solving 9x−6y = 9,000 and 7x−5y = 6,500 gives x = 2,000, so Manoj earns ₹14,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The monthly incomes of Nikhil and Kavya are in the ratio 11:8 and their monthly expenditures are in the ratio 7:5. Nikhil saves ₹8,100 and Kavya saves ₹6,000 a month. What is Nikhil's monthly income?",
   "options": [
    "₹12,000",
    "₹16,500",
    "₹17,500",
    "₹15,500"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Let incomes be 11x, 8x and expenditures 7y, 5y. Solving 11x−7y = 8,100 and 8x−5y = 6,000 gives x = 1,500, so Nikhil earns ₹16,500.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The monthly incomes of Reena and Sanjay are in the ratio 7:5 and their monthly expenditures are in the ratio 4:3. Reena saves ₹11,000 and Sanjay saves ₹7,500 a month. What is their total monthly income?",
   "options": [
    "₹21,000",
    "₹37,000",
    "₹35,000",
    "₹36,000"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Let incomes be 7x, 5x and expenditures 4y, 3y. Solving 7x−4y = 11,000 and 5x−3y = 7,500 gives x = 3,000; total income = 12×3,000 = ₹36,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The monthly incomes of Farhan and Latha are in the ratio 13:10 and their monthly expenditures are in the ratio 9:7. Farhan saves ₹5,800 and Latha saves ₹4,400 a month. What is Latha's monthly income?",
   "options": [
    "₹13,000",
    "₹11,000",
    "₹9,000",
    "₹10,000"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Let incomes be 13x, 10x and expenditures 9y, 7y. Solving 13x−9y = 5,800 and 10x−7y = 4,400 gives x = 1,000, so Latha earns ₹10,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "The monthly incomes of Deepa and Rohan are in the ratio 5:4 and their monthly expenditures are in the ratio 3:2. Deepa saves ₹11,000 and Rohan saves ₹10,000 a month. What is Deepa's monthly income?",
   "options": [
    "₹16,000",
    "₹20,000",
    "₹21,000",
    "₹19,000"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Let incomes be 5x, 4x and expenditures 3y, 2y. Solving 5x−3y = 11,000 and 4x−2y = 10,000 gives x = 4,000, so Deepa earns ₹20,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "5 years ago, the ages of Asha and Ravi were in the ratio 5:3. 5 years from now, their ages will be in the ratio 7:5. What is the sum of their present ages?",
   "options": [
    "30 years",
    "55 years",
    "50 years",
    "45 years"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Let present ages be X and Y. Then (X−5)/(Y−5) = 5/3 and (X+5)/(Y+5) = 7/5, giving X = 30, Y = 20; hence the required value is 50 years.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "5 years ago, the ages of Meera and Arun were in the ratio 7:4. 5 years from now, their ages will be in the ratio 3:2. What is Arun's present age?",
   "options": [
    "40 years",
    "30 years",
    "25 years",
    "20 years"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Let present ages be X and Y. Then (X−5)/(Y−5) = 7/4 and (X+5)/(Y+5) = 3/2, giving X = 40, Y = 25; hence the required value is 25 years.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "5 years ago, the ages of Kiran and Divya were in the ratio 4:1. 5 years from now, their ages will be in the ratio 5:2. What is Kiran's present age?",
   "options": [
    "15 years",
    "50 years",
    "40 years",
    "45 years"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Let present ages be X and Y. Then (X−5)/(Y−5) = 4/1 and (X+5)/(Y+5) = 5/2, giving X = 45, Y = 15; hence the required value is 45 years.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "6 years ago, the ages of Rahul and Sneha were in the ratio 5:3. 6 years from now, their ages will be in the ratio 7:5. What is Rahul's present age?",
   "options": [
    "24 years",
    "36 years",
    "41 years",
    "31 years"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Let present ages be X and Y. Then (X−6)/(Y−6) = 5/3 and (X+6)/(Y+6) = 7/5, giving X = 36, Y = 24; hence the required value is 36 years.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "10 years ago, the ages of Anita and Vijay were in the ratio 8:5. 10 years from now, their ages will be in the ratio 4:3. What is the sum of their present ages?",
   "options": [
    "50 years",
    "90 years",
    "80 years",
    "85 years"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Let present ages be X and Y. Then (X−10)/(Y−10) = 8/5 and (X+10)/(Y+10) = 4/3, giving X = 50, Y = 35; hence the required value is 85 years.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Kiran and Divya invest ₹50,000 and ₹30,000 respectively. Kiran is the working partner and first receives 10% of the profit for managing the business; the remaining profit is divided in the ratio of their capitals. If the total profit is ₹40,000, how much does Kiran receive in all?",
   "options": [
    "₹13,500",
    "₹26,500",
    "₹27,500",
    "₹25,500"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Kiran's management share = 10% of ₹40,000 = ₹4,000. The remaining ₹36,000 is split 5:3, giving Kiran ₹22,500 and Divya ₹13,500; so Kiran receives ₹26,500 in all.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Rahul and Sneha invest ₹70,000 and ₹50,000 respectively. Rahul is the working partner and first receives 5% of the profit for managing the business; the remaining profit is divided in the ratio of their capitals. If the total profit is ₹60,000, how much does Rahul receive in all?",
   "options": [
    "₹23,750",
    "₹37,250",
    "₹36,250",
    "₹35,250"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Rahul's management share = 5% of ₹60,000 = ₹3,000. The remaining ₹57,000 is split 7:5, giving Rahul ₹33,250 and Sneha ₹23,750; so Rahul receives ₹36,250 in all.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Anita and Vijay invest ₹40,000 and ₹60,000 respectively. Anita is the working partner and first receives 12% of the profit for managing the business; the remaining profit is divided in the ratio of their capitals. If the total profit is ₹50,000, how much does Anita receive in all?",
   "options": [
    "₹26,400",
    "₹24,600",
    "₹22,600",
    "₹23,600"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Anita's management share = 12% of ₹50,000 = ₹6,000. The remaining ₹44,000 is split 2:3, giving Anita ₹17,600 and Vijay ₹26,400; so Anita receives ₹23,600 in all.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Priya and Manoj invest ₹90,000 and ₹60,000 respectively. Priya is the working partner and first receives 8% of the profit for managing the business; the remaining profit is divided in the ratio of their capitals. If the total profit is ₹75,000, how much does Priya receive in all?",
   "options": [
    "₹27,600",
    "₹48,400",
    "₹47,400",
    "₹46,400"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Priya's management share = 8% of ₹75,000 = ₹6,000. The remaining ₹69,000 is split 3:2, giving Priya ₹41,400 and Manoj ₹27,600; so Priya receives ₹47,400 in all.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Nikhil and Kavya invest ₹60,000 and ₹40,000 respectively. Nikhil is the working partner and first receives 10% of the profit for managing the business; the remaining profit is divided in the ratio of their capitals. If the total profit is ₹45,000, how much does Kavya receive in all?",
   "options": [
    "₹16,200",
    "₹28,800",
    "₹17,200",
    "₹15,200"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Nikhil's management share = 10% of ₹45,000 = ₹4,500. The remaining ₹40,500 is split 3:2, giving Nikhil ₹24,300 and Kavya ₹16,200; so Kavya receives ₹16,200 in all.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A starts a business with ₹60,000. After 6 months, A increases the capital to ₹90,000, while B invests ₹80,000 for the whole year. If the annual profit is ₹62,000, what is A's share?",
   "options": [
    "₹30,000",
    "₹32,000",
    "₹31,000",
    "₹29,000"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Capital×time weights are 900,000 : 960,000 = 15 : 16; one part = ₹2,000, so A gets ₹30,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A invests ₹50,000 for the first 4 months and then ₹80,000 for the remaining 8 months. B invests ₹70,000 for the whole year. If the annual profit is ₹36,000, what is B's share?",
   "options": [
    "₹19,000",
    "₹17,000",
    "₹18,000",
    "₹20,000"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Capital×time weights are 840,000 : 840,000 = 1 : 1; one part = ₹18,000, so B gets ₹18,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A invests ₹40,000 and adds ₹20,000 after 6 months. B invests ₹50,000 and withdraws ₹10,000 after 6 months. If the annual profit is ₹38,000, what is A's share?",
   "options": [
    "₹18,000",
    "₹20,000",
    "₹21,000",
    "₹19,000"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Capital×time weights are 600,000 : 540,000 = 10 : 9; one part = ₹2,000, so A gets ₹20,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A invests ₹80,000 for the whole year. B joins after 4 months with ₹60,000. If the annual profit is ₹45,000, what is B's share?",
   "options": [
    "₹15,000",
    "₹30,000",
    "₹16,000",
    "₹14,000"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Capital×time weights are 960,000 : 480,000 = 2 : 1; one part = ₹15,000, so B gets ₹15,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "A invests ₹30,000 for the whole year. B joins after 3 months with ₹40,000 and C joins after 6 months with ₹50,000. If the annual profit is ₹51,000, what is C's share?",
   "options": [
    "₹18,000",
    "₹16,000",
    "₹14,000",
    "₹15,000"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Capital×time weights are 360,000 : 360,000 : 300,000 = 6 : 6 : 5; one part = ₹3,000, so C gets ₹15,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹55,000 is divided among A, B, C, D so that A:B = 2:3, B:C = 4:5, C:D = 3:4. How much does D get?",
   "options": [
    "₹20,000",
    "₹8,000",
    "₹21,000",
    "₹19,000"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Combining the ratios, A : B : C : D = 8 : 12 : 15 : 20; one part = ₹1,000, so D gets ₹20,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹60,500 is divided among A, B, C, D so that A:B = 3:4, B:C = 5:6, C:D = 7:8. How much does B get?",
   "options": [
    "₹16,800",
    "₹14,100",
    "₹14,000",
    "₹13,900"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Combining the ratios, A : B : C : D = 105 : 140 : 168 : 192; one part = ₹100, so B gets ₹14,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹75,000 is divided among A, B, C so that A:B = 5:6, B:C = 7:8. How much does C get?",
   "options": [
    "₹21,000",
    "₹28,800",
    "₹29,400",
    "₹28,200"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Combining the ratios, A : B : C = 35 : 42 : 48; one part = ₹600, so C gets ₹28,800.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "₹55,000 is divided among A, B, C, D so that A:B = 3:5, B:C = 10:7, C:D = 14:9. How much does D get?",
   "options": [
    "₹9,000",
    "₹12,000",
    "₹10,000",
    "₹8,000"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Combining the ratios, A : B : C : D = 12 : 20 : 14 : 9; one part = ₹1,000, so D gets ₹9,000.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 40 litres of a mixture, milk and water are in the ratio 3:1. How much water must be added to make the ratio of milk to water 3:2?",
   "options": [
    "15 litres",
    "5 litres",
    "20 litres",
    "10 litres"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Milk = 30 L, water = 10 L. For 3:2, water must be 20 L, so add 10 litres.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "Mixture P contains milk and water in the ratio 5:3 and mixture Q contains milk and water in the ratio 3:2. If 40 litres of P and 30 litres of Q are mixed, what is the ratio of milk to water in the resulting mixture?",
   "options": [
    "8:5",
    "43:27",
    "5:3",
    "43:25"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "P gives 25 L milk, 15 L water; Q gives 18 L milk, 12 L water. Combined milk:water = 43:27.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "In 80 litres of a mixture, milk and water are in the ratio 3:2. How much water must be added so that milk forms 40% of the new mixture?",
   "options": [
    "50 litres",
    "30 litres",
    "32 litres",
    "40 litres"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Milk = 48 L. If 48 L is 40% of the new mixture, its volume is 120 L, so add 40 litres of water.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "If a:b = 2:3 and b:c = 4:5, what is (a+b):(c−b)?",
   "options": [
    "5:1",
    "20:3",
    "20:7",
    "2:1"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "a:b:c = 8:12:15, so (a+b):(c−b) = 20:3.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "If x:y = 5:7, what is (3x+2y):(5y−2x)?",
   "options": [
    "29:35",
    "3:5",
    "29:25",
    "7:5"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Put x = 5k, y = 7k: (15k+14k):(35k−10k) = 29:25.",
   "topic": "Ratio, Proportion & Partnership"
  },
  {
   "question": "If (a+b):(a−b) = 7:3, what is a:b?",
   "options": [
    "7:3",
    "10:3",
    "5:2",
    "3:2"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "By componendo and dividendo, a:b = (7+3):(7−3) = 10:4 = 5:2.",
   "topic": "Ratio, Proportion & Partnership"
  }
 ],
 "profitloss": [
 {
  "question": "An article is bought for ₹400 and sold at a profit of 25%. What is its selling price?",
  "options": [
   "₹550",
   "₹300",
   "₹425",
   "₹500"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 + profit%)/100 = ₹400 × 125/100 = ₹500. Shortcut: add 25% of CP (₹100) directly to CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article is bought for ₹800 and sold at a profit of 15%. What is its selling price?",
  "options": [
   "₹815",
   "₹680",
   "₹980",
   "₹920"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 + profit%)/100 = ₹800 × 115/100 = ₹920. Shortcut: add 15% of CP (₹120) directly to CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article is bought for ₹1,200 and sold at a profit of 20%. What is its selling price?",
  "options": [
   "₹1,560",
   "₹1,220",
   "₹960",
   "₹1,440"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 + profit%)/100 = ₹1,200 × 120/100 = ₹1,440. Shortcut: add 20% of CP (₹240) directly to CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article is bought for ₹2,500 and sold at a profit of 12%. What is its selling price?",
  "options": [
   "₹2,800",
   "₹2,950",
   "₹2,512",
   "₹2,200"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 + profit%)/100 = ₹2,500 × 112/100 = ₹2,800. Shortcut: add 12% of CP (₹300) directly to CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article is bought for ₹600 and sold at a profit of 35%. What is its selling price?",
  "options": [
   "₹390",
   "₹810",
   "₹635",
   "₹915"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 + profit%)/100 = ₹600 × 135/100 = ₹810. Shortcut: add 35% of CP (₹210) directly to CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article is bought for ₹1,500 and sold at a profit of 18%. What is its selling price?",
  "options": [
   "₹1,905",
   "₹1,230",
   "₹1,770",
   "₹1,518"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 + profit%)/100 = ₹1,500 × 118/100 = ₹1,770. Shortcut: add 18% of CP (₹270) directly to CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A shopkeeper buys a chair for ₹500 and sells it at a loss of 10%. Find the selling price.",
  "options": [
   "₹450",
   "₹490",
   "₹550",
   "₹425"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 − loss%)/100 = ₹500 × 90/100 = ₹450. Shortcut: subtract 10% of CP (₹50) from CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A shopkeeper buys a chair for ₹900 and sells it at a loss of 20%. Find the selling price.",
  "options": [
   "₹880",
   "₹630",
   "₹720",
   "₹1,080"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 − loss%)/100 = ₹900 × 80/100 = ₹720. Shortcut: subtract 20% of CP (₹180) from CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A shopkeeper buys a chair for ₹2,000 and sells it at a loss of 15%. Find the selling price.",
  "options": [
   "₹1,550",
   "₹1,985",
   "₹2,300",
   "₹1,700"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 − loss%)/100 = ₹2,000 × 85/100 = ₹1,700. Shortcut: subtract 15% of CP (₹300) from CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A shopkeeper buys a chair for ₹750 and sells it at a loss of 12%. Find the selling price.",
  "options": [
   "₹738",
   "₹840",
   "₹660",
   "₹615"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 − loss%)/100 = ₹750 × 88/100 = ₹660. Shortcut: subtract 12% of CP (₹90) from CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A shopkeeper buys a chair for ₹1,600 and sells it at a loss of 25%. Find the selling price.",
  "options": [
   "₹1,575",
   "₹1,200",
   "₹2,000",
   "₹1,000"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 − loss%)/100 = ₹1,600 × 75/100 = ₹1,200. Shortcut: subtract 25% of CP (₹400) from CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A shopkeeper buys a chair for ₹3,000 and sells it at a loss of 8%. Find the selling price.",
  "options": [
   "₹2,992",
   "₹2,640",
   "₹3,240",
   "₹2,760"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "SP = CP × (100 − loss%)/100 = ₹3,000 × 92/100 = ₹2,760. Shortcut: subtract 8% of CP (₹240) from CP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an item for ₹500, a trader gains ₹100 over its cost price of ₹400. What is the profit percentage?",
  "options": [
   "22.5%",
   "30%",
   "20%",
   "25%"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Profit% = (SP − CP)/CP × 100 = ₹100/₹400 × 100 = 25%. Shortcut: profit% is always reckoned on CP, never on SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an item for ₹920, a trader gains ₹120 over its cost price of ₹800. What is the profit percentage?",
  "options": [
   "15%",
   "10%",
   "13.04%",
   "20%"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Profit% = (SP − CP)/CP × 100 = ₹120/₹800 × 100 = 15%. Shortcut: profit% is always reckoned on CP, never on SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an item for ₹1,500, a trader gains ₹250 over its cost price of ₹1,250. What is the profit percentage?",
  "options": [
   "20%",
   "25%",
   "15%",
   "16.67%"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Profit% = (SP − CP)/CP × 100 = ₹250/₹1,250 × 100 = 20%. Shortcut: profit% is always reckoned on CP, never on SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an item for ₹720, a trader gains ₹120 over its cost price of ₹600. What is the profit percentage?",
  "options": [
   "15%",
   "16.67%",
   "20%",
   "25%"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Profit% = (SP − CP)/CP × 100 = ₹120/₹600 × 100 = 20%. Shortcut: profit% is always reckoned on CP, never on SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an item for ₹2,300, a trader gains ₹300 over its cost price of ₹2,000. What is the profit percentage?",
  "options": [
   "20%",
   "15%",
   "10%",
   "13.04%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Profit% = (SP − CP)/CP × 100 = ₹300/₹2,000 × 100 = 15%. Shortcut: profit% is always reckoned on CP, never on SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article costing ₹1,000 is sold for ₹850. What is the loss percentage?",
  "options": [
   "20%",
   "15%",
   "17.65%",
   "7.5%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Loss% = (CP − SP)/CP × 100 = ₹150/₹1,000 × 100 = 15%. Shortcut: divide the loss amount by CP, not by SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article costing ₹640 is sold for ₹512. What is the loss percentage?",
  "options": [
   "25%",
   "20%",
   "27.5%",
   "10%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Loss% = (CP − SP)/CP × 100 = ₹128/₹640 × 100 = 20%. Shortcut: divide the loss amount by CP, not by SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article costing ₹1,500 is sold for ₹1,200. What is the loss percentage?",
  "options": [
   "27.5%",
   "20%",
   "10%",
   "25%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Loss% = (CP − SP)/CP × 100 = ₹300/₹1,500 × 100 = 20%. Shortcut: divide the loss amount by CP, not by SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article costing ₹900 is sold for ₹810. What is the loss percentage?",
  "options": [
   "11.11%",
   "5%",
   "15%",
   "10%"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Loss% = (CP − SP)/CP × 100 = ₹90/₹900 × 100 = 10%. Shortcut: divide the loss amount by CP, not by SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "The marked price of a jacket is ₹2,000. If a discount of 20% is offered, what is the selling price?",
  "options": [
   "₹2,400",
   "₹1,980",
   "₹1,800",
   "₹1,600"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "SP = MP × (100 − discount%)/100 = ₹2,000 × 80/100 = ₹1,600. Shortcut: discount is always calculated on the marked price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "The marked price of a jacket is ₹1,500. If a discount of 10% is offered, what is the selling price?",
  "options": [
   "₹1,490",
   "₹1,650",
   "₹1,425",
   "₹1,350"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "SP = MP × (100 − discount%)/100 = ₹1,500 × 90/100 = ₹1,350. Shortcut: discount is always calculated on the marked price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "The marked price of a jacket is ₹800. If a discount of 25% is offered, what is the selling price?",
  "options": [
   "₹775",
   "₹600",
   "₹700",
   "₹1,000"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "SP = MP × (100 − discount%)/100 = ₹800 × 75/100 = ₹600. Shortcut: discount is always calculated on the marked price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "The marked price of a jacket is ₹1,200. If a discount of 15% is offered, what is the selling price?",
  "options": [
   "₹1,020",
   "₹1,380",
   "₹1,110",
   "₹1,185"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "SP = MP × (100 − discount%)/100 = ₹1,200 × 85/100 = ₹1,020. Shortcut: discount is always calculated on the marked price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A bag marked at ₹1,000 is sold for ₹800. What is the discount percentage?",
  "options": [
   "20%",
   "25%",
   "15%",
   "27.5%"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Discount% = (MP − SP)/MP × 100 = ₹200/₹1,000 × 100 = 20%. Shortcut: discount% uses MP as the base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A bag marked at ₹2,500 is sold for ₹2,000. What is the discount percentage?",
  "options": [
   "15%",
   "20%",
   "25%",
   "27.5%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Discount% = (MP − SP)/MP × 100 = ₹500/₹2,500 × 100 = 20%. Shortcut: discount% uses MP as the base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A bag marked at ₹600 is sold for ₹510. What is the discount percentage?",
  "options": [
   "10%",
   "15%",
   "17.65%",
   "20%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Discount% = (MP − SP)/MP × 100 = ₹90/₹600 × 100 = 15%. Shortcut: discount% uses MP as the base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An item is sold for ₹1,320 at a profit of 20%. What was its cost price?",
  "options": [
   "₹1,066",
   "₹1,200",
   "₹1,056",
   "₹1,100"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "CP = SP × 100/(100 + profit%) = ₹1,320 × 100/120 = ₹1,100. Shortcut: reverse the multiplier — divide by (100+p)/100 instead of subtracting 20% of SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An item is sold for ₹920 at a profit of 15%. What was its cost price?",
  "options": [
   "₹792",
   "₹800",
   "₹900",
   "₹782"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "CP = SP × 100/(100 + profit%) = ₹920 × 100/115 = ₹800. Shortcut: reverse the multiplier — divide by (100+p)/100 instead of subtracting 15% of SP.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article marked at ₹2,000 is sold after two successive discounts of 20% and 10%. What is the selling price?",
  "options": [
   "₹1,600",
   "₹1,340",
   "₹1,440",
   "₹1,400"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "SP = ₹2,000 × 80/100 × 90/100 = ₹1,440. Shortcut: equivalent single discount = 20 + 10 − 20×10/100 = 28%, not 30%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article marked at ₹1,500 is sold after two successive discounts of 10% and 10%. What is the selling price?",
  "options": [
   "₹1,350",
   "₹1,200",
   "₹1,140",
   "₹1,215"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "SP = ₹1,500 × 90/100 × 90/100 = ₹1,215. Shortcut: equivalent single discount = 10 + 10 − 10×10/100 = 19%, not 20%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article marked at ₹5,000 is sold after two successive discounts of 25% and 20%. What is the selling price?",
  "options": [
   "₹2,750",
   "₹3,750",
   "₹3,000",
   "₹2,500"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "SP = ₹5,000 × 75/100 × 80/100 = ₹3,000. Shortcut: equivalent single discount = 25 + 20 − 25×20/100 = 40%, not 45%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article marked at ₹1,000 is sold after two successive discounts of 30% and 10%. What is the selling price?",
  "options": [
   "₹630",
   "₹600",
   "₹580",
   "₹700"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "SP = ₹1,000 × 70/100 × 90/100 = ₹630. Shortcut: equivalent single discount = 30 + 10 − 30×10/100 = 37%, not 40%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article marked at ₹4,000 is sold after two successive discounts of 15% and 10%. What is the selling price?",
  "options": [
   "₹3,060",
   "₹3,000",
   "₹2,860",
   "₹3,400"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "SP = ₹4,000 × 85/100 × 90/100 = ₹3,060. Shortcut: equivalent single discount = 15 + 10 − 15×10/100 = 23.5%, not 25%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article marked at ₹2,500 is sold after two successive discounts of 20% and 20%. What is the selling price?",
  "options": [
   "₹1,500",
   "₹2,000",
   "₹1,350",
   "₹1,600"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "SP = ₹2,500 × 80/100 × 80/100 = ₹1,600. Shortcut: equivalent single discount = 20 + 20 − 20×20/100 = 36%, not 40%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader marks his goods 40% above the cost price and then allows a discount of 20% on the marked price. What is his net profit percentage?",
  "options": [
   "14.5%",
   "20%",
   "12%",
   "17%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Take CP = ₹100. MP = ₹140; SP = ₹140 × 80/100 = ₹112, so profit = 12%. Shortcut: net% = m − d − m×d/100 = 40 − 20 − 8 = 12%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader marks his goods 50% above the cost price and then allows a discount of 20% on the marked price. What is his net profit percentage?",
  "options": [
   "30%",
   "20%",
   "25%",
   "22.5%"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Take CP = ₹100. MP = ₹150; SP = ₹150 × 80/100 = ₹120, so profit = 20%. Shortcut: net% = m − d − m×d/100 = 50 − 20 − 10 = 20%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader marks his goods 25% above the cost price and then allows a discount of 10% on the marked price. What is his net profit percentage?",
  "options": [
   "12.5%",
   "17.5%",
   "20%",
   "15%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Take CP = ₹100. MP = ₹125; SP = ₹125 × 90/100 = ₹112.5, so profit = 12.5%. Shortcut: net% = m − d − m×d/100 = 25 − 10 − 2.5 = 12.5%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader marks his goods 60% above the cost price and then allows a discount of 25% on the marked price. What is his net profit percentage?",
  "options": [
   "22.5%",
   "35%",
   "20%",
   "25%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Take CP = ₹100. MP = ₹160; SP = ₹160 × 75/100 = ₹120, so profit = 20%. Shortcut: net% = m − d − m×d/100 = 60 − 25 − 15 = 20%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader marks his goods 30% above the cost price and then allows a discount of 10% on the marked price. What is his net profit percentage?",
  "options": [
   "17%",
   "19.5%",
   "20%",
   "22%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Take CP = ₹100. MP = ₹130; SP = ₹130 × 90/100 = ₹117, so profit = 17%. Shortcut: net% = m − d − m×d/100 = 30 − 10 − 3 = 17%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader marks his goods 100% above the cost price and then allows a discount of 40% on the marked price. What is his net profit percentage?",
  "options": [
   "22.5%",
   "25%",
   "60%",
   "20%"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Take CP = ₹100. MP = ₹200; SP = ₹200 × 60/100 = ₹120, so profit = 20%. Shortcut: net% = m − d − m×d/100 = 100 − 40 − 40 = 20%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A store offers 'buy 3 get 1 free' on shirts of equal price. What is the effective discount percentage?",
  "options": [
   "30%",
   "25%",
   "27.5%",
   "33.33%"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Paying for 3 shirts but receiving 4, the free share is 1/4 of the total value = 25%. Shortcut: effective discount = free/(paid + free) × 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A store offers 'buy 4 get 1 free' on shirts of equal price. What is the effective discount percentage?",
  "options": [
   "22.5%",
   "20%",
   "25%",
   "27.5%"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Paying for 4 shirts but receiving 5, the free share is 1/5 of the total value = 20%. Shortcut: effective discount = free/(paid + free) × 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A store offers 'buy 1 get 1 free' on shirts of equal price. What is the effective discount percentage?",
  "options": [
   "50%",
   "100%",
   "55%",
   "52.5%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Paying for 1 shirts but receiving 2, the free share is 1/2 of the total value = 50%. Shortcut: effective discount = free/(paid + free) × 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A store offers 'buy 3 get 2 free' on shirts of equal price. What is the effective discount percentage?",
  "options": [
   "66.67%",
   "45%",
   "20%",
   "40%"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Paying for 3 shirts but receiving 5, the free share is 2/5 of the total value = 40%. Shortcut: effective discount = free/(paid + free) × 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A store offers 'buy 7 get 3 free' on shirts of equal price. What is the effective discount percentage?",
  "options": [
   "42.86%",
   "35%",
   "10%",
   "30%"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Paying for 7 shirts but receiving 10, the free share is 3/10 of the total value = 30%. Shortcut: effective discount = free/(paid + free) × 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest dealer professes to sell goods at cost price but gives only 800 g instead of 1000 g. What is his profit percentage?",
  "options": [
   "22.5%",
   "30%",
   "25%",
   "20%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "He charges for 1000 g but gives 800 g, gaining on 200 g over an actual outlay of 800 g: profit% = 200/800 × 100 = 25%. Shortcut: profit% = error/(delivered weight) × 100, with the delivered weight as base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest dealer professes to sell goods at cost price but gives only 1000 g instead of 1100 g. What is his profit percentage?",
  "options": [
   "9.09%",
   "15%",
   "10%",
   "12.5%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "He charges for 1100 g but gives 1000 g, gaining on 100 g over an actual outlay of 1000 g: profit% = 100/1000 × 100 = 10%. Shortcut: profit% = error/(delivered weight) × 100, with the delivered weight as base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest dealer professes to sell goods at cost price but gives only 1000 g instead of 1125 g. What is his profit percentage?",
  "options": [
   "12.5%",
   "17.5%",
   "11.11%",
   "15%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "He charges for 1125 g but gives 1000 g, gaining on 125 g over an actual outlay of 1000 g: profit% = 125/1000 × 100 = 12.5%. Shortcut: profit% = error/(delivered weight) × 100, with the delivered weight as base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest dealer professes to sell goods at cost price but gives only 1000 g instead of 1200 g. What is his profit percentage?",
  "options": [
   "16.67%",
   "22.5%",
   "20%",
   "25%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "He charges for 1200 g but gives 1000 g, gaining on 200 g over an actual outlay of 1000 g: profit% = 200/1000 × 100 = 20%. Shortcut: profit% = error/(delivered weight) × 100, with the delivered weight as base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest dealer professes to sell goods at cost price but gives only 1000 g instead of 1050 g. What is his profit percentage?",
  "options": [
   "5%",
   "7.5%",
   "4.76%",
   "10%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "He charges for 1050 g but gives 1000 g, gaining on 50 g over an actual outlay of 1000 g: profit% = 50/1000 × 100 = 5%. Shortcut: profit% = error/(delivered weight) × 100, with the delivered weight as base.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "Two articles are sold at the same selling price, one at a gain of 10% and the other at a loss of 10%. What is the net result?",
  "options": [
   "5%",
   "1%",
   "0%",
   "2%"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "When SPs are equal and gain% = loss% = 10%, there is always a net loss of (10/10)² = 1%. Shortcut: net loss% = (common %/10)² — it is never zero.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "Two articles are sold at the same selling price, one at a gain of 20% and the other at a loss of 20%. What is the net result?",
  "options": [
   "8%",
   "0%",
   "10%",
   "4%"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "When SPs are equal and gain% = loss% = 20%, there is always a net loss of (20/10)² = 4%. Shortcut: net loss% = (common %/10)² — it is never zero.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "Two articles are sold at the same selling price, one at a gain of 25% and the other at a loss of 25%. What is the net result?",
  "options": [
   "13.5%",
   "12.5%",
   "6.25%",
   "0%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "When SPs are equal and gain% = loss% = 25%, there is always a net loss of (25/10)² = 6.25%. Shortcut: net loss% = (common %/10)² — it is never zero.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "Two articles are sold at the same selling price, one at a gain of 30% and the other at a loss of 30%. What is the net result?",
  "options": [
   "18%",
   "9%",
   "0%",
   "15%"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "When SPs are equal and gain% = loss% = 30%, there is always a net loss of (30/10)² = 9%. Shortcut: net loss% = (common %/10)² — it is never zero.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "Two articles are sold at the same selling price, one at a gain of 15% and the other at a loss of 15%. What is the net result?",
  "options": [
   "2.25%",
   "4.5%",
   "7.5%",
   "0%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "When SPs are equal and gain% = loss% = 15%, there is always a net loss of (15/10)² = 2.25%. Shortcut: net loss% = (common %/10)² — it is never zero.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dealer buys an article for ₹800. At what price should he mark it so that after allowing a discount of 20%, he still earns a profit of 25%?",
  "options": [
   "₹1,160",
   "₹1,350",
   "₹1,250",
   "₹1,000"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Required SP = ₹800 × 125/100 = ₹1,000. MP = SP × 100/(100 − 20) = ₹1,250. Shortcut: MP = CP × (100+profit%)/(100−discount%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dealer buys an article for ₹1,200. At what price should he mark it so that after allowing a discount of 10%, he still earns a profit of 20%?",
  "options": [
   "₹1,560",
   "₹1,600",
   "₹1,700",
   "₹1,440"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Required SP = ₹1,200 × 120/100 = ₹1,440. MP = SP × 100/(100 − 10) = ₹1,600. Shortcut: MP = CP × (100+profit%)/(100−discount%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dealer buys an article for ₹1,500. At what price should he mark it so that after allowing a discount of 25%, he still earns a profit of 30%?",
  "options": [
   "₹1,950",
   "₹2,325",
   "₹2,600",
   "₹2,700"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Required SP = ₹1,500 × 130/100 = ₹1,950. MP = SP × 100/(100 − 25) = ₹2,600. Shortcut: MP = CP × (100+profit%)/(100−discount%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dealer buys an article for ₹600. At what price should he mark it so that after allowing a discount of 30%, he still earns a profit of 40%?",
  "options": [
   "₹1,020",
   "₹1,300",
   "₹840",
   "₹1,200"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Required SP = ₹600 × 140/100 = ₹840. MP = SP × 100/(100 − 30) = ₹1,200. Shortcut: MP = CP × (100+profit%)/(100−discount%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dealer buys an article for ₹2,000. At what price should he mark it so that after allowing a discount of 8%, he still earns a profit of 15%?",
  "options": [
   "₹2,500",
   "₹2,460",
   "₹2,600",
   "₹2,300"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Required SP = ₹2,000 × 115/100 = ₹2,300. MP = SP × 100/(100 − 8) = ₹2,500. Shortcut: MP = CP × (100+profit%)/(100−discount%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader buys two articles for ₹500 and ₹1,000 and sells them for ₹600 and ₹1,050 respectively. What is his overall profit percentage?",
  "options": [
   "10%",
   "12.5%",
   "14%",
   "6%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Total CP = ₹1,500, total SP = ₹1,650, profit = ₹150; profit% = ₹150/₹1,500 × 100 = 10%. Shortcut: combine totals first — never average the two percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader buys two articles for ₹800 and ₹1,200 and sells them for ₹720 and ₹1,500 respectively. What is his overall profit percentage?",
  "options": [
   "11%",
   "7%",
   "7.5%",
   "15%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Total CP = ₹2,000, total SP = ₹2,220, profit = ₹220; profit% = ₹220/₹2,000 × 100 = 11%. Shortcut: combine totals first — never average the two percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader buys two articles for ₹400 and ₹600 and sells them for ₹460 and ₹660 respectively. What is his overall profit percentage?",
  "options": [
   "16%",
   "12.5%",
   "12%",
   "8%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Total CP = ₹1,000, total SP = ₹1,120, profit = ₹120; profit% = ₹120/₹1,000 × 100 = 12%. Shortcut: combine totals first — never average the two percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A trader buys two articles for ₹1,500 and ₹500 and sells them for ₹1,800 and ₹450 respectively. What is his overall profit percentage?",
  "options": [
   "12.5%",
   "5%",
   "16.5%",
   "8.5%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Total CP = ₹2,000, total SP = ₹2,250, profit = ₹250; profit% = ₹250/₹2,000 × 100 = 12.5%. Shortcut: combine totals first — never average the two percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an article for ₹1,100 a man gains 10%. If he sells it for ₹200 more, his gain becomes 30%. What is the cost price of the article?",
  "options": [
   "₹1,100",
   "₹900",
   "₹1,000",
   "₹666.67"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The extra ₹200 equals (30 − 10)% = 20% of CP, so CP = ₹200 × 100/20 = ₹1,000. Shortcut: difference in SP ÷ difference in profit% gives CP directly.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an article for ₹1,050 a man gains 5%. If he sells it for ₹150 more, his gain becomes 20%. What is the cost price of the article?",
  "options": [
   "₹1,000",
   "₹750",
   "₹900",
   "₹1,100"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The extra ₹150 equals (20 − 5)% = 15% of CP, so CP = ₹150 × 100/15 = ₹1,000. Shortcut: difference in SP ÷ difference in profit% gives CP directly.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an article for ₹1,725 a man gains 15%. If he sells it for ₹300 more, his gain becomes 35%. What is the cost price of the article?",
  "options": [
   "₹1,500",
   "₹1,600",
   "₹1,400",
   "₹857.14"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The extra ₹300 equals (35 − 15)% = 20% of CP, so CP = ₹300 × 100/20 = ₹1,500. Shortcut: difference in SP ÷ difference in profit% gives CP directly.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "By selling an article for ₹1,080 a man gains 8%. If he sells it for ₹120 more, his gain becomes 20%. What is the cost price of the article?",
  "options": [
   "₹900",
   "₹1,000",
   "₹1,100",
   "₹600"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The extra ₹120 equals (20 − 8)% = 12% of CP, so CP = ₹120 × 100/12 = ₹1,000. Shortcut: difference in SP ÷ difference in profit% gives CP directly.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest shopkeeper claims to give a discount of 10% on the marked price (equal to cost price for 1 kg) but uses a weight of 800 g instead of 1 kg. What is his actual profit percentage?",
  "options": [
   "25%",
   "15%",
   "12.5%",
   "17.5%"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "For goods actually worth ₹800 (taking CP of 1 kg as ₹1,000), he receives ₹900 after the claimed discount. Profit% = (900 − 800)/800 × 100 = 12.5%. Shortcut: multiply the two effects — (100−10)/100 × 1000/800 − 1, times 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest shopkeeper claims to give a discount of 10% on the marked price (equal to cost price for 1 kg) but uses a weight of 750 g instead of 1 kg. What is his actual profit percentage?",
  "options": [
   "23.33%",
   "20%",
   "25%",
   "33.33%"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "For goods actually worth ₹750 (taking CP of 1 kg as ₹1,000), he receives ₹900 after the claimed discount. Profit% = (900 − 750)/750 × 100 = 20%. Shortcut: multiply the two effects — (100−10)/100 × 1000/750 − 1, times 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest shopkeeper claims to give a discount of 25% on the marked price (equal to cost price for 1 kg) but uses a weight of 600 g instead of 1 kg. What is his actual profit percentage?",
  "options": [
   "30%",
   "66.67%",
   "41.67%",
   "25%"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "For goods actually worth ₹600 (taking CP of 1 kg as ₹1,000), he receives ₹750 after the claimed discount. Profit% = (750 − 600)/600 × 100 = 25%. Shortcut: multiply the two effects — (100−25)/100 × 1000/600 − 1, times 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest shopkeeper claims to give a discount of 16% on the marked price (equal to cost price for 1 kg) but uses a weight of 700 g instead of 1 kg. What is his actual profit percentage?",
  "options": [
   "26.86%",
   "25%",
   "42.86%",
   "20%"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "For goods actually worth ₹700 (taking CP of 1 kg as ₹1,000), he receives ₹840 after the claimed discount. Profit% = (840 − 700)/700 × 100 = 20%. Shortcut: multiply the two effects — (100−16)/100 × 1000/700 − 1, times 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A dishonest shopkeeper claims to give a discount of 20% on the marked price (equal to cost price for 1 kg) but uses a weight of 640 g instead of 1 kg. What is his actual profit percentage?",
  "options": [
   "36.25%",
   "25%",
   "30%",
   "56.25%"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "For goods actually worth ₹640 (taking CP of 1 kg as ₹1,000), he receives ₹800 after the claimed discount. Profit% = (800 − 640)/640 × 100 = 25%. Shortcut: multiply the two effects — (100−20)/100 × 1000/640 − 1, times 100.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A sells an article to B at a profit of 10%, and B sells it to C at a profit of 20%. If C pays ₹1,584 for it, what was the cost price for A?",
  "options": [
   "₹1,218.46",
   "₹1,108.8",
   "₹1,200",
   "₹1,300"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "CP for A = ₹1,584 × 100/110 × 100/120 = ₹1,200. Shortcut: undo each profit multiplier in reverse; do not subtract 30% of the final price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A sells an article to B at a profit of 20%, and B sells it to C at a profit of 10%. If C pays ₹1,848 for it, what was the cost price for A?",
  "options": [
   "₹1,421.54",
   "₹1,500",
   "₹1,400",
   "₹1,293.6"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "CP for A = ₹1,848 × 100/120 × 100/110 = ₹1,400. Shortcut: undo each profit multiplier in reverse; do not subtract 30% of the final price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A sells an article to B at a profit of 20%, and B sells it to C at a profit of 10%. If C pays ₹2,640 for it, what was the cost price for A?",
  "options": [
   "₹1,848",
   "₹2,030.77",
   "₹2,100",
   "₹2,000"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "CP for A = ₹2,640 × 100/120 × 100/110 = ₹2,000. Shortcut: undo each profit multiplier in reverse; do not subtract 30% of the final price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A sells an article to B at a profit of 10%, and B sells it to C at a profit of 20%. If C pays ₹1,320 for it, what was the cost price for A?",
  "options": [
   "₹924",
   "₹1,000",
   "₹1,100",
   "₹1,015.38"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "CP for A = ₹1,320 × 100/110 × 100/120 = ₹1,000. Shortcut: undo each profit multiplier in reverse; do not subtract 30% of the final price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A sells an article to B at a profit of 20%, and B sells it to C at a profit of 20%. If C pays ₹2,160 for it, what was the cost price for A?",
  "options": [
   "₹1,542.86",
   "₹1,600",
   "₹1,296",
   "₹1,500"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "CP for A = ₹2,160 × 100/120 × 100/120 = ₹1,500. Shortcut: undo each profit multiplier in reverse; do not subtract 40% of the final price.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "On an article marked at ₹2,000, one scheme offers a single discount of 35%, while another offers successive discounts of 25% and 20%. By how much is the cheaper scheme better for the buyer?",
  "options": [
   "₹210",
   "₹100",
   "₹200",
   "₹0"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Single discount: SP = ₹1,300. Successive: SP = ₹2,000 × 75/100 × 80/100 = ₹1,200. Difference = ₹100. Shortcut: compare equivalent discounts — 35% vs 25+20−25×20/100 = 40%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "On an article marked at ₹5,000, one scheme offers a single discount of 50%, while another offers successive discounts of 30% and 25%. By how much is the cheaper scheme better for the buyer?",
  "options": [
   "₹375",
   "₹0",
   "₹125",
   "₹250"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Single discount: SP = ₹2,500. Successive: SP = ₹5,000 × 70/100 × 75/100 = ₹2,625. Difference = ₹125. Shortcut: compare equivalent discounts — 50% vs 30+25−30×25/100 = 47.5%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "On an article marked at ₹1,000, one scheme offers a single discount of 35%, while another offers successive discounts of 20% and 20%. By how much is the cheaper scheme better for the buyer?",
  "options": [
   "₹50",
   "₹60",
   "₹0",
   "₹10"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Single discount: SP = ₹650. Successive: SP = ₹1,000 × 80/100 × 80/100 = ₹640. Difference = ₹10. Shortcut: compare equivalent discounts — 35% vs 20+20−20×20/100 = 36%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "On an article marked at ₹4,000, one scheme offers a single discount of 45%, while another offers successive discounts of 30% and 20%. By how much is the cheaper scheme better for the buyer?",
  "options": [
   "₹240",
   "₹0",
   "₹40",
   "₹200"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Single discount: SP = ₹2,200. Successive: SP = ₹4,000 × 70/100 × 80/100 = ₹2,240. Difference = ₹40. Shortcut: compare equivalent discounts — 45% vs 30+20−30×20/100 = 44%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "On an article marked at ₹3,000, one scheme offers a single discount of 30%, while another offers successive discounts of 20% and 15%. By how much is the cheaper scheme better for the buyer?",
  "options": [
   "₹60",
   "₹150",
   "₹210",
   "₹0"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Single discount: SP = ₹2,100. Successive: SP = ₹3,000 × 80/100 × 85/100 = ₹2,040. Difference = ₹60. Shortcut: compare equivalent discounts — 30% vs 20+15−20×15/100 = 32%.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A vendor buys oranges at ₹240 per dozen and sells them at ₹30 each. What is his profit percentage?",
  "options": [
   "50%",
   "40%",
   "33.33%",
   "60%"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "CP of 12 oranges = ₹240; SP of 12 = 12 × ₹30 = ₹360. Profit% = ₹120/₹240 × 100 = 50%. Shortcut: convert both rates to the same quantity (12 pieces) before comparing.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A vendor buys oranges at ₹300 per dozen and sells them at ₹35 each. What is his profit percentage?",
  "options": [
   "28.57%",
   "50%",
   "40%",
   "30%"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "CP of 12 oranges = ₹300; SP of 12 = 12 × ₹35 = ₹420. Profit% = ₹120/₹300 × 100 = 40%. Shortcut: convert both rates to the same quantity (12 pieces) before comparing.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A vendor buys oranges at ₹480 per dozen and sells them at ₹50 each. What is his profit percentage?",
  "options": [
   "35%",
   "25%",
   "20%",
   "15%"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "CP of 12 oranges = ₹480; SP of 12 = 12 × ₹50 = ₹600. Profit% = ₹120/₹480 × 100 = 25%. Shortcut: convert both rates to the same quantity (12 pieces) before comparing.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A vendor buys oranges at ₹600 per dozen and sells them at ₹60 each. What is his profit percentage?",
  "options": [
   "20%",
   "30%",
   "16.67%",
   "10%"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "CP of 12 oranges = ₹600; SP of 12 = 12 × ₹60 = ₹720. Profit% = ₹120/₹600 × 100 = 20%. Shortcut: convert both rates to the same quantity (12 pieces) before comparing.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A vendor buys oranges at ₹720 per dozen and sells them at ₹66 each. What is his profit percentage?",
  "options": [
   "0%",
   "20%",
   "9.09%",
   "10%"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "CP of 12 oranges = ₹720; SP of 12 = 12 × ₹66 = ₹792. Profit% = ₹72/₹720 × 100 = 10%. Shortcut: convert both rates to the same quantity (12 pieces) before comparing.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article sold for ₹1,200 gives a profit of 20%, while if sold for ₹900 it would give a loss of 10%. What is the cost price of the article?",
  "options": [
   "₹1,000",
   "₹3,000",
   "₹1,050",
   "₹1,100"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The difference ₹300 corresponds to (20 + 10)% = 30% of CP, so CP = ₹300 × 100/30 = ₹1,000. Shortcut: when one case is profit and the other loss, add the percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article sold for ₹1,650 gives a profit of 10%, while if sold for ₹1,350 it would give a loss of 10%. What is the cost price of the article?",
  "options": [
   "₹1,510",
   "₹1,600",
   "₹1,500",
   "₹1,700"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The difference ₹300 corresponds to (10 + 10)% = 20% of CP, so CP = ₹300 × 100/20 = ₹1,500. Shortcut: when one case is profit and the other loss, add the percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article sold for ₹1,000 gives a profit of 25%, while if sold for ₹760 it would give a loss of 5%. What is the cost price of the article?",
  "options": [
   "₹880",
   "₹800",
   "₹900",
   "₹1,200"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The difference ₹240 corresponds to (25 + 5)% = 30% of CP, so CP = ₹240 × 100/30 = ₹800. Shortcut: when one case is profit and the other loss, add the percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article sold for ₹2,300 gives a profit of 15%, while if sold for ₹1,900 it would give a loss of 5%. What is the cost price of the article?",
  "options": [
   "₹2,000",
   "₹2,110",
   "₹2,100",
   "₹4,000"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The difference ₹400 corresponds to (15 + 5)% = 20% of CP, so CP = ₹400 × 100/20 = ₹2,000. Shortcut: when one case is profit and the other loss, add the percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "An article sold for ₹1,560 gives a profit of 30%, while if sold for ₹1,080 it would give a loss of 10%. What is the cost price of the article?",
  "options": [
   "₹1,300",
   "₹1,320",
   "₹2,400",
   "₹1,200"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The difference ₹480 corresponds to (30 + 10)% = 40% of CP, so CP = ₹480 × 100/40 = ₹1,200. Shortcut: when one case is profit and the other loss, add the percentages.",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A man sells a watch for ₹900 at a loss of 10%. Had he sold it for ₹200 more, he would have gained 10%. What is the cost price of the watch?",
  "options": [
   "₹1,100",
   "₹1,000",
   "₹2,000",
   "₹900"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The extra ₹200 spans from −10% to +10%, i.e. 20% of CP. CP = ₹200 × 100/20 = ₹1,000. Shortcut: CP = extra amount × 100/(loss% + gain%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A man sells a watch for ₹1,360 at a loss of 15%. Had he sold it for ₹400 more, he would have gained 10%. What is the cost price of the watch?",
  "options": [
   "₹1,500",
   "₹4,000",
   "₹1,700",
   "₹1,600"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The extra ₹400 spans from −15% to +10%, i.e. 25% of CP. CP = ₹400 × 100/25 = ₹1,600. Shortcut: CP = extra amount × 100/(loss% + gain%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A man sells a watch for ₹640 at a loss of 20%. Had he sold it for ₹200 more, he would have gained 5%. What is the cost price of the watch?",
  "options": [
   "₹900",
   "₹800",
   "₹4,000",
   "₹700"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The extra ₹200 spans from −20% to +5%, i.e. 25% of CP. CP = ₹200 × 100/25 = ₹800. Shortcut: CP = extra amount × 100/(loss% + gain%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A man sells a watch for ₹2,300 at a loss of 8%. Had he sold it for ₹500 more, he would have gained 12%. What is the cost price of the watch?",
  "options": [
   "₹2,600",
   "₹2,400",
   "₹2,500",
   "₹4,166.67"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The extra ₹500 spans from −8% to +12%, i.e. 20% of CP. CP = ₹500 × 100/20 = ₹2,500. Shortcut: CP = extra amount × 100/(loss% + gain%).",
  "topic": "Profit, Loss & Discount"
 },
 {
  "question": "A man sells a watch for ₹900 at a loss of 25%. Had he sold it for ₹480 more, he would have gained 15%. What is the cost price of the watch?",
  "options": [
   "₹1,100",
   "₹1,300",
   "₹1,200",
   "₹3,200"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The extra ₹480 spans from −25% to +15%, i.e. 40% of CP. CP = ₹480 × 100/40 = ₹1,200. Shortcut: CP = extra amount × 100/(loss% + gain%).",
  "topic": "Profit, Loss & Discount"
 }
],
 "timework": [
 {
  "question": "Asha can complete a piece of work in 6 days and Biren can complete the same work in 12 days. Working together, in how many days will they finish the work?",
  "options": [
   "9 days",
   "3 days",
   "6 days",
   "4 days"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Combined rate = 1/6 + 1/12 = 1/4 of the work per day, so time = 4 days. Shortcut: together-time = (a × b)/(a + b) = (6 × 12)/18 = 4 days.",
  "topic": "Time & Work"
 },
 {
  "question": "Ravi can complete a piece of work in 10 days and Sana can complete the same work in 15 days. Working together, in how many days will they finish the work?",
  "options": [
   "8 days",
   "5 days",
   "12 1/2 days",
   "6 days"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Combined rate = 1/10 + 1/15 = 1/6 of the work per day, so time = 6 days. Shortcut: together-time = (a × b)/(a + b) = (10 × 15)/25 = 6 days.",
  "topic": "Time & Work"
 },
 {
  "question": "Kiran can complete a piece of work in 15 days and Meera can complete the same work in 30 days. Working together, in how many days will they finish the work?",
  "options": [
   "22 1/2 days",
   "12 days",
   "9 days",
   "10 days"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Combined rate = 1/15 + 1/30 = 1/10 of the work per day, so time = 10 days. Shortcut: together-time = (a × b)/(a + b) = (15 × 30)/45 = 10 days.",
  "topic": "Time & Work"
 },
 {
  "question": "Arun alone can finish a job in 12 days. What fraction of the job will Arun complete in 3 days?",
  "options": [
   "1/4",
   "1/5",
   "3/8",
   "3/4"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Daily rate = 1/12, so in 3 days the work done = 3/12 = 1/4. Shortcut: fraction done = days worked ÷ total days.",
  "topic": "Time & Work"
 },
 {
  "question": "Nikhil alone can finish a job in 18 days. What fraction of the job will Nikhil complete in 6 days?",
  "options": [
   "2/3",
   "1/3",
   "11/24",
   "1/4"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Daily rate = 1/18, so in 6 days the work done = 6/18 = 1/3. Shortcut: fraction done = days worked ÷ total days.",
  "topic": "Time & Work"
 },
 {
  "question": "Vijay alone can finish a job in 24 days. What fraction of the job will Vijay complete in 9 days?",
  "options": [
   "3/11",
   "5/8",
   "3/8",
   "1/2"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Daily rate = 1/24, so in 9 days the work done = 9/24 = 3/8. Shortcut: fraction done = days worked ÷ total days.",
  "topic": "Time & Work"
 },
 {
  "question": "12 workers can build a wall in 10 days. In how many days can 15 workers build the same wall, working at the same rate?",
  "options": [
   "8 days",
   "6 days",
   "10 days",
   "12 days"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Total work = 12 × 10 = 120 worker-days. With 15 workers, time = 120/15 = 8 days. Shortcut: workers × days stays constant.",
  "topic": "Time & Work"
 },
 {
  "question": "20 workers can build a wall in 15 days. In how many days can 25 workers build the same wall, working at the same rate?",
  "options": [
   "10 days",
   "16 days",
   "12 days",
   "14 days"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Total work = 20 × 15 = 300 worker-days. With 25 workers, time = 300/25 = 12 days. Shortcut: workers × days stays constant.",
  "topic": "Time & Work"
 },
 {
  "question": "18 workers can build a wall in 20 days. In how many days can 12 workers build the same wall, working at the same rate?",
  "options": [
   "34 days",
   "28 days",
   "32 days",
   "30 days"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Total work = 18 × 20 = 360 worker-days. With 12 workers, time = 360/12 = 30 days. Shortcut: workers × days stays constant.",
  "topic": "Time & Work"
 },
 {
  "question": "Rohan is 2 times as efficient as Kavita. If Kavita alone takes 18 days to finish a task, how many days will Rohan alone take?",
  "options": [
   "7 days",
   "11 days",
   "9 days",
   "13 days"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Rohan's daily rate is 2 times Kavita's, so Rohan needs 18/2 = 9 days. Shortcut: efficiency × time is constant — multiply efficiency by 2, divide time by 2.",
  "topic": "Time & Work"
 },
 {
  "question": "Manoj is 3 times as efficient as Reena. If Reena alone takes 24 days to finish a task, how many days will Manoj alone take?",
  "options": [
   "6 days",
   "8 days",
   "10 days",
   "12 days"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Manoj's daily rate is 3 times Reena's, so Manoj needs 24/3 = 8 days. Shortcut: efficiency × time is constant — multiply efficiency by 3, divide time by 3.",
  "topic": "Time & Work"
 },
 {
  "question": "Suresh is 4 times as efficient as Latha. If Latha alone takes 36 days to finish a task, how many days will Suresh alone take?",
  "options": [
   "7 days",
   "13 days",
   "11 days",
   "9 days"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Suresh's daily rate is 4 times Latha's, so Suresh needs 36/4 = 9 days. Shortcut: efficiency × time is constant — multiply efficiency by 4, divide time by 4.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipe P can fill a tank in 6 hours and pipe Q can fill it in 12 hours. If both pipes are opened together, in how many hours will the tank be filled?",
  "options": [
   "9 hours",
   "6 hours",
   "3 hours",
   "4 hours"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Combined rate = 1/6 + 1/12 per hour, so time = (6 × 12)/18 = 4 hours. Shortcut: treat pipes exactly like workers — together-time = product ÷ sum.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipe P can fill a tank in 10 hours and pipe Q can fill it in 15 hours. If both pipes are opened together, in how many hours will the tank be filled?",
  "options": [
   "6 hours",
   "12 1/2 hours",
   "5 hours",
   "8 hours"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Combined rate = 1/10 + 1/15 per hour, so time = (10 × 15)/25 = 6 hours. Shortcut: treat pipes exactly like workers — together-time = product ÷ sum.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipe P can fill a tank in 8 hours and pipe Q can fill it in 24 hours. If both pipes are opened together, in how many hours will the tank be filled?",
  "options": [
   "6 hours",
   "8 hours",
   "16 hours",
   "5 hours"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Combined rate = 1/8 + 1/24 per hour, so time = (8 × 24)/32 = 6 hours. Shortcut: treat pipes exactly like workers — together-time = product ÷ sum.",
  "topic": "Time & Work"
 },
 {
  "question": "Asha can complete a work in 15 days. After working for 5 days, what fraction of the work is still left?",
  "options": [
   "1/2",
   "1/3",
   "2/3",
   "17/30"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Work done in 5 days = 5/15 = 1/3, so work left = 1 − 1/3 = 2/3. Shortcut: left = (total days − days worked)/total days.",
  "topic": "Time & Work"
 },
 {
  "question": "Ravi can complete a work in 20 days. After working for 8 days, what fraction of the work is still left?",
  "options": [
   "1/2",
   "3/5",
   "3/7",
   "2/5"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Work done in 8 days = 8/20 = 2/5, so work left = 1 − 2/5 = 3/5. Shortcut: left = (total days − days worked)/total days.",
  "topic": "Time & Work"
 },
 {
  "question": "Kiran can complete a work in 12 days. After working for 3 days, what fraction of the work is still left?",
  "options": [
   "13/20",
   "3/4",
   "1/4",
   "3/5"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Work done in 3 days = 3/12 = 1/4, so work left = 1 − 1/4 = 3/4. Shortcut: left = (total days − days worked)/total days.",
  "topic": "Time & Work"
 },
 {
  "question": "Two workers have efficiencies in the ratio 2 : 3 and together earn ₹2,500 for a job. What is the second worker's share?",
  "options": [
   "₹1,600",
   "₹1,500",
   "₹1,400",
   "₹1,700"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Wages split in the efficiency ratio 2 : 3, so the second worker gets 3/5 × ₹2,500 = ₹1,500. Shortcut: divide the total into 5 equal parts first.",
  "topic": "Time & Work"
 },
 {
  "question": "Two workers have efficiencies in the ratio 3 : 4 and together earn ₹1,400 for a job. What is the first worker's share?",
  "options": [
   "₹500",
   "₹600",
   "₹800",
   "₹700"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Wages split in the efficiency ratio 3 : 4, so the first worker gets 3/7 × ₹1,400 = ₹600. Shortcut: divide the total into 7 equal parts first.",
  "topic": "Time & Work"
 },
 {
  "question": "Two workers have efficiencies in the ratio 5 : 3 and together earn ₹3,200 for a job. What is the first worker's share?",
  "options": [
   "₹2,200",
   "₹2,400",
   "₹1,800",
   "₹2,000"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Wages split in the efficiency ratio 5 : 3, so the first worker gets 5/8 × ₹3,200 = ₹2,000. Shortcut: divide the total into 8 equal parts first.",
  "topic": "Time & Work"
 },
 {
  "question": "Kiran and Meera together can finish a work in 6 days. Kiran alone can finish it in 10 days. In how many days can Meera alone finish it?",
  "options": [
   "18 days",
   "12 days",
   "21 days",
   "15 days"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Meera's rate = 1/6 − 1/10 = 1/15 per day, so Meera alone needs 15 days. Shortcut: subtract daily rates, then take the reciprocal.",
  "topic": "Time & Work"
 },
 {
  "question": "Arun and Divya together can finish a work in 8 days. Arun alone can finish it in 12 days. In how many days can Divya alone finish it?",
  "options": [
   "21 days",
   "27 days",
   "30 days",
   "24 days"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Divya's rate = 1/8 − 1/12 = 1/24 per day, so Divya alone needs 24 days. Shortcut: subtract daily rates, then take the reciprocal.",
  "topic": "Time & Work"
 },
 {
  "question": "Nikhil and Priya together can finish a work in 12 days. Nikhil alone can finish it in 20 days. In how many days can Priya alone finish it?",
  "options": [
   "27 days",
   "30 days",
   "36 days",
   "33 days"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Priya's rate = 1/12 − 1/20 = 1/30 per day, so Priya alone needs 30 days. Shortcut: subtract daily rates, then take the reciprocal.",
  "topic": "Time & Work"
 },
 {
  "question": "10 men working 6 hours a day can complete a work in 12 days. In how many days will 15 men working 8 hours a day complete the same work?",
  "options": [
   "6 days",
   "8 days",
   "10 days",
   "4 days"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Total work = 10 × 12 × 6 = 720 man-hours. New daily input = 15 × 8 = 120 man-hours, so days = 720/120 = 6. Shortcut: men × days × hours is constant.",
  "topic": "Time & Work"
 },
 {
  "question": "12 men working 8 hours a day can complete a work in 10 days. In how many days will 16 men working 6 hours a day complete the same work?",
  "options": [
   "10 days",
   "12 days",
   "14 days",
   "8 days"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Total work = 12 × 10 × 8 = 960 man-hours. New daily input = 16 × 6 = 96 man-hours, so days = 960/96 = 10. Shortcut: men × days × hours is constant.",
  "topic": "Time & Work"
 },
 {
  "question": "20 men working 6 hours a day can complete a work in 15 days. In how many days will 25 men working 9 hours a day complete the same work?",
  "options": [
   "12 days",
   "8 days",
   "10 days",
   "6 days"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total work = 20 × 15 × 6 = 1800 man-hours. New daily input = 25 × 9 = 225 man-hours, so days = 1800/225 = 8. Shortcut: men × days × hours is constant.",
  "topic": "Time & Work"
 },
 {
  "question": "Vijay can do a work in 9 days and Anita in 18 days. What fraction of the work do they complete together in one day?",
  "options": [
   "1/9",
   "1/6",
   "1/27",
   "2/27"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Together in one day: 1/9 + 1/18 = 1/6. Shortcut: add the reciprocals — never add the days.",
  "topic": "Time & Work"
 },
 {
  "question": "Rohan can do a work in 12 days and Kavita in 24 days. What fraction of the work do they complete together in one day?",
  "options": [
   "1/18",
   "1/12",
   "1/36",
   "1/8"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Together in one day: 1/12 + 1/24 = 1/8. Shortcut: add the reciprocals — never add the days.",
  "topic": "Time & Work"
 },
 {
  "question": "Manoj can do a work in 10 days and Reena in 15 days. What fraction of the work do they complete together in one day?",
  "options": [
   "2/25",
   "1/6",
   "1/5",
   "1/25"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Together in one day: 1/10 + 1/15 = 1/6. Shortcut: add the reciprocals — never add the days.",
  "topic": "Time & Work"
 },
 {
  "question": "A can do a work in 12 days, B in 18 days and C in 36 days. Working together, in how many days will they finish the work?",
  "options": [
   "5 days",
   "8 days",
   "6 days",
   "7 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Combined rate = 1/12 + 1/18 + 1/36 = 1/6 per day, so time = 6 days. Shortcut: take the LCM of the days as total work units and add each person's units per day.",
  "topic": "Time & Work"
 },
 {
  "question": "A can do a work in 15 days, B in 20 days and C in 30 days. Working together, in how many days will they finish the work?",
  "options": [
   "5 2/3 days",
   "7 2/3 days",
   "8 2/3 days",
   "6 2/3 days"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Combined rate = 1/15 + 1/20 + 1/30 = 3/20 per day, so time = 6 2/3 days. Shortcut: take the LCM of the days as total work units and add each person's units per day.",
  "topic": "Time & Work"
 },
 {
  "question": "A can do a work in 8 days, B in 12 days and C in 24 days. Working together, in how many days will they finish the work?",
  "options": [
   "5 days",
   "3 days",
   "4 days",
   "6 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Combined rate = 1/8 + 1/12 + 1/24 = 1/4 per day, so time = 4 days. Shortcut: take the LCM of the days as total work units and add each person's units per day.",
  "topic": "Time & Work"
 },
 {
  "question": "A can do a work in 20 days, B in 30 days and C in 60 days. Working together, in how many days will they finish the work?",
  "options": [
   "10 days",
   "11 days",
   "12 days",
   "9 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Combined rate = 1/20 + 1/30 + 1/60 = 1/10 per day, so time = 10 days. Shortcut: take the LCM of the days as total work units and add each person's units per day.",
  "topic": "Time & Work"
 },
 {
  "question": "The efficiencies of A and B are in the ratio 3 : 2. Together they finish a work in 12 days. In how many days can A alone finish it?",
  "options": [
   "20 days",
   "22 days",
   "24 days",
   "18 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "A does 3/5 of the combined daily work, so A's rate = 3/5 × 1/12 and A alone needs 12 × 5/3 = 20 days. Shortcut: alone-time = together-time × (total ratio parts ÷ own parts).",
  "topic": "Time & Work"
 },
 {
  "question": "The efficiencies of A and B are in the ratio 5 : 3. Together they finish a work in 20 days. In how many days can A alone finish it?",
  "options": [
   "34 days",
   "30 days",
   "36 days",
   "32 days"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "A does 5/8 of the combined daily work, so A's rate = 5/8 × 1/20 and A alone needs 20 × 8/5 = 32 days. Shortcut: alone-time = together-time × (total ratio parts ÷ own parts).",
  "topic": "Time & Work"
 },
 {
  "question": "The efficiencies of A and B are in the ratio 4 : 3. Together they finish a work in 12 days. In how many days can A alone finish it?",
  "options": [
   "19 days",
   "23 days",
   "21 days",
   "25 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "A does 4/7 of the combined daily work, so A's rate = 4/7 × 1/12 and A alone needs 12 × 7/4 = 21 days. Shortcut: alone-time = together-time × (total ratio parts ÷ own parts).",
  "topic": "Time & Work"
 },
 {
  "question": "The efficiencies of A and B are in the ratio 2 : 1. Together they finish a work in 12 days. In how many days can A alone finish it?",
  "options": [
   "20 days",
   "18 days",
   "22 days",
   "16 days"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "A does 2/3 of the combined daily work, so A's rate = 2/3 × 1/12 and A alone needs 12 × 3/2 = 18 days. Shortcut: alone-time = together-time × (total ratio parts ÷ own parts).",
  "topic": "Time & Work"
 },
 {
  "question": "Ravi can finish a work in 10 days and Sana in 15 days. They work on alternate days, with Ravi starting. In how many days will the work be completed?",
  "options": [
   "12 days",
   "13 days",
   "11 days",
   "10 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "One 2-day cycle completes 1/10 + 1/15 = 1/6 of the work. Counting full cycles and then the final partial day gives 12 days. Shortcut: finish whole cycles first; check who works the last day before dividing.",
  "topic": "Time & Work"
 },
 {
  "question": "Kiran can finish a work in 12 days and Meera in 18 days. They work on alternate days, with Kiran starting. In how many days will the work be completed?",
  "options": [
   "15 1/3 days",
   "12 2/5 days",
   "14 1/3 days",
   "13 1/3 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "One 2-day cycle completes 1/12 + 1/18 = 5/36 of the work. Counting full cycles and then the final partial day gives 14 1/3 days. Shortcut: finish whole cycles first; check who works the last day before dividing.",
  "topic": "Time & Work"
 },
 {
  "question": "Arun can finish a work in 8 days and Divya in 12 days. They work on alternate days, with Arun starting. In how many days will the work be completed?",
  "options": [
   "9 1/2 days",
   "10 1/2 days",
   "7 3/5 days",
   "8 1/2 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "One 2-day cycle completes 1/8 + 1/12 = 5/24 of the work. Counting full cycles and then the final partial day gives 9 1/2 days. Shortcut: finish whole cycles first; check who works the last day before dividing.",
  "topic": "Time & Work"
 },
 {
  "question": "Nikhil can finish a work in 20 days and Priya in 30 days. They work on alternate days, with Nikhil starting. In how many days will the work be completed?",
  "options": [
   "25 days",
   "23 days",
   "22 days",
   "24 days"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "One 2-day cycle completes 1/20 + 1/30 = 1/12 of the work. Counting full cycles and then the final partial day gives 24 days. Shortcut: finish whole cycles first; check who works the last day before dividing.",
  "topic": "Time & Work"
 },
 {
  "question": "A pipe can fill a tank in 6 hours, but a leak at the bottom can empty the full tank in 12 hours. If the pipe is opened with the leak present, in how many hours will the empty tank be filled?",
  "options": [
   "10 hours",
   "12 hours",
   "16 hours",
   "14 hours"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Net rate = 1/6 − 1/12 = 1/12 of the tank per hour, so time = 12 hours. Shortcut: filling rate minus leaking rate, then reciprocate.",
  "topic": "Time & Work"
 },
 {
  "question": "A pipe can fill a tank in 8 hours, but a leak at the bottom can empty the full tank in 24 hours. If the pipe is opened with the leak present, in how many hours will the empty tank be filled?",
  "options": [
   "16 hours",
   "12 hours",
   "14 hours",
   "10 hours"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Net rate = 1/8 − 1/24 = 1/12 of the tank per hour, so time = 12 hours. Shortcut: filling rate minus leaking rate, then reciprocate.",
  "topic": "Time & Work"
 },
 {
  "question": "A pipe can fill a tank in 10 hours, but a leak at the bottom can empty the full tank in 15 hours. If the pipe is opened with the leak present, in how many hours will the empty tank be filled?",
  "options": [
   "30 hours",
   "32 hours",
   "28 hours",
   "34 hours"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Net rate = 1/10 − 1/15 = 1/30 of the tank per hour, so time = 30 hours. Shortcut: filling rate minus leaking rate, then reciprocate.",
  "topic": "Time & Work"
 },
 {
  "question": "A pipe can fill a tank in 9 hours, but a leak at the bottom can empty the full tank in 18 hours. If the pipe is opened with the leak present, in how many hours will the empty tank be filled?",
  "options": [
   "20 hours",
   "16 hours",
   "22 hours",
   "18 hours"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Net rate = 1/9 − 1/18 = 1/18 of the tank per hour, so time = 18 hours. Shortcut: filling rate minus leaking rate, then reciprocate.",
  "topic": "Time & Work"
 },
 {
  "question": "6 men or 8 women can complete a work in 12 days. In how many days will 3 men and 4 women together complete the same work?",
  "options": [
   "14 days",
   "10 days",
   "16 days",
   "12 days"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "8 women = 6 men, so 4 women = 3 men and the crew equals 6 men. Time = (6 × 12)/6 = 12 days. Shortcut: convert everyone into one unit (men) first.",
  "topic": "Time & Work"
 },
 {
  "question": "10 men or 15 women can complete a work in 18 days. In how many days will 6 men and 9 women together complete the same work?",
  "options": [
   "19 days",
   "13 days",
   "15 days",
   "17 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "15 women = 10 men, so 9 women = 6 men and the crew equals 12 men. Time = (10 × 18)/12 = 15 days. Shortcut: convert everyone into one unit (men) first.",
  "topic": "Time & Work"
 },
 {
  "question": "8 men or 12 women can complete a work in 24 days. In how many days will 6 men and 9 women together complete the same work?",
  "options": [
   "18 days",
   "14 days",
   "16 days",
   "20 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "12 women = 8 men, so 9 women = 6 men and the crew equals 12 men. Time = (8 × 24)/12 = 16 days. Shortcut: convert everyone into one unit (men) first.",
  "topic": "Time & Work"
 },
 {
  "question": "12 men or 16 women can complete a work in 20 days. In how many days will 9 men and 8 women together complete the same work?",
  "options": [
   "16 days",
   "14 days",
   "18 days",
   "20 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "16 women = 12 men, so 8 women = 6 men and the crew equals 15 men. Time = (12 × 20)/15 = 16 days. Shortcut: convert everyone into one unit (men) first.",
  "topic": "Time & Work"
 },
 {
  "question": "Nikhil can do a work in 12 days and Priya in 18 days. They work together for 4 days, after which Nikhil leaves. In how many more days will Priya finish the remaining work?",
  "options": [
   "9 days",
   "10 days",
   "8 days",
   "7 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "In 4 days together they complete 4 × (1/12 + 1/18) = 5/9. Remaining 4/9 at Priya's rate 1/18 takes 4/9 × 18 = 8 days. Shortcut: remaining fraction × the finisher's alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "Vijay can do a work in 10 days and Anita in 15 days. They work together for 3 days, after which Vijay leaves. In how many more days will Anita finish the remaining work?",
  "options": [
   "7 1/2 days",
   "9 1/2 days",
   "8 1/2 days",
   "6 1/2 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "In 3 days together they complete 3 × (1/10 + 1/15) = 1/2. Remaining 1/2 at Anita's rate 1/15 takes 1/2 × 15 = 7 1/2 days. Shortcut: remaining fraction × the finisher's alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "Rohan can do a work in 20 days and Kavita in 30 days. They work together for 6 days, after which Rohan leaves. In how many more days will Kavita finish the remaining work?",
  "options": [
   "14 days",
   "15 days",
   "16 days",
   "17 days"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "In 6 days together they complete 6 × (1/20 + 1/30) = 1/2. Remaining 1/2 at Kavita's rate 1/30 takes 1/2 × 30 = 15 days. Shortcut: remaining fraction × the finisher's alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "Manoj can do a work in 15 days and Reena in 20 days. They work together for 5 days, after which Manoj leaves. In how many more days will Reena finish the remaining work?",
  "options": [
   "10 1/3 days",
   "9 1/3 days",
   "7 1/3 days",
   "8 1/3 days"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "In 5 days together they complete 5 × (1/15 + 1/20) = 7/12. Remaining 5/12 at Reena's rate 1/20 takes 5/12 × 20 = 8 1/3 days. Shortcut: remaining fraction × the finisher's alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "Asha alone can do a work in 10 days and Biren alone in 15 days. They work together till the work is finished and receive ₹5,000 in all. What is Asha's share?",
  "options": [
   "₹3,400",
   "₹2,800",
   "₹3,000",
   "₹3,200"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shares are in the ratio of rates 1/10 : 1/15 = 15 : 10, so Asha gets 15/25 × ₹5,000 = ₹3,000. Shortcut: wage ratio is the reverse ratio of alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "Ravi alone can do a work in 12 days and Sana alone in 18 days. They work together till the work is finished and receive ₹6,000 in all. What is Ravi's share?",
  "options": [
   "₹4,000",
   "₹3,600",
   "₹3,800",
   "₹3,400"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shares are in the ratio of rates 1/12 : 1/18 = 18 : 12, so Ravi gets 18/30 × ₹6,000 = ₹3,600. Shortcut: wage ratio is the reverse ratio of alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "Kiran alone can do a work in 8 days and Meera alone in 24 days. They work together till the work is finished and receive ₹4,800 in all. What is Kiran's share?",
  "options": [
   "₹3,600",
   "₹4,000",
   "₹3,400",
   "₹3,800"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shares are in the ratio of rates 1/8 : 1/24 = 24 : 8, so Kiran gets 24/32 × ₹4,800 = ₹3,600. Shortcut: wage ratio is the reverse ratio of alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "Arun alone can do a work in 20 days and Divya alone in 30 days. They work together till the work is finished and receive ₹7,500 in all. What is Arun's share?",
  "options": [
   "₹4,700",
   "₹4,900",
   "₹4,500",
   "₹4,300"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shares are in the ratio of rates 1/20 : 1/30 = 30 : 20, so Arun gets 30/50 × ₹7,500 = ₹4,500. Shortcut: wage ratio is the reverse ratio of alone-days.",
  "topic": "Time & Work"
 },
 {
  "question": "15 men working 8 hours a day finish a work in 12 days. How many men working 6 hours a day are needed to finish the same work in 10 days?",
  "options": [
   "26 men",
   "24 men",
   "28 men",
   "22 men"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Total work = 15 × 8 × 12 = 1440 man-hours. Men needed = 1440/(6 × 10) = 24. Shortcut: men × hours × days is constant.",
  "topic": "Time & Work"
 },
 {
  "question": "20 men working 6 hours a day finish a work in 16 days. How many men working 8 hours a day are needed to finish the same work in 10 days?",
  "options": [
   "22 men",
   "26 men",
   "24 men",
   "28 men"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Total work = 20 × 6 × 16 = 1920 man-hours. Men needed = 1920/(8 × 10) = 24. Shortcut: men × hours × days is constant.",
  "topic": "Time & Work"
 },
 {
  "question": "12 men working 9 hours a day finish a work in 20 days. How many men working 6 hours a day are needed to finish the same work in 18 days?",
  "options": [
   "22 men",
   "24 men",
   "18 men",
   "20 men"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Total work = 12 × 9 × 20 = 2160 man-hours. Men needed = 2160/(6 × 18) = 20. Shortcut: men × hours × days is constant.",
  "topic": "Time & Work"
 },
 {
  "question": "18 men working 10 hours a day finish a work in 12 days. How many men working 9 hours a day are needed to finish the same work in 8 days?",
  "options": [
   "30 men",
   "32 men",
   "34 men",
   "28 men"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Total work = 18 × 10 × 12 = 2160 man-hours. Men needed = 2160/(9 × 8) = 30. Shortcut: men × hours × days is constant.",
  "topic": "Time & Work"
 },
 {
  "question": "Manoj is 25% more efficient than Reena. If Reena alone takes 20 days to complete a work, how many days will Manoj alone take?",
  "options": [
   "16 days",
   "18 days",
   "14 days",
   "20 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Manoj's efficiency is 125% of Reena's, so Manoj's time = 20 × 100/125 = 16 days. Shortcut: time scales by 100/(100 + p) when efficiency rises by p%.",
  "topic": "Time & Work"
 },
 {
  "question": "Suresh is 50% more efficient than Latha. If Latha alone takes 18 days to complete a work, how many days will Suresh alone take?",
  "options": [
   "12 days",
   "16 days",
   "14 days",
   "10 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Suresh's efficiency is 150% of Latha's, so Suresh's time = 18 × 100/150 = 12 days. Shortcut: time scales by 100/(100 + p) when efficiency rises by p%.",
  "topic": "Time & Work"
 },
 {
  "question": "Imran is 20% more efficient than Geeta. If Geeta alone takes 24 days to complete a work, how many days will Imran alone take?",
  "options": [
   "18 days",
   "22 days",
   "20 days",
   "24 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Imran's efficiency is 120% of Geeta's, so Imran's time = 24 × 100/120 = 20 days. Shortcut: time scales by 100/(100 + p) when efficiency rises by p%.",
  "topic": "Time & Work"
 },
 {
  "question": "Asha is 60% more efficient than Biren. If Biren alone takes 32 days to complete a work, how many days will Asha alone take?",
  "options": [
   "20 days",
   "22 days",
   "18 days",
   "24 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Asha's efficiency is 160% of Biren's, so Asha's time = 32 × 100/160 = 20 days. Shortcut: time scales by 100/(100 + p) when efficiency rises by p%.",
  "topic": "Time & Work"
 },
 {
  "question": "Arun can do a work in 15 days and Divya in 10 days. Arun starts alone and works for 5 days, then Divya joins Arun. In how many days in all will the work be completed?",
  "options": [
   "8 days",
   "11 days",
   "9 days",
   "10 days"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Arun completes 5/15 = 1/3 alone, leaving 2/3. Together at rate 1/15 + 1/10 this takes 4 days, so total = 5 + 4 = 9 days. Shortcut: split the timeline at the day Divya joins.",
  "topic": "Time & Work"
 },
 {
  "question": "Nikhil can do a work in 12 days and Priya in 6 days. Nikhil starts alone and works for 3 days, then Priya joins Nikhil. In how many days in all will the work be completed?",
  "options": [
   "6 days",
   "7 days",
   "8 days",
   "5 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Nikhil completes 3/12 = 1/4 alone, leaving 3/4. Together at rate 1/12 + 1/6 this takes 3 days, so total = 3 + 3 = 6 days. Shortcut: split the timeline at the day Priya joins.",
  "topic": "Time & Work"
 },
 {
  "question": "Vijay can do a work in 20 days and Anita in 30 days. Vijay starts alone and works for 10 days, then Anita joins Vijay. In how many days in all will the work be completed?",
  "options": [
   "16 days",
   "15 days",
   "18 days",
   "17 days"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Vijay completes 10/20 = 1/2 alone, leaving 1/2. Together at rate 1/20 + 1/30 this takes 6 days, so total = 10 + 6 = 16 days. Shortcut: split the timeline at the day Anita joins.",
  "topic": "Time & Work"
 },
 {
  "question": "Rohan can do a work in 18 days and Kavita in 9 days. Rohan starts alone and works for 6 days, then Kavita joins Rohan. In how many days in all will the work be completed?",
  "options": [
   "12 days",
   "10 days",
   "9 days",
   "11 days"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Rohan completes 6/18 = 1/3 alone, leaving 2/3. Together at rate 1/18 + 1/9 this takes 4 days, so total = 6 + 4 = 10 days. Shortcut: split the timeline at the day Kavita joins.",
  "topic": "Time & Work"
 },
 {
  "question": "A, B and C can complete a work alone in 6, 12 and 18 days respectively. They work on alternate days in the order A, B, C, A, B, C, … In how many days will the work be finished?",
  "options": [
   "8 1/2 days",
   "10 1/2 days",
   "9 1/2 days",
   "9 9/11 days"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Each 3-day cycle completes 1/6 + 1/12 + 1/18 = 11/36 of the work. After the last full cycle, the remaining work is checked day by day in the A-B-C order, giving 9 1/2 days in total. Shortcut: cycles first, then never assume the last day is a full day.",
  "topic": "Time & Work"
 },
 {
  "question": "A, B and C can complete a work alone in 9, 18 and 36 days respectively. They work on alternate days in the order A, B, C, A, B, C, … In how many days will the work be finished?",
  "options": [
   "16 1/4 days",
   "15 1/4 days",
   "15 3/7 days",
   "14 1/4 days"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Each 3-day cycle completes 1/9 + 1/18 + 1/36 = 7/36 of the work. After the last full cycle, the remaining work is checked day by day in the A-B-C order, giving 15 1/4 days in total. Shortcut: cycles first, then never assume the last day is a full day.",
  "topic": "Time & Work"
 },
 {
  "question": "A, B and C can complete a work alone in 10, 15 and 30 days respectively. They work on alternate days in the order A, B, C, A, B, C, … In how many days will the work be finished?",
  "options": [
   "18 days",
   "14 days",
   "16 days",
   "15 days"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Each 3-day cycle completes 1/10 + 1/15 + 1/30 = 1/5 of the work. After the last full cycle, the remaining work is checked day by day in the A-B-C order, giving 15 days in total. Shortcut: cycles first, then never assume the last day is a full day.",
  "topic": "Time & Work"
 },
 {
  "question": "A and B together can do a work in 6 days, B and C together in 10 days, and C and A together in 7 1/2 days. In how many days will A, B and C finish the work working together?",
  "options": [
   "6 days",
   "7 days",
   "4 days",
   "5 days"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Adding the three pair-rates: 2(A + B + C) rate = 1/6 + 1/10 + 1/7 1/2 = 2/5, hence the combined rate of A, B and C is 1/5 per day, so together they need 5 days. Shortcut: add all pair-rates and halve.",
  "topic": "Time & Work"
 },
 {
  "question": "A and B together can do a work in 7 1/5 days, B and C together in 12 days, and C and A together in 9 days. In how many days will A, B and C finish the work working together?",
  "options": [
   "7 days",
   "6 days",
   "8 days",
   "5 days"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Adding the three pair-rates: 2(A + B + C) rate = 1/7 1/5 + 1/12 + 1/9 = 1/3, hence the combined rate of A, B and C is 1/6 per day, so together they need 6 days. Shortcut: add all pair-rates and halve.",
  "topic": "Time & Work"
 },
 {
  "question": "A and B together can do a work in 12 days, B and C together in 20 days, and C and A together in 15 days. In how many days can A alone finish the work?",
  "options": [
   "21 days",
   "19 days",
   "20 days",
   "22 days"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Adding the three pair-rates: 2(A + B + C) rate = 1/12 + 1/20 + 1/15 = 1/5, hence the combined rate of A, B and C is 1/10 per day, so A's rate = 1/10 − 1/20 = 1/20 and A alone needs 20 days. Shortcut: add all pair-rates and halve.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipe P can fill a tank in 6 hours and pipe Q can empty it in 9 hours. Starting with an empty tank, P and Q are opened on alternate hours, P first, each for one hour at a time. In how many hours will the tank be filled?",
  "options": [
   "33 hours",
   "35 hours",
   "31 hours",
   "29 hours"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Each 2-hour P-then-Q cycle adds 1/6 − 1/9 = 1/18 to the tank. The tank actually fills during a P-hour before Q can drain it again; tracking the level cycle by cycle gives 31 hours. Shortcut: stop the cycles as soon as one P-hour can finish the tank — do not run the final drain.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipe P can fill a tank in 8 hours and pipe Q can empty it in 12 hours. Starting with an empty tank, P and Q are opened on alternate hours, P first, each for one hour at a time. In how many hours will the tank be filled?",
  "options": [
   "41 hours",
   "45 hours",
   "47 hours",
   "43 hours"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Each 2-hour P-then-Q cycle adds 1/8 − 1/12 = 1/24 to the tank. The tank actually fills during a P-hour before Q can drain it again; tracking the level cycle by cycle gives 43 hours. Shortcut: stop the cycles as soon as one P-hour can finish the tank — do not run the final drain.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipe P can fill a tank in 10 hours and pipe Q can empty it in 15 hours. Starting with an empty tank, P and Q are opened on alternate hours, P first, each for one hour at a time. In how many hours will the tank be filled?",
  "options": [
   "53 hours",
   "55 hours",
   "59 hours",
   "57 hours"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Each 2-hour P-then-Q cycle adds 1/10 − 1/15 = 1/30 to the tank. The tank actually fills during a P-hour before Q can drain it again; tracking the level cycle by cycle gives 55 hours. Shortcut: stop the cycles as soon as one P-hour can finish the tank — do not run the final drain.",
  "topic": "Time & Work"
 },
 {
  "question": "6 men or 9 women or 18 children can complete a work in 12 days. In how many days will 3 men, 6 women and 6 children together complete the same work?",
  "options": [
   "9 days",
   "10 days",
   "7 days",
   "8 days"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Convert to men: 6 women = 4 men and 6 children = 2 men, so the crew = 9 men. Time = (6 × 12)/9 = 8 days. Shortcut: one common unit for the whole crew before using men × days.",
  "topic": "Time & Work"
 },
 {
  "question": "8 men or 12 women or 24 children can complete a work in 15 days. In how many days will 4 men, 6 women and 12 children together complete the same work?",
  "options": [
   "12 days",
   "10 days",
   "9 days",
   "11 days"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Convert to men: 6 women = 4 men and 12 children = 4 men, so the crew = 12 men. Time = (8 × 15)/12 = 10 days. Shortcut: one common unit for the whole crew before using men × days.",
  "topic": "Time & Work"
 },
 {
  "question": "10 men or 15 women or 30 children can complete a work in 16 days. In how many days will 10 men, 9 women and 12 children together complete the same work?",
  "options": [
   "7 days",
   "9 days",
   "8 days",
   "10 days"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Convert to men: 9 women = 6 men and 12 children = 4 men, so the crew = 20 men. Time = (10 × 16)/20 = 8 days. Shortcut: one common unit for the whole crew before using men × days.",
  "topic": "Time & Work"
 },
 {
  "question": "The efficiencies of A and B are in the ratio 3 : 2, and those of B and C are in the ratio 4 : 3. A, B and C together finish a work in 6 days. In how many days can C alone finish it?",
  "options": [
   "30 days",
   "24 days",
   "28 days",
   "26 days"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Chaining the ratios, A : B : C = 12 : 8 : 6 (total 26 parts). C does 6/26 of the combined work, so C alone needs 6 × 26/6 = 26 days. Shortcut: make B's parts equal in both ratios before combining.",
  "topic": "Time & Work"
 },
 {
  "question": "The efficiencies of A and B are in the ratio 2 : 1, and those of B and C are in the ratio 3 : 2. A, B and C together finish a work in 6 days. In how many days can C alone finish it?",
  "options": [
   "31 days",
   "35 days",
   "33 days",
   "37 days"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Chaining the ratios, A : B : C = 6 : 3 : 2 (total 11 parts). C does 2/11 of the combined work, so C alone needs 6 × 11/2 = 33 days. Shortcut: make B's parts equal in both ratios before combining.",
  "topic": "Time & Work"
 },
 {
  "question": "The efficiencies of A and B are in the ratio 4 : 3, and those of B and C are in the ratio 2 : 1. A, B and C together finish a work in 6 days. In how many days can C alone finish it?",
  "options": [
   "34 days",
   "38 days",
   "32 days",
   "36 days"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Chaining the ratios, A : B : C = 8 : 6 : 3 (total 17 parts). C does 3/17 of the combined work, so C alone needs 6 × 17/3 = 34 days. Shortcut: make B's parts equal in both ratios before combining.",
  "topic": "Time & Work"
 },
 {
  "question": "A can do a work in 10 days, B in 15 days and C in 30 days. A and B work together for 3 days, then A leaves and C joins B. In how many more days will B and C finish the remaining work?",
  "options": [
   "5 days",
   "7 days",
   "6 days",
   "4 days"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "A and B complete 3 × (1/10 + 1/15) = 1/2 in 3 days, leaving 1/2. B and C together work at rate 1/15 + 1/30 = 1/10 per day, needing 5 more days. Shortcut: recompute the team rate at every change of team.",
  "topic": "Time & Work"
 },
 {
  "question": "A can do a work in 20 days, B in 30 days and C in 60 days. A and B work together for 6 days, then A leaves and C joins B. In how many more days will B and C finish the remaining work?",
  "options": [
   "11 days",
   "9 days",
   "10 days",
   "12 days"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "A and B complete 6 × (1/20 + 1/30) = 1/2 in 6 days, leaving 1/2. B and C together work at rate 1/30 + 1/60 = 1/20 per day, needing 10 more days. Shortcut: recompute the team rate at every change of team.",
  "topic": "Time & Work"
 },
 {
  "question": "A can do a work in 8 days, B in 24 days and C in 12 days. A and B work together for 3 days, then A leaves and C joins B. In how many more days will B and C finish the remaining work?",
  "options": [
   "3 days",
   "4 days",
   "5 days",
   "6 days"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "A and B complete 3 × (1/8 + 1/24) = 1/2 in 3 days, leaving 1/2. B and C together work at rate 1/24 + 1/12 = 1/8 per day, needing 4 more days. Shortcut: recompute the team rate at every change of team.",
  "topic": "Time & Work"
 },
 {
  "question": "A, B and C can do a work alone in 12, 18 and 36 days respectively. A and B start together; after 4 days C also joins them and all three finish the work. If the total payment is ₹5,400, what is C's share?",
  "options": [
   "₹400",
   "₹300",
   "₹500",
   "₹600"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "A and B do 5/9 of the work in 4 days; the remaining 4/9 takes all three 2 2/3 days. C's contribution = 2 2/3 × 1/36 = 2/27 of the work, so C gets 2/27 × ₹5,400 = ₹400. Shortcut: pay each person for the fraction of work actually done, not for days present.",
  "topic": "Time & Work"
 },
 {
  "question": "A, B and C can do a work alone in 10, 15 and 30 days respectively. A and B start together; after 3 days C also joins them and all three finish the work. If the total payment is ₹6,000, what is C's share?",
  "options": [
   "₹700",
   "₹400",
   "₹600",
   "₹500"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "A and B do 1/2 of the work in 3 days; the remaining 1/2 takes all three 2 1/2 days. C's contribution = 2 1/2 × 1/30 = 1/12 of the work, so C gets 1/12 × ₹6,000 = ₹500. Shortcut: pay each person for the fraction of work actually done, not for days present.",
  "topic": "Time & Work"
 },
 {
  "question": "A, B and C can do a work alone in 8, 24 and 12 days respectively. A and B start together; after 3 days C also joins them and all three finish the work. If the total payment is ₹4,800, what is C's share?",
  "options": [
   "₹800",
   "₹700",
   "₹900",
   "₹1,000"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "A and B do 1/2 of the work in 3 days; the remaining 1/2 takes all three 2 days. C's contribution = 2 × 1/12 = 1/6 of the work, so C gets 1/6 × ₹4,800 = ₹800. Shortcut: pay each person for the fraction of work actually done, not for days present.",
  "topic": "Time & Work"
 },
 {
  "question": "A fort has food enough for 60 men for 30 days. After 10 days, 20 more men join the fort. For how many more days will the remaining food last?",
  "options": [
   "17 days",
   "19 days",
   "15 days",
   "13 days"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "After 10 days the food left is 60 × 20 = 1200 man-days. With 80 men it lasts 1200/80 = 15 more days. Shortcut: convert leftover food into man-days, then divide by the new strength.",
  "topic": "Time & Work"
 },
 {
  "question": "A fort has food enough for 50 men for 40 days. After 10 days, 25 more men join the fort. For how many more days will the remaining food last?",
  "options": [
   "22 days",
   "20 days",
   "24 days",
   "18 days"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "After 10 days the food left is 50 × 30 = 1500 man-days. With 75 men it lasts 1500/75 = 20 more days. Shortcut: convert leftover food into man-days, then divide by the new strength.",
  "topic": "Time & Work"
 },
 {
  "question": "A fort has food enough for 80 men for 25 days. After 5 days, 20 more men join the fort. For how many more days will the remaining food last?",
  "options": [
   "16 days",
   "20 days",
   "18 days",
   "14 days"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "After 5 days the food left is 80 × 20 = 1600 man-days. With 100 men it lasts 1600/100 = 16 more days. Shortcut: convert leftover food into man-days, then divide by the new strength.",
  "topic": "Time & Work"
 },
 {
  "question": "A takes 5 days more than B to complete a work. Working together, A and B finish the work in 6 days. In how many days can B alone complete the work?",
  "options": [
   "14 days",
   "12 days",
   "8 days",
   "10 days"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Let B alone take x days; then A takes x + 5 days and together-time = x(x + 5)/(2x + 5) = 6. Solving gives x = 10 (the negative root is rejected), so B alone needs 10 days. Shortcut: try factor pairs of the together-time formula — alone-times straddling 6 days with difference 5 give 10 and 15.",
  "topic": "Time & Work"
 },
 {
  "question": "A takes 8 days more than B to complete a work. Working together, A and B finish the work in 7 1/2 days. In how many days can B alone complete the work?",
  "options": [
   "14 days",
   "12 days",
   "10 days",
   "16 days"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Let B alone take x days; then A takes x + 8 days and together-time = x(x + 8)/(2x + 8) = 7 1/2. Solving gives x = 12 (the negative root is rejected), so B alone needs 12 days. Shortcut: try factor pairs of the together-time formula — alone-times straddling 7 1/2 days with difference 8 give 12 and 20.",
  "topic": "Time & Work"
 },
 {
  "question": "A takes 15 days more than B to complete a work. Working together, A and B finish the work in 10 days. In how many days can B alone complete the work?",
  "options": [
   "19 days",
   "13 days",
   "17 days",
   "15 days"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Let B alone take x days; then A takes x + 15 days and together-time = x(x + 15)/(2x + 15) = 10. Solving gives x = 15 (the negative root is rejected), so B alone needs 15 days. Shortcut: try factor pairs of the together-time formula — alone-times straddling 10 days with difference 15 give 15 and 30.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipes A, B and C can fill a tank alone in 12, 18 and 36 hours respectively. A is opened first; after 1 hour B is also opened, and after one more hour C is also opened. All three then run together. In how many hours in all will the tank be filled?",
  "options": [
   "7 2/3 hours",
   "6 2/3 hours",
   "5 2/3 hours",
   "8 2/3 hours"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Hour 1 (A alone) fills 1/12; hour 2 (A + B) fills 1/12 + 1/18; together 2/9 is filled in 2 hours. The remaining 7/9 at the combined rate 1/12 + 1/18 + 1/36 = 1/6 per hour takes 4 2/3 hours, so total time = 6 2/3 hours. Shortcut: account for each phase separately — the rate changes every hour.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipes A, B and C can fill a tank alone in 10, 15 and 30 hours respectively. A is opened first; after 1 hour B is also opened, and after one more hour C is also opened. All three then run together. In how many hours in all will the tank be filled?",
  "options": [
   "6 2/3 hours",
   "7 2/3 hours",
   "5 2/3 hours",
   "4 2/3 hours"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Hour 1 (A alone) fills 1/10; hour 2 (A + B) fills 1/10 + 1/15; together 4/15 is filled in 2 hours. The remaining 11/15 at the combined rate 1/10 + 1/15 + 1/30 = 1/5 per hour takes 3 2/3 hours, so total time = 5 2/3 hours. Shortcut: account for each phase separately — the rate changes every hour.",
  "topic": "Time & Work"
 },
 {
  "question": "Pipes A, B and C can fill a tank alone in 8, 12 and 24 hours respectively. A is opened first; after 1 hour B is also opened, and after one more hour C is also opened. All three then run together. In how many hours in all will the tank be filled?",
  "options": [
   "6 2/3 hours",
   "5 2/3 hours",
   "4 2/3 hours",
   "3 2/3 hours"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Hour 1 (A alone) fills 1/8; hour 2 (A + B) fills 1/8 + 1/12; together 1/3 is filled in 2 hours. The remaining 2/3 at the combined rate 1/8 + 1/12 + 1/24 = 1/4 per hour takes 2 2/3 hours, so total time = 4 2/3 hours. Shortcut: account for each phase separately — the rate changes every hour.",
  "topic": "Time & Work"
 }
],
 "average": [
 {
  "question": "What is the average of 12, 16, 20, 24, 28?",
  "options": [
   "20",
   "18",
   "22",
   "24"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: the numbers are in AP, so the average is the middle term, 20.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "What is the average of 18, 22, 26, 30, 34?",
  "options": [
   "24",
   "26",
   "28",
   "30"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: the numbers are in AP, so the average is the middle term, 26.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "What is the average of 24, 28, 32, 36, 40?",
  "options": [
   "30",
   "34",
   "32",
   "36"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: the numbers are in AP, so the average is the middle term, 32.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "What is the average of 30, 34, 38, 42, 46?",
  "options": [
   "36",
   "40",
   "42",
   "38"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: the numbers are in AP, so the average is the middle term, 38.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "What is the average of 36, 40, 44, 48, 52?",
  "options": [
   "44",
   "42",
   "46",
   "48"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: the numbers are in AP, so the average is the middle term, 44.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A student scored 54, 58, 64, 68, 66 marks in five subjects. What is the average mark per subject?",
  "options": [
   "60",
   "62",
   "64",
   "66"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: total = 310; average = 310/5 = 62.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A student scored 60, 64, 70, 74, 72 marks in five subjects. What is the average mark per subject?",
  "options": [
   "66",
   "70",
   "68",
   "72"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: total = 340; average = 340/5 = 68.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A student scored 66, 70, 76, 80, 78 marks in five subjects. What is the average mark per subject?",
  "options": [
   "72",
   "76",
   "78",
   "74"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: total = 370; average = 370/5 = 74.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A student scored 72, 76, 82, 86, 84 marks in five subjects. What is the average mark per subject?",
  "options": [
   "80",
   "78",
   "82",
   "84"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: total = 400; average = 400/5 = 80.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A student scored 78, 82, 88, 92, 90 marks in five subjects. What is the average mark per subject?",
  "options": [
   "84",
   "86",
   "88",
   "90"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: total = 430; average = 430/5 = 86.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 4 persons is 20 years. A fifth person aged 30 years joins them. What is the new average age (in years)?",
  "options": [
   "20",
   "21",
   "22",
   "24"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: new total = 4x20 + 30 = 110; divide by 5 to get 22.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 4 persons is 24 years. A fifth person aged 34 years joins them. What is the new average age (in years)?",
  "options": [
   "24",
   "25",
   "28",
   "26"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: new total = 4x24 + 34 = 130; divide by 5 to get 26.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 4 persons is 28 years. A fifth person aged 38 years joins them. What is the new average age (in years)?",
  "options": [
   "30",
   "28",
   "29",
   "32"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: new total = 4x28 + 38 = 150; divide by 5 to get 30.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 4 persons is 32 years. A fifth person aged 42 years joins them. What is the new average age (in years)?",
  "options": [
   "32",
   "34",
   "33",
   "36"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: new total = 4x32 + 42 = 170; divide by 5 to get 34.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 4 persons is 36 years. A fifth person aged 46 years joins them. What is the new average age (in years)?",
  "options": [
   "36",
   "37",
   "38",
   "40"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: new total = 4x36 + 46 = 190; divide by 5 to get 38.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 10 numbers was calculated as 42. Later it was found that one number, 65, had been wrongly taken as 56. What is the correct average?",
  "options": [
   "41.1",
   "42.45",
   "43.8",
   "42.9"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: correction per number = (65 - 56)/10 = 0.9, so correct average = 42 + 0.9 = 42.9.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 10 numbers was calculated as 48. Later it was found that one number, 65, had been wrongly taken as 56. What is the correct average?",
  "options": [
   "48.9",
   "47.1",
   "48.45",
   "49.8"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: correction per number = (65 - 56)/10 = 0.9, so correct average = 48 + 0.9 = 48.9.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 10 numbers was calculated as 54. Later it was found that one number, 65, had been wrongly taken as 56. What is the correct average?",
  "options": [
   "53.1",
   "54.9",
   "54.45",
   "55.8"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: correction per number = (65 - 56)/10 = 0.9, so correct average = 54 + 0.9 = 54.9.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 10 numbers was calculated as 60. Later it was found that one number, 65, had been wrongly taken as 56. What is the correct average?",
  "options": [
   "59.1",
   "60.45",
   "60.9",
   "61.8"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: correction per number = (65 - 56)/10 = 0.9, so correct average = 60 + 0.9 = 60.9.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 10 numbers was calculated as 66. Later it was found that one number, 65, had been wrongly taken as 56. What is the correct average?",
  "options": [
   "65.1",
   "66.45",
   "67.8",
   "66.9"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: correction per number = (65 - 56)/10 = 0.9, so correct average = 66 + 0.9 = 66.9.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class has two sections with 10 and 15 students whose average marks are 60 and 80 respectively. What is the average mark of the whole class?",
  "options": [
   "72",
   "70",
   "74",
   "73"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: weighted average = (10x60 + 15x80)/(10+15) = 72; do not simply average 60 and 80.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class has two sections with 20 and 20 students whose average marks are 50 and 70 respectively. What is the average mark of the whole class?",
  "options": [
   "58",
   "60",
   "62",
   "61"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: weighted average = (20x50 + 20x70)/(20+20) = 60; do not simply average 50 and 70.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class has two sections with 15 and 10 students whose average marks are 72 and 52 respectively. What is the average mark of the whole class?",
  "options": [
   "62",
   "66",
   "64",
   "65"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: weighted average = (15x72 + 10x52)/(15+10) = 64; do not simply average 72 and 52.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class has two sections with 12 and 18 students whose average marks are 65 and 85 respectively. What is the average mark of the whole class?",
  "options": [
   "75",
   "79",
   "78",
   "77"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: weighted average = (12x65 + 18x85)/(12+18) = 77; do not simply average 65 and 85.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class has two sections with 25 and 15 students whose average marks are 48 and 68 respectively. What is the average mark of the whole class?",
  "options": [
   "55.5",
   "58",
   "53.5",
   "57.5"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: weighted average = (25x48 + 15x68)/(25+15) = 55.5; do not simply average 48 and 68.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "Two varieties of rice costing Rs. 30 per kg and Rs. 50 per kg are mixed in the ratio 3 : 2. What is the cost price of 1 kg of the mixture (in Rs.)?",
  "options": [
   "40",
   "38",
   "36",
   "39"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: mixture price = (3x30 + 2x50)/(3+2) = Rs. 38.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "Two varieties of rice costing Rs. 40 per kg and Rs. 60 per kg are mixed in the ratio 1 : 1. What is the cost price of 1 kg of the mixture (in Rs.)?",
  "options": [
   "48",
   "52",
   "50",
   "51"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: mixture price = (1x40 + 1x60)/(1+1) = Rs. 50.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "Two varieties of rice costing Rs. 28 per kg and Rs. 44 per kg are mixed in the ratio 3 : 1. What is the cost price of 1 kg of the mixture (in Rs.)?",
  "options": [
   "36",
   "30",
   "34",
   "32"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: mixture price = (3x28 + 1x44)/(3+1) = Rs. 32.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "Two varieties of rice costing Rs. 36 per kg and Rs. 54 per kg are mixed in the ratio 2 : 1. What is the cost price of 1 kg of the mixture (in Rs.)?",
  "options": [
   "42",
   "45",
   "40",
   "44"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: mixture price = (2x36 + 1x54)/(2+1) = Rs. 42.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "Two varieties of rice costing Rs. 45 per kg and Rs. 65 per kg are mixed in the ratio 3 : 2. What is the cost price of 1 kg of the mixture (in Rs.)?",
  "options": [
   "55",
   "53",
   "51",
   "54"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: mixture price = (3x45 + 2x65)/(3+2) = Rs. 53.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 8 persons increases by 2 years when one of them, aged 35 years, is replaced by a new person. What is the age (in years) of the new person?",
  "options": [
   "37",
   "43",
   "51",
   "59"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: total age rises by 8x2 = 16 years, so the new person's age = 35 + 16 = 51 years.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 8 persons increases by 1 year when one of them, aged 40 years, is replaced by a new person. What is the age (in years) of the new person?",
  "options": [
   "41",
   "40",
   "56",
   "48"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: total age rises by 8x1 = 8 years, so the new person's age = 40 + 8 = 48 years.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 8 persons increases by 3 years when one of them, aged 45 years, is replaced by a new person. What is the age (in years) of the new person?",
  "options": [
   "69",
   "48",
   "61",
   "77"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: total age rises by 8x3 = 24 years, so the new person's age = 45 + 24 = 69 years.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 8 persons increases by 2 years when one of them, aged 50 years, is replaced by a new person. What is the age (in years) of the new person?",
  "options": [
   "52",
   "66",
   "58",
   "74"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: total age rises by 8x2 = 16 years, so the new person's age = 50 + 16 = 66 years.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average age of 8 persons increases by 1 year when one of them, aged 55 years, is replaced by a new person. What is the age (in years) of the new person?",
  "options": [
   "56",
   "55",
   "63",
   "71"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: total age rises by 8x1 = 8 years, so the new person's age = 55 + 8 = 63 years.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A batsman's average score in 12 innings is 40 runs. How many runs must he score in the next innings to raise his average by 2 runs?",
  "options": [
   "42",
   "64",
   "68",
   "66"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: he must cover the old average 40 plus 2 extra for all 13 innings: 40 + 2x13 = 66 runs.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A batsman's average score in 12 innings is 45 runs. How many runs must he score in the next innings to raise his average by 2 runs?",
  "options": [
   "71",
   "47",
   "69",
   "73"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: he must cover the old average 45 plus 2 extra for all 13 innings: 45 + 2x13 = 71 runs.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A batsman's average score in 12 innings is 50 runs. How many runs must he score in the next innings to raise his average by 2 runs?",
  "options": [
   "52",
   "76",
   "74",
   "78"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: he must cover the old average 50 plus 2 extra for all 13 innings: 50 + 2x13 = 76 runs.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A batsman's average score in 12 innings is 55 runs. How many runs must he score in the next innings to raise his average by 2 runs?",
  "options": [
   "57",
   "79",
   "81",
   "83"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: he must cover the old average 55 plus 2 extra for all 13 innings: 55 + 2x13 = 81 runs.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A batsman's average score in 12 innings is 60 runs. How many runs must he score in the next innings to raise his average by 2 runs?",
  "options": [
   "62",
   "84",
   "88",
   "86"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: he must cover the old average 60 plus 2 extra for all 13 innings: 60 + 2x13 = 86 runs.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 20 numbers was found to be 56. It was later noticed that 80 was wrongly recorded as 40 and 50 was wrongly recorded as 70. What is the correct average?",
  "options": [
   "57",
   "56",
   "55",
   "58"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: net correction to the total = (80-40) + (50-70) = 20; per number 20/20 = 1, so correct average = 57.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 25 numbers was found to be 62. It was later noticed that 110 was wrongly recorded as 40 and 50 was wrongly recorded as 70. What is the correct average?",
  "options": [
   "62",
   "64",
   "60",
   "66"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: net correction to the total = (110-40) + (50-70) = 50; per number 50/25 = 2, so correct average = 64.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 20 numbers was found to be 48. It was later noticed that 40 was wrongly recorded as 40 and 50 was wrongly recorded as 70. What is the correct average?",
  "options": [
   "48",
   "49",
   "47",
   "46"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: net correction to the total = (40-40) + (50-70) = -20; per number -20/20 = -1, so correct average = 47.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 25 numbers was found to be 54. It was later noticed that 85 was wrongly recorded as 40 and 50 was wrongly recorded as 70. What is the correct average?",
  "options": [
   "54",
   "53",
   "56",
   "55"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: net correction to the total = (85-40) + (50-70) = 25; per number 25/25 = 1, so correct average = 55.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "The average of 20 numbers was found to be 66. It was later noticed that 20 was wrongly recorded as 40 and 50 was wrongly recorded as 70. What is the correct average?",
  "options": [
   "64",
   "66",
   "68",
   "62"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: net correction to the total = (20-40) + (50-70) = -40; per number -40/20 = -2, so correct average = 64.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 40 litres of milk and 10 litres of water. How many litres of water must be added so that milk and water are in the ratio 2 : 1?",
  "options": [
   "20",
   "10",
   "5",
   "15"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: milk stays 40 L, so water must become 40x1/2 = 20 L; add 20 - 10 = 10 L.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 45 litres of milk and 15 litres of water. How many litres of water must be added so that milk and water are in the ratio 3 : 2?",
  "options": [
   "30",
   "7.5",
   "15",
   "20"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: milk stays 45 L, so water must become 45x2/3 = 30 L; add 30 - 15 = 15 L.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 60 litres of milk and 20 litres of water. How many litres of water must be added so that milk and water are in the ratio 5 : 3?",
  "options": [
   "36",
   "8",
   "21",
   "16"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: milk stays 60 L, so water must become 60x3/5 = 36 L; add 36 - 20 = 16 L.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 36 litres of milk and 18 litres of water. How many litres of water must be added so that milk and water are in the ratio 4 : 3?",
  "options": [
   "9",
   "27",
   "4.5",
   "14"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: milk stays 36 L, so water must become 36x3/4 = 27 L; add 27 - 18 = 9 L.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 50 litres of milk and 20 litres of water. How many litres of water must be added so that milk and water are in the ratio 5 : 4?",
  "options": [
   "40",
   "20",
   "10",
   "25"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: milk stays 50 L, so water must become 50x4/5 = 40 L; add 40 - 20 = 20 L.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "In what ratio must sugar costing Rs. 30 per kg be mixed with sugar costing Rs. 50 per kg so that the mixture costs Rs. 42 per kg?",
  "options": [
   "3 : 2",
   "1 : 1",
   "2 : 3",
   "1 : 2"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, cheaper : dearer = (50-42) : (42-30) = 2 : 3.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "In what ratio must sugar costing Rs. 28 per kg be mixed with sugar costing Rs. 46 per kg so that the mixture costs Rs. 34 per kg?",
  "options": [
   "1 : 2",
   "3 : 1",
   "1 : 1",
   "2 : 1"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, cheaper : dearer = (46-34) : (34-28) = 2 : 1.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "In what ratio must sugar costing Rs. 36 per kg be mixed with sugar costing Rs. 60 per kg so that the mixture costs Rs. 45 per kg?",
  "options": [
   "5 : 3",
   "3 : 5",
   "2 : 1",
   "5 : 4"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, cheaper : dearer = (60-45) : (45-36) = 5 : 3.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "In what ratio must sugar costing Rs. 45 per kg be mixed with sugar costing Rs. 72 per kg so that the mixture costs Rs. 54 per kg?",
  "options": [
   "1 : 2",
   "2 : 1",
   "3 : 1",
   "1 : 1"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, cheaper : dearer = (72-54) : (54-45) = 2 : 1.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "In what ratio must sugar costing Rs. 32 per kg be mixed with sugar costing Rs. 56 per kg so that the mixture costs Rs. 47 per kg?",
  "options": [
   "5 : 3",
   "4 : 5",
   "3 : 5",
   "1 : 2"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, cheaper : dearer = (56-47) : (47-32) = 3 : 5.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "10 kg of an alloy containing gold and silver in the ratio 3 : 2 is melted with 20 kg of another alloy containing gold and silver in the ratio 1 : 4. How many kg of gold does the resulting alloy contain?",
  "options": [
   "20",
   "15",
   "12",
   "10"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: gold = 10x3/5 + 20x1/5 = 10 kg.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "15 kg of an alloy containing gold and silver in the ratio 4 : 1 is melted with 10 kg of another alloy containing gold and silver in the ratio 2 : 3. How many kg of gold does the resulting alloy contain?",
  "options": [
   "16",
   "9",
   "12.5",
   "18"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: gold = 15x4/5 + 10x2/5 = 16 kg.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "16 kg of an alloy containing gold and silver in the ratio 5 : 3 is melted with 16 kg of another alloy containing gold and silver in the ratio 3 : 5. How many kg of gold does the resulting alloy contain?",
  "options": [
   "18",
   "16",
   "17",
   "19"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: gold = 16x5/8 + 16x3/8 = 16 kg.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "20 kg of an alloy containing gold and silver in the ratio 7 : 3 is melted with 10 kg of another alloy containing gold and silver in the ratio 3 : 7. How many kg of gold does the resulting alloy contain?",
  "options": [
   "13",
   "15",
   "17",
   "19"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: gold = 20x7/10 + 10x3/10 = 17 kg.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "25 kg of an alloy containing gold and silver in the ratio 2 : 3 is melted with 15 kg of another alloy containing gold and silver in the ratio 4 : 1. How many kg of gold does the resulting alloy contain?",
  "options": [
   "18",
   "20",
   "24",
   "22"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: gold = 25x2/5 + 15x4/5 = 22 kg.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's average monthly income is Rs. 40000. He spends 75% of it every month. What are his savings in one year (in Rs.)?",
  "options": [
   "120000",
   "10000",
   "108000",
   "132000"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: monthly saving = 25% of 40000 = Rs. 10000; annual saving = 12 x 10000 = Rs. 120000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's average monthly income is Rs. 50000. He spends 80% of it every month. What are his savings in one year (in Rs.)?",
  "options": [
   "10000",
   "120000",
   "108000",
   "132000"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: monthly saving = 20% of 50000 = Rs. 10000; annual saving = 12 x 10000 = Rs. 120000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's average monthly income is Rs. 60000. He spends 70% of it every month. What are his savings in one year (in Rs.)?",
  "options": [
   "18000",
   "204000",
   "216000",
   "228000"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: monthly saving = 30% of 60000 = Rs. 18000; annual saving = 12 x 18000 = Rs. 216000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's average monthly income is Rs. 45000. He spends 60% of it every month. What are his savings in one year (in Rs.)?",
  "options": [
   "18000",
   "204000",
   "228000",
   "216000"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: monthly saving = 40% of 45000 = Rs. 18000; annual saving = 12 x 18000 = Rs. 216000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's average monthly income is Rs. 55000. He spends 90% of it every month. What are his savings in one year (in Rs.)?",
  "options": [
   "66000",
   "5500",
   "54000",
   "78000"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: monthly saving = 10% of 55000 = Rs. 5500; annual saving = 12 x 5500 = Rs. 66000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class of 60 students is divided into sections A and B with average marks 70 and 50 respectively. If the average mark of the whole class is 62, how many students are in section A?",
  "options": [
   "24",
   "36",
   "30",
   "42"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, A : B = (62-50) : (70-62), so A = 60 x 12/20 = 36 students.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class of 50 students is divided into sections A and B with average marks 80 and 60 respectively. If the average mark of the whole class is 72, how many students are in section A?",
  "options": [
   "20",
   "24",
   "30",
   "36"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, A : B = (72-60) : (80-72), so A = 50 x 12/20 = 30 students.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class of 80 students is divided into sections A and B with average marks 65 and 45 respectively. If the average mark of the whole class is 55, how many students are in section A?",
  "options": [
   "34",
   "46",
   "41",
   "40"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, A : B = (55-45) : (65-55), so A = 80 x 10/20 = 40 students.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class of 90 students is divided into sections A and B with average marks 75 and 55 respectively. If the average mark of the whole class is 67, how many students are in section A?",
  "options": [
   "54",
   "36",
   "48",
   "60"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, A : B = (67-55) : (75-67), so A = 90 x 12/20 = 54 students.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A class of 70 students is divided into sections A and B with average marks 68 and 48 respectively. If the average mark of the whole class is 60, how many students are in section A?",
  "options": [
   "28",
   "42",
   "36",
   "48"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: by alligation, A : B = (60-48) : (68-60), so A = 70 x 12/20 = 42 students.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 64 litres of pure milk. 16 litres are taken out and replaced with water. This process is repeated 2 times in all. How many litres of milk remain in the vessel?",
  "options": [
   "48",
   "32",
   "36",
   "40"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 64 x (1 - 16/64)^2 = 36 litres; each replacement removes the same fraction, not the same amount.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 81 litres of pure milk. 27 litres are taken out and replaced with water. This process is repeated 2 times in all. How many litres of milk remain in the vessel?",
  "options": [
   "54",
   "27",
   "40",
   "36"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 81 x (1 - 27/81)^2 = 36 litres; each replacement removes the same fraction, not the same amount.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 100 litres of pure milk. 20 litres are taken out and replaced with water. This process is repeated 3 times in all. How many litres of milk remain in the vessel?",
  "options": [
   "51.2",
   "80",
   "40",
   "55.2"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 100 x (1 - 20/100)^3 = 51.2 litres; each replacement removes the same fraction, not the same amount.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 125 litres of pure milk. 25 litres are taken out and replaced with water. This process is repeated 2 times in all. How many litres of milk remain in the vessel?",
  "options": [
   "100",
   "80",
   "75",
   "84"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 125 x (1 - 25/125)^2 = 80 litres; each replacement removes the same fraction, not the same amount.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 80 litres of pure milk. 20 litres are taken out and replaced with water. This process is repeated 3 times in all. How many litres of milk remain in the vessel?",
  "options": [
   "60",
   "20",
   "33.75",
   "37.75"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 80 x (1 - 20/80)^3 = 33.75 litres; each replacement removes the same fraction, not the same amount.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "50 litres of a mixture containing milk and water in the ratio 3 : 2 is mixed with 25 litres of another mixture containing milk and water in the ratio 4 : 1. What is the ratio of milk to water in the final mixture?",
  "options": [
   "7 : 3",
   "3 : 2",
   "1 : 2",
   "2 : 1"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk = 50x3/5 + 25x4/5 = 50 L and water = 25 L, so milk : water = 2 : 1.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "40 litres of a mixture containing milk and water in the ratio 5 : 3 is mixed with 50 litres of another mixture containing milk and water in the ratio 3 : 2. What is the ratio of milk to water in the final mixture?",
  "options": [
   "11 : 7",
   "8 : 5",
   "5 : 3",
   "7 : 11"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk = 40x5/8 + 50x3/5 = 55 L and water = 35 L, so milk : water = 11 : 7.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "30 litres of a mixture containing milk and water in the ratio 7 : 3 is mixed with 50 litres of another mixture containing milk and water in the ratio 2 : 3. What is the ratio of milk to water in the final mixture?",
  "options": [
   "3 : 2",
   "41 : 39",
   "7 : 3",
   "39 : 41"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk = 30x7/10 + 50x2/5 = 41 L and water = 39 L, so milk : water = 41 : 39.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "70 litres of a mixture containing milk and water in the ratio 4 : 3 is mixed with 35 litres of another mixture containing milk and water in the ratio 5 : 2. What is the ratio of milk to water in the final mixture?",
  "options": [
   "9 : 5",
   "4 : 3",
   "13 : 8",
   "8 : 13"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk = 70x4/7 + 35x5/7 = 65 L and water = 40 L, so milk : water = 13 : 8.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "65 litres of a mixture containing milk and water in the ratio 8 : 5 is mixed with 70 litres of another mixture containing milk and water in the ratio 3 : 4. What is the ratio of milk to water in the final mixture?",
  "options": [
   "11 : 9",
   "8 : 5",
   "13 : 14",
   "14 : 13"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk = 65x8/13 + 70x3/7 = 70 L and water = 65 L, so milk : water = 14 : 13.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A trader mixes rice costing Rs. 30 per kg with rice costing Rs. 50 per kg and sells the mixture at Rs. 45.6 per kg, earning a profit of 20%. In what ratio did he mix the cheaper rice with the dearer rice?",
  "options": [
   "3 : 2",
   "2 : 3",
   "2 : 1",
   "1 : 1"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: cost price of mixture = 45.6 x 100/120 = Rs. 38; by alligation, cheaper : dearer = (50-38) : (38-30) = 3 : 2.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A trader mixes rice costing Rs. 36 per kg with rice costing Rs. 60 per kg and sells the mixture at Rs. 56.25 per kg, earning a profit of 25%. In what ratio did he mix the cheaper rice with the dearer rice?",
  "options": [
   "3 : 5",
   "5 : 3",
   "2 : 1",
   "5 : 4"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: cost price of mixture = 56.25 x 100/125 = Rs. 45; by alligation, cheaper : dearer = (60-45) : (45-36) = 5 : 3.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A trader mixes rice costing Rs. 28 per kg with rice costing Rs. 48 per kg and sells the mixture at Rs. 43.2 per kg, earning a profit of 20%. In what ratio did he mix the cheaper rice with the dearer rice?",
  "options": [
   "2 : 3",
   "2 : 1",
   "3 : 2",
   "1 : 1"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: cost price of mixture = 43.2 x 100/120 = Rs. 36; by alligation, cheaper : dearer = (48-36) : (36-28) = 3 : 2.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A trader mixes rice costing Rs. 40 per kg with rice costing Rs. 70 per kg and sells the mixture at Rs. 72.5 per kg, earning a profit of 25%. In what ratio did he mix the cheaper rice with the dearer rice?",
  "options": [
   "3 : 2",
   "1 : 1",
   "1 : 2",
   "2 : 3"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: cost price of mixture = 72.5 x 100/125 = Rs. 58; by alligation, cheaper : dearer = (70-58) : (58-40) = 2 : 3.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A trader mixes rice costing Rs. 32 per kg with rice costing Rs. 56 per kg and sells the mixture at Rs. 49.2 per kg, earning a profit of 20%. In what ratio did he mix the cheaper rice with the dearer rice?",
  "options": [
   "5 : 3",
   "3 : 5",
   "2 : 1",
   "5 : 4"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: cost price of mixture = 49.2 x 100/120 = Rs. 41; by alligation, cheaper : dearer = (56-41) : (41-32) = 5 : 3.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "5 years ago, the average age of a family of 4 members was 24 years. A child was born during this period, and now the average age of the family (including the child) is 24 years. What is the present age of the child (in years)?",
  "options": [
   "6",
   "4",
   "2",
   "9"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: present total = 5 x 24 = 120; the original 4 members now total 4x(24+5) = 116, so the child is 120 - 116 = 4 years old.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "6 years ago, the average age of a family of 5 members was 30 years. A child was born during this period, and now the average age of the family (including the child) is 30.5 years. What is the present age of the child (in years)?",
  "options": [
   "5",
   "1",
   "3",
   "8"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: present total = 6 x 30.5 = 183; the original 5 members now total 5x(30+6) = 180, so the child is 183 - 180 = 3 years old.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "8 years ago, the average age of a family of 3 members was 32 years. A child was born during this period, and now the average age of the family (including the child) is 31 years. What is the present age of the child (in years)?",
  "options": [
   "6",
   "2",
   "9",
   "4"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: present total = 4 x 31 = 124; the original 3 members now total 3x(32+8) = 120, so the child is 124 - 120 = 4 years old.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "10 years ago, the average age of a family of 4 members was 28 years. A child was born during this period, and now the average age of the family (including the child) is 31.6 years. What is the present age of the child (in years)?",
  "options": [
   "6",
   "8",
   "4",
   "11"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: present total = 5 x 31.6 = 158; the original 4 members now total 4x(28+10) = 152, so the child is 158 - 152 = 6 years old.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "6 years ago, the average age of a family of 5 members was 28 years. A child was born during this period, and now the average age of the family (including the child) is 29 years. What is the present age of the child (in years)?",
  "options": [
   "6",
   "4",
   "2",
   "9"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: present total = 6 x 29 = 174; the original 5 members now total 5x(28+6) = 170, so the child is 174 - 170 = 4 years old.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's monthly income rises by 20%, while his expenditure, which was 75% of his original income, rises by 10%. If his monthly savings increase by Rs. 6250, what was his original monthly income (in Rs.)?",
  "options": [
   "45000",
   "55000",
   "50000",
   "60000"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: taking original income as 100 units, savings change from 25 to 37.5 units, an increase of 12.5 units = Rs. 6250, so original income = Rs. 50000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's monthly income rises by 25%, while his expenditure, which was 80% of his original income, rises by 15%. If his monthly savings increase by Rs. 7800, what was his original monthly income (in Rs.)?",
  "options": [
   "55000",
   "65000",
   "70000",
   "60000"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: taking original income as 100 units, savings change from 20 to 33 units, an increase of 13 units = Rs. 7800, so original income = Rs. 60000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's monthly income rises by 15%, while his expenditure, which was 70% of his original income, rises by 5%. If his monthly savings increase by Rs. 4600, what was his original monthly income (in Rs.)?",
  "options": [
   "40000",
   "35000",
   "45000",
   "50000"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: taking original income as 100 units, savings change from 30 to 41.5 units, an increase of 11.5 units = Rs. 4600, so original income = Rs. 40000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's monthly income rises by 10%, while his expenditure, which was 60% of his original income, rises by 20%. If his monthly savings decrease by Rs. 1600, what was his original monthly income (in Rs.)?",
  "options": [
   "75000",
   "80000",
   "85000",
   "90000"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: taking original income as 100 units, savings change from 40 to 38 units, a decrease of 2 units = Rs. 1600, so original income = Rs. 80000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A person's monthly income rises by 20%, while his expenditure, which was 80% of his original income, rises by 5%. If his monthly savings increase by Rs. 7200, what was his original monthly income (in Rs.)?",
  "options": [
   "40000",
   "50000",
   "45000",
   "55000"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: taking original income as 100 units, savings change from 20 to 36 units, an increase of 16 units = Rs. 7200, so original income = Rs. 45000.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 60 litres of a mixture of milk and water in the ratio 3 : 2. 20 litres of the mixture are taken out and the vessel is filled up with water. What is the ratio of milk to water in the vessel now?",
  "options": [
   "3 : 2",
   "1 : 1",
   "1 : 2",
   "2 : 3"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 36 x (1 - 20/60) = 24 L and water = 60 - 24 = 36 L, so milk : water = 2 : 3.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 80 litres of a mixture of milk and water in the ratio 5 : 3. 16 litres of the mixture are taken out and the vessel is filled up with water. What is the ratio of milk to water in the vessel now?",
  "options": [
   "1 : 1",
   "5 : 3",
   "5 : 4",
   "2 : 1"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 50 x (1 - 16/80) = 40 L and water = 80 - 40 = 40 L, so milk : water = 1 : 1.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 90 litres of a mixture of milk and water in the ratio 7 : 2. 18 litres of the mixture are taken out and the vessel is filled up with water. What is the ratio of milk to water in the vessel now?",
  "options": [
   "7 : 2",
   "28 : 17",
   "7 : 3",
   "17 : 28"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 70 x (1 - 18/90) = 56 L and water = 90 - 56 = 34 L, so milk : water = 28 : 17.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 100 litres of a mixture of milk and water in the ratio 4 : 1. 25 litres of the mixture are taken out and the vessel is filled up with water. What is the ratio of milk to water in the vessel now?",
  "options": [
   "4 : 1",
   "2 : 1",
   "3 : 2",
   "2 : 3"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 80 x (1 - 25/100) = 60 L and water = 100 - 60 = 40 L, so milk : water = 3 : 2.",
  "topic": "Average, Mixture & Alligation"
 },
 {
  "question": "A vessel contains 72 litres of a mixture of milk and water in the ratio 5 : 4. 18 litres of the mixture are taken out and the vessel is filled up with water. What is the ratio of milk to water in the vessel now?",
  "options": [
   "5 : 4",
   "1 : 1",
   "7 : 5",
   "5 : 7"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: milk left = 40 x (1 - 18/72) = 30 L and water = 72 - 30 = 42 L, so milk : water = 5 : 7.",
  "topic": "Average, Mixture & Alligation"
 }
],
 "speed": [
 {
  "question": "A vehicle moves at 36 km/h. What is this speed in metres per second?",
  "options": [
   "12 m/s",
   "11 m/s",
   "10 m/s",
   "9 m/s"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: km/h to m/s means multiply by 5/18. 36 x 5/18 = 10 m/s.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A vehicle moves at 54 km/h. What is this speed in metres per second?",
  "options": [
   "19 m/s",
   "15 m/s",
   "17 m/s",
   "13 m/s"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: km/h to m/s means multiply by 5/18. 54 x 5/18 = 15 m/s.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A vehicle moves at 72 km/h. What is this speed in metres per second?",
  "options": [
   "18 m/s",
   "24 m/s",
   "22 m/s",
   "20 m/s"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: km/h to m/s means multiply by 5/18. 72 x 5/18 = 20 m/s.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A vehicle moves at 90 km/h. What is this speed in metres per second?",
  "options": [
   "29 m/s",
   "25 m/s",
   "27 m/s",
   "23 m/s"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: km/h to m/s means multiply by 5/18. 90 x 5/18 = 25 m/s.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A vehicle moves at 18 km/h. What is this speed in metres per second?",
  "options": [
   "4 m/s",
   "5 m/s",
   "6 m/s",
   "7 m/s"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: km/h to m/s means multiply by 5/18. 18 x 5/18 = 5 m/s.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A vehicle moves at 108 km/h. What is this speed in metres per second?",
  "options": [
   "27 m/s",
   "36 m/s",
   "30 m/s",
   "33 m/s"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: km/h to m/s means multiply by 5/18. 108 x 5/18 = 30 m/s.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A drone flies at 5 m/s. Express this speed in km/h.",
  "options": [
   "20 km/h",
   "18 km/h",
   "22 km/h",
   "16 km/h"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: m/s to km/h means multiply by 18/5. 5 x 18/5 = 18 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A drone flies at 15 m/s. Express this speed in km/h.",
  "options": [
   "49 km/h",
   "64 km/h",
   "54 km/h",
   "59 km/h"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: m/s to km/h means multiply by 18/5. 15 x 18/5 = 54 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A drone flies at 20 m/s. Express this speed in km/h.",
  "options": [
   "86 km/h",
   "65 km/h",
   "79 km/h",
   "72 km/h"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: m/s to km/h means multiply by 18/5. 20 x 18/5 = 72 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A drone flies at 25 m/s. Express this speed in km/h.",
  "options": [
   "81 km/h",
   "108 km/h",
   "90 km/h",
   "99 km/h"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: m/s to km/h means multiply by 18/5. 25 x 18/5 = 90 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A bus travels at a steady 40 km/h for 3 hours. How far does it go?",
  "options": [
   "108 km",
   "120 km",
   "144 km",
   "132 km"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: Distance = Speed x Time = 40 x 3 = 120 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A bus travels at a steady 60 km/h for 2 hours. How far does it go?",
  "options": [
   "132 km",
   "108 km",
   "120 km",
   "144 km"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: Distance = Speed x Time = 60 x 2 = 120 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A bus travels at a steady 45 km/h for 4 hours. How far does it go?",
  "options": [
   "162 km",
   "216 km",
   "198 km",
   "180 km"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: Distance = Speed x Time = 45 x 4 = 180 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A bus travels at a steady 80 km/h for 3 hours. How far does it go?",
  "options": [
   "240 km",
   "216 km",
   "288 km",
   "264 km"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Distance = Speed x Time = 80 x 3 = 240 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A bus travels at a steady 50 km/h for 5 hours. How far does it go?",
  "options": [
   "250 km",
   "275 km",
   "300 km",
   "225 km"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Distance = Speed x Time = 50 x 5 = 250 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "How many hours will a car moving at 40 km/h take to cover 120 km?",
  "options": [
   "2 hours",
   "3 hours",
   "5 hours",
   "4 hours"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: Time = Distance / Speed = 120/40 = 3 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "How many hours will a car moving at 45 km/h take to cover 180 km?",
  "options": [
   "4 hours",
   "5 hours",
   "3 hours",
   "6 hours"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Time = Distance / Speed = 180/45 = 4 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "How many hours will a car moving at 40 km/h take to cover 200 km?",
  "options": [
   "5 hours",
   "4 hours",
   "6 hours",
   "7 hours"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Time = Distance / Speed = 200/40 = 5 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "How many hours will a car moving at 45 km/h take to cover 90 km?",
  "options": [
   "2 hours",
   "1 hours",
   "4 hours",
   "3 hours"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Time = Distance / Speed = 90/45 = 2 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "How many hours will a car moving at 40 km/h take to cover 240 km?",
  "options": [
   "8 hours",
   "6 hours",
   "7 hours",
   "5 hours"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: Time = Distance / Speed = 240/40 = 6 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train covers 150 km in 3 hours at a uniform speed. Find its speed.",
  "options": [
   "45 km/h",
   "55 km/h",
   "50 km/h",
   "60 km/h"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: Speed = Distance / Time = 150/3 = 50 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train covers 240 km in 4 hours at a uniform speed. Find its speed.",
  "options": [
   "54 km/h",
   "60 km/h",
   "66 km/h",
   "72 km/h"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: Speed = Distance / Time = 240/4 = 60 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train covers 180 km in 3 hours at a uniform speed. Find its speed.",
  "options": [
   "60 km/h",
   "54 km/h",
   "66 km/h",
   "72 km/h"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Speed = Distance / Time = 180/3 = 60 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train covers 200 km in 5 hours at a uniform speed. Find its speed.",
  "options": [
   "40 km/h",
   "44 km/h",
   "48 km/h",
   "36 km/h"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Speed = Distance / Time = 200/5 = 40 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train covers 270 km in 3 hours at a uniform speed. Find its speed.",
  "options": [
   "90 km/h",
   "99 km/h",
   "108 km/h",
   "81 km/h"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Speed = Distance / Time = 270/3 = 90 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two cyclists ride towards each other at 40 km/h and 60 km/h. At what rate is the gap between them closing?",
  "options": [
   "110 km/h",
   "100 km/h",
   "90 km/h",
   "120 km/h"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: Opposite directions - add speeds. 40 + 60 = 100 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two cyclists ride towards each other at 50 km/h and 70 km/h. At what rate is the gap between them closing?",
  "options": [
   "132 km/h",
   "144 km/h",
   "108 km/h",
   "120 km/h"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: Opposite directions - add speeds. 50 + 70 = 120 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A car at 70 km/h chases a scooter at 40 km/h moving the same way. At what rate does the car gain on the scooter?",
  "options": [
   "27 km/h",
   "36 km/h",
   "30 km/h",
   "33 km/h"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: Same direction - subtract speeds. 70 - 40 = 30 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat rows at 12 km/h in still water and the stream flows at 3 km/h. What is its speed downstream?",
  "options": [
   "13 km/h",
   "17 km/h",
   "19 km/h",
   "15 km/h"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: Downstream speed = boat + stream = 12 + 3 = 15 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat rows at 15 km/h in still water and the stream flows at 5 km/h. What is its speed upstream?",
  "options": [
   "12 km/h",
   "10 km/h",
   "9 km/h",
   "11 km/h"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: Upstream speed = boat - stream = 15 - 5 = 10 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A man covers half of a journey at 40 km/h and the remaining half at 60 km/h. What is his average speed for the whole journey?",
  "options": [
   "48 km/h",
   "53 km/h",
   "43 km/h",
   "58 km/h"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Equal distances - average = 2ab/(a+b) = 2x40x60/(40+60) = 48 km/h (never the plain mean of the speeds).",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A man covers half of a journey at 30 km/h and the remaining half at 60 km/h. What is his average speed for the whole journey?",
  "options": [
   "44 km/h",
   "48 km/h",
   "36 km/h",
   "40 km/h"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Equal distances - average = 2ab/(a+b) = 2x30x60/(30+60) = 40 km/h (never the plain mean of the speeds).",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A man covers half of a journey at 20 km/h and the remaining half at 30 km/h. What is his average speed for the whole journey?",
  "options": [
   "28 km/h",
   "26 km/h",
   "22 km/h",
   "24 km/h"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Equal distances - average = 2ab/(a+b) = 2x20x30/(20+30) = 24 km/h (never the plain mean of the speeds).",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A man covers half of a journey at 60 km/h and the remaining half at 90 km/h. What is his average speed for the whole journey?",
  "options": [
   "86 km/h",
   "65 km/h",
   "79 km/h",
   "72 km/h"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Equal distances - average = 2ab/(a+b) = 2x60x90/(60+90) = 72 km/h (never the plain mean of the speeds).",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A man covers half of a journey at 36 km/h and the remaining half at 45 km/h. What is his average speed for the whole journey?",
  "options": [
   "48 km/h",
   "36 km/h",
   "40 km/h",
   "44 km/h"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Equal distances - average = 2ab/(a+b) = 2x36x45/(36+45) = 40 km/h (never the plain mean of the speeds).",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A delivery van covers 100 km in 2 hours and then 150 km in 3 hours. Find its average speed over the entire trip.",
  "options": [
   "50 km/h",
   "60 km/h",
   "45 km/h",
   "55 km/h"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Average speed = total distance / total time = (100+150)/(2+3) = 50 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A delivery van covers 120 km in 3 hours and then 80 km in 2 hours. Find its average speed over the entire trip.",
  "options": [
   "48 km/h",
   "44 km/h",
   "40 km/h",
   "36 km/h"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Average speed = total distance / total time = (120+80)/(3+2) = 40 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A delivery van covers 180 km in 3 hours and then 120 km in 2 hours. Find its average speed over the entire trip.",
  "options": [
   "60 km/h",
   "54 km/h",
   "66 km/h",
   "72 km/h"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Average speed = total distance / total time = (180+120)/(3+2) = 60 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A delivery van covers 90 km in 2 hours and then 110 km in 2 hours. Find its average speed over the entire trip.",
  "options": [
   "55 km/h",
   "50 km/h",
   "45 km/h",
   "60 km/h"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: Average speed = total distance / total time = (90+110)/(2+2) = 50 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 180 m long runs at 54 km/h. How long does it take to pass a signal pole?",
  "options": [
   "12 seconds",
   "13 seconds",
   "14 seconds",
   "11 seconds"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Passing a pole means covering its own length. Speed = 54 x 5/18 = 15 m/s, so time = 180/15 = 12 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 240 m long runs at 72 km/h. How long does it take to pass a signal pole?",
  "options": [
   "12 seconds",
   "13 seconds",
   "11 seconds",
   "14 seconds"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Passing a pole means covering its own length. Speed = 72 x 5/18 = 20 m/s, so time = 240/20 = 12 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 150 m long runs at 36 km/h. How long does it take to pass a signal pole?",
  "options": [
   "17 seconds",
   "13 seconds",
   "19 seconds",
   "15 seconds"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Passing a pole means covering its own length. Speed = 36 x 5/18 = 10 m/s, so time = 150/10 = 15 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 200 m long runs at 72 km/h. How long does it take to pass a signal pole?",
  "options": [
   "9 seconds",
   "12 seconds",
   "11 seconds",
   "10 seconds"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Passing a pole means covering its own length. Speed = 72 x 5/18 = 20 m/s, so time = 200/20 = 10 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 300 m long runs at 90 km/h. How long does it take to pass a signal pole?",
  "options": [
   "12 seconds",
   "13 seconds",
   "14 seconds",
   "11 seconds"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Passing a pole means covering its own length. Speed = 90 x 5/18 = 25 m/s, so time = 300/25 = 12 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 180 m long travelling at 54 km/h crosses a platform 270 m long. How many seconds does the crossing take?",
  "options": [
   "27 seconds",
   "33 seconds",
   "30 seconds",
   "36 seconds"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = train + platform = 180+270 = 450 m; speed = 15 m/s, so time = 450/15 = 30 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 200 m long travelling at 72 km/h crosses a platform 300 m long. How many seconds does the crossing take?",
  "options": [
   "29 seconds",
   "23 seconds",
   "25 seconds",
   "27 seconds"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = train + platform = 200+300 = 500 m; speed = 20 m/s, so time = 500/20 = 25 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 150 m long travelling at 90 km/h crosses a platform 350 m long. How many seconds does the crossing take?",
  "options": [
   "22 seconds",
   "20 seconds",
   "18 seconds",
   "24 seconds"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = train + platform = 150+350 = 500 m; speed = 25 m/s, so time = 500/25 = 20 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 240 m long travelling at 72 km/h crosses a platform 360 m long. How many seconds does the crossing take?",
  "options": [
   "30 seconds",
   "33 seconds",
   "36 seconds",
   "27 seconds"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = train + platform = 240+360 = 600 m; speed = 20 m/s, so time = 600/20 = 30 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 160 m long travelling at 36 km/h crosses a platform 240 m long. How many seconds does the crossing take?",
  "options": [
   "44 seconds",
   "36 seconds",
   "48 seconds",
   "40 seconds"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = train + platform = 160+240 = 400 m; speed = 10 m/s, so time = 400/10 = 40 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat goes downstream at 15 km/h and upstream at 9 km/h. Find the speed of the boat in still water.",
  "options": [
   "14 km/h",
   "11 km/h",
   "12 km/h",
   "13 km/h"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Boat = (down+up)/2 and stream = (down-up)/2. Here it is (15+9)/2 = 12 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat goes downstream at 20 km/h and upstream at 12 km/h. Find the speed of the boat in still water.",
  "options": [
   "20 km/h",
   "18 km/h",
   "14 km/h",
   "16 km/h"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Boat = (down+up)/2 and stream = (down-up)/2. Here it is (20+12)/2 = 16 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat goes downstream at 18 km/h and upstream at 10 km/h. Find the speed of the stream.",
  "options": [
   "3 km/h",
   "5 km/h",
   "4 km/h",
   "6 km/h"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Boat = (down+up)/2 and stream = (down-up)/2. Here it is (18-10)/2 = 4 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat goes downstream at 26 km/h and upstream at 14 km/h. Find the speed of the stream.",
  "options": [
   "8 km/h",
   "7 km/h",
   "6 km/h",
   "5 km/h"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Boat = (down+up)/2 and stream = (down-up)/2. Here it is (26-14)/2 = 6 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat whose still-water speed is 12 km/h travels 60 km downstream with a stream of 3 km/h. How many hours does it take?",
  "options": [
   "6 hours",
   "3 hours",
   "5 hours",
   "4 hours"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Effective speed = 12 + 3 = 15 km/h; time = 60/15 = 4 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat whose still-water speed is 15 km/h travels 60 km upstream against a stream of 5 km/h. How many hours does it take?",
  "options": [
   "6 hours",
   "5 hours",
   "8 hours",
   "7 hours"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Effective speed = 15 - 5 = 10 km/h; time = 60/10 = 6 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat whose still-water speed is 18 km/h travels 80 km downstream with a stream of 2 km/h. How many hours does it take?",
  "options": [
   "5 hours",
   "6 hours",
   "4 hours",
   "3 hours"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Effective speed = 18 + 2 = 20 km/h; time = 80/20 = 4 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat whose still-water speed is 20 km/h travels 90 km upstream against a stream of 5 km/h. How many hours does it take?",
  "options": [
   "8 hours",
   "7 hours",
   "6 hours",
   "5 hours"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Effective speed = 20 - 5 = 15 km/h; time = 90/15 = 6 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two towns are 300 km apart. Cars leave them towards each other at 40 km/h and 60 km/h. After how many hours do they meet?",
  "options": [
   "3 hours",
   "5 hours",
   "2 hours",
   "4 hours"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Closing speed = 40+60 = 100 km/h; meeting time = 300/100 = 3 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two towns are 240 km apart. Cars leave them towards each other at 50 km/h and 30 km/h. After how many hours do they meet?",
  "options": [
   "4 hours",
   "5 hours",
   "3 hours",
   "2 hours"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Closing speed = 50+30 = 80 km/h; meeting time = 240/80 = 3 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two towns are 400 km apart. Cars leave them towards each other at 70 km/h and 30 km/h. After how many hours do they meet?",
  "options": [
   "6 hours",
   "3 hours",
   "4 hours",
   "5 hours"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Closing speed = 70+30 = 100 km/h; meeting time = 400/100 = 4 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two towns are 180 km apart. Cars leave them towards each other at 40 km/h and 50 km/h. After how many hours do they meet?",
  "options": [
   "2 hours",
   "3 hours",
   "1 hours",
   "4 hours"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Closing speed = 40+50 = 90 km/h; meeting time = 180/90 = 2 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A truck is 60 km ahead of a car. The truck moves at 40 km/h and the car at 70 km/h in the same direction. In how many hours will the car catch up?",
  "options": [
   "3 hours",
   "2 hours",
   "1 hours",
   "4 hours"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: Gain rate = 70-40 = 30 km/h; time = 60/30 = 2 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A truck is 90 km ahead of a car. The truck moves at 50 km/h and the car at 80 km/h in the same direction. In how many hours will the car catch up?",
  "options": [
   "4 hours",
   "5 hours",
   "3 hours",
   "2 hours"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Gain rate = 80-50 = 30 km/h; time = 90/30 = 3 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A truck is 40 km ahead of a car. The truck moves at 40 km/h and the car at 60 km/h in the same direction. In how many hours will the car catch up?",
  "options": [
   "1 hours",
   "4 hours",
   "3 hours",
   "2 hours"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Gain rate = 60-40 = 20 km/h; time = 40/20 = 2 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "By raising his speed from 40 km/h to 50 km/h, a driver saves 1 hour on a trip. What is the length of the trip?",
  "options": [
   "180 km",
   "240 km",
   "200 km",
   "220 km"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = saved time / (1/40 - 1/50) = 1/(0.005) = 200 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "By raising his speed from 30 km/h to 40 km/h, a driver saves 1 hour on a trip. What is the length of the trip?",
  "options": [
   "108 km",
   "144 km",
   "132 km",
   "120 km"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = saved time / (1/30 - 1/40) = 1/(1/120) = 120 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "By raising his speed from 60 km/h to 80 km/h, a driver saves 1 hour on a trip. What is the length of the trip?",
  "options": [
   "216 km",
   "264 km",
   "288 km",
   "240 km"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Distance = saved time / (1/60 - 1/80) = 1/(1/240) = 240 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Excluding stoppages a bus averages 60 km/h, but including stoppages it averages 45 km/h. For how many minutes does it stop per hour?",
  "options": [
   "19 minutes",
   "13 minutes",
   "17 minutes",
   "15 minutes"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Stoppage per hour = (speed lost / running speed) x 60 = (60-45)/60 x 60 = 15 minutes.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Excluding stoppages a bus averages 72 km/h, but including stoppages it averages 54 km/h. For how many minutes does it stop per hour?",
  "options": [
   "13 minutes",
   "17 minutes",
   "15 minutes",
   "19 minutes"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Stoppage per hour = (speed lost / running speed) x 60 = (72-54)/72 x 60 = 15 minutes.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Excluding stoppages a bus averages 50 km/h, but including stoppages it averages 45 km/h. For how many minutes does it stop per hour?",
  "options": [
   "6 minutes",
   "7 minutes",
   "8 minutes",
   "5 minutes"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Stoppage per hour = (speed lost / running speed) x 60 = (50-45)/50 x 60 = 6 minutes.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two trains 180 m and 270 m long run in opposite directions at 54 km/h and 36 km/h. How long do they take to cross each other completely?",
  "options": [
   "18 seconds",
   "16 seconds",
   "22 seconds",
   "20 seconds"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = 180+270 = 450 m; relative speed = (54+36) x 5/18 = 25 m/s; time = 450/25 = 18 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two trains 240 m and 360 m long run in opposite directions at 72 km/h and 36 km/h. How long do they take to cross each other completely?",
  "options": [
   "22 seconds",
   "24 seconds",
   "18 seconds",
   "20 seconds"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = 240+360 = 600 m; relative speed = (72+36) x 5/18 = 30 m/s; time = 600/30 = 20 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two trains 200 m and 400 m long run in opposite directions at 90 km/h and 54 km/h. How long do they take to cross each other completely?",
  "options": [
   "17 seconds",
   "15 seconds",
   "13 seconds",
   "19 seconds"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = 200+400 = 600 m; relative speed = (90+54) x 5/18 = 40 m/s; time = 600/40 = 15 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two trains 150 m and 250 m long run in opposite directions at 54 km/h and 18 km/h. How long do they take to cross each other completely?",
  "options": [
   "18 seconds",
   "20 seconds",
   "24 seconds",
   "22 seconds"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = 150+250 = 400 m; relative speed = (54+18) x 5/18 = 20 m/s; time = 400/20 = 20 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 180 m long running at 72 km/h overtakes another train 270 m long running at 36 km/h in the same direction. How many seconds does the overtaking take?",
  "options": [
   "49 seconds",
   "45 seconds",
   "53 seconds",
   "41 seconds"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = 180+270 = 450 m; relative speed = (72-36) x 5/18 = 10 m/s; time = 450/10 = 45 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 200 m long running at 90 km/h overtakes another train 300 m long running at 54 km/h in the same direction. How many seconds does the overtaking take?",
  "options": [
   "55 seconds",
   "50 seconds",
   "60 seconds",
   "45 seconds"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = 200+300 = 500 m; relative speed = (90-54) x 5/18 = 10 m/s; time = 500/10 = 50 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A train 160 m long running at 72 km/h overtakes another train 240 m long running at 54 km/h in the same direction. How many seconds does the overtaking take?",
  "options": [
   "96 seconds",
   "80 seconds",
   "88 seconds",
   "72 seconds"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = 160+240 = 400 m; relative speed = (72-54) x 5/18 = 5 m/s; time = 400/5 = 80 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Travelling to his office at 40 km/h, a man is 10 minutes late, but at 60 km/h he reaches 10 minutes early. How far is his office?",
  "options": [
   "44 km",
   "48 km",
   "36 km",
   "40 km"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = (product of speeds x total time gap in hours) / speed difference = 40x60 x 20/60 / (60-40) = 40 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Travelling to his office at 30 km/h, a man is 15 minutes late, but at 40 km/h he reaches 15 minutes early. How far is his office?",
  "options": [
   "60 km",
   "54 km",
   "72 km",
   "66 km"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = (product of speeds x total time gap in hours) / speed difference = 30x40 x 30/60 / (40-30) = 60 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Travelling to his office at 50 km/h, a man is 12 minutes late, but at 60 km/h he reaches 18 minutes early. How far is his office?",
  "options": [
   "135 km",
   "150 km",
   "180 km",
   "165 km"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = (product of speeds x total time gap in hours) / speed difference = 50x60 x 30/60 / (60-50) = 150 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Travelling to his office at 36 km/h, a man is 10 minutes late, but at 45 km/h he reaches 20 minutes early. How far is his office?",
  "options": [
   "90 km",
   "108 km",
   "99 km",
   "81 km"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Distance = (product of speeds x total time gap in hours) / speed difference = 36x45 x 30/60 / (45-36) = 90 km.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "In a 400 m race, A runs at 8 m/s and B at 7 m/s. By how many metres does A beat B?",
  "options": [
   "60 m",
   "50 m",
   "45 m",
   "55 m"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: When A finishes, B has covered 400 x 7/8 = 350 m, so the margin is 400 - 350 = 50 m.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "In a 600 m race, A runs at 12 m/s and B at 10 m/s. By how many metres does A beat B?",
  "options": [
   "90 m",
   "110 m",
   "120 m",
   "100 m"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: When A finishes, B has covered 600 x 10/12 = 500 m, so the margin is 600 - 500 = 100 m.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "In a 900 m race, A runs at 9 m/s and B at 8 m/s. By how many metres does A beat B?",
  "options": [
   "100 m",
   "90 m",
   "120 m",
   "110 m"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: When A finishes, B has covered 900 x 8/9 = 800 m, so the margin is 900 - 800 = 100 m.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "In a 1000 m race, A runs at 8 m/s and B at 6 m/s. By how many metres does A beat B?",
  "options": [
   "225 m",
   "250 m",
   "275 m",
   "300 m"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: When A finishes, B has covered 1000 x 6/8 = 750 m, so the margin is 1000 - 750 = 250 m.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two runners start together on a circular track 600 m round, running in opposite directions at 5 m/s and 7 m/s. After how many seconds do they first meet?",
  "options": [
   "50 seconds",
   "45 seconds",
   "55 seconds",
   "60 seconds"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Together they must cover one lap; closing speed = 5+7 = 12 m/s, so time = 600/12 = 50 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two runners start together on a circular track 800 m round, running in opposite directions at 6 m/s and 10 m/s. After how many seconds do they first meet?",
  "options": [
   "60 seconds",
   "55 seconds",
   "50 seconds",
   "45 seconds"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: Together they must cover one lap; closing speed = 6+10 = 16 m/s, so time = 800/16 = 50 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "Two runners start together on a circular track 1200 m round, running in opposite directions at 7 m/s and 5 m/s. After how many seconds do they first meet?",
  "options": [
   "90 seconds",
   "120 seconds",
   "110 seconds",
   "100 seconds"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Together they must cover one lap; closing speed = 7+5 = 12 m/s, so time = 1200/12 = 100 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "On a circular track 600 m round, two cyclists ride the same way at 8 m/s and 5 m/s, starting together. After how many seconds does the faster first lap the slower?",
  "options": [
   "220 seconds",
   "180 seconds",
   "240 seconds",
   "200 seconds"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Lapping needs one full lap gained; gain rate = 8-5 = 3 m/s, so time = 600/3 = 200 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "On a circular track 800 m round, two cyclists ride the same way at 10 m/s and 6 m/s, starting together. After how many seconds does the faster first lap the slower?",
  "options": [
   "240 seconds",
   "200 seconds",
   "180 seconds",
   "220 seconds"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Lapping needs one full lap gained; gain rate = 10-6 = 4 m/s, so time = 800/4 = 200 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "On a circular track 720 m round, two cyclists ride the same way at 10 m/s and 6 m/s, starting together. After how many seconds does the faster first lap the slower?",
  "options": [
   "198 seconds",
   "216 seconds",
   "180 seconds",
   "162 seconds"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: Lapping needs one full lap gained; gain rate = 10-6 = 4 m/s, so time = 720/4 = 180 seconds.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat with still-water speed 15 km/h goes 60 km downstream and returns the same way, the stream flowing at 5 km/h. What is the total time for the round trip?",
  "options": [
   "11 hours",
   "9 hours",
   "10 hours",
   "8 hours"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Add the two legs separately: downstream 60/(15+5) = 3 h and upstream 60/(15-5) = 6 h, total 9 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat with still-water speed 18 km/h goes 80 km downstream and returns the same way, the stream flowing at 2 km/h. What is the total time for the round trip?",
  "options": [
   "11 hours",
   "9 hours",
   "8 hours",
   "10 hours"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Add the two legs separately: downstream 80/(18+2) = 4 h and upstream 80/(18-2) = 5 h, total 9 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A boat with still-water speed 15 km/h goes 72 km downstream and returns the same way, the stream flowing at 3 km/h. What is the total time for the round trip?",
  "options": [
   "10 hours",
   "11 hours",
   "12 hours",
   "9 hours"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Add the two legs separately: downstream 72/(15+3) = 4 h and upstream 72/(15-3) = 6 h, total 10 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A traveller covers 1/3 of a journey at 30 km/h and the rest at 60 km/h. What is the average speed for the whole journey?",
  "options": [
   "49 km/h",
   "53 km/h",
   "41 km/h",
   "45 km/h"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Take total distance as 1 unit; time = 1/3/30 + 2/3/60, so average = 1 / that time = 45 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A traveller covers 0.5 of a journey at 40 km/h and the rest at 60 km/h. What is the average speed for the whole journey?",
  "options": [
   "43 km/h",
   "58 km/h",
   "53 km/h",
   "48 km/h"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Take total distance as 1 unit; time = 0.5/40 + 0.5/60, so average = 1 / that time = 48 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "A traveller covers 0.5 of a journey at 24 km/h and the rest at 40 km/h. What is the average speed for the whole journey?",
  "options": [
   "36 km/h",
   "27 km/h",
   "30 km/h",
   "33 km/h"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: Take total distance as 1 unit; time = 0.5/24 + 0.5/40, so average = 1 / that time = 30 km/h.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "If a train increases its speed by 25%, it reaches its destination 1 hour(s) earlier than usual. What is its usual travelling time?",
  "options": [
   "6 hours",
   "4 hours",
   "7 hours",
   "5 hours"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: New time = usual / 1.25, so the saving is usual x 0.2 = 1 hour(s), giving usual time = 5 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "If a train increases its speed by 20%, it reaches its destination 1 hour(s) earlier than usual. What is its usual travelling time?",
  "options": [
   "8 hours",
   "7 hours",
   "6 hours",
   "5 hours"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: New time = usual / 1.2, so the saving is usual x 1/6 = 1 hour(s), giving usual time = 6 hours.",
  "topic": "Time, Speed & Distance"
 },
 {
  "question": "If a train increases its speed by 50%, it reaches its destination 2 hour(s) earlier than usual. What is its usual travelling time?",
  "options": [
   "5 hours",
   "6 hours",
   "7 hours",
   "8 hours"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: New time = usual / 1.5, so the saving is usual x 1/3 = 2 hour(s), giving usual time = 6 hours.",
  "topic": "Time, Speed & Distance"
 }
],
 "interest": [
 {
  "question": "What is the simple interest on ₹5,000 at 8% per annum for 3 years?",
  "options": [
   "₹1,400",
   "₹1,300",
   "₹1,200",
   "₹1,100"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = PRT/100 = 5,000x8x3/100 = ₹1,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the simple interest on ₹4,000 at 10% per annum for 2 years?",
  "options": [
   "₹1,000",
   "₹800",
   "₹900",
   "₹700"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = PRT/100 = 4,000x10x2/100 = ₹800.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the simple interest on ₹15,000 at 6% per annum for 3 years?",
  "options": [
   "₹2,500",
   "₹3,100",
   "₹2,900",
   "₹2,700"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = PRT/100 = 15,000x6x3/100 = ₹2,700.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the simple interest on ₹8,000 at 12% per annum for 2 years?",
  "options": [
   "₹2,320",
   "₹1,920",
   "₹2,120",
   "₹1,720"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = PRT/100 = 8,000x12x2/100 = ₹1,920.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the simple interest on ₹20,000 at 7% per annum for 4 years?",
  "options": [
   "₹5,100",
   "₹5,600",
   "₹6,100",
   "₹6,600"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = PRT/100 = 20,000x7x4/100 = ₹5,600.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the simple interest on ₹6,000 at 9% per annum for 3 years?",
  "options": [
   "₹1,420",
   "₹2,020",
   "₹1,620",
   "₹1,820"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = PRT/100 = 6,000x9x3/100 = ₹1,620.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹10,000 is lent at 10% simple interest per annum. What amount is repaid after 2 years?",
  "options": [
   "₹13,000",
   "₹12,000",
   "₹14,000",
   "₹11,000"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = 10,000x10x2/100 = ₹2,000; amount = ₹10,000 + ₹2,000 = ₹12,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹5,000 is lent at 8% simple interest per annum. What amount is repaid after 5 years?",
  "options": [
   "₹6,500",
   "₹8,000",
   "₹7,000",
   "₹7,500"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = 5,000x8x5/100 = ₹2,000; amount = ₹5,000 + ₹2,000 = ₹7,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹12,000 is lent at 5% simple interest per annum. What amount is repaid after 3 years?",
  "options": [
   "₹15,800",
   "₹12,800",
   "₹14,800",
   "₹13,800"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = 12,000x5x3/100 = ₹1,800; amount = ₹12,000 + ₹1,800 = ₹13,800.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹7,500 is lent at 8% simple interest per annum. What amount is repaid after 2 years?",
  "options": [
   "₹7,700",
   "₹10,700",
   "₹8,700",
   "₹9,700"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: SI = 7,500x8x2/100 = ₹1,200; amount = ₹7,500 + ₹1,200 = ₹8,700.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The simple interest on ₹9,000 for 4 years is ₹1,800. Find the rate of interest per annum.",
  "options": [
   "4%",
   "5%",
   "7%",
   "6%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: R = SIx100/(PxT) = 1,800x100/(9,000x4) = 5%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The simple interest on ₹8,000 for 3 years is ₹2,400. Find the rate of interest per annum.",
  "options": [
   "11%",
   "9%",
   "10%",
   "12%"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: R = SIx100/(PxT) = 2,400x100/(8,000x3) = 10%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The simple interest on ₹5,000 for 5 years is ₹1,500. Find the rate of interest per annum.",
  "options": [
   "5%",
   "8%",
   "7%",
   "6%"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: R = SIx100/(PxT) = 1,500x100/(5,000x5) = 6%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The simple interest on ₹14,000 for 3 years is ₹3,360. Find the rate of interest per annum.",
  "options": [
   "8%",
   "7%",
   "10%",
   "9%"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: R = SIx100/(PxT) = 3,360x100/(14,000x3) = 8%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "At 10% simple interest per annum, in how many years will ₹10,000 earn an interest of ₹2,000?",
  "options": [
   "2 years",
   "3 years",
   "4 years",
   "1 years"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: T = SIx100/(PxR) = 2,000x100/(10,000x10) = 2 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "At 5% simple interest per annum, in how many years will ₹9,000 earn an interest of ₹1,350?",
  "options": [
   "2 years",
   "3 years",
   "5 years",
   "4 years"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: T = SIx100/(PxR) = 1,350x100/(9,000x5) = 3 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "At 8% simple interest per annum, in how many years will ₹12,000 earn an interest of ₹3,840?",
  "options": [
   "4 years",
   "5 years",
   "3 years",
   "6 years"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: T = SIx100/(PxR) = 3,840x100/(12,000x8) = 4 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "At 6% simple interest per annum, in how many years will ₹7,000 earn an interest of ₹2,100?",
  "options": [
   "5 years",
   "4 years",
   "6 years",
   "7 years"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: T = SIx100/(PxR) = 2,100x100/(7,000x6) = 5 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum earns ₹1,200 as simple interest in 3 years at 8% per annum. What is the sum?",
  "options": [
   "₹5,000",
   "₹4,500",
   "₹6,000",
   "₹5,500"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: P = SIx100/(RxT) = 1,200x100/(8x3) = ₹5,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum earns ₹1,800 as simple interest in 3 years at 6% per annum. What is the sum?",
  "options": [
   "₹12,000",
   "₹10,000",
   "₹11,000",
   "₹9,000"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: P = SIx100/(RxT) = 1,800x100/(6x3) = ₹10,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum earns ₹2,240 as simple interest in 2 years at 8% per annum. What is the sum?",
  "options": [
   "₹13,000",
   "₹15,000",
   "₹14,000",
   "₹16,000"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: P = SIx100/(RxT) = 2,240x100/(8x2) = ₹14,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum earns ₹3,150 as simple interest in 3 years at 7% per annum. What is the sum?",
  "options": [
   "₹14,000",
   "₹15,000",
   "₹16,000",
   "₹17,000"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: P = SIx100/(RxT) = 3,150x100/(7x3) = ₹15,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually.",
  "options": [
   "₹2,100",
   "₹1,900",
   "₹2,300",
   "₹2,500"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Amount = 10,000x(1+10/100)^2 = ₹12,100; CI = amount - principal = ₹2,100.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹5,000 at 20% per annum for 2 years, compounded annually.",
  "options": [
   "₹2,200",
   "₹2,400",
   "₹2,600",
   "₹2,000"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Amount = 5,000x(1+20/100)^2 = ₹7,200; CI = amount - principal = ₹2,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹20,000 at 5% per annum for 2 years, compounded annually.",
  "options": [
   "₹2,050",
   "₹2,250",
   "₹2,450",
   "₹1,850"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: Amount = 20,000x(1+5/100)^2 = ₹22,050; CI = amount - principal = ₹2,050.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹8,000 at 10% per annum for 2 years, compounded annually.",
  "options": [
   "₹1,880",
   "₹1,680",
   "₹1,480",
   "₹2,080"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: Amount = 8,000x(1+10/100)^2 = ₹9,680; CI = amount - principal = ₹1,680.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "At what rate of simple interest per annum will a sum double itself in 10 years?",
  "options": [
   "11%",
   "12%",
   "9%",
   "10%"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: To double, interest must be 1 times the principal, so R = 1x100/10 = 10%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "In how many years will a sum triple itself at 10% simple interest per annum?",
  "options": [
   "18 years",
   "24 years",
   "20 years",
   "22 years"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: To triple, interest must be 2 times the principal, so T = 2x100/10 = 20 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "In how many years will a sum double itself at 8% simple interest per annum?",
  "options": [
   "11.5 years",
   "13.5 years",
   "14.5 years",
   "12.5 years"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: To double, interest must be 1 times the principal, so T = 1x100/8 = 12.5 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "At what rate of simple interest per annum will a sum triple itself in 8 years?",
  "options": [
   "29%",
   "25%",
   "23%",
   "27%"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: To triple, interest must be 2 times the principal, so R = 2x100/8 = 25%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount when ₹10,000 is invested at 10% per annum for 3 years, interest compounded annually.",
  "options": [
   "₹13,310",
   "₹14,310",
   "₹12,310",
   "₹15,310"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: A = P(1+R/100)^T = 10,000x(1.1)^3; amount = ₹13,310.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest when ₹8,000 is invested at 10% per annum for 3 years, interest compounded annually.",
  "options": [
   "₹2,848",
   "₹3,048",
   "₹2,448",
   "₹2,648"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: A = P(1+R/100)^T = 8,000x(1.1)^3; amount = ₹10,648, so CI = ₹10,648 - ₹8,000 = ₹2,648.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount when ₹20,000 is invested at 5% per annum for 2 years, interest compounded annually.",
  "options": [
   "₹26,050",
   "₹24,050",
   "₹20,050",
   "₹22,050"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: A = P(1+R/100)^T = 20,000x(1.05)^2; amount = ₹22,050.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest when ₹15,000 is invested at 8% per annum for 2 years, interest compounded annually.",
  "options": [
   "₹2,896",
   "₹2,296",
   "₹2,696",
   "₹2,496"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: A = P(1+R/100)^T = 15,000x(1.08)^2; amount = ₹17,496, so CI = ₹17,496 - ₹15,000 = ₹2,496.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount when ₹12,000 is invested at 10% per annum for 2 years, interest compounded annually.",
  "options": [
   "₹16,520",
   "₹13,520",
   "₹14,520",
   "₹15,520"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: A = P(1+R/100)^T = 12,000x(1.1)^2; amount = ₹14,520.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest when ₹25,000 is invested at 4% per annum for 2 years, interest compounded annually.",
  "options": [
   "₹2,040",
   "₹2,440",
   "₹1,840",
   "₹2,240"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: A = P(1+R/100)^T = 25,000x(1.04)^2; amount = ₹27,040, so CI = ₹27,040 - ₹25,000 = ₹2,040.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹10,000 at 10% per annum for 1 year, compounded half-yearly.",
  "options": [
   "₹1,225",
   "₹1,125",
   "₹1,025",
   "₹925"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Half-yearly means rate 5% for 2 half-years: A = 10,000x(1.05)^2; amount = ₹11,025, so CI = ₹1,025.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹16,000 at 10% per annum for 1.5 years, compounded half-yearly.",
  "options": [
   "₹2,522",
   "₹2,322",
   "₹2,722",
   "₹2,922"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Half-yearly means rate 5% for 3 half-years: A = 16,000x(1.05)^3; amount = ₹18,522, so CI = ₹2,522.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹20,000 at 8% per annum for 1 year, compounded half-yearly.",
  "options": [
   "₹1,832",
   "₹1,632",
   "₹1,432",
   "₹2,032"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: Half-yearly means rate 4% for 2 half-years: A = 20,000x(1.04)^2; amount = ₹21,632, so CI = ₹1,632.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount on ₹5,000 at 20% per annum for 1 year, compounded half-yearly.",
  "options": [
   "₹6,050",
   "₹6,550",
   "₹7,050",
   "₹5,550"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Half-yearly means rate 10% for 2 half-years: A = 5,000x(1.1)^2; amount = ₹6,050.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹8,000 at 10% per annum for 1 year, compounded half-yearly.",
  "options": [
   "₹820",
   "₹920",
   "₹720",
   "₹1,020"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Half-yearly means rate 5% for 2 half-years: A = 8,000x(1.05)^2; amount = ₹8,820, so CI = ₹820.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount on ₹16,000 at 20% per annum for 1 year, compounded quarterly.",
  "options": [
   "₹21,448.10",
   "₹17,448.10",
   "₹23,448.10",
   "₹19,448.10"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Quarterly means rate 5% for 4 quarters: A = 16,000x(1.05)^4; amount = ₹19,448.10.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount on ₹20,000 at 10% per annum for 6 months, compounded quarterly.",
  "options": [
   "₹19,012.50",
   "₹25,012.50",
   "₹23,012.50",
   "₹21,012.50"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Quarterly means rate 2.5% for 2 quarters: A = 20,000x(1.025)^2; amount = ₹21,012.50.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the compound interest on ₹8,000 at 20% per annum for 6 months, compounded quarterly.",
  "options": [
   "₹820",
   "₹920",
   "₹1,020",
   "₹720"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Quarterly means rate 5% for 2 quarters: A = 8,000x(1.05)^2; amount = ₹8,820, so CI = ₹820.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹10,000 at 10% per annum for 2 years?",
  "options": [
   "₹90",
   "₹110",
   "₹100",
   "₹120"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 2 years, CI - SI = P(R/100)^2 = 10,000x(10/100)^2 = ₹100.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹20,000 at 5% per annum for 2 years?",
  "options": [
   "₹60",
   "₹45",
   "₹50",
   "₹55"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 2 years, CI - SI = P(R/100)^2 = 20,000x(5/100)^2 = ₹50.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹15,000 at 8% per annum for 2 years?",
  "options": [
   "₹106",
   "₹96",
   "₹86",
   "₹116"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 2 years, CI - SI = P(R/100)^2 = 15,000x(8/100)^2 = ₹96.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹50,000 at 6% per annum for 2 years?",
  "options": [
   "₹180",
   "₹200",
   "₹220",
   "₹160"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 2 years, CI - SI = P(R/100)^2 = 50,000x(6/100)^2 = ₹180.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹12,000 at 10% per annum for 2 years?",
  "options": [
   "₹130",
   "₹110",
   "₹140",
   "₹120"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 2 years, CI - SI = P(R/100)^2 = 12,000x(10/100)^2 = ₹120.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹10,000 at 10% per annum for 3 years?",
  "options": [
   "₹350",
   "₹290",
   "₹310",
   "₹330"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 3 years, CI - SI = PR^2(300+R)/100^3 = 10,000x10^2x310/100^3 = ₹310.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹20,000 at 10% per annum for 3 years?",
  "options": [
   "₹720",
   "₹670",
   "₹570",
   "₹620"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 3 years, CI - SI = PR^2(300+R)/100^3 = 20,000x10^2x310/100^3 = ₹620.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹8,000 at 5% per annum for 3 years?",
  "options": [
   "₹56",
   "₹66",
   "₹61",
   "₹71"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 3 years, CI - SI = PR^2(300+R)/100^3 = 8,000x5^2x305/100^3 = ₹61.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the difference between the compound interest and the simple interest on ₹50,000 at 4% per annum for 3 years?",
  "options": [
   "₹283.20",
   "₹263.20",
   "₹243.20",
   "₹223.20"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: For 3 years, CI - SI = PR^2(300+R)/100^3 = 50,000x4^2x304/100^3 = ₹243.20.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹10,000 amounts to ₹12,100 in 2 years at compound interest, compounded annually. Find the rate of interest per annum.",
  "options": [
   "12%",
   "9%",
   "11%",
   "10%"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: (1+R/100)^2 = 12,100/10,000 = 1.21 = (1.1)^2, so R = 10%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹8,000 amounts to ₹9,261 in 3 years at compound interest, compounded annually. Find the rate of interest per annum.",
  "options": [
   "5%",
   "4%",
   "7%",
   "6%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: (1+R/100)^3 = 9,261/8,000 = 1.157625 = (1.05)^3, so R = 5%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹12,500 amounts to ₹14,580 in 2 years at compound interest, compounded annually. Find the rate of interest per annum.",
  "options": [
   "9%",
   "10%",
   "8%",
   "7%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: (1+R/100)^2 = 14,580/12,500 = 1.1664 = (1.08)^2, so R = 8%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹10,000 amounts to ₹14,400 in 2 years at compound interest, compounded annually. Find the rate of interest per annum.",
  "options": [
   "24%",
   "22%",
   "20%",
   "18%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: (1+R/100)^2 = 14,400/10,000 = 1.44 = (1.2)^2, so R = 20%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The difference between compound interest and simple interest on a sum at 10% per annum for 2 years is ₹100. Find the sum.",
  "options": [
   "₹10,000",
   "₹12,000",
   "₹9,000",
   "₹11,000"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: CI - SI = P(R/100)^2, so P = 100/(10/100)^2 = ₹10,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The difference between compound interest and simple interest on a sum at 12% per annum for 2 years is ₹72. Find the sum.",
  "options": [
   "₹5,500",
   "₹6,000",
   "₹5,000",
   "₹4,500"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: CI - SI = P(R/100)^2, so P = 72/(12/100)^2 = ₹5,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum lent at simple interest amounts to ₹11,200 in 3 years and to ₹13,600 in 5 years. Find the sum lent.",
  "options": [
   "₹9,600",
   "₹6,600",
   "₹7,600",
   "₹8,600"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Interest for 2 years = ₹2,400, so yearly interest = ₹1,200; principal = ₹11,200 - 3x₹1,200 = ₹7,600.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum lent at simple interest amounts to ₹10,600 in 2 years and to ₹12,400 in 4 years. Find the sum lent.",
  "options": [
   "₹8,800",
   "₹9,800",
   "₹7,800",
   "₹10,800"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Interest for 2 years = ₹1,800, so yearly interest = ₹900; principal = ₹10,600 - 2x₹900 = ₹8,800.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The population of a town is 50,000. It increases by 10% every year. What will the population be after 2 years?",
  "options": [
   "65,500",
   "60,500",
   "55,500",
   "70,500"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: Growth compounds: 50,000x(1.1)^2 = 60,500.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The population of a town is 80,000. It increases by 5% every year. What will the population be after 2 years?",
  "options": [
   "98,200",
   "1,08,200",
   "88,200",
   "78,200"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Growth compounds: 80,000x(1.05)^2 = 88,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A machine worth ₹60,000 depreciates by 10% every year. What is its value after 2 years?",
  "options": [
   "₹43,600",
   "₹58,600",
   "₹53,600",
   "₹48,600"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Depreciation compounds downwards: 60,000x(0.9)^2 = ₹48,600.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A car worth ₹4,00,000 depreciates by 20% every year. What is its value after 2 years?",
  "options": [
   "₹2,36,000",
   "₹2,96,000",
   "₹2,56,000",
   "₹2,76,000"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Depreciation compounds downwards: 4,00,000x(0.8)^2 = ₹2,56,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A village has 20,000 residents and its population grows at 10% per year. How many residents will it have after 3 years?",
  "options": [
   "24,620",
   "30,620",
   "28,620",
   "26,620"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Growth compounds: 20,000x(1.1)^3 = 26,620.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹10,000 is invested at compound interest with rates of 10% and 20% in successive years. What is the amount at the end?",
  "options": [
   "₹12,200",
   "₹14,200",
   "₹15,200",
   "₹13,200"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Multiply the yearly growth factors: 10,000x1.1x1.2 = ₹13,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹20,000 is invested at compound interest with rates of 5% and 10% in successive years. What is the amount at the end?",
  "options": [
   "₹27,100",
   "₹21,100",
   "₹25,100",
   "₹23,100"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: Multiply the yearly growth factors: 20,000x1.05x1.1 = ₹23,100.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹5,000 is invested at compound interest with rates of 10%, 10% and 20% in successive years. What is the amount at the end?",
  "options": [
   "₹6,760",
   "₹7,760",
   "₹7,260",
   "₹8,260"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: Multiply the yearly growth factors: 5,000x1.1x1.1x1.2 = ₹7,260.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹15,000 is invested at compound interest with rates of 8% and 10% in successive years. What is the amount at the end?",
  "options": [
   "₹17,820",
   "₹19,820",
   "₹21,820",
   "₹15,820"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: Multiply the yearly growth factors: 15,000x1.08x1.1 = ₹17,820.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A loan of ₹9,900 at 10% simple interest per annum is to be repaid in 3 equal annual instalments. Find each instalment.",
  "options": [
   "₹3,900",
   "₹3,400",
   "₹4,900",
   "₹4,400"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Amount due = ₹9,900x1.3 = ₹12,870; instalments with their interest total x[3 + 10x3x2/200] = 3.3x, so x = ₹12,870/3.3 = ₹3,900.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A loan of ₹8,600 at 5% simple interest per annum is to be repaid in 4 equal annual instalments. Find each instalment.",
  "options": [
   "₹2,600",
   "₹2,800",
   "₹2,200",
   "₹2,400"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Amount due = ₹8,600x1.2 = ₹10,320; instalments with their interest total x[4 + 5x4x3/200] = 4.3x, so x = ₹10,320/4.3 = ₹2,400.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A loan of ₹7,350 at 10% simple interest per annum is to be repaid in 2 equal annual instalments. Find each instalment.",
  "options": [
   "₹4,700",
   "₹4,200",
   "₹3,700",
   "₹5,200"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Amount due = ₹7,350x1.2 = ₹8,820; instalments with their interest total x[2 + 10x2x1/200] = 2.1x, so x = ₹8,820/2.1 = ₹4,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A loan of ₹21,000 at 10% compound interest per annum is repaid in 2 equal annual instalments. Find each instalment.",
  "options": [
   "₹11,100",
   "₹12,100",
   "₹14,100",
   "₹13,100"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Present value of instalments = x[1/1.1 + 1/1.1^2] = 210/121x = ₹21,000, so x = ₹12,100.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A loan of ₹11,000 at 20% compound interest per annum is repaid in 2 equal annual instalments. Find each instalment.",
  "options": [
   "₹7,700",
   "₹7,200",
   "₹8,200",
   "₹6,700"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Present value of instalments = x[1/1.2 + 1/1.2^2] = 55/36x = ₹11,000, so x = ₹7,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A borrower repays a loan in 3 equal annual instalments of ₹13,310 each at 10% compound interest per annum. How much did he borrow?",
  "options": [
   "₹35,100",
   "₹33,100",
   "₹37,100",
   "₹31,100"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Loan = present value of instalments = 13,310x[1/1.1 + 1/1.1^2 + 1/1.1^3] = ₹33,100.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹41,000 is divided into two parts. The simple interest on the first part at 10% per annum for 2 years equals the compound interest on the second part at 10% per annum for 2 years. Find the first part.",
  "options": [
   "₹25,000",
   "₹21,000",
   "₹23,000",
   "₹19,000"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: SI is 20% of part 1 and CI is 21% of part 2, so the parts are in ratio 21:20; first part = 41,000x21/41 = ₹21,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum of ₹48,000 is divided into two parts. The simple interest on the first part at 5% per annum for 3 years equals the compound interest on the second part at 10% per annum for 2 years. Find the first part.",
  "options": [
   "₹30,000",
   "₹32,000",
   "₹26,000",
   "₹28,000"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: SI is 15% of part 1 and CI is 21% of part 2, so the parts are in ratio 21:15; first part = 48,000x21/36 = ₹28,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "On a certain sum, the simple interest for 2 years is ₹2,000 and the compound interest exceeds the simple interest by ₹100. Find the rate per annum.",
  "options": [
   "10%",
   "9%",
   "12%",
   "11%"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: For 2 years, (CI - SI)/SI = R/200, so R = 100x200/2,000 = 10%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "₹12,100 invested at 10% simple interest per annum for 2 years grows to the same amount as another sum invested at 10% compound interest per annum for 2 years. Find the second sum.",
  "options": [
   "₹11,000",
   "₹12,000",
   "₹14,000",
   "₹13,000"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Common amount = 12,100x1.2 = ₹14,520; CI principal = 14,520/(1.1)^2 = ₹12,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount of ₹10,000 at 10% compound interest per annum for 1.5 years, compounded annually (interest for the fractional part taken as simple interest).",
  "options": [
   "₹11,550",
   "₹13,550",
   "₹12,550",
   "₹10,550"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Compound for 1 full year(s) then add half a year's simple interest: 10,000x(1.1)^1x1.05 = ₹11,550.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Find the amount of ₹20,000 at 10% compound interest per annum for 2.5 years, compounded annually (interest for the fractional part taken as simple interest).",
  "options": [
   "₹29,410",
   "₹25,410",
   "₹23,410",
   "₹27,410"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Compound for 2 full year(s) then add half a year's simple interest: 20,000x(1.1)^2x1.05 = ₹25,410.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The population of a town is now 60,500. If it has been growing at 10% per year, what was the population 2 years ago?",
  "options": [
   "45,000",
   "55,000",
   "60,000",
   "50,000"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Divide back by the growth factor: 60,500/(1.1)^2 = 50,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "After depreciating at 10% per year for 2 years, a machine is now worth ₹48,600. What was its original value?",
  "options": [
   "₹60,000",
   "₹55,000",
   "₹70,000",
   "₹65,000"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Divide back by the depreciation factor: 48,600/(0.9)^2 = ₹60,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Scheme A pays compound interest and scheme B pays simple interest, both at 10% per annum. How much more interest does ₹20,000 earn in scheme A than in scheme B in 2 years?",
  "options": [
   "₹180",
   "₹200",
   "₹220",
   "₹240"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: The excess is exactly CI - SI = P(R/100)^2 for 2 years = 20,000x(10/100)^2 = ₹200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "How much more interest does ₹10,000 earn in 1 year at 20% per annum compounded half-yearly than compounded annually?",
  "options": [
   "₹100",
   "₹90",
   "₹110",
   "₹120"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Half-yearly amount = 10,000x(1.1)^2 = ₹12,100; annually it is ₹12,000; difference = ₹100.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "Bank X offers 12% simple interest per annum and bank Y offers 10% compound interest per annum. On a deposit of ₹20,000 for 2 years, how much more interest does bank X pay than bank Y?",
  "options": [
   "₹700",
   "₹650",
   "₹600",
   "₹550"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: X pays 20,000x12x2/100 = ₹4,800; Y pays ₹4,200; difference = ₹600.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "On ₹15,000, how much more is the simple interest at 8% per annum for 3 years than the compound interest at 10% per annum for 2 years?",
  "options": [
   "₹400",
   "₹550",
   "₹500",
   "₹450"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: SI = 15,000x8x3/100 = ₹3,600; CI = ₹3,150; difference = ₹450.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum at compound interest amounts to ₹12,100 after 2 years and to ₹13,310 after 3 years. Find the rate of interest per annum.",
  "options": [
   "11%",
   "9%",
   "12%",
   "10%"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: One year's growth factor = 13,310/12,100 = 1.1, so the rate is 10%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum at compound interest amounts to ₹14,580 after 2 years and to ₹15,746.40 after 3 years. Find the rate of interest per annum.",
  "options": [
   "10%",
   "8%",
   "7%",
   "9%"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: One year's growth factor = 15,746.4/14,580 = 1.08, so the rate is 8%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The compound interest earned in the second year alone on a sum invested at 20% per annum is ₹1,320. Find the sum invested.",
  "options": [
   "₹6,000",
   "₹6,500",
   "₹5,500",
   "₹5,000"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: Second-year interest = P(1.2)^1x20/100 = ₹1,320, so P = ₹5,500.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "The compound interest earned in the third year alone on a sum invested at 10% per annum is ₹605. Find the sum invested.",
  "options": [
   "₹6,000",
   "₹5,000",
   "₹5,500",
   "₹4,500"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Third-year interest = P(1.1)^2x10/100 = ₹605, so P = ₹5,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A loan of ₹10,000 carries simple interest at 5% per annum for the first 2 years and at 10% per annum for the next 3 years. What total interest is paid over the 5 years?",
  "options": [
   "₹5,000",
   "₹4,000",
   "₹3,500",
   "₹4,500"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Add the two stretches: 10,000x5x2/100 + 10,000x10x3/100 = ₹1,000 + ₹3,000 = ₹4,000.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A loan of ₹15,000 carries simple interest at 6% per annum for the first 2 years and at 8% per annum for the next 2 years. What total interest is paid over the 4 years?",
  "options": [
   "₹4,200",
   "₹4,700",
   "₹5,200",
   "₹3,700"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: Add the two stretches: 15,000x6x2/100 + 15,000x8x2/100 = ₹1,800 + ₹2,400 = ₹4,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "₹30,000 is split in the ratio 2:1. The larger part earns 10% simple interest per annum and the smaller part 6% per annum. What is the total interest after 2 years?",
  "options": [
   "₹5,700",
   "₹6,200",
   "₹4,700",
   "₹5,200"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Parts are ₹20,000 and ₹10,000; interest = ₹4,000 + ₹1,200 = ₹5,200.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "₹10,000 is lent at 8% simple interest per annum and ₹15,000 at 12% per annum. What single average rate on the total sum gives the same interest in one year?",
  "options": [
   "9.4%",
   "12.4%",
   "11.4%",
   "10.4%"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: Total yearly interest = ₹800 + ₹1,800 = ₹2,600 on ₹25,000, so average rate = 2,600x100/25,000 = 10.4%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum doubles itself in 5 years at compound interest. In how many years will it become 8 times itself at the same rate?",
  "options": [
   "17 years",
   "14 years",
   "15 years",
   "16 years"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: 8 times means 3 doublings (2x2x2 = 8), taking 3x5 = 15 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "A sum doubles itself in 4 years at compound interest. In how many years will it become 16 times itself at the same rate?",
  "options": [
   "18 years",
   "14 years",
   "20 years",
   "16 years"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: 16 times means 4 doublings (2x2x2x2 = 16), taking 4x4 = 16 years.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the effective annual rate of interest corresponding to a nominal rate of 10% per annum compounded half-yearly?",
  "options": [
   "12.25%",
   "11.25%",
   "10.25%",
   "9.25%"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: Effective rate = [(1+10/200)^2 - 1]x100 = 10.25%.",
  "topic": "Simple & Compound Interest"
 },
 {
  "question": "What is the effective annual rate of interest corresponding to a nominal rate of 20% per annum compounded half-yearly?",
  "options": [
   "19%",
   "21%",
   "23%",
   "25%"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: Effective rate = [(1+20/200)^2 - 1]x100 = 21%.",
  "topic": "Simple & Compound Interest"
 }
],
 "number": [
 {
  "question": "What is the least number that must be added to 247 to make it exactly divisible by 9?",
  "options": [
   "5",
   "4",
   "6",
   "14"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: 247 leaves remainder 4 on division by 9, so add 9 - 4 = 5.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number that must be added to 356 to make it exactly divisible by 8?",
  "options": [
   "5",
   "4",
   "12",
   "6"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: 356 leaves remainder 4 on division by 8, so add 8 - 4 = 4.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number that must be added to 489 to make it exactly divisible by 11?",
  "options": [
   "5",
   "7",
   "6",
   "17"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: 489 leaves remainder 5 on division by 11, so add 11 - 5 = 6.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number that must be added to 573 to make it exactly divisible by 7?",
  "options": [
   "6",
   "2",
   "8",
   "1"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: 573 leaves remainder 6 on division by 7, so add 7 - 6 = 1.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number that must be added to 698 to make it exactly divisible by 12?",
  "options": [
   "10",
   "2",
   "11",
   "22"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: 698 leaves remainder 2 on division by 12, so add 12 - 2 = 10.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the HCF of 36 and 48?",
  "options": [
   "6",
   "12",
   "18",
   "24"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: 36 = 2^2 × 3^2 and 48 = 2^4 × 3; taking the common prime factors with the smaller powers gives HCF = 12.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the HCF of 54 and 72?",
  "options": [
   "12",
   "24",
   "18",
   "36"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: 54 = 2 × 3^3 and 72 = 2^3 × 3^2; taking the common prime factors with the smaller powers gives HCF = 18.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the HCF of 45 and 75?",
  "options": [
   "9",
   "21",
   "30",
   "15"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: 45 = 3^2 × 5 and 75 = 3 × 5^2; taking the common prime factors with the smaller powers gives HCF = 15.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the HCF of 56 and 84?",
  "options": [
   "28",
   "22",
   "34",
   "56"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: 56 = 2^3 × 7 and 84 = 2^2 × 3 × 7; taking the common prime factors with the smaller powers gives HCF = 28.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the HCF of 66 and 99?",
  "options": [
   "27",
   "33",
   "39",
   "66"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: 66 = 2 × 3 × 11 and 99 = 3^2 × 11; taking the common prime factors with the smaller powers gives HCF = 33.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 7^23?",
  "options": [
   "4",
   "6",
   "3",
   "0"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: unit digits of powers of 7 cycle as 7, 9, 3, 1 (length 4); 23 gives position 3 in the cycle, so the unit digit is 3.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 3^47?",
  "options": [
   "8",
   "0",
   "4",
   "7"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: unit digits of powers of 3 cycle as 3, 9, 7, 1 (length 4); 47 gives position 3 in the cycle, so the unit digit is 7.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 9^31?",
  "options": [
   "9",
   "0",
   "2",
   "6"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: unit digits of powers of 9 cycle as 9, 1 (length 2); 31 gives position 1 in the cycle, so the unit digit is 9.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 8^26?",
  "options": [
   "5",
   "4",
   "7",
   "1"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: unit digits of powers of 8 cycle as 8, 4, 2, 6 (length 4); 26 gives position 2 in the cycle, so the unit digit is 4.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 6^58?",
  "options": [
   "7",
   "9",
   "6",
   "3"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: unit digits of powers of 6 cycle as 6 (length 1); 58 gives position 1 in the cycle, so the unit digit is 6.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of 3/8 + 5/12?",
  "options": [
   "2/5",
   "17/24",
   "19/12",
   "19/24"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: use the common denominator 24: 3/8 + 5/12 = 19/24.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of 5/6 - 3/8?",
  "options": [
   "11/24",
   "1/7",
   "3/8",
   "11/12"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: use the common denominator 24: 5/6 - 3/8 = 11/24.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of 7/12 + 5/18?",
  "options": [
   "2/5",
   "31/36",
   "29/36",
   "31/18"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: use the common denominator 36: 7/12 + 5/18 = 31/36.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of 9/10 - 4/15?",
  "options": [
   "1/5",
   "17/30",
   "19/30",
   "19/15"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: use the common denominator 30: 9/10 - 4/15 = 19/30.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of 11/15 + 2/9?",
  "options": [
   "13/24",
   "41/45",
   "86/45",
   "43/45"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: use the common denominator 45: 11/15 + 2/9 = 43/45.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 18 + 6 × 4 - 20 ÷ 5.",
  "options": [
   "38",
   "30",
   "44",
   "50"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: by BODMAS do multiplication and division first: 18 + 24 - 4 = 38.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 25 + 7 × 3 - 36 ÷ 6.",
  "options": [
   "32",
   "40",
   "46",
   "52"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: by BODMAS do multiplication and division first: 25 + 21 - 6 = 40.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 14 + 9 × 2 - 28 ÷ 7.",
  "options": [
   "20",
   "34",
   "28",
   "40"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: by BODMAS do multiplication and division first: 14 + 18 - 4 = 28.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 32 + 5 × 6 - 45 ÷ 9.",
  "options": [
   "49",
   "63",
   "69",
   "57"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: by BODMAS do multiplication and division first: 32 + 30 - 5 = 57.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 21 + 8 × 3 - 16 ÷ 4.",
  "options": [
   "41",
   "33",
   "47",
   "53"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: by BODMAS do multiplication and division first: 21 + 24 - 4 = 41.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of √144 + ∛27?",
  "options": [
   "13",
   "15",
   "17",
   "19"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: √144 = 12 and ∛27 = 3, so the sum is 12 + 3 = 15.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of √225 + ∛64?",
  "options": [
   "17",
   "21",
   "19",
   "23"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shortcut: √225 = 15 and ∛64 = 4, so the sum is 15 + 4 = 19.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of √196 + ∛125?",
  "options": [
   "17",
   "21",
   "23",
   "19"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shortcut: √196 = 14 and ∛125 = 5, so the sum is 14 + 5 = 19.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of √256 + ∛216?",
  "options": [
   "22",
   "20",
   "24",
   "26"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Shortcut: √256 = 16 and ∛216 = 6, so the sum is 16 + 6 = 22.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the value of √324 + ∛343?",
  "options": [
   "23",
   "25",
   "27",
   "29"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shortcut: √324 = 18 and ∛343 = 7, so the sum is 18 + 7 = 25.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 2^25 is divided by 7?",
  "options": [
   "3",
   "4",
   "2",
   "6"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: remainders of powers of 2 on division by 7 cycle as 2, 4, 1 (length 3); exponent 25 gives position 1, so the remainder is 2.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 3^20 is divided by 8?",
  "options": [
   "2",
   "3",
   "5",
   "1"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: remainders of powers of 3 on division by 8 cycle as 3, 1 (length 2); exponent 20 gives position 2, so the remainder is 1.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 5^17 is divided by 6?",
  "options": [
   "5",
   "0",
   "1",
   "3"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: remainders of powers of 5 on division by 6 cycle as 5, 1 (length 2); exponent 17 gives position 1, so the remainder is 5.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 7^22 is divided by 9?",
  "options": [
   "8",
   "7",
   "0",
   "2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: remainders of powers of 7 on division by 9 cycle as 7, 4, 1 (length 3); exponent 22 gives position 1, so the remainder is 7.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 4^15 is divided by 7?",
  "options": [
   "2",
   "3",
   "1",
   "5"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: remainders of powers of 4 on division by 7 cycle as 4, 2, 1 (length 3); exponent 15 gives position 3, so the remainder is 1.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number which, when divided by 12, 18, 24, leaves a remainder of 5 in each case?",
  "options": [
   "72",
   "67",
   "82",
   "77"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: LCM of 12, 18, 24 is 72, so the least such number is 72 + 5 = 77.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number which, when divided by 15, 20, 25, leaves a remainder of 7 in each case?",
  "options": [
   "307",
   "300",
   "293",
   "314"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: LCM of 15, 20, 25 is 300, so the least such number is 300 + 7 = 307.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number which, when divided by 16, 24, 36, leaves a remainder of 9 in each case?",
  "options": [
   "144",
   "153",
   "135",
   "162"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: LCM of 16, 24, 36 is 144, so the least such number is 144 + 9 = 153.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number which, when divided by 18, 27, 36, leaves a remainder of 11 in each case?",
  "options": [
   "108",
   "97",
   "119",
   "130"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: LCM of 18, 27, 36 is 108, so the least such number is 108 + 11 = 119.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the least number which, when divided by 20, 30, 45, leaves a remainder of 13 in each case?",
  "options": [
   "180",
   "167",
   "206",
   "193"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: LCM of 20, 30, 45 is 180, so the least such number is 180 + 13 = 193.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the numbers 211, 221, 247, 289 is a prime number?",
  "options": [
   "211",
   "221",
   "247",
   "289"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: test divisibility by primes up to the square root: 221 = 13 × 17; 247 = 13 × 19; 289 = 17^2, while 211 has no divisor other than 1 and itself.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the numbers 227, 253, 299, 323 is a prime number?",
  "options": [
   "253",
   "227",
   "299",
   "323"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: test divisibility by primes up to the square root: 253 = 11 × 23; 299 = 13 × 23; 323 = 17 × 19, while 227 has no divisor other than 1 and itself.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the numbers 239, 259, 287, 341 is a prime number?",
  "options": [
   "259",
   "287",
   "239",
   "341"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: test divisibility by primes up to the square root: 259 = 7 × 37; 287 = 7 × 41; 341 = 11 × 31, while 239 has no divisor other than 1 and itself.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the numbers 271, 301, 319, 361 is a prime number?",
  "options": [
   "301",
   "319",
   "361",
   "271"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: test divisibility by primes up to the square root: 301 = 7 × 43; 319 = 11 × 29; 361 = 19^2, while 271 has no divisor other than 1 and itself.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the numbers 307, 377, 391, 403 is a prime number?",
  "options": [
   "307",
   "377",
   "391",
   "403"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: test divisibility by primes up to the square root: 377 = 13 × 29; 391 = 17 × 23; 403 = 13 × 31, while 307 has no divisor other than 1 and itself.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the fractions 5/8, 7/12, 3/5, 11/18 is the largest?",
  "options": [
   "7/12",
   "5/8",
   "3/5",
   "11/18"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: compare decimal values (or cross-multiply): 5/8 ≈ 0.625, 7/12 ≈ 0.583, 3/5 ≈ 0.600, 11/18 ≈ 0.611; the largest is 5/8.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the fractions 7/9, 5/7, 9/13, 11/15 is the largest?",
  "options": [
   "5/7",
   "9/13",
   "7/9",
   "11/15"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: compare decimal values (or cross-multiply): 7/9 ≈ 0.778, 5/7 ≈ 0.714, 9/13 ≈ 0.692, 11/15 ≈ 0.733; the largest is 7/9.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the fractions 13/16, 7/9, 11/14, 17/21 is the largest?",
  "options": [
   "7/9",
   "11/14",
   "17/21",
   "13/16"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: compare decimal values (or cross-multiply): 13/16 ≈ 0.812, 7/9 ≈ 0.778, 11/14 ≈ 0.786, 17/21 ≈ 0.810; the largest is 13/16.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the fractions 9/11, 13/17, 7/9, 15/19 is the largest?",
  "options": [
   "9/11",
   "13/17",
   "7/9",
   "15/19"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: compare decimal values (or cross-multiply): 9/11 ≈ 0.818, 13/17 ≈ 0.765, 7/9 ≈ 0.778, 15/19 ≈ 0.789; the largest is 9/11.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Which of the fractions 11/13, 17/21, 13/16, 19/23 is the largest?",
  "options": [
   "17/21",
   "11/13",
   "13/16",
   "19/23"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: compare decimal values (or cross-multiply): 11/13 ≈ 0.846, 17/21 ≈ 0.810, 13/16 ≈ 0.812, 19/23 ≈ 0.826; the largest is 11/13.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The recurring decimal 0.2727... (the digits 27 repeat forever) is equal to which fraction?",
  "options": [
   "27/100",
   "1/4",
   "3/11",
   "2/7"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: a 2-digit repeat goes over 2 nines: 27/99 = 3/11.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The recurring decimal 0.3636... (the digits 36 repeat forever) is equal to which fraction?",
  "options": [
   "9/25",
   "1/3",
   "4/9",
   "4/11"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: a 2-digit repeat goes over 2 nines: 36/99 = 4/11.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The recurring decimal 0.123123... (the digits 123 repeat forever) is equal to which fraction?",
  "options": [
   "41/333",
   "123/1000",
   "1/8",
   "41/330"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: a 3-digit repeat goes over 3 nines: 123/999 = 41/333.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The recurring decimal 0.4545... (the digits 45 repeat forever) is equal to which fraction?",
  "options": [
   "9/20",
   "5/11",
   "4/9",
   "1/2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: a 2-digit repeat goes over 2 nines: 45/99 = 5/11.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The recurring decimal 0.216216... (the digits 216 repeat forever) is equal to which fraction?",
  "options": [
   "27/125",
   "1/5",
   "8/37",
   "8/33"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: a 3-digit repeat goes over 3 nines: 216/999 = 8/37.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of 5 consecutive natural numbers is 145. What is the largest of these numbers?",
  "options": [
   "29",
   "30",
   "32",
   "31"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: the middle number is the average, 145/5 = 29; stepping up by 1 for 2 terms gives the largest, 31.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of 5 consecutive odd numbers is 185. What is the largest of these numbers?",
  "options": [
   "41",
   "37",
   "39",
   "43"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: the middle number is the average, 185/5 = 37; stepping up by 2 for 2 terms gives the largest, 41.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of 5 consecutive even numbers is 210. What is the largest of these numbers?",
  "options": [
   "42",
   "46",
   "44",
   "48"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: the middle number is the average, 210/5 = 42; stepping up by 2 for 2 terms gives the largest, 46.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of 7 consecutive natural numbers is 196. What is the largest of these numbers?",
  "options": [
   "28",
   "30",
   "31",
   "32"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: the middle number is the average, 196/7 = 28; stepping up by 1 for 3 terms gives the largest, 31.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of 7 consecutive odd numbers is 259. What is the largest of these numbers?",
  "options": [
   "37",
   "41",
   "45",
   "43"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: the middle number is the average, 259/7 = 37; stepping up by 2 for 3 terms gives the largest, 43.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of the digits of a two-digit number is 10. When the digits are reversed, the new number is 36 more than the original number. What is the original number?",
  "options": [
   "37",
   "73",
   "28",
   "46"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: reversal changes the number by 9 × (units - tens), so units - tens = 36/9 = 4; with digit sum 10 this gives tens = 3, units = 7, i.e. 37.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of the digits of a two-digit number is 12. When the digits are reversed, the new number is 36 more than the original number. What is the original number?",
  "options": [
   "84",
   "48",
   "39",
   "57"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: reversal changes the number by 9 × (units - tens), so units - tens = 36/9 = 4; with digit sum 12 this gives tens = 4, units = 8, i.e. 48.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of the digits of a two-digit number is 11. When the digits are reversed, the new number is 63 more than the original number. What is the original number?",
  "options": [
   "92",
   "20",
   "29",
   "38"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: reversal changes the number by 9 × (units - tens), so units - tens = 63/9 = 7; with digit sum 11 this gives tens = 2, units = 9, i.e. 29.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of the digits of a two-digit number is 13. When the digits are reversed, the new number is 27 more than the original number. What is the original number?",
  "options": [
   "85",
   "49",
   "67",
   "58"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: reversal changes the number by 9 × (units - tens), so units - tens = 27/9 = 3; with digit sum 13 this gives tens = 5, units = 8, i.e. 58.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "The sum of the digits of a two-digit number is 15. When the digits are reversed, the new number is 27 more than the original number. What is the original number?",
  "options": [
   "69",
   "96",
   "60",
   "78"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: reversal changes the number by 9 × (units - tens), so units - tens = 27/9 = 3; with digit sum 15 this gives tens = 6, units = 9, i.e. 69.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "If the number 8x35 is exactly divisible by 11, what is the value of the digit x?",
  "options": [
   "7",
   "6",
   "9",
   "3"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: for divisibility by 11 the difference between the sums of digits in alternate places must be 0 or a multiple of 11; this holds only for x = 6, giving 8635.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "If the number 7x42 is exactly divisible by 11, what is the value of the digit x?",
  "options": [
   "0",
   "2",
   "9",
   "6"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Shortcut: for divisibility by 11 the difference between the sums of digits in alternate places must be 0 or a multiple of 11; this holds only for x = 9, giving 7942.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "If the number 9x18 is exactly divisible by 11, what is the value of the digit x?",
  "options": [
   "3",
   "5",
   "9",
   "2"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Shortcut: for divisibility by 11 the difference between the sums of digits in alternate places must be 0 or a multiple of 11; this holds only for x = 2, giving 9218.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "If the number 5x64 is exactly divisible by 11, what is the value of the digit x?",
  "options": [
   "7",
   "8",
   "0",
   "4"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shortcut: for divisibility by 11 the difference between the sums of digits in alternate places must be 0 or a multiple of 11; this holds only for x = 7, giving 5764.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "If the number 73x5 is exactly divisible by 11, what is the value of the digit x?",
  "options": [
   "2",
   "1",
   "4",
   "8"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Shortcut: for divisibility by 11 the difference between the sums of digits in alternate places must be 0 or a multiple of 11; this holds only for x = 1, giving 7315.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 2^30 + 3^20 is divided by 7?",
  "options": [
   "4",
   "5",
   "3",
   "0"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: reduce each power modulo 7 using cyclicity: 2^30 leaves 1 and 3^20 leaves 2, so the sum leaves (1 + 2) mod 7 = 3.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 5^25 + 7^15 is divided by 8?",
  "options": [
   "5",
   "6",
   "0",
   "4"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: reduce each power modulo 8 using cyclicity: 5^25 leaves 5 and 7^15 leaves 7, so the sum leaves (5 + 7) mod 8 = 4.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 3^26 + 5^18 is divided by 7?",
  "options": [
   "3",
   "4",
   "5",
   "0"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: reduce each power modulo 7 using cyclicity: 3^26 leaves 2 and 5^18 leaves 1, so the sum leaves (2 + 1) mod 7 = 3.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 4^20 + 6^14 is divided by 9?",
  "options": [
   "8",
   "7",
   "0",
   "2"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: reduce each power modulo 9 using cyclicity: 4^20 leaves 7 and 6^14 leaves 0, so the sum leaves (7 + 0) mod 9 = 7.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the remainder when 7^31 + 8^20 is divided by 9?",
  "options": [
   "0",
   "1",
   "8",
   "3"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: reduce each power modulo 9 using cyclicity: 7^31 leaves 7 and 8^20 leaves 1, so the sum leaves (7 + 1) mod 9 = 8.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the largest number which divides 257, 405 and 481 leaving remainders 5, 9 and 13 respectively?",
  "options": [
   "18",
   "30",
   "42",
   "36"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: subtract the remainders and take the HCF: HCF(252, 396, 468) = 36.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the largest number which divides 258, 374 and 491 leaving remainders 6, 10 and 15 respectively?",
  "options": [
   "28",
   "14",
   "22",
   "34"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: subtract the remainders and take the HCF: HCF(252, 364, 476) = 28.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the largest number which divides 218, 476 and 692 leaving remainders 8, 14 and 20 respectively?",
  "options": [
   "21",
   "42",
   "36",
   "48"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: subtract the remainders and take the HCF: HCF(210, 462, 672) = 42.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the largest number which divides 326, 557 and 878 leaving remainders 11, 17 and 23 respectively?",
  "options": [
   "22",
   "39",
   "45",
   "51"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: subtract the remainders and take the HCF: HCF(315, 540, 855) = 45.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the largest number which divides 283, 613 and 781 leaving remainders 13, 19 and 25 respectively?",
  "options": [
   "27",
   "48",
   "60",
   "54"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: subtract the remainders and take the HCF: HCF(270, 594, 756) = 54.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "How many even positive factors does 288 have?",
  "options": [
   "15",
   "18",
   "12",
   "19"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: 288 = 2^5 × 3^2, so it has 18 factors in all, of which 3 are odd; even factors = 18 - 3 = 15.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "How many even positive factors does 504 have?",
  "options": [
   "24",
   "18",
   "15",
   "22"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: 504 = 2^3 × 3^2 × 7, so it has 24 factors in all, of which 6 are odd; even factors = 24 - 6 = 18.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "How many even positive factors does 840 have?",
  "options": [
   "32",
   "21",
   "24",
   "28"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: 840 = 2^3 × 3 × 5 × 7, so it has 32 factors in all, of which 8 are odd; even factors = 32 - 8 = 24.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "How many even positive factors does 1152 have?",
  "options": [
   "24",
   "18",
   "25",
   "21"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: 1152 = 2^7 × 3^2, so it has 24 factors in all, of which 3 are odd; even factors = 24 - 3 = 21.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "How many even positive factors does 1680 have?",
  "options": [
   "32",
   "40",
   "29",
   "36"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: 1680 = 2^4 × 3 × 5 × 7, so it has 40 factors in all, of which 8 are odd; even factors = 40 - 8 = 32.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 1 + 1/[2 + 1/(3 + 1/4)].",
  "options": [
   "30/43",
   "43/30",
   "19/15",
   "8/5"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: work from the innermost bracket outwards: 3 + 1/4 = 13/4, then 2 + 4/13 = 30/13, so the value is 1 + 13/30 = 43/30.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 2 + 1/[1 + 1/(4 + 1/3)].",
  "options": [
   "16/45",
   "127/48",
   "45/16",
   "143/48"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: work from the innermost bracket outwards: 4 + 1/3 = 13/3, then 1 + 3/13 = 16/13, so the value is 2 + 13/16 = 45/16.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 1 + 1/[3 + 1/(2 + 1/5)].",
  "options": [
   "38/49",
   "64/57",
   "83/57",
   "49/38"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: work from the innermost bracket outwards: 2 + 1/5 = 11/5, then 3 + 5/11 = 38/11, so the value is 1 + 11/38 = 49/38.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 3 + 1/[2 + 1/(1 + 1/4)].",
  "options": [
   "47/14",
   "14/47",
   "67/21",
   "74/21"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: work from the innermost bracket outwards: 1 + 1/4 = 5/4, then 2 + 4/5 = 14/5, so the value is 3 + 5/14 = 47/14.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "Simplify: 2 + 1/[3 + 1/(1 + 1/6)].",
  "options": [
   "27/61",
   "61/27",
   "113/54",
   "131/54"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: work from the innermost bracket outwards: 1 + 1/6 = 7/6, then 3 + 6/7 = 27/7, so the value is 2 + 7/27 = 61/27.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the smallest natural number by which 72 must be multiplied so that the product is a perfect cube?",
  "options": [
   "2",
   "6",
   "3",
   "9"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: 72 = 2^3 × 3^2; raise every exponent to the next multiple of 3, which needs a multiplier of 3.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the smallest natural number by which 180 must be multiplied so that the product is a perfect cube?",
  "options": [
   "30",
   "50",
   "75",
   "150"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: 180 = 2^2 × 3^2 × 5; raise every exponent to the next multiple of 3, which needs a multiplier of 150.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the smallest natural number by which 392 must be multiplied so that the product is a perfect cube?",
  "options": [
   "7",
   "2",
   "14",
   "49"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: 392 = 2^3 × 7^2; raise every exponent to the next multiple of 3, which needs a multiplier of 7.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the smallest natural number by which 675 must be multiplied so that the product is a perfect cube?",
  "options": [
   "3",
   "5",
   "15",
   "25"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: 675 = 3^3 × 5^2; raise every exponent to the next multiple of 3, which needs a multiplier of 5.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the smallest natural number by which 1029 must be multiplied so that the product is a perfect cube?",
  "options": [
   "3",
   "27",
   "9",
   "81"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: 1029 = 3 × 7^3; raise every exponent to the next multiple of 3, which needs a multiplier of 9.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 7^45 + 8^32?",
  "options": [
   "4",
   "6",
   "0",
   "3"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: by cyclicity 7^45 ends in 7 and 8^32 ends in 6, so the sum ends in (7 + 6) mod 10 = 3.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 3^57 + 9^24?",
  "options": [
   "4",
   "5",
   "7",
   "1"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shortcut: by cyclicity 3^57 ends in 3 and 9^24 ends in 1, so the sum ends in (3 + 1) mod 10 = 4.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 6^38 + 7^29?",
  "options": [
   "4",
   "3",
   "6",
   "0"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shortcut: by cyclicity 6^38 ends in 6 and 7^29 ends in 7, so the sum ends in (6 + 7) mod 10 = 3.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 8^41 + 9^35?",
  "options": [
   "8",
   "0",
   "7",
   "4"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shortcut: by cyclicity 8^41 ends in 8 and 9^35 ends in 9, so the sum ends in (8 + 9) mod 10 = 7.",
  "topic": "Number System, Fractions & Decimals"
 },
 {
  "question": "What is the unit digit of 4^33 + 7^46?",
  "options": [
   "4",
   "6",
   "0",
   "3"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shortcut: by cyclicity 4^33 ends in 4 and 7^46 ends in 9, so the sum ends in (4 + 9) mod 10 = 3.",
  "topic": "Number System, Fractions & Decimals"
 }
],
 "algebra": [
 {
  "question": "If x + 1/x = 4, then x² + 1/x² = ?",
  "options": [
   "20",
   "14",
   "18",
   "11"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Square both sides: x² + 1/x² + 2 = 4², so x² + 1/x² = 16 - 2 = 14.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The sum of the roots of x³ - 13x² + 16x - 15 = 0 is:",
  "options": [
   "15",
   "13",
   "16",
   "7"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "For x³ + ax² + bx + c = 0, sum of roots = -a = 13.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The larger root of x² - 14x + 40 = 0 is:",
  "options": [
   "10",
   "8",
   "14",
   "12"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "x² - 14x + 40 = (x - 4)(x - 10), so the roots are 4 and 10; the larger is 10.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The difference between the roots of x² - 11x + 28 = 0 is:",
  "options": [
   "4",
   "6",
   "2",
   "3"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "(α - β)² = (α + β)² - 4αβ = 11² - 4×28 = 9, so |α - β| = 3.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 5^(2x - 2) = 5¹⁸, then x = ?",
  "options": [
   "13",
   "8",
   "11",
   "10"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Equal bases give equal exponents: 2x - 2 = 18, so 2x = 20 and x = 10.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + 1/x = 6, then x³ + 1/x³ = ?",
  "options": [
   "236",
   "216",
   "179",
   "198"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 6³ - 3×6 = 198.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 2x + 2y = 34 and x - 5y = -25, then y = ?",
  "options": [
   "5",
   "8",
   "7",
   "3"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Eliminating the other variable (or checking the pair x = 10, y = 7 in both equations) gives y = 7.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 3x - 6 = 2x - 10, then x = ?",
  "options": [
   "-4",
   "-2",
   "-8",
   "-6"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Bring x terms together: 1x = -4, so x = -4.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "On rationalising the denominator, 1/(√10 + √5) becomes:",
  "options": [
   "(√5 - √10)/5",
   "(√10 - √5)/15",
   "(√10 - √5)/5",
   "(√10 + √5)/5"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Multiply numerator and denominator by (√10 - √5): denominator becomes 10 - 5 = 5, giving (√10 - √5)/5.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a - b = 3 and ab = 10, then a³ - b³ = ?",
  "options": [
   "137",
   "106",
   "139",
   "117"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "a³ - b³ = (a - b)³ + 3ab(a - b) = 3³ + 3×10×3 = 117.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If α and β are the roots of x² - 19x + 90 = 0, then α³ + β³ = ?",
  "options": [
   "1672",
   "1615",
   "1729",
   "1786"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "α + β = 19, αβ = 90; α³ + β³ = (α + β)³ - 3αβ(α + β) = 19³ - 3×90×19 = 1729.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "(√3 + √7)² = ?",
  "options": [
   "4 + 2√21",
   "10 + √21",
   "10 + 2√10",
   "10 + 2√21"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "(√3 + √7)² = 3 + 7 + 2√(3×7) = 10 + 2√21.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If √x + 1/√x = 7, then x² + 1/x² = ?",
  "options": [
   "2112",
   "2113",
   "2301",
   "2207"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Squaring gives x + 1/x = 7² - 2 = 47; squaring again, x² + 1/x² = 47² - 2 = 2207.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x - 1/x = 4, then x² + 1/x² = ?",
  "options": [
   "18",
   "14",
   "12",
   "15"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Square both sides: x² + 1/x² - 2 = 4², so x² + 1/x² = 16 + 2 = 18.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If (x - 5) is a factor of x³ + kx² + 6x - 55, then k = ?",
  "options": [
   "-4",
   "-6",
   "-1",
   "0"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "x = 5 must satisfy the equation: 5³ + 25k + 30 - 55 = 0, so 25k = -100 and k = -4.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + 1/x = 3, then x⁵ + 1/x⁵ = ?",
  "options": [
   "141",
   "161",
   "177",
   "123"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "x² + 1/x² = 7 and x³ + 1/x³ = 18. Their product is (x⁵ + 1/x⁵) + (x + 1/x), so x⁵ + 1/x⁵ = 7×18 - 3 = 123.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 5 and ab = 6, then a³ + b³ = ?",
  "options": [
   "71",
   "35",
   "89",
   "54"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "a³ + b³ = (a + b)³ - 3ab(a + b) = 5³ - 3×6×5 = 35.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 10 and ab = 25, then a⁴ + b⁴ = ?",
  "options": [
   "1199",
   "1400",
   "1301",
   "1250"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "a² + b² = 10² - 2×25 = 50; then a⁴ + b⁴ = (a² + b²)² - 2(ab)² = 50² - 2×25² = 1250.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + y = 20 and x - y = 10, then x² + y² = ?",
  "options": [
   "292",
   "271",
   "250",
   "230"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "x² + y² = [(x + y)² + (x - y)²]/2 = [20² + 10²]/2 = 250.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "(6 + √2)(6 - √2) = ?",
  "options": [
   "30",
   "34",
   "40",
   "37"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "(a + b)(a - b) = a² - b², so the product is 6² - 2 = 34.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If (x - 4) is a factor of x² + kx - 44, then k = ?",
  "options": [
   "5",
   "3",
   "7",
   "10"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "x = 4 is a root: 4² + 4k - 44 = 0 gives 4k = 28, so k = 7.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If √x + 1/√x = 6, then x² + 1/x² = ?",
  "options": [
   "1290",
   "1154",
   "1292",
   "950"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Squaring gives x + 1/x = 6² - 2 = 34; squaring again, x² + 1/x² = 34² - 2 = 1154.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "When x³ + kx² + 9x - 9 is divided by (x - 3), the remainder is 81. Then k = ?",
  "options": [
   "6",
   "4",
   "0",
   "3"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "By the remainder theorem, substituting x = 3 gives 81: 3³ + 9k + 27 - 9 = 81, so k = 4.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If α and β are the roots of x² - 12x + 32 = 0, then α² + β² = ?",
  "options": [
   "68",
   "44",
   "80",
   "54"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "α + β = 12 and αβ = 32, so α² + β² = (α + β)² - 2αβ = 12² - 2×32 = 80.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "(81)^(3/2) = ?",
  "options": [
   "647",
   "729",
   "565",
   "811"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "(81)^(3/2) = (√81)³ = 9³ = 729.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If α and β are the roots of x² - 5x + 6 = 0, then α³ + β³ = ?",
  "options": [
   "35",
   "3",
   "80",
   "19"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "α + β = 5, αβ = 6; α³ + β³ = (α + β)³ - 3αβ(α + β) = 5³ - 3×6×5 = 35.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 27 and ab = 182, then a² + b² = ?",
  "options": [
   "365",
   "509",
   "292",
   "219"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "a² + b² = (a + b)² - 2ab = 27² - 2×182 = 365.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The remainder when x³ + 3x² + 5x + 3 is divided by (x + 4) is:",
  "options": [
   "1",
   "-33",
   "-16",
   "-67"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Remainder theorem: substitute x = -4: (-4)³ + 3×4² - 20 + 3 = -33.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "On rationalising the denominator, 1/(√5 + √3) becomes:",
  "options": [
   "(√5 - √3)/8",
   "(√5 - √3)/2",
   "(√3 - √5)/2",
   "(√5 + √3)/2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Multiply numerator and denominator by (√5 - √3): denominator becomes 5 - 3 = 2, giving (√5 - √3)/2.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a/b + b/a = 7, then a²/b² + b²/a² = ?",
  "options": [
   "45",
   "47",
   "44",
   "53"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Let t = a/b. Then t + 1/t = 7, so t² + 1/t² = 7² - 2 = 47.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The remainder when x³ + 4x² - 6x + 11 is divided by (x + 3) is:",
  "options": [
   "11",
   "38",
   "48",
   "20"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Remainder theorem: substitute x = -3: (-3)³ + 4×3² + 18 + 11 = 38.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 19 and ab = 88, then a³ + b³ = ?",
  "options": [
   "2014",
   "1957",
   "1843",
   "1672"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "a³ + b³ = (a + b)³ - 3ab(a + b) = 19³ - 3×88×19 = 1843.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The simplest form of √567 is:",
  "options": [
   "8√7",
   "9√8",
   "9√7",
   "10√7"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "√567 = √(9² × 7) = 9√7.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a - b = 5 and ab = 36, then a³ - b³ = ?",
  "options": [
   "680",
   "681",
   "665",
   "695"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "a³ - b³ = (a - b)³ + 3ab(a - b) = 5³ + 3×36×5 = 665.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If xy = 52, then (x + y)² - (x - y)² = ?",
  "options": [
   "182",
   "208",
   "181",
   "156"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "(x + y)² - (x - y)² = 4xy = 4 × 52 = 208.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If α and β are the roots of x² - 14x + 45 = 0, then 1/α + 1/β = ?",
  "options": [
   "14/59",
   "45/14",
   "1/3",
   "14/45"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "1/α + 1/β = (α + β)/(αβ) = 14/45 = 14/45.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + y = 19 and x - y = 9, then x² + y² = ?",
  "options": [
   "241",
   "221",
   "259",
   "183"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "x² + y² = [(x + y)² + (x - y)²]/2 = [19² + 9²]/2 = 221.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "√(13 + 2√22) simplifies to:",
  "options": [
   "(√11 + √2)/2",
   "√13 + √22",
   "√11 + √2",
   "√11 - √2"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "13 = 11 + 2 and 22 = 11 × 2, so 13 + 2√22 = (√11 + √2)² and its square root is √11 + √2.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If α, β and γ are the roots of x³ - 8x² + 33x - 24 = 0, then αβ + βγ + γα = ?",
  "options": [
   "42",
   "49",
   "25",
   "33"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "For x³ + ax² + bx + c = 0, αβ + βγ + γα = b = 33.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If (x - 7) is a factor of x² + kx - 14, then k = ?",
  "options": [
   "-1",
   "-3",
   "-8",
   "-5"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "x = 7 is a root: 7² + 7k - 14 = 0 gives 7k = -35, so k = -5.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + 1/x = 7, then x⁴ + 1/x⁴ = ?",
  "options": [
   "2207",
   "2301",
   "2302",
   "2019"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "x² + 1/x² = 7² - 2 = 47; squaring again, x⁴ + 1/x⁴ = 47² - 2 = 2207.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "√1014 ÷ √6 = ?",
  "options": [
   "15",
   "10",
   "13",
   "14"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "√1014 ÷ √6 = √(1014/6) = √169 = 13.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a/b + b/a = 3, then a²/b² + b²/a² = ?",
  "options": [
   "4",
   "7",
   "9",
   "1"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Let t = a/b. Then t + 1/t = 3, so t² + 1/t² = 3² - 2 = 7.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "√98 ÷ √2 = ?",
  "options": [
   "7",
   "8",
   "4",
   "5"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "√98 ÷ √2 = √(98/2) = √49 = 7.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "(12 + √2)(12 - √2) = ?",
  "options": [
   "139",
   "150",
   "142",
   "146"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "(a + b)(a - b) = a² - b², so the product is 12² - 2 = 142.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b + c = 0 and abc = 26, then a³ + b³ + c³ = ?",
  "options": [
   "78",
   "64",
   "52",
   "39"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "When a + b + c = 0, a³ + b³ + c³ = 3abc = 3 × 26 = 78.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 17 and ab = 70, then a² + b² = ?",
  "options": [
   "149",
   "205",
   "120",
   "93"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "a² + b² = (a + b)² - 2ab = 17² - 2×70 = 149.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "(36)^(3/2) = ?",
  "options": [
   "216",
   "252",
   "180",
   "290"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "(36)^(3/2) = (√36)³ = 6³ = 216.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The sum of the roots of x³ - 9x² + 8x - 16 = 0 is:",
  "options": [
   "5",
   "15",
   "9",
   "13"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "For x³ + ax² + bx + c = 0, sum of roots = -a = 9.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + y = 13 and x - y = 1, then x² + y² = ?",
  "options": [
   "57",
   "99",
   "124",
   "85"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "x² + y² = [(x + y)² + (x - y)²]/2 = [13² + 1²]/2 = 85.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If (x - 4) is a factor of x² + kx - 4, then k = ?",
  "options": [
   "-4",
   "-7",
   "-5",
   "-3"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "x = 4 is a root: 4² + 4k - 4 = 0 gives 4k = -12, so k = -3.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "1/(√13 + √11) + 1/(√13 - √11) = ?",
  "options": [
   "√11",
   "2√11",
   "2√13",
   "√13"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Common denominator is 13 - 11 = 2; numerator is (√13 - √11) + (√13 + √11) = 2√13, so the value is √13.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + 1/x = 6, then x⁴ + 1/x⁴ = ?",
  "options": [
   "1290",
   "1086",
   "1154",
   "1292"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "x² + 1/x² = 6² - 2 = 34; squaring again, x⁴ + 1/x⁴ = 34² - 2 = 1154.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "(√7 + √2)² = ?",
  "options": [
   "5 + 2√14",
   "9 + √14",
   "9 + 2√9",
   "9 + 2√14"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "(√7 + √2)² = 7 + 2 + 2√(7×2) = 9 + 2√14.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If α and β are the roots of x² - 21x + 108 = 0, then 1/α + 1/β = ?",
  "options": [
   "7/43",
   "36/7",
   "7/36",
   "11/54"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "1/α + 1/β = (α + β)/(αβ) = 21/108 = 7/36.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The simplest form of √245 is:",
  "options": [
   "8√5",
   "7√6",
   "7√5",
   "6√5"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "√245 = √(7² × 5) = 7√5.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "√(12 + 2√20) simplifies to:",
  "options": [
   "(√10 + √2)/2",
   "√10 - √2",
   "√10 + √2",
   "√12 + √20"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "12 = 10 + 2 and 20 = 10 × 2, so 12 + 2√20 = (√10 + √2)² and its square root is √10 + √2.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The discriminant of 3x² + 12x + 6 = 0 is:",
  "options": [
   "72",
   "0",
   "-2",
   "180"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Discriminant = b² - 4ac = 12² - 4×3×6 = 72.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The sum of the roots of x² - 14x + 33 = 0 is:",
  "options": [
   "14",
   "10",
   "20",
   "12"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "For ax² + bx + c = 0, sum of roots = -b/a = 14.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x = 9 + √80, then x² + 1/x² = ?",
  "options": [
   "268",
   "358",
   "340",
   "322"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Since (9 + √80)(9 - √80) = 81 - 80 = 1, we have 1/x = 9 - √80. Thus x + 1/x = 18 and x² + 1/x² = 18² - 2 = 322.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The remainder when x² + 5x + 9 is divided by (x - 5) is:",
  "options": [
   "54",
   "47",
   "59",
   "44"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Remainder theorem: substitute x = 5: 5² + 25 + 9 = 59.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "1/(√7 - √6) - 1/(√7 + √6) = ?",
  "options": [
   "2√7",
   "2√6",
   "√7",
   "√6"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Common denominator is 7 - 6 = 1; numerator is (√7 + √6) - (√7 - √6) = 2√6, so the value is 2√6.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x - 1/x = 5, then x² + 1/x² = ?",
  "options": [
   "29",
   "27",
   "25",
   "21"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Square both sides: x² + 1/x² - 2 = 5², so x² + 1/x² = 25 + 2 = 27.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 7^(2x - 3) = 7⁷, then x = ?",
  "options": [
   "5",
   "2",
   "8",
   "3"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Equal bases give equal exponents: 2x - 3 = 7, so 2x = 10 and x = 5.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 4 and ab = 4, then a³ + b³ = ?",
  "options": [
   "-10",
   "4",
   "16",
   "-20"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "a³ + b³ = (a + b)³ - 3ab(a + b) = 4³ - 3×4×4 = 16.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x - 1/x = 7, then x³ - 1/x³ = ?",
  "options": [
   "427",
   "406",
   "301",
   "364"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "x³ - 1/x³ = (x - 1/x)³ + 3(x - 1/x) = 7³ + 3×7 = 364.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b + c = 20 and a² + b² + c² = 154, then a³ + b³ + c³ - 3abc = ?",
  "options": [
   "620",
   "702",
   "540",
   "500"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca). Here ab + bc + ca = (20² - 154)/2 = 123, so the value is 20 × (154 - 123) = 620.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If p(x) = x³ + 2x + 3, then p(3) = ?",
  "options": [
   "18",
   "26",
   "36",
   "46"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "p(3) = 3³ + 6 + 3 = 36.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 4^(x + 5) = 8^(x - 5), then x = ?",
  "options": [
   "24",
   "26",
   "22",
   "25"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Write both sides with base 2: 2^(2x + 10) = 2^(3x - 15). Equating exponents, 2x + 10 = 3x - 15, so x = 25.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The sum of the roots of x² - 22x + 105 = 0 is:",
  "options": [
   "18",
   "22",
   "26",
   "19"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "For ax² + bx + c = 0, sum of roots = -b/a = 22.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If (x - 5) is a factor of x³ + kx² - 4x + 20, then k = ?",
  "options": [
   "-9",
   "-5",
   "-3",
   "-8"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "x = 5 must satisfy the equation: 5³ + 25k - 20 + 20 = 0, so 25k = -125 and k = -5.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 4x + 15 = 2x + 41, then x = ?",
  "options": [
   "13",
   "15",
   "11",
   "12"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Bring x terms together: 2x = 26, so x = 13.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The remainder when x² - 5x + 1 is divided by (x - 7) is:",
  "options": [
   "-1",
   "31",
   "8",
   "15"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Remainder theorem: substitute x = 7: 7² - 35 + 1 = 15.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "(√15 + √13)/(√15 - √13) simplifies to:",
  "options": [
   "14 - √195",
   "14 + 2√195",
   "14 + √195",
   "16 + √195"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Multiply numerator and denominator by (√15 + √13): numerator becomes 28 + 2√195 and denominator 15 - 13 = 2, giving 14 + √195.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b + c = 17 and ab + bc + ca = 94, then a² + b² + c² = ?",
  "options": [
   "101",
   "37",
   "69",
   "70"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "a² + b² + c² = (a + b + c)² - 2(ab + bc + ca) = 17² - 2×94 = 101.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 3x + y = 47 and 3x - 3y = 3, then y = ?",
  "options": [
   "9",
   "11",
   "7",
   "13"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Eliminating the other variable (or checking the pair x = 12, y = 11 in both equations) gives y = 11.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "1/(√14 + √12) + 1/(√14 - √12) = ?",
  "options": [
   "√14",
   "2√14",
   "2√12",
   "√12"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Common denominator is 14 - 12 = 2; numerator is (√14 - √12) + (√14 + √12) = 2√14, so the value is √14.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 2^x = 3 and 2^y = 8, then 4^(x - y) = ?",
  "options": [
   "9/64",
   "64/9",
   "3/8",
   "9/8"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "4^(x - y) = (2^x / 2^y)² = (3/8)² = 9/64.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 4x + 4y = 36 and 3x - 5y = 11, then y = ?",
  "options": [
   "1",
   "5",
   "0",
   "2"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Eliminating the other variable (or checking the pair x = 7, y = 2 in both equations) gives y = 2.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + 1/x = 7, then x³ + 1/x³ = ?",
  "options": [
   "322",
   "344",
   "366",
   "259"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 7³ - 3×7 = 322.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The discriminant of 2x² + 5x + 1 = 0 is:",
  "options": [
   "7",
   "17",
   "22",
   "27"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Discriminant = b² - 4ac = 5² - 4×2×1 = 17.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 2^(2x - 2) = 2¹⁴, then x = ?",
  "options": [
   "12",
   "10",
   "6",
   "8"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Equal bases give equal exponents: 2x - 2 = 14, so 2x = 16 and x = 8.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If α and β are the roots of x² - 17x + 72 = 0, then α² + β² = ?",
  "options": [
   "174",
   "87",
   "173",
   "145"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "α + β = 17 and αβ = 72, so α² + β² = (α + β)² - 2αβ = 17² - 2×72 = 145.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If p(x) = x³ + 3x + 2, then p(3) = ?",
  "options": [
   "65",
   "18",
   "38",
   "47"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "p(3) = 3³ + 9 + 2 = 38.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If xy = 156, then (x + y)² - (x - y)² = ?",
  "options": [
   "545",
   "703",
   "624",
   "858"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "(x + y)² - (x - y)² = 4xy = 4 × 156 = 624.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + 1/x = 6, then x⁵ + 1/x⁵ = ?",
  "options": [
   "6330",
   "6726",
   "6527",
   "7122"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "x² + 1/x² = 34 and x³ + 1/x³ = 198. Their product is (x⁵ + 1/x⁵) + (x + 1/x), so x⁵ + 1/x⁵ = 34×198 - 6 = 6726.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b + c = 0 and abc = 55, then a³ + b³ + c³ = ?",
  "options": [
   "246",
   "137",
   "221",
   "165"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "When a + b + c = 0, a³ + b³ + c³ = 3abc = 3 × 55 = 165.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "1/(√12 - √10) - 1/(√12 + √10) = ?",
  "options": [
   "√10",
   "2√10",
   "√12",
   "(√10)/2"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Common denominator is 12 - 10 = 2; numerator is (√12 + √10) - (√12 - √10) = 2√10, so the value is √10.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The difference between the roots of x² - 27x + 162 = 0 is:",
  "options": [
   "6",
   "9",
   "8",
   "7"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "(α - β)² = (α + β)² - 4αβ = 27² - 4×162 = 81, so |α - β| = 9.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "The larger root of x² - 15x + 54 = 0 is:",
  "options": [
   "10",
   "13",
   "12",
   "9"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "x² - 15x + 54 = (x - 6)(x - 9), so the roots are 6 and 9; the larger is 9.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x + 1/x = 6, then x² + 1/x² = ?",
  "options": [
   "40",
   "37",
   "28",
   "34"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Square both sides: x² + 1/x² + 2 = 6², so x² + 1/x² = 36 - 2 = 34.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 17 and ab = 42, then (a - b)² = ?",
  "options": [
   "121",
   "117",
   "116",
   "133"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "(a - b)² = (a + b)² - 4ab = 17² - 4×42 = 121.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b + c = 17 and a² + b² + c² = 125, then a³ + b³ + c³ - 3abc = ?",
  "options": [
   "765",
   "629",
   "731",
   "661"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca). Here ab + bc + ca = (17² - 125)/2 = 82, so the value is 17 × (125 - 82) = 731.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If 4^(x + 5) = 8^(x - 2), then x = ?",
  "options": [
   "16",
   "18",
   "12",
   "14"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Write both sides with base 2: 2^(2x + 10) = 2^(3x - 6). Equating exponents, 2x + 10 = 3x - 6, so x = 16.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "2⁶ × 2⁵ ÷ 2⁵ = ?",
  "options": [
   "64",
   "97",
   "128",
   "96"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Add exponents on multiplication, subtract on division: 2⁶⁺⁵⁻⁵ = 2⁶ = 64.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x - 1/x = 3, then x³ - 1/x³ = ?",
  "options": [
   "45",
   "36",
   "18",
   "9"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "x³ - 1/x³ = (x - 1/x)³ + 3(x - 1/x) = 3³ + 3×3 = 36.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 11 and ab = 24, then a⁴ + b⁴ = ?",
  "options": [
   "4275",
   "4177",
   "4321",
   "4226"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "a² + b² = 11² - 2×24 = 73; then a⁴ + b⁴ = (a² + b²)² - 2(ab)² = 73² - 2×24² = 4177.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b = 12 and ab = 36, then a³ + b³ = ?",
  "options": [
   "360",
   "506",
   "432",
   "468"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "a³ + b³ = (a + b)³ - 3ab(a + b) = 12³ - 3×36×12 = 432.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If a + b + c = 18 and ab + bc + ca = 95, then a² + b² + c² = ?",
  "options": [
   "134",
   "198",
   "166",
   "70"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "a² + b² + c² = (a + b + c)² - 2(ab + bc + ca) = 18² - 2×95 = 134.",
  "topic": "Algebra & Surds"
 },
 {
  "question": "If x - 1/x = 4, then x⁴ + 1/x⁴ = ?",
  "options": [
   "250",
   "322",
   "286",
   "285"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "x² + 1/x² = 4² + 2 = 18; squaring, x⁴ + 1/x⁴ = 18² - 2 = 322.",
  "topic": "Algebra & Surds"
 }
],
 "triangles": [
 {
  "question": "In triangle ABC, ∠A = 50° and ∠B = 60°. What is ∠C?",
  "options": [
   "70°",
   "80°",
   "60°",
   "130°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 50° − 60° = 70°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 35° and ∠B = 75°. What is ∠C?",
  "options": [
   "80°",
   "70°",
   "60°",
   "145°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 35° − 75° = 70°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 80° and ∠B = 45°. What is ∠C?",
  "options": [
   "65°",
   "45°",
   "55°",
   "100°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 80° − 45° = 55°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 25° and ∠B = 90°. What is ∠C?",
  "options": [
   "75°",
   "55°",
   "155°",
   "65°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 25° − 90° = 65°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 65° and ∠B = 55°. What is ∠C?",
  "options": [
   "60°",
   "70°",
   "50°",
   "115°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 65° − 55° = 60°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 40° and ∠B = 40°. What is ∠C?",
  "options": [
   "110°",
   "100°",
   "90°",
   "140°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 40° − 40° = 100°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 70° and ∠B = 30°. What is ∠C?",
  "options": [
   "90°",
   "70°",
   "80°",
   "110°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 70° − 30° = 80°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 55° and ∠B = 85°. What is ∠C?",
  "options": [
   "50°",
   "30°",
   "125°",
   "40°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 55° − 85° = 40°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 20° and ∠B = 110°. What is ∠C?",
  "options": [
   "50°",
   "60°",
   "40°",
   "160°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 20° − 110° = 50°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, ∠A = 95° and ∠B = 35°. What is ∠C?",
  "options": [
   "60°",
   "50°",
   "40°",
   "85°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Angle sum: ∠C = 180° − 95° − 35° = 50°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, side BC is extended to D. If ∠A = 40° and ∠B = 70°, what is the exterior angle ∠ACD?",
  "options": [
   "70°",
   "90°",
   "110°",
   "40°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Exterior angle = sum of remote interiors = 40° + 70° = 110°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, side BC is extended to D. If ∠A = 55° and ∠B = 35°, what is the exterior angle ∠ACD?",
  "options": [
   "70°",
   "55°",
   "91°",
   "90°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Exterior angle = sum of remote interiors = 55° + 35° = 90°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, side BC is extended to D. If ∠A = 30° and ∠B = 80°, what is the exterior angle ∠ACD?",
  "options": [
   "110°",
   "70°",
   "90°",
   "30°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Exterior angle = sum of remote interiors = 30° + 80° = 110°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, side BC is extended to D. If ∠A = 65° and ∠B = 45°, what is the exterior angle ∠ACD?",
  "options": [
   "70°",
   "110°",
   "90°",
   "65°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Exterior angle = sum of remote interiors = 65° + 45° = 110°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, side BC is extended to D. If ∠A = 25° and ∠B = 60°, what is the exterior angle ∠ACD?",
  "options": [
   "95°",
   "65°",
   "85°",
   "25°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Exterior angle = sum of remote interiors = 25° + 60° = 85°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and vertex angle ∠A = 40°. What is each base angle?",
  "options": [
   "140°",
   "80°",
   "40°",
   "70°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Base angles are equal: (180° − 40°) ÷ 2 = 70°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and vertex angle ∠A = 50°. What is each base angle?",
  "options": [
   "65°",
   "130°",
   "75°",
   "50°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Base angles are equal: (180° − 50°) ÷ 2 = 65°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and vertex angle ∠A = 80°. What is each base angle?",
  "options": [
   "100°",
   "50°",
   "60°",
   "80°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Base angles are equal: (180° − 80°) ÷ 2 = 50°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and vertex angle ∠A = 100°. What is each base angle?",
  "options": [
   "80°",
   "50°",
   "40°",
   "100°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Base angles are equal: (180° − 100°) ÷ 2 = 40°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and vertex angle ∠A = 30°. What is each base angle?",
  "options": [
   "150°",
   "85°",
   "30°",
   "75°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Base angles are equal: (180° − 30°) ÷ 2 = 75°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "An equilateral triangle has each side 7 cm. What is its perimeter?",
  "options": [
   "21 cm",
   "14 cm",
   "28 cm",
   "24 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Perimeter = 3 × 7 = 21 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "An equilateral triangle has each side 12 cm. What is its perimeter?",
  "options": [
   "24 cm",
   "36 cm",
   "48 cm",
   "39 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Perimeter = 3 × 12 = 36 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "The perimeter of an equilateral triangle is 27 cm. What is the length of each side?",
  "options": [
   "13 cm",
   "12 cm",
   "9 cm",
   "7 cm"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each side = 27 ÷ 3 = 9 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "The perimeter of an equilateral triangle is 45 cm. What is the length of each side?",
  "options": [
   "22 cm",
   "18 cm",
   "13 cm",
   "15 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Each side = 45 ÷ 3 = 15 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "An equilateral triangle has each side 11 cm. What is its perimeter?",
  "options": [
   "33 cm",
   "22 cm",
   "44 cm",
   "36 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Perimeter = 3 × 11 = 33 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, AB = 3 cm and BC = 4 cm. What is AC?",
  "options": [
   "7 cm",
   "5 cm",
   "6 cm",
   "4 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Pythagoras: AC = √(3² + 4²) = √25 = 5 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, AB = 6 cm and BC = 8 cm. What is AC?",
  "options": [
   "14 cm",
   "12 cm",
   "10 cm",
   "6 cm"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Pythagoras: AC = √(6² + 8²) = √100 = 10 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, AB = 5 cm and BC = 12 cm. What is AC?",
  "options": [
   "17 cm",
   "15 cm",
   "11 cm",
   "13 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Pythagoras: AC = √(5² + 12²) = √169 = 13 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, AB = 9 cm and BC = 12 cm. What is AC?",
  "options": [
   "15 cm",
   "21 cm",
   "17 cm",
   "7 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Pythagoras: AC = √(9² + 12²) = √225 = 15 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, AB = 8 cm and BC = 15 cm. What is AC?",
  "options": [
   "23 cm",
   "17 cm",
   "19 cm",
   "11 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Pythagoras: AC = √(8² + 15²) = √289 = 17 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and base angle ∠B = 50°. What is vertex angle ∠A?",
  "options": [
   "130°",
   "50°",
   "80°",
   "100°"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "∠C = ∠B = 50°, so ∠A = 180° − 2×50° = 80°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and base angle ∠B = 65°. What is vertex angle ∠A?",
  "options": [
   "115°",
   "65°",
   "70°",
   "50°"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "∠C = ∠B = 65°, so ∠A = 180° − 2×65° = 50°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and base angle ∠B = 35°. What is vertex angle ∠A?",
  "options": [
   "110°",
   "145°",
   "35°",
   "130°"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "∠C = ∠B = 35°, so ∠A = 180° − 2×35° = 110°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and base angle ∠B = 72°. What is vertex angle ∠A?",
  "options": [
   "108°",
   "36°",
   "72°",
   "56°"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "∠C = ∠B = 72°, so ∠A = 180° − 2×72° = 36°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC, AB = AC and base angle ∠B = 48°. What is vertex angle ∠A?",
  "options": [
   "132°",
   "48°",
   "84°",
   "104°"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "∠C = ∠B = 48°, so ∠A = 180° − 2×48° = 84°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar with AB : PQ = 2 : 3. If area of △ABC is 20 cm², what is the area of △PQR?",
  "options": [
   "30 cm²",
   "55 cm²",
   "25 cm²",
   "45 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Areas are in square of side ratio 2²:3², so area = 20 × 9/4 = 45 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar with AB : PQ = 3 : 4. If area of △ABC is 27 cm², what is the area of △PQR?",
  "options": [
   "48 cm²",
   "36 cm²",
   "58 cm²",
   "34 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Areas are in square of side ratio 3²:4², so area = 27 × 16/9 = 48 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar with AB : PQ = 1 : 2. If area of △ABC is 15 cm², what is the area of △PQR?",
  "options": [
   "30 cm²",
   "60 cm²",
   "70 cm²",
   "18 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Areas are in square of side ratio 1²:2², so area = 15 × 4/1 = 60 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar with AB : PQ = 4 : 5. If area of △ABC is 32 cm², what is the area of △PQR?",
  "options": [
   "40 cm²",
   "60 cm²",
   "50 cm²",
   "41 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Areas are in square of side ratio 4²:5², so area = 32 × 25/16 = 50 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar with AB : PQ = 2 : 5. If area of △ABC is 12 cm², what is the area of △PQR?",
  "options": [
   "30 cm²",
   "85 cm²",
   "19 cm²",
   "75 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Areas are in square of side ratio 2²:5², so area = 12 × 25/4 = 75 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD is a median and G is the centroid. If GD = 4 cm, what is AG?",
  "options": [
   "8 cm",
   "4 cm",
   "12 cm",
   "10 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Centroid divides median in 2:1, so AG = 2 × 4 = 8 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD is a median and G is the centroid. If GD = 6 cm, what is AG?",
  "options": [
   "6 cm",
   "12 cm",
   "18 cm",
   "14 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Centroid divides median in 2:1, so AG = 2 × 6 = 12 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD is a median of length 9 cm and G is the centroid. What is GD?",
  "options": [
   "6 cm",
   "4 cm",
   "3 cm",
   "5 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "GD is one-third of median: 9 ÷ 3 = 3 cm (AG:GD = 2:1).",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD is a median of length 12 cm and G is the centroid. What is GD?",
  "options": [
   "8 cm",
   "6 cm",
   "5 cm",
   "4 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "GD is one-third of median: 12 ÷ 3 = 4 cm (AG:GD = 2:1).",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD is a median and G is the centroid. If GD = 5 cm, what is AG?",
  "options": [
   "10 cm",
   "5 cm",
   "15 cm",
   "12 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Centroid divides median in 2:1, so AG = 2 × 5 = 10 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, D and E are midpoints of AB and AC respectively. If BC = 14 cm, what is DE?",
  "options": [
   "14 cm",
   "7 cm",
   "11 cm",
   "5 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Mid-point theorem: DE = ½ × BC = ½ × 14 = 7 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, D and E are midpoints of AB and AC respectively. If BC = 18 cm, what is DE?",
  "options": [
   "18 cm",
   "13 cm",
   "9 cm",
   "7 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Mid-point theorem: DE = ½ × BC = ½ × 18 = 9 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, D and E are midpoints of AB and AC respectively. If BC = 22 cm, what is DE?",
  "options": [
   "22 cm",
   "15 cm",
   "9 cm",
   "11 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Mid-point theorem: DE = ½ × BC = ½ × 22 = 11 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, D and E are midpoints of AB and AC respectively. If BC = 26 cm, what is DE?",
  "options": [
   "13 cm",
   "26 cm",
   "17 cm",
   "11 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Mid-point theorem: DE = ½ × BC = ½ × 26 = 13 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, D and E are midpoints of AB and AC respectively. If BC = 30 cm, what is DE?",
  "options": [
   "30 cm",
   "15 cm",
   "19 cm",
   "13 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Mid-point theorem: DE = ½ × BC = ½ × 30 = 15 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD bisects ∠A and meets BC at D. If AB = 6 cm, AC = 9 cm and BD = 4 cm, what is DC?",
  "options": [
   "4 cm",
   "8 cm",
   "6 cm",
   "7 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Angle bisector theorem: BD/DC = AB/AC = 6/9, so DC = 4 × 9/6 = 6 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD bisects ∠A and meets BC at D. If AB = 8 cm, AC = 12 cm and BD = 6 cm, what is DC?",
  "options": [
   "6 cm",
   "11 cm",
   "8 cm",
   "9 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Angle bisector theorem: BD/DC = AB/AC = 8/12, so DC = 6 × 12/8 = 9 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD bisects ∠A and meets BC at D. If AB = 5 cm, AC = 10 cm and BD = 3 cm, what is DC?",
  "options": [
   "6 cm",
   "3 cm",
   "8 cm",
   "5 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Angle bisector theorem: BD/DC = AB/AC = 5/10, so DC = 3 × 10/5 = 6 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD bisects ∠A and meets BC at D. If AB = 9 cm, AC = 12 cm and BD = 6 cm, what is DC?",
  "options": [
   "6 cm",
   "8 cm",
   "10 cm",
   "9 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Angle bisector theorem: BD/DC = AB/AC = 9/12, so DC = 6 × 12/9 = 8 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, AD bisects ∠A and meets BC at D. If AB = 10 cm, AC = 15 cm and BD = 8 cm, what is DC?",
  "options": [
   "8 cm",
   "14 cm",
   "12 cm",
   "10 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Angle bisector theorem: BD/DC = AB/AC = 10/15, so DC = 8 × 15/10 = 12 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "A triangle has base 10 cm and corresponding altitude 6 cm. What is its area?",
  "options": [
   "60 cm²",
   "36 cm²",
   "16 cm²",
   "30 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Area = ½ × base × height = ½ × 10 × 6 = 30 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "A triangle has base 14 cm and corresponding altitude 5 cm. What is its area?",
  "options": [
   "35 cm²",
   "70 cm²",
   "41 cm²",
   "19 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Area = ½ × base × height = ½ × 14 × 5 = 35 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "A triangle has base 12 cm and corresponding altitude 9 cm. What is its area?",
  "options": [
   "108 cm²",
   "54 cm²",
   "60 cm²",
   "21 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Area = ½ × base × height = ½ × 12 × 9 = 54 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "A triangle has base 16 cm and corresponding altitude 7 cm. What is its area?",
  "options": [
   "112 cm²",
   "62 cm²",
   "56 cm²",
   "23 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Area = ½ × base × height = ½ × 16 × 7 = 56 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "A triangle has base 18 cm and corresponding altitude 4 cm. What is its area?",
  "options": [
   "72 cm²",
   "42 cm²",
   "22 cm²",
   "36 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Area = ½ × base × height = ½ × 18 × 4 = 36 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "What is the area of a triangle with sides 13 cm, 14 cm and 15 cm?",
  "options": [
   "84 cm²",
   "96 cm²",
   "76 cm²",
   "85 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Heron: s = 21 cm, area = √[s(s−13)(s−14)(s−15)] = 84 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "What is the area of a triangle with sides 6 cm, 8 cm and 10 cm?",
  "options": [
   "36 cm²",
   "24 cm²",
   "48 cm²",
   "16 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Heron: s = 12 cm, area = √[s(s−6)(s−8)(s−10)] = 24 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "What is the area of a triangle with sides 9 cm, 12 cm and 15 cm?",
  "options": [
   "66 cm²",
   "72 cm²",
   "54 cm²",
   "46 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Heron: s = 18 cm, area = √[s(s−9)(s−12)(s−15)] = 54 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "What is the area of a triangle with sides 5 cm, 12 cm and 13 cm?",
  "options": [
   "42 cm²",
   "60 cm²",
   "22 cm²",
   "30 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Heron: s = 15 cm, area = √[s(s−5)(s−12)(s−13)] = 30 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "What is the area of a triangle with sides 10 cm, 24 cm and 26 cm?",
  "options": [
   "120 cm²",
   "132 cm²",
   "112 cm²",
   "121 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Heron: s = 30 cm, area = √[s(s−10)(s−24)(s−26)] = 120 cm².",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Two sides of a triangle are 5 cm and 8 cm. If the third side is x cm, which range is correct?",
  "options": [
   "3 cm < x < 17 cm",
   "3 cm < x < 13 cm",
   "5 cm < x < 13 cm",
   "0 cm < x < 13 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Third side lies between difference and sum: |5−8| < x < 5+8, i.e. 3 < x < 13.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Two sides of a triangle are 7 cm and 10 cm. If the third side is x cm, which range is correct?",
  "options": [
   "3 cm < x < 21 cm",
   "5 cm < x < 17 cm",
   "3 cm < x < 17 cm",
   "0 cm < x < 17 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Third side lies between difference and sum: |7−10| < x < 7+10, i.e. 3 < x < 17.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Two sides of a triangle are 4 cm and 9 cm. If the third side is x cm, which range is correct?",
  "options": [
   "5 cm < x < 17 cm",
   "7 cm < x < 13 cm",
   "0 cm < x < 13 cm",
   "5 cm < x < 13 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Third side lies between difference and sum: |4−9| < x < 4+9, i.e. 5 < x < 13.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Two sides of a triangle are 11 cm and 6 cm. If the third side is x cm, which range is correct?",
  "options": [
   "5 cm < x < 17 cm",
   "5 cm < x < 21 cm",
   "7 cm < x < 17 cm",
   "0 cm < x < 17 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Third side lies between difference and sum: |11−6| < x < 11+6, i.e. 5 < x < 17.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Two sides of a triangle are 9 cm and 13 cm. If the third side is x cm, which range is correct?",
  "options": [
   "4 cm < x < 26 cm",
   "4 cm < x < 22 cm",
   "6 cm < x < 22 cm",
   "0 cm < x < 22 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Third side lies between difference and sum: |9−13| < x < 9+13, i.e. 4 < x < 22.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, I is the incentre and ∠A = 40°. What is ∠BIC?",
  "options": [
   "140°",
   "130°",
   "110°",
   "90°"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "∠BIC = 90° + ∠A/2 = 90° + 20° = 110°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, I is the incentre and ∠A = 60°. What is ∠BIC?",
  "options": [
   "150°",
   "100°",
   "121°",
   "120°"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "∠BIC = 90° + ∠A/2 = 90° + 30° = 120°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, I is the incentre and ∠A = 80°. What is ∠BIC?",
  "options": [
   "130°",
   "100°",
   "170°",
   "110°"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "∠BIC = 90° + ∠A/2 = 90° + 40° = 130°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, I is the incentre and ∠A = 50°. What is ∠BIC?",
  "options": [
   "130°",
   "115°",
   "140°",
   "95°"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "∠BIC = 90° + ∠A/2 = 90° + 25° = 115°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, I is the incentre and ∠A = 70°. What is ∠BIC?",
  "options": [
   "110°",
   "160°",
   "125°",
   "105°"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "∠BIC = 90° + ∠A/2 = 90° + 35° = 125°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, O is the circumcentre and ∠A = 35°. What is the central angle ∠BOC (the minor angle subtending BC)?",
  "options": [
   "145°",
   "75°",
   "107°",
   "70°"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Central angle is double the angle at circumference: ∠BOC = 2 × 35° = 70°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, O is the circumcentre and ∠A = 50°. What is the central angle ∠BOC (the minor angle subtending BC)?",
  "options": [
   "100°",
   "130°",
   "90°",
   "115°"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Central angle is double the angle at circumference: ∠BOC = 2 × 50° = 100°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, O is the circumcentre and ∠A = 65°. What is the central angle ∠BOC (the minor angle subtending BC)?",
  "options": [
   "115°",
   "130°",
   "105°",
   "122°"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Central angle is double the angle at circumference: ∠BOC = 2 × 65° = 130°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, O is the circumcentre and ∠A = 42°. What is the central angle ∠BOC (the minor angle subtending BC)?",
  "options": [
   "138°",
   "82°",
   "84°",
   "111°"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Central angle is double the angle at circumference: ∠BOC = 2 × 42° = 84°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In triangle ABC, O is the circumcentre and ∠A = 58°. What is the central angle ∠BOC (the minor angle subtending BC)?",
  "options": [
   "122°",
   "98°",
   "119°",
   "116°"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Central angle is double the angle at circumference: ∠BOC = 2 × 58° = 116°.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar and their areas are in ratio 9 : 25. If perimeter of △ABC is 24 cm, what is perimeter of △PQR?",
  "options": [
   "40 cm",
   "66 cm",
   "46 cm",
   "26 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Side/perimeter ratio = √(9:25) = 3:5, so perimeter = 24 × 5/3 = 40 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar and their areas are in ratio 4 : 9. If perimeter of △ABC is 20 cm, what is perimeter of △PQR?",
  "options": [
   "45 cm",
   "30 cm",
   "36 cm",
   "21 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Side/perimeter ratio = √(4:9) = 2:3, so perimeter = 20 × 3/2 = 30 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar and their areas are in ratio 16 : 49. If perimeter of △ABC is 32 cm, what is perimeter of △PQR?",
  "options": [
   "98 cm",
   "62 cm",
   "56 cm",
   "35 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Side/perimeter ratio = √(16:49) = 4:7, so perimeter = 32 × 7/4 = 56 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar and their areas are in ratio 25 : 64. If perimeter of △ABC is 40 cm, what is perimeter of △PQR?",
  "options": [
   "102 cm",
   "70 cm",
   "43 cm",
   "64 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Side/perimeter ratio = √(25:64) = 5:8, so perimeter = 40 × 8/5 = 64 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "Triangles ABC and PQR are similar and their areas are in ratio 9 : 16. If perimeter of △ABC is 27 cm, what is perimeter of △PQR?",
  "options": [
   "36 cm",
   "48 cm",
   "42 cm",
   "28 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Side/perimeter ratio = √(9:16) = 3:4, so perimeter = 27 × 4/3 = 36 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at A, AD is perpendicular to hypotenuse BC. If BD = 4 cm and DC = 9 cm, what is AD?",
  "options": [
   "13 cm",
   "6 cm",
   "9 cm",
   "5 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Altitude theorem: AD² = BD × DC = 4 × 9 = 36, so AD = √36 = 6 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at A, AD is perpendicular to hypotenuse BC. If BD = 9 cm and DC = 16 cm, what is AD?",
  "options": [
   "25 cm",
   "15 cm",
   "12 cm",
   "7 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Altitude theorem: AD² = BD × DC = 9 × 16 = 144, so AD = √144 = 12 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at A, AD is perpendicular to hypotenuse BC. If BD = 2 cm and DC = 8 cm, what is AD?",
  "options": [
   "10 cm",
   "7 cm",
   "6 cm",
   "4 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Altitude theorem: AD² = BD × DC = 2 × 8 = 16, so AD = √16 = 4 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at A, AD is perpendicular to hypotenuse BC. If BD = 3 cm and DC = 12 cm, what is AD?",
  "options": [
   "6 cm",
   "15 cm",
   "9 cm",
   "7 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Altitude theorem: AD² = BD × DC = 3 × 12 = 36, so AD = √36 = 6 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at A, AD is perpendicular to hypotenuse BC. If BD = 8 cm and DC = 18 cm, what is AD?",
  "options": [
   "26 cm",
   "12 cm",
   "15 cm",
   "10 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Altitude theorem: AD² = BD × DC = 8 × 18 = 144, so AD = √144 = 12 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, ∠A = 30° and hypotenuse AC = 10 cm. What is side BC opposite the 30° angle?",
  "options": [
   "10 cm",
   "8 cm",
   "5 cm",
   "6 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Side opposite 30° is half the hypotenuse: 10 ÷ 2 = 5 cm (other leg = 5√3 cm).",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, ∠A = 30° and hypotenuse AC = 14 cm. What is side BC opposite the 30° angle?",
  "options": [
   "14 cm",
   "10 cm",
   "8 cm",
   "7 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Side opposite 30° is half the hypotenuse: 14 ÷ 2 = 7 cm (other leg = 7√3 cm).",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, ∠A = 30° and hypotenuse AC = 18 cm. What is side BC opposite the 30° angle?",
  "options": [
   "9 cm",
   "18 cm",
   "12 cm",
   "14 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Side opposite 30° is half the hypotenuse: 18 ÷ 2 = 9 cm (other leg = 9√3 cm).",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, ∠A = 30° and hypotenuse AC = 22 cm. What is side BC opposite the 30° angle?",
  "options": [
   "22 cm",
   "11 cm",
   "14 cm",
   "18 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Side opposite 30° is half the hypotenuse: 22 ÷ 2 = 11 cm (other leg = 11√3 cm).",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In right-angled triangle ABC, right-angled at B, ∠A = 30° and hypotenuse AC = 26 cm. What is side BC opposite the 30° angle?",
  "options": [
   "26 cm",
   "16 cm",
   "13 cm",
   "22 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Side opposite 30° is half the hypotenuse: 26 ÷ 2 = 13 cm (other leg = 13√3 cm).",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC with AB = AC = 5 cm and BC = 6 cm, AD is the median to BC. What is AD?",
  "options": [
   "5 cm",
   "7 cm",
   "6 cm",
   "4 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Median in isosceles triangle is also altitude; BD = 3 cm, so AD = √(5² − 3²) = √16 = 4 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC with AB = AC = 10 cm and BC = 12 cm, AD is the median to BC. What is AD?",
  "options": [
   "8 cm",
   "10 cm",
   "11 cm",
   "12 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Median in isosceles triangle is also altitude; BD = 6 cm, so AD = √(10² − 6²) = √64 = 8 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC with AB = AC = 13 cm and BC = 10 cm, AD is the median to BC. What is AD?",
  "options": [
   "13 cm",
   "12 cm",
   "15 cm",
   "10 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Median in isosceles triangle is also altitude; BD = 5 cm, so AD = √(13² − 5²) = √144 = 12 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC with AB = AC = 15 cm and BC = 18 cm, AD is the median to BC. What is AD?",
  "options": [
   "15 cm",
   "18 cm",
   "12 cm",
   "13 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Median in isosceles triangle is also altitude; BD = 9 cm, so AD = √(15² − 9²) = √144 = 12 cm.",
  "topic": "Geometry: Triangles"
 },
 {
  "question": "In isosceles triangle ABC with AB = AC = 17 cm and BC = 16 cm, AD is the median to BC. What is AD?",
  "options": [
   "17 cm",
   "18 cm",
   "16 cm",
   "15 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Median in isosceles triangle is also altitude; BD = 8 cm, so AD = √(17² − 8²) = √225 = 15 cm.",
  "topic": "Geometry: Triangles"
 }
],
 "circles": [
 {
  "question": "A circle has radius 5 cm. What is its diameter?",
  "options": [
   "10 cm",
   "5 cm",
   "20 cm",
   "7 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Diameter = 2 × radius = 2 × 5 = 10 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A circle has radius 9 cm. What is its diameter?",
  "options": [
   "9 cm",
   "18 cm",
   "36 cm",
   "11 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Diameter = 2 × radius = 2 × 9 = 18 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A circle has radius 12 cm. What is its diameter?",
  "options": [
   "12 cm",
   "48 cm",
   "24 cm",
   "14 cm"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Diameter = 2 × radius = 2 × 12 = 24 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A circle has diameter 18 cm. What is its radius?",
  "options": [
   "18 cm",
   "36 cm",
   "16 cm",
   "9 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Radius = diameter ÷ 2 = 18 ÷ 2 = 9 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A circle has diameter 26 cm. What is its radius?",
  "options": [
   "13 cm",
   "26 cm",
   "52 cm",
   "24 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Radius = diameter ÷ 2 = 26 ÷ 2 = 13 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A circle has diameter 34 cm. What is its radius?",
  "options": [
   "34 cm",
   "17 cm",
   "68 cm",
   "32 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Radius = diameter ÷ 2 = 34 ÷ 2 = 17 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the circumference of a circle of radius 7 cm? (Take π = 22/7)",
  "options": [
   "22 cm",
   "154 cm",
   "44 cm",
   "88 cm"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Circumference = 2πr = 2 × (22/7) × 7 = 44 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the circumference of a circle of radius 14 cm? (Take π = 22/7)",
  "options": [
   "44 cm",
   "616 cm",
   "176 cm",
   "88 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Circumference = 2πr = 2 × (22/7) × 14 = 88 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the circumference of a circle of radius 21 cm? (Take π = 22/7)",
  "options": [
   "132 cm",
   "66 cm",
   "1386 cm",
   "264 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Circumference = 2πr = 2 × (22/7) × 21 = 132 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the area of a circle of radius 7 cm? (Take π = 22/7)",
  "options": [
   "44 cm²",
   "154 cm²",
   "22 cm²",
   "308 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Area = πr² = (22/7) × 7² = (22/7) × 49 = 154 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the area of a circle of radius 14 cm? (Take π = 22/7)",
  "options": [
   "88 cm²",
   "44 cm²",
   "616 cm²",
   "1232 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Area = πr² = (22/7) × 14² = (22/7) × 196 = 616 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the area of a circle of radius 21 cm? (Take π = 22/7)",
  "options": [
   "132 cm²",
   "66 cm²",
   "2772 cm²",
   "1386 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area = πr² = (22/7) × 21² = (22/7) × 441 = 1386 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "In parallelogram ABCD, ∠A = 65°. What is ∠C?",
  "options": [
   "65°",
   "115°",
   "90°",
   "85°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Opposite angles of a parallelogram are equal, so ∠C = ∠A = 65°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "In parallelogram ABCD, ∠A = 110°. What is ∠C?",
  "options": [
   "70°",
   "110°",
   "90°",
   "130°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Opposite angles of a parallelogram are equal, so ∠C = ∠A = 110°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "In parallelogram ABCD, ∠A = 85°. What is ∠C?",
  "options": [
   "95°",
   "90°",
   "85°",
   "105°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Opposite angles of a parallelogram are equal, so ∠C = ∠A = 85°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "In parallelogram PQRS, ∠P = 70°. What is ∠Q, the adjacent angle?",
  "options": [
   "70°",
   "90°",
   "130°",
   "110°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Adjacent angles of a parallelogram are supplementary: ∠Q = 180° − 70° = 110°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "In parallelogram PQRS, ∠P = 115°. What is ∠Q, the adjacent angle?",
  "options": [
   "65°",
   "115°",
   "90°",
   "85°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Adjacent angles of a parallelogram are supplementary: ∠Q = 180° − 115° = 65°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A rectangle is 8 cm long and 5 cm wide. What is its area?",
  "options": [
   "26 cm²",
   "40 cm²",
   "13 cm²",
   "80 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Area of rectangle = length × breadth = 8 × 5 = 40 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A rectangle is 12 cm long and 7 cm wide. What is its area?",
  "options": [
   "38 cm²",
   "19 cm²",
   "84 cm²",
   "168 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Area of rectangle = length × breadth = 12 × 7 = 84 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A rectangle is 15 cm long and 4 cm wide. What is its area?",
  "options": [
   "38 cm²",
   "19 cm²",
   "120 cm²",
   "60 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area of rectangle = length × breadth = 15 × 4 = 60 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Each side of a square is 9 cm. What is its perimeter?",
  "options": [
   "36 cm",
   "81 cm",
   "18 cm",
   "27 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Perimeter of square = 4 × side = 4 × 9 = 36 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Each side of a square is 13 cm. What is its perimeter?",
  "options": [
   "169 cm",
   "52 cm",
   "26 cm",
   "39 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Perimeter of square = 4 × side = 4 × 13 = 52 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Each side of a square is 11 cm. What is its area?",
  "options": [
   "44 cm²",
   "22 cm²",
   "121 cm²",
   "132 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Area of square = side² = 11² = 121 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Each side of a square is 16 cm. What is its area?",
  "options": [
   "64 cm²",
   "32 cm²",
   "272 cm²",
   "256 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area of square = side² = 16² = 256 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "ABCD is a cyclic quadrilateral with ∠A = 95°. What is ∠C?",
  "options": [
   "85°",
   "95°",
   "90°",
   "100°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Opposite angles of a cyclic quadrilateral are supplementary: ∠C = 180° − 95° = 85°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "ABCD is a cyclic quadrilateral with ∠A = 80°. What is ∠C?",
  "options": [
   "80°",
   "100°",
   "90°",
   "115°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Opposite angles of a cyclic quadrilateral are supplementary: ∠C = 180° − 80° = 100°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "AB is a diameter of a circle and C is a point on the circle. What is ∠ACB?",
  "options": [
   "45°",
   "60°",
   "90°",
   "180°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The angle in a semicircle is a right angle, so ∠ACB = 90°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle and PT is a tangent touching the circle at T. What is ∠OTP?",
  "options": [
   "45°",
   "60°",
   "180°",
   "90°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The radius to the point of contact is perpendicular to the tangent, so ∠OTP = 90°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is each exterior angle of a regular pentagon?",
  "options": [
   "72°",
   "108°",
   "60°",
   "36°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Exterior angles sum to 360°, so each = 360° ÷ 5 = 72°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is each exterior angle of a regular hexagon?",
  "options": [
   "120°",
   "60°",
   "51.43°",
   "30°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Exterior angles sum to 360°, so each = 360° ÷ 6 = 60°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A chord of a circle of radius 13 cm is at a distance of 5 cm from the centre. What is the length of the chord?",
  "options": [
   "12 cm",
   "18 cm",
   "24 cm",
   "26 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The perpendicular from the centre bisects the chord. Half-chord = √(13² − 5²) = √144 = 12 cm, so chord = 2 × 12 = 24 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A chord of a circle of radius 10 cm is at a distance of 6 cm from the centre. What is the length of the chord?",
  "options": [
   "8 cm",
   "20 cm",
   "26 cm",
   "16 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The perpendicular from the centre bisects the chord. Half-chord = √(10² − 6²) = √64 = 8 cm, so chord = 2 × 8 = 16 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A chord of a circle of radius 25 cm is at a distance of 7 cm from the centre. What is the length of the chord?",
  "options": [
   "48 cm",
   "24 cm",
   "32 cm",
   "50 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The perpendicular from the centre bisects the chord. Half-chord = √(25² − 7²) = √576 = 24 cm, so chord = 2 × 24 = 48 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A chord of a circle of radius 17 cm is at a distance of 8 cm from the centre. What is the length of the chord?",
  "options": [
   "15 cm",
   "30 cm",
   "25 cm",
   "34 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The perpendicular from the centre bisects the chord. Half-chord = √(17² − 8²) = √225 = 15 cm, so chord = 2 × 15 = 30 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "From a point 13 cm from the centre of a circle of radius 5 cm, a tangent is drawn to the circle. What is the length of the tangent?",
  "options": [
   "8 cm",
   "18 cm",
   "12 cm",
   "5 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Radius to the point of contact is perpendicular to the tangent, so tangent = √(13² − 5²) = √144 = 12 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "From a point 10 cm from the centre of a circle of radius 6 cm, a tangent is drawn to the circle. What is the length of the tangent?",
  "options": [
   "4 cm",
   "16 cm",
   "6 cm",
   "8 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Radius to the point of contact is perpendicular to the tangent, so tangent = √(10² − 6²) = √64 = 8 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "From a point 25 cm from the centre of a circle of radius 24 cm, a tangent is drawn to the circle. What is the length of the tangent?",
  "options": [
   "7 cm",
   "1 cm",
   "49 cm",
   "24 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Radius to the point of contact is perpendicular to the tangent, so tangent = √(25² − 24²) = √49 = 7 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "From a point 17 cm from the centre of a circle of radius 15 cm, a tangent is drawn to the circle. What is the length of the tangent?",
  "options": [
   "2 cm",
   "8 cm",
   "32 cm",
   "15 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Radius to the point of contact is perpendicular to the tangent, so tangent = √(17² − 15²) = √64 = 8 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle. Chord AB subtends ∠AOB = 80° at the centre and ∠ACB at a point C on the major arc. What is ∠ACB?",
  "options": [
   "80°",
   "100°",
   "40°",
   "90°"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The angle at the centre is twice the angle at the circumference: ∠ACB = 80° ÷ 2 = 40°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle. Chord AB subtends ∠AOB = 110° at the centre and ∠ACB at a point C on the major arc. What is ∠ACB?",
  "options": [
   "110°",
   "70°",
   "90°",
   "55°"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The angle at the centre is twice the angle at the circumference: ∠ACB = 110° ÷ 2 = 55°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle. Chord AB subtends ∠AOB = 140° at the centre and ∠ACB at a point C on the major arc. What is ∠ACB?",
  "options": [
   "70°",
   "140°",
   "40°",
   "90°"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The angle at the centre is twice the angle at the circumference: ∠ACB = 140° ÷ 2 = 70°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle and C is a point on the major arc AB. If ∠ACB = 35°, what is ∠AOB?",
  "options": [
   "35°",
   "70°",
   "145°",
   "90°"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The angle at the centre is twice the angle at the circumference: ∠AOB = 2 × 35° = 70°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle and C is a point on the major arc AB. If ∠ACB = 48°, what is ∠AOB?",
  "options": [
   "48°",
   "132°",
   "96°",
   "90°"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The angle at the centre is twice the angle at the circumference: ∠AOB = 2 × 48° = 96°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle and C is a point on the major arc AB. If ∠ACB = 62°, what is ∠AOB?",
  "options": [
   "62°",
   "118°",
   "90°",
   "124°"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The angle at the centre is twice the angle at the circumference: ∠AOB = 2 × 62° = 124°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the length of an arc of a circle of radius 7 cm subtending 90° at the centre? (Take π = 22/7)",
  "options": [
   "11 cm",
   "44 cm",
   "22 cm",
   "21 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Arc length = (90/360) × 2πr = (90/360) × 2 × (22/7) × 7 = 11 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the length of an arc of a circle of radius 14 cm subtending 90° at the centre? (Take π = 22/7)",
  "options": [
   "88 cm",
   "22 cm",
   "44 cm",
   "32 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Arc length = (90/360) × 2πr = (90/360) × 2 × (22/7) × 14 = 22 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the length of an arc of a circle of radius 21 cm subtending 120° at the centre? (Take π = 22/7)",
  "options": [
   "132 cm",
   "88 cm",
   "44 cm",
   "66 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Arc length = (120/360) × 2πr = (120/360) × 2 × (22/7) × 21 = 44 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the area of a sector of a circle of radius 7 cm with central angle 90°? (Take π = 22/7)",
  "options": [
   "154 cm²",
   "77 cm²",
   "11 cm²",
   "38.5 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Sector area = (90/360) × πr² = (90/360) × (22/7) × 7² = 38.5 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the area of a sector of a circle of radius 14 cm with central angle 90°? (Take π = 22/7)",
  "options": [
   "154 cm²",
   "616 cm²",
   "308 cm²",
   "22 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Sector area = (90/360) × πr² = (90/360) × (22/7) × 14² = 154 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the area of a sector of a circle of radius 21 cm with central angle 60°? (Take π = 22/7)",
  "options": [
   "1386 cm²",
   "231 cm²",
   "462 cm²",
   "22 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Sector area = (60/360) × πr² = (60/360) × (22/7) × 21² = 231 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the area of a sector of a circle of radius 14 cm with central angle 180°? (Take π = 22/7)",
  "options": [
   "616 cm²",
   "44 cm²",
   "308 cm²",
   "318 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Sector area = (180/360) × πr² = (180/360) × (22/7) × 14² = 308 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "PQRS is a cyclic quadrilateral with ∠P = 105°. What is ∠R?",
  "options": [
   "105°",
   "90°",
   "85°",
   "75°"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Opposite angles of a cyclic quadrilateral sum to 180°: ∠R = 180° − 105° = 75°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "PQRS is a cyclic quadrilateral with ∠P = 75°. What is ∠R?",
  "options": [
   "105°",
   "75°",
   "90°",
   "45°"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Opposite angles of a cyclic quadrilateral sum to 180°: ∠R = 180° − 75° = 105°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "PQRS is a cyclic quadrilateral with ∠P = 120°. What is ∠R?",
  "options": [
   "120°",
   "60°",
   "90°",
   "70°"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Opposite angles of a cyclic quadrilateral sum to 180°: ∠R = 180° − 120° = 60°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonals of a rhombus are 12 cm and 16 cm. What is its area?",
  "options": [
   "192 cm²",
   "28 cm²",
   "96 cm²",
   "56 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Area of rhombus = ½ × product of diagonals = ½ × 12 × 16 = 96 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonals of a rhombus are 10 cm and 24 cm. What is its area?",
  "options": [
   "240 cm²",
   "34 cm²",
   "68 cm²",
   "120 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Area of rhombus = ½ × product of diagonals = ½ × 10 × 24 = 120 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A trapezium has parallel sides of 10 cm and 16 cm, and the distance between them is 6 cm. What is its area?",
  "options": [
   "78 cm²",
   "156 cm²",
   "60 cm²",
   "96 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Area of trapezium = ½ × (sum of parallel sides) × height = ½ × (10 + 16) × 6 = 78 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A trapezium has parallel sides of 8 cm and 14 cm, and the distance between them is 5 cm. What is its area?",
  "options": [
   "110 cm²",
   "55 cm²",
   "40 cm²",
   "70 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Area of trapezium = ½ × (sum of parallel sides) × height = ½ × (8 + 14) × 5 = 55 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A trapezium has parallel sides of 12 cm and 20 cm, and the distance between them is 7 cm. What is its area?",
  "options": [
   "224 cm²",
   "84 cm²",
   "112 cm²",
   "140 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Area of trapezium = ½ × (sum of parallel sides) × height = ½ × (12 + 20) × 7 = 112 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "ABCD is a trapezium with AB parallel to CD, vertices in order. If ∠A = 115°, what is ∠D?",
  "options": [
   "115°",
   "90°",
   "75°",
   "65°"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "∠A and ∠D are co-interior angles between the parallel sides AB and CD, so they are supplementary: ∠D = 180° − 115° = 65°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A rectangle is 6 cm by 8 cm. What is the length of its diagonal?",
  "options": [
   "10 cm",
   "14 cm",
   "28 cm",
   "7 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Diagonal = √(6² + 8²) = √100 = 10 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A rectangle is 9 cm by 12 cm. What is the length of its diagonal?",
  "options": [
   "21 cm",
   "15 cm",
   "42 cm",
   "8 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Diagonal = √(9² + 12²) = √225 = 15 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonals of parallelogram ABCD intersect at O. If AO = 7 cm, what is AC?",
  "options": [
   "7 cm",
   "28 cm",
   "14 cm",
   "9 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The diagonals of a parallelogram bisect each other, so AC = 2 × AO = 2 × 7 = 14 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonal of a square is 10 cm. What is its area?",
  "options": [
   "100 cm²",
   "40 cm²",
   "25 cm²",
   "50 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Area of square = ½ × diagonal² = ½ × 10² = 50 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonal of a square is 14 cm. What is its area?",
  "options": [
   "98 cm²",
   "196 cm²",
   "56 cm²",
   "49 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Area of square = ½ × diagonal² = ½ × 14² = 98 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is each interior angle of a regular polygon with 8 sides?",
  "options": [
   "45°",
   "135°",
   "120°",
   "140°"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Each interior angle = (n − 2) × 180° ÷ n = (8 − 2) × 180° ÷ 8 = 135°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is each interior angle of a regular polygon with 9 sides?",
  "options": [
   "40°",
   "125°",
   "140°",
   "145°"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Each interior angle = (n − 2) × 180° ÷ n = (9 − 2) × 180° ÷ 9 = 140°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is each interior angle of a regular polygon with 10 sides?",
  "options": [
   "36°",
   "129°",
   "149°",
   "144°"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Each interior angle = (n − 2) × 180° ÷ n = (10 − 2) × 180° ÷ 10 = 144°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A parallelogram has base 14 cm and corresponding height 9 cm. What is its area?",
  "options": [
   "126 cm²",
   "46 cm²",
   "23 cm²",
   "63 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Area of parallelogram = base × height = 14 × 9 = 126 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A parallelogram has base 18 cm and corresponding height 7 cm. What is its area?",
  "options": [
   "50 cm²",
   "126 cm²",
   "25 cm²",
   "63 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Area of parallelogram = base × height = 18 × 7 = 126 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Two tangents PA and PB are drawn from an external point P to a circle with centre O. If ∠AOB = 110°, what is ∠APB?",
  "options": [
   "110°",
   "55°",
   "70°",
   "90°"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "OA ⊥ PA and OB ⊥ PB, so in quadrilateral OAPB, ∠APB = 360° − 90° − 90° − 110° = 70°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Two tangents PA and PB are drawn from an external point P to a circle with centre O. If ∠AOB = 70°, what is ∠APB?",
  "options": [
   "70°",
   "35°",
   "90°",
   "110°"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "OA ⊥ PA and OB ⊥ PB, so in quadrilateral OAPB, ∠APB = 360° − 90° − 90° − 70° = 110°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Two tangents PA and PB are drawn from an external point P to a circle with centre O. If ∠AOB = 130°, what is ∠APB?",
  "options": [
   "50°",
   "130°",
   "65°",
   "90°"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "OA ⊥ PA and OB ⊥ PB, so in quadrilateral OAPB, ∠APB = 360° − 90° − 90° − 130° = 50°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "ABCD is a cyclic quadrilateral with ∠A = 3x° and ∠C = (1x + 40)°. What is ∠A?",
  "options": [
   "35°",
   "105°",
   "75°",
   "145°"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Opposite angles are supplementary: 3x + 1x + 40 = 180, so 4x = 140 and x = 35. Hence ∠A = 3 × 35 = 105°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "ABCD is a cyclic quadrilateral with ∠A = 2x° and ∠C = (1x + 30)°. What is ∠A?",
  "options": [
   "50°",
   "80°",
   "100°",
   "130°"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Opposite angles are supplementary: 2x + 1x + 30 = 180, so 3x = 150 and x = 50. Hence ∠A = 2 × 50 = 100°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "ABCD is a cyclic quadrilateral with ∠A = 4x° and ∠C = (1x + 30)°. What is ∠A?",
  "options": [
   "30°",
   "60°",
   "150°",
   "120°"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Opposite angles are supplementary: 4x + 1x + 30 = 180, so 5x = 150 and x = 30. Hence ∠A = 4 × 30 = 120°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle and chord AB subtends ∠AOB = 120° at the centre. What is the angle in the minor segment made by chord AB?",
  "options": [
   "120°",
   "60°",
   "130°",
   "110°"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The angle in the minor segment is half the reflex angle at the centre: ½ × (360° − 120°) = ½ × 240° = 120°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle and chord AB subtends ∠AOB = 100° at the centre. What is the angle in the minor segment made by chord AB?",
  "options": [
   "50°",
   "130°",
   "100°",
   "80°"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The angle in the minor segment is half the reflex angle at the centre: ½ × (360° − 100°) = ½ × 260° = 130°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "O is the centre of a circle and chord AB subtends ∠AOB = 140° at the centre. What is the angle in the minor segment made by chord AB?",
  "options": [
   "70°",
   "140°",
   "110°",
   "40°"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The angle in the minor segment is half the reflex angle at the centre: ½ × (360° − 140°) = ½ × 220° = 110°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A ring is formed by two concentric circles of radii 14 cm and 7 cm. What is the area of the ring? (Take π = 22/7)",
  "options": [
   "616 cm²",
   "154 cm²",
   "472 cm²",
   "462 cm²"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Area of ring = π(R² − r²) = (22/7) × (14² − 7²) = (22/7) × 147 = 462 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A ring is formed by two concentric circles of radii 21 cm and 14 cm. What is the area of the ring? (Take π = 22/7)",
  "options": [
   "770 cm²",
   "1386 cm²",
   "616 cm²",
   "154 cm²"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Area of ring = π(R² − r²) = (22/7) × (21² − 14²) = (22/7) × 245 = 770 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonals of a rhombus are 12 cm and 16 cm. What is the length of each side?",
  "options": [
   "14 cm",
   "10 cm",
   "12 cm",
   "16 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The diagonals bisect each other at right angles, so side = √((12/2)² + (16/2)²) = √(36 + 64) = 10 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonals of a rhombus are 10 cm and 24 cm. What is the length of each side?",
  "options": [
   "17 cm",
   "10 cm",
   "13 cm",
   "24 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The diagonals bisect each other at right angles, so side = √((10/2)² + (24/2)²) = √(25 + 144) = 13 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The diagonals of a rhombus are 18 cm and 24 cm. What is the length of each side?",
  "options": [
   "21 cm",
   "18 cm",
   "24 cm",
   "15 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The diagonals bisect each other at right angles, so side = √((18/2)² + (24/2)²) = √(81 + 144) = 15 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Each interior angle of a regular polygon is 150°. How many sides does it have?",
  "options": [
   "12",
   "30",
   "14",
   "10"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Each exterior angle = 180° − 150° = 30°, so number of sides = 360° ÷ 30° = 12.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Each interior angle of a regular polygon is 156°. How many sides does it have?",
  "options": [
   "24",
   "15",
   "17",
   "13"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Each exterior angle = 180° − 156° = 24°, so number of sides = 360° ÷ 24° = 15.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "Each interior angle of a regular polygon is 160°. How many sides does it have?",
  "options": [
   "20",
   "16",
   "18",
   "28"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Each exterior angle = 180° − 160° = 20°, so number of sides = 360° ÷ 20° = 18.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "How many diagonals does a polygon with 8 sides have?",
  "options": [
   "40",
   "28",
   "24",
   "20"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Number of diagonals = n(n − 3)/2 = 8 × 5 ÷ 2 = 20.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "How many diagonals does a polygon with 10 sides have?",
  "options": [
   "35",
   "70",
   "45",
   "30"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Number of diagonals = n(n − 3)/2 = 10 × 7 ÷ 2 = 35.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "How many diagonals does a polygon with 12 sides have?",
  "options": [
   "108",
   "54",
   "66",
   "36"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Number of diagonals = n(n − 3)/2 = 12 × 9 ÷ 2 = 54.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "In a parallelogram, two adjacent angles are (2x + 10)° and (3x − 20)°. What is the larger of the two angles?",
  "options": [
   "86°",
   "38°",
   "94°",
   "90°"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Adjacent angles are supplementary: 2x + 10 + 3x − 20 = 180, so x = 38. The angles are 86° and 94°, so the larger is 94°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "In a parallelogram, two adjacent angles are (3x + 5)° and (2x + 25)°. What is the larger of the two angles?",
  "options": [
   "85°",
   "30°",
   "90°",
   "95°"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Adjacent angles are supplementary: 3x + 5 + 2x + 25 = 180, so x = 30. The angles are 95° and 85°, so the larger is 95°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A tangent to a circle touches it at A and AB is a chord. The angle between the tangent and chord AB is 65°. What is the angle in the alternate segment made by chord AB?",
  "options": [
   "65°",
   "115°",
   "25°",
   "130°"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "By the alternate segment theorem, the angle between tangent and chord equals the angle in the alternate segment, so it is 65°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "A tangent to a circle touches it at A and AB is a chord. The angle between the tangent and chord AB is 55°. What is the angle in the alternate segment made by chord AB?",
  "options": [
   "125°",
   "55°",
   "35°",
   "110°"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "By the alternate segment theorem, the angle between tangent and chord equals the angle in the alternate segment, so it is 55°.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the perimeter of a sector of a circle of radius 14 cm with central angle 90°? (Take π = 22/7)",
  "options": [
   "22 cm",
   "88 cm",
   "50 cm",
   "36 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Arc length = (90/360) × 2 × (22/7) × 14 = 22 cm. Perimeter = arc + 2 × radius = 22 + 28 = 50 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the perimeter of a sector of a circle of radius 21 cm with central angle 60°? (Take π = 22/7)",
  "options": [
   "22 cm",
   "132 cm",
   "43 cm",
   "64 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Arc length = (60/360) × 2 × (22/7) × 21 = 22 cm. Perimeter = arc + 2 × radius = 22 + 42 = 64 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "What is the perimeter of a sector of a circle of radius 7 cm with central angle 180°? (Take π = 22/7)",
  "options": [
   "36 cm",
   "22 cm",
   "44 cm",
   "29 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Arc length = (180/360) × 2 × (22/7) × 7 = 22 cm. Perimeter = arc + 2 × radius = 22 + 14 = 36 cm.",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The circumference of a circle is 88 cm. What is its area? (Take π = 22/7)",
  "options": [
   "276.57 cm²",
   "616 cm²",
   "176 cm²",
   "308 cm²"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "2πr = 88 gives r = 88 ÷ (2 × 22/7) = 14 cm. Area = πr² = (22/7) × 14² = 616 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The circumference of a circle is 44 cm. What is its area? (Take π = 22/7)",
  "options": [
   "138.29 cm²",
   "88 cm²",
   "154 cm²",
   "77 cm²"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "2πr = 44 gives r = 44 ÷ (2 × 22/7) = 7 cm. Area = πr² = (22/7) × 7² = 154 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 },
 {
  "question": "The circumference of a circle is 132 cm. What is its area? (Take π = 22/7)",
  "options": [
   "414.86 cm²",
   "264 cm²",
   "693 cm²",
   "1386 cm²"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "2πr = 132 gives r = 132 ÷ (2 × 22/7) = 21 cm. Area = πr² = (22/7) × 21² = 1386 cm².",
  "topic": "Geometry: Circles & Quadrilaterals"
 }
],
 "mensuration2d": [
 {
  "question": "What is the area of a square of side 9 cm?",
  "options": [
   "36 cm²",
   "90 cm²",
   "100 cm²",
   "81 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area of a square = side² = 9² = 81 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the area of a square of side 13 cm?",
  "options": [
   "52 cm²",
   "182 cm²",
   "196 cm²",
   "169 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area of a square = side² = 13² = 169 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the area of a square of side 16 cm?",
  "options": [
   "64 cm²",
   "272 cm²",
   "289 cm²",
   "256 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area of a square = side² = 16² = 256 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the perimeter of a square of side 14 cm?",
  "options": [
   "56 cm",
   "28 cm",
   "196 cm",
   "60 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Perimeter of a square = 4 × side = 4 × 14 = 56 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the perimeter of a square of side 21 cm?",
  "options": [
   "42 cm",
   "84 cm",
   "441 cm",
   "88 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Perimeter of a square = 4 × side = 4 × 21 = 84 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle is 12 cm long and 8 cm wide. What is its area?",
  "options": [
   "40 cm²",
   "108 cm²",
   "96 cm²",
   "104 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Area of a rectangle = length × breadth = 12 × 8 = 96 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle is 15 cm long and 9 cm wide. What is its area?",
  "options": [
   "135 cm²",
   "48 cm²",
   "150 cm²",
   "144 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Area of a rectangle = length × breadth = 15 × 9 = 135 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle is 20 cm long and 7 cm wide. What is its area?",
  "options": [
   "54 cm²",
   "160 cm²",
   "140 cm²",
   "147 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Area of a rectangle = length × breadth = 20 × 7 = 140 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle is 18 m long and 11 m wide. What is its perimeter?",
  "options": [
   "29 m",
   "198 m",
   "47 m",
   "58 m"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Perimeter = 2(length + breadth) = 2(18 + 11) = 58 m.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle is 25 m long and 14 m wide. What is its perimeter?",
  "options": [
   "39 m",
   "350 m",
   "78 m",
   "64 m"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Perimeter = 2(length + breadth) = 2(25 + 14) = 78 m.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the area of a triangle with base 16 cm and height 9 cm?",
  "options": [
   "144 cm²",
   "72 cm²",
   "88 cm²",
   "81 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Area = ½ × base × height = ½ × 16 × 9 = 72 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the area of a triangle with base 24 cm and height 15 cm?",
  "options": [
   "360 cm²",
   "204 cm²",
   "195 cm²",
   "180 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area = ½ × base × height = ½ × 24 × 15 = 180 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The sides of a triangle are 9 cm, 12 cm and 15 cm. What is its perimeter?",
  "options": [
   "21 cm",
   "41 cm",
   "30 cm",
   "36 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Perimeter = 9 + 12 + 15 = 36 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The sides of a triangle are 13 cm, 14 cm and 15 cm. What is its perimeter?",
  "options": [
   "42 cm",
   "27 cm",
   "47 cm",
   "30 cm"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Perimeter = 13 + 14 + 15 = 42 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A parallelogram has base 18 cm and corresponding height 7 cm. What is its area?",
  "options": [
   "126 cm²",
   "63 cm²",
   "50 cm²",
   "144 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Area of a parallelogram = base × height = 18 × 7 = 126 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A parallelogram has base 22 cm and corresponding height 9 cm. What is its area?",
  "options": [
   "99 cm²",
   "62 cm²",
   "198 cm²",
   "220 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Area of a parallelogram = base × height = 22 × 9 = 198 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The diagonals of a rhombus are 16 cm and 12 cm. What is its area?",
  "options": [
   "192 cm²",
   "96 cm²",
   "28 cm²",
   "106 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Area of a rhombus = ½ × d₁ × d₂ = ½ × 16 × 12 = 96 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The diagonals of a rhombus are 20 cm and 18 cm. What is its area?",
  "options": [
   "360 cm²",
   "180 cm²",
   "38 cm²",
   "190 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Area of a rhombus = ½ × d₁ × d₂ = ½ × 20 × 18 = 180 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A trapezium has parallel sides 14 cm and 10 cm, and the distance between them is 8 cm. What is its area?",
  "options": [
   "192 cm²",
   "96 cm²",
   "104 cm²",
   "112 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Area = ½ × (sum of parallel sides) × height = ½ × (14 + 10) × 8 = 96 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A trapezium has parallel sides 22 cm and 16 cm, and the distance between them is 9 cm. What is its area?",
  "options": [
   "342 cm²",
   "171 cm²",
   "180 cm²",
   "198 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Area = ½ × (sum of parallel sides) × height = ½ × (22 + 16) × 9 = 171 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the area of a circle of radius 7 cm?",
  "options": [
   "44 cm²",
   "176 cm²",
   "616 cm²",
   "154 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area = πr² = (22/7) × 7² = 154 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the area of a circle of radius 14 cm?",
  "options": [
   "88 cm²",
   "638 cm²",
   "1386 cm²",
   "616 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Area = πr² = (22/7) × 14² = 616 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the circumference of a circle of radius 7 cm?",
  "options": [
   "22 cm",
   "154 cm",
   "66 cm",
   "44 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Circumference = 2πr = 2 × (22/7) × 7 = 44 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the circumference of a circle of radius 21 cm?",
  "options": [
   "66 cm",
   "132 cm",
   "1386 cm",
   "154 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Circumference = 2πr = 2 × (22/7) × 21 = 132 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the area of a sector of a circle of radius 14 cm with central angle 90°?",
  "options": [
   "154 cm²",
   "616 cm²",
   "308 cm²",
   "231 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Sector area = (θ/360°)πr² = (90/360) × (22/7) × 14² = 154 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the area of a semicircle of radius 7 cm?",
  "options": [
   "77 cm²",
   "154 cm²",
   "22 cm²",
   "99 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Area of a semicircle = ½πr² = ½ × (22/7) × 7² = 77 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The area of a square is 225 cm². What is the length of its side?",
  "options": [
   "25 cm",
   "15 cm",
   "20 cm",
   "12 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Side = √area = √225 = 15 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle has area 240 cm² and breadth 12 cm. What is its length?",
  "options": [
   "12 cm",
   "20 cm",
   "24 cm",
   "18 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Length = area ÷ breadth = 240 ÷ 12 = 20 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A triangle has area 90 cm² and base 15 cm. What is its height?",
  "options": [
   "6 cm",
   "15 cm",
   "10 cm",
   "12 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Height = 2 × area ÷ base = 2 × 90 ÷ 15 = 12 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a circle has circumference 88 cm. What is its radius?",
  "options": [
   "7 cm",
   "14 cm",
   "28 cm",
   "11 cm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "2πr = 88, so r = 88 ÷ (2 × 22/7) = 14 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A path 3 m wide is built inside a rectangular park 50 m long and 30 m wide, running along all four sides. What is the area of the path?",
  "options": [
   "480 m²",
   "231 m²",
   "444 m²",
   "1056 m²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Inner rectangle = (50 − 6) × (30 − 6) = 44 × 24 = 1056 m². Path area = 1500 − 1056 = 444 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A path 2 m wide is built inside a rectangular park 40 m long and 26 m wide, running along all four sides. What is the area of the path?",
  "options": [
   "264 m²",
   "128 m²",
   "792 m²",
   "248 m²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Inner rectangle = (40 − 4) × (26 − 4) = 36 × 22 = 792 m². Path area = 1040 − 792 = 248 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A path 2 m wide runs outside around a square garden of side 30 m. What is the area of the path?",
  "options": [
   "240 m²",
   "124 m²",
   "256 m²",
   "1156 m²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Outer square side = 30 + 4 = 34 m. Path area = 34² − 30² = 1156 − 900 = 256 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A path 3 m wide runs outside around a rectangular field 36 m by 24 m. What is the area of the path?",
  "options": [
   "396 m²",
   "360 m²",
   "189 m²",
   "1260 m²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Outer rectangle = 42 × 30 = 1260 m². Path area = 1260 − 864 = 396 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangular field 45 m long and 30 m wide is fenced once all around at ₹60 per metre. What is the total cost?",
  "options": [
   "₹9000",
   "₹8100",
   "₹4500",
   "₹9600"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Perimeter = 2(45 + 30) = 150 m. Cost = 150 × ₹60 = ₹9000.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A square plot of side 25 m is fenced with 3 rounds of wire costing ₹40 per metre. What is the total cost of the wire?",
  "options": [
   "₹4000",
   "₹5000",
   "₹13000",
   "₹12000"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "One round = 4 × 25 = 100 m; 3 rounds = 300 m. Cost = 300 × ₹40 = ₹12000.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A floor 9 m long and 6 m wide is tiled with square tiles of side 50 cm. How many tiles are needed?",
  "options": [
   "108 tiles",
   "162 tiles",
   "216 tiles",
   "240 tiles"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Floor area = 9 × 6 = 54 m². One tile = 0.5 × 0.5 = 0.25 m². Tiles = 54 ÷ 0.25 = 216.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A floor 12 m by 8 m is covered with rectangular tiles 40 cm by 20 cm, each costing ₹25. What is the total cost of the tiles?",
  "options": [
   "₹15000",
   "₹30000",
   "₹27500",
   "₹32500"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Floor area = 96 m²; one tile = 0.4 × 0.2 = 0.08 m², so 1200 tiles are needed. Cost = 1200 × ₹25 = ₹30000.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a circle of diameter 14 cm is cut out from a square sheet of side 14 cm. What is the area of the remaining (shaded) part of the sheet?",
  "options": [
   "42 cm²",
   "154 cm²",
   "64 cm²",
   "196 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Square area = 14² = 196 cm²; circle radius = 7 cm, area = (22/7) × 49 = 154 cm². Remaining area = 196 − 154 = 42 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a semicircular piece of radius 7 cm is cut out from a rectangular sheet 20 cm by 14 cm. What is the area of the remaining part?",
  "options": [
   "126 cm²",
   "77 cm²",
   "203 cm²",
   "210 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Rectangle area = 280 cm²; semicircle area = ½ × (22/7) × 7² = 77 cm². Remaining = 280 − 77 = 203 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Using Heron's formula, what is the area of a triangle with sides 13 cm, 14 cm and 15 cm?",
  "options": [
   "84 cm²",
   "96 cm²",
   "91 cm²",
   "70 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "s = (13 + 14 + 15)/2 = 21. Area = √[s(s−a)(s−b)(s−c)] = √[21 × 8 × 7 × 6] = 84 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Using Heron's formula, what is the area of a triangle with sides 10 cm, 17 cm and 21 cm?",
  "options": [
   "96 cm²",
   "85 cm²",
   "70 cm²",
   "84 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "s = (10 + 17 + 21)/2 = 24. Area = √[s(s−a)(s−b)(s−c)] = √[24 × 14 × 7 × 3] = 84 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the area of an equilateral triangle of side 12 cm?",
  "options": [
   "18√3 cm²",
   "36√3 cm²",
   "48√3 cm²",
   "72√3 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Area of an equilateral triangle = (√3/4) × side² = (√3/4) × 12² = 36√3 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the area of an equilateral triangle of side 16 cm?",
  "options": [
   "32√3 cm²",
   "64√3 cm²",
   "76√3 cm²",
   "128√3 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Area of an equilateral triangle = (√3/4) × side² = (√3/4) × 16² = 64√3 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the length of the arc of a sector of radius 21 cm and central angle 120°?",
  "options": [
   "44 cm",
   "132 cm",
   "462 cm",
   "66 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Arc length = (θ/360°) × 2πr = (120/360) × 2 × (22/7) × 21 = 44 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the area of a sector of radius 14 cm and central angle 135°?",
  "options": [
   "308 cm²",
   "616 cm²",
   "385 cm²",
   "231 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Sector area = (135/360) × (22/7) × 14² = 231 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the area of an annulus (ring) with outer radius 14 cm and inner radius 7 cm?",
  "options": [
   "616 cm²",
   "154 cm²",
   "770 cm²",
   "462 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Annulus area = π(R² − r²) = (22/7) × (196 − 49) = (22/7) × 147 = 462 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the area of an annulus (ring) with outer radius 21 cm and inner radius 14 cm?",
  "options": [
   "1386 cm²",
   "154 cm²",
   "770 cm²",
   "1078 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Annulus area = π(R² − r²) = (22/7) × (441 − 196) = (22/7) × 245 = 770 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle is 9 cm long and 12 cm wide. What is the length of its diagonal?",
  "options": [
   "21 cm",
   "13 cm",
   "15 cm",
   "18 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Diagonal = √(9² + 12²) = √(81 + 144) = √225 = 15 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "What is the diagonal of a square of side 10 cm?",
  "options": [
   "10√2 cm",
   "20 cm",
   "10 cm",
   "5√2 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Diagonal of a square = side × √2 = 10√2 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The diagonals of a rhombus are 16 cm and 12 cm. What is the length of each side?",
  "options": [
   "14 cm",
   "20 cm",
   "10 cm",
   "8 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Diagonals bisect each other at right angles, so side = √(8² + 6²) = √100 = 10 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, the circumference of a circle is 132 cm. What is its area?",
  "options": [
   "1386 cm²",
   "616 cm²",
   "924 cm²",
   "1232 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "2πr = 132 gives r = 21 cm. Area = (22/7) × 21² = 1386 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, the area of a circle is 616 cm². What is its circumference?",
  "options": [
   "44 cm",
   "88 cm",
   "176 cm",
   "66 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "πr² = 616 gives r² = 196, so r = 14 cm. Circumference = 2 × (22/7) × 14 = 88 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The diagonal of a square is 12 cm. What is its area?",
  "options": [
   "144 cm²",
   "36 cm²",
   "60 cm²",
   "72 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Area of a square = diagonal²/2 = 144/2 = 72 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The area of a square is 200 cm². What is the length of its diagonal?",
  "options": [
   "10 cm",
   "40 cm",
   "20 cm",
   "14 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Diagonal² = 2 × area = 400, so diagonal = 20 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The length and breadth of a rectangle are in the ratio 5 : 3 and its perimeter is 64 cm. What is its area?",
  "options": [
   "135 cm²",
   "240 cm²",
   "375 cm²",
   "256 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Let length = 5x, breadth = 3x. Perimeter 2(5x + 3x) = 64 gives x = 4, so length = 20 cm, breadth = 12 cm. Area = 240 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The length and breadth of a rectangle are in the ratio 5 : 3 and its area is 540 cm². What is its perimeter?",
  "options": [
   "96 cm",
   "80 cm",
   "108 cm",
   "84 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Let length = 5x, breadth = 3x. Area 15x² = 540 gives x = 6, so length = 30 cm, breadth = 18 cm. Perimeter = 2(30 + 18) = 96 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A parallelogram has adjacent sides 15 cm and 9 cm, and the height on the 15 cm side is 6 cm. What is its perimeter?",
  "options": [
   "90 cm",
   "30 cm",
   "48 cm",
   "54 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Perimeter = 2 × (15 + 9) = 48 cm. (The height is needed for area, not perimeter.)",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rhombus has area 240 cm² and one diagonal of 20 cm. What is the length of the other diagonal?",
  "options": [
   "12 cm",
   "24 cm",
   "20 cm",
   "30 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "½ × 20 × d = 240, so d = 480 ÷ 20 = 24 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "An isosceles trapezium has parallel sides 20 cm and 12 cm and each non-parallel side is 5 cm. What is its perimeter?",
  "options": [
   "37 cm",
   "47 cm",
   "42 cm",
   "32 cm"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Perimeter = 20 + 12 + 5 + 5 = 42 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A trapezium has area 140 cm² and the distance between its parallel sides is 10 cm. What is the sum of the lengths of the parallel sides?",
  "options": [
   "14 cm",
   "20 cm",
   "35 cm",
   "28 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "½ × (sum of parallel sides) × 10 = 140, so sum = 280 ÷ 10 = 28 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the perimeter of a semicircular region of radius 14 cm?",
  "options": [
   "72 cm",
   "88 cm",
   "44 cm",
   "58 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Perimeter = semicircular arc + diameter = πr + 2r = (22/7) × 14 + 28 = 44 + 28 = 72 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the perimeter of a quadrant (quarter circle) of radius 14 cm?",
  "options": [
   "50 cm",
   "72 cm",
   "22 cm",
   "88 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Perimeter = quarter arc + 2 radii = ½ × (22/7) × 14 + 28 = 22 + 28 = 50 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a circular garden of radius 14 m has a path 7 m wide around it on the outside. What is the area of the path?",
  "options": [
   "770 m²",
   "1386 m²",
   "154 m²",
   "924 m²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Outer radius = 21 m. Path area = π(21² − 14²) = (22/7) × 245 = 770 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a circular garden of radius 21 m has a path 7 m wide around it on the outside. What is the area of the path?",
  "options": [
   "2464 m²",
   "154 m²",
   "1078 m²",
   "1232 m²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Outer radius = 28 m. Path area = π(28² − 21²) = (22/7) × 343 = 1078 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Two paths, each 4 m wide, cross at right angles through the centre of a rectangular park 50 m long and 30 m wide, one along the length and one along the breadth. What is the total area of the paths?",
  "options": [
   "304 m²",
   "320 m²",
   "288 m²",
   "1196 m²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Path area = 50 × 4 + 30 × 4 − 4 × 4 (the crossing counted twice) = 200 + 120 − 16 = 304 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Two paths, each 5 m wide, cross at right angles through the centre of a rectangular park 60 m long and 40 m wide, one along the length and one along the breadth. What is the total area of the paths?",
  "options": [
   "500 m²",
   "450 m²",
   "475 m²",
   "1925 m²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Path area = 60 × 5 + 40 × 5 − 5 × 5 (the crossing counted twice) = 300 + 200 − 25 = 475 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A wire in the shape of a square of side 15 cm is bent into a rectangle of length 20 cm. What is the breadth of the rectangle?",
  "options": [
   "10 cm",
   "15 cm",
   "5 cm",
   "20 cm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Wire length = 4 × 15 = 60 cm. For the rectangle, 2(20 + breadth) = 60, so breadth = 10 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A wire in the shape of a rectangle 18 cm by 12 cm is bent into a square. What is the area of the square?",
  "options": [
   "225 cm²",
   "216 cm²",
   "240 cm²",
   "196 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Wire length = 2(18 + 12) = 60 cm, so the square's side = 60 ÷ 4 = 15 cm and its area = 225 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "An isosceles triangle has equal sides of 13 cm each and a base of 10 cm. What is its area?",
  "options": [
   "65 cm²",
   "60 cm²",
   "130 cm²",
   "50 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Height = √(13² − 5²) = √(169 − 25) = 12 cm. Area = ½ × 10 × 12 = 60 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, four quadrants of radius 14 cm are cut out from the four corners of a square sheet of side 28 cm. What is the area of the remaining part?",
  "options": [
   "476 cm²",
   "616 cm²",
   "168 cm²",
   "322 cm²"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The four quadrants together make one circle of radius 14 cm, area (22/7) × 14² = 616 cm². Remaining area = 28² − 616 = 784 − 616 = 168 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, two semicircular regions of radius 7 cm are cut out from a rectangular sheet 28 cm by 14 cm. What is the area of the remaining part?",
  "options": [
   "315 cm²",
   "238 cm²",
   "154 cm²",
   "252 cm²"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The two semicircles make one circle of radius 7 cm, area 154 cm². Remaining area = 392 − 154 = 238 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A square is inscribed in a circle of diameter 28 cm. What is the area of the square?",
  "options": [
   "784 cm²",
   "196 cm²",
   "448 cm²",
   "392 cm²"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The circle's diameter is the square's diagonal, so area = diagonal²/2 = 28²/2 = 392 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a square of area 200 cm² is inscribed in a circle. What is the area of the circle, approximately?",
  "options": [
   "1257.14 cm²",
   "200 cm²",
   "157.14 cm²",
   "314.29 cm²"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Diagonal of the square = √(2 × 200) = 20 cm, so the circle's radius = 10 cm. Area = (22/7) × 100 = 314.29 cm² (approx.).",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangular field 60 m by 40 m is fenced with 3 rounds of wire at ₹45 per metre, leaving a gate 4 m wide unfenced in each round. What is the total cost?",
  "options": [
   "₹27000",
   "₹26460",
   "₹25460",
   "₹8820"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Perimeter = 2(60 + 40) = 200 m; per round wire = 200 − 4 = 196 m. Total wire = 3 × 196 = 588 m. Cost = 588 × ₹45 = ₹26460.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Fencing a square plot with 2 rounds of wire at ₹30 per metre costs ₹7200 in total. What is the area of the plot?",
  "options": [
   "3600 m²",
   "1440 m²",
   "900 m²",
   "600 m²"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Total wire = 7200 ÷ 30 = 240 m, so one round (perimeter) = 120 m and side = 30 m. Area = 900 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A floor 12 m by 9 m is tiled with square tiles of side 60 cm. If 10% extra tiles are bought for breakage, how many tiles are bought in all?",
  "options": [
   "300 tiles",
   "310 tiles",
   "330 tiles",
   "360 tiles"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Floor area = 108 m²; one tile = 0.36 m², so 300 tiles are needed. With 10% extra: 300 × 1.1 = 330 tiles.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A floor 10 m by 8 m has a border 1 m wide all around it which alone is tiled with square tiles of side 50 cm. How many tiles are needed for the border?",
  "options": [
   "320 tiles",
   "64 tiles",
   "160 tiles",
   "128 tiles"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Border area = 80 − 8 × 6 = 80 − 48 = 32 m². One tile = 0.25 m², so tiles = 32 ÷ 0.25 = 128.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, the difference between the outer and inner circumferences of a circular ring is 44 cm. What is the width of the ring?",
  "options": [
   "14 cm",
   "7 cm",
   "3.5 cm",
   "11 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "2π(R − r) = 44, so width R − r = 44 ÷ (2 × 22/7) = 7 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, an annulus has area 462 cm² and outer radius 14 cm. What is its inner radius?",
  "options": [
   "10 cm",
   "5 cm",
   "12 cm",
   "7 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "π(14² − r²) = 462 gives 196 − r² = 147, so r² = 49 and r = 7 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, what is the perimeter of a sector of radius 21 cm and central angle 120°?",
  "options": [
   "44 cm",
   "86 cm",
   "132 cm",
   "65 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Arc length = (120/360) × 2 × (22/7) × 21 = 44 cm. Perimeter = arc + 2 radii = 44 + 42 = 86 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a sector of radius 14 cm has area 154 cm². What is its central angle?",
  "options": [
   "45 degrees",
   "120 degrees",
   "90 degrees",
   "60 degrees"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "(θ/360) × (22/7) × 14² = 154, i.e. (θ/360) × 616 = 154, so θ = 90 degrees.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The diagonals of a rhombus are in the ratio 3 : 4 and its area is 216 cm². What is the length of each side?",
  "options": [
   "12 cm",
   "18 cm",
   "10 cm",
   "15 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Let the diagonals be 3x and 4x. Area = ½ × 3x × 4x = 6x² = 216, so x = 6 and the diagonals are 18 cm and 24 cm. Side = √(9² + 12²) = 15 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The diagonals of a rhombus add up to 28 cm and its area is 96 cm². What is the length of each side?",
  "options": [
   "14 cm",
   "12 cm",
   "10 cm",
   "8 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "d₁ + d₂ = 28 and ½d₁d₂ = 96, so d₁d₂ = 192; hence the diagonals are 12 cm and 16 cm. Side = √(6² + 8²) = 10 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The length of a rectangle exceeds its breadth by 5 cm and its area is 300 cm². What is its perimeter?",
  "options": [
   "70 cm",
   "60 cm",
   "80 cm",
   "55 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Let breadth = x; x(x + 5) = 300 gives x = 15, so length = 20 cm. Perimeter = 2(20 + 15) = 70 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rectangle has perimeter 56 cm and its length exceeds its breadth by 8 cm. What is its area?",
  "options": [
   "180 cm²",
   "196 cm²",
   "160 cm²",
   "168 cm²"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Length + breadth = 28 and length − breadth = 8, so length = 18 cm, breadth = 10 cm. Area = 180 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "The sides of a triangle are in the ratio 3 : 4 : 5 and its perimeter is 60 cm. What is its area?",
  "options": [
   "300 cm²",
   "120 cm²",
   "150 cm²",
   "180 cm²"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Sides are 15 cm, 20 cm and 25 cm (3x + 4x + 5x = 60 gives x = 5). Since 15² + 20² = 25² it is right-angled, so area = ½ × 15 × 20 = 150 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "An isosceles triangle has perimeter 50 cm and base 16 cm. What is its area?",
  "options": [
   "136 cm²",
   "120 cm²",
   "240 cm²",
   "100 cm²"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Each equal side = (50 − 16)/2 = 17 cm. Height = √(17² − 8²) = √(289 − 64) = 15 cm. Area = ½ × 16 × 15 = 120 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A path of uniform width built inside a rectangular park 50 m by 30 m, along all four sides, has area 444 m². What is the width of the path?",
  "options": [
   "3 m",
   "2 m",
   "4 m",
   "6 m"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Inner area = 1500 − 444 = 1056 m². With width w, (50 − 2w)(30 − 2w) = 1056, which gives w = 3 m (check: 44 × 24 = 1056).",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A path of uniform width built outside around a square garden of side 20 m has area 176 m². What is the width of the path?",
  "options": [
   "4 m",
   "1 m",
   "3 m",
   "2 m"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Outer area = 400 + 176 = 576 m², so the outer side = 24 m. Width = (24 − 20)/2 = 2 m.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a wire in the shape of a square of side 22 cm is bent into a circle. What is the area enclosed by the circle?",
  "options": [
   "616 cm²",
   "484 cm²",
   "154 cm²",
   "528 cm²"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Wire length = 4 × 22 = 88 cm = 2πr, so r = 14 cm. Area = (22/7) × 14² = 616 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a wire in the shape of a circle of radius 14 cm is bent into a square. What is the area enclosed by the square?",
  "options": [
   "616 cm²",
   "400 cm²",
   "484 cm²",
   "352 cm²"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Wire length = 2 × (22/7) × 14 = 88 cm, so the square's side = 88 ÷ 4 = 22 cm and its area = 484 cm².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a wheel of diameter 70 cm rolls along the ground. How many revolutions does it make to cover 440 m?",
  "options": [
   "100 revolutions",
   "200 revolutions",
   "220 revolutions",
   "440 revolutions"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Circumference = (22/7) × 70 = 220 cm = 2.2 m. Revolutions = 440 ÷ 2.2 = 200.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a wheel of diameter 56 cm makes 500 revolutions. What distance does it cover?",
  "options": [
   "880 m",
   "440 m",
   "1760 m",
   "800 m"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Circumference = (22/7) × 56 = 176 cm = 1.76 m. Distance = 500 × 1.76 = 880 m.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a cow is tied by a rope 14 m long at a corner of a square field, so it can graze inside the field. What area can it graze?",
  "options": [
   "308 m²",
   "616 m²",
   "231 m²",
   "154 m²"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "At a corner the cow grazes a quadrant of radius 14 m: area = ¼ × (22/7) × 14² = 154 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "Taking π = 22/7, a cow is tied by a rope 21 m long at a corner of a square field, so it can graze inside the field. What area can it graze?",
  "options": [
   "693 m²",
   "346.5 m²",
   "1386 m²",
   "423.5 m²"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "At a corner the cow grazes a quadrant of radius 21 m: area = ¼ × (22/7) × 21² = 346.5 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "An L-shaped plot has corners, in metres, at (0, 0), (12, 0), (12, 5), (7, 5), (7, 10) and (0, 10), taken in order. What is its area?",
  "options": [
   "120 m²",
   "85 m²",
   "70 m²",
   "95 m²"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Split it into a 12 m by 5 m rectangle (60 m²) and a 7 m by 5 m rectangle above it (35 m²). Total area = 60 + 35 = 95 m².",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A staircase-shaped plot has corners, in metres, at (0, 0), (15, 0), (15, 4), (10, 4), (10, 8), (5, 8), (5, 12) and (0, 12), taken in order. What is its perimeter?",
  "options": [
   "42 m",
   "54 m",
   "66 m",
   "48 m"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Adding the side lengths in order: 15 + 4 + 5 + 4 + 5 + 4 + 5 + 12 = 54 m.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "An isosceles trapezium has parallel sides 26 cm and 10 cm and height 6 cm. What is its perimeter?",
  "options": [
   "46 cm",
   "48 cm",
   "56 cm",
   "66 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Each non-parallel side overhangs by (26 − 10)/2 = 8 cm, so its length = √(8² + 6²) = 10 cm. Perimeter = 26 + 10 + 10 + 10 = 56 cm.",
  "topic": "Mensuration 2D"
 },
 {
  "question": "A rhombus has side 13 cm and one diagonal of 10 cm. What is its area?",
  "options": [
   "130 cm²",
   "60 cm²",
   "120 cm²",
   "240 cm²"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Half the other diagonal = √(13² − 5²) = √(169 − 25) = 12 cm, so the other diagonal is 24 cm. Area = ½ × 10 × 24 = 120 cm².",
  "topic": "Mensuration 2D"
 }
],
 "mensuration3d": [
 {
  "question": "Find the curved surface area of a cylinder of radius 7 cm and height 10 cm. (Take π = 22/7.)",
  "options": [
   "748 cm²",
   "440 cm²",
   "220 cm²",
   "154 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Curved surface area = 2πrh = 2 × (22/7) × 7 × 10 = 440 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboid measures 5 cm × 4 cm × 3 cm. What is its volume?",
  "options": [
   "60 cm³",
   "94 cm³",
   "20 cm³",
   "120 cm³"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Volume of a cuboid = l × b × h = 5 × 4 × 3 = 60 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the volume of a cube whose edge is 6 cm?",
  "options": [
   "36 cm³",
   "238.6 cm³",
   "432 cm³",
   "216 cm³"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Volume of a cube = edge³ = 6³ = 216 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the volume of a cube whose edge is 10 cm?",
  "options": [
   "100 cm³",
   "600 cm³",
   "2000 cm³",
   "1000 cm³"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Volume of a cube = edge³ = 10³ = 1000 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cylindrical tank has radius 7 cm and height 10 cm. Find its volume. (Take π = 22/7.)",
  "options": [
   "440 cm³",
   "1540 cm³",
   "220 cm³",
   "513.33 cm³"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Volume of a cylinder = πr²h = (22/7) × 7² × 10 = 1540 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the surface area of a sphere of radius 7 cm? (Take π = 22/7.)",
  "options": [
   "616 cm²",
   "308 cm²",
   "154 cm²",
   "462 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Surface area of a sphere = 4πr² = 4 × (22/7) × 7² = 616 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The edge of a cube is 6 cm. What is the length of its space diagonal?",
  "options": [
   "6√2 cm",
   "12 cm",
   "18 cm",
   "6√3 cm"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Space diagonal of a cube = edge × √3 = 6√3 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboid measures 3 cm × 4 cm × 12 cm. Find the length of its space diagonal.",
  "options": [
   "19 cm",
   "12.5 cm",
   "13 cm",
   "15 cm"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Diagonal = √(l² + b² + h²) = √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Find the total surface area of a cuboid of length 8 cm, breadth 3 cm and height 5 cm.",
  "options": [
   "79 cm²",
   "110 cm²",
   "78 cm²",
   "158 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "TSA = 2(lb + bh + hl) = 2(8×3 + 3×5 + 5×8) = 2 × 79 = 158 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cone has base radius 7 cm and height 12 cm. What is its volume? (Take π = 22/7.)",
  "options": [
   "1848 cm³",
   "616 cm³",
   "924 cm³",
   "308 cm³"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Volume of a cone = (1/3)πr²h = (1/3) × (22/7) × 7² × 12 = 616 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A triangular prism has a triangular base of base 8 cm and height 3 cm, and its length is 5 cm. Find its volume.",
  "options": [
   "120 cm³",
   "60 cm³",
   "12 cm³",
   "90 cm³"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Volume = area of triangular base × length = (1/2 × 8 × 3) × 5 = 60 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The edge of a cubical box is 7 cm. Find its total surface area.",
  "options": [
   "196 cm²",
   "245 cm²",
   "392 cm²",
   "294 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Total surface area of a cube = 6 × edge² = 6 × 7² = 294 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The base radius of a cone is 14 cm and its slant height is 15 cm. Find its curved surface area. (Take π = 22/7.)",
  "options": [
   "660 cm²",
   "1276 cm²",
   "1320 cm²",
   "616 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Curved surface area of a cone = πrl = (22/7) × 14 × 15 = 660 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cylindrical tank has radius 7 cm and height 20 cm. Find its volume. (Take π = 22/7.)",
  "options": [
   "880 cm³",
   "440 cm³",
   "3080 cm³",
   "1026.67 cm³"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Volume of a cylinder = πr²h = (22/7) × 7² × 20 = 3080 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The edge of a cubical box is 5 cm. Find its total surface area.",
  "options": [
   "150 cm²",
   "100 cm²",
   "125 cm²",
   "200 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Total surface area of a cube = 6 × edge² = 6 × 5² = 150 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Find the total surface area of a cuboid of length 6 cm, breadth 4 cm and height 2 cm.",
  "options": [
   "88 cm²",
   "44 cm²",
   "40 cm²",
   "64 cm²"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "TSA = 2(lb + bh + hl) = 2(6×4 + 4×2 + 2×6) = 2 × 44 = 88 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the volume of a cube whose edge is 4 cm?",
  "options": [
   "16 cm³",
   "64 cm³",
   "96 cm³",
   "128 cm³"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Volume of a cube = edge³ = 4³ = 64 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cone has base radius 14 cm and height 9 cm. What is its volume? (Take π = 22/7.)",
  "options": [
   "5544 cm³",
   "1848 cm³",
   "2772 cm³",
   "924 cm³"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Volume of a cone = (1/3)πr²h = (1/3) × (22/7) × 14² × 9 = 1848 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the surface area of a sphere of radius 14 cm? (Take π = 22/7.)",
  "options": [
   "1232 cm²",
   "616 cm²",
   "2464 cm²",
   "1848 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Surface area of a sphere = 4πr² = 4 × (22/7) × 14² = 2464 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Find the total surface area of a solid hemisphere of radius 7 cm. (Take π = 22/7.)",
  "options": [
   "308 cm²",
   "616 cm²",
   "462 cm²",
   "154 cm²"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "TSA of a solid hemisphere = 3πr² = 3 × (22/7) × 7² = 462 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the volume of a cube whose edge is 8 cm?",
  "options": [
   "64 cm³",
   "384 cm³",
   "1024 cm³",
   "512 cm³"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Volume of a cube = edge³ = 8³ = 512 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The base radius of a cone is 7 cm and its slant height is 10 cm. Find its curved surface area. (Take π = 22/7.)",
  "options": [
   "374 cm²",
   "440 cm²",
   "154 cm²",
   "220 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Curved surface area of a cone = πrl = (22/7) × 7 × 10 = 220 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cylindrical tank has radius 14 cm and height 5 cm. Find its volume. (Take π = 22/7.)",
  "options": [
   "3080 cm³",
   "440 cm³",
   "220 cm³",
   "1026.67 cm³"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Volume of a cylinder = πr²h = (22/7) × 14² × 5 = 3080 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A triangular prism has a triangular base of base 6 cm and height 4 cm, and its length is 10 cm. Find its volume.",
  "options": [
   "240 cm³",
   "12 cm³",
   "120 cm³",
   "180 cm³"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Volume = area of triangular base × length = (1/2 × 6 × 4) × 10 = 120 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the volume of a hemisphere of radius 21 cm? (Take π = 22/7.)",
  "options": [
   "19404 cm³",
   "38808 cm³",
   "9702 cm³",
   "2772 cm³"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Volume of a hemisphere = (2/3)πr³ = (2/3) × (22/7) × 21³ = 19404 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Find the curved surface area of a cylinder of radius 14 cm and height 10 cm. (Take π = 22/7.)",
  "options": [
   "2112 cm²",
   "440 cm²",
   "616 cm²",
   "880 cm²"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Curved surface area = 2πrh = 2 × (22/7) × 14 × 10 = 880 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A square pyramid has base side 10 cm and vertical height 12 cm. What is its volume?",
  "options": [
   "1200 cm³",
   "600 cm³",
   "400 cm³",
   "200 cm³"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Volume of a pyramid = (1/3) × base area × height = (1/3) × 10² × 12 = 400 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboid measures 8 cm × 5 cm × 2 cm. What is its volume?",
  "options": [
   "132 cm³",
   "40 cm³",
   "80 cm³",
   "160 cm³"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Volume of a cuboid = l × b × h = 8 × 5 × 2 = 80 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboid measures 10 cm × 6 cm × 4 cm. What is its volume?",
  "options": [
   "248 cm³",
   "60 cm³",
   "240 cm³",
   "480 cm³"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Volume of a cuboid = l × b × h = 10 × 6 × 4 = 240 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The edge of a cubical box is 9 cm. Find its total surface area.",
  "options": [
   "324 cm²",
   "486 cm²",
   "405 cm²",
   "648 cm²"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total surface area of a cube = 6 × edge² = 6 × 9² = 486 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cone of radius 7 cm and height 12 cm is melted and recast into a cylinder of the same radius. What is the cylinder's height?",
  "options": [
   "12 cm",
   "4 cm",
   "36 cm",
   "6 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Volumes are equal: (1/3)πr² × 12 = πr² × h, so h = 12 ÷ 3 = 4 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow hemisphere has outer radius 14 cm and inner radius 7 cm. Find the volume of material in it. (Take π = 22/7.)",
  "options": [
   "5030.67 cm³",
   "5749.33 cm³",
   "10061.33 cm³",
   "718.67 cm³"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Volume = (2/3)π(R³ − r³) = (2/3) × (22/7) × (14³ − 7³) = 5030.67 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The radius of a cylinder is increased by 10% while its height stays the same. By what percentage does its volume increase?",
  "options": [
   "21 %",
   "10 %",
   "20 %",
   "33.1 %"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Volume ∝ r² (height fixed), so new volume ∝ (1.10)² = 1.21 times the old volume; increase = 21%.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A conical tent has base radius 7 m and vertical height 24 m. Find the area of canvas needed for its curved surface. (Take π = 22/7.)",
  "options": [
   "528 m²",
   "704 m²",
   "550 m²",
   "1100 m²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Slant height l = √(r² + h²) = √(7² + 24²) = 25 m. Canvas = πrl = (22/7) × 7 × 25 = 550 m².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Each edge of a cube is increased by 10%. By what percentage does its volume increase?",
  "options": [
   "30 %",
   "21 %",
   "33.1 %",
   "10 %"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "New volume ∝ (1.10)³ = 1.331 times the old volume, so the increase is 33.1%.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A toy is made of a cylinder of radius 7 cm and height 10 cm surmounted by a cone of the same radius and height 12 cm. Find the volume of the toy. (Take π = 22/7.)",
  "options": [
   "2156 cm³",
   "1540 cm³",
   "3388 cm³",
   "3234 cm³"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Volume = πr²h_cylinder + (1/3)πr²h_cone = (22/7) × 7² × 10 + (1/3) × (22/7) × 7² × 12 = 1540 + 616 = 2156 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid sphere of radius 10 cm is melted and recast into small solid spheres of radius 5 cm each. How many small spheres are formed?",
  "options": [
   "8",
   "4",
   "2",
   "16"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Number = volume of big sphere ÷ volume of one small sphere = (10/5)³ = 8.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboidal box 8 m × 6 m × 4 m is painted on all faces at ₹5 per m². What is the total cost?",
  "options": [
   "₹800",
   "₹520",
   "₹560",
   "₹1040"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "TSA = 2(8×6 + 6×4 + 4×8) = 208 m². Cost = 208 × ₹5 = ₹1040.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hemispherical bowl has inner radius 7 cm. How much water can it hold? (Take π = 22/7.)",
  "options": [
   "1437.33 cm³",
   "359.33 cm³",
   "718.67 cm³",
   "308 cm³"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Capacity = volume of hemisphere = (2/3)πr³ = (2/3) × (22/7) × 7³ = 718.67 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow sphere has outer radius 21 cm and inner radius 14 cm. Find the volume of material in it. (Take π = 22/7.)",
  "options": [
   "38808 cm³",
   "1437.33 cm³",
   "13654.67 cm³",
   "27309.33 cm³"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Volume = (4/3)π(R³ − r³) = (4/3) × (22/7) × (21³ − 14³) = 27309.33 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A frustum of a cone has radii 14 cm and 7 cm and height 12 cm. Find its volume. (Take π = 22/7.)",
  "options": [
   "4312 cm³",
   "3080 cm³",
   "12936 cm³",
   "2156 cm³"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Volume of frustum = (1/3)πh(R² + Rr + r²) = (1/3) × (22/7) × 12 × (14² + 14×7 + 7²) = (1/3) × (22/7) × 12 × 343 = 4312 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "How many cubes of edge 5 cm can be packed into a box measuring 30 cm × 20 cm × 10 cm?",
  "options": [
   "24",
   "96",
   "40",
   "48"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Along the three sides fit 30÷5 = 6, 20÷5 = 4 and 10÷5 = 2 cubes, so total = 6 × 4 × 2 = 48 cubes.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow cylindrical pipe has outer radius 21 cm, inner radius 14 cm and length 10 cm. Find the volume of metal in it. (Take π = 22/7.)",
  "options": [
   "13860 cm³",
   "7700 cm³",
   "1540 cm³",
   "3850 cm³"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Volume = π(R² − r²)h = (22/7) × (21² − 14²) × 10 = (22/7) × 245 × 10 = 7700 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A triangular prism has a right-angled triangular base with sides 3 cm, 4 cm and 5 cm, and its length is 10 cm. Find its total surface area.",
  "options": [
   "120 cm²",
   "144 cm²",
   "132 cm²",
   "60 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "TSA = 2 × area of triangle + perimeter of triangle × length = 2 × (1/2 × 3 × 4) + (3 + 4 + 5) × 10 = 12 + 120 = 132 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Find the volume of a spherical ball of radius 7 cm. (Take π = 22/7.)",
  "options": [
   "718.67 cm³",
   "616 cm³",
   "1078 cm³",
   "1437.33 cm³"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Volume of a sphere = (4/3)πr³ = (4/3) × (22/7) × 7³ = 1437.33 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow sphere has outer radius 14 cm and inner radius 7 cm. Find the volume of material in it. (Take π = 22/7.)",
  "options": [
   "11498.67 cm³",
   "1437.33 cm³",
   "10061.33 cm³",
   "5030.67 cm³"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Volume = (4/3)π(R³ − r³) = (4/3) × (22/7) × (14³ − 7³) = 10061.33 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The edges of two cubes are in the ratio 3 : 5. What is the ratio of their total surface areas?",
  "options": [
   "9 : 25",
   "3 : 5",
   "27 : 125",
   "25 : 9"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Surface areas are in the ratio of the squares of edges: 3² : 5² = 9 : 25.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid consists of a cylinder of radius 7 cm and height 10 cm with a hemisphere of the same radius on top. Find its volume. (Take π = 22/7.)",
  "options": [
   "1540 cm³",
   "2977.33 cm³",
   "2258.67 cm³",
   "3080 cm³"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Volume = πr²h + (2/3)πr³ = (22/7) × 7² × 10 + (2/3) × (22/7) × 7³ = 1540 + 718.67 = 2258.67 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A closed cylindrical container has radius 14 cm and height 20 cm. How much sheet is needed to make it, ignoring wastage? (Take π = 22/7.)",
  "options": [
   "1760 cm²",
   "2376 cm²",
   "1496 cm²",
   "2992 cm²"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Sheet needed = TSA = 2πr(r + h) = 2 × (22/7) × 14 × (14 + 20) = 2992 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A frustum of a cone has radii 21 cm and 7 cm and height 9 cm. Find its volume. (Take π = 22/7.)",
  "options": [
   "4620 cm³",
   "18018 cm³",
   "3003 cm³",
   "6006 cm³"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Volume of frustum = (1/3)πh(R² + Rr + r²) = (1/3) × (22/7) × 9 × (21² + 21×7 + 7²) = (1/3) × (22/7) × 9 × 637 = 6006 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Two cylinders have the same height and their radii are in the ratio 3 : 4. What is the ratio of their volumes?",
  "options": [
   "3 : 4",
   "9 : 16",
   "27 : 64",
   "16 : 9"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "With equal heights, volumes are in the ratio of the squares of radii: 3² : 4² = 9 : 16.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid sphere of radius 6 cm is melted and recast into small solid spheres of radius 2 cm each. How many small spheres are formed?",
  "options": [
   "9",
   "27",
   "3",
   "54"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Number = volume of big sphere ÷ volume of one small sphere = (6/2)³ = 27.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid sphere of radius 12 cm is melted and recast into small solid spheres of radius 3 cm each. How many small spheres are formed?",
  "options": [
   "16",
   "64",
   "4",
   "128"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Number = volume of big sphere ÷ volume of one small sphere = (12/3)³ = 64.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hemispherical dome of radius 14 m is painted on its outer curved surface at ₹2 per m². What is the cost? (Take π = 22/7.)",
  "options": [
   "₹2464",
   "₹3696",
   "₹1232",
   "₹4928"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Curved surface area of a hemisphere = 2πr² = 2 × (22/7) × 14² = 1232 m². Cost = 1232 × ₹2 = ₹2464.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The space diagonal of a cube is 10√3 cm. What is its total surface area?",
  "options": [
   "600 cm²",
   "400 cm²",
   "1000 cm²",
   "300 cm²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Diagonal = edge × √3, so edge = 10 cm. TSA = 6 × 10² = 600 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The base of a square pyramid is 14 cm and its slant height is 10 cm. What is its lateral surface area?",
  "options": [
   "476 cm²",
   "140 cm²",
   "280 cm²",
   "560 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Lateral area = 4 × (1/2 × base × slant height) = 4 × (1/2 × 14 × 10) = 280 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid cylinder of radius 7 cm and height 12 cm is melted and recast into a cone of radius 7 cm. What is the height of the cone?",
  "options": [
   "12 cm",
   "24 cm",
   "4 cm",
   "36 cm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Volumes are equal: πr² × 12 = (1/3)πr² × h, so h = 3 × 12 = 36 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The curved surface of a cylindrical pillar of radius 7 m and height 10 m is painted at ₹3 per m². Find the cost. (Take π = 22/7.)",
  "options": [
   "₹2244",
   "₹660",
   "₹727",
   "₹1320"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Curved surface area = 2πrh = 2 × (22/7) × 7 × 10 = 440 m². Cost = 440 × ₹3 = ₹1320.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid cone of radius 14 cm and height 18 cm is melted and recast into a cylinder of radius 14 cm. Find the height of the cylinder.",
  "options": [
   "18 cm",
   "6 cm",
   "54 cm",
   "9 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Volumes are equal: (1/3)πr² × 18 = πr² × h, so h = 18 ÷ 3 = 6 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow cylindrical pipe has outer radius 14 cm, inner radius 7 cm and length 10 cm. Find the volume of metal in it. (Take π = 22/7.)",
  "options": [
   "6160 cm³",
   "4620 cm³",
   "1540 cm³",
   "2310 cm³"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Volume = π(R² − r²)h = (22/7) × (14² − 7²) × 10 = (22/7) × 147 × 10 = 4620 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The space diagonal of a cuboid is 13 cm and two of its edges are 3 cm and 4 cm. Find the third edge.",
  "options": [
   "6 cm",
   "12 cm",
   "10 cm",
   "11 cm"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "13² = 3² + 4² + h², so h² = 169 − 9 − 16 = 144 and h = 12 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Find the volume of a spherical ball of radius 21 cm. (Take π = 22/7.)",
  "options": [
   "19404 cm³",
   "5544 cm³",
   "29106 cm³",
   "38808 cm³"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Volume of a sphere = (4/3)πr³ = (4/3) × (22/7) × 21³ = 38808 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A square pyramid has base side 10 cm and vertical height 12 cm. Find its total surface area.",
  "options": [
   "260 cm²",
   "400 cm²",
   "360 cm²",
   "320 cm²"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Slant height = √(5² + 12²) = 13 cm. Lateral area = 4 × (1/2 × 10 × 13) = 260 cm². TSA = 260 + base area 10² = 260 + 100 = 360 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The radius of a sphere is increased by 20%. By what percentage does its surface area increase?",
  "options": [
   "40 %",
   "20 %",
   "44 %",
   "72.8 %"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Surface area ∝ r², so new area ∝ (1.20)² = 1.44 times the old area; increase = 44%.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboidal tank measuring 4 m × 3 m × 2 m is half filled with water. How many litres of water does it contain? (1 m³ = 1000 litres.)",
  "options": [
   "24000 litres",
   "12000 litres",
   "6000 litres",
   "1200 litres"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Full volume = 4 × 3 × 2 = 24 m³. Half of it is 12 m³ = 12 × 1000 = 12000 litres.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A wall 5 m long, 2 m high and 0.2 m thick is built with bricks of size 20 cm × 10 cm × 5 cm. How many bricks are needed, ignoring mortar?",
  "options": [
   "200",
   "1000",
   "4000",
   "2000"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Wall volume = 5 × 2 × 0.2 = 2 m³ = 2,000,000 cm³. One brick = 20 × 10 × 5 = 1000 cm³. Number of bricks = 2,000,000 ÷ 1000 = 2000.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboidal water tank is 3 m long, 2 m wide and 1.5 m deep. How many litres of water can it hold when full? (1 m³ = 1000 litres.)",
  "options": [
   "9000 litres",
   "900 litres",
   "6000 litres",
   "18000 litres"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Volume = 3 × 2 × 1.5 = 9 m³ = 9 × 1000 = 9000 litres.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A conical tent has base radius 21 m and vertical height 28 m. Find the area of canvas needed for its curved surface. (Take π = 22/7.)",
  "options": [
   "2310 m²",
   "1848 m²",
   "3696 m²",
   "4620 m²"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Slant height l = √(r² + h²) = √(21² + 28²) = 35 m. Canvas = πrl = (22/7) × 21 × 35 = 2310 m².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A closed cylindrical container has radius 7 cm and height 10 cm. How much sheet is needed to make it, ignoring wastage? (Take π = 22/7.)",
  "options": [
   "440 cm²",
   "748 cm²",
   "594 cm²",
   "374 cm²"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Sheet needed = TSA = 2πr(r + h) = 2 × (22/7) × 7 × (7 + 10) = 748 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The radii of two spheres are in the ratio 2 : 3. What is the ratio of their volumes?",
  "options": [
   "4 : 9",
   "2 : 3",
   "8 : 27",
   "27 : 8"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Volumes are in the ratio of the cubes of radii: 2³ : 3³ = 8 : 27.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow cylinder of outer radius 10 cm, inner radius 6 cm and height 4.5 cm is melted and recast into a solid sphere. Find the radius of the sphere.",
  "options": [
   "6 cm",
   "4 cm",
   "8 cm",
   "9 cm"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Material volume = π(10² − 6²) × 4.5 = π × 64 × 4.5 = 288π. Sphere volume = (4/3)πr³. So (4/3)r³ = 288, r³ = 216 and r = 6 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cube of edge 12 cm is cut into small cubes of edge 3 cm each. By what percentage does the total surface area increase?",
  "options": [
   "400 %",
   "200 %",
   "64 %",
   "300 %"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Number of small cubes = (12 ÷ 3)³ = 64. Original TSA = 6 × 12² = 864 cm². New total TSA = 64 × 6 × 3² = 3456 cm², which is 4 times the original, so the increase is 300%.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A frustum of a cone has radii 14 cm and 7 cm and height 24 cm. Find its curved surface area. (Take π = 22/7.)",
  "options": [
   "1650 cm²",
   "1584 cm²",
   "1100 cm²",
   "2420 cm²"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Slant height l = √(h² + (R − r)²) = √(24² + 7²) = 25 cm. Curved surface area = π(R + r)l = (22/7) × (14 + 7) × 25 = 1650 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "Three solid spheres of radii 1 cm, 6 cm and 8 cm are melted and recast into a single sphere. Find its radius.",
  "options": [
   "15 cm",
   "5 cm",
   "12 cm",
   "9 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Volume conservation: R³ = 1³ + 6³ + 8³ = 1 + 216 + 512 = 729 = 9³, so R = 9 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow cylindrical pipe has outer radius 14 cm, inner radius 7 cm and length 10 cm. The metal weighs 8 g per cm³. Find the weight of the pipe in kg. (Take π = 22/7.)",
  "options": [
   "369.6 kg",
   "49.28 kg",
   "18.48 kg",
   "36.96 kg"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Metal volume = π(R² − r²)h = (22/7) × (14² − 7²) × 10 = 4620 cm³. Weight = 4620 × 8 g = 36960 g = 36.96 kg.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A frustum of a square pyramid has lower base side 10 cm, upper base side 6 cm and height 9 cm. Find its volume.",
  "options": [
   "588 cm³",
   "408 cm³",
   "612 cm³",
   "900 cm³"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Volume = (h/3)(A₁ + A₂ + √(A₁A₂)) where A₁ = 100 and A₂ = 36: = (9/3)(100 + 36 + √3600) = 3 × (136 + 60) = 588 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The total surface area of a cube is 600 cm². What is the length of its space diagonal?",
  "options": [
   "10√2 cm",
   "20 cm",
   "30 cm",
   "10√3 cm"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "6 × edge² = 600, so edge² = 100 and edge = 10 cm. Space diagonal = edge × √3 = 10√3 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cuboidal block measuring 50 cm × 28 cm × 11 cm is melted and recast into a cylindrical rod of radius 7 cm. Find the length of the rod. (Take π = 22/7.)",
  "options": [
   "50 cm",
   "154 cm",
   "100 cm",
   "200 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Block volume = 50 × 28 × 11 = 15400 cm³. Rod volume = π × 7² × L = (22/7) × 49 × L = 154L. So L = 15400 ÷ 154 = 100 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A sphere of radius 7 cm fits exactly inside a cylinder of radius 7 cm and height 14 cm. Find the volume of the cylinder not occupied by the sphere. (Take π = 22/7.)",
  "options": [
   "1437.33 cm³",
   "1078 cm³",
   "1582.07 cm³",
   "718.67 cm³"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Cylinder volume = πr²h = (22/7) × 7² × 14 = 2156 cm³. Sphere volume = (4/3)πr³ = 1437.33 cm³. Difference = 718.67 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "An open bucket is a frustum with top radius 14 cm, bottom radius 7 cm and height 24 cm. Metal sheet costs ₹0.5 per cm². What is the cost of the sheet needed, ignoring wastage? (Take π = 22/7.)",
  "options": [
   "₹825",
   "₹902",
   "₹1804",
   "₹1210"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Slant height = √(24² + (14 − 7)²) = 25 cm. Sheet = curved area + bottom = π(R + r)l + πr² = 1650 + 154 = 1804 cm². Cost = 1804 × ₹0.5 = ₹902.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cone of base radius 7 cm and height 24 cm stands on a cylinder of radius 7 cm and height 10 cm. Find the total surface area of the combined solid. (Take π = 22/7.)",
  "options": [
   "990 cm²",
   "1144 cm²",
   "1298 cm²",
   "1090 cm²"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Cone slant height = √(7² + 24²) = 25 cm. TSA = cylinder CSA + cylinder base + cone CSA = 2πrh + πr² + πr × 25 = 440 + 154 + 550 = 1144 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A bucket in the shape of a frustum of a cone has radii 14 cm and 7 cm and height 12 cm. How many litres of water can it hold? (1000 cm³ = 1 litre.) (Take π = 22/7.)",
  "options": [
   "43.12 litres",
   "2.16 litres",
   "4.31 litres",
   "3.08 litres"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Volume = (1/3)πh(R² + Rr + r²) = (1/3) × (22/7) × 12 × (14² + 14×7 + 7²) = 4312 cm³ = 4.31 litres.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hemispherical depression of radius 7 cm is cut out from the top face of a cube of edge 14 cm. Find the total surface area of the remaining solid. (Take π = 22/7.)",
  "options": [
   "1176 cm²",
   "1330 cm²",
   "1484 cm²",
   "1022 cm²"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "TSA = cube TSA − circular opening + inner hemispherical area = 6 × 14² − π × 7² + 2π × 7² = 1176 − 154 + 308 = 1330 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The radius of a cone is increased by 20% and its height is decreased by 10%. By what percentage does its volume increase?",
  "options": [
   "30 %",
   "10 %",
   "29.6 %",
   "44 %"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Volume ∝ r²h, so new volume ∝ (1.20)² × 0.90 = 1.44 × 0.90 = 1.296 times the old volume; increase = 29.6%.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "27 solid spheres of radius 2 cm each are melted and recast into one big sphere. Find the radius of the big sphere.",
  "options": [
   "54 cm",
   "18 cm",
   "6 cm",
   "4 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Volume conservation: (4/3)πR³ = 27 × (4/3)π × 2³, so R³ = 27 × 8 = 216 and R = 6 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid sphere of radius 3 cm is melted and drawn into a cylindrical wire of radius 0.1 cm. What is the length of the wire?",
  "options": [
   "1200 cm",
   "3600 cm",
   "360 cm",
   "10800 cm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Sphere volume = (4/3)π × 3³ = 36π cm³. Wire volume = π × (0.1)² × L = 0.01πL. So L = 36π ÷ 0.01π = 3600 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "What is the volume of the largest sphere that can fit inside a cuboid measuring 10 cm × 8 cm × 6 cm? (Take π = 22/7.)",
  "options": [
   "268.19 cm³",
   "113.14 cm³",
   "56.57 cm³",
   "125.46 cm³"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The sphere's diameter is limited by the smallest side, 6 cm, so r = 3 cm. Volume = (4/3)πr³ = (4/3) × (22/7) × 3³ = 113.14 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The largest sphere is carved out of a cube of edge 14 cm. What volume of the cube remains? (Take π = 22/7.)",
  "options": [
   "1437.33 cm³",
   "1372 cm³",
   "1306.67 cm³",
   "1960 cm³"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Sphere radius = 14 ÷ 2 = 7 cm. Remaining volume = 14³ − (4/3)π(7)³ = 2744 − 1437.33 = 1306.67 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A square pyramid has base side 12 cm and vertical height 8 cm. Find its total surface area.",
  "options": [
   "384 cm²",
   "240 cm²",
   "288 cm²",
   "432 cm²"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Slant height = √(6² + 8²) = 10 cm. Lateral area = 4 × (1/2 × 12 × 10) = 240 cm². TSA = 240 + 12² = 240 + 144 = 384 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow sphere of outer radius 10 cm and inner radius 6 cm is melted and recast into a solid cone of base radius 14 cm. Find the height of the cone.",
  "options": [
   "8 cm",
   "24 cm",
   "16 cm",
   "32 cm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Material volume = (4/3)π(10³ − 6³) = (4/3)π × 784. Cone volume = (1/3)π × 14² × h. Equating: (1/3) × 196 × h = (4/3) × 784, so h = 4 × 784 ÷ 196 = 16 cm.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cone of radius 7 cm and height 12 cm is scooped out of a solid cylinder of the same radius and height. Find the volume of the remaining solid. (Take π = 22/7.)",
  "options": [
   "616 cm³",
   "1232 cm³",
   "1848 cm³",
   "678.6 cm³"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Cylinder volume = πr²h = 1848 cm³; cone volume = (1/3)πr²h = 616 cm³. Remaining = 1848 − 616 = 1232 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hollow cylinder open at both ends has outer radius 14 cm, inner radius 7 cm and height 10 cm. It is painted on all surfaces at ₹2 per cm². Find the cost. (Take π = 22/7.)",
  "options": [
   "₹2640",
   "₹2244",
   "₹5104",
   "₹4488"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Painted area = outer CSA + inner CSA + two ring-shaped ends = 2πh(R + r) + 2π(R² − r²) = 1320 + 924 = 2244 cm². Cost = 2244 × ₹2 = ₹4488.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The radius of a sphere is doubled. By what percentage does its volume increase?",
  "options": [
   "800 %",
   "400 %",
   "200 %",
   "700 %"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Volume ∝ r³, so doubling r multiplies volume by 2³ = 8. The increase is 7 times the original, i.e. 700%.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A hemispherical cavity of radius 7 cm is scooped out from one end of a solid cylinder of radius 7 cm and height 14 cm. Find the volume of the remaining solid. (Take π = 22/7.)",
  "options": [
   "1437.33 cm³",
   "718.67 cm³",
   "2156 cm³",
   "2372.6 cm³"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Cylinder volume = πr²h = 2156 cm³; hemisphere volume = (2/3)πr³ = 718.67 cm³. Remaining = 2156 − 718.67 = 1437.33 cm³.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The length, breadth and height of a cuboid are in the ratio 5 : 3 : 2 and its volume is 240 cm³. Find its total surface area.",
  "options": [
   "248 cm²",
   "124 cm²",
   "240 cm²",
   "200 cm²"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Let the edges be 5x, 3x, 2x. Volume = 30x³ = 240, so x³ = 8 and x = 2; edges are 10, 6, 4 cm. TSA = 2(10×6 + 6×4 + 4×10) = 2 × 124 = 248 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The radius of a cylinder is halved and its height is doubled. By what percentage does its volume decrease?",
  "options": [
   "50 %",
   "25 %",
   "75 %",
   "1 %"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "New volume ∝ (1/2)² × 2 = 1/2 of the old volume, so the volume decreases by 50%.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A cube of edge 5 cm is painted on all faces and then cut into 125 cubes of edge 1 cm. How many small cubes have exactly two faces painted?",
  "options": [
   "36",
   "12",
   "54",
   "8"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Cubes with exactly two faces painted lie on the 12 edges but not at corners: 12 × (5 − 2) = 36 cubes.",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A frustum of a cone has radii 21 cm and 14 cm and height 24 cm. Find its curved surface area. (Take π = 22/7.)",
  "options": [
   "2640 cm²",
   "2750 cm²",
   "1650 cm²",
   "4752 cm²"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Slant height l = √(h² + (R − r)²) = √(24² + 7²) = 25 cm. Curved surface area = π(R + r)l = (22/7) × (21 + 14) × 25 = 2750 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "A solid is formed by placing a hemisphere of radius 7 cm on top of a cylinder of radius 7 cm and height 10 cm. Find its total surface area. (Take π = 22/7.)",
  "options": [
   "748 cm²",
   "823.8 cm²",
   "902 cm²",
   "1056 cm²"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "TSA = curved area of cylinder + curved area of hemisphere + base = 2πrh + 2πr² + πr² = 440 + 308 + 154 = 902 cm².",
  "topic": "Mensuration 3D"
 },
 {
  "question": "The curved surface area of a cylinder of radius 7 cm is 880 cm². Find its volume. (Take π = 22/7.)",
  "options": [
   "1540 cm³",
   "3080 cm³",
   "6160 cm³",
   "880 cm³"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "CSA = 2πrh = 2 × (22/7) × 7 × h = 44h = 880, so h = 20 cm. Volume = πr²h = (22/7) × 7² × 20 = 3080 cm³.",
  "topic": "Mensuration 3D"
 }
],
 "trigonometry": [
 {
  "question": "What is the value of sin 30°?",
  "options": [
   "1/2",
   "3/2",
   "5/2",
   "1"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, sin 30° = 1/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of cos 60°?",
  "options": [
   "3/2",
   "1/2",
   "5/2",
   "1"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, cos 60° = 1/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of tan 45°?",
  "options": [
   "2",
   "3",
   "1",
   "3/2"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, tan 45° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of sin 90°?",
  "options": [
   "2",
   "3",
   "3/2",
   "1"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, sin 90° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of cos 0°?",
  "options": [
   "1",
   "2",
   "3",
   "3/2"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, cos 0° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of tan 30°?",
  "options": [
   "0",
   "1/√3",
   "1/2",
   "1"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, tan 30° = 1/√3.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of sin 60°?",
  "options": [
   "0",
   "1/2",
   "√3/2",
   "1"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, sin 60° = √3/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of cos 30°?",
  "options": [
   "0",
   "1/2",
   "1",
   "√3/2"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, cos 30° = √3/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of tan 60°?",
  "options": [
   "√3",
   "0",
   "1/2",
   "1"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, tan 60° = √3.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of sin 45°?",
  "options": [
   "0",
   "1/√2",
   "1/2",
   "1"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "From the standard-angle table, sin 45° = 1/√2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "sin 75° is equal to:",
  "options": [
   "sin 15°",
   "tan 15°",
   "cos 15°",
   "cos 75°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "sin(90° − θ) = cos θ, so sin 75° = sin(90° − 15°) = cos 15°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "cos 75° is equal to:",
  "options": [
   "cos 15°",
   "cot 15°",
   "sin 75°",
   "sin 15°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "cos(90° − θ) = sin θ, so cos 75° = cos(90° − 15°) = sin 15°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "sin 70° is equal to:",
  "options": [
   "cos 20°",
   "sin 20°",
   "tan 20°",
   "cos 70°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "sin(90° − θ) = cos θ, so sin 70° = sin(90° − 20°) = cos 20°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "cos 70° is equal to:",
  "options": [
   "cos 20°",
   "sin 20°",
   "cot 20°",
   "sin 70°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "cos(90° − θ) = sin θ, so cos 70° = cos(90° − 20°) = sin 20°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "sin 55° is equal to:",
  "options": [
   "sin 35°",
   "tan 35°",
   "cos 35°",
   "cos 55°"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "sin(90° − θ) = cos θ, so sin 55° = sin(90° − 35°) = cos 35°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "cos 55° is equal to:",
  "options": [
   "cos 35°",
   "cot 35°",
   "sin 55°",
   "sin 35°"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "cos(90° − θ) = sin θ, so cos 55° = cos(90° − 35°) = sin 35°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "sin 50° is equal to:",
  "options": [
   "cos 40°",
   "sin 40°",
   "tan 40°",
   "cos 50°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "sin(90° − θ) = cos θ, so sin 50° = sin(90° − 40°) = cos 40°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "cos 50° is equal to:",
  "options": [
   "cos 40°",
   "sin 40°",
   "cot 40°",
   "sin 50°"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "cos(90° − θ) = sin θ, so cos 50° = cos(90° − 40°) = sin 40°.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin²10° + cos²10°?",
  "options": [
   "2",
   "3",
   "1",
   "3/2"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "For any θ, sin²θ + cos²θ = 1. With θ = 10°, the value is 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin²25° + cos²25°?",
  "options": [
   "2",
   "3",
   "3/2",
   "1"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "For any θ, sin²θ + cos²θ = 1. With θ = 25°, the value is 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin²37° + cos²37°?",
  "options": [
   "1",
   "2",
   "3",
   "3/2"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "For any θ, sin²θ + cos²θ = 1. With θ = 37°, the value is 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin²53° + cos²53°?",
  "options": [
   "2",
   "1",
   "3",
   "3/2"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "For any θ, sin²θ + cos²θ = 1. With θ = 53°, the value is 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin²70° + cos²70°?",
  "options": [
   "2",
   "3",
   "1",
   "3/2"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "For any θ, sin²θ + cos²θ = 1. With θ = 70°, the value is 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of sec 60°?",
  "options": [
   "3",
   "1",
   "4",
   "2"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "sec θ = 1/cos θ and cos 60° = 1/2, so sec 60° = 2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of cosec 30°?",
  "options": [
   "2",
   "3",
   "1",
   "4"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "cosec θ = 1/sin θ and sin 30° = 1/2, so cosec 30° = 2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of cot 45°?",
  "options": [
   "2",
   "1",
   "3",
   "3/2"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "cot θ = 1/tan θ and tan 45° = 1, so cot 45° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of sec 0°?",
  "options": [
   "2",
   "3",
   "1",
   "3/2"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "sec θ = 1/cos θ and cos 0° = 1, so sec 0° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of cosec 90°?",
  "options": [
   "2",
   "3",
   "3/2",
   "1"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "cosec θ = 1/sin θ and sin 90° = 1, so cosec 90° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of cot 30°?",
  "options": [
   "√3",
   "0",
   "1/2",
   "1"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "cot θ = 1/tan θ and tan 30° = 1/√3, so cot 30° = √3.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of sec 45°?",
  "options": [
   "0",
   "√2",
   "1/2",
   "1"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "sec θ = 1/cos θ and cos 45° = 1/√2, so sec 45° = √2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 2sin²30° + 4cos²60°?",
  "options": [
   "5/2",
   "1/2",
   "3/2",
   "3"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "sin²30° = 1/4 and cos²60° = 1/4, so the value is 2×1/4 + 4×1/4 = 1/2 + 1 = 3/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 4sin²60° + 2cos²30°?",
  "options": [
   "11/2",
   "7/2",
   "9",
   "9/2"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "sin²60° = 3/4 and cos²30° = 3/4, so the value is 4×3/4 + 2×3/4 = 3 + 3/2 = 9/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 6sin²45° + 3tan²45°?",
  "options": [
   "6",
   "7",
   "5",
   "12"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "sin²45° = 1/2 and tan²45° = 1, so the value is 6×1/2 + 3×1 = 3 + 3 = 6.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 8cos²60° + 4sin²30°?",
  "options": [
   "4",
   "3",
   "2",
   "6"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "cos²60° = 1/4 and sin²30° = 1/4, so the value is 8×1/4 + 4×1/4 = 2 + 1 = 3.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 2cos²30° + 6sin²60°?",
  "options": [
   "7",
   "5",
   "6",
   "12"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "cos²30° = 3/4 and sin²60° = 3/4, so the value is 2×3/4 + 6×3/4 = 3/2 + 9/2 = 6.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 10sin²30° + 5cos²45°?",
  "options": [
   "6",
   "4",
   "10",
   "5"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "sin²30° = 1/4 and cos²45° = 1/2, so the value is 10×1/4 + 5×1/2 = 5/2 + 5/2 = 5.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 3tan²45° + 8sin²60°?",
  "options": [
   "9",
   "10",
   "8",
   "18"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "tan²45° = 1 and sin²60° = 3/4, so the value is 3×1 + 8×3/4 = 3 + 6 = 9.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 12cos²60° + 2sin²45°?",
  "options": [
   "5",
   "4",
   "3",
   "8"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "cos²60° = 1/4 and sin²45° = 1/2, so the value is 12×1/4 + 2×1/2 = 3 + 1 = 4.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 3(sec²15° − tan²15°)?",
  "options": [
   "4",
   "2",
   "3",
   "6"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "sec²θ − tan²θ = 1 for any θ, so 3(sec²15° − tan²15°) = 3×1 = 3.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 5(sec²20° − tan²20°)?",
  "options": [
   "6",
   "4",
   "10",
   "5"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "sec²θ − tan²θ = 1 for any θ, so 5(sec²20° − tan²20°) = 5×1 = 5.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 2(sec²35° − tan²35°)?",
  "options": [
   "2",
   "3",
   "1",
   "4"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "sec²θ − tan²θ = 1 for any θ, so 2(sec²35° − tan²35°) = 2×1 = 2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 7(sec²50° − tan²50°)?",
  "options": [
   "8",
   "7",
   "6",
   "14"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "sec²θ − tan²θ = 1 for any θ, so 7(sec²50° − tan²50°) = 7×1 = 7.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is 4(sec²65° − tan²65°)?",
  "options": [
   "5",
   "3",
   "4",
   "8"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "sec²θ − tan²θ = 1 for any θ, so 4(sec²65° − tan²65°) = 4×1 = 4.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "(1 − sin²θ)/cos²θ is equal to:",
  "options": [
   "sin²θ",
   "cos²θ",
   "tan²θ",
   "1"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "1 − sin²θ = cos²θ, so the expression is cos²θ/cos²θ = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "(1 − cos²θ)/sin²θ is equal to:",
  "options": [
   "1",
   "sin²θ",
   "cos²θ",
   "tan²θ"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "1 − cos²θ = sin²θ, so the expression is sin²θ/sin²θ = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "sec²θ − 1 is equal to:",
  "options": [
   "sin²θ",
   "tan²θ",
   "cos²θ",
   "cot²θ"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "sec²θ = 1 + tan²θ, so sec²θ − 1 = tan²θ.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "cosec²θ − 1 is equal to:",
  "options": [
   "sin²θ",
   "cos²θ",
   "cot²θ",
   "tan²θ"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "cosec²θ = 1 + cot²θ, so cosec²θ − 1 = cot²θ.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "1 + tan²θ is equal to:",
  "options": [
   "sin²θ",
   "cos²θ",
   "tan²θ",
   "sec²θ"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The identity 1 + tan²θ = sec²θ holds for all θ where defined.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is tan 25° × cot 25°?",
  "options": [
   "1",
   "2",
   "3",
   "3/2"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "cot θ = 1/tan θ, so tan 25° × cot 25° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin 40° × cosec 40°?",
  "options": [
   "2",
   "1",
   "3",
   "3/2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "cosec θ = 1/sin θ, so sin 40° × cosec 40° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is cos 55° × sec 55°?",
  "options": [
   "2",
   "3",
   "1",
   "3/2"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "sec θ = 1/cos θ, so cos 55° × sec 55° = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin 30° × cos 60° + cos 30° × sin 60°?",
  "options": [
   "2",
   "3",
   "3/2",
   "1"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "sin30°=1/2, cos60°=1/2, cos30°=√3/2, sin60°=√3/2, so value = 1/4 + 3/4 = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is tan 30° × tan 60°?",
  "options": [
   "1",
   "2",
   "3",
   "3/2"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "tan30° = 1/√3 and tan60° = √3, so their product is 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is sin 45° × cos 45° × 2?",
  "options": [
   "2",
   "1",
   "3",
   "3/2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "sin45° = cos45° = 1/√2, so 2×(1/√2)×(1/√2) = 2×1/2 = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 20 m from the foot of a tower, the angle of elevation of its top is 45°. What is the height of the tower?",
  "options": [
   "20√3 m",
   "5 m",
   "20 m",
   "40 m"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "tan(45°) = height/20, and tan 45° = 1, so height = 20 × 1 = 20 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 35 m from the foot of a tower, the angle of elevation of its top is 45°. What is the height of the tower?",
  "options": [
   "35√3 m",
   "5 m",
   "40 m",
   "35 m"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "tan(45°) = height/35, and tan 45° = 1, so height = 35 × 1 = 35 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 10√3 m from the foot of a tower, the angle of elevation of its top is 30°. What is the height of the tower?",
  "options": [
   "10 m",
   "10√3 m",
   "5 m",
   "7 m"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "tan(30°) = height/10√3, and tan 30° = 1/√3, so height = 10√3 × 1/√3 = 10 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 30√3 m from the foot of a tower, the angle of elevation of its top is 30°. What is the height of the tower?",
  "options": [
   "30√3 m",
   "30 m",
   "5 m",
   "7 m"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "tan(30°) = height/30√3, and tan 30° = 1/√3, so height = 30√3 × 1/√3 = 30 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 10 m from the foot of a tower, the angle of elevation of its top is 60°. What is the height of the tower?",
  "options": [
   "10 m",
   "5 m",
   "10√3 m",
   "7 m"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "tan(60°) = height/10, and tan 60° = √3, so height = 10 × √3 = 10√3 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 15 m from the foot of a tower, the angle of elevation of its top is 60°. What is the height of the tower?",
  "options": [
   "15 m",
   "5 m",
   "7 m",
   "15√3 m"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "tan(60°) = height/15, and tan 60° = √3, so height = 15 × √3 = 15√3 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 20√3 m from the foot of a tower, the angle of elevation of its top is 30°. What is the height of the tower?",
  "options": [
   "20 m",
   "20√3 m",
   "5 m",
   "7 m"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "tan(30°) = height/20√3, and tan 30° = 1/√3, so height = 20√3 × 1/√3 = 20 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From a point 25 m from the foot of a tower, the angle of elevation of its top is 45°. What is the height of the tower?",
  "options": [
   "25√3 m",
   "25 m",
   "5 m",
   "40 m"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "tan(45°) = height/25, and tan 45° = 1, so height = 25 × 1 = 25 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A tower 20 m high casts a shadow when the Sun's angle of elevation is 45°. What is the length of the shadow?",
  "options": [
   "20√3 m",
   "5 m",
   "20 m",
   "10 m"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "tan(45°) = 20 m/shadow and tan 45° = 1, so shadow = 20 m ÷ 1 = 20 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A tower 30 m high casts a shadow when the Sun's angle of elevation is 45°. What is the length of the shadow?",
  "options": [
   "30√3 m",
   "5 m",
   "10 m",
   "30 m"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "tan(45°) = 30 m/shadow and tan 45° = 1, so shadow = 30 m ÷ 1 = 30 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A tower 10√3 m high casts a shadow when the Sun's angle of elevation is 60°. What is the length of the shadow?",
  "options": [
   "10 m",
   "10√3 m",
   "5 m",
   "7 m"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "tan(60°) = 10√3 m/shadow and tan 60° = √3, so shadow = 10√3 m ÷ √3 = 10 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A tower 15√3 m high casts a shadow when the Sun's angle of elevation is 60°. What is the length of the shadow?",
  "options": [
   "15√3 m",
   "15 m",
   "5 m",
   "7 m"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "tan(60°) = 15√3 m/shadow and tan 60° = √3, so shadow = 15√3 m ÷ √3 = 15 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A tower 10 m high casts a shadow when the Sun's angle of elevation is 30°. What is the length of the shadow?",
  "options": [
   "10 m",
   "5 m",
   "10√3 m",
   "7 m"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "tan(30°) = 10 m/shadow and tan 30° = 1/√3, so shadow = 10 m ÷ 1/√3 = 10√3 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A tower 20 m high casts a shadow when the Sun's angle of elevation is 30°. What is the length of the shadow?",
  "options": [
   "20 m",
   "5 m",
   "7 m",
   "20√3 m"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "tan(30°) = 20 m/shadow and tan 30° = 1/√3, so shadow = 20 m ÷ 1/√3 = 20√3 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From the top of a lighthouse 50 m high, the angle of depression of a boat is 45°. How far is the boat from the foot of the lighthouse?",
  "options": [
   "50 m",
   "50√3 m",
   "5 m",
   "10 m"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Angle of depression equals angle of elevation from the boat, so tan(45°) = 50 m/distance. With tan 45° = 1, distance = 50 m ÷ 1 = 50 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From the top of a lighthouse 40√3 m high, the angle of depression of a boat is 60°. How far is the boat from the foot of the lighthouse?",
  "options": [
   "40√3 m",
   "40 m",
   "5 m",
   "7 m"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Angle of depression equals angle of elevation from the boat, so tan(60°) = 40√3 m/distance. With tan 60° = √3, distance = 40√3 m ÷ √3 = 40 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of (sin θ + cos θ)² − 2 sin θ cos θ?",
  "options": [
   "2",
   "3",
   "1",
   "3/2"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "(sinθ+cosθ)² = sin²θ+cos²θ+2sinθcosθ = 1+2sinθcosθ, so subtracting 2sinθcosθ gives 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of (sin θ − cos θ)² + 2 sin θ cos θ?",
  "options": [
   "2",
   "3",
   "3/2",
   "1"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "(sinθ−cosθ)² = sin²θ+cos²θ−2sinθcosθ = 1−2sinθcosθ, so adding 2sinθcosθ gives 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of (sin θ + cos θ)² + (sin θ − cos θ)²?",
  "options": [
   "2",
   "3",
   "1",
   "4"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Expanding, the cross terms cancel: 2(sin²θ+cos²θ) = 2×1 = 2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of sin⁴θ − cos⁴θ, if sin²θ − cos²θ = 1/2 (θ acute)?",
  "options": [
   "3/2",
   "1/2",
   "5/2",
   "1"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "sin⁴θ−cos⁴θ = (sin²θ−cos²θ)(sin²θ+cos²θ) = (1/2)(1) = 1/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of (1 − sin²θ)(1 + tan²θ)?",
  "options": [
   "2",
   "3",
   "1",
   "3/2"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "1−sin²θ = cos²θ and 1+tan²θ = sec²θ = 1/cos²θ, so the product is cos²θ×(1/cos²θ) = 1.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of (sec θ + tan θ)(sec θ − tan θ)?",
  "options": [
   "2",
   "3",
   "3/2",
   "1"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "This is sec²θ − tan²θ = 1 by the identity sec²θ = 1 + tan²θ.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "What is the value of (cosec θ + cot θ)(cosec θ − cot θ)?",
  "options": [
   "1",
   "2",
   "3",
   "3/2"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "This is cosec²θ − cot²θ = 1 by the identity cosec²θ = 1 + cot²θ.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If sec θ + tan θ = 2, then sec θ − tan θ is?",
  "options": [
   "3/2",
   "1/2",
   "5/2",
   "1"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "(secθ+tanθ)(secθ−tanθ)=1, so secθ−tanθ = 1/2.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If cosec θ − cot θ = 1/3, then cosec θ + cot θ is?",
  "options": [
   "4",
   "2",
   "3",
   "6"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "(cosecθ+cotθ)(cosecθ−cotθ)=1, so cosecθ+cotθ = 1÷(1/3) = 3.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If sec θ − tan θ = 1/4, then sec θ + tan θ is?",
  "options": [
   "5",
   "3",
   "8",
   "4"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "(secθ+tanθ)(secθ−tanθ)=1, so secθ+tanθ = 1÷(1/4) = 4.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If sin θ = 3/5 and θ is acute, what is cos θ?",
  "options": [
   "4/5",
   "5/4",
   "1",
   "3/5"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25, so cos θ = 4/5 (θ acute).",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If cos θ = 4/5 and θ is acute, what is tan θ?",
  "options": [
   "4/3",
   "3/4",
   "1",
   "1/2"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "sin²θ = 1 − cos²θ = 1 − 16/25 = 9/25, so sin θ = 3/5; tan θ = sinθ/cosθ = 3/4.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If sin θ = 5/13 and θ is acute, what is cos θ?",
  "options": [
   "13/12",
   "1",
   "12/13",
   "11/13"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "cos²θ = 1 − sin²θ = 1 − 25/169 = 144/169, so cos θ = 12/13 (θ acute).",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If cos θ = 12/13 and θ is acute, what is tan θ?",
  "options": [
   "12/5",
   "1/2",
   "1/3",
   "5/12"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "sin²θ = 1 − cos²θ = 1 − 144/169 = 25/169, so sin θ = 5/13; tan θ = sinθ/cosθ = 5/12.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If sin θ = 8/17 and θ is acute, what is cos θ?",
  "options": [
   "15/17",
   "17/15",
   "16/17",
   "14/17"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "cos²θ = 1 − sin²θ = 1 − 64/289 = 225/289, so cos θ = 15/17 (θ acute).",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If cos θ = 15/17 and θ is acute, what is tan θ?",
  "options": [
   "15/8",
   "8/15",
   "3/5",
   "7/15"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "sin²θ = 1 − cos²θ = 1 − 225/289 = 64/289, so sin θ = 8/17; tan θ = sinθ/cosθ = 8/15.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If sin θ = 7/25 and θ is acute, what is cos θ?",
  "options": [
   "25/24",
   "1",
   "24/25",
   "23/25"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "cos²θ = 1 − sin²θ = 1 − 49/625 = 576/625, so cos θ = 24/25 (θ acute).",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "If cos θ = 24/25 and θ is acute, what is tan θ?",
  "options": [
   "24/7",
   "1/3",
   "1/4",
   "7/24"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "sin²θ = 1 − cos²θ = 1 − 576/625 = 49/625, so sin θ = 7/25; tan θ = sinθ/cosθ = 7/24.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From two points on the same side of a tower, in line with its foot, the angles of elevation of the top are 30° and 60°. If the distance between the points is 10√3 m, what is the height of the tower?",
  "options": [
   "15 m",
   "30 m",
   "5 m",
   "7 m"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Let height be h. Distances from foot are h cot30° = h√3 and h cot60° = h/√3. Difference = h(√3 − 1/√3) = 2h/√3 = 10√3, so h = 10√3×√3/2 = 15 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From two points on the same side of a tower, in line with its foot, the angles of elevation of the top are 30° and 60°. If the distance between the points is 20√3 m, what is the height of the tower?",
  "options": [
   "45 m",
   "30 m",
   "20 m",
   "60 m"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Let height be h. Distances from foot are h cot30° = h√3 and h cot60° = h/√3. Difference = h(√3 − 1/√3) = 2h/√3 = 20√3, so h = 20√3×√3/2 = 30 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From two points on the same side of a tower, in line with its foot, the angles of elevation of the top are 30° and 60°. If the distance between the points is 30√3 m, what is the height of the tower?",
  "options": [
   "60 m",
   "35 m",
   "45 m",
   "90 m"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Let height be h. Distances from foot are h cot30° = h√3 and h cot60° = h/√3. Difference = h(√3 − 1/√3) = 2h/√3 = 30√3, so h = 30√3×√3/2 = 45 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From two points on the same side of a tower, in line with its foot, the angles of elevation of the top are 30° and 60°. If the distance between the points is 40√3 m, what is the height of the tower?",
  "options": [
   "75 m",
   "50 m",
   "120 m",
   "60 m"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Let height be h. Distances from foot are h cot30° = h√3 and h cot60° = h/√3. Difference = h(√3 − 1/√3) = 2h/√3 = 40√3, so h = 40√3×√3/2 = 60 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From two points on opposite sides of a tower, in line with its foot, the angles of elevation of the top are 30° and 60°. If the distance between the points is 20√3 m, what is the height of the tower?",
  "options": [
   "15 m",
   "30 m",
   "5 m",
   "7 m"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Let height be h. Distances from foot are h cot30° = h√3 and h cot60° = h/√3. Sum = h(√3 + 1/√3) = 4h/√3 = 20√3, so h = 20√3×√3/4 = 15 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From two points on opposite sides of a tower, in line with its foot, the angles of elevation of the top are 30° and 60°. If the distance between the points is 40√3 m, what is the height of the tower?",
  "options": [
   "45 m",
   "30 m",
   "20 m",
   "60 m"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Let height be h. Distances from foot are h cot30° = h√3 and h cot60° = h/√3. Sum = h(√3 + 1/√3) = 4h/√3 = 40√3, so h = 40√3×√3/4 = 30 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "From two points on opposite sides of a tower, in line with its foot, the angles of elevation of the top are 30° and 60°. If the distance between the points is 60√3 m, what is the height of the tower?",
  "options": [
   "60 m",
   "35 m",
   "45 m",
   "90 m"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Let height be h. Distances from foot are h cot30° = h√3 and h cot60° = h/√3. Sum = h(√3 + 1/√3) = 4h/√3 = 60√3, so h = 60√3×√3/4 = 45 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A ladder 20 m long leans against a wall making 60° with the ground. How far is its foot from the wall?",
  "options": [
   "10√3 m",
   "20 m",
   "5 m",
   "10 m"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Foot distance = 20 cos60° = 20×1/2 = 10 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A ladder 30 m long leans against a wall making 60° with the ground. At what height does it touch the wall?",
  "options": [
   "15√3 m",
   "15 m",
   "30√3 m",
   "10√3 m"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Height = 30 sin60° = 30×√3/2 = 15√3 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A kite string is 100 m long and makes 30° with the ground. How high is the kite above the ground (string taut)?",
  "options": [
   "50√3 m",
   "50 m",
   "100 m",
   "25 m"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Height = 100 sin30° = 100×1/2 = 50 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A kite string is 80 m long and makes 60° with the ground. How high is the kite above the ground (string taut)?",
  "options": [
   "40 m",
   "80√3 m",
   "40√3 m",
   "20√3 m"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Height = 80 sin60° = 80×√3/2 = 40√3 m.",
  "topic": "Trigonometry & Heights and Distances"
 },
 {
  "question": "A wire 40 m long is tied from the top of a pole to a point on the ground, making 30° with the ground. What is the height of the pole?",
  "options": [
   "20√3 m",
   "40 m",
   "10 m",
   "20 m"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Height = 40 sin30° = 40×1/2 = 20 m.",
  "topic": "Trigonometry & Heights and Distances"
 }
],
 "di": [
 {
  "question": "The table shows a shop's sales. Year: 2019 2020 2021 2022; Sales (₹ lakh): 20 40 50 65. What is the difference between the maximum and minimum values?",
  "options": [
   "60",
   "30",
   "45",
   "75"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Maximum = 65, minimum = 20. Difference = 65 − 20 = 45.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a factory's production. Year: 2020 2021 2022 2023; Production (units): 25 30 40 40. What is the total over the four years?",
  "options": [
   "145",
   "125",
   "135",
   "155"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Total = 25 + 30 + 40 + 40 = 135.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a school's admissions. Year: 2021 2022 2023 2024; Admissions: 45 55 55 65. What is the average value per year?",
  "options": [
   "60",
   "50",
   "55",
   "65"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Sum = 220. Average = 220 ÷ 4 = 55.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a company's exports. Year: 2019 2020 2021 2022; Exports (₹ crore): 45 55 65 80. What was the value in 2020?",
  "options": [
   "45",
   "65",
   "55",
   "80"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Reading the column for 2020 in the table gives 55.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a town's rainfall record. Year: 2020 2021 2022 2023; Rainfall (mm): 55 65 80 95. In which year was the value the highest?",
  "options": [
   "2020",
   "2021",
   "2022",
   "2023"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The values are 55, 65, 80, 95; the largest is 95, in 2023.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a library's book issues. Year: 2021 2022 2023 2024; Books issued: 20 40 50 65. What is the difference between the maximum and minimum values?",
  "options": [
   "60",
   "30",
   "45",
   "75"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Maximum = 65, minimum = 20. Difference = 65 − 20 = 45.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a shop's sales. Year: 2019 2020 2021 2022; Sales (₹ lakh): 55 55 65 65. What is the total over the four years?",
  "options": [
   "240",
   "250",
   "230",
   "260"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Total = 55 + 55 + 65 + 65 = 240.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a factory's production. Year: 2020 2021 2022 2023; Production (units): 25 30 35 40. What is the average value per year?",
  "options": [
   "32.5",
   "37.5",
   "27.5",
   "42.5"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Sum = 130. Average = 130 ÷ 4 = 32.5.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a school's admissions. Year: 2021 2022 2023 2024; Admissions: 35 45 65 80. What was the value in 2024?",
  "options": [
   "35",
   "45",
   "80",
   "65"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Reading the column for 2024 in the table gives 80.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a company's exports. Year: 2019 2020 2021 2022; Exports (₹ crore): 50 60 75 95. In which year was the value the highest?",
  "options": [
   "2019",
   "2022",
   "2020",
   "2021"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "The values are 50, 60, 75, 95; the largest is 95, in 2022.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows students in four sections: A = 35, B = 45, C = 45, D = 25. How many more students are in the larger of sections D and B than in the smaller?",
  "options": [
   "25",
   "20",
   "15",
   "30"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Section D has 25 and section B has 45. Difference = |25 − 45| = 20.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows books sold by four shops in a day: A = 45, B = 45, C = 40, D = 10. How many books were sold in total?",
  "options": [
   "145",
   "135",
   "140",
   "155"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Total = 45 + 45 + 40 + 10 = 140.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows students in four sections: A = 40, B = 45, C = 35, D = 20. How many more students are in the larger of sections C and A than in the smaller?",
  "options": [
   "10",
   "15",
   "12",
   "5"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Section C has 35 and section A has 40. Difference = |35 − 40| = 5.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows books sold by four shops in a day: A = 30, B = 40, C = 50, D = 35. How many books were sold in total?",
  "options": [
   "160",
   "150",
   "155",
   "170"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Total = 30 + 40 + 50 + 35 = 155.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows students in four sections: A = 25, B = 35, C = 15, D = 45. How many more students are in the larger of sections A and C than in the smaller?",
  "options": [
   "15",
   "5",
   "20",
   "10"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Section A has 25 and section C has 15. Difference = |25 − 15| = 10.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 1000 students' favourite subjects, Maths accounts for 40%. How many students chose Maths?",
  "options": [
   "450",
   "350",
   "500",
   "400"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "40% of 1000 = 1000 × 40/100 = 400.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart, a sector represents 10% of the total. What is its central angle?",
  "options": [
   "36°",
   "54°",
   "18°",
   "72°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Central angle = 10% of 360° = 360 × 10/100 = 36°.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 500 students' favourite subjects, Maths accounts for 30%. How many students chose Maths?",
  "options": [
   "150",
   "175",
   "125",
   "200"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "30% of 500 = 500 × 30/100 = 150.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart, a sector represents 30% of the total. What is its central angle?",
  "options": [
   "108°",
   "126°",
   "90°",
   "144°"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Central angle = 30% of 360° = 360 × 30/100 = 108°.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 200 students' favourite subjects, Maths accounts for 40%. How many students chose Maths?",
  "options": [
   "80",
   "90",
   "70",
   "100"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "40% of 200 = 200 × 40/100 = 80.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the mean of 4, 8, 6, 10, 12.",
  "options": [
   "9",
   "8",
   "7",
   "10"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Mean = (4 + 8 + 6 + 10 + 12) ÷ 5 = 40 ÷ 5 = 8.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the median of 3, 7, 5, 9, 11.",
  "options": [
   "9",
   "7",
   "5",
   "11"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Arranged in order: 3, 5, 7, 9, 11. The middle (3rd) value is 7.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the mode of 2, 5, 5, 7, 5, 9.",
  "options": [
   "7",
   "2",
   "5",
   "9"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "5 occurs 3 times, more than any other value, so the mode is 5.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the range of 12, 5, 19, 8, 15.",
  "options": [
   "16",
   "12",
   "19",
   "14"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Range = maximum − minimum = 19 − 5 = 14.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The marks of 4 students are 10, 20, 30, 40. Find their average mark.",
  "options": [
   "25",
   "30",
   "20",
   "35"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Average = (10 + 20 + 30 + 40) ÷ 4 = 100 ÷ 4 = 25.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the mode of the data 6, 6, 8, 10, 10, 10, 12.",
  "options": [
   "10",
   "8",
   "6",
   "12"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "10 occurs 3 times, the highest frequency, so the mode is 10.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A fair coin is tossed once. What is the probability of getting a head?",
  "options": [
   "1/4",
   "1/2",
   "3/4",
   "1/3"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Outcomes: H, T (2 equally likely). Favourable = 1. Probability = 1/2.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A fair die is rolled once. What is the probability of getting a 6?",
  "options": [
   "1/6",
   "1/3",
   "5/6",
   "1/2"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Outcomes 1–6 (6 equally likely); favourable = 1 (only 6). Probability = 1/6.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "One card is drawn from a well-shuffled pack of 52 cards. What is the probability that it is a king?",
  "options": [
   "1/52",
   "4/13",
   "1/4",
   "1/13"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "There are 4 kings in 52 cards. Probability = 4/52 = 1/13.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bag contains 3 red and 5 blue balls. One ball is drawn at random. What is the probability that it is red?",
  "options": [
   "5/8",
   "3/5",
   "1/8",
   "3/8"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Total balls = 3 + 5 = 8; red balls = 3. Probability = 3/8 = 3/8.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a school's admissions. Year: 2020 2021 2022 2023; Admissions: 200 240 250 265. By what percentage did the value increase from 2020 to 2021?",
  "options": [
   "20%",
   "25%",
   "15%",
   "30%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Increase = 240 − 200 = 40. Percentage increase = (40/200) × 100 = 20%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a company's exports. Year: 2020 2021 2022 2023; Exports (₹ crore): 40 60 75 45. What is the ratio of the value in 2020 to that in 2021?",
  "options": [
   "3:2",
   "2:3",
   "3:3",
   "2:4"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Ratio = 40 : 60. Dividing both by 20: 2:3.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a town's rainfall record. Year: 2020 2021 2022 2023; Rainfall (mm): 10 20 30 40. The value in 2020 is what percentage of the total of all four years?",
  "options": [
   "10%",
   "15%",
   "5%",
   "20%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Total = 10 + 20 + 30 + 40 = 100. Required % = (10/100) × 100 = 10%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a library's book issues. Year: 2020 2021 2022 2023; Books issued: 30 70 80 60. What is the average of the values in 2020 and 2023?",
  "options": [
   "50",
   "45",
   "40",
   "60"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Average = (30 + 60) ÷ 2 = 90 ÷ 2 = 45.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a shop's sales. Year: 2020 2021 2022 2023; Sales (₹ lakh): 40 60 70 85. By what percentage did the value increase from 2020 to 2021?",
  "options": [
   "55%",
   "45%",
   "60%",
   "50%"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Increase = 60 − 40 = 20. Percentage increase = (20/40) × 100 = 50%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a factory's production. Year: 2020 2021 2022 2023; Production (units): 30 45 60 35. What is the ratio of the value in 2020 to that in 2021?",
  "options": [
   "2:3",
   "3:2",
   "3:3",
   "2:4"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Ratio = 30 : 45. Dividing both by 15: 2:3.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a school's admissions. Year: 2020 2021 2022 2023; Admissions: 20 20 25 35. The value in 2022 is what percentage of the total of all four years?",
  "options": [
   "25%",
   "30%",
   "20%",
   "35%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Total = 20 + 20 + 25 + 35 = 100. Required % = (25/100) × 100 = 25%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a company's exports. Year: 2020 2021 2022 2023; Exports (₹ crore): 40 40 60 70. What is the average of the values in 2020 and 2023?",
  "options": [
   "60",
   "55",
   "50",
   "70"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Average = (40 + 70) ÷ 2 = 110 ÷ 2 = 55.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a town's rainfall record. Year: 2020 2021 2022 2023; Rainfall (mm): 120 150 160 175. By what percentage did the value increase from 2020 to 2021?",
  "options": [
   "25%",
   "30%",
   "20%",
   "35%"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Increase = 150 − 120 = 30. Percentage increase = (30/120) × 100 = 25%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a library's book issues. Year: 2020 2021 2022 2023; Books issued: 40 60 75 45. What is the ratio of the value in 2020 to that in 2021?",
  "options": [
   "2:3",
   "3:2",
   "3:3",
   "2:4"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Ratio = 40 : 60. Dividing both by 20: 2:3.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a shop's sales. Year: 2020 2021 2022 2023; Sales (₹ lakh): 15 25 30 30. The value in 2021 is what percentage of the total of all four years?",
  "options": [
   "30%",
   "20%",
   "25%",
   "35%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Total = 15 + 25 + 30 + 30 = 100. Required % = (25/100) × 100 = 25%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a factory's production. Year: 2020 2021 2022 2023; Production (units): 60 70 70 60. What is the average of the values in 2020 and 2023?",
  "options": [
   "65",
   "55",
   "75",
   "60"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Average = (60 + 60) ÷ 2 = 120 ÷ 2 = 60.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A pie chart represents 720 students. The sector for Science has a central angle of 144°. How many students chose Science?",
  "options": [
   "308",
   "268",
   "328",
   "288"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Students = 720 × 144/360 = 288.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows production (in tonnes) of four units: P = 10, Q = 20, R = 30, S = 40. Unit S's production is what percentage of the total production?",
  "options": [
   "45%",
   "40%",
   "35%",
   "50%"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Total = 10 + 20 + 30 + 40 = 100. Required % = (40/100) × 100 = 40%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A pie chart represents 720 students. The sector for Science has a central angle of 120°. How many students chose Science?",
  "options": [
   "260",
   "240",
   "220",
   "280"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Students = 720 × 120/360 = 240.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows production (in tonnes) of four units: P = 15, Q = 20, R = 25, S = 40. Unit S's production is what percentage of the total production?",
  "options": [
   "45%",
   "35%",
   "40%",
   "50%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Total = 15 + 20 + 25 + 40 = 100. Required % = (40/100) × 100 = 40%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A pie chart represents 1200 students. The sector for Science has a central angle of 90°. How many students chose Science?",
  "options": [
   "333",
   "266",
   "366",
   "300"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Students = 1200 × 90/360 = 300.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows production (in tonnes) of four units: P = 20, Q = 25, R = 25, S = 30. Unit S's production is what percentage of the total production?",
  "options": [
   "35%",
   "25%",
   "30%",
   "40%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Total = 20 + 25 + 25 + 30 = 100. Required % = (30/100) × 100 = 30%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A pie chart represents 900 students. The sector for Science has a central angle of 120°. How many students chose Science?",
  "options": [
   "325",
   "275",
   "300",
   "350"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Students = 900 × 120/360 = 300.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bar chart shows production (in tonnes) of four units: P = 25, Q = 20, R = 20, S = 35. Unit S's production is what percentage of the total production?",
  "options": [
   "40%",
   "35%",
   "30%",
   "45%"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Total = 25 + 20 + 20 + 35 = 100. Required % = (35/100) × 100 = 35%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The mean of 5, 15, 15, 20 and x is 13. Find x.",
  "options": [
   "10",
   "15",
   "5",
   "20"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Sum of 5 numbers = 5 × 13 = 65. Known sum = 55. x = 65 − 55 = 10.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The mean of 5, 10, 15, 20 and x is 12. Find x.",
  "options": [
   "15",
   "5",
   "10",
   "20"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Sum of 5 numbers = 5 × 12 = 60. Known sum = 50. x = 60 − 50 = 10.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the median of 30, 24, 18, 14, 26, 36.",
  "options": [
   "27",
   "23",
   "25",
   "29"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "In order: 14, 18, 24, 26, 30, 36. Median = average of 3rd and 4th values = (24 + 26)/2 = 25.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the median of 10, 34, 16, 6, 30, 2.",
  "options": [
   "15",
   "11",
   "13",
   "17"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "In order: 2, 6, 10, 16, 30, 34. Median = average of 3rd and 4th values = (10 + 16)/2 = 13.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the variance of 2, 4, 6, 8, 10.",
  "options": [
   "8",
   "10",
   "6",
   "12"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Mean = 6. Squared deviations sum = 40. Variance = 40 ÷ 5 = 8.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the variance of 1, 3, 5, 7, 9.",
  "options": [
   "10",
   "8",
   "6",
   "12"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Mean = 5. Squared deviations sum = 40. Variance = 40 ÷ 5 = 8.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A class of 20 students has mean mark 60 and another class of 30 students has mean mark 70. Find the combined mean mark.",
  "options": [
   "68",
   "66",
   "64",
   "70"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Combined mean = (20×60 + 30×70) ÷ (20+30) = 3300 ÷ 50 = 66.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A class of 10 students has mean mark 40 and another class of 40 students has mean mark 50. Find the combined mean mark.",
  "options": [
   "50",
   "46",
   "52",
   "48"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Combined mean = (10×40 + 40×50) ÷ (10+40) = 2400 ÷ 50 = 48.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the mean deviation about the mean of 3, 6, 9, 12, 15.",
  "options": [
   "4.6",
   "3.6",
   "2.6",
   "5.6"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Mean = 9. Absolute deviations: 6, 3, 0, 3, 6, sum = 18. Mean deviation = 18 ÷ 5 = 3.6.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A frequency table is: value 10: frequency 3; value 20: frequency 7; value 30: frequency 5; value 40: frequency 2. Find the mode.",
  "options": [
   "30",
   "10",
   "40",
   "20"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The highest frequency is 7, for value 20, so the mode is 20.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Two fair coins are tossed together. What is the probability of getting exactly one head?",
  "options": [
   "1/4",
   "1/2",
   "3/4",
   "1/3"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Outcomes: HH, HT, TH, TT. Exactly one head: HT, TH (2). Probability = 2/4 = 1/2.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Two fair coins are tossed together. What is the probability of getting at least one head?",
  "options": [
   "1/4",
   "1/2",
   "3/4",
   "2/3"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Outcomes: HH, HT, TH, TT. At least one head: HH, HT, TH (3). Probability = 3/4.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Two fair dice are rolled together. What is the probability that the sum is 7?",
  "options": [
   "7/36",
   "1/2",
   "1/12",
   "1/6"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Total outcomes = 36. Pairs summing to 7: 6. Probability = 6/36 = 1/6.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Two fair dice are rolled together. What is the probability that the sum is 9?",
  "options": [
   "5/36",
   "1/3",
   "1/9",
   "1/6"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Total outcomes = 36. Pairs summing to 9: 4. Probability = 4/36 = 1/9.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "One card is drawn from a well-shuffled pack of 52 cards. What is the probability that it is a red card?",
  "options": [
   "1/4",
   "3/4",
   "1/12",
   "1/2"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Red cards (hearts + diamonds) = 26 out of 52. Probability = 26/52 = 1/2.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "One card is drawn from a well-shuffled pack of 52 cards. What is the probability that it is a face card (jack, queen or king)?",
  "options": [
   "3/13",
   "1/13",
   "12/13",
   "1/12"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Face cards = 3 per suit × 4 suits = 12. Probability = 12/52 = 3/13.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bag contains 4 red and 6 blue balls. Two balls are drawn one after another without replacement. What is the probability that both are red?",
  "options": [
   "4/25",
   "1/5",
   "1/12",
   "2/15"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "P(first red) = 4/10; then P(second red) = 3/9. Product = 4/10 × 3/9 = 2/15.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A fair die is rolled once. What is the probability of getting an even number greater than 2?",
  "options": [
   "1/2",
   "1/6",
   "1/3",
   "2/3"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Favourable outcomes: 4, 6 (2 out of 6). Probability = 2/6 = 1/3.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A number is chosen at random from 1 to 20. What is the probability that it is a multiple of 5?",
  "options": [
   "1/4",
   "1/5",
   "4/19",
   "1/12"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Multiples of 5 up to 20: 5, 10, 15, 20 (4 numbers). Probability = 4/20 = 1/5.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Three fair coins are tossed together. What is the probability of getting all heads?",
  "options": [
   "3/8",
   "1/8",
   "1/4",
   "1/2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Total outcomes = 2³ = 8; all heads is 1 outcome (HHH). Probability = 1/8.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a shop's sales. Year: 2021 2022 2023 2024; Sales (₹ lakh): 500 400 500 520. The value fell from 2021 to 2022 and then rose to 2023. What is the net percentage change from 2021 to 2023 (negative for a fall)?",
  "options": [
   "5%",
   "-5%",
   "10%",
   "0%"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Change from 2021 to 2023 = 500 − 500 = 0. Net % change = (0/500) × 100 = 0%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Sales (₹ lakh) of two products: Year: 2021 2022 2023; Product P: 40 50 60; Product Q: 30 30 40. Over the three years, total sales of P exceed total sales of Q by what percentage (of Q's total)?",
  "options": [
   "55%",
   "50%",
   "45%",
   "60%"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "P total = 40 + 50 + 60 = 150; Q total = 30 + 30 + 40 = 100. Excess = 50. Percentage = (50/100) × 100 = 50%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a school's admissions. Year: 2021 2022 2023 2024; Admissions: 60 60 60 105. By how much does the average of the last two years exceed the average of the first two years?",
  "options": [
   "27.5",
   "17.5",
   "37.5",
   "22.5"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "First-two average = (60 + 60)/2 = 60; last-two average = (60 + 105)/2 = 82.5. Difference = 82.5 − 60 = 22.5.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A company's finances: Year: 2021 2022 2023; Income (₹ lakh): 150 180 210; Expenditure (₹ lakh): 140 160 180. What is its average annual profit over the three years?",
  "options": [
   "20 ₹ lakh",
   "25 ₹ lakh",
   "15 ₹ lakh",
   "30 ₹ lakh"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Profits = 150−140=10, 180−160=20, 210−180=30. Average profit = (10 + 20 + 30) ÷ 3 = 20 ₹ lakh.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a town's rainfall record. Year: 2021 2022 2023; Rainfall (mm): 50 70 70. What value in 2024 would make the four-year average exactly 80?",
  "options": [
   "140",
   "120",
   "150",
   "130"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Required four-year total = 4 × 80 = 320. First three years total 190. Needed value = 320 − 190 = 130.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a library's book issues. Year: 2021 2022 2023 2024; Books issued: 200 160 200 220. The value fell from 2021 to 2022 and then rose to 2023. What is the net percentage change from 2021 to 2023 (negative for a fall)?",
  "options": [
   "5%",
   "-5%",
   "0%",
   "10%"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Change from 2021 to 2023 = 200 − 200 = 0. Net % change = (0/200) × 100 = 0%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Sales (₹ lakh) of two products: Year: 2021 2022 2023; Product P: 60 70 80; Product Q: 40 50 60. Over the three years, total sales of P exceed total sales of Q by what percentage (of Q's total)?",
  "options": [
   "40%",
   "45%",
   "35%",
   "50%"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "P total = 60 + 70 + 80 = 210; Q total = 40 + 50 + 60 = 150. Excess = 60. Percentage = (60/150) × 100 = 40%.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a factory's production. Year: 2021 2022 2023 2024; Production (units): 45 75 90 75. By how much does the average of the last two years exceed the average of the first two years?",
  "options": [
   "27.5",
   "17.5",
   "37.5",
   "22.5"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "First-two average = (45 + 75)/2 = 60; last-two average = (90 + 75)/2 = 82.5. Difference = 82.5 − 60 = 22.5.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A company's finances: Year: 2021 2022 2023; Income (₹ lakh): 150 180 210; Expenditure (₹ lakh): 135 150 165. What is its average annual profit over the three years?",
  "options": [
   "30 ₹ lakh",
   "35 ₹ lakh",
   "25 ₹ lakh",
   "40 ₹ lakh"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Profits = 150−135=15, 180−150=30, 210−165=45. Average profit = (15 + 30 + 45) ÷ 3 = 30 ₹ lakh.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The table shows a company's exports. Year: 2021 2022 2023; Exports (₹ crore): 50 70 60. What value in 2024 would make the four-year average exactly 60?",
  "options": [
   "70",
   "50",
   "60",
   "80"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Required four-year total = 4 × 60 = 240. First three years total 180. Needed value = 240 − 180 = 60.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 1200 people, category A is 30% and category B has central angle 72°. The rest belong to category C. How many people are in category C?",
  "options": [
   "660",
   "540",
   "600",
   "720"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "B's share = 72/360 × 100 = 20%. C's share = 100 − 30 − 20 = 50%. People in C = 50% of 1200 = 600.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 900 people, category A is 40% and category B has central angle 144°. The rest belong to category C. How many people are in category C?",
  "options": [
   "225",
   "180",
   "135",
   "270"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "B's share = 144/360 × 100 = 40%. C's share = 100 − 40 − 40 = 20%. People in C = 20% of 900 = 180.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 1500 people, category A is 30% and category B has central angle 144°. The rest belong to category C. How many people are in category C?",
  "options": [
   "525",
   "375",
   "450",
   "600"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "B's share = 144/360 × 100 = 40%. C's share = 100 − 30 − 40 = 30%. People in C = 30% of 1500 = 450.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 900 people, category A is 30% and category B has central angle 108°. The rest belong to category C. How many people are in category C?",
  "options": [
   "405",
   "360",
   "315",
   "450"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "B's share = 108/360 × 100 = 30%. C's share = 100 − 30 − 30 = 40%. People in C = 40% of 900 = 360.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "In a pie chart of 1200 people, category A is 30% and category B has central angle 108°. The rest belong to category C. How many people are in category C?",
  "options": [
   "480",
   "540",
   "420",
   "600"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "B's share = 108/360 × 100 = 30%. C's share = 100 − 30 − 30 = 40%. People in C = 40% of 1200 = 480.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the standard deviation of 2, 4, 6, 8, 10.",
  "options": [
   "2.83",
   "3.83",
   "1.83",
   "4.83"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Mean = 6; variance = 8; standard deviation = √8 ≈ 2.83.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the standard deviation of 5, 10, 15, 20, 25.",
  "options": [
   "8.07",
   "6.07",
   "9.07",
   "7.07"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Mean = 15; variance = 50; standard deviation = √50 ≈ 7.07.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Three groups have sizes 20, 30 and 50 with mean marks 50, 60 and 70 respectively. Find the overall mean mark.",
  "options": [
   "68",
   "63",
   "58",
   "73"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Overall mean = (20×50 + 30×60 + 50×70) ÷ 100 = 6300 ÷ 100 = 63.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The median of 4, 7, 9, 12, 15 and x (where 9 < x < 12) is 10. Find x.",
  "options": [
   "12",
   "10",
   "13",
   "11"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "With 6 values in order, median = average of 3rd and 4th = (9 + x)/2 = 10, so x = 20 − 9 = 11.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The standard deviation of a data set is 5. If 3 is added to every observation, what is the new standard deviation?",
  "options": [
   "8",
   "3",
   "13",
   "5"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Adding a constant shifts every value and the mean equally, so deviations are unchanged. SD stays 5.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "The variance of a data set is 9. If every observation is multiplied by 2, what is the new variance?",
  "options": [
   "45",
   "18",
   "36",
   "54"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Multiplying data by k multiplies variance by k². New variance = 9 × 2² = 9 × 4 = 36.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Find the mean of the frequency distribution: value 2: frequency 3; value 4: frequency 5; value 6: frequency 2.",
  "options": [
   "4.8",
   "2.8",
   "5.8",
   "3.8"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Mean = (2×3 + 4×5 + 6×2) ÷ (3+5+2) = 38 ÷ 10 = 3.8.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bag contains 5 red and 3 black balls. Two balls are drawn without replacement. What is the probability that they are of different colours?",
  "options": [
   "1/2",
   "15/28",
   "3/7",
   "5/14"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "P(red then black) = 5/8 × 3/7; P(black then red) = 3/8 × 5/7. Sum = 15/28.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Two fair dice are rolled. What is the probability that the sum is at least 10?",
  "options": [
   "1/4",
   "5/36",
   "1/6",
   "1/3"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Sums 10, 11, 12 occur in 3 + 2 + 1 = 6 of 36 outcomes. Probability = 6/36 = 1/6.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Three fair coins are tossed. What is the probability of getting at least two heads?",
  "options": [
   "3/8",
   "1/2",
   "5/8",
   "1/4"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Outcomes with ≥2 heads: HHH, HHT, HTH, THH (4 of 8). Probability = 4/8 = 1/2.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "One card is drawn from a well-shuffled pack of 52 cards. What is the probability that it is neither a king nor a queen?",
  "options": [
   "2/13",
   "11/13",
   "10/13",
   "11/12"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Kings + queens = 8; favourable = 52 − 8 = 44. Probability = 44/52 = 11/13.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A bag has 6 white and 4 black balls. One ball is drawn, not replaced, and a second is drawn. What is the probability that the second ball is white given the first was black?",
  "options": [
   "3/5",
   "5/9",
   "1/3",
   "2/3"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "After removing a black ball, 6 white remain out of 9 balls. Probability = 6/9 = 2/3.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A fair die is rolled twice. What is the probability of getting a 6 on both rolls?",
  "options": [
   "1/36",
   "1/6",
   "1/12",
   "1/18"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "P(6) = 1/6 each roll, independent: 1/6 × 1/6 = 1/36.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "A number is chosen at random from 1 to 30. What is the probability that it is divisible by 3 or 5?",
  "options": [
   "8/15",
   "7/15",
   "1/2",
   "2/5"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Divisible by 3: 10 numbers; by 5: 6; by both (15, 30): 2. Favourable = 10 + 6 − 2 = 14. Probability = 14/30 = 7/15.",
  "topic": "Data Interpretation, Statistics & Probability"
 },
 {
  "question": "Two cards are drawn one after another without replacement from a pack of 52. What is the probability that both are aces?",
  "options": [
   "1/221",
   "1/169",
   "1/13",
   "3/52"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "P(first ace) = 4/52; P(second ace) = 3/51. Product = 4/52 × 3/51 = 1/221.",
  "topic": "Data Interpretation, Statistics & Probability"
 }
]
};
