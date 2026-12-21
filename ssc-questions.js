/* DP MATH WORLD SSC Quantitative Aptitude bank — Batch 1 (2026-12-21)
 * Percentage 100 + Ratio, Proportion & Partnership 100.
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
 ]
};
