/* DP MATH WORLD — SSC General Intelligence & Reasoning question banks.
 * Batch 1 (2026-12-21): Analogy, Number & Alphabet Series — 100 each.
 * Batch 2 (2026-12-21): Coding-Decoding, Blood Relations — 100 each.
 * Each topic 30 Easy + 40 Moderate + 30 Difficult; 400 total. Original
 * questions with explanations; answers verified at generation. Remaining 6 topics
 * of the 10-topic / 1000-question Reasoning plan are Coming Soon.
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
]
};
