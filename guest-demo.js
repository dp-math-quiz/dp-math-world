/* DP MATH WORLD — Restricted Guest Demo (Dibin, 2026-12-30)
 *
 * No login, no personal data, no score saving. A guest may open ONLY:
 *   - the COMPLETE first 2 chapters/topics of each section in
 *     DP_GUEST_DEMOS below (30 chapters/topics across 14 sections;
 *     Kerala SCERT = first 2 chapters of Class 9 AND first 2 of SSLC):
 *     full chapter quiz (every question in the bank, finish anytime),
 *     revision/study notes, and for Classes 5, 7-10 the Maths Town
 *     Chapter 1-2 games, and
 *   - 3 Strong Base games: Tap & Win, Frog Jump (Rainbow World /
 *     Level 1, Addition, single player) and Vallam Kali battle
 *     (2-Player same device + computer opponent, Addition).
 *     3D Beta Vallam Kali stays login-gated (free-member Easy explore).
 * Everything else — chapter/topic 3+, mocks, other notes/guides,
 * other Maths Town chapters, 3D Beta, GK, Ramanujan, free test,
 * Classic Practice, other battle games, profile/admin — login-gated,
 * direct hash URLs and standalone pages (existing gates unchanged).
 * Banking is Coming Soon (no question bank yet), so it has no demo.
 *
 * Guest prompts follow the selected site language (8 languages).
 * Question language keeps the site rules: Classes 5-12 / SSC / RRB /
 * UPSC English medium (CTET bilingual EN/HI), Kerala SCERT EN/ML
 * medium, Kerala PSC Malayalam only.
 * This file never writes localStorage/sessionStorage except the
 * session-only guest-game flag set in index.html's gate helpers,
 * and never calls any score/profile/Firestore save function.
 */
