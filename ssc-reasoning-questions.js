/* DP MATH WORLD — SSC General Intelligence & Reasoning question banks.
 * Batch 1 (2026-12-21): Analogy, Number & Alphabet Series — 100 each
 * (30 Easy + 40 Moderate + 30 Difficult), 200 total. Original questions
 * with explanations; answers verified at generation. Remaining 8 topics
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
]
};
