/* DP MATH WORLD — Site-Wide Trilingual UI Engine (English · हिन्दी · മലയാളം)
 * Step 4 (2026-12-22): Non-destructive DOM translation layer covering header,
 * hero, courses, exams, pricing, legends gallery, course tabs, footer, and
 * synced Strong Base Maths language (dpStrongBaseGameLang).
 * Special rule: Kerala PSC remains strictly Malayalam-focused.
 */
(function (global) {
  'use strict';
  var LANG_KEY = 'dpSiteLang';
  var SBG_KEY = 'dpStrongBaseGameLang';
  var VALID = { en: 1, hi: 1, ml: 1, ta: 1, te: 1, kn: 1, mr: 1, bn: 1 };

  var STRINGS = {
    en: {
      tagline: 'Maths Made Easy',
      btnRamanujan: '🏆 Sanjivani Ramanujan Quiz',
      btnGk: '🌿 Monthly GK Quiz',
      btnContinue: 'Continue',
      btnProfile: '👤 My Profile',
      btnSignOut: 'Sign Out',
      heroH2: 'Maths Practice for LKG–Class 12<br/>and Competitive Exams',
      heroSub: 'Chapter-wise tests • Instant scores • Explanations • Weak-area reports',
      heroLead: 'Practice maths at home, without tuition timings. Login free, explore the first 2 chapters of your class or exam, and see your score and weak areas instantly.',
      futureAdEyebrow: '🚀 The future is already here',
      futureAdHead: 'Education from 20–50 years ahead,<br/>running today.',
      futureAdSub: 'For <strong style="color:#fff;">less than ₹1 per day</strong> (School Premium ₹29/month), decide your son’s / daughter’s future today — chapter games, instant scores and weak-area reports, without tuition timings.',
      futureAdCta: '⭐ Start Premium — ₹29/month',
      heroTrust: 'Crafted by Educators · <strong>Dedicated to the World of Mathematics</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'Play — Login Free',
      entryMemberTitle: '👤 Member Login',
      entryMemberDesc: 'For outside students & aspirants. Continue with Google.',
      entryMemberBtn: 'Member Login',
      entrySchoolTitle: '🏫 DP Students',
      entrySchoolDesc: 'PIN Login',
      entrySchoolBtn: 'PIN Login',
      examStripH3: '🏆 Competitive Exams',
      sbCaption: 'Play games. Build strong basics. Master maths!',
      sbFreeBtn: '▶ Play — Login Free',
      schoolHeading: '📚 School Maths — Classes 5 to 12',
      schoolNote: 'Chapter-wise practice tests with instant scores and explanations. Only classes marked “Available” have live tests today.',
      compHeading: '🏆 Competitive Exams',
      compNote: 'Focused topic-wise tests with instant scores, explanations, and weak-area reports. Login free and explore — first 2 topics free.',
      pricingHeading: '🆓 Start Free — Login & Explore',
      legendsEyebrow: 'HERITAGE OF BHARAT',
      legendsTitle: 'Legends of Indian Mathematics',
      backHome: '← Back to Home',
      loginPractice: 'Login to Practice',
      goPremium: '⭐ Login & Explore',
      loginFreeShort: 'Login Free',
      exploreSsc: 'Explore SSC Topics',
      exploreCtet: 'Explore CTET Sections',
      exploreRrb: 'Explore RRB Topics',
      joinWaitlist: 'Join Waitlist',
      startTopicTest: 'Start Topic Test',
      footerTag: 'Maths Made Easy · Dedicated to the World of Mathematics',
      sscTabs: ['📐 Quant (15)', '🧠 Reasoning (10)', '📚 English (10)', '🌏 General Awareness (10)'],
      ctetTabs: ['📘 Paper I · Classes 1–5', '📗 Paper II · Classes 6–8']
    },
    hi: {
      tagline: 'गणित अब आसान',
      btnRamanujan: '🏆 संजीवनी रामानुजन क्विज़',
      btnGk: '🌿 मासिक GK क्विज़',
      btnContinue: 'जारी रखें',
      btnProfile: '👤 मेरी प्रोफ़ाइल',
      btnSignOut: 'साइन आउट',
      heroH2: 'LKG–कक्षा 12 और प्रतियोगी परीक्षाओं के लिए<br/>गणित अभ्यास',
      heroSub: 'अध्यायवार टेस्ट • तुरंत स्कोर • व्याख्या • कमज़ोर विषयों की रिपोर्ट',
      heroLead: 'बिना ट्यूशन समय के घर पर ही गणित का अभ्यास करें। मुफ़्त लॉगिन करें, अपनी कक्षा या परीक्षा के पहले 2 अध्याय देखें और तुरंत अपना स्कोर जानें।',
      futureAdEyebrow: '🚀 भविष्य पहले ही आ चुका है',
      futureAdHead: '20–50 साल आगे की शिक्षा,<br/>आज ही चल रही है।',
      futureAdSub: '<strong style="color:#fff;">रोज़ ₹1 से भी कम</strong> में (School Premium ₹29/महीना) अपने बेटे / बेटी का भविष्य आज ही तय करें — अध्याय गेम, तुरंत स्कोर और कमज़ोर विषयों की रिपोर्ट, बिना ट्यूशन समय के।',
      futureAdCta: '⭐ Premium शुरू करें — ₹29/महीना',
      heroTrust: 'शिक्षकों द्वारा निर्मित · <strong>गणित की दुनिया को समर्पित</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'खेलें — मुफ़्त लॉगिन',
      entryMemberTitle: '👤 सदस्य लॉगिन',
      entryMemberDesc: 'बाहरी छात्रों और अभ्यर्थियों के लिए। Google से आगे बढ़ें।',
      entryMemberBtn: 'सदस्य लॉगिन',
      entrySchoolTitle: '🏫 DP छात्र',
      entrySchoolDesc: 'PIN लॉगिन',
      entrySchoolBtn: 'PIN लॉगिन',
      examStripH3: '🏆 प्रतियोगी परीक्षाएँ',
      sbCaption: 'खेलते-खेलते सीखें। मज़बूत नींव बनाएँ। गणित में महारत पाएँ!',
      sbFreeBtn: '▶ मुफ़्त प्रीव्यू',
      schoolHeading: '📚 स्कूल गणित — कक्षा 5 से 12',
      schoolNote: 'तुरंत स्कोर और व्याख्या के साथ अध्यायवार अभ्यास टेस्ट। केवल “Available” कक्षाओं में अभी लाइव टेस्ट उपलब्ध हैं।',
      compHeading: '🏆 प्रतियोगी परीक्षाएँ',
      compNote: 'तुरंत स्कोर, व्याख्या और कमज़ोर विषयों की रिपोर्ट के साथ विषयवार टेस्ट। लॉगिन करके मुफ़्त में देखें — पहले 2 विषय मुफ़्त।',
      pricingHeading: '🆓 मुफ़्त शुरू करें — लॉगिन करें',
      legendsEyebrow: 'भारत की गणितीय धरोहर',
      legendsTitle: 'भारतीय गणित के महान दिग्गज',
      backHome: '← होम पर वापस',
      loginPractice: 'अभ्यास हेतु लॉगिन',
      goPremium: '⭐ लॉगिन करके देखें',
      loginFreeShort: 'मुफ़्त लॉगिन',
      exploreSsc: 'SSC विषय देखें',
      exploreCtet: 'CTET सेक्शन देखें',
      exploreRrb: 'RRB विषय देखें',
      joinWaitlist: 'वेटलिस्ट जुड़ें',
      startTopicTest: 'टेस्ट शुरू करें',
      footerTag: 'गणित अब आसान · गणित की दुनिया को समर्पित',
      sscTabs: ['📐 गणित / Quant (15)', '🧠 रीजनिंग (10)', '📚 अंग्रेज़ी (10)', '🌏 सामान्य जागरूकता (10)'],
      ctetTabs: ['📘 पेपर I · कक्षा 1–5', '📗 पेपर II · कक्षा 6–8']
    },
    ml: {
      tagline: 'ഗണിതം ഇനി എളുപ്പം',
      btnRamanujan: '🏆 സഞ്ജീവനി രാമാനുജൻ ക്വിസ്',
      btnGk: '🌿 പ്രതിമാസ GK ക്വിസ്',
      btnContinue: 'തുടരുക',
      btnProfile: '👤 എന്റെ പ്രൊഫൈൽ',
      btnSignOut: 'സൈൻ ഔട്ട്',
      heroH2: 'LKG–ക്ലാസ് 12 & മത്സരപരീക്ഷകൾക്കായുള്ള<br/>ഗണിത പരിശീലനം',
      heroSub: 'ചാപ്റ്റർ തിരിച്ചുള്ള ടെസ്റ്റുകൾ • ഉടനടി സ്കോർ • വിശദീകരണങ്ങൾ • പുരോഗതി റിപ്പോർട്ട്',
      heroLead: 'ട്യൂഷൻ സമയമില്ലാതെ വീട്ടിലിരുന്ന് ഗണിതം പരിശീലിക്കാം. സൗജന്യമായി ലോഗിൻ ചെയ്ത് നിങ്ങളുടെ ക്ലാസിന്റെയോ പരീക്ഷയുടെയോ ആദ്യ 2 അധ്യായങ്ങൾ explore ചെയ്ത് സ്കോർ ഉടൻ അറിയൂ.',
      futureAdEyebrow: '🚀 ഭാവി ഇതിനകം ഇവിടെയുണ്ട്',
      futureAdHead: '20–50 വർഷം മുന്നിലുള്ള വിദ്യാഭ്യാസം,<br/>ഇന്ന് തന്നെ നടക്കുന്നു.',
      futureAdSub: '<strong style="color:#fff;">ദിവസം ₹1-ൽ താഴെ</strong> (School Premium ₹29/മാസം) നിങ്ങളുടെ മകന്റെ / മകളുടെ ഭാവി ഇന്ന് തന്നെ തീരുമാനിക്കൂ — chapter games, ഉടനടി സ്കോർ, weak-area report, ട്യൂഷൻ സമയമില്ലാതെ.',
      futureAdCta: '⭐ Premium തുടങ്ങൂ — ₹29/മാസം',
      heroTrust: 'അധ്യാപകർ തയ്യാറാക്കിയത് · <strong>ഗണിതലോകത്തിനായി സമർപ്പിച്ചത്</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'കളിക്കുക — സൗജന്യ ലോഗിൻ',
      entryMemberTitle: '👤 മെമ്പർ ലോഗിൻ',
      entryMemberDesc: 'പുറത്തുള്ള വിദ്യാർത്ഥികൾക്കും ഉദ്യോഗാർത്ഥികൾക്കും. Google വഴി ലോഗിൻ ചെയ്യാം.',
      entryMemberBtn: 'മെമ്പർ ലോഗിൻ',
      entrySchoolTitle: '🏫 DP വിദ്യാർത്ഥികൾ',
      entrySchoolDesc: 'PIN ലോഗിൻ',
      entrySchoolBtn: 'PIN ലോഗിൻ',
      examStripH3: '🏆 മത്സരപരീക്ഷകൾ',
      sbCaption: 'കളിച്ചുകൊണ്ട് പഠിക്കാം. അടിസ്ഥാനം ഉറപ്പിക്കാം. ഗണിതത്തിൽ മിടുക്കരാകാം!',
      sbFreeBtn: '▶ സൗജന്യ പ്രിവ്യൂ',
      schoolHeading: '📚 സ്കൂൾ ഗണിതം — ക്ലാസ് 5 മുതൽ 12 വരെ',
      schoolNote: 'ഉടനടി സ്കോറും വിശദീകരണവുമുള്ള ചാപ്റ്റർ തിരിച്ചുള്ള പരിശീലന ടെസ്റ്റുകൾ. “Available” എന്ന് കാണിച്ച ക്ലാസുകളിലാണ് ഇപ്പോൾ ലൈവ് ടെസ്റ്റുകളുള്ളത്.',
      compHeading: '🏆 മത്സരപരീക്ഷകൾ',
      compNote: 'ഉടനടി സ്കോർ, വിശദീകരണം, ദുർബല വിഷയ റിപ്പോർട്ട് എന്നിവയോടെ ടോപ്പിക്ക് തിരിച്ചുള്ള ടെസ്റ്റുകൾ. ലോഗിൻ ചെയ്ത് free ആയി explore ചെയ്യൂ — ആദ്യ 2 വിഷയങ്ങൾ free.',
      pricingHeading: '🆓 Free ആയി തുടങ്ങൂ — Login ചെയ്യൂ',
      legendsEyebrow: 'ഭാരതത്തിന്റെ ഗണിത പൈതൃകം',
      legendsTitle: 'ഭാരതീയ ഗണിത ശാസ്ത്രജ്ഞർ',
      backHome: '← ഹോമിലേക്ക് മടങ്ങൂ',
      loginPractice: 'പരിശീലിക്കാൻ ലോഗിൻ',
      goPremium: '⭐ Login ചെയ്ത് explore ചെയ്യൂ',
      loginFreeShort: 'സൗജന്യ ലോഗിൻ',
      exploreSsc: 'SSC വിഷയങ്ങൾ കാണൂ',
      exploreCtet: 'CTET വിഭാഗങ്ങൾ കാണൂ',
      exploreRrb: 'RRB വിഷയങ്ങൾ കാണൂ',
      joinWaitlist: 'വെയ്റ്റ്‌ലിസ്റ്റ്',
      startTopicTest: 'ടെസ്റ്റ് തുടങ്ങൂ',
      footerTag: 'ഗണിതം ഇനി എളുപ്പം · ഗണിതലോകത്തിനായി സമർപ്പിച്ചത്',
      sscTabs: ['📐 ക്വാണ്ട് (15)', '🧠 റീസണിംഗ് (10)', '📚 ഇംഗ്ലീഷ് (10)', '🌏 പൊതുവിജ്ഞാനം (10)'],
      ctetTabs: ['📘 പേപ്പർ I · ക്ലാസ് 1–5', '📗 പേപ്പർ II · ക്ലാസ് 6–8']
    },
    ta: {
      tagline: 'கணிதம் இப்போது எளிது',
      btnRamanujan: '🏆 சஞ்சீவனி ராமானுஜன் வினாடி வினா',
      btnGk: '🌿 மாதாந்திர GK வினாடி வினா',
      btnContinue: 'தொடரவும்',
      btnProfile: '👤 என் சுயவிவரம்',
      btnSignOut: 'வெளியேறு',
      heroH2: 'LKG–வகுப்பு 12 மற்றும் போட்டித் தேர்வுகளுக்கான<br/>கணிதப் பயிற்சி',
      heroSub: 'அத்தியாய வாரியான தேர்வுகள் • உடனடி மதிப்பெண் • விளக்கங்கள் • முன்னேற்ற அறிக்கை',
      heroLead: 'டியூஷன் நேரமின்றி வீட்டிலிருந்தே கணிதம் பழகுங்கள். இலவசமாக உள்நுழைந்து உங்கள் வகுப்பு அல்லது தேர்வின் முதல் 2 அத்தியாயங்களைப் பார்த்து உடனடியாக மதிப்பெண்ணை அறியுங்கள்.',
      futureAdEyebrow: '🚀 எதிர்காலம் ஏற்கனவே இங்கே உள்ளது',
      futureAdHead: '20–50 ஆண்டுகள் முன்னேறிய கல்வி,<br/>இன்றே இயங்குகிறது.',
      futureAdSub: '<strong style="color:#fff;">நாளொன்றுக்கு ₹1-க்கும் குறைவாக</strong> (School Premium ₹29/மாதம்) உங்கள் மகன் / மகளின் எதிர்காலத்தை இன்றே தீர்மானியுங்கள் — அத்தியாய விளையாட்டுகள், உடனடி மதிப்பெண்கள், பலவீனப் பகுதி அறிக்கைகள், டியூஷன் நேரமின்றி.',
      futureAdCta: '⭐ Premium தொடங்குங்கள் — ₹29/மாதம்',
      heroTrust: 'ஆசிரியர்களால் உருவாக்கப்பட்டது · <strong>கணித உலகிற்கு சமர்ப்பிக்கப்பட்டது</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'விளையாடு — இலவச உள்நுழைவு',
      entryMemberTitle: '👤 உறுப்பினர் உள்நுழைவு',
      entryMemberDesc: 'வெளி மாணவர்கள் மற்றும் போட்டித் தேர்வு எழுதுவோருக்கு. Google மூலம் தொடரவும்.',
      entryMemberBtn: 'உள்நுழைக',
      entrySchoolTitle: '🏫 DP மாணவர்கள்',
      entrySchoolDesc: 'PIN உள்நுழைவு',
      entrySchoolBtn: 'PIN உள்நுழைவு',
      examStripH3: '🏆 போட்டித் தேர்வுகள்',
      sbCaption: 'விளையாடிக் கற்போம். அடிப்படைகளை வலுப்படுத்துவோம். கணிதத்தில் வெல்வோம்!',
      sbFreeBtn: '▶ இலவச முன்னோட்டம்',
      schoolHeading: '📚 பள்ளி கணிதம் — வகுப்பு 5 முதல் 12 வரை',
      schoolNote: 'உடனடி மதிப்பெண் மற்றும் விளக்கங்களுடன் அத்தியாய வாரியான பயிற்சித் தேர்வுகள். “Available” எனக் குறிப்பிட்ட வகுப்புகளில் மட்டும் தற்போது நேரடி தேர்வுகள் உள்ளன.',
      compHeading: '🏆 போட்டித் தேர்வுகள்',
      compNote: 'உடனடி மதிப்பெண், விளக்கம் மற்றும் பலவீனமான தலைப்பு அறிக்கையுடன் கூடிய தேர்வுகள். உள்நுழைந்து இலவசமாகப் பார்க்கவும் — முதல் 2 தலைப்புகள் இலவசம்.',
      pricingHeading: '🆓 இலவசமாகத் தொடங்கவும் — உள்நுழையவும்',
      legendsEyebrow: 'பாரதத்தின் கணிதப் பாரம்பரியம்',
      legendsTitle: 'இந்திய கணித மேதைகள்',
      backHome: '← முகப்புக்குத் திரும்பு',
      loginPractice: 'பயிற்சிக்கு உள்நுழைக',
      goPremium: '⭐ உள்நுழைந்து பார்க்கவும்',
      loginFreeShort: 'இலவச உள்நுழைவு',
      exploreSsc: 'SSC தலைப்புகள்',
      exploreCtet: 'CTET பிரிவுகள்',
      exploreRrb: 'RRB தலைப்புகள்',
      joinWaitlist: 'வெயிட்லிஸ்ட்',
      startTopicTest: 'தேர்வைத் தொடங்கு',
      footerTag: 'கணிதம் இப்போது எளிது · கணித உலகிற்கு சமர்ப்பிக்கப்பட்டது',
      sscTabs: ['📐 கணிதம் (15)', '🧠 ரீசனிங் (10)', '📚 ஆங்கிலம் (10)', '🌏 பொது அறிவு (10)'],
      ctetTabs: ['📘 தாள் I · வகுப்பு 1–5', '📗 தாள் II · வகுப்பு 6–8']
    },
    te: {
      tagline: 'గణితం ఇక సులభం',
      btnRamanujan: '🏆 సంజీవని రామానుజన్ క్విజ్',
      btnGk: '🌿 నెలవారీ GK క్విజ్',
      btnContinue: 'కొనసాగించండి',
      btnProfile: '👤 నా ప్రొఫైల్',
      btnSignOut: 'సైన్ అవుట్',
      heroH2: 'LKG–తరగతి 12 మరియు పోటీ పరీక్షల కోసం<br/>గణిత సాధన',
      heroSub: 'అధ్యాయాల వారీగా పరీక్షలు • తక్షణ స్కోరు • వివరణలు • పురోగతి నివేదిక',
      heroLead: 'ట్యూషన్ సమయం లేకుండా ఇంటి నుంచే గణితం సాధన చేయండి. ఉచితంగా లాగిన్ అయి మీ తరగతి లేదా పరీక్ష మొదటి 2 అధ్యాయాలు చూసి తక్షణమే మీ స్కోరు తెలుసుకోండి.',
      futureAdEyebrow: '🚀 భవిష్యత్తు ఇప్పటికే ఇక్కడ ఉంది',
      futureAdHead: '20–50 ఏళ్లు ముందున్న విద్య,<br/>ఈరోజే నడుస్తోంది.',
      futureAdSub: '<strong style="color:#fff;">రోజుకు ₹1 కంటే తక్కువకు</strong> (School Premium ₹29/నెల) మీ కొడుకు / కూతురి భవిష్యత్తును ఈరోజే నిర్ణయించండి — అధ్యాయ గేమ్‌లు, తక్షణ స్కోర్లు, బలహీన అంశాల నివేదికలు, ట్యూషన్ సమయాలు లేకుండా.',
      futureAdCta: '⭐ Premium ప్రారంభించండి — ₹29/నెల',
      heroTrust: 'ఉపాధ్యాయులచే రూపొందించబడింది · <strong>గణిత ప్రపంచానికి అంకితం</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'ఆడండి — ఉచిత లాగిన్',
      entryMemberTitle: '👤 సభ్యుల లాగిన్',
      entryMemberDesc: 'బయటి విద్యార్థులు మరియు అభ్యర్థుల కోసం. Google తో కొనసాగండి.',
      entryMemberBtn: 'లాగిన్',
      entrySchoolTitle: '🏫 DP విద్యార్థులు',
      entrySchoolDesc: 'PIN లాగిన్',
      entrySchoolBtn: 'PIN లాగిన్',
      examStripH3: '🏆 పోటీ పరీక్షలు',
      sbCaption: 'ఆడుతూ నేర్చుకోండి. బలమైన పునాది వేయండి. గణితంలో రాణించండి!',
      sbFreeBtn: '▶ ఉచిత ప్రివ్యూ',
      schoolHeading: '📚 పాఠశాల గణితం — తరగతి 5 నుండి 12 వరకు',
      schoolNote: 'తక్షణ స్కోరు మరియు వివరణలతో అధ్యాయాల వారీగా సాధన పరీక్షలు. “Available” ఉన్న తరగతులలో మాత్రమే ప్రస్తుతం లైవ్ పరీక్షలు అందుబాటులో ఉన్నాయి.',
      compHeading: '🏆 పోటీ పరీక్షలు',
      compNote: 'తక్షణ స్కోరు, వివరణ మరియు బలహీన అంశాల నివేదికతో పరీక్షలు. లాగిన్ చేసి ఉచితంగా చూడండి — మొదటి 2 అంశాలు ఉచితం.',
      pricingHeading: '🆓 ఉచితంగా ప్రారంభించండి — లాగిన్ చేయండి',
      legendsEyebrow: 'భారతదేశ గణిత వారసత్వం',
      legendsTitle: 'భారతీయ గణిత శాస్త్రవేత్తలు',
      backHome: '← హోమ్‌కు తిరిగి వెళ్ళండి',
      loginPractice: 'సాధనకు లాగిన్',
      goPremium: '⭐ లాగిన్ చేసి చూడండి',
      loginFreeShort: 'ఉచిత లాగిన్',
      exploreSsc: 'SSC అంశాలు',
      exploreCtet: 'CTET విభాగాలు',
      exploreRrb: 'RRB అంశాలు',
      joinWaitlist: 'వెయిట్‌లిస్ట్',
      startTopicTest: 'పరీక్ష ప్రారంభించండి',
      footerTag: 'గణితం ఇక సులభం · గణిత ప్రపంచానికి అంకితం',
      sscTabs: ['📐 క్వాంట్ (15)', '🧠 రీజనింగ్ (10)', '📚 ఇంగ్లీష్ (10)', '🌏 జనరల్ అవేర్‌నెస్ (10)'],
      ctetTabs: ['📘 పేపర్ I · తరగతి 1–5', '📗 పేపర్ II · తరగతి 6–8']
    },
    kn: {
      tagline: 'ಗಣಿತ ಈಗ ಸುಲಭ',
      btnRamanujan: '🏆 ಸಂಜೀವನಿ ರಾಮಾನುಜನ್ ಕ್ವಿಜ್',
      btnGk: '🌿 ಮಾಸಿಕ GK ಕ್ವಿಜ್',
      btnContinue: 'ಮುಂದುವರಿಸಿ',
      btnProfile: '👤 ನನ್ನ ಪ್ರೊಫೈಲ್',
      btnSignOut: 'ಸೈನ್ ಔಟ್',
      heroH2: 'LKG–ತರಗತಿ 12 ಮತ್ತು ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳಿಗಾಗಿ<br/>ಗಣಿತ ಅಭ್ಯಾಸ',
      heroSub: 'ಅಧ್ಯಾಯವಾರು ಪರೀಕ್ಷೆಗಳು • ತಕ್ಷಣ ಸ್ಕೋರ್ • ವಿವರಣೆಗಳು • ದುರ್ಬಲ ವಿಷಯ ವರದಿ',
      heroLead: 'ಟ್ಯೂಷನ್ ಸಮಯವಿಲ್ಲದೆ ಮನೆಯಲ್ಲೇ ಗಣಿತ ಅಭ್ಯಾಸ ಮಾಡಿ. ಉಚಿತವಾಗಿ ಲಾಗಿನ್ ಮಾಡಿ, ನಿಮ್ಮ ತರಗತಿ ಅಥವಾ ಪರೀಕ್ಷೆಯ ಮೊದಲ 2 ಅಧ್ಯಾಯಗಳನ್ನು ನೋಡಿ ಮತ್ತು ತಕ್ಷಣ ನಿಮ್ಮ ಸ್ಕೋರ್ ತಿಳಿಯಿರಿ.',
      futureAdEyebrow: '🚀 ಭವಿಷ್ಯ ಈಗಾಗಲೇ ಇಲ್ಲಿದೆ',
      futureAdHead: '20–50 ವರ್ಷ ಮುಂದಿನ ಶಿಕ್ಷಣ,<br/>ಇಂದೇ ನಡೆಯುತ್ತಿದೆ.',
      futureAdSub: '<strong style="color:#fff;">ದಿನಕ್ಕೆ ₹1 ಕ್ಕಿಂತ ಕಡಿಮೆ</strong> (School Premium ₹29/ತಿಂಗಳು) ನಿಮ್ಮ ಮಗ / ಮಗಳ ಭವಿಷ್ಯವನ್ನು ಇಂದೇ ನಿರ್ಧರಿಸಿ — ಅಧ್ಯಾಯ ಆಟಗಳು, ತಕ್ಷಣ ಸ್ಕೋರ್ ಮತ್ತು ದುರ್ಬಲ ವಿಷಯ ವರದಿ, ಟ್ಯೂಷನ್ ಸಮಯವಿಲ್ಲದೆ.',
      futureAdCta: '⭐ Premium ಪ್ರಾರಂಭಿಸಿ — ₹29/ತಿಂಗಳು',
      heroTrust: 'ಶಿಕ್ಷಕರಿಂದ ರಚಿಸಲಾಗಿದೆ · <strong>ಗಣಿತದ ಜಗತ್ತಿಗೆ ಸಮರ್ಪಿತ</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'ಆಡಿ — ಉಚಿತ ಲಾಗಿನ್',
      entryMemberTitle: '👤 ಸದಸ್ಯ ಲಾಗಿನ್',
      entryMemberDesc: 'ಹೊರಗಿನ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಅಭ್ಯರ್ಥಿಗಳಿಗಾಗಿ. Google ಮೂಲಕ ಮುಂದುವರಿಸಿ.',
      entryMemberBtn: 'ಸದಸ್ಯ ಲಾಗಿನ್',
      entrySchoolTitle: '🏫 DP ವಿದ್ಯಾರ್ಥಿಗಳು',
      entrySchoolDesc: 'PIN ಲಾಗಿನ್',
      entrySchoolBtn: 'PIN ಲಾಗಿನ್',
      examStripH3: '🏆 ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳು',
      sbCaption: 'ಆಡುತ್ತಾ ಕಲಿಯಿರಿ. ಬಲವಾದ ಅಡಿಪಾಯ ಹಾಕಿ. ಗಣಿತದಲ್ಲಿ ಗೆಲ್ಲಿರಿ!',
      sbFreeBtn: '▶ ಉಚಿತ ಪೂರ್ವವೀಕ್ಷಣೆ',
      schoolHeading: '📚 ಶಾಲಾ ಗಣಿತ — ತರಗತಿ 5 ರಿಂದ 12',
      schoolNote: 'ತಕ್ಷಣ ಸ್ಕೋರ್ ಮತ್ತು ವಿವರಣೆಗಳೊಂದಿಗೆ ಅಧ್ಯಾಯವಾರು ಅಭ್ಯಾಸ ಪರೀಕ್ಷೆಗಳು. “Available” ಎಂದು ಗುರುತಿಸಿದ ತರಗತಿಗಳಲ್ಲಿ ಮಾತ್ರ ಈಗ ಲೈವ್ ಪರೀಕ್ಷೆಗಳಿವೆ.',
      compHeading: '🏆 ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳು',
      compNote: 'ತಕ್ಷಣ ಸ್ಕೋರ್, ವಿವರಣೆ ಮತ್ತು ದುರ್ಬಲ ವಿಷಯ ವರದಿಯೊಂದಿಗೆ ವಿಷಯವಾರು ಪರೀಕ್ಷೆಗಳು. ಲಾಗಿನ್ ಮಾಡಿ ಉಚಿತವಾಗಿ ನೋಡಿ — ಮೊದಲ 2 ವಿಷಯಗಳು ಉಚಿತ.',
      pricingHeading: '🆓 ಉಚಿತವಾಗಿ ಪ್ರಾರಂಭಿಸಿ — ಲಾಗಿನ್ ಮಾಡಿ',
      legendsEyebrow: 'ಭಾರತದ ಗಣಿತ ಪರಂಪರೆ',
      legendsTitle: 'ಭಾರತೀಯ ಗಣಿತ ದಿಗ್ಗಜರು',
      backHome: '← ಮನೆಗೆ ಹಿಂತಿರುಗಿ',
      loginPractice: 'ಅಭ್ಯಾಸಕ್ಕೆ ಲಾಗಿನ್',
      goPremium: '⭐ ಲಾಗಿನ್ ಮಾಡಿ ನೋಡಿ',
      loginFreeShort: 'ಉಚಿತ ಲಾಗಿನ್',
      exploreSsc: 'SSC ವಿಷಯಗಳು',
      exploreCtet: 'CTET ವಿಭಾಗಗಳು',
      exploreRrb: 'RRB ವಿಷಯಗಳು',
      joinWaitlist: 'ವೇಟ್‌ಲಿಸ್ಟ್ ಸೇರಿ',
      startTopicTest: 'ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ',
      footerTag: 'ಗಣಿತ ಈಗ ಸುಲಭ · ಗಣಿತದ ಜಗತ್ತಿಗೆ ಸಮರ್ಪಿತ',
      sscTabs: ['📐 ಕ್ವಾಂಟ್ (15)', '🧠 ರೀಸನಿಂಗ್ (10)', '📚 ಇಂಗ್ಲಿಷ್ (10)', '🌏 ಸಾಮಾನ್ಯ ಜ್ಞಾನ (10)'],
      ctetTabs: ['📘 ಪೇಪರ್ I · ತರಗತಿ 1–5', '📗 ಪೇಪರ್ II · ತರಗತಿ 6–8']
    },
    mr: {
      tagline: 'गणित आता सोपे',
      btnRamanujan: '🏆 संजीवनी रामानुजन क्विझ',
      btnGk: '🌿 मासिक GK क्विझ',
      btnContinue: 'पुढे जा',
      btnProfile: '👤 माझे प्रोफाइल',
      btnSignOut: 'साइन आउट',
      heroH2: 'LKG–इयत्ता 12 आणि स्पर्धा परीक्षांसाठी<br/>गणित सराव',
      heroSub: 'अध्यायनिहाय चाचण्या • त्वरित स्कोअर • स्पष्टीकरणे • कमकुवत विषय अहवाल',
      heroLead: 'ट्युशनच्या वेळेशिवाय घरीच गणिताचा सराव करा. मोफत लॉगिन करा, तुमच्या इयत्तेचे किंवा परीक्षेचे पहिले 2 अध्याय पहा आणि त्वरित तुमचा स्कोअर जाणून घ्या.',
      futureAdEyebrow: '🚀 भविष्य आधीच इथे आहे',
      futureAdHead: '20–50 वर्षे पुढचे शिक्षण,<br/>आजच सुरू आहे.',
      futureAdSub: '<strong style="color:#fff;">रोज ₹1 पेक्षाही कमी</strong> (School Premium ₹29/महिना) तुमच्या मुलाचे / मुलीचे भविष्य आजच ठरवा — अध्याय गेम, त्वरित स्कोअर आणि कमकुवत विषय अहवाल, ट्युशनच्या वेळेशिवाय.',
      futureAdCta: '⭐ Premium सुरू करा — ₹29/महिना',
      heroTrust: 'शिक्षकांनी तयार केले · <strong>गणिताच्या जगाला समर्पित</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'खेळा — मोफत लॉगिन',
      entryMemberTitle: '👤 सदस्य लॉगिन',
      entryMemberDesc: 'बाहेरील विद्यार्थी आणि उमेदवारांसाठी. Google ने पुढे जा.',
      entryMemberBtn: 'सदस्य लॉगिन',
      entrySchoolTitle: '🏫 DP विद्यार्थी',
      entrySchoolDesc: 'PIN लॉगिन',
      entrySchoolBtn: 'PIN लॉगिन',
      examStripH3: '🏆 स्पर्धा परीक्षा',
      sbCaption: 'खेळत खेळत शिका. मजबूत पाया घाला. गणितात जिंका!',
      sbFreeBtn: '▶ मोफत झलक',
      schoolHeading: '📚 शालेय गणित — इयत्ता 5 ते 12',
      schoolNote: 'त्वरित स्कोअर आणि स्पष्टीकरणांसह अध्यायनिहाय सराव चाचण्या. फक्त “Available” असलेल्या इयत्तांमध्ये सध्या लाइव्ह चाचण्या आहेत.',
      compHeading: '🏆 स्पर्धा परीक्षा',
      compNote: 'त्वरित स्कोअर, स्पष्टीकरण आणि कमकुवत विषय अहवालासह विषयानिहाय चाचण्या. लॉगिन करून मोफत पहा — पहिले 2 विषय मोफत.',
      pricingHeading: '🆓 मोफत सुरू करा — लॉगिन करा',
      legendsEyebrow: 'भारताचा गणित वारसा',
      legendsTitle: 'भारतीय गणिताचे दिग्गज',
      backHome: '← मुख्यपृष्ठावर परत',
      loginPractice: 'सरावासाठी लॉगिन',
      goPremium: '⭐ लॉगिन करून पहा',
      loginFreeShort: 'मोफत लॉगिन',
      exploreSsc: 'SSC विषय पहा',
      exploreCtet: 'CTET विभाग पहा',
      exploreRrb: 'RRB विषय पहा',
      joinWaitlist: 'वेटलिस्टमध्ये सामील व्हा',
      startTopicTest: 'चाचणी सुरू करा',
      footerTag: 'गणित आता सोपे · गणिताच्या जगाला समर्पित',
      sscTabs: ['📐 क्वांट (15)', '🧠 रीझनिंग (10)', '📚 इंग्रजी (10)', '🌏 सामान्य ज्ञान (10)'],
      ctetTabs: ['📘 पेपर I · इयत्ता 1–5', '📗 पेपर II · इयत्ता 6–8']
    },
    bn: {
      tagline: 'গণিত এখন সহজ',
      btnRamanujan: '🏆 সঞ্জীবনী রামানুজন কুইজ',
      btnGk: '🌿 মাসিক GK কুইজ',
      btnContinue: 'এগিয়ে যান',
      btnProfile: '👤 আমার প্রোফাইল',
      btnSignOut: 'সাইন আউট',
      heroH2: 'LKG–দ্বাদশ শ্রেণি ও প্রতিযোগিতামূলক পরীক্ষার জন্য<br/>গণিত অনুশীলন',
      heroSub: 'অধ্যায়ভিত্তিক পরীক্ষা • তাৎক্ষণিক স্কোর • ব্যাখ্যা • দুর্বল বিষয়ের রিপোর্ট',
      heroLead: 'টিউশনের সময় ছাড়াই বাড়িতে গণিত অনুশীলন করুন। বিনামূল্যে লগইন করুন, আপনার শ্রেণি বা পরীক্ষার প্রথম 2টি অধ্যায় দেখুন এবং তাৎক্ষণিক স্কোর জানুন।',
      futureAdEyebrow: '🚀 ভবিষ্যৎ ইতিমধ্যে এখানে',
      futureAdHead: '20–50 বছর এগিয়ে থাকা শিক্ষা,<br/>আজই চলছে।',
      futureAdSub: '<strong style="color:#fff;">প্রতিদিন ₹1-এরও কম</strong> (School Premium ₹29/মাস) আপনার ছেলে / মেয়ের ভবিষ্যৎ আজই ঠিক করুন — অধ্যায় গেম, তাৎক্ষণিক স্কোর ও দুর্বল বিষয়ের রিপোর্ট, টিউশনের সময় ছাড়াই।',
      futureAdCta: '⭐ Premium শুরু করুন — ₹29/মাস',
      heroTrust: 'শিক্ষকদের তৈরি · <strong>গণিতের জগৎকে উৎসর্গীকৃত</strong>',
      entry3dTitle: '🎮 3D Maths Game',
      entry3dDesc: 'Beta · Vallam Kali + Patangbaazi',
      entry3dVallam: '🚤 Vallam Kali',
      entry3dPatang: '🪁 Patangbaazi',
      entry3dBtn: 'খেলুন — বিনামূল্যে লগইন',
      entryMemberTitle: '👤 সদস্য লগইন',
      entryMemberDesc: 'বাইরের ছাত্রছাত্রী ও পরীক্ষার্থীদের জন্য। Google দিয়ে এগিয়ে যান।',
      entryMemberBtn: 'সদস্য লগইন',
      entrySchoolTitle: '🏫 DP ছাত্রছাত্রী',
      entrySchoolDesc: 'PIN লগইন',
      entrySchoolBtn: 'PIN লগইন',
      examStripH3: '🏆 প্রতিযোগিতামূলক পরীক্ষা',
      sbCaption: 'খেলতে খেলতে শিখুন। শক্ত ভিত গড়ুন। গণিতে জিতুন!',
      sbFreeBtn: '▶ বিনামূল্যে ঝলক',
      schoolHeading: '📚 স্কুল গণিত — পঞ্চম থেকে দ্বাদশ শ্রেণি',
      schoolNote: 'তাৎক্ষণিক স্কোর ও ব্যাখ্যাসহ অধ্যায়ভিত্তিক অনুশীলন পরীক্ষা। শুধু “Available” চিহ্নিত শ্রেণিগুলোতেই এখন লাইভ পরীক্ষা আছে।',
      compHeading: '🏆 প্রতিযোগিতামূলক পরীক্ষা',
      compNote: 'তাৎক্ষণিক স্কোর, ব্যাখ্যা ও দুর্বল বিষয়ের রিপোর্টসহ বিষয়ভিত্তিক পরীক্ষা। লগইন করে বিনামূল্যে দেখুন — প্রথম 2টি বিষয় বিনামূল্যে।',
      pricingHeading: '🆓 বিনামূল্যে শুরু করুন — লগইন করুন',
      legendsEyebrow: 'ভারতের গণিত ঐতিহ্য',
      legendsTitle: 'ভারতীয় গণিতের কিংবদন্তি',
      backHome: '← হোমে ফিরুন',
      loginPractice: 'অনুশীলনের জন্য লগইন',
      goPremium: '⭐ লগইন করে দেখুন',
      loginFreeShort: 'বিনামূল্যে লগইন',
      exploreSsc: 'SSC বিষয় দেখুন',
      exploreCtet: 'CTET বিভাগ দেখুন',
      exploreRrb: 'RRB বিষয় দেখুন',
      joinWaitlist: 'ওয়েটলিস্টে যোগ দিন',
      startTopicTest: 'পরীক্ষা শুরু করুন',
      footerTag: 'গণিত এখন সহজ · গণিতের জগৎকে উৎসর্গীকৃত',
      sscTabs: ['📐 কোয়ান্ট (15)', '🧠 রিজনিং (10)', '📚 ইংরেজি (10)', '🌏 সাধারণ জ্ঞান (10)'],
      ctetTabs: ['📘 পেপার I · শ্রেণি 1–5', '📗 পেপার II · শ্রেণি 6–8']
    }
  };

  function getLang() {
    try {
      var l = global.localStorage.getItem(LANG_KEY) || global.localStorage.getItem(SBG_KEY);
      return VALID[l] ? l : 'en';
    } catch (e) { return 'en'; }
  }

  function setText(sel, text) {
    var el = document.querySelector(sel);
    if (el && text !== undefined) el.textContent = text;
  }
  function setHtml(sel, html) {
    var el = document.querySelector(sel);
    if (el && html !== undefined) el.innerHTML = html;
  }

  function applyLang(lang, persist) {
    if (!VALID[lang]) lang = 'en';
    var t = STRINGS[lang];
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.dataset.lang = lang;

    if (persist) {
      try {
        global.localStorage.setItem(LANG_KEY, lang);
        global.localStorage.setItem(SBG_KEY, lang);
      } catch (e) {}
      if (typeof global.sbgSetLang === 'function') {
        global.sbgSetLang(lang);
      } else if (typeof global.sbgSyncTopBar === 'function') {
        global.sbgSyncTopBar();
      }
    }

    // Header
    setText('#headerTagline', t.tagline);
    setText('#headerRamanujanBtn', t.btnRamanujan);
    setText('#headerGkBtn', t.btnGk);
    setText('#continueSessionBtn', t.btnContinue);
    document.querySelectorAll('#sessionBar button').forEach(function (b) {
      if ((b.getAttribute('onclick') || '').indexOf('openProfile') >= 0) b.textContent = t.btnProfile;
      if ((b.getAttribute('onclick') || '').indexOf('returnToLogin') >= 0) b.textContent = t.btnSignOut;
    });

    // Switcher active state
    document.querySelectorAll('.dp-lang-switch button').forEach(function (b) {
      var active = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    // Hero
    setHtml('.lp-hero > h2', t.heroH2);
    setText('.lp-hero > .lp-sub', t.heroSub);
    setText('.lp-hero > p.lp-lead', t.heroLead);
    setHtml('.lp-hero > p.lp-trust', t.heroTrust);

    // Guest Demo entry (2026-12-30) has its own 8-language strings in
    // guest-demo.js; exclude it so Member/School indices stay correct.
    var entries = Array.prototype.filter.call(
      document.querySelectorAll('.lp-hero .lp-entry'),
      function (e) { return !e.querySelector('#guestEntryTitle'); });
    if (entries[0]) {
      var st0 = entries[0].querySelector('strong'); if (st0) st0.textContent = t.entry3dTitle;
      var s0 = entries[0].querySelector('span'); if (s0) s0.textContent = t.entry3dDesc;
      var a0 = entries[0].querySelectorAll('.lp-3d-choices a');
      if (a0[0]) a0[0].textContent = t.entry3dVallam || '🚤 Vallam Kali';
      if (a0[1]) a0[1].textContent = t.entry3dPatang || '🪁 Patangbaazi';
    }
    if (entries[1]) {
      var st1 = entries[1].querySelector('strong'); if (st1) st1.textContent = t.entryMemberTitle;
      var s1 = entries[1].querySelector('span'); if (s1) s1.textContent = t.entryMemberDesc;
      var b1 = entries[1].querySelector('button'); if (b1) b1.textContent = t.entryMemberBtn;
    }
    if (entries[2]) {
      var st2 = entries[2].querySelector('strong'); if (st2) st2.textContent = t.entrySchoolTitle;
      var s2 = entries[2].querySelector('span'); if (s2) s2.textContent = t.entrySchoolDesc;
      var b2 = entries[2].querySelector('button'); if (b2) b2.textContent = t.entrySchoolBtn;
    }
    setText('#heroExamStrip > h3', t.examStripH3);
    // Own future ad (Payment Mode only; visibility in index.html).
    // futureAd* strings exist for all 8 languages; missing keys
    // would fall back to English below.
    var adT = t.futureAdHead ? t : STRINGS.en;
    setText('#dpFutureAdEyebrow', adT.futureAdEyebrow);
    setHtml('#dpFutureAdHead', adT.futureAdHead);
    setHtml('#dpFutureAdSub', adT.futureAdSub);
    setText('#dpFutureAdCta', adT.futureAdCta);

    // Strong Base banner
    setText('#foundationMaths .sb-caption', t.sbCaption);
    setText('#foundationMaths .sb-free', t.sbFreeBtn);

    // Section Headings & Notes
    setText('#schoolMaths > h3.lp-h', t.schoolHeading);
    setText('#schoolMaths > p.lp-note', t.schoolNote);
    setText('#competitiveExams > h3.lp-h', t.compHeading);
    setText('#competitiveExams > p.lp-note', t.compNote);
    setText('#pricing > h3.lp-h', t.pricingHeading);

    // Action buttons inside School & Exam cards
    document.querySelectorAll('#schoolMaths .lp-tile:not(#kerala-scert-9-card):not(#kerala-sslc-card) .lp-btn-primary').forEach(function (b) { b.textContent = t.loginPractice; });
    document.querySelectorAll('#schoolMaths .lp-tile:not(#class-11):not(#class-12) .lp-btn-wa, #competitiveExams .lp-tile:not(#exam-banking):not(#exam-upsc):not(#exam-kerala-psc) .lp-btn-wa').forEach(function (a) { a.textContent = t.goPremium; });
    document.querySelectorAll('#class-11 .lp-btn-wa, #class-12 .lp-btn-wa').forEach(function (a) { a.textContent = t.joinWaitlist; });
    document.querySelectorAll('#competitiveExams .lp-btn-navy').forEach(function (b) { b.textContent = t.loginFreeShort; });
    document.querySelectorAll('#competitiveExams button[onclick*="ssc"]').forEach(function (b) { if (b.classList.contains('lp-btn-primary')) b.textContent = t.exploreSsc; });
    document.querySelectorAll('#competitiveExams button[onclick*="ctet"]').forEach(function (b) { if (b.classList.contains('lp-btn-primary')) b.textContent = t.exploreCtet; });
    document.querySelectorAll('#competitiveExams button[onclick*="rrb"]').forEach(function (b) { if (b.classList.contains('lp-btn-primary')) b.textContent = t.exploreRrb; });
    document.querySelectorAll('#exam-banking .lp-btn-wa, #exam-upsc .lp-btn-wa').forEach(function (a) { a.textContent = t.joinWaitlist; });

    // Kerala PSC special rule: always emphasize Malayalam-only in all modes
    var kpscP = document.querySelector('#exam-kerala-psc p');
    if (kpscP) {
      kpscP.innerHTML = 'LD Clerk (LDC) — സിലബസ് പ്രകാരം വിഷയം തിരിച്ചുള്ള പരിശീലനവും OMR (−0.33) മോഡും. മലയാളത്തിൽ മാത്രം.';
    }
    var kpscBtn = document.querySelector('#exam-kerala-psc .lp-btn-primary');
    if (kpscBtn) kpscBtn.textContent = '▶ ഇപ്പോൾ പരിശീലിക്കൂ';

    // Legends Gallery
    setText('#legendsMobileStrip .legends-strip-eyebrow', t.legendsEyebrow);
    setText('#legendsMobileStrip .legends-strip-title', t.legendsTitle);

    // Back buttons & course tab labels
    document.querySelectorAll('.lp-back-btn').forEach(function (b) { b.textContent = t.backHome; });
    document.querySelectorAll('#sscTopics .dp-ws-tab').forEach(function (b, i) { if (t.sscTabs[i]) b.textContent = t.sscTabs[i]; });
    document.querySelectorAll('#ctetStructure .dp-ws-tab').forEach(function (b, i) { if (t.ctetTabs[i]) b.textContent = t.ctetTabs[i]; });
    document.querySelectorAll('#sscTopics .lp-tile .lp-btn-primary, #rrbTopics .lp-tile .lp-btn-primary').forEach(function (b) { b.textContent = t.startTopicTest; });
    document.querySelectorAll('#sscTopics .lp-tile .lp-btn-navy, #rrbTopics .lp-tile .lp-btn-navy, #ctetStructure .lp-tile .lp-btn-navy').forEach(function (b) { b.textContent = t.loginFreeShort; });

    // Footer tagline
    var fTag = document.querySelector('#portalFooter .footer-rights > span:first-of-type');
    if (fTag) fTag.textContent = t.footerTag;

    try { global.dispatchEvent(new global.CustomEvent('dp-site-lang-change', { detail: { lang: lang } })); } catch (e) {}
    return lang;
  }

  function injectHeaderSwitcher() {
    var header = document.querySelector('.portal-header');
    if (!header || header.querySelector('.dp-lang-switch')) return;
    var wrap = document.createElement('div');
    wrap.className = 'dp-lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language selector');
    [['en', 'EN', 'English'], ['hi', 'हि', 'हिन्दी'], ['ml', 'മ', 'മലയാളം'], ['ta', 'த', 'தமிழ்'], ['te', 'తె', 'తెలుగు'], ['kn', 'ಕ', 'ಕನ್ನಡ'], ['mr', 'म', 'मराठी'], ['bn', 'বা', 'বাংলা']].forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-lang', p[0]);
      btn.setAttribute('lang', p[0]);
      btn.title = p[2];
      btn.textContent = p[1];
      btn.addEventListener('click', function () { applyLang(p[0], true); });
      wrap.appendChild(btn);
    });
    var actions = header.querySelector('#sessionBar');
    var target = actions && actions.parentElement ? actions.parentElement : header;
    var themeBtn = target.querySelector('.dp-theme-toggle');
    if (themeBtn) target.insertBefore(wrap, themeBtn);
    else target.appendChild(wrap);
  }

  function init() {
    injectHeaderSwitcher();
    applyLang(getLang(), false);
  }

  global.DpI18n = { getLang: getLang, applyLang: applyLang, STRINGS: STRINGS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
