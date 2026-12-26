/* DP MATH WORLD — Kerala PSC LD Clerk Subtopics Classifier (kerala-psc-subtopics.js)
 * Splits all 12 LDC subjects (1,000 verified Malayalam Qs) into focused, continuous-practice
 * subtopics (e.g., Geography -> നദികൾ, മലകൾ, ജില്ലകൾ; Chemistry -> മൂലകങ്ങൾ, ആവർത്തനപ്പട്ടിക, അമ്ലങ്ങൾ).
 */
(function () {
  'use strict';

  var SCHEMA = {
    history: [
      { id: 'kerala-renaissance', icon: '🕊️', name: 'കേരള നവോത്ഥാനവും സമരങ്ങളും', re: /വൈക്കം|ഗുരുവായൂർ|ശ്രീനാരായണ|SNDP|NSS|അയ്യങ്കാളി|ചാന്നാർ|തിരുവിതാംകൂർ|കുണ്ടറ|പഴശ്ശി|മെമ്മോറിയൽ|കേരള|ഐക്യകേരള|കയ്യൂ|നിവർത്തന|മിശ്രഭോജനം|ശ്രീമൂലം|കുളച്ചൽ|ആറ്റിങ്ങൽ|അടിമത്തം|പണ്ഡാരപ്പാട്ട/ },
      { id: 'freedom-struggle', icon: '🇮🇳', name: 'ഇന്ത്യൻ സ്വാതന്ത്ര്യ സമരം', re: /ഗാന്ധി|കോൺഗ്രസ്|ക്വിറ്റ്|നിസ്സഹകരണ|ബംഗാൾ|സത്യാഗ്രഹ|സുഭാഷ്|കാകോരി|ഭഗത്|സ്വരാജ്|ബ്രിട്ടീഷ്|സേർവന്റ്സ്|ഗദ്ദർ|ജാലിയൻ|ചൗരി|ആലിപ്പൂർ|ലഹള|ദില്ലി|1857|1905|1920|1929|1942|1947/ },
      { id: 'ancient-medieval', icon: '🏺', name: 'പ്രാചീന & മധ്യകാല ഇന്ത്യ', re: /സിന്ധു|മൗര്യ|ഗുപ്ത|അശോക|ചാണക്യ|കൗടില്യ|അർത്ഥശാസ്ത്ര|നാളന്ദ|ഹംപി|വിജയനഗര|മുഗൾ|ബാബർ|അക്ബർ|ചോള|പാനിപ്പത്ത്|ബുദ്ധ|വേദ|ലോത്തൽ|ഹരപ്പ|ആര്യഭട്ട/ },
      { id: 'reforms-world', icon: '🌍', name: 'സാമൂഹിക പരിഷ്കരണം & ലോക ചരിത്രം', re: /./ }
    ],
    geography: [
      { id: 'rivers-lakes', icon: '🌊', name: 'നദികൾ & തടാകങ്ങൾ', re: /നദി|പുഴ|കായൽ|തടാകം|ഡെൽറ്റ|പെരിയാർ|ഭാരതപ്പുഴ|ഗംഗ|നൈൽ|ആമസോൺ|ഗോദാവരി|ചിൽക്ക|ബൈക്കൽ|അഷ്ടമുടി|വേമ്പനാട്|കുന്തിപ്പുഴ|ചമ്പൽ|കാവേരി|മഞ്ചേശ്വരം|ശാസ്താംകോട്ട/ },
      { id: 'mountains-deserts', icon: '⛰️', name: 'മലകൾ, ചുരങ്ങൾ & മരുഭൂമികൾ', re: /മല|കൊടുമുടി|പർവ്വത|ചുരം|ഘട്ടം|സഹ്യാദ്രി|എവറസ്റ്റ്|കാഞ്ചൻജംഗ|നീലഗിരി|ആനമുടി|ദൊഡ്ഡബെട്ട|ആരവല്ലി|മരുഭൂമി|സഹാറ|താർ|കച്ച്|മീശപ്പുലിമല|പീർമേട്/ },
      { id: 'districts-parks', icon: '📍', name: 'ജില്ലകൾ, നഗരങ്ങൾ & വനങ്ങൾ', re: /ജില്ല|ദേശീയോദ്യാനം|വന്യജീവി|കടുവാസങ്കേതം|നഗരം|സിറ്റി|ഇടുക്കി|വയനാട്|പാലക്കാട്|കൊല്ലം|തിരുവനന്തപുരം|മുംബൈ|ജയ്പൂർ|ബെംഗളൂരു|സൈലന്റ് വാലി|തേക്കടി|ഇരവികുളം|പറമ്പിക്കുളം|കുറ്റ്യാടി|നെയ്യാർ|നാഗ്പൂർ/ },
      { id: 'climate-earth', icon: '🌦️', name: 'കാലാവസ്ഥ, ഭൂഖണ്ഡങ്ങൾ & സൗരയൂഥം', re: /./ }
    ],
    economics: [
      { id: 'banking-rbi', icon: '🏦', name: 'ബാങ്കിംഗും ധനനയവും (RBI / SEBI)', re: /RBI|റിസർവ്|ബാങ്ക്|റിപ്പോ|പലിശ|SEBI|സെബി|നബാർഡ്|NABARD|നോട്ട്|വിനിമയ|ഇൻഷുറൻസ്|IRDAI|SBT|SBI|ധനകാര്യ/ },
      { id: 'tax-budget-gdp', icon: '💰', name: 'നികുതി, ബജറ്റ് & GDP', re: /GST|നികുതി|ബജറ്റ്|GDP|പണപ്പെരുപ്പം|ധനമന്ത്രി|രൂപ|ആദായ|വരുമാനം/ },
      { id: 'planning-reforms', icon: '📊', name: 'ആസൂത്രണവും വിപ്ലവങ്ങളും', re: /./ }
    ],
    constitution: [
      { id: 'articles-rights', icon: '📜', name: 'അനുച്ഛേദങ്ങളും മൗലികാവകാശങ്ങളും', re: /അനുച്ഛേദം|മൗലിക|ആമുഖം|അയിത്ത|തൊട്ടുകൂടായ്മ|വിദ്യാഭ്യാസ|അടിയന്തരാവസ്ഥ|സ്വത്തവകാശം|കർത്തവ്യങ്ങൾ/ },
      { id: 'amendments-schedules', icon: '🛠️', name: 'ഭേദഗതികളും പട്ടികകളും', re: /ഭേദഗതി|പട്ടിക|വോട്ട്|വോട്ടിംഗ്|പഞ്ചായത്ത്/ },
      { id: 'parliament-bodies', icon: '🏛️', name: 'പാർലമെന്റ്, രാഷ്ട്രപതി & സ്ഥാപനങ്ങൾ', re: /./ }
    ],
    'kerala-admin': [
      { id: 'gov-districts', icon: '🏢', name: 'ഭരണം, ജില്ലകൾ & ആദ്യത്തേവർ', re: /മുഖ്യമന്ത്രി|സ്പീക്കർ|മന്ത്രി|ജില്ല|നിയമസഭ|ലോക്‌സഭ|ഹൈക്കോടതി|ഗവർണ്ണർ|ജസ്റ്റിസ്|പി\.എസ്\.സി|അക്ഷയ|വിഴിഞ്ഞം|കുടുംബശ്രീ|ഡിജിറ്റൽ|സാക്ഷരത|കോട്ട/ },
      { id: 'arts-culture', icon: '🎭', name: 'കല, സംസ്കാരം & ഉത്സവങ്ങൾ', re: /കഥകളി|തുള്ളൽ|തെയ്യം|കൃഷ്ണനാട്ടം|ചവിട്ടുനാടകം|കലാമണ്ഡലം|ഓണം|ഉത്സവം|കണ്ണാടി|ആറന്മുള/ },
      { id: 'symbols-tourism', icon: '🌴', name: 'ഔദ്യോഗിക പ്രതീകങ്ങൾ & ടൂറിസം', re: /./ }
    ],
    computer: [
      { id: 'hardware-memory', icon: '💾', name: 'ഹാർഡ്‌വെയർ & മെമ്മറി', re: /RAM|ROM|CPU|KB|MB|GB|TB|ALU|SSD|Nibble|ബിറ്റ്|ബൈറ്റ്|ഇൻപുട്ട്|മെമ്മറി|DPI|കമ്പ്യൂട്ടറിന്റെ|പിതാവ്|കീബോർഡ്|സ്കാനർ|Esc/ },
      { id: 'software-office', icon: '🗂️', name: 'സോഫ്റ്റ്‌വെയർ, Excel & Shortcuts', re: /Ctrl|Excel|Word|OS|Linux|SQL|HTML|PDF|Antivirus|വൈറസ്|ഫോർമുല|സോഫ്റ്റ്/ },
      { id: 'internet-security', icon: '🌐', name: 'ഇന്റർനെറ്റ്, നെറ്റ്‌വർക്ക് & സുരക്ഷ', re: /./ }
    ],
    physics: [
      { id: 'units-instruments', icon: '📏', name: 'യൂണിറ്റുകളും അളവ് ഉപകരണങ്ങളും', re: /യൂണിറ്റ്|ഉപകരണം|മീറ്റർ|സ്കെയിൽ|ബാരോമീറ്റർ|അനിമോമീറ്റർ|ഹൈഗ്രോമീറ്റർ|ഹൈഡ്രോമീറ്റർ|അശ്വശക്തി|ലൈറ്റ് ഇയർ|താപനില|റിക്ടർ|ഹെർട്സ്|ഡയോപ്റ്റർ/ },
      { id: 'light-optics', icon: '🔦', name: 'പ്രകാശം, ദർപ്പണം & ലെൻസ്', re: /പ്രകാശ|മഴവില്ല്|ദർപ്പണം|മിറർ|ലെൻസ്|ആകാശം|നക്ഷത്ര|സൂര്യപ്രകാശ|ദൃഷ്ടി|വിസരണം|അപവർത്തനം/ },
      { id: 'electricity-sound', icon: '⚡', name: 'വൈദ്യുതി, ശബ്ദം & ചലനം', re: /./ }
    ],
    chemistry: [
      { id: 'elements-periodic', icon: '⚛️', name: 'മൂലകങ്ങളും ആവർത്തനപ്പട്ടികയും', re: /ആവർത്തനപ്പട്ടിക|മൂലകം|ലോഹം|അലോഹം|മെർക്കുറി|സോഡിയം|ഫോസ്ഫറസ്|സ്വർണ്ണം|ഹൈഡ്രജൻ|ഗ്രാഫൈറ്റ്|വജ്രം|കാർബൺ|ഓസോൺ|നൈട്രജൻ|ചെമ്മണ്ണ്|സിങ്ക്|ആറ്റോമിക/ },
      { id: 'acids-bases', icon: '🧪', name: 'അമ്ലങ്ങൾ, ക്ഷാരങ്ങൾ & pH', re: /അമ്ലം|ക്ഷാരം|pH|ഉപ്പ്|ബേക്കിംഗ്|വിനാഗിരി|ഉറുമ്പ്|തക്കാളി|അക്വാ|സോപ്പ്|പാൽ|സിട്രിക്|ലാക്റ്റിക്|സൾഫ്യൂറിക്|നൈട്രിക്/ },
      { id: 'everyday-chem', icon: '🔬', name: 'രാസപ്രവർത്തനങ്ങളും ദൈനംദിന രസതന്ത്രവും', re: /./ }
    ],
    biology: [
      { id: 'human-body', icon: '🫀', name: 'മനുഷ്യശരീരവും അവയവങ്ങളും', re: /കോശ|ഹൃദയ|കരൾ|വൃക്ക|നെഫ്രോൺ|അസ്ഥി|ഫീമർ|സ്റ്റേപ്പിസ്|ത്വക്ക്|താപനില|ഗ്രന്ഥി|ഇൻസുലിൻ|അഡ്രിനാലിൻ|രക്ത|ഹീമോഗ്ലോബിൻ|ക്രോമസോം|DNA|മാസ്റ്റർ/ },
      { id: 'vitamins-diseases', icon: '💊', name: 'വൈറ്റമിനുകളും രോഗങ്ങളും', re: /വൈറ്റമിൻ|സ്കർവി|റിക്കറ്റ്സ്|ഗോയിറ്റർ|വിളർച്ച|ഡെങ്കി|മലേറിയ|ക്ഷയരോഗം|പോളിയോ|റാബീസ്|പെൻസിലിൻ|വാക്സിൻ|അയോഡിൻ|ഇരുമ്പിന്റെ|രോഗം/ },
      { id: 'plants-ecology', icon: '🌿', name: 'സസ്യശാസ്ത്രം, ജനിതക & പരിസ്ഥിതി', re: /./ }
    ],
    maths: [
      { id: 'percent-profit-int', icon: '💹', name: 'ശതമാനം, ലാഭം & പലിശ', re: /%|ലാഭം|നഷ്ടം|ഡിസ്കൗണ്ട്|പലിശ|SI|CI/ },
      { id: 'lcm-avg-ratio', icon: '⚖️', name: 'LCM, HCF, ശരാശരി & അനുപാതം', re: /LCM|HCF|ല\.സാ\.ഗു|ഉ\.സാ\.ഘ|ശരാശരി|:/ },
      { id: 'work-speed', icon: '🚆', name: 'സമയവും ജോലിയും, വേഗതയും ദൂരവും', re: /ജോലി|ദിവസം|വേഗത|km\/h|m\/s|മണിക്കൂർ|ട്രെയിൻ|ബസ്/ },
      { id: 'geometry-series', icon: '📐', name: 'ജ്യാമിതി, ശ്രേണി & ബീജഗണിതം', re: /./ }
    ],
    english: [
      { id: 'vocabulary', icon: '📚', name: 'Vocabulary (Synonyms / Antonyms / Idioms)', re: /synonym|antonym|idiom|one word|meaning|word for/i },
      { id: 'grammar', icon: '✍️', name: 'Grammar (Prepositions / Tense / Voice)', re: /fill in|article|tag|voice|tense|degree|plural|gender|verb/i },
      { id: 'spelling-usage', icon: '🔤', name: 'Spelling & Usage', re: /./ }
    ],
    malayalam: [
      { id: 'literature', icon: '✒️', name: 'സാഹിത്യവും രചയിതാക്കളും', re: /രചിച്ച|എഴുതിയ|നോവൽ|കാവ്യം|കവി|ജ്ഞാനപീഠം|തൂലികാനാമം|കവിത|കഥ|രചയിതാവ്|പിതാവ്|സാഹിത്യ|പുസ്തക/ },
      { id: 'grammar-ml', icon: '📝', name: 'വ്യാകരണം, സന്ധി & സമാസം', re: /സന്ധി|സമാസം|പിരിച്ചെഴു|വാക്യരൂപം|വ്യാകരണ|ലിംഗം|വചനം|വിഭക്തി/ },
      { id: 'synonyms-idioms', icon: '💬', name: 'പര്യായം, വിപരീതപദം & ശൈലികൾ', re: /./ }
    ]
  };

  window.getPscSubtopics = function (subject) {
    if (!subject || !subject.qs || !subject.qs.length) return [];
    var defs = SCHEMA[subject.id];
    if (!defs) return [{ id: '__all__', icon: subject.icon || '📚', name: 'എല്ലാ ചോദ്യങ്ങളും', qs: subject.qs }];
    var buckets = defs.map(function (d) { return { id: d.id, icon: d.icon, name: d.name, re: d.re, qs: [] }; });
    subject.qs.forEach(function (q) {
      var text = String(q.q || '');
      for (var i = 0; i < buckets.length; i++) {
        if (buckets[i].re.test(text)) {
          buckets[i].qs.push(q);
          break;
        }
      }
    });
    return buckets.filter(function (b) { return b.qs.length > 0; }).map(function (b) {
      return { id: b.id, icon: b.icon, name: b.name, qs: b.qs };
    });
  };
})();
