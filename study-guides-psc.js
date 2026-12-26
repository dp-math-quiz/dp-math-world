/* DP MATH WORLD — Kerala PSC LDC Subtopic-Wise Detailed Malayalam Study Guides (study-guides-psc.js)
 * Structured, high-yield, exam-focused Malayalam notes organized by subtopic for all 12 LDC subjects.
 * Rendered inside the Read-Only Protected Visual Study Guide Reader (#dpStudyModal).
 */
(function () {
  'use strict';

  function sec(num, title, sub, body) {
    return '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">' + num + '</span><div><h4>' + title + '</h4>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></div>' + body + '</section>';
  }
  function tbl(head, rows) {
    return '<table class="sr-table"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }
  function checks(items) {
    return items.map(function (c, i) {
      return '<details class="sr-check"><summary>Q' + (i + 1) + '. ' + c[0] + '</summary><p><strong>' + c[1] + '</strong> ' + c[2] + '</p></details>';
    }).join('');
  }

  var G = {
    history: function () {
      return sec(1, 'കേരള നവോത്ഥാനവും സമരങ്ങളും (പ്രധാന വർഷങ്ങൾ)', 'LDC പരീക്ഷയിൽ ഏറ്റവും കൂടുതൽ ആവർത്തിക്കുന്ന ടൈംലൈൻ:', tbl(['വർഷം', 'ചരിത്ര സംഭവം', 'നേതാവ് / പ്രത്യേകത'], [
        ['<strong>1741</strong>', 'കുളച്ചൽ യുദ്ധം', 'മാർത്താണ്ഡവർമ്മ × ഡച്ചുകാർ'],
        ['<strong>1809</strong>', 'കുണ്ടറ വിളംബരം', 'വേലുത്തമ്പി ദളവ'],
        ['<strong>1855</strong>', 'തിരുവിതാംകൂർ അടിമത്ത നിരോധനം', 'ഉത്രം തിരുനാൾ മഹാരാജാവ്'],
        ['<strong>1859</strong>', 'ചാന്നാർ ലഹള (വിജയം)', 'മാറുമറയ്ക്കൽ സമരം'],
        ['<strong>1891</strong>', 'മലയാളി മെമ്മോറിയൽ', '10,028 ഒപ്പുകൾ'],
        ['<strong>1893</strong>', 'വില്ലുവണ്ടി സമരം', 'അയ്യങ്കാളി'],
        ['<strong>1896</strong>', 'ഈഴവ മെമ്മോറിയൽ', 'ഡോ. പൽപ്പു'],
        ['<strong>1903</strong>', 'SNDP യോഗം രൂപീകരണം', 'ശ്രീനാരായണ ഗുരു'],
        ['<strong>1914</strong>', 'NSS രൂപീകരണം', 'മന്നത്ത് പത്മനാഭൻ'],
        ['<strong>1917</strong>', 'മിശ്രഭോജനം (ചെറായി)', 'സഹോദരൻ അയ്യപ്പൻ'],
        ['<strong>1924–25</strong>', 'വൈക്കം സത്യാഗ്രഹം', 'ടി.കെ. മാധവൻ'],
        ['<strong>1931</strong>', 'ഗുരുവായൂർ സത്യാഗ്രഹം', 'കെ. കേളപ്പൻ'],
        ['<strong>1932</strong>', 'നിവർത്തന പ്രക്ഷോഭം', 'സംവരണ പോരാട്ടം'],
        ['<strong>1936</strong>', 'ക്ഷേത്രപ്രവേശന വിളംബരം', 'ശ്രീ ചിത്തിര തിരുനാൾ'],
        ['<strong>1956 നവം 1</strong>', 'ഐക്യകേരളം പിറന്നു', 'ഭാഷാടിസ്ഥാനത്തിൽ']
      ])) +
      sec(2, 'ഇന്ത്യൻ സ്വാതന്ത്ര്യ സമരം — വേഗത്തിലുള്ള റിവിഷൻ', '', '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>പ്രധാന പ്രസ്ഥാനങ്ങൾ</h5><p><strong>1905:</strong> ബംഗാൾ വിഭജനം<br><strong>1919:</strong> ജാലിയൻവാലാബാഗ്<br><strong>1920:</strong> നിസ്സഹകരണ പ്രസ്ഥാനം<br><strong>1922:</strong> ചൗരി ചൗരാ<br><strong>1930:</strong> ദണ്ഡി മാർച്ച്<br><strong>1942:</strong> ക്വിറ്റ് ഇന്ത്യ</p></div>' +
        '<div class="sr-mini-card is-amber"><h5>സംഘടനകളും സ്ഥാപകരും</h5><p><strong>ബ്രഹ്മസമാജം (1828):</strong> രാജാറാം മോഹൻ റോയ്<br><strong>ആര്യസമാജം (1875):</strong> ദയാനന്ദ സരസ്വതി<br><strong>രാമകൃഷ്ണ മിഷൻ (1897):</strong> വിവേകാനന്ദൻ<br><strong>സേർവന്റ്സ് ഓഫ് ഇന്ത്യ (1905):</strong> ഗോഖലെ<br><strong>ഗദ്ദർ പാർട്ടി (1913):</strong> ലാലാ ഹർദയാൽ</p></div>' +
      '</div>') +
      sec(3, 'സ്വയം പരിശോധന', '', checks([
        ['‘പൂർണ്ണ സ്വരാജ്’ പ്രമേയം പാസ്സാക്കിയ INC സമ്മേളനം?', 'ലാഹോർ (1929)', 'അധ്യക്ഷൻ: ജവഹർലാൽ നെഹ്റു.'],
        ['ആര്യഭട്ടനും കാളിദാസനും ഏത് കാലഘട്ടത്തിൽ ജീവിച്ചു?', 'ഗുപ്ത കാലഘട്ടം', 'ഇന്ത്യയുടെ സുവർണ്ണ കാലഘട്ടം.']
      ]));
    },

    geography: function () {
      return sec(1, 'നദികൾ, തടാകങ്ങൾ & കായലുകൾ', 'സബ്‌ടോപ്പിക്ക് 1 — കേരളത്തിലും ഇന്ത്യയിലും:', '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>കേരള നദികൾ</h5><p>ഏറ്റവും നീളം കൂടിയത്: <strong>പെരിയാർ (244 km)</strong><br>ഏറ്റവും ചെറുത്: <strong>മഞ്ചേശ്വരം പുഴ (16 km)</strong><br>കിഴക്കോട്ടൊഴുകുന്നവ (3): കബനി, ഭവാനി, പാമ്പാർ<br>വലിയ ശുദ്ധജല തടാകം: <strong>ശാസ്താംകോട്ട</strong><br>വലിയ കായൽ: <strong>വേമ്പനാട്</strong></p></div>' +
        '<div class="sr-mini-card is-amber"><h5>ഇന്ത്യ &amp; ലോകം</h5><p>ദക്ഷിണ ഗംഗ: <strong>ഗോദാവരി</strong><br>വലിയ ഉപ്പുവെള്ള തടാകം: <strong>ചിൽക്ക (ഒഡീഷ)</strong><br>വലിയ ഡെൽറ്റ: <strong>സുന്ദർബൻസ്</strong><br>നീളമുള്ള ലോകനദി: <strong>നൈൽ</strong><br>ആഴമുള്ള തടാകം: <strong>ബൈക്കൽ</strong></p></div>' +
      '</div>') +
      sec(2, 'മലകൾ, ചുരങ്ങൾ & മരുഭൂമികൾ', '', tbl(['വിഭാഗം', 'പ്രധാന വസ്തുതകൾ'], [
        ['<strong>കൊടുമുടികൾ</strong>', 'ലോകം: എവറസ്റ്റ് | ഇന്ത്യ: കാഞ്ചൻജംഗ | ദക്ഷിണേന്ത്യ: ആനമുടി | നീലഗിരി: ദൊഡ്ഡബെട്ട'],
        ['<strong>പർവ്വതനിരകൾ</strong>', 'പഴയത്: ആരവല്ലി | പശ്ചിമഘട്ടം = സഹ്യാദ്രി'],
        ['<strong>മരുഭൂമികൾ</strong>', 'ലോകം: സഹാറ | ഇന്ത്യ: താർ | ധവള മരുഭൂമി: റാൻ ഓഫ് കച്ച്'],
        ['<strong>ജില്ല &amp; ഉദ്യാനങ്ങൾ</strong>', 'വലിയ ദേശീയോദ്യാനം: ഇരവികുളം | കുന്തിപ്പുഴ: സൈലന്റ് വാലി | തേക്കടി: ഇടുക്കി | പറമ്പിക്കുളം: പാലക്കാട്']
      ])) +
      sec(3, 'സ്വയം പരിശോധന', '', checks([
        ['സൈലന്റ് വാലിയിലൂടെ ഒഴുകുന്ന നദി?', 'കുന്തിപ്പുഴ', 'പാലക്കാട് ജില്ലയിലെ ശുദ്ധജല നദി.'],
        ['ഭൂമിയോട് ഏറ്റവും അടുത്ത ഗ്രഹം?', 'ശുക്രൻ', 'സൂര്യനോട് ഏറ്റവും അടുത്തത് ബുധനാണ്!']
      ]));
    },

    economics: function () {
      return sec(1, 'ബാങ്കിംഗ്, നികുതി & ആസൂത്രണം', '', tbl(['സ്ഥാപനം / ആശയം', 'പ്രധാന പോയിന്റ്'], [
        ['<strong>RBI</strong>', 'സ്ഥാപിതം 1935 | ദേശസാൽക്കരണം 1949 | പണപ്പെരുപ്പം കൂടുമ്പോൾ റിപ്പോ നിരക്ക് കൂട്ടും'],
        ['<strong>14 ബാങ്ക് ദേശസാൽക്കരണം</strong>', '1969 ജൂലൈ 19 (ഇന്ദിരാ ഗാന്ധി)'],
        ['<strong>GST</strong>', '2017 ജൂലൈ 1 (101-ാം ഭേദഗതി)'],
        ['<strong>SEBI / IRDAI / NABARD</strong>', 'ഓഹരി വിപണി / ഇൻഷുറൻസ് / കാർഷിക വായ്പ (1982)'],
        ['<strong>നീതി ആയോഗ്</strong>', '2015 ജനുവരി 1 | അധ്യക്ഷൻ: പ്രധാനമന്ത്രി'],
        ['<strong>വിപ്ലവങ്ങൾ</strong>', 'ഹരിത (കൃഷി — സ്വാമിനാഥൻ) · ധവള (പാൽ — കുര്യൻ) · നീല (മത്സ്യം)']
      ])) +
      sec(2, 'പ്രധാന ഓർമ്മക്കുറിപ്പുകൾ', '', '<div class="sr-callout is-gold"><strong>₹1 നോട്ട്:</strong> കേന്ദ്ര ധനകാര്യ സെക്രട്ടറി ഒപ്പിടുന്നു; മറ്റ് എല്ലാ നോട്ടുകളും RBI ഗവർണ്ണർ ഒപ്പിടുന്നു. സാമ്പത്തിക വർഷം: <strong>ഏപ്രിൽ 1 – മാർച്ച് 31</strong>.</div>');
    },

    constitution: function () {
      return sec(1, 'പ്രധാന അനുച്ഛേദങ്ങൾ (Articles) പട്ടിക', '', tbl(['അനുച്ഛേദം', 'ഉള്ളടക്കം'], [
        ['<strong>Art 17</strong>', 'തൊട്ടുകൂടായ്മ (അയിത്തം) നിരോധനം'],
        ['<strong>Art 21A</strong>', '6–14 വയസ്സ് നിർബന്ധിത വിദ്യാഭ്യാസ അവകാശം (86-ാം ഭേദഗതി)'],
        ['<strong>Art 32</strong>', 'ഭരണഘടനയുടെ ‘ഹൃദയവും ആത്മാവും’ (അംബേദ്കർ)'],
        ['<strong>Art 76 / 148</strong>', 'അറ്റോർണി ജനറൽ / CAG'],
        ['<strong>Art 108 / 110</strong>', 'സംയുക്ത സമ്മേളനം / ധനബിൽ (തീരുമാനം: സ്പീക്കർ)'],
        ['<strong>Art 324 / 368</strong>', 'തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ / ഭരണഘടനാ ഭേദഗതി'],
        ['<strong>Art 352 / 356 / 360</strong>', 'ദേശീയ / സംസ്ഥാന / സാമ്പത്തിക അടിയന്തരാവസ്ഥ']
      ])) +
      sec(2, 'പ്രധാന ഭേദഗതികളും പ്രായപരിധികളും', '', '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>ഭേദഗതികൾ</h5><p><strong>42 (1976):</strong> മൗലിക കർത്തവ്യങ്ങൾ, ആമുഖം<br><strong>44 (1978):</strong> സ്വത്തവകാശം നിയമപരമാക്കി<br><strong>61 (1989):</strong> വോട്ടിംഗ് പ്രായം 21 → 18<br><strong>73 / 74 (1992):</strong> പഞ്ചായത്ത് / നഗരസഭ</p></div>' +
        '<div class="sr-mini-card is-amber"><h5>കുറഞ്ഞ പ്രായപരിധി</h5><p>വോട്ടിംഗ്: <strong>18</strong><br>പഞ്ചായത്ത്: <strong>21</strong><br>ലോക്‌സഭ / നിയമസഭ: <strong>25</strong><br>രാജ്യസഭ: <strong>30</strong><br>രാഷ്ട്രപതി / ഗവർണ്ണർ: <strong>35</strong></p></div>' +
      '</div>');
    },

    'kerala-admin': function () {
      return sec(1, 'കേരള ഭരണം, സംഖ്യകൾ & ഔദ്യോഗിക പ്രതീകങ്ങൾ', '', '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>പ്രധാന കണക്കുകൾ</h5><p>ജില്ലകൾ: <strong>14</strong> (വലുത്: പാലക്കാട്, ചെറുത്: ആലപ്പുഴ)<br>നിയമസഭാ സീറ്റുകൾ: <strong>140</strong><br>ലോക്‌സഭ / രാജ്യസഭ: <strong>20 / 9</strong><br>ഹൈക്കോടതി: എറണാകുളം | PSC: പട്ടം</p></div>' +
        '<div class="sr-mini-card is-amber"><h5>ഔദ്യോഗിക പ്രതീകങ്ങൾ</h5><p>മൃഗം: ആന · പക്ഷി: മലമുഴക്കി വേഴാമ്പൽ<br>വൃക്ഷം: തെങ്ങ് · പുഷ്പം: കണിക്കൊന്ന<br>മത്സ്യം: കരിമീൻ · ഫലം: ചക്ക<br>ശലഭം: ബുദ്ധമയൂരി</p></div>' +
      '</div>') +
      sec(2, 'ആദ്യത്തേവർ & കലാരൂപങ്ങൾ', '', tbl(['വിഭാഗം', 'പ്രധാന വസ്തുത'], [
        ['<strong>ആദ്യത്തേവർ</strong>', 'CM: ഇ.എം.എസ് · സ്പീക്കർ: ആർ. ശങ്കരനാരായണൻ തമ്പി · വനിതാ മന്ത്രി: കെ.ആർ. ഗൗരിയമ്മ · വനിതാ ഗവർണ്ണർ: ജ്യോതി വെങ്കിടാചലം · വനിതാ ജഡ്ജി: അന്ന ചാണ്ടി'],
        ['<strong>ക്ലാസിക്കൽ കല</strong>', 'കഥകളി (കൊട്ടാരക്കര) · തുള്ളൽ (കുഞ്ചൻ നമ്പ്യാർ) · കൃഷ്ണനാട്ടം (ഗുരുവായൂർ) · തെയ്യം (വടക്കൻ മലബാർ) · കലാമണ്ഡലം (വള്ളത്തോൾ, 1930)']
      ]));
    },

    computer: function () {
      return sec(1, 'മെമ്മറി യൂണിറ്റുകളും Shortcuts-ഉം', '', tbl(['വിഭാഗം', 'പ്രധാന പോയിന്റുകൾ'], [
        ['<strong>മെമ്മറി കണക്ക്</strong>', '1 Nibble = 4 bits · 1 Byte = 8 bits · 1 KB = 1024 B · 1 MB = 1024 KB · 1 GB = 1024 MB'],
        ['<strong>RAM vs ROM</strong>', 'RAM = Volatile (താത്കാലികം) · ROM = Non-volatile (സ്ഥിരം)'],
        ['<strong>Shortcuts</strong>', 'Ctrl+A (Select All) · C (Copy) · X (Cut) · V (Paste) · Z (Undo) · Y (Redo) · S (Save)'],
        ['<strong>പ്രോട്ടോക്കോളുകൾ</strong>', 'HTTPS (സുരക്ഷിത വെബ്) · SMTP (ഇമെയിൽ അയയ്ക്കൽ) · LAN (Local Area Network) · WWW (ടിം ബർണേഴ്സ് ലീ)']
      ]));
    },

    physics: function () {
      return sec(1, 'SI യൂണിറ്റുകളും അളവ് ഉപകരണങ്ങളും', '', tbl(['അളവ്', 'SI യൂണിറ്റ്', 'ഉപകരണം / കുറിപ്പ്'], [
        ['ബലം (Force)', 'ന്യൂട്ടൺ (N)', 'F = m × a'],
        ['പ്രവൃത്തി / ഊർജ്ജം', 'ജൂൾ (J)', '1 HP = 746 W'],
        ['പവർ (Power)', 'വാട്ട് (W)', 'J/s'],
        ['മർദ്ദം (Pressure)', 'പാസ്കൽ (Pa)', 'ബാരോമീറ്റർ (അന്തരീക്ഷ മർദ്ദം)'],
        ['വൈദ്യുത പ്രവാഹം', 'ആമ്പിയർ (A)', 'അമ്മീറ്റർ (ശ്രേണിയിൽ)'],
        ['പ്രതിരോധം', 'ഓം (Ω)', 'V = I × R'],
        ['ശബ്ദം / ആവൃത്തി', 'ഡെസിബെൽ / ഹെർട്സ്', 'മനുഷ്യ ശ്രവണപരിധി: 20–20,000 Hz'],
        ['ലെൻസ് പവർ', 'ഡയോപ്റ്റർ (D)', 'മയോപ്പിയ → കോൺകേവ്']
      ])) +
      sec(2, 'പ്രകാശ പ്രതിഭാസങ്ങൾ', '', '<div class="sr-callout is-gold">ആകാശം നീല = <strong>വിസരണം</strong> | നക്ഷത്ര മിന്നൽ = <strong>അന്തരീക്ഷ അപവർത്തനം</strong> | പ്രകാശ വേഗത = <strong>3 × 10⁸ m/s</strong> | റിയർ വ്യൂ മിറർ = <strong>കോൺവെക്സ്</strong>.</div>');
    },

    chemistry: function () {
      return sec(1, 'മൂലകങ്ങളും ആവർത്തനപ്പട്ടികയും', '', '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>പ്രധാന മൂലക വസ്തുതകൾ</h5><p>ഭാരം കുറഞ്ഞ മൂലകം: <strong>ഹൈഡ്രജൻ</strong><br>ദ്രാവക ലോഹം: <strong>മെർക്കുറി</strong> | ദ്രാവക അലോഹം: <strong>ബ്രോമിൻ</strong><br>വൈദ്യുതി കടത്തുന്ന അലോഹം: <strong>ഗ്രാഫൈറ്റ്</strong><br>മണ്ണെണ്ണയിൽ സൂക്ഷിക്കുന്നത്: <strong>സോഡിയം / പൊട്ടാസ്യം</strong></p></div>' +
        '<div class="sr-mini-card is-amber"><h5>ആവർത്തനപ്പട്ടിക &amp; ഓസോൺ</h5><p>ആധുനിക പട്ടിക: <strong>ഹെൻറി മോസ്‌ലി</strong><br>അന്തരീക്ഷം: N₂ (78%), O₂ (21%)<br>ഓസോൺ: <strong>O₃</strong> · ഡ്രൈ ഐസ്: <strong>ഖര CO₂</strong><br>തുരുമ്പ് തടയാൻ സിങ്ക് പൂശുന്നത്: <strong>ഗാൽവനൈസേഷൻ</strong></p></div>' +
      '</div>') +
      sec(2, 'അമ്ലങ്ങളും രാസസൂത്രങ്ങളും', '', tbl(['പദാർത്ഥം / ഉറവിടം', 'അമ്ലം / രാസസൂത്രം'], [
        ['നാരങ്ങ / ഓറഞ്ച്', 'സിട്രിക് അമ്ലം'],
        ['വിനാഗിരി / തൈര്', 'അസറ്റിക് / ലാക്റ്റിക് അമ്ലം'],
        ['ഉറുമ്പ് / തക്കാളി', 'ഫോർമിക് / ഓക്സാലിക് അമ്ലം'],
        ['ബേക്കിംഗ് സോഡ / അലക്കുകാരം', 'NaHCO₃ / Na₂CO₃ · 10H₂O'],
        ['കറിയുപ്പ് / അക്വാ റീജിയ', 'NaCl / HCl : HNO₃ (3 : 1)']
      ]));
    },

    biology: function () {
      return sec(1, 'വൈറ്റമിനുകളും കുറവുമൂലമുള്ള രോഗങ്ങളും', '', tbl(['വൈറ്റമിൻ', 'കുറവുമൂലമുള്ള രോഗം', 'കുറിപ്പ്'], [
        ['<strong>വൈറ്റമിൻ A</strong>', 'നിശാന്ധത (Night blindness)', 'കണ്ണിന്റെ ആരോഗ്യം'],
        ['<strong>വൈറ്റമിൻ B₁</strong>', 'ബെറിബെറി', 'നാഡീവ്യവസ്ഥ'],
        ['<strong>വൈറ്റമിൻ C</strong>', 'സ്കർവി', 'നെല്ലിക്ക, നാരങ്ങ'],
        ['<strong>വൈറ്റമിൻ D</strong>', 'റിക്കറ്റ്സ്', 'സൂര്യപ്രകാശം'],
        ['<strong>വൈറ്റമിൻ K</strong>', 'രക്തം കട്ടപിടിക്കാത്ത അവസ്ഥ', 'മുറിവുകളിൽ അത്യാവശ്യം']
      ])) +
      sec(2, 'മനുഷ്യശരീര പ്രധാന വസ്തുതകൾ', '', '<div class="sr-explain-box"><ul><li><strong>കോശത്തിന്റെ ഊർജ്ജനിലയം:</strong> മൈറ്റോകോണ്ട്രിയ · <strong>മാസ്റ്റർ ഗ്രന്ഥി:</strong> പിറ്റ്യൂട്ടറി.</li><li><strong>ഏറ്റവും വലിയ അവയവം / ഗ്രന്ഥി:</strong> ത്വക്ക് / കരൾ · <strong>ചെറിയ / വലിയ അസ്ഥി:</strong> സ്റ്റേപ്പിസ് / ഫീമർ.</li><li><strong>സാർവ്വത്രിക ദാതാവ് / സ്വീകർത്താവ്:</strong> O− / AB+ · <strong>സാധാരണ താപനില:</strong> 37°C (98.6°F).</li><li><strong>കൊതുകുകൾ:</strong> മലേറിയ = അനോഫിലിസ് · ഡെങ്കി/ചിക്കുൻഗുനിയ = ഈഡിസ് ഈജിപ്റ്റി.</li></ul></div>');
    },

    maths: function () {
      return sec(1, 'PSC LDC ഗണിത സൂത്രവാക്യങ്ങൾ (വേഗതയ്ക്കും കൃത്യതയ്ക്കും)', '', '<div class="sr-formula-banner">km/h → m/s: × 5/18 &nbsp;|&nbsp; m/s → km/h: × 18/5 &nbsp;|&nbsp; HCF × LCM = a × b</div>' +
        tbl(['ടോപ്പിക്ക്', 'ഷോർട്ട്കട്ട് സൂത്രവാക്യം'], [
          ['<strong>സാധാരണ / കൂട്ടുപലിശ</strong>', 'SI = PRT/100 · CI (2 yr) = P(1+R/100)² − P'],
          ['<strong>സമയവും ജോലിയും</strong>', 'ഒരുമിച്ച് = (x × y) ÷ (x + y) ദിവസം'],
          ['<strong>ശരാശരി &amp; തുകകൾ</strong>', '1..n തുക = n(n+1)/2 · ആദ്യ n ഒറ്റസംഖ്യ = n²'],
          ['<strong>ലാഭം / ഡിസ്കൗണ്ട്</strong>', 'ലാഭം% = (ലാഭം/വാങ്ങിയ വില)×100 · ഡിസ്കൗണ്ട് എപ്പോഴും MP-യിൽ'],
          ['<strong>വൃത്തം / ചതുരം</strong>', 'വൃത്തം: πr² (r=7 → 154) · സമചതുരം: a²']
        ]));
    },

    english: function () {
      return sec(1, 'General English — High-Yield Rules', '', '<div class="sr-steps">' +
        '<div><b>Articles</b> Vowel <em>sound</em> ⇒ <strong>an</strong> (an hour, an honest man, an MLA) | Consonant sound ⇒ <strong>a</strong> (a university, a one-rupee note).</div>' +
        '<div><b>Prepositions</b> <em>afraid of · good at · prefer to · insist on · since (exact year) · for (duration)</em>.</div>' +
        '<div><b>Subject–Verb</b> Either…or / Neither…nor ⇒ verb agrees with the <u>nearest</u> subject!</div>' +
        '<div><b>Question Tag</b> Positive sentence → negative tag (<em>is → isn’t</em>); negative → positive (<em>don’t → do</em>).</div>' +
      '</div>');
    },

    malayalam: function () {
      return sec(1, 'സാഹിത്യം, ജ്ഞാനപീഠം & രചയിതാക്കൾ', '', tbl(['സാഹിത്യകാരൻ', 'പ്രശസ്ത കൃതി / വിശേഷണം'], [
        ['<strong>എഴുത്തച്ഛൻ</strong>', 'മലയാള ഭാഷയുടെ പിതാവ് · അധ്യാത്മരാമായണം'],
        ['<strong>കുഞ്ചൻ നമ്പ്യാർ</strong>', 'തുള്ളൽ പ്രസ്ഥാന ഉപജ്ഞാതാവ്'],
        ['<strong>ജി. ശങ്കരക്കുറുപ്പ്</strong>', 'ഓടക്കുഴൽ — ആദ്യ ജ്ഞാനപീഠം (1965)'],
        ['<strong>ഒ. ചന്തുമേനോൻ</strong>', 'ഇന്ദുലേഖ (1889 — ആദ്യ ലക്ഷണയുക്ത നോവൽ)'],
        ['<strong>വൈക്കം മുഹമ്മദ് ബഷീർ</strong>', 'ബാല്യകാലസഖി, നീലവെളിച്ചം'],
        ['<strong>തകഴി / എം.ടി. / ഒ.വി. വിജയൻ</strong>', 'ചെമ്മീൻ / രണ്ടാമൂഴം / ഖസാക്കിന്റെ ഇതിഹാസം'],
        ['<strong>ഉറൂബ് / മാധവിക്കുട്ടി</strong>', 'പി.സി. കുട്ടിക്കൃഷ്ണൻ / കമലാ സുരയ്യ']
      ])) +
      sec(2, 'വ്യാകരണം & സന്ധികൾ (വേഗത്തിലുള്ള റിവിഷൻ)', '', '<div class="sr-callout is-gold"><strong>സവർണ്ണദീർഘസന്ധി:</strong> നീല + ആകാശം = നീലാകാശം | <strong>ദ്വിത്വസന്ധി:</strong> കണ്ണീർ + കണം = കണ്ണീർക്കണം | <strong>വിപരീതം:</strong> അതിഥി × ആതിഥേയൻ, സ്വാതന്ത്ര്യം × പാരതന്ത്ര്യം, ആനന്ദം × വിഷാദം.</div>');
    }
  };

  window.getPscDeepGuideHtml = function (subjectId, notesFallback) {
    if (G[subjectId]) {
      var body = G[subjectId]();
      if (notesFallback && notesFallback.length) {
        body += sec('★', 'അധിക ദ്രുത പോയിന്റുകൾ (Quick Facts Recap)', '', '<div class="sr-explain-box"><ul class="sr-ml-list">' +
          notesFallback.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></div>');
      }
      return body;
    }
    return '';
  };
})();
