/* DP MATH WORLD — SSC General Awareness question banks.
 * GA complete 1,000 (2026-12-27): History, Geography, Polity, Economy,
 * Chemistry, Biology, Environment/Static/Culture 100 each; Physics 300.
 * Each 100: 30 Easy + 40 Moderate + 30 Difficult, balanced answers.
 * Original questions, explanations, no current-affairs/dated questions.
 * Gated by SSC Premium; free tier = first 2 SSC Quant topics.
 */
const SSC_GA_TOPICS = {
 "history": [
  {
   "question": "The Great Bath was found at which Indus Valley site?",
   "options": [
    "Harappa",
    "Lothal",
    "Mohenjo-daro",
    "Kalibangan"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Great Bath, a large public tank, was excavated at Mohenjo-daro."
  },
  {
   "question": "Harappa is situated on the banks of which river?",
   "options": [
    "Ravi",
    "Indus",
    "Sutlej",
    "Beas"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Harappa stands on the Ravi river in present-day Punjab, Pakistan."
  },
  {
   "question": "Which is the oldest of the four Vedas?",
   "options": [
    "Samaveda",
    "Rigveda",
    "Yajurveda",
    "Atharvaveda"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The Rigveda is the oldest Veda and among the oldest texts in the world."
  },
  {
   "question": "Gautama Buddha was born at which place?",
   "options": [
    "Bodh Gaya",
    "Lumbini",
    "Sarnath",
    "Kushinagar"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Buddha was born at Lumbini, attained enlightenment at Bodh Gaya and died at Kushinagar."
  },
  {
   "question": "Mahavira was which Tirthankara of Jainism?",
   "options": [
    "24th",
    "1st",
    "23rd",
    "21st"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Mahavira was the 24th and last Tirthankara; Parshvanatha was the 23rd."
  },
  {
   "question": "Ashoka belonged to which dynasty?",
   "options": [
    "Gupta",
    "Maurya",
    "Nanda",
    "Kushana"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Ashoka was the Mauryan emperor who ruled after the Kalinga war."
  },
  {
   "question": "After which war did Ashoka adopt Buddhism and the policy of Dhamma?",
   "options": [
    "Kalinga War",
    "Battle of Panipat",
    "Battle of Hydaspes",
    "Battle of Tarain"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The bloodshed of the Kalinga War (c. 261 BCE) changed Ashoka's policy."
  },
  {
   "question": "Who founded the Maurya Empire?",
   "options": [
    "Ashoka",
    "Bindusara",
    "Chandragupta Maurya",
    "Chandragupta I"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Chandragupta Maurya founded the empire around 321 BCE with Kautilya's help."
  },
  {
   "question": "Who wrote the Arthashastra?",
   "options": [
    "Kalidasa",
    "Panini",
    "Banabhatta",
    "Kautilya (Chanakya)"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Arthashastra, a treatise on statecraft, is attributed to Kautilya."
  },
  {
   "question": "Din-i Ilahi was introduced by which Mughal emperor?",
   "options": [
    "Akbar",
    "Babur",
    "Aurangzeb",
    "Shah Jahan"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Akbar introduced Din-i Ilahi in 1582 as a syncretic faith."
  },
  {
   "question": "The First Battle of Panipat (1526) was fought between Babur and whom?",
   "options": [
    "Ibrahim Lodi",
    "Rana Sanga",
    "Sher Shah Suri",
    "Hemu"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Babur defeated Ibrahim Lodi at Panipat in 1526 and founded Mughal rule."
  },
  {
   "question": "Chhatrapati Shivaji Maharaj founded which empire?",
   "options": [
    "Maratha Empire",
    "Mughal Empire",
    "Vijayanagara Empire",
    "Sikh Empire"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Shivaji founded the Maratha Empire and was crowned at Raigad in 1674."
  },
  {
   "question": "The Battle of Plassey (1757) was fought between the British and whom?",
   "options": [
    "Mir Qasim",
    "Siraj-ud-Daulah",
    "Tipu Sultan",
    "Shuja-ud-Daulah"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Clive defeated Siraj-ud-Daulah, the Nawab of Bengal, at Plassey in 1757."
  },
  {
   "question": "The Dandi March of 1930 was associated with which issue?",
   "options": [
    "Land revenue",
    "Rowlatt Act",
    "Partition of Bengal",
    "Salt tax"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Gandhi marched to Dandi to break the British salt law in 1930."
  },
  {
   "question": "In which year was the Quit India Movement launched?",
   "options": [
    "1930",
    "1942",
    "1920",
    "1946"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Quit India was launched in August 1942 with the call 'Do or Die'."
  },
  {
   "question": "Who led the Indian National Army (Azad Hind Fauj)?",
   "options": [
    "Bhagat Singh",
    "Subhas Chandra Bose",
    "Sardar Patel",
    "Jawaharlal Nehru"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Subhas Chandra Bose reorganised and led the INA from 1943."
  },
  {
   "question": "Who was the first President of independent India?",
   "options": [
    "Dr S. Radhakrishnan",
    "Zakir Husain",
    "Dr Rajendra Prasad",
    "V. V. Giri"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Dr Rajendra Prasad became the first President in 1950."
  },
  {
   "question": "Who was the first Prime Minister of India?",
   "options": [
    "Jawaharlal Nehru",
    "Lal Bahadur Shastri",
    "Sardar Patel",
    "Indira Gandhi"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Jawaharlal Nehru became Prime Minister on 15 August 1947."
  },
  {
   "question": "The Jallianwala Bagh massacre took place in which city?",
   "options": [
    "Lahore",
    "Delhi",
    "Lucknow",
    "Amritsar"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "General Dyer's troops fired on a crowd at Jallianwala Bagh, Amritsar, in 1919."
  },
  {
   "question": "The Non-Cooperation Movement was launched in which year?",
   "options": [
    "1919",
    "1920",
    "1930",
    "1942"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Gandhi launched Non-Cooperation in 1920 after the Rowlatt Act and Jallianwala Bagh."
  },
  {
   "question": "The Simon Commission (1928) was boycotted mainly because it had what?",
   "options": [
    "No Indian member",
    "Only Indian members",
    "A very high tax",
    "No chairman"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The all-British Simon Commission had no Indian member, so it was boycotted."
  },
  {
   "question": "The Battle of Buxar was fought in which year?",
   "options": [
    "1757",
    "1772",
    "1782",
    "1764"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The British defeated the combined forces of Mir Qasim, Shuja-ud-Daulah and Shah Alam II at Buxar in 1764."
  },
  {
   "question": "The Permanent Settlement of Bengal (1793) was introduced by whom?",
   "options": [
    "Warren Hastings",
    "Lord Dalhousie",
    "Lord Curzon",
    "Lord Cornwallis"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Cornwallis introduced the Permanent Settlement with zamindars in 1793."
  },
  {
   "question": "The Subsidiary Alliance system was introduced by which Governor-General?",
   "options": [
    "Lord Dalhousie",
    "Lord Wellesley",
    "Lord Bentinck",
    "Lord Ripon"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Wellesley used the Subsidiary Alliance to bring Indian states under British control."
  },
  {
   "question": "The Doctrine of Lapse is associated with whom?",
   "options": [
    "Lord Cornwallis",
    "Lord Curzon",
    "Lord Dalhousie",
    "Lord Mountbatten"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Dalhousie annexed states like Satara and Jhansi under the Doctrine of Lapse."
  },
  {
   "question": "Mangal Pandey is associated with the revolt of which year?",
   "options": [
    "1919",
    "1942",
    "1857",
    "1905"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Mangal Pandey's action at Barrackpore in 1857 preceded the great revolt."
  },
  {
   "question": "Rani Lakshmibai was the queen of which state?",
   "options": [
    "Awadh",
    "Satara",
    "Jhansi",
    "Nagpur"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Rani Lakshmibai of Jhansi was a leading figure of the 1857 revolt."
  },
  {
   "question": "The Partition of Bengal (1905) was ordered by which Viceroy?",
   "options": [
    "Lord Curzon",
    "Lord Ripon",
    "Lord Hardinge",
    "Lord Irwin"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Curzon partitioned Bengal in 1905, sparking the Swadeshi movement."
  },
  {
   "question": "The Muslim League was founded in 1906 at which place?",
   "options": [
    "Delhi",
    "Dhaka",
    "Aligarh",
    "Karachi"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The All-India Muslim League was founded at Dhaka in December 1906."
  },
  {
   "question": "Who is known as the 'Iron Man of India'?",
   "options": [
    "Subhas Chandra Bose",
    "Bal Gangadhar Tilak",
    "Lala Lajpat Rai",
    "Sardar Vallabhbhai Patel"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Patel earned the title for integrating the princely states into India."
  },
  {
   "question": "Which Indus Valley site is famous for a dockyard?",
   "options": [
    "Harappa",
    "Mohenjo-daro",
    "Ropar",
    "Lothal"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Lothal in Gujarat had a dockyard connected to the Sabarmati system."
  },
  {
   "question": "Dholavira is best known for which feature?",
   "options": [
    "Water conservation and reservoirs",
    "Great Bath",
    "Dockyard",
    "Granary of Harappa"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Dholavira in Kutch had an advanced system of reservoirs and water harvesting."
  },
  {
   "question": "Fire altars were found at which Indus Valley site?",
   "options": [
    "Lothal",
    "Chanhudaro",
    "Banawali",
    "Kalibangan"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Kalibangan in Rajasthan yielded fire altars and ploughed field evidence."
  },
  {
   "question": "The Indus Valley script is best described as what?",
   "options": [
    "Written in Brahmi",
    "Still undeciphered",
    "Written in Sanskrit",
    "Same as Egyptian hieroglyphs"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Indus script remains undeciphered despite many attempts."
  },
  {
   "question": "Buddha delivered his first sermon at which place?",
   "options": [
    "Sarnath",
    "Bodh Gaya",
    "Lumbini",
    "Rajgir"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The first sermon (Dharmachakra Pravartana) was given at Sarnath near Varanasi."
  },
  {
   "question": "Mahavira attained enlightenment on the banks of which river?",
   "options": [
    "Rijupalika",
    "Ganga",
    "Son",
    "Gandak"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Mahavira attained Kevala Jnana near the Rijupalika river."
  },
  {
   "question": "Which of the following is part of the Jain Triratna (three gems)?",
   "options": [
    "Faith, charity, pilgrimage",
    "Meditation, yoga, fasting",
    "Truth, non-violence, celibacy only",
    "Right faith, right knowledge, right conduct"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The Triratna are Samyak Darshana, Samyak Jnana and Samyak Charitra."
  },
  {
   "question": "Megasthenes was the ambassador of which ruler to Chandragupta Maurya's court?",
   "options": [
    "Seleucus Nicator",
    "Alexander",
    "Darius",
    "Antiochus I"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Megasthenes came from Seleucus and wrote the Indica."
  },
  {
   "question": "Ashoka's inscriptions were first deciphered by whom?",
   "options": [
    "William Jones",
    "Max Muller",
    "John Marshall",
    "James Prinsep"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "James Prinsep deciphered Brahmi in 1837, identifying Ashoka's edicts."
  },
  {
   "question": "Kanishka, the Kushana ruler, is associated with which Buddhist council?",
   "options": [
    "First Buddhist Council",
    "Second Buddhist Council",
    "Fourth Buddhist Council",
    "Third Buddhist Council"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Fourth Buddhist Council was held in Kashmir under Kanishka."
  },
  {
   "question": "The Nalanda University was founded during the reign of which Gupta ruler?",
   "options": [
    "Kumaragupta I",
    "Samudragupta",
    "Chandragupta II",
    "Skandagupta"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Kumaragupta I founded Nalanda in the 5th century CE."
  },
  {
   "question": "The Brihadeeswara Temple at Thanjavur was built by whom?",
   "options": [
    "Rajendra Chola I",
    "Rajaraja Chola I",
    "Karikala Chola",
    "Kulottunga I"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Rajaraja I built the Brihadeeswara Temple around 1010 CE."
  },
  {
   "question": "Hiuen Tsang visited India during the reign of which ruler?",
   "options": [
    "Chandragupta II",
    "Ashoka",
    "Harshavardhana",
    "Kanishka"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Chinese pilgrim Hiuen Tsang visited during Harsha's reign."
  },
  {
   "question": "Who founded the Delhi Sultanate?",
   "options": [
    "Iltutmish",
    "Alauddin Khalji",
    "Balban",
    "Qutb-ud-din Aibak"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Qutb-ud-din Aibak founded the Slave (Mamluk) dynasty in 1206."
  },
  {
   "question": "Alauddin Khalji is famous for which administrative measure?",
   "options": [
    "Token currency",
    "Land revenue settlement of Bengal",
    "Building the Taj Mahal",
    "Market and price control"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Alauddin Khalji fixed prices and controlled markets in Delhi."
  },
  {
   "question": "Token currency was introduced by which Delhi Sultan?",
   "options": [
    "Firoz Shah Tughlaq",
    "Muhammad bin Tughlaq",
    "Ibrahim Lodi",
    "Alauddin Khalji"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Muhammad bin Tughlaq issued token coins of copper/brass in the 14th century."
  },
  {
   "question": "The Vijayanagara Empire was founded in 1336 by whom?",
   "options": [
    "Krishnadevaraya",
    "Deva Raya II",
    "Harihara and Bukka",
    "Saluva Narasimha"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Harihara and Bukka founded Vijayanagara with capital at Hampi."
  },
  {
   "question": "Amuktamalyada, a Telugu work, was written by whom?",
   "options": [
    "Allasani Peddana",
    "Tenali Ramakrishna",
    "Krishnadevaraya",
    "Nannaya"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Krishnadevaraya himself authored the Amuktamalyada."
  },
  {
   "question": "Sher Shah Suri is credited with introducing which coin?",
   "options": [
    "Mohur",
    "Tanka",
    "Dinar",
    "Rupiya (silver rupee)"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Sher Shah introduced the silver Rupiya, ancestor of the rupee."
  },
  {
   "question": "The Buland Darwaza at Fatehpur Sikri commemorates Akbar's victory over which region?",
   "options": [
    "Bengal",
    "Kashmir",
    "Gujarat",
    "Deccan"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Akbar built Buland Darwaza after his Gujarat campaign of 1572-73."
  },
  {
   "question": "The Battle of Haldighati (1576) was fought between Maharana Pratap and whom?",
   "options": [
    "Babur",
    "Aurangzeb",
    "Man Singh I (for Akbar)",
    "Sher Shah Suri"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Man Singh led Akbar's forces against Maharana Pratap at Haldighati."
  },
  {
   "question": "The Third Battle of Panipat (1761) was fought between the Marathas and whom?",
   "options": [
    "Ahmad Shah Abdali",
    "Nadir Shah",
    "British East India Company",
    "Tipu Sultan"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Ahmad Shah Abdali defeated the Marathas at Panipat in 1761."
  },
  {
   "question": "The Dual Government in Bengal was introduced by whom?",
   "options": [
    "Warren Hastings",
    "Lord Cornwallis",
    "Lord Wellesley",
    "Robert Clive"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Clive introduced dual government in Bengal in 1765; Hastings abolished it in 1772."
  },
  {
   "question": "The Ryotwari settlement was associated mainly with which region and officer?",
   "options": [
    "Bengal — Cornwallis",
    "Punjab — Dalhousie",
    "Madras — Thomas Munro",
    "Bombay — Elphinstone only"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Munro introduced Ryotwari in Madras, settling directly with cultivators."
  },
  {
   "question": "Wood's Despatch of 1854 is called the Magna Carta of what in India?",
   "options": [
    "Indian railways",
    "English education",
    "Local self-government",
    "Civil services"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Wood's Despatch laid the framework for education in British India."
  },
  {
   "question": "Gandhi's first satyagraha in India was at which place?",
   "options": [
    "Kheda",
    "Champaran",
    "Ahmedabad",
    "Bardoli"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Champaran Satyagraha of 1917 for indigo farmers was Gandhi's first in India."
  },
  {
   "question": "The Non-Cooperation Movement was withdrawn after which incident?",
   "options": [
    "Jallianwala Bagh",
    "Dandi March",
    "Quit India",
    "Chauri Chaura"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "After violence at Chauri Chaura in 1922, Gandhi withdrew the movement."
  },
  {
   "question": "The Bardoli Satyagraha (1928) was led by whom?",
   "options": [
    "Mahatma Gandhi",
    "Sardar Vallabhbhai Patel",
    "Jawaharlal Nehru",
    "Rajendra Prasad"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Patel led the Bardoli no-tax campaign and earned the title Sardar."
  },
  {
   "question": "The Lahore Session of the Congress (1929) is famous for which resolution?",
   "options": [
    "Quit India",
    "Purna Swaraj (complete independence)",
    "Non-Cooperation",
    "Partition of India"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Under Nehru's presidency, Lahore adopted Purna Swaraj in December 1929."
  },
  {
   "question": "The Gandhi-Irwin Pact was signed in which year?",
   "options": [
    "1930",
    "1932",
    "1931",
    "1929"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The pact of March 1931 ended the Civil Disobedience Movement's first phase."
  },
  {
   "question": "The Poona Pact (1932) was signed between Gandhi and whom?",
   "options": [
    "Muhammad Ali Jinnah",
    "Lord Irwin",
    "Dr B. R. Ambedkar",
    "Subhas Chandra Bose"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Poona Pact replaced separate electorates for Depressed Classes with reserved seats."
  },
  {
   "question": "The Cripps Mission came to India in which year?",
   "options": [
    "1940",
    "1942",
    "1945",
    "1946"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Cripps came in 1942; his proposals were rejected by Congress."
  },
  {
   "question": "The Cabinet Mission Plan was proposed in which year?",
   "options": [
    "1942",
    "1945",
    "1947",
    "1946"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The Cabinet Mission of 1946 proposed a federal union for India."
  },
  {
   "question": "The Mountbatten Plan (3 June Plan) of 1947 provided for what?",
   "options": [
    "Complete independence without partition",
    "Dominion status only for 10 years",
    "Partition of India",
    "A united federation"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The 3 June Plan accepted partition into India and Pakistan."
  },
  {
   "question": "Who founded the Indian National Congress in 1885?",
   "options": [
    "A. O. Hume",
    "W. C. Bonnerjee",
    "Dadabhai Naoroji",
    "Gopal Krishna Gokhale"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Retired civil servant A. O. Hume played the key role in founding the INC."
  },
  {
   "question": "The first session of the Indian National Congress was held at which city?",
   "options": [
    "Calcutta (Kolkata)",
    "Madras (Chennai)",
    "Delhi",
    "Bombay (Mumbai)"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The first INC session met at Bombay in December 1885 under W. C. Bonnerjee."
  },
  {
   "question": "'Swaraj is my birthright and I shall have it' was said by whom?",
   "options": [
    "Lala Lajpat Rai",
    "Bal Gangadhar Tilak",
    "Bipin Chandra Pal",
    "Gopal Krishna Gokhale"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Tilak gave this famous slogan during the Home Rule movement."
  },
  {
   "question": "The Kakori train robbery (1925) was carried out by which organisation?",
   "options": [
    "Ghadar Party",
    "Indian National Army",
    "Azad Hind Dal",
    "Hindustan Republican Association"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Ram Prasad Bismil and associates of the HRA carried out the Kakori action."
  },
  {
   "question": "Bhagat Singh threw bombs in the Central Legislative Assembly along with whom?",
   "options": [
    "Batukeshwar Dutt",
    "Rajguru",
    "Sukhdev",
    "Chandrashekhar Azad"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Bhagat Singh and Batukeshwar Dutt threw harmless bombs in April 1929."
  },
  {
   "question": "The Ghadar Party was founded in 1913 at which place?",
   "options": [
    "London",
    "Berlin",
    "Tokyo",
    "San Francisco"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Indian expatriates founded the Ghadar Party at San Francisco in 1913."
  },
  {
   "question": "Mehrgarh is famous as which kind of early site?",
   "options": [
    "Indus Valley port",
    "Mauryan capital",
    "Neolithic farming settlement",
    "Gupta temple town"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Mehrgarh in Balochistan shows early Neolithic farming from about 7000 BCE."
  },
  {
   "question": "Painted Grey Ware is generally associated with which period?",
   "options": [
    "Indus Valley mature phase",
    "Later Vedic / early Iron Age",
    "Gupta period",
    "Delhi Sultanate"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Painted Grey Ware belongs to the later Vedic and Mahajanapada horizon."
  },
  {
   "question": "The Ashtadhyayi, a work on Sanskrit grammar, was written by whom?",
   "options": [
    "Patanjali",
    "Kalidasa",
    "Panini",
    "Bharata"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Panini's Ashtadhyayi is the foundational work of Sanskrit grammar."
  },
  {
   "question": "The Allahabad Pillar inscription praising Samudragupta was composed by whom?",
   "options": [
    "Harishena",
    "Kalidasa",
    "Banabhatta",
    "Ravikirti"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Court poet Harishena composed the Allahabad prashasti of Samudragupta."
  },
  {
   "question": "Which Chinese traveller visited India during Chandragupta II's reign?",
   "options": [
    "Fa-Hien (Faxian)",
    "Hiuen Tsang",
    "I-Tsing",
    "Xuanzang"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Fa-Hien visited in the early 5th century CE under Chandragupta II."
  },
  {
   "question": "Skandagupta is credited with repelling the invasion of whom?",
   "options": [
    "Shakas",
    "Hunas",
    "Kushanas",
    "Greeks"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Skandagupta repelled the Huna invasion in the 5th century CE."
  },
  {
   "question": "Pulakeshin II of the Chalukyas defeated which northern ruler on the Narmada?",
   "options": [
    "Harshavardhana",
    "Samudragupta",
    "Dharmapala",
    "Rajendra Chola"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Pulakeshin II checked Harsha's southward expansion at the Narmada."
  },
  {
   "question": "Vikramashila University was founded by which Pala ruler?",
   "options": [
    "Devapala",
    "Dharmapala",
    "Gopala",
    "Mahipala I"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Dharmapala founded Vikramashila in present-day Bihar."
  },
  {
   "question": "Prithviraj Chauhan defeated Muhammad Ghori in which battle?",
   "options": [
    "Second Battle of Tarain (1192)",
    "Battle of Chandawar",
    "First Battle of Tarain (1191)",
    "Battle of Kannauj"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Prithviraj won at Tarain in 1191 but lost the second battle in 1192."
  },
  {
   "question": "Razia Sultan was the daughter of which Delhi Sultan?",
   "options": [
    "Qutb-ud-din Aibak",
    "Balban",
    "Alauddin Khalji",
    "Iltutmish"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Razia, daughter of Iltutmish, ruled Delhi from 1236 to 1240."
  },
  {
   "question": "The policy of 'blood and iron' is associated with which Sultan?",
   "options": [
    "Alauddin Khalji",
    "Muhammad bin Tughlaq",
    "Balban",
    "Firoz Shah Tughlaq"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Balban followed a stern policy of blood and iron to restore royal authority."
  },
  {
   "question": "Ibn Battuta visited India during the reign of whom?",
   "options": [
    "Alauddin Khalji",
    "Akbar",
    "Firoz Shah Tughlaq",
    "Muhammad bin Tughlaq"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Moroccan traveller Ibn Battuta served under Muhammad bin Tughlaq."
  },
  {
   "question": "Babur's memoirs, the Baburnama, were originally written in which language?",
   "options": [
    "Turkish (Chagatai)",
    "Persian",
    "Arabic",
    "Urdu"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Babur wrote his memoirs in Chagatai Turkish."
  },
  {
   "question": "Humayun was defeated by Sher Shah Suri at which battle in 1540?",
   "options": [
    "Panipat",
    "Kannauj (Bilgram)",
    "Chausa only",
    "Khanwa"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "After Chausa (1539), Humayun lost at Kannauj in 1540 and fled India."
  },
  {
   "question": "The Dahsala revenue system was introduced by which Mughal official?",
   "options": [
    "Birbal",
    "Man Singh",
    "Abul Fazl",
    "Raja Todar Mal"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Todar Mal introduced the Dahsala (zabti) system under Akbar."
  },
  {
   "question": "Birbal's original name was what?",
   "options": [
    "Todar Mal",
    "Bhagwan Das",
    "Mahesh Das",
    "Maan Singh"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Birbal, Akbar's courtier, was born Mahesh Das."
  },
  {
   "question": "The Khalsa was founded by Guru Gobind Singh in which year?",
   "options": [
    "1699",
    "1675",
    "1708",
    "1666"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Guru Gobind Singh founded the Khalsa at Anandpur Sahib in 1699."
  },
  {
   "question": "The Treaty of Allahabad (1765) granted the East India Company what?",
   "options": [
    "Nizamat of Bengal",
    "Sovereignty over Delhi",
    "Trade monopoly in China",
    "Diwani of Bengal, Bihar and Odisha"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Shah Alam II granted the Diwani (revenue rights) to the Company."
  },
  {
   "question": "Pitt's India Act of 1784 created which body to supervise the East India Company?",
   "options": [
    "Court of Directors only",
    "Supreme Court",
    "Board of Control",
    "Board of Trade"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The Act created a Board of Control over the Company's affairs."
  },
  {
   "question": "The Charter Act of 1833 made the Governor-General of Bengal into what?",
   "options": [
    "Viceroy of India",
    "Governor-General of India",
    "Secretary of State",
    "Governor of Bombay"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Lord William Bentinck became the first Governor-General of India under this Act."
  },
  {
   "question": "The Vernacular Press Act (1878) was passed by which Viceroy?",
   "options": [
    "Lord Ripon",
    "Lord Lytton",
    "Lord Curzon",
    "Lord Mayo"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Lytton passed the Act to curb Indian-language newspapers; Ripon repealed it."
  },
  {
   "question": "The Ilbert Bill controversy (1883) occurred during whose viceroyalty?",
   "options": [
    "Lord Lytton",
    "Lord Ripon",
    "Lord Dufferin",
    "Lord Lansdowne"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Ripon's Ilbert Bill proposed letting Indian judges try Europeans."
  },
  {
   "question": "Separate electorates for Muslims were introduced by which Act?",
   "options": [
    "Morley-Minto Reforms, 1909",
    "Montagu-Chelmsford Reforms, 1919",
    "Government of India Act, 1935",
    "Indian Councils Act, 1892"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The 1909 reforms introduced separate electorates for Muslims."
  },
  {
   "question": "Dyarchy in the provinces was introduced by which reforms?",
   "options": [
    "Morley-Minto Reforms, 1909",
    "Government of India Act, 1935",
    "Montagu-Chelmsford Reforms, 1919",
    "Charter Act, 1853"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The 1919 Act introduced dyarchy in provincial government."
  },
  {
   "question": "Provincial autonomy was introduced by which Act?",
   "options": [
    "Government of India Act, 1919",
    "Indian Independence Act, 1947",
    "Government of India Act, 1935",
    "Morley-Minto Reforms, 1909"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The 1935 Act gave provinces autonomy and proposed an All-India Federation."
  },
  {
   "question": "The 'August Offer' of 1940 was made by which Viceroy?",
   "options": [
    "Lord Wavell",
    "Lord Irwin",
    "Lord Mountbatten",
    "Lord Linlithgow"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Linlithgow's August Offer promised dominion status after the war."
  },
  {
   "question": "The Wavell Plan (1945) is also known by which name?",
   "options": [
    "August Offer",
    "Cripps proposals",
    "Cabinet Mission Plan",
    "Shimla Conference proposals"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Wavell Plan was discussed at the Shimla Conference of 1945."
  },
  {
   "question": "Who was the first Indian woman president of the Indian National Congress?",
   "options": [
    "Annie Besant",
    "Indira Gandhi",
    "Sarojini Naidu",
    "Sucheta Kripalani"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Sarojini Naidu presided over the Kanpur session of 1925."
  },
  {
   "question": "The Komagata Maru incident took place in which year?",
   "options": [
    "1914",
    "1919",
    "1906",
    "1921"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Komagata Maru ship was turned back from Vancouver in 1914."
  },
  {
   "question": "The Royal Indian Navy mutiny took place in which year?",
   "options": [
    "1946",
    "1942",
    "1945",
    "1947"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Naval ratings mutinied at Bombay in February 1946."
  }
 ],
 "geography": [
  {
   "question": "Which is the largest state of India by area?",
   "options": [
    "Rajasthan",
    "Madhya Pradesh",
    "Maharashtra",
    "Uttar Pradesh"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Rajasthan is India's largest state by area."
  },
  {
   "question": "Which is the smallest state of India by area?",
   "options": [
    "Sikkim",
    "Tripura",
    "Goa",
    "Nagaland"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Goa is the smallest state by area."
  },
  {
   "question": "Which is the longest river flowing through India?",
   "options": [
    "Godavari",
    "Ganga",
    "Brahmaputra",
    "Yamuna"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The Ganga is India's longest river."
  },
  {
   "question": "What is the capital of Arunachal Pradesh?",
   "options": [
    "Dispur",
    "Itanagar",
    "Shillong",
    "Kohima"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Itanagar is the capital of Arunachal Pradesh."
  },
  {
   "question": "The Thar Desert is located mainly in which state?",
   "options": [
    "Gujarat",
    "Rajasthan",
    "Haryana",
    "Punjab"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Most of the Thar Desert lies in western Rajasthan."
  },
  {
   "question": "Which is the highest peak of the Western Ghats?",
   "options": [
    "Anaimudi",
    "Doddabetta",
    "Mahendragiri",
    "Guru Shikhar"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Anaimudi in Kerala is the highest peak of the Western Ghats and South India."
  },
  {
   "question": "Which river is called the 'Dakshin Ganga' (Ganga of the South)?",
   "options": [
    "Godavari",
    "Krishna",
    "Kaveri",
    "Mahanadi"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Godavari, the longest peninsular river, is called Dakshin Ganga."
  },
  {
   "question": "The Krishna river originates near which place?",
   "options": [
    "Amarkantak",
    "Nasik",
    "Mahabaleshwar",
    "Coorg"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Krishna rises near Mahabaleshwar in Maharashtra."
  },
  {
   "question": "Which of these rivers flows westward into the Arabian Sea?",
   "options": [
    "Godavari",
    "Mahanadi",
    "Narmada",
    "Krishna"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Narmada and Tapi flow west into the Arabian Sea."
  },
  {
   "question": "The Brahmaputra is known by which name in Tibet?",
   "options": [
    "Dihang",
    "Siang",
    "Jamuna",
    "Yarlung Tsangpo"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "In Tibet the Brahmaputra is called Yarlung Tsangpo."
  },
  {
   "question": "The Sundarbans delta is formed by which rivers?",
   "options": [
    "Godavari and Krishna",
    "Mahanadi and Brahmani",
    "Ganga and Brahmaputra",
    "Indus and Sutlej"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Ganga-Brahmaputra delta forms the Sundarbans mangrove region."
  },
  {
   "question": "Chilika Lake, a large brackish water lagoon, is in which state?",
   "options": [
    "West Bengal",
    "Odisha",
    "Andhra Pradesh",
    "Tamil Nadu"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Chilika Lake lies on the Odisha coast."
  },
  {
   "question": "Loktak Lake, famous for floating islands (phumdis), is in which state?",
   "options": [
    "Manipur",
    "Assam",
    "Meghalaya",
    "Tripura"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Loktak Lake in Manipur has floating phumdis and Keibul Lamjao park."
  },
  {
   "question": "The south-west monsoon in India mainly occurs during which months?",
   "options": [
    "October to November",
    "December to February",
    "March to May",
    "June to September"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The south-west monsoon brings most rain from June to September."
  },
  {
   "question": "Mawsynram, among the wettest places on Earth, is in which state?",
   "options": [
    "Assam",
    "Arunachal Pradesh",
    "Sikkim",
    "Meghalaya"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Mawsynram in the Khasi Hills of Meghalaya receives very heavy rainfall."
  },
  {
   "question": "Black soil is best suited for which crop?",
   "options": [
    "Rice",
    "Cotton",
    "Tea",
    "Jute"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Black (regur) soil of the Deccan is ideal for cotton."
  },
  {
   "question": "Which soil is most widespread in India?",
   "options": [
    "Black soil",
    "Alluvial soil",
    "Red soil",
    "Laterite soil"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Alluvial soil covers the largest area, mainly the northern plains."
  },
  {
   "question": "Jharia, famous for coal mines, is in which state?",
   "options": [
    "Chhattisgarh",
    "Odisha",
    "Jharkhand",
    "West Bengal"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Jharia in Jharkhand is a major coalfield."
  },
  {
   "question": "Digboi, known for petroleum, is in which state?",
   "options": [
    "Gujarat",
    "Assam",
    "Rajasthan",
    "Maharashtra"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Digboi in Assam has one of India's oldest oil refineries."
  },
  {
   "question": "India's standard meridian is which longitude?",
   "options": [
    "75° E",
    "90° E",
    "82°30' E",
    "68° E"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Indian Standard Time is based on 82°30' E longitude near Mirzapur."
  },
  {
   "question": "Which is the southernmost point of mainland India?",
   "options": [
    "Rameswaram",
    "Indira Point",
    "Tuticorin",
    "Kanyakumari"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Kanyakumari is the southern tip of the Indian mainland."
  },
  {
   "question": "The Tropic of Cancer passes through which of these states?",
   "options": [
    "Kerala",
    "Punjab",
    "Tamil Nadu",
    "Madhya Pradesh"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Tropic of Cancer passes through eight Indian states including Madhya Pradesh."
  },
  {
   "question": "Which mountain range separates India from the rest of Asia in the north?",
   "options": [
    "Aravalli",
    "Vindhya",
    "Himalayas",
    "Satpura"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Himalayas form India's northern mountain barrier."
  },
  {
   "question": "Which state has the longest coastline in India?",
   "options": [
    "Andhra Pradesh",
    "Tamil Nadu",
    "Maharashtra",
    "Gujarat"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Gujarat has the longest coastline among Indian states."
  },
  {
   "question": "The river Yamuna joins the Ganga at which place?",
   "options": [
    "Varanasi",
    "Patna",
    "Kanpur",
    "Prayagraj (Allahabad)"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Yamuna meets the Ganga at the Triveni Sangam, Prayagraj."
  },
  {
   "question": "Hirakud Dam is built on which river?",
   "options": [
    "Mahanadi",
    "Godavari",
    "Krishna",
    "Damodar"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Hirakud Dam in Odisha is on the Mahanadi."
  },
  {
   "question": "Which is the largest producer state of iron ore in India?",
   "options": [
    "Odisha",
    "Jharkhand",
    "Chhattisgarh",
    "Karnataka"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Odisha is India's leading iron-ore producing state."
  },
  {
   "question": "Tea is produced most in which state of India?",
   "options": [
    "Kerala",
    "Tamil Nadu",
    "Assam",
    "Himachal Pradesh"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Assam is India's largest tea-producing state."
  },
  {
   "question": "Coffee is produced most in which state of India?",
   "options": [
    "Karnataka",
    "Kerala",
    "Tamil Nadu",
    "Andhra Pradesh"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Karnataka leads India in coffee production, especially Kodagu."
  },
  {
   "question": "Which port is known as a tidal port in Gujarat?",
   "options": [
    "Mumbai",
    "Chennai",
    "Kochi",
    "Kandla (Deendayal Port)"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Kandla in the Gulf of Kutch is a tidal port."
  },
  {
   "question": "The Ten Degree Channel separates which island groups?",
   "options": [
    "Lakshadweep and Maldives",
    "India and Sri Lanka",
    "Andaman and Nicobar Islands",
    "Nicobar and Sumatra"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Ten Degree Channel lies between the Andaman and Nicobar groups."
  },
  {
   "question": "The Palk Strait lies between India and which country?",
   "options": [
    "Maldives",
    "Myanmar",
    "Bangladesh",
    "Sri Lanka"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The Palk Strait separates Tamil Nadu from Sri Lanka."
  },
  {
   "question": "Lakshadweep islands are mainly of which origin?",
   "options": [
    "Volcanic",
    "Alluvial",
    "Granite",
    "Coral"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Lakshadweep is a group of coral atolls in the Arabian Sea."
  },
  {
   "question": "The Aravalli range is an example of which type of mountains?",
   "options": [
    "Young fold mountains",
    "Block mountains",
    "Volcanic mountains",
    "Old fold mountains"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The Aravallis are among the world's oldest fold mountain ranges."
  },
  {
   "question": "Guru Shikhar, the highest peak of the Aravallis, is near which place?",
   "options": [
    "Jaipur",
    "Mount Abu",
    "Udaipur",
    "Ajmer"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Guru Shikhar near Mount Abu is the highest Aravalli peak."
  },
  {
   "question": "The Satpura range lies between which two rivers?",
   "options": [
    "Narmada and Tapi",
    "Godavari and Krishna",
    "Mahanadi and Son",
    "Yamuna and Chambal"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Satpura hills run between the Narmada and Tapi valleys."
  },
  {
   "question": "Amarkantak is the source of which rivers?",
   "options": [
    "Godavari and Krishna",
    "Narmada and Son",
    "Mahanadi and Damodar",
    "Tapti and Mahi"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Narmada and Son originate from the Amarkantak plateau."
  },
  {
   "question": "The Chota Nagpur Plateau is richest in which resource?",
   "options": [
    "Petroleum",
    "Tea gardens",
    "Minerals",
    "Cotton soil"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Chota Nagpur is India's mineral heartland with coal and iron ore."
  },
  {
   "question": "Kanchenjunga is located in which state?",
   "options": [
    "Arunachal Pradesh",
    "Sikkim",
    "Uttarakhand",
    "Himachal Pradesh"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Kanchenjunga, India's highest peak, is in Sikkim."
  },
  {
   "question": "Nathu La pass connects India with which country?",
   "options": [
    "Nepal",
    "Bhutan",
    "Myanmar",
    "China (Tibet)"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Nathu La in Sikkim is a pass on the India-China border."
  },
  {
   "question": "Zoji La pass connects which regions?",
   "options": [
    "Himachal and Tibet",
    "Sikkim and Bhutan",
    "Arunachal and Myanmar",
    "Kashmir Valley and Ladakh"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Zoji La connects Srinagar side with Ladakh."
  },
  {
   "question": "Which river passes through Wular Lake?",
   "options": [
    "Chenab",
    "Jhelum",
    "Ravi",
    "Beas"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Jhelum flows through Wular Lake in Jammu and Kashmir."
  },
  {
   "question": "The Chambal is a tributary of which river?",
   "options": [
    "Ganga directly",
    "Yamuna",
    "Son",
    "Betwa"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Chambal joins the Yamuna in Uttar Pradesh."
  },
  {
   "question": "The Damodar river was earlier known as the 'Sorrow of' which region?",
   "options": [
    "Bihar",
    "Odisha",
    "Assam",
    "Bengal"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Frequent floods made the Damodar the Sorrow of Bengal."
  },
  {
   "question": "Hogenakkal Falls is on which river?",
   "options": [
    "Kaveri",
    "Krishna",
    "Godavari",
    "Periyar"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Hogenakkal Falls on the Kaveri lies on the Tamil Nadu-Karnataka border."
  },
  {
   "question": "The Luni river is an example of which drainage?",
   "options": [
    "Inland drainage",
    "Dendritic drainage",
    "Radial drainage",
    "Trellis drainage"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Luni disappears in the Rann of Kutch, showing inland drainage."
  },
  {
   "question": "Tamil Nadu receives most of its rainfall from which monsoon?",
   "options": [
    "North-east (retreating) monsoon",
    "South-west monsoon",
    "Western disturbances",
    "Pre-monsoon showers only"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Tamil Nadu gets heavy rain from the north-east monsoon in Oct-Nov."
  },
  {
   "question": "Western disturbances bring winter rain mainly to which region?",
   "options": [
    "North-east India",
    "Central India",
    "North-west India",
    "Southern peninsula"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Western disturbances cause winter rain in Punjab, Haryana and Delhi region."
  },
  {
   "question": "'Mango showers' are pre-monsoon rains in which region?",
   "options": [
    "Punjab and Haryana",
    "West Bengal and Assam",
    "Kerala and coastal Karnataka",
    "Gujarat and Rajasthan"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Mango showers help ripen mangoes in Kerala and Karnataka."
  },
  {
   "question": "Norwesters (Kalbaisakhi) are associated with which region?",
   "options": [
    "Kerala coast",
    "West Bengal and Assam",
    "Punjab plains",
    "Deccan plateau"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Kalbaisakhi storms occur in Bengal and Assam before the monsoon."
  },
  {
   "question": "Red soil gets its colour mainly due to which substance?",
   "options": [
    "Humus",
    "Iron oxide",
    "Lime",
    "Basalt"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Iron oxide gives red soil its reddish colour."
  },
  {
   "question": "Laterite soil is formed mainly due to which process?",
   "options": [
    "Wind deposition",
    "Glacial deposition",
    "River flooding",
    "Leaching in high rainfall areas"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Heavy rain leaches laterite soil, leaving iron and aluminium oxides."
  },
  {
   "question": "Which state is the largest producer of sugarcane in India?",
   "options": [
    "Maharashtra",
    "Karnataka",
    "Uttar Pradesh",
    "Tamil Nadu"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Uttar Pradesh leads in sugarcane production."
  },
  {
   "question": "Jute is produced mainly in which state?",
   "options": [
    "Assam",
    "Bihar",
    "Odisha",
    "West Bengal"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "West Bengal is India's leading jute-producing state."
  },
  {
   "question": "Rubber is produced most in which state?",
   "options": [
    "Tamil Nadu",
    "Kerala",
    "Karnataka",
    "Assam"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Kerala dominates natural rubber production in India."
  },
  {
   "question": "Khetri in Rajasthan is famous for which mineral?",
   "options": [
    "Zinc",
    "Iron ore",
    "Mica",
    "Copper"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Khetri is a well-known copper mining area."
  },
  {
   "question": "Zawar mines in Rajasthan are known for which metal?",
   "options": [
    "Copper",
    "Gold",
    "Zinc",
    "Silver only"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Zawar is famous for zinc and lead ores."
  },
  {
   "question": "Bhakra Nangal Dam is built on which river?",
   "options": [
    "Beas",
    "Sutlej",
    "Ravi",
    "Chenab"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Bhakra Dam on the Sutlej is among India's highest gravity dams."
  },
  {
   "question": "Tehri Dam is built on which river?",
   "options": [
    "Alaknanda",
    "Bhagirathi",
    "Yamuna",
    "Ganga at Haridwar"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Tehri Dam in Uttarakhand is on the Bhagirathi."
  },
  {
   "question": "Sardar Sarovar Dam is built on which river?",
   "options": [
    "Tapi",
    "Mahi",
    "Narmada",
    "Sabarmati"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Sardar Sarovar in Gujarat is on the Narmada."
  },
  {
   "question": "Nagarjuna Sagar Dam is built on which river?",
   "options": [
    "Godavari",
    "Kaveri",
    "Krishna",
    "Pennar"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Nagarjuna Sagar on the Krishna lies on the Telangana-Andhra border."
  },
  {
   "question": "Which is India's deepest landlocked port?",
   "options": [
    "Chennai",
    "Paradip",
    "Visakhapatnam",
    "Kochi"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Visakhapatnam is a deep, landlocked natural harbour."
  },
  {
   "question": "Paradip Port, known for iron ore export, is in which state?",
   "options": [
    "Odisha",
    "West Bengal",
    "Andhra Pradesh",
    "Tamil Nadu"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Paradip in Odisha handles bulk cargo like iron ore and coal."
  },
  {
   "question": "Mormugao Port is located in which state?",
   "options": [
    "Goa",
    "Maharashtra",
    "Karnataka",
    "Kerala"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Mormugao is Goa's major port on the Zuari estuary."
  },
  {
   "question": "Which of the following is a tributary of the Godavari?",
   "options": [
    "Bhima",
    "Indravati",
    "Tungabhadra",
    "Amaravati"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Indravati joins the Godavari; Bhima and Tungabhadra join the Krishna."
  },
  {
   "question": "Majuli, one of the world's largest river islands, is in which river?",
   "options": [
    "Ganga",
    "Godavari",
    "Brahmaputra",
    "Mahanadi"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Majuli island in Assam lies in the Brahmaputra."
  },
  {
   "question": "The Shillong Plateau is part of which plateau system?",
   "options": [
    "Peninsular plateau",
    "Himalayas",
    "Indo-Gangetic plain",
    "Aravalli system"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Meghalaya (Shillong) plateau is an extension of the peninsular plateau."
  },
  {
   "question": "Which pass is used by the Sutlej river to enter India?",
   "options": [
    "Nathu La",
    "Shipki La",
    "Rohtang",
    "Bomdi La"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Sutlej enters India through Shipki La in Himachal Pradesh."
  },
  {
   "question": "The Gulf of Mannar lies between India and which country?",
   "options": [
    "Maldives",
    "Myanmar",
    "Sri Lanka",
    "Indonesia"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Gulf of Mannar separates India from Sri Lanka."
  },
  {
   "question": "Which state is the largest producer of bauxite in India?",
   "options": [
    "Odisha",
    "Jharkhand",
    "Maharashtra",
    "Chhattisgarh"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Odisha leads in bauxite production, the ore of aluminium."
  },
  {
   "question": "India's mainland extends between which latitudes approximately?",
   "options": [
    "6°45'N to 35°30'N",
    "10°N to 40°N",
    "8°N to 36°N exactly",
    "8°4'N to 37°6'N"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Mainland India stretches from about 8°4'N to 37°6'N."
  },
  {
   "question": "What is the total area of India approximately?",
   "options": [
    "2.97 million sq km",
    "3.87 million sq km",
    "4.12 million sq km",
    "3.29 million sq km"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "India covers about 3.287 million sq km, seventh largest in the world."
  },
  {
   "question": "India shares its longest land border with which country?",
   "options": [
    "Bangladesh",
    "China",
    "Pakistan",
    "Nepal"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The India-Bangladesh border is India's longest land boundary."
  },
  {
   "question": "The McMahon Line is the boundary between India and which country?",
   "options": [
    "China",
    "Pakistan",
    "Nepal",
    "Bhutan"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The McMahon Line marks the India-China boundary in the east."
  },
  {
   "question": "'Duns' like Dehradun are found between which ranges?",
   "options": [
    "Greater Himalayas and Karakoram",
    "Vindhya and Satpura",
    "Lesser Himalayas and Shiwaliks",
    "Aravalli and Delhi ridge"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Longitudinal valleys called duns lie between the Lesser Himalayas and Shiwaliks."
  },
  {
   "question": "Karewa deposits in Kashmir are famous for cultivation of what?",
   "options": [
    "Tea",
    "Coffee",
    "Rubber",
    "Saffron"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Karewa lake deposits in Kashmir are known for saffron cultivation."
  },
  {
   "question": "Bhangar and Khadar are types of which soil/plain?",
   "options": [
    "Alluvial plain",
    "Deltaic plain",
    "Coastal plain",
    "Desert plain"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Bhangar is older alluvium and Khadar is newer floodplain alluvium."
  },
  {
   "question": "The Coromandel Coast lies along which side of India?",
   "options": [
    "South-western coast",
    "Northern coast",
    "Western coast of Gujarat",
    "South-eastern coast"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Coromandel Coast is the south-eastern coast along Tamil Nadu."
  },
  {
   "question": "The Palghat Gap is located between which hill ranges?",
   "options": [
    "Nilgiri and Anaimalai hills",
    "Cardamom and Palani hills",
    "Satpura and Vindhya",
    "Aravalli and Malwa"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Palghat Gap separates the Nilgiris from the Anaimalai hills."
  },
  {
   "question": "The Nilgiri Hills are the meeting point of which ranges?",
   "options": [
    "Himalayas and Aravallis",
    "Western and Eastern Ghats",
    "Vindhya and Satpura",
    "Satpura and Maikal"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "The Western and Eastern Ghats meet at the Nilgiri Hills."
  },
  {
   "question": "Which of the following is a tributary of the Brahmaputra?",
   "options": [
    "Chambal",
    "Subansiri",
    "Betwa",
    "Ken"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "The Subansiri is a major north-bank tributary of the Brahmaputra."
  },
  {
   "question": "The Teesta river flows through which states before entering Bangladesh?",
   "options": [
    "Assam and Arunachal",
    "Bihar and West Bengal",
    "Uttarakhand and UP",
    "Sikkim and West Bengal"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Teesta flows from Sikkim through West Bengal to Bangladesh."
  },
  {
   "question": "Which is the largest tributary of the Indus by volume of water?",
   "options": [
    "Chenab",
    "Jhelum",
    "Ravi",
    "Beas"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Chenab carries the largest volume among Indus tributaries."
  },
  {
   "question": "The Bhima and Tungabhadra are tributaries of which river?",
   "options": [
    "Krishna",
    "Godavari",
    "Kaveri",
    "Pennar"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Both Bhima and Tungabhadra join the Krishna."
  },
  {
   "question": "Tropical cyclones most commonly strike India's east coast during which months?",
   "options": [
    "June-July",
    "January-February",
    "October-November",
    "March-April"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Bay of Bengal cyclones peak in October-November."
  },
  {
   "question": "Bhitarkanika, famous for mangroves and saltwater crocodiles, is in which state?",
   "options": [
    "Odisha",
    "West Bengal",
    "Andhra Pradesh",
    "Gujarat"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Bhitarkanika National Park is in coastal Odisha."
  },
  {
   "question": "Kaziranga National Park is famous for which animal?",
   "options": [
    "Asiatic lion",
    "One-horned rhinoceros",
    "Snow leopard",
    "Hangul deer"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Kaziranga in Assam protects the great one-horned rhinoceros."
  },
  {
   "question": "Gir National Park is the last natural habitat of which animal?",
   "options": [
    "Bengal tiger",
    "Asiatic lion",
    "Indian elephant",
    "One-horned rhinoceros"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Gir in Gujarat is home to Asiatic lions."
  },
  {
   "question": "Hemis National Park in Ladakh is known for which animal?",
   "options": [
    "Red panda",
    "Asiatic lion",
    "Snow leopard",
    "Nilgiri tahr"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Hemis is famous for snow leopards."
  },
  {
   "question": "Keoladeo National Park, a bird sanctuary, is located near which city?",
   "options": [
    "Jaipur",
    "Agra",
    "Bharatpur",
    "Lucknow"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Keoladeo Ghana is near Bharatpur in Rajasthan."
  },
  {
   "question": "Which region is known as the 'Rice Bowl of India'?",
   "options": [
    "Punjab plains",
    "Brahmaputra valley",
    "Krishna-Godavari delta",
    "Cauvery delta only"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The Krishna-Godavari delta is called the Rice Bowl of India."
  },
  {
   "question": "The Great Channel separates the Nicobar Islands from which island?",
   "options": [
    "Sri Lanka",
    "Maldives",
    "Sumatra",
    "Java"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The Great Channel lies between Great Nicobar and Sumatra."
  },
  {
   "question": "Indira Point, India's southernmost point, is located in which island?",
   "options": [
    "Little Andaman",
    "Great Nicobar",
    "Car Nicobar",
    "Minicoy"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Indira Point is on Great Nicobar Island."
  },
  {
   "question": "Which soil is formed by the weathering of basaltic lava rocks?",
   "options": [
    "Red soil",
    "Alluvial soil",
    "Laterite soil",
    "Black soil"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Deccan black soil formed from basalt lava weathering."
  },
  {
   "question": "Contour ploughing is a soil conservation method used mainly in which areas?",
   "options": [
    "Delta regions",
    "Deserts",
    "Coastal plains",
    "Hilly slopes"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Ploughing along contours reduces erosion on hill slopes."
  },
  {
   "question": "Which river forms the Jog Falls in Karnataka?",
   "options": [
    "Sharavati",
    "Kaveri",
    "Krishna",
    "Netravati"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Jog Falls is formed by the Sharavati river."
  },
  {
   "question": "The Sivasamudram Falls is on which river?",
   "options": [
    "Krishna",
    "Godavari",
    "Tungabhadra",
    "Kaveri"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Sivasamudram Falls in Karnataka is on the Kaveri."
  },
  {
   "question": "Which of the following states does the Tropic of Cancer NOT pass through?",
   "options": [
    "Odisha",
    "Chhattisgarh",
    "Jharkhand",
    "Tripura"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Tropic of Cancer passes through 8 states; Odisha is not one of them."
  },
  {
   "question": "The 'Doab' region refers to land between which two rivers?",
   "options": [
    "Ganga and Yamuna",
    "Indus and Jhelum",
    "Godavari and Krishna",
    "Narmada and Tapi"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Ganga-Yamuna doab is the land between the two rivers."
  },
  {
   "question": "Which plateau is known as the 'Mineral Heartland of India'?",
   "options": [
    "Malwa Plateau",
    "Chota Nagpur Plateau",
    "Deccan Plateau",
    "Shillong Plateau"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Chota Nagpur's rich coal, iron and mica earn it this name."
  }
 ],
 "polity": [
  {
   "question": "The Constitution of India was adopted by the Constituent Assembly on which date?",
   "options": [
    "26 November 1949",
    "26 January 1950",
    "15 August 1947",
    "9 December 1946"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Constituent Assembly adopted the Constitution on 26 November 1949, celebrated as Constitution Day."
  },
  {
   "question": "The Constitution of India came into force on which date?",
   "options": [
    "26 November 1949",
    "26 January 1950",
    "15 August 1947",
    "2 October 1950"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The Constitution came into force on 26 January 1950, celebrated as Republic Day."
  },
  {
   "question": "Who is known as the Father of the Indian Constitution?",
   "options": [
    "Dr B. R. Ambedkar",
    "Jawaharlal Nehru",
    "Dr Rajendra Prasad",
    "Sardar Vallabhbhai Patel"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Dr B. R. Ambedkar chaired the Drafting Committee and is called the Father of the Indian Constitution."
  },
  {
   "question": "The Preamble of the Indian Constitution begins with which words?",
   "options": [
    "In the name of God",
    "By order of the President",
    "We, the Parliament of India",
    "We, the People of India"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Preamble begins with 'We, the People of India', showing that authority comes from the people."
  },
  {
   "question": "India is called a Republic because the head of the state is:",
   "options": [
    "Hereditary",
    "Nominated by the British Crown",
    "Chosen by the army",
    "Elected"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "In a republic the head of state is elected, not hereditary like a king or queen."
  },
  {
   "question": "Fundamental Rights are given in which Part of the Constitution?",
   "options": [
    "Part IV",
    "Part III",
    "Part II",
    "Part V"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Fundamental Rights are in Part III (Articles 12-35) of the Constitution."
  },
  {
   "question": "Which Article protects the Right to Life and Personal Liberty?",
   "options": [
    "Article 21",
    "Article 14",
    "Article 19",
    "Article 32"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Article 21 says no person shall be deprived of life or personal liberty except by procedure established by law."
  },
  {
   "question": "Who is the constitutional head of the Indian Union?",
   "options": [
    "The President",
    "The Prime Minister",
    "The Chief Justice",
    "The Speaker"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The President is the constitutional head of state; real executive power is exercised by the Council of Ministers."
  },
  {
   "question": "The Prime Minister of India is appointed by:",
   "options": [
    "The Chief Justice",
    "The Lok Sabha Speaker",
    "The Election Commission",
    "The President"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The President appoints the Prime Minister, usually the leader of the majority party or coalition in the Lok Sabha."
  },
  {
   "question": "The Parliament of India consists of:",
   "options": [
    "Lok Sabha and Rajya Sabha only",
    "President and Lok Sabha only",
    "Prime Minister, Lok Sabha and Rajya Sabha",
    "President, Lok Sabha and Rajya Sabha"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Under Article 79, Parliament consists of the President and the two Houses, Lok Sabha and Rajya Sabha."
  },
  {
   "question": "What is the normal term of the Lok Sabha?",
   "options": [
    "4 years",
    "5 years",
    "6 years",
    "3 years"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The Lok Sabha normally continues for five years from its first meeting, unless dissolved earlier."
  },
  {
   "question": "Which House of Parliament is a permanent house and is never dissolved?",
   "options": [
    "Lok Sabha",
    "Both Houses",
    "Neither House",
    "Rajya Sabha"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Rajya Sabha is permanent; one-third of its members retire every two years."
  },
  {
   "question": "The highest court in India is the:",
   "options": [
    "High Court",
    "District Court",
    "Supreme Court",
    "Lok Adalat"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Supreme Court of India is the highest court and the final court of appeal."
  },
  {
   "question": "Who is the constitutional head of a state in India?",
   "options": [
    "The Chief Minister",
    "The Chief Justice of the High Court",
    "The State Election Commissioner",
    "The Governor"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Governor is the constitutional head of the state, appointed by the President."
  },
  {
   "question": "The head of the government in a state is the:",
   "options": [
    "Governor",
    "Chief Secretary",
    "Speaker of the Assembly",
    "Chief Minister"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Chief Minister heads the state Council of Ministers and the state government."
  },
  {
   "question": "Elections to Parliament and State Legislatures are conducted by the:",
   "options": [
    "Supreme Court",
    "President's Secretariat",
    "NITI Aayog",
    "Election Commission of India"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Election Commission of India conducts elections to Parliament, State Legislatures and the offices of President and Vice-President."
  },
  {
   "question": "What is the minimum voting age in India?",
   "options": [
    "21 years",
    "16 years",
    "25 years",
    "18 years"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The voting age was lowered from 21 to 18 years by the 61st Amendment in 1988."
  },
  {
   "question": "Directive Principles of State Policy are given in which Part?",
   "options": [
    "Part III",
    "Part IV-A",
    "Part VI",
    "Part IV"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Directive Principles are in Part IV (Articles 36-51) and guide the state in making laws and policies."
  },
  {
   "question": "Fundamental Duties of citizens are listed in which Article?",
   "options": [
    "Article 21",
    "Article 32",
    "Article 51A",
    "Article 370"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Fundamental Duties are in Article 51A (Part IV-A), added by the 42nd Amendment."
  },
  {
   "question": "Who was the first President of India?",
   "options": [
    "Dr Rajendra Prasad",
    "Dr S. Radhakrishnan",
    "Zakir Husain",
    "V. V. Giri"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Dr Rajendra Prasad was the first President of India, serving from 1950 to 1962."
  },
  {
   "question": "The Prime Minister is the head of the:",
   "options": [
    "Judiciary",
    "Election Commission",
    "Council of Ministers",
    "Rajya Sabha"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Prime Minister heads the Council of Ministers and is the real executive head of the Union government."
  },
  {
   "question": "Who was the President of the Constituent Assembly?",
   "options": [
    "Dr B. R. Ambedkar",
    "Jawaharlal Nehru",
    "Sachidananda Sinha",
    "Dr Rajendra Prasad"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Dr Rajendra Prasad was elected President of the Constituent Assembly; Sachidananda Sinha was its temporary president."
  },
  {
   "question": "Who chaired the Drafting Committee of the Constituent Assembly?",
   "options": [
    "Dr B. R. Ambedkar",
    "K. M. Munshi",
    "Alladi Krishnaswami Ayyar",
    "N. Gopalaswami Ayyangar"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Dr B. R. Ambedkar chaired the seven-member Drafting Committee."
  },
  {
   "question": "A Money Bill can be introduced only in which House?",
   "options": [
    "Rajya Sabha",
    "Lok Sabha",
    "Either House",
    "Joint sitting"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "A Money Bill can be introduced only in the Lok Sabha, and only on the recommendation of the President."
  },
  {
   "question": "The Union Budget is presented in Parliament by the:",
   "options": [
    "Finance Minister",
    "Prime Minister",
    "President",
    "Reserve Bank Governor"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Finance Minister presents the Union Budget, the annual financial statement under Article 112."
  },
  {
   "question": "Article 14 of the Constitution guarantees:",
   "options": [
    "Equality before the law",
    "Freedom of speech",
    "Right to property",
    "Freedom of religion"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Article 14 guarantees equality before the law and equal protection of the laws."
  },
  {
   "question": "The Right to Freedom is covered by which Articles?",
   "options": [
    "Articles 14-18",
    "Articles 19-22",
    "Articles 25-28",
    "Articles 29-30"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Articles 19-22 cover freedoms such as speech, assembly, movement and protection of life and liberty."
  },
  {
   "question": "The words 'Sovereign, Socialist, Secular, Democratic, Republic' appear in the:",
   "options": [
    "Fundamental Rights",
    "Directive Principles",
    "Seventh Schedule",
    "Preamble"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "These words describe India in the Preamble; 'Socialist' and 'Secular' were added by the 42nd Amendment."
  },
  {
   "question": "Hindi in Devanagari script is the official language of the Union under which Article?",
   "options": [
    "Article 351",
    "Article 370",
    "Article 21",
    "Article 343"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Article 343 makes Hindi in Devanagari script the official language of the Union, with English continuing for official purposes."
  },
  {
   "question": "The Supreme Court of India is located in:",
   "options": [
    "New Delhi",
    "Mumbai",
    "Kolkata",
    "Chennai"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Supreme Court sits in New Delhi, though it can sit elsewhere as the Chief Justice decides with the President's approval."
  },
  {
   "question": "Which Article allows a citizen to move the Supreme Court directly for enforcement of Fundamental Rights?",
   "options": [
    "Article 226",
    "Article 32",
    "Article 136",
    "Article 143"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 32, the Right to Constitutional Remedies, allows direct approach to the Supreme Court; Dr Ambedkar called it the heart and soul of the Constitution."
  },
  {
   "question": "The procedure for amending the Constitution is given in which Article?",
   "options": [
    "Article 356",
    "Article 370",
    "Article 368",
    "Article 324"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Article 368 in Part XX lays down the amendment procedure."
  },
  {
   "question": "President's Rule in a state is imposed under which Article?",
   "options": [
    "Article 352",
    "Article 360",
    "Article 356",
    "Article 365"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Article 356 allows President's Rule when the constitutional machinery in a state breaks down."
  },
  {
   "question": "A National Emergency is proclaimed under which Article?",
   "options": [
    "Article 356",
    "Article 352",
    "Article 360",
    "Article 358"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 352 provides for National Emergency on grounds of war, external aggression or armed rebellion."
  },
  {
   "question": "Financial Emergency is provided for in which Article?",
   "options": [
    "Article 360",
    "Article 352",
    "Article 356",
    "Article 280"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Article 360 provides for Financial Emergency; it has never been proclaimed in India."
  },
  {
   "question": "The President's power to grant pardon is given in which Article?",
   "options": [
    "Article 161",
    "Article 72",
    "Article 123",
    "Article 143"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 72 gives the President pardoning power; the Governor has a similar power under Article 161."
  },
  {
   "question": "The definition of a Money Bill is given in which Article?",
   "options": [
    "Article 110",
    "Article 112",
    "Article 114",
    "Article 117"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Article 110 defines a Money Bill; the Speaker's decision on whether a bill is a Money Bill is final."
  },
  {
   "question": "The President can promulgate ordinances under which Article?",
   "options": [
    "Article 213",
    "Article 123",
    "Article 356",
    "Article 368"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 123 empowers the President to issue ordinances when Parliament is not in session."
  },
  {
   "question": "The Finance Commission is constituted under which Article?",
   "options": [
    "Article 263",
    "Article 312",
    "Article 324",
    "Article 280"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Article 280 provides for a Finance Commission every five years to recommend tax sharing between Centre and states."
  },
  {
   "question": "All-India Services can be created by Parliament under which Article?",
   "options": [
    "Article 315",
    "Article 324",
    "Article 338",
    "Article 312"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Article 312 empowers Parliament to create All-India Services such as the IAS and IPS."
  },
  {
   "question": "The Election Commission is provided for in which Article?",
   "options": [
    "Article 326",
    "Article 324",
    "Article 280",
    "Article 315"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 324 vests superintendence of elections in the Election Commission."
  },
  {
   "question": "Which Schedule contains the Union, State and Concurrent Lists?",
   "options": [
    "Eighth Schedule",
    "Ninth Schedule",
    "Tenth Schedule",
    "Seventh Schedule"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The Seventh Schedule divides subjects into Union, State and Concurrent Lists."
  },
  {
   "question": "How many languages are listed in the Eighth Schedule?",
   "options": [
    "18",
    "22",
    "14",
    "26"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Eighth Schedule lists 22 recognised languages."
  },
  {
   "question": "The anti-defection law is contained in which Schedule?",
   "options": [
    "Ninth Schedule",
    "Tenth Schedule",
    "Eleventh Schedule",
    "Twelfth Schedule"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Tenth Schedule, added by the 52nd Amendment (1985), contains the anti-defection provisions."
  },
  {
   "question": "Panchayati Raj institutions were given constitutional status by which Amendment?",
   "options": [
    "74th Amendment",
    "42nd Amendment",
    "73rd Amendment",
    "52nd Amendment"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The 73rd Amendment (1992) gave constitutional status to Panchayats; the 74th did the same for municipalities."
  },
  {
   "question": "Free and compulsory education for children aged 6-14 years is guaranteed by which Article?",
   "options": [
    "Article 45",
    "Article 21A",
    "Article 51A",
    "Article 19"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 21A, added by the 86th Amendment (2002), guarantees free and compulsory education to children aged 6-14."
  },
  {
   "question": "Which Amendment is known as the 'Mini-Constitution'?",
   "options": [
    "44th Amendment",
    "61st Amendment",
    "42nd Amendment",
    "73rd Amendment"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The 42nd Amendment (1976) made sweeping changes and is called the Mini-Constitution."
  },
  {
   "question": "Goods and Services Tax (GST) was introduced by which Amendment?",
   "options": [
    "99th Amendment",
    "103rd Amendment",
    "101st Amendment",
    "86th Amendment"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The 101st Amendment (2016) introduced GST, launched on 1 July 2017."
  },
  {
   "question": "What is the maximum strength of the Rajya Sabha?",
   "options": [
    "250 members",
    "245 members",
    "260 members",
    "238 members"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Rajya Sabha can have at most 250 members, including 12 nominated by the President."
  },
  {
   "question": "How many members does the President nominate to the Rajya Sabha?",
   "options": [
    "2",
    "10",
    "12",
    "15"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The President nominates 12 members to the Rajya Sabha for special knowledge in fields like literature, science, art and social service."
  },
  {
   "question": "The quorum to hold a sitting of either House of Parliament is:",
   "options": [
    "One-fourth of total members",
    "Half of total members",
    "One-tenth of total members",
    "One-third of total members"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Article 100 fixes quorum at one-tenth of the total number of members of the House."
  },
  {
   "question": "A joint sitting of Parliament is presided over by the:",
   "options": [
    "Vice-President",
    "President",
    "Speaker of the Lok Sabha",
    "Prime Minister"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Under Article 108, a joint sitting is presided over by the Speaker of the Lok Sabha."
  },
  {
   "question": "The Vice-President of India is the ex-officio Chairman of the:",
   "options": [
    "Rajya Sabha",
    "Lok Sabha",
    "Planning Commission",
    "Finance Commission"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Vice-President is the ex-officio Chairman of the Rajya Sabha."
  },
  {
   "question": "Impeachment of the President is provided in which Article?",
   "options": [
    "Article 72",
    "Article 61",
    "Article 124",
    "Article 356"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 61 lays down the impeachment procedure for the President for violation of the Constitution."
  },
  {
   "question": "The Council of Ministers is collectively responsible to the:",
   "options": [
    "Lok Sabha",
    "Rajya Sabha",
    "President",
    "Supreme Court"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Under Article 75(3), the Council of Ministers is collectively responsible to the Lok Sabha."
  },
  {
   "question": "The total number of ministers, including the Prime Minister, cannot exceed what share of Lok Sabha strength?",
   "options": [
    "15 percent",
    "10 percent",
    "20 percent",
    "25 percent"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The 91st Amendment capped the Council of Ministers at 15 percent of the Lok Sabha's total strength."
  },
  {
   "question": "Which writ is issued to produce a detained person before the court?",
   "options": [
    "Mandamus",
    "Certiorari",
    "Habeas corpus",
    "Quo warranto"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Habeas corpus ('to have the body') protects personal liberty against unlawful detention."
  },
  {
   "question": "Directive Principles of State Policy were borrowed from the Constitution of:",
   "options": [
    "USA",
    "Canada",
    "Australia",
    "Ireland"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Directive Principles were inspired by the Irish Constitution; Fundamental Rights were inspired by the USA."
  },
  {
   "question": "The federal system with a strong Centre was borrowed from which country?",
   "options": [
    "USA",
    "Australia",
    "Canada",
    "Germany"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "India's federation with a strong Centre follows the Canadian model."
  },
  {
   "question": "The Concurrent List was borrowed from the Constitution of:",
   "options": [
    "Australia",
    "Canada",
    "Ireland",
    "South Africa"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Concurrent List, where both Centre and states can legislate, was borrowed from Australia."
  },
  {
   "question": "Untouchability is abolished by which Article?",
   "options": [
    "Article 15",
    "Article 18",
    "Article 17",
    "Article 23"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Article 17 abolishes untouchability and forbids its practice in any form."
  },
  {
   "question": "Employment of children below 14 years in factories and mines is prohibited by which Article?",
   "options": [
    "Article 24",
    "Article 23",
    "Article 21A",
    "Article 45"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Article 24 prohibits employing children below 14 in factories, mines or other hazardous work."
  },
  {
   "question": "Cultural and educational rights of minorities are protected by which Articles?",
   "options": [
    "Articles 29-30",
    "Articles 25-28",
    "Articles 19-22",
    "Articles 14-18"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Articles 29 and 30 protect the language, script, culture and educational institutions of minorities."
  },
  {
   "question": "The Attorney General of India is appointed under which Article?",
   "options": [
    "Article 148",
    "Article 165",
    "Article 76",
    "Article 324"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Article 76 provides for the Attorney General, the chief legal adviser to the Government of India."
  },
  {
   "question": "The Comptroller and Auditor General (CAG) is provided for in which Article?",
   "options": [
    "Article 76",
    "Article 280",
    "Article 315",
    "Article 148"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Article 148 provides for the CAG, who audits the accounts of the Union and the states."
  },
  {
   "question": "Residuary powers of legislation in India rest with the:",
   "options": [
    "State Legislatures",
    "Supreme Court",
    "Union Parliament",
    "President"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Subjects not in any list fall to Parliament, following the Canadian model."
  },
  {
   "question": "The GST Council is provided for in which Article?",
   "options": [
    "Article 279A",
    "Article 280",
    "Article 263",
    "Article 368"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Article 279A, inserted by the 101st Amendment, provides for the GST Council chaired by the Union Finance Minister."
  },
  {
   "question": "A Money Bill must be returned by the Rajya Sabha within how many days?",
   "options": [
    "30 days",
    "14 days",
    "6 months",
    "7 days"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Rajya Sabha must return a Money Bill within 14 days; otherwise it is deemed passed."
  },
  {
   "question": "Which Article deals with the Uniform Civil Code as a Directive Principle?",
   "options": [
    "Article 40",
    "Article 44",
    "Article 48",
    "Article 50"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 44 directs the state to endeavour to secure a Uniform Civil Code for citizens."
  },
  {
   "question": "Organisation of village panchayats is mentioned as a Directive Principle in which Article?",
   "options": [
    "Article 44",
    "Article 40",
    "Article 46",
    "Article 51"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Article 40 directs the state to organise village panchayats as units of self-government."
  },
  {
   "question": "The Constituent Assembly held its first meeting on:",
   "options": [
    "26 November 1949",
    "15 August 1947",
    "9 December 1946",
    "13 December 1946"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The Constituent Assembly first met on 9 December 1946, with Sachidananda Sinha as temporary president."
  },
  {
   "question": "The Objectives Resolution in the Constituent Assembly was moved by:",
   "options": [
    "Dr B. R. Ambedkar",
    "Jawaharlal Nehru",
    "Dr Rajendra Prasad",
    "Sardar Patel"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Nehru moved the Objectives Resolution on 13 December 1946; its ideals were reflected in the Preamble."
  },
  {
   "question": "The national flag was adopted by the Constituent Assembly on:",
   "options": [
    "15 August 1947",
    "22 July 1947",
    "26 January 1950",
    "24 January 1950"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "The Constituent Assembly adopted the national flag on 22 July 1947."
  },
  {
   "question": "Originally, the Constitution contained how many Articles and Schedules?",
   "options": [
    "448 Articles and 12 Schedules",
    "395 Articles and 12 Schedules",
    "395 Articles and 8 Schedules",
    "370 Articles and 10 Schedules"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "As originally enacted, the Constitution had 395 Articles, 22 Parts and 8 Schedules."
  },
  {
   "question": "The 'basic structure' doctrine was laid down in which case?",
   "options": [
    "Golaknath case (1967)",
    "Kesavananda Bharati case (1973)",
    "Minerva Mills case (1980)",
    "Maneka Gandhi case (1978)"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "In Kesavananda Bharati v. State of Kerala (1973), the Supreme Court held Parliament cannot alter the basic structure of the Constitution."
  },
  {
   "question": "Right to Property was removed from Fundamental Rights by which Amendment?",
   "options": [
    "42nd Amendment",
    "52nd Amendment",
    "44th Amendment",
    "86th Amendment"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The 44th Amendment (1978) removed the Right to Property from Fundamental Rights; it is now a legal right under Article 300A."
  },
  {
   "question": "Which Committee recommended the three-tier Panchayati Raj system?",
   "options": [
    "Ashok Mehta Committee",
    "Sarkaria Commission",
    "Punchhi Commission",
    "Balwant Rai Mehta Committee"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Balwant Rai Mehta Committee (1957) recommended the three-tier Panchayati Raj system."
  },
  {
   "question": "The Sarkaria Commission was set up to examine:",
   "options": [
    "Panchayati Raj",
    "Centre-State relations",
    "Electoral reforms",
    "Judicial appointments"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "The Sarkaria Commission (1983) examined Centre-State relations."
  },
  {
   "question": "Special Leave to Appeal to the Supreme Court is provided in which Article?",
   "options": [
    "Article 131",
    "Article 136",
    "Article 132",
    "Article 143"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Article 136 empowers the Supreme Court to grant special leave to appeal from any court or tribunal."
  },
  {
   "question": "The Supreme Court's advisory jurisdiction is provided in which Article?",
   "options": [
    "Article 131",
    "Article 136",
    "Article 143",
    "Article 142"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Under Article 143, the President may seek the Supreme Court's opinion on questions of law or fact."
  },
  {
   "question": "Article 142 empowers the Supreme Court to:",
   "options": [
    "Issue writs",
    "Pass orders for complete justice",
    "Review its judgments",
    "Transfer cases"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Article 142 allows the Supreme Court to pass any decree or order necessary for complete justice."
  },
  {
   "question": "High Courts can issue writs for enforcement of Fundamental Rights under which Article?",
   "options": [
    "Article 32",
    "Article 226",
    "Article 227",
    "Article 136"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Article 226 gives High Courts writ jurisdiction, wider than the Supreme Court's as it covers other legal rights too."
  },
  {
   "question": "Which Article defines the 'State' for Fundamental Rights?",
   "options": [
    "Article 13",
    "Article 36",
    "Article 12",
    "Article 51"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Article 12 defines 'State' to include the government, legislatures and all authorities under their control."
  },
  {
   "question": "Laws inconsistent with Fundamental Rights are void under which Article?",
   "options": [
    "Article 12",
    "Article 13",
    "Article 32",
    "Article 368"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Article 13 declares laws violating Fundamental Rights void and is the basis of judicial review."
  },
  {
   "question": "The Eleventh Schedule contains subjects relating to:",
   "options": [
    "Municipalities",
    "Languages",
    "Anti-defection",
    "Panchayats"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Eleventh Schedule (73rd Amendment) lists 29 subjects for Panchayats; the Twelfth lists 18 for municipalities."
  },
  {
   "question": "The Sixth Schedule deals with administration of tribal areas in which region?",
   "options": [
    "Jharkhand and Chhattisgarh",
    "Ladakh and Jammu-Kashmir",
    "Andaman and Nicobar Islands",
    "Assam, Meghalaya, Tripura and Mizoram"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Sixth Schedule provides Autonomous District Councils in tribal areas of Assam, Meghalaya, Tripura and Mizoram."
  },
  {
   "question": "The National Commission for Scheduled Castes is provided for in which Article?",
   "options": [
    "Article 340",
    "Article 338A",
    "Article 341",
    "Article 338"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Article 338 provides for the National Commission for Scheduled Castes; Article 338A covers Scheduled Tribes."
  },
  {
   "question": "An ordinance issued by the President ceases to operate how long after Parliament reassembles, if not approved?",
   "options": [
    "Six months",
    "Thirty days",
    "Six weeks",
    "One year"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "An ordinance must be approved within six weeks of Parliament's reassembly, otherwise it ceases to operate."
  },
  {
   "question": "During a National Emergency, enforcement of which Fundamental Rights cannot be suspended?",
   "options": [
    "Articles 20 and 21",
    "Articles 19 and 21",
    "Articles 14 and 19",
    "Articles 32 and 226"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "After the 44th Amendment, rights under Articles 20 and 21 cannot be suspended even during a National Emergency."
  },
  {
   "question": "A proclamation of National Emergency must be approved by Parliament within:",
   "options": [
    "One month",
    "Two months",
    "Six months",
    "Fourteen days"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Parliament must approve a National Emergency proclamation within one month by special majority."
  },
  {
   "question": "Which Amendment lowered the voting age from 21 to 18 years?",
   "options": [
    "61st Amendment",
    "52nd Amendment",
    "73rd Amendment",
    "86th Amendment"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The 61st Amendment (1988) lowered the voting age to 18 years."
  },
  {
   "question": "The Inter-State Council can be established under which Article?",
   "options": [
    "Article 263",
    "Article 280",
    "Article 312",
    "Article 356"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Article 263 provides for an Inter-State Council to promote coordination between states and the Centre."
  },
  {
   "question": "Freedom of trade, commerce and intercourse throughout India is given in which Article?",
   "options": [
    "Article 302",
    "Article 304",
    "Article 307",
    "Article 301"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Article 301 declares trade, commerce and intercourse throughout India free, subject to other provisions."
  },
  {
   "question": "Which Article provides for the Advocate General of a state?",
   "options": [
    "Article 165",
    "Article 76",
    "Article 148",
    "Article 214"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Article 165 provides for the Advocate General, the chief legal adviser to the state government."
  },
  {
   "question": "The concept of 'procedure established by law' in Article 21 was borrowed from:",
   "options": [
    "USA",
    "UK",
    "Japan",
    "France"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "'Procedure established by law' was borrowed from the Japanese Constitution."
  },
  {
   "question": "The ideals of Liberty, Equality and Fraternity in the Preamble were inspired by the revolution in:",
   "options": [
    "Russia",
    "America",
    "England",
    "France"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Liberty, Equality and Fraternity come from the French Revolution."
  },
  {
   "question": "Which Article empowers Parliament to form new states and alter state boundaries?",
   "options": [
    "Article 2",
    "Article 4",
    "Article 3",
    "Article 368"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Article 3 empowers Parliament to form new states and alter areas, boundaries or names of existing states."
  },
  {
   "question": "Citizenship provisions are contained in which Part of the Constitution?",
   "options": [
    "Part II",
    "Part III",
    "Part I",
    "Part IV"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Part II (Articles 5-11) deals with citizenship; Parliament enacted the Citizenship Act, 1955 under it."
  },
  {
   "question": "A bill passed by Parliament becomes law after:",
   "options": [
    "Signature of the Speaker",
    "Approval of the Supreme Court",
    "Publication in newspapers",
    "Assent of the President"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Under Article 111, a bill becomes an Act after receiving the President's assent."
  },
  {
   "question": "Which Article provides for a common High Court for two or more states?",
   "options": [
    "Article 214",
    "Article 226",
    "Article 231",
    "Article 228"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Article 231 allows Parliament to establish a common High Court for two or more states."
  }
 ],
 "economy": [
  {
   "question": "GDP stands for:",
   "options": [
    "Gross Development Product",
    "General Domestic Price",
    "Gross Domestic Product",
    "Gross Domestic Profit"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "GDP is the total value of all final goods and services produced within a country in a year."
  },
  {
   "question": "The central bank of India is the:",
   "options": [
    "Reserve Bank of India",
    "State Bank of India",
    "NABARD",
    "Punjab National Bank"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Reserve Bank of India (RBI), established in 1935, is India's central bank."
  },
  {
   "question": "A general rise in the prices of goods and services is called:",
   "options": [
    "Deflation",
    "Inflation",
    "Recession",
    "Devaluation"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Inflation is a sustained rise in the general price level, reducing the purchasing power of money."
  },
  {
   "question": "Which of the following is a direct tax?",
   "options": [
    "GST",
    "Income tax",
    "Customs duty",
    "Excise duty"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Income tax is paid directly by the person on whom it is imposed, so it is a direct tax."
  },
  {
   "question": "GST is an example of which type of tax?",
   "options": [
    "Indirect tax",
    "Direct tax",
    "Wealth tax",
    "Income tax"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "GST is an indirect tax collected from consumers through sellers of goods and services."
  },
  {
   "question": "The rate at which the RBI lends money to commercial banks against securities is the:",
   "options": [
    "Reverse repo rate",
    "Repo rate",
    "Bank rate",
    "Call rate"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The repo rate is the rate at which the RBI lends to banks against government securities."
  },
  {
   "question": "SEBI regulates which market in India?",
   "options": [
    "Securities market",
    "Insurance market",
    "Banking sector",
    "Commodity futures only"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Securities and Exchange Board of India (SEBI) regulates the securities and stock markets."
  },
  {
   "question": "NABARD mainly supports which sector?",
   "options": [
    "Heavy industries",
    "Foreign trade",
    "Agriculture and rural development",
    "Urban housing"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "NABARD is the apex development bank for agriculture and rural development."
  },
  {
   "question": "India's economy is best described as a:",
   "options": [
    "Pure capitalist economy",
    "Pure socialist economy",
    "Barter economy",
    "Mixed economy"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "India has a mixed economy, with both public and private sectors playing major roles."
  },
  {
   "question": "When there is only one seller of a product, the market is called a:",
   "options": [
    "Monopoly",
    "Oligopoly",
    "Perfect competition",
    "Monopolistic competition"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "A monopoly has a single seller with no close substitutes, such as a sole supplier."
  },
  {
   "question": "The White Revolution in India is associated with:",
   "options": [
    "Milk production",
    "Wheat production",
    "Fish production",
    "Oilseeds production"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The White Revolution made India the world's largest milk producer, led by Dr Verghese Kurien."
  },
  {
   "question": "The Green Revolution in India mainly increased production of:",
   "options": [
    "Wheat and rice",
    "Milk",
    "Fish",
    "Cotton"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Green Revolution of the 1960s raised wheat and rice output using high-yielding seeds, fertilisers and irrigation."
  },
  {
   "question": "Crops sown with the onset of the monsoon are called:",
   "options": [
    "Rabi crops",
    "Kharif crops",
    "Zaid crops",
    "Plantation crops"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Kharif crops like rice, maize and cotton are sown in June-July with the monsoon."
  },
  {
   "question": "Minimum Support Price (MSP) is announced by the government to:",
   "options": [
    "Fix retail prices for consumers",
    "Control imports",
    "Tax agricultural income",
    "Protect farmers from price falls"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "MSP assures farmers a minimum price for specified crops, protecting them from distress sales."
  },
  {
   "question": "The World Trade Organization (WTO) headquarters is in:",
   "options": [
    "New York",
    "Geneva",
    "Washington DC",
    "Paris"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The WTO, established in 1995, is headquartered in Geneva, Switzerland."
  },
  {
   "question": "A 'bull market' refers to a stock market where prices are:",
   "options": [
    "Falling",
    "Rising",
    "Stable",
    "Suspended"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "In a bull market share prices rise and investors are optimistic; a bear market is the opposite."
  },
  {
   "question": "Sensex is the index of which stock exchange?",
   "options": [
    "National Stock Exchange",
    "Calcutta Stock Exchange",
    "Bombay Stock Exchange",
    "Multi Commodity Exchange"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Sensex tracks 30 major companies listed on the Bombay Stock Exchange (BSE)."
  },
  {
   "question": "Nifty is the benchmark index of which exchange?",
   "options": [
    "National Stock Exchange",
    "Bombay Stock Exchange",
    "London Stock Exchange",
    "NASDAQ"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The Nifty 50 tracks 50 major companies listed on the National Stock Exchange (NSE)."
  },
  {
   "question": "Fiscal policy is mainly handled by the:",
   "options": [
    "Reserve Bank",
    "SEBI",
    "Finance Commission",
    "Government"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Fiscal policy — taxation and government spending — is handled by the government; monetary policy is handled by the RBI."
  },
  {
   "question": "Monetary policy in India is formulated by the:",
   "options": [
    "Finance Ministry",
    "Reserve Bank of India",
    "NITI Aayog",
    "SEBI"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The RBI formulates monetary policy, mainly to control inflation while supporting growth."
  },
  {
   "question": "Per capita income is calculated by dividing national income by:",
   "options": [
    "Total population",
    "Number of workers",
    "Number of households",
    "Total exports"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Per capita income equals national income divided by the total population."
  },
  {
   "question": "Which institution replaced the Planning Commission in 2015?",
   "options": [
    "Finance Commission",
    "Economic Advisory Council",
    "National Development Council",
    "NITI Aayog"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "NITI Aayog replaced the Planning Commission on 1 January 2015."
  },
  {
   "question": "The Human Development Index (HDI) is published by the:",
   "options": [
    "World Bank",
    "IMF",
    "WTO",
    "UNDP"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The United Nations Development Programme (UNDP) publishes the Human Development Index."
  },
  {
   "question": "When imports of a country exceed its exports, it has a:",
   "options": [
    "Trade surplus",
    "Trade deficit",
    "Fiscal surplus",
    "Budget surplus"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "A trade deficit occurs when the value of imports is greater than the value of exports."
  },
  {
   "question": "Disguised unemployment is most common in which sector in India?",
   "options": [
    "Information technology",
    "Banking",
    "Agriculture",
    "Mining"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "In agriculture, more people work than needed, so some are disguisedly unemployed with zero marginal productivity."
  },
  {
   "question": "The currency notes in India are issued by the:",
   "options": [
    "Finance Ministry",
    "State Bank of India",
    "Reserve Bank of India",
    "SEBI"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The RBI issues currency notes under the RBI Act; one-rupee notes and coins are issued by the Government of India."
  },
  {
   "question": "A tax where the rate increases with income is called a:",
   "options": [
    "Regressive tax",
    "Proportional tax",
    "Progressive tax",
    "Indirect tax"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "In a progressive tax, higher income is taxed at a higher rate, as with income tax slabs."
  },
  {
   "question": "Shares are first sold to the public through an:",
   "options": [
    "Initial Public Offer (IPO)",
    "Rights issue",
    "Bonus issue",
    "Buyback"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "An IPO is the first sale of a company's shares to the public in the primary market."
  },
  {
   "question": "Which bank is known as the 'banker to the Government of India'?",
   "options": [
    "State Bank of India",
    "Reserve Bank of India",
    "Bank of India",
    "Central Bank of India"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The RBI acts as banker, agent and adviser to the Government of India."
  },
  {
   "question": "GST was launched in India on:",
   "options": [
    "1 April 2016",
    "15 August 2017",
    "1 January 2018",
    "1 July 2017"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Goods and Services Tax was launched across India on 1 July 2017."
  },
  {
   "question": "Fiscal deficit means the difference between total expenditure and:",
   "options": [
    "Total receipts including borrowings",
    "Revenue receipts only",
    "Tax revenue only",
    "Total receipts excluding borrowings"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Fiscal deficit is total expenditure minus total receipts other than borrowings; it shows the government's borrowing need."
  },
  {
   "question": "CRR (Cash Reserve Ratio) is the share of deposits banks must keep with the:",
   "options": [
    "Reserve Bank of India",
    "Government of India",
    "SEBI",
    "Finance Ministry"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Banks must keep a portion of their deposits as cash reserves with the RBI; this is the CRR."
  },
  {
   "question": "SLR requires banks to maintain a portion of deposits in:",
   "options": [
    "Cash with the RBI only",
    "Gold only",
    "Foreign currency",
    "Liquid assets like government securities"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Under the Statutory Liquidity Ratio, banks hold liquid assets such as government securities, cash and gold."
  },
  {
   "question": "How many banks were nationalised in India in 1969?",
   "options": [
    "6",
    "14",
    "20",
    "10"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Fourteen major commercial banks were nationalised in 1969; six more followed in 1980."
  },
  {
   "question": "The RBI was established in which year?",
   "options": [
    "1935",
    "1947",
    "1949",
    "1950"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The RBI was established on 1 April 1935 and nationalised in 1949."
  },
  {
   "question": "IRDAI regulates which sector?",
   "options": [
    "Insurance",
    "Banking",
    "Securities",
    "Pensions"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Insurance Regulatory and Development Authority of India regulates the insurance sector."
  },
  {
   "question": "SIDBI provides finance mainly to:",
   "options": [
    "Large steel plants",
    "Foreign trade",
    "Railways",
    "Micro, small and medium enterprises"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The Small Industries Development Bank of India finances MSMEs."
  },
  {
   "question": "EXIM Bank mainly finances:",
   "options": [
    "Foreign trade",
    "Agriculture",
    "Housing",
    "Small industries"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Export-Import Bank of India finances and promotes India's foreign trade."
  },
  {
   "question": "Regional Rural Banks were first established in which year?",
   "options": [
    "1969",
    "1982",
    "1991",
    "1975"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The first Regional Rural Banks were set up in 1975 to serve rural areas."
  },
  {
   "question": "The economic reforms of liberalisation, privatisation and globalisation began in India in:",
   "options": [
    "1985",
    "2000",
    "1991",
    "1975"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The 1991 reforms opened the economy through liberalisation, privatisation and globalisation (LPG)."
  },
  {
   "question": "Which of the following is a capital account transaction in the balance of payments?",
   "options": [
    "Foreign direct investment",
    "Export of goods",
    "Remittances from abroad",
    "Tourism earnings"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "FDI is a capital account item; exports, remittances and tourism are current account items."
  },
  {
   "question": "Stagflation refers to a situation of:",
   "options": [
    "Falling prices with high growth",
    "High inflation with slow growth and unemployment",
    "High growth with low inflation",
    "Zero inflation and zero growth"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Stagflation combines stagnant growth, unemployment and high inflation."
  },
  {
   "question": "The Consumer Price Index (CPI) in India is mainly used to measure:",
   "options": [
    "Wholesale inflation",
    "Industrial production",
    "Retail inflation",
    "Export prices"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "CPI measures price changes at the retail level and is the RBI's main inflation gauge."
  },
  {
   "question": "Broad money in India is denoted by:",
   "options": [
    "M1",
    "M0",
    "M2",
    "M3"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "M3 is broad money, including currency, demand deposits and time deposits with banks."
  },
  {
   "question": "Treasury bills are issued by the government for periods of:",
   "options": [
    "Five years",
    "Ten years",
    "Twenty years",
    "Less than one year"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Treasury bills are short-term instruments of 91, 182 or 364 days."
  },
  {
   "question": "Commercial paper is issued by:",
   "options": [
    "Government for long-term loans",
    "Corporates to raise short-term funds",
    "RBI to control money supply",
    "Banks to issue currency"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Commercial paper is an unsecured short-term promissory note issued by highly rated corporates."
  },
  {
   "question": "A debenture holder of a company is its:",
   "options": [
    "Owner",
    "Manager",
    "Creditor",
    "Auditor"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Debenture holders lend money to the company and are its creditors, unlike shareholders who are owners."
  },
  {
   "question": "The difference between GDP and GNP is:",
   "options": [
    "Depreciation",
    "Indirect taxes",
    "Net factor income from abroad",
    "Subsidies"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "GNP equals GDP plus net factor income earned from abroad."
  },
  {
   "question": "NNP at factor cost is commonly called:",
   "options": [
    "Personal income",
    "Disposable income",
    "Per capita income",
    "National income"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Net National Product at factor cost is known as national income."
  },
  {
   "question": "Real GDP is calculated at:",
   "options": [
    "Current prices",
    "Market prices of the same year",
    "Constant prices",
    "Wholesale prices"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Real GDP uses constant base-year prices, removing the effect of inflation."
  },
  {
   "question": "The Gini coefficient measures:",
   "options": [
    "Inflation",
    "Unemployment",
    "Income inequality",
    "Poverty line"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Gini coefficient, derived from the Lorenz curve, measures income inequality between 0 and 1."
  },
  {
   "question": "Which unemployment arises when workers change jobs or enter the labour force?",
   "options": [
    "Frictional unemployment",
    "Structural unemployment",
    "Cyclical unemployment",
    "Seasonal unemployment"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Frictional unemployment is temporary, arising while workers search for or change jobs."
  },
  {
   "question": "MGNREGA guarantees how many days of wage employment per rural household in a year?",
   "options": [
    "50 days",
    "150 days",
    "200 days",
    "100 days"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "MGNREGA guarantees 100 days of unskilled wage employment to rural households that demand it."
  },
  {
   "question": "The Food Corporation of India (FCI) mainly handles:",
   "options": [
    "Fertiliser production",
    "Milk marketing",
    "Procurement and distribution of foodgrains",
    "Sugar exports"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "FCI procures, stores and distributes foodgrains for the public distribution system and buffer stocks."
  },
  {
   "question": "Open market operations refer to the RBI's:",
   "options": [
    "Fixing of repo rate",
    "Buying and selling of government securities",
    "Issuing of currency notes",
    "Licensing of banks"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Through open market operations, the RBI buys or sells government securities to adjust liquidity."
  },
  {
   "question": "The rate at which banks park surplus funds with the RBI is the:",
   "options": [
    "Repo rate",
    "Reverse repo rate",
    "Bank rate",
    "MSF rate"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Under reverse repo, banks lend surplus funds to the RBI and earn interest."
  },
  {
   "question": "An asset becomes a Non-Performing Asset (NPA) when interest or principal remains overdue for more than:",
   "options": [
    "30 days",
    "180 days",
    "One year",
    "90 days"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "A loan is classified as an NPA if payments remain overdue for more than 90 days."
  },
  {
   "question": "The Insolvency and Bankruptcy Code was enacted in which year?",
   "options": [
    "2013",
    "2016",
    "2019",
    "2002"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Insolvency and Bankruptcy Code, 2016 provides time-bound resolution of insolvency."
  },
  {
   "question": "Which is the oldest stock exchange in Asia?",
   "options": [
    "National Stock Exchange",
    "Bombay Stock Exchange",
    "Tokyo Stock Exchange",
    "Shanghai Stock Exchange"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The BSE, founded in 1875, is Asia's oldest stock exchange."
  },
  {
   "question": "Demat accounts in India are maintained through depositories such as:",
   "options": [
    "SEBI and RBI",
    "BSE and NSE",
    "NSDL and CDSL",
    "NABARD and SIDBI"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "NSDL and CDSL are India's two depositories holding shares in electronic form."
  },
  {
   "question": "FDI stands for:",
   "options": [
    "Foreign Development Index",
    "Fiscal Deficit Indicator",
    "Foreign Direct Investment",
    "Foreign Deposit Insurance"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "FDI is investment by a foreign entity in productive assets with a lasting interest in an enterprise."
  },
  {
   "question": "The money market deals in funds for periods of:",
   "options": [
    "More than five years",
    "Up to one year",
    "Ten years or more",
    "Only overnight"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The money market handles short-term funds, generally up to one year; the capital market handles long-term funds."
  },
  {
   "question": "Call money is lent for a period of:",
   "options": [
    "One month",
    "One year",
    "Five years",
    "One day (overnight)"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Call money is overnight lending between banks; notice money is for 2-14 days."
  },
  {
   "question": "When bond prices rise, bond yields generally:",
   "options": [
    "Rise",
    "Stay fixed",
    "Fall",
    "Become zero"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Bond prices and yields move in opposite directions."
  },
  {
   "question": "The FRBM Act, 2003 relates to:",
   "options": [
    "Fiscal discipline of the government",
    "Banking regulation",
    "Foreign trade",
    "Insurance regulation"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Fiscal Responsibility and Budget Management Act aims to ensure fiscal discipline and reduce deficits."
  },
  {
   "question": "India's inflation target under the monetary policy framework is:",
   "options": [
    "2 percent exactly",
    "6 percent with no tolerance",
    "10 percent",
    "4 percent with a tolerance of 2 percent either side"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The RBI targets CPI inflation of 4 percent, within a band of 2 to 6 percent."
  },
  {
   "question": "Which committee's recommendations led to the Monetary Policy Committee framework?",
   "options": [
    "Narasimham Committee",
    "Urjit Patel Committee",
    "Rangarajan Committee",
    "Kelkar Committee"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The Urjit Patel Committee recommended inflation targeting, leading to the Monetary Policy Committee in 2016."
  },
  {
   "question": "Priority sector lending requires banks to lend a share of credit to sectors like:",
   "options": [
    "Only large corporates",
    "Only foreign trade",
    "Only real estate",
    "Agriculture, MSMEs and weaker sections"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Priority sector norms direct bank credit to agriculture, MSMEs, education, housing and weaker sections."
  },
  {
   "question": "A self-help group (SHG) mainly promotes:",
   "options": [
    "Micro-savings and micro-credit among members",
    "Stock market investment",
    "Foreign trade",
    "Large industrial loans"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "SHGs pool small savings of members and provide micro-loans, promoting financial inclusion."
  },
  {
   "question": "Jan Dhan Yojana is aimed at:",
   "options": [
    "Free housing",
    "Crop insurance",
    "Skill training",
    "Financial inclusion through bank accounts"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Pradhan Mantri Jan Dhan Yojana aims to give every household access to banking services."
  },
  {
   "question": "The first Governor of the Reserve Bank of India was:",
   "options": [
    "C. D. Deshmukh",
    "James Taylor",
    "Osborne Smith",
    "Benegal Rama Rau"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Sir Osborne Smith was the RBI's first Governor (1935-37); C. D. Deshmukh was the first Indian Governor."
  },
  {
   "question": "The RBI was nationalised in which year?",
   "options": [
    "1935",
    "1949",
    "1947",
    "1955"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "The Reserve Bank was nationalised on 1 January 1949."
  },
  {
   "question": "Which of the following is NOT a function of the RBI?",
   "options": [
    "Issuing currency notes",
    "Acting as banker to the government",
    "Accepting deposits from the general public",
    "Regulating commercial banks"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "The RBI does not accept deposits from the public; that is done by commercial banks."
  },
  {
   "question": "The Marginal Standing Facility (MSF) allows banks to borrow:",
   "options": [
    "Overnight from the RBI against securities, above the repo window",
    "Long-term loans from the government",
    "Foreign currency from the IMF",
    "Funds from other banks for one year"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "MSF is an overnight emergency borrowing window for banks at a rate above the repo rate."
  },
  {
   "question": "Revenue deficit is the excess of revenue expenditure over:",
   "options": [
    "Revenue receipts",
    "Capital receipts",
    "Total receipts",
    "Borrowings"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Revenue deficit shows the government is borrowing even for day-to-day consumption expenditure."
  },
  {
   "question": "Primary deficit equals fiscal deficit minus:",
   "options": [
    "Subsidies",
    "Interest payments",
    "Defence expenditure",
    "Capital expenditure"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Primary deficit is fiscal deficit excluding interest payments on past borrowings."
  },
  {
   "question": "The GDP deflator is the ratio of:",
   "options": [
    "Nominal GDP to real GDP",
    "Real GDP to nominal GDP",
    "GDP to GNP",
    "Exports to imports"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The GDP deflator measures overall price change as nominal GDP divided by real GDP."
  },
  {
   "question": "Which of the following is a 'public good'?",
   "options": [
    "A private car",
    "Street lighting",
    "A restaurant meal",
    "A mobile phone"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Public goods are non-excludable and non-rival, like street lighting and national defence."
  },
  {
   "question": "Externalities in economics refer to:",
   "options": [
    "Foreign trade effects only",
    "Government taxes",
    "Costs or benefits affecting third parties",
    "Bank charges"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "An externality is an effect of an activity on others not reflected in market prices, such as pollution."
  },
  {
   "question": "The Lorenz curve is used to represent:",
   "options": [
    "Demand and supply",
    "Inflation trends",
    "Population growth",
    "Distribution of income"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Lorenz curve plots cumulative income share against cumulative population share to show inequality."
  },
  {
   "question": "Base effect in inflation refers to the impact of:",
   "options": [
    "Base year of GDP",
    "Monsoon rainfall",
    "Price level of the corresponding previous period",
    "Exchange rate"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Inflation readings are affected by the price level in the same period of the previous year, called the base effect."
  },
  {
   "question": "Which organisation publishes the World Economic Outlook?",
   "options": [
    "World Bank",
    "WTO",
    "UNDP",
    "IMF"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The International Monetary Fund publishes the World Economic Outlook twice a year."
  },
  {
   "question": "The headquarters of the Asian Development Bank is in:",
   "options": [
    "Manila",
    "Tokyo",
    "Singapore",
    "Bangkok"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Asian Development Bank, founded in 1966, is headquartered in Manila, Philippines."
  },
  {
   "question": "Special Drawing Rights (SDRs) are issued by the:",
   "options": [
    "World Bank",
    "IMF",
    "RBI",
    "WTO"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "SDRs are the IMF's reserve asset, based on a basket of major currencies."
  },
  {
   "question": "Purchasing Power Parity (PPP) compares currencies based on:",
   "options": [
    "Gold reserves",
    "Interest rates",
    "Trade volumes",
    "Cost of a common basket of goods"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "PPP adjusts exchange rates by comparing what a common basket of goods costs in different countries."
  },
  {
   "question": "Devaluation of a currency means:",
   "options": [
    "Market-driven fall in value",
    "Rise in its value",
    "Official lowering of its value against foreign currencies",
    "Withdrawal of notes from circulation"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Devaluation is a deliberate official reduction in a currency's external value; a market fall is depreciation."
  },
  {
   "question": "Which of the following is a capital receipt of the government?",
   "options": [
    "Borrowings",
    "Income tax",
    "GST collections",
    "Fees and fines"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Borrowings and disinvestment proceeds are capital receipts; taxes are revenue receipts."
  },
  {
   "question": "Disinvestment means the government:",
   "options": [
    "Increasing taxes",
    "Reducing subsidies only",
    "Borrowing from the RBI",
    "Selling its stake in public sector enterprises"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Disinvestment is the sale of government equity in public sector undertakings."
  },
  {
   "question": "The concept of 'effective revenue deficit' was introduced to exclude grants for:",
   "options": [
    "Defence",
    "Subsidies",
    "Creation of capital assets",
    "Interest payments"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Effective revenue deficit excludes central grants used for creating capital assets by states."
  },
  {
   "question": "Which index measures inflation at the wholesale level in India?",
   "options": [
    "Consumer Price Index",
    "Wholesale Price Index (WPI)",
    "GDP deflator",
    "Sensex"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "WPI tracks wholesale prices; CPI tracks retail prices paid by consumers."
  },
  {
   "question": "Core inflation excludes which components?",
   "options": [
    "Housing and transport",
    "Food and fuel",
    "Clothing and footwear",
    "Education and health"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Core inflation excludes volatile food and fuel prices to show underlying inflation trends."
  },
  {
   "question": "A 'gilt-edged' security is:",
   "options": [
    "A share of a gold company",
    "A government security with high safety",
    "A foreign bond",
    "A corporate debenture"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Gilt-edged securities are government securities considered very safe investments."
  },
  {
   "question": "Certificates of Deposit (CDs) are issued by:",
   "options": [
    "Banks to raise short-term funds",
    "Government for long-term borrowing",
    "Companies as shares",
    "RBI as currency"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Banks issue CDs, negotiable money-market instruments, to raise short-term funds."
  },
  {
   "question": "The difference between a futures and an options contract is that options:",
   "options": [
    "Are always settled in cash",
    "Have no expiry date",
    "Give a right, not an obligation, to buy or sell",
    "Are traded only by banks"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "An option gives the buyer the right, but not the obligation, to buy or sell at a set price."
  },
  {
   "question": "Hedging in financial markets means:",
   "options": [
    "Speculating for profit",
    "Borrowing at low interest",
    "Reducing risk of price movements",
    "Issuing new shares"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Hedging uses instruments like futures to protect against adverse price changes."
  },
  {
   "question": "Basel norms are international standards related to:",
   "options": [
    "Trade tariffs",
    "Accounting standards",
    "Insurance premiums",
    "Bank capital adequacy and risk management"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Basel norms set minimum capital and risk-management standards for banks."
  },
  {
   "question": "The SARFAESI Act empowers banks to:",
   "options": [
    "Issue currency notes",
    "Fix interest rates",
    "Nationalise private banks",
    "Recover loans by enforcing security without court intervention"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "SARFAESI Act (2002) lets banks enforce security interest for recovering bad loans."
  },
  {
   "question": "Which of the following best describes 'fiscal drag'?",
   "options": [
    "Government borrowing crowding out private investment",
    "Fall in tax revenue during recession",
    "Inflation pushing taxpayers into higher tax brackets",
    "Delay in budget presentation"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Fiscal drag occurs when inflation raises nominal incomes into higher tax brackets, increasing tax burden."
  },
  {
   "question": "Crowding out refers to government borrowing leading to:",
   "options": [
    "Higher interest rates and reduced private investment",
    "Lower inflation",
    "Higher exports",
    "Increased bank deposits"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Heavy government borrowing can raise interest rates and crowd out private investment."
  },
  {
   "question": "The Laffer curve shows the relationship between:",
   "options": [
    "Tax rates and tax revenue",
    "Inflation and unemployment",
    "Income and consumption",
    "Interest rate and investment"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Laffer curve suggests tax revenue first rises, then falls, as tax rates increase beyond a point."
  }
 ],
 "physics": [
  {
   "question": "What is the SI unit of force?",
   "options": [
    "Joule",
    "Watt",
    "Newton",
    "Pascal"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Force is measured in newtons (N) in the SI system."
  },
  {
   "question": "What is the SI unit of energy?",
   "options": [
    "Joule",
    "Newton",
    "Ampere",
    "Hertz"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Energy and work are measured in joules (J)."
  },
  {
   "question": "Speed is calculated as:",
   "options": [
    "Time divided by distance",
    "Distance divided by time",
    "Distance multiplied by time",
    "Mass divided by volume"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Speed = distance covered ÷ time taken."
  },
  {
   "question": "What is the SI unit of acceleration?",
   "options": [
    "Metre per second",
    "Metre per second squared",
    "Kilometre per hour",
    "Newton per metre"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Acceleration is change in velocity per second, measured in m/s²."
  },
  {
   "question": "Which instrument is used to measure temperature?",
   "options": [
    "Thermometer",
    "Barometer",
    "Ammeter",
    "Hygrometer"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "A thermometer measures temperature; a barometer measures air pressure."
  },
  {
   "question": "The acceleration due to gravity on Earth is approximately:",
   "options": [
    "1.6 m/s²",
    "9.8 m/s²",
    "3.7 m/s²",
    "24.8 m/s²"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Near Earth's surface g ≈ 9.8 m/s²."
  },
  {
   "question": "The speed of light in vacuum is approximately:",
   "options": [
    "3 × 10⁸ m/s",
    "3 × 10⁶ m/s",
    "3 × 10⁵ m/s",
    "1.5 × 10⁸ m/s"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Light travels at about 3 × 10⁸ metres per second in vacuum."
  },
  {
   "question": "Sound travels fastest through which medium?",
   "options": [
    "Liquid",
    "Gas",
    "Solid",
    "Vacuum"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Sound needs a medium and travels fastest in solids; it cannot travel through vacuum."
  },
  {
   "question": "What is the SI unit of power?",
   "options": [
    "Joule",
    "Volt",
    "Ohm",
    "Watt"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Power, the rate of doing work, is measured in watts (W)."
  },
  {
   "question": "What is the SI unit of pressure?",
   "options": [
    "Pascal",
    "Newton",
    "Joule",
    "Watt"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Pressure is force per unit area, measured in pascals (Pa)."
  },
  {
   "question": "What is the SI unit of mass?",
   "options": [
    "Kilogram",
    "Gram",
    "Pound",
    "Tonne"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The SI base unit of mass is the kilogram (kg)."
  },
  {
   "question": "What is the SI unit of length?",
   "options": [
    "Metre",
    "Centimetre",
    "Kilometre",
    "Inch"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The SI base unit of length is the metre (m)."
  },
  {
   "question": "What is the SI unit of time?",
   "options": [
    "Minute",
    "Second",
    "Hour",
    "Day"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The SI base unit of time is the second (s)."
  },
  {
   "question": "What is the SI unit of electric current?",
   "options": [
    "Volt",
    "Ohm",
    "Coulomb",
    "Ampere"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Electric current is measured in amperes (A)."
  },
  {
   "question": "The image formed by a plane mirror is:",
   "options": [
    "Magnified",
    "Same size as the object",
    "Diminished",
    "Inverted"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "A plane mirror forms an erect, virtual image of the same size as the object."
  },
  {
   "question": "A convex lens is also called a:",
   "options": [
    "Diverging lens",
    "Converging lens",
    "Plane lens",
    "Cylindrical lens"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "A convex lens converges parallel rays to a focus."
  },
  {
   "question": "Which mirror is used by dentists to see a magnified image of teeth?",
   "options": [
    "Convex mirror",
    "Plane mirror",
    "Concave mirror",
    "Cylindrical mirror"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "A concave mirror forms a magnified erect image when the object is close to it."
  },
  {
   "question": "The splitting of white light into seven colours by a prism is called:",
   "options": [
    "Dispersion",
    "Reflection",
    "Diffraction",
    "Polarisation"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Dispersion splits white light into its component colours, as in a rainbow."
  },
  {
   "question": "The pitch of a sound depends mainly on its:",
   "options": [
    "Amplitude",
    "Speed",
    "Wavelength in vacuum",
    "Frequency"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Higher frequency means higher pitch."
  },
  {
   "question": "The loudness of a sound depends mainly on its:",
   "options": [
    "Frequency",
    "Amplitude",
    "Pitch",
    "Quality"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Greater amplitude means a louder sound."
  },
  {
   "question": "Friction always acts:",
   "options": [
    "Opposite to the direction of motion",
    "In the direction of motion",
    "Vertically downward",
    "Towards the centre of Earth"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Friction opposes relative motion between surfaces."
  },
  {
   "question": "Like poles of two magnets:",
   "options": [
    "Attract each other",
    "Have no effect",
    "Merge together",
    "Repel each other"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Like poles repel and unlike poles attract."
  },
  {
   "question": "Objects fall towards Earth because of:",
   "options": [
    "Magnetic pull of Earth",
    "Air pressure",
    "Rotation of Earth",
    "Gravitational pull of Earth"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Earth's gravity pulls objects towards its centre."
  },
  {
   "question": "The boiling point of pure water at sea level is:",
   "options": [
    "90°C",
    "100°C",
    "80°C",
    "120°C"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "At standard atmospheric pressure water boils at 100°C."
  },
  {
   "question": "Pure ice melts at:",
   "options": [
    "4°C",
    "-4°C",
    "0°C",
    "10°C"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Ice melts at 0°C at standard pressure."
  },
  {
   "question": "Which of these is a good conductor of electricity?",
   "options": [
    "Rubber",
    "Wood",
    "Copper",
    "Plastic"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Copper is widely used in wires because it conducts electricity well."
  },
  {
   "question": "Which of these is an electrical insulator?",
   "options": [
    "Copper",
    "Aluminium",
    "Rubber",
    "Iron"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Rubber does not allow electric current to pass easily."
  },
  {
   "question": "What is the SI unit of frequency?",
   "options": [
    "Hertz",
    "Second",
    "Metre",
    "Decibel"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Frequency is measured in hertz (Hz), cycles per second."
  },
  {
   "question": "The weight of an object is given by:",
   "options": [
    "Mass ÷ volume",
    "Mass × acceleration due to gravity",
    "Force ÷ area",
    "Distance ÷ time"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Weight W = mg."
  },
  {
   "question": "Density is calculated as:",
   "options": [
    "Volume divided by mass",
    "Mass multiplied by volume",
    "Weight divided by area",
    "Mass divided by volume"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Density = mass ÷ volume."
  },
  {
   "question": "A car travels 60 km in 2 hours. Its average speed is:",
   "options": [
    "60 km/h",
    "120 km/h",
    "15 km/h",
    "30 km/h"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Average speed = 60 ÷ 2 = 30 km/h."
  },
  {
   "question": "A body starts from rest and accelerates at 2 m/s² for 5 seconds. Its final velocity is:",
   "options": [
    "10 m/s",
    "7 m/s",
    "2.5 m/s",
    "25 m/s"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "v = u + at = 0 + 2 × 5 = 10 m/s."
  },
  {
   "question": "A body moving at 5 m/s accelerates at 2 m/s² for 3 seconds. Its final velocity is:",
   "options": [
    "10 m/s",
    "15 m/s",
    "6 m/s",
    "11 m/s"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "v = u + at = 5 + 2 × 3 = 11 m/s."
  },
  {
   "question": "A body starts from rest with acceleration 2 m/s². The distance covered in 4 seconds is:",
   "options": [
    "8 m",
    "16 m",
    "32 m",
    "4 m"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "s = ut + ½at² = 0 + ½ × 2 × 16 = 16 m."
  },
  {
   "question": "What force is needed to accelerate a 5 kg mass at 4 m/s²?",
   "options": [
    "20 N",
    "9 N",
    "1.25 N",
    "45 N"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "F = ma = 5 × 4 = 20 N."
  },
  {
   "question": "The momentum of a 2 kg body moving at 10 m/s is:",
   "options": [
    "20 kg·m/s",
    "5 kg·m/s",
    "12 kg·m/s",
    "100 kg·m/s"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Momentum p = mv = 2 × 10 = 20 kg·m/s."
  },
  {
   "question": "The kinetic energy of a 2 kg body moving at 3 m/s is:",
   "options": [
    "6 J",
    "18 J",
    "3 J",
    "9 J"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "KE = ½mv² = ½ × 2 × 9 = 9 J."
  },
  {
   "question": "Taking g = 10 m/s², the potential energy of a 2 kg mass at a height of 5 m is:",
   "options": [
    "100 J",
    "10 J",
    "25 J",
    "50 J"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "PE = mgh = 2 × 10 × 5 = 100 J."
  },
  {
   "question": "A force of 10 N moves a body 5 m in the direction of the force. The work done is:",
   "options": [
    "2 J",
    "15 J",
    "0 J",
    "50 J"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Work = force × distance = 10 × 5 = 50 J."
  },
  {
   "question": "If 100 J of work is done in 20 seconds, the power is:",
   "options": [
    "2000 W",
    "80 W",
    "5 W",
    "120 W"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Power = work ÷ time = 100 ÷ 20 = 5 W."
  },
  {
   "question": "A force of 100 N acts on an area of 2 m². The pressure is:",
   "options": [
    "50 Pa",
    "200 Pa",
    "102 Pa",
    "25 Pa"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Pressure = force ÷ area = 100 ÷ 2 = 50 Pa."
  },
  {
   "question": "A body of mass 12 kg has volume 3 m³. Its density is:",
   "options": [
    "36 kg/m³",
    "4 kg/m³",
    "0.25 kg/m³",
    "15 kg/m³"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Density = 12 ÷ 3 = 4 kg/m³."
  },
  {
   "question": "Relative density has:",
   "options": [
    "Unit kg/m³",
    "Unit g/cm³",
    "No unit",
    "Unit newton"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Relative density is a ratio of two densities, so it has no unit."
  },
  {
   "question": "According to Archimedes' principle, the buoyant force on a body equals:",
   "options": [
    "Weight of the body",
    "Volume of the body",
    "Density of the body",
    "Weight of the fluid displaced"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Upthrust equals the weight of fluid displaced by the immersed part."
  },
  {
   "question": "A body floats in a liquid when its average density is:",
   "options": [
    "Greater than the liquid",
    "Equal to zero",
    "Independent of the liquid",
    "Less than the liquid"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "A body floats if its average density is less than that of the liquid."
  },
  {
   "question": "Pascal's law is the working principle of:",
   "options": [
    "Electric motor",
    "Hydraulic lift",
    "Steam engine",
    "Barometer"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Hydraulic machines transmit pressure equally through a confined fluid."
  },
  {
   "question": "According to Bernoulli's principle, where fluid speed is higher, pressure is:",
   "options": [
    "Higher",
    "Zero",
    "Lower",
    "Unchanged"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Faster-moving fluid exerts lower pressure."
  },
  {
   "question": "Water drops are spherical mainly due to:",
   "options": [
    "Viscosity",
    "Gravity alone",
    "Surface tension",
    "Air pressure"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Surface tension minimises surface area, making drops spherical."
  },
  {
   "question": "Viscosity of a fluid is a measure of its:",
   "options": [
    "Density",
    "Temperature",
    "Compressibility",
    "Resistance to flow"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Viscosity is internal friction resisting flow."
  },
  {
   "question": "Capillary rise of water is greater in:",
   "options": [
    "A wider tube",
    "A tube of any width equally",
    "A narrower tube",
    "No tube at all"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The narrower the capillary tube, the higher the liquid rises."
  },
  {
   "question": "Heat transfer through a metal rod held in a flame occurs mainly by:",
   "options": [
    "Convection",
    "Radiation",
    "Conduction",
    "Evaporation"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "In solids heat travels by conduction from particle to particle."
  },
  {
   "question": "Heat transfer in liquids and gases mainly occurs by:",
   "options": [
    "Convection",
    "Conduction",
    "Radiation only",
    "Reflection"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Moving currents of fluid carry heat in convection."
  },
  {
   "question": "Heat from the Sun reaches Earth mainly by:",
   "options": [
    "Conduction",
    "Convection",
    "Sound waves",
    "Radiation"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Radiation needs no medium, so it crosses the vacuum of space."
  },
  {
   "question": "Water is used as a coolant because it has:",
   "options": [
    "Low specific heat capacity",
    "High density only",
    "High specific heat capacity",
    "Low boiling point"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Water absorbs much heat for a small temperature rise."
  },
  {
   "question": "During melting of ice, its temperature:",
   "options": [
    "Rises steadily",
    "Remains constant",
    "Falls steadily",
    "First rises then falls"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Heat supplied during melting is latent heat; temperature stays at 0°C."
  },
  {
   "question": "A bimetallic strip bends on heating because the two metals have:",
   "options": [
    "Different colours",
    "Different rates of thermal expansion",
    "Different masses",
    "Different melting points only"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Unequal expansion of the two strips causes bending."
  },
  {
   "question": "In reflection of light, the angle of incidence is:",
   "options": [
    "Twice the angle of reflection",
    "Half the angle of reflection",
    "Always 90 degrees",
    "Equal to the angle of reflection"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The laws of reflection state angle of incidence = angle of reflection."
  },
  {
   "question": "Refraction of light occurs because light changes its:",
   "options": [
    "Colour only",
    "Speed in a different medium",
    "Frequency in every medium",
    "Direction in vacuum"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Light bends when its speed changes on entering another medium."
  },
  {
   "question": "Total internal reflection is used in:",
   "options": [
    "Plane mirrors",
    "Optical fibres",
    "Magnifying glasses",
    "Prisms for dispersion only"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Optical fibres guide light by repeated total internal reflection."
  },
  {
   "question": "The SI unit of power of a lens is:",
   "options": [
    "Watt",
    "Metre",
    "Dioptre",
    "Candela"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Lens power is measured in dioptres (D)."
  },
  {
   "question": "A convex lens has focal length 20 cm. Its power is:",
   "options": [
    "-5 D",
    "+0.05 D",
    "+5 D",
    "+20 D"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "P = 1/f in metres = 1/0.20 = +5 dioptres."
  },
  {
   "question": "Magnification produced by a mirror is the ratio of:",
   "options": [
    "Object height to image height",
    "Image height to object height",
    "Focal length to radius",
    "Image distance to focal length"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Magnification m = height of image ÷ height of object."
  },
  {
   "question": "A sound wave of frequency 100 Hz has wavelength 3.4 m. Its speed is:",
   "options": [
    "29.4 m/s",
    "0.34 m/s",
    "1000 m/s",
    "340 m/s"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "v = fλ = 100 × 3.4 = 340 m/s."
  },
  {
   "question": "To hear a distinct echo, the reflecting surface should be at least about how far away?",
   "options": [
    "5 m",
    "50 m",
    "17 m",
    "170 m"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Sound must travel to the surface and back in about 0.1 s, needing roughly 17 m."
  },
  {
   "question": "When a sound source moves towards an observer, the observed pitch:",
   "options": [
    "Increases",
    "Decreases",
    "Stays the same",
    "Becomes zero"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "This is the Doppler effect: approaching source gives higher observed frequency."
  },
  {
   "question": "Ohm's law states that:",
   "options": [
    "V = I/R",
    "R = VI",
    "I = VR",
    "V = IR"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Voltage = current × resistance."
  },
  {
   "question": "Resistances connected in series:",
   "options": [
    "Combine as reciprocals",
    "Add up directly",
    "Cancel each other",
    "Become zero"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Total series resistance is the sum of individual resistances."
  },
  {
   "question": "Resistors of 6 Ω and 3 Ω in parallel have equivalent resistance:",
   "options": [
    "9 Ω",
    "4.5 Ω",
    "18 Ω",
    "2 Ω"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω."
  },
  {
   "question": "Electric power in a circuit is given by:",
   "options": [
    "P = VI",
    "P = V/I",
    "P = I/V",
    "P = V + I"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Power = voltage × current."
  },
  {
   "question": "What is the SI unit of electric charge?",
   "options": [
    "Ampere",
    "Volt",
    "Farad",
    "Coulomb"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Electric charge is measured in coulombs (C)."
  },
  {
   "question": "For a projectile launched from ground level, the range is maximum at an angle of:",
   "options": [
    "30 degrees",
    "60 degrees",
    "45 degrees",
    "90 degrees"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Range is maximum at 45° for a given launch speed, neglecting air resistance."
  },
  {
   "question": "The centripetal force on a mass m moving in a circle of radius r at speed v is:",
   "options": [
    "mv/r away from the centre",
    "mv²/r towards the centre",
    "mvr towards the centre",
    "mv²r away from the centre"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Centripetal force = mv²/r, directed towards the centre."
  },
  {
   "question": "What is the SI unit of angular velocity?",
   "options": [
    "Metre per second",
    "Revolution per minute only",
    "Radian per second",
    "Degree per second only"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Angular velocity is measured in rad/s in SI."
  },
  {
   "question": "Torque is calculated as:",
   "options": [
    "Force × perpendicular distance from axis",
    "Force ÷ distance",
    "Mass × velocity",
    "Work ÷ time"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Torque = force × perpendicular distance from the axis of rotation."
  },
  {
   "question": "Moment of inertia of a body measures its resistance to:",
   "options": [
    "Angular acceleration",
    "Linear velocity",
    "Weight",
    "Temperature change"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Moment of inertia is the rotational analogue of mass."
  },
  {
   "question": "In a collision with no external force, which quantity is always conserved?",
   "options": [
    "Total kinetic energy",
    "Total momentum",
    "Speed of each body",
    "Temperature"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Momentum is conserved in all collisions when external impulse is negligible."
  },
  {
   "question": "In a perfectly elastic collision, which is conserved along with momentum?",
   "options": [
    "Kinetic energy",
    "Potential energy only",
    "Heat energy",
    "Sound energy"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Both momentum and kinetic energy are conserved in an elastic collision."
  },
  {
   "question": "The escape velocity from Earth's surface is approximately:",
   "options": [
    "7.9 km/s",
    "11.2 km/s",
    "3 km/s",
    "42 km/s"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "A body needs about 11.2 km/s to escape Earth's gravity."
  },
  {
   "question": "A geostationary satellite completes one revolution in:",
   "options": [
    "12 hours",
    "1 hour",
    "24 hours",
    "365 days"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "It orbits in 24 hours, staying over the same point on the equator."
  },
  {
   "question": "Kepler's third law states that the square of a planet's orbital period is proportional to:",
   "options": [
    "Square of its mean distance",
    "Its mass",
    "Its diameter",
    "Cube of its mean distance from the Sun"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "T² ∝ a³ for planets orbiting the Sun."
  },
  {
   "question": "As we go to a greater altitude above Earth, the value of g:",
   "options": [
    "Increases",
    "Stays exactly constant",
    "Decreases",
    "Becomes zero immediately"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Gravity weakens with distance from Earth's centre."
  },
  {
   "question": "If the length of a simple pendulum is increased, its time period:",
   "options": [
    "Decreases",
    "Stays the same",
    "Becomes zero",
    "Increases"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "T = 2π√(l/g), so a longer pendulum swings more slowly."
  },
  {
   "question": "In simple harmonic motion, acceleration is:",
   "options": [
    "Proportional to displacement and opposite in direction",
    "Constant always",
    "Proportional to velocity",
    "Always zero at extremes"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "SHM acceleration a = -ω²x, directed towards the mean position."
  },
  {
   "question": "Resonance occurs when a body is forced to vibrate at its:",
   "options": [
    "Double frequency",
    "Natural frequency",
    "Zero frequency",
    "Random frequency"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Amplitude becomes maximum when driving frequency equals natural frequency."
  },
  {
   "question": "Beats are heard when two sound waves have:",
   "options": [
    "Exactly equal frequencies",
    "Very different amplitudes only",
    "Opposite phases always",
    "Slightly different frequencies"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Beat frequency equals the difference of the two frequencies."
  },
  {
   "question": "The intensity of sound from a point source follows which law with distance?",
   "options": [
    "Direct proportion",
    "Inverse cube law",
    "Inverse square law",
    "No change with distance"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Intensity falls as 1/r² from a point source."
  },
  {
   "question": "Refractive index of a medium is the ratio of:",
   "options": [
    "Speed of light in vacuum to speed in the medium",
    "Speed in medium to speed in vacuum",
    "Wavelength to frequency",
    "Angle of incidence to angle of refraction"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "n = c/v, always greater than 1 for material media."
  },
  {
   "question": "Total internal reflection can occur only when light travels:",
   "options": [
    "From rarer to denser medium",
    "Along the normal",
    "Through vacuum",
    "From denser to rarer medium beyond critical angle"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Light must go from denser to rarer medium at angle above the critical angle."
  },
  {
   "question": "In a prism, which colour of white light deviates the most?",
   "options": [
    "Red",
    "Yellow",
    "Violet",
    "Green"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Violet has the shortest wavelength and is bent the most."
  },
  {
   "question": "The blue colour of the sky is due to:",
   "options": [
    "Reflection from oceans",
    "Scattering of light by air molecules",
    "Refraction in clouds",
    "Absorption of blue light"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Air molecules scatter short blue wavelengths most (Rayleigh scattering)."
  },
  {
   "question": "An object beyond the centre of curvature of a concave mirror forms an image that is:",
   "options": [
    "Virtual and magnified",
    "Real, inverted and diminished",
    "Real and magnified",
    "Virtual and diminished"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Beyond C, the image forms between F and C, real, inverted and smaller."
  },
  {
   "question": "An object at twice the focal length of a convex lens forms an image:",
   "options": [
    "Magnified and virtual",
    "Same size, inverted, at twice the focal length",
    "Diminished at the focus",
    "No image at all"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "At 2F the image is real, inverted and same size at 2F on the other side."
  },
  {
   "question": "In Carnot efficiency calculations, temperatures must be expressed in:",
   "options": [
    "Kelvin",
    "Celsius",
    "Fahrenheit",
    "Any scale equally"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Thermodynamic temperature in kelvin is used in efficiency formulas."
  },
  {
   "question": "The first law of thermodynamics is a statement of conservation of:",
   "options": [
    "Momentum",
    "Charge",
    "Energy",
    "Mass only"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Heat supplied equals increase in internal energy plus work done."
  },
  {
   "question": "An adiabatic process is one in which:",
   "options": [
    "Temperature remains constant",
    "Pressure remains constant",
    "No heat is exchanged with surroundings",
    "Volume remains constant"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "In an adiabatic change Q = 0."
  },
  {
   "question": "An isothermal process is one in which:",
   "options": [
    "Heat exchange is zero",
    "Pressure remains constant",
    "Volume remains constant",
    "Temperature remains constant"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Isothermal means constant temperature."
  },
  {
   "question": "What is the SI unit of specific latent heat?",
   "options": [
    "Joule per kelvin",
    "Watt per metre",
    "Newton per kilogram",
    "Joule per kilogram"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Latent heat per unit mass is measured in J/kg."
  },
  {
   "question": "Young's modulus is the ratio of:",
   "options": [
    "Strain to stress",
    "Force to area only",
    "Stress to strain",
    "Extension to force"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Young's modulus = tensile stress ÷ tensile strain within elastic limit."
  },
  {
   "question": "Hooke's law states that within the elastic limit, extension is:",
   "options": [
    "Proportional to the applied force",
    "Inversely proportional to force",
    "Independent of force",
    "Proportional to square of force"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Extension ∝ force within the elastic limit."
  },
  {
   "question": "A falling body reaches terminal velocity when:",
   "options": [
    "Air drag equals its weight",
    "Gravity becomes zero",
    "Air drag becomes zero",
    "Its mass decreases"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "At terminal velocity net force is zero, so velocity becomes constant."
  },
  {
   "question": "What is the SI unit of electrical resistance?",
   "options": [
    "Ohm",
    "Volt",
    "Ampere",
    "Watt"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Resistance is measured in ohms (Ω)."
  },
  {
   "question": "A voltmeter is connected in a circuit in:",
   "options": [
    "Series",
    "Either series or parallel",
    "Neither series nor parallel",
    "Parallel"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "A voltmeter measures potential difference and is connected in parallel."
  },
  {
   "question": "An ammeter is connected in a circuit in:",
   "options": [
    "Parallel",
    "Across the battery only",
    "Across a resistor only",
    "Series"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "An ammeter measures current and is connected in series."
  },
  {
   "question": "The safety device that melts and breaks a circuit when current is too high is a:",
   "options": [
    "Switch",
    "Resistor",
    "Capacitor",
    "Fuse"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "A fuse wire melts when excess current flows, protecting the circuit."
  },
  {
   "question": "A battery converts which form of energy into electrical energy?",
   "options": [
    "Heat energy",
    "Chemical energy",
    "Light energy",
    "Sound energy"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Cells and batteries convert chemical energy into electrical energy."
  },
  {
   "question": "Which metal is the best conductor of electricity?",
   "options": [
    "Copper",
    "Silver",
    "Aluminium",
    "Iron"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Silver has the highest electrical conductivity of all metals."
  },
  {
   "question": "The direction of conventional current in a circuit is from:",
   "options": [
    "Negative terminal to positive terminal outside the cell",
    "Positive to negative inside the cell only",
    "Positive terminal to negative terminal outside the cell",
    "Either direction randomly"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Conventional current flows from positive to negative outside the cell."
  },
  {
   "question": "Which device is used to measure electric current?",
   "options": [
    "Voltmeter",
    "Ammeter",
    "Galvanometer scale only",
    "Ohmmeter only"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "An ammeter measures the current flowing in a circuit."
  },
  {
   "question": "Outside a bar magnet, magnetic field lines go from:",
   "options": [
    "North pole to south pole",
    "South pole to north pole",
    "Both poles outward",
    "Both poles inward"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Outside a magnet, field lines emerge from north and enter south."
  },
  {
   "question": "The core of an electromagnet is usually made of:",
   "options": [
    "Steel",
    "Copper",
    "Soft iron",
    "Aluminium"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Soft iron magnetises and demagnetises easily, ideal for electromagnets."
  },
  {
   "question": "A permanent magnet is usually made of:",
   "options": [
    "Soft iron",
    "Copper",
    "Steel",
    "Plastic"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Steel retains magnetism for long, so it is used for permanent magnets."
  },
  {
   "question": "A compass needle always points approximately towards:",
   "options": [
    "Geographic north",
    "Geographic south",
    "The equator",
    "The nearest magnet only"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "A compass needle aligns with Earth's magnetic field, pointing roughly north."
  },
  {
   "question": "Magnetic poles always exist:",
   "options": [
    "In pairs",
    "Singly",
    "In triples",
    "Only at the north"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "A magnet always has both north and south poles; isolated poles do not exist."
  },
  {
   "question": "A coil of wire wound in the form of a helix is called a:",
   "options": [
    "Resistor",
    "Capacitor",
    "Solenoid",
    "Transformer"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "A solenoid is a long coil of insulated wire wound on a cylinder."
  },
  {
   "question": "A concave lens is also called a:",
   "options": [
    "Converging lens",
    "Magnifying lens",
    "Diverging lens",
    "Cylindrical lens"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "A concave lens spreads parallel rays apart, so it is a diverging lens."
  },
  {
   "question": "Which mirror is used as a rear-view mirror in vehicles?",
   "options": [
    "Concave mirror",
    "Convex mirror",
    "Plane mirror",
    "Cylindrical mirror"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "A convex mirror gives a wider field of view, useful for rear-view mirrors."
  },
  {
   "question": "A virtual image is one that:",
   "options": [
    "Can be obtained on a screen",
    "Cannot be obtained on a screen",
    "Is always inverted",
    "Is always magnified"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Virtual images are formed where rays appear to meet and cannot be caught on a screen."
  },
  {
   "question": "In the human eye, the image is formed on the:",
   "options": [
    "Cornea",
    "Retina",
    "Iris",
    "Pupil"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The eye lens focuses light onto the retina, where the image forms."
  },
  {
   "question": "Short-sightedness (myopia) is corrected using a:",
   "options": [
    "Convex lens",
    "Concave lens",
    "Cylindrical lens",
    "Bifocal lens"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Myopia is corrected with a diverging concave lens."
  },
  {
   "question": "Long-sightedness (hypermetropia) is corrected using a:",
   "options": [
    "Concave lens",
    "Cylindrical lens",
    "Plane glass",
    "Convex lens"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Hypermetropia is corrected with a converging convex lens."
  },
  {
   "question": "The bending of light when it passes from one medium to another is called:",
   "options": [
    "Reflection",
    "Diffraction",
    "Refraction",
    "Polarisation"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Refraction is the bending of light due to change of speed in a new medium."
  },
  {
   "question": "Which lens is used in a magnifying glass?",
   "options": [
    "Concave lens",
    "Convex lens",
    "Cylindrical lens",
    "Plano-concave lens"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "A convex lens magnifies objects placed within its focal length."
  },
  {
   "question": "Sound of frequency above 20,000 Hz is called:",
   "options": [
    "Infrasonic",
    "Ultrasonic",
    "Audible",
    "Supersonic"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Frequencies above 20 kHz are ultrasonic, beyond human hearing."
  },
  {
   "question": "Sound of frequency below 20 Hz is called:",
   "options": [
    "Ultrasonic",
    "Audible",
    "Resonant",
    "Infrasonic"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Frequencies below 20 Hz are infrasonic."
  },
  {
   "question": "Light waves are which type of waves?",
   "options": [
    "Longitudinal waves",
    "Mechanical waves only",
    "Stationary waves",
    "Transverse waves"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Light is an electromagnetic transverse wave."
  },
  {
   "question": "Sound waves in air are which type of waves?",
   "options": [
    "Transverse waves",
    "Electromagnetic waves",
    "Longitudinal waves",
    "Surface waves"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Sound in air travels as compressions and rarefactions, a longitudinal wave."
  },
  {
   "question": "The distance between two consecutive crests of a wave is its:",
   "options": [
    "Amplitude",
    "Wavelength",
    "Frequency",
    "Period"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Wavelength is the distance between two successive crests (or troughs)."
  },
  {
   "question": "Absolute zero temperature is:",
   "options": [
    "-273.15°C",
    "0°C",
    "-100°C",
    "273.15°C"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Absolute zero is 0 K, equal to -273.15°C."
  },
  {
   "question": "The upward force exerted by a liquid on an immersed body is called:",
   "options": [
    "Friction",
    "Tension",
    "Upthrust",
    "Thrust of gravity"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Upthrust or buoyant force acts upward on a body in a fluid."
  },
  {
   "question": "A body rotating about a fixed axis has which type of motion?",
   "options": [
    "Rotational motion",
    "Translational motion only",
    "Oscillatory motion only",
    "Random motion"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Rotation about a fixed axis is rotational motion."
  },
  {
   "question": "A resistor of 10 Ω carries a current of 2 A. The potential difference across it is:",
   "options": [
    "5 V",
    "20 V",
    "12 V",
    "0.2 V"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "By Ohm's law V = IR = 2 × 10 = 20 V."
  },
  {
   "question": "Resistors of 4 Ω, 6 Ω and 10 Ω are connected in series. The total resistance is:",
   "options": [
    "20 Ω",
    "2 Ω",
    "10 Ω",
    "240 Ω"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Series resistances add: 4 + 6 + 10 = 20 Ω."
  },
  {
   "question": "An electric bulb rated 60 W is used for 5 hours. The energy consumed is:",
   "options": [
    "300 kWh",
    "12 kWh",
    "65 kWh",
    "0.3 kWh"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Energy = 60 W × 5 h = 300 Wh = 0.3 kWh."
  },
  {
   "question": "The heating effect of current is given by Joule's law as:",
   "options": [
    "H = IRt",
    "H = VIt²",
    "H = I²R/t",
    "H = I²Rt"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Heat produced H = I²Rt, where t is time."
  },
  {
   "question": "The resistance of a wire increases when its:",
   "options": [
    "Length increases",
    "Thickness increases",
    "Temperature of a metal decreases",
    "Cross-sectional area increases"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Resistance is directly proportional to length of the wire."
  },
  {
   "question": "Two cells of 1.5 V each connected in series give a total voltage of:",
   "options": [
    "3 V",
    "1.5 V",
    "0.75 V",
    "4.5 V"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Voltages of cells in series add up: 1.5 + 1.5 = 3 V."
  },
  {
   "question": "At a junction in a circuit, the sum of currents entering equals the sum leaving. This is:",
   "options": [
    "Ohm's law",
    "Faraday's law",
    "Kirchhoff's current law",
    "Lenz's law"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Kirchhoff's current law expresses conservation of charge at a junction."
  },
  {
   "question": "The SI unit of capacitance is:",
   "options": [
    "Farad",
    "Henry",
    "Tesla",
    "Weber"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Capacitance is measured in farads (F)."
  },
  {
   "question": "A charge of 10 C flows through a conductor in 5 seconds. The current is:",
   "options": [
    "50 A",
    "2 A",
    "0.5 A",
    "15 A"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Current I = Q/t = 10/5 = 2 A."
  },
  {
   "question": "Household electrical appliances are connected in parallel mainly so that:",
   "options": [
    "Current is same in all",
    "Each gets full voltage and works independently",
    "Voltage divides equally",
    "Resistance becomes zero"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Parallel connection gives each appliance full supply voltage and independent switching."
  },
  {
   "question": "An electric motor works on the principle of:",
   "options": [
    "Electromagnetic induction",
    "Heating effect of current",
    "Force on a current-carrying conductor in a magnetic field",
    "Chemical effect of current"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "A motor converts electrical energy to mechanical energy using magnetic force on a conductor."
  },
  {
   "question": "An electric generator works on the principle of:",
   "options": [
    "Heating effect of current",
    "Magnetic effect of current only",
    "Electromagnetic induction",
    "Electrolysis"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "A generator induces emf by rotating a coil in a magnetic field."
  },
  {
   "question": "A transformer works only with:",
   "options": [
    "Direct current",
    "Both AC and DC equally",
    "Static electricity",
    "Alternating current"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Transformers need changing magnetic flux, so they work only with AC."
  },
  {
   "question": "Fleming's left-hand rule gives the direction of:",
   "options": [
    "Induced current in a generator",
    "Force on a current-carrying conductor in a magnetic field",
    "Magnetic field around a wire",
    "Current in a solenoid"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Fleming's left-hand rule is used for motors to find force direction."
  },
  {
   "question": "The magnetic field inside a long solenoid can be increased by:",
   "options": [
    "Decreasing the number of turns",
    "Increasing the current",
    "Using a wooden core",
    "Increasing its length only"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Field of a solenoid increases with current and turns per unit length."
  },
  {
   "question": "Which device converts mechanical energy into electrical energy?",
   "options": [
    "Motor",
    "Transformer",
    "Battery",
    "Generator"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "A generator converts mechanical energy into electrical energy."
  },
  {
   "question": "The SI unit of magnetic field strength (flux density) is:",
   "options": [
    "Weber",
    "Tesla",
    "Henry",
    "Gauss only"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Magnetic flux density is measured in tesla (T)."
  },
  {
   "question": "An object is placed 10 cm in front of a concave mirror of focal length 15 cm. The image is:",
   "options": [
    "Real, inverted and diminished",
    "Real, inverted and same size",
    "Virtual, inverted and diminished",
    "Virtual, erect and magnified"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Object inside focal length of a concave mirror gives a virtual, erect, magnified image."
  },
  {
   "question": "A convex lens of focal length 25 cm has power:",
   "options": [
    "-4 D",
    "+4 D",
    "+0.04 D",
    "+25 D"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Power = 1/f in metres = 1/0.25 = +4 dioptres."
  },
  {
   "question": "Light travels at 2 × 10⁸ m/s in a medium. Its refractive index is:",
   "options": [
    "2.0",
    "0.67",
    "1.5",
    "3.0"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Refractive index = c/v = 3×10⁸ / 2×10⁸ = 1.5."
  },
  {
   "question": "Astigmatism of the eye is corrected using a:",
   "options": [
    "Cylindrical lens",
    "Concave lens",
    "Convex lens",
    "Bifocal lens"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Astigmatism is corrected with cylindrical lenses."
  },
  {
   "question": "The least distance of distinct vision for a normal eye is about:",
   "options": [
    "10 cm",
    "50 cm",
    "1 m",
    "25 cm"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Near point of a normal eye is about 25 cm."
  },
  {
   "question": "Which optical instrument is used to see distant stars and planets?",
   "options": [
    "Microscope",
    "Periscope",
    "Astronomical telescope",
    "Kaleidoscope"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Telescopes magnify distant celestial objects."
  },
  {
   "question": "A periscope works on the principle of:",
   "options": [
    "Refraction of light",
    "Dispersion of light",
    "Reflection of light",
    "Diffraction of light"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "A periscope uses mirrors at 45° to reflect light."
  },
  {
   "question": "The focal length of a plane mirror is:",
   "options": [
    "Zero",
    "Equal to its size",
    "25 cm",
    "Infinity"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "A plane mirror has infinite focal length (zero power)."
  },
  {
   "question": "Two lenses of powers +2 D and -1 D are placed in contact. Combined power is:",
   "options": [
    "+3 D",
    "+1 D",
    "-1 D",
    "-3 D"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Powers in contact add: +2 + (-1) = +1 D."
  },
  {
   "question": "A wave has frequency 50 Hz. Its time period is:",
   "options": [
    "50 s",
    "2 s",
    "0.5 s",
    "0.02 s"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Period T = 1/f = 1/50 = 0.02 s."
  },
  {
   "question": "The speed of a wave of frequency 200 Hz and wavelength 1.7 m is:",
   "options": [
    "118 m/s",
    "340 m/s",
    "201.7 m/s",
    "0.0085 m/s"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "v = fλ = 200 × 1.7 = 340 m/s."
  },
  {
   "question": "The loudness of sound is measured in:",
   "options": [
    "Hertz",
    "Watt",
    "Decibel",
    "Metre"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Sound level is measured in decibels (dB)."
  },
  {
   "question": "Ultrasound is used in medical imaging mainly because it:",
   "options": [
    "Is audible to patients",
    "Travels faster than light",
    "Reflects from internal organs and is safe",
    "Produces X-rays"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Ultrasound echoes form images of internal organs without radiation."
  },
  {
   "question": "In a stationary (standing) wave, points of zero displacement are called:",
   "options": [
    "Nodes",
    "Antinodes",
    "Crests",
    "Troughs"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Nodes are points that remain at rest in a standing wave."
  },
  {
   "question": "How much heat is needed to raise 1 kg of water by 10°C? (Specific heat of water = 4200 J/kg°C)",
   "options": [
    "42,000 J",
    "4,200 J",
    "420 J",
    "42 J"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Q = mcΔT = 1 × 4200 × 10 = 42,000 J."
  },
  {
   "question": "Boyle's law states that at constant temperature, pressure of a gas is:",
   "options": [
    "Inversely proportional to its volume",
    "Directly proportional to volume",
    "Independent of volume",
    "Proportional to temperature only"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Boyle's law: PV = constant at constant temperature."
  },
  {
   "question": "Charles's law relates volume of a gas at constant pressure to its:",
   "options": [
    "Density",
    "Mass",
    "Humidity",
    "Absolute temperature"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Volume is directly proportional to absolute temperature at constant pressure."
  },
  {
   "question": "Pressure at a depth in a liquid depends on:",
   "options": [
    "Depth, density and g",
    "Only the shape of vessel",
    "Only surface area",
    "Only atmospheric pressure"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Liquid pressure P = hρg depends on depth, density and gravity."
  },
  {
   "question": "Adding detergent to water mainly:",
   "options": [
    "Reduces surface tension",
    "Increases surface tension",
    "Increases viscosity greatly",
    "Makes water boil faster"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Detergents lower surface tension, helping water wet surfaces."
  },
  {
   "question": "As temperature rises, viscosity of a liquid generally:",
   "options": [
    "Increases",
    "Remains same",
    "Decreases",
    "Becomes zero suddenly"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Liquids flow more easily when heated, so viscosity decreases."
  },
  {
   "question": "Torque of 20 N applied at 0.5 m from the axis (perpendicular) is:",
   "options": [
    "40 N·m",
    "20.5 N·m",
    "10 N·m",
    "0.025 N·m"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Torque = force × distance = 20 × 0.5 = 10 N·m."
  },
  {
   "question": "Angular momentum of a rotating body is given by:",
   "options": [
    "L = I/ω",
    "L = Iω",
    "L = mω²",
    "L = Iω²"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Angular momentum L equals moment of inertia times angular velocity."
  },
  {
   "question": "A solid sphere and a hollow sphere of same mass and radius: which has larger moment of inertia about a diameter?",
   "options": [
    "Hollow sphere",
    "Solid sphere",
    "Both equal",
    "Depends only on material"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Mass farther from axis gives hollow sphere larger moment of inertia."
  },
  {
   "question": "Resistors 12 Ω and 6 Ω in parallel are connected to 12 V. Total current drawn is:",
   "options": [
    "1 A",
    "2 A",
    "3 A",
    "18 A"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Equivalent resistance = 4 Ω, so I = 12/4 = 3 A."
  },
  {
   "question": "A wire's resistance is 10 Ω. If it is stretched to double its length (volume constant), new resistance is:",
   "options": [
    "20 Ω",
    "10 Ω",
    "5 Ω",
    "40 Ω"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Length doubles and area halves, so resistance becomes four times."
  },
  {
   "question": "Two capacitors of 6 μF and 3 μF in series have equivalent capacitance:",
   "options": [
    "9 μF",
    "2 μF",
    "4.5 μF",
    "18 μF"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Series: 1/C = 1/6 + 1/3 = 1/2, so C = 2 μF."
  },
  {
   "question": "Drift velocity of electrons in a conductor increases when:",
   "options": [
    "Current increases for same wire",
    "Wire becomes thicker at same current",
    "Temperature of metal rises greatly",
    "Length increases at same voltage only"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Higher current means electrons drift faster on average."
  },
  {
   "question": "In a Wheatstone bridge, the galvanometer shows zero deflection when:",
   "options": [
    "Ratio of resistances in the two arms is equal",
    "All resistances are zero",
    "Battery is removed",
    "Current is maximum"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Balanced bridge condition is P/Q = R/S."
  },
  {
   "question": "The rms value of an AC voltage of peak value 220√2 V is:",
   "options": [
    "440 V",
    "110 V",
    "220 V",
    "311 V"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Vrms = Vpeak/√2 = 220 V."
  },
  {
   "question": "A bulb of resistance 100 Ω is connected to 200 V. Power consumed is:",
   "options": [
    "400 W",
    "200 W",
    "100 W",
    "2 W"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "P = V²/R = 200²/100 = 400 W."
  },
  {
   "question": "Kirchhoff's voltage law is based on conservation of:",
   "options": [
    "Charge",
    "Momentum",
    "Mass",
    "Energy"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Sum of voltages around a loop is zero by energy conservation."
  },
  {
   "question": "Magnetic field at distance r from a long straight wire carrying current I is proportional to:",
   "options": [
    "I × r",
    "I/r²",
    "r/I",
    "I/r"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "B = μ₀I/(2πr), so B is proportional to I/r."
  },
  {
   "question": "Force on a conductor of length L carrying current I perpendicular to magnetic field B is:",
   "options": [
    "F = BI/L",
    "F = B/I L",
    "F = IL/B",
    "F = BIL"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Force on a current-carrying conductor is F = BIL sinθ."
  },
  {
   "question": "A step-up transformer increases voltage by having:",
   "options": [
    "Fewer turns in secondary",
    "Thicker primary wire only",
    "More turns in secondary than primary",
    "An iron core only"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Voltage ratio equals turns ratio; step-up needs more secondary turns."
  },
  {
   "question": "Lenz's law states that induced current opposes:",
   "options": [
    "The magnetic field always",
    "The change producing it",
    "The motion of electrons",
    "Resistance of the coil"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Induced current direction opposes the change in magnetic flux."
  },
  {
   "question": "In an AC circuit with only an inductor, current:",
   "options": [
    "Leads voltage by 90°",
    "Is in phase with voltage",
    "Lags behind voltage by 90°",
    "Is zero"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "In a pure inductor, current lags voltage by a quarter cycle."
  },
  {
   "question": "A galvanometer is converted into an ammeter by connecting:",
   "options": [
    "A high resistance in series",
    "A low resistance in parallel",
    "A low resistance in series",
    "A high resistance in parallel"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "A shunt (low resistance) in parallel makes an ammeter."
  },
  {
   "question": "Apparent depth of a pool appears less than real depth due to:",
   "options": [
    "Reflection of light",
    "Dispersion",
    "Refraction of light",
    "Total internal reflection"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Light bends away from normal leaving water, making bottom appear raised."
  },
  {
   "question": "A mirage on a hot road is caused by:",
   "options": [
    "Scattering",
    "Diffraction",
    "Total internal reflection",
    "Polarisation"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Hot air layers cause total internal reflection, forming a mirage."
  },
  {
   "question": "Young's double-slit experiment demonstrates which property of light?",
   "options": [
    "Polarisation only",
    "Photoelectric effect",
    "Refraction only",
    "Interference"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Double-slit fringes prove wave interference of light."
  },
  {
   "question": "Bending of light around edges of an obstacle is called:",
   "options": [
    "Refraction",
    "Reflection",
    "Dispersion",
    "Diffraction"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Diffraction is spreading of waves around obstacles or apertures."
  },
  {
   "question": "Polarised light is light in which vibrations are:",
   "options": [
    "In all directions equally",
    "Only along propagation",
    "Absent",
    "Confined to one plane"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Polarisation restricts vibrations to a single plane."
  },
  {
   "question": "Chromatic aberration in a lens occurs because:",
   "options": [
    "Different colours focus at different points",
    "Lens is too thick only",
    "Light travels too fast",
    "Image is virtual"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Refractive index varies with colour, causing chromatic aberration."
  },
  {
   "question": "Critical angle for a medium of refractive index 2 (with air) satisfies sin C equal to:",
   "options": [
    "2",
    "1/2",
    "1/4",
    "√2"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "sin C = 1/μ = 1/2, so C = 30°."
  },
  {
   "question": "A Carnot engine works between 400 K and 300 K. Its efficiency is:",
   "options": [
    "75%",
    "33%",
    "100%",
    "25%"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Efficiency = 1 - 300/400 = 0.25 = 25%."
  },
  {
   "question": "Stefan-Boltzmann law states radiated power is proportional to:",
   "options": [
    "Fourth power of absolute temperature",
    "Square of temperature",
    "Temperature only",
    "Inverse of temperature"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Radiated power ∝ T⁴ for a black body."
  },
  {
   "question": "Wien's displacement law relates peak wavelength of radiation to:",
   "options": [
    "Inverse of absolute temperature",
    "Square of temperature",
    "Frequency only",
    "Surface area"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "λmax × T = constant, so peak wavelength falls as temperature rises."
  },
  {
   "question": "Torricelli's theorem gives speed of efflux of liquid from a hole at depth h as:",
   "options": [
    "√(gh)",
    "2gh",
    "√(2gh)",
    "gh/2"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Efflux speed v = √(2gh), like free fall from height h."
  },
  {
   "question": "Bernoulli's equation is based on conservation of:",
   "options": [
    "Momentum only",
    "Mass only",
    "Charge",
    "Energy"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Bernoulli's principle follows from energy conservation in fluid flow."
  },
  {
   "question": "Moment of inertia of a solid disc about its central axis is:",
   "options": [
    "MR²",
    "(1/2)MR²",
    "(2/5)MR²",
    "(1/12)MR²"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "For a solid disc, I = ½MR² about an axis through centre."
  },
  {
   "question": "Parallel axis theorem states moment of inertia about any axis equals:",
   "options": [
    "Icm + Md²",
    "Icm - Md²",
    "Icm × Md²",
    "Md² only"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "I = Icm + Md², where d is distance between axes."
  },
  {
   "question": "A source of sound moves towards a stationary observer. Observed frequency will be:",
   "options": [
    "Higher than actual",
    "Lower than actual",
    "Same as actual",
    "Zero"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Doppler effect raises observed frequency when source approaches."
  },
  {
   "question": "In simple harmonic motion, total mechanical energy is:",
   "options": [
    "Maximum at mean position only",
    "Zero at extremes",
    "Proportional to displacement",
    "Constant (without damping)"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Kinetic plus potential energy stays constant in undamped SHM."
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Magnetic flux is measured in weber, equal to tesla metre squared.",
   "options": [
    "Weber",
    "Tesla",
    "Henry",
    "Gauss"
   ],
   "question": "What is the SI unit of magnetic flux?"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Planck's constant has dimensions of energy multiplied by time, giving [ML^2T^-1].",
   "options": [
    "[MLT^-1]",
    "[ML^2T^-1]",
    "[ML^2T^-2]",
    "[ML^-1T^-1]"
   ],
   "question": "What is the dimensional formula of Planck's constant?"
  },
  {
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Emission of electrons by photons shows light behaves as particles called photons.",
   "options": [
    "Refraction",
    "Interference",
    "Particle nature",
    "Diffraction"
   ],
   "question": "The photoelectric effect primarily demonstrates which nature of light?"
  },
  {
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Inductance is measured in henry.",
   "options": [
    "Volt",
    "Ohm",
    "Farad",
    "Henry"
   ],
   "question": "What is the SI unit of inductance?"
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "An electron gaining energy through one volt gains 1.602 x 10^-19 joule.",
   "options": [
    "1.602 x 10^-19 joule",
    "1.602 x 10^-12 joule",
    "9.1 x 10^-31 joule",
    "1.6 x 10^19 joule"
   ],
   "question": "One electron volt is equal to approximately:"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Refractive index is a ratio of two speeds, so it has no dimension.",
   "options": [
    "Momentum",
    "Refractive index",
    "Power",
    "Torque"
   ],
   "question": "Which of the following is a dimensionless quantity?"
  },
  {
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Sound travels fastest in stiff solids such as steel and cannot travel in vacuum.",
   "options": [
    "Vacuum",
    "Air",
    "Steel",
    "Water"
   ],
   "question": "In which medium is the speed of sound generally greatest?"
  },
  {
   "correct": 3,
   "difficulty": "easy",
   "explanation": "A plane mirror does not converge or diverge parallel rays, so its focal length is infinite.",
   "options": [
    "Zero",
    "25 cm",
    "-25 cm",
    "Infinity"
   ],
   "question": "What is the focal length of a plane mirror?"
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Parallel paths increase total conductance, making equivalent resistance smaller than each branch.",
   "options": [
    "Less than the smallest resistance",
    "Equal to the sum",
    "Greater than the largest resistance",
    "Always zero"
   ],
   "question": "When resistors are connected in parallel, the equivalent resistance is:"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Electric field is force per unit charge, measured in newton per coulomb.",
   "options": [
    "Joule per coulomb",
    "Newton per coulomb",
    "Weber",
    "Tesla"
   ],
   "question": "What is the SI unit of electric field strength?"
  },
  {
   "correct": 2,
   "difficulty": "easy",
   "explanation": "An alpha particle contains two protons and two neutrons, like a helium nucleus.",
   "options": [
    "An electron",
    "A proton",
    "A helium nucleus",
    "A neutron"
   ],
   "question": "An alpha particle is identical to:"
  },
  {
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Gamma rays have the shortest wavelength and highest frequency in the spectrum.",
   "options": [
    "Infrared rays",
    "Visible light",
    "Ultraviolet rays",
    "Gamma rays"
   ],
   "question": "Which electromagnetic radiation has the highest frequency?"
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Focal length in metres is 1 divided by power, so 1/2 metre equals 50 cm.",
   "options": [
    "50 cm",
    "20 cm",
    "200 cm",
    "5 cm"
   ],
   "question": "A lens has power +2 dioptres. Its focal length is:"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Pressure is force per area, giving [ML^-1T^-2].",
   "options": [
    "[MLT^-2]",
    "[ML^-1T^-2]",
    "[ML^2T^-2]",
    "[ML^-1T^-1]"
   ],
   "question": "What is the dimensional formula of pressure?"
  },
  {
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Gravitational force follows an inverse-square law with separation.",
   "options": [
    "Directly proportional to distance",
    "Proportional to cube of distance",
    "Inversely proportional to square of distance",
    "Independent of distance"
   ],
   "question": "According to Newton's law of gravitation, gravitational force varies with distance as:"
  },
  {
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Luminous intensity is measured in candela, an SI base unit.",
   "options": [
    "Lumen",
    "Lux",
    "Watt",
    "Candela"
   ],
   "question": "What is the SI unit of luminous intensity?"
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Roentgen discovered X-rays while experimenting with cathode-ray tubes.",
   "options": [
    "Wilhelm Roentgen",
    "Marie Curie",
    "Niels Bohr",
    "Ernest Rutherford"
   ],
   "question": "X-rays were discovered by:"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Work has magnitude only, unlike velocity, acceleration and force.",
   "options": [
    "Velocity",
    "Work",
    "Acceleration",
    "Force"
   ],
   "question": "Which of the following is a scalar quantity?"
  },
  {
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Time period equals 1 divided by frequency, so 1/50 equals 0.02 second.",
   "options": [
    "0.2 second",
    "0.5 second",
    "0.02 second",
    "2 seconds"
   ],
   "question": "An alternating current has frequency 50 Hz. Its time period is:"
  },
  {
   "correct": 3,
   "difficulty": "easy",
   "explanation": "A convex lens converges light to correct hypermetropia or long sight.",
   "options": [
    "Myopia",
    "Colour blindness",
    "Night blindness",
    "Hypermetropia"
   ],
   "question": "A convex lens is commonly used to correct:"
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The elementary charge is about 1.6 x 10^-19 coulomb.",
   "options": [
    "1.6 x 10^-19 coulomb",
    "1.6 x 10^-12 coulomb",
    "9.1 x 10^-31 coulomb",
    "1.6 x 10^19 coulomb"
   ],
   "question": "The magnitude of charge on an electron is approximately:"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Capacitance, charge per volt, is measured in farad.",
   "options": [
    "Henry",
    "Farad",
    "Ohm",
    "Siemens"
   ],
   "question": "What is the SI unit of capacitance?"
  },
  {
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Bismuth is weakly repelled by a magnet and is diamagnetic.",
   "options": [
    "Iron",
    "Nickel",
    "Bismuth",
    "Cobalt"
   ],
   "question": "Which material is diamagnetic?"
  },
  {
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Escape velocity from Earth is about 11.2 kilometres per second.",
   "options": [
    "7.9 km/s",
    "9.8 km/s",
    "8.5 km/s",
    "11.2 km/s"
   ],
   "question": "The escape velocity from Earth's surface is approximately:"
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Sound level on a logarithmic scale is expressed in decibels.",
   "options": [
    "Decibel",
    "Hertz",
    "Joule",
    "Metre per second"
   ],
   "question": "Sound level is commonly measured in:"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Ohm's law states voltage equals current multiplied by resistance.",
   "options": [
    "Kirchhoff's law",
    "Ohm's law",
    "Faraday's law",
    "Coulomb's law"
   ],
   "question": "The relation V = IR is given by:"
  },
  {
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The sample halves twice, leaving one half of one half, or one quarter.",
   "options": [
    "1/2",
    "1/3",
    "1/4",
    "1/8"
   ],
   "question": "After two half-lives, the fraction of a radioactive sample remaining is:"
  },
  {
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Beyond the critical angle, light in a denser medium reflects completely at the boundary.",
   "options": [
    "From rarer to denser medium at any angle",
    "From denser to rarer medium at a small angle",
    "From vacuum into glass",
    "From denser to rarer medium beyond the critical angle"
   ],
   "question": "Total internal reflection occurs when light travels:"
  },
  {
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Torque is force multiplied by perpendicular distance, measured in newton metre.",
   "options": [
    "Newton metre",
    "Joule per second",
    "Newton per metre",
    "Kilogram metre"
   ],
   "question": "What is the SI unit of torque?"
  },
  {
   "correct": 1,
   "difficulty": "easy",
   "explanation": "De Broglie wavelength equals Planck's constant divided by momentum.",
   "options": [
    "Mass alone",
    "Momentum",
    "Charge",
    "Time of travel"
   ],
   "question": "De Broglie wavelength is inversely proportional to a particle's:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Maximum kinetic energy equals photon energy minus work function, 5 minus 2 equals 3 eV.",
   "options": [
    "1 eV",
    "2 eV",
    "3 eV",
    "7 eV"
   ],
   "question": "A metal has work function 2 eV. A photon of energy 5 eV ejects an electron with maximum kinetic energy:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Reciprocals add: 1/6 plus 1/3 equals 1/2, so equivalent resistance is 2 ohm.",
   "options": [
    "9 ohm",
    "4.5 ohm",
    "3 ohm",
    "2 ohm"
   ],
   "question": "Resistors of 6 ohm and 3 ohm in parallel have equivalent resistance:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Surface tension is force per length, giving [MT^-2].",
   "options": [
    "[MT^-2]",
    "[MLT^-2]",
    "[MT^-1]",
    "[ML^-1T^-2]"
   ],
   "question": "What is the dimensional formula of surface tension?"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Range depends on sin 2 theta, maximum when 2 theta equals 90 degrees.",
   "options": [
    "30 degrees",
    "45 degrees",
    "60 degrees",
    "90 degrees"
   ],
   "question": "For a projectile on level ground, maximum range is obtained at launch angle:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Capacitance is proportional to area divided by separation, so it increases by 2 divided by 1/2, or four times.",
   "options": [
    "Half",
    "Double",
    "Four times",
    "Unchanged"
   ],
   "question": "If plate area of a parallel-plate capacitor is doubled and plate separation is halved, capacitance becomes:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Changing flux from the primary coil induces voltage in the secondary coil by mutual induction.",
   "options": [
    "Self-induction only",
    "Electrostatic induction",
    "Chemical action",
    "Mutual induction"
   ],
   "question": "A transformer works on the principle of:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Bohr orbit radius increases as the square of principal quantum number n.",
   "options": [
    "n^2",
    "n",
    "1/n",
    "1/n^2"
   ],
   "question": "In Bohr's model, the radius of an electron orbit is proportional to:"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The refractive-index contrast with water is smaller than with air, so the lens bends light less and focal length increases.",
   "options": [
    "Decreases",
    "Increases",
    "Remains exactly same",
    "Becomes zero"
   ],
   "question": "When a convex glass lens is immersed in water, its focal length generally:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "1000 watts for 3600 seconds equals 3.6 million joules, or 3.6 megajoule.",
   "options": [
    "3.6 kilojoule",
    "360 kilojoule",
    "3.6 megajoule",
    "36 megajoule"
   ],
   "question": "One kilowatt-hour is equal to:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Magnetic force varies as sin theta and is maximum at 90 degrees.",
   "options": [
    "Parallel to magnetic field",
    "Antiparallel to magnetic field",
    "At 45 degrees to magnetic field",
    "Perpendicular to magnetic field"
   ],
   "question": "Magnetic force on a moving charge is maximum when its velocity is:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Young's modulus is stress divided by strain, so its unit is pascal like pressure.",
   "options": [
    "Pressure",
    "Energy",
    "Force",
    "Power"
   ],
   "question": "Young's modulus has the same unit as:"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Setting exponential decay to one half gives half-life equals ln 2 divided by lambda.",
   "options": [
    "1/lambda",
    "ln 2 / lambda",
    "lambda / ln 2",
    "2 ln 2 / lambda"
   ],
   "question": "If decay constant is lambda, half-life of a radioactive substance is:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Focal length is 1 divided by -4 metre, equal to -25 cm.",
   "options": [
    "-4 cm",
    "25 cm",
    "-25 cm",
    "40 cm"
   ],
   "question": "A lens of power -4 dioptres has focal length:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Centripetal acceleration equals velocity squared divided by radius.",
   "options": [
    "v r",
    "v/r",
    "r/v^2",
    "v^2/r"
   ],
   "question": "Centripetal acceleration of a body moving in a circle is:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Pentavalent dopants provide extra electrons, forming n-type semiconductor.",
   "options": [
    "n-type",
    "p-type",
    "Intrinsic",
    "An insulator"
   ],
   "question": "A semiconductor doped with a pentavalent impurity becomes:"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Magnetic field strength H is measured in ampere per metre.",
   "options": [
    "Tesla",
    "Ampere per metre",
    "Weber",
    "Henry"
   ],
   "question": "What is the SI unit of magnetic field strength H?"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Critical angle is arcsin(1/1.5), approximately 42 degrees.",
   "options": [
    "30 degrees",
    "35 degrees",
    "42 degrees",
    "60 degrees"
   ],
   "question": "Glass of refractive index 1.5 has critical angle approximately:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Threshold frequency is work function divided by Planck's constant.",
   "options": [
    "Intensity of light",
    "Distance of source",
    "Exposure time",
    "Work function of the material"
   ],
   "question": "Threshold frequency in photoelectric effect depends mainly on:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Angular momentum is momentum multiplied by distance, giving [ML^2T^-1].",
   "options": [
    "[ML^2T^-1]",
    "[MLT^-1]",
    "[ML^2T^-2]",
    "[ML^-1T^-1]"
   ],
   "question": "What is the dimensional formula of angular momentum?"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Inductive and capacitive reactances cancel at resonance, leaving impedance equal to R.",
   "options": [
    "Maximum",
    "Equal to resistance R",
    "Zero",
    "Infinite"
   ],
   "question": "At resonance in a series LCR circuit, impedance is:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Beats occur at a rate equal to the difference between the two frequencies.",
   "options": [
    "Sum of frequencies",
    "Product of frequencies",
    "Difference of frequencies",
    "Average of frequencies"
   ],
   "question": "Beat frequency produced by two sound waves equals:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Neutrons released in fission trigger further fission events.",
   "options": [
    "Proton",
    "Electron",
    "Alpha particle",
    "Neutron"
   ],
   "question": "In a nuclear fission chain reaction, the particle that sustains the chain is mainly:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Light reflects repeatedly inside the fibre core by total internal reflection.",
   "options": [
    "Total internal reflection",
    "Diffraction",
    "Polarisation",
    "Dispersion"
   ],
   "question": "Optical fibres transmit light mainly by:"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Electric field is the negative spatial gradient of electric potential.",
   "options": [
    "Charge",
    "Electric field",
    "Capacitance",
    "Resistance"
   ],
   "question": "The negative gradient of electric potential gives:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "For a uniform solid sphere, moment of inertia about a diameter is two-fifths MR squared.",
   "options": [
    "(1/2)MR^2",
    "(2/3)MR^2",
    "(2/5)MR^2",
    "(1/12)MR^2"
   ],
   "question": "Moment of inertia of a solid sphere about a diameter is:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Waves are compressed ahead of a source moving towards the observer, raising frequency.",
   "options": [
    "Away from observer",
    "At rest",
    "Perpendicular at closest approach only",
    "Towards the observer"
   ],
   "question": "Apparent frequency in Doppler effect increases when the source moves:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Thermal conductivity is measured in watt per metre kelvin.",
   "options": [
    "Watt per metre kelvin",
    "Joule per kilogram kelvin",
    "Watt per square metre",
    "Calorie per gram"
   ],
   "question": "What is the SI unit of thermal conductivity?"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "An AND gate output is high only when all inputs are high.",
   "options": [
    "OR gate",
    "AND gate",
    "NOR gate",
    "XOR gate"
   ],
   "question": "Which logic gate gives output 1 only when both inputs are 1?"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Iron-56 lies near the peak of the binding-energy-per-nucleon curve.",
   "options": [
    "Helium-4",
    "Uranium-235",
    "Iron-56",
    "Hydrogen-1"
   ],
   "question": "Binding energy per nucleon is maximum near:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Period is proportional to square root of length, so doubling period needs four times length.",
   "options": [
    "Double",
    "Square root of two times",
    "Eight times",
    "Four times"
   ],
   "question": "If period of a simple pendulum is to be doubled, its length must become:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Total current entering a junction equals total current leaving, conserving charge.",
   "options": [
    "Charge",
    "Energy",
    "Momentum",
    "Mass"
   ],
   "question": "Kirchhoff's current law is based on conservation of:"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "At Brewster's angle the reflected and refracted rays are perpendicular.",
   "options": [
    "Parallel",
    "Perpendicular",
    "In same direction",
    "At 45 degrees"
   ],
   "question": "At Brewster's angle, reflected and refracted rays are:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Scattering of X-rays by electrons shows photons carry momentum.",
   "options": [
    "Electric charge",
    "Rest mass",
    "Momentum",
    "Magnetic poles"
   ],
   "question": "Compton effect demonstrates that photons possess:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Resistivity is a material property and changes with temperature, unlike resistance.",
   "options": [
    "Length only",
    "Cross-sectional area only",
    "Length and area only",
    "Material and temperature"
   ],
   "question": "Electrical resistivity of a conductor depends on:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "A geostationary satellite orbits once in the same time Earth rotates, about 24 hours.",
   "options": [
    "24 hours",
    "12 hours",
    "6 hours",
    "48 hours"
   ],
   "question": "The orbital period of a geostationary satellite is:"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Black-body radiated power varies as the fourth power of absolute temperature.",
   "options": [
    "T^2",
    "T^4",
    "T",
    "1/T"
   ],
   "question": "According to Stefan-Boltzmann law, radiated power is proportional to:"
  },
  {
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Cyclotron frequency depends on charge, mass and field, but not radius or speed non-relativistically.",
   "options": [
    "Charge",
    "Mass",
    "Speed, in non-relativistic motion",
    "Magnetic field"
   ],
   "question": "In a cyclotron, revolution frequency of a charged particle is independent of its:"
  },
  {
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Reciprocals add: 1/4 plus 1/6 equals 5/12, so capacitance is 2.4 microfarad.",
   "options": [
    "10 microfarad",
    "5 microfarad",
    "4 microfarad",
    "2.4 microfarad"
   ],
   "question": "Capacitors of 4 microfarad and 6 microfarad in series give equivalent capacitance:"
  },
  {
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Reynolds number compares inertial forces with viscous forces in fluid flow.",
   "options": [
    "Inertial force to viscous force",
    "Viscous force to gravitational force",
    "Pressure force to surface tension",
    "Elastic force to inertial force"
   ],
   "question": "Reynolds number is the ratio of:"
  },
  {
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Higher accelerating voltage gives electrons more energy and shorter minimum X-ray wavelength.",
   "options": [
    "Filament current",
    "Accelerating voltage",
    "Target temperature",
    "Exposure time"
   ],
   "question": "Minimum wavelength of X-rays from a tube depends mainly on:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Wavelength in nanometres is about 1.227 divided by square root of voltage, giving 0.123 nm at 100 volts.",
   "options": [
    "1.23 nm",
    "0.0123 nm",
    "0.123 nm",
    "12.3 nm"
   ],
   "question": "An electron accelerated through 100 volts has de Broglie wavelength approximately:"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "From Coulomb's law, permittivity has dimensions [M^-1L^-3T^4A^2].",
   "options": [
    "[ML^3T^-4A^-2]",
    "[M^-1L^-3T^2A^2]",
    "[ML^-3T^4A^2]",
    "[M^-1L^-3T^4A^2]"
   ],
   "question": "What is the dimensional formula of permittivity of free space?"
  },
  {
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Photon energy in eV is about 1240 divided by wavelength in nm, so 1240/400 equals 3.1 eV.",
   "options": [
    "3.1 eV",
    "1.55 eV",
    "6.2 eV",
    "0.31 eV"
   ],
   "question": "A photon of wavelength 400 nm has energy approximately:"
  },
  {
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Current in an RL circuit changes with time constant inductance divided by resistance.",
   "options": [
    "R/L",
    "L/R",
    "LR",
    "Square root of LR"
   ],
   "question": "Time constant of an RL circuit is:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "A near-Earth circular orbit requires about 7.9 kilometres per second.",
   "options": [
    "11.2 km/s",
    "9.8 km/s",
    "7.9 km/s",
    "3.0 km/s"
   ],
   "question": "Orbital velocity of a satellite in low Earth orbit is approximately:"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Position and momentum cannot both be known with arbitrary precision simultaneously.",
   "options": [
    "Mass and charge",
    "Speed and temperature",
    "Length and width",
    "Position and momentum"
   ],
   "question": "Heisenberg uncertainty principle places a fundamental limit on simultaneous measurement of:"
  },
  {
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Efficiency equals 1 minus 300/400, which is 25 percent.",
   "options": [
    "25 percent",
    "75 percent",
    "33 percent",
    "100 percent"
   ],
   "question": "A Carnot engine works between 400 K and 300 K. Its efficiency is:"
  },
  {
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "With equal electrons and holes, the Fermi level lies near the middle of the forbidden gap.",
   "options": [
    "At top of valence band",
    "Near middle of band gap",
    "At bottom of conduction band",
    "Outside the crystal"
   ],
   "question": "In an intrinsic semiconductor, the Fermi level lies:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Magnetic moment is current multiplied by area, measured in ampere metre squared.",
   "options": [
    "Ampere per metre",
    "Tesla metre",
    "Ampere metre squared",
    "Weber per metre"
   ],
   "question": "What is the SI unit of magnetic dipole moment?"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Stopping potential depends on maximum electron energy, set by frequency and work function, not intensity.",
   "options": [
    "Frequency of light",
    "Work function",
    "Material of cathode",
    "Intensity of light"
   ],
   "question": "Stopping potential in photoelectric effect is independent of:"
  },
  {
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Fringe width equals wavelength times screen distance divided by slit separation.",
   "options": [
    "Slit separation",
    "Wavelength",
    "Screen distance",
    "Refractive index of air"
   ],
   "question": "In Young's double-slit experiment, fringe width is inversely proportional to:"
  },
  {
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Nuclear volume is proportional to A, so radius varies as A to the one-third power.",
   "options": [
    "1",
    "1/3",
    "2/3",
    "-1"
   ],
   "question": "Nuclear radius is proportional to mass number A raised to power:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Capacitive reactance equals 1 divided by 2 pi f C, so it falls as frequency rises.",
   "options": [
    "Increases linearly",
    "Remains unchanged",
    "Decreases",
    "Becomes infinite"
   ],
   "question": "Capacitive reactance with increasing frequency:"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Gravitational potential energy is defined as zero at infinite separation.",
   "options": [
    "Earth's surface",
    "Centre of Earth",
    "Highest point of motion",
    "Infinity"
   ],
   "question": "Gravitational potential energy is conventionally taken as zero at:"
  },
  {
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "LASER uses stimulated emission to amplify light.",
   "options": [
    "Light Amplification by Stimulated Emission of Radiation",
    "Light Absorption by Spontaneous Emission of Radiation",
    "Light Amplification by Spontaneous Emission of Rays",
    "Light And Sound Emission of Radiation"
   ],
   "question": "LASER stands for:"
  },
  {
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Diffusion leaves immobile ions and very few mobile carriers in the depletion region.",
   "options": [
    "Has many free electrons",
    "Lacks mobile charge carriers",
    "Is highly conducting metal",
    "Contains only protons"
   ],
   "question": "The depletion region of a p-n junction:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "For SHM, angular frequency equals square root of spring constant divided by mass.",
   "options": [
    "Square root of m/k",
    "k/m",
    "Square root of k/m",
    "m/k"
   ],
   "question": "Angular frequency of a mass-spring oscillator is:"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Only transverse waves can be polarised in a plane perpendicular to propagation.",
   "options": [
    "Longitudinal",
    "Particle only",
    "Sound-like",
    "Transverse"
   ],
   "question": "Polarisation of light proves that light waves are:"
  },
  {
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Planck's constant is energy multiplied by time, measured in joule second.",
   "options": [
    "Joule second",
    "Joule per second",
    "Kilogram metre per second",
    "Newton metre"
   ],
   "question": "What is the unit of Planck's constant?"
  },
  {
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "An alpha particle removes four nucleons and two protons from the nucleus.",
   "options": [
    "2 and 4",
    "4 and 2",
    "1 and 1",
    "0 and 1"
   ],
   "question": "In alpha decay, mass number and atomic number decrease respectively by:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Peak voltage equals RMS voltage multiplied by square root of two, about 311 volts.",
   "options": [
    "220 volt",
    "155 volt",
    "311 volt",
    "440 volt"
   ],
   "question": "Peak voltage corresponding to 220 volt RMS AC supply is approximately:"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Fermions have half-integer spin and obey Pauli exclusion principle.",
   "options": [
    "Integer",
    "Zero only",
    "One only",
    "Half-integer"
   ],
   "question": "Particles obeying Fermi-Dirac statistics have spin:"
  },
  {
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Viscosity relates shear stress to velocity gradient, giving [ML^-1T^-1].",
   "options": [
    "[ML^-1T^-1]",
    "[MLT^-1]",
    "[ML^-1T^-2]",
    "[MT^-1]"
   ],
   "question": "What is the dimensional formula of coefficient of viscosity?"
  },
  {
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "The circuit behaves as purely resistive at resonance, so voltage and current are in phase.",
   "options": [
    "90 degrees",
    "0 degrees",
    "45 degrees",
    "180 degrees"
   ],
   "question": "At series LCR resonance, phase difference between voltage and current is:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Hydrogen ground state energy is -13.6 electron volts.",
   "options": [
    "-3.4 eV",
    "-1.51 eV",
    "-13.6 eV",
    "-27.2 eV"
   ],
   "question": "Ground-state energy of hydrogen atom in Bohr model is:"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Laminations break large conducting paths and reduce eddy-current losses.",
   "options": [
    "Solid iron core",
    "Thicker core",
    "Core of higher conductivity",
    "Laminated core"
   ],
   "question": "Eddy currents in a transformer core are reduced by using:"
  },
  {
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "In an adiabatic change, no heat enters or leaves the system.",
   "options": [
    "No heat exchange with surroundings",
    "Constant temperature",
    "Constant pressure",
    "Constant volume"
   ],
   "question": "An adiabatic process is one in which there is:"
  },
  {
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Hall voltage across a conductor depends on the applied magnetic field.",
   "options": [
    "Temperature",
    "Magnetic field",
    "Pressure",
    "Humidity"
   ],
   "question": "Hall effect is commonly used to measure:"
  },
  {
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Wavelength is inversely proportional to momentum, so doubling momentum halves wavelength.",
   "options": [
    "Double",
    "Four times",
    "Half",
    "Unchanged"
   ],
   "question": "If momentum of a particle is doubled, its de Broglie wavelength becomes:"
  },
  {
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Q equals resonant reactance divided by resistance, giving (1/R) times square root of L/C.",
   "options": [
    "R square root of C/L",
    "R square root of L/C",
    "(1/R) square root of C/L",
    "(1/R) square root of L/C"
   ],
   "question": "Quality factor Q of a series LCR circuit is:"
  }
 ],
 "chemistry": [
  {
   "question": "What is the chemical formula of water?",
   "options": [
    "H2O",
    "HO2",
    "H2O2",
    "HO"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "A water molecule contains two hydrogen atoms and one oxygen atom."
  },
  {
   "question": "What is the chemical symbol for oxygen?",
   "options": [
    "Ox",
    "O",
    "Og",
    "Om"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "O is the one-letter symbol for oxygen."
  },
  {
   "question": "What is the pH of a neutral solution at 25°C?",
   "options": [
    "0",
    "1",
    "7",
    "14"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "At 25°C, a neutral aqueous solution has pH 7."
  },
  {
   "question": "Which gas do green plants mainly absorb from air for photosynthesis?",
   "options": [
    "Oxygen",
    "Nitrogen",
    "Hydrogen",
    "Carbon dioxide"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Plants use carbon dioxide, water and sunlight to make glucose."
  },
  {
   "question": "Common salt is chemically known as:",
   "options": [
    "Sodium chloride",
    "Potassium chloride",
    "Sodium carbonate",
    "Calcium chloride"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Common salt is sodium chloride, NaCl."
  },
  {
   "question": "Which acid is present in lemon juice?",
   "options": [
    "Acetic acid",
    "Citric acid",
    "Lactic acid",
    "Oxalic acid"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Citrus fruits contain citric acid."
  },
  {
   "question": "Which metal is liquid at ordinary room temperature?",
   "options": [
    "Iron",
    "Aluminium",
    "Mercury",
    "Copper"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Mercury is a metal that remains liquid at room temperature."
  },
  {
   "question": "What is the chemical symbol for gold?",
   "options": [
    "Ag",
    "Gd",
    "Go",
    "Au"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Au comes from aurum, the Latin name for gold."
  },
  {
   "question": "What is the atomic number of hydrogen?",
   "options": [
    "1",
    "2",
    "0",
    "4"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Hydrogen has one proton, so its atomic number is 1."
  },
  {
   "question": "At sea level, pure water boils at approximately:",
   "options": [
    "90°C",
    "100°C",
    "80°C",
    "120°C"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "At standard atmospheric pressure, water boils at 100°C."
  },
  {
   "question": "Which gas is essential for ordinary combustion?",
   "options": [
    "Carbon dioxide",
    "Nitrogen",
    "Oxygen",
    "Helium"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Burning generally requires oxygen."
  },
  {
   "question": "Baking soda is:",
   "options": [
    "Sodium carbonate",
    "Sodium hydroxide",
    "Sodium chloride",
    "Sodium bicarbonate"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Baking soda is sodium bicarbonate, NaHCO3."
  },
  {
   "question": "Which is the hardest naturally occurring substance commonly known?",
   "options": [
    "Diamond",
    "Quartz",
    "Graphite",
    "Iron"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Diamond's strong carbon network makes it exceptionally hard."
  },
  {
   "question": "Rust is mainly:",
   "options": [
    "Iron sulfide",
    "Hydrated iron(III) oxide",
    "Iron carbonate",
    "Iron chloride"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Iron rusts in moist air to form hydrated iron(III) oxide."
  },
  {
   "question": "Vinegar contains mainly which acid?",
   "options": [
    "Citric acid",
    "Sulfuric acid",
    "Acetic acid",
    "Nitric acid"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Vinegar is a dilute solution of acetic acid."
  },
  {
   "question": "Dry ice is solid:",
   "options": [
    "Oxygen",
    "Nitrogen",
    "Water vapour",
    "Carbon dioxide"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Dry ice is frozen carbon dioxide."
  },
  {
   "question": "Which element is the basis of organic compounds?",
   "options": [
    "Carbon",
    "Iron",
    "Calcium",
    "Sodium"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Organic chemistry is centred on carbon compounds."
  },
  {
   "question": "Acid rain is mainly associated with oxides of:",
   "options": [
    "Carbon and hydrogen",
    "Sulfur and nitrogen",
    "Calcium and magnesium",
    "Iron and copper"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Sulfur dioxide and nitrogen oxides form acidic pollutants."
  },
  {
   "question": "Blue litmus turns which colour in an acid?",
   "options": [
    "Blue",
    "Green",
    "Red",
    "Colourless"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Acids turn blue litmus red."
  },
  {
   "question": "Which of the following is a noble gas?",
   "options": [
    "Oxygen",
    "Chlorine",
    "Hydrogen",
    "Helium"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Helium belongs to the noble gases in Group 18."
  },
  {
   "question": "What is the chemical symbol for calcium?",
   "options": [
    "Ca",
    "C",
    "Cl",
    "Cu"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Ca is the symbol for calcium."
  },
  {
   "question": "Which gas is commonly used to fill party balloons because it is light and non-flammable?",
   "options": [
    "Hydrogen",
    "Helium",
    "Oxygen",
    "Chlorine"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Helium is light and chemically inert."
  },
  {
   "question": "The sugar naturally present in milk is:",
   "options": [
    "Sucrose",
    "Fructose",
    "Lactose",
    "Maltose"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Milk contains the disaccharide lactose."
  },
  {
   "question": "Which metal is present at the centre of chlorophyll?",
   "options": [
    "Iron",
    "Zinc",
    "Copper",
    "Magnesium"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Chlorophyll contains a central magnesium ion."
  },
  {
   "question": "Which metal is present in haemoglobin?",
   "options": [
    "Iron",
    "Magnesium",
    "Calcium",
    "Sodium"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Haemoglobin contains iron, which binds oxygen."
  },
  {
   "question": "Washing soda is:",
   "options": [
    "Sodium bicarbonate",
    "Sodium carbonate",
    "Sodium sulfate",
    "Sodium nitrate"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Washing soda is hydrated sodium carbonate."
  },
  {
   "question": "Quicklime is:",
   "options": [
    "Calcium hydroxide",
    "Calcium carbonate",
    "Calcium oxide",
    "Calcium sulfate"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Quicklime is calcium oxide, CaO."
  },
  {
   "question": "Plaster of Paris is:",
   "options": [
    "Calcium carbonate",
    "Calcium oxide",
    "Calcium chloride",
    "Calcium sulfate hemihydrate"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Plaster of Paris is CaSO4·½H2O."
  },
  {
   "question": "LPG consists mainly of:",
   "options": [
    "Propane and butane",
    "Methane and ethane",
    "Hydrogen and oxygen",
    "Carbon monoxide and nitrogen"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Liquefied petroleum gas is mainly propane and butane."
  },
  {
   "question": "What is the molecular formula of ozone?",
   "options": [
    "O2",
    "O3",
    "O",
    "O4"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "An ozone molecule has three oxygen atoms."
  },
  {
   "question": "The mass number of an atom is approximately the total number of its:",
   "options": [
    "Protons and electrons",
    "Neutrons and electrons",
    "Protons and neutrons",
    "Only electrons"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Mass number equals protons plus neutrons in the nucleus."
  },
  {
   "question": "Isotopes of an element have the same number of:",
   "options": [
    "Neutrons but different numbers of protons",
    "Electrons in every ion",
    "Protons and neutrons",
    "Protons but different numbers of neutrons"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Isotopes share atomic number but differ in neutron number."
  },
  {
   "question": "Oxidation is best defined as:",
   "options": [
    "Loss of electrons",
    "Gain of electrons",
    "Gain of protons",
    "Loss of neutrons"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Oxidation involves loss of electrons."
  },
  {
   "question": "A solution with pH 3 is:",
   "options": [
    "Basic",
    "Acidic",
    "Neutral",
    "Always a salt solution"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "pH below 7 indicates an acidic solution."
  },
  {
   "question": "Which of the following is a strong acid in water?",
   "options": [
    "Acetic acid",
    "Carbonic acid",
    "Hydrochloric acid",
    "Citric acid"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Hydrochloric acid ionises almost completely in water."
  },
  {
   "question": "Which compound is a strong alkali?",
   "options": [
    "Ammonium hydroxide",
    "Calcium carbonate",
    "Sodium chloride",
    "Sodium hydroxide"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Sodium hydroxide is a soluble strong base."
  },
  {
   "question": "Neutralisation of an acid by a base generally forms:",
   "options": [
    "Salt and water",
    "Only a gas",
    "Only an oxide",
    "Metal and hydrogen"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Acid + base → salt + water."
  },
  {
   "question": "During electrolysis of water, hydrogen and oxygen are collected in volume ratio:",
   "options": [
    "1 : 2",
    "2 : 1",
    "1 : 1",
    "3 : 1"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Water decomposes as 2H2O → 2H2 + O2."
  },
  {
   "question": "A covalent bond is formed by:",
   "options": [
    "Transfer of protons",
    "Sharing of neutrons",
    "Sharing of electrons",
    "Transfer of nuclei"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Covalent bonding involves shared electron pairs."
  },
  {
   "question": "An ionic bond is formed mainly by:",
   "options": [
    "Sharing of protons",
    "Sharing of neutrons",
    "Fusion of nuclei",
    "Transfer of electrons"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Ionic compounds form when electrons are transferred, creating ions."
  },
  {
   "question": "Elements in Group 18 of the periodic table are generally:",
   "options": [
    "Chemically unreactive",
    "Highly reactive metals",
    "Strong acids",
    "Halogens"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Group 18 contains the noble gases."
  },
  {
   "question": "Alkali metals belong to which group?",
   "options": [
    "Group 2",
    "Group 1",
    "Group 17",
    "Group 18"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Lithium, sodium, potassium and related metals are in Group 1."
  },
  {
   "question": "Halogens belong to which group?",
   "options": [
    "Group 1",
    "Group 2",
    "Group 17",
    "Group 16"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Fluorine, chlorine, bromine and iodine are Group 17 elements."
  },
  {
   "question": "Which element is the most electronegative?",
   "options": [
    "Oxygen",
    "Chlorine",
    "Nitrogen",
    "Fluorine"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Fluorine attracts bonding electrons most strongly."
  },
  {
   "question": "Which metal is most abundant in Earth's crust?",
   "options": [
    "Aluminium",
    "Iron",
    "Copper",
    "Zinc"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Aluminium is the most abundant metal in the crust."
  },
  {
   "question": "Which element is most abundant in Earth's crust by mass?",
   "options": [
    "Silicon",
    "Oxygen",
    "Iron",
    "Carbon"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Oxygen makes up the largest share of the crust by mass."
  },
  {
   "question": "Bauxite is the chief ore of:",
   "options": [
    "Iron",
    "Lead",
    "Aluminium",
    "Tin"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Bauxite is processed to obtain alumina and aluminium."
  },
  {
   "question": "Haematite is an ore of:",
   "options": [
    "Copper",
    "Mercury",
    "Zinc",
    "Iron"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Haematite is iron(III) oxide ore."
  },
  {
   "question": "Galena is an ore of:",
   "options": [
    "Lead",
    "Silver only",
    "Aluminium",
    "Chromium"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Galena is lead sulfide, PbS."
  },
  {
   "question": "Cinnabar is an ore of:",
   "options": [
    "Tin",
    "Mercury",
    "Manganese",
    "Nickel"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Cinnabar is mercury sulfide, HgS."
  },
  {
   "question": "Which catalyst is used in the Haber process for ammonia?",
   "options": [
    "Vanadium(V) oxide",
    "Nickel",
    "Iron",
    "Platinum"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Finely divided iron catalyses nitrogen and hydrogen reaction."
  },
  {
   "question": "Which catalyst is used in the Contact process for sulfuric acid?",
   "options": [
    "Iron",
    "Manganese dioxide",
    "Zinc",
    "Vanadium(V) oxide"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Vanadium(V) oxide catalyses oxidation of sulfur dioxide."
  },
  {
   "question": "Brass is an alloy of:",
   "options": [
    "Copper and zinc",
    "Copper and tin",
    "Iron and carbon",
    "Lead and tin"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Brass is mainly copper alloyed with zinc."
  },
  {
   "question": "Bronze is mainly an alloy of:",
   "options": [
    "Copper and zinc",
    "Copper and tin",
    "Aluminium and magnesium",
    "Iron and chromium"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Traditional bronze is copper and tin."
  },
  {
   "question": "Stainless steel contains iron mainly alloyed with:",
   "options": [
    "Copper and zinc",
    "Lead and tin",
    "Chromium and nickel",
    "Aluminium and silicon"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Chromium gives stainless steel corrosion resistance; nickel is also common."
  },
  {
   "question": "Solder is commonly an alloy of:",
   "options": [
    "Iron and nickel",
    "Copper and aluminium",
    "Zinc and magnesium",
    "Lead and tin"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Traditional solder contains lead and tin."
  },
  {
   "question": "Duralumin is mainly based on which metal?",
   "options": [
    "Aluminium",
    "Iron",
    "Copper",
    "Lead"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Duralumin is a light aluminium alloy containing copper and other metals."
  },
  {
   "question": "PVC is made by polymerising:",
   "options": [
    "Ethylene",
    "Vinyl chloride",
    "Styrene",
    "Propylene"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "PVC stands for polyvinyl chloride."
  },
  {
   "question": "Natural rubber is a polymer of:",
   "options": [
    "Glucose",
    "Vinyl chloride",
    "Isoprene",
    "Tetrafluoroethylene"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Natural rubber consists of polyisoprene chains."
  },
  {
   "question": "Bakelite is formed from phenol and:",
   "options": [
    "Acetaldehyde",
    "Acetone",
    "Ethanol",
    "Formaldehyde"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Bakelite is a phenol-formaldehyde resin."
  },
  {
   "question": "Nylon is classified as a:",
   "options": [
    "Polyamide",
    "Polyester",
    "Polyolefin",
    "Polysaccharide"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Nylon contains repeating amide linkages."
  },
  {
   "question": "Terylene is classified as a:",
   "options": [
    "Polyamide",
    "Polyester",
    "Protein",
    "Rubber"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Terylene contains repeating ester linkages."
  },
  {
   "question": "Graphite is used as a lubricant because its layers:",
   "options": [
    "Are bonded by metallic bonds",
    "Contain free protons",
    "Slide over one another easily",
    "Dissolve in oil"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Weak forces between graphite layers allow them to slide."
  },
  {
   "question": "In diamond, each carbon atom is bonded tetrahedrally to:",
   "options": [
    "Two other carbon atoms",
    "Three oxygen atoms",
    "Six hydrogen atoms",
    "Four other carbon atoms"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Diamond has a three-dimensional tetrahedral carbon network."
  },
  {
   "question": "Buckminsterfullerene has the formula:",
   "options": [
    "C60",
    "C6",
    "C12",
    "C100"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "C60 is a cage-like carbon allotrope."
  },
  {
   "question": "Hardness of water is mainly caused by dissolved salts of:",
   "options": [
    "Sodium and potassium",
    "Calcium and magnesium",
    "Iron and copper only",
    "Silver and gold"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Calcium and magnesium ions cause water hardness."
  },
  {
   "question": "Temporary hardness of water is mainly due to:",
   "options": [
    "Chlorides of sodium",
    "Sulfates of potassium",
    "Bicarbonates of calcium and magnesium",
    "Nitrates of silver"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Temporary hardness is removed by boiling bicarbonates."
  },
  {
   "question": "Permanent hardness is mainly due to dissolved:",
   "options": [
    "Bicarbonates only",
    "Carbonates of sodium",
    "Hydroxides of potassium",
    "Chlorides and sulfates of calcium and magnesium"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Permanent hardness is not removed by simple boiling."
  },
  {
   "question": "Chlorination of drinking water is mainly done to:",
   "options": [
    "Kill disease-causing microbes",
    "Remove all salts",
    "Increase hardness",
    "Add oxygen"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Chlorine disinfects water."
  },
  {
   "question": "Bleaching powder is commonly represented as:",
   "options": [
    "CaCl2",
    "CaOCl2",
    "Ca(OH)2",
    "CaCO3"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Bleaching powder is calcium oxychloride, CaOCl2."
  },
  {
   "question": "What is the molar mass of carbon dioxide, CO2? (C=12, O=16)",
   "options": [
    "28 g/mol",
    "32 g/mol",
    "44 g/mol",
    "56 g/mol"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "12 + 2×16 = 44 g/mol."
  },
  {
   "question": "How many moles are present in 18 g of water? (Molar mass = 18 g/mol)",
   "options": [
    "0.5 mol",
    "2 mol",
    "18 mol",
    "1 mol"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Moles = mass ÷ molar mass = 18 ÷ 18 = 1."
  },
  {
   "question": "One mole of a substance contains approximately how many particles?",
   "options": [
    "6.022 × 10^23",
    "3.011 × 10^23",
    "1.602 × 10^-19",
    "6.022 × 10^20"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Avogadro's number is about 6.022 × 10^23 per mole."
  },
  {
   "question": "The oxidation state of sulfur in H2SO4 is:",
   "options": [
    "+4",
    "+6",
    "+2",
    "-2"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "2(+1) + S + 4(-2) = 0, so S = +6."
  },
  {
   "question": "The oxidation state of chromium in K2Cr2O7 is:",
   "options": [
    "+3",
    "+7",
    "+6",
    "+2"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "2(+1) + 2Cr + 7(-2) = 0, so Cr = +6."
  },
  {
   "question": "The oxidation state of manganese in KMnO4 is:",
   "options": [
    "+2",
    "+4",
    "+6",
    "+7"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "(+1) + Mn + 4(-2) = 0, so Mn = +7."
  },
  {
   "question": "What is the pH of 0.01 mol/L hydrochloric acid, assuming complete ionisation?",
   "options": [
    "2",
    "1",
    "3",
    "12"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "pH = -log(10^-2) = 2."
  },
  {
   "question": "The electronic configuration of sodium (atomic number 11) is:",
   "options": [
    "2, 8, 2",
    "2, 8, 1",
    "2, 7, 2",
    "8, 2, 1"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Sodium has 11 electrons arranged as 2, 8, 1."
  },
  {
   "question": "How many electrons are present in a Ca2+ ion? (Calcium atomic number = 20)",
   "options": [
    "20",
    "22",
    "18",
    "16"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Ca2+ has lost two electrons, leaving 18."
  },
  {
   "question": "How many neutrons are present in carbon-14? (Atomic number = 6)",
   "options": [
    "6",
    "14",
    "20",
    "8"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Neutrons = mass number - atomic number = 14 - 6 = 8."
  },
  {
   "question": "The empirical formula of glucose, C6H12O6, is:",
   "options": [
    "CH2O",
    "CHO",
    "C2H4O2",
    "CH3O"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Dividing subscripts by 6 gives CH2O."
  },
  {
   "question": "What is the percentage of carbon by mass in methane, CH4? (C=12, H=1)",
   "options": [
    "25%",
    "75%",
    "50%",
    "80%"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Carbon mass fraction = 12/16 × 100 = 75%."
  },
  {
   "question": "Boyle's law states that, at constant temperature, pressure of a fixed mass of gas is:",
   "options": [
    "Directly proportional to volume",
    "Independent of volume",
    "Inversely proportional to volume",
    "Proportional to volume squared"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Boyle's law is PV = constant at fixed temperature."
  },
  {
   "question": "Charles's law states that, at constant pressure, gas volume is proportional to:",
   "options": [
    "Temperature in degrees Celsius only",
    "Pressure",
    "Mass of gas",
    "Absolute temperature in kelvin"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "V/T is constant when T is in kelvin."
  },
  {
   "question": "Which equation is the ideal gas equation?",
   "options": [
    "PV = nRT",
    "P = nRT/V2",
    "PV = RT/n",
    "V = nP/RT"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The ideal gas law is PV = nRT."
  },
  {
   "question": "An exothermic reaction is one that:",
   "options": [
    "Absorbs heat from surroundings",
    "Releases heat to surroundings",
    "Occurs only at low temperature",
    "Has no energy change"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Exothermic reactions give out heat."
  },
  {
   "question": "An endothermic reaction is one that:",
   "options": [
    "Releases heat to surroundings",
    "Always produces a gas",
    "Absorbs heat from surroundings",
    "Cannot occur spontaneously in any case"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Endothermic reactions take in heat."
  },
  {
   "question": "A catalyst speeds up a reaction mainly by:",
   "options": [
    "Increasing activation energy",
    "Changing the products",
    "Being consumed completely",
    "Lowering activation energy"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Catalysts provide a lower-energy reaction pathway."
  },
  {
   "question": "Increasing pressure on a reversible gas reaction shifts equilibrium towards the side with:",
   "options": [
    "Fewer moles of gas",
    "More moles of gas",
    "Higher temperature",
    "No products"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Le Chatelier's principle predicts shift to fewer gas moles."
  },
  {
   "question": "At an anode during electrolysis, the process occurring is:",
   "options": [
    "Reduction",
    "Oxidation",
    "Neutralisation",
    "Precipitation only"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Oxidation occurs at the anode."
  },
  {
   "question": "At a cathode during electrolysis, the process occurring is:",
   "options": [
    "Oxidation",
    "Combustion",
    "Reduction",
    "Evaporation"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Reduction occurs at the cathode."
  },
  {
   "question": "Galvanisation protects iron by coating it with:",
   "options": [
    "Tin",
    "Copper",
    "Lead",
    "Zinc"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Galvanised iron is coated with zinc."
  },
  {
   "question": "Sacrificial protection of iron works because the attached metal is:",
   "options": [
    "More reactive than iron",
    "Less reactive than iron",
    "An insulator",
    "A noble gas"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "A more reactive metal corrodes preferentially, protecting iron."
  },
  {
   "question": "Sulfur trioxide reacts with water to form:",
   "options": [
    "Sulfurous acid",
    "Sulfuric acid",
    "Hydrogen sulfide",
    "Sodium sulfate"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "SO3 + H2O → H2SO4."
  },
  {
   "question": "Which oxide is amphoteric?",
   "options": [
    "Sodium oxide",
    "Carbon dioxide",
    "Aluminium oxide",
    "Calcium oxide"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Aluminium oxide reacts with both acids and bases."
  },
  {
   "question": "Aqua regia is a mixture of concentrated hydrochloric acid and nitric acid in volume ratio approximately:",
   "options": [
    "1 : 3",
    "1 : 1",
    "2 : 3",
    "3 : 1"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Aqua regia is about 3 parts HCl to 1 part HNO3."
  },
  {
   "question": "In the thermite reaction, aluminium reduces:",
   "options": [
    "Iron(III) oxide",
    "Copper sulfate",
    "Sodium chloride",
    "Calcium carbonate"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Aluminium reduces iron oxide to molten iron."
  },
  {
   "question": "Which allotrope of phosphorus is generally the most reactive?",
   "options": [
    "Red phosphorus",
    "White phosphorus",
    "Black phosphorus",
    "Violet phosphorus"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "White phosphorus is highly reactive and can ignite in air."
  },
  {
   "question": "Which ion is responsible for the blue colour of copper sulfate solution?",
   "options": [
    "SO4^2-",
    "H+",
    "Cu2+",
    "OH-"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Hydrated Cu2+ ions give the blue colour."
  },
  {
   "question": "When dilute hydrochloric acid reacts with zinc, the gas evolved is:",
   "options": [
    "Oxygen",
    "Chlorine",
    "Carbon dioxide",
    "Hydrogen"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Zinc + hydrochloric acid → zinc chloride + hydrogen."
  }
 ],
 "biology": [
  {
   "question": "Which organelle is known as the powerhouse of the cell?",
   "options": [
    "Ribosome",
    "Golgi body",
    "Mitochondrion",
    "Lysosome"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Mitochondria produce most of the cell's ATP through cellular respiration, so they are called the powerhouse of the cell."
  },
  {
   "question": "Which pigment gives leaves their green colour and captures light for photosynthesis?",
   "options": [
    "Haemoglobin",
    "Chlorophyll",
    "Melanin",
    "Carotene"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Chlorophyll is the green pigment in chloroplasts that absorbs sunlight for photosynthesis."
  },
  {
   "question": "Which is the largest organ of the human body?",
   "options": [
    "Liver",
    "Heart",
    "Lung",
    "Skin"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The skin covers the whole body and is its largest organ by surface area and weight."
  },
  {
   "question": "Which pigment in red blood cells carries oxygen?",
   "options": [
    "Chlorophyll",
    "Haemoglobin",
    "Melanin",
    "Keratin"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Haemoglobin, the iron-containing pigment in red blood cells, binds and carries oxygen."
  },
  {
   "question": "Deficiency of which vitamin causes scurvy?",
   "options": [
    "Vitamin A",
    "Vitamin C",
    "Vitamin D",
    "Vitamin K"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Scurvy, marked by bleeding gums and poor wound healing, is caused by deficiency of vitamin C."
  },
  {
   "question": "By which process do green plants prepare their own food using sunlight, water and carbon dioxide?",
   "options": [
    "Respiration",
    "Transpiration",
    "Photosynthesis",
    "Fermentation"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "In photosynthesis, green plants use sunlight, water and carbon dioxide to make glucose and release oxygen."
  },
  {
   "question": "How many chambers does the human heart have?",
   "options": [
    "Two",
    "Four",
    "Three",
    "Five"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The human heart has four chambers: two atria above and two ventricles below."
  },
  {
   "question": "What is the basic structural and functional unit of life?",
   "options": [
    "Tissue",
    "Organ",
    "Cell",
    "Atom"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The cell is the smallest unit that can carry out the basic processes of life."
  },
  {
   "question": "How many bones are there in the skeleton of a typical adult human?",
   "options": [
    "196",
    "216",
    "226",
    "206"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "A typical adult human skeleton has 206 bones, fewer than a newborn's because some bones fuse."
  },
  {
   "question": "Which pair of organs filters waste products from the blood and produces urine?",
   "options": [
    "Lungs",
    "Spleen",
    "Kidneys",
    "Pancreas"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The kidneys filter blood, remove urea and excess salts and water, and form urine."
  },
  {
   "question": "Which gas do plants absorb from the atmosphere for photosynthesis?",
   "options": [
    "Oxygen",
    "Carbon dioxide",
    "Nitrogen",
    "Hydrogen"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Plants take in carbon dioxide from the air and use it to build sugars during photosynthesis."
  },
  {
   "question": "Malaria is caused by which type of organism?",
   "options": [
    "A virus",
    "A bacterium",
    "A protozoan parasite, Plasmodium",
    "A fungus"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Malaria is caused by Plasmodium, a protozoan parasite transmitted by female Anopheles mosquitoes."
  },
  {
   "question": "Which nutrient is mainly needed for growth and repair of body tissues?",
   "options": [
    "Carbohydrate",
    "Fat",
    "Water",
    "Protein"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Proteins supply amino acids used to build and repair muscles, enzymes and other body tissues."
  },
  {
   "question": "In a food chain, green plants are called producers because they:",
   "options": [
    "Make their own food by photosynthesis",
    "Eat other organisms",
    "Decompose dead matter",
    "Feed on herbivores"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Green plants produce food from sunlight, so they form the producer level of food chains."
  },
  {
   "question": "The loss of water vapour from the aerial parts of a plant, mainly leaves, is called:",
   "options": [
    "Transpiration",
    "Photosynthesis",
    "Respiration",
    "Guttation"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Transpiration is evaporation of water from plant surfaces, mostly through stomata in leaves."
  },
  {
   "question": "Insulin is secreted by which gland?",
   "options": [
    "Thyroid",
    "Pancreas",
    "Adrenal",
    "Pituitary"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Insulin is secreted by beta cells in the islets of Langerhans of the pancreas."
  },
  {
   "question": "Which vitamin is produced in the skin in sunlight and helps in calcium absorption?",
   "options": [
    "Vitamin D",
    "Vitamin B1",
    "Vitamin C",
    "Vitamin E"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Sunlight enables the skin to make vitamin D, which helps the body absorb calcium for bones."
  },
  {
   "question": "Which part of a plant mainly absorbs water and mineral salts from the soil?",
   "options": [
    "Roots",
    "Leaves",
    "Flowers",
    "Stem"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Roots, especially root hairs, absorb water and dissolved mineral salts from the soil."
  },
  {
   "question": "Which blood cells help the body fight infections?",
   "options": [
    "White blood cells",
    "Red blood cells",
    "Platelets",
    "Plasma cells in blood vessels"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "White blood cells (leucocytes) defend the body against germs and other foreign material."
  },
  {
   "question": "Tuberculosis primarily affects which organ in most cases?",
   "options": [
    "Liver",
    "Lungs",
    "Kidneys",
    "Skin"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Pulmonary tuberculosis mainly affects the lungs, causing persistent cough and related symptoms."
  },
  {
   "question": "Which condition is essential for most seeds to begin germination?",
   "options": [
    "Direct sunlight in every case",
    "Fertiliser in every case",
    "Availability of water",
    "Soil in every case"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Seeds need water, oxygen and a suitable temperature to germinate; soil and sunlight are not always essential."
  },
  {
   "question": "Animals that feed only on plants are called:",
   "options": [
    "Carnivores",
    "Herbivores",
    "Omnivores",
    "Decomposers"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Herbivores such as cows and deer eat plant material only."
  },
  {
   "question": "DNA stands for:",
   "options": [
    "Deoxyribonucleic acid",
    "Diribonucleic acid",
    "Deoxyribose nucleic amine",
    "Dual nucleic acid"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "DNA is deoxyribonucleic acid, the molecule that stores hereditary information."
  },
  {
   "question": "Which is the male reproductive part of a flower?",
   "options": [
    "Stamen",
    "Pistil",
    "Ovary",
    "Stigma"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The stamen, made of an anther and filament, is the male reproductive part of a flower."
  },
  {
   "question": "Dengue fever is transmitted mainly by which mosquito?",
   "options": [
    "Aedes",
    "Anopheles",
    "Culex only at night",
    "Housefly"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Dengue virus is transmitted mainly by Aedes mosquitoes, which typically bite during the day."
  },
  {
   "question": "Which nutrient is the body's main and quickest source of energy?",
   "options": [
    "Protein",
    "Carbohydrate",
    "Vitamin",
    "Mineral salt"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Carbohydrates such as glucose and starch are the body's primary source of energy."
  },
  {
   "question": "In human lungs, exchange of oxygen and carbon dioxide takes place in the:",
   "options": [
    "Bronchi",
    "Trachea",
    "Diaphragm",
    "Alveoli"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Alveoli are tiny air sacs with thin walls and rich blood supply where gases are exchanged."
  },
  {
   "question": "Which organisms break down dead plants and animals and return nutrients to the soil?",
   "options": [
    "Herbivores",
    "Carnivores",
    "Bacteria and fungi",
    "Producers"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Decomposer bacteria and fungi break down dead matter and recycle nutrients into the soil."
  },
  {
   "question": "Water and dissolved minerals move upward in a plant mainly through the:",
   "options": [
    "Phloem",
    "Cambium",
    "Cortex",
    "Xylem"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Xylem vessels conduct water and mineral salts from roots to leaves."
  },
  {
   "question": "Which blood group is called the universal donor for red blood cells?",
   "options": [
    "AB positive",
    "O negative",
    "A positive",
    "B negative"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "O negative red blood cells lack A, B and Rh antigens, so they can be given to patients of any group."
  },
  {
   "question": "The functional unit of the kidney that filters blood and forms urine is the:",
   "options": [
    "Nephron",
    "Neuron",
    "Alveolus",
    "Villus"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Each kidney contains about a million nephrons, which filter blood and form urine."
  },
  {
   "question": "Opening and closing of stomata in leaves is regulated by:",
   "options": [
    "Root hairs",
    "Xylem vessels",
    "Mesophyll cells",
    "Guard cells"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Guard cells swell or shrink to open or close the stomatal pore for gas exchange."
  },
  {
   "question": "Bile juice is produced by which organ?",
   "options": [
    "Gall bladder",
    "Pancreas",
    "Stomach",
    "Liver"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Bile is produced by the liver and stored and concentrated in the gall bladder."
  },
  {
   "question": "Which vitamin is essential for normal blood clotting?",
   "options": [
    "Vitamin A",
    "Vitamin C",
    "Vitamin D",
    "Vitamin K"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Vitamin K is needed to make clotting factors such as prothrombin in the liver."
  },
  {
   "question": "Prepared food is transported from leaves to other parts of the plant through the:",
   "options": [
    "Xylem",
    "Stomata",
    "Phloem",
    "Root cap"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Phloem translocates sugars made in leaves to growing and storage parts of the plant."
  },
  {
   "question": "The thyroid gland needs which mineral to produce thyroxine?",
   "options": [
    "Iodine",
    "Iron",
    "Calcium",
    "Zinc"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Iodine is an essential component of thyroxine, the hormone made by the thyroid gland."
  },
  {
   "question": "Rhizobium bacteria living in root nodules of leguminous plants help by:",
   "options": [
    "Absorbing sunlight",
    "Producing seeds",
    "Fixing atmospheric nitrogen",
    "Breaking down starch"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Rhizobium converts atmospheric nitrogen into compounds the legume plant can use."
  },
  {
   "question": "Which component of blood helps in clot formation at a wound?",
   "options": [
    "Platelets",
    "Red blood cells",
    "Plasma proteins only",
    "White blood cells"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Platelets gather at injured vessels and help form a clot that stops bleeding."
  },
  {
   "question": "Nerve impulses are transmitted from one part of the body to another by:",
   "options": [
    "Nephrons",
    "Neurons",
    "Alveoli",
    "Villi"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Neurons are specialised cells that carry electrical impulses through the nervous system."
  },
  {
   "question": "Photosynthesis in plant cells takes place in the:",
   "options": [
    "Chloroplast",
    "Mitochondrion",
    "Nucleus",
    "Vacuole"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Chloroplasts contain chlorophyll and are the site of photosynthesis in plant cells."
  },
  {
   "question": "Polio is caused by a:",
   "options": [
    "Virus",
    "Bacterium",
    "Fungus",
    "Protozoan"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Poliomyelitis is caused by the poliovirus, which can attack the nervous system."
  },
  {
   "question": "Deficiency of iron in the diet most directly leads to:",
   "options": [
    "Scurvy",
    "Night blindness",
    "Goitre",
    "Anaemia with reduced haemoglobin"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Iron is needed to make haemoglobin, so its deficiency causes iron-deficiency anaemia."
  },
  {
   "question": "An ecosystem consists of:",
   "options": [
    "Only plants and animals",
    "Only soil, water and air",
    "Only producers and consumers",
    "Living organisms interacting with their physical environment"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "An ecosystem includes biotic (living) and abiotic (non-living) components and their interactions."
  },
  {
   "question": "Pollination is the transfer of pollen grains from the:",
   "options": [
    "Anther to the stigma",
    "Ovary to the ovule",
    "Stigma to the anther",
    "Petal to the sepal"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Pollination is transfer of pollen from an anther to a stigma, enabling fertilisation."
  },
  {
   "question": "Which part of the human brain is mainly concerned with reasoning, memory and voluntary actions?",
   "options": [
    "Cerebellum",
    "Medulla oblongata",
    "Cerebrum",
    "Pons"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The cerebrum is the largest part of the brain and handles thought, memory and voluntary movement."
  },
  {
   "question": "Digestion of proteins begins in the stomach with the help of which enzyme?",
   "options": [
    "Amylase",
    "Lipase",
    "Pepsin",
    "Trypsin"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Pepsin, active in acidic gastric juice, begins breaking proteins into smaller peptides."
  },
  {
   "question": "Which plant hormone promotes cell elongation and shoot growth towards light?",
   "options": [
    "Abscisic acid",
    "Auxin",
    "Ethylene",
    "Cytokinin only in roots"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Auxin promotes cell elongation and is involved in phototropism, growth towards light."
  },
  {
   "question": "HIV causes AIDS mainly by attacking which cells of the immune system?",
   "options": [
    "CD4 T-helper cells",
    "Red blood cells",
    "Platelets",
    "Skin cells"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "HIV infects and destroys CD4 T-helper lymphocytes, weakening the immune system."
  },
  {
   "question": "Rickets in children, with soft and bent bones, is mainly due to deficiency of:",
   "options": [
    "Vitamin C",
    "Vitamin B12",
    "Vitamin K",
    "Vitamin D"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Vitamin D deficiency impairs calcium and phosphate absorption, causing rickets in children."
  },
  {
   "question": "Transpiration helps a plant mainly by:",
   "options": [
    "Making glucose",
    "Absorbing nitrogen",
    "Pulling water upward and cooling the leaves",
    "Producing pollen"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Evaporation from leaves creates a pull that draws water up and also cools the plant."
  },
  {
   "question": "Blood pressure is measured with an instrument called a:",
   "options": [
    "Thermometer",
    "Stethoscope alone",
    "Barometer",
    "Sphygmomanometer"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "A sphygmomanometer measures arterial blood pressure, usually with a cuff on the arm."
  },
  {
   "question": "Which molecule is known as the energy currency of the cell?",
   "options": [
    "DNA",
    "RNA",
    "ATP",
    "Glucose only in blood"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "ATP stores and releases energy in small packets for cellular work."
  },
  {
   "question": "The cell wall of fungi is mainly made up of:",
   "options": [
    "Cellulose",
    "Peptidoglycan",
    "Chitin",
    "Lignin"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Fungal cell walls contain chitin, unlike plant walls made mainly of cellulose."
  },
  {
   "question": "Hepatitis is an inflammation of which organ, commonly caused by viruses?",
   "options": [
    "Kidney",
    "Lung",
    "Heart",
    "Liver"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Hepatitis is inflammation of the liver, often due to hepatitis viruses."
  },
  {
   "question": "Dietary fibre in food mainly helps by:",
   "options": [
    "Adding bulk and aiding bowel movement",
    "Supplying most calories",
    "Replacing proteins",
    "Producing hormones"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Fibre adds bulk to stool and helps prevent constipation and supports gut health."
  },
  {
   "question": "Biodiversity refers to the variety of:",
   "options": [
    "Only large animals",
    "Only flowering plants",
    "Genes, species and ecosystems",
    "Only micro-organisms"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Biodiversity covers diversity at genetic, species and ecosystem levels."
  },
  {
   "question": "Potato is propagated vegetatively through its:",
   "options": [
    "Seeds inside the tuber",
    "Leaves",
    "Tuber buds (eyes)",
    "Roots only"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The eyes of a potato tuber are buds that sprout to form new plants."
  },
  {
   "question": "Which blood group is called the universal recipient for red blood cells?",
   "options": [
    "AB positive",
    "O negative",
    "A negative",
    "B positive"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "AB positive patients have A, B and Rh antigens, so they can receive red cells of any group."
  },
  {
   "question": "Antibodies are produced by plasma cells derived from:",
   "options": [
    "Red blood cells",
    "Platelets",
    "B lymphocytes",
    "Neurons"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Activated B lymphocytes develop into plasma cells that secrete antibodies."
  },
  {
   "question": "Root hairs help absorption mainly by:",
   "options": [
    "Making food",
    "Storing seeds",
    "Increasing the surface area of roots",
    "Opening stomata"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Numerous root hairs greatly increase surface area for absorbing water and minerals."
  },
  {
   "question": "Salivary amylase begins the digestion of:",
   "options": [
    "Starch",
    "Protein",
    "Fat",
    "Cellulose in humans"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Salivary amylase breaks starch into smaller sugars in the mouth."
  },
  {
   "question": "Goitre, an enlargement of the thyroid gland, is commonly caused by deficiency of:",
   "options": [
    "Iron",
    "Iodine",
    "Calcium",
    "Vitamin A"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Without enough iodine the thyroid enlarges while trying to make more thyroxine, causing goitre."
  },
  {
   "question": "A food web is best described as:",
   "options": [
    "A single straight food chain",
    "Only producers in an area",
    "A network of interconnected food chains",
    "A list of decomposers"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "In nature organisms eat and are eaten in many linked chains that form a food web."
  },
  {
   "question": "After fertilisation in a flower, the ovary usually develops into the:",
   "options": [
    "Seed",
    "Petal",
    "Root",
    "Fruit"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The ovary wall becomes the fruit, while ovules inside develop into seeds."
  },
  {
   "question": "During inhalation in humans, the diaphragm:",
   "options": [
    "Relaxes and domes upward",
    "Stops moving",
    "Contracts and flattens",
    "Moves into the lungs"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "When the diaphragm contracts and flattens, chest volume increases and air rushes in."
  },
  {
   "question": "Night blindness is an early symptom of deficiency of:",
   "options": [
    "Vitamin D",
    "Vitamin E",
    "Vitamin B1",
    "Vitamin A"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Vitamin A is needed to make visual pigment in the retina; its deficiency causes night blindness."
  },
  {
   "question": "Cholera is caused by which bacterium, usually spread through contaminated water?",
   "options": [
    "Mycobacterium tuberculosis",
    "Salmonella typhi",
    "Streptococcus pneumoniae",
    "Vibrio cholerae"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Vibrio cholerae causes cholera and spreads mainly through contaminated water and food."
  },
  {
   "question": "A lichen is an association between a fungus and:",
   "options": [
    "A bacterium that causes disease",
    "A root of a tree",
    "An insect",
    "An alga or cyanobacterium"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "In a lichen, the fungus provides shelter while the alga or cyanobacterium photosynthesises."
  },
  {
   "question": "Which mineral is the central atom in a chlorophyll molecule?",
   "options": [
    "Iron",
    "Calcium",
    "Magnesium",
    "Potassium"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "A magnesium ion sits at the centre of each chlorophyll molecule."
  },
  {
   "question": "Insulin lowers blood glucose mainly by:",
   "options": [
    "Promoting glucose uptake and storage in cells",
    "Breaking glycogen into glucose",
    "Stopping digestion",
    "Increasing urine formation"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Insulin helps cells take up glucose and promotes its storage as glycogen and fat."
  },
  {
   "question": "The natural pacemaker of the human heart, which initiates the heartbeat, is the:",
   "options": [
    "Sinoatrial (SA) node",
    "Atrioventricular (AV) node",
    "Bundle of His",
    "Purkinje fibres"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The SA node in the right atrium generates impulses that set the heart's rhythm."
  },
  {
   "question": "In a nephron, which part is mainly responsible for concentrating urine by reabsorbing water and salts?",
   "options": [
    "Glomerulus",
    "Bowman's capsule",
    "Ureter",
    "Loop of Henle"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The loop of Henle creates a concentration gradient that allows water reabsorption and concentrated urine."
  },
  {
   "question": "The Calvin cycle (light-independent reactions of photosynthesis) takes place in the:",
   "options": [
    "Thylakoid membrane only",
    "Stroma of the chloroplast",
    "Mitochondrial matrix",
    "Cytoplasm of root cells"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Carbon fixation in the Calvin cycle occurs in the stroma surrounding the thylakoids."
  },
  {
   "question": "Which hormone increases water reabsorption from the collecting duct of the kidney?",
   "options": [
    "Insulin",
    "Antidiuretic hormone (ADH / vasopressin)",
    "Thyroxine",
    "Adrenaline"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "ADH makes collecting ducts more permeable to water, reducing urine volume when the body needs water."
  },
  {
   "question": "The Krebs cycle of aerobic respiration occurs in the:",
   "options": [
    "Cytoplasm",
    "Mitochondrial matrix",
    "Chloroplast stroma",
    "Nucleus"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Krebs cycle enzymes are located in the matrix of mitochondria."
  },
  {
   "question": "The oxygen released during photosynthesis comes from the splitting of:",
   "options": [
    "Carbon dioxide molecules",
    "Water molecules",
    "Glucose molecules",
    "Chlorophyll molecules"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Photolysis splits water, releasing oxygen, protons and electrons."
  },
  {
   "question": "Insulin is secreted by which specific cells of the pancreas?",
   "options": [
    "Alpha cells of the islets",
    "Beta cells of the islets of Langerhans",
    "Acinar cells",
    "Delta cells only"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Beta cells in the pancreatic islets of Langerhans secrete insulin."
  },
  {
   "question": "People with AB blood group can receive red cells from all groups partly because their plasma lacks:",
   "options": [
    "Haemoglobin",
    "Platelets",
    "Rh antigen in every case",
    "Anti-A and anti-B antibodies"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "AB plasma contains neither anti-A nor anti-B antibodies, so donor red cells are not attacked."
  },
  {
   "question": "In Mendel's monohybrid cross, the phenotypic ratio in the F2 generation is:",
   "options": [
    "3 : 1",
    "1 : 1",
    "9 : 3 : 3 : 1",
    "1 : 2 : 1"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "A monohybrid F2 shows about three dominant-phenotype offspring to one recessive."
  },
  {
   "question": "DNA replication is called semi-conservative because each new DNA molecule:",
   "options": [
    "Is made entirely of new strands",
    "Retains one old strand and one newly made strand",
    "Retains both old strands",
    "Loses both old strands"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Each daughter DNA molecule consists of one parental strand and one newly synthesised strand."
  },
  {
   "question": "Denitrifying bacteria in soil convert nitrates back into:",
   "options": [
    "Atmospheric nitrogen gas",
    "Ammonia only",
    "Proteins",
    "Nitrites stored in roots"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Denitrification returns nitrogen to the atmosphere as nitrogen gas, completing the nitrogen cycle."
  },
  {
   "question": "The Casparian strip in plant roots is a band of suberin in the endodermis that:",
   "options": [
    "Produces pollen",
    "Forces water and solutes through cell membranes for selective uptake",
    "Stores starch",
    "Opens stomata"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "The Casparian strip blocks the apoplast pathway, forcing selective passage through membranes."
  },
  {
   "question": "Mycorrhizae, associations of fungi with plant roots, mainly help the plant absorb:",
   "options": [
    "Sunlight",
    "Carbon dioxide",
    "Oxygen for photosynthesis",
    "Phosphorus and water"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Fungal hyphae extend the root system and improve uptake of phosphorus and water."
  },
  {
   "question": "Erythropoietin, which stimulates red blood cell production in bone marrow, is produced mainly by the:",
   "options": [
    "Kidneys",
    "Liver only",
    "Spleen",
    "Thyroid"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The kidneys release erythropoietin when oxygen levels are low, boosting red cell production."
  },
  {
   "question": "At a chemical synapse, the signal crosses the synaptic cleft in the form of:",
   "options": [
    "Red blood cells",
    "Neurotransmitter molecules",
    "Hormones in blood",
    "DNA fragments"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Neurotransmitters released from one neuron diffuse across the cleft to the next cell."
  },
  {
   "question": "Which plant hormone promotes stomatal closure during water stress?",
   "options": [
    "Abscisic acid",
    "Auxin",
    "Gibberellin",
    "Cytokinin"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Abscisic acid signals guard cells to close stomata and conserve water during drought."
  },
  {
   "question": "Pellagra, with diarrhoea, dermatitis and dementia, is caused by deficiency of:",
   "options": [
    "Thiamine (vitamin B1)",
    "Riboflavin (vitamin B2)",
    "Niacin (vitamin B3)",
    "Vitamin B12"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Niacin deficiency causes pellagra, classically described by the three Ds."
  },
  {
   "question": "Sickle cell anaemia results from a substitution in which protein chain?",
   "options": [
    "Alpha chain of insulin",
    "Keratin of skin",
    "Collagen of bone",
    "Beta chain of haemoglobin"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "A single amino-acid change in the beta-globin chain makes haemoglobin form sickle-shaped cells."
  },
  {
   "question": "The pyramid of energy in an ecosystem is always upright because:",
   "options": [
    "Producers are always fewer",
    "Herbivores store all energy",
    "Decomposers create energy",
    "Energy is lost as heat at each trophic level"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Only a fraction of energy passes to the next trophic level; much is lost as heat."
  },
  {
   "question": "In C4 plants, initial carbon fixation in mesophyll cells is carried out by the enzyme:",
   "options": [
    "RuBisCO alone in mesophyll",
    "PEP carboxylase",
    "Amylase",
    "Pepsin"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "PEP carboxylase fixes carbon dioxide into a four-carbon compound in C4 mesophyll cells."
  },
  {
   "question": "Filtration of blood in the kidney begins when blood plasma passes from the glomerulus into the:",
   "options": [
    "Loop of Henle",
    "Collecting duct",
    "Bowman's capsule",
    "Urethra"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Pressure in the glomerulus filters plasma into Bowman's capsule, forming the filtrate."
  },
  {
   "question": "Passive immunity differs from active immunity because it involves:",
   "options": [
    "The body making its own memory cells",
    "Ready-made antibodies that act immediately but briefly",
    "Vaccination in every case",
    "Lifelong protection always"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Passive immunity supplies ready-made antibodies, giving quick but short-lived protection."
  },
  {
   "question": "Bt cotton resists certain insect pests because it produces Cry proteins that:",
   "options": [
    "Make leaves invisible to insects",
    "Form pores in the insect gut after activation",
    "Stop photosynthesis in pests",
    "Act as a herbicide"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Cry proteins from Bacillus thuringiensis are activated in the insect gut and damage its lining."
  },
  {
   "question": "Parathyroid hormone mainly acts to:",
   "options": [
    "Raise blood calcium levels",
    "Lower blood glucose",
    "Increase urine sugar",
    "Reduce heart rate"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Parathyroid hormone raises blood calcium by acting on bone, kidney and intestine."
  },
  {
   "question": "In flowering plants, triple fusion produces which structure?",
   "options": [
    "Diploid zygote",
    "Haploid pollen",
    "Seed coat",
    "Triploid endosperm"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "One male gamete fuses with two polar nuclei to form triploid endosperm that nourishes the embryo."
  },
  {
   "question": "Eutrophication of a lake is mainly caused by excess:",
   "options": [
    "Oxygen",
    "Sand",
    "Sunlight alone",
    "Nitrogen and phosphorus nutrients"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Extra nitrogen and phosphorus cause algal blooms; decomposition then depletes dissolved oxygen."
  },
  {
   "question": "Prion diseases such as Creutzfeldt-Jakob disease are caused by:",
   "options": [
    "Viruses with RNA only",
    "Bacteria with plasmids",
    "Misfolded proteins without nucleic acid",
    "Fungal spores"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Prions are infectious misfolded proteins that contain no DNA or RNA."
  },
  {
   "question": "Essential amino acids are those that the human body:",
   "options": [
    "Makes from glucose easily",
    "Needs only in childhood",
    "Obtains from vitamins",
    "Cannot synthesise in sufficient amounts and must obtain from diet"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Essential amino acids must come from food because the body cannot make enough of them."
  },
  {
   "question": "During blood clotting, thrombin converts soluble fibrinogen into:",
   "options": [
    "Haemoglobin",
    "Platelets",
    "Insoluble fibrin threads",
    "Serum albumin"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Fibrin threads form a mesh that traps cells and forms the clot."
  },
  {
   "question": "In primary succession on bare rock, pioneer organisms are commonly:",
   "options": [
    "Large trees",
    "Lichens",
    "Grasses only",
    "Herbivores"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Lichens colonise bare rock first and help form soil for later species."
  }
 ],
 "envstatic": [
  {
   "question": "Which gas is the main contributor to the enhanced greenhouse effect from human activities?",
   "options": [
    "Carbon dioxide",
    "Oxygen",
    "Nitrogen",
    "Argon"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Burning fossil fuels releases large amounts of carbon dioxide, a greenhouse gas."
  },
  {
   "question": "In which layer of the atmosphere is most of the ozone layer found?",
   "options": [
    "Troposphere",
    "Stratosphere",
    "Mesosphere",
    "Exosphere"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The ozone layer lies mainly in the stratosphere and absorbs ultraviolet radiation."
  },
  {
   "question": "Which gas is released by green plants during photosynthesis?",
   "options": [
    "Carbon dioxide",
    "Nitrogen",
    "Oxygen",
    "Hydrogen"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Photosynthesis releases oxygen as a by-product."
  },
  {
   "question": "In most ecosystems, which organisms are the primary producers?",
   "options": [
    "Herbivores",
    "Decomposers",
    "Carnivores",
    "Green plants and algae"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Producers make food using sunlight, water and carbon dioxide."
  },
  {
   "question": "Which of the following is recognised as a biodiversity hotspot in India?",
   "options": [
    "Western Ghats",
    "Thar Desert",
    "Indo-Gangetic Plain",
    "Deccan Plateau"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Western Ghats have exceptionally high species richness and endemism."
  },
  {
   "question": "The Ramsar Convention is concerned with the conservation of what?",
   "options": [
    "Deserts",
    "Wetlands",
    "Glaciers",
    "Grasslands only"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Ramsar sites are wetlands of international importance."
  },
  {
   "question": "The Sundarbans is best known for which type of forest?",
   "options": [
    "Coniferous forest",
    "Thorn forest",
    "Mangrove forest",
    "Alpine forest"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Sundarbans is a large tidal mangrove forest."
  },
  {
   "question": "Acid rain is mainly caused by emissions of which gases?",
   "options": [
    "Oxygen and nitrogen",
    "Methane and argon",
    "Helium and hydrogen",
    "Sulphur dioxide and nitrogen oxides"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "These gases react in the atmosphere to form acidic compounds."
  },
  {
   "question": "Eutrophication of a lake is mainly caused by excess of what?",
   "options": [
    "Nutrients such as nitrogen and phosphorus",
    "Sand",
    "Dissolved oxygen",
    "Salt crystals"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Excess nutrients promote algal growth and deplete oxygen."
  },
  {
   "question": "Which of the following is a renewable source of energy?",
   "options": [
    "Coal",
    "Solar energy",
    "Petroleum",
    "Natural gas"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Solar energy is replenished naturally on a human timescale."
  },
  {
   "question": "The Chipko movement was primarily associated with protecting what?",
   "options": [
    "Rivers from dams only",
    "Wild animals in zoos",
    "Trees and forests",
    "Coastal fisheries"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Chipko involved people hugging trees to prevent felling."
  },
  {
   "question": "Project Tiger in India aims to conserve which animal in its natural habitat?",
   "options": [
    "Asiatic lion",
    "Indian rhinoceros",
    "Snow leopard",
    "Bengal tiger"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Project Tiger focuses on tiger reserves and habitat protection."
  },
  {
   "question": "Kaziranga National Park is especially famous for which animal?",
   "options": [
    "Indian one-horned rhinoceros",
    "Asiatic lion",
    "Red panda",
    "Indian bustard"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Kaziranga in Assam is a major stronghold of the one-horned rhinoceros."
  },
  {
   "question": "Gir National Park is the principal natural home of which animal?",
   "options": [
    "Bengal tiger",
    "Asiatic lion",
    "Indian elephant",
    "Nilgiri tahr"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Gir in Gujarat is known for Asiatic lions."
  },
  {
   "question": "Silent Valley National Park is located in which state?",
   "options": [
    "Karnataka",
    "Tamil Nadu",
    "Kerala",
    "Goa"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Silent Valley is a protected evergreen forest in Kerala."
  },
  {
   "question": "The greenhouse effect refers to what process?",
   "options": [
    "Cooling of Earth by clouds",
    "Formation of ozone",
    "Reflection of all sunlight",
    "Trapping of heat by gases in the atmosphere"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Greenhouse gases absorb outgoing infrared radiation and warm the surface."
  },
  {
   "question": "A person's carbon footprint measures what?",
   "options": [
    "Total greenhouse gas emissions caused by their activities",
    "Area of land they own",
    "Amount of carbon in their body",
    "Number of trees they plant"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "It is usually expressed as carbon dioxide equivalent."
  },
  {
   "question": "Which material is biodegradable?",
   "options": [
    "Plastic bag",
    "Vegetable peels",
    "Glass bottle",
    "Aluminium can"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Vegetable peels decompose naturally through microorganisms."
  },
  {
   "question": "Which of the following is non-biodegradable?",
   "options": [
    "Paper",
    "Cotton cloth",
    "Plastic",
    "Banana peel"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Plastic persists in the environment for a very long time."
  },
  {
   "question": "In the water cycle, liquid water changing into vapour is called what?",
   "options": [
    "Condensation",
    "Precipitation",
    "Infiltration",
    "Evaporation"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Evaporation converts surface water into water vapour."
  },
  {
   "question": "Which gas makes up the largest share of Earth's atmosphere?",
   "options": [
    "Nitrogen",
    "Oxygen",
    "Carbon dioxide",
    "Argon"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Nitrogen forms about 78 percent of dry air."
  },
  {
   "question": "Which practice helps conserve soil on sloping land?",
   "options": [
    "Overgrazing",
    "Terrace farming",
    "Burning crop residue",
    "Removing all vegetation"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Terraces slow runoff and reduce soil erosion."
  },
  {
   "question": "Composting mainly converts which waste into manure?",
   "options": [
    "Plastic waste",
    "Metal waste",
    "Organic waste",
    "Glass waste"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Microorganisms decompose organic matter during composting."
  },
  {
   "question": "Planting trees on land that was not recently forested is called what?",
   "options": [
    "Deforestation",
    "Desertification",
    "Eutrophication",
    "Afforestation"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Afforestation establishes forest cover on new land."
  },
  {
   "question": "Large-scale deforestation most directly increases which problem?",
   "options": [
    "Soil erosion",
    "Ozone formation",
    "Groundwater recharge everywhere",
    "Biodiversity"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Without tree roots and cover, soil is washed or blown away more easily."
  },
  {
   "question": "Coral bleaching is most commonly triggered by what?",
   "options": [
    "Cold sea water",
    "Unusually warm sea water",
    "Low sunlight only",
    "Excess oxygen"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Heat stress causes corals to expel their symbiotic algae."
  },
  {
   "question": "An invasive alien species is best described as what?",
   "options": [
    "A native species that migrates seasonally",
    "A species found only in zoos",
    "A non-native species that spreads and harms native ecosystems",
    "A species with no predators anywhere"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Invasive species can outcompete or prey on native species."
  },
  {
   "question": "Which organisms break down dead plants and animals in an ecosystem?",
   "options": [
    "Producers",
    "Herbivores",
    "Apex predators",
    "Decomposers"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Fungi and bacteria are important decomposers."
  },
  {
   "question": "Animals that feed directly on plants are called what?",
   "options": [
    "Herbivores or primary consumers",
    "Carnivores or secondary consumers",
    "Decomposers",
    "Producers"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Primary consumers obtain energy from producers."
  },
  {
   "question": "PM2.5 refers to particulate matter with diameter up to what size?",
   "options": [
    "2.5 millimetres",
    "2.5 micrometres",
    "25 micrometres",
    "2.5 centimetres"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Fine particles of this size can enter deep into the lungs."
  },
  {
   "question": "Chlorofluorocarbons (CFCs) were restricted mainly because they do what?",
   "options": [
    "Cause acid rain",
    "Increase soil fertility",
    "Deplete the ozone layer",
    "Absorb carbon dioxide"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "CFCs release chlorine that destroys stratospheric ozone."
  },
  {
   "question": "Which practice best reduces household water wastage?",
   "options": [
    "Keeping taps running",
    "Washing vehicles daily with a hose",
    "Using drinking water for flushing always",
    "Fixing leaking taps"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Repairing leaks prevents continuous water loss."
  },
  {
   "question": "The Paris Agreement is an international agreement dealing with what?",
   "options": [
    "Climate change",
    "Ocean fishing quotas",
    "Nuclear weapons",
    "Space exploration"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "It seeks to limit global warming and address climate impacts."
  },
  {
   "question": "Wetlands help control floods mainly by doing what?",
   "options": [
    "Blocking all rainfall",
    "Storing excess water and releasing it slowly",
    "Increasing evaporation to zero",
    "Turning water into ice"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Wetlands act as natural sponges in a landscape."
  },
  {
   "question": "Soil with a pH below 7 is described as what?",
   "options": [
    "Alkaline",
    "Neutral",
    "Acidic",
    "Saline in all cases"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "On the pH scale, values below 7 are acidic."
  },
  {
   "question": "Which fuel is a fossil fuel?",
   "options": [
    "Biogas",
    "Solar power",
    "Wind power",
    "Coal"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Coal formed from ancient plant matter over geological time."
  },
  {
   "question": "A solar eclipse occurs when what happens?",
   "options": [
    "The Moon comes between the Sun and Earth",
    "Earth comes between the Sun and Moon",
    "The Moon enters Earth's shadow",
    "The Sun comes between Earth and Moon"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "The Moon blocks sunlight reaching part of Earth."
  },
  {
   "question": "What is the SI unit of force?",
   "options": [
    "Joule",
    "Newton",
    "Watt",
    "Pascal"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Force is measured in newtons in the SI system."
  },
  {
   "question": "What is the chemical symbol for gold?",
   "options": [
    "Ag",
    "Gd",
    "Au",
    "Go"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Au comes from aurum, the Latin name for gold."
  },
  {
   "question": "How many hydrogen atoms are there in one molecule of water?",
   "options": [
    "One",
    "Three",
    "Four",
    "Two"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Water is H2O, containing two hydrogen atoms and one oxygen atom."
  },
  {
   "question": "What is the capital of Australia?",
   "options": [
    "Canberra",
    "Sydney",
    "Melbourne",
    "Perth"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Canberra is Australia's capital city."
  },
  {
   "question": "Which is the largest ocean on Earth?",
   "options": [
    "Atlantic Ocean",
    "Pacific Ocean",
    "Indian Ocean",
    "Arctic Ocean"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The Pacific is the largest and deepest ocean."
  },
  {
   "question": "Mount Everest lies in which mountain range?",
   "options": [
    "Andes",
    "Alps",
    "Himalayas",
    "Rockies"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Everest is part of the Himalayan range."
  },
  {
   "question": "Which is the largest hot desert in the world?",
   "options": [
    "Gobi",
    "Kalahari",
    "Mojave",
    "Sahara"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "The Sahara in North Africa is the largest hot desert."
  },
  {
   "question": "What is the currency of Japan?",
   "options": [
    "Yen",
    "Won",
    "Yuan",
    "Ringgit"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Japan's currency is the yen."
  },
  {
   "question": "What is the capital of Canada?",
   "options": [
    "Toronto",
    "Ottawa",
    "Vancouver",
    "Montreal"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Ottawa is Canada's capital."
  },
  {
   "question": "The Equator passes through which African country?",
   "options": [
    "Egypt",
    "South Africa",
    "Kenya",
    "Morocco"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The Equator crosses Kenya."
  },
  {
   "question": "The Tropic of Cancer passes through which Indian state?",
   "options": [
    "Kerala",
    "Punjab",
    "Himachal Pradesh",
    "Gujarat"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "The Tropic of Cancer passes through Gujarat and several other Indian states."
  },
  {
   "question": "Which is the largest Indian state by area?",
   "options": [
    "Rajasthan",
    "Madhya Pradesh",
    "Maharashtra",
    "Uttar Pradesh"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Rajasthan is India's largest state by area."
  },
  {
   "question": "Which is the smallest Indian state by area?",
   "options": [
    "Sikkim",
    "Goa",
    "Tripura",
    "Nagaland"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Goa is the smallest state by area."
  },
  {
   "question": "Which is the longest river in India?",
   "options": [
    "Yamuna",
    "Godavari",
    "Ganga",
    "Brahmaputra"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Ganga is India's longest river."
  },
  {
   "question": "What is the capital of Kerala?",
   "options": [
    "Kochi",
    "Kozhikode",
    "Thrissur",
    "Thiruvananthapuram"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Thiruvananthapuram is Kerala's capital."
  },
  {
   "question": "The Preamble to the Indian Constitution describes India as what?",
   "options": [
    "Sovereign Socialist Secular Democratic Republic",
    "Federal Capitalist Religious Monarchy",
    "Sovereign Democratic Empire",
    "Union of City States"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Preamble describes India as a Sovereign Socialist Secular Democratic Republic."
  },
  {
   "question": "Article 21 of the Indian Constitution protects which right?",
   "options": [
    "Right to property as a fundamental right",
    "Right to life and personal liberty",
    "Right to vote",
    "Right to form a political party only"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Article 21 guarantees protection of life and personal liberty."
  },
  {
   "question": "What is the normal term of the President of India?",
   "options": [
    "Four years",
    "Six years",
    "Five years",
    "Seven years"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The President holds office for a term of five years."
  },
  {
   "question": "Which House of the Indian Parliament is a permanent body and is not dissolved?",
   "options": [
    "Lok Sabha",
    "Both Houses",
    "Neither House",
    "Rajya Sabha"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Rajya Sabha members retire in rotation; the House itself is permanent."
  },
  {
   "question": "The Chief Justice of India is appointed by whom?",
   "options": [
    "President of India",
    "Prime Minister alone",
    "Lok Sabha Speaker",
    "Attorney General"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The President appoints the Chief Justice of India."
  },
  {
   "question": "Which institution is India's central bank?",
   "options": [
    "State Bank of India",
    "Reserve Bank of India",
    "NABARD",
    "SEBI"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "The RBI is India's central banking institution."
  },
  {
   "question": "What is India's national animal?",
   "options": [
    "Asiatic lion",
    "Indian elephant",
    "Bengal tiger",
    "Peacock"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The Bengal tiger is India's national animal."
  },
  {
   "question": "What is India's national bird?",
   "options": [
    "Sarus crane",
    "Great Indian bustard",
    "House sparrow",
    "Indian peacock"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Indian peacock is the national bird."
  },
  {
   "question": "What is India's national flower?",
   "options": [
    "Lotus",
    "Rose",
    "Marigold",
    "Jasmine"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "The lotus is India's national flower."
  },
  {
   "question": "What is India's national tree?",
   "options": [
    "Peepal",
    "Banyan",
    "Neem",
    "Mango"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The banyan is India's national tree."
  },
  {
   "question": "What is the currency of Bangladesh?",
   "options": [
    "Rupee",
    "Kyat",
    "Taka",
    "Riyal"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Bangladesh's currency is the taka."
  },
  {
   "question": "What is the capital of Nepal?",
   "options": [
    "Pokhara",
    "Biratnagar",
    "Lalitpur",
    "Kathmandu"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Kathmandu is Nepal's capital."
  },
  {
   "question": "The Palk Strait separates India from which country?",
   "options": [
    "Sri Lanka",
    "Maldives",
    "Myanmar",
    "Pakistan"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Palk Strait lies between India and Sri Lanka."
  },
  {
   "question": "Lakshadweep islands are located in which sea?",
   "options": [
    "Bay of Bengal",
    "Arabian Sea",
    "Red Sea",
    "Andaman Sea"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Lakshadweep lies in the Arabian Sea."
  },
  {
   "question": "The Andaman and Nicobar Islands are located in which water body region?",
   "options": [
    "Arabian Sea",
    "Persian Gulf",
    "Bay of Bengal",
    "South China Sea"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "The islands lie in the Bay of Bengal region."
  },
  {
   "question": "Which is the highest mountain peak in India?",
   "options": [
    "Nanda Devi",
    "Kamet",
    "Saltoro Kangri",
    "Kangchenjunga"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Kangchenjunga is the highest peak in India."
  },
  {
   "question": "The Thar Desert is mainly located in which state?",
   "options": [
    "Rajasthan",
    "Gujarat only",
    "Haryana only",
    "Madhya Pradesh"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Most of the Thar Desert in India lies in Rajasthan."
  },
  {
   "question": "The Deccan Plateau is mainly bordered by which hill ranges on its western and eastern sides?",
   "options": [
    "Himalayas and Vindhyas",
    "Western Ghats and Eastern Ghats",
    "Aravallis and Satpuras",
    "Nilgiris and Cardamom Hills only"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The plateau lies between the Western and Eastern Ghats."
  },
  {
   "question": "Kathakali is a classical dance-drama form originating in which state?",
   "options": [
    "Tamil Nadu",
    "Odisha",
    "Kerala",
    "Manipur"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Kathakali developed in Kerala and is known for elaborate make-up and costumes."
  },
  {
   "question": "Bharatanatyam is a classical dance form associated mainly with which state?",
   "options": [
    "Kerala",
    "Assam",
    "Gujarat",
    "Tamil Nadu"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Bharatanatyam originated in Tamil Nadu."
  },
  {
   "question": "Kathak is a classical dance form associated mainly with which region?",
   "options": [
    "Northern India",
    "Kerala",
    "Odisha",
    "Manipur"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Kathak developed in northern India."
  },
  {
   "question": "Odissi is the classical dance form of which state?",
   "options": [
    "West Bengal",
    "Odisha",
    "Bihar",
    "Andhra Pradesh"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Odissi originated in Odisha."
  },
  {
   "question": "Kuchipudi is a classical dance form from which state?",
   "options": [
    "Karnataka",
    "Maharashtra",
    "Andhra Pradesh",
    "Rajasthan"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Kuchipudi comes from Andhra Pradesh."
  },
  {
   "question": "Manipuri dance is associated with which state?",
   "options": [
    "Mizoram",
    "Nagaland",
    "Tripura",
    "Manipur"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Manipuri is the classical dance of Manipur."
  },
  {
   "question": "Mohiniyattam is a classical dance form of which state?",
   "options": [
    "Kerala",
    "Tamil Nadu",
    "Karnataka",
    "Goa"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Mohiniyattam developed in Kerala."
  },
  {
   "question": "Sattriya is a classical dance form originating in which state?",
   "options": [
    "Arunachal Pradesh",
    "Assam",
    "Meghalaya",
    "Sikkim"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Sattriya originated in Assam's monasteries."
  },
  {
   "question": "In Hindustani music, a raga is best described as what?",
   "options": [
    "A type of drum",
    "A fixed song text",
    "A melodic framework for improvisation and composition",
    "A dance costume"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "A raga provides a scale and characteristic melodic patterns."
  },
  {
   "question": "Carnatic music is the classical music tradition mainly of which region?",
   "options": [
    "Northern India",
    "Western India only",
    "North-eastern India",
    "Southern India"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Carnatic music developed in South India."
  },
  {
   "question": "The tabla is which type of musical instrument?",
   "options": [
    "Percussion instrument",
    "String instrument",
    "Wind instrument",
    "Keyboard instrument"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Tabla is a pair of hand drums."
  },
  {
   "question": "The veena is which type of instrument?",
   "options": [
    "Percussion instrument",
    "String instrument",
    "Wind instrument",
    "Electronic instrument"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "The veena is a plucked string instrument."
  },
  {
   "question": "The bansuri is traditionally made from what material?",
   "options": [
    "Brass",
    "Clay",
    "Bamboo",
    "Ivory"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "The bansuri is a bamboo transverse flute."
  },
  {
   "question": "Pattachitra painting is traditionally associated with which state?",
   "options": [
    "Punjab",
    "Kerala",
    "Himachal Pradesh",
    "Odisha"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Pattachitra is a traditional cloth-based scroll painting of Odisha."
  },
  {
   "question": "Madhubani painting is associated with the Mithila region of which state?",
   "options": [
    "Bihar",
    "Uttar Pradesh",
    "Jharkhand only",
    "West Bengal"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Madhubani art comes from Mithila in Bihar."
  },
  {
   "question": "Warli painting is a tribal art form mainly associated with which state?",
   "options": [
    "Rajasthan",
    "Maharashtra",
    "Chhattisgarh",
    "Odisha"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Warli art is associated with tribal communities in Maharashtra."
  },
  {
   "question": "Kalamkari is a traditional hand-painted or block-printed textile art of which region?",
   "options": [
    "Assam",
    "Punjab",
    "Andhra Pradesh",
    "Kerala"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Kalamkari developed in Andhra Pradesh."
  },
  {
   "question": "The Ajanta Caves are famous for what?",
   "options": [
    "Mughal palaces",
    "Jain marble temples only",
    "Stepwells",
    "Buddhist rock-cut caves and paintings"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Ajanta in Maharashtra is renowned for Buddhist cave paintings."
  },
  {
   "question": "The Kailasa Temple at Ellora is notable because it was what?",
   "options": [
    "Carved from a single rock",
    "Built entirely of wood",
    "Built on an island",
    "Made of glass and steel"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "The Kailasa Temple was excavated from one rock mass."
  },
  {
   "question": "Khajuraho temples are located in which state?",
   "options": [
    "Uttar Pradesh",
    "Madhya Pradesh",
    "Rajasthan",
    "Gujarat"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Khajuraho is in Madhya Pradesh."
  },
  {
   "question": "The Konark Sun Temple, shaped like a chariot, is in which state?",
   "options": [
    "Bihar",
    "West Bengal",
    "Odisha",
    "Andhra Pradesh"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Konark is on the Odisha coast."
  },
  {
   "question": "The Taj Mahal stands on the bank of which river?",
   "options": [
    "Ganga",
    "Godavari",
    "Narmada",
    "Yamuna"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "The Taj Mahal is beside the Yamuna at Agra."
  },
  {
   "question": "Charminar is a landmark of which city?",
   "options": [
    "Hyderabad",
    "Lucknow",
    "Jaipur",
    "Ahmedabad"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Charminar is in Hyderabad."
  },
  {
   "question": "Hampi, the former capital of the Vijayanagara Empire, is in which state?",
   "options": [
    "Tamil Nadu",
    "Karnataka",
    "Telangana",
    "Maharashtra"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Hampi is in Karnataka."
  },
  {
   "question": "Onam is the major harvest festival of which state?",
   "options": [
    "Tamil Nadu",
    "Karnataka",
    "Kerala",
    "Goa"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Onam is celebrated in Kerala and associated with King Mahabali."
  },
  {
   "question": "Pongal is a harvest festival celebrated mainly in which state?",
   "options": [
    "Kerala",
    "Punjab",
    "Assam",
    "Tamil Nadu"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Pongal is Tamil Nadu's harvest festival."
  },
  {
   "question": "Bihu is the major festival of which state?",
   "options": [
    "Assam",
    "Manipur",
    "Nagaland",
    "Mizoram"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Bihu marks the Assamese New Year and harvest seasons."
  },
  {
   "question": "Durga Puja is celebrated most prominently in which state?",
   "options": [
    "Odisha",
    "West Bengal",
    "Bihar",
    "Jharkhand"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Durga Puja is a major festival in West Bengal."
  },
  {
   "question": "Diwali is widely known as the festival of what?",
   "options": [
    "Colours",
    "Harvest only",
    "Lights",
    "Kites"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Diwali is celebrated with lamps and lights."
  },
  {
   "question": "Theyyam is a ritual art form traditionally performed in which region?",
   "options": [
    "Southern Tamil Nadu",
    "Coastal Karnataka only",
    "Goa",
    "Northern Kerala"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Theyyam is performed mainly in north Kerala."
  }
 ]
};
