/* DP MATH WORLD — SSC English question banks.
 * Batch 1 (2026-12-21): Synonyms, Antonyms — 100 each.
 * Plan: 10 topics x 100 = 1000 (Synonyms, Antonyms, One Word Substitution,
 * Idioms and Phrases, Spelling, Error Spotting, Sentence Improvement,
 * Fill in the Blanks, Active-Passive and Direct-Indirect, Para Jumbles
 * and Cloze). Each topic 30 Easy + 40 Moderate + 30 Difficult.
 * Original questions with explanations; exactly one correct option each.
 * Gated by the SSC pack (same pack as Quant and Reasoning).
 */
const SSC_ENGLISH_TOPICS = {
 "synonyms": [
 {
  "question": "Select the most appropriate synonym of the given word: CANDID",
  "options": [
   "Frank",
   "Evasive",
   "Secretive",
   "Dishonest"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Candid means honest and direct in speech. Example: She gave a candid opinion."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DETERIORATE",
  "options": [
   "Recover",
   "Decline",
   "Improve",
   "Strengthen"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Deteriorate means to become worse. Example: His health began to deteriorate."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CERTAIN",
  "options": [
   "Unlikely",
   "Unsure",
   "Sure",
   "Doubtful"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Certain means confident or definite. Example: I am certain of success."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DECEIVE",
  "options": [
   "Trust",
   "Help",
   "Warn",
   "Mislead"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Deceive means to make someone believe something false. Example: Do not deceive your friends."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ABSTRUSE",
  "options": [
   "Obscure",
   "Clear",
   "Simple",
   "Obvious"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Abstruse means difficult to understand. Example: His abstruse theory puzzled the class."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CORROBORATE",
  "options": [
   "Disprove",
   "Confirm",
   "Deny",
   "Contradict"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Corroborate means to confirm with evidence. Example: Witnesses corroborated his statement."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ADEQUATE",
  "options": [
   "Excessive",
   "Insufficient",
   "Sufficient",
   "Useless"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Adequate means enough for a particular purpose. Example: We have adequate time to finish."
 },
 {
  "question": "Select the most appropriate synonym of the given word: OBFUSCATE",
  "options": [
   "Explain",
   "Simplify",
   "Clarify",
   "Confuse"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Obfuscate means to make something unclear or confusing. Example: Technical jargon can obfuscate a simple idea."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ANCIENT",
  "options": [
   "Old",
   "New",
   "Recent",
   "Modern"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Ancient means very old. Example: We visited an ancient temple."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONVENTIONAL",
  "options": [
   "Unusual",
   "Traditional",
   "Modern",
   "Innovative"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Conventional means following usual customs or methods. Example: He prefers conventional teaching methods."
 },
 {
  "question": "Select the most appropriate synonym of the given word: EMINENT",
  "options": [
   "Obscure",
   "Unknown",
   "Famous",
   "Ordinary"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Eminent means famous and respected. Example: An eminent scientist addressed us."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONGENIAL",
  "options": [
   "Hostile",
   "Awkward",
   "Unpleasant",
   "Pleasant"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Congenial means pleasant and friendly. Example: We enjoyed a congenial atmosphere at work."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ARROGANT",
  "options": [
   "Haughty",
   "Meek",
   "Modest",
   "Humble"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Arrogant means thinking oneself better than others. Example: His arrogant tone annoyed the class."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CAPABLE",
  "options": [
   "Unskilled",
   "Competent",
   "Unable",
   "Weak"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Capable means able to do something well. Example: He is a capable leader."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONNOISSEUR",
  "options": [
   "Amateur",
   "Beginner",
   "Expert",
   "Novice"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Connoisseur means an expert judge of taste or quality. Example: He is a connoisseur of classical music."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DESPISE",
  "options": [
   "Love",
   "Admire",
   "Respect",
   "Hate"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Despise means to hate or look down on strongly. Example: I despise dishonesty."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONCILIATORY",
  "options": [
   "Appeasing",
   "Aggressive",
   "Defiant",
   "Hostile"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Conciliatory means intended to make peace or end disagreement. Example: He spoke in a conciliatory tone."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BLATANT",
  "options": [
   "Subtle",
   "Flagrant",
   "Hidden",
   "Secret"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Blatant means very obvious and offensive. Example: That was a blatant lie."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DERIVE",
  "options": [
   "Lose",
   "Waste",
   "Obtain",
   "Discard"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Derive means to get something from a source. Example: We derive benefit from reading."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ABILITY",
  "options": [
   "Fear",
   "Laziness",
   "Weakness",
   "Skill"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Ability means the power to do something well. Example: Her ability to solve sums quickly impressed everyone."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ACCURATE",
  "options": [
   "Correct",
   "Wrong",
   "Rough",
   "Vague"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Accurate means free from error. Example: Please give an accurate answer."
 },
 {
  "question": "Select the most appropriate synonym of the given word: COMPEL",
  "options": [
   "Allow",
   "Force",
   "Permit",
   "Request"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Compel means to force someone to do something. Example: Illness compelled him to rest."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ELABORATE",
  "options": [
   "Brief",
   "Simple",
   "Detailed",
   "Plain"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Elaborate means containing many careful details. Example: She gave an elaborate explanation."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ANONYMOUS",
  "options": [
   "Known",
   "Identified",
   "Famous",
   "Nameless"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Anonymous means without a known name. Example: An anonymous donor paid the fees."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BRIGHT",
  "options": [
   "Shining",
   "Dull",
   "Cloudy",
   "Dark"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Bright means giving out much light. Example: The sun is bright today."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ASSIDUOUS",
  "options": [
   "Lazy",
   "Persistent",
   "Careless",
   "Negligent"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Assiduous means working carefully and persistently. Example: Her assiduous practice improved her score."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONCISE",
  "options": [
   "Wordy",
   "Lengthy",
   "Brief",
   "Detailed"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Concise means short and clear. Example: Give a concise answer."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DANGEROUS",
  "options": [
   "Gentle",
   "Safe",
   "Harmless",
   "Risky"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Dangerous means likely to cause harm. Example: It is dangerous to cross here."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ADUMBRATE",
  "options": [
   "Outline",
   "Forget",
   "Exaggerate",
   "Hide"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Adumbrate means to give a rough outline or faint indication of. Example: The report adumbrates the main proposals."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DESTROY",
  "options": [
   "Repair",
   "Ruin",
   "Create",
   "Build"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Destroy means to damage something so badly that it no longer exists. Example: Fire can destroy a house."
 },
 {
  "question": "Select the most appropriate synonym of the given word: AGGRAVATE",
  "options": [
   "Relieve",
   "Soothe",
   "Worsen",
   "Improve"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Aggravate means to make a problem worse. Example: Scratching will aggravate the wound."
 },
 {
  "question": "Select the most appropriate synonym of the given word: COGENT",
  "options": [
   "Unclear",
   "Weak",
   "Irrelevant",
   "Convincing"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Cogent means clear and convincing, as an argument. Example: She presented a cogent argument."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DIFFICULT",
  "options": [
   "Hard",
   "Easy",
   "Simple",
   "Light"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Difficult means not easy to do or understand. Example: This question is difficult."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CASTIGATE",
  "options": [
   "Praise",
   "Criticise",
   "Honour",
   "Reward"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Castigate means to criticise severely. Example: The editorial castigated the officials."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DEPRIVE",
  "options": [
   "Give",
   "Supply",
   "Deny",
   "Provide"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Deprive means to prevent someone from having something. Example: No one should deprive children of education."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BRIEF",
  "options": [
   "Long",
   "Detailed",
   "Lengthy",
   "Short"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Brief means lasting a short time or using few words. Example: Give a brief summary."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DEFER",
  "options": [
   "Postpone",
   "Expedite",
   "Advance",
   "Complete"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Defer means to put off until a later time. Example: We had to defer the meeting."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CLEVER",
  "options": [
   "Foolish",
   "Smart",
   "Careless",
   "Slow"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Clever means quick to understand. Example: The clever student solved the puzzle."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ELIGIBLE",
  "options": [
   "Unfit",
   "Unsuitable",
   "Qualified",
   "Ineligible"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Eligible means having the right to do or receive something. Example: He is eligible for the scholarship."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CIRCUMSPECT",
  "options": [
   "Rash",
   "Reckless",
   "Careless",
   "Cautious"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Circumspect means careful after considering possible consequences. Example: Be circumspect before signing the agreement."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DISTANT",
  "options": [
   "Far",
   "Close",
   "Near",
   "Nearby"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Distant means far away. Example: He lives in a distant village."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ACCUMULATE",
  "options": [
   "Spend",
   "Gather",
   "Waste",
   "Scatter"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Accumulate means to collect gradually over time. Example: Dust began to accumulate on the shelf."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ADMIT",
  "options": [
   "Hide",
   "Refuse",
   "Confess",
   "Deny"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Admit means to accept that something is true. Example: He admitted his mistake."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CAUSTIC",
  "options": [
   "Mild",
   "Gentle",
   "Kind",
   "Sarcastic"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Caustic means bitterly critical in speech. Example: His caustic remark hurt her."
 },
 {
  "question": "Select the most appropriate synonym of the given word: COMPREHEND",
  "options": [
   "Understand",
   "Misunderstand",
   "Forget",
   "Ignore"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Comprehend means to understand fully. Example: I could not comprehend the lesson."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BENIGN",
  "options": [
   "Harmful",
   "Harmless",
   "Dangerous",
   "Malignant"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Benign means not harmful. Example: The tumour was benign."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DELIBERATE",
  "options": [
   "Accidental",
   "Unplanned",
   "Intentional",
   "Random"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Deliberate means done on purpose. Example: It was a deliberate mistake."
 },
 {
  "question": "Select the most appropriate synonym of the given word: APPARENT",
  "options": [
   "Doubtful",
   "Unclear",
   "Hidden",
   "Obvious"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Apparent means clearly visible or understood. Example: It was apparent that she was tired."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONFLAGRATION",
  "options": [
   "Inferno",
   "Flood",
   "Storm",
   "Drought"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Conflagration means a large destructive fire. Example: The conflagration destroyed the warehouse."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ASTONISH",
  "options": [
   "Disappoint",
   "Amaze",
   "Bore",
   "Ignore"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Astonish means to surprise greatly. Example: The magician's trick will astonish you."
 },
 {
  "question": "Select the most appropriate synonym of the given word: COHERENT",
  "options": [
   "Confused",
   "Disordered",
   "Logical",
   "Unclear"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Coherent means clear and logically connected. Example: Write a coherent paragraph."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONFIDENT",
  "options": [
   "Doubtful",
   "Nervous",
   "Shy",
   "Assured"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Confident means feeling sure of one's abilities. Example: She felt confident before the interview."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONTRADICT",
  "options": [
   "Oppose",
   "Support",
   "Agree",
   "Confirm"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Contradict means to say the opposite of something. Example: Do not contradict your teacher without reason."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONSPICUOUS",
  "options": [
   "Ordinary",
   "Noticeable",
   "Hidden",
   "Invisible"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Conspicuous means easy to notice. Example: She wore a conspicuous red dress."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CAPTURE",
  "options": [
   "Lose",
   "Free",
   "Catch",
   "Release"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Capture means to catch or take control of. Example: The police captured the thief."
 },
 {
  "question": "Select the most appropriate synonym of the given word: AUTHENTIC",
  "options": [
   "Artificial",
   "Fake",
   "False",
   "Genuine"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Authentic means real and true. Example: This is an authentic signature."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ACTIVE",
  "options": [
   "Busy",
   "Weak",
   "Silent",
   "Lazy"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Active means always moving or working. Example: She leads an active life."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BRAVE",
  "options": [
   "Cowardly",
   "Courageous",
   "Shy",
   "Weak"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Brave means ready to face danger. Example: The brave soldier saved the child."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CAUTIOUS",
  "options": [
   "Reckless",
   "Rash",
   "Careful",
   "Careless"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Cautious means careful to avoid danger or mistakes. Example: Be cautious while crossing the road."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BENEFICIAL",
  "options": [
   "Useless",
   "Harmful",
   "Damaging",
   "Helpful"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Beneficial means having a good effect. Example: Exercise is beneficial for health."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ARDUOUS",
  "options": [
   "Strenuous",
   "Easy",
   "Simple",
   "Effortless"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Arduous means requiring great effort. Example: It was an arduous climb."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ALACRITY",
  "options": [
   "Reluctance",
   "Eagerness",
   "Delay",
   "Laziness"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Alacrity means cheerful readiness to do something. Example: She accepted the task with alacrity."
 },
 {
  "question": "Select the most appropriate synonym of the given word: AMBIGUOUS",
  "options": [
   "Clear",
   "Obvious",
   "Unclear",
   "Certain"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Ambiguous means open to more than one meaning. Example: His ambiguous reply confused everyone."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ABANDON",
  "options": [
   "Repair",
   "Keep",
   "Build",
   "Leave"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Abandon means to leave completely. Example: They had to abandon the plan."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ACRIMONIOUS",
  "options": [
   "Bitter",
   "Polite",
   "Friendly",
   "Pleasant"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Acrimonious means bitter and angry in speech or behaviour. Example: Their acrimonious debate ended without agreement."
 },
 {
  "question": "Select the most appropriate synonym of the given word: COMPLACENT",
  "options": [
   "Dissatisfied",
   "Smug",
   "Anxious",
   "Humble"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Complacent means too pleased with oneself or one's success. Example: Do not become complacent after one success."
 },
 {
  "question": "Select the most appropriate synonym of the given word: COMPLETE",
  "options": [
   "Delay",
   "Forget",
   "Finish",
   "Start"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Complete means to finish making or doing something. Example: Complete your homework."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONTEMPLATE",
  "options": [
   "Ignore",
   "Forget",
   "Reject",
   "Consider"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Contemplate means to think deeply about something. Example: He contemplated changing his job."
 },
 {
  "question": "Select the most appropriate synonym of the given word: RECALCITRANT",
  "options": [
   "Defiant",
   "Compliant",
   "Docile",
   "Obedient"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Recalcitrant means refusing to obey authority. Example: The recalcitrant student ignored every instruction."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ANATHEMA",
  "options": [
   "Welcome",
   "Curse",
   "Praise",
   "Blessing"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Anathema means something strongly hated or cursed. Example: Corruption is anathema to good governance."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DEFEND",
  "options": [
   "Harm",
   "Attack",
   "Protect",
   "Surrender"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Defend means to protect from attack. Example: Soldiers defend the border."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONTENTIOUS",
  "options": [
   "Accepted",
   "Harmonious",
   "Peaceful",
   "Controversial"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Contentious means causing disagreement or controversy. Example: It is a contentious issue."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DELIGHT",
  "options": [
   "Joy",
   "Fear",
   "Anger",
   "Sorrow"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Delight means great pleasure. Example: The gift filled her with delight."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ALLEVIATE",
  "options": [
   "Increase",
   "Reduce",
   "Ignore",
   "Worsen"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Alleviate means to make pain or a problem less severe. Example: This medicine will alleviate the pain."
 },
 {
  "question": "Select the most appropriate synonym of the given word: AUSTERE",
  "options": [
   "Gentle",
   "Cheerful",
   "Severe",
   "Luxurious"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Austere means severe and plain in manner or style. Example: He maintained austere discipline in the hostel."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONDEMN",
  "options": [
   "Praise",
   "Approve",
   "Support",
   "Criticise"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Condemn means to express strong disapproval of. Example: Everyone condemned the attack."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ABSENT",
  "options": [
   "Missing",
   "Present",
   "Early",
   "Ready"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Absent means not present. Example: He was absent from school yesterday."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CRUCIAL",
  "options": [
   "Minor",
   "Vital",
   "Unimportant",
   "Trivial"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Crucial means extremely important. Example: This is a crucial decision."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DIMINISH",
  "options": [
   "Expand",
   "Grow",
   "Decrease",
   "Increase"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Diminish means to become or make smaller. Example: The pain will diminish soon."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CONCEAL",
  "options": [
   "Reveal",
   "Display",
   "Show",
   "Hide"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Conceal means to keep something hidden or secret. Example: Do not conceal the truth."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CALM",
  "options": [
   "Peaceful",
   "Restless",
   "Angry",
   "Noisy"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Calm means quiet and relaxed. Example: Stay calm during the exam."
 },
 {
  "question": "Select the most appropriate synonym of the given word: APATHY",
  "options": [
   "Concern",
   "Indifference",
   "Interest",
   "Enthusiasm"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Apathy means lack of interest or concern. Example: Voter apathy lowered the turnout."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DISCOVER",
  "options": [
   "Miss",
   "Hide",
   "Find",
   "Lose"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Discover means to find something for the first time. Example: Scientists discover new species every year."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DISCREET",
  "options": [
   "Loud",
   "Reckless",
   "Careless",
   "Prudent"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Discreet means careful in speech or action to avoid offence. Example: Be discreet about the matter."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DILIGENT",
  "options": [
   "Hardworking",
   "Idle",
   "Careless",
   "Lazy"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Diligent means working carefully and steadily. Example: A diligent student revises daily."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BEREFT",
  "options": [
   "Abundant",
   "Lacking",
   "Full",
   "Rich"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Bereft means deprived of or lacking something. Example: He felt bereft of hope."
 },
 {
  "question": "Select the most appropriate synonym of the given word: BELLIGERENT",
  "options": [
   "Peaceful",
   "Friendly",
   "Hostile",
   "Calm"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Belligerent means hostile and aggressive. Example: His belligerent attitude started a quarrel."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ADVERSE",
  "options": [
   "Helpful",
   "Favourable",
   "Pleasant",
   "Unfavourable"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Adverse means harmful or unfavourable. Example: Adverse weather delayed the flight."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DESCRIBE",
  "options": [
   "Explain",
   "Forget",
   "Hide",
   "Ignore"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Describe means to give details about something. Example: Describe the picture in your own words."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CREDULOUS",
  "options": [
   "Cautious",
   "Gullible",
   "Doubtful",
   "Sceptical"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Credulous means too ready to believe things. Example: A credulous person may fall for scams."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CHOOSE",
  "options": [
   "Refuse",
   "Reject",
   "Select",
   "Ignore"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Choose means to pick from options. Example: Choose the correct answer."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ABUNDANT",
  "options": [
   "Scarce",
   "Limited",
   "Rare",
   "Plentiful"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Abundant means existing in large quantities. Example: Rain is abundant in this region."
 },
 {
  "question": "Select the most appropriate synonym of the given word: EAGER",
  "options": [
   "Keen",
   "Reluctant",
   "Indifferent",
   "Unwilling"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Eager means wanting very much to do something. Example: She is eager to learn English."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ANGRY",
  "options": [
   "Polite",
   "Furious",
   "Calm",
   "Happy"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Angry means feeling strong displeasure. Example: He was angry about the delay."
 },
 {
  "question": "Select the most appropriate synonym of the given word: EPHEMERAL",
  "options": [
   "Eternal",
   "Permanent",
   "Short-lived",
   "Lasting"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Ephemeral means lasting for a very short time. Example: Fame can be ephemeral."
 },
 {
  "question": "Select the most appropriate synonym of the given word: DEDICATED",
  "options": [
   "Indifferent",
   "Careless",
   "Lazy",
   "Committed"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Dedicated means devoted to a task or purpose. Example: She is a dedicated teacher."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CAPRICIOUS",
  "options": [
   "Fickle",
   "Reliable",
   "Consistent",
   "Steady"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Capricious means changing mood or behaviour suddenly. Example: The capricious weather ruined our plans."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ARRIVE",
  "options": [
   "Depart",
   "Reach",
   "Delay",
   "Wander"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Arrive means to reach a place. Example: We will arrive at noon."
 },
 {
  "question": "Select the most appropriate synonym of the given word: CACOPHONY",
  "options": [
   "Harmony",
   "Silence",
   "Discord",
   "Melody"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Cacophony means a harsh mixture of sounds. Example: A cacophony of horns filled the street."
 },
 {
  "question": "Select the most appropriate synonym of the given word: ADVICE",
  "options": [
   "Complaint",
   "Warning",
   "Order",
   "Guidance"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Advice means suggestions that help someone decide. Example: Take advice from your teacher."
 }
],
 "antonyms": [
 {
  "question": "Select the most appropriate antonym of the given word: OPULENT",
  "options": [
   "Impoverished",
   "Wealthy",
   "Luxurious",
   "Rich"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Opulent means luxurious and wealthy; its opposite is impoverished. Example: An impoverished village contrasted with the opulent palace."
 },
 {
  "question": "Select the most appropriate antonym of the given word: BARREN",
  "options": [
   "Sterile",
   "Fertile",
   "Unproductive",
   "Empty"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Barren means unable to produce crops; its opposite is fertile. Example: Fertile fields grew wheat, while barren land grew nothing."
 },
 {
  "question": "Select the most appropriate antonym of the given word: AMPLE",
  "options": [
   "Enough",
   "Abundant",
   "Insufficient",
   "Plentiful"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Ample means more than enough; its opposite is insufficient. Example: Ample food fed everyone; insufficient portions left some hungry."
 },
 {
  "question": "Select the most appropriate antonym of the given word: HARMONY",
  "options": [
   "Peace",
   "Accord",
   "Unity",
   "Discord"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Harmony means peaceful agreement; its opposite is discord. Example: Discord divided the group that once lived in harmony."
 },
 {
  "question": "Select the most appropriate antonym of the given word: COMPULSORY",
  "options": [
   "Optional",
   "Obligatory",
   "Mandatory",
   "Required"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Compulsory means required by rule; its opposite is optional. Example: An optional subject can be skipped, but a compulsory one cannot."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CONFIDENT",
  "options": [
   "Assured",
   "Doubtful",
   "Certain",
   "Sure"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Confident means sure of oneself; its opposite is doubtful. Example: The doubtful candidate hesitated, while the confident one answered."
 },
 {
  "question": "Select the most appropriate antonym of the given word: NEGLIGENT",
  "options": [
   "Careless",
   "Inattentive",
   "Attentive",
   "Neglectful"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Negligent means failing to take proper care; its opposite is attentive. Example: An attentive guard prevented an accident, while a negligent guard missed the warning."
 },
 {
  "question": "Select the most appropriate antonym of the given word: NARROW",
  "options": [
   "Slim",
   "Thin",
   "Limited",
   "Wide"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Narrow means small in width; its opposite is wide. Example: A wide road replaced the narrow lane."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CREATE",
  "options": [
   "Destroy",
   "Build",
   "Make",
   "Produce"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Create means to bring into existence; its opposite is destroy. Example: Workers create homes; storms can destroy them."
 },
 {
  "question": "Select the most appropriate antonym of the given word: IMITATE",
  "options": [
   "Copy",
   "Originate",
   "Emulate",
   "Mimic"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Imitate means to copy someone; its opposite is originate. Example: Great artists originate styles rather than imitate others."
 },
 {
  "question": "Select the most appropriate antonym of the given word: JOYFUL",
  "options": [
   "Cheerful",
   "Happy",
   "Sorrowful",
   "Glad"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Joyful means full of joy; its opposite is sorrowful. Example: Sorrowful news ended the joyful celebration."
 },
 {
  "question": "Select the most appropriate antonym of the given word: MUNIFICENT",
  "options": [
   "Generous",
   "Giving",
   "Lavish",
   "Miserly"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Munificent means very generous; its opposite is miserly. Example: A miserly donor gave nothing, while a munificent donor funded the school."
 },
 {
  "question": "Select the most appropriate antonym of the given word: LOYAL",
  "options": [
   "Disloyal",
   "Faithful",
   "True",
   "Devoted"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Loyal means faithful to a person or cause; its opposite is disloyal. Example: A disloyal friend betrayed his loyal companion."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CONCEAL",
  "options": [
   "Disguise",
   "Reveal",
   "Cover",
   "Hide"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Conceal means to hide something; its opposite is reveal. Example: He tried to conceal the truth, but documents revealed it."
 },
 {
  "question": "Select the most appropriate antonym of the given word: APPROVE",
  "options": [
   "Support",
   "Endorse",
   "Disapprove",
   "Accept"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Approve means to accept as good; its opposite is disapprove. Example: The committee may approve the plan or disapprove it."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ARRIVE",
  "options": [
   "Come",
   "Enter",
   "Reach",
   "Depart"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Arrive means to reach a place; its opposite is depart. Example: Guests arrive at six and depart at nine."
 },
 {
  "question": "Select the most appropriate antonym of the given word: LUCID",
  "options": [
   "Confusing",
   "Clear",
   "Understandable",
   "Coherent"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Lucid means clear and easy to understand; its opposite is confusing. Example: A confusing explanation obscured a lucid idea."
 },
 {
  "question": "Select the most appropriate antonym of the given word: AUDACIOUS",
  "options": [
   "Fearless",
   "Timid",
   "Daring",
   "Bold"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Audacious means bold and daring; its opposite is timid. Example: The timid climber stayed below, while the audacious climber reached the summit."
 },
 {
  "question": "Select the most appropriate antonym of the given word: HOSTILE",
  "options": [
   "Aggressive",
   "Unfriendly",
   "Friendly",
   "Antagonistic"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Hostile means unfriendly; its opposite is friendly. Example: A friendly welcome replaced the hostile stare."
 },
 {
  "question": "Select the most appropriate antonym of the given word: GENUINE",
  "options": [
   "Authentic",
   "True",
   "Real",
   "Fake"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Genuine means real and authentic; its opposite is fake. Example: The fake certificate was rejected and the genuine one was accepted."
 },
 {
  "question": "Select the most appropriate antonym of the given word: MUNDANE",
  "options": [
   "Extraordinary",
   "Routine",
   "Dull",
   "Ordinary"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Mundane means ordinary and dull; its opposite is extraordinary. Example: An extraordinary journey broke the mundane routine."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CAPRICIOUS",
  "options": [
   "Fickle",
   "Steady",
   "Changeable",
   "Unpredictable"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Capricious means suddenly changing; its opposite is steady. Example: A steady policy replaced capricious decisions."
 },
 {
  "question": "Select the most appropriate antonym of the given word: OBEDIENT",
  "options": [
   "Submissive",
   "Dutiful",
   "Disobedient",
   "Compliant"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Obedient means willing to obey; its opposite is disobedient. Example: A disobedient child ignored the rules, while an obedient child followed them."
 },
 {
  "question": "Select the most appropriate antonym of the given word: FAMOUS",
  "options": [
   "Popular",
   "Well-Known",
   "Celebrated",
   "Unknown"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Famous means known by many people; its opposite is unknown. Example: An unknown singer became famous overnight."
 },
 {
  "question": "Select the most appropriate antonym of the given word: BENEVOLENT",
  "options": [
   "Malevolent",
   "Generous",
   "Kind",
   "Charitable"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Benevolent means kind and generous; its opposite is malevolent. Example: A malevolent ruler harmed people, while a benevolent ruler helped them."
 },
 {
  "question": "Select the most appropriate antonym of the given word: DELICATE",
  "options": [
   "Fragile",
   "Robust",
   "Fine",
   "Sensitive"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Delicate means easily damaged; its opposite is robust. Example: The robust machine survived, but the delicate instrument broke."
 },
 {
  "question": "Select the most appropriate antonym of the given word: RURAL",
  "options": [
   "Countryside",
   "Rustic",
   "Urban",
   "Agricultural"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Rural means relating to the countryside; its opposite is urban. Example: Urban traffic differs from rural calm."
 },
 {
  "question": "Select the most appropriate antonym of the given word: SHALLOW",
  "options": [
   "Slight",
   "Superficial",
   "Trivial",
   "Deep"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Shallow means not deep; its opposite is deep. Example: The shallow end is safe, but the deep end is not."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ACCEPT",
  "options": [
   "Reject",
   "Receive",
   "Admit",
   "Take"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Accept means to receive willingly; its opposite is reject. Example: He chose to reject the offer rather than accept it."
 },
 {
  "question": "Select the most appropriate antonym of the given word: FREQUENT",
  "options": [
   "Common",
   "Rare",
   "Repeated",
   "Regular"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Frequent means happening often; its opposite is rare. Example: Rare visits replaced their frequent meetings."
 },
 {
  "question": "Select the most appropriate antonym of the given word: EPHEMERAL",
  "options": [
   "Fleeting",
   "Short-Lived",
   "Enduring",
   "Temporary"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Ephemeral means lasting a very short time; its opposite is enduring. Example: An enduring friendship outlived ephemeral fame."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ELOQUENT",
  "options": [
   "Expressive",
   "Persuasive",
   "Fluent",
   "Inarticulate"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Eloquent means fluent and persuasive in speech; its opposite is inarticulate. Example: An inarticulate speaker struggled, while an eloquent speaker persuaded the audience."
 },
 {
  "question": "Select the most appropriate antonym of the given word: VIVID",
  "options": [
   "Dull",
   "Bright",
   "Clear",
   "Lively"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Vivid means bright and clear; its opposite is dull. Example: Dull colours faded beside the vivid painting."
 },
 {
  "question": "Select the most appropriate antonym of the given word: PERMANENT",
  "options": [
   "Enduring",
   "Temporary",
   "Lasting",
   "Stable"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Permanent means lasting for a long time; its opposite is temporary. Example: This temporary arrangement is not permanent."
 },
 {
  "question": "Select the most appropriate antonym of the given word: DEFIANT",
  "options": [
   "Resistant",
   "Disobedient",
   "Obedient",
   "Rebellious"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Defiant means resisting authority; its opposite is obedient. Example: Obedient students followed the order, while defiant students challenged it."
 },
 {
  "question": "Select the most appropriate antonym of the given word: SINCERE",
  "options": [
   "Heartfelt",
   "Genuine",
   "Honest",
   "Dishonest"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Sincere means honest in feeling; its opposite is dishonest. Example: A dishonest excuse replaced a sincere apology."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CANDID",
  "options": [
   "Evasive",
   "Direct",
   "Frank",
   "Honest"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Candid means frank and honest; its opposite is evasive. Example: Evasive answers hid the truth, but a candid reply revealed it."
 },
 {
  "question": "Select the most appropriate antonym of the given word: FRUGAL",
  "options": [
   "Economical",
   "Extravagant",
   "Sparing",
   "Thrifty"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Frugal means careful with money; its opposite is extravagant. Example: An extravagant buyer wasted money, while a frugal buyer saved."
 },
 {
  "question": "Select the most appropriate antonym of the given word: OBSOLETE",
  "options": [
   "Old-Fashioned",
   "Outdated",
   "Current",
   "Antiquated"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Obsolete means no longer used; its opposite is current. Example: Current software replaced the obsolete program."
 },
 {
  "question": "Select the most appropriate antonym of the given word: PRUDENT",
  "options": [
   "Careful",
   "Wise",
   "Sensible",
   "Reckless"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Prudent means wise and careful; its opposite is reckless. Example: Reckless spending ruined his prudent savings plan."
 },
 {
  "question": "Select the most appropriate antonym of the given word: TIMID",
  "options": [
   "Bold",
   "Shy",
   "Fearful",
   "Nervous"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Timid means shy and fearful; its opposite is bold. Example: The bold speaker addressed the crowd, while the timid student stayed silent."
 },
 {
  "question": "Select the most appropriate antonym of the given word: COMBINE",
  "options": [
   "Join",
   "Separate",
   "Unite",
   "Merge"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Combine means to join together; its opposite is separate. Example: Combine the ingredients; do not separate them."
 },
 {
  "question": "Select the most appropriate antonym of the given word: PARSIMONIOUS",
  "options": [
   "Thrifty",
   "Miserly",
   "Generous",
   "Stingy"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Parsimonious means unwilling to spend money; its opposite is generous. Example: A generous host served plenty, while a parsimonious host counted every rupee."
 },
 {
  "question": "Select the most appropriate antonym of the given word: FLEXIBLE",
  "options": [
   "Adaptable",
   "Pliable",
   "Bendable",
   "Rigid"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Flexible means easily bent or changed; its opposite is rigid. Example: Rigid plastic broke, while flexible rubber bent."
 },
 {
  "question": "Select the most appropriate antonym of the given word: OBSTINATE",
  "options": [
   "Yielding",
   "Stubborn",
   "Determined",
   "Inflexible"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Obstinate means stubbornly refusing to change; its opposite is yielding. Example: The yielding negotiator compromised, while the obstinate one refused."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ASCEND",
  "options": [
   "Rise",
   "Descend",
   "Go Up",
   "Climb"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Ascend means to go up; its opposite is descend. Example: The balloon will ascend, then descend slowly."
 },
 {
  "question": "Select the most appropriate antonym of the given word: GENEROUS",
  "options": [
   "Charitable",
   "Giving",
   "Stingy",
   "Kind"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Generous means willing to give freely; its opposite is stingy. Example: The stingy man refused help, while generous neighbours donated."
 },
 {
  "question": "Select the most appropriate antonym of the given word: VACANT",
  "options": [
   "Unfilled",
   "Empty",
   "Available",
   "Occupied"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Vacant means empty and available; its opposite is occupied. Example: The occupied seat was unavailable, but the vacant seat was free."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ADMIT",
  "options": [
   "Deny",
   "Acknowledge",
   "Confess",
   "Accept"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Admit means to confess or acknowledge; its opposite is deny. Example: He would not admit his mistake; he chose to deny it."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ACTIVE",
  "options": [
   "Busy",
   "Inactive",
   "Lively",
   "Energetic"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Active means engaged in action; its opposite is inactive. Example: Active members attend meetings; inactive members rarely come."
 },
 {
  "question": "Select the most appropriate antonym of the given word: INTREPID",
  "options": [
   "Brave",
   "Adventurous",
   "Fearful",
   "Bold"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Intrepid means fearless and adventurous; its opposite is fearful. Example: A fearful traveller turned back, while an intrepid explorer continued."
 },
 {
  "question": "Select the most appropriate antonym of the given word: MELANCHOLY",
  "options": [
   "Sad",
   "Depressed",
   "Gloomy",
   "Cheerful"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Melancholy means sad and gloomy; its opposite is cheerful. Example: Cheerful music lifted her melancholy mood."
 },
 {
  "question": "Select the most appropriate antonym of the given word: SKEPTICAL",
  "options": [
   "Believing",
   "Questioning",
   "Doubtful",
   "Suspicious"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Skeptical means doubtful about claims; its opposite is believing. Example: A believing audience accepted the claim, while a skeptical listener demanded proof."
 },
 {
  "question": "Select the most appropriate antonym of the given word: VERBOSE",
  "options": [
   "Wordy",
   "Concise",
   "Lengthy",
   "Talkative"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Verbose means using too many words; its opposite is concise. Example: A concise summary replaced the verbose report."
 },
 {
  "question": "Select the most appropriate antonym of the given word: FIERCE",
  "options": [
   "Ferocious",
   "Intense",
   "Mild",
   "Violent"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Fierce means violent or intense; its opposite is mild. Example: A mild breeze replaced the fierce storm."
 },
 {
  "question": "Select the most appropriate antonym of the given word: PROFOUND",
  "options": [
   "Deep",
   "Thoughtful",
   "Intense",
   "Superficial"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Profound means deep and intense; its opposite is superficial. Example: A superficial answer ignored the profound question."
 },
 {
  "question": "Select the most appropriate antonym of the given word: OBSCURE",
  "options": [
   "Clear",
   "Unknown",
   "Vague",
   "Hidden"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Obscure means hard to understand or not well known; its opposite is clear. Example: Clear instructions removed the obscure wording."
 },
 {
  "question": "Select the most appropriate antonym of the given word: RELUCTANT",
  "options": [
   "Unwilling",
   "Eager",
   "Resistant",
   "Hesitant"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Reluctant means unwilling to do something; its opposite is eager. Example: Eager volunteers stepped forward; reluctant ones waited."
 },
 {
  "question": "Select the most appropriate antonym of the given word: MODERATE",
  "options": [
   "Reasonable",
   "Average",
   "Excessive",
   "Mild"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Moderate means not extreme; its opposite is excessive. Example: Excessive exercise harmed him; moderate exercise helped."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ENIGMATIC",
  "options": [
   "Cryptic",
   "Puzzling",
   "Mysterious",
   "Obvious"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Enigmatic means mysterious and puzzling; its opposite is obvious. Example: An obvious clue solved the enigmatic message."
 },
 {
  "question": "Select the most appropriate antonym of the given word: HASTY",
  "options": [
   "Careful",
   "Hurried",
   "Quick",
   "Rash"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Hasty means done in a hurry; its opposite is careful. Example: Careful planning avoided a hasty decision."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ABUNDANT",
  "options": [
   "Plentiful",
   "Scarce",
   "Copious",
   "Ample"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Abundant means present in large quantity; its opposite is scarce. Example: Water is scarce here, not abundant."
 },
 {
  "question": "Select the most appropriate antonym of the given word: INNOCENT",
  "options": [
   "Pure",
   "Blameless",
   "Guilty",
   "Harmless"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Innocent means not guilty of a crime; its opposite is guilty. Example: The guilty person was punished and the innocent person was freed."
 },
 {
  "question": "Select the most appropriate antonym of the given word: COMPLICATED",
  "options": [
   "Difficult",
   "Intricate",
   "Complex",
   "Simple"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Complicated means hard to understand; its opposite is simple. Example: She explained the complicated rule in simple words."
 },
 {
  "question": "Select the most appropriate antonym of the given word: BRAVE",
  "options": [
   "Cowardly",
   "Bold",
   "Heroic",
   "Fearless"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Brave means not afraid; its opposite is cowardly. Example: A cowardly guard fled, unlike the brave soldier."
 },
 {
  "question": "Select the most appropriate antonym of the given word: VICTORY",
  "options": [
   "Success",
   "Defeat",
   "Triumph",
   "Win"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Victory means success in a contest; its opposite is defeat. Example: After years of defeat, the team finally celebrated victory."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ANCIENT",
  "options": [
   "Old",
   "Historic",
   "Modern",
   "Antique"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Ancient means very old; its opposite is modern. Example: Modern buildings replaced the ancient walls."
 },
 {
  "question": "Select the most appropriate antonym of the given word: RAPID",
  "options": [
   "Fast",
   "Quick",
   "Swift",
   "Slow"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Rapid means very fast; its opposite is slow. Example: The rapid train slowed to a slow crawl near the station."
 },
 {
  "question": "Select the most appropriate antonym of the given word: EXPAND",
  "options": [
   "Contract",
   "Enlarge",
   "Extend",
   "Stretch"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Expand means to become larger; its opposite is contract. Example: Metal expands when heated and contracts when cooled."
 },
 {
  "question": "Select the most appropriate antonym of the given word: VIOLENT",
  "options": [
   "Brutal",
   "Gentle",
   "Fierce",
   "Aggressive"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Violent means using physical force; its opposite is gentle. Example: Gentle words calmed the violent crowd."
 },
 {
  "question": "Select the most appropriate antonym of the given word: FRAGILE",
  "options": [
   "Weak",
   "Breakable",
   "Sturdy",
   "Delicate"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Fragile means easily broken; its opposite is sturdy. Example: A sturdy box protected the fragile glass."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CAPTURE",
  "options": [
   "Catch",
   "Seize",
   "Arrest",
   "Release"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Capture means to catch and hold; its opposite is release. Example: Police capture a suspect, though a court may release him."
 },
 {
  "question": "Select the most appropriate antonym of the given word: WARY",
  "options": [
   "Trusting",
   "Cautious",
   "Alert",
   "Suspicious"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Wary means cautious about possible danger; its opposite is trusting. Example: A trusting child believed the stranger, while a wary adult questioned him."
 },
 {
  "question": "Select the most appropriate antonym of the given word: IMPECCABLE",
  "options": [
   "Perfect",
   "Flawed",
   "Faultless",
   "Spotless"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Impeccable means perfect and faultless; its opposite is flawed. Example: A flawed draft needed correction, while an impeccable draft needed none."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CERTAIN",
  "options": [
   "Sure",
   "Confident",
   "Uncertain",
   "Definite"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Certain means completely sure; its opposite is uncertain. Example: Uncertain about the result, he was not certain of success."
 },
 {
  "question": "Select the most appropriate antonym of the given word: POLITE",
  "options": [
   "Courteous",
   "Respectful",
   "Civil",
   "Rude"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Polite means well-mannered; its opposite is rude. Example: A rude reply offended the polite guest."
 },
 {
  "question": "Select the most appropriate antonym of the given word: GREGARIOUS",
  "options": [
   "Solitary",
   "Outgoing",
   "Friendly",
   "Sociable"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Gregarious means sociable and fond of company; its opposite is solitary. Example: A solitary writer avoided parties, while a gregarious host loved them."
 },
 {
  "question": "Select the most appropriate antonym of the given word: METICULOUS",
  "options": [
   "Precise",
   "Careless",
   "Detailed",
   "Thorough"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Meticulous means very careful and precise; its opposite is careless. Example: Careless checking missed errors, while meticulous checking found them."
 },
 {
  "question": "Select the most appropriate antonym of the given word: PATIENT",
  "options": [
   "Enduring",
   "Calm",
   "Impatient",
   "Tolerant"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Patient means able to wait calmly; its opposite is impatient. Example: Impatient drivers honked, while patient ones waited."
 },
 {
  "question": "Select the most appropriate antonym of the given word: TRANSPARENT",
  "options": [
   "See-Through",
   "Clear",
   "Visible",
   "Opaque"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Transparent means allowing light to pass through; its opposite is opaque. Example: Opaque curtains blocked the light, unlike transparent glass."
 },
 {
  "question": "Select the most appropriate antonym of the given word: SCRUPULOUS",
  "options": [
   "Unethical",
   "Conscientious",
   "Principled",
   "Honest"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Scrupulous means honest and principled; its opposite is unethical. Example: An unethical trader cheated, while a scrupulous trader dealt fairly."
 },
 {
  "question": "Select the most appropriate antonym of the given word: SAFE",
  "options": [
   "Harmless",
   "Dangerous",
   "Secure",
   "Protected"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Safe means free from danger; its opposite is dangerous. Example: A dangerous road is not safe at night."
 },
 {
  "question": "Select the most appropriate antonym of the given word: PLACID",
  "options": [
   "Serene",
   "Calm",
   "Agitated",
   "Peaceful"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Placid means calm and peaceful; its opposite is agitated. Example: Agitated water disturbed the placid lake."
 },
 {
  "question": "Select the most appropriate antonym of the given word: MINOR",
  "options": [
   "Lesser",
   "Secondary",
   "Small",
   "Major"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Minor means less important; its opposite is major. Example: A major repair is needed, not a minor adjustment."
 },
 {
  "question": "Select the most appropriate antonym of the given word: DILATORY",
  "options": [
   "Prompt",
   "Slow",
   "Delaying",
   "Tardy"
  ],
  "correct": 0,
  "difficulty": "difficult",
  "explanation": "Dilatory means slow to act; its opposite is prompt. Example: A prompt reply solved the issue; a dilatory reply delayed it."
 },
 {
  "question": "Select the most appropriate antonym of the given word: EARNEST",
  "options": [
   "Serious",
   "Insincere",
   "Sincere",
   "Determined"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Earnest means serious and sincere; its opposite is insincere. Example: An insincere apology sounded false; an earnest one convinced her."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ORDINARY",
  "options": [
   "Usual",
   "Common",
   "Remarkable",
   "Normal"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Ordinary means usual and not special; its opposite is remarkable. Example: Her remarkable talent stood out from ordinary performance."
 },
 {
  "question": "Select the most appropriate antonym of the given word: INDOLENT",
  "options": [
   "Sluggish",
   "Lazy",
   "Idle",
   "Industrious"
  ],
  "correct": 3,
  "difficulty": "difficult",
  "explanation": "Indolent means lazy and avoiding work; its opposite is industrious. Example: Industrious workers finished early, while indolent workers delayed."
 },
 {
  "question": "Select the most appropriate antonym of the given word: DILIGENT",
  "options": [
   "Lazy",
   "Careful",
   "Hardworking",
   "Industrious"
  ],
  "correct": 0,
  "difficulty": "easy",
  "explanation": "Diligent means hardworking and careful; its opposite is lazy. Example: Lazy students copied, while diligent ones practised daily."
 },
 {
  "question": "Select the most appropriate antonym of the given word: KEEN",
  "options": [
   "Interested",
   "Indifferent",
   "Eager",
   "Enthusiastic"
  ],
  "correct": 1,
  "difficulty": "moderate",
  "explanation": "Keen means eager and interested; its opposite is indifferent. Example: Indifferent students ignored the lesson, while keen students asked questions."
 },
 {
  "question": "Select the most appropriate antonym of the given word: HAPHAZARD",
  "options": [
   "Random",
   "Careless",
   "Systematic",
   "Unplanned"
  ],
  "correct": 2,
  "difficulty": "difficult",
  "explanation": "Haphazard means random and unplanned; its opposite is systematic. Example: A systematic search found the keys; a haphazard search missed them."
 },
 {
  "question": "Select the most appropriate antonym of the given word: INCLUDE",
  "options": [
   "Add",
   "Contain",
   "Involve",
   "Exclude"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Include means to contain as a part; its opposite is exclude. Example: The list includes teachers but excludes students."
 },
 {
  "question": "Select the most appropriate antonym of the given word: CRUEL",
  "options": [
   "Kind",
   "Harsh",
   "Brutal",
   "Merciless"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Cruel means causing suffering; its opposite is kind. Example: A kind teacher helped, while a cruel one punished unfairly."
 },
 {
  "question": "Select the most appropriate antonym of the given word: RESILIENT",
  "options": [
   "Flexible",
   "Fragile",
   "Adaptable",
   "Tough"
  ],
  "correct": 1,
  "difficulty": "difficult",
  "explanation": "Resilient means able to recover quickly; its opposite is fragile. Example: A fragile plant died, while a resilient plant recovered after drought."
 },
 {
  "question": "Select the most appropriate antonym of the given word: YIELD",
  "options": [
   "Surrender",
   "Submit",
   "Resist",
   "Give In"
  ],
  "correct": 2,
  "difficulty": "moderate",
  "explanation": "Yield means to surrender; its opposite is resist. Example: The soldiers refused to yield and chose to resist."
 },
 {
  "question": "Select the most appropriate antonym of the given word: BEGIN",
  "options": [
   "Initiate",
   "Commence",
   "Start",
   "End"
  ],
  "correct": 3,
  "difficulty": "easy",
  "explanation": "Begin means to start; its opposite is end. Example: Classes begin at nine and end at three."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ATTRACT",
  "options": [
   "Repel",
   "Entice",
   "Lure",
   "Draw"
  ],
  "correct": 0,
  "difficulty": "moderate",
  "explanation": "Attract means to draw towards; its opposite is repel. Example: Magnets attract iron but repel similar poles."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ARROGANT",
  "options": [
   "Conceited",
   "Humble",
   "Proud",
   "Haughty"
  ],
  "correct": 1,
  "difficulty": "easy",
  "explanation": "Arrogant means excessively proud; its opposite is humble. Example: The humble leader listened, unlike the arrogant manager."
 },
 {
  "question": "Select the most appropriate antonym of the given word: WEAK",
  "options": [
   "Feeble",
   "Frail",
   "Strong",
   "Powerless"
  ],
  "correct": 2,
  "difficulty": "easy",
  "explanation": "Weak means lacking strength; its opposite is strong. Example: A strong rope held where a weak thread snapped."
 },
 {
  "question": "Select the most appropriate antonym of the given word: ADVANCE",
  "options": [
   "Progress",
   "Proceed",
   "Move Forward",
   "Retreat"
  ],
  "correct": 3,
  "difficulty": "moderate",
  "explanation": "Advance means to move forward; its opposite is retreat. Example: Troops advance at dawn and retreat at dusk."
 }
]
};