(function (global) {
  'use strict';

  var STRINGS = {
    en: {
      entryTitle: '👋 Guest Demo — No Login',
      entryDesc: 'Try the first 2 chapters/topics of every section complete (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games. No login, score not saved.',
      entryBtn: '▶ Try Guest Demo',
      title: '👋 Guest Demo',
      sub: 'No login needed. Pick a section and open the complete first 2 chapters/topics — full quiz and notes (Classes 5, 7–10 also get the Maths Town game) — or play 3 Strong Base games.',
      notSaved: '🔒 Guest Demo is limited: your score is NOT saved and no personal data is collected. Everything else needs login.',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: '3 games are open for guests: Tap & Win, Frog Jump and Vallam Kali battle (2-Player + computer). All other games need login.',
      play: '▶ Play',
      loginMore: 'Want all chapters, games, mocks and saved scores?',
      loginBtn: '🔐 Login / Register Free',
      backDemo: '← All Guest Demos',
      questionOf: 'Question {a} of {b}',
      score: 'Score',
      correct: '✓ Correct!',
      wrong: '✕ Not quite.',
      next: 'Next →',
      finish: 'See Result ⭐',
      resultTitle: 'Guest Demo Finished! 🎉',
      resultMsg: 'This score was not saved. Login free to save your scores, open every chapter and play all games.',
      tryAnother: 'Try Another Demo',
      loading: '⏳ Loading questions…',
      loadFail: '⚠️ Questions could not load. Check your internet and try again.',
      retry: '↻ Retry',
      lockedNote: '🔐 All other chapters, topics, games and mocks need login.'
    },
    ml: {
      entryTitle: '👋 Guest Demo — Login വേണ്ട',
      entryDesc: 'ഓരോ section-ന്റെയും ആദ്യ 2 chapters/topics complete ആയിട്ട് (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games പരീക്ഷിക്കൂ. Login വേണ്ട, score save ചെയ്യില്ല.',
      entryBtn: '▶ Guest Demo പരീക്ഷിക്കൂ',
      title: '👋 Guest Demo',
      sub: 'Login വേണ്ട. ഒരു section തിരഞ്ഞെടുത്ത് അതിന്റെ ആദ്യ 2 chapters/topics-ൽ നിന്ന് complete chapters തുറക്കൂ — full quiz, notes (Classes 5, 7–10: Maths Town game) — അല്ലെങ്കിൽ 3 Strong Base games കളിക്കൂ.',
      notSaved: '🔒 Guest Demo പരിമിതമാണ്: നിങ്ങളുടെ score save ചെയ്യില്ല, personal data ഒന്നും ശേഖരിക്കില്ല. ബാക്കിയെല്ലാത്തിനും login വേണം.',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: 'Guest-കൾക്ക് 3 games തുറന്നിരിക്കുന്നു: Tap & Win, Frog Jump, Vallam Kali battle (2-Player + computer). മറ്റ് games-ന് login വേണം.',
      play: '▶ കളിക്കൂ',
      loginMore: 'എല്ലാ chapters, games, mocks, saved scores എന്നിവ വേണോ?',
      loginBtn: '🔐 സൗജന്യമായി Login / Register ചെയ്യൂ',
      backDemo: '← എല്ലാ Guest Demos',
      questionOf: 'ചോദ്യം {a} / {b}',
      score: 'Score',
      correct: '✓ ശരിയാണ്!',
      wrong: '✕ ശരിയല്ല.',
      next: 'അടുത്തത് →',
      finish: 'Result കാണൂ ⭐',
      resultTitle: 'Guest Demo കഴിഞ്ഞു! 🎉',
      resultMsg: 'ഈ score save ചെയ്തിട്ടില്ല. Scores save ചെയ്യാനും എല്ലാ chapters തുറക്കാനും എല്ലാ games കളിക്കാനും സൗജന്യമായി login ചെയ്യൂ.',
      tryAnother: 'മറ്റൊരു Demo പരീക്ഷിക്കൂ',
      loading: '⏳ ചോദ്യങ്ങൾ load ചെയ്യുന്നു…',
      loadFail: '⚠️ ചോദ്യങ്ങൾ load ചെയ്യാൻ പറ്റിയില്ല. Internet check ചെയ്ത് വീണ്ടും ശ്രമിക്കൂ.',
      retry: '↻ വീണ്ടും ശ്രമിക്കൂ',
      lockedNote: '🔐 മറ്റ് എല്ലാ chapters, topics, games, mocks എന്നിവയ്ക്കും login വേണം.'
    },
    hi: {
      entryTitle: '👋 Guest Demo — लॉगिन नहीं चाहिए',
      entryDesc: 'हर section के पहले 2 chapters/topics पूरे (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games आज़माएँ। लॉगिन नहीं, score save नहीं होगा।',
      entryBtn: '▶ Guest Demo आज़माएँ',
      title: '👋 Guest Demo',
      sub: 'लॉगिन नहीं चाहिए। कोई section चुनें और उसके पहले 2 chapters/topics से पूरे chapters खोलें — full quiz, notes (Classes 5, 7–10: Maths Town game) — या 3 Strong Base games खेलें।',
      notSaved: '🔒 Guest Demo सीमित है: आपका score save नहीं होगा और कोई personal data नहीं लिया जाएगा। बाकी सबके लिए लॉगिन चाहिए।',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: 'Guests के लिए 3 games खुले हैं: Tap & Win, Frog Jump और Vallam Kali battle (2-Player + computer)। बाकी games के लिए लॉगिन चाहिए।',
      play: '▶ खेलें',
      loginMore: 'सभी chapters, games, mocks और saved scores चाहिए?',
      loginBtn: '🔐 मुफ़्त लॉगिन / Register करें',
      backDemo: '← सभी Guest Demos',
      questionOf: 'प्रश्न {a} / {b}',
      score: 'Score',
      correct: '✓ सही!',
      wrong: '✕ सही नहीं।',
      next: 'अगला →',
      finish: 'Result देखें ⭐',
      resultTitle: 'Guest Demo पूरा! 🎉',
      resultMsg: 'यह score save नहीं हुआ। Scores save करने, हर chapter खोलने और सभी games खेलने के लिए मुफ़्त लॉगिन करें।',
      tryAnother: 'एक और Demo आज़माएँ',
      loading: '⏳ प्रश्न load हो रहे हैं…',
      loadFail: '⚠️ प्रश्न load नहीं हुए। Internet जाँचकर फिर कोशिश करें।',
      retry: '↻ फिर कोशिश करें',
      lockedNote: '🔐 बाकी सभी chapters, topics, games और mocks के लिए लॉगिन चाहिए।'
    },
    ta: {
      entryTitle: '👋 Guest Demo — Login தேவையில்லை',
      entryDesc: 'ஒவ்வொரு section-இன் முதல் 2 chapters/topics முழுமையாக (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games முயற்சிக்கவும். Login இல்லை, score save ஆகாது.',
      entryBtn: '▶ Guest Demo முயற்சிக்கவும்',
      title: '👋 Guest Demo',
      sub: 'Login தேவையில்லை. ஒரு section-ஐத் தேர்ந்தெடுத்து அதன் முதல் 2 chapters/topics-இலிருந்து முழு chapters திறக்கவும் — full quiz, notes (Classes 5, 7–10: Maths Town game) — அல்லது 3 Strong Base games விளையாடவும்.',
      notSaved: '🔒 Guest Demo வரையறுக்கப்பட்டது: உங்கள் score save ஆகாது, personal data எதுவும் சேகரிக்கப்படாது. மற்ற அனைத்திற்கும் login தேவை.',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: 'Guests-க்கு 3 games திறந்துள்ளன: Tap & Win, Frog Jump மற்றும் Vallam Kali battle (2-Player + computer). மற்ற games-க்கு login தேவை.',
      play: '▶ விளையாடவும்',
      loginMore: 'அனைத்து chapters, games, mocks மற்றும் saved scores வேண்டுமா?',
      loginBtn: '🔐 இலவசமாக Login / Register செய்யவும்',
      backDemo: '← அனைத்து Guest Demos',
      questionOf: 'கேள்வி {a} / {b}',
      score: 'Score',
      correct: '✓ சரி!',
      wrong: '✕ சரியில்லை.',
      next: 'அடுத்தது →',
      finish: 'Result பார்க்கவும் ⭐',
      resultTitle: 'Guest Demo முடிந்தது! 🎉',
      resultMsg: 'இந்த score save ஆகவில்லை. Scores save செய்ய, ஒவ்வொரு chapter-ஐயும் திறக்க, அனைத்து games விளையாட இலவசமாக login செய்யவும்.',
      tryAnother: 'மற்றொரு Demo முயற்சிக்கவும்',
      loading: '⏳ கேள்விகள் load ஆகின்றன…',
      loadFail: '⚠️ கேள்விகள் load ஆகவில்லை. Internet சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
      retry: '↻ மீண்டும் முயற்சிக்கவும்',
      lockedNote: '🔐 மற்ற அனைத்து chapters, topics, games, mocks-க்கும் login தேவை.'
    },
    te: {
      entryTitle: '👋 Guest Demo — Login అవసరం లేదు',
      entryDesc: 'ప్రతి section మొదటి 2 chapters/topics పూర్తిగా (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games ప్రయత్నించండి. Login లేదు, score save కాదు.',
      entryBtn: '▶ Guest Demo ప్రయత్నించండి',
      title: '👋 Guest Demo',
      sub: 'Login అవసరం లేదు. ఒక section ఎంచుకుని దాని మొదటి 2 chapters/topics నుండి పూర్తి chapters తెరవండి — full quiz, notes (Classes 5, 7–10: Maths Town game) — లేదా 3 Strong Base games ఆడండి.',
      notSaved: '🔒 Guest Demo పరిమితం: మీ score save కాదు, personal data ఏదీ సేకరించబడదు. మిగిలిన అన్నింటికీ login కావాలి.',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: 'Guests కోసం 3 games తెరిచి ఉన్నాయి: Tap & Win, Frog Jump మరియు Vallam Kali battle (2-Player + computer). ఇతర games కోసం login కావాలి.',
      play: '▶ ఆడండి',
      loginMore: 'అన్ని chapters, games, mocks మరియు saved scores కావాలా?',
      loginBtn: '🔐 ఉచితంగా Login / Register చేయండి',
      backDemo: '← అన్ని Guest Demos',
      questionOf: 'ప్రశ్న {a} / {b}',
      score: 'Score',
      correct: '✓ సరైనది!',
      wrong: '✕ సరైనది కాదు.',
      next: 'తదుపరి →',
      finish: 'Result చూడండి ⭐',
      resultTitle: 'Guest Demo పూర్తయింది! 🎉',
      resultMsg: 'ఈ score save కాలేదు. Scores save చేయడానికి, ప్రతి chapter తెరవడానికి, అన్ని games ఆడటానికి ఉచితంగా login చేయండి.',
      tryAnother: 'మరో Demo ప్రయత్నించండి',
      loading: '⏳ ప్రశ్నలు load అవుతున్నాయి…',
      loadFail: '⚠️ ప్రశ్నలు load కాలేదు. Internet చూసి మళ్లీ ప్రయత్నించండి.',
      retry: '↻ మళ్లీ ప్రయత్నించండి',
      lockedNote: '🔐 మిగిలిన అన్ని chapters, topics, games, mocks కోసం login కావాలి.'
    },
    kn: {
      entryTitle: '👋 Guest Demo — Login ಬೇಡ',
      entryDesc: 'ಪ್ರತಿ section ನ ಮೊದಲ 2 chapters/topics ಪೂರ್ಣವಾಗಿ (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games ಪ್ರಯತ್ನಿಸಿ. Login ಇಲ್ಲ, score save ಆಗುವುದಿಲ್ಲ.',
      entryBtn: '▶ Guest Demo ಪ್ರಯತ್ನಿಸಿ',
      title: '👋 Guest Demo',
      sub: 'Login ಬೇಡ. ಒಂದು section ಆಯ್ಕೆಮಾಡಿ ಅದರ ಮೊದಲ 2 chapters/topics ನಿಂದ ಪೂರ್ಣ chapters ತೆರೆಯಿರಿ — full quiz, notes (Classes 5, 7–10: Maths Town game) — ಅಥವಾ 3 Strong Base games ಆಡಿ.',
      notSaved: '🔒 Guest Demo ಸೀಮಿತ: ನಿಮ್ಮ score save ಆಗುವುದಿಲ್ಲ ಮತ್ತು personal data ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ. ಉಳಿದ ಎಲ್ಲದಕ್ಕೂ login ಬೇಕು.',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: 'Guests ಗಾಗಿ 3 games ತೆರೆದಿವೆ: Tap & Win, Frog Jump ಮತ್ತು Vallam Kali battle (2-Player + computer). ಇತರ games ಗೆ login ಬೇಕು.',
      play: '▶ ಆಡಿ',
      loginMore: 'ಎಲ್ಲಾ chapters, games, mocks ಮತ್ತು saved scores ಬೇಕೇ?',
      loginBtn: '🔐 ಉಚಿತವಾಗಿ Login / Register ಮಾಡಿ',
      backDemo: '← ಎಲ್ಲಾ Guest Demos',
      questionOf: 'ಪ್ರಶ್ನೆ {a} / {b}',
      score: 'Score',
      correct: '✓ ಸರಿ!',
      wrong: '✕ ಸರಿಯಲ್ಲ.',
      next: 'ಮುಂದಿನದು →',
      finish: 'Result ನೋಡಿ ⭐',
      resultTitle: 'Guest Demo ಮುಗಿಯಿತು! 🎉',
      resultMsg: 'ಈ score save ಆಗಿಲ್ಲ. Scores save ಮಾಡಲು, ಪ್ರತಿ chapter ತೆರೆಯಲು ಮತ್ತು ಎಲ್ಲಾ games ಆಡಲು ಉಚಿತವಾಗಿ login ಮಾಡಿ.',
      tryAnother: 'ಇನ್ನೊಂದು Demo ಪ್ರಯತ್ನಿಸಿ',
      loading: '⏳ ಪ್ರಶ್ನೆಗಳು load ಆಗುತ್ತಿವೆ…',
      loadFail: '⚠️ ಪ್ರಶ್ನೆಗಳು load ಆಗಲಿಲ್ಲ. Internet ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      retry: '↻ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      lockedNote: '🔐 ಉಳಿದ ಎಲ್ಲಾ chapters, topics, games, mocks ಗೆ login ಬೇಕು.'
    },
    mr: {
      entryTitle: '👋 Guest Demo — Login नको',
      entryDesc: 'प्रत्येक section चे पहिले 2 chapters/topics पूर्ण (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games वापरून पहा. Login नाही, score save होणार नाही.',
      entryBtn: '▶ Guest Demo वापरून पहा',
      title: '👋 Guest Demo',
      sub: 'Login नको. एक section निवडा आणि त्याच्या पहिल्या 2 chapters/topics मधून पूर्ण chapters उघडा — full quiz, notes (Classes 5, 7–10: Maths Town game) — किंवा 3 Strong Base games खेळा.',
      notSaved: '🔒 Guest Demo मर्यादित आहे: तुमचा score save होणार नाही आणि personal data घेतला जाणार नाही. बाकी सर्वासाठी login लागेल.',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: 'Guests साठी 3 games उघडे आहेत: Tap & Win, Frog Jump आणि Vallam Kali battle (2-Player + computer). इतर games साठी login लागेल.',
      play: '▶ खेळा',
      loginMore: 'सर्व chapters, games, mocks आणि saved scores हवे आहेत?',
      loginBtn: '🔐 मोफत Login / Register करा',
      backDemo: '← सर्व Guest Demos',
      questionOf: 'प्रश्न {a} / {b}',
      score: 'Score',
      correct: '✓ बरोबर!',
      wrong: '✕ बरोबर नाही.',
      next: 'पुढचा →',
      finish: 'Result पहा ⭐',
      resultTitle: 'Guest Demo संपला! 🎉',
      resultMsg: 'हा score save झाला नाही. Scores save करण्यासाठी, प्रत्येक chapter उघडण्यासाठी आणि सर्व games खेळण्यासाठी मोफत login करा.',
      tryAnother: 'दुसरा Demo वापरून पहा',
      loading: '⏳ प्रश्न load होत आहेत…',
      loadFail: '⚠️ प्रश्न load झाले नाहीत. Internet तपासून पुन्हा प्रयत्न करा.',
      retry: '↻ पुन्हा प्रयत्न करा',
      lockedNote: '🔐 बाकी सर्व chapters, topics, games, mocks साठी login लागेल.'
    },
    bn: {
      entryTitle: '👋 Guest Demo — Login লাগবে না',
      entryDesc: 'প্রতিটি section-এর প্রথম 2 chapters/topics সম্পূর্ণ (full quiz + notes; Maths Town game for Classes 5, 7–10) + 3 games চেষ্টা করুন। Login নেই, score save হবে না।',
      entryBtn: '▶ Guest Demo চেষ্টা করুন',
      title: '👋 Guest Demo',
      sub: 'Login লাগবে না। একটি section বেছে তার প্রথম 2 chapters/topics থেকে সম্পূর্ণ chapters খুলুন — full quiz, notes (Classes 5, 7–10: Maths Town game) — অথবা 3 Strong Base games খেলুন।',
      notSaved: '🔒 Guest Demo সীমিত: আপনার score save হবে না এবং কোনো personal data নেওয়া হবে না। বাকি সবকিছুর জন্য login লাগবে।',
      demo10: '▶ Full Chapter Quiz',
      notesBtn: '📖 Notes',
      townBtn: '🏘️ Play Maths Town Game',
      finishAnytime: 'Finish & See Result ⭐',
      gamesTitle: '🎮 Guest Games — Strong Base Maths',
      gamesDesc: 'Guests-এর জন্য 3 games খোলা আছে: Tap & Win, Frog Jump এবং Vallam Kali battle (2-Player + computer)। অন্য games-এর জন্য login লাগবে।',
      play: '▶ খেলুন',
      loginMore: 'সব chapters, games, mocks এবং saved scores চান?',
      loginBtn: '🔐 বিনামূল্যে Login / Register করুন',
      backDemo: '← সব Guest Demos',
      questionOf: 'প্রশ্ন {a} / {b}',
      score: 'Score',
      correct: '✓ ঠিক!',
      wrong: '✕ ঠিক নয়।',
      next: 'পরেরটি →',
      finish: 'Result দেখুন ⭐',
      resultTitle: 'Guest Demo শেষ! 🎉',
      resultMsg: 'এই score save হয়নি। Scores save করতে, প্রতিটি chapter খুলতে এবং সব games খেলতে বিনামূল্যে login করুন।',
      tryAnother: 'আরেকটি Demo চেষ্টা করুন',
      loading: '⏳ প্রশ্ন load হচ্ছে…',
      loadFail: '⚠️ প্রশ্ন load হয়নি। Internet দেখে আবার চেষ্টা করুন।',
      retry: '↻ আবার চেষ্টা করুন',
      lockedNote: '🔐 বাকি সব chapters, topics, games, mocks-এর জন্য login লাগবে।'
    }
  };

  /* Allowlist: first 2 chapters/topics per section. Ids are checked
   * against the real banks by the guest matrix test; labels mirror
   * the chapter/topic names in those banks. */
  var DP_GUEST_DEMOS = [
    { section: 'class5', label: 'Class 5', items: [
      { id: '1', label: 'Chapter 1: We the Travellers – I', town: 'class5-chapter-1.html' },
      { id: '2', label: 'Chapter 2: Fractions', town: 'class5-chapter-2.html' } ] },
    { section: 'class6', label: 'Class 6', items: [
      { id: '1', label: 'Chapter 1: Patterns in Mathematics', town: 'class6-chapter-1.html' },
      { id: '2', label: 'Chapter 2: Lines and Angles', town: 'class6-chapter-2.html' } ] },
    { section: 'class7', label: 'Class 7', items: [
      { id: '1', label: 'Chapter 1: Large Numbers Around Us', town: 'class7-chapter-1.html' },
      { id: '2', label: 'Chapter 2: Arithmetic Expressions', town: 'class7-chapter-2.html' } ] },
    { section: 'class8', label: 'Class 8', items: [
      { id: '1', label: 'Chapter 1: A Square and A Cube', town: 'class8-part1-chapter-1.html' },
      { id: '2', label: 'Chapter 2: Power Play', town: 'class8-part1-chapter-2.html' } ] },
    { section: 'class9', label: 'Class 9', items: [
      { id: '1', label: 'Chapter 1: Orienting Yourself: The Use of Coordinates', town: 'class9-chapter-1.html' },
      { id: '2', label: 'Chapter 2: Introduction to Linear Polynomials', town: 'class9-chapter-2.html' } ] },
    { section: 'class10', label: 'Class 10', items: [
      { id: '1', label: 'Chapter 1: Real Numbers', town: 'maths-town.html' },
      { id: '2', label: 'Chapter 2: Polynomials', town: 'maths-town-chapter-2.html' } ] },
    { section: 'class11', label: 'Class 11', items: [
      { id: '1', label: 'Chapter 1: Sets' },
      { id: '2', label: 'Chapter 2: Relations and Functions' } ] },
    { section: 'class12', label: 'Class 12', items: [
      { id: '1', label: 'Chapter 1: Relations and Functions' },
      { id: '2', label: 'Chapter 2: Inverse Trigonometric Functions' } ] },
    { section: 'ssc', label: 'SSC', items: [
      { id: 'number', label: 'Number System, Fractions & Decimals' },
      { id: 'percentage', label: 'Percentage' } ] },
    { section: 'rrb', label: 'RRB', items: [
      { id: 'number', label: 'Number System, Fractions & Decimals' },
      { id: 'percentage', label: 'Percentage' } ] },
    { section: 'ctet', label: 'CTET Paper II', items: [
      { id: 'maths', label: 'Mathematics' },
      { id: 'sst', label: 'Social Studies' } ] },
    { section: 'upsc', label: 'UPSC CSAT', items: [
      { id: '1', label: '1. Number System, Divisibility & Remainders' },
      { id: '2', label: '2. Percentage, Profit & Ratio' } ] },
    { section: 'kerala-psc', label: 'Kerala PSC — LD Clerk (മലയാളം)', items: [
      { id: 'history', label: 'ചരിത്രം (History)' },
      { id: 'geography', label: 'ഭൂമിശാസ്ത്രം (Geography)' } ] },
    { section: 'kerala-scert', label: 'Kerala SCERT / SSLC', items: [
      { id: 'c9-ch1', label: 'Class 9 · 1. Pairs of Equations' },
      { id: 'c9-ch2', label: 'Class 9 · 2. New Numbers' },
      { id: 'sslc-ch1', label: 'SSLC · 1. Arithmetic Sequences' },
      { id: 'sslc-ch2', label: 'SSLC · 2. Circles and Angles' } ] }
  ];
  var DP_GUEST_GAMES = [
    { id: 'tap', icon: '👆', label: 'Tap & Win' },
    { id: 'frog', icon: '🐸', label: 'Frog Jump' },
    { id: 'boat', icon: '🚤', label: 'Vallam Kali (2-Player)' }
  ];

  function lang() {
    var l = 'en';
    try {
      if (global.DpI18n && typeof global.DpI18n.getLang === 'function') l = global.DpI18n.getLang();
      else l = global.localStorage.getItem('dpSiteLang') || 'en';
    } catch (e) {}
    return STRINGS[l] ? l : 'en';
  }
  function t(key) {
    var s = STRINGS[lang()] || STRINGS.en;
    return s[key] || STRINGS.en[key] || key;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function findDemo(section, id) {
    for (var i = 0; i < DP_GUEST_DEMOS.length; i++) {
      if (DP_GUEST_DEMOS[i].section !== section) continue;
      for (var j = 0; j < DP_GUEST_DEMOS[i].items.length; j++) {
        if (DP_GUEST_DEMOS[i].items[j].id === String(id)) {
          return { section: DP_GUEST_DEMOS[i], item: DP_GUEST_DEMOS[i].items[j] };
        }
      }
    }
    return null;
  }
  function isAllowed(section, id) { return !!findDemo(section, id); }

  var state = null; // {section, item, questions, index, score, picked}

  function bodyEl() { return document.getElementById('guestDemoBody'); }

  function renderEntry() {
    var title = document.getElementById('guestEntryTitle');
    var desc = document.getElementById('guestEntryDesc');
    var btn = document.getElementById('guestEntryBtn');
    if (title) title.textContent = t('entryTitle');
    if (desc) desc.textContent = t('entryDesc');
    if (btn) btn.textContent = t('entryBtn');
  }

  function renderHub() {
    state = null;
    var el = bodyEl();
    if (!el) return;
    var html = '<h3 class="lp-h">' + esc(t('title')) + '</h3>' +
      '<p class="lp-note">' + esc(t('sub')) + '</p>' +
      '<p class="guest-notsaved" role="note">' + esc(t('notSaved')) + '</p>';
    html += '<div class="lp-grid lp-grid-3">' + DP_GUEST_DEMOS.map(function (sec) {
      return '<div class="lp-tile guest-tile"><h4>' + esc(sec.label) + '</h4>' +
        sec.items.map(function (item) {
          return '<div class="guest-demo-row"><span>' + esc(item.label) + '</span>' +
            '<button type="button" class="lp-btn lp-btn-primary lp-btn-small" ' +
            'onclick="dpGuestStartDemo(\'' + sec.section + '\',\'' + item.id + '\')">' +
            esc(t('demo10')) + '</button>' +
            '<button type="button" class="lp-btn lp-btn-navy lp-btn-small" ' +
            'onclick="dpGuestOpenNotes(\'' + sec.section + '\',\'' + item.id + '\')">' +
            esc(t('notesBtn')) + '</button>' +
            (item.town ? '<button type="button" class="lp-btn lp-btn-primary" style="font-size:1rem;padding:.8rem 1.2rem;" ' +
            'onclick="dpGuestOpenTown(\'' + sec.section + '\',\'' + item.id + '\')">' +
            esc(t('townBtn')) + '</button>' : '') + '</div>';
        }).join('') + '</div>';
    }).join('') + '</div>';
    html += '<div class="lp-tile guest-tile guest-games"><h4>' + esc(t('gamesTitle')) + '</h4>' +
      '<p>' + esc(t('gamesDesc')) + '</p><div class="guest-game-row">' +
      DP_GUEST_GAMES.map(function (g) {
        return '<button type="button" class="lp-btn lp-btn-primary" ' +
          'onclick="dpGuestPlayGame(\'' + g.id + '\')">' + g.icon + ' ' + esc(g.label) +
          ' · ' + esc(t('play')) + '</button>';
      }).join('') + '</div></div>';
    html += '<p class="lp-note" style="margin-top:1rem;">' + esc(t('lockedNote')) + '</p>' +
      '<div class="lp-cta-row" style="justify-content:flex-start;">' +
      '<span style="font-weight:800;color:#0a194e;align-self:center;">' + esc(t('loginMore')) + '</span>' +
      '<button type="button" class="lp-btn lp-btn-navy" ' +
      'onclick="lpGoPortalLogin(\'external\')">' + esc(t('loginBtn')) + '</button></div>';
    el.innerHTML = html;
    el.setAttribute('lang', lang());
  }

  function normalize(q, fallbackTopic) {
    if (!q) return null;
    var src = q;
    if (q.en && q.hi) src = lang() === 'hi' ? q.hi : q.en;
    var question = src.question || src.q;
    var options = src.options || src.o;
    var correct = (typeof q.correct === 'number') ? q.correct
      : (typeof q.a === 'number' ? q.a : -1);
    if (!question || !options || options.length < 2 || correct < 0) return null;
    return {
      topic: q.topic || fallbackTopic || '',
      question: question,
      options: options.slice(),
      correct: correct,
      explanation: src.explanation || src.e || ''
    };
  }

  function bankFiles(section) {
    if (/^class\d+$/.test(section)) {
      var grade = section.replace('class', '');
      return typeof global.dpBanksForGrade === 'function'
        ? global.dpBanksForGrade(grade, false) : ['questions.js'];
    }
    if (section === 'ssc' || section === 'rrb') return ['ssc-questions.js'];
    if (section === 'ctet') return ['questions.js'];
    if (section === 'upsc') return ['questions.js', 'upsc-csat-questions.js'];
    if (section === 'kerala-psc') return ['kerala-psc-questions.js'];
    if (section === 'kerala-scert') {
      return lang() === 'ml'
        ? ['kerala-scert-questions.js', 'kerala-scert-ml.js']
        : ['kerala-scert-questions.js'];
    }
    return [];
  }

  function bankQuestions(section, id) {
    var raw = [];
    if (/^class\d+$/.test(section)) {
      var grade = section.replace('class', '');
      raw = (typeof QUIZ_DATA !== 'undefined' && QUIZ_DATA[grade] && QUIZ_DATA[grade][id]) || [];
    } else if (section === 'ssc' || section === 'rrb') {
      raw = (typeof SSC_TOPICS !== 'undefined' && SSC_TOPICS[id]) || [];
    } else if (section === 'ctet') {
      raw = id === 'sst'
        ? (typeof CTET_PAPER2_SST !== 'undefined' ? CTET_PAPER2_SST : [])
        : (typeof CTET_PAPER2_MATHS !== 'undefined' ? CTET_PAPER2_MATHS : []);
    } else if (section === 'upsc') {
      raw = (typeof QUIZ_DATA !== 'undefined' && QUIZ_DATA.upsc && QUIZ_DATA.upsc[id]) || [];
    } else if (section === 'kerala-psc') {
      var subjects = (global.KPSC_LDC_DATA && global.KPSC_LDC_DATA.subjects) || [];
      for (var i = 0; i < subjects.length; i++) {
        if (subjects[i].id === id) { raw = subjects[i].qs || []; break; }
      }
    } else if (section === 'kerala-scert') {
      var gradeKey = id.indexOf('sslc-') === 0 ? 'sslc' : 'class9';
      var chapters = (global.KERALA_SCERT_DATA &&
        global.KERALA_SCERT_DATA.grades[gradeKey].chapters) || [];
      for (var j = 0; j < chapters.length; j++) {
        if (chapters[j].id === id) { raw = chapters[j].qs || []; break; }
      }
      if (lang() === 'ml' && global.KERALA_SCERT_ML && global.KERALA_SCERT_ML[id]) {
        var mlQs = global.KERALA_SCERT_ML[id];
        raw = raw.map(function (q, k) {
          var m = mlQs[k];
          return m ? { q: m.q, o: m.o, a: q.a, e: m.e } : q;
        });
      }
    }
    return raw;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function startDemo(section, id) {
    var found = findDemo(section, id);
    if (!found) {
      // Not on the guest allowlist: login gate, never questions.
      if (typeof global.dpRequireLogin === 'function') {
        global.dpRequireLogin('guest-demo', section || '');
      }
      return false;
    }
    var el = bodyEl();
    if (el) {
      el.innerHTML = '<p class="lp-note" role="status" style="font-weight:800;">' +
        esc(t('loading')) + '</p>';
    }
    var files = bankFiles(section);
    var load = (typeof global.dpLoadBanks === 'function' && files.length)
      ? global.dpLoadBanks(files) : Promise.resolve();
    load.then(function () {
      var normalized = bankQuestions(section, id)
        .map(function (q) { return normalize(q, found.item.label); })
        .filter(Boolean);
      var picked = shuffle(normalized).map(function (q) { // complete chapter: every question
        var opts = shuffle(q.options.map(function (text, i) {
          return { text: text, ok: i === q.correct };
        }));
        return {
          topic: q.topic, question: q.question,
          options: opts.map(function (o) { return o.text; }),
          correct: opts.findIndex(function (o) { return o.ok; }),
          explanation: q.explanation
        };
      });
      if (!picked.length) { renderLoadFail(section, id); return; }
      state = { section: found.section, item: found.item, questions: picked,
                index: 0, score: 0, picked: null, attempted: 0 };
      renderQuestion();
      global.scrollTo(0, 0);
    }, function () { renderLoadFail(section, id); });
    return true;
  }

  function renderLoadFail(section, id) {
    var el = bodyEl();
    if (!el) return;
    el.innerHTML = '<p class="lp-note" role="alert" style="font-weight:800;">' +
      esc(t('loadFail')) + '</p>' +
      '<div class="lp-cta-row" style="justify-content:flex-start;">' +
      '<button type="button" class="lp-btn lp-btn-primary" ' +
      'onclick="dpGuestStartDemo(\'' + section + '\',\'' + id + '\')">' +
      esc(t('retry')) + '</button>' +
      '<button type="button" class="lp-btn lp-btn-navy" onclick="dpGuestRenderHub()">' +
      esc(t('backDemo')) + '</button></div>';
  }

  function renderQuestion() {
    var el = bodyEl();
    if (!el || !state) return;
    var q = state.questions[state.index];
    var counter = t('questionOf')
      .replace('{a}', String(state.index + 1))
      .replace('{b}', String(state.questions.length));
    var html = '<div class="lp-test-head"><strong style="color:#0a194e;">' +
      esc(state.section.label) + ' · ' + esc(state.item.label) + '</strong>' +
      '<span style="color:#64748b;font-weight:700;font-size:.88rem;">' +
      esc(counter) + ' • ' + esc(t('score')) + ': ' + state.score + '</span></div>' +
      '<div class="lp-progress"><div style="width:' +
      Math.round(state.index / state.questions.length * 100) + '%"></div></div>' +
      '<p class="guest-notsaved" role="note">' + esc(t('notSaved')) + '</p>' +
      '<div class="lp-q-topic">' + esc(q.topic) + '</div>' +
      '<div class="lp-q-text">' + esc(q.question) + '</div>' +
      '<div class="lp-options">' + q.options.map(function (opt, i) {
        var cls = 'lp-option';
        if (state.picked !== null) {
          if (i === q.correct) cls += ' lp-correct';
          else if (i === state.picked) cls += ' lp-wrong';
        }
        return '<button type="button" class="' + cls + '"' +
          (state.picked !== null ? ' disabled' : '') +
          ' onclick="dpGuestPick(' + i + ')">' +
          String.fromCharCode(65 + i) + '. ' + esc(opt) + '</button>';
      }).join('') + '</div>';
    html += '<div class="lp-cta-row" style="justify-content:flex-start;margin-top:.6rem;">' +
      '<button type="button" class="lp-btn lp-btn-navy lp-btn-small" onclick="dpGuestFinish()">' +
      esc(t('finishAnytime')) + '</button></div>';
    if (state.picked !== null) {
      var ok = state.picked === q.correct;
      html += '<div class="lp-explain" style="display:block;"><strong>' +
        esc(ok ? t('correct') : t('wrong')) + '</strong> ' + esc(q.explanation) + '</div>' +
        '<div class="lp-cta-row" style="justify-content:flex-start;margin-top:1rem;">' +
        '<button type="button" class="lp-btn lp-btn-primary" onclick="dpGuestNext()">' +
        esc(state.index + 1 >= state.questions.length ? t('finish') : t('next')) +
        '</button></div>';
    }
    el.innerHTML = html;
    el.setAttribute('lang', lang());
  }

  function pick(i) {
    if (!state || state.picked !== null) return;
    state.picked = i;
    state.attempted++;
    var ok = i === state.questions[state.index].correct;
    if (ok) state.score++;
    if (typeof global.dpQuizSound === 'function') {
      global.dpQuizSound(ok ? 'correct' : 'wrong'); // sound ON by default, existing toggle respected
    }
    renderQuestion();
  }

  function next() {
    if (!state || state.picked === null) return;
    if (state.index + 1 >= state.questions.length) { renderResult(); return; }
    state.index++;
    state.picked = null;
    renderQuestion();
    global.scrollTo(0, 0);
  }

  function renderResult() {
    var el = bodyEl();
    if (!el || !state) return;
    var done = state;
    state = null; // score lives only in this render; nothing is saved
    if (typeof global.dpQuizSound === 'function') global.dpQuizSound('finish');
    el.innerHTML = '<h3 class="lp-h" style="text-align:center;">' + esc(t('resultTitle')) + '</h3>' +
      '<p class="lp-note" style="text-align:center;">' +
      esc(done.section.label) + ' · ' + esc(done.item.label) + '</p>' +
      '<div class="lp-score-big">' + done.score + ' / ' + (done.attempted || done.questions.length) + '</div>' +
      '<p class="lp-weak">' + esc(t('resultMsg')) + '</p>' +
      '<div class="lp-cta-row" style="margin-top:1rem;">' +
      '<button type="button" class="lp-btn lp-btn-primary" ' +
      'onclick="lpGoPortalLogin(\'external\', false, \'' + done.section.section + '\')">' +
      esc(t('loginBtn')) + '</button>' +
      (done.item.town ? '<button type="button" class="lp-btn lp-btn-primary" ' +
      'onclick="dpGuestOpenTown(\'' + done.section.section + '\',\'' + done.item.id + '\')">' +
      esc(t('townBtn')) + '</button>' : '') +
      '<button type="button" class="lp-btn lp-btn-navy" onclick="dpGuestRenderHub()">' +
      esc(t('tryAnother')) + '</button></div>';
    el.setAttribute('lang', lang());
    global.scrollTo(0, 0);
  }

  /* Chapter descriptor for the note/guide renderers, mirroring the
   * member briefing objects in index.html (name + grade/packId), so
   * findGuide()/getPortalChapterNotes() match the same guide a
   * logged-in member gets for this chapter/topic. */
  function notesChapter(section, item) {
    var name = item.label.replace(/^Chapter \d+: /, '');
    if (/^class\d+$/.test(section)) {
      return { name: name, grade: Number(section.replace('class', '')),
        packId: section, id: Number(item.id) };
    }
    if (section === 'ssc') {
      return { name: 'SSC — ' + name, packId: 'ssc', ssc: true, sscTopic: item.id, id: item.id };
    }
    if (section === 'rrb') {
      return { name: 'RRB — ' + name, packId: 'rrb', ssc: true, rrb: true, id: item.id };
    }
    if (section === 'ctet') {
      return { name: 'CTET Paper II — ' + name, packId: 'ctet', ctet: true,
        ctetBank: item.id, id: item.id };
    }
    if (section === 'upsc') {
      return { name: name, grade: 'upsc', packId: 'upsc', upsc: true, id: Number(item.id) };
    }
    return { name: name, packId: section, id: item.id };
  }

  function guideSheet(badge, title, subtitle, topics, bodyHtml) {
    return '<div class="dp-study-sheet"><div class="dp-sr-content">' +
      '<div class="sr-hero"><span class="sr-badge">' + badge + '</span>' +
      '<h2>' + title + '</h2>' +
      (subtitle ? '<p>' + subtitle + '</p>' : '') +
      (topics && topics.length
        ? '<div class="sr-chips">' + topics.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'
        : '') +
      '</div>' + bodyHtml + '</div></div>';
  }

  /* Full revision-note content, shown inline on the guest page.
   * The member briefing only shows a banner + collapsed card and
   * opens the SVG guide in a modal via dpOpenStudyGuide(), which
   * reads the member-only selectedChapter global — null for a
   * guest, so the modal fell back to a generic card with no SVG
   * (Dibin, 2026-12-30). Guests therefore get the same guide body
   * rendered directly here, plus the Quick Study card expanded. */
  function notesHtml(section, id, found) {
    var isMl = lang() === 'ml';
    if (section === 'kerala-psc') {
      var pNotes = (global.KERALA_NOTES && global.KERALA_NOTES.psc &&
        global.KERALA_NOTES.psc[id]) || [];
      var deepPsc = (typeof global.getPscDeepGuideHtml === 'function')
        ? global.getPscDeepGuideHtml(id, pNotes) : '';
      var pscBody = deepPsc ||
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div>' +
        '<h4>പ്രധാന പഠന പോയിന്റുകൾ (Key Revision Facts)</h4></div></div>' +
        '<div class="sr-explain-box"><ul class="sr-ml-list">' +
        pNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') +
        '</ul></div></section>';
      if (!deepPsc && !pNotes.length) return '';
      return guideSheet('കേരള പിഎസ്‌സി LDC · READ-ONLY',
        esc(found.item.label) + ' — സബ്‌ടോപ്പിക്ക് പഠനക്കുറിപ്പ്',
        'ക്വിസ് എടുക്കുന്നതിന് മുമ്പ് സബ്‌ടോപ്പിക്ക് തിരിച്ചുള്ള ഈ ഡീറ്റെയിൽഡ് മലയാളം പഠനക്കുറിപ്പ് വായിക്കൂ. (Download / Copy disabled)',
        ['സബ്‌ടോപ്പിക്ക് നോട്ടുകൾ', 'പട്ടിക &amp; ടൈംലൈൻ', 'OMR −0.33', '45s ടൈമർ'],
        pscBody);
    }
    if (section === 'kerala-scert') {
      var nAll = (global.KERALA_NOTES && global.KERALA_NOTES.scert &&
        global.KERALA_NOTES.scert[id]) || null;
      var noteObj = nAll ? (isMl ? nAll.ml : nAll.en) : null;
      var kBody = (typeof global.getKeralaScertGuideHtml === 'function')
        ? global.getKeralaScertGuideHtml(id, isMl, noteObj) : '';
      if (!kBody && noteObj) {
        kBody = '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>' +
          (isMl ? 'പ്രധാന സൂത്രവാക്യങ്ങളും ആശയങ്ങളും' : 'Key Formulas &amp; Concepts') +
          '</h4></div></div><div class="sr-explain-box"><ul class="sr-ml-list">' +
          noteObj.f.map(function (ln) { return '<li>' + ln + '</li>'; }).join('') +
          '</ul></div><div class="sr-solved"><h5>' +
          (isMl ? '💡 ഉദാഹരണം' : '💡 Worked Example') + '</h5><p>' + noteObj.ex + '</p></div>' +
          '<div class="sr-callout is-gold"><strong>' +
          (isMl ? '⚠️ പരീക്ഷാ ടിപ്പ്:' : '⚠️ Exam Tip:') + '</strong> ' + noteObj.tip + '</div></section>';
      }
      if (!kBody) return '';
      return guideSheet(
        (id.indexOf('sslc-') === 0 ? 'കേരള SSLC' : 'കേരള SCERT Class 9') +
          ' · READ-ONLY · ' + (isMl ? 'മലയാളം മീഡിയം' : 'ENGLISH MEDIUM'),
        '📖 ' + esc(found.item.label),
        isMl ? 'SCERT കേരള പാഠപുസ്തകത്തിലെ ചിത്രങ്ങൾ, ആശയങ്ങൾ, സൂത്രവാക്യങ്ങൾ, ഉദാഹരണം &amp; പരീക്ഷാ ടിപ്പ് (Download / Copy disabled).'
             : 'SCERT Kerala textbook-aligned visual diagrams, concepts, formulas, worked example &amp; exam tip (Download / Copy disabled).',
        isMl ? ['SVG ചിത്രം', 'സൂത്രവാക്യങ്ങൾ', 'ഉദാഹരണം', 'പരീക്ഷാ ടിപ്പ്']
             : ['Visual SVG', 'Key Formulas', 'Solved Example', 'Exam Tip'],
        kBody);
    }
    var chapter = notesChapter(section, found.item);
    var html = '';
    var guide = (typeof global.dpGetGuideMeta === 'function')
      ? global.dpGetGuideMeta(chapter) : null;
    if (guide && typeof guide.html === 'function') {
      try {
        html += guideSheet(esc(guide.badge) + ' · ' + esc(guide.readTime),
          esc(guide.title), esc(guide.subtitle),
          (guide.topics || []).map(esc), guide.html());
      } catch (e) { html = ''; }
    }
    if (typeof global.getPortalChapterNotes === 'function') {
      var c = global.getPortalChapterNotes(chapter);
      html += '<details class="dp-study-card" open style="margin-top:.85rem;">' +
        '<summary>' + (isMl
          ? '📖 പ്രധാന ആശയങ്ങളും സൂത്രവാക്യങ്ങളും (ക്വിസിന് മുമ്പ് വായിക്കൂ)'
          : '📖 Quick Study — Key Concepts &amp; Formulas') +
        ' — <span>' + esc(c.t) + '</span></summary>' +
        '<div class="dp-study-body"><ul>' +
        c.f.map(function (ln) { return '<li>' + ln + '</li>'; }).join('') + '</ul>' +
        '<div class="dp-study-ex"><strong>' + (isMl ? '💡 ഉദാഹരണം:' : '💡 Worked Example:') +
        '</strong> ' + c.ex + '</div>' +
        '<div class="dp-study-tip"><strong>' + (isMl ? '⚠️ പരീക്ഷാ ടിപ്പ്:' : '⚠️ Exam Tip:') +
        '</strong> ' + c.tip + '</div></div></details>';
    }
    return html;
  }

  function renderNotesFail(section, id) {
    var el = bodyEl();
    if (!el) return;
    el.innerHTML = '<p class="lp-note" role="alert" style="font-weight:800;">' +
      esc(t('loadFail')) + '</p>' +
      '<div class="lp-cta-row" style="justify-content:flex-start;">' +
      '<button type="button" class="lp-btn lp-btn-primary" ' +
      'onclick="dpGuestOpenNotes(\'' + section + '\',\'' + id + '\')">' +
      esc(t('retry')) + '</button>' +
      '<button type="button" class="lp-btn lp-btn-navy" onclick="dpGuestRenderHub()">' +
      esc(t('backDemo')) + '</button></div>';
  }

  function openNotes(section, id) {
    var found = findDemo(section, id);
    if (!found) {
      if (typeof global.dpRequireLogin === 'function') global.dpRequireLogin('guest-demo', section || '');
      return false;
    }
    var el = bodyEl();
    if (el) el.innerHTML = '<p class="lp-note" role="status" style="font-weight:800;">' + esc(t('loading')) + '</p>';
    var load = (typeof global.dpLoadSection === 'function')
      ? global.dpLoadSection('study') : Promise.resolve();
    if ((section === 'kerala-psc' || section === 'kerala-scert') &&
        typeof global.dpLoadBanks === 'function') {
      /* The study bundle omits kerala-notes.js; PSC/SCERT note
       * bodies (KERALA_NOTES) live there, as in the member hub. */
      load = load.then(function () { return global.dpLoadBanks(['kerala-notes.js']); });
    }
    load.then(function () {
      var notes = notesHtml(section, id, found);
      if (!notes) { renderNotesFail(section, id); return; }
      if (!el) return;
      el.innerHTML = '<h3 class="lp-h">' + esc(found.section.label) + ' · ' + esc(found.item.label) + '</h3>' +
        '<p class="guest-notsaved" role="note">' + esc(t('notSaved')) + '</p>' +
        (found.item.town ? '<div class="lp-cta-row" style="justify-content:flex-start;margin:0 0 1rem;">' +
          '<button type="button" class="lp-btn lp-btn-primary" style="font-size:1.05rem;padding:.9rem 1.4rem;" onclick="dpGuestOpenTown(\'' + section + '\',\'' + id + '\')">' + esc(t('townBtn')) + '</button></div>' : '') +
        notes +
        '<div class="lp-cta-row" style="justify-content:flex-start;margin-top:1rem;">' +
        '<button type="button" class="lp-btn lp-btn-primary" onclick="dpGuestStartDemo(\'' + section + '\',\'' + id + '\')">' + esc(t('demo10')) + '</button>' +
        (found.item.town ? '<button type="button" class="lp-btn lp-btn-navy" onclick="dpGuestOpenTown(\'' + section + '\',\'' + id + '\')">' + esc(t('townBtn')) + '</button>' : '') +
        '<button type="button" class="lp-btn lp-btn-navy" onclick="dpGuestRenderHub()">' + esc(t('backDemo')) + '</button></div>';
      el.setAttribute('lang', lang());
      global.scrollTo(0, 0);
    }, function () { renderNotesFail(section, id); });
    return true;
  }
  function openTown(section, id) {
    var found = findDemo(section, id);
    if (!found || !found.item.town) {
      if (typeof global.dpRequireLogin === 'function') global.dpRequireLogin('guest-demo', section || '');
      return false;
    }
    global.location.href = found.item.town;
    return true;
  }
  function finish() { if (state) renderResult(); }
  function playGame(gameId) {
    var allowed = DP_GUEST_GAMES.some(function (g) { return g.id === gameId; });
    if (!allowed) {
      if (typeof global.dpRequireLogin === 'function') {
        global.dpRequireLogin('foundation', 'foundation');
      }
      return false;
    }
    if (typeof global.dpGuestSetGame === 'function') global.dpGuestSetGame(gameId);
    if (typeof global.lpShowView === 'function') global.lpShowView('foundation');
    return true;
  }

  function open() {
    if (typeof global.lpShowView === 'function') global.lpShowView('guest-demo');
    renderHub();
  }

  global.dpGuestOpen = open;
  global.dpGuestRenderHub = renderHub;
  global.dpGuestStartDemo = startDemo;
  global.dpGuestPick = pick;
  global.dpGuestNext = next;
  global.dpGuestPlayGame = playGame;
  global.dpGuestOpenNotes = openNotes;
  global.dpGuestOpenTown = openTown;
  global.dpGuestFinish = finish;
  global.dpGuestText = t;
  global.dpGuestIsAllowedDemo = isAllowed;
  global.dpGuestNotesChapter = notesChapter;
  global.DP_GUEST_DEMOS = DP_GUEST_DEMOS;
  global.DP_GUEST_GAMES = DP_GUEST_GAMES;

  function init() {
    renderEntry();
    if ((global.location.hash || '') === '#guest-demo') renderHub();
  }
  global.addEventListener('dp-site-lang-change', function () {
    renderEntry();
    var view = document.getElementById('guestDemoView');
    if (view && view.style.display !== 'none') {
      if (state) renderQuestion(); else renderHub();
    }
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})(typeof window !== 'undefined' ? window : globalThis);
