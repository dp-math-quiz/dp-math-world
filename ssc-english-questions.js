/* DP MATH WORLD — SSC English question banks.
 * Batch 1 (2026-12-21): Synonyms, Antonyms — 100 each.
 * Batch 2 (2026-12-21): One Word Substitution, Idioms and Phrases — 100 each.
 * Batch 3 (2026-12-21): Spelling, Error Spotting — 100 each.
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
 ],
 "oneword": [
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person travelling on foot",
   "options": [
    "Pedestrian",
    "Passenger",
    "Motorist",
    "Cyclist"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Pedestrian means a person walking along a road. Example: Every pedestrian should use the zebra crossing."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A political leader who appeals to emotions and prejudices",
   "options": [
    "Statesman",
    "Demagogue",
    "Diplomat",
    "Arbitrator"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Demagogue means a leader who appeals to popular desires and prejudices. Example: The demagogue stirred the crowd with false promises."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A place where bees are kept",
   "options": [
    "Kennel",
    "Stable",
    "Apiary",
    "Aviary"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Apiary means a place where bees are kept. Example: Honey was collected from the apiary behind the farm."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A place where wild animals are kept for public viewing",
   "options": [
    "Museum",
    "Aquarium",
    "Aviary",
    "Zoo"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Zoo means a place where animals are kept for people to see. Example: Children saw a tiger at the zoo."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government by the wealthy class",
   "options": [
    "Plutocracy",
    "Monarchy",
    "Aristocracy",
    "Democracy"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Plutocracy means government by the wealthy. Example: Critics called the system a plutocracy."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: An extreme fear of enclosed or confined spaces",
   "options": [
    "Xenophobia",
    "Claustrophobia",
    "Agoraphobia",
    "Acrophobia"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Claustrophobia means an extreme fear of confined spaces. Example: Her claustrophobia made lifts unbearable."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A thing belonging to a period other than the one in which it exists",
   "options": [
    "Contemporary",
    "Chronology",
    "Anachronism",
    "Simultaneous"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Anachronism means a thing out of its proper time period. Example: A mobile phone in a medieval film is an anachronism."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who is new and inexperienced in a job",
   "options": [
    "Mentor",
    "Expert",
    "Veteran",
    "Novice"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Novice means a person new to a job or activity. Example: The novice teacher was guided by senior colleagues."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A disease that spreads rapidly among many people in an area",
   "options": [
    "Epidemic",
    "Endemic",
    "Allergy",
    "Genetic disorder"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Epidemic means a widespread occurrence of a disease in a community. Example: The epidemic forced schools to close for a week."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Fit and safe to drink",
   "options": [
    "Soluble",
    "Potable",
    "Portable",
    "Edible"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Potable means safe to drink. Example: Villagers need potable water every day."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government controlled by officials and departments",
   "options": [
    "Plutocracy",
    "Autocracy",
    "Bureaucracy",
    "Meritocracy"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Bureaucracy means a system of government by state officials. Example: Excessive bureaucracy delayed the project."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The scientific study of insects",
   "options": [
    "Etymology",
    "Ornithology",
    "Ichthyology",
    "Entomology"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Entomology means the scientific study of insects. Example: Entomology explains the life cycle of butterflies."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which is never wrong or makes no mistakes",
   "options": [
    "Infallible",
    "Indefatigable",
    "Inevitable",
    "Irrevocable"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Infallible means incapable of making mistakes. Example: No leader is infallible."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government by a king or queen",
   "options": [
    "Republic",
    "Monarchy",
    "Anarchy",
    "Democracy"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Monarchy means government by a king or queen. Example: Britain is a constitutional monarchy."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person appointed to settle a dispute between two parties",
   "options": [
    "Defendant",
    "Witness",
    "Arbitrator",
    "Plaintiff"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Arbitrator means a person chosen to settle a dispute. Example: Both sides accepted the arbitrator's decision."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who leaves his own country to settle in another",
   "options": [
    "Tourist",
    "Nomad",
    "Immigrant",
    "Emigrant"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Emigrant means a person who leaves his country to live elsewhere. Example: The emigrant sent money home every month."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A large cage or building where birds are kept",
   "options": [
    "Aviary",
    "Apiary",
    "Terrarium",
    "Aquarium"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Aviary means a large cage or building for keeping birds. Example: The aviary housed parrots and peacocks."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The scientific study of plants",
   "options": [
    "Geology",
    "Botany",
    "Astronomy",
    "Zoology"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Botany means the scientific study of plants. Example: She chose botany to learn how plants grow."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The killing of a king",
   "options": [
    "Fratricide",
    "Matricide",
    "Regicide",
    "Suicide"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Regicide means the killing of a king. Example: The play ends with the regicide of the old king."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which is forbidden by law",
   "options": [
    "Customary",
    "Moral",
    "Legal",
    "Illegal"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Illegal means forbidden by law. Example: It is illegal to drive without a licence."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government by religious leaders or priests",
   "options": [
    "Theocracy",
    "Aristocracy",
    "Bureaucracy",
    "Democracy"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Theocracy means government by religious leaders. Example: In a theocracy, religious law guides the state."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A period of ten years",
   "options": [
    "Millennium",
    "Decade",
    "Fortnight",
    "Century"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Decade means a period of ten years. Example: The school celebrated a decade of service."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: An extreme fear or hatred of foreigners",
   "options": [
    "Pyrophobia",
    "Claustrophobia",
    "Xenophobia",
    "Hydrophobia"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Xenophobia means dislike of or prejudice against foreigners. Example: Xenophobia harms harmony in a diverse society."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The scientific study of birds",
   "options": [
    "Mammalogy",
    "Herpetology",
    "Entomology",
    "Ornithology"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Ornithology means the scientific study of birds. Example: Ornithology was his favourite branch of zoology."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person with an uncontrollable urge to set fires",
   "options": [
    "Pyromaniac",
    "Kleptomaniac",
    "Somnambulist",
    "Megalomaniac"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Pyromaniac means a person with an irresistible impulse to start fires. Example: The pyromaniac was caught near the warehouse."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A sentimental longing for the past",
   "options": [
    "Melancholy",
    "Nostalgia",
    "Insomnia",
    "Amnesia"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Nostalgia means a sentimental longing for the past. Example: Old photographs filled her with nostalgia."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: An expert judge in matters of art, food or taste",
   "options": [
    "Pedant",
    "Dilettante",
    "Connoisseur",
    "Charlatan"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Connoisseur means an expert judge in matters of taste. Example: A connoisseur of tea can identify its region by flavour."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which cannot be corrected or reformed",
   "options": [
    "Illegible",
    "Invisible",
    "Inaudible",
    "Incorrigible"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Incorrigible means not able to be corrected or reformed. Example: The incorrigible liar was not trusted by anyone."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government or advancement based on ability and talent",
   "options": [
    "Meritocracy",
    "Bureaucracy",
    "Aristocracy",
    "Autocracy"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Meritocracy means a system where people advance on ability and talent. Example: A meritocracy rewards competence over birth."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who is unable to pay his debts",
   "options": [
    "Millionaire",
    "Bankrupt",
    "Creditor",
    "Investor"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Bankrupt means unable to pay debts owed. Example: The company went bankrupt after heavy losses."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The art of beautiful handwriting",
   "options": [
    "Typography",
    "Cartography",
    "Calligraphy",
    "Stenography"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Calligraphy means decorative handwriting or lettering. Example: She learned calligraphy to write invitation cards."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: An imagined place or society that is perfect",
   "options": [
    "Empire",
    "Republic",
    "Dystopia",
    "Utopia"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Utopia means an imagined perfect place or society. Example: The novel describes a utopia without poverty."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who remains indifferent to pleasure and pain",
   "options": [
    "Stoic",
    "Cynic",
    "Epicurean",
    "Hedonist"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Stoic means a person who endures pleasure and pain without complaint. Example: He remained stoic during the long illness."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A long speech by one person in a play or conversation",
   "options": [
    "Chorus",
    "Monologue",
    "Debate",
    "Dialogue"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Monologue means a long speech by one person. Example: The actor delivered a moving monologue."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who compiles dictionaries",
   "options": [
    "Calligrapher",
    "Cartographer",
    "Lexicographer",
    "Biographer"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Lexicographer means a person who compiles dictionaries. Example: A lexicographer decides which words enter a dictionary."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which cannot be changed or reversed",
   "options": [
    "Irreparable",
    "Inaccessible",
    "Intangible",
    "Irrevocable"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Irrevocable means not able to be changed, reversed or recovered. Example: Once submitted, the decision is irrevocable."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A speech delivered without prior preparation",
   "options": [
    "Extempore",
    "Monologue",
    "Manuscript",
    "Dialogue"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Extempore means spoken without preparation. Example: He gave an extempore speech on cleanliness."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which cannot be defeated",
   "options": [
    "Fragile",
    "Invincible",
    "Mortal",
    "Vulnerable"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Invincible means too powerful to be defeated. Example: The team seemed invincible throughout the tournament."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The study of human societies, cultures and their development",
   "options": [
    "Philosophy",
    "Archaeology",
    "Anthropology",
    "Psychology"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Anthropology means the study of human societies and cultures. Example: Anthropology helps us understand tribal customs."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who lives alone and avoids society",
   "options": [
    "Gregarious",
    "Extrovert",
    "Socialite",
    "Recluse"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Recluse means a person who lives a solitary life. Example: The recluse rarely left his mountain cabin."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who loves mankind and helps others generously",
   "options": [
    "Philanthropist",
    "Patriot",
    "Misanthropist",
    "Optimist"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Philanthropist means a person who helps others, especially by giving money. Example: The philanthropist donated funds for a new hospital."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who is uncertain whether God exists",
   "options": [
    "Atheist",
    "Agnostic",
    "Fanatic",
    "Theist"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Agnostic means a person who believes nothing can be known about God's existence. Example: The agnostic neither affirmed nor denied God's existence."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person able to do many different things well",
   "options": [
    "Novice",
    "Specialist",
    "Versatile",
    "Amateur"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Versatile means able to adapt to many different functions or activities. Example: She is a versatile singer who performs in several styles."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who hates or is prejudiced against women",
   "options": [
    "Altruist",
    "Misandrist",
    "Philanthropist",
    "Misogynist"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Misogynist means a person who hates or is prejudiced against women. Example: The misogynist opposed women's education."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who eats only plant-based food",
   "options": [
    "Vegetarian",
    "Cannibal",
    "Omnivore",
    "Carnivore"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Vegetarian means a person who does not eat meat. Example: As a vegetarian, she ordered a paneer dish."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who repairs shoes",
   "options": [
    "Carpenter",
    "Cobbler",
    "Plumber",
    "Tailor"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Cobbler means a person who repairs shoes. Example: The cobbler stitched my torn sandal."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who walks in his sleep",
   "options": [
    "Dreamer",
    "Hypnotist",
    "Somnambulist",
    "Insomniac"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Somnambulist means a person who walks in his sleep. Example: The somnambulist was found near the staircase at night."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A word opposite in meaning to another word",
   "options": [
    "Homonym",
    "Acronym",
    "Synonym",
    "Antonym"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Antonym means a word opposite in meaning to another. Example: Hot is an antonym of cold."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: An extreme fear of water",
   "options": [
    "Hydrophobia",
    "Acrophobia",
    "Pyrophobia",
    "Claustrophobia"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Hydrophobia means an extreme fear of water. Example: His hydrophobia kept him away from the swimming pool."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who takes up an art or subject superficially",
   "options": [
    "Scholar",
    "Dilettante",
    "Connoisseur",
    "Specialist"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Dilettante means a person who cultivates an interest superficially. Example: He is a dilettante in painting, not a serious artist."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who selflessly helps others",
   "options": [
    "Misanthropist",
    "Egoist",
    "Altruist",
    "Pessimist"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Altruist means a person who cares about others selflessly. Example: The altruist volunteered at the relief camp."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The killing of one's own father",
   "options": [
    "Infanticide",
    "Fratricide",
    "Matricide",
    "Patricide"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Patricide means the killing of one's father. Example: The ancient story describes a shocking patricide."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Occurring or published after a person's death",
   "options": [
    "Posthumous",
    "Premature",
    "Contemporary",
    "Simultaneous"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Posthumous means occurring after the death of the person concerned. Example: The poet received a posthumous award."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A poem expressing sorrow for someone who has died",
   "options": [
    "Eulogy",
    "Elegy",
    "Ballad",
    "Sonnet"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Elegy means a poem of serious reflection, typically lamenting the dead. Example: He wrote an elegy on the death of his friend."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who does not believe in God",
   "options": [
    "Optimist",
    "Realist",
    "Atheist",
    "Theist"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Atheist means a person who does not believe in God. Example: He is an atheist and does not attend religious services."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who loves and collects books",
   "options": [
    "Cartographer",
    "Astronomer",
    "Geologist",
    "Bibliophile"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Bibliophile means a person who loves books. Example: My sister is a bibliophile who spends every Sunday in bookshops."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which lasts for a very short time",
   "options": [
    "Ephemeral",
    "Permanent",
    "Ancient",
    "Eternal"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Ephemeral means lasting for a very short time. Example: Fame can be ephemeral if it is not backed by work."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: One who knows everything",
   "options": [
    "Omnipotent",
    "Omniscient",
    "Omnipresent",
    "Ignorant"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Omniscient means knowing everything. Example: No human being is omniscient."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government by people of the highest social class",
   "options": [
    "Meritocracy",
    "Plutocracy",
    "Aristocracy",
    "Democracy"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Aristocracy means government by a privileged upper class. Example: The aristocracy lost power after the revolution."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government by a small group of powerful people",
   "options": [
    "Theocracy",
    "Democracy",
    "Monarchy",
    "Oligarchy"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Oligarchy means government by a small group of people. Example: The country was ruled by an oligarchy of wealthy families."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A speech or piece of writing praising someone highly",
   "options": [
    "Eulogy",
    "Criticism",
    "Elegy",
    "Satire"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Eulogy means a speech praising someone, especially at a funeral. Example: She delivered a heartfelt eulogy for her teacher."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who hates mankind",
   "options": [
    "Humanitarian",
    "Misanthropist",
    "Altruist",
    "Philanthropist"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Misanthropist means a person who hates or distrusts mankind. Example: The misanthropist avoided all social gatherings."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Present everywhere at the same time",
   "options": [
    "Distant",
    "Omniscient",
    "Omnipresent",
    "Omnipotent"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Omnipresent means present everywhere. Example: Mobile phones have become omnipresent in modern life."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A job requiring little work but giving high pay or status",
   "options": [
    "Honorary post",
    "Internship",
    "Apprenticeship",
    "Sinecure"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Sinecure means a position requiring little work but giving profit or honour. Example: His advisory role was a sinecure with no real duties."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Government of a country by its people",
   "options": [
    "Democracy",
    "Dictatorship",
    "Monarchy",
    "Oligarchy"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Democracy means government by the people. Example: India is a democracy where citizens elect their leaders."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Absolute rule by one person with unlimited power",
   "options": [
    "Oligarchy",
    "Autocracy",
    "Democracy",
    "Theocracy"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Autocracy means a system of government by one person with absolute power. Example: The autocracy suppressed all opposition."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: One who is all-powerful",
   "options": [
    "Omnipresent",
    "Omniscient",
    "Omnipotent",
    "Mortal"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Omnipotent means having unlimited power. Example: In the story, the king believed he was omnipotent."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who comes to live permanently in a foreign country",
   "options": [
    "Citizen",
    "Emigrant",
    "Tourist",
    "Immigrant"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Immigrant means a person who comes to live permanently in a foreign country. Example: The immigrant learned the local language quickly."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who pretends to have virtues he does not possess",
   "options": [
    "Hypocrite",
    "Saint",
    "Philanthropist",
    "Reformer"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Hypocrite means a person who pretends to have beliefs or virtues he does not have. Example: A hypocrite praises honesty but cheats in business."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who sells flowers",
   "options": [
    "Baker",
    "Florist",
    "Grocer",
    "Jeweller"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Florist means a person who sells flowers. Example: The florist arranged roses for the wedding."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person excessively concerned with minor rules or displaying learning",
   "options": [
    "Iconoclast",
    "Demagogue",
    "Pedant",
    "Recluse"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Pedant means a person excessively concerned with minor details or rules. Example: The pedant corrected every tiny error in the notice."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person excessively anxious about his health",
   "options": [
    "Agnostic",
    "Fatalist",
    "Insomniac",
    "Hypochondriac"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Hypochondriac means a person abnormally anxious about his health. Example: The hypochondriac visited doctors every week."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who collects postage stamps",
   "options": [
    "Philatelist",
    "Bibliophile",
    "Cartographer",
    "Numismatist"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Philatelist means a person who collects postage stamps. Example: The philatelist displayed stamps from fifty countries."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who writes poems",
   "options": [
    "Essayist",
    "Poet",
    "Novelist",
    "Dramatist"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Poet means a person who writes poems. Example: The poet recited his new verses to the class."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A remedy claimed to cure all diseases",
   "options": [
    "Placebo",
    "Vaccine",
    "Panacea",
    "Antibiotic"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Panacea means a solution or remedy for all difficulties or diseases. Example: Education is not a panacea, but it helps greatly."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who attacks cherished beliefs or institutions",
   "options": [
    "Sycophant",
    "Connoisseur",
    "Pedant",
    "Iconoclast"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Iconoclast means a person who attacks cherished beliefs or institutions. Example: The iconoclast challenged age-old customs."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Not qualified or entitled to do something",
   "options": [
    "Ineligible",
    "Illegible",
    "Illegal",
    "Incredible"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Ineligible means not qualified or entitled. Example: He was ineligible for the scholarship because of his age."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who draws or makes maps",
   "options": [
    "Calligrapher",
    "Cartographer",
    "Photographer",
    "Lexicographer"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Cartographer means a person who draws maps. Example: The cartographer updated the district map."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A life story written by the person himself or herself",
   "options": [
    "Novel",
    "Chronicle",
    "Autobiography",
    "Biography"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Autobiography means the story of a person's life written by that person. Example: Gandhi's autobiography describes his early experiments with truth."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who falsely claims to have special knowledge or skill",
   "options": [
    "Expert",
    "Connoisseur",
    "Scholar",
    "Charlatan"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Charlatan means a person falsely claiming special knowledge or skill. Example: The charlatan sold fake medicine to villagers."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which does not allow light to pass through",
   "options": [
    "Opaque",
    "Transparent",
    "Translucent",
    "Luminous"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Opaque means not able to be seen through. Example: The opaque glass gave complete privacy."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Words inscribed on a tomb in memory of the dead",
   "options": [
    "Preface",
    "Epitaph",
    "Prologue",
    "Epilogue"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Epitaph means words written on a tomb in memory of a dead person. Example: His epitaph praised his kindness and courage."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: An extreme fear of heights",
   "options": [
    "Xenophobia",
    "Claustrophobia",
    "Acrophobia",
    "Hydrophobia"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Acrophobia means an extreme fear of heights. Example: His acrophobia stopped him from climbing the tower."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which is too extraordinary to be believed",
   "options": [
    "Audible",
    "Inevitable",
    "Invisible",
    "Incredible"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Incredible means impossible or very difficult to believe. Example: She told an incredible story of survival."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A place where books are kept for reading",
   "options": [
    "Library",
    "Observatory",
    "Museum",
    "Laboratory"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Library means a place where books are kept for reading or borrowing. Example: She borrowed a novel from the school library."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which cannot be read because the writing is unclear",
   "options": [
    "Ineligible",
    "Illegible",
    "Illicit",
    "Inaudible"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Illegible means not clear enough to be read. Example: His illegible handwriting confused the examiner."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who always looks at the bright side of things",
   "options": [
    "Realist",
    "Cynic",
    "Optimist",
    "Pessimist"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Optimist means a person who expects good outcomes. Example: An optimist sees an opportunity in every difficulty."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who flatters powerful people to gain advantage",
   "options": [
    "Recluse",
    "Iconoclast",
    "Critic",
    "Sycophant"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Sycophant means a person who flatters someone important to gain advantage. Example: The sycophant praised the minister for personal favours."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Fond of company and sociable",
   "options": [
    "Gregarious",
    "Solitary",
    "Reclusive",
    "Taciturn"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Gregarious means fond of company; sociable. Example: Gregarious by nature, he loved group activities."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which can be broken easily",
   "options": [
    "Durable",
    "Fragile",
    "Elastic",
    "Flexible"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Fragile means easily broken or damaged. Example: Handle the fragile glass vase with care."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A building where aeroplanes are kept",
   "options": [
    "Garage",
    "Stable",
    "Hangar",
    "Dockyard"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Hangar means a large building for housing aircraft. Example: The aircraft was parked inside the hangar."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: That which cannot be seen",
   "options": [
    "Fragile",
    "Tangible",
    "Audible",
    "Invisible"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Invisible means unable to be seen. Example: Air is invisible but essential for life."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A group of stars forming a pattern in the sky",
   "options": [
    "Constellation",
    "Comet",
    "Asteroid",
    "Planet"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Constellation means a group of stars forming a recognised pattern. Example: Orion is a constellation visible in winter."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A speech in a play where a character speaks his thoughts aloud alone",
   "options": [
    "Monologue",
    "Soliloquy",
    "Aside",
    "Dialogue"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Soliloquy means an act of speaking one's thoughts aloud when alone. Example: Hamlet's soliloquy begins with 'To be, or not to be'."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who believes that events are controlled by fate",
   "options": [
    "Realist",
    "Optimist",
    "Fatalist",
    "Atheist"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Fatalist means a person who believes events are predetermined by fate. Example: As a fatalist, he accepted failure without effort."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who can speak many languages",
   "options": [
    "Translator",
    "Interpreter",
    "Orator",
    "Polyglot"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Polyglot means a person who knows and uses several languages. Example: The polyglot guide spoke to tourists in five languages."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: Reserved or uncommunicative in speech",
   "options": [
    "Taciturn",
    "Talkative",
    "Gregarious",
    "Loquacious"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Taciturn means reserved or uncommunicative in speech. Example: The taciturn farmer spoke only when necessary."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: The study of the origin and history of words",
   "options": [
    "Lexicography",
    "Etymology",
    "Entomology",
    "Phonetics"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Etymology means the study of the origin of words. Example: Etymology shows that 'salary' comes from a Latin word for salt."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person who renounces worldly pleasures for spiritual discipline",
   "options": [
    "Hedonist",
    "Epicure",
    "Ascetic",
    "Materialist"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Ascetic means a person who practises severe self-discipline and abstention. Example: The ascetic lived in a hut with few possessions."
  },
  {
   "question": "Select the most appropriate one-word substitution for the given phrase: A person with an uncontrollable urge to steal",
   "options": [
    "Insomniac",
    "Pyromaniac",
    "Hypochondriac",
    "Kleptomaniac"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Kleptomaniac means a person with a recurrent urge to steal. Example: The kleptomaniac stole items he did not need."
  }
 ],
 "idioms": [
  {
   "question": "Select the most appropriate meaning of the given idiom: burn one's fingers",
   "options": [
    "to suffer loss through a risky action",
    "to avoid all risk",
    "to gain unexpected profit",
    "to injure hands while cooking"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Idiom means to suffer loss through a risky action. Example: He burned his fingers in the share market."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: sweep something under the carpet",
   "options": [
    "to solve a problem openly",
    "to hide a problem instead of dealing with it",
    "to clean a room thoroughly",
    "to decorate a floor"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to hide a problem instead of dealing with it. Example: They swept the scandal under the carpet."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: fall flat",
   "options": [
    "to succeed beyond expectation",
    "to lie on a flat surface",
    "to fail to produce the intended effect",
    "to trip and fall down"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to fail to produce the intended effect. Example: His joke fell flat with the audience."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: twist someone's arm",
   "options": [
    "to injure someone's arm",
    "to force someone physically in sport",
    "to shake hands firmly",
    "to persuade someone to do something"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to persuade someone to do something. Example: I twisted his arm to join the trip."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: take the bull by the horns",
   "options": [
    "to confront a difficulty boldly",
    "to wrestle an animal",
    "to avoid a challenge",
    "to act without thinking of consequences only"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Idiom means to confront a difficulty boldly. Example: Take the bull by the horns and talk to your boss."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: spill the beans",
   "options": [
    "to tell a deliberate lie",
    "to reveal a secret accidentally",
    "to cook a meal quickly",
    "to drop food on the floor"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Idiom means to reveal a secret accidentally. Example: He spilled the beans about the surprise party."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: beat around the bush",
   "options": [
    "to speak very directly",
    "to search in a garden",
    "to avoid saying what one really means",
    "to defeat an opponent easily"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Idiom means to avoid saying what one really means. Example: Stop beating around the bush and tell me the truth."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: turn a blind eye",
   "options": [
    "to become unable to see",
    "to close one eye while aiming",
    "to watch something closely",
    "to deliberately ignore something wrong"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to deliberately ignore something wrong. Example: Officials turned a blind eye to the violations."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: read between the lines",
   "options": [
    "to understand a hidden meaning",
    "to read very slowly",
    "to misunderstand a text",
    "to skip alternate lines"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means to understand a hidden meaning. Example: Reading between the lines, she is unhappy with the offer."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: a piece of cake",
   "options": [
    "a slice of dessert",
    "something very easy to do",
    "a small share of profit",
    "a difficult examination"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Idiom means something very easy to do. Example: The first question was a piece of cake."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: on thin ice",
   "options": [
    "skating on a frozen lake",
    "in complete safety",
    "in a risky or precarious situation",
    "feeling very cold"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Idiom means in a risky or precarious situation. Example: He is on thin ice after repeated warnings."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: blow hot and cold",
   "options": [
    "to breathe warm and cool air",
    "to remain consistent",
    "to complain about weather",
    "to keep changing one's opinion or attitude"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Idiom means to keep changing one's opinion or attitude. Example: He blows hot and cold about the merger."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: throw in the towel",
   "options": [
    "to give up or admit defeat",
    "to dry oneself after a bath",
    "to win easily",
    "to start a fight"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means to give up or admit defeat. Example: After months of losses, he threw in the towel."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: carry the day",
   "options": [
    "to postpone a decision",
    "to win or be successful",
    "to lose narrowly",
    "to lift a heavy load"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to win or be successful. Example: The better-prepared team carried the day."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: catch someone red-handed",
   "options": [
    "to shake hands with someone",
    "to notice someone's painted hands",
    "to catch someone in the act of doing wrong",
    "to arrest someone after a trial"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means to catch someone in the act of doing wrong. Example: The guard caught the thief red-handed."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: burn the midnight oil",
   "options": [
    "to waste fuel",
    "to light a lamp at noon",
    "to sleep early",
    "to work or study late into the night"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to work or study late into the night. Example: She burned the midnight oil before the SSC exam."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: let sleeping dogs lie",
   "options": [
    "to avoid reviving an old problem",
    "to allow pets to rest",
    "to start a fresh quarrel",
    "to ignore a present danger"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means to avoid reviving an old problem. Example: Do not mention that old dispute; let sleeping dogs lie."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: go down in flames",
   "options": [
    "to burn in a fire literally",
    "to fail spectacularly",
    "to descend slowly",
    "to succeed brilliantly"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to fail spectacularly. Example: His ambitious startup went down in flames."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: break a leg",
   "options": [
    "to cancel a show",
    "to fracture a bone",
    "good luck, especially before a performance",
    "to run very fast"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means good luck, especially before a performance. Example: Break a leg in tonight's play!"
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: get out of hand",
   "options": [
    "to become very easy",
    "to leave a room",
    "to drop something",
    "to become uncontrolled"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to become uncontrolled. Example: The argument got out of hand quickly."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: on the fence",
   "options": [
    "undecided between two choices",
    "working in a garden",
    "sitting on a boundary wall",
    "firmly supporting one side"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means undecided between two choices. Example: He is on the fence about changing jobs."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: rain cats and dogs",
   "options": [
    "to rain lightly",
    "to rain very heavily",
    "to be very noisy indoors",
    "to fall from a height"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Idiom means to rain very heavily. Example: It rained cats and dogs all afternoon."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: up in the air",
   "options": [
    "finally settled",
    "very expensive",
    "uncertain or undecided",
    "flying high"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means uncertain or undecided. Example: Our travel plans are still up in the air."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: a white elephant",
   "options": [
    "a rare sacred animal only",
    "a valuable and useful asset",
    "a symbol of good luck in business",
    "a costly possession that is useless or burdensome"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Idiom means a costly possession that is useless or burdensome. Example: The unused stadium became a white elephant."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: bite the bullet",
   "options": [
    "to face a difficult situation bravely",
    "to avoid a problem",
    "to speak angrily",
    "to eat something hard"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Idiom means to face a difficult situation bravely. Example: He bit the bullet and apologised to his manager."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: turn the tables",
   "options": [
    "to rotate furniture",
    "to reverse a situation to one's advantage",
    "to lose an advantage permanently",
    "to start a meal"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to reverse a situation to one's advantage. Example: The late goal turned the tables on the champions."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: cry over spilt milk",
   "options": [
    "to clean a kitchen floor",
    "to celebrate a success",
    "to waste time regretting a past mistake",
    "to complain about food"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Idiom means to waste time regretting a past mistake. Example: There is no use crying over spilt milk."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: lose one's touch",
   "options": [
    "to become more skilful",
    "to forget a phone number",
    "to drop something held",
    "to lose a former skill or ability"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to lose a former skill or ability. Example: The veteran player seems to have lost his touch."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: in the same boat",
   "options": [
    "in the same difficult situation as others",
    "travelling together by water",
    "competing against each other",
    "working in a team happily"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Idiom means in the same difficult situation as others. Example: We are all in the same boat during the shortage."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: keep one's nose to the grindstone",
   "options": [
    "to take frequent breaks",
    "to work hard and continuously",
    "to watch a machine closely",
    "to sharpen one's nose"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to work hard and continuously. Example: She kept her nose to the grindstone all year."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: take something with a grain of salt",
   "options": [
    "to reject something angrily",
    "to season food lightly",
    "to not believe something completely",
    "to accept every word as true"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means to not believe something completely. Example: Take his promises with a grain of salt."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: give someone the cold shoulder",
   "options": [
    "to offer someone a coat",
    "to help someone carry a load",
    "to greet someone warmly",
    "to ignore someone deliberately"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to ignore someone deliberately. Example: She gave him the cold shoulder after the quarrel."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: cry wolf",
   "options": [
    "to raise a false alarm repeatedly",
    "to warn of real danger",
    "to weep loudly",
    "to imitate an animal"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Idiom means to raise a false alarm repeatedly. Example: If you cry wolf often, nobody will believe you."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: steal someone's thunder",
   "options": [
    "to praise someone publicly",
    "to take credit or attention away from someone",
    "to predict a storm",
    "to copy someone's voice"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to take credit or attention away from someone. Example: His announcement stole her thunder."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: walk on eggshells",
   "options": [
    "to speak freely without care",
    "to move very quickly",
    "to be very cautious not to offend someone",
    "to walk barefoot in a kitchen"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to be very cautious not to offend someone. Example: We walk on eggshells around the strict principal."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: a wild goose chase",
   "options": [
    "a hunt for birds",
    "a fast race",
    "a successful search",
    "a futile pursuit of something unattainable"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Idiom means a futile pursuit of something unattainable. Example: Searching for that file was a wild goose chase."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: get a taste of one's own medicine",
   "options": [
    "to experience the same bad treatment one gave others",
    "to enjoy a new flavour",
    "to be treated kindly",
    "to take prescribed drugs"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means to experience the same bad treatment one gave others. Example: The bully got a taste of his own medicine."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: make a long story short",
   "options": [
    "to repeat a story",
    "to summarise briefly",
    "to write a lengthy tale",
    "to omit the ending"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to summarise briefly. Example: To make a long story short, we won the contract."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: rule of thumb",
   "options": [
    "a royal command",
    "a strict scientific formula",
    "a practical general principle based on experience",
    "a law about fingers"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means a practical general principle based on experience. Example: As a rule of thumb, revise each topic thrice."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: play it by ear",
   "options": [
    "to play music without notes only",
    "to follow a strict plan",
    "to listen carefully",
    "to decide as the situation develops"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to decide as the situation develops. Example: We have no fixed plan; we will play it by ear."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: draw the line",
   "options": [
    "to set a limit on what one will accept",
    "to agree to everything",
    "to sketch a straight mark",
    "to start a race"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means to set a limit on what one will accept. Example: I draw the line at working on Sundays."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: barking up the wrong tree",
   "options": [
    "praising the wrong person",
    "pursuing a mistaken line of thought or accusation",
    "making a loud noise outdoors",
    "climbing a tree quickly"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means pursuing a mistaken line of thought or accusation. Example: If you suspect Ravi, you are barking up the wrong tree."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: pass the buck",
   "options": [
    "to pass an examination",
    "to hand over money",
    "to shift responsibility to someone else",
    "to accept full blame"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to shift responsibility to someone else. Example: Do not pass the buck; own your mistake."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: drive someone up the wall",
   "options": [
    "to take someone for a drive",
    "to please someone deeply",
    "to help someone climb",
    "to annoy someone greatly"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to annoy someone greatly. Example: That constant noise drives me up the wall."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: in a nutshell",
   "options": [
    "in brief; in summary",
    "in a confused manner",
    "in great detail",
    "inside a hard shell"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means in brief; in summary. Example: In a nutshell, the plan saves both time and money."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: your guess is as good as mine",
   "options": [
    "we should place a bet",
    "I do not know either",
    "your answer is certainly correct",
    "I know the answer well"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means I do not know either. Example: Your guess is as good as mine about the result date."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: burn one's bridges",
   "options": [
    "to set fire to a crossing",
    "to build new contacts",
    "to destroy relationships or options so return is impossible",
    "to travel a long distance"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means to destroy relationships or options so return is impossible. Example: Do not burn your bridges when you resign."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: by the skin of one's teeth",
   "options": [
    "by using force",
    "with great comfort",
    "without any effort",
    "only just barely"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means only just barely. Example: He passed the test by the skin of his teeth."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: off the record",
   "options": [
    "unofficially and not for publication",
    "recorded on tape",
    "not written in a notebook",
    "officially announced"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means unofficially and not for publication. Example: Off the record, the minister admitted the delay."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: keep one's chin up",
   "options": [
    "to look at the sky",
    "to remain cheerful in difficulty",
    "to speak loudly",
    "to give up hope"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to remain cheerful in difficulty. Example: Keep your chin up; things will improve."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: hit the books",
   "options": [
    "to buy many books",
    "to strike textbooks in anger",
    "to begin studying seriously",
    "to arrange books on a shelf"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Idiom means to begin studying seriously. Example: With exams near, she decided to hit the books."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: miss the boat",
   "options": [
    "to win a chance",
    "to arrive at a harbour late",
    "to travel by ship",
    "to miss an opportunity"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to miss an opportunity. Example: Apply now or you will miss the boat."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: cut the Gordian knot",
   "options": [
    "to solve a complex problem decisively",
    "to avoid a hard decision",
    "to tie a difficult knot",
    "to cut a rope for decoration"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Idiom means to solve a complex problem decisively. Example: The new policy cut the Gordian knot of delays."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: in hot water",
   "options": [
    "in a warm bath",
    "in trouble",
    "in a hurry",
    "in a safe position"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Idiom means in trouble. Example: He landed in hot water for missing the deadline."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: pull oneself together",
   "options": [
    "to gather belongings",
    "to lose self-control",
    "to regain control of one's emotions",
    "to stand up straight"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means to regain control of one's emotions. Example: Pull yourself together and answer calmly."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: let the cat out of the bag",
   "options": [
    "to forget an important task",
    "to start an argument",
    "to free a pet animal",
    "to disclose a secret unintentionally"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to disclose a secret unintentionally. Example: She let the cat out of the bag about the promotion."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: pull someone's leg",
   "options": [
    "to tease someone jokingly",
    "to help someone walk",
    "to injure someone's leg",
    "to copy someone's work"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Idiom means to tease someone jokingly. Example: I was only pulling your leg about the holiday being cancelled."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: cut to the chase",
   "options": [
    "to run after someone",
    "to get to the main point quickly",
    "to avoid the main point",
    "to shorten a film scene only"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to get to the main point quickly. Example: Cut to the chase and give us the price."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: hit the sack",
   "options": [
    "to pack luggage",
    "to punch a bag",
    "to go to bed",
    "to start work"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Idiom means to go to bed. Example: I am tired, so I will hit the sack."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: cut corners",
   "options": [
    "to trim paper edges",
    "to take a longer route",
    "to work very carefully",
    "to do something cheaply or carelessly to save time or money"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to do something cheaply or carelessly to save time or money. Example: The builder cut corners and the wall cracked."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: a damp squib",
   "options": [
    "something that fails to meet expectations",
    "a great success",
    "a wet firework that explodes loudly",
    "a heavy rainfall"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Idiom means something that fails to meet expectations. Example: The much-hyped launch was a damp squib."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: jump on the bandwagon",
   "options": [
    "to board a moving vehicle",
    "to join a popular trend or activity",
    "to oppose a popular idea",
    "to start a musical group"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to join a popular trend or activity. Example: Many firms jumped on the bandwagon of online sales."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: give someone a run for their money",
   "options": [
    "to chase someone for payment",
    "to defeat someone without effort",
    "to provide strong competition",
    "to return someone's cash"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to provide strong competition. Example: The newcomer gave the champion a run for his money."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: bite off more than one can chew",
   "options": [
    "to speak rudely",
    "to eat too quickly",
    "to finish a task easily",
    "to attempt more than one can manage"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to attempt more than one can manage. Example: Taking five projects at once is biting off more than you can chew."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: once in a blue moon",
   "options": [
    "very rarely",
    "at the start of a month",
    "only during winter",
    "every night"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Idiom means very rarely. Example: We eat out once in a blue moon."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: salt of the earth",
   "options": [
    "a very wealthy person",
    "a person of great worth and reliability",
    "a dishonest person",
    "a mineral found in soil"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means a person of great worth and reliability. Example: Our village teacher is the salt of the earth."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: by hook or by crook",
   "options": [
    "only by honest methods",
    "with fishing equipment",
    "by any means, fair or unfair",
    "very slowly"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means by any means, fair or unfair. Example: She will finish the work by hook or by crook."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: cost an arm and a leg",
   "options": [
    "to be free of charge",
    "to require physical effort",
    "to cause a serious injury",
    "to be very expensive"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to be very expensive. Example: That imported car costs an arm and a leg."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: play second fiddle",
   "options": [
    "to have a subordinate role",
    "to compete equally",
    "to lead a group",
    "to play a musical instrument well"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Idiom means to have a subordinate role. Example: He refuses to play second fiddle to anyone."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: the best of both worlds",
   "options": [
    "success in every country",
    "advantages of two different situations",
    "the finest planets",
    "a compromise with no benefit"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means advantages of two different situations. Example: Working from home gives her the best of both worlds."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: lead someone up the garden path",
   "options": [
    "to guide someone through a garden",
    "to tell someone the plain truth",
    "to deceive or mislead someone",
    "to help someone succeed"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to deceive or mislead someone. Example: The salesman led us up the garden path."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: a blessing in disguise",
   "options": [
    "a clear disadvantage",
    "a person in costume",
    "a religious ceremony",
    "a hidden benefit in an apparent misfortune"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means a hidden benefit in an apparent misfortune. Example: Losing that job was a blessing in disguise."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: hit the nail on the head",
   "options": [
    "to say exactly the right thing",
    "to strike a nail accurately",
    "to make a serious mistake",
    "to start building a house"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means to say exactly the right thing. Example: Your remark hit the nail on the head."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: see eye to eye",
   "options": [
    "to look at each other",
    "to agree fully with someone",
    "to disagree strongly",
    "to have equal height"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to agree fully with someone. Example: The partners see eye to eye on expansion."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: back to square one",
   "options": [
    "moving ahead quickly",
    "finishing a task",
    "back to the starting point with no progress",
    "returning to a board game"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Idiom means back to the starting point with no progress. Example: The plan failed, so we are back to square one."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: feather one's own nest",
   "options": [
    "to help others selflessly",
    "to save money honestly only",
    "to decorate a bird's home",
    "to enrich oneself, often dishonestly"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Idiom means to enrich oneself, often dishonestly. Example: The officer feathered his own nest with public funds."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: a storm in a teacup",
   "options": [
    "a great fuss about a trivial matter",
    "a violent sea storm",
    "a serious national crisis",
    "a cup of hot tea"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Idiom means a great fuss about a trivial matter. Example: The quarrel over seating was a storm in a teacup."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: cast aspersions",
   "options": [
    "to praise someone highly",
    "to make damaging or critical remarks about someone",
    "to throw shadows",
    "to spread seeds"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to make damaging or critical remarks about someone. Example: Do not cast aspersions on his honesty without proof."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: have an axe to grind",
   "options": [
    "to act without any motive",
    "to sharpen a tool",
    "to have a selfish motive in doing something",
    "to settle a dispute fairly"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to have a selfish motive in doing something. Example: He opposes the plan because he has an axe to grind."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: wrap one's head around something",
   "options": [
    "to cover one's head",
    "to solve a problem instantly",
    "to forget a difficult idea",
    "to understand something complicated"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to understand something complicated. Example: I cannot wrap my head around this rule."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: like a fish out of water",
   "options": [
    "uncomfortable in an unfamiliar situation",
    "completely at ease",
    "very fond of swimming",
    "extremely thirsty"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means uncomfortable in an unfamiliar situation. Example: At the formal dinner he felt like a fish out of water."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: go the extra mile",
   "options": [
    "to travel abroad",
    "to make more effort than is expected",
    "to avoid extra work",
    "to walk a long distance"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means to make more effort than is expected. Example: Our teacher goes the extra mile for weak students."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: the ball is in your court",
   "options": [
    "you must return sports equipment",
    "you have won the game",
    "it is your turn to act or decide",
    "you are being watched"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Idiom means it is your turn to act or decide. Example: I have sent the proposal; the ball is in your court."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: call it a day",
   "options": [
    "to postpone a meeting forever",
    "to begin work early",
    "to name a holiday",
    "to stop working for the day"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to stop working for the day. Example: After finishing the report, we called it a day."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: kill two birds with one stone",
   "options": [
    "to achieve two aims with one action",
    "to use a weapon skillfully",
    "to harm animals",
    "to fail at two tasks"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Idiom means to achieve two aims with one action. Example: Cycling to work kills two birds with one stone."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: ride roughshod over someone",
   "options": [
    "to ride a horse carelessly",
    "to treat someone with brutal disregard",
    "to treat someone gently",
    "to follow rules strictly"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to treat someone with brutal disregard. Example: The manager rode roughshod over staff objections."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: beat a dead horse",
   "options": [
    "to win an argument easily",
    "to revive a failed plan successfully",
    "to waste effort on a matter already settled",
    "to punish an animal"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to waste effort on a matter already settled. Example: Arguing about the old rule is beating a dead horse."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: break the ice",
   "options": [
    "to end a friendship suddenly",
    "to break frozen water for drinks",
    "to win a winter sport",
    "to ease initial awkwardness and start conversation"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means to ease initial awkwardness and start conversation. Example: A funny introduction helped break the ice at the workshop."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: face the music",
   "options": [
    "to accept the unpleasant consequences of one's actions",
    "to sing in public",
    "to listen to a concert",
    "to avoid punishment"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Idiom means to accept the unpleasant consequences of one's actions. Example: He must face the music for breaking the rules."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: throw caution to the wind",
   "options": [
    "to throw paper into the air",
    "to act recklessly without worrying about risk",
    "to wait for better weather",
    "to be extremely careful"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to act recklessly without worrying about risk. Example: He threw caution to the wind and invested everything."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: make no bones about something",
   "options": [
    "to hide one's opinion",
    "to argue endlessly",
    "to state something openly without hesitation",
    "to prepare food without bones"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Idiom means to state something openly without hesitation. Example: She makes no bones about disliking the proposal."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: have butterflies in one's stomach",
   "options": [
    "to feel very hungry",
    "to be seriously ill",
    "to feel extremely confident",
    "to feel nervous before an event"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Idiom means to feel nervous before an event. Example: She had butterflies in her stomach before the interview."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: under the weather",
   "options": [
    "feeling slightly ill",
    "standing in the rain",
    "feeling very cheerful",
    "working outdoors"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Idiom means feeling slightly ill. Example: He stayed home because he was under the weather."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: down to earth",
   "options": [
    "interested only in farming",
    "practical and realistic",
    "lying on the ground",
    "very proud and distant"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Idiom means practical and realistic. Example: Despite her fame, she is down to earth."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: at the drop of a hat",
   "options": [
    "after long thought",
    "only on special occasions",
    "immediately and without hesitation",
    "when a hat falls"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means immediately and without hesitation. Example: He helps others at the drop of a hat."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: come to grief",
   "options": [
    "to succeed after effort",
    "to feel sad briefly",
    "to attend a funeral",
    "to meet with disaster or failure"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Idiom means to meet with disaster or failure. Example: The expedition came to grief in the mountains."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: when pigs fly",
   "options": [
    "never; something impossible",
    "very soon",
    "when animals learn to fly",
    "during bad weather"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Idiom means never; something impossible. Example: He will clean his room when pigs fly."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: weather the storm",
   "options": [
    "to predict rainfall accurately",
    "to survive a difficult period",
    "to be defeated by hardship",
    "to enjoy bad weather"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Idiom means to survive a difficult period. Example: The small firm weathered the storm of recession."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: out of the blue",
   "options": [
    "in a sad mood",
    "after long planning",
    "unexpectedly",
    "from the sky"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Idiom means unexpectedly. Example: Her letter arrived out of the blue."
  },
  {
   "question": "Select the most appropriate meaning of the given idiom: on cloud nine",
   "options": [
    "feeling sleepy",
    "high in the sky",
    "very confused",
    "extremely happy"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Idiom means extremely happy. Example: She was on cloud nine after winning the prize."
  }
 ],
 "spelling": [
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Harassment",
    "Harasment",
    "Harrassment",
    "Harrasment"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Harassment — aggressive pressure or intimidation."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Succcess",
    "Success",
    "Succes",
    "Succsess"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Success — a favourable outcome or the achievement of an aim."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Millenium",
    "Milennium",
    "Millennium",
    "Millennum"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Millennium — a period of one thousand years."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Speech",
    "Accent",
    "Delivery",
    "Pronounciation"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Pronunciation (not 'Pronounciation') — the way in which a word is spoken."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Occured",
    "Arrived",
    "Finished",
    "Happened"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Correct spelling: Occurred (not 'Occured') — happened or took place."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Consent",
    "Acquiese",
    "Agree",
    "Comply"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Acquiesce (not 'Acquiese') — to accept something reluctantly without protest."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Portion",
    "Section",
    "Peice",
    "Fragment"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Piece (not 'Peice') — a part of something."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Chandellier",
    "Chandilier",
    "Chandeleir",
    "Chandelier"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Chandelier — an ornamental branched light fitting hanging from a ceiling."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Cameraderie",
    "Fellowship",
    "Friendship",
    "Solidarity"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Camaraderie (not 'Cameraderie') — mutual trust and friendship among companions."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Comparison",
    "Juxtaposision",
    "Contrast",
    "Arrangement"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Juxtaposition (not 'Juxtaposision') — placing things side by side, especially for contrast."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Listening",
    "Speaking",
    "Writting",
    "Reading"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Writing (not 'Writting') — the activity of forming words on a surface."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Vacume",
    "Vacuun",
    "Vaccum",
    "Vacuum"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Vacuum — a space entirely empty of matter."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Onomatopoeia",
    "Onomatopeia",
    "Onomatopoia",
    "Onomotopeia"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Onomatopoeia — a word that imitates the sound it describes."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Unconsionable",
    "Unconscionable",
    "Unconscionible",
    "Unconscionabel"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Unconscionable — unreasonable or excessive; not guided by conscience."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Vicissitide",
    "Vicissittude",
    "Vicissitude",
    "Vicisitude"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Vicissitude — a change of circumstances, typically unwelcome."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Overstate",
    "Amplify",
    "Embellish",
    "Exagerate"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Exaggerate (not 'Exagerate') — to represent something as greater than it really is."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Connoisseur",
    "Connosseur",
    "Connoissieur",
    "Connoiseur"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Connoisseur — an expert judge in matters of art, food or taste."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Attain",
    "Acheive",
    "Accomplish",
    "Complete"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Achieve (not 'Acheive') — to succeed in doing or reaching something."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Labirynth",
    "Labrynth",
    "Labyrinth",
    "Labyrynth"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Labyrinth — a complicated network of paths; a maze."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Reserve",
    "Refuse",
    "Retain",
    "Withold"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Withhold (not 'Withold') — to refuse to give something or hold it back."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Fluorescent",
    "Fluorecent",
    "Fluoresant",
    "Flourescent"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Fluorescent — glowing under ultraviolet light; very bright."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Surely",
    "Definately",
    "Certainly",
    "Clearly"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Definitely (not 'Definately') — without doubt."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Knowladge",
    "Knolwedge",
    "Knowledge",
    "Knowlege"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Knowledge — information and understanding gained through learning or experience."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Liaision",
    "Liason",
    "Liaisan",
    "Liaison"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Liaison — communication and cooperation between groups or people."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Discrepancy",
    "Discrepency",
    "Discreppancy",
    "Discrepansy"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Discrepancy — a difference between things that should match."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Presence",
    "Existance",
    "Reality",
    "Survival"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Existence (not 'Existance') — the state of being or living."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Occassionly",
    "Occasionaly",
    "Occasionally",
    "Occassionally"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Occasionally — sometimes, but not often."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Cemetry",
    "Cemetory",
    "Cemetary",
    "Cemetery"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Cemetery — a burial ground."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Address",
    "Addres",
    "Adddress",
    "Adress"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Correct spelling: Address — the details of where someone lives or where mail is sent."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Bussiness",
    "Business",
    "Buisness",
    "Busines"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Business — commercial activity or trade."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Supplant",
    "Replace",
    "Supercede",
    "Precede"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Supersede (not 'Supercede') — to take the place of something."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Inclination",
    "Propensity",
    "Habit",
    "Tendancy"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Tendency (not 'Tendancy') — an inclination to behave in a particular way."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Suprise",
    "Shock",
    "Wonder",
    "Astonishment"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Correct spelling: Surprise (not 'Suprise') — an unexpected event or the feeling it causes."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Accept",
    "Recieve",
    "Obtain",
    "Collect"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Receive (not 'Recieve') — to get or be given something."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Tommorow",
    "Tommorrow",
    "Tomorrow",
    "Tomorow"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Tomorrow — the day after today."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Degenerate",
    "Decline",
    "Worsen",
    "Deterioate"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Deteriorate (not 'Deterioate') — to become progressively worse."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Privilege",
    "Priviledge",
    "Privilage",
    "Privelege"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Privilege — a special right or advantage."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Wisdom",
    "Inteligence",
    "Understanding",
    "Ability"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Intelligence (not 'Inteligence') — the ability to learn and understand."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Profane",
    "Irreverent",
    "Sacreligious",
    "Blasphemous"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Sacrilegious (not 'Sacreligious') — showing disrespect towards something sacred."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Restaraunt",
    "Restaurent",
    "Resturant",
    "Restaurant"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Correct spelling: Restaurant — a place where meals are prepared and served to customers."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Gregareous",
    "Outgoing",
    "Companionable",
    "Sociable"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Gregarious (not 'Gregareous') — fond of company; sociable."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Welcome",
    "Accomodate",
    "Shelter",
    "Provide"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Accommodate (not 'Accomodate') — to provide space for someone or fit in with a need."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Simultanous",
    "Simultaneos",
    "Simultaneous",
    "Simultaneus"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Simultaneous — happening at the same time."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Discrimination",
    "Intolerance",
    "Bias",
    "Predjudice"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Prejudice (not 'Predjudice') — an unfair opinion formed beforehand."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Occassion",
    "Incident",
    "Event",
    "Celebration"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Occasion (not 'Occassion') — a particular time or special event."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Librery",
    "Library",
    "Libary",
    "Libbrary"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Library — a place where books are kept for reading or borrowing."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Obedience",
    "Control",
    "Dicipline",
    "Training"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Discipline (not 'Dicipline') — training to obey rules; self-control."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Similarity",
    "Likeness",
    "Comparison",
    "Resembelance"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Resemblance (not 'Resembelance') — similarity in appearance or nature."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Miscellaneous",
    "Miscellanous",
    "Miscelaneous",
    "Miscellaneus"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Miscellaneous — consisting of various kinds."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Euphenism",
    "Euphemism",
    "Euphamism",
    "Euphemisim"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Euphemism — a mild expression used in place of a harsh or blunt one."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Febuary",
    "Feburary",
    "February",
    "Februery"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: February — the second month of the year."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Autonomous",
    "Sovereign",
    "Self-reliant",
    "Independant"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Independent (not 'Independant') — free from outside control; self-governing."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Narcisistic",
    "Self-absorbed",
    "Vain",
    "Egotistical"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Narcissistic (not 'Narcisistic') — having excessive admiration for oneself."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Colligue",
    "Colleague",
    "Coleague",
    "Colleage"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Colleague — a person one works with."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "During",
    "After",
    "Untill",
    "Before"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Until (not 'Untill') — up to the time when something happens."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Property",
    "Ownership",
    "Belonging",
    "Posession"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Possession (not 'Posession') — the state of owning something, or a thing owned."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Indefatiguable",
    "Tireless",
    "Persistent",
    "Relentless"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Indefatigable (not 'Indefatiguable') — never tiring; persisting tirelessly."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Correspondanse",
    "Correspondence",
    "Correspondance",
    "Corresspondence"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Correspondence — letters or emails exchanged; also a similarity."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Govermment",
    "Goverment",
    "Government",
    "Governmant"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Government — the body or system that rules a country or state."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Enviroment",
    "Envirenment",
    "Environmant",
    "Environment"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Correct spelling: Environment — the surroundings in which a person, animal or plant lives."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Conscience",
    "Consceince",
    "Consience",
    "Consciense"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Conscience — the inner sense of what is right and wrong."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Hostile",
    "Beligerent",
    "Aggressive",
    "Combative"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Belligerent (not 'Beligerent') — hostile and aggressive."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Authority",
    "Ranking",
    "Heirarchy",
    "Structure"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Hierarchy (not 'Heirarchy') — a system in which people or things are ranked in levels."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Returning",
    "Leaving",
    "Going",
    "Comming"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Correct spelling: Coming (not 'Comming') — moving towards a place or person."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Rhythm",
    "Rhytm",
    "Rythm",
    "Rhythym"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Rhythm — a regular pattern of sounds or movement."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Warranty",
    "Gaurantee",
    "Assurance",
    "Promise"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Guarantee (not 'Gaurantee') — a formal promise or assurance."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Bureaucrasy",
    "Bureaucasy",
    "Bureaucracy",
    "Bureacracy"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Bureaucracy — an administrative system with officials and fixed procedures."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Diverse",
    "Varied",
    "Assorted",
    "Hetrogeneous"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Heterogeneous (not 'Hetrogeneous') — composed of parts of different kinds."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Xenophobia",
    "Xenofobia",
    "Xenophobbia",
    "Xenophobea"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Xenophobia — fear or dislike of foreigners or strangers."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Partner",
    "Freind",
    "Companion",
    "Relative"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Friend (not 'Freind') — a person one knows well and trusts."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Neccessary",
    "Necessery",
    "Necessary",
    "Necesary"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Necessary — required or needed."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Dramatist",
    "Poet",
    "Novelist",
    "Playwrite"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Playwright (not 'Playwrite') — a writer of plays."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Beleive",
    "Trust",
    "Think",
    "Suppose"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Correct spelling: Believe (not 'Beleive') — to accept something as true."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Limit",
    "Threshhold",
    "Boundary",
    "Entrance"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Threshold (not 'Threshhold') — the point at which something begins; the sill of a doorway."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Violet",
    "Crimson",
    "Fuschia",
    "Magenta"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Fuchsia (not 'Fuschia') — a purplish-red colour; also a flowering plant."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Defiant",
    "Resistant",
    "Unruly",
    "Recalcitrent"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Recalcitrant (not 'Recalcitrent') — stubbornly uncooperative."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Questionnaire",
    "Questionnnaire",
    "Questionnair",
    "Questionaire"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Questionnaire — a set of written questions used to gather information."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Pneumonea",
    "Pneumonia",
    "Neumonia",
    "Pnuemonia"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Pneumonia — a serious infection causing inflammation of the lungs."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Mneumonic",
    "Mnemonnic",
    "Mnemonic",
    "Nemonic"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Mnemonic — a device or pattern that aids the memory."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Leader",
    "Manager",
    "Captain",
    "Cheif"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Correct spelling: Chief (not 'Cheif') — the head or leader; most important."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Kaleidoscope",
    "Kaliedoscope",
    "Kaleidoscoope",
    "Kaleidascope"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Kaleidoscope — a tube with mirrors producing changing symmetrical patterns."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Maintenence",
    "Maintenance",
    "Maintainance",
    "Maintanance"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Maintenance — the work of keeping something in good condition."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Servile",
    "Fawning",
    "Obsequous",
    "Submissive"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Obsequious (not 'Obsequous') — excessively obedient or servile."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Diligent",
    "Thorough",
    "Careful",
    "Consciensious"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Conscientious (not 'Consciensious') — careful and thorough in one's work."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Innoculate",
    "Protect",
    "Vaccinate",
    "Inject"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Inoculate (not 'Innoculate') — to introduce a vaccine into the body to produce immunity."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Innovator",
    "Entreprenuer",
    "Founder",
    "Merchant"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Entrepreneur (not 'Entreprenuer') — a person who sets up a business, taking financial risks."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Seperate",
    "Separat",
    "Separate",
    "Separete"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Correct spelling: Separate — to divide into parts or keep apart."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Rendezous",
    "Rendzvous",
    "Rendevous",
    "Rendezvous"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Rendezvous — a meeting at an agreed time and place."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Occurrence",
    "Occurence",
    "Occurrance",
    "Occurance"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Occurrence — an incident or event."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Idiosynchrasy",
    "Idiosyncrasy",
    "Idiosyncrasie",
    "Idiosyncracy"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Idiosyncrasy — a peculiar habit or characteristic."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Recommendasion",
    "Recomendation",
    "Recommendation",
    "Recommmendation"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Recommendation — a suggestion or endorsement."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Differant",
    "Diffrent",
    "Differrent",
    "Different"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Correct spelling: Different — not the same as another."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Silhouette",
    "Silhouete",
    "Silouette",
    "Sillhouette"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Silhouette — the dark outline of someone or something against light."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Belongings",
    "Paraphenalia",
    "Accessories",
    "Equipment"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Paraphernalia (not 'Paraphenalia') — miscellaneous articles needed for a particular activity."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Embarras",
    "Embaress",
    "Embarrass",
    "Embarass"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Embarrass — to cause someone to feel awkward or self-conscious."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Starting",
    "Opening",
    "Morning",
    "Beggining"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Correct spelling: Beginning (not 'Beggining') — the start of something."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Perseverance",
    "Perseverence",
    "Persevarance",
    "Perseveranse"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Perseverance — persistence in doing something despite difficulty."
  },
  {
   "question": "Select the correctly spelt word.",
   "options": [
    "Imortant",
    "Important",
    "Importtant",
    "Importent"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Correct spelling: Important — of great significance or value."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Generous",
    "Forgiving",
    "Magnanimious",
    "Charitable"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Correct spelling: Magnanimous (not 'Magnanimious') — generous or forgiving, especially towards a rival."
  },
  {
   "question": "Select the incorrectly spelt word.",
   "options": [
    "Equipment",
    "Instrument",
    "Device",
    "Aparatus"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correct spelling: Apparatus (not 'Aparatus') — equipment designed for a particular purpose."
  }
 ],
 "errors": [
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She insisted (B) to go alone (C) to the market (D) at night.",
   "options": [
    "(B) to go alone",
    "(A) She insisted",
    "(D) at night.",
    "(C) to the market"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'insist' is followed by 'on' + -ing form. Correction: 'on going alone'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He prevented me (B) to go (C) to the meeting (D) yesterday.",
   "options": [
    "(D) yesterday.",
    "(B) to go",
    "(C) to the meeting",
    "(A) He prevented me"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Verb patterns: 'prevent someone from doing something' is the correct pattern. Correction: 'from going'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The scissors (B) is on the table (C) near the book (D) in the room.",
   "options": [
    "(C) near the book",
    "(D) in the room.",
    "(B) is on the table",
    "(A) The scissors"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: 'scissors' is plural and takes a plural verb. Correction: 'are on the table'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) If he will come (B) tomorrow, I will give (C) him the book (D) without fail.",
   "options": [
    "(C) him the book",
    "(B) tomorrow, I will give",
    "(D) without fail.",
    "(A) If he will come"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Conditionals: in a first conditional, the if-clause uses the simple present, not 'will'. Correction: 'If he comes'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Mathematics (B) are my favourite subject (C) at school (D) this year.",
   "options": [
    "(B) are my favourite subject",
    "(D) this year.",
    "(C) at school",
    "(A) Mathematics"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: names of subjects like 'mathematics' are singular. Correction: 'is my favourite subject'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Despite of the rain, (B) we went out (C) for a walk (D) in the evening.",
   "options": [
    "(C) for a walk",
    "(A) Despite of the rain,",
    "(D) in the evening.",
    "(B) we went out"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Prepositions: 'despite' is not followed by 'of'; 'in spite of' is the phrase with 'of'. Correction: 'Despite the rain,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Between you and I, (B) this plan will not work (C) in practice (D) at all.",
   "options": [
    "(B) this plan will not work",
    "(C) in practice",
    "(A) Between you and I,",
    "(D) at all."
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Pronouns: after the preposition 'between', use the object pronoun 'me'. Correction: 'Between you and me,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She is taller (B) then her sister (C) in height (D) by two inches.",
   "options": [
    "(C) in height",
    "(A) She is taller",
    "(D) by two inches.",
    "(B) then her sister"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Comparatives: use 'than' after a comparative; 'then' refers to time. Correction: 'than her sister'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Either he or I (B) are responsible (C) for this work (D) today.",
   "options": [
    "(B) are responsible",
    "(A) Either he or I",
    "(D) today.",
    "(C) for this work"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: with 'either...or', the verb agrees with the nearer subject, 'I'. Correction: 'am responsible'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He talks as if he is the owner, (B) though he is not (C) the owner (D) of this shop.",
   "options": [
    "(C) the owner",
    "(A) He talks as if he is the owner,",
    "(D) of this shop.",
    "(B) though he is not"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Conditionals: 'as if' for an unreal situation takes 'were'. Correction: 'He talks as if he were the owner,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She is (B) more smarter than (C) her younger brother (D) in mathematics.",
   "options": [
    "(A) She is",
    "(D) in mathematics.",
    "(B) more smarter than",
    "(C) her younger brother"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Comparatives: do not use 'more' with a comparative ending in -er. Correction: 'smarter than'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She is one of those students who (B) has scored (C) full marks (D) in the test.",
   "options": [
    "(D) in the test.",
    "(A) She is one of those students who",
    "(C) full marks",
    "(B) has scored"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Subject-verb agreement: 'who' refers to 'those students' (plural), so the verb is plural. Correction: 'have scored'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Whom do you think (B) will win (C) the match (D) tomorrow?",
   "options": [
    "(A) Whom do you think",
    "(B) will win",
    "(C) the match",
    "(D) tomorrow?"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Pronouns: the pronoun is the subject of 'will win', so use 'who'. Correction: 'Who do you think'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Never I have seen (B) such a beautiful place (C) in my life (D) before.",
   "options": [
    "(B) such a beautiful place",
    "(A) Never I have seen",
    "(C) in my life",
    "(D) before."
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Inversion: after 'never' at the start of a sentence, the auxiliary comes before the subject. Correction: 'Never have I seen'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) We discussed (B) about the plan (C) in detail (D) yesterday.",
   "options": [
    "(D) yesterday.",
    "(A) We discussed",
    "(B) about the plan",
    "(C) in detail"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'discuss' is transitive and takes a direct object without 'about'. Correction: 'the plan'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Many a student (B) have failed (C) in this test (D) this year.",
   "options": [
    "(A) Many a student",
    "(D) this year.",
    "(C) in this test",
    "(B) have failed"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: 'many a' is followed by a singular noun and a singular verb. Correction: 'has failed'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) I wish (B) I am rich (C) enough to help (D) everyone in need.",
   "options": [
    "(B) I am rich",
    "(D) everyone in need.",
    "(A) I wish",
    "(C) enough to help"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Conditionals: after 'wish' for an unreal present situation, use 'were'. Correction: 'I were rich'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The childs (B) are playing (C) in the park (D) this evening.",
   "options": [
    "(D) this evening.",
    "(A) The childs",
    "(C) in the park",
    "(B) are playing"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Plurals: the plural of 'child' is irregular. Correction: 'The children'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) I have (B) went to the market (C) with my mother (D) this morning.",
   "options": [
    "(C) with my mother",
    "(A) I have",
    "(B) went to the market",
    "(D) this morning."
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Tense: 'have' is followed by the past participle, not the simple past. Correction: 'gone to the market'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Please give me (B) some informations (C) about the course (D) today.",
   "options": [
    "(D) today.",
    "(C) about the course",
    "(A) Please give me",
    "(B) some informations"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Countable/uncountable: 'information' is uncountable and has no plural. Correction: 'some information'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He succeeded (B) to pass the exam (C) with good marks (D) this year.",
   "options": [
    "(B) to pass the exam",
    "(A) He succeeded",
    "(C) with good marks",
    "(D) this year."
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'succeed' is followed by 'in' + -ing form. Correction: 'in passing the exam'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is enough strong (B) to lift this box (C) without help (D) from anyone.",
   "options": [
    "(B) to lift this box",
    "(A) He is enough strong",
    "(C) without help",
    "(D) from anyone."
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Word order: 'enough' comes after the adjective it modifies. Correction: 'He is strong enough'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The more you practise, (B) more you improve (C) in mathematics (D) every day.",
   "options": [
    "(A) The more you practise,",
    "(D) every day.",
    "(B) more you improve",
    "(C) in mathematics"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Comparatives: in the 'the more..., the more...' pattern, 'the' is needed in both parts. Correction: 'the more you improve'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Walking along the street, (B) a snake bit him (C) near the bushes (D) suddenly.",
   "options": [
    "(D) suddenly.",
    "(C) near the bushes",
    "(B) a snake bit him",
    "(A) Walking along the street,"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Modifiers: the opening phrase must refer to the subject; a snake was not walking. Correction: 'While he was walking along the street,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He (B) don't like coffee (C) in the morning (D) at all.",
   "options": [
    "(B) don't like coffee",
    "(D) at all.",
    "(A) He",
    "(C) in the morning"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Subject-verb agreement: with 'he', use 'doesn't', not 'don't'. Correction: 'doesn't like coffee'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is the man (B) whom I think (C) is honest (D) and hardworking.",
   "options": [
    "(C) is honest",
    "(B) whom I think",
    "(A) He is the man",
    "(D) and hardworking."
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Pronouns: 'who' is the subject of 'is honest', so the subject form is needed. Correction: 'who I think'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The furniture (B) are new (C) in this room (D) near the door.",
   "options": [
    "(A) The furniture",
    "(C) in this room",
    "(B) are new",
    "(D) near the door."
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Countable/uncountable: 'furniture' is uncountable and takes a singular verb. Correction: 'is new'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Unless you do not work hard, (B) you will fail (C) in the examination (D) this year.",
   "options": [
    "(B) you will fail",
    "(C) in the examination",
    "(D) this year.",
    "(A) Unless you do not work hard,"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Conditionals: 'unless' already means 'if not', so no extra 'not' is used. Correction: 'Unless you work hard,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The number of students (B) are increasing (C) in this school (D) every year.",
   "options": [
    "(B) are increasing",
    "(A) The number of students",
    "(C) in this school",
    "(D) every year."
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Subject-verb agreement: 'the number of' is singular. Correction: 'is increasing'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Wait here (B) until he does not come (C) back from office (D) this evening.",
   "options": [
    "(D) this evening.",
    "(B) until he does not come",
    "(A) Wait here",
    "(C) back from office"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Conjunctions: 'until' is not followed by a negative verb in this sense. Correction: 'until he comes'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The captain, as well as the players, (B) were present (C) at the meeting (D) yesterday.",
   "options": [
    "(C) at the meeting",
    "(D) yesterday.",
    "(B) were present",
    "(A) The captain, as well as the players,"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: 'as well as' does not make the subject plural; the subject is 'captain'. Correction: 'was present'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) It is you (B) who is to blame (C) for the delay (D) in work.",
   "options": [
    "(C) for the delay",
    "(D) in work.",
    "(A) It is you",
    "(B) who is to blame"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: the verb after 'who' agrees with its antecedent 'you'. Correction: 'who are to blame'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Neither the teacher nor the students (B) was present (C) in the hall (D) at that time.",
   "options": [
    "(B) was present",
    "(D) at that time.",
    "(A) Neither the teacher nor the students",
    "(C) in the hall"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Subject-verb agreement: with 'neither...nor', the verb agrees with the nearer subject, 'students' (plural). Correction: 'were present'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The teacher made (B) the students to write (C) the answers (D) in their notebooks.",
   "options": [
    "(D) in their notebooks.",
    "(B) the students to write",
    "(C) the answers",
    "(A) The teacher made"
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'make someone do something' uses the bare infinitive without 'to'. Correction: 'the students write'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) I am looking forward (B) to meet you (C) at the conference (D) next week.",
   "options": [
    "(D) next week.",
    "(C) at the conference",
    "(B) to meet you",
    "(A) I am looking forward"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Verb patterns: in 'look forward to', 'to' is a preposition and is followed by the -ing form. Correction: 'to meeting you'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Hardly had he reached the station (B) than the train (C) left the platform (D) without him.",
   "options": [
    "(D) without him.",
    "(A) Hardly had he reached the station",
    "(C) left the platform",
    "(B) than the train"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correlative conjunctions: 'hardly' is paired with 'when', not 'than'. Correction: 'when the train'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) No sooner did he arrive (B) when it started (C) to rain heavily (D) outside.",
   "options": [
    "(B) when it started",
    "(C) to rain heavily",
    "(A) No sooner did he arrive",
    "(D) outside."
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Correlative conjunctions: 'no sooner' is paired with 'than', not 'when'. Correction: 'than it started'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Me and Rahul (B) went to the library (C) after school (D) yesterday.",
   "options": [
    "(D) yesterday.",
    "(A) Me and Rahul",
    "(C) after school",
    "(B) went to the library"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Pronouns: use the subject pronoun 'I' as part of the subject. Correction: 'Rahul and I'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She likes singing, (B) dancing and (C) to paint pictures (D) in her free time.",
   "options": [
    "(D) in her free time.",
    "(B) dancing and",
    "(C) to paint pictures",
    "(A) She likes singing,"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Parallelism: items in a list must have the same grammatical form. Correction: 'painting pictures'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Only then he realised (B) the importance (C) of hard work (D) in life.",
   "options": [
    "(D) in life.",
    "(B) the importance",
    "(C) of hard work",
    "(A) Only then he realised"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Inversion: after 'only then' at the start, the auxiliary comes before the subject. Correction: 'Only then did he realise'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He asked me (B) where was I going (C) at that time (D) of night.",
   "options": [
    "(B) where was I going",
    "(A) He asked me",
    "(C) at that time",
    "(D) of night."
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Reported speech: reported questions use statement word order, not question inversion. Correction: 'where I was going'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Although he was tired, (B) but he continued (C) to work (D) till midnight.",
   "options": [
    "(C) to work",
    "(B) but he continued",
    "(A) Although he was tired,",
    "(D) till midnight."
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Conjunctions: 'although' and 'but' are not used together in the same sentence. Correction: 'he continued'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He, along with his friends, (B) are going (C) to the fair (D) today.",
   "options": [
    "(C) to the fair",
    "(A) He, along with his friends,",
    "(B) are going",
    "(D) today."
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: 'along with' does not make the subject plural; the subject is 'he'. Correction: 'is going'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Two years (B) are a long time (C) to wait (D) for a reply.",
   "options": [
    "(D) for a reply.",
    "(A) Two years",
    "(C) to wait",
    "(B) are a long time"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: a period of time treated as a single unit takes a singular verb. Correction: 'is a long time'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Rohan and Priya (B) is classmates (C) in the same school (D) this year.",
   "options": [
    "(B) is classmates",
    "(A) Rohan and Priya",
    "(D) this year.",
    "(C) in the same school"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Subject-verb agreement: two subjects joined by 'and' take a plural verb. Correction: 'are classmates'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is a (B) honest man (C) and everyone (D) respects him.",
   "options": [
    "(D) respects him.",
    "(A) He is a",
    "(B) honest man",
    "(C) and everyone"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Articles: use 'an' before a vowel sound; 'honest' begins with a vowel sound. Correction: 'He is an'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is more intelligent than (B) any student (C) in his class (D) at school.",
   "options": [
    "(D) at school.",
    "(C) in his class",
    "(B) any student",
    "(A) He is more intelligent than"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Comparatives: when comparing one member with the rest of the group, use 'any other'. Correction: 'any other student'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She resembles (B) to her mother (C) in appearance (D) very closely.",
   "options": [
    "(A) She resembles",
    "(C) in appearance",
    "(D) very closely.",
    "(B) to her mother"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'resemble' is transitive and takes a direct object without 'to'. Correction: 'her mother'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He speaks English (B) good (C) in the classroom (D) every day.",
   "options": [
    "(B) good",
    "(D) every day.",
    "(A) He speaks English",
    "(C) in the classroom"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Adverbs: use the adverb 'well' to modify the verb 'speaks'. Correction: 'well'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The news (B) are good (C) for our team (D) today.",
   "options": [
    "(D) today.",
    "(B) are good",
    "(A) The news",
    "(C) for our team"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Subject-verb agreement: 'news' is singular despite ending in -s. Correction: 'is good'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Seldom he visits (B) his village (C) during the year (D) these days.",
   "options": [
    "(B) his village",
    "(C) during the year",
    "(A) Seldom he visits",
    "(D) these days."
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Inversion: after a negative adverb like 'seldom' at the start, the auxiliary comes before the subject. Correction: 'Seldom does he visit'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The quality of these mangoes (B) are poor (C) this season (D) in the market.",
   "options": [
    "(D) in the market.",
    "(C) this season",
    "(A) The quality of these mangoes",
    "(B) are poor"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Subject-verb agreement: the subject is 'quality' (singular), not 'mangoes'. Correction: 'is poor'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He ordered (B) for a coffee (C) at the cafe (D) this morning.",
   "options": [
    "(B) for a coffee",
    "(A) He ordered",
    "(C) at the cafe",
    "(D) this morning."
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'order' takes a direct object without 'for'. Correction: 'a coffee'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) So tired he was (B) that he fell asleep (C) at once (D) on the sofa.",
   "options": [
    "(C) at once",
    "(A) So tired he was",
    "(D) on the sofa.",
    "(B) that he fell asleep"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Inversion: when 'so + adjective' begins a sentence, the verb comes before the subject. Correction: 'So tired was he'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) A number of students (B) is absent (C) from class (D) today.",
   "options": [
    "(C) from class",
    "(D) today.",
    "(B) is absent",
    "(A) A number of students"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Subject-verb agreement: 'a number of' means 'many' and takes a plural verb. Correction: 'are absent'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Let you and I (B) finish this work (C) before evening (D) today.",
   "options": [
    "(C) before evening",
    "(B) finish this work",
    "(D) today.",
    "(A) Let you and I"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Pronouns: after 'let', use the object pronoun 'me'. Correction: 'Let you and me'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Each boy and each girl (B) were given (C) a prize (D) at the function.",
   "options": [
    "(B) were given",
    "(C) a prize",
    "(D) at the function.",
    "(A) Each boy and each girl"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Subject-verb agreement: subjects preceded by 'each' take a singular verb. Correction: 'was given'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The list of items (B) are on the table (C) near the window (D) in the office.",
   "options": [
    "(D) in the office.",
    "(B) are on the table",
    "(C) near the window",
    "(A) The list of items"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Subject-verb agreement: the subject is 'list' (singular), not 'items'. Correction: 'is on the table'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She is the (B) most tallest girl (C) in her class (D) this year.",
   "options": [
    "(C) in her class",
    "(D) this year.",
    "(B) most tallest girl",
    "(A) She is the"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Superlatives: do not use 'most' with a superlative ending in -est. Correction: 'tallest girl'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She is married (B) with a doctor (C) who works (D) in Pune.",
   "options": [
    "(D) in Pune.",
    "(C) who works",
    "(A) She is married",
    "(B) with a doctor"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Prepositions: 'married' is followed by 'to'. Correction: 'to a doctor'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She prefers tea (B) than coffee (C) in the morning (D) every day.",
   "options": [
    "(B) than coffee",
    "(A) She prefers tea",
    "(D) every day.",
    "(C) in the morning"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Comparatives: 'prefer' is followed by 'to', not 'than'. Correction: 'to coffee'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Five kilometres (B) are a long distance (C) to walk (D) in this heat.",
   "options": [
    "(A) Five kilometres",
    "(B) are a long distance",
    "(D) in this heat.",
    "(C) to walk"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: a measure treated as a single unit takes a singular verb. Correction: 'is a long distance'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) They (B) was very happy (C) with the result (D) of the match.",
   "options": [
    "(C) with the result",
    "(D) of the match.",
    "(B) was very happy",
    "(A) They"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Subject-verb agreement: the plural subject 'they' takes 'were'. Correction: 'were very happy'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is senior (B) than me (C) in this office (D) by two years.",
   "options": [
    "(D) by two years.",
    "(A) He is senior",
    "(C) in this office",
    "(B) than me"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Comparatives: words like 'senior' take 'to', not 'than'. Correction: 'to me'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She is interested (B) on music (C) and practises (D) every morning.",
   "options": [
    "(B) on music",
    "(A) She is interested",
    "(C) and practises",
    "(D) every morning."
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Prepositions: 'interested' is followed by 'in'. Correction: 'in music'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) More than one student (B) were absent (C) from class (D) yesterday.",
   "options": [
    "(A) More than one student",
    "(B) were absent",
    "(D) yesterday.",
    "(C) from class"
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: 'more than one' with a singular noun takes a singular verb. Correction: 'was absent'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Yesterday I (B) go to the market (C) with my sister (D) in the evening.",
   "options": [
    "(C) with my sister",
    "(D) in the evening.",
    "(B) go to the market",
    "(A) Yesterday I"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Tense: 'yesterday' requires the simple past tense. Correction: 'went to the market'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He was accused (B) for theft (C) by the police (D) yesterday.",
   "options": [
    "(C) by the police",
    "(A) He was accused",
    "(D) yesterday.",
    "(B) for theft"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Prepositions: 'accused' is followed by 'of'. Correction: 'of theft'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Of the two brothers, (B) he is the tallest (C) in the family (D) at present.",
   "options": [
    "(B) he is the tallest",
    "(C) in the family",
    "(D) at present.",
    "(A) Of the two brothers,"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Comparatives: use the comparative, not the superlative, when comparing two. Correction: 'he is the taller'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She has a good command (B) on English (C) and speaks fluently (D) in public.",
   "options": [
    "(A) She has a good command",
    "(B) on English",
    "(C) and speaks fluently",
    "(D) in public."
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Prepositions: 'command' in this sense is followed by 'over'. Correction: 'over English'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) My father is a (B) engineer (C) in a large company (D) in Mumbai.",
   "options": [
    "(C) in a large company",
    "(D) in Mumbai.",
    "(A) My father is a",
    "(B) engineer"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Articles: use 'an' before a vowel sound. Correction: 'My father is an'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Had he worked hard, (B) he would pass (C) the examination (D) last year.",
   "options": [
    "(D) last year.",
    "(A) Had he worked hard,",
    "(C) the examination",
    "(B) he would pass"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Conditionals: in a third conditional, the result clause uses 'would have' + past participle. Correction: 'he would have passed'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is too weak (B) that he cannot walk (C) to the station (D) alone.",
   "options": [
    "(B) that he cannot walk",
    "(A) He is too weak",
    "(D) alone.",
    "(C) to the station"
   ],
   "correct": 0,
   "difficulty": "moderate",
   "explanation": "Sentence structure: 'too...to' is the correct pattern, not 'too...that'. Correction: 'to walk'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She does not have (B) many money (C) to buy (D) a new bag.",
   "options": [
    "(A) She does not have",
    "(B) many money",
    "(C) to buy",
    "(D) a new bag."
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Countable/uncountable: 'money' is uncountable, so use 'much', not 'many'. Correction: 'much money'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He runs (B) fastly (C) in every race (D) at school.",
   "options": [
    "(D) at school.",
    "(A) He runs",
    "(B) fastly",
    "(C) in every race"
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Adverbs: 'fast' is both adjective and adverb; 'fastly' is not a word. Correction: 'fast'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) If she had informed me earlier, (B) I would help her (C) at that time (D) without delay.",
   "options": [
    "(C) at that time",
    "(A) If she had informed me earlier,",
    "(D) without delay.",
    "(B) I would help her"
   ],
   "correct": 3,
   "difficulty": "difficult",
   "explanation": "Conditionals: a past unreal condition ('had informed') takes 'would have' + past participle in the result clause. Correction: 'I would have helped her'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) It is I (B) who is responsible (C) for this mistake (D) today.",
   "options": [
    "(B) who is responsible",
    "(A) It is I",
    "(C) for this mistake",
    "(D) today."
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: the verb after 'who' agrees with its antecedent 'I'. Correction: 'who am responsible'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She is afraid (B) from dogs (C) and avoids (D) the park.",
   "options": [
    "(A) She is afraid",
    "(B) from dogs",
    "(D) the park.",
    "(C) and avoids"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Prepositions: 'afraid' is followed by 'of'. Correction: 'of dogs'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) It is time (B) you go to bed (C) now (D) without delay.",
   "options": [
    "(A) It is time",
    "(D) without delay.",
    "(B) you go to bed",
    "(C) now"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Tense: after 'it is time', the verb is in the simple past to show the action is due. Correction: 'you went to bed'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She avoided (B) to meet him (C) at the party (D) last night.",
   "options": [
    "(C) at the party",
    "(D) last night.",
    "(A) She avoided",
    "(B) to meet him"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'avoid' is followed by the -ing form. Correction: 'meeting him'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She (B) go to school (C) by bus (D) every day.",
   "options": [
    "(B) go to school",
    "(D) every day.",
    "(A) She",
    "(C) by bus"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Subject-verb agreement: a singular subject in the simple present takes a verb ending in -s. Correction: 'goes to school'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is one of the best (B) player in the team (C) this season (D) without doubt.",
   "options": [
    "(C) this season",
    "(B) player in the team",
    "(A) He is one of the best",
    "(D) without doubt."
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Plurals: after 'one of the best', the noun is plural. Correction: 'players in the team'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) I saw him (B) to cross the road (C) near the school (D) this morning.",
   "options": [
    "(D) this morning.",
    "(A) I saw him",
    "(B) to cross the road",
    "(C) near the school"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Verb patterns: after verbs of perception like 'see', use the bare infinitive or -ing form, not 'to' + verb. Correction: 'cross the road'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Scarcely had she left (B) than the phone (C) began to ring (D) loudly.",
   "options": [
    "(A) Scarcely had she left",
    "(C) began to ring",
    "(D) loudly.",
    "(B) than the phone"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Correlative conjunctions: 'scarcely' is paired with 'when', not 'than'. Correction: 'when the phone'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Being a rainy day, (B) we stayed at home (C) all day (D) yesterday.",
   "options": [
    "(A) Being a rainy day,",
    "(B) we stayed at home",
    "(C) all day",
    "(D) yesterday."
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Modifiers: 'being a rainy day' cannot refer to 'we'; use 'it being'. Correction: 'It being a rainy day,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The book is (B) on table (C) beside the lamp (D) in my room.",
   "options": [
    "(C) beside the lamp",
    "(B) on table",
    "(A) The book is",
    "(D) in my room."
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Articles: a singular countable noun like 'table' needs an article here. Correction: 'on the table'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The book which (B) I bought it yesterday (C) is on the table (D) now.",
   "options": [
    "(D) now.",
    "(A) The book which",
    "(B) I bought it yesterday",
    "(C) is on the table"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Relative clauses: 'which' is already the object of 'bought', so 'it' is extra. Correction: 'I bought yesterday'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is used to (B) wake up early (C) every day (D) for his job.",
   "options": [
    "(C) every day",
    "(D) for his job.",
    "(A) He is used to",
    "(B) wake up early"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'be used to' is followed by the -ing form. Correction: 'waking up early'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He arrived (B) at Monday (C) for the meeting (D) in Delhi.",
   "options": [
    "(B) at Monday",
    "(D) in Delhi.",
    "(C) for the meeting",
    "(A) He arrived"
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Prepositions: use 'on' before days of the week. Correction: 'on Monday'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He has been working here (B) since three years (C) without a break (D) in this company.",
   "options": [
    "(D) in this company.",
    "(B) since three years",
    "(C) without a break",
    "(A) He has been working here"
   ],
   "correct": 1,
   "difficulty": "easy",
   "explanation": "Prepositions: use 'for' with a period of time and 'since' with a point of time. Correction: 'for three years'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Each of the students (B) have a notebook (C) for the class (D) today.",
   "options": [
    "(C) for the class",
    "(A) Each of the students",
    "(B) have a notebook",
    "(D) today."
   ],
   "correct": 2,
   "difficulty": "easy",
   "explanation": "Subject-verb agreement: 'each' is singular and takes a singular verb. Correction: 'has a notebook'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He let me (B) to go home (C) early (D) yesterday.",
   "options": [
    "(D) yesterday.",
    "(A) He let me",
    "(C) early",
    "(B) to go home"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'let someone do something' uses the bare infinitive without 'to'. Correction: 'go home'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is as tall, if not taller than, (B) his elder brother (C) in height (D) now.",
   "options": [
    "(A) He is as tall, if not taller than,",
    "(B) his elder brother",
    "(D) now.",
    "(C) in height"
   ],
   "correct": 0,
   "difficulty": "difficult",
   "explanation": "Comparatives: 'as tall' must be completed with 'as' before the comparison is interrupted. Correction: 'He is as tall as, if not taller than,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He is comparatively (B) better today (C) than yesterday (D) after rest.",
   "options": [
    "(B) better today",
    "(A) He is comparatively",
    "(C) than yesterday",
    "(D) after rest."
   ],
   "correct": 1,
   "difficulty": "moderate",
   "explanation": "Comparatives: 'comparatively' is not used with a comparative adjective like 'better'. Correction: 'He is'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) He told (B) that he was ill (C) and could not come (D) to office.",
   "options": [
    "(B) that he was ill",
    "(D) to office.",
    "(A) He told",
    "(C) and could not come"
   ],
   "correct": 2,
   "difficulty": "moderate",
   "explanation": "Reported speech: 'tell' needs an object; 'say' does not. Correction: 'He told me'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) The committee (B) comprises of (C) five members (D) from different departments.",
   "options": [
    "(D) from different departments.",
    "(C) five members",
    "(A) The committee",
    "(B) comprises of"
   ],
   "correct": 3,
   "difficulty": "moderate",
   "explanation": "Verb patterns: 'comprise' is not followed by 'of'; 'consist of' is the phrase with 'of'. Correction: 'comprises'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) One of my friend (B) is a doctor (C) in this hospital (D) near our house.",
   "options": [
    "(A) One of my friend",
    "(B) is a doctor",
    "(C) in this hospital",
    "(D) near our house."
   ],
   "correct": 0,
   "difficulty": "easy",
   "explanation": "Plurals: after 'one of', the noun is plural. Correction: 'One of my friends'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) A pair of trousers (B) are hanging (C) on the chair (D) near the door.",
   "options": [
    "(C) on the chair",
    "(B) are hanging",
    "(A) A pair of trousers",
    "(D) near the door."
   ],
   "correct": 1,
   "difficulty": "difficult",
   "explanation": "Subject-verb agreement: the subject is 'pair' (singular), not 'trousers'. Correction: 'is hanging'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) Not only he came late, (B) but he also forgot (C) his notebook (D) at home.",
   "options": [
    "(D) at home.",
    "(B) but he also forgot",
    "(A) Not only he came late,",
    "(C) his notebook"
   ],
   "correct": 2,
   "difficulty": "difficult",
   "explanation": "Inversion: when 'not only' begins a clause, the auxiliary comes before the subject. Correction: 'Not only did he come late,'."
  },
  {
   "question": "Select the part of the sentence that contains a grammatical error. (A) She did not (B) went to school (C) because she was ill (D) yesterday.",
   "options": [
    "(D) yesterday.",
    "(A) She did not",
    "(C) because she was ill",
    "(B) went to school"
   ],
   "correct": 3,
   "difficulty": "easy",
   "explanation": "Tense: after 'did not', use the base form of the verb. Correction: 'go to school'."
  }
 ]
};
