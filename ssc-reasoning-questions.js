/* DP MATH WORLD — SSC General Intelligence & Reasoning question banks.
 * Batch 1 (2026-12-21): Analogy, Number & Alphabet Series — 100 each.
 * Batch 2 (2026-12-21): Coding-Decoding, Blood Relations — 100 each.
 * Batch 3 (2026-12-21): Direction Sense, Classification / Odd One Out — 100 each.
 * Batch 4 (2026-12-21): Syllogism & Statements, Ranking/Order & Seating — 100 each.
 * Final batch (2026-12-21): Venn Diagrams & Mathematical Operations,
 * Non-Verbal Reasoning (described in text) — 100 each.
 * Each topic 30 Easy + 40 Moderate + 30 Difficult; 1000 total. Original
 * questions with explanations; answers verified at generation. All 10 topics
 * of the 1000-question Reasoning plan are now live.
 * Gated by the SSC pack (same pack as Quantitative Aptitude).
 */
const SSC_REASONING_TOPICS = {
 "analogy": [
 {
  "question": "Water : Thirst :: Food : ?",
  "options": [
   "Hunger",
   "Taste",
   "Kitchen",
   "Plate"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Second is satisfied by the first."
 },
 {
  "question": "Chapter : Novel :: Scene : ?",
  "options": [
   "Song",
   "Play",
   "Painting",
   "Sculpture"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Part : whole work."
 },
 {
  "question": "2 : 10 :: 3 : ?",
  "options": [
   "27",
   "33",
   "30",
   "36"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Cube plus the number itself."
 },
 {
  "question": "Cow : Moo :: Duck : ?",
  "options": [
   "Bark",
   "Roar",
   "Neigh",
   "Quack"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Animal : its sound."
 },
 {
  "question": "144 : 12 :: 169 : ?",
  "options": [
   "13",
   "11",
   "14",
   "17"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Second number is the square root of the first."
 },
 {
  "question": "BIRD : DRIB :: FISH : ?",
  "options": [
   "HIFS",
   "HSIF",
   "FSIH",
   "HSFI"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Word is written in reverse."
 },
 {
  "question": "India : Rupee :: Japan : ?",
  "options": [
   "Won",
   "Yuan",
   "Yen",
   "Ringgit"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Country : currency."
 },
 {
  "question": "Ephemeral : Permanent :: Transparent : ?",
  "options": [
   "Clear",
   "Shiny",
   "Fragile",
   "Opaque"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Antonyms."
 },
 {
  "question": "B : E :: F : ?",
  "options": [
   "I",
   "H",
   "J",
   "K"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Second letter is 3 places ahead."
 },
 {
  "question": "Petal : Flower :: Scale : ?",
  "options": [
   "Bird",
   "Fish",
   "Spider",
   "Elephant"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Covering part : whole organism."
 },
 {
  "question": "Lexicographer : Dictionary :: Cartographer : ?",
  "options": [
   "Telescope",
   "Compass",
   "Map",
   "Journal"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Specialist : work produced."
 },
 {
  "question": "Finger : Hand :: Toe : ?",
  "options": [
   "Leg",
   "Arm",
   "Head",
   "Foot"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Part : whole body part."
 },
 {
  "question": "ABC : BDF :: PQR : ?",
  "options": [
   "QSU",
   "QRT",
   "PRU",
   "QTV"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shifts are +1, +2, +3."
 },
 {
  "question": "DW : EV :: FU : ?",
  "options": [
   "GU",
   "GT",
   "FT",
   "HS"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "First letter +1, second letter -1."
 },
 {
  "question": "Architect : Blueprint :: Composer : ?",
  "options": [
   "Instrument",
   "Concert",
   "Score",
   "Audience"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Creator : written plan/notation produced."
 },
 {
  "question": "Nepal : Kathmandu :: Bhutan : ?",
  "options": [
   "Dhaka",
   "Colombo",
   "Malé",
   "Thimphu"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Country : capital."
 },
 {
  "question": "DOG : ENH :: PIG : ?",
  "options": [
   "QHH",
   "QIH",
   "PHH",
   "QHG"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Shifts are +1, -1, +1."
 },
 {
  "question": "5 : 120 :: 4 : ?",
  "options": [
   "16",
   "24",
   "32",
   "96"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Second number is the factorial of the first."
 },
 {
  "question": "Microscope : Bacteria :: Telescope : ?",
  "options": [
   "Cells",
   "Sound",
   "Stars",
   "Temperature"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Instrument : what it is used to observe."
 },
 {
  "question": "Actor : Stage :: Athlete : ?",
  "options": [
   "Office",
   "Classroom",
   "Hospital",
   "Stadium"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Performer : place of performance."
 },
 {
  "question": "Glove : Hand :: Sock : ?",
  "options": [
   "Foot",
   "Head",
   "Neck",
   "Waist"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Clothing : body part it covers."
 },
 {
  "question": "AB : BA :: CD : ?",
  "options": [
   "CD",
   "DC",
   "DE",
   "ED"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Letters are reversed."
 },
 {
  "question": "Surgeon : Scalpel :: Carpenter : ?",
  "options": [
   "Stethoscope",
   "Brush",
   "Saw",
   "Needle"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Worker : main tool."
 },
 {
  "question": "3 : 24 :: 4 : ?",
  "options": [
   "48",
   "64",
   "80",
   "60"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Cube minus the number itself."
 },
 {
  "question": "AZBY : CXDW :: EVFU : ?",
  "options": [
   "GTHS",
   "GTHR",
   "FTHS",
   "GUHS"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shifts are +2, -2, +2, -2."
 },
 {
  "question": "AZ : BY :: CX : ?",
  "options": [
   "DX",
   "DW",
   "CW",
   "EV"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "First letter +1, second letter -1 (opposite pairs)."
 },
 {
  "question": "ZYXW : ABCD :: VUTS : ?",
  "options": [
   "EFGI",
   "DEFG",
   "EFGH",
   "FGHI"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Each letter is replaced by its opposite (A<->Z, B<->Y, ...)."
 },
 {
  "question": "2 : 8 :: 3 : ?",
  "options": [
   "9",
   "18",
   "64",
   "27"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Second number is the cube of the first."
 },
 {
  "question": "AB : CE :: FG : ?",
  "options": [
   "HJ",
   "HI",
   "IJ",
   "HK"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Shifts are +2, +3."
 },
 {
  "question": "Library : Books :: Museum : ?",
  "options": [
   "Patients",
   "Artefacts",
   "Students",
   "Vehicles"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Place : what it houses."
 },
 {
  "question": "France : Paris :: Italy : ?",
  "options": [
   "Madrid",
   "Berlin",
   "Rome",
   "Lisbon"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Country : capital."
 },
 {
  "question": "ZYX : WVU :: TSR : ?",
  "options": [
   "RPO",
   "QPN",
   "PON",
   "QPO"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Each letter moves 3 places behind."
 },
 {
  "question": "6 : 216 :: 7 : ?",
  "options": [
   "343",
   "294",
   "336",
   "512"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Second number is the cube of the first."
 },
 {
  "question": "5 : 24 :: 7 : ?",
  "options": [
   "35",
   "48",
   "49",
   "42"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "n squared minus 1."
 },
 {
  "question": "Preface : Book :: Overture : ?",
  "options": [
   "Stage",
   "Ticket",
   "Opera",
   "Audience"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Introductory part : whole work."
 },
 {
  "question": "Cub : Lion :: Calf : ?",
  "options": [
   "Horse",
   "Goat",
   "Pig",
   "Elephant"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Young one : animal."
 },
 {
  "question": "3 : 15 :: 5 : ?",
  "options": [
   "35",
   "25",
   "30",
   "40"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Number multiplied by the next prime."
 },
 {
  "question": "E : J :: O : ?",
  "options": [
   "S",
   "T",
   "U",
   "R"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Second letter is 5 places ahead."
 },
 {
  "question": "CAT : CET :: DOG : ?",
  "options": [
   "DIG",
   "DEG",
   "DUG",
   "DAG"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Vowel changes to the next vowel."
 },
 {
  "question": "Milk : Cow :: Egg : ?",
  "options": [
   "Goat",
   "Sheep",
   "Horse",
   "Hen"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Product : its source animal."
 },
 {
  "question": "Wheel : Car :: Wing : ?",
  "options": [
   "Aeroplane",
   "Boat",
   "Bicycle",
   "Truck"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Part : whole vehicle."
 },
 {
  "question": "5 : 25 :: 6 : ?",
  "options": [
   "30",
   "36",
   "42",
   "49"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Second number is the square of the first."
 },
 {
  "question": "Ocean : Pacific :: Desert : ?",
  "options": [
   "Nile",
   "Everest",
   "Sahara",
   "Amazon"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Category : an example of it."
 },
 {
  "question": "Wool : Sheep :: Silk : ?",
  "options": [
   "Goat",
   "Camel",
   "Horse",
   "Silkworm"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Fibre : animal it comes from."
 },
 {
  "question": "CAT : DBU :: DOG : ?",
  "options": [
   "EPH",
   "EQH",
   "DPH",
   "EOG"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each letter moves 1 place ahead."
 },
 {
  "question": "47 : 11 :: 58 : ?",
  "options": [
   "12",
   "13",
   "14",
   "10"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Second number is the sum of digits."
 },
 {
  "question": "11 : 121 :: 13 : ?",
  "options": [
   "156",
   "144",
   "169",
   "196"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Second number is the square of the first."
 },
 {
  "question": "6 : 9 :: 10 : ?",
  "options": [
   "12",
   "18",
   "20",
   "15"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Ratio 2 : 3 in both pairs."
 },
 {
  "question": "Bird : Nest :: Bee : ?",
  "options": [
   "Hive",
   "Den",
   "Burrow",
   "Stable"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Animal : its home."
 },
 {
  "question": "Brave : Cowardly :: Generous : ?",
  "options": [
   "Kind",
   "Stingy",
   "Wealthy",
   "Proud"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Antonyms."
 },
 {
  "question": "4 : 10 :: 6 : ?",
  "options": [
   "18",
   "20",
   "21",
   "28"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Sum of numbers from 1 up to the first number."
 },
 {
  "question": "ACE : FHJ :: KMO : ?",
  "options": [
   "PQS",
   "ORT",
   "PRU",
   "PRT"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Each letter moves 5 places ahead."
 },
 {
  "question": "Book : Pages :: Wall : ?",
  "options": [
   "Bricks",
   "Roof",
   "Door",
   "Window"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Whole : parts it is made of."
 },
 {
  "question": "B : D :: G : ?",
  "options": [
   "M",
   "N",
   "O",
   "L"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Alphabet position doubles: 2 to 4, 7 to 14."
 },
 {
  "question": "Z : X :: W : ?",
  "options": [
   "V",
   "T",
   "U",
   "S"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Second letter is 2 places behind."
 },
 {
  "question": "Thermometer : Temperature :: Barometer : ?",
  "options": [
   "Humidity",
   "Speed",
   "Weight",
   "Pressure"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Instrument : quantity it measures."
 },
 {
  "question": "3 : 12 :: 5 : ?",
  "options": [
   "30",
   "25",
   "35",
   "20"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "n x (n+1): 3x4=12, 5x6=30."
 },
 {
  "question": "27 : 3 :: 64 : ?",
  "options": [
   "2",
   "4",
   "3",
   "8"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Second number is the cube root of the first."
 },
 {
  "question": "2 : 4 :: 3 : ?",
  "options": [
   "5",
   "7",
   "6",
   "9"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Second number is double the first."
 },
 {
  "question": "15 : 51 :: 24 : ?",
  "options": [
   "24",
   "36",
   "48",
   "42"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Digits are reversed."
 },
 {
  "question": "10 : 5 :: 18 : ?",
  "options": [
   "9",
   "6",
   "8",
   "12"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Second number is half the first."
 },
 {
  "question": "Hot : Cold :: Day : ?",
  "options": [
   "Morning",
   "Night",
   "Evening",
   "Noon"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Antonyms."
 },
 {
  "question": "Pen : Write :: Knife : ?",
  "options": [
   "Draw",
   "Read",
   "Cut",
   "Paint"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Tool : its function."
 },
 {
  "question": "3 : 10 :: 5 : ?",
  "options": [
   "24",
   "25",
   "36",
   "26"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "n squared plus 1."
 },
 {
  "question": "C : I :: D : ?",
  "options": [
   "P",
   "O",
   "Q",
   "R"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Alphabet position is squared: 3 to 9, 4 to 16."
 },
 {
  "question": "A : E :: I : ?",
  "options": [
   "U",
   "O",
   "Q",
   "S"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Next vowel in A, E, I, O, U."
 },
 {
  "question": "Sonnet : Poem :: Fable : ?",
  "options": [
   "Novel",
   "Drama",
   "Story",
   "Essay"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Type : category it belongs to."
 },
 {
  "question": "Lock : Key :: Question : ?",
  "options": [
   "Door",
   "Exam",
   "Mark",
   "Answer"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Matching pair."
 },
 {
  "question": "3 : 28 :: 4 : ?",
  "options": [
   "65",
   "63",
   "64",
   "81"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Cube plus 1."
 },
 {
  "question": "P : 16 :: T : ?",
  "options": [
   "18",
   "20",
   "19",
   "21"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Alphabet position of the letter."
 },
 {
  "question": "Doctor : Hospital :: Teacher : ?",
  "options": [
   "Market",
   "Court",
   "School",
   "Factory"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Profession : workplace."
 },
 {
  "question": "234 : 24 :: 345 : ?",
  "options": [
   "36",
   "72",
   "120",
   "60"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Second number is the product of digits."
 },
 {
  "question": "AB : C :: DE : ?",
  "options": [
   "I",
   "H",
   "J",
   "G"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Positions add up: 1+2=3, 4+5=9."
 },
 {
  "question": "2 : 12 :: 3 : ?",
  "options": [
   "30",
   "36",
   "45",
   "27"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Square plus cube of the number."
 },
 {
  "question": "KLM : NOP :: RST : ?",
  "options": [
   "TUV",
   "VWX",
   "UVW",
   "UVX"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Each letter moves 3 places ahead."
 },
 {
  "question": "MNOP : NMPO :: QRST : ?",
  "options": [
   "QRTS",
   "RQST",
   "SRQT",
   "RQTS"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Each adjacent pair of letters is swapped."
 },
 {
  "question": "4 : 12 :: 7 : ?",
  "options": [
   "21",
   "14",
   "18",
   "24"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Second number is 3 times the first."
 },
 {
  "question": "Meticulous : Careful :: Frugal : ?",
  "options": [
   "Wasteful",
   "Economical",
   "Generous",
   "Careless"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Synonyms."
 },
 {
  "question": "BYDW : FUHS :: JQLO : ?",
  "options": [
   "NMQK",
   "NNPK",
   "NMPK",
   "MMPK"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Shifts are +4, -4, +4, -4."
 },
 {
  "question": "Manuscript : Author :: Invention : ?",
  "options": [
   "Engineer",
   "Artist",
   "Patron",
   "Inventor"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Work : its creator."
 },
 {
  "question": "11 : 13 :: 17 : ?",
  "options": [
   "19",
   "18",
   "21",
   "23"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Second number is the next prime."
 },
 {
  "question": "25 : 5 :: 49 : ?",
  "options": [
   "5",
   "7",
   "6",
   "8"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Second number is the square root of the first."
 },
 {
  "question": "12 : 3 :: 20 : ?",
  "options": [
   "4",
   "6",
   "5",
   "10"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Second number is first divided by 4."
 },
 {
  "question": "B : C :: E : ?",
  "options": [
   "F",
   "H",
   "J",
   "G"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Position moves to the next prime: 2 to 3, 5 to 7."
 },
 {
  "question": "23 : 13 :: 34 : ?",
  "options": [
   "25",
   "20",
   "7",
   "12"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Sum of squares of the digits."
 },
 {
  "question": "Happy : Joyful :: Sad : ?",
  "options": [
   "Angry",
   "Sorrowful",
   "Brave",
   "Calm"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Synonyms."
 },
 {
  "question": "PRT : QSU :: VXZ : ?",
  "options": [
   "WYB",
   "XYZ",
   "WYA",
   "WZA"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Each letter +1, with Z wrapping to A."
 },
 {
  "question": "Antidote : Poison :: Vaccine : ?",
  "options": [
   "Doctor",
   "Hospital",
   "Symptom",
   "Disease"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "First counteracts/prevents the second."
 },
 {
  "question": "Author : Book :: Painter : ?",
  "options": [
   "Painting",
   "Brush",
   "Canvas",
   "Gallery"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Creator : creation."
 },
 {
  "question": "34 : 12 :: 56 : ?",
  "options": [
   "11",
   "30",
   "35",
   "42"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Second number is the product of digits."
 },
 {
  "question": "ABC : F :: DEF : ?",
  "options": [
   "N",
   "P",
   "O",
   "Q"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Positions add up: 1+2+3=6, 4+5+6=15."
 },
 {
  "question": "Length : Metre :: Mass : ?",
  "options": [
   "Litre",
   "Second",
   "Celsius",
   "Kilogram"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Quantity : SI unit."
 },
 {
  "question": "AB : CD :: EF : ?",
  "options": [
   "GH",
   "FG",
   "HI",
   "GI"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each letter moves 2 places ahead."
 },
 {
  "question": "9 : 11 :: 15 : ?",
  "options": [
   "16",
   "17",
   "18",
   "13"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Second number is 2 more than the first."
 },
 {
  "question": "Seed : Tree :: Egg : ?",
  "options": [
   "Nest",
   "Shell",
   "Chick",
   "Feather"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "First grows/hatches into the second."
 },
 {
  "question": "Abundant : Plentiful :: Scarce : ?",
  "options": [
   "Common",
   "Empty",
   "Weak",
   "Rare"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Synonyms."
 },
 {
  "question": "3 : 8 :: 5 : ?",
  "options": [
   "32",
   "16",
   "25",
   "64"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "2 raised to the power of the first number."
 },
 {
  "question": "Dog : Puppy :: Cat : ?",
  "options": [
   "Lamb",
   "Kitten",
   "Calf",
   "Cub"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Animal : its young one."
 },
 {
  "question": "A : C :: D : ?",
  "options": [
   "G",
   "E",
   "F",
   "H"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Second letter is 2 places ahead."
 },
 {
  "question": "BDF : CFI :: HJL : ?",
  "options": [
   "ILN",
   "IMO",
   "JLO",
   "ILO"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Shifts are +1, +2, +3."
 }
],
 "series": [
 {
  "question": "Find the next term in the series: 16, 25, 36, 49, 64, ?",
  "options": [
   "86",
   "76",
   "91",
   "81"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "These are squares of 4, 5, 6, 7, 8; next is 9² = 81."
 },
 {
  "question": "Find the next term in the series: 20, 27, 34, 41, 48, ?",
  "options": [
   "62",
   "48",
   "55",
   "57"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each term increases by 7: 48 + 7 = 55."
 },
 {
  "question": "Find the wrong term in the series: 9, 16, 25, 41, 49, 64",
  "options": [
   "16",
   "25",
   "49",
   "41"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Terms should be squares 3² to 8²: 9, 16, 25, 36, 49, 64; 41 does not fit (should be 36)."
 },
 {
  "question": "Find the next term in the series: 9, 20, 31, 42, 53, ?",
  "options": [
   "75",
   "53",
   "66",
   "64"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Each term increases by 11: 53 + 11 = 64."
 },
 {
  "question": "Find the next term in the series: 2, 3, 5, 7, 11, ?",
  "options": [
   "15",
   "17",
   "11",
   "13"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "These are consecutive prime numbers; the prime after 11 is 13."
 },
 {
  "question": "Find the next term in the letter series: AZ, CX, EV, ?",
  "options": [
   "HT",
   "GU",
   "GT",
   "FV"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "First letter advances by 2 and second letter moves back by 2 (reverse-alphabet pairs); next pair is GT."
 },
 {
  "question": "Find the next term in the series: 4, 6, 8, 12, 14, ?",
  "options": [
   "20",
   "18",
   "22",
   "16"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Each term is 1 more than a consecutive prime (3+1, 5+1, ...); next is 17+1 = 18."
 },
 {
  "question": "Find the next term in the letter series: B, D, F, H, J, ?",
  "options": [
   "L",
   "K",
   "M",
   "N"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Consonants advancing by 2 positions (skipping vowels in between in alphabet order B,D,F,H,J); next is L."
 },
 {
  "question": "Find the next term in the series: 26, 63, 124, 215, ?",
  "options": [
   "342",
   "354",
   "330",
   "367"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Terms are n³ - 1 for n = 3 to 6; next is 7³ - 1 = 342."
 },
 {
  "question": "Find the next term in the letter series: C, G, K, O, S, ?",
  "options": [
   "X",
   "V",
   "Y",
   "W"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Letters advance by 4 positions each time; after S comes W."
 },
 {
  "question": "Find the next term in the series: 4, 12, 36, 108, 324, ?",
  "options": [
   "1002",
   "957",
   "972",
   "992"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each term is multiplied by 3: 324 × 3 = 972."
 },
 {
  "question": "Find the next term in the series: 12, 15, 23, 36, 54, ?",
  "options": [
   "82",
   "77",
   "72",
   "87"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Differences increase by 5 each time; next difference is 23, so 54 + 23 = 77."
 },
 {
  "question": "Find the next term in the series: 15, 19, 20, 24, 25, ?",
  "options": [
   "31",
   "29",
   "27",
   "34"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Increments alternate +4, +1; next increment is +4, so 25 + 4 = 29."
 },
 {
  "question": "Find the next term in the series: 3, 9, 18, 30, 45, ?",
  "options": [
   "66",
   "60",
   "69",
   "63"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Differences increase by 3 each time; next difference is 18, so 45 + 18 = 63."
 },
 {
  "question": "Find the next term in the series: 2, 5, 12, 27, 58, ?",
  "options": [
   "121",
   "126",
   "116",
   "136"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Pattern is ×2+1, ×2+2, ×2+3, ...; next is 58×2+5 = 121."
 },
 {
  "question": "Find the next term in the series: 61, 78, 97, 118, 141, ?",
  "options": [
   "166",
   "172",
   "160",
   "178"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Terms are n² - 3 for n = 8 to 12; next is 13² - 3 = 166."
 },
 {
  "question": "Find the next term in the letter series: B, E, G, J, L, ?",
  "options": [
   "P",
   "O",
   "N",
   "Q"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Letter shifts alternate +3, +2; next shift is +3, giving O."
 },
 {
  "question": "Find the next term in the series: 4, 7, 12, 15, 20, ?",
  "options": [
   "23",
   "25",
   "21",
   "28"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Increments alternate +3, +5; next increment is +3, so 20 + 3 = 23."
 },
 {
  "question": "Find the next term in the series: 15, 24, 35, 48, 63, ?",
  "options": [
   "86",
   "74",
   "92",
   "80"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Terms are n² - 1 for n = 4 to 8; next is 9² - 1 = 80."
 },
 {
  "question": "Find the next term in the series: 1, 4, 14, 45, 139, ?",
  "options": [
   "422",
   "427",
   "417",
   "437"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Pattern is ×3+1, ×3+2, ×3+3, ...; next is 139×3+5 = 422."
 },
 {
  "question": "Find the next term in the series: 5, 20, 10, 23, 15, ?",
  "options": [
   "29",
   "23",
   "26",
   "30"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Two interleaved series: 5,10,15 (+5) and 20,23,? (+3); next is 26."
 },
 {
  "question": "Find the next term in the letter series: A, B, D, G, K, ?",
  "options": [
   "Q",
   "P",
   "O",
   "R"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Letter shifts increase: +1, +2, +3, +4; next shift +5 gives P."
 },
 {
  "question": "Find the next term in the series: C5, F10, I15, L20, ?",
  "options": [
   "P25",
   "O25",
   "O30",
   "N20"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Letters advance by 3 and numbers increase by 5; next term is O25."
 },
 {
  "question": "Find the next term in the letter series: A, C, E, G, I, ?",
  "options": [
   "L",
   "J",
   "K",
   "M"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Letters advance by 2 positions each time; after I comes K."
 },
 {
  "question": "Find the next term in the letter series: C, E, H, L, Q, ?",
  "options": [
   "X",
   "W",
   "V",
   "Y"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Letter shifts increase: +2, +3, +4, +5; next shift +6 gives W."
 },
 {
  "question": "Find the next term in the letter series: A, C, F, J, O, ?",
  "options": [
   "U",
   "V",
   "T",
   "W"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Letter shifts increase: +2, +3, +4, +5; next shift +6 gives U."
 },
 {
  "question": "Find the next term in the series: 69, 130, 221, 348, ?",
  "options": [
   "529",
   "505",
   "517",
   "542"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Terms are n³ + 5 for n = 4 to 7; next is 8³ + 5 = 517."
 },
 {
  "question": "Find the next term in the series: 5, 15, 35, 75, 155, ?",
  "options": [
   "321",
   "315",
   "311",
   "325"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Each term is ×2 + 5 the previous; 155 × 2 + 5 = 315."
 },
 {
  "question": "Find the next term in the series: 7, 12, 17, 22, 27, ?",
  "options": [
   "37",
   "27",
   "32",
   "34"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each term increases by 5: 27 + 5 = 32."
 },
 {
  "question": "Find the next term in the series: 1, 2, 3, 5, 8, ?",
  "options": [
   "15",
   "13",
   "10",
   "18"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each term is the sum of the previous two: 5 + 8 = 13."
 },
 {
  "question": "Find the next term in the series: C3, F6, I12, L24, ?",
  "options": [
   "O48",
   "P48",
   "O24",
   "N50"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Letters advance by 3 positions while numbers double each time; next term is O48."
 },
 {
  "question": "Find the next term in the letter series: C, G, H, L, M, ?",
  "options": [
   "R",
   "P",
   "S",
   "Q"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Letter shifts alternate +4, +1; next shift is +4, giving Q."
 },
 {
  "question": "Find the next term in the series: 2, 8, 27, 85, 260, ?",
  "options": [
   "792",
   "780",
   "801",
   "786"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Pattern is ×3+2, ×3+3, ×3+4, ...; next is 260×3+6 = 786."
 },
 {
  "question": "Find the next term in the series: 23, 29, 31, 37, 41, ?",
  "options": [
   "45",
   "47",
   "43",
   "41"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "These are consecutive prime numbers; the prime after 41 is 43."
 },
 {
  "question": "Find the next term in the series: 12, 18, 24, 30, 36, ?",
  "options": [
   "42",
   "48",
   "36",
   "44"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each term increases by 6: 36 + 6 = 42."
 },
 {
  "question": "Find the next term in the series: 2, 4, 10, 28, 82, ?",
  "options": [
   "253",
   "244",
   "238",
   "254"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Each term is ×3 - 2 the previous; 82 × 3 - 2 = 244."
 },
 {
  "question": "Find the missing term in the series: 14, 23, 32, ?, 50, 59",
  "options": [
   "50",
   "32",
   "41",
   "44"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Common difference is 9; missing term is 32 + 9 = 41."
 },
 {
  "question": "Find the next term in the series: A2, D4, G8, J16, ?",
  "options": [
   "N32",
   "M16",
   "L34",
   "M32"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Letters advance by 3 positions while numbers double each time; next term is M32."
 },
 {
  "question": "Find the next term in the letter series: BY, DW, FU, ?",
  "options": [
   "IS",
   "HT",
   "HS",
   "GU"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "First letter advances by 2 and second letter moves back by 2 (reverse-alphabet pairs); next pair is HS."
 },
 {
  "question": "Find the next term in the series: 30, 32, 38, 42, 44, ?",
  "options": [
   "48",
   "50",
   "52",
   "46"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Each term is 1 more than a consecutive prime (29+1, 31+1, ...); next is 47+1 = 48."
 },
 {
  "question": "Find the next term in the series: 3, 6, 12, 21, 36, ?",
  "options": [
   "60",
   "65",
   "56",
   "69"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Each term is sum of previous two plus 3; next is 21+36+3=60."
 },
 {
  "question": "Find the next term in the series: 3, 10, 7, 16, 11, ?",
  "options": [
   "22",
   "28",
   "16",
   "26"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Two interleaved series: 3,7,11 (+4) and 10,16,? (+6); next is 22."
 },
 {
  "question": "Find the next term in the series: 2, 15, 9, 19, 16, ?",
  "options": [
   "27",
   "19",
   "23",
   "16"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Two interleaved series: 2,9,16 (+7) and 15,19,? (+4); next is 23."
 },
 {
  "question": "Find the next term in the series: 34, 47, 62, 79, 98, ?",
  "options": [
   "125",
   "113",
   "131",
   "119"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Terms are n² - 2 for n = 6 to 10; next is 11² - 2 = 119."
 },
 {
  "question": "Find the next term in the series: 4, 10, 24, 70, 144, ?",
  "options": [
   "440",
   "422",
   "430",
   "450"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Operations alternate ×3-2 and ×2+4; next is ×3-2, so 144×3-2 = 430."
 },
 {
  "question": "Find the next term in the series: 1, 2, 10, 37, 101, ?",
  "options": [
   "236",
   "216",
   "226",
   "251"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Differences are consecutive cubes starting from 1^3; next difference is 5^3=125, so 101+125=226."
 },
 {
  "question": "Find the next term in the series: 3, 9, 21, 45, 93, ?",
  "options": [
   "195",
   "185",
   "189",
   "199"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Each term is ×2 + 3 the previous; 93 × 2 + 3 = 189."
 },
 {
  "question": "Find the next term in the series: 2, 6, 15, 31, 56, ?",
  "options": [
   "92",
   "102",
   "82",
   "117"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Differences are consecutive squares starting from 2^2; next difference is 6^2=36, so 56+36=92."
 },
 {
  "question": "Find the next term in the series: 5, 9, 29, 57, 173, ?",
  "options": [
   "355",
   "337",
   "345",
   "365"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Operations alternate ×2-1 and ×3+2; next is ×2-1, so 173×2-1 = 345."
 },
 {
  "question": "Find the next term in the series: 10, 12, 18, 28, 42, ?",
  "options": [
   "64",
   "60",
   "56",
   "68"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Differences increase by 4 each time; next difference is 18, so 42 + 18 = 60."
 },
 {
  "question": "Find the next term in the series: 3, 5, 8, 13, 21, ?",
  "options": [
   "34",
   "36",
   "31",
   "39"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each term is the sum of the previous two: 13 + 21 = 34."
 },
 {
  "question": "Find the next term in the series: 3, 8, 19, 42, 89, ?",
  "options": [
   "190",
   "178",
   "199",
   "184"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Pattern is ×2+2, ×2+3, ×2+4, ...; next is 89×2+6 = 184."
 },
 {
  "question": "Find the next term in the series: 14, 18, 20, 24, 30, ?",
  "options": [
   "32",
   "34",
   "36",
   "30"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Each term is 1 more than a consecutive prime (13+1, 17+1, ...); next is 31+1 = 32."
 },
 {
  "question": "Find the next term in the letter series: A, E, I, O, ?",
  "options": [
   "Y",
   "U",
   "V",
   "T"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "These are the vowels in order A, E, I, O; the next vowel is U."
 },
 {
  "question": "Find the next term in the series: 11, 13, 17, 19, 23, ?",
  "options": [
   "31",
   "33",
   "27",
   "29"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "These are consecutive prime numbers; the prime after 23 is 29."
 },
 {
  "question": "Find the next term in the series: 7, 12, 19, 28, 39, ?",
  "options": [
   "52",
   "54",
   "50",
   "56"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Differences increase by 2 each time; next difference is 13, so 39 + 13 = 52."
 },
 {
  "question": "Find the next term in the series: E2, G8, I14, K20, ?",
  "options": [
   "M26",
   "N26",
   "M28",
   "L24"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Letters move +2 positions and numbers change by +6 each step; next term is M26."
 },
 {
  "question": "Find the next term in the series: 5, 9, 16, 26, 39, ?",
  "options": [
   "58",
   "55",
   "52",
   "61"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Differences increase by 3 each time; next difference is 16, so 39 + 16 = 55."
 },
 {
  "question": "Find the next term in the letter series: A, C, F, H, K, ?",
  "options": [
   "N",
   "M",
   "L",
   "O"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Letter shifts alternate +2, +3; next shift is +2, giving M."
 },
 {
  "question": "Find the next term in the series: 10, 29, 66, 127, ?",
  "options": [
   "230",
   "206",
   "218",
   "243"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Terms are n³ + 2 for n = 2 to 5; next is 6³ + 2 = 218."
 },
 {
  "question": "Find the next term in the series: 6, 24, 60, 120, 210, ?",
  "options": [
   "344",
   "328",
   "352",
   "336"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Terms follow n³-n for n=2 to 6; next n=7 gives 336."
 },
 {
  "question": "Find the next term in the series: 5, 14, 23, 32, 41, ?",
  "options": [
   "59",
   "41",
   "50",
   "52"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each term increases by 9: 41 + 9 = 50."
 },
 {
  "question": "Find the next term in the series: 81, 100, 121, 144, 169, ?",
  "options": [
   "201",
   "196",
   "191",
   "206"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "These are squares of 9, 10, 11, 12, 13; next is 14² = 196."
 },
 {
  "question": "Find the next term in the series: 2, 5, 11, 23, 47, ?",
  "options": [
   "101",
   "91",
   "105",
   "95"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Each term is ×2 + 1 the previous; 47 × 2 + 1 = 95."
 },
 {
  "question": "Find the next term in the series: A10, E8, I6, M4, ?",
  "options": [
   "R2",
   "Q4",
   "P0",
   "Q2"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Letters move +4 positions and numbers change by -2 each step; next term is Q2."
 },
 {
  "question": "Find the wrong term in the series: 2, 6, 12, 26, 30, 42",
  "options": [
   "6",
   "12",
   "42",
   "26"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Correct pattern is n(n+1) for n=1 to 6: 2,6,12,20,30,42; 26 breaks it (should be 20)."
 },
 {
  "question": "Find the next term in the series: 36, 49, 64, 81, 100, ?",
  "options": [
   "126",
   "121",
   "116",
   "131"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "These are squares of 6, 7, 8, 9, 10; next is 11² = 121."
 },
 {
  "question": "Find the next term in the series: 4, 7, 13, 25, 49, ?",
  "options": [
   "103",
   "93",
   "107",
   "97"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Each term is ×2 - 1 the previous; 49 × 2 - 1 = 97."
 },
 {
  "question": "Find the next term in the series: 8, 30, 11, 35, 14, ?",
  "options": [
   "40",
   "45",
   "35",
   "44"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Two interleaved series: 8,11,14 (+3) and 30,35,? (+5); next is 40."
 },
 {
  "question": "Find the next term in the series: 4, 9, 16, 25, 36, ?",
  "options": [
   "54",
   "44",
   "49",
   "59"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "These are squares of 2, 3, 4, 5, 6; next is 7² = 49."
 },
 {
  "question": "Find the next term in the series: 5, 10, 20, 40, 80, ?",
  "options": [
   "180",
   "150",
   "160",
   "137"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each term is multiplied by 2: 80 × 2 = 160."
 },
 {
  "question": "Find the next term in the letter series: E, G, I, K, M, ?",
  "options": [
   "O",
   "P",
   "N",
   "Q"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Letters advance by 2 positions each time; after M comes O."
 },
 {
  "question": "Find the next term in the series: 10, 12, 18, 20, 26, ?",
  "options": [
   "28",
   "30",
   "26",
   "33"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Increments alternate +2, +6; next increment is +2, so 26 + 2 = 28."
 },
 {
  "question": "Find the next term in the series: 20, 30, 42, 56, 72, ?",
  "options": [
   "98",
   "90",
   "82",
   "106"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Terms follow n²+n for n=4 to 8; next n=9 gives 90."
 },
 {
  "question": "Find the next term in the series: 4, 11, 26, 57, 120, ?",
  "options": [
   "254",
   "247",
   "240",
   "262"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Pattern is ×2+3, ×2+4, ×2+5, ...; next is 120×2+7 = 247."
 },
 {
  "question": "Find the next term in the series: 10, 14, 23, 39, 64, ?",
  "options": [
   "110",
   "100",
   "90",
   "125"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Differences are consecutive squares starting from 2^2; next difference is 6^2=36, so 64+36=100."
 },
 {
  "question": "Find the next term in the series: 2, 7, 19, 58, 121, ?",
  "options": [
   "364",
   "374",
   "356",
   "384"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Operations alternate ×3+1 and ×2+5; next is ×3+1, so 121×3+1 = 364."
 },
 {
  "question": "Find the wrong term in the series: 3, 9, 27, 81, 273, 729",
  "options": [
   "273",
   "9",
   "27",
   "729"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Correct pattern is powers of 3: 3,9,27,81,243,729; 273 breaks it (should be 243)."
 },
 {
  "question": "Find the next term in the series: 125, 216, 343, 512, ?",
  "options": [
   "739",
   "719",
   "729",
   "759"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "These are cubes of 5 to 8; next is 9³ = 729."
 },
 {
  "question": "Find the next term in the series: 8, 15, 24, 35, 48, ?",
  "options": [
   "71",
   "55",
   "63",
   "79"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Terms follow n²+2n for n=2 to 6; next n=7 gives 63."
 },
 {
  "question": "Find the next term in the series: 5, 6, 10, 19, 35, ?",
  "options": [
   "60",
   "70",
   "50",
   "85"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Differences are consecutive squares starting from 1^2; next difference is 5^2=25, so 35+25=60."
 },
 {
  "question": "Find the missing term in the series: 6, 13, 20, ?, 34, 41",
  "options": [
   "34",
   "20",
   "27",
   "30"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Common difference is 7; missing term is 20 + 7 = 27."
 },
 {
  "question": "Find the next term in the series: 3, 9, 25, 53, 157, ?",
  "options": [
   "327",
   "309",
   "317",
   "337"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Operations alternate ×2+3 and ×3-2; next is ×2+3, so 157×2+3 = 317."
 },
 {
  "question": "Find the next term in the series: 3, 7, 11, 15, 19, ?",
  "options": [
   "27",
   "23",
   "19",
   "25"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each term increases by 4: 19 + 4 = 23."
 },
 {
  "question": "Find the next term in the letter series: B, E, H, K, N, ?",
  "options": [
   "R",
   "Q",
   "P",
   "S"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Letters advance by 3 positions each time; after N comes Q."
 },
 {
  "question": "Find the next term in the series: 3, 12, 28, 53, 89, ?",
  "options": [
   "148",
   "128",
   "163",
   "138"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Differences are consecutive squares starting from 3^2; next difference is 7^2=49, so 89+49=138."
 },
 {
  "question": "Find the next term in the series: B3, E7, H11, K15, ?",
  "options": [
   "O19",
   "N21",
   "N19",
   "M17"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Letters move +3 positions and numbers change by +4 each step; next term is N19."
 },
 {
  "question": "Find the next term in the series: 8, 27, 64, 125, ?",
  "options": [
   "226",
   "206",
   "246",
   "216"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "These are cubes of 2 to 5; next is 6³ = 216."
 },
 {
  "question": "Find the next term in the series: 52, 67, 84, 103, 124, ?",
  "options": [
   "153",
   "141",
   "147",
   "159"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Terms are n² + 3 for n = 7 to 11; next is 12² + 3 = 147."
 },
 {
  "question": "Find the next term in the series: 1, 5, 17, 53, 161, ?",
  "options": [
   "494",
   "485",
   "479",
   "495"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Each term is ×3 + 2 the previous; 161 × 3 + 2 = 485."
 },
 {
  "question": "Find the next term in the series: 6, 13, 22, 33, 46, ?",
  "options": [
   "69",
   "53",
   "77",
   "61"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Terms follow n²-3 for n=3 to 7; next n=8 gives 61."
 },
 {
  "question": "Find the next term in the series: 2, 5, 10, 17, 26, ?",
  "options": [
   "39",
   "35",
   "41",
   "37"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Differences increase by 2 each time; next difference is 11, so 26 + 11 = 37."
 },
 {
  "question": "Find the next term in the series: 10, 17, 26, 37, 50, ?",
  "options": [
   "71",
   "65",
   "59",
   "77"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Terms are n² + 1 for n = 3 to 7; next is 8² + 1 = 65."
 },
 {
  "question": "Find the next term in the letter series: F, H, M, O, T, ?",
  "options": [
   "W",
   "U",
   "X",
   "V"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Letter shifts alternate +2, +5; next shift is +2, giving V."
 },
 {
  "question": "Find the next term in the series: 2, 6, 18, 54, 162, ?",
  "options": [
   "516",
   "486",
   "471",
   "506"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each term is multiplied by 3: 162 × 3 = 486."
 },
 {
  "question": "Find the next term in the series: A2, C5, E8, G11, ?",
  "options": [
   "J14",
   "I17",
   "H11",
   "I14"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Letters advance by 2 and numbers increase by 3; next term is I14."
 },
 {
  "question": "Find the next term in the series: 1, 4, 7, 13, 22, ?",
  "options": [
   "41",
   "33",
   "46",
   "37"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Each term is sum of previous two plus 2; next is 13+22+2=37."
 },
 {
  "question": "Find the next term in the series: 2, 3, 6, 10, 17, ?",
  "options": [
   "28",
   "31",
   "24",
   "37"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Each term is sum of previous two plus 1; next is 10+17+1=28."
 },
 {
  "question": "Find the next term in the series: 3, 12, 48, 192, 768, ?",
  "options": [
   "3072",
   "3112",
   "3052",
   "3092"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each term is multiplied by 4: 768 × 4 = 3072."
 },
 {
  "question": "Find the next term in the series: 27, 38, 51, 66, 83, ?",
  "options": [
   "108",
   "102",
   "96",
   "114"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Terms are n² + 2 for n = 5 to 9; next is 10² + 2 = 102."
 }
],
 "coding": [
 {
  "question": "In a certain code, MOON is written as NPPO. How is PLANET written in that code?",
  "options": [
   "RNCPGV",
   "PLANET",
   "QMBOFU",
   "OKZMDS"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each letter moves 1 step(s) forward in the alphabet: P->Q, L->M, A->B, N->O, E->F, T->U. So PLANET becomes QMBOFU."
 },
 {
  "question": "In a certain code, KING is written as MKPI. How is SHARK written in that code?",
  "options": [
   "VKDUN",
   "UJCTM",
   "TIBSL",
   "QFYPI"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each letter moves 2 step(s) forward in the alphabet: S->U, H->J, A->C, R->T, K->M. So SHARK becomes UJCTM."
 },
 {
  "question": "In a certain code, EARTH is written as HDUWK. How is PLANE written in that code?",
  "options": [
   "TPERI",
   "RNCPG",
   "MIXKB",
   "SODQH"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Each letter moves 3 step(s) forward in the alphabet: P->S, L->O, A->D, N->Q, E->H. So PLANE becomes SODQH."
 },
 {
  "question": "In a certain code, GOLDEN is written as FNKCDM. How is ENGLISH written in that code?",
  "options": [
   "ENGLISH",
   "DMFKHRG",
   "CLEJGQF",
   "FOHMJTI"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each letter moves 1 step(s) backward in the alphabet: E->D, N->M, G->F, L->K, I->H, S->R, H->G. So ENGLISH becomes DMFKHRG."
 },
 {
  "question": "In a certain code, CASTLE is written as AYQRJC. How is COPPER written in that code?",
  "options": [
   "BNOODQ",
   "AMNNCP",
   "ZLMMBO",
   "EQRRGT"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each letter moves 2 step(s) backward in the alphabet: C->A, O->M, P->N, P->N, E->C, R->P. So COPPER becomes AMNNCP."
 },
 {
  "question": "In a certain code, SUMMER is written as TVNNFS. How is LION written in that code?",
  "options": [
   "NKQP",
   "LION",
   "MJPO",
   "KHNM"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each letter moves 1 step(s) forward in the alphabet: L->M, I->J, O->P, N->O. So LION becomes MJPO."
 },
 {
  "question": "In a certain code, SHARK is written as UJCTM. How is MARKET written in that code?",
  "options": [
   "PDUNHW",
   "OCTMGV",
   "NBSLFU",
   "KYPICR"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each letter moves 2 step(s) forward in the alphabet: M->O, A->C, R->T, K->M, E->G, T->V. So MARKET becomes OCTMGV."
 },
 {
  "question": "In a certain code, PAPER is written as MXMBO. How is JUNGLE written in that code?",
  "options": [
   "HSLEJC",
   "FQJCHA",
   "GRKDIB",
   "MXQJOH"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each letter moves 3 step(s) backward in the alphabet: J->G, U->R, N->K, G->D, L->I, E->B. So JUNGLE becomes GRKDIB."
 },
 {
  "question": "In a certain code, SHIP is written as VKLS. How is RAIN written in that code?",
  "options": [
   "VEMR",
   "TCKP",
   "OXFK",
   "UDLQ"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Each letter moves 3 step(s) forward in the alphabet: R->U, A->D, I->L, N->Q. So RAIN becomes UDLQ."
 },
 {
  "question": "In a certain code, ISLAND is written as HRKZMC. How is CITY written in that code?",
  "options": [
   "CITY",
   "AGRW",
   "BHSX",
   "DJUZ"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Each letter moves 1 step(s) backward in the alphabet: C->B, I->H, T->S, Y->X. So CITY becomes BHSX."
 },
 {
  "question": "In a certain code, MARKET is written as TEKRAM. How is CHAIR written in that code?",
  "options": [
   "SJBID",
   "RIAHC",
   "CHAIR",
   "RCHAI"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "The letters are written in reverse order: CHAIR reversed is RIAHC."
 },
 {
  "question": "In a certain code, WINDOW is written as WODNIW. How is HISTORY written in that code?",
  "options": [
   "ZSPUTJI",
   "HISTORY",
   "YROTSIH",
   "YHISTOR"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The letters are written in reverse order: HISTORY reversed is YROTSIH."
 },
 {
  "question": "In a certain code, DESERT is written as TRESED. How is COPPER written in that code?",
  "options": [
   "SFQQPD",
   "COPPER",
   "RCOPPE",
   "REPPOC"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The letters are written in reverse order: COPPER reversed is REPPOC."
 },
 {
  "question": "In a certain code, TURTLE is written as ELTRUT. How is GARDEN written in that code?",
  "options": [
   "NEDRAG",
   "OFESBH",
   "GARDEN",
   "NGARDE"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The letters are written in reverse order: GARDEN reversed is NEDRAG."
 },
 {
  "question": "In a certain code, PENCIL is written as LICNEP. How is PUZZLE written in that code?",
  "options": [
   "ELZZUP",
   "FMAAVQ",
   "PUZZLE",
   "EPUZZL"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The letters are written in reverse order: PUZZLE reversed is ELZZUP."
 },
 {
  "question": "In a certain code, EARTH is written as VZIGS. How is WHALE written in that code?",
  "options": [
   "ETAPW",
   "DSZOV",
   "VOZSD",
   "WHALE"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each letter is replaced by its opposite letter (A<->Z, B<->Y, ...): W->D, H->S, A->Z, L->O, E->V. So WHALE becomes DSZOV."
 },
 {
  "question": "In a certain code, GOLDEN is written as TLOWVM. How is SHIP written in that code?",
  "options": [
   "HSRK",
   "ITSL",
   "KRSH",
   "SHIP"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each letter is replaced by its opposite letter (A<->Z, B<->Y, ...): S->H, H->S, I->R, P->K. So SHIP becomes HSRK."
 },
 {
  "question": "In a certain code, CASTLE is written as XZHGOV. How is CRICKET written in that code?",
  "options": [
   "XIRXPVG",
   "YJSYQWH",
   "GVPXRIX",
   "CRICKET"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each letter is replaced by its opposite letter (A<->Z, B<->Y, ...): C->X, R->I, I->R, C->X, K->P, E->V, T->G. So CRICKET becomes XIRXPVG."
 },
 {
  "question": "In a certain code, SUMMER is written as HFNNVI. How is IRON written in that code?",
  "options": [
   "RILM",
   "SJMN",
   "MLIR",
   "IRON"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each letter is replaced by its opposite letter (A<->Z, B<->Y, ...): I->R, R->I, O->L, N->M. So IRON becomes RILM."
 },
 {
  "question": "In a certain code, SHARK is written as HSZIP. How is KING written in that code?",
  "options": [
   "QSNU",
   "PRMT",
   "TMRP",
   "KING"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Each letter is replaced by its opposite letter (A<->Z, B<->Y, ...): K->P, I->R, N->M, G->T. So KING becomes PRMT."
 },
 {
  "question": "If A = 1, B = 2, C = 3, ..., Z = 26, how is PAPER coded?",
  "options": [
   "17-2-17-6-19",
   "18-5-16-1-16",
   "16-1-16-5-18",
   "18-3-18-7-20"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Replace each letter by its position in the alphabet: P = 16, A = 1, P = 16, E = 5, R = 18. So PAPER is 16-1-16-5-18."
 },
 {
  "question": "If A = 1, B = 2, C = 3, ..., Z = 26, how is FOREST coded?",
  "options": [
   "7-16-19-6-20-21",
   "6-15-18-5-19-20",
   "20-19-5-18-15-6",
   "8-17-20-7-21-22"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Replace each letter by its position in the alphabet: F = 6, O = 15, R = 18, E = 5, S = 19, T = 20. So FOREST is 6-15-18-5-19-20."
 },
 {
  "question": "If A = 1, B = 2, C = 3, ..., Z = 26, how is LEMON coded?",
  "options": [
   "12-5-13-15-14",
   "13-6-14-16-15",
   "14-15-13-5-12",
   "14-7-15-17-16"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Replace each letter by its position in the alphabet: L = 12, E = 5, M = 13, O = 15, N = 14. So LEMON is 12-5-13-15-14."
 },
 {
  "question": "If A = 1, B = 2, C = 3, ..., Z = 26, how is MOON coded?",
  "options": [
   "13-15-15-14",
   "14-16-16-15",
   "14-15-15-13",
   "15-17-17-16"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Replace each letter by its position in the alphabet: M = 13, O = 15, O = 15, N = 14. So MOON is 13-15-15-14."
 },
 {
  "question": "If A = 1, B = 2, C = 3, ..., Z = 26, how is WATER coded?",
  "options": [
   "23-1-20-5-18",
   "24-2-21-6-19",
   "18-5-20-1-23",
   "25-3-22-7-20"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Replace each letter by its position in the alphabet: W = 23, A = 1, T = 20, E = 5, R = 18. So WATER is 23-1-20-5-18."
 },
 {
  "question": "In a certain code, vowels are coded as 1 and consonants as 2. BIRD is written as 2122. How is WINTER written?",
  "options": [
   "112212",
   "212212",
   "121121",
   "212211"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Mark each letter 1 if it is a vowel and 2 if it is a consonant: W=2, I=1, N=2, T=2, E=1, R=2. So WINTER is 212212."
 },
 {
  "question": "In a certain code, vowels are coded as 1 and consonants as 2. HORSE is written as 21221. How is FIRE written?",
  "options": [
   "1121",
   "1212",
   "2122",
   "2121"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Mark each letter 1 if it is a vowel and 2 if it is a consonant: F=2, I=1, R=2, E=1. So FIRE is 2121."
 },
 {
  "question": "In a certain code, vowels are coded as 1 and consonants as 2. MARKET is written as 212212. How is TEMPLE written?",
  "options": [
   "112221",
   "121112",
   "212221",
   "122212"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Mark each letter 1 if it is a vowel and 2 if it is a consonant: T=2, E=1, M=2, P=2, L=2, E=1. So TEMPLE is 212221."
 },
 {
  "question": "In a certain code, vowels are coded as 1 and consonants as 2. WINDOW is written as 212212. How is BANANA written?",
  "options": [
   "112121",
   "121212",
   "212122",
   "212121"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Mark each letter 1 if it is a vowel and 2 if it is a consonant: B=2, A=1, N=2, A=1, N=2, A=1. So BANANA is 212121."
 },
 {
  "question": "In a certain code, vowels are coded as 1 and consonants as 2. DESERT is written as 212122. How is STAR written?",
  "options": [
   "1212",
   "2212",
   "1121",
   "2122"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Mark each letter 1 if it is a vowel and 2 if it is a consonant: S=2, T=2, A=1, R=2. So STAR is 2212."
 },
 {
  "question": "In a certain code, KING is written as MHPF. How is SPRING written in that code?",
  "options": [
   "UOTHPF",
   "URTKPI",
   "RRQKMI",
   "VPUIQG"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 2 step(s) forward and letters at even positions move 1 step(s) backward: S->U, P->O, R->T, I->H, N->P, G->F. So SPRING becomes UOTHPF."
 },
 {
  "question": "In a certain code, EARTH is written as DCQVG. How is PAPER written in that code?",
  "options": [
   "OZODQ",
   "RZRDT",
   "PDPHR",
   "OCOGQ"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 1 step(s) backward and letters at even positions move 2 step(s) forward: P->O, A->C, P->O, E->G, R->Q. So PAPER becomes OCOGQ."
 },
 {
  "question": "In a certain code, GOLDEN is written as JMOBHL. How is FOREST written in that code?",
  "options": [
   "IRUHVW",
   "DRPHQW",
   "JNVDWS",
   "IMUCVR"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 3 step(s) forward and letters at even positions move 2 step(s) backward: F->I, O->M, R->U, E->C, S->V, T->R. So FOREST becomes IMUCVR."
 },
 {
  "question": "In a certain code, CASTLE is written as ADQWJH. How is LEMON written in that code?",
  "options": [
   "JCKML",
   "OCPMQ",
   "KILSM",
   "JHKRL"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 2 step(s) backward and letters at even positions move 3 step(s) forward: L->J, E->H, M->K, O->R, N->L. So LEMON becomes JHKRL."
 },
 {
  "question": "In a certain code, SUMMER is written as TSNKFP. How is TREE written in that code?",
  "options": [
   "USFF",
   "RSCF",
   "UPFC",
   "VQGD"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 1 step(s) forward and letters at even positions move 2 step(s) backward: T->U, R->P, E->F, E->C. So TREE becomes UPFC."
 },
 {
  "question": "In a certain code, SHARK is written as PIXSH. How is HOUSE written in that code?",
  "options": [
   "EPRTB",
   "ELRPB",
   "ILVPF",
   "FQSUC"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 3 step(s) backward and letters at even positions move 1 step(s) forward: H->E, O->P, U->R, S->T, E->B. So HOUSE becomes EPRTB."
 },
 {
  "question": "In a certain code, PAPER is written as RBRFT. How is PLANET written in that code?",
  "options": [
   "RNCPGV",
   "QNBPFV",
   "RMCOGU",
   "SNDPHV"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 2 step(s) forward and letters at even positions move 1 step(s) forward: P->R, L->M, A->C, N->O, E->G, T->U. So PLANET becomes RMCOGU."
 },
 {
  "question": "In a certain code, SHIP is written as RFHN. How is SHARK written in that code?",
  "options": [
   "RFZPJ",
   "RGZQJ",
   "QGYQI",
   "SGAQK"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 1 step(s) backward and letters at even positions move 2 step(s) backward: S->R, H->F, A->Z, R->P, K->J. So SHARK becomes RFZPJ."
 },
 {
  "question": "In a certain code, ISLAND is written as LTOBQE. How is PLANE written in that code?",
  "options": [
   "SODQH",
   "SMDOH",
   "QOBQF",
   "TNEPI"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 3 step(s) forward and letters at even positions move 1 step(s) forward: P->S, L->M, A->D, N->O, E->H. So PLANE becomes SMDOH."
 },
 {
  "question": "In a certain code, TENNIS is written as RDLMGR. How is ENGLISH written in that code?",
  "options": [
   "CMEKGRF",
   "CLEJGQF",
   "DLFJHQG",
   "DNFLHSG"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Letters at odd positions move 2 step(s) backward and letters at even positions move 1 step(s) backward: E->C, N->M, G->E, L->K, I->G, S->R, H->F. So ENGLISH becomes CMEKGRF."
 },
 {
  "question": "In a certain code, BRIDGE is written as FHEJSC. How is FOREST written in that code?",
  "options": [
   "UTFSPG",
   "GPSFTU",
   "TSEROF",
   "SRDQNE"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "First reverse the word (FOREST -> TSEROF), then move each letter 1 step(s) forward: T->U, S->T, E->F, R->S, O->P, F->G. So FOREST becomes UTFSPG."
 },
 {
  "question": "In a certain code, WINTER is written as QDSMHV. How is LEMON written in that code?",
  "options": [
   "KDLNM",
   "NOMEL",
   "OPNFM",
   "MNLDK"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "First reverse the word (LEMON -> NOMEL), then move each letter 1 step(s) backward: N->M, O->N, M->L, E->D, L->K. So LEMON becomes MNLDK."
 },
 {
  "question": "In a certain code, EAGLE is written as GNICG. How is WATER written in that code?",
  "options": [
   "YCVGT",
   "RETAW",
   "PCRYU",
   "TGVCY"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "First reverse the word (WATER -> RETAW), then move each letter 2 step(s) forward: R->T, E->G, T->V, A->C, W->Y. So WATER becomes TGVCY."
 },
 {
  "question": "In a certain code, CHAIR is written as PGYFA. How is WINDOW written in that code?",
  "options": [
   "UMBLGU",
   "UGLBMU",
   "WODNIW",
   "YQFPKY"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "First reverse the word (WINDOW -> WODNIW), then move each letter 2 step(s) backward: W->U, O->M, D->B, N->L, I->G, W->U. So WINDOW becomes UMBLGU."
 },
 {
  "question": "In a certain code, PALACE is written as HFDODS. How is RABBIT written in that code?",
  "options": [
   "UDEELW",
   "TIBBAR",
   "WLEEDU",
   "QFYYXO"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "First reverse the word (RABBIT -> TIBBAR), then move each letter 3 step(s) forward: T->W, I->L, B->E, B->E, A->D, R->U. So RABBIT becomes WLEEDU."
 },
 {
  "question": "In a certain code, CASTLE is written as 60 and MONKEY is written as 83. How is ROAD written in that code?",
  "options": [
   "39",
   "37",
   "38",
   "40"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The code is the sum of the alphabet positions (A=1, ..., Z=26): R(18) + O(15) + A(1) + D(4) = 38. So ROAD is 38."
 },
 {
  "question": "In a certain code, SUMMER is written as 89 and PLANE is written as 48. How is TENNIS written in that code?",
  "options": [
   "82",
   "81",
   "80",
   "83"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The code is the sum of the alphabet positions (A=1, ..., Z=26): T(20) + E(5) + N(14) + N(14) + I(9) + S(19) = 81. So TENNIS is 81."
 },
 {
  "question": "In a certain code, SHARK is written as 57 and ORANGE is written as 60. How is STEEL written in that code?",
  "options": [
   "61",
   "62",
   "60",
   "63"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The code is the sum of the alphabet positions (A=1, ..., Z=26): S(19) + T(20) + E(5) + E(5) + L(12) = 61. So STEEL is 61."
 },
 {
  "question": "In a certain code, PAPER is written as 56 and STAR is written as 58. How is QUEEN written in that code?",
  "options": [
   "63",
   "61",
   "64",
   "62"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The code is the sum of the alphabet positions (A=1, ..., Z=26): Q(17) + U(21) + E(5) + E(5) + N(14) = 62. So QUEEN is 62."
 },
 {
  "question": "In a certain code, SHIP is written as 52 and GARDEN is written as 49. How is GOLDEN written in that code?",
  "options": [
   "58",
   "56",
   "57",
   "59"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The code is the sum of the alphabet positions (A=1, ..., Z=26): G(7) + O(15) + L(12) + D(4) + E(5) + N(14) = 57. So GOLDEN is 57."
 },
 {
  "question": "A word is coded as the square of the number of letters plus the number of vowels. For example, WATER is coded as 27. What is the code for SHARK?",
  "options": [
   "27",
   "25",
   "28",
   "26"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "SHARK has 5 letters, 1 vowel(s) and 4 consonant(s). Code = 5^2 + 1 = 26."
 },
 {
  "question": "A word is coded as the number of letters multiplied by 5, minus the number of consonants. For example, SILVER is coded as 26. What is the code for PLANE?",
  "options": [
   "23",
   "21",
   "22",
   "24"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "PLANE has 5 letters, 2 vowel(s) and 3 consonant(s). Code = 5 x 5 - 3 = 22."
 },
 {
  "question": "A word is coded as the number of letters plus 2, all multiplied by 3. For example, BRIDGE is coded as 24. What is the code for ENGLISH?",
  "options": [
   "28",
   "26",
   "27",
   "29"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "ENGLISH has 7 letters, 2 vowel(s) and 5 consonant(s). Code = (7 + 2) x 3 = 27."
 },
 {
  "question": "A word is coded as the square of the number of consonants plus the number of letters. For example, WINTER is coded as 22. What is the code for COPPER?",
  "options": [
   "23",
   "21",
   "24",
   "22"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "COPPER has 6 letters, 2 vowel(s) and 4 consonant(s). Code = 4^2 + 6 = 22."
 },
 {
  "question": "A word is coded as the number of vowels multiplied by 10, plus the number of consonants. For example, EAGLE is coded as 32. What is the code for APPLE?",
  "options": [
   "23",
   "24",
   "22",
   "25"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "APPLE has 5 letters, 2 vowel(s) and 3 consonant(s). Code = 2 x 10 + 3 = 23."
 },
 {
  "question": "In a certain code, A = @, B = #, C = $, D = %, E = &, G = +, N = ~, O = !, R = ). How is ORANGE written in that code?",
  "options": [
   ")!@~+&",
   "#)@~+&",
   "!)@~+&",
   "&+~@)!"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Replace each letter by its given symbol: O = !, R = ), A = @, N = ~, G = +, E = &. So ORANGE is !)@~+&."
 },
 {
  "question": "In a certain code, A = @, E = &, F = *, G = +, H = =, M = ^, N = ~, O = !. How is MANGO written in that code?",
  "options": [
   "@^~+!",
   "&@~+!",
   "^@~+!",
   "!+~@^"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Replace each letter by its given symbol: M = ^, A = @, N = ~, G = +, O = !. So MANGO is ^@~+!."
 },
 {
  "question": "In a certain code, A = @, C = $, E = &, J = /, K = <, L = >, N = ~, O = !. How is OCEAN written in that code?",
  "options": [
   "!$&@~",
   "$!&@~",
   "/$&@~",
   "~@&$!"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Replace each letter by its given symbol: O = !, C = $, E = &, A = @, N = ~. So OCEAN is !$&@~."
 },
 {
  "question": "In a certain code, G = +, I = ?, L = >, M = ^, N = ~, O = !, P = |, R = ), S = [. How is SPRING written in that code?",
  "options": [
   "|[)?~+",
   ">|)?~+",
   "[|)?~+",
   "+~?)|["
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Replace each letter by its given symbol: S = [, P = |, R = ), I = ?, N = ~, G = +. So SPRING is [|)?~+."
 },
 {
  "question": "In a certain code, A = @, B = #, E = &, L = >, Q = (, R = ), S = [, T = ]. How is TABLE written in that code?",
  "options": [
   "@]#>&",
   "(@#>&",
   "]@#>&",
   "&>#@]"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Replace each letter by its given symbol: T = ], A = @, B = #, L = >, E = &. So TABLE is ]@#>&."
 },
 {
  "question": "In a certain code, 'red rose blooms' is written as 'ta mi ka' and 'red car moves' is written as 'ta su ro'. What is the code for 'red'?",
  "options": [
   "ta",
   "mi",
   "ka",
   "su"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "'red' is the only word common to both sentences, and 'ta' is the only code common to both codes. So 'red' is coded as 'ta'."
 },
 {
  "question": "In a certain code, 'big house stands' is written as 'ne pa lo' and 'big tree grows' is written as 'ne vi du'. What is the code for 'big'?",
  "options": [
   "pa",
   "ne",
   "lo",
   "vi"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "'big' is the only word common to both sentences, and 'ne' is the only code common to both codes. So 'big' is coded as 'ne'."
 },
 {
  "question": "In a certain code, 'sweet mango tastes' is written as 'ze fi ga' and 'sweet song sounds' is written as 'ze ho ju'. What is the code for 'sweet'?",
  "options": [
   "fi",
   "ga",
   "ze",
   "ho"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "'sweet' is the only word common to both sentences, and 'ze' is the only code common to both codes. So 'sweet' is coded as 'ze'."
 },
 {
  "question": "In a certain code, 'bright star shines' is written as 'ke lu mo' and 'bright lamp glows' is written as 'ke na pi'. What is the code for 'bright'?",
  "options": [
   "lu",
   "mo",
   "na",
   "ke"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "'bright' is the only word common to both sentences, and 'ke' is the only code common to both codes. So 'bright' is coded as 'ke'."
 },
 {
  "question": "In a certain code, 'happy child laughs' is written as 'ra se ti' and 'happy dog jumps' is written as 'ra va wo'. What is the code for 'happy'?",
  "options": [
   "se",
   "ti",
   "ra",
   "va"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "'happy' is the only word common to both sentences, and 'ra' is the only code common to both codes. So 'happy' is coded as 'ra'."
 },
 {
  "question": "In a certain code, AUTUMN is written as CWSWLM. How is SCIENCE written in that code?",
  "options": [
   "UEKGPEG",
   "UEHDPED",
   "GBMGKBR",
   "RBKGMBG"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Vowels move 2 step(s) forward and consonants move 1 step(s) backward: S->R, C->B, I->K, E->G, N->M, C->B, E->G. So SCIENCE becomes RBKGMBG."
 },
 {
  "question": "In a certain code, CLOUD is written as DMMSE. How is RUBY written in that code?",
  "options": [
   "PSZW",
   "PVZW",
   "ZCSS",
   "SSCZ"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Vowels move 2 step(s) backward and consonants move 1 step(s) forward: R->S, U->S, B->C, Y->Z. So RUBY becomes SSCZ."
 },
 {
  "question": "In a certain code, CHAIR is written as AFBJP. How is KING written in that code?",
  "options": [
   "LJOH",
   "LGOH",
   "ELJI",
   "IJLE"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Vowels move 1 step(s) forward and consonants move 2 step(s) backward: K->I, I->J, N->L, G->E. So KING becomes IJLE."
 },
 {
  "question": "In a certain code, CITY is written as EHVA. How is SILVER written in that code?",
  "options": [
   "RHKUDQ",
   "RKKUGQ",
   "UHNXDT",
   "TDXNHU"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Vowels move 1 step(s) backward and consonants move 2 step(s) forward: S->U, I->H, L->N, V->X, E->D, R->T. So SILVER becomes UHNXDT."
 },
 {
  "question": "In a certain code, LIBRARY is written as KLAQDQX. How is DESERT written in that code?",
  "options": [
   "CHRHQS",
   "GHVHUW",
   "GDVDUW",
   "SQHRHC"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Vowels move 3 step(s) forward and consonants move 1 step(s) backward: D->C, E->H, S->R, E->H, R->Q, T->S. So DESERT becomes CHRHQS."
 },
 {
  "question": "In a certain code, TRAIN is written as UTDMS. How is TIGER written in that code?",
  "options": [
   "UKJIW",
   "UJHFS",
   "YMJGS",
   "VLKJX"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The shift changes at every position: T moves 1 step(s) forward, I moves 2 step(s) forward, G moves 3 step(s) forward, E moves 4 step(s) forward, R moves 5 step(s) forward, giving T->U, I->K, G->J, E->I, R->W. So TIGER becomes UKJIW."
 },
 {
  "question": "In a certain code, VALLEY is written as UYIHZS. How is MOUNTAIN written in that code?",
  "options": [
   "LNTMSZHM",
   "EHOIPXGM",
   "MNSKPVCG",
   "LMRJOUBF"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The shift changes at every position: M moves 1 step(s) backward, O moves 2 step(s) backward, U moves 3 step(s) backward, N moves 4 step(s) backward, T moves 5 step(s) backward, A moves 6 step(s) backward, I moves 7 step(s) backward, N moves 8 step(s) backward, giving M->L, O->M, U->R, N->J, T->O, A->U, I->B, N->F. So MOUNTAIN becomes LMRJOUBF."
 },
 {
  "question": "In a certain code, HOCKEY is written as JRGPKF. How is AUTUMN written in that code?",
  "options": [
   "CWVWOP",
   "CXXZSU",
   "HAYYPP",
   "DYYATV"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The shift changes at every position: A moves 2 step(s) forward, U moves 3 step(s) forward, T moves 4 step(s) forward, U moves 5 step(s) forward, M moves 6 step(s) forward, N moves 7 step(s) forward, giving A->C, U->X, T->X, U->Z, M->S, N->U. So AUTUMN becomes CXXZSU."
 },
 {
  "question": "In a certain code, DIAMOND is written as ELFTXYQ. How is CLOCK written in that code?",
  "options": [
   "DMPDL",
   "DOTJT",
   "LSTFL",
   "EPUKU"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The shift changes at every position: C moves 1 step(s) forward, L moves 3 step(s) forward, O moves 5 step(s) forward, C moves 7 step(s) forward, K moves 9 step(s) forward, giving C->D, L->O, O->T, C->J, K->T. So CLOCK becomes DOTJT."
 },
 {
  "question": "In a certain code, MANGO is written as KXJBI. How is CRICKET written in that code?",
  "options": [
   "APGAICR",
   "AOEXEXL",
   "UKCXGBR",
   "BPFYFYM"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The shift changes at every position: C moves 2 step(s) backward, R moves 3 step(s) backward, I moves 4 step(s) backward, C moves 5 step(s) backward, K moves 6 step(s) backward, E moves 7 step(s) backward, T moves 8 step(s) backward, giving C->A, R->O, I->E, C->X, K->E, E->X, T->L. So CRICKET becomes AOEXEXL."
 },
 {
  "question": "In a certain code, SCHOOL is written as VEIONJ. How is MATHS written in that code?",
  "options": [
   "PDWKV",
   "PCUHR",
   "LAUJV",
   "QDVIS"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The shift changes at every position: M moves 3 step(s) forward, A moves 2 step(s) forward, T moves 1 step(s) forward, H moves 0 step(s) backward, S moves 1 step(s) backward, giving M->P, A->C, T->U, H->H, S->R. So MATHS becomes PCUHR."
 },
 {
  "question": "In a certain code, PALACE is written as VXZOZK. How is LIGHT written in that code?",
  "options": [
   "ORTSG",
   "GSTRO",
   "THGIL",
   "HTUSP"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "First reverse the word (LIGHT -> THGIL), then replace each letter by its opposite (A<->Z, B<->Y, ...): T->G, H->S, G->T, I->R, L->O. So LIGHT becomes GSTRO."
 },
 {
  "question": "In a certain code, ENGLISH is written as SHROTMV. How is CASTLE written in that code?",
  "options": [
   "XZHGOV",
   "ELTSAC",
   "WPHIAY",
   "VOGHZX"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "First reverse the word (CASTLE -> ELTSAC), then replace each letter by its opposite (A<->Z, B<->Y, ...): E->V, L->O, T->G, S->H, A->Z, C->X. So CASTLE becomes VOGHZX."
 },
 {
  "question": "In a certain code, LEMON is written as MLNVO. How is EAGLE written in that code?",
  "options": [
   "VOTZV",
   "VZTOV",
   "ELGAE",
   "WPUAW"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "First reverse the word (EAGLE -> ELGAE), then replace each letter by its opposite (A<->Z, B<->Y, ...): E->V, L->O, G->T, A->Z, E->V. So EAGLE becomes VOTZV."
 },
 {
  "question": "In a certain code, MATHS is written as HSGZN. How is TEMPLE written in that code?",
  "options": [
   "GVNKOV",
   "VOKNVG",
   "ELPMET",
   "WPLOWH"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "First reverse the word (TEMPLE -> ELPMET), then replace each letter by its opposite (A<->Z, B<->Y, ...): E->V, L->O, P->K, M->N, E->V, T->G. So TEMPLE becomes VOKNVG."
 },
 {
  "question": "In a certain code, EARTH is written as SGIZV. How is BANANA written in that code?",
  "options": [
   "ZMZMZY",
   "YZMZMZ",
   "ANANAB",
   "ANANAZ"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "First reverse the word (BANANA -> ANANAB), then replace each letter by its opposite (A<->Z, B<->Y, ...): A->Z, N->M, A->Z, N->M, A->Z, B->Y. So BANANA becomes ZMZMZY."
 },
 {
  "question": "A word is coded as the sum of the alphabet positions of its letters, multiplied by the number of letters (A = 1, B = 2, ..., Z = 26). For example, HISTORY is coded as 798. What is the code for GOLDEN?",
  "options": [
   "343",
   "342",
   "341",
   "344"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Positions in GOLDEN: G = 7, O = 15, L = 12, D = 4, E = 5, N = 14. Code = 57 x 6 = 342."
 },
 {
  "question": "A word is coded as the sum of the positions of the first and last letters, multiplied by the number of letters (A = 1, B = 2, ..., Z = 26). For example, GRAPES is coded as 156. What is the code for WINTER?",
  "options": [
   "247",
   "245",
   "248",
   "246"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Positions in WINTER: W = 23, I = 9, N = 14, T = 20, E = 5, R = 18. Code = (23 + 18) x 6 = 246."
 },
 {
  "question": "A word is coded as the sum of the positions of the consonants minus the sum of the positions of the vowels (A = 1, B = 2, ..., Z = 26). For example, STEEL is coded as 41. What is the code for PENCIL?",
  "options": [
   "31",
   "32",
   "30",
   "33"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Positions in PENCIL: P = 16, E = 5, N = 14, C = 3, I = 9, L = 12. Code = 45 - 14 = 31."
 },
 {
  "question": "A word is coded as the product of the positions of the first and last letters, plus the sum of the positions of the remaining letters (A = 1, B = 2, ..., Z = 26). For example, WATER is coded as 440. What is the code for SCIENCE?",
  "options": [
   "130",
   "129",
   "128",
   "131"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Positions in SCIENCE: S = 19, C = 3, I = 9, E = 5, N = 14, C = 3, E = 5. Code = 19 x 5 + 34 = 129."
 },
 {
  "question": "A word is coded as the sum of the squares of the positions of the first and last letters, plus the number of letters (A = 1, B = 2, ..., Z = 26). For example, SILVER is coded as 691. What is the code for EMERALD?",
  "options": [
   "48",
   "49",
   "47",
   "50"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Positions in EMERALD: E = 5, M = 13, E = 5, R = 18, A = 1, L = 12, D = 4. Code = 5^2 + 4^2 + 7 = 48."
 },
 {
  "question": "A word is coded as the square of the number of consonants plus the square of the number of vowels. For example, VILLAGE is coded as 25. What is the code for TREE?",
  "options": [
   "9",
   "7",
   "8",
   "10"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "TREE has 4 letters, 2 vowel(s) and 2 consonant(s). Code = 2^2 + 2^2 = 8."
 },
 {
  "question": "A word is coded as the number of letters plus the number of vowels, all multiplied by the number of consonants. For example, SCIENCE is coded as 40. What is the code for HOUSE?",
  "options": [
   "17",
   "15",
   "18",
   "16"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "HOUSE has 5 letters, 3 vowel(s) and 2 consonant(s). Code = (5 + 3) x 2 = 16."
 },
 {
  "question": "A word is coded as the cube of the number of vowels plus the square of the number of consonants. For example, BANANA is coded as 36. What is the code for PLANET?",
  "options": [
   "25",
   "23",
   "26",
   "24"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "PLANET has 6 letters, 2 vowel(s) and 4 consonant(s). Code = 2^3 + 4^2 = 24."
 },
 {
  "question": "A word is coded as the number of letters multiplied by the number of consonants, minus the number of vowels multiplied by 3. For example, EMERALD is coded as 19. What is the code for SHARK?",
  "options": [
   "18",
   "17",
   "16",
   "19"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "SHARK has 5 letters, 1 vowel(s) and 4 consonant(s). Code = 5 x 4 - 1 x 3 = 17."
 },
 {
  "question": "A word is coded as the square of the number of letters, minus the product of the numbers of vowels and consonants. For example, BOOK is coded as 12. What is the code for PLANE?",
  "options": [
   "20",
   "18",
   "19",
   "21"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "PLANE has 5 letters, 2 vowel(s) and 3 consonant(s). Code = 5^2 - 2 x 3 = 19."
 },
 {
  "question": "In a certain code, 'red rose blooms' is written as 'su ro ne'; 'red car moves' is written as 'su pa lo'; 'rose garden smells' is written as 'ro vi du'. What is the code for 'red'?",
  "options": [
   "ro",
   "su",
   "ne",
   "pa"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Compare the sentences containing 'red': 'red' is their only common word, and 'su' is the only code common to their codes. So 'red' is coded as 'su'."
 },
 {
  "question": "In a certain code, 'big house stands' is written as 'ze fi ga'; 'big tree grows' is written as 'ze ho ju'; 'house gate opens' is written as 'fi ke lu'. What is the code for 'house'?",
  "options": [
   "ze",
   "fi",
   "ga",
   "ho"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Compare the sentences containing 'house': 'house' is their only common word, and 'fi' is the only code common to their codes. So 'house' is coded as 'fi'."
 },
 {
  "question": "In a certain code, 'sweet mango tastes' is written as 'mo na pi'; 'sweet song sounds' is written as 'mo ra se'; 'mango shop sells' is written as 'na ti va'. What is the code for 'sweet'?",
  "options": [
   "mo",
   "na",
   "pi",
   "ra"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Compare the sentences containing 'sweet': 'sweet' is their only common word, and 'mo' is the only code common to their codes. So 'sweet' is coded as 'mo'."
 },
 {
  "question": "In a certain code, 'bright star shines' is written as 'wo ya zi'; 'bright lamp glows' is written as 'wo bo cu'; 'star night sky' is written as 'ya de fo'. What is the code for 'star'?",
  "options": [
   "wo",
   "zi",
   "bo",
   "ya"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Compare the sentences containing 'star': 'star' is their only common word, and 'ya' is the only code common to their codes. So 'star' is coded as 'ya'."
 },
 {
  "question": "In a certain code, 'happy child laughs' is written as 'gu ha ta'; 'happy dog jumps' is written as 'gu mi ka'; 'child school plays' is written as 'ha su ro'. What is the code for 'happy'?",
  "options": [
   "ha",
   "ta",
   "mi",
   "gu"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Compare the sentences containing 'happy': 'happy' is their only common word, and 'gu' is the only code common to their codes. So 'happy' is coded as 'gu'."
 },
 {
  "question": "In a certain code, PALACE is written as Q1M1D5. How is BIRD written in that code?",
  "options": [
   "A9QC",
   "C3SE",
   "C9SE",
   "ES9C"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Each vowel is replaced by its alphabet position (A=1, E=5, I=9, O=15, U=21) and each consonant moves 1 step(s) forward: B->C, I->9, R->S, D->E. So BIRD becomes C9SE."
 },
 {
  "question": "In a certain code, ENGLISH is written as 5MFK9RG. How is GARDEN written in that code?",
  "options": [
   "H1SE5O",
   "F1QC2M",
   "M5CQ1F",
   "F1QC5M"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Each vowel is replaced by its alphabet position (A=1, E=5, I=9, O=15, U=21) and each consonant moves 1 step(s) backward: G->F, A->1, R->Q, D->C, E->5, N->M. So GARDEN becomes F1QC5M."
 },
 {
  "question": "In a certain code, LEMON is written as N5O15P. How is PUZZLE written in that code?",
  "options": [
   "N21XXJ5",
   "R5BBN2",
   "R21BBN5",
   "5NBB12R"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Each vowel is replaced by its alphabet position (A=1, E=5, I=9, O=15, U=21) and each consonant moves 2 step(s) forward: P->R, U->21, Z->B, Z->B, L->N, E->5. So PUZZLE becomes R21BBN5."
 },
 {
  "question": "In a certain code, IRON is written as 9P15L. How is CLOUD written in that code?",
  "options": [
   "EN1521F",
   "AJ1521B",
   "AJ45B",
   "B1251JA"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Each vowel is replaced by its alphabet position (A=1, E=5, I=9, O=15, U=21) and each consonant moves 2 step(s) backward: C->A, L->J, O->15, U->21, D->B. So CLOUD becomes AJ1521B."
 }
],
 "blood": [
 {
  "question": "Vikram is Aarav's mother's brother. How is Vikram related to Aarav?",
  "options": [
   "Paternal uncle",
   "Maternal aunt",
   "Maternal grandfather",
   "Maternal uncle"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Aarav's mother's brother is Vikram; a mother's brother is one's maternal uncle, so Vikram is Aarav's maternal uncle."
 },
 {
  "question": "If Suresh is Priya's father's brother, what is Suresh's relation to Priya?",
  "options": [
   "Maternal uncle",
   "Paternal aunt",
   "Father-in-law",
   "Paternal uncle"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Priya's father's brother is Suresh; a father's brother is one's paternal uncle, so Suresh is Priya's paternal uncle."
 },
 {
  "question": "Rohit's mother's sister is Kavita. How is Kavita related to Rohit?",
  "options": [
   "Paternal aunt",
   "Maternal uncle",
   "Maternal grandmother",
   "Maternal aunt"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Rohit's mother's sister is Kavita; a mother's sister is one's maternal aunt, so Kavita is Rohit's maternal aunt."
 },
 {
  "question": "Rekha is Sneha's father's sister. How is Rekha related to Sneha?",
  "options": [
   "Paternal aunt",
   "Maternal aunt",
   "Paternal uncle",
   "Mother-in-law"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Sneha's father's sister is Rekha; a father's sister is one's paternal aunt, so Rekha is Sneha's paternal aunt."
 },
 {
  "question": "If Dev is Karan's brother's son, what is Dev's relation to Karan?",
  "options": [
   "Son",
   "Nephew",
   "Cousin brother",
   "Nephew's son"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Karan's brother's son is Dev; a brother's son is one's nephew, so Dev is Karan's nephew."
 },
 {
  "question": "Ananya's sister's daughter is Tara. How is Tara related to Ananya?",
  "options": [
   "Daughter",
   "Cousin sister",
   "Niece",
   "Sister"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Ananya's sister's daughter is Tara; a sister's daughter is one's niece, so Tara is Ananya's niece."
 },
 {
  "question": "Meera is Rahul's son's wife. How is Meera related to Rahul?",
  "options": [
   "Daughter-in-law",
   "Daughter",
   "Sister-in-law",
   "Mother-in-law"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Rahul's son's wife is Meera; a son's wife is one's daughter-in-law, so Meera is Rahul's daughter-in-law."
 },
 {
  "question": "If Nikhil is Divya's daughter's husband, what is Nikhil's relation to Divya?",
  "options": [
   "Son",
   "Brother-in-law",
   "Son-in-law",
   "Father-in-law"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Divya's daughter's husband is Nikhil; a daughter's husband is one's son-in-law, so Nikhil is Divya's son-in-law."
 },
 {
  "question": "Amit's wife's father is Ramesh. How is Ramesh related to Amit?",
  "options": [
   "Father",
   "Paternal uncle",
   "Brother-in-law",
   "Father-in-law"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Amit's wife's father is Ramesh; a wife's father is one's father-in-law, so Ramesh is Amit's father-in-law."
 },
 {
  "question": "Lakshmi is Shreya's husband's mother. How is Lakshmi related to Shreya?",
  "options": [
   "Mother",
   "Maternal aunt",
   "Mother-in-law",
   "Sister-in-law"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Shreya's husband's mother is Lakshmi; a husband's mother is one's mother-in-law, so Lakshmi is Shreya's mother-in-law."
 },
 {
  "question": "Pointing to a woman, Manish (a man) says, \"She is my mother's sister.\" How is the woman related to Manish?",
  "options": [
   "Paternal aunt",
   "Maternal aunt",
   "Mother",
   "Sister"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "The woman is Manish's mother's sister, which is Manish's maternal aunt."
 },
 {
  "question": "Pointing to a man, Pooja (a woman) says, \"He is my father's brother.\" How is the man related to Pooja?",
  "options": [
   "Maternal uncle",
   "Father",
   "Brother",
   "Paternal uncle"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The man is Pooja's father's brother, which is Pooja's paternal uncle."
 },
 {
  "question": "In a photograph, Neha points to a boy and says, \"He is my sister's son.\" How is the boy related to Neha?",
  "options": [
   "Son",
   "Brother",
   "Cousin brother",
   "Nephew"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The boy is Neha's sister's son, which is Neha's nephew."
 },
 {
  "question": "Pointing to a woman, Arjun (a man) says, \"She is my brother's wife.\" How is the woman related to Arjun?",
  "options": [
   "Sister-in-law",
   "Sister",
   "Daughter-in-law",
   "Mother-in-law"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The woman is Arjun's brother's wife, which is Arjun's sister-in-law."
 },
 {
  "question": "Pointing to a man, Isha (a woman) says, \"He is my daughter's husband.\" How is the man related to Isha?",
  "options": [
   "Son-in-law",
   "Son",
   "Brother-in-law",
   "Nephew"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The man is Isha's daughter's husband, which is Isha's son-in-law."
 },
 {
  "question": "Pointing to a woman, Varun (a man) says, \"She is my wife's mother.\" How is the woman related to Varun?",
  "options": [
   "Mother",
   "Maternal aunt",
   "Mother-in-law",
   "Sister-in-law"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The woman is Varun's wife's mother, which is Varun's mother-in-law."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A + B - C, how is A related to C?",
  "options": [
   "Paternal grandfather",
   "Maternal grandfather",
   "Maternal grandmother",
   "Father"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "A is the father of B; B is the mother of C. Reading back from C: C's mother's father is A, so A is the maternal grandfather of C."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A - B + C, how is A related to C?",
  "options": [
   "Maternal grandmother",
   "Paternal grandmother",
   "Paternal grandfather",
   "Mother"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "A is the mother of B; B is the father of C. Reading back from C: C's father's mother is A, so A is the paternal grandmother of C."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A × B + C, how is A related to C?",
  "options": [
   "Maternal uncle",
   "Paternal uncle",
   "Father",
   "Brother"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "A is the brother of B; B is the father of C. Reading back from C: C's father's brother is A, so A is the paternal uncle of C."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A ÷ B - C, how is A related to C?",
  "options": [
   "Paternal aunt",
   "Maternal aunt",
   "Mother",
   "Sister"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "A is the sister of B; B is the mother of C. Reading back from C: C's mother's sister is A, so A is the maternal aunt of C."
 },
 {
  "question": "'P $ Q' means P is the husband of Q; 'P # Q' means P is the wife of Q; 'P @ Q' means P is the son of Q; 'P % Q' means P is the daughter of Q. In the expression A $ B % C, how is A related to C?",
  "options": [
   "Daughter-in-law",
   "Son",
   "Brother-in-law",
   "Son-in-law"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "A is the husband of B; B is the daughter of C. Reading back from C: C's daughter's husband is A, so A is the son-in-law of C."
 },
 {
  "question": "Ravi has 2 brothers and 1 sister. How many brothers does Ravi's sister have?",
  "options": [
   "2",
   "4",
   "1",
   "3"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Ravi's sister's brothers are Ravi himself plus his 2 brothers, i.e. 2 + 1 = 3 brothers."
 },
 {
  "question": "In a family there are 4 sisters, and each sister has exactly one brother. How many children are there in the family in total?",
  "options": [
   "8",
   "4",
   "6",
   "5"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "All 4 sisters share the same one brother, so the children are 4 sisters + 1 brother = 5."
 },
 {
  "question": "A couple has 3 sons and 2 daughters. How many members are there in the family, including the parents?",
  "options": [
   "5",
   "7",
   "8",
   "6"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "2 parents + 3 sons + 2 daughters = 7 members."
 },
 {
  "question": "A family photograph shows a man, his son, his grandson and his great-grandson. How many generations are shown in the photograph?",
  "options": [
   "4",
   "3",
   "5",
   "2"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Man (1st generation), son (2nd), grandson (3rd) and great-grandson (4th) make 4 generations."
 },
 {
  "question": "Sanjay is one of 4 brothers in his family. How many brothers does Sanjay himself have?",
  "options": [
   "3",
   "4",
   "2",
   "5"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Of the 4 brothers, one is Sanjay himself, so he has 4 - 1 = 3 brothers."
 },
 {
  "question": "Kabir is the husband of Anjali, and Anjali is the sister of Rohan. How is Kabir related to Rohan?",
  "options": [
   "Brother",
   "Brother-in-law",
   "Father-in-law",
   "Cousin brother"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Rohan's sister is Anjali and Kabir is Anjali's husband, so Kabir is Rohan's brother-in-law."
 },
 {
  "question": "Nisha is the wife of Sameer, and Sameer is the brother of Tara. How is Nisha related to Tara?",
  "options": [
   "Sister",
   "Sister-in-law",
   "Daughter-in-law",
   "Cousin sister"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Tara's brother is Sameer and Nisha is Sameer's wife, so Nisha is Tara's sister-in-law."
 },
 {
  "question": "Ritu and Sana are sisters. Vikram is Ritu's husband. How is Vikram related to Sana?",
  "options": [
   "Brother",
   "Uncle",
   "Son-in-law",
   "Brother-in-law"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Sana's sister is Ritu and Vikram is Ritu's husband, so Vikram is Sana's brother-in-law."
 },
 {
  "question": "Harsh and Gaurav are brothers. Harsh's wife is Priti. How is Priti related to Gaurav?",
  "options": [
   "Sister",
   "Sister-in-law",
   "Mother-in-law",
   "Aunt"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Gaurav's brother is Harsh and Priti is Harsh's wife, so Priti is Gaurav's sister-in-law."
 },
 {
  "question": "Yash is Aditya's mother's brother's son. How is Yash related to Aditya?",
  "options": [
   "Brother",
   "Maternal uncle",
   "Maternal cousin (cousin brother)",
   "Nephew"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Aditya's mother's brother is Aditya's maternal uncle; that person's son is therefore Aditya's maternal cousin (cousin brother)."
 },
 {
  "question": "If Anika is Kavya's father's sister's daughter, what is Anika's relation to Kavya?",
  "options": [
   "Sister",
   "Paternal aunt",
   "Niece",
   "Paternal cousin (cousin sister)"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Kavya's father's sister is Kavya's paternal aunt; that person's daughter is therefore Kavya's paternal cousin (cousin sister)."
 },
 {
  "question": "Manav's mother's sister's daughter is Sara. How is Sara related to Manav?",
  "options": [
   "Sister",
   "Maternal aunt",
   "Maternal cousin (cousin sister)",
   "Niece"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Manav's mother's sister is Manav's maternal aunt; that person's daughter is therefore Manav's maternal cousin (cousin sister)."
 },
 {
  "question": "Kabir is Ira's father's brother's son. How is Kabir related to Ira?",
  "options": [
   "Paternal cousin (cousin brother)",
   "Brother",
   "Paternal uncle",
   "Nephew"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Ira's father's brother is Ira's paternal uncle; that person's son is therefore Ira's paternal cousin (cousin brother)."
 },
 {
  "question": "If Mohan is Devika's mother's father's son, what is Mohan's relation to Devika?",
  "options": [
   "Maternal uncle",
   "Maternal grandfather",
   "Father",
   "Paternal uncle"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Devika's mother's father is Devika's maternal grandfather; that person's son is therefore Devika's maternal uncle."
 },
 {
  "question": "Naveen's father's mother's daughter is Geeta. How is Geeta related to Naveen?",
  "options": [
   "Paternal grandmother",
   "Mother",
   "Maternal aunt",
   "Paternal aunt"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Naveen's father's mother is Naveen's paternal grandmother; that person's daughter is therefore Naveen's paternal aunt."
 },
 {
  "question": "Ashok is Rajesh's son's wife's father. How is Ashok related to Rajesh?",
  "options": [
   "Father-in-law",
   "Father",
   "Son's father-in-law",
   "Brother-in-law"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Rajesh's son's wife is Rajesh's daughter-in-law; that person's father is therefore Rajesh's son's father-in-law."
 },
 {
  "question": "If Kamla is Sunita's daughter's husband's mother, what is Kamla's relation to Sunita?",
  "options": [
   "Mother-in-law",
   "Daughter's mother-in-law",
   "Mother",
   "Sister-in-law"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Sunita's daughter's husband is Sunita's son-in-law; that person's mother is therefore Sunita's daughter's mother-in-law."
 },
 {
  "question": "Vivek's mother's brother's wife is Seema. How is Seema related to Vivek?",
  "options": [
   "Maternal aunt (by marriage)",
   "Maternal aunt",
   "Mother-in-law",
   "Sister-in-law"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Vivek's mother's brother is Vivek's maternal uncle; that person's wife is therefore Vivek's maternal aunt (by marriage)."
 },
 {
  "question": "Imran is Farhan's father's sister's husband. How is Imran related to Farhan?",
  "options": [
   "Paternal uncle",
   "Father-in-law",
   "Paternal uncle (by marriage)",
   "Brother-in-law"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Farhan's father's sister is Farhan's paternal aunt; that person's husband is therefore Farhan's paternal uncle (by marriage)."
 },
 {
  "question": "If Arun is Lakshmi's brother's daughter's husband, what is Arun's relation to Lakshmi?",
  "options": [
   "Niece's husband",
   "Son-in-law",
   "Nephew",
   "Brother-in-law"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Lakshmi's brother's daughter is Lakshmi's niece; that person's husband is therefore Lakshmi's niece's husband."
 },
 {
  "question": "Prakash's sister's son's wife is Rina. How is Rina related to Prakash?",
  "options": [
   "Daughter-in-law",
   "Niece",
   "Sister-in-law",
   "Nephew's wife"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Prakash's sister's son is Prakash's nephew; that person's wife is therefore Prakash's nephew's wife."
 },
 {
  "question": "Pointing to a woman, Rohan (a man) says, \"She is the daughter of my mother's only brother.\" How is the woman related to Rohan?",
  "options": [
   "Sister",
   "Maternal cousin (cousin sister)",
   "Maternal aunt",
   "Niece"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The woman is Rohan's mother's brother's daughter, which is Rohan's maternal cousin (cousin sister)."
 },
 {
  "question": "Pointing to a man, Anjali (a woman) says, \"He is the son of my father's only sister.\" How is the man related to Anjali?",
  "options": [
   "Brother",
   "Paternal cousin (cousin brother)",
   "Paternal uncle",
   "Nephew"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The man is Anjali's father's sister's son, which is Anjali's paternal cousin (cousin brother)."
 },
 {
  "question": "Pointing to a woman, Sahil (a man) says, \"She is the wife of my father's brother.\" How is the woman related to Sahil?",
  "options": [
   "Paternal aunt (by marriage)",
   "Paternal aunt",
   "Mother-in-law",
   "Sister-in-law"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The woman is Sahil's father's brother's wife, which is Sahil's paternal aunt (by marriage)."
 },
 {
  "question": "Pointing to a man, Meera (a woman) says, \"He is the husband of my mother's sister.\" How is the man related to Meera?",
  "options": [
   "Maternal uncle",
   "Father-in-law",
   "Brother-in-law",
   "Maternal uncle (by marriage)"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The man is Meera's mother's sister's husband, which is Meera's maternal uncle (by marriage)."
 },
 {
  "question": "In a photograph, a girl, Diya, points to a boy and says, \"He is the son of my maternal grandmother's only daughter.\" How is the boy related to Diya?",
  "options": [
   "Cousin brother",
   "Maternal uncle",
   "Nephew",
   "Brother"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Diya's maternal grandmother's only daughter is Diya's mother. The boy is her mother's son; since Diya is a girl, the boy is her brother."
 },
 {
  "question": "In a photograph, a boy, Aarush, points to a girl and says, \"She is the daughter of my paternal grandfather's only son.\" How is the girl related to Aarush?",
  "options": [
   "Cousin sister",
   "Paternal aunt",
   "Sister",
   "Niece"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Aarush's paternal grandfather's only son is Aarush's father. The girl is his father's daughter; since Aarush is a boy, the girl is his sister."
 },
 {
  "question": "Pointing to a woman, Nikhil (a man) says, \"She is the mother of my wife's full brother.\" How is the woman related to Nikhil?",
  "options": [
   "Mother",
   "Maternal aunt",
   "Mother-in-law",
   "Sister-in-law"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The mother of Nikhil's wife's full brother is his wife's mother, so she is Nikhil's mother-in-law."
 },
 {
  "question": "Pointing to a man, Tanvi (a woman) says, \"He is the father of my husband's full sister.\" How is the man related to Tanvi?",
  "options": [
   "Father-in-law",
   "Father",
   "Paternal uncle",
   "Brother-in-law"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The father of Tanvi's husband's full sister is her husband's father, so he is Tanvi's father-in-law."
 },
 {
  "question": "Pointing to a woman, Kunal (a man) says, \"She is the sister of my paternal grandfather's son.\" How is the woman related to Kunal?",
  "options": [
   "Mother",
   "Maternal aunt",
   "Paternal aunt",
   "Sister"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Kunal's paternal grandfather's son is either Kunal's father or his paternal uncle; in either case that man's sister is Kunal's father's sister, i.e. his paternal aunt."
 },
 {
  "question": "Pointing to a man, Riya (a woman) says, \"He is the brother of my maternal grandmother's daughter.\" How is the man related to Riya?",
  "options": [
   "Maternal uncle",
   "Father",
   "Paternal uncle",
   "Brother"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Riya's maternal grandmother's daughter is either Riya's mother or her maternal aunt; in either case that woman's brother is Riya's mother's brother, i.e. her maternal uncle."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A - B + C - D, how is A related to D?",
  "options": [
   "Paternal great-grandmother",
   "Maternal great-grandmother",
   "Maternal grandmother",
   "Mother"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "A is the mother of B; B is the father of C; C is the mother of D. Reading back from D: D's mother's father's mother is A, so A is the maternal great-grandmother of D."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A + B - C + D, how is A related to D?",
  "options": [
   "Maternal great-grandfather",
   "Paternal grandfather",
   "Father",
   "Paternal great-grandfather"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "A is the father of B; B is the mother of C; C is the father of D. Reading back from D: D's father's mother's father is A, so A is the paternal great-grandfather of D."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A × B - C + D, how is A related to D?",
  "options": [
   "Maternal great-uncle",
   "Paternal uncle",
   "Paternal great-uncle",
   "Brother"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "A is the brother of B; B is the mother of C; C is the father of D. Reading back from D: D's father's mother's brother is A, so A is the paternal great-uncle of D."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A ÷ B + C - D, how is A related to D?",
  "options": [
   "Paternal great-aunt",
   "Maternal great-aunt",
   "Maternal aunt",
   "Sister"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "A is the sister of B; B is the father of C; C is the mother of D. Reading back from D: D's mother's father's sister is A, so A is the maternal great-aunt of D."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. Which of the following expressions means that A is the maternal uncle of D?",
  "options": [
   "A × B - D",
   "A × B + D",
   "A + B - D",
   "A ÷ B - D"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "A × B - D makes A the maternal uncle of D; A × B + D makes A the paternal uncle of D; A + B - D makes A the maternal grandfather of D; A ÷ B - D makes A the maternal aunt of D. Only A × B - D gives maternal uncle."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. Which of the following expressions means that A is the paternal aunt of D?",
  "options": [
   "A ÷ B - D",
   "A × B + D",
   "A ÷ B + D",
   "A + B + D"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "A ÷ B - D makes A the maternal aunt of D; A ÷ B + D makes A the paternal aunt of D; A × B + D makes A the paternal uncle of D; A + B + D makes A the paternal grandfather of D. Only A ÷ B + D gives paternal aunt."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A - B × C + D, how is A related to D?",
  "options": [
   "Maternal grandmother",
   "Paternal grandmother",
   "Mother",
   "Paternal aunt"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "A is the mother of B; B is the brother of C; C is the father of D. Reading back from D: D's father's brother's mother is A, so A is the paternal grandmother of D."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression P ÷ Q + R - S, how many persons are definitely female?",
  "options": [
   "1",
   "3",
   "2",
   "4"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Each symbol fixes the gender of the person on its left: P is female, Q is male, R is female. The gender of S is not fixed. So 2 person(s) are definitely female."
 },
 {
  "question": "Ravi has 2 elder brothers, 1 elder sister, 1 younger brother and 2 younger sisters. How many children are there in Ravi's family in total?",
  "options": [
   "6",
   "8",
   "4",
   "7"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Siblings: 2 + 1 + 1 + 2 = 6; adding Ravi himself gives 7 children."
 },
 {
  "question": "A couple lives with their 3 married sons, the sons' wives, and each son's 2 children. No one else lives in the house. How many people live in the house in total?",
  "options": [
   "14",
   "12",
   "16",
   "11"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "2 (couple) + 3 (sons) + 3 (wives) + 3 x 2 (grandchildren) = 14."
 },
 {
  "question": "In a family there are 5 brothers, and each brother has exactly 2 sisters. How many children are there in the family in total?",
  "options": [
   "7",
   "10",
   "8",
   "5"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "All 5 brothers share the same 2 sisters, so the children are 5 + 2 = 7."
 },
 {
  "question": "Kavita has twice as many brothers as sisters. Her brother Arun has as many brothers as sisters. How many children are there in the family in total?",
  "options": [
   "7",
   "6",
   "8",
   "5"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Let Kavita have s sisters and 2s brothers. Arun then has 2s - 1 brothers and s + 1 sisters; equality gives 2s - 1 = s + 1, so s = 2. The family has 4 brothers, 2 sisters and Kavita herself: 7 children."
 },
 {
  "question": "A photograph shows a woman, her daughter, her daughter's daughter and that daughter's son. How many generations are shown in the photograph?",
  "options": [
   "3",
   "5",
   "4",
   "2"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Woman (1st), her daughter (2nd), granddaughter (3rd) and great-grandson (4th) make 4 generations."
 },
 {
  "question": "Two fathers and two sons go fishing together, and each of them catches one fish. Only three fish are caught in total. What is the minimum number of people who went fishing?",
  "options": [
   "3",
   "4",
   "2",
   "5"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The middle man is both a son (of the grandfather) and a father (of the boy), so grandfather, father and son are two fathers and two sons in just 3 people."
 },
 {
  "question": "Ayaan is Sanjay's wife's brother's son. How is Ayaan related to Sanjay?",
  "options": [
   "Son",
   "Brother-in-law",
   "Nephew (wife's brother's son)",
   "Cousin brother"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Sanjay's wife's brother is Sanjay's brother-in-law; that person's son is therefore Sanjay's nephew (wife's brother's son)."
 },
 {
  "question": "If Myra is Kavita's husband's sister's daughter, what is Myra's relation to Kavita?",
  "options": [
   "Niece (husband's sister's daughter)",
   "Daughter",
   "Sister-in-law",
   "Cousin sister"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Kavita's husband's sister is Kavita's sister-in-law; that person's daughter is therefore Kavita's niece (husband's sister's daughter)."
 },
 {
  "question": "Deepak's brother's wife's father is Harish. How is Harish related to Deepak?",
  "options": [
   "Father of sister-in-law",
   "Father-in-law",
   "Father",
   "Paternal uncle"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Deepak's brother's wife is Deepak's sister-in-law; that person's father is therefore Deepak's father of sister-in-law."
 },
 {
  "question": "Vimala is Anita's sister's husband's mother. How is Vimala related to Anita?",
  "options": [
   "Mother-in-law",
   "Mother of brother-in-law",
   "Mother",
   "Maternal aunt"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Anita's sister's husband is Anita's brother-in-law; that person's mother is therefore Anita's mother of brother-in-law."
 },
 {
  "question": "Omkar is Varsha's mother's father's brother. How is Omkar related to Varsha?",
  "options": [
   "Maternal uncle",
   "Maternal grandfather",
   "Maternal great-uncle",
   "Paternal great-uncle"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Varsha's mother's father is Varsha's maternal grandfather; that person's brother is therefore Varsha's maternal great-uncle."
 },
 {
  "question": "If Shanti is Tarun's father's mother's sister, what is Shanti's relation to Tarun?",
  "options": [
   "Paternal aunt",
   "Paternal great-aunt",
   "Paternal grandmother",
   "Maternal great-aunt"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Tarun's father's mother is Tarun's paternal grandmother; that person's sister is therefore Tarun's paternal great-aunt."
 },
 {
  "question": "Jatin's brother's son's daughter is Pia. How is Pia related to Jatin?",
  "options": [
   "Niece",
   "Granddaughter",
   "Cousin sister",
   "Grandniece"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Jatin's brother's son is Jatin's nephew; that person's daughter is therefore Jatin's grandniece."
 },
 {
  "question": "Reyansh is Sejal's sister's daughter's son. How is Reyansh related to Sejal?",
  "options": [
   "Nephew",
   "Grandson",
   "Cousin brother",
   "Grandnephew"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Sejal's sister's daughter is Sejal's niece; that person's son is therefore Sejal's grandnephew."
 },
 {
  "question": "If Kajal is Mihir's mother's brother's son's wife, what is Kajal's relation to Mihir?",
  "options": [
   "Sister-in-law",
   "Wife of maternal cousin",
   "Maternal cousin (cousin sister)",
   "Daughter-in-law"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Mihir's mother's brother is Mihir's maternal uncle; that person's son's wife is therefore Mihir's wife of maternal cousin."
 },
 {
  "question": "Aisha's father's sister's daughter's husband is Sameer. How is Sameer related to Aisha?",
  "options": [
   "Brother-in-law",
   "Paternal cousin (cousin brother)",
   "Husband of paternal cousin",
   "Son-in-law"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Aisha's father's sister is Aisha's paternal aunt; that person's daughter's husband is therefore Aisha's husband of paternal cousin."
 },
 {
  "question": "Vihaan is Gaurav's mother's sister's daughter's son. How is Vihaan related to Gaurav?",
  "options": [
   "Nephew",
   "Maternal cousin (cousin brother)",
   "Son of maternal cousin",
   "Grandson"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Gaurav's mother's sister is Gaurav's maternal aunt; that person's daughter's son is therefore Gaurav's son of maternal cousin."
 },
 {
  "question": "If Aarohi is Nandini's father's brother's son's daughter, what is Aarohi's relation to Nandini?",
  "options": [
   "Niece",
   "Paternal cousin (cousin sister)",
   "Granddaughter",
   "Daughter of paternal cousin"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Nandini's father's brother is Nandini's paternal uncle; that person's son's daughter is therefore Nandini's daughter of paternal cousin."
 },
 {
  "question": "Pointing to a man, a woman, Shruti, says, \"He is the father of my mother's only daughter.\" How is the man related to Shruti?",
  "options": [
   "Maternal uncle",
   "Father",
   "Maternal grandfather",
   "Brother"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Shruti's mother's only daughter is Shruti herself (she is a woman), so the man is the father of Shruti, i.e. her father."
 },
 {
  "question": "Pointing to a woman, a man, Yuvraj, says, \"She is the mother of my father's only son.\" How is the woman related to Yuvraj?",
  "options": [
   "Paternal aunt",
   "Paternal grandmother",
   "Sister",
   "Mother"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Yuvraj's father's only son is Yuvraj himself (he is a man), so the woman is the mother of Yuvraj, i.e. his mother."
 },
 {
  "question": "In a photograph, a man, Kabir, points to a girl and says, \"She is the daughter of my mother's only son and his wife.\" How is the girl related to Kabir?",
  "options": [
   "Niece",
   "Daughter",
   "Sister",
   "Cousin sister"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Kabir's mother's only son is Kabir himself, so the girl is the daughter of Kabir and his wife, i.e. Kabir's daughter."
 },
 {
  "question": "In a photograph, a woman, Anaya, points to a boy and says, \"He is the son of my father's only daughter and her husband.\" How is the boy related to Anaya?",
  "options": [
   "Nephew",
   "Brother",
   "Son",
   "Cousin brother"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Anaya's father's only daughter is Anaya herself, so the boy is the son of Anaya and her husband, i.e. Anaya's son."
 },
 {
  "question": "Pointing to a man, a woman, Ishita, says, \"He is the son of my paternal grandfather's only daughter.\" How is the man related to Ishita?",
  "options": [
   "Brother",
   "Paternal uncle",
   "Nephew",
   "Paternal cousin (cousin brother)"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Ishita's paternal grandfather's only daughter is her father's sister (paternal aunt); that aunt's son is Ishita's paternal cousin (cousin brother)."
 },
 {
  "question": "Pointing to a woman, a man, Aditya, says, \"She is the daughter of my maternal grandmother's only son.\" How is the woman related to Aditya?",
  "options": [
   "Sister",
   "Maternal aunt",
   "Maternal cousin (cousin sister)",
   "Niece"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Aditya's maternal grandmother's only son is his mother's brother (maternal uncle); that uncle's daughter is Aditya's maternal cousin (cousin sister)."
 },
 {
  "question": "Pointing to a man, a woman, Disha, says, \"He is the husband of my father's only sister's daughter.\" How is the man related to Disha?",
  "options": [
   "Husband of paternal cousin",
   "Brother-in-law",
   "Paternal cousin (cousin brother)",
   "Son-in-law"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Disha's father's only sister is her paternal aunt; the aunt's daughter is Disha's paternal cousin, so the man is the husband of Disha's paternal cousin."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. Which of the following expressions means that A is the maternal great-uncle of D?",
  "options": [
   "A × B - C - D",
   "A × B - C + D",
   "A ÷ B - C - D",
   "A + B - C - D"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "A × B - C - D makes A the maternal great-uncle of D; A × B - C + D makes A the paternal great-uncle of D; A ÷ B - C - D makes A the maternal great-aunt of D; A + B - C - D makes A the maternal great-grandfather of D. Only A × B - C - D gives maternal great-uncle."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. Which of the following expressions means that A is the paternal great-aunt of D?",
  "options": [
   "A ÷ B + C - D",
   "A × B + C + D",
   "A ÷ B + C + D",
   "A - B + C + D"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "A ÷ B + C - D makes A the maternal great-aunt of D; A ÷ B + C + D makes A the paternal great-aunt of D; A × B + C + D makes A the paternal great-uncle of D; A - B + C + D makes A the paternal great-grandmother of D. Only A ÷ B + C + D gives paternal great-aunt."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A + B - C - D, how is A related to D?",
  "options": [
   "Paternal great-grandfather",
   "Maternal great-grandfather",
   "Maternal grandfather",
   "Father"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "A is the father of B; B is the mother of C; C is the mother of D. Reading back from D: D's mother's mother's father is A, so A is the maternal great-grandfather of D."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A - B + C + D, how is A related to D?",
  "options": [
   "Paternal great-grandmother",
   "Maternal great-grandmother",
   "Paternal grandmother",
   "Mother"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "A is the mother of B; B is the father of C; C is the father of D. Reading back from D: D's father's father's mother is A, so A is the paternal great-grandmother of D."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression P × Q - R + S - T, how many persons are definitely female?",
  "options": [
   "1",
   "3",
   "4",
   "2"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Each symbol fixes the gender of the person on its left: P is male, Q is female, R is male, S is female. The gender of T is not fixed. So 2 person(s) are definitely female."
 },
 {
  "question": "'P $ Q' means P is the husband of Q; 'P # Q' means P is the wife of Q; 'P @ Q' means P is the son of Q; 'P % Q' means P is the daughter of Q. Which of the following expressions means that A is the daughter-in-law of C?",
  "options": [
   "A # B @ C",
   "A $ B % C",
   "A % B # C",
   "A @ B $ C"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "A # B @ C makes A the daughter-in-law of C; A $ B % C makes A the son-in-law of C; A % B # C makes A the wife's daughter of C; A @ B $ C makes A the husband's son of C. Only A # B @ C gives daughter-in-law."
 },
 {
  "question": "'P + Q' means P is the father of Q; 'P - Q' means P is the mother of Q; 'P × Q' means P is the brother of Q; 'P ÷ Q' means P is the sister of Q. In the expression A ÷ B × C - D, how is A related to D?",
  "options": [
   "Paternal aunt",
   "Mother",
   "Maternal aunt",
   "Sister"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "A is the sister of B; B is the brother of C; C is the mother of D. Reading back from D: D's mother's brother's sister is A, so A is the maternal aunt of D."
 },
 {
  "question": "A family consists of grandfather Gopal and grandmother Kamla; their sons Arun and Varun; Arun's wife Priya and Varun's wife Divya; Arun and Priya's daughter Anaya; and Varun and Divya's sons Kabir and Dev. There is no one else in the family. How many female members are there?",
  "options": [
   "5",
   "4",
   "3",
   "6"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The female members are Kamla, Priya, Divya and Anaya: 4 in total."
 },
 {
  "question": "A family consists of grandmother Shanta; her son Rajesh and Rajesh's wife Sunita; her daughter Rekha and Rekha's husband Manoj; Rajesh and Sunita's son Aarav and daughter Myra; and Rekha and Manoj's son Vihaan. There is no one else in the family. How many married couples are there in the family?",
  "options": [
   "2",
   "3",
   "1",
   "4"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The married couples are Rajesh-Sunita and Rekha-Manoj: 2 couples. Shanta's husband is not in the family list."
 },
 {
  "question": "A family consists of Hari and his wife Sarla; their son Nitin and Nitin's wife Kavita; Nitin and Kavita's son Rohan and Rohan's wife Isha; and Rohan and Isha's daughter Tara. There is no one else in the family. How many generations are there in the family?",
  "options": [
   "3",
   "5",
   "2",
   "4"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Hari-Sarla are the 1st generation, Nitin-Kavita the 2nd, Rohan-Isha the 3rd and Tara the 4th: 4 generations."
 },
 {
  "question": "A couple has 2 daughters. Each daughter is married and has 3 children. Everyone, including the daughters' husbands, is present in a family photograph and no one else is present. How many people are in the photograph?",
  "options": [
   "10",
   "12",
   "14",
   "8"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "2 (couple) + 2 (daughters) + 2 (husbands) + 2 x 3 (grandchildren) = 12."
 },
 {
  "question": "In a family, a boy has as many sisters as he has brothers. His sister has half as many sisters as she has brothers. How many children are there in the family in total?",
  "options": [
   "6",
   "8",
   "5",
   "7"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Let there be B boys and G girls. The boy's condition gives G = B - 1; the girl's gives G - 1 = B/2. Solving, B = 4 and G = 3, so there are 7 children."
 },
 {
  "question": "In a family, each daughter has as many brothers as she has sisters, and each son has twice as many sisters as he has brothers. How many children are there in the family in total?",
  "options": [
   "6",
   "7",
   "8",
   "9"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Let there be B boys and G girls. A daughter's condition gives B = G - 1; a son's gives G = 2(B - 1). Solving, G = 4 and B = 3, so there are 7 children."
 },
 {
  "question": "What is the minimum number of people needed in a group so that the group contains a father, a mother, a son, a daughter, a brother and a sister?",
  "options": [
   "6",
   "5",
   "4",
   "3"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "A father, a mother, their son and their daughter are enough: the son is also a brother and the daughter is also a sister, so 4 people cover all six roles."
 },
 {
  "question": "A couple has 4 children. Each of those children is married and has 2 children. If the whole family, including the children's spouses, gathers together and no one else is present, how many people are there?",
  "options": [
   "14",
   "20",
   "18",
   "16"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "2 (couple) + 4 (children) + 4 (spouses) + 4 x 2 (grandchildren) = 18."
 }
],
 "direction": [
 {
  "question": "Ananya walks 27 m west, then 12 m north, then 11 m east. How far is Ananya from the starting point?",
  "options": [
   "22 m",
   "20 m",
   "17 m",
   "18 m"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The net displacement is (-16, 12) m, so the distance is sqrt(16^2 + 12^2) = 20 m."
 },
 {
  "question": "Amit starts facing South-West and walks 9 units, turns right by 135 degrees, walks 6 units, turns right by 135 degrees, walks 9 units, turns right by 45 degrees, walks 9 units. Where is Amit relative to the start, and which way is Amit facing?",
  "options": [
   "South of the start, facing South",
   "North-West of the start, facing South",
   "South of the start, facing South-West",
   "North-East of the start, facing South"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Counting each diagonal step as one unit east/west and one unit north/south, the net displacement is (0, -21) units, which is South of the start; the final heading is South."
 },
 {
  "question": "Neha starts facing East and walks 18 m, turns left, walks 14 m, turns left, walks 3 m. In which direction is Neha from the starting point?",
  "options": [
   "East",
   "South",
   "North",
   "North-East"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Tracking east as +x and north as +y gives net displacement (15, 14) m, which points North-East."
 },
 {
  "question": "The library is 14 m east of the clinic. The post office is 4 m west of the library. The bus stop is 11 m south of the post office. In which direction is the bus stop from the clinic?",
  "options": [
   "North-West",
   "West",
   "North-East",
   "South-East"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Placing the clinic at (0, 0), the bus stop is at (10, -11) m, which is South-East."
 },
 {
  "question": "Rahul starts facing East and walks 10 m, turns right, walks 3 m, turns left, walks 3 m, turns left, walks 9 m. In which direction is Rahul from the starting point?",
  "options": [
   "West",
   "North",
   "East",
   "North-East"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Tracking east as +x and north as +y gives net displacement (13, 6) m, which points North-East."
 },
 {
  "question": "In a code, '*' means west, '+' means east, '&' means north, '!' means south. Rohan walks 13 m in direction '!' and then 4 m in direction '&'. In which direction is Rohan from the starting point?",
  "options": [
   "West",
   "South-West",
   "South",
   "North-West"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "'!' is South and '&' is North, giving net displacement (0, -9) m, which points South."
 },
 {
  "question": "Sneha is facing South-East. Sneha turns left by 90 degrees. Which direction is Sneha facing now?",
  "options": [
   "North-East",
   "East",
   "South-East",
   "South-West"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "A left turn of 90 degrees from South-East points North-East."
 },
 {
  "question": "In a code, '*' means north, '+' means south, '&' means east, '!' means west. Kiran walks 23 m in direction '&', then 21 m in direction '*', then 3 m in direction '!'. What is Kiran's distance and direction from the starting point?",
  "options": [
   "29 m, South",
   "35 m, North-East",
   "29 m, North-East",
   "29 m, South-West"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Decoding ('&' = East, '*' = North, '!' = West) gives net displacement (20, 21) m, whose length is 29 m and which points North-East."
 },
 {
  "question": "In the evening, Arjun stands in the open facing South. On which side of Arjun will the shadow fall?",
  "options": [
   "to the right",
   "to the left",
   "in front",
   "behind"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The sun is in the West, so the shadow points East. Facing South, that is to the left."
 },
 {
  "question": "In a code, 'P' means north, 'Q' means west, 'R' means east, 'S' means south. Nikhil walks 4 m in direction 'S' and then 8 m in direction 'Q'. In which direction is Nikhil from the starting point?",
  "options": [
   "South-East",
   "East",
   "North",
   "South-West"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "'S' is South and 'Q' is West, giving net displacement (-8, -4) m, which points South-West."
 },
 {
  "question": "Ananya walks 15 km east, then 40 km north, then 6 km west. How far is Ananya from the starting point?",
  "options": [
   "37 km",
   "41 km",
   "51 km",
   "43 km"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The net displacement is (9, 40) km, so the distance is sqrt(9^2 + 40^2) = 41 km."
 },
 {
  "question": "In a code, '@' means south, '#' means north, '$' means west, '%' means east. Sanjay walks 8 m in direction '%', then 3 m in direction '$', then 10 m in direction '%'. In which direction is Sanjay from the starting point?",
  "options": [
   "East",
   "North",
   "West",
   "South-West"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Decoding ('%' = East, '$' = West, '%' = East) gives net displacement (15, 0) m, which points East."
 },
 {
  "question": "Nikhil starts facing South-East and walks 8 units, turns left by 90 degrees, walks 5 units, turns right by 90 degrees, walks 5 units, turns left by 45 degrees, walks 7 units. Where is Nikhil relative to the start, and which way is Nikhil facing?",
  "options": [
   "North-West of the start, facing East",
   "South-East of the start, facing East",
   "West of the start, facing East",
   "South-East of the start, facing North"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Counting each diagonal step as one unit east/west and one unit north/south, the net displacement is (25, -8) units, which is South-East of the start; the final heading is East."
 },
 {
  "question": "Priya walks 33 m west, then 10 m north, then 9 m east. How far is Priya from the starting point?",
  "options": [
   "34 m",
   "28 m",
   "26 m",
   "23 m"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The net displacement is (-24, 10) m, so the distance is sqrt(24^2 + 10^2) = 26 m."
 },
 {
  "question": "The bus stop is 5 m north of the bookshop. The bookshop is 2 m east of the garden. In which direction is the bus stop from the garden?",
  "options": [
   "East",
   "North-East",
   "North-West",
   "West"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Placing the garden at (0, 0), the bus stop is at (2, 5) m, which is North-East of the garden."
 },
 {
  "question": "Rekha starts facing North and walks 13 m, turns left, walks 10 m, turns right, walks 10 m. In which direction is Rekha from the starting point?",
  "options": [
   "South-West",
   "East",
   "North",
   "North-West"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Tracking east as +x and north as +y gives net displacement (-10, 23) m, which points North-West."
 },
 {
  "question": "Kavita walks 10 m east, then 8 m north, then 4 m west. How far is Kavita from the starting point?",
  "options": [
   "12 m",
   "20 m",
   "16 m",
   "10 m"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The net displacement is (6, 8) m, so the distance is sqrt(6^2 + 8^2) = 10 m."
 },
 {
  "question": "Sanjay walks 35 km east, then 18 km north, then 11 km west. How far is Sanjay from the starting point?",
  "options": [
   "32 km",
   "28 km",
   "36 km",
   "30 km"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The net displacement is (24, 18) km, so the distance is sqrt(24^2 + 18^2) = 30 km."
 },
 {
  "question": "In the evening, Meera faces East, then turns left by 90 degrees and then turns left by 90 degrees. On which side of Meera will the shadow fall now?",
  "options": [
   "behind",
   "to the right",
   "to the left",
   "in front"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "After the turns Meera faces West. The sun is in the West, so the shadow points East, which is behind of someone facing West."
 },
 {
  "question": "Vikram is 9 m north of Pooja. Arjun is 2 m west of Vikram. Rekha is 15 m west of Arjun. In which direction is Rekha from Pooja?",
  "options": [
   "South-East",
   "South-West",
   "North-West",
   "West"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Placing Pooja at (0, 0), Rekha is at (-17, 9) m, which is North-West."
 },
 {
  "question": "Aarav starts facing North and walks 5 m, turns left, walks 8 m, turns right, walks 3 m, turns left, walks 14 m. In which direction is Aarav from the starting point?",
  "options": [
   "South",
   "North-East",
   "South-West",
   "North-West"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Tracking east as +x and north as +y gives net displacement (-22, 8) m, which points North-West."
 },
 {
  "question": "Manoj is facing South. Manoj turns right by 90 degrees. Which direction is Manoj facing now?",
  "options": [
   "North-West",
   "South-West",
   "South",
   "West"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "A right turn of 90 degrees from South points West."
 },
 {
  "question": "In a code, 'P' means east, 'Q' means north, 'R' means south, 'S' means west. Meera walks 4 m in direction 'Q', then 13 m in direction 'R', then 15 m in direction 'P'. In which direction is Meera from the starting point?",
  "options": [
   "South",
   "North-East",
   "West",
   "South-East"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Decoding ('Q' = North, 'R' = South, 'P' = East) gives net displacement (15, -9) m, which points South-East."
 },
 {
  "question": "The playground is 10 m north of the school. The museum is 7 m west of the playground. The park is 7 m east of the museum. The bookshop is 14 m west of the park. In which direction is the bookshop from the school?",
  "options": [
   "North",
   "West",
   "North-West",
   "North-East"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Placing the school at (0, 0), the bookshop is at (-14, 10) m, which is North-West."
 },
 {
  "question": "Amit walks 35 m east, then 24 m north, then 11 m west, then 14 m south. How far is Amit from the starting point?",
  "options": [
   "24 m",
   "26 m",
   "36 m",
   "32 m"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Cancelling opposite legs leaves net displacement (24, 10) m, so the distance is sqrt(24^2 + 10^2) = 26 m."
 },
 {
  "question": "In the evening, Deepak stands in the open facing West. On which side of Deepak will the shadow fall?",
  "options": [
   "to the left",
   "in front",
   "to the right",
   "behind"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The sun is in the West, so the shadow points East. Facing West, that is behind."
 },
 {
  "question": "In a code, '^' means south, '~' means north, '=' means east, '?' means west. Sanjay walks 14 m in direction '?', then 5 m in direction '~', then 2 m in direction '='. What is Sanjay's distance and direction from the starting point?",
  "options": [
   "13 m, North",
   "13 m, North-West",
   "16 m, North-West",
   "13 m, South-East"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Decoding ('?' = West, '~' = North, '=' = East) gives net displacement (-12, 5) m, whose length is 13 m and which points North-West."
 },
 {
  "question": "The clinic is 4 m north of the bookshop. The bookshop is 3 m west of the market. In which direction is the clinic from the market?",
  "options": [
   "North",
   "West",
   "North-West",
   "South-West"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Placing the market at (0, 0), the clinic is at (-3, 4) m, which is North-West of the market."
 },
 {
  "question": "Priya faces South and turns right by 180 degrees, then left by 135 degrees, then left by 90 degrees. Which direction does Priya face now?",
  "options": [
   "East",
   "North-West",
   "South-West",
   "South-East"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Applying the turns in order from South leaves Priya facing South-East."
 },
 {
  "question": "Kavita faces South-East and turns left by 135 degrees, then right by 45 degrees. Which direction does Kavita face now?",
  "options": [
   "North",
   "North-East",
   "North-West",
   "South-East"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Applying the turns in order from South-East leaves Kavita facing North-East."
 },
 {
  "question": "Kiran walks 12 km south, then turns and walks 5 km west. How far is Kiran from the starting point?",
  "options": [
   "8 km",
   "19 km",
   "13 km",
   "23 km"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The two legs are perpendicular, so by Pythagoras the distance is sqrt(12^2 + 5^2) = sqrt(169) = 13 km."
 },
 {
  "question": "Sanjay walks 8 km south, then turns and walks 6 km east. How far is Sanjay from the starting point?",
  "options": [
   "10 km",
   "13 km",
   "15 km",
   "18 km"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The two legs are perpendicular, so by Pythagoras the distance is sqrt(8^2 + 6^2) = sqrt(100) = 10 km."
 },
 {
  "question": "Kavita starts facing South and walks 6 m, turns left, walks 17 m, turns left, walks 9 m. In which direction is Kavita from the starting point?",
  "options": [
   "North-West",
   "East",
   "South-West",
   "North-East"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Tracking east as +x and north as +y gives net displacement (17, 3) m, which points North-East."
 },
 {
  "question": "In a code, '*' means east, '+' means north, '&' means west, '!' means south. Rohan walks 6 m in direction '&' and then 5 m in direction '*'. In which direction is Rohan from the starting point?",
  "options": [
   "South-East",
   "North-West",
   "West",
   "East"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "'&' is West and '*' is East, giving net displacement (-1, 0) m, which points West."
 },
 {
  "question": "Pooja faces South-East and turns right by 180 degrees, then right by 90 degrees. Which direction does Pooja face now?",
  "options": [
   "North-East",
   "East",
   "South",
   "North"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Applying the turns in order from South-East leaves Pooja facing North-East."
 },
 {
  "question": "Arjun walks 48 m east, then turns and walks 14 m north. How far is Arjun from the starting point?",
  "options": [
   "45 m",
   "60 m",
   "48 m",
   "50 m"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The two legs are perpendicular, so by Pythagoras the distance is sqrt(48^2 + 14^2) = sqrt(2500) = 50 m."
 },
 {
  "question": "Manoj walks 9 m south, then 27 m north, then 12 m west, then 36 m east. What is Manoj's distance and direction from the starting point?",
  "options": [
   "30 m, North-East",
   "30 m, South-West",
   "32 m, North-East",
   "30 m, North-West"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The net displacement is (24, 18) m. Its length is sqrt(24^2 + 18^2) = 30 m and it points North-East."
 },
 {
  "question": "Aarav walks 16 km north, then 28 km east, then 4 km west, then 6 km south. What is Aarav's distance and direction from the starting point?",
  "options": [
   "26 km, West",
   "30 km, North-East",
   "26 km, North-East",
   "26 km, South-West"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The net displacement is (24, 10) km. Its length is sqrt(24^2 + 10^2) = 26 km and it points North-East."
 },
 {
  "question": "Divya starts facing South, walks 12 m, turns right and walks 8 m. In which direction is Divya from the starting point?",
  "options": [
   "West",
   "South-East",
   "North-West",
   "South-West"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Taking east as +x and north as +y, the net displacement is (-8, -12) m, which points South-West."
 },
 {
  "question": "Amit starts facing West, walks 12 m, turns right and walks 19 m. In which direction is Amit from the starting point?",
  "options": [
   "North-West",
   "East",
   "North",
   "North-East"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Taking east as +x and north as +y, the net displacement is (-12, 19) m, which points North-West."
 },
 {
  "question": "Aarav walks 32 m east, then 30 m north, then 14 m west, then 6 m south. How far is Aarav from the starting point?",
  "options": [
   "30 m",
   "32 m",
   "34 m",
   "38 m"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Cancelling opposite legs leaves net displacement (18, 24) m, so the distance is sqrt(18^2 + 24^2) = 30 m."
 },
 {
  "question": "Ishita is facing East. Ishita turns right by 180 degrees. Which direction is Ishita facing now?",
  "options": [
   "South-West",
   "South",
   "North-West",
   "West"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "A right turn of 180 degrees from East points West."
 },
 {
  "question": "Pooja walks 9 m south, then turns and walks 40 m east. How far is Pooja from the starting point?",
  "options": [
   "47 m",
   "43 m",
   "41 m",
   "44 m"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The two legs are perpendicular, so by Pythagoras the distance is sqrt(9^2 + 40^2) = sqrt(1681) = 41 m."
 },
 {
  "question": "In a code, '^' means north, '~' means south, '=' means east, '?' means west. Ishita walks 15 m in direction '=', then 5 m in direction '~', then 3 m in direction '?'. What is Ishita's distance and direction from the starting point?",
  "options": [
   "13 m, West",
   "13 m, South-East",
   "13 m, South-West",
   "18 m, South-East"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Decoding ('=' = East, '~' = South, '?' = West) gives net displacement (12, -5) m, whose length is 13 m and which points South-East."
 },
 {
  "question": "Rekha is 12 m east of Divya. Arjun is 4 m west of Rekha. Shreya is 16 m east of Arjun. Pooja is 2 m west of Shreya. In which direction is Pooja from Divya?",
  "options": [
   "North",
   "South-West",
   "East",
   "North-West"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Placing Divya at (0, 0), Pooja is at (22, 0) m, which is East."
 },
 {
  "question": "Meera stands in the open near the market in the evening at 5 p.m.. In which direction will Meera's shadow fall?",
  "options": [
   "West",
   "South-West",
   "North-West",
   "East"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "At that time the sun is in the West, so the shadow falls in the opposite direction, East."
 },
 {
  "question": "Ananya faces North and turns left by 90 degrees, then right by 180 degrees, then right by 45 degrees, then left by 45 degrees, then left by 135 degrees. Which direction does Ananya face at the end?",
  "options": [
   "North-East",
   "North-West",
   "South",
   "South-West"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The net turn is -45 degrees (right positive), equivalent to 315 degrees clockwise from North, which is North-West."
 },
 {
  "question": "The library is 11 m north of the garden. The bus stop is 13 m south of the library. The museum is 9 m west of the bus stop. The clinic is 10 m south of the museum. In which direction is the clinic from the garden?",
  "options": [
   "South-West",
   "North-West",
   "South-East",
   "South"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Placing the garden at (0, 0), the clinic is at (-9, -12) m, which is South-West."
 },
 {
  "question": "Manoj is 2 m north of Geeta. Kavita is 5 m east of Manoj. Kabir is 6 m south of Kavita. In which direction is Kabir from Geeta?",
  "options": [
   "South-East",
   "North",
   "South",
   "East"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Placing Geeta at (0, 0), Kabir is at (5, -4) m, which is South-East."
 },
 {
  "question": "In the morning, Vikram faces South, then turns left by 90 degrees and then turns left by 270 degrees. On which side of Vikram will the shadow fall now?",
  "options": [
   "to the right",
   "in front",
   "behind",
   "to the left"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "After the turns Vikram faces South. The sun is in the East, so the shadow points West, which is to the right of someone facing South."
 },
 {
  "question": "In the evening, Rohan faces East, then turns left by 180 degrees and then turns left by 90 degrees. On which side of Rohan will the shadow fall now?",
  "options": [
   "to the left",
   "behind",
   "to the right",
   "in front"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "After the turns Rohan faces South. The sun is in the West, so the shadow points East, which is to the left of someone facing South."
 },
 {
  "question": "Kabir is 16 m east of Divya. Rohan is 8 m east of Kabir. Vikram is 10 m south of Rohan. In which direction is Vikram from Divya?",
  "options": [
   "North",
   "East",
   "South-East",
   "South"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Placing Divya at (0, 0), Vikram is at (24, -10) m, which is South-East."
 },
 {
  "question": "The museum is 5 m south of the bank. The post office is 14 m west of the museum. The library is 15 m north of the post office. In which direction is the library from the bank?",
  "options": [
   "North-East",
   "North-West",
   "East",
   "West"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Placing the bank at (0, 0), the library is at (-14, 10) m, which is North-West."
 },
 {
  "question": "In a code, '@' means east, '#' means west, '$' means south, '%' means north. Rekha walks 12 m in direction '$', then 9 m in direction '#', then 14 m in direction '%'. In which direction is Rekha from the starting point?",
  "options": [
   "South",
   "East",
   "North-West",
   "South-West"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Decoding ('$' = South, '#' = West, '%' = North) gives net displacement (-9, 2) m, which points North-West."
 },
 {
  "question": "Rohan walks 8 km north, then 20 km south, then 5 km east, then 10 km west. What is Rohan's distance and direction from the starting point?",
  "options": [
   "13 km, North-West",
   "18 km, South-West",
   "13 km, South-West",
   "13 km, North"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The net displacement is (-5, -12) km. Its length is sqrt(5^2 + 12^2) = 13 km and it points South-West."
 },
 {
  "question": "Shreya faces South and turns left by 180 degrees, then left by 45 degrees, then right by 45 degrees. Which direction does Shreya face now?",
  "options": [
   "North-West",
   "North",
   "West",
   "East"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Applying the turns in order from South leaves Shreya facing North."
 },
 {
  "question": "Sanjay walks 30 m north, then turns and walks 16 m east. How far is Sanjay from the starting point?",
  "options": [
   "32 m",
   "39 m",
   "34 m",
   "38 m"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The two legs are perpendicular, so by Pythagoras the distance is sqrt(30^2 + 16^2) = sqrt(1156) = 34 m."
 },
 {
  "question": "The clinic is 3 m south of the school. The garden is 12 m south of the clinic. The post office is 6 m east of the garden. The library is 2 m east of the post office. In which direction is the library from the school?",
  "options": [
   "South",
   "North",
   "South-East",
   "South-West"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Placing the school at (0, 0), the library is at (8, -15) m, which is South-East."
 },
 {
  "question": "Kavita is facing South-West. Kavita turns right by 90 degrees. Which direction is Kavita facing now?",
  "options": [
   "South-East",
   "North-East",
   "East",
   "North-West"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "A right turn of 90 degrees from South-West points North-West."
 },
 {
  "question": "Shreya faces South-East and turns left by 180 degrees, then left by 45 degrees, then right by 180 degrees, then right by 180 degrees. Which direction does Shreya face at the end?",
  "options": [
   "West",
   "South",
   "North",
   "East"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The net turn is 135 degrees (right positive), equivalent to 135 degrees clockwise from South-East, which is West."
 },
 {
  "question": "The market is 12 m west of the bank. The bank is 5 m east of the museum. In which direction is the market from the museum?",
  "options": [
   "South-West",
   "West",
   "South-East",
   "North-East"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Placing the museum at (0, 0), the market is at (-7, 0) m, which is West of the museum."
 },
 {
  "question": "Ishita starts facing South and walks 10 m, turns left, walks 14 m, turns right, walks 11 m, turns left, walks 10 m. In which direction is Ishita from the starting point?",
  "options": [
   "South-East",
   "South-West",
   "North-East",
   "West"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Tracking east as +x and north as +y gives net displacement (24, -21) m, which points South-East."
 },
 {
  "question": "Varun stands in the open near the bus stop in the morning at 7 a.m.. In which direction will Varun's shadow fall?",
  "options": [
   "North-East",
   "West",
   "South-West",
   "South-East"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "At that time the sun is in the East, so the shadow falls in the opposite direction, West."
 },
 {
  "question": "Pooja stands in the open near the temple in the morning at 7 a.m.. In which direction will Pooja's shadow fall?",
  "options": [
   "South-West",
   "West",
   "South",
   "South-East"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "At that time the sun is in the East, so the shadow falls in the opposite direction, West."
 },
 {
  "question": "In a code, '*' means west, '+' means north, '&' means east, '!' means south. Arjun walks 5 m in direction '*', then 15 m in direction '+', then 3 m in direction '*'. In which direction is Arjun from the starting point?",
  "options": [
   "South-West",
   "North-West",
   "West",
   "North-East"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Decoding ('*' = West, '+' = North, '*' = West) gives net displacement (-8, 15) m, which points North-West."
 },
 {
  "question": "In the evening, Aarav stands in the open facing East. On which side of Aarav will the shadow fall?",
  "options": [
   "to the left",
   "behind",
   "to the right",
   "in front"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The sun is in the West, so the shadow points East. Facing East, that is in front."
 },
 {
  "question": "Priya starts facing North, walks 5 m, turns right and walks 16 m. In which direction is Priya from the starting point?",
  "options": [
   "North-East",
   "North",
   "South-West",
   "West"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Taking east as +x and north as +y, the net displacement is (16, 5) m, which points North-East."
 },
 {
  "question": "Geeta is 8 m north of Sneha. Nikhil is 3 m south of Geeta. Varun is 4 m south of Nikhil. In which direction is Varun from Sneha?",
  "options": [
   "South-West",
   "South-East",
   "West",
   "North"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Placing Sneha at (0, 0), Varun is at (0, 1) m, which is North."
 },
 {
  "question": "In the evening, Ishita stands in the open facing North. On which side of Ishita will the shadow fall?",
  "options": [
   "to the right",
   "behind",
   "to the left",
   "in front"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The sun is in the West, so the shadow points East. Facing North, that is to the right."
 },
 {
  "question": "Vikram faces South and turns left by 180 degrees, then left by 135 degrees. Which direction does Vikram face now?",
  "options": [
   "East",
   "South-West",
   "North-East",
   "South-East"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Applying the turns in order from South leaves Vikram facing South-West."
 },
 {
  "question": "Kiran stands in the open near the post office in the evening at 6 p.m.. In which direction will Kiran's shadow fall?",
  "options": [
   "North",
   "West",
   "East",
   "North-East"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "At that time the sun is in the West, so the shadow falls in the opposite direction, East."
 },
 {
  "question": "Ananya walks 12 km south, then 12 km east, then 15 km west, then 8 km north. What is Ananya's distance and direction from the starting point?",
  "options": [
   "10 km, South-West",
   "5 km, East",
   "5 km, South-West",
   "5 km, South-East"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The net displacement is (-3, -4) km. Its length is sqrt(3^2 + 4^2) = 5 km and it points South-West."
 },
 {
  "question": "Kabir walks 30 km west, then 10 km north, then 6 km east. How far is Kabir from the starting point?",
  "options": [
   "23 km",
   "29 km",
   "36 km",
   "26 km"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The net displacement is (-24, 10) km, so the distance is sqrt(24^2 + 10^2) = 26 km."
 },
 {
  "question": "In a code, '*' means south, '+' means west, '&' means east, '!' means north. Kabir walks 18 m in direction '+' and then 10 m in direction '*'. In which direction is Kabir from the starting point?",
  "options": [
   "East",
   "West",
   "South-West",
   "North-West"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "'+' is West and '*' is South, giving net displacement (-18, -10) m, which points South-West."
 },
 {
  "question": "Varun walks 15 m east, then 18 m north, then 10 m west, then 6 m south. How far is Varun from the starting point?",
  "options": [
   "9 m",
   "10 m",
   "19 m",
   "13 m"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Cancelling opposite legs leaves net displacement (5, 12) m, so the distance is sqrt(5^2 + 12^2) = 13 m."
 },
 {
  "question": "The bus stop is 12 m north of the bank. The bookshop is 7 m north of the bus stop. The clinic is 6 m south of the bookshop. In which direction is the clinic from the bank?",
  "options": [
   "North",
   "North-East",
   "North-West",
   "South-East"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Placing the bank at (0, 0), the clinic is at (0, 13) m, which is North."
 },
 {
  "question": "In the evening, Arjun faces South, then turns left by 270 degrees and then turns left by 90 degrees. On which side of Arjun will the shadow fall now?",
  "options": [
   "behind",
   "to the left",
   "to the right",
   "in front"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "After the turns Arjun faces South. The sun is in the West, so the shadow points East, which is to the left of someone facing South."
 },
 {
  "question": "The library is 7 m north of the bus stop. The bus stop is 5 m west of the clinic. In which direction is the library from the clinic?",
  "options": [
   "North-West",
   "South",
   "North-East",
   "South-West"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Placing the clinic at (0, 0), the library is at (-5, 7) m, which is North-West of the clinic."
 },
 {
  "question": "In a code, 'P' means south, 'Q' means east, 'R' means west, 'S' means north. Rohan walks 10 m in direction 'Q', then 6 m in direction 'R', then 4 m in direction 'P'. In which direction is Rohan from the starting point?",
  "options": [
   "West",
   "East",
   "South-East",
   "South-West"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Decoding ('Q' = East, 'R' = West, 'P' = South) gives net displacement (4, -4) m, which points South-East."
 },
 {
  "question": "Deepak starts facing West, walks 15 m, turns right and walks 15 m. In which direction is Deepak from the starting point?",
  "options": [
   "West",
   "South-West",
   "North-West",
   "South-East"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Taking east as +x and north as +y, the net displacement is (-15, 15) m, which points North-West."
 },
 {
  "question": "Ananya walks 20 m west, then 18 m south, then 11 m east, then 6 m north. How far is Ananya from the starting point?",
  "options": [
   "25 m",
   "19 m",
   "12 m",
   "15 m"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Cancelling opposite legs leaves net displacement (-9, -12) m, so the distance is sqrt(9^2 + 12^2) = 15 m."
 },
 {
  "question": "Ananya is 6 m south of Kavita. Kabir is 13 m east of Ananya. Sanjay is 5 m west of Kabir. Nikhil is 11 m west of Sanjay. In which direction is Nikhil from Kavita?",
  "options": [
   "South-West",
   "South",
   "North",
   "North-West"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Placing Kavita at (0, 0), Nikhil is at (-3, -6) m, which is South-West."
 },
 {
  "question": "Ishita faces South-West and turns left by 225 degrees, then right by 225 degrees, then left by 180 degrees, then right by 135 degrees, then right by 180 degrees. Which direction does Ishita face at the end?",
  "options": [
   "South-West",
   "North",
   "North-East",
   "North-West"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The net turn is 135 degrees (right positive), equivalent to 135 degrees clockwise from South-West, which is North."
 },
 {
  "question": "The school is 10 m south of the post office. The clinic is 13 m west of the school. The park is 7 m east of the clinic. In which direction is the park from the post office?",
  "options": [
   "South",
   "North",
   "West",
   "South-West"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Placing the post office at (0, 0), the park is at (-6, -10) m, which is South-West."
 },
 {
  "question": "Neha starts facing North-West and walks 10 units, turns right by 45 degrees, walks 10 units, turns right by 135 degrees, walks 10 units. Where is Neha relative to the start, and which way is Neha facing?",
  "options": [
   "North-East of the start, facing South-East",
   "North of the start, facing South-East",
   "North of the start, facing West",
   "South of the start, facing South-East"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Counting each diagonal step as one unit east/west and one unit north/south, the net displacement is (0, 10) units, which is North of the start; the final heading is South-East."
 },
 {
  "question": "Rahul is 14 m north of Divya. Vikram is 4 m north of Rahul. Kiran is 15 m east of Vikram. In which direction is Kiran from Divya?",
  "options": [
   "North-East",
   "North-West",
   "East",
   "North"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Placing Divya at (0, 0), Kiran is at (15, 18) m, which is North-East."
 },
 {
  "question": "In a code, '*' means west, '+' means north, '&' means east, '!' means south. Nikhil walks 28 m in direction '&', then 10 m in direction '!', then 4 m in direction '*'. What is Nikhil's distance and direction from the starting point?",
  "options": [
   "32 m, South-East",
   "26 m, West",
   "26 m, South-East",
   "26 m, South"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Decoding ('&' = East, '!' = South, '*' = West) gives net displacement (24, -10) m, whose length is 26 m and which points South-East."
 },
 {
  "question": "Vikram starts facing West, walks 5 m, turns right and walks 8 m. In which direction is Vikram from the starting point?",
  "options": [
   "North-West",
   "East",
   "North",
   "North-East"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Taking east as +x and north as +y, the net displacement is (-5, 8) m, which points North-West."
 },
 {
  "question": "Manoj faces North-East and turns right by 180 degrees, then right by 135 degrees, then right by 45 degrees, then right by 45 degrees, then right by 135 degrees. Which direction does Manoj face at the end?",
  "options": [
   "East",
   "South-West",
   "North-West",
   "North"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The net turn is 540 degrees (right positive), equivalent to 180 degrees clockwise from North-East, which is South-West."
 },
 {
  "question": "In the evening, Kavita stands in the open facing West. On which side of Kavita will the shadow fall?",
  "options": [
   "in front",
   "behind",
   "to the left",
   "to the right"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The sun is in the West, so the shadow points East. Facing West, that is behind."
 },
 {
  "question": "Neha faces North-West and turns right by 90 degrees, then left by 90 degrees. Which direction does Neha face now?",
  "options": [
   "North",
   "North-West",
   "North-East",
   "West"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Applying the turns in order from North-West leaves Neha facing North-West."
 },
 {
  "question": "The school is 11 m south of the museum. The museum is 8 m east of the garden. In which direction is the school from the garden?",
  "options": [
   "South-East",
   "East",
   "South",
   "North-East"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Placing the garden at (0, 0), the school is at (8, -11) m, which is South-East of the garden."
 },
 {
  "question": "Sneha is 10 m north of Sanjay. Kabir is 12 m south of Sneha. Deepak is 2 m east of Kabir. In which direction is Deepak from Sanjay?",
  "options": [
   "South",
   "South-West",
   "North",
   "South-East"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Placing Sanjay at (0, 0), Deepak is at (2, -2) m, which is South-East."
 },
 {
  "question": "Ishita stands in the open near the post office in the evening at 6 p.m.. In which direction will Ishita's shadow fall?",
  "options": [
   "North-East",
   "South-West",
   "East",
   "North-West"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "At that time the sun is in the West, so the shadow falls in the opposite direction, East."
 },
 {
  "question": "Divya starts facing South-West and walks 4 units, turns right by 135 degrees, walks 4 units, turns right by 90 degrees, walks 9 units. Where is Divya relative to the start, and which way is Divya facing?",
  "options": [
   "North-East of the start, facing East",
   "East of the start, facing East",
   "South-East of the start, facing East",
   "East of the start, facing South-West"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Counting each diagonal step as one unit east/west and one unit north/south, the net displacement is (5, 0) units, which is East of the start; the final heading is East."
 },
 {
  "question": "In the morning, Rohan stands in the open facing South. On which side of Rohan will the shadow fall?",
  "options": [
   "to the right",
   "behind",
   "in front",
   "to the left"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The sun is in the East, so the shadow points West. Facing South, that is to the right."
 },
 {
  "question": "In a code, '@' means east, '#' means west, '$' means south, '%' means north. Vikram walks 18 m in direction '@', then 10 m in direction '@', then 6 m in direction '%'. In which direction is Vikram from the starting point?",
  "options": [
   "West",
   "South",
   "North-East",
   "North"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Decoding ('@' = East, '@' = East, '%' = North) gives net displacement (28, 6) m, which points North-East."
 },
 {
  "question": "Ishita is facing North-East. Ishita turns right by 180 degrees. Which direction is Ishita facing now?",
  "options": [
   "North-West",
   "South-West",
   "South",
   "North-East"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "A right turn of 180 degrees from North-East points South-West."
 },
 {
  "question": "In a code, '*' means south, '+' means west, '&' means east, '!' means north. Vikram walks 3 m in direction '&' and then 17 m in direction '*'. In which direction is Vikram from the starting point?",
  "options": [
   "North-West",
   "West",
   "South-East",
   "South-West"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "'&' is East and '*' is South, giving net displacement (3, -17) m, which points South-East."
 },
 {
  "question": "Nikhil walks 15 km west, then 18 km north, then 9 km east, then 10 km south. How far is Nikhil from the starting point?",
  "options": [
   "10 km",
   "13 km",
   "15 km",
   "18 km"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Cancelling opposite legs leaves net displacement (-6, 8) km, so the distance is sqrt(6^2 + 8^2) = 10 km."
 }
],
 "classification": [
 {
  "question": "Choose the term that is different from the rest: 12, 20, 18, 30.",
  "options": [
   "12",
   "20",
   "18",
   "30"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "12, 18 and 30 are multiples of 3, while 20 is not divisible by 3."
 },
 {
  "question": "Select the odd one out from the following: 24, 54, 12, 48.",
  "options": [
   "24",
   "54",
   "12",
   "48"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "12, 24 and 48 are divisible by 3 but not by 9, while 54 is divisible by 9 as well."
 },
 {
  "question": "Select the odd one out from the following: 512, 64, 256, 216.",
  "options": [
   "512",
   "64",
   "256",
   "216"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "64 = 4^3, 216 = 6^3 and 512 = 8^3 are perfect cubes, while 256 is not a perfect cube."
 },
 {
  "question": "Find the odd one out: 46, 24, 35, 15.",
  "options": [
   "46",
   "24",
   "35",
   "15"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "15 = 4^2 - 1, 24 = 5^2 - 1 and 35 = 6^2 - 1 are each one less than a perfect square, while 46 is not."
 },
 {
  "question": "Select the odd one out from the following: 27, 33, 28, 21.",
  "options": [
   "27",
   "33",
   "28",
   "21"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "21, 27 and 33 are odd numbers, while 28 is even."
 },
 {
  "question": "Choose the term that is different from the rest: 29, 27, 18, 36.",
  "options": [
   "29",
   "27",
   "18",
   "36"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The digits of 18, 27 and 36 each add up to 9, while the digits of 29 add up to 11."
 },
 {
  "question": "Which one does not belong with the others: Moon, Jupiter, Mars, Earth?",
  "options": [
   "Moon",
   "Jupiter",
   "Mars",
   "Earth"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Earth, Mars and Jupiter are planets, while the Moon is a satellite."
 },
 {
  "question": "Which one does not belong with the others: F, D, B, E?",
  "options": [
   "F",
   "D",
   "B",
   "E"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "B, D and F are consonants, while E is a vowel."
 },
 {
  "question": "Choose the term that is different from the rest: Q, N, D, T.",
  "options": [
   "Q",
   "N",
   "D",
   "T"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "N, Q and T lie in the second half of the alphabet (N-Z), while D lies in the first half."
 },
 {
  "question": "Select the odd one out from the following: FJL, HNP, KLP, BDF.",
  "options": [
   "FJL",
   "HNP",
   "KLP",
   "BDF"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The alphabet positions in BDF, FJL and HNP add up to 12, 28 and 38 (even), while those in KLP add up to 39 (odd)."
 },
 {
  "question": "Select the odd one out from the following: Chemistry, Physics, History, Biology.",
  "options": [
   "Chemistry",
   "Physics",
   "History",
   "Biology"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Physics, Chemistry and Biology are science subjects, while History is a social science."
 },
 {
  "question": "Which one does not belong with the others: OAK, SEA, CAT, TEA?",
  "options": [
   "OAK",
   "SEA",
   "CAT",
   "TEA"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "SEA, TEA and OAK each contain two vowels, while CAT contains only one vowel."
 },
 {
  "question": "Choose the term that is different from the rest: BDH, DHO, ABD, CFL.",
  "options": [
   "BDH",
   "DHO",
   "ABD",
   "CFL"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "In ABD, BDH and CFL each alphabet position is double the previous one (1-2-4, 2-4-8, 3-6-12), while in DHO the positions are 4, 8 and 15."
 },
 {
  "question": "Which one does not belong with the others: 28, 9, 50, 65?",
  "options": [
   "28",
   "9",
   "50",
   "65"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "9 = 2^3 + 1, 28 = 3^3 + 1 and 65 = 4^3 + 1 are each one more than a perfect cube, while 50 is not."
 },
 {
  "question": "Select the odd one out from the following: 289, 121, 225, 169.",
  "options": [
   "289",
   "121",
   "225",
   "169"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "121 = 11^2, 169 = 13^2 and 289 = 17^2 are squares of prime numbers, while 225 = 15^2 is the square of a composite number."
 },
 {
  "question": "Which one does not belong with the others: F, C, J, Z?",
  "options": [
   "F",
   "C",
   "J",
   "Z"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "C, F and J lie in the first half of the alphabet (A-M), while Z lies in the second half."
 },
 {
  "question": "Choose the term that is different from the rest: BEJ, ADI, DHL, CFK.",
  "options": [
   "BEJ",
   "ADI",
   "DHL",
   "CFK"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "In ADI, BEJ and CFK the alphabet positions step by +3 and then +5, while in DHL they step by +4 and +4."
 },
 {
  "question": "Choose the term that is different from the rest: 132, 396, 264, 458.",
  "options": [
   "132",
   "396",
   "264",
   "458"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "132, 264 and 396 are divisible by 11 (11x12, 11x24, 11x36), while 458 is not divisible by 11."
 },
 {
  "question": "Choose the term that is different from the rest: Rectangle, Square, Circle, Triangle.",
  "options": [
   "Rectangle",
   "Square",
   "Circle",
   "Triangle"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Triangle, Square and Rectangle are polygons with straight sides, while a Circle has no straight sides."
 },
 {
  "question": "Find the odd one out: Oxygen, Neon, Argon, Helium.",
  "options": [
   "Oxygen",
   "Neon",
   "Argon",
   "Helium"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Helium, Neon and Argon are noble gases, while Oxygen is not a noble gas."
 },
 {
  "question": "Select the odd one out from the following: CGK, DHL, BFJ, EIO.",
  "options": [
   "CGK",
   "DHL",
   "BFJ",
   "EIO"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "In BFJ, CGK and DHL each letter steps forward by 4 positions, while in EIO the steps are +4 and +6."
 },
 {
  "question": "Find the odd one out: ORE, CAT, EYE, AHA.",
  "options": [
   "ORE",
   "CAT",
   "EYE",
   "AHA"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "EYE, ORE and AHA begin and end with a vowel, while CAT begins and ends with a consonant."
 },
 {
  "question": "Which one does not belong with the others: 35, 57, 27, 13?",
  "options": [
   "35",
   "57",
   "27",
   "13"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The digit sums of 13, 35 and 57 are 4, 8 and 12 (even), while the digit sum of 27 is 9 (odd)."
 },
 {
  "question": "Choose the term that is different from the rest: Teacher, Doctor, Nurse, Surgeon.",
  "options": [
   "Teacher",
   "Doctor",
   "Nurse",
   "Surgeon"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Doctor, Nurse and Surgeon work in a hospital, while a Teacher works in a school."
 },
 {
  "question": "Choose the term that is different from the rest: Sydney, London, Paris, Berlin.",
  "options": [
   "Sydney",
   "London",
   "Paris",
   "Berlin"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Paris, London and Berlin are European capital cities, while Sydney is in Australia and is not a capital."
 },
 {
  "question": "Which one does not belong with the others: Malaria, Dengue, Influenza, COVID-19?",
  "options": [
   "Malaria",
   "Dengue",
   "Influenza",
   "COVID-19"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Dengue, Influenza and COVID-19 are viral diseases, while Malaria is caused by a protozoan parasite."
 },
 {
  "question": "Select the odd one out from the following: Dolphin, Shark, Seal, Whale.",
  "options": [
   "Dolphin",
   "Shark",
   "Seal",
   "Whale"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Dolphin, Whale and Seal are aquatic mammals, while Shark is a fish."
 },
 {
  "question": "Select the odd one out from the following: BKP, CGM, BHM, DFN.",
  "options": [
   "BKP",
   "CGM",
   "BHM",
   "DFN"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The alphabet positions in BHM, CGM and BKP add up to 23, 23 and 29 (prime), while those in DFN add up to 24 (composite)."
 },
 {
  "question": "Which one does not belong with the others: Centimetre, Kilogram, Kilometre, Metre?",
  "options": [
   "Centimetre",
   "Kilogram",
   "Kilometre",
   "Metre"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Metre, Kilometre and Centimetre measure length, while Kilogram measures mass."
 },
 {
  "question": "Which one does not belong with the others: 39, 29, 37, 31?",
  "options": [
   "39",
   "29",
   "37",
   "31"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "29, 31 and 37 are prime numbers, while 39 = 3 x 13 is composite."
 },
 {
  "question": "Which one does not belong with the others: Vitamin E, Vitamin A, Vitamin D, Vitamin C?",
  "options": [
   "Vitamin E",
   "Vitamin A",
   "Vitamin D",
   "Vitamin C"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Vitamins A, D and E are fat-soluble, while Vitamin C is water-soluble."
 },
 {
  "question": "Select the odd one out from the following: 24, 42, 54, 40.",
  "options": [
   "24",
   "42",
   "54",
   "40"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "24, 42 and 54 are divisible by 6, while 40 is not divisible by 6."
 },
 {
  "question": "Which one does not belong with the others: 54, 72, 36, 64?",
  "options": [
   "54",
   "72",
   "36",
   "64"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "36, 54 and 72 are multiples of 9, while 64 is not divisible by 9."
 },
 {
  "question": "Choose the term that is different from the rest: 17, 21, 13, 11.",
  "options": [
   "17",
   "21",
   "13",
   "11"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "11, 13 and 17 are prime numbers, while 21 = 3 x 7 is composite."
 },
 {
  "question": "Choose the term that is different from the rest: NITI Aayog, Union Public Service Commission, Election Commission of India, Comptroller and Auditor General of India.",
  "options": [
   "NITI Aayog",
   "Union Public Service Commission",
   "Election Commission of India",
   "Comptroller and Auditor General of India"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The Election Commission, UPSC and CAG are constitutional bodies, while NITI Aayog is a non-constitutional body."
 },
 {
  "question": "Choose the term that is different from the rest: Hydroelectric energy, Coal, Solar energy, Wind energy.",
  "options": [
   "Hydroelectric energy",
   "Coal",
   "Solar energy",
   "Wind energy"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Solar, Wind and Hydroelectric energy are renewable, while Coal is a non-renewable fossil fuel."
 },
 {
  "question": "Which one does not belong with the others: DJM, CKM, BML, EHM?",
  "options": [
   "DJM",
   "CKM",
   "BML",
   "EHM"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The alphabet positions in BML, CKM and DJM each add up to 27, while those in EHM add up to 26."
 },
 {
  "question": "Which one does not belong with the others: 20, 12, 30, 24?",
  "options": [
   "20",
   "12",
   "30",
   "24"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "12 = 3x4, 20 = 4x5 and 30 = 5x6 are each the product of two consecutive numbers, while 24 is not."
 },
 {
  "question": "Select the odd one out from the following: J, K, E, O.",
  "options": [
   "J",
   "K",
   "E",
   "O"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "E (5), J (10) and O (15) are at alphabet positions that are multiples of 5, while K (11) is not."
 },
 {
  "question": "Find the odd one out: Silver, Copper, Diamond, Gold.",
  "options": [
   "Silver",
   "Copper",
   "Diamond",
   "Gold"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Copper, Silver and Gold are metals, while Diamond is a non-metal form of carbon."
 },
 {
  "question": "Find the odd one out: Bhangra, Bharatanatyam, Odissi, Kathak.",
  "options": [
   "Bhangra",
   "Bharatanatyam",
   "Odissi",
   "Kathak"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Bharatanatyam, Kathak and Odissi are Indian classical dances, while Bhangra is a folk dance."
 },
 {
  "question": "Select the odd one out from the following: 20, 16, 64, 36.",
  "options": [
   "20",
   "16",
   "64",
   "36"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "16 = 4^2, 36 = 6^2 and 64 = 8^2 are perfect squares, while 20 is not a perfect square."
 },
 {
  "question": "Which one does not belong with the others: E, B, A, I?",
  "options": [
   "E",
   "B",
   "A",
   "I"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "A, E and I are vowels, while B is a consonant."
 },
 {
  "question": "Find the odd one out: 21, 13, 15, 9.",
  "options": [
   "21",
   "13",
   "15",
   "9"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "9, 15 and 21 are composite numbers, while 13 is prime."
 },
 {
  "question": "Select the odd one out from the following: MOQ, ACE, BDF, GIK.",
  "options": [
   "MOQ",
   "ACE",
   "BDF",
   "GIK"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "ACE, GIK and MOQ use letters at odd alphabet positions stepping by 2, while BDF uses even positions."
 },
 {
  "question": "Select the odd one out from the following: CFI, BEH, ABE, ADG.",
  "options": [
   "CFI",
   "BEH",
   "ABE",
   "ADG"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "In ADG, BEH and CFI each letter steps forward by 3 positions, while in ABE the steps are +1 and +3."
 },
 {
  "question": "Find the odd one out: Himalaya, Ganga, Godavari, Yamuna.",
  "options": [
   "Himalaya",
   "Ganga",
   "Godavari",
   "Yamuna"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Ganga, Yamuna and Godavari are rivers, while Himalaya is a mountain range."
 },
 {
  "question": "Find the odd one out: BY, AZ, CX, AB.",
  "options": [
   "BY",
   "AZ",
   "CX",
   "AB"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "AZ, BY and CX are reverse-alphabet pairs whose positions add up to 27, while A + B = 3."
 },
 {
  "question": "Select the odd one out from the following: 56, 28, 42, 48.",
  "options": [
   "56",
   "28",
   "42",
   "48"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "28, 42 and 56 are multiples of 7, while 48 is not divisible by 7."
 },
 {
  "question": "Choose the term that is different from the rest: 30, 44, 50, 70.",
  "options": [
   "30",
   "44",
   "50",
   "70"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "30, 50 and 70 are multiples of 10, while 44 is not divisible by 10."
 },
 {
  "question": "Choose the term that is different from the rest: Italy, Japan, France, Germany.",
  "options": [
   "Italy",
   "Japan",
   "France",
   "Germany"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Germany, France and Italy use the euro, while Japan uses the yen."
 },
 {
  "question": "Which one does not belong with the others: SUN, BCT, BAT, PIN?",
  "options": [
   "SUN",
   "BCT",
   "BAT",
   "PIN"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "BAT, PIN and SUN have a vowel in the middle between two consonants, while BCT has no vowel."
 },
 {
  "question": "Which one does not belong with the others: 124, 146, 236, 248?",
  "options": [
   "124",
   "146",
   "236",
   "248"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The digit sums of 124, 236 and 146 are 7, 11 and 11 (prime), while the digit sum of 248 is 14 (composite)."
 },
 {
  "question": "Select the odd one out from the following: Scalpel, Chisel, Saw, Hammer.",
  "options": [
   "Scalpel",
   "Chisel",
   "Saw",
   "Hammer"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Saw, Hammer and Chisel are carpenter's tools, while a Scalpel is a surgeon's tool."
 },
 {
  "question": "Which one does not belong with the others: 24, 15, 18, 12?",
  "options": [
   "24",
   "15",
   "18",
   "12"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "12, 18 and 24 are even numbers, while 15 is odd."
 },
 {
  "question": "Which one does not belong with the others: 123, 369, 259, 246?",
  "options": [
   "123",
   "369",
   "259",
   "246"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "In 123, 246 and 369 the digits increase by the same amount each step (an arithmetic progression), while in 259 they increase by 3 and then 4."
 },
 {
  "question": "Select the odd one out from the following: BCE, BCD, GKM, BGK.",
  "options": [
   "BCE",
   "BCD",
   "GKM",
   "BGK"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "BCE, GKM and BGK use only letters at prime alphabet positions (2, 3, 5, 7, 11, 13), while BCD includes D at position 4."
 },
 {
  "question": "Which one does not belong with the others: EGH, BCD, ABF, IKL?",
  "options": [
   "EGH",
   "BCD",
   "ABF",
   "IKL"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "ABF, EGH and IKL begin with a vowel followed by consonants, while BCD begins with a consonant and has no vowel."
 },
 {
  "question": "Find the odd one out: 27, 64, 8, 125.",
  "options": [
   "27",
   "64",
   "8",
   "125"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "8 = 2^3, 27 = 3^3 and 125 = 5^3 are cubes of prime numbers, while 64 = 4^3 is the cube of a composite number."
 },
 {
  "question": "Find the odd one out: Mercury, Nitrogen, Hydrogen, Oxygen.",
  "options": [
   "Mercury",
   "Nitrogen",
   "Hydrogen",
   "Oxygen"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Oxygen, Nitrogen and Hydrogen are gases at room temperature, while Mercury is a liquid metal."
 },
 {
  "question": "Which one does not belong with the others: H, B, D, E?",
  "options": [
   "H",
   "B",
   "D",
   "E"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "B (2), D (4) and H (8) are at even alphabet positions, while E (5) is at an odd position."
 },
 {
  "question": "Find the odd one out: Punjab, Kerala, Kathmandu, Gujarat.",
  "options": [
   "Punjab",
   "Kerala",
   "Kathmandu",
   "Gujarat"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Kerala, Punjab and Gujarat are Indian states, while Kathmandu is the capital city of Nepal."
 },
 {
  "question": "Select the odd one out from the following: 52, 45, 26, 39.",
  "options": [
   "52",
   "45",
   "26",
   "39"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "26, 39 and 52 are multiples of 13, while 45 is not divisible by 13."
 },
 {
  "question": "Find the odd one out: Aluminium, Copper, Wood, Iron.",
  "options": [
   "Aluminium",
   "Copper",
   "Wood",
   "Iron"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Iron, Copper and Aluminium are metals, while Wood is not a metal."
 },
 {
  "question": "Select the odd one out from the following: OKG, NJF, PLI, MIE.",
  "options": [
   "OKG",
   "NJF",
   "PLI",
   "MIE"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "In MIE, NJF and OKG each letter steps back by 4 alphabet positions, while in PLI the steps back are 4 and then 3."
 },
 {
  "question": "Choose the term that is different from the rest: ADG, ORU, CFI, ILO.",
  "options": [
   "ADG",
   "ORU",
   "CFI",
   "ILO"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "CFI, ILO and ORU use only letters at alphabet positions divisible by 3, while ADG uses positions 1, 4 and 7."
 },
 {
  "question": "Select the odd one out from the following: Sulphuric acid, Sodium hydroxide, Hydrochloric acid, Nitric acid.",
  "options": [
   "Sulphuric acid",
   "Sodium hydroxide",
   "Hydrochloric acid",
   "Nitric acid"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Hydrochloric, Sulphuric and Nitric are acids, while Sodium hydroxide is a base."
 },
 {
  "question": "Find the odd one out: 25, 49, 63, 81.",
  "options": [
   "25",
   "49",
   "63",
   "81"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "25 = 5^2, 49 = 7^2 and 81 = 9^2 are perfect squares, while 63 is not a perfect square."
 },
 {
  "question": "Choose the term that is different from the rest: Truck, Car, Aeroplane, Bus.",
  "options": [
   "Truck",
   "Car",
   "Aeroplane",
   "Bus"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Car, Bus and Truck travel on roads, while an Aeroplane travels by air."
 },
 {
  "question": "Which one does not belong with the others: Himalayas, Alps, Andes, Nile?",
  "options": [
   "Himalayas",
   "Alps",
   "Andes",
   "Nile"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Himalayas, Alps and Andes are mountain ranges, while Nile is a river."
 },
 {
  "question": "Which one does not belong with the others: Troposphere, Lithosphere, Stratosphere, Mesosphere?",
  "options": [
   "Troposphere",
   "Lithosphere",
   "Stratosphere",
   "Mesosphere"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Troposphere, Stratosphere and Mesosphere are layers of the atmosphere, while Lithosphere is part of the Earth's crust and upper mantle."
 },
 {
  "question": "Choose the term that is different from the rest: ACG, CEI, DFL, BDH.",
  "options": [
   "ACG",
   "CEI",
   "DFL",
   "BDH"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "In ACG, BDH and CEI the alphabet positions step by +2 and then +4, while in DFL they step by +2 and +6."
 },
 {
  "question": "Choose the term that is different from the rest: Potato, Mango, Apple, Banana.",
  "options": [
   "Potato",
   "Mango",
   "Apple",
   "Banana"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Apple, Mango and Banana are fruits, while Potato is a vegetable."
 },
 {
  "question": "Choose the term that is different from the rest: 19, 28, 37, 45.",
  "options": [
   "19",
   "28",
   "37",
   "45"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The digits of 19, 28 and 37 each add up to 10, while the digits of 45 add up to 9."
 },
 {
  "question": "Find the odd one out: C, D, G, K.",
  "options": [
   "C",
   "D",
   "G",
   "K"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "C (3), G (7) and K (11) are at odd alphabet positions, while D (4) is at an even position."
 },
 {
  "question": "Find the odd one out: DICE, GONE, BCDE, FATE.",
  "options": [
   "DICE",
   "GONE",
   "BCDE",
   "FATE"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "DICE, FATE and GONE alternate consonant-vowel-consonant-vowel, while BCDE does not alternate."
 },
 {
  "question": "Select the odd one out from the following: Sodium, Lithium, Iron, Potassium.",
  "options": [
   "Sodium",
   "Lithium",
   "Iron",
   "Potassium"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Sodium, Potassium and Lithium are alkali metals, while Iron is a transition metal."
 },
 {
  "question": "Find the odd one out: Doctor, Teacher, Engineer, Hammer.",
  "options": [
   "Doctor",
   "Teacher",
   "Engineer",
   "Hammer"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Doctor, Teacher and Engineer are professions, while Hammer is a tool."
 },
 {
  "question": "Find the odd one out: 45, 15, 21, 27.",
  "options": [
   "45",
   "15",
   "21",
   "27"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "15, 21 and 45 are triangular numbers (5x6/2, 6x7/2, 9x10/2), while 27 is not a triangular number."
 },
 {
  "question": "Find the odd one out: AEI, FGH, BCD, KLM.",
  "options": [
   "AEI",
   "FGH",
   "BCD",
   "KLM"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "BCD, FGH and KLM consist only of consonants, while AEI consists only of vowels."
 },
 {
  "question": "Find the odd one out: AEI, EIO, BCD, IOU.",
  "options": [
   "AEI",
   "EIO",
   "BCD",
   "IOU"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "AEI, EIO and IOU consist only of vowels, while BCD consists only of consonants."
 },
 {
  "question": "Which one does not belong with the others: 42, 50, 30, 20?",
  "options": [
   "42",
   "50",
   "30",
   "20"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "20, 30 and 50 are multiples of 5, while 42 is not divisible by 5."
 },
 {
  "question": "Find the odd one out: Sri Lanka, Nepal, Bhutan, Afghanistan.",
  "options": [
   "Sri Lanka",
   "Nepal",
   "Bhutan",
   "Afghanistan"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Nepal, Bhutan and Afghanistan are landlocked countries, while Sri Lanka is an island country."
 },
 {
  "question": "Select the odd one out from the following: ABC, AIP, DIP, ADI.",
  "options": [
   "ABC",
   "AIP",
   "DIP",
   "ADI"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "ADI, DIP and AIP use only letters at perfect-square positions (1, 4, 9, 16), while ABC uses positions 1, 2 and 3."
 },
 {
  "question": "Choose the term that is different from the rest: 22, 44, 66, 58.",
  "options": [
   "22",
   "44",
   "66",
   "58"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "22, 44 and 66 are multiples of 11, while 58 is not divisible by 11."
 },
 {
  "question": "Choose the term that is different from the rest: 154, 462, 308, 392.",
  "options": [
   "154",
   "462",
   "308",
   "392"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "154, 308 and 462 are multiples of 77 (77x2, 77x4, 77x6), while 392 is not divisible by 77."
 },
 {
  "question": "Select the odd one out from the following: AZBY, ABYZ, EVFU, CXDW.",
  "options": [
   "AZBY",
   "ABYZ",
   "EVFU",
   "CXDW"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "In AZBY, CXDW and EVFU each pair of letters is a reverse-alphabet pair adding up to 27, while AB and YZ do not."
 },
 {
  "question": "Find the odd one out: 18, 28, 44, 20.",
  "options": [
   "18",
   "28",
   "44",
   "20"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "20, 28 and 44 are divisible by 4, while 18 is not divisible by 4."
 },
 {
  "question": "Select the odd one out from the following: ZYX, CHM, BFK, DJP.",
  "options": [
   "ZYX",
   "CHM",
   "BFK",
   "DJP"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "BFK, CHM and DJP are in alphabetical order, while ZYX is in reverse alphabetical order."
 },
 {
  "question": "Find the odd one out: ACE, GIK, BDF, ACF.",
  "options": [
   "ACE",
   "GIK",
   "BDF",
   "ACF"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "In ACE, BDF and GIK the middle letter is exactly midway between the other two in the alphabet, while in ACF it is not."
 },
 {
  "question": "Choose the term that is different from the rest: Dog, Horse, Cow, Sparrow.",
  "options": [
   "Dog",
   "Horse",
   "Cow",
   "Sparrow"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Dog, Cow and Horse are mammals, while Sparrow is a bird."
 },
 {
  "question": "Find the odd one out: Neuron, Platelets, White blood cells, Red blood cells.",
  "options": [
   "Neuron",
   "Platelets",
   "White blood cells",
   "Red blood cells"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Red blood cells, White blood cells and Platelets are components of blood, while a Neuron is a nerve cell."
 },
 {
  "question": "Which one does not belong with the others: Atlantic Ocean, Sahara, Indian Ocean, Pacific Ocean?",
  "options": [
   "Atlantic Ocean",
   "Sahara",
   "Indian Ocean",
   "Pacific Ocean"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Pacific, Atlantic and Indian are oceans, while Sahara is a desert."
 },
 {
  "question": "Find the odd one out: Tabla, Violin, Flute, Cricket.",
  "options": [
   "Tabla",
   "Violin",
   "Flute",
   "Cricket"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Tabla, Flute and Violin are musical instruments, while Cricket is a sport."
 },
 {
  "question": "Choose the term that is different from the rest: 12, 18, 26, 24.",
  "options": [
   "12",
   "18",
   "26",
   "24"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "12, 18 and 24 are each divisible by the sum of their digits (12/3, 18/9, 24/6), while 26 is not divisible by 2 + 6 = 8."
 },
 {
  "question": "Find the odd one out: KMN, HJL, BDF, FHJ.",
  "options": [
   "KMN",
   "HJL",
   "BDF",
   "FHJ"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "In BDF, FHJ and HJL each letter steps forward by 2 positions, while in KMN the steps are +2 and +1."
 },
 {
  "question": "Choose the term that is different from the rest: 32, 12, 52, 44.",
  "options": [
   "32",
   "12",
   "52",
   "44"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The digit sums of 12, 32 and 52 are 3, 5 and 7 (prime), while the digit sum of 44 is 8 (composite)."
 },
 {
  "question": "Which one does not belong with the others: Mouse, Keyboard, Monitor, Windows?",
  "options": [
   "Mouse",
   "Keyboard",
   "Monitor",
   "Windows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Monitor, Keyboard and Mouse are computer hardware, while Windows is operating-system software."
 },
 {
  "question": "Choose the term that is different from the rest: EGK, DFI, BDG, CEH.",
  "options": [
   "EGK",
   "DFI",
   "BDG",
   "CEH"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "In BDG, CEH and DFI the alphabet positions step by +2 and then +3, while in EGK they step by +2 and +2."
 },
 {
  "question": "Select the odd one out from the following: Jacket, Table, Trousers, Shirt.",
  "options": [
   "Jacket",
   "Table",
   "Trousers",
   "Shirt"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Shirt, Trousers and Jacket are garments, while Table is a piece of furniture."
 }
],
 "syllogism": [
 {
  "question": "Statements: No poppies are lotuses. All lotuses are magnolias. Some petunias are poppies. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some petunias are not lotuses.",
   "Some poppies are not magnolias.",
   "Some lotuses are not petunias.",
   "No poppies are magnolias."
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of petunias lying inside lotuses, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All designers are speakers. Some designers are not visitors. Conclusions: I. Some visitors are speakers. II. Some speakers are not visitors. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — visitors only; designers+speakers. Every statement holds there, yet \"Some visitors are speakers.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of speakers lying inside visitors, which the statements rule out."
 },
 {
  "question": "Statements: All pilots are nurses. All nurses are miners. Some miners are drivers. No drivers are pilots. Which of the following is a possibility consistent with the statements?",
  "options": [
   "All miners are nurses.",
   "No miners are drivers.",
   "No nurses are pilots.",
   "All drivers are pilots."
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — nurses+miners+drivers; nurses+miners+pilots. Every statement holds there and \"All miners are nurses.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: All bats are raccoons. All owls are bats. Some parrots are owls. Conclusions: I. All owls are raccoons. II. Some raccoons are not parrots. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows",
   "Only conclusion I follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I follows: breaking it would need a member of owls that is outside raccoons, which the statements rule out. Conclusion II does not follow: picture only these groups — parrots+owls+bats+raccoons. Every statement holds there, yet \"Some raccoons are not parrots.\" is false, so it is not forced."
 },
 {
  "question": "Statements: All beavers are tigers. No donkeys are beavers. Conclusions: I. All donkeys are tigers. II. Some tigers are not beavers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Neither conclusion I nor II follows",
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — donkeys only; beavers+tigers. Every statement holds there, yet \"All donkeys are tigers.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — donkeys only; beavers+tigers. Every statement holds there, yet \"Some tigers are not beavers.\" is false, so it is not forced."
 },
 {
  "question": "Statements: No tigers are beavers. All eagles are beavers. Some tigers are not eagles. Which of the following is a possibility consistent with the statements?",
  "options": [
   "All tigers are eagles.",
   "Some beavers are not eagles.",
   "Some tigers are beavers.",
   "Some tigers are eagles."
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — tigers only; beavers only; eagles+beavers. Every statement holds there and \"Some beavers are not eagles.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: All porcupines are hippopotamuses. No porcupines are wolves. Some hippopotamuses are wolves. Conclusions: I. Some wolves are not hippopotamuses. II. All wolves are hippopotamuses. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — porcupines+hippopotamuses; hippopotamuses+wolves. Every statement holds there, yet \"Some wolves are not hippopotamuses.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — porcupines+hippopotamuses; wolves only; hippopotamuses+wolves. Every statement holds there, yet \"All wolves are hippopotamuses.\" is false, so it is not forced."
 },
 {
  "question": "Statements: All critics are mentors. Only critics are reviewers. Conclusions: I. Some reviewers are mentors. II. All reviewers are mentors. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need no member common to reviewers and mentors, which the statements rule out. Conclusion II follows: breaking it would need a member of reviewers that is outside mentors, which the statements rule out."
 },
 {
  "question": "Statements: Some otters are cats. No otters are beavers. All cats are monkeys. Some monkeys are not beavers. Conclusions: I. It is possible that all otters are cats. II. It is possible that no monkeys are beavers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Neither conclusion I nor II follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Only conclusion I follows"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — otters+cats+monkeys; beavers only. Every statement holds there and \"All otters are cats.\" is true. It is not forced, but nothing rules it out. Conclusion II is possible: picture only these groups — otters+cats+monkeys; beavers only. Every statement holds there and \"No monkeys are beavers.\" is true. It is not forced, but nothing rules it out."
 },
 {
  "question": "Statements: All students are guards. Some students are not engineers. Some guards are boxers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some students are boxers.",
   "No engineers are boxers.",
   "All guards are boxers.",
   "Some guards are not engineers."
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of guards lying inside engineers, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some thinkers are inventors. No dreamers are volunteers. All thinkers are volunteers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some volunteers are inventors.",
   "No dreamers are inventors.",
   "Some inventors are not thinkers.",
   "All volunteers are inventors."
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need no member common to volunteers and inventors, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some listeners are delegates. All listeners are designers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some delegates are not listeners.",
   "Some listeners are not delegates.",
   "Some designers are delegates.",
   "All delegates are listeners."
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need no member common to designers and delegates, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some judges are bankers. No bankers are runners. All mechanics are judges. All runners are mechanics. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All mechanics are runners.",
   "Some mechanics are not runners.",
   "Some bankers are not judges.",
   "Some judges are not runners."
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The correct conclusion follows: breaking it would need every member of judges lying inside runners, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some pens are bicycles. Some pillows are not beads. All pillows are pens. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All bicycles are pens.",
   "No beads are bicycles.",
   "No beads are pens.",
   "Some pens are not beads."
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of pens lying inside beads, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All lilies are marigolds. No carnations are lilies. Conclusions: I. No carnations are marigolds. II. Some marigolds are not carnations. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — carnations+marigolds; lilies+marigolds. Every statement holds there, yet \"No carnations are marigolds.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of marigolds lying inside carnations, which the statements rule out."
 },
 {
  "question": "Statements: All artists are drivers. Some drivers are cooks. No cooks are cyclists. Some cyclists are not artists. Which of the following is a possibility consistent with the statements?",
  "options": [
   "Some drivers are cyclists.",
   "Some artists are not drivers.",
   "Some cooks are cyclists.",
   "All drivers are cyclists."
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — drivers+cyclists; drivers+cooks+artists. Every statement holds there and \"Some drivers are cyclists.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: No supporters are presenters. Some speakers are critics. All speakers are presenters. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some presenters are not speakers.",
   "Some supporters are not critics.",
   "Some speakers are not critics.",
   "Some speakers are not supporters."
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of speakers lying inside supporters, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some pens are shells. No shells are cups. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "No pens are cups.",
   "Some shells are not pens.",
   "Some pens are not cups.",
   "Some cups are not pens."
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need every member of pens lying inside cups, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All knives are cameras. Some mirrors are coins. No knives are coins. All mirrors are cameras. Which of the following is a possibility consistent with the statements?",
  "options": [
   "Some knives are coins.",
   "Some coins are not cameras.",
   "No cameras are mirrors.",
   "All knives are coins."
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — knives+cameras; coins only; cameras+mirrors+coins. Every statement holds there and \"Some coins are not cameras.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: All beginners are voters. Some mentors are voters. No mentors are collectors. Conclusions: I. Some collectors are not voters. II. All beginners are collectors. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — beginners+voters+mentors; voters+collectors. Every statement holds there, yet \"Some collectors are not voters.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — beginners+voters+mentors; collectors only. Every statement holds there, yet \"All beginners are collectors.\" is false, so it is not forced."
 },
 {
  "question": "Statements: All freesias are carnations. All freesias are violets. Some carnations are orchids. Conclusions: I. All orchids are carnations. II. Some freesias are not orchids. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — orchids only; freesias+carnations+violets+orchids. Every statement holds there, yet \"All orchids are carnations.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — freesias+carnations+violets+orchids. Every statement holds there, yet \"Some freesias are not orchids.\" is false, so it is not forced."
 },
 {
  "question": "Statements: Some pandas are dogs. All goats are pandas. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All pandas are goats.",
   "All pandas are dogs.",
   "No goats are dogs.",
   "Some pandas are goats."
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need no member common to pandas and goats, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All giraffes are otters. Some otters are rhinoceroses. No rhinoceroses are giraffes. Some sheep are not rhinoceroses. Conclusions: I. It is possible that all rhinoceroses are sheep. II. It is possible that no sheep are otters. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Neither conclusion I nor II follows",
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — sheep+rhinoceroses+otters; sheep+giraffes+otters. Every statement holds there and \"All rhinoceroses are sheep.\" is true. It is not forced, but nothing rules it out. Conclusion II is possible: picture only these groups — sheep only; rhinoceroses+otters; giraffes+otters. Every statement holds there and \"No sheep are otters.\" is true. It is not forced, but nothing rules it out."
 },
 {
  "question": "Statements: All geraniums are asters. Some geraniums are camellias. No peonies are asters. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some geraniums are not peonies.",
   "Some peonies are camellias.",
   "All geraniums are camellias.",
   "All asters are geraniums."
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of geraniums lying inside peonies, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some drivers are lawyers. All judges are drivers. Conclusions: I. Some drivers are judges. II. Some judges are lawyers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need no member common to drivers and judges, which the statements rule out. Conclusion II does not follow: picture only these groups — drivers+judges; drivers+lawyers. Every statement holds there, yet \"Some judges are lawyers.\" is false, so it is not forced."
 },
 {
  "question": "Statements: Some designers are researchers. No candidates are designers. All researchers are designers. All inventors are candidates. Which of the following is a possibility consistent with the statements?",
  "options": [
   "Some inventors are not candidates.",
   "All designers are researchers.",
   "Some candidates are researchers.",
   "All researchers are inventors."
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — inventors+candidates; designers+researchers. Every statement holds there and \"All designers are researchers.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: Some rings are not buckets. All lamps are rings. All pencils are lamps. Conclusions: I. Some lamps are not pencils. II. All lamps are pencils. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Neither conclusion I nor II follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — pencils+lamps+rings; buckets only. Every statement holds there, yet \"Some lamps are not pencils.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — pencils+lamps+rings; lamps+rings+buckets. Every statement holds there, yet \"All lamps are pencils.\" is false, so it is not forced."
 },
 {
  "question": "Statements: Some speakers are not candidates. All speakers are beginners. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some beginners are not candidates.",
   "Some beginners are not speakers.",
   "All candidates are beginners.",
   "No speakers are candidates."
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need every member of beginners lying inside candidates, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: No thinkers are beginners. Some workers are organisers. No organisers are thinkers. All beginners are workers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some workers are not thinkers.",
   "Some workers are not organisers.",
   "Some workers are not beginners.",
   "Some thinkers are not workers."
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The correct conclusion follows: breaking it would need every member of workers lying inside thinkers, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All researchers are mentors. No delegates are mentors. Some researchers are not delegates. Conclusions: I. Some mentors are not researchers. II. No researchers are delegates. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — delegates only; researchers+mentors. Every statement holds there, yet \"Some mentors are not researchers.\" is false, so it is not forced. Conclusion II follows: breaking it would need a member belonging to both researchers and delegates, which the statements rule out."
 },
 {
  "question": "Statements: All beavers are horses. All otters are horses. Some beavers are not otters. Conclusions: I. Some horses are not otters. II. Some otters are horses. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I follows: breaking it would need every member of horses lying inside otters, which the statements rule out. Conclusion II follows: breaking it would need no member common to otters and horses, which the statements rule out."
 },
 {
  "question": "Statements: Some shells are chairs. No hats are shells. Conclusions: I. Some chairs are not hats. II. Some hats are not chairs. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need every member of chairs lying inside hats, which the statements rule out. Conclusion II does not follow: picture only these groups — hats+chairs; shells+chairs. Every statement holds there, yet \"Some hats are not chairs.\" is false, so it is not forced."
 },
 {
  "question": "Statements: All necklaces are blankets. No chairs are necklaces. Some coins are chairs. Some blankets are not coins. Conclusions: I. It is possible that some chairs are blankets. II. It is possible that all necklaces are coins. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Neither conclusion I nor II follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Only conclusion I follows"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — necklaces+blankets; chairs+blankets+coins. Every statement holds there and \"Some chairs are blankets.\" is true. It is not forced, but nothing rules it out. Conclusion II is possible: picture only these groups — blankets only; chairs+coins; necklaces+blankets+coins. Every statement holds there and \"All necklaces are coins.\" is true. It is not forced, but nothing rules it out."
 },
 {
  "question": "Statements: All squirrels are penguins. Some squirrels are bears. No bears are horses. Conclusions: I. Some horses are penguins. II. Some penguins are not squirrels. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — horses only; bears+squirrels+penguins. Every statement holds there, yet \"Some horses are penguins.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — horses only; bears+squirrels+penguins. Every statement holds there, yet \"Some penguins are not squirrels.\" is false, so it is not forced."
 },
 {
  "question": "Statements: No organisers are mentors. Some leaders are organisers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some leaders are not mentors.",
   "All mentors are leaders.",
   "All leaders are organisers.",
   "No leaders are mentors."
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need every member of leaders lying inside mentors, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some leopards are sheep. Some hedgehogs are camels. Only sheep are hedgehogs. All camels are leopards. Conclusions: I. It is possible that some camels are not hedgehogs. II. It is possible that no camels are leopards. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow",
   "Only conclusion I follows",
   "Only conclusion II follows"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — camels+leopards; sheep+hedgehogs+camels+leopards. Every statement holds there and \"Some camels are not hedgehogs.\" is true. It is not forced, but nothing rules it out. Conclusion II is not possible: it would need no member belonging to both camels and leopards, which the statements rule out."
 },
 {
  "question": "Statements: All lilies are freesias. Some asters are lilies. Some chrysanthemums are asters. Conclusions: I. Some asters are freesias. II. All freesias are lilies. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Only conclusion I follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I follows: breaking it would need no member common to asters and freesias, which the statements rule out. Conclusion II does not follow: picture only these groups — chrysanthemums+asters+freesias; asters+lilies+freesias. Every statement holds there, yet \"All freesias are lilies.\" is false, so it is not forced."
 },
 {
  "question": "Statements: Some raccoons are moles. No moles are foxes. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All raccoons are moles.",
   "Some moles are not raccoons.",
   "No raccoons are foxes.",
   "Some raccoons are not foxes."
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need every member of raccoons lying inside foxes, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some hyacinths are daisies. All freesias are hyacinths. No roses are daisies. Some roses are not freesias. Conclusions: I. Some hyacinths are not roses. II. All hyacinths are daisies. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Only conclusion I follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Conclusion I follows: breaking it would need every member of hyacinths lying inside roses, which the statements rule out. Conclusion II does not follow: picture only these groups — roses+hyacinths; freesias+hyacinths+daisies. Every statement holds there, yet \"All hyacinths are daisies.\" is false, so it is not forced."
 },
 {
  "question": "Statements: Some thinkers are not beginners. All thinkers are designers. Some designers are researchers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some designers are not beginners.",
   "All beginners are designers.",
   "All researchers are thinkers.",
   "No thinkers are beginners."
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of designers lying inside beginners, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: No explorers are trainees. All organisers are leaders. Some leaders are explorers. Conclusions: I. No organisers are explorers. II. All organisers are trainees. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — organisers+leaders+explorers; trainees only. Every statement holds there, yet \"No organisers are explorers.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — organisers+leaders+explorers; trainees only. Every statement holds there, yet \"All organisers are trainees.\" is false, so it is not forced."
 },
 {
  "question": "Statements: All owls are rhinoceroses. Some owls are bats. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some rhinoceroses are bats.",
   "All bats are owls.",
   "All rhinoceroses are bats.",
   "Some rhinoceroses are not owls."
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need no member common to rhinoceroses and bats, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some plumbers are not weavers. No plumbers are scholars. All weavers are scholars. Conclusions: I. It is possible that some scholars are not weavers. II. It is possible that all scholars are weavers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — plumbers only; scholars only; weavers+scholars. Every statement holds there and \"Some scholars are not weavers.\" is true. It is not forced, but nothing rules it out. Conclusion II is possible: picture only these groups — plumbers only; weavers+scholars. Every statement holds there and \"All scholars are weavers.\" is true. It is not forced, but nothing rules it out."
 },
 {
  "question": "Statements: All bracelets are pens. Some bracelets are pillows. No pillows are scarves. Conclusions: I. All pens are pillows. II. Some bracelets are not scarves. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — scarves+pens; pillows+bracelets+pens. Every statement holds there, yet \"All pens are pillows.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of bracelets lying inside scarves, which the statements rule out."
 },
 {
  "question": "Statements: All azaleas are poppies. No poppies are roses. Conclusions: I. All poppies are azaleas. II. No azaleas are roses. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — poppies only; azaleas+poppies; roses only. Every statement holds there, yet \"All poppies are azaleas.\" is false, so it is not forced. Conclusion II follows: breaking it would need a member belonging to both azaleas and roses, which the statements rule out."
 },
 {
  "question": "Statements: Some bats are bears. No penguins are bears. Some penguins are not horses. All horses are bats. Conclusions: I. It is possible that some penguins are bats. II. It is possible that all bears are penguins. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows",
   "Only conclusion II follows",
   "Only conclusion I follows"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — penguins+bats; horses+bats+bears. Every statement holds there and \"Some penguins are bats.\" is true. It is not forced, but nothing rules it out. Conclusion II is not possible: it would need every member of bears to lie inside penguins, which the statements rule out."
 },
 {
  "question": "Statements: All raccoons are bats. No hippopotamuses are bats. Some raccoons are dogs. Conclusions: I. All dogs are bats. II. Some bats are not raccoons. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — hippopotamuses+dogs; bats+raccoons+dogs. Every statement holds there, yet \"All dogs are bats.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — hippopotamuses only; bats+raccoons+dogs. Every statement holds there, yet \"Some bats are not raccoons.\" is false, so it is not forced."
 },
 {
  "question": "Statements: All umbrellas are ropes. All umbrellas are books. Conclusions: I. All books are ropes. II. Some ropes are books. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — books only; umbrellas+ropes+books. Every statement holds there, yet \"All books are ropes.\" is false, so it is not forced. Conclusion II follows: breaking it would need no member common to ropes and books, which the statements rule out."
 },
 {
  "question": "Statements: Some shoes are curtains. Only plates are shoes. Some bottles are curtains. All plates are bottles. Conclusions: I. It is possible that some bottles are not shoes. II. It is possible that some shoes are not plates. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — bottles only; plates+shoes+bottles+curtains. Every statement holds there and \"Some bottles are not shoes.\" is true. It is not forced, but nothing rules it out. Conclusion II is not possible: it would need a member of shoes that is outside plates, which the statements rule out."
 },
 {
  "question": "Statements: All travellers are winners. All supporters are travellers. Some researchers are supporters. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All winners are researchers.",
   "All winners are travellers.",
   "Some researchers are winners.",
   "Some supporters are not researchers."
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need no member common to researchers and winners, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: No dancers are artists. Some gardeners are cooks. All artists are gardeners. Conclusions: I. All cooks are gardeners. II. Some cooks are not artists. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — dancers+cooks; artists+gardeners+cooks. Every statement holds there, yet \"All cooks are gardeners.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — dancers only; artists+gardeners+cooks. Every statement holds there, yet \"Some cooks are not artists.\" is false, so it is not forced."
 },
 {
  "question": "Statements: Only lions are cheetahs. All lions are monkeys. Conclusions: I. Some cheetahs are monkeys. II. All cheetahs are monkeys. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need no member common to cheetahs and monkeys, which the statements rule out. Conclusion II follows: breaking it would need a member of cheetahs that is outside monkeys, which the statements rule out."
 },
 {
  "question": "Statements: No farmers are mechanics. All miners are judges. Some judges are farmers. Some mechanics are not miners. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some miners are not farmers.",
   "Some judges are not mechanics.",
   "No farmers are miners.",
   "Some farmers are not miners."
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The correct conclusion follows: breaking it would need every member of judges lying inside mechanics, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some cyclists are not mechanics. All cooks are soldiers. All soldiers are cyclists. Conclusions: I. Some cooks are cyclists. II. All cooks are cyclists. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I follows: breaking it would need no member common to cooks and cyclists, which the statements rule out. Conclusion II follows: breaking it would need a member of cooks that is outside cyclists, which the statements rule out."
 },
 {
  "question": "Statements: No goats are horses. No foxes are goats. Conclusions: I. Some foxes are not goats. II. Some horses are not goats. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need every member of foxes lying inside goats, which the statements rule out. Conclusion II follows: breaking it would need every member of horses lying inside goats, which the statements rule out."
 },
 {
  "question": "Statements: No rabbits are owls. All rabbits are donkeys. Some donkeys are foxes. Some foxes are owls. Which of the following is a possibility consistent with the statements?",
  "options": [
   "All owls are rabbits.",
   "Some rabbits are not donkeys.",
   "No rabbits are donkeys.",
   "Some rabbits are foxes."
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — rabbits+donkeys+foxes; foxes+owls. Every statement holds there and \"Some rabbits are foxes.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: All carpenters are officers. Some writers are carpenters. All officers are poets. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some writers are not officers.",
   "All poets are writers.",
   "All officers are carpenters.",
   "Some writers are officers."
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need no member common to writers and officers, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: No trainees are experts. Some experts are researchers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some experts are not researchers.",
   "Some researchers are not experts.",
   "All experts are researchers.",
   "Some researchers are not trainees."
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need every member of researchers lying inside trainees, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All organisers are visitors. Some speakers are organisers. No speakers are researchers. Some visitors are not researchers. Conclusions: I. No visitors are researchers. II. Some speakers are visitors. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Conclusion I does not follow: picture only these groups — speakers+organisers+visitors; visitors+researchers. Every statement holds there, yet \"No visitors are researchers.\" is false, so it is not forced. Conclusion II follows: breaking it would need no member common to speakers and visitors, which the statements rule out."
 },
 {
  "question": "Statements: Some scarves are umbrellas. All curtains are scarves. No umbrellas are books. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some scarves are not books.",
   "No scarves are books.",
   "No curtains are books.",
   "All scarves are umbrellas."
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of scarves lying inside books, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All candles are tables. No umbrellas are bicycles. All tables are umbrellas. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All umbrellas are tables.",
   "All tables are candles.",
   "Some candles are not bicycles.",
   "All umbrellas are candles."
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of candles lying inside bicycles, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Only painters are guards. Some guards are swimmers. Conclusions: I. All painters are swimmers. II. Some painters are swimmers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — painters only; painters+guards+swimmers. Every statement holds there, yet \"All painters are swimmers.\" is false, so it is not forced. Conclusion II follows: breaking it would need no member common to painters and swimmers, which the statements rule out."
 },
 {
  "question": "Statements: All kangaroos are giraffes. No giraffes are bears. All beavers are bears. Some bears are beavers. Conclusions: I. Some kangaroos are not bears. II. No kangaroos are bears. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Conclusion I follows: breaking it would need every member of kangaroos lying inside bears, which the statements rule out. Conclusion II follows: breaking it would need a member belonging to both kangaroos and bears, which the statements rule out."
 },
 {
  "question": "Statements: Some delegates are editors. All finalists are delegates. No observers are finalists. Conclusions: I. All delegates are editors. II. Some delegates are not observers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — finalists+delegates; observers+delegates+editors. Every statement holds there, yet \"All delegates are editors.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of delegates lying inside observers, which the statements rule out."
 },
 {
  "question": "Statements: Some potters are not teachers. All potters are bakers. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some potters are teachers.",
   "No teachers are bakers.",
   "Some bakers are not teachers.",
   "Some teachers are not bakers."
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need every member of bakers lying inside teachers, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All camels are leopards. Some leopards are elephants. No beavers are camels. Some elephants are beavers. Conclusions: I. Some elephants are not leopards. II. All camels are elephants. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Conclusion I does not follow: picture only these groups — leopards+elephants+beavers; leopards+camels. Every statement holds there, yet \"Some elephants are not leopards.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — leopards+elephants+beavers; leopards+camels. Every statement holds there, yet \"All camels are elephants.\" is false, so it is not forced."
 },
 {
  "question": "Statements: All visitors are thinkers. No thinkers are critics. Some critics are experts. Conclusions: I. All critics are experts. II. Some experts are not visitors. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — visitors+thinkers; critics only; critics+experts. Every statement holds there, yet \"All critics are experts.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of experts lying inside visitors, which the statements rule out."
 },
 {
  "question": "Statements: All magnolias are petunias. All petunias are marigolds. Conclusions: I. Some petunias are not magnolias. II. All magnolias are marigolds. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — magnolias+petunias+marigolds. Every statement holds there, yet \"Some petunias are not magnolias.\" is false, so it is not forced. Conclusion II follows: breaking it would need a member of magnolias that is outside marigolds, which the statements rule out."
 },
 {
  "question": "Statements: Some leopards are beavers. All leopards are moles. Some moles are goats. No beavers are goats. Conclusions: I. Some moles are not beavers. II. Some moles are not goats. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Both conclusions I and II follow",
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Conclusion I follows: breaking it would need every member of moles lying inside beavers, which the statements rule out. Conclusion II follows: breaking it would need every member of moles lying inside goats, which the statements rule out."
 },
 {
  "question": "Statements: No organisers are finalists. Some helpers are finalists. Only helpers are organisers. Conclusions: I. Some helpers are not finalists. II. Some helpers are not organisers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Conclusion I follows: breaking it would need every member of helpers lying inside finalists, which the statements rule out. Conclusion II follows: breaking it would need every member of helpers lying inside organisers, which the statements rule out."
 },
 {
  "question": "Statements: All painters are cyclists. Some cyclists are nurses. No judges are painters. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some judges are nurses.",
   "Some cyclists are not judges.",
   "No judges are cyclists.",
   "Some painters are not nurses."
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of cyclists lying inside judges, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some elephants are cats. All sheep are elephants. Conclusions: I. All cats are sheep. II. Some elephants are sheep. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — elephants+sheep; elephants+cats. Every statement holds there, yet \"All cats are sheep.\" is false, so it is not forced. Conclusion II follows: breaking it would need no member common to elephants and sheep, which the statements rule out."
 },
 {
  "question": "Statements: Some clocks are coins. Some keys are watches. All watches are clocks. Only coins are keys. Conclusions: I. It is possible that no watches are clocks. II. It is possible that some watches are not keys. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Only conclusion I follows"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Conclusion I is not possible: it would need no member belonging to both watches and clocks, which the statements rule out. Conclusion II is possible: picture only these groups — watches+clocks; coins+keys+watches+clocks. Every statement holds there and \"Some watches are not keys.\" is true. It is not forced, but nothing rules it out."
 },
 {
  "question": "Statements: All mechanics are weavers. Some swimmers are painters. Some painters are mechanics. Conclusions: I. Some painters are weavers. II. Some mechanics are not painters. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows",
   "Only conclusion I follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I follows: breaking it would need no member common to painters and weavers, which the statements rule out. Conclusion II does not follow: picture only these groups — swimmers+painters+mechanics+weavers. Every statement holds there, yet \"Some mechanics are not painters.\" is false, so it is not forced."
 },
 {
  "question": "Statements: No beginners are editors. Some collectors are not beginners. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All collectors are editors.",
   "All beginners are collectors.",
   "Some editors are not beginners.",
   "All editors are collectors."
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need every member of editors lying inside beginners, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: No players are writers. Some sculptors are writers. All players are sculptors. Some writers are boxers. Which of the following is a possibility consistent with the statements?",
  "options": [
   "All players are writers.",
   "All writers are sculptors.",
   "All sculptors are writers.",
   "All boxers are players."
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — players+sculptors; sculptors+writers+boxers. Every statement holds there and \"All writers are sculptors.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: Some bats are eagles. All eagles are zebras. Some buffaloes are bats. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some eagles are not buffaloes.",
   "All buffaloes are zebras.",
   "Some bats are not buffaloes.",
   "Some bats are zebras."
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need no member common to bats and zebras, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Only hibiscuses are peonies. Some peonies are marigolds. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All hibiscuses are marigolds.",
   "Some peonies are not marigolds.",
   "Some hibiscuses are marigolds.",
   "All hibiscuses are peonies."
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need no member common to hibiscuses and marigolds, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some presenters are leaders. Some leaders are editors. No participants are leaders. All participants are presenters. Which of the following is a possibility consistent with the statements?",
  "options": [
   "All presenters are leaders.",
   "All leaders are participants.",
   "All presenters are participants.",
   "Some presenters are editors."
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The correct option is possible: picture only these groups — participants+presenters; presenters+leaders+editors. Every statement holds there and \"Some presenters are editors.\" is true. It is not forced, but nothing rules it out. Each of the other three contradicts the statements in every possible picture."
 },
 {
  "question": "Statements: Some cyclists are not tailors. All tailors are mechanics. All cyclists are mechanics. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "No cyclists are tailors.",
   "All mechanics are cyclists.",
   "Some mechanics are not cyclists.",
   "Some mechanics are not tailors."
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of mechanics lying inside tailors, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some bats are leopards. All bats are monkeys. No leopards are wolves. Conclusions: I. All leopards are monkeys. II. Some leopards are monkeys. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows",
   "Only conclusion II follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — leopards only; wolves only; leopards+bats+monkeys. Every statement holds there, yet \"All leopards are monkeys.\" is false, so it is not forced. Conclusion II follows: breaking it would need no member common to leopards and monkeys, which the statements rule out."
 },
 {
  "question": "Statements: Some begonias are poppies. All geraniums are begonias. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All begonias are geraniums.",
   "Some geraniums are begonias.",
   "Some begonias are not geraniums.",
   "Some geraniums are poppies."
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "The correct conclusion follows: breaking it would need no member common to geraniums and begonias, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All helpers are readers. Some presenters are speakers. No speakers are helpers. All readers are presenters. Conclusions: I. No readers are speakers. II. Some presenters are not helpers. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows",
   "Only conclusion II follows"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Conclusion I does not follow: picture only these groups — readers+presenters+speakers; readers+presenters+helpers. Every statement holds there, yet \"No readers are speakers.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of presenters lying inside helpers, which the statements rule out."
 },
 {
  "question": "Statements: All owls are monkeys. Some owls are not wolves. No wolves are monkeys. Conclusions: I. All monkeys are owls. II. Some monkeys are not owls. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Neither conclusion I nor II follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — wolves only; monkeys only; owls+monkeys. Every statement holds there, yet \"All monkeys are owls.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — wolves only; owls+monkeys. Every statement holds there, yet \"Some monkeys are not owls.\" is false, so it is not forced."
 },
 {
  "question": "Statements: Some elephants are wolves. All horses are elephants. Conclusions: I. Some horses are elephants. II. Some elephants are not horses. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need no member common to horses and elephants, which the statements rule out. Conclusion II does not follow: picture only these groups — horses+elephants+wolves. Every statement holds there, yet \"Some elephants are not horses.\" is false, so it is not forced."
 },
 {
  "question": "Statements: No eagles are donkeys. Some goats are not moles. Some moles are eagles. All donkeys are goats. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All moles are eagles.",
   "Some goats are not donkeys.",
   "Some moles are not donkeys.",
   "No goats are moles."
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The correct conclusion follows: breaking it would need every member of moles lying inside donkeys, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some buffaloes are leopards. All owls are dogs. All owls are buffaloes. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "All leopards are owls.",
   "Some buffaloes are dogs.",
   "Some dogs are not owls.",
   "All owls are leopards."
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need no member common to buffaloes and dogs, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All hibiscuses are sunflowers. All sunflowers are petunias. Conclusions: I. Some petunias are not sunflowers. II. All hibiscuses are petunias. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — hibiscuses+sunflowers+petunias. Every statement holds there, yet \"Some petunias are not sunflowers.\" is false, so it is not forced. Conclusion II follows: breaking it would need a member of hibiscuses that is outside petunias, which the statements rule out."
 },
 {
  "question": "Statements: Some daffodils are camellias. All petunias are chrysanthemums. No camellias are petunias. Some chrysanthemums are daffodils. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some chrysanthemums are not camellias.",
   "Some chrysanthemums are not daffodils.",
   "Some petunias are not daffodils.",
   "All chrysanthemums are daffodils."
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The correct conclusion follows: breaking it would need every member of chrysanthemums lying inside camellias, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All bracelets are pens. Some scarves are curtains. All bracelets are scarves. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some curtains are not scarves.",
   "Some scarves are pens.",
   "Some scarves are not curtains.",
   "Some pens are not bracelets."
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need no member common to scarves and pens, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Some lions are parrots. All buffaloes are penguins. No penguins are lions. Conclusions: I. All penguins are parrots. II. Some lions are not buffaloes. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows",
   "Only conclusion II follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — buffaloes+penguins; lions+parrots. Every statement holds there, yet \"All penguins are parrots.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of lions lying inside buffaloes, which the statements rule out."
 },
 {
  "question": "Statements: All poppies are orchids. No freesias are poppies. Conclusions: I. All orchids are poppies. II. Some orchids are not freesias. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Conclusion I does not follow: picture only these groups — freesias+orchids; poppies+orchids. Every statement holds there, yet \"All orchids are poppies.\" is false, so it is not forced. Conclusion II follows: breaking it would need every member of orchids lying inside freesias, which the statements rule out."
 },
 {
  "question": "Statements: Some ropes are buckets. All forks are ropes. No boxes are forks. Some buckets are boxes. Conclusions: I. It is possible that some buckets are not ropes. II. It is possible that some forks are not ropes. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion II follows",
   "Neither conclusion I nor II follows",
   "Both conclusions I and II follow",
   "Only conclusion I follows"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Conclusion I is possible: picture only these groups — buckets+boxes; ropes+buckets+forks. Every statement holds there and \"Some buckets are not ropes.\" is true. It is not forced, but nothing rules it out. Conclusion II is not possible: it would need a member of forks that is outside ropes, which the statements rule out."
 },
 {
  "question": "Statements: All asters are violets. Some violets are not irises. All lotuses are asters. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "No violets are irises.",
   "Some lotuses are violets.",
   "All irises are lotuses.",
   "All violets are lotuses."
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need no member common to lotuses and violets, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: No wolves are giraffes. No foxes are wolves. Conclusions: I. Some wolves are not foxes. II. Some wolves are not giraffes. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need every member of wolves lying inside foxes, which the statements rule out. Conclusion II follows: breaking it would need every member of wolves lying inside giraffes, which the statements rule out."
 },
 {
  "question": "Statements: No horses are goats. Some foxes are goats. All horses are foxes. Some goats are pandas. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some foxes are not pandas.",
   "All foxes are pandas.",
   "Some pandas are not horses.",
   "All horses are pandas."
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The correct conclusion follows: breaking it would need every member of pandas lying inside horses, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: All petunias are tulips. Only daffodils are petunias. No tulips are gardenias. Which of the following conclusions definitely follows from the statements?",
  "options": [
   "Some petunias are not gardenias.",
   "Some gardenias are not daffodils.",
   "All daffodils are tulips.",
   "All tulips are daffodils."
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The correct conclusion follows: breaking it would need every member of petunias lying inside gardenias, which the statements rule out. The other three are not forced: each can fail in some picture that satisfies the statements."
 },
 {
  "question": "Statements: Only lawyers are pilots. Some pilots are nurses. Conclusions: I. Some lawyers are nurses. II. Some lawyers are pilots. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows",
   "Neither conclusion I nor II follows"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Conclusion I follows: breaking it would need no member common to lawyers and nurses, which the statements rule out. Conclusion II follows: breaking it would need no member common to lawyers and pilots, which the statements rule out."
 },
 {
  "question": "Statements: All helpers are experts. No helpers are dreamers. Some voters are dreamers. All voters are experts. Conclusions: I. It is possible that no helpers are experts. II. It is possible that no experts are voters. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Neither conclusion I nor II follows",
   "Only conclusion I follows",
   "Both conclusions I and II follow",
   "Only conclusion II follows"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Conclusion I is not possible: it would need no member belonging to both helpers and experts, which the statements rule out. Conclusion II is not possible: it would need no member belonging to both experts and voters, which the statements rule out."
 },
 {
  "question": "Statements: Only buckets are pens. All pens are necklaces. No necklaces are scarves. Conclusions: I. Some necklaces are not buckets. II. All necklaces are buckets. Which conclusion(s) follow(s) from the statements?",
  "options": [
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow",
   "Neither conclusion I nor II follows"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Conclusion I does not follow: picture only these groups — buckets+pens+necklaces; scarves only. Every statement holds there, yet \"Some necklaces are not buckets.\" is false, so it is not forced. Conclusion II does not follow: picture only these groups — necklaces only; buckets+pens+necklaces; scarves only. Every statement holds there, yet \"All necklaces are buckets.\" is false, so it is not forced."
 }
],
 "ranking": [
 {
  "question": "Eight friends — George, Suresh, Janvi, Sneha, Indu, Varun, Bina and Asha — sit in a row facing north. Bina sits immediately to the right of Indu. Bina and Asha are neighbours. Sneha sits second to the right of Bina. Suresh sits second to the left of Indu. Sneha sits immediately to the left of Varun. Suresh and Janvi are neighbours. George sits immediately to the left of Suresh. Who sits immediately to the right of Suresh?",
  "options": [
   "Indu",
   "Bina",
   "Janvi",
   "Asha"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: George, Suresh, Janvi, Indu, Bina, Asha, Sneha, Varun. Hence the answer is Janvi."
 },
 {
  "question": "Eight friends — Kamala, Seema, Fatima, Kunal, Revathi, Bina, Indu and Kirti — sit in a row facing north. Kirti sits immediately to the left of Kunal. Bina sits immediately to the right of Kamala. Seema sits immediately to the right of Indu. Revathi and Fatima are neighbours. Kunal and Kamala are neighbours. Seema sits second to the left of Fatima. Fatima sits at the right end of the row. Who sits second to the left of Seema?",
  "options": [
   "Bina",
   "Indu",
   "Kirti",
   "Kamala"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: Kirti, Kunal, Kamala, Bina, Indu, Seema, Revathi, Fatima. Hence the answer is Bina."
 },
 {
  "question": "In a row of 50 persons, Pranav is 24th from the left end and Indu is 5th from the right end. If Pranav is to the left of Indu, how many persons stand between Pranav and Indu?",
  "options": [
   "23",
   "20",
   "22",
   "21"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Indu's position from the left = 50 - 5 + 1 = 46. Persons between them = 46 - 24 - 1 = 21."
 },
 {
  "question": "Eight friends — Rekha, Gaurav, Maya, Pavithra, Ritu, Nikita, Ishita and Aditya — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Ishita sits immediately to the left of Pavithra. Ritu sits immediately to the right of Pavithra. Rekha sits immediately to the left of Aditya. Maya and Nikita are neighbours. Aditya sits immediately to the left of Gaurav. Ritu and Nikita are neighbours. Who sits immediately to the right of Ritu?",
  "options": [
   "Ishita",
   "Nikita",
   "Pavithra",
   "Maya"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Rekha → Maya → Nikita → Ritu → Pavithra → Ishita → Gaurav → Aditya (and back to Rekha). Facing the centre, a person's left is the clockwise direction. Hence the answer is Nikita."
 },
 {
  "question": "Seven students — Bina, Anita, Chitra, Shreya, Kiran, Neha and Suraj — have different heights. Kiran is immediately taller than Shreya. Chitra is immediately taller than Kiran. Neha is immediately taller than Bina. Anita and Chitra are consecutive in the height order. Shreya and Suraj are consecutive in the height order. Bina is 2 places below Suraj in the height order. How many persons are taller than Bina?",
  "options": [
   "8",
   "7",
   "6",
   "5"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (tallest to shortest): Anita > Chitra > Kiran > Shreya > Suraj > Neha > Bina. Hence the answer is 6."
 },
 {
  "question": "In a merit list, Deepak is 15th from the top and 38th from the bottom. How many candidates are there in the list?",
  "options": [
   "53",
   "52",
   "51",
   "54"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total candidates = 15 + 38 - 1 = 52, subtracting 1 because Deepak is counted from both ends."
 },
 {
  "question": "In a class of 26 students, Seema ranks 14th from the bottom. What is the rank of Seema from the top?",
  "options": [
   "14",
   "15",
   "12",
   "13"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Rank from top = total - rank from bottom + 1 = 26 - 14 + 1 = 13."
 },
 {
  "question": "Seven friends — Sunita, Zainab, Varun, Mohit, Priya, Jaya and Janvi — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Varun sits immediately to the right of Priya. Jaya sits immediately to the left of Sunita. Jaya sits third to the left of Varun. Mohit sits immediately to the right of Janvi. Mohit sits second to the right of Zainab. Who sits immediately to the right of Zainab?",
  "options": [
   "Janvi",
   "Mohit",
   "Jaya",
   "Sunita"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Zainab → Varun → Priya → Sunita → Jaya → Mohit → Janvi (and back to Zainab). Facing the centre, a person's left is the clockwise direction. Hence the answer is Janvi."
 },
 {
  "question": "Four friends — Sunil, Ravi, Chitra and Rohan — have different ages. Ravi is immediately older than Rohan. Sunil and Chitra are consecutive in the age order. Sunil is 2 places below Ravi in the age order. Who is the youngest?",
  "options": [
   "Ravi",
   "Chitra",
   "Sunil",
   "Rohan"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "The clues give a unique order (oldest to youngest): Ravi > Rohan > Sunil > Chitra. Hence the answer is Chitra."
 },
 {
  "question": "Four friends — Rahul, Janvi, Bhavna and Vaishnavi — sit in a row facing north. Vaishnavi sits immediately to the right of Rahul. Vaishnavi sits immediately to the left of Janvi. Bhavna and Rahul are neighbours. Who sits at the left end of the row?",
  "options": [
   "Janvi",
   "Vaishnavi",
   "Rahul",
   "Bhavna"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The clues give a unique arrangement. From left to right: Bhavna, Rahul, Vaishnavi, Janvi. Hence the answer is Bhavna."
 },
 {
  "question": "Seven students — Rohan, Fatima, Mukesh, Aditi, Sneha, Imran and Anand — have different heights. Anand is immediately taller than Imran. Aditi is immediately taller than Fatima. Imran is 2 places below Fatima in the height order. Rohan is immediately taller than Sneha. Rohan is 2 places below Anand in the height order. Fatima is 2 places below Mukesh in the height order. Who is the third tallest?",
  "options": [
   "Imran",
   "Fatima",
   "Rohan",
   "Mukesh"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (tallest to shortest): Mukesh > Aditi > Fatima > Anand > Imran > Rohan > Sneha. Hence the answer is Fatima."
 },
 {
  "question": "Eight friends — Anita, Imran, Anil, Lakshmi, Shankar, Malini, Ashwin and Rani — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Anita sits immediately to the right of Anil. Anil and Rani are neighbours. Shankar sits immediately to the right of Lakshmi. Malini sits second to the right of Anita. Shankar sits immediately to the left of Rani. Anil and Ashwin sit opposite each other. Who sits second to the left of Ashwin?",
  "options": [
   "Imran",
   "Anil",
   "Rani",
   "Anita"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Imran → Anita → Anil → Rani → Shankar → Lakshmi → Ashwin → Malini (and back to Imran). Facing the centre, a person's left is the clockwise direction. Hence the answer is Imran."
 },
 {
  "question": "Seven persons — Varun, Jyoti, Deepak, Vidya, Rajesh, Vimala and Thomas — have different weights. Thomas is immediately heavier than Vimala. Vimala is immediately heavier than Deepak. Deepak is immediately heavier than Jyoti. Vidya and Rajesh are consecutive in the weight order. Varun is the lightest. Rajesh is immediately heavier than Thomas. Who is the sixth heaviest?",
  "options": [
   "Jyoti",
   "Deepak",
   "Vimala",
   "Varun"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (heaviest to lightest): Vidya > Rajesh > Thomas > Vimala > Deepak > Jyoti > Varun. Hence the answer is Jyoti."
 },
 {
  "question": "In a merit list, Hema is 9th from the top and 18th from the bottom. How many candidates are there in the list?",
  "options": [
   "25",
   "26",
   "28",
   "27"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total candidates = 9 + 18 - 1 = 26, subtracting 1 because Hema is counted from both ends."
 },
 {
  "question": "Seven friends — Chitra, Ramesh, Yash, Deepa, Anand, Lakshmi and Ajay — sit in a row facing north. Deepa sits immediately to the right of Yash. Anand sits immediately to the right of Ramesh. Anand sits immediately to the left of Chitra. Ajay and Lakshmi are neighbours. Chitra sits second to the left of Lakshmi. Deepa sits second to the right of Lakshmi. Who sits immediately to the left of Yash?",
  "options": [
   "Deepa",
   "Ajay",
   "Lakshmi",
   "Chitra"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: Ramesh, Anand, Chitra, Ajay, Lakshmi, Yash, Deepa. Hence the answer is Lakshmi."
 },
 {
  "question": "In a queue, Ashwin is 32nd from the left end and 15th from the right end. How many persons are there in the queue?",
  "options": [
   "48",
   "46",
   "45",
   "47"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total persons = position from left + position from right - 1 = 32 + 15 - 1 = 46."
 },
 {
  "question": "In a queue, Antony is 16th from the left end and Gauri is 36th from the left end. How many persons stand between Antony and Gauri?",
  "options": [
   "19",
   "18",
   "21",
   "20"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Persons between them = 36 - 16 - 1 = 19."
 },
 {
  "question": "Five students — Mohan, Thomas, Arun, Sandhya and Mohit — have different heights. Arun is immediately taller than Mohan. Mohit is immediately taller than Sandhya. Exactly 1 person is between Mohan and Sandhya in the height order. Thomas is the shortest. Sandhya is immediately taller than Thomas. How many persons are taller than Sandhya?",
  "options": [
   "2",
   "3",
   "4",
   "5"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (tallest to shortest): Arun > Mohan > Mohit > Sandhya > Thomas. Hence the answer is 3."
 },
 {
  "question": "Six friends — Kabir, Salim, Arif, Ishaan, Naveen and Harsh — sit in a row facing north. Naveen sits immediately to the right of Ishaan. Kabir sits immediately to the left of Harsh. Arif sits immediately to the left of Salim. Arif sits second to the left of Kabir. Harsh sits fourth from the left end. Who sits immediately to the right of Harsh?",
  "options": [
   "Naveen",
   "Kabir",
   "Ishaan",
   "Arif"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Arif, Salim, Kabir, Harsh, Ishaan, Naveen. Hence the answer is Ishaan."
 },
 {
  "question": "Six persons — Lata, Hema, Dev, Pooja, Thomas and Bhavna — have different weights. Pooja is immediately heavier than Bhavna. Pooja is 2 places below Dev in the weight order. Hema is immediately heavier than Thomas. Thomas is 2 places below Bhavna in the weight order. Who is immediately lighter than Lata?",
  "options": [
   "Hema",
   "Dev",
   "Pooja",
   "Thomas"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (heaviest to lightest): Dev > Lata > Pooja > Bhavna > Hema > Thomas. Hence the answer is Pooja."
 },
 {
  "question": "Five students — Shankar, Anil, Maya, Isha and Joseph — scored different marks in a test. Joseph is immediately above Shankar in marks. Shankar is immediately above Anil in marks. Isha is 2 places below Anil in the marks order. Who is immediately below Maya in marks?",
  "options": [
   "Joseph",
   "Shankar",
   "Anil",
   "Isha"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (highest to lowest marks): Joseph > Shankar > Anil > Maya > Isha. Hence the answer is Isha."
 },
 {
  "question": "Seven friends — Varun, Shankar, Maya, Amit, Uma, Revathi and Meera — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Varun sits immediately to the right of Shankar. Shankar sits immediately to the right of Uma. Revathi sits immediately to the left of Amit. Revathi sits immediately to the right of Varun. Maya sits second to the left of Shankar. Who sits second to the left of Maya?",
  "options": [
   "Amit",
   "Meera",
   "Revathi",
   "Shankar"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Shankar → Uma → Maya → Meera → Amit → Revathi → Varun (and back to Shankar). Facing the centre, a person's left is the clockwise direction. Hence the answer is Amit."
 },
 {
  "question": "In a queue, Charu is 16th from the left end and Karthik is 31st from the left end. How many persons stand between Charu and Karthik?",
  "options": [
   "15",
   "16",
   "13",
   "14"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Persons between them = 31 - 16 - 1 = 14."
 },
 {
  "question": "In a merit list, Arjun is 31st from the top and 38th from the bottom. How many candidates are there in the list?",
  "options": [
   "69",
   "70",
   "68",
   "67"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Total candidates = 31 + 38 - 1 = 68, subtracting 1 because Arjun is counted from both ends."
 },
 {
  "question": "Four persons — Sneha, Aditi, Prakash and Arif — have different weights. Aditi is immediately heavier than Arif. Prakash is immediately heavier than Sneha. Sneha is the lightest. Who is the third heaviest?",
  "options": [
   "Prakash",
   "Aditi",
   "Sneha",
   "Arif"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The clues give a unique order (heaviest to lightest): Aditi > Arif > Prakash > Sneha. Hence the answer is Prakash."
 },
 {
  "question": "In a row of persons, Thomas is 11th from the left end and Kamala is 6th from the right end. When Thomas and Kamala interchange their positions, Thomas becomes 19th from the left end. How many persons are there in the row?",
  "options": [
   "24",
   "23",
   "25",
   "26"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "After interchanging, Thomas stands at Kamala's old position, which is 19th from the left and 6th from the right. Total persons = 19 + 6 - 1 = 24."
 },
 {
  "question": "Eight friends — Joseph, Vidya, Nandini, Parvati, Divya, Deepak, Isha and Hema — sit in a row facing north. Parvati sits immediately to the left of Divya. Vidya sits immediately to the right of Joseph. Vidya sits immediately to the left of Deepak. Hema sits immediately to the right of Divya. Vidya sits second to the left of Nandini. Joseph sits fourth to the right of Parvati. How many persons sit to the right of Deepak?",
  "options": [
   "0",
   "3",
   "1",
   "2"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: Parvati, Divya, Hema, Isha, Joseph, Vidya, Deepak, Nandini. Hence the answer is 1."
 },
 {
  "question": "In a row of 37 persons, Vijay is 5th from the left end and Ananya is 19th from the right end. If Vijay is to the left of Ananya, how many persons stand between Vijay and Ananya?",
  "options": [
   "12",
   "15",
   "14",
   "13"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Ananya's position from the left = 37 - 19 + 1 = 19. Persons between them = 19 - 5 - 1 = 13."
 },
 {
  "question": "In a queue, Neha is 28th from the left end and Tara is 36th from the left end. How many persons stand between Neha and Tara?",
  "options": [
   "6",
   "9",
   "8",
   "7"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Persons between them = 36 - 28 - 1 = 7."
 },
 {
  "question": "Six friends — Hema, Yash, Sunita, Zainab, Aditi and Kabir — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Aditi sits immediately to the right of Kabir. Kabir sits second to the right of Sunita. Kabir sits second to the left of Zainab. Yash sits immediately to the right of Zainab. Who sits second to the right of Zainab?",
  "options": [
   "Hema",
   "Aditi",
   "Sunita",
   "Kabir"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Zainab → Aditi → Kabir → Hema → Sunita → Yash (and back to Zainab). Facing the centre, a person's left is the clockwise direction. Hence the answer is Sunita."
 },
 {
  "question": "In a class, Aditya ranks 18th from the top and Dev ranks 5 places below Aditya. Exactly 3 students rank between Dev and Maya, Maya ranks below Dev, and Maya ranks 12th from the bottom. How many students are there in the class?",
  "options": [
   "39",
   "37",
   "40",
   "38"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Dev's rank from the top = 18 + 5 = 23. Maya's rank from the top = 23 + 3 + 1 = 27. Total students = 27 + 12 - 1 = 38."
 },
 {
  "question": "In a class of 53 students, Nikita ranks 18th from the top. Sameer ranks 7 places below Nikita. What is the rank of Sameer from the bottom?",
  "options": [
   "36",
   "30",
   "29",
   "28"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Sameer's rank from the top = 18 + 7 = 25. Rank from the bottom = 53 - 25 + 1 = 29."
 },
 {
  "question": "Seven friends — Manoj, Aarav, Joseph, Dev, Divya, Ritu and Sunita — sit in a row facing north. Manoj sits immediately to the left of Sunita. Manoj sits immediately to the right of Ritu. Sunita sits immediately to the left of Dev. Joseph sits immediately to the left of Aarav. Sunita sits second to the left of Joseph. Divya sits at the right end of the row. Who sits immediately to the left of Joseph?",
  "options": [
   "Dev",
   "Ritu",
   "Aarav",
   "Manoj"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: Ritu, Manoj, Sunita, Dev, Joseph, Aarav, Divya. Hence the answer is Dev."
 },
 {
  "question": "In a queue, Radha is 38th from the left end and 19th from the right end. How many persons are there in the queue?",
  "options": [
   "55",
   "56",
   "58",
   "57"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total persons = position from left + position from right - 1 = 38 + 19 - 1 = 56."
 },
 {
  "question": "Seven students — Thomas, Sneha, Kiran, Ajay, Kamala, Gaurav and Vihaan — scored different marks in a test. Kamala is immediately above Kiran in marks. Gaurav is immediately above Kamala in marks. Sneha is immediately above Thomas in marks. Ajay is immediately above Gaurav in marks. Kiran and Sneha are consecutive in the marks order. Vihaan scored the lowest marks. Who scored the fourth-highest marks?",
  "options": [
   "Ajay",
   "Thomas",
   "Sneha",
   "Kiran"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (highest to lowest marks): Ajay > Gaurav > Kamala > Kiran > Sneha > Thomas > Vihaan. Hence the answer is Kiran."
 },
 {
  "question": "Five students — Harini, Sunita, Shreya, Jyoti and Parvati — scored different marks in a test. Sunita is immediately above Shreya in marks. Shreya is immediately above Harini in marks. Parvati is immediately above Jyoti in marks. Harini and Parvati are consecutive in the marks order. Who scored the lowest marks?",
  "options": [
   "Shreya",
   "Parvati",
   "Harini",
   "Jyoti"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (highest to lowest marks): Sunita > Shreya > Harini > Parvati > Jyoti. Hence the answer is Jyoti."
 },
 {
  "question": "Five friends — Arun, Harsh, Nisha, Pavithra and Ashwin — have different ages. Pavithra is immediately older than Harsh. Nisha and Pavithra are consecutive in the age order. Harsh and Arun are consecutive in the age order. Ashwin is immediately older than Nisha. Who is the oldest?",
  "options": [
   "Ashwin",
   "Nisha",
   "Pavithra",
   "Harsh"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (oldest to youngest): Ashwin > Nisha > Pavithra > Harsh > Arun. Hence the answer is Ashwin."
 },
 {
  "question": "Eight friends — Farah, Varun, Arif, Hema, Tanvi, Shankar, Meera and Kiran — sit in a row facing north. Meera sits immediately to the right of Kiran. Meera sits immediately to the left of Shankar. Varun sits immediately to the left of Farah. Farah and Kiran are neighbours. Tanvi and Arif are neighbours. Hema sits second to the right of Meera. Arif sits immediately to the left of Varun. What is the position of Shankar from the left end?",
  "options": [
   "9",
   "6",
   "8",
   "7"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: Tanvi, Arif, Varun, Farah, Kiran, Meera, Shankar, Hema. Hence the answer is 7."
 },
 {
  "question": "In a row, Dev is 6th from the left end and Shanti is 14th from the right end. When Dev and Shanti interchange their positions, Dev becomes 16th from the left end. How many persons stood between Dev and Shanti originally?",
  "options": [
   "8",
   "11",
   "9",
   "10"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Originally Shanti stood where Dev stands after the interchange, i.e. 16th from the left, while Dev was 6th from the left. Persons between them = 16 - 6 - 1 = 9."
 },
 {
  "question": "In a class of 40 students, Charu ranks 32nd from the top and Nikita ranks 22nd from the bottom. How many students rank between Charu and Nikita?",
  "options": [
   "14",
   "11",
   "13",
   "12"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Nikita's rank from the top = 40 - 22 + 1 = 19, which is above Charu's rank 32. Students between them = 32 - 19 - 1 = 12."
 },
 {
  "question": "In a class of 32 students, Ashwin ranks 8th from the top and Madhu ranks 7th from the bottom. If Ashwin ranks above Madhu, how many students rank between Ashwin and Madhu?",
  "options": [
   "16",
   "18",
   "17",
   "19"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Madhu's rank from the top = 32 - 7 + 1 = 26. Students between Ashwin and Madhu = 26 - 8 - 1 = 17."
 },
 {
  "question": "Four friends — Antony, Nikita, Ritika and Lakshmi — sit in a row facing north. Lakshmi sits immediately to the left of Antony. Nikita sits immediately to the left of Ritika. Antony and Nikita are neighbours. Who sits third from the left end?",
  "options": [
   "Lakshmi",
   "Antony",
   "Nikita",
   "Ritika"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The clues give a unique arrangement. From left to right: Lakshmi, Antony, Nikita, Ritika. Hence the answer is Nikita."
 },
 {
  "question": "49 persons stand in a row. Madhu is 44th from the left end. How many persons stand to the right of Madhu?",
  "options": [
   "4",
   "7",
   "6",
   "5"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Persons to the right = total - position from left = 49 - 44 = 5."
 },
 {
  "question": "Six friends — Thomas, Aarav, Ritu, Rajesh, Mohan and Jyoti — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Rajesh and Mohan are neighbours. Aarav and Jyoti are neighbours. Ritu sits immediately to the right of Thomas. Ritu sits second to the right of Aarav. Rajesh sits second to the right of Thomas. Who sits second to the right of Rajesh?",
  "options": [
   "Thomas",
   "Mohan",
   "Aarav",
   "Jyoti"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Aarav → Jyoti → Mohan → Rajesh → Ritu → Thomas (and back to Aarav). Facing the centre, a person's left is the clockwise direction. Hence the answer is Jyoti."
 },
 {
  "question": "Four friends — Geeta, Radha, Ishaan and Isha — sit in a row facing north. Isha sits immediately to the right of Geeta. Isha and Radha are neighbours. Ishaan and Geeta are neighbours. Who sits at the right end of the row?",
  "options": [
   "Radha",
   "Ishaan",
   "Isha",
   "Geeta"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The clues give a unique arrangement. From left to right: Ishaan, Geeta, Isha, Radha. Hence the answer is Radha."
 },
 {
  "question": "In a queue, Neha is 18th from the left end. Exactly 16 persons stand between Neha and Arjun, Arjun is to the right of Neha, and Arjun is 4th from the right end. How many persons are there in the queue?",
  "options": [
   "38",
   "37",
   "39",
   "40"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Arjun's position from the left = 18 + 16 + 1 = 35. Total persons = 35 + 4 - 1 = 38."
 },
 {
  "question": "In a class of 70 students, Kunal ranks 45th from the top. What is the rank of Kunal from the bottom?",
  "options": [
   "28",
   "27",
   "26",
   "25"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Rank from bottom = total - rank from top + 1 = 70 - 45 + 1 = 26."
 },
 {
  "question": "Six friends — Harini, Anita, Sunita, Nandini, Vimala and Aisha — sit in a row facing north. Aisha sits immediately to the left of Anita. Sunita sits immediately to the left of Nandini. Nandini sits immediately to the left of Harini. Anita and Vimala are neighbours. Harini sits fourth from the right end. Who sits second to the right of Nandini?",
  "options": [
   "Sunita",
   "Vimala",
   "Anita",
   "Aisha"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Sunita, Nandini, Harini, Aisha, Anita, Vimala. Hence the answer is Aisha."
 },
 {
  "question": "Eight friends — Lakshmi, Sunil, Bina, Rohan, Kavita, Sanjay, Mohit and Varun — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Mohit sits immediately to the right of Rohan. Kavita sits immediately to the left of Rohan. Sunil sits immediately to the right of Bina. Lakshmi sits immediately to the right of Mohit. Mohit sits second to the left of Bina. Sanjay and Mohit sit opposite each other. Who sits second to the right of Rohan?",
  "options": [
   "Lakshmi",
   "Sanjay",
   "Sunil",
   "Bina"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Sanjay → Sunil → Bina → Lakshmi → Mohit → Rohan → Kavita → Varun (and back to Sanjay). Facing the centre, a person's left is the clockwise direction. Hence the answer is Lakshmi."
 },
 {
  "question": "Six friends — Amit, Salim, Indira, Pooja, Anand and Sachin — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Pooja sits immediately to the right of Salim. Anand sits second to the left of Pooja. Sachin sits second to the right of Pooja. Amit sits immediately to the left of Sachin. Who sits second to the left of Salim?",
  "options": [
   "Indira",
   "Amit",
   "Pooja",
   "Anand"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Indira → Sachin → Amit → Pooja → Salim → Anand (and back to Indira). Facing the centre, a person's left is the clockwise direction. Hence the answer is Indira."
 },
 {
  "question": "In a class of 42 students, Jyoti ranks 14th from the top. What is the rank of Jyoti from the bottom?",
  "options": [
   "30",
   "29",
   "31",
   "28"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Rank from bottom = total - rank from top + 1 = 42 - 14 + 1 = 29."
 },
 {
  "question": "In a queue, Divya is 18th from the left end. Exactly 18 persons stand between Divya and Yamini, Yamini is to the right of Divya, and Yamini is 19th from the right end. How many persons are there in the queue?",
  "options": [
   "57",
   "56",
   "55",
   "54"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Yamini's position from the left = 18 + 18 + 1 = 37. Total persons = 37 + 19 - 1 = 55."
 },
 {
  "question": "In a row of persons, Ishita is 9th from the left end and Indu is 11th from the right end. When Ishita and Indu interchange their positions, Ishita becomes 14th from the left end. How many persons are there in the row?",
  "options": [
   "24",
   "23",
   "26",
   "25"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "After interchanging, Ishita stands at Indu's old position, which is 14th from the left and 11th from the right. Total persons = 14 + 11 - 1 = 24."
 },
 {
  "question": "In a row of 63 persons, Mukesh is 24th from the left end and Sandhya is 14th from the right end. If Mukesh is to the left of Sandhya, how many persons stand between Mukesh and Sandhya?",
  "options": [
   "25",
   "24",
   "26",
   "27"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Sandhya's position from the left = 63 - 14 + 1 = 50. Persons between them = 50 - 24 - 1 = 25."
 },
 {
  "question": "Seven friends — Farah, Gopal, Janvi, Arun, Malini, Oviya and Kamala — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Farah sits immediately to the left of Janvi. Gopal sits immediately to the right of Kamala. Oviya sits immediately to the right of Janvi. Farah and Arun are neighbours. Malini and Kamala are neighbours. Who sits second to the right of Oviya?",
  "options": [
   "Arun",
   "Gopal",
   "Kamala",
   "Janvi"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Janvi → Farah → Arun → Gopal → Kamala → Malini → Oviya (and back to Janvi). Facing the centre, a person's left is the clockwise direction. Hence the answer is Kamala."
 },
 {
  "question": "In a row of persons, Amit is 4th from the left end and Oviya is 15th from the right end. When Amit and Oviya interchange their positions, Amit becomes 16th from the left end. How many persons are there in the row?",
  "options": [
   "31",
   "32",
   "29",
   "30"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "After interchanging, Amit stands at Oviya's old position, which is 16th from the left and 15th from the right. Total persons = 16 + 15 - 1 = 30."
 },
 {
  "question": "Six friends — Mohan, Pooja, Hema, Mukesh, Vidya and Kavita — sit in a row facing north. Vidya sits immediately to the right of Kavita. Mohan sits immediately to the right of Pooja. Mohan and Hema are neighbours. Mukesh sits second to the left of Vidya. Mohan sits fifth from the right end. Who sits immediately to the right of Hema?",
  "options": [
   "Mohan",
   "Mukesh",
   "Pooja",
   "Kavita"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Pooja, Mohan, Hema, Mukesh, Kavita, Vidya. Hence the answer is Mukesh."
 },
 {
  "question": "In a row of 74 persons, Sameer is 23rd from the left end and Nikhil is 26th from the right end. If Sameer is to the left of Nikhil, how many persons stand between Sameer and Nikhil?",
  "options": [
   "24",
   "26",
   "25",
   "27"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Nikhil's position from the left = 74 - 26 + 1 = 49. Persons between them = 49 - 23 - 1 = 25."
 },
 {
  "question": "In a queue of 43 persons, Anita is 17th from the left end. How many persons stand ahead of Anita in the queue?",
  "options": [
   "16",
   "15",
   "17",
   "18"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Persons ahead of Anita = position from left - 1 = 17 - 1 = 16."
 },
 {
  "question": "Seven friends — Sameer, Maya, Thomas, Farah, Shreya, Gaurav and Sandhya — sit in a row facing north. Sameer sits immediately to the right of Sandhya. Farah sits immediately to the right of Maya. Sameer sits immediately to the left of Thomas. Gaurav sits immediately to the left of Maya. Farah and Sandhya are neighbours. Maya sits fifth from the right end. Who sits at the left end of the row?",
  "options": [
   "Sandhya",
   "Farah",
   "Gaurav",
   "Shreya"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: Shreya, Gaurav, Maya, Farah, Sandhya, Sameer, Thomas. Hence the answer is Shreya."
 },
 {
  "question": "In a class of 52 students, Bina ranks 15th from the top. Thomas ranks 10 places below Bina, and Imran ranks 5 places above Thomas. What is the rank of Imran from the bottom?",
  "options": [
   "34",
   "33",
   "38",
   "32"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Thomas's rank from the top = 15 + 10 = 25. Imran's rank from the top = 25 - 5 = 20. Rank of Imran from the bottom = 52 - 20 + 1 = 33."
 },
 {
  "question": "In a row of persons, Uma is 7th from the left end and Naveen is 8th from the right end. When Uma and Naveen interchange their positions, Uma becomes 15th from the left end. How many persons are there in the row?",
  "options": [
   "22",
   "24",
   "21",
   "23"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "After interchanging, Uma stands at Naveen's old position, which is 15th from the left and 8th from the right. Total persons = 15 + 8 - 1 = 22."
 },
 {
  "question": "In a class of 44 students, Sanjay ranks 16th from the top and Revathi ranks 10th from the bottom. If Sanjay ranks above Revathi, how many students rank between Sanjay and Revathi?",
  "options": [
   "19",
   "18",
   "20",
   "17"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Revathi's rank from the top = 44 - 10 + 1 = 35. Students between Sanjay and Revathi = 35 - 16 - 1 = 18."
 },
 {
  "question": "Five friends — Sanjay, Nitya, Zainab, Yamini and Ramesh — have different ages. Ramesh is immediately older than Sanjay. Sanjay is immediately older than Yamini. Yamini and Zainab are consecutive in the age order. Nitya and Ramesh are consecutive in the age order. How many persons are older than Zainab?",
  "options": [
   "5",
   "6",
   "4",
   "3"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (oldest to youngest): Nitya > Ramesh > Sanjay > Yamini > Zainab. Hence the answer is 4."
 },
 {
  "question": "Seven friends — Farah, Fatima, Arun, Uma, Gaurav, Ajay and Sameer — have different ages. Uma is immediately older than Farah. Ajay is immediately older than Uma. Fatima is immediately older than Gaurav. Gaurav is immediately older than Arun. Sameer is 2 places below Gaurav in the age order. Exactly 2 persons are older than Arun. How many persons are older than Ajay?",
  "options": [
   "5",
   "4",
   "3",
   "6"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (oldest to youngest): Fatima > Gaurav > Arun > Sameer > Ajay > Uma > Farah. Hence the answer is 4."
 },
 {
  "question": "Six friends — Farah, Arif, Karthik, Ishita, Suraj and Ritu — sit in a row facing north. Karthik sits immediately to the right of Ritu. Farah sits immediately to the right of Suraj. Ishita sits immediately to the left of Ritu. Karthik sits second to the left of Farah. Farah sits second from the right end. How many persons sit to the right of Ishita?",
  "options": [
   "5",
   "6",
   "4",
   "7"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Ishita, Ritu, Karthik, Suraj, Farah, Arif. Hence the answer is 5."
 },
 {
  "question": "Five friends — Mohan, Anand, Lakshmi, Indu and Vidya — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Lakshmi sits immediately to the right of Anand. Indu sits immediately to the left of Anand. Mohan sits immediately to the left of Vidya. Who sits immediately to the left of Mohan?",
  "options": [
   "Vidya",
   "Indu",
   "Anand",
   "Lakshmi"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Lakshmi → Anand → Indu → Vidya → Mohan (and back to Lakshmi). Facing the centre, a person's left is the clockwise direction. Hence the answer is Lakshmi."
 },
 {
  "question": "Seven friends — Shankar, Shanti, Vidya, Ananya, Kunal, Pooja and Sandhya — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Sandhya sits immediately to the left of Vidya. Ananya sits immediately to the right of Pooja. Shankar sits immediately to the right of Shanti. Ananya sits second to the left of Shanti. Who sits immediately to the right of Shankar?",
  "options": [
   "Pooja",
   "Sandhya",
   "Ananya",
   "Shanti"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Shankar → Shanti → Kunal → Ananya → Pooja → Vidya → Sandhya (and back to Shankar). Facing the centre, a person's left is the clockwise direction. Hence the answer is Sandhya."
 },
 {
  "question": "In a class of 41 students, Kiran ranks 11th from the top. Bhavna ranks 7 places below Kiran. What is the rank of Bhavna from the bottom?",
  "options": [
   "25",
   "23",
   "31",
   "24"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Bhavna's rank from the top = 11 + 7 = 18. Rank from the bottom = 41 - 18 + 1 = 24."
 },
 {
  "question": "50 persons stand in a row. Shanti is 10th from the left end. How many persons stand to the right of Shanti?",
  "options": [
   "39",
   "42",
   "41",
   "40"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Persons to the right = total - position from left = 50 - 10 = 40."
 },
 {
  "question": "Four students — Sarita, Vikram, Isha and Sameer — have different heights. Isha is immediately taller than Vikram. Sarita is immediately taller than Sameer. Vikram and Sarita are consecutive in the height order. Who is the tallest?",
  "options": [
   "Vikram",
   "Sameer",
   "Sarita",
   "Isha"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The clues give a unique order (tallest to shortest): Isha > Vikram > Sarita > Sameer. Hence the answer is Isha."
 },
 {
  "question": "Five friends — Madhu, Anjali, Malini, Ananya and Sunil — sit in a row facing north. Madhu sits immediately to the left of Ananya. Anjali sits immediately to the right of Ananya. Malini sits immediately to the right of Anjali. Sunil and Madhu are neighbours. Who sits second to the left of Malini?",
  "options": [
   "Sunil",
   "Ananya",
   "Madhu",
   "Anjali"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Sunil, Madhu, Ananya, Anjali, Malini. Hence the answer is Ananya."
 },
 {
  "question": "Four friends — Pavithra, Yamini, Bina and Deepak — sit in a row facing north. Pavithra sits immediately to the right of Bina. Deepak and Bina are neighbours. Yamini sits immediately to the right of Pavithra. Who sits at the right end of the row?",
  "options": [
   "Pavithra",
   "Bina",
   "Deepak",
   "Yamini"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "The clues give a unique arrangement. From left to right: Deepak, Bina, Pavithra, Yamini. Hence the answer is Yamini."
 },
 {
  "question": "Five students — Hema, Prakash, Manoj, Anand and Radha — have different heights. Prakash is immediately taller than Hema. Manoj is immediately taller than Radha. Anand is immediately taller than Manoj. Anand is 2 places below Prakash in the height order. If they are arranged from tallest to shortest, what is the position of Radha?",
  "options": [
   "5",
   "7",
   "4",
   "6"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (tallest to shortest): Prakash > Hema > Anand > Manoj > Radha. Hence the answer is 5."
 },
 {
  "question": "Four friends — Leela, Naveen, Ishaan and Shreya — have different ages. Naveen is immediately older than Ishaan. Ishaan is immediately older than Shreya. Leela is the oldest. Who is the third oldest?",
  "options": [
   "Leela",
   "Shreya",
   "Ishaan",
   "Naveen"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The clues give a unique order (oldest to youngest): Leela > Naveen > Ishaan > Shreya. Hence the answer is Ishaan."
 },
 {
  "question": "Six friends — Rakesh, Vidya, Lata, Kavita, Zara and Joseph — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Zara sits immediately to the right of Joseph. Lata sits immediately to the right of Zara. Rakesh and Kavita are neighbours. Vidya sits second to the left of Rakesh. Who sits immediately to the right of Kavita?",
  "options": [
   "Vidya",
   "Rakesh",
   "Lata",
   "Zara"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Zara → Joseph → Rakesh → Kavita → Vidya → Lata (and back to Zara). Facing the centre, a person's left is the clockwise direction. Hence the answer is Rakesh."
 },
 {
  "question": "Five friends — Imran, Radha, Amit, Kabir and Neha — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Kabir sits immediately to the left of Neha. Imran sits immediately to the right of Radha. Kabir sits immediately to the right of Amit. Who sits second to the right of Radha?",
  "options": [
   "Amit",
   "Imran",
   "Kabir",
   "Neha"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Radha → Neha → Kabir → Amit → Imran (and back to Radha). Facing the centre, a person's left is the clockwise direction. Hence the answer is Amit."
 },
 {
  "question": "Five students — Mathew, Ravi, Arjun, Rohan and Tanvi — have different heights. Tanvi is immediately taller than Mathew. Rohan is immediately taller than Ravi. Arjun and Tanvi are consecutive in the height order. Arjun is the third tallest. How many persons are taller than Rohan?",
  "options": [
   "1",
   "3",
   "0",
   "2"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (tallest to shortest): Rohan > Ravi > Arjun > Tanvi > Mathew. Hence the answer is 0."
 },
 {
  "question": "In a queue, Sandhya is 8th from the left end and Anand is 20th from the left end. How many persons stand between Sandhya and Anand?",
  "options": [
   "12",
   "11",
   "10",
   "13"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Persons between them = 20 - 8 - 1 = 11."
 },
 {
  "question": "In a queue, Ajay is 14th from the left end and Revathi is 25th from the left end. How many persons stand between Ajay and Revathi?",
  "options": [
   "10",
   "11",
   "12",
   "9"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Persons between them = 25 - 14 - 1 = 10."
 },
 {
  "question": "In a class of 39 students, Aarav ranks 25th from the top. Maya ranks 7 places below Aarav. What is the rank of Maya from the bottom?",
  "options": [
   "9",
   "15",
   "8",
   "7"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Maya's rank from the top = 25 + 7 = 32. Rank from the bottom = 39 - 32 + 1 = 8."
 },
 {
  "question": "Eight friends — Zara, Pranav, Ananya, Arif, Nandini, Kamala, Neha and Aarav — sit around a circular table facing the centre. (Left and right mean each person's own left and right.) Pranav sits immediately to the right of Neha. Nandini sits immediately to the left of Neha. Arif sits immediately to the right of Aarav. Neha and Aarav sit opposite each other. Ananya and Aarav are neighbours. Kamala sits immediately to the left of Nandini. Who sits second to the right of Kamala?",
  "options": [
   "Pranav",
   "Arif",
   "Neha",
   "Ananya"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. Going clockwise around the table: Ananya → Zara → Pranav → Neha → Nandini → Kamala → Arif → Aarav (and back to Ananya). Facing the centre, a person's left is the clockwise direction. Hence the answer is Neha."
 },
 {
  "question": "Five friends — Mukesh, Tara, Janvi, Radha and Malini — sit in a row facing north. Radha sits immediately to the left of Mukesh. Radha sits immediately to the right of Janvi. Malini sits second to the right of Mukesh. How many persons sit to the right of Mukesh?",
  "options": [
   "4",
   "3",
   "1",
   "2"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Janvi, Radha, Mukesh, Tara, Malini. Hence the answer is 2."
 },
 {
  "question": "Five persons — Sunita, Radha, Bhavna, Deepak and Ritu — have different weights. Ritu is immediately heavier than Deepak. Sunita and Ritu are consecutive in the weight order. Deepak is immediately heavier than Bhavna. Bhavna and Radha are consecutive in the weight order. How many persons are heavier than Radha?",
  "options": [
   "4",
   "5",
   "6",
   "3"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (heaviest to lightest): Sunita > Ritu > Deepak > Bhavna > Radha. Hence the answer is 4."
 },
 {
  "question": "In a class, Mohit ranks 14th from the top and Pallavi ranks 15th from the bottom. Exactly 19 students rank between Mohit and Pallavi, and Pallavi ranks below Mohit. What is the rank of Pallavi from the top?",
  "options": [
   "33",
   "34",
   "35",
   "36"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Pallavi's rank from the top = Mohit's rank + students between + 1 = 14 + 19 + 1 = 34. (The class has 34 + 15 - 1 = 48 students in all.)"
 },
 {
  "question": "In a merit list, Ashwin is 10th from the top and 17th from the bottom. How many candidates are there in the list?",
  "options": [
   "25",
   "26",
   "28",
   "27"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total candidates = 10 + 17 - 1 = 26, subtracting 1 because Ashwin is counted from both ends."
 },
 {
  "question": "Five friends — Aditya, Indira, Indu, Lavanya and Vihaan — have different ages. Aditya is immediately older than Indira. Indira is immediately older than Vihaan. Lavanya is immediately older than Aditya. Vihaan and Indu are consecutive in the age order. How many persons are older than Indu?",
  "options": [
   "3",
   "5",
   "6",
   "4"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (oldest to youngest): Lavanya > Aditya > Indira > Vihaan > Indu. Hence the answer is 4."
 },
 {
  "question": "In a queue, Charu is 7th from the left end. Exactly 8 persons stand between Charu and Kunal, Kunal is to the right of Charu, and Kunal is 24th from the right end. How many persons are there in the queue?",
  "options": [
   "40",
   "38",
   "39",
   "41"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Kunal's position from the left = 7 + 8 + 1 = 16. Total persons = 16 + 24 - 1 = 39."
 },
 {
  "question": "Tanvi ranks 20th from the top and 20th from the bottom in a class. How many students are there in the class?",
  "options": [
   "40",
   "41",
   "39",
   "38"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Total students = rank from top + rank from bottom - 1 (since Tanvi is counted twice) = 20 + 20 - 1 = 39."
 },
 {
  "question": "Five friends — Joseph, Shanti, Tanvi, Parvati and Kirti — sit in a row facing north. Kirti sits immediately to the right of Joseph. Parvati sits immediately to the left of Tanvi. Shanti sits immediately to the left of Parvati. Exactly 1 person sits between Joseph and Shanti. Who sits at the left end of the row?",
  "options": [
   "Tanvi",
   "Joseph",
   "Shanti",
   "Kirti"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Joseph, Kirti, Shanti, Parvati, Tanvi. Hence the answer is Joseph."
 },
 {
  "question": "Six students — Mohan, Revathi, Ritu, Ananya, Vihaan and Karthik — scored different marks in a test. Karthik is immediately above Ananya in marks. Revathi is immediately above Mohan in marks. Mohan is 2 places below Ritu in the marks order. Revathi is 2 places below Vihaan in the marks order. Mohan and Karthik are consecutive in the marks order. Who scored the third-highest marks?",
  "options": [
   "Vihaan",
   "Revathi",
   "Mohan",
   "Ananya"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (highest to lowest marks): Vihaan > Ritu > Revathi > Mohan > Karthik > Ananya. Hence the answer is Revathi."
 },
 {
  "question": "In a class of 28 students, Varun ranks 12th from the bottom. What is the rank of Varun from the top?",
  "options": [
   "16",
   "18",
   "17",
   "19"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Rank from top = total - rank from bottom + 1 = 28 - 12 + 1 = 17."
 },
 {
  "question": "Eight friends — Gopal, Manoj, Karthik, Imran, Prakash, Sunita, Nandini and Vaishnavi — sit in a row facing north. Gopal sits immediately to the left of Manoj. Sunita sits immediately to the right of Vaishnavi. Karthik and Vaishnavi are neighbours. Imran sits immediately to the right of Manoj. Prakash and Gopal are neighbours. Sunita and Nandini are neighbours. Karthik sits at the left end of the row. Who sits second to the right of Nandini?",
  "options": [
   "Manoj",
   "Gopal",
   "Imran",
   "Sunita"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The clues give a unique arrangement. From left to right: Karthik, Vaishnavi, Sunita, Nandini, Prakash, Gopal, Manoj, Imran. Hence the answer is Gopal."
 },
 {
  "question": "Five persons — Chitra, Sunita, Suraj, Aarav and Nikita — have different weights. Suraj is immediately heavier than Chitra. Sunita is immediately heavier than Nikita. Chitra is immediately heavier than Aarav. Sunita is 2 places below Chitra in the weight order. Who is the lightest?",
  "options": [
   "Chitra",
   "Suraj",
   "Nikita",
   "Aarav"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The clues give a unique order (heaviest to lightest): Suraj > Chitra > Aarav > Sunita > Nikita. Hence the answer is Nikita."
 },
 {
  "question": "In a class of 55 students, Harini ranks 33rd from the bottom. What is the rank of Harini from the top?",
  "options": [
   "24",
   "25",
   "22",
   "23"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Rank from top = total - rank from bottom + 1 = 55 - 33 + 1 = 23."
 },
 {
  "question": "41 persons stand in a row. Amit is 21st from the left end. How many persons stand to the right of Amit?",
  "options": [
   "21",
   "20",
   "22",
   "19"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Persons to the right = total - position from left = 41 - 21 = 20."
 },
 {
  "question": "Six friends — Ramesh, Mohit, Vihaan, Arjun, Jaya and Charu — have different ages. Ramesh is immediately older than Mohit. Arjun is immediately older than Vihaan. Jaya is immediately older than Arjun. Charu is immediately older than Jaya. Mohit and Charu are consecutive in the age order. Who is the oldest?",
  "options": [
   "Arjun",
   "Ramesh",
   "Vihaan",
   "Charu"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The clues give a unique order (oldest to youngest): Ramesh > Mohit > Charu > Jaya > Arjun > Vihaan. Hence the answer is Ramesh."
 },
 {
  "question": "Five friends — Vihaan, Charu, Maya, Sunil and Rakesh — sit in a row facing north. Rakesh sits immediately to the right of Charu. Sunil sits immediately to the left of Vihaan. Maya sits immediately to the right of Vihaan. Charu sits second to the right of Vihaan. Who sits at the right end of the row?",
  "options": [
   "Charu",
   "Rakesh",
   "Vihaan",
   "Maya"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The clues give a unique arrangement. From left to right: Sunil, Vihaan, Maya, Charu, Rakesh. Hence the answer is Rakesh."
 },
 {
  "question": "In a class of 44 students, Lavanya ranks 13th from the top. Then 7 new students join the class and all of them rank above Lavanya, while 12 students who ranked below Lavanya leave the class. What is the new rank of Lavanya from the bottom?",
  "options": [
   "20",
   "27",
   "21",
   "19"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "New total = 44 + 7 - 12 = 39. New rank of Lavanya from the top = 13 + 7 = 20. New rank from the bottom = 39 - 20 + 1 = 20."
 },
 {
  "question": "Four students — Malini, Aditi, Ananya and Gauri — scored different marks in a test. Ananya and Gauri are consecutive in the marks order. Aditi is 2 places below Ananya in the marks order. Aditi scored the third-highest marks. Who scored the highest marks?",
  "options": [
   "Ananya",
   "Gauri",
   "Aditi",
   "Malini"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The clues give a unique order (highest to lowest marks): Ananya > Gauri > Aditi > Malini. Hence the answer is Ananya."
 }
],
 "venn": [
 {
  "question": "Among some participants in a camp, 90 like trekking and 80 like camping. Those who do neither are 20% of the group and number 36. How many do both?",
  "options": [
   "36",
   "16",
   "31",
   "26"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Total = 36 ÷ 20% = 180; both = 90 + 80 - (180 - 36) = 26. Shortcut: recover total, then both = A + B - union."
 },
 {
  "question": "Only one equation in Rohan's worksheet is correct. Which one?",
  "options": [
   "15 - 4 × 2 = 7",
   "15 - 4 + 2 = 7",
   "15 + 4 × 2 = 7",
   "15 × 4 - 2 = 7"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "15 - 4 × 2 = 7 by BODMAS; the other options do not give 7. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "Among some students, 31 like cricket, 28 like football and 23 like basketball; 9 like cricket and football, 8 like football and basketball, 7 like basketball and cricket (these pair counts include those who like all three), and 3 like all three. How many like at least one of the three?",
  "options": [
   "58",
   "61",
   "82",
   "71"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "At least one = 82 - 24 + 3 = 61. Shortcut: union = singles - pairs + triple."
 },
 {
  "question": "Suppose '-' means '÷', '×' means '+'. Find the value of 18 - 6 × 2, using BODMAS after substitution.",
  "options": [
   "-5",
   "5",
   "15",
   "6"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "After substitution: 18 ÷ 6 + 2 = 5. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Interchanging which pair of signs on the left side makes 7 + 20 × 6 × 12 - 13 = 145 correct?",
  "options": [
   "+ and ×",
   "+ and -",
   "× and ÷",
   "- and ×"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Swap + and ×: 7 × 20 + 6 + 12 - 13 = 145. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "If '%' means '≥'; '@' means '>'; '#' means '='; '$' means '<', and P % Q, Q @ R, R # S, which conclusion definitely follows?",
  "options": [
   "P = S",
   "P < S",
   "P > S",
   "Relationship between P and S cannot be determined"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "P ≥ Q > R = S, so P > S; one strict link makes the chain strict. Shortcut: ≥ followed by > still gives >."
 },
 {
  "question": "Pick the Venn relation that matches Singers and Dancers.",
  "options": [
   "Separate circles (no overlap)",
   "Identical circles (exactly the same set)",
   "One circle completely inside the other",
   "Overlapping circles (some common part)"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Some people both sing and dance; others do only one. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Suppose '÷' means '+', '×' means '-', '-' means '×'. Find the value of 28 ÷ 7 × 5 - 6, using BODMAS after substitution.",
  "options": [
   "15",
   "180",
   "14",
   "5"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "After substitution: 28 + 7 - 5 × 6 = 5. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "In a group of students in a hostel, 29 drink tea, 27 drink coffee, 12 do both and 20 do neither. How many are in the group?",
  "options": [
   "44",
   "64",
   "76",
   "56"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Total = 29 + 27 - 12 + 20 = 64. Shortcut: total = A + B - both + neither."
 },
 {
  "question": "Let '÷' means '×', '+' means '-'. What does 9 ÷ 3 + 4 equal under BODMAS after substitution?",
  "options": [
   "13",
   "23",
   "7",
   "33"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "After substitution: 9 × 3 - 4 = 23. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "If '×' means '+', '÷' means '×', '+' means '-', what is the value of 9 × 4 ÷ 6 + 7? (Apply BODMAS after substitution.)",
  "options": [
   "36",
   "26",
   "13",
   "71"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "After substitution: 9 + 4 × 6 - 7 = 26. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Which pair of numbers on the left side must swap places so that 21 + 30 × 17 - 13 - 31 = 343 becomes correct?",
  "options": [
   "21 and 30",
   "21 and 13",
   "30 and 13",
   "21 and 17"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Swap 21 and 30: 30 + 21 × 17 - 13 - 31 = 343. Shortcut: check pairs beside ×/÷ first; they move the value most."
 },
 {
  "question": "In a survey of 93 students about French, German and Spanish, the three subject totals are 44, 36 and 35; 5 like all three and 12 like none. How many like at least two subjects?",
  "options": [
   "39",
   "29",
   "34",
   "24"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "At least two = 115 - 81 - 5 = 29. Shortcut: singles - union counts extra memberships; remove one triple count."
 },
 {
  "question": "In a group of members of a sports academy, 54% practise yoga and 42% do weight training. The 12% who do both number 30. How many do neither?",
  "options": [
   "30",
   "45",
   "50",
   "40"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Total = 30 ÷ 12% = 250; neither % = 100 - (54 + 42 - 12) = 16%, giving 40. Shortcut: total from the both part, then neither percentage."
 },
 {
  "question": "Only one equation in Ananya's worksheet is correct. Which one?",
  "options": [
   "(64 - 16) ÷ 8 × 5 - 9 = 39",
   "(64 + 16) ÷ 8 × 5 + 9 = 39",
   "(64 - 16) ÷ 8 × 5 + 9 = 39",
   "64 - 16 ÷ 8 × 5 + 9 = 39"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "(64 - 16) ÷ 8 × 5 + 9 = 39 by BODMAS; the other options do not give 39. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "Meera must select the equation that is mathematically correct. Which one should Meera choose?",
  "options": [
   "36 - 6 + 5 = 11",
   "36 ÷ 6 × 5 = 11",
   "36 ÷ 6 - 5 = 11",
   "36 ÷ 6 + 5 = 11"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "36 ÷ 6 + 5 = 11 by BODMAS; the other options do not give 11. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "Which two signs on the left side should be interchanged to make the equation correct? 9 - 17 × 20 - 8 + 7 = 350",
  "options": [
   "× and ÷",
   "+ and ÷",
   "- and ÷",
   "+ and -"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Swap + and -: 9 + 17 × 20 + 8 - 7 = 350. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "With '+' means '-', '×' means '÷', '-' means '×', '÷' means '+', evaluate (20 + 12) × 4 - 6 ÷ 5. (Substitute first, then use BODMAS.)",
  "options": [
   "27",
   "22",
   "7",
   "17"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "After substitution: (20 - 12) ÷ 4 × 6 + 5 = 17. Shortcut: substitute, then brackets first, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Aarav checks four equations in a practice set. Which of the following equations is correct?",
  "options": [
   "8 × 6 + 2 = 20",
   "8 + 6 + 2 = 20",
   "8 × 6 - 2 = 20",
   "8 + 6 × 2 = 20"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "8 + 6 × 2 = 20 by BODMAS; the other options do not give 20. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "In a group of 50 students in the music club, 25 learn vocal music and 11 do both activities. How many learn vocal music only?",
  "options": [
   "14",
   "4",
   "25",
   "24"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Only first = 25 - 11 = 14. Shortcut: 'only A' = A - both."
 },
 {
  "question": "Among 45 members of a sports academy, 22 practise yoga, 25 do weight training and 12 do both. How many do at least one of the two?",
  "options": [
   "35",
   "23",
   "47",
   "45"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "At least one = 22 + 25 - 12 = 35. Shortcut: add A and B, subtract the double-counted both."
 },
 {
  "question": "Among 50 students in a computer course, 32 know Python and 28 know Java. What is the minimum possible number who do both?",
  "options": [
   "0",
   "28",
   "20",
   "10"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Minimum both = 32 + 28 - 50 = 10. Shortcut: overlap forced = A + B - total (if positive)."
 },
 {
  "question": "Given that '+' means '-', '×' means '÷', '-' means '+', calculate (12 + 6) × 3 - 9 following BODMAS after substitution.",
  "options": [
   "21",
   "11",
   "1",
   "45"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "After substitution: (12 - 6) ÷ 3 + 9 = 11. Shortcut: substitute, then brackets first, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Among students who like physics, chemistry or biology, 56 like exactly one subject. Of these, 18 like chemistry only and 15 like biology only. How many like physics only?",
  "options": [
   "43",
   "56",
   "23",
   "28"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Only physics = 56 - 18 - 15 = 23. Shortcut: exactly-one splits into the three 'only' regions."
 },
 {
  "question": "Among 200 students in Class 9B, 40% play chess, 30% play carrom and 10% do both. How many do both?",
  "options": [
   "20",
   "60",
   "30",
   "80"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Both = 10% of 200 = 20. Shortcut: convert the asked percentage directly when it is given."
 },
 {
  "question": "Only one equation in Priya's worksheet is correct. Which one?",
  "options": [
   "(18 + 6) × 3 ÷ 9 + 5 = 9",
   "(18 - 6) × 3 ÷ 9 + 5 = 9",
   "18 - 6 × 3 ÷ 9 + 5 = 9",
   "(18 - 6) × 3 ÷ 9 - 5 = 9"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "(18 - 6) × 3 ÷ 9 + 5 = 9 by BODMAS; the other options do not give 9. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "Among 80 members of a youth club, 45 play badminton and 38 play table tennis. What is the maximum possible number who do neither?",
  "options": [
   "45",
   "42",
   "35",
   "25"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Neither is largest when overlap is largest (38): union = 45, so neither = 80 - 45 = 35. Shortcut: maximise overlap to minimise the union."
 },
 {
  "question": "In a survey of children, 30 like mangoes, 9 like apples and mangoes, 11 like mangoes and bananas (pair counts include all-three) and 3 like all three. How many like mangoes only?",
  "options": [
   "21",
   "13",
   "16",
   "30"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Only mangoes = 30 - 9 - 11 + 3 = 13. Shortcut: B - AB - BC + triple."
 },
 {
  "question": "Which pair of signs on the left side must swap places so that 8 - 16 × 15 + 6 × 12 = 94 becomes correct?",
  "options": [
   "+ and -",
   "+ and ×",
   "- and ×",
   "× and ÷"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Swap + and ×: 8 - 16 + 15 × 6 + 12 = 94. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "Among 240 members of a youth club, 132 play badminton, 96 play table tennis and 48 do both. What percentage do neither?",
  "options": [
   "20%",
   "35%",
   "25%",
   "75%"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Neither = 240 - (132 + 96 - 48) = 60, which is 25% of 240. Shortcut: get the neither count first, then its percentage."
 },
 {
  "question": "Two circles represent Even integers and Integers divisible by 2. How should the circles be drawn?",
  "options": [
   "Separate circles (no overlap)",
   "Identical circles (exactly the same set)",
   "Overlapping circles (some common part)",
   "One circle completely inside the other"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The two descriptions pick out exactly the same integers. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Find the pair of signs on the left side whose interchange makes 21 - 11 × 14 + 20 + 28 = 265 a correct equation.",
  "options": [
   "- and ×",
   "+ and ×",
   "+ and -",
   "- and ÷"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Swap - and ×: 21 × 11 - 14 + 20 + 28 = 265. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "In a group of 500 students in a language centre, 34% learn French only and 16% do both activities. How many learn French in all?",
  "options": [
   "170",
   "260",
   "250",
   "80"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "All first = (34 + 16)% of 500 = 250. Shortcut: A = only A + both, in percentages too."
 },
 {
  "question": "If '×' means '÷', '÷' means '×', '+' means '-', '-' means '+', what is the value of 96 × 8 ÷ 3 + 4 - 10? (Apply BODMAS after substitution.)",
  "options": [
   "52",
   "250",
   "42",
   "32"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "After substitution: 96 ÷ 8 × 3 - 4 + 10 = 42. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Interchanging which pair of numbers on the left side makes 8 - 3 + 14 × 9 = 83 correct?",
  "options": [
   "3 and 9",
   "3 and 14",
   "8 and 14",
   "8 and 9"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Swap 8 and 14: 14 - 3 + 8 × 9 = 83. Shortcut: check pairs beside ×/÷ first; they move the value most."
 },
 {
  "question": "In a Venn diagram, how are Squares and Rectangles related?",
  "options": [
   "Separate circles (no overlap)",
   "Identical circles (exactly the same set)",
   "One circle completely inside the other",
   "Overlapping circles (some common part)"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Every square is a rectangle, but not every rectangle is a square. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Interchanging which pair of signs on the left side makes 13 × 5 + 8 - 14 = 71 correct?",
  "options": [
   "+ and -",
   "- and ×",
   "+ and ÷",
   "- and ÷"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Swap + and -: 13 × 5 - 8 + 14 = 71. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "For some members, the pair counts (including all-three) for music-dance, dance-painting and painting-music are 7, 9 and 5, and 2 like all three. How many like exactly two of the three?",
  "options": [
   "15",
   "17",
   "21",
   "25"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Exactly two = 21 - 3×2 = 15. Shortcut: remove the triple from each of the 3 pair counts."
 },
 {
  "question": "Let '-' means '÷', '÷' means '×', '+' means '-'. What does 45 - 15 ÷ 5 + 8 equal under BODMAS after substitution?",
  "options": [
   "-3",
   "17",
   "50",
   "7"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "After substitution: 45 ÷ 15 × 5 - 8 = 7. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "With '-' means '÷', '+' means '×', '÷' means '-', '×' means '+', evaluate 84 - 7 + 2 ÷ 5 × 11. (Substitute first, then use BODMAS.)",
  "options": [
   "20",
   "30",
   "40",
   "35"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "After substitution: 84 ÷ 7 × 2 - 5 + 11 = 30. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Among some students in Class 7C, 58% like English and 47% like Malayalam. The 20% who do neither number 44. How many do both?",
  "options": [
   "65",
   "110",
   "55",
   "44"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Total = 44 ÷ 20% = 220; both % = 58 + 47 + 20 - 100 = 25%, giving 55. Shortcut: recover the total from the neither part first."
 },
 {
  "question": "Which description fits the Venn diagram for Positive multiples of 3 and Positive multiples of 5?",
  "options": [
   "Identical circles (exactly the same set)",
   "Separate circles (no overlap)",
   "One circle completely inside the other",
   "Overlapping circles (some common part)"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Multiples of 15 lie in both sets, but many multiples lie in only one. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Out of 55 residents of a housing block, 20 watch news online and 9 do both activities. How many watch news online but do not read a newspaper?",
  "options": [
   "20",
   "11",
   "35",
   "21"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Only second = 20 - 9 = 11. Shortcut: 'B but not A' = B - both."
 },
 {
  "question": "Suppose '-' means '÷', '+' means '×', '×' means '-', '÷' means '+'. Find the value of (36 - 12) + 8 × 3 ÷ 6, using BODMAS after substitution.",
  "options": [
   "37",
   "27",
   "28",
   "17"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "After substitution: (36 ÷ 12) × 8 - 3 + 6 = 27. Shortcut: substitute, then brackets first, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "In a group of 60 members of a fitness centre, 35 do running and 20 do swimming. What is the maximum possible number who do both?",
  "options": [
   "25",
   "35",
   "20",
   "30"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Both cannot exceed the smaller group, 20, and that is attainable. Shortcut: maximum overlap = min(A, B)."
 },
 {
  "question": "Given '$' means '<'; '&' means '='; '*' means '>' and the statements A $ B, B & C, which conclusion is certain?",
  "options": [
   "Relationship between A and C cannot be determined",
   "A = C",
   "A > C",
   "A < C"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "A < B and B = C, so A < C. Shortcut: replace B by C in the chain."
 },
 {
  "question": "Which two numbers on the left side should be interchanged to make the equation correct? 11 - 15 + 10 × 9 = 104",
  "options": [
   "11 and 10",
   "10 and 9",
   "11 and 9",
   "11 and 15"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Swap 11 and 9: 9 - 15 + 10 × 11 = 104. Shortcut: check pairs beside ×/÷ first; they move the value most."
 },
 {
  "question": "Among 81 members, 31 like badminton, 30 like table tennis and 38 like volleyball; 4 like all three and 11 like none. How many like exactly two?",
  "options": [
   "29",
   "31",
   "25",
   "21"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Singles sum 99 counts exactly-two twice and triple thrice; exactly two = 99 - 70 - 2×4 = 21. Shortcut: exactly two = singles - union - 2(triple)."
 },
 {
  "question": "Find the pair of numbers on the left side whose interchange makes 11 + 9 × 21 - 35 + 4 = 231 a correct equation.",
  "options": [
   "11 and 21",
   "35 and 4",
   "9 and 21",
   "21 and 35"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Swap 35 and 4: 11 + 9 × 21 - 4 + 35 = 231. Shortcut: check pairs beside ×/÷ first; they move the value most."
 },
 {
  "question": "Among 200 residents, 92 like newspapers, 78 like magazines and 64 like novels. Pair counts (including all-three) are 34, 28 and 22, and 10 like all three. What percentage like none of the three?",
  "options": [
   "15%",
   "20%",
   "5%",
   "80%"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Union = 234 - 84 + 10 = 160; none = 40, i.e. 20%. Shortcut: inclusion-exclusion first, percentage last."
 },
 {
  "question": "Among some students in a hostel, 45% drink tea, 35% drink coffee and 12% do both. If 64 do neither, how many drink coffee only?",
  "options": [
   "56",
   "70",
   "64",
   "46"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Neither % = 100 - (45 + 35 - 12) = 32%, so total = 200; only second = (35 - 12)% of 200 = 46. Shortcut: neither percentage unlocks the total."
 },
 {
  "question": "Among 88 students, 40 like history, 31 like geography and 36 like civics; 11 like history and geography, 9 like geography and civics, 13 like civics and history (these pair counts include those who like all three), and 4 like all three. How many like none of the three?",
  "options": [
   "14",
   "78",
   "20",
   "10"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Union = 107 - 33 + 4 = 78; none = 88 - 78 = 10. Shortcut: find the union first, then subtract from total."
 },
 {
  "question": "Given that '÷' means '-', '-' means '×', calculate 20 ÷ 4 - 3 following BODMAS after substitution.",
  "options": [
   "8",
   "18",
   "2",
   "48"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "After substitution: 20 - 4 × 3 = 8. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Suppose '-' means '÷', '÷' means '+'. Find the value of 15 - 5 ÷ 2, using BODMAS after substitution.",
  "options": [
   "15",
   "-5",
   "5",
   "10"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "After substitution: 15 ÷ 5 + 2 = 5. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "In a survey of 250 students in a seminar, 48% like history, 36% like geography and 12% do both. How many do neither?",
  "options": [
   "30",
   "70",
   "80",
   "180"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Neither = 100 - (48 + 36 - 12) = 28%, which is 70 of 250. Shortcut: find the neither percentage before converting."
 },
 {
  "question": "Among 250 students, 44% like algebra, 36% like geometry and 30% like trigonometry. The pair percentages (including all-three) are 16%, 12% and 10%, and 18% like none. How many like all three?",
  "options": [
   "35",
   "45",
   "25",
   "40"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Triple % = 82 - 110 + 38 = 10%, so the count is 25. Shortcut: run inclusion-exclusion in percentages."
 },
 {
  "question": "In a survey of 70 students in a coaching batch, 34 like mathematics, 30 like science and 14 do both. How many do exactly one of the two?",
  "options": [
   "20",
   "46",
   "36",
   "50"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Exactly one = 34 + 30 - 2×14 = 36. Shortcut: exactly one = A + B - 2(both)."
 },
 {
  "question": "Choose the correct Venn relation between Students who play cricket and Students who play football.",
  "options": [
   "Overlapping circles (some common part)",
   "One circle completely inside the other",
   "Separate circles (no overlap)",
   "Identical circles (exactly the same set)"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Some students may play both games and others only one. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Among some residents of a housing block, 86 watch news online and 30 do both activities. Those who read a newspaper only are 24% of the group and number 48. How many do neither?",
  "options": [
   "76",
   "48",
   "66",
   "50"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Total = 48 ÷ 24% = 200; A = 48 + 30 = 78; neither = 200 - (78 + 86 - 30) = 66. Shortcut: rebuild A and total before finding neither."
 },
 {
  "question": "Among 87 members surveyed on singing, dancing and acting, 10 like none, 15 like dancing only, 17 like acting only, 22 like exactly two and 4 like all three. How many like singing only?",
  "options": [
   "19",
   "77",
   "36",
   "41"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Union = 87 - 10 = 77; only singing = 77 - 15 - 17 - 22 - 4 = 19. Shortcut: subtract every other union region."
 },
 {
  "question": "Vikram must select the equation that is mathematically correct. Which one should Vikram choose?",
  "options": [
   "48 ÷ (8 - 3) + 7 = 25",
   "48 - 8 × 3 + 7 = 25",
   "48 ÷ 8 × 3 + 7 = 25",
   "48 ÷ 8 + 3 × 7 = 25"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "48 ÷ 8 × 3 + 7 = 25 by BODMAS; the other options do not give 25. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "Interchanging which pair of numbers on the left side makes 24 + 3 × 15 - 8 = 79 correct?",
  "options": [
   "24 and 3",
   "24 and 8",
   "3 and 15",
   "24 and 15"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Swap 24 and 15: 15 + 3 × 24 - 8 = 79. Shortcut: check pairs beside ×/÷ first; they move the value most."
 },
 {
  "question": "Of 72 participants, 30 like trekking, 31 like camping and 27 like photography; 11 like camping and photography, 7 like photography and trekking (pair counts include all-three), 3 like all three and 8 like none. How many like trekking and camping (including all-three)?",
  "options": [
   "24",
   "9",
   "6",
   "18"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Union = 64; missing pair = 88 - 11 - 7 + 3 - 64 = 9. Shortcut: solve inclusion-exclusion for the unknown pair."
 },
 {
  "question": "Among 60 students in Class 8A, 28 play cricket and 22 play football. If 20 do neither, how many do both?",
  "options": [
   "20",
   "10",
   "6",
   "30"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Both = 28 + 22 - (60 - 20) = 10. Shortcut: both = A + B - (total - neither)."
 },
 {
  "question": "Find the pair of signs on the left side whose interchange makes 11 + 10 + 5 - 15 × 8 = 88 a correct equation.",
  "options": [
   "× and ÷",
   "- and ×",
   "+ and -",
   "+ and ÷"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Swap - and ×: 11 + 10 + 5 × 15 - 8 = 88. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "Which pair of signs on the left side must swap places so that 24 ÷ 6 + 27 × 12 + 17 = 312 becomes correct?",
  "options": [
   "+ and -",
   "× and ÷",
   "+ and ×",
   "- and ÷"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Swap + and ×: 24 ÷ 6 × 27 + 12 × 17 = 312. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "Among students surveyed about tea, coffee and juice, the pair counts (including all-three) are 14, 13 and 11, and 5 like all three. How many like at least two?",
  "options": [
   "28",
   "38",
   "23",
   "33"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "At least two = 38 - 2×5 = 28. Shortcut: pairs count the triple 3 times; keep it once."
 },
 {
  "question": "With '×' means '+', '+' means '-', evaluate 8 × 3 + 4. (Substitute first, then use BODMAS.)",
  "options": [
   "7",
   "-3",
   "17",
   "28"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "After substitution: 8 + 3 - 4 = 7. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Given that '÷' means '-', '-' means '×', '×' means '+', calculate 50 ÷ 10 - 3 × 4 following BODMAS after substitution.",
  "options": [
   "34",
   "-7",
   "24",
   "124"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "After substitution: 50 - 10 × 3 + 4 = 24. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Find the pair of numbers on the left side whose interchange makes 5 × 8 + 6 - 11 = 42 a correct equation.",
  "options": [
   "8 and 11",
   "5 and 11",
   "5 and 6",
   "5 and 8"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Swap 5 and 6: 6 × 8 + 5 - 11 = 42. Shortcut: check pairs beside ×/÷ first; they move the value most."
 },
 {
  "question": "Among some members, 48 like yoga, 41 like running and 36 like swimming; 16 like yoga and running, 13 like running and swimming, 14 like swimming and yoga (these pair counts include those who like all three), and 6 like all three; 13 like none of the three. How many were surveyed in all?",
  "options": [
   "138",
   "88",
   "95",
   "101"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Union = 125 - 43 + 6 = 88; total = 88 + 13 = 101. Shortcut: total = union + neither."
 },
 {
  "question": "Dev is told to pick the correct equation using BODMAS. Which equation is it?",
  "options": [
   "90 ÷ 15 × 4 - 7 + 13 = 30",
   "90 ÷ (15 - 5) × 4 - 7 + 13 = 30",
   "90 - 15 × 4 - 7 + 13 = 30",
   "90 ÷ 15 × 4 - 7 - 13 = 30"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "90 ÷ 15 × 4 - 7 + 13 = 30 by BODMAS; the other options do not give 30. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "Among 400 workers in a factory unit, 55% work the morning shift, 40% work overtime and 18% do both. How many work the morning shift only?",
  "options": [
   "148",
   "158",
   "220",
   "72"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Only first = (55 - 18)% of 400 = 148. Shortcut: work in percentages, convert at the end."
 },
 {
  "question": "Among 80 students, 36 like Hindi, 33 like Malayalam and 28 like Tamil. The pair counts (including all-three) are 11, 10 and 9, and 9 like none. How many like all three?",
  "options": [
   "14",
   "13",
   "9",
   "4"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Union = 80 - 9 = 71; triple = 71 - 97 + 30 = 4. Shortcut: rearrange union = singles - pairs + triple."
 },
 {
  "question": "Kabir is told to pick the correct equation using BODMAS. Which equation is it?",
  "options": [
   "7 × (8 - 36) ÷ 6 + 4 = 54",
   "7 × 8 - 36 ÷ 6 + 4 = 54",
   "7 + 8 × 36 ÷ 6 + 4 = 54",
   "7 × 8 - 36 ÷ 6 - 4 = 54"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "7 × 8 - 36 ÷ 6 + 4 = 54 by BODMAS; the other options do not give 54. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "If '+' means '×', '×' means '-', what is the value of 6 + 4 × 3? (Apply BODMAS after substitution.)",
  "options": [
   "31",
   "18",
   "21",
   "11"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "After substitution: 6 × 4 - 3 = 21. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Of 80 employees in an office, 37 speak Hindi, 33 speak English and 15 do both. How many do neither?",
  "options": [
   "25",
   "40",
   "10",
   "35"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "At least one = 37 + 33 - 15 = 55, so neither = 80 - 55 = 25. Shortcut: neither = total - (A + B - both)."
 },
 {
  "question": "If '×' means '-', '-' means '+', what is the value of 7 × 5 - 10? (Apply BODMAS after substitution.)",
  "options": [
   "25",
   "22",
   "2",
   "12"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "After substitution: 7 - 5 + 10 = 12. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Suppose '+' means '×', '×' means '-', '-' means '+'. Find the value of 18 + 6 × 4 - 8, using BODMAS after substitution.",
  "options": [
   "122",
   "34",
   "102",
   "112"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "After substitution: 18 × 6 - 4 + 8 = 112. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Of some members, 25 like reading, 7 like reading and coding, 8 like chess and reading (pair counts include all-three) and 3 like all three. How many like reading only?",
  "options": [
   "13",
   "25",
   "16",
   "10"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Only reading = 25 - 7 - 8 + 3 = 13. Shortcut: A - AB - CA + triple (triple was removed twice)."
 },
 {
  "question": "Of 150 members of a fitness centre, 60% do running and 20% do both activities. How many do running only?",
  "options": [
   "60",
   "70",
   "90",
   "30"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Only first = (60 - 20)% of 150 = 60. Shortcut: subtract percentages first, then convert to a count."
 },
 {
  "question": "Which pair of numbers on the left side must swap places so that 22 + 15 × 4 - 25 = 78 becomes correct?",
  "options": [
   "15 and 4",
   "22 and 25",
   "4 and 25",
   "22 and 15"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Swap 22 and 15: 15 + 22 × 4 - 25 = 78. Shortcut: check pairs beside ×/÷ first; they move the value most."
 },
 {
  "question": "Among 200 residents of a village, 110 grow paddy, 45% grow vegetables and 30 do both. What percentage grow vegetables only?",
  "options": [
   "15%",
   "45%",
   "40%",
   "30%"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Second group = 45% of 200 = 90; only second = 90 - 30 = 60 = 30%. Shortcut: convert B% to a count, subtract both, convert back."
 },
 {
  "question": "With '÷' means '-', '+' means '×', '×' means '÷', evaluate 36 ÷ 6 + 4 × 3. (Substitute first, then use BODMAS.)",
  "options": [
   "28",
   "38",
   "18",
   "40"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "After substitution: 36 - 6 × 4 ÷ 3 = 28. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Sana is told to pick the correct equation using BODMAS. Which equation is it?",
  "options": [
   "12 + 6 ÷ 3 - 2 = 4",
   "(12 - 6) ÷ 3 - 2 = 4",
   "(12 + 6) ÷ 3 + 2 = 4",
   "(12 + 6) ÷ 3 - 2 = 4"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "(12 + 6) ÷ 3 - 2 = 4 by BODMAS; the other options do not give 4. Shortcut: evaluate ×/÷ parts before +/− in each option."
 },
 {
  "question": "Suppose '%' means '>'; '@' means '<'; '#' means '=', and X % Y, Z % Y. Which conclusion must be true?",
  "options": [
   "X < Z",
   "Relationship between X and Z cannot be determined",
   "X > Z",
   "X = Z"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Both X and Z exceed Y, but nothing compares X with Z. Shortcut: a common smaller element gives no order between the two."
 },
 {
  "question": "If '%' means '>'; '@' means '<'; '#' means '=', and P % Q, Q % R, which conclusion definitely follows?",
  "options": [
   "P > R",
   "P = R",
   "Relationship between P and R cannot be determined",
   "P < R"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "P > Q and Q > R, so P > R. Shortcut: chain the inequalities in one direction."
 },
 {
  "question": "Which Venn diagram relation best represents Roses and Tulips?",
  "options": [
   "Overlapping circles (some common part)",
   "Identical circles (exactly the same set)",
   "Separate circles (no overlap)",
   "One circle completely inside the other"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "No flower is both a rose and a tulip. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Of 300 students in an art class, 62% like sketching and 48% like painting. If 15% do neither, how many do both?",
  "options": [
   "30",
   "85",
   "75",
   "45"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Both % = 62 + 48 + 15 - 100 = 25%, so both = 75. Shortcut: both% = A% + B% + neither% - 100."
 },
 {
  "question": "Given '%' means '≥'; '@' means '≤'; '#' means '>'; '$' means '<' and the statements A % B, C @ B, which conclusion is certain?",
  "options": [
   "A = C",
   "A < C",
   "A > C",
   "A ≥ C"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "A ≥ B ≥ C, so A ≥ C; equality is possible, so A > C is not certain. Shortcut: keep ≥ when no strict link forces >."
 },
 {
  "question": "In a group of students, 41 like mathematics, 35 like science and 32 like English; 12 like mathematics and science, 10 like science and English, 11 like English and mathematics (these pair counts include those who like all three), and 4 like all three. How many like exactly one of the three?",
  "options": [
   "79",
   "54",
   "75",
   "64"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Exactly one = 108 - 2×33 + 3×4 = 54. Shortcut: exactly one = singles - 2(pairs) + 3(triple)."
 },
 {
  "question": "In a Venn diagram, how are Positive multiples of 4 and Positive multiples of 2 related?",
  "options": [
   "Overlapping circles (some common part)",
   "Separate circles (no overlap)",
   "Identical circles (exactly the same set)",
   "One circle completely inside the other"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Every multiple of 4 is a multiple of 2, but not conversely. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Choose the correct Venn relation between Mothers and Women.",
  "options": [
   "Identical circles (exactly the same set)",
   "Separate circles (no overlap)",
   "One circle completely inside the other",
   "Overlapping circles (some common part)"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Every mother is a woman, but not every woman is a mother. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Which Venn diagram relation best represents Dogs and Animals?",
  "options": [
   "Separate circles (no overlap)",
   "One circle completely inside the other",
   "Identical circles (exactly the same set)",
   "Overlapping circles (some common part)"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Every dog is an animal, but not every animal is a dog. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "With '+' means '×', '÷' means '-', '×' means '+', evaluate 8 + 12 ÷ 3 × 2. (Substitute first, then use BODMAS.)",
  "options": [
   "16",
   "85",
   "95",
   "105"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "After substitution: 8 × 12 - 3 + 2 = 95. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Which two signs on the left side should be interchanged to make the equation correct? 11 - 5 × 10 + 7 = 76",
  "options": [
   "+ and ×",
   "- and ÷",
   "+ and ÷",
   "× and ÷"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Swap + and ×: 11 - 5 + 10 × 7 = 76. Shortcut: test swaps involving ×/÷ first; they change BODMAS order."
 },
 {
  "question": "Let '+' means '÷', '-' means '×', '×' means '-', '÷' means '+'. What does 60 + 20 - 5 × 3 ÷ 7 equal under BODMAS after substitution?",
  "options": [
   "9",
   "19",
   "29",
   "24"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "After substitution: 60 ÷ 20 × 5 - 3 + 7 = 19. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Two circles represent Cats and Dogs. How should the circles be drawn?",
  "options": [
   "Separate circles (no overlap)",
   "Identical circles (exactly the same set)",
   "One circle completely inside the other",
   "Overlapping circles (some common part)"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "No animal is both a cat and a dog. Shortcut: ask 'all, some, or none in common?' before drawing."
 },
 {
  "question": "Given that '÷' means '-', '+' means '×', '×' means '÷', '-' means '+', calculate 72 ÷ 8 + 6 × 3 - 10 following BODMAS after substitution.",
  "options": [
   "66",
   "138",
   "76",
   "17"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "After substitution: 72 - 8 × 6 ÷ 3 + 10 = 66. Shortcut: substitute, then ×/÷ before +/− (BODMAS)."
 },
 {
  "question": "Among 90 participants in a workshop, 48 use a laptop. How many do not use a laptop?",
  "options": [
   "42",
   "20",
   "48",
   "22"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Not first = 90 - 48 = 42. Shortcut: 'not A' = total - A."
 }
],
 "nonverbal": [
 {
  "question": "In a figure series the numbers of sides are 3, 4, 5, 6. How many sides does the next figure have?",
  "options": [
   "8",
   "9",
   "7",
   "6"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The side count rises by 1 each step: 6 + 1 = 7."
 },
 {
  "question": "Figures in a series contain 2, 4, 6 and 8 dots respectively. How many dots are in the next figure?",
  "options": [
   "11",
   "10",
   "12",
   "9"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Dots increase by 2 each time: 8 + 2 = 10."
 },
 {
  "question": "A row of 8 squares is shaded progressively: 1, then 2, then 3, then 4 squares are shaded. How many are shaded in the next figure?",
  "options": [
   "6",
   "7",
   "4",
   "5"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "One more square is shaded each step: 4 + 1 = 5."
 },
 {
  "question": "An arrow points North, then East, then South, turning 90 degrees clockwise each time. Which way does it point next?",
  "options": [
   "North",
   "West",
   "East",
   "South"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Clockwise quarter-turns run North, East, South, West."
 },
 {
  "question": "Figures in a series contain 5, 4, 3 and 2 circles. How many circles are in the next figure?",
  "options": [
   "2",
   "1",
   "3",
   "4"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "The count falls by 1 each step: 2 - 1 = 1."
 },
 {
  "question": "A series alternates circle, square, circle, square. Which shape comes next?",
  "options": [
   "Square",
   "Triangle",
   "Circle",
   "Pentagon"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The two shapes alternate, so a circle follows the square."
 },
 {
  "question": "Figures in a series contain 3, 6, 12 and 24 dots. How many dots are in the next figure?",
  "options": [
   "54",
   "48",
   "36",
   "60"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "The dot count doubles each step: 24 x 2 = 48."
 },
 {
  "question": "In a figure series the numbers of sides are 3, 5, 7 and 9. How many sides does the next figure have?",
  "options": [
   "12",
   "13",
   "11",
   "10"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The side count rises by 2 each step: 9 + 2 = 11."
 },
 {
  "question": "A strip of 16 equal cells has 2, then 4, then 6, then 8 cells shaded. How many cells are shaded in the next figure?",
  "options": [
   "11",
   "12",
   "9",
   "10"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Two more cells are shaded each step: 8 + 2 = 10."
 },
 {
  "question": "An arrow points North, then North-East, then East, turning 45 degrees clockwise each time. Which way does it point next?",
  "options": [
   "South",
   "North-East",
   "South-East",
   "West"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Another 45-degree clockwise turn from East gives South-East."
 },
 {
  "question": "An arrow points East, then North, then West, turning 90 degrees anticlockwise each time. Which way does it point next?",
  "options": [
   "East",
   "South",
   "North",
   "West"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Anticlockwise quarter-turns run East, North, West, South."
 },
 {
  "question": "Figures in a series contain 2, 3, 5 and 8 dots. The increases grow by 1 each step. How many dots are in the next figure?",
  "options": [
   "13",
   "14",
   "12",
   "11"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Increases are +1, +2, +3, so next is +4: 8 + 4 = 12."
 },
 {
  "question": "Figures in a series contain 4, 8, 16 and 32 small squares. How many small squares are in the next figure?",
  "options": [
   "72",
   "48",
   "80",
   "64"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "The count doubles each step: 32 x 2 = 64."
 },
 {
  "question": "A series shows 1 triangle, 2 squares, 3 triangles, 4 squares, alternating shape while the count rises by 1. How many shapes are in the next figure?",
  "options": [
   "5",
   "6",
   "7",
   "4"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Counts run 1, 2, 3, 4, so the next figure has 5 shapes."
 },
 {
  "question": "Figures in a series contain 2, 6, 12 and 20 dots. How many dots are in the next figure?",
  "options": [
   "30",
   "32",
   "26",
   "36"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Increases are +4, +6, +8, so next is +10: 20 + 10 = 30."
 },
 {
  "question": "In a figure series the numbers of sides are the prime numbers 3, 5, 7 and 11 in order. How many sides does the next figure have?",
  "options": [
   "14",
   "13",
   "15",
   "12"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "The next prime after 11 is 13."
 },
 {
  "question": "An arrow starts pointing North. It turns 45 degrees clockwise, then 90 degrees clockwise, then 135 degrees clockwise. Which way does it finally point?",
  "options": [
   "West",
   "East",
   "South",
   "North"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Total turn is 45 + 90 + 135 = 270 degrees clockwise from North, which is West."
 },
 {
  "question": "Figures in a series contain 1, 3, 7 and 15 shaded squares. How many shaded squares are in the next figure?",
  "options": [
   "31",
   "32",
   "23",
   "40"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Each term is double the previous plus 1: 15 x 2 + 1 = 31."
 },
 {
  "question": "Figures in a series contain 1, 10, 2, 9, 3 and 8 dots, two interleaved sequences. How many dots are in the next figure?",
  "options": [
   "4",
   "5",
   "6",
   "3"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Odd-position counts run 1, 2, 3, so the next is 4."
 },
 {
  "question": "In a figure series the numbers of sides are 4, 6, 9 and 13. How many sides does the next figure have?",
  "options": [
   "19",
   "18",
   "20",
   "17"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Increases are +2, +3, +4, so next is +5: 13 + 5 = 18."
 },
 {
  "question": "A rectangular sheet is folded in half 1 time(s), and 1 hole(s) are punched through all layers, away from every fold. How many holes are there when it is unfolded?",
  "options": [
   "3",
   "4",
   "2",
   "1"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "There are 2 layers, so 1 x 2 = 2 holes."
 },
 {
  "question": "A square sheet is folded in half 2 time(s), and 1 hole(s) are punched through all layers, away from every fold. How many holes are there when it is unfolded?",
  "options": [
   "5",
   "4",
   "6",
   "3"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "There are 4 layers, so 1 x 4 = 4 holes."
 },
 {
  "question": "A rectangular sheet is folded in half 1 time(s), and 2 hole(s) are punched through all layers, away from every fold. How many holes are there when it is unfolded?",
  "options": [
   "4",
   "5",
   "6",
   "3"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "There are 2 layers, so 2 x 2 = 4 holes."
 },
 {
  "question": "A sheet is folded in half, then in half again, then in half a third time. How many layers thick is the folded sheet?",
  "options": [
   "8",
   "9",
   "10",
   "7"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each half-fold doubles the layers: 2 x 2 x 2 = 8."
 },
 {
  "question": "A rectangular sheet is folded in half. A semicircle is cut out of the folded edge, away from the corners. What shape is the hole when the sheet is unfolded?",
  "options": [
   "A circle",
   "A semicircle",
   "A square",
   "A triangle"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "The two semicircular cuts join across the fold to form one circle."
 },
 {
  "question": "A square sheet is folded in half 3 times and 2 holes are punched through all layers, away from every fold and from each other. How many holes appear on unfolding?",
  "options": [
   "18",
   "16",
   "14",
   "24"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Layers = 2^3 = 8; holes = 2 x 8 = 16."
 },
 {
  "question": "A rectangular sheet is folded in half 2 times and 3 holes are punched through all layers, away from every fold and from each other. How many holes appear on unfolding?",
  "options": [
   "15",
   "9",
   "16",
   "12"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Layers = 2^2 = 4; holes = 3 x 4 = 12."
 },
 {
  "question": "A circular sheet is folded in half 4 times and 1 holes are punched through all layers, away from every fold and from each other. How many holes appear on unfolding?",
  "options": [
   "17",
   "15",
   "16",
   "32"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Layers = 2^4 = 16; holes = 1 x 16 = 16."
 },
 {
  "question": "A square sheet is folded in half 3 times and 3 holes are punched through all layers, away from every fold and from each other. How many holes appear on unfolding?",
  "options": [
   "27",
   "21",
   "32",
   "24"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Layers = 2^3 = 8; holes = 3 x 8 = 24."
 },
 {
  "question": "A sheet is folded into 3 equal parts so that 3 layers lie on top of each other, and 1 hole is punched through all layers away from the folds. How many holes are there on unfolding?",
  "options": [
   "4",
   "3",
   "5",
   "2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "One punch through 3 layers gives 3 holes."
 },
 {
  "question": "A sheet is folded in half 4 times. How many layers thick is it before any cut is made?",
  "options": [
   "16",
   "18",
   "8",
   "24"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Layers double each time: 2^4 = 16."
 },
 {
  "question": "A square sheet is folded in half 4 times and 2 holes are punched through all layers, away from every fold. How many holes are there on unfolding?",
  "options": [
   "36",
   "16",
   "48",
   "32"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Layers = 2^4 = 16; holes = 2 x 16 = 32."
 },
 {
  "question": "A sheet is first folded in half, then the folded sheet is folded into 3 equal parts, giving 6 layers. Two holes are punched through all layers away from the folds. How many holes appear on unfolding?",
  "options": [
   "13",
   "14",
   "11",
   "12"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Holes = 2 punches x 6 layers = 12."
 },
 {
  "question": "A long strip is folded in half 5 times and 1 hole is punched through all layers away from every fold. How many holes are there on unfolding?",
  "options": [
   "34",
   "16",
   "48",
   "32"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Layers = 2^5 = 32, so one punch gives 32 holes."
 },
 {
  "question": "A square sheet is folded in half twice to make a smaller square. A small triangle is cut off the corner where the two folds meet, which is the centre of the original sheet. What is seen on unfolding?",
  "options": [
   "Four separate triangular holes",
   "One triangular hole at a corner",
   "One diamond-shaped hole at the centre",
   "Two diamond-shaped holes"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The cut removes the centre point, leaving a single diamond-shaped hole in the middle."
 },
 {
  "question": "Which capital letter looks exactly the same in a vertical mirror placed beside it?",
  "options": [
   "A",
   "B",
   "F",
   "G"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "A has vertical symmetry, so its mirror image is unchanged."
 },
 {
  "question": "What is the mirror image of the lowercase letter b?",
  "options": [
   "b",
   "p",
   "d",
   "q"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "A vertical mirror swaps left and right, turning b into d."
 },
 {
  "question": "What is the mirror image of the lowercase letter p?",
  "options": [
   "q",
   "p",
   "b",
   "d"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "A vertical mirror swaps left and right, turning p into q."
 },
 {
  "question": "Which capital letter looks exactly the same in its water image (reflection in a horizontal surface below it)?",
  "options": [
   "A",
   "H",
   "F",
   "G"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "H has horizontal symmetry, so its water image is unchanged."
 },
 {
  "question": "Which word looks exactly the same in a vertical mirror placed beside it?",
  "options": [
   "MOM",
   "CAT",
   "DOG",
   "PEN"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "M and O are mirror-symmetric and MOM reads the same reversed."
 },
 {
  "question": "What is the mirror image of the lowercase letter d?",
  "options": [
   "b",
   "d",
   "p",
   "q"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "A vertical mirror swaps left and right, turning d into b."
 },
 {
  "question": "Which capital letter looks exactly the same in its water image?",
  "options": [
   "A",
   "M",
   "F",
   "X"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "X has horizontal symmetry, so its water image is unchanged."
 },
 {
  "question": "How many letters of the word MATH look exactly the same in a vertical mirror?",
  "options": [
   "5",
   "6",
   "3",
   "4"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Mirror-symmetric letters in MATH number 4."
 },
 {
  "question": "How many letters of the word BOOK look exactly the same in a vertical mirror?",
  "options": [
   "2",
   "3",
   "4",
   "1"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Mirror-symmetric letters in BOOK number 2."
 },
 {
  "question": "Which capital letter does NOT look the same in a vertical mirror?",
  "options": [
   "H",
   "O",
   "F",
   "X"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "H, O and X have vertical symmetry; F does not."
 },
 {
  "question": "Which capital letter does NOT look the same in its water image?",
  "options": [
   "C",
   "D",
   "A",
   "E"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "C, D and E have horizontal symmetry; A does not."
 },
 {
  "question": "What is the mirror image of the lowercase letter q?",
  "options": [
   "q",
   "p",
   "b",
   "d"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "A vertical mirror swaps left and right, turning q into p."
 },
 {
  "question": "In standard letter forms, the water image of the capital letter M looks like which capital letter?",
  "options": [
   "W",
   "M",
   "H",
   "V"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Flipping M top-to-bottom gives a shape like W."
 },
 {
  "question": "What is the mirror image of the word WOW, read left to right?",
  "options": [
   "MOM",
   "WOM",
   "OWW",
   "WOW"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "W and O are mirror-symmetric and WOW reads the same reversed."
 },
 {
  "question": "What is the mirror image of the letters TO, read left to right?",
  "options": [
   "TO",
   "OA",
   "OT",
   "TA"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "T and O are mirror-symmetric, but their order reverses to OT."
 },
 {
  "question": "How many letters of the word WAVY look exactly the same in a vertical mirror?",
  "options": [
   "5",
   "6",
   "3",
   "4"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "All 4 letters of WAVY have the required symmetry."
 },
 {
  "question": "How many letters of the word CODE look exactly the same in a water image?",
  "options": [
   "5",
   "6",
   "4",
   "3"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "All 4 letters of CODE have the required symmetry."
 },
 {
  "question": "What is the mirror image of the word OTTO, read left to right?",
  "options": [
   "OTOT",
   "TOTO",
   "OTTO",
   "OTTA"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "O and T are mirror-symmetric and OTTO reads the same reversed."
 },
 {
  "question": "A vertical mirror is placed beside the word CAT. The leftmost symbol in the mirror image is the mirror image of which original letter?",
  "options": [
   "C",
   "A",
   "None of the letters",
   "T"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Mirror images reverse left-right order, so the last letter T appears first."
 },
 {
  "question": "What is the water image of the word HIDE, read left to right?",
  "options": [
   "HIDE",
   "EDIH",
   "HIDF",
   "DIHE"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "H, I, D and E each have horizontal symmetry and water reflection keeps left-right order."
 },
 {
  "question": "A square is drawn with one diagonal. Which shape can be traced using the drawn lines?",
  "options": [
   "Circle",
   "Pentagon",
   "Triangle",
   "Hexagon"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The diagonal splits the square into two triangles."
 },
 {
  "question": "A circle is drawn inside a square, touching all four sides. Which shape is present as a complete outline in the figure?",
  "options": [
   "Triangle",
   "Pentagon",
   "Circle",
   "Hexagon"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "The circle itself is drawn inside the square."
 },
 {
  "question": "A rectangle is divided by one vertical line into two equal parts. Which shape can be traced using the drawn lines?",
  "options": [
   "A smaller rectangle",
   "Circle",
   "Pentagon",
   "Hexagon"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Each half of the divided rectangle is a smaller rectangle."
 },
 {
  "question": "A square is drawn with both diagonals. Which shape can be traced using the drawn lines?",
  "options": [
   "Circle",
   "Pentagon",
   "Right-angled triangle",
   "Hexagon"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Each diagonal half of the square is a right-angled triangle."
 },
 {
  "question": "A house outline is drawn as a square with a triangle on top sharing the square's top side. Which shape can be traced using the drawn lines?",
  "options": [
   "Circle",
   "Hexagon",
   "Triangle",
   "Octagon"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "The roof is a triangle sharing the top side of the square."
 },
 {
  "question": "A 2 by 2 grid of four equal small squares is drawn. Which shape can be traced using the grid lines?",
  "options": [
   "A larger square made of the four small squares",
   "Circle",
   "Triangle",
   "Pentagon"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "The outer boundary of the 2 by 2 grid is a larger square."
 },
 {
  "question": "A regular hexagon is drawn with straight lines from its centre to all six vertices. Which shape can be traced using the drawn lines?",
  "options": [
   "Circle",
   "Triangle",
   "Square",
   "Pentagon"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Two adjacent radii and one side of the hexagon form a triangle."
 },
 {
  "question": "A triangle has the midpoints of its sides joined to each other. Which shape appears in the middle of the figure?",
  "options": [
   "A square",
   "A circle",
   "An upside-down triangle",
   "A pentagon"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Joining the midpoints creates a central inverted triangle."
 },
 {
  "question": "A square is drawn with both diagonals and both lines joining opposite midpoints. Which shape can be traced using the drawn lines?",
  "options": [
   "Circle",
   "Pentagon",
   "Hexagon",
   "A smaller square in one corner"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "The two midlines divide the square into four smaller squares, one in each corner."
 },
 {
  "question": "A circle is drawn with one diameter. Which shape can be traced using the drawn lines?",
  "options": [
   "Square",
   "Triangle",
   "Semicircle",
   "Pentagon"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "The diameter and half the circumference bound a semicircle."
 },
 {
  "question": "On a standard dice, opposite faces add up to 7. Which number is opposite 1?",
  "options": [
   "7",
   "8",
   "5",
   "6"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Opposite faces sum to 7, so 1 is opposite 6."
 },
 {
  "question": "On a standard dice, opposite faces add up to 7. Which number is opposite 2?",
  "options": [
   "6",
   "7",
   "4",
   "5"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Opposite faces sum to 7, so 2 is opposite 5."
 },
 {
  "question": "A stack of cubes has 3 cubes in the bottom layer, 2 in the middle layer and 1 on top. How many cubes are in the stack?",
  "options": [
   "7",
   "8",
   "5",
   "6"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Total cubes = 3 + 2 + 1 = 6."
 },
 {
  "question": "A 3 by 3 by 3 cube is painted on all outer faces and cut into unit cubes. How many unit cubes have paint on 3 faces?",
  "options": [
   "9",
   "10",
   "8",
   "7"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Only the 8 corner cubes have 3 painted faces."
 },
 {
  "question": "How many unit cubes make up a solid 2 by 2 by 2 cube?",
  "options": [
   "8",
   "9",
   "10",
   "7"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Total = 2 x 2 x 2 = 8."
 },
 {
  "question": "A 4 by 4 by 4 cube is painted on all outer faces and cut into unit cubes. How many unit cubes have paint on exactly 1 face?",
  "options": [
   "24",
   "28",
   "16",
   "32"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Face-centre cubes: 6 x (4-2)^2 = 6 x 4 = 24."
 },
 {
  "question": "A 4 by 4 by 4 cube is painted on all outer faces and cut into unit cubes. How many unit cubes have paint on exactly 2 faces?",
  "options": [
   "28",
   "16",
   "36",
   "24"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Edge cubes excluding corners: 12 x (4-2) = 24."
 },
 {
  "question": "A 4 by 4 by 4 cube is painted on all outer faces and cut into unit cubes. How many unit cubes have no paint at all?",
  "options": [
   "9",
   "8",
   "10",
   "7"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Interior cubes: (4-2)^3 = 2^3 = 8."
 },
 {
  "question": "A dice net has faces 1, 2, 3, 4 in a row from left to right, with 5 attached above 2 and 6 attached below 2. When folded, which number is opposite 1?",
  "options": [
   "4",
   "3",
   "5",
   "2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "In this net opposite pairs are 1-3, 2-4 and 5-6, so 1 is opposite 3."
 },
 {
  "question": "A dice net has faces 2, 5, 4, 3 in a row from left to right, with 1 attached above 5 and 6 attached below 5. When folded, which number is opposite 5?",
  "options": [
   "4",
   "3",
   "5",
   "2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "In this net opposite pairs are 2-4, 5-3 and 1-6, so 5 is opposite 3."
 },
 {
  "question": "A dice net has faces 6, 1, 2, 5 in a row from left to right, with 3 attached above 1 and 4 attached below 1. When folded, which number is opposite 3?",
  "options": [
   "5",
   "4",
   "6",
   "3"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "In this net opposite pairs are 6-2, 1-5 and 3-4, so 3 is opposite 4."
 },
 {
  "question": "A stack has four columns of cubes with heights 3, 2, 2 and 1, standing on separate squares. How many cubes are there in total?",
  "options": [
   "9",
   "8",
   "10",
   "7"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Total cubes = 3 + 2 + 2 + 1 = 8."
 },
 {
  "question": "On a standard dice, opposite faces add up to 7. If 3 is on top, which number is at the bottom?",
  "options": [
   "5",
   "6",
   "3",
   "4"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Top and bottom are opposite: 7 - 3 = 4."
 },
 {
  "question": "A 5 by 5 by 5 cube is painted on all outer faces and cut into unit cubes. How many unit cubes have paint on exactly 1 face?",
  "options": [
   "54",
   "60",
   "45",
   "63"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Face-centre cubes: 6 x (5-2)^2 = 6 x 9 = 54."
 },
 {
  "question": "A 5 by 5 by 5 cube is painted on all outer faces and cut into unit cubes. How many unit cubes have no paint at all?",
  "options": [
   "30",
   "27",
   "18",
   "36"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Interior cubes: (5-2)^3 = 3^3 = 27."
 },
 {
  "question": "A 6 by 6 by 6 cube is painted on all outer faces and cut into unit cubes. How many unit cubes have paint on exactly 2 faces?",
  "options": [
   "48",
   "52",
   "36",
   "60"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Edge cubes excluding corners: 12 x (6-2) = 48."
 },
 {
  "question": "Nine columns of cubes stand on a 3 by 3 base. Their heights, row by row, are 1, 2, 1, 2, 3, 2, 1, 2, 1. How many cubes are there in total?",
  "options": [
   "16",
   "15",
   "12",
   "18"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Sum of heights = 1+2+1+2+3+2+1+2+1 = 15."
 },
 {
  "question": "A dice net has faces 4, 1, 3, 6 in a row from left to right, with 2 attached above 1 and 5 attached below 1. When folded, what is the sum of the numbers opposite 4 and opposite 2?",
  "options": [
   "9",
   "10",
   "7",
   "8"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Opposite pairs are 4-3, 1-6 and 2-5, so the required sum is 3 + 5 = 8."
 },
 {
  "question": "On a standard dice, opposite faces add up to 7. The top face is 5 and the front face is 2. What is the sum of the bottom and back faces?",
  "options": [
   "7",
   "8",
   "9",
   "6"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Bottom is opposite 5, so 2; back is opposite 2, so 5; sum = 2 + 5 = 7."
 },
 {
  "question": "A solid cuboid is built from unit cubes, 5 cubes long, 4 cubes wide and 3 cubes high. How many unit cubes does it contain?",
  "options": [
   "65",
   "60",
   "50",
   "70"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Total = 5 x 4 x 3 = 60."
 },
 {
  "question": "A square is drawn with one diagonal. Counting the whole figure's parts, how many triangles are formed?",
  "options": [
   "2",
   "3",
   "4",
   "1"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "One diagonal divides a square into exactly 2 triangles."
 },
 {
  "question": "A 2 by 2 grid of unit squares is drawn. How many squares of all sizes are in the figure?",
  "options": [
   "6",
   "7",
   "5",
   "4"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "There are 4 small squares plus 1 large square: 5 in total."
 },
 {
  "question": "In a 3 by 3 number pattern, each row adds up to 15. The third row is 8, 3 and a missing number. What is the missing number?",
  "options": [
   "5",
   "6",
   "3",
   "4"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Missing number = 15 - 8 - 3 = 4."
 },
 {
  "question": "A triangle has one line drawn from a vertex to the opposite side. How many triangles are there in total, including the whole triangle?",
  "options": [
   "4",
   "5",
   "2",
   "3"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "There are 2 small triangles plus the whole triangle: 3."
 },
 {
  "question": "A square is drawn with both diagonals. How many triangles of all sizes are in the figure?",
  "options": [
   "9",
   "8",
   "10",
   "7"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "4 small triangles at the centre plus 4 half-square triangles = 8."
 },
 {
  "question": "A 3 by 3 grid of unit squares is drawn. How many squares of all sizes are in the figure?",
  "options": [
   "15",
   "10",
   "14",
   "19"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Squares: 9 of size 1, 4 of size 2 and 1 of size 3; total 14."
 },
 {
  "question": "A rectangle is divided by 3 vertical lines into 4 equal strips. How many rectangles of all widths are in the figure?",
  "options": [
   "11",
   "10",
   "12",
   "9"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Rectangles spanning 1, 2, 3 or 4 strips: 4 + 3 + 2 + 1 = 10."
 },
 {
  "question": "In a pattern, the numbers of black squares in three rows are 2, 4 and 6, and each row has 9 squares in total. How many white squares are in the third row?",
  "options": [
   "4",
   "3",
   "5",
   "2"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Third row white squares = 9 - 6 = 3."
 },
 {
  "question": "Five points lie in a row on a straight line. How many line segments have both endpoints among these points?",
  "options": [
   "10",
   "11",
   "12",
   "9"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Segments = 4 + 3 + 2 + 1 = 10."
 },
 {
  "question": "A rectangle is drawn with both diagonals. How many triangles of all sizes are in the figure?",
  "options": [
   "9",
   "10",
   "7",
   "8"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "4 small triangles at the centre plus 4 half-rectangle triangles = 8."
 },
 {
  "question": "A 4 by 4 grid of unit squares is drawn. How many squares of all sizes are in the figure?",
  "options": [
   "32",
   "24",
   "36",
   "30"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Squares: 16 + 9 + 4 + 1 = 30."
 },
 {
  "question": "An equilateral triangle has the midpoints of its sides joined, dividing it into 4 congruent small triangles. How many triangles of all sizes are in the figure?",
  "options": [
   "6",
   "7",
   "5",
   "4"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "4 small triangles plus the whole triangle = 5."
 },
 {
  "question": "A rectangle is divided by 4 vertical lines into 5 equal strips. How many rectangles of all widths are in the figure?",
  "options": [
   "16",
   "10",
   "20",
   "15"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Rectangles spanning 1 to 5 strips: 5 + 4 + 3 + 2 + 1 = 15."
 },
 {
  "question": "In a 3 by 3 pattern, each row and each column adds up to 18. The first row is 5, 7, 6 and the second row is 8, 4, 6. What is the middle number of the third row?",
  "options": [
   "8",
   "9",
   "7",
   "6"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Middle column: 7 + 4 + missing = 18, so missing = 7."
 },
 {
  "question": "Six points lie in a row on a straight line. How many line segments have both endpoints among these points?",
  "options": [
   "16",
   "15",
   "10",
   "20"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Segments = 5 + 4 + 3 + 2 + 1 = 15."
 }
]
};
