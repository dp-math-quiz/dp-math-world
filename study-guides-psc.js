/* DP MATH WORLD — Kerala PSC LDC Subtopic-Wise Detailed Malayalam Study Guides (study-guides-psc.js)
 * Structured, high-yield, exam-focused Malayalam notes organized by subtopic for all 12 LDC subjects.
 * Includes crystal-clear, Malayalam-only inline SVG infographics and exam trap callouts for Light & Dark mode.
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
  function svgBox(h, title, ariaLabel, body) {
    return '<div class="sr-svg-box">' +
      '<svg viewBox="0 0 640 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ariaLabel + '" font-family="Noto Sans Malayalam, system-ui, sans-serif" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;">' +
      '<rect x="0" y="0" width="640" height="' + h + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<rect x="0" y="0" width="640" height="40" rx="14" fill="#0f172a"/>' +
      '<rect x="0" y="24" width="640" height="16" fill="#0f172a"/>' +
      '<text x="320" y="26" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="800">' + title + '</text>' +
      body +
      '</svg></div>';
  }
  function trapBox(text) {
    return '<div class="sr-callout is-red"><strong>⚠️ പരീക്ഷാ ട്രാപ്പ് / ഓർമ്മിക്കാനുള്ള ടിപ്പ്:</strong> ' + text + '</div>';
  }

  var G = {
    history: function () {
      var svg = svgBox(262, 'കേരള നവോത്ഥാന ചരിത്ര ടൈംലൈൻ (1741 – 1956)', 'കേരള നവോത്ഥാന ചരിത്ര പ്രധാന വർഷങ്ങളുടെ ടൈംലൈൻ',
        '<line x1="36" y1="132" x2="604" y2="132" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>' +
        /* Top nodes (4) */
        '<line x1="88" y1="100" x2="88" y2="132" stroke="#2563eb" stroke-width="2"/><circle cx="88" cy="132" r="6" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="20" y="52" width="136" height="48" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>' +
        '<text x="88" y="70" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">1741</text>' +
        '<text x="88" y="88" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">കുളച്ചൽ യുദ്ധം</text>' +

        '<line x1="238" y1="100" x2="238" y2="132" stroke="#0d9488" stroke-width="2"/><circle cx="238" cy="132" r="6" fill="#0d9488" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="170" y="52" width="136" height="48" rx="9" fill="#f0fdfa" stroke="#14b8a6" stroke-width="1.5"/>' +
        '<text x="238" y="70" text-anchor="middle" fill="#115e59" font-size="12" font-weight="800">1855</text>' +
        '<text x="238" y="88" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">അടിമത്ത നിരോധനം</text>' +

        '<line x1="392" y1="100" x2="392" y2="132" stroke="#d97706" stroke-width="2"/><circle cx="392" cy="132" r="6" fill="#d97706" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="322" y="52" width="140" height="48" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<text x="392" y="70" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">1903</text>' +
        '<text x="392" y="88" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">ഗുരുദേവ യോഗസ്ഥാപനം</text>' +

        '<line x1="548" y1="100" x2="548" y2="132" stroke="#7c3aed" stroke-width="2"/><circle cx="548" cy="132" r="6" fill="#7c3aed" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="476" y="52" width="144" height="48" rx="9" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>' +
        '<text x="548" y="70" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="800">1936</text>' +
        '<text x="548" y="88" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">ക്ഷേത്രപ്രവേശന വിളംബരം</text>' +

        /* Bottom nodes (4) */
        '<line x1="158" y1="132" x2="158" y2="164" stroke="#dc2626" stroke-width="2"/><circle cx="158" cy="132" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="86" y="164" width="144" height="48" rx="9" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>' +
        '<text x="158" y="182" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">1809</text>' +
        '<text x="158" y="200" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">കുണ്ടറ വിളംബരം</text>' +

        '<line x1="314" y1="132" x2="314" y2="164" stroke="#16a34a" stroke-width="2"/><circle cx="314" cy="132" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="240" y="164" width="142" height="48" rx="9" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>' +
        '<text x="311" y="182" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">1893</text>' +
        '<text x="311" y="200" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">വില്ലുവണ്ടി സമരം</text>' +

        '<line x1="464" y1="132" x2="464" y2="164" stroke="#ea580c" stroke-width="2"/><circle cx="464" cy="132" r="6" fill="#ea580c" stroke="#ffffff" stroke-width="2"/>' +
        '<rect x="392" y="164" width="142" height="48" rx="9" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>' +
        '<text x="463" y="182" text-anchor="middle" fill="#9a3412" font-size="12" font-weight="800">1924 – 25</text>' +
        '<text x="463" y="200" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">വൈക്കം സത്യാഗ്രഹം</text>' +

        '<circle cx="604" cy="132" r="7" fill="#0f172a" stroke="#fde68a" stroke-width="2"/>' +
        '<rect x="544" y="164" width="84" height="48" rx="9" fill="#0f172a"/>' +
        '<text x="586" y="182" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="800">1956</text>' +
        '<text x="586" y="199" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="700">ഐക്യകേരളം</text>' +

        /* Bottom mini summary bar */
        '<rect x="18" y="224" width="604" height="28" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>' +
        '<text x="320" y="242" text-anchor="middle" fill="#78350f" font-size="9.4" font-weight="800">പ്രധാന വർഷങ്ങൾ: 1857 വിപ്ലവം · 1905 വിഭജനം · 1919 ജാലിയൻവാലാബാഗ് · 1930 ദണ്ഡി · 1942 ക്വിറ്റ് ഇന്ത്യ</text>'
      );

      return sec(1, 'കേരള നവോത്ഥാനവും സമരങ്ങളും (പ്രധാന വർഷങ്ങൾ)', 'LDC പരീക്ഷയിൽ ഏറ്റവും കൂടുതൽ ആവർത്തിക്കുന്ന ടൈംലൈൻ:', svg + tbl(['വർഷം', 'ചരിത്ര സംഭവം', 'നേതാവ് / പ്രത്യേകത'], [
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
      '</div>' + trapBox('മലയാളി മെമ്മോറിയൽ (1891) ഉം ഈഴവ മെമ്മോറിയൽ (1896) ഉം തമ്മിൽ മാറിപ്പോകരുത്! അതുപോലെ വൈക്കം സത്യാഗ്രഹം (1924–25) ഉം ഗുരുവായൂർ സത്യാഗ്രഹം (1931) ഉം വർഷങ്ങൾ വേർതിരിച്ച് ഓർക്കുക.')) +
      sec(3, 'സ്വയം പരിശോധന', '', checks([
        ['‘പൂർണ്ണ സ്വരാജ്’ പ്രമേയം പാസ്സാക്കിയ INC സമ്മേളനം?', 'ലാഹോർ (1929)', 'അധ്യക്ഷൻ: ജവഹർലാൽ നെഹ്റു.'],
        ['ആര്യഭട്ടനും കാളിദാസനും ഏത് കാലഘട്ടത്തിൽ ജീവിച്ചു?', 'ഗുപ്ത കാലഘട്ടം', 'ഇന്ത്യയുടെ സുവർണ്ണ കാലഘട്ടം.']
      ]));
    },

    geography: function () {
      var svg = svgBox(272, 'കേരളത്തിലെ 44 നദികൾ — ഒഴുകുന്ന ദിശയും നീളവും', 'കേരളത്തിലെ പടിഞ്ഞാറോട്ടും കിഴക്കോട്ടും ഒഴുകുന്ന നദികളുടെ ബാർ ചാർട്ട്',
        /* Top direction summary pills */
        '<rect x="20" y="52" width="385" height="32" rx="9" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>' +
        '<text x="212" y="72" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">← 41 നദികൾ പടിഞ്ഞാറോട്ട് (അറബിക്കടലിലേക്ക്)</text>' +
        '<rect x="415" y="52" width="205" height="32" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<text x="517" y="72" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="800">3 നദികൾ കിഴക്കോട്ട് →</text>' +

        /* Horizontal bar chart (left panel) */
        '<rect x="20" y="94" width="385" height="164" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
        '<text x="34" y="114" fill="#0f172a" font-size="11" font-weight="800">നീളത്തിന്റെ അടിസ്ഥാനത്തിൽ പ്രധാന നദികൾ (കി.മീ.)</text>' +

        '<text x="34" y="138" fill="#0f172a" font-size="10.5" font-weight="700">പെരിയാർ</text>' +
        '<rect x="132" y="126" width="210" height="16" rx="5" fill="#2563eb"/>' +
        '<text x="348" y="138" fill="#1e3a8a" font-size="10.5" font-weight="800">244</text>' +

        '<text x="34" y="162" fill="#0f172a" font-size="10.5" font-weight="700">ഭാരതപ്പുഴ</text>' +
        '<rect x="132" y="150" width="180" height="16" rx="5" fill="#3b82f6"/>' +
        '<text x="318" y="162" fill="#1e3a8a" font-size="10.5" font-weight="800">209</text>' +

        '<text x="34" y="186" fill="#0f172a" font-size="10.5" font-weight="700">പമ്പ</text>' +
        '<rect x="132" y="174" width="151" height="16" rx="5" fill="#0d9488"/>' +
        '<text x="289" y="186" fill="#115e59" font-size="10.5" font-weight="800">176</text>' +

        '<text x="34" y="210" fill="#0f172a" font-size="10.5" font-weight="700">ചാലിയാർ</text>' +
        '<rect x="132" y="198" width="145" height="16" rx="5" fill="#14b8a6"/>' +
        '<text x="283" y="210" fill="#115e59" font-size="10.5" font-weight="800">169</text>' +

        '<text x="34" y="234" fill="#0f172a" font-size="10.5" font-weight="700">മഞ്ചേശ്വരം</text>' +
        '<rect x="132" y="222" width="16" height="16" rx="5" fill="#f97316"/>' +
        '<text x="156" y="234" fill="#9a3412" font-size="10" font-weight="800">16 (ഏറ്റവും ചെറുത്)</text>' +

        /* East-flowing box (right panel) */
        '<rect x="415" y="94" width="205" height="164" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<text x="517" y="116" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">കിഴക്കോട്ടൊഴുകുന്നവ (3)</text>' +
        '<text x="517" y="132" text-anchor="middle" fill="#78350f" font-size="9.5">(കോഡ്: “ക – ഭ – പാ”)</text>' +

        '<rect x="430" y="144" width="175" height="30" rx="7" fill="#ffffff" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="517" y="163" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">1. കബനി (വയനാട്)</text>' +

        '<rect x="430" y="180" width="175" height="30" rx="7" fill="#ffffff" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="517" y="199" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">2. ഭവാനി (പാലക്കാട്)</text>' +

        '<rect x="430" y="216" width="175" height="30" rx="7" fill="#ffffff" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<text x="517" y="235" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">3. പാമ്പാർ (ഇടുക്കി)</text>'
      );

      return sec(1, 'നദികൾ, തടാകങ്ങൾ & കായലുകൾ', 'സബ്‌ടോപ്പിക്ക് 1 — കേരളത്തിലും ഇന്ത്യയിലും:', svg + '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>കേരള നദികൾ</h5><p>ഏറ്റവും നീളം കൂടിയത്: <strong>പെരിയാർ (244 km)</strong><br>ഏറ്റവും ചെറുത്: <strong>മഞ്ചേശ്വരം പുഴ (16 km)</strong><br>കിഴക്കോട്ടൊഴുകുന്നവ (3): കബനി, ഭവാനി, പാമ്പാർ<br>വലിയ ശുദ്ധജല തടാകം: <strong>ശാസ്താംകോട്ട</strong><br>വലിയ കായൽ: <strong>വേമ്പനാട്</strong></p></div>' +
        '<div class="sr-mini-card is-amber"><h5>ഇന്ത്യ &amp; ലോകം</h5><p>ദക്ഷിണ ഗംഗ: <strong>ഗോദാവരി</strong><br>വലിയ ഉപ്പുവെള്ള തടാകം: <strong>ചിൽക്ക (ഒഡീഷ)</strong><br>വലിയ ഡെൽറ്റ: <strong>സുന്ദർബൻസ്</strong><br>നീളമുള്ള ലോകനദി: <strong>നൈൽ</strong><br>ആഴമുള്ള തടാകം: <strong>ബൈക്കൽ</strong></p></div>' +
      '</div>') +
      sec(2, 'മലകൾ, ചുരങ്ങൾ & മരുഭൂമികൾ', '', tbl(['വിഭാഗം', 'പ്രധാന വസ്തുതകൾ'], [
        ['<strong>കൊടുമുടികൾ</strong>', 'ലോകം: എവറസ്റ്റ് | ഇന്ത്യ: കാഞ്ചൻജംഗ | ദക്ഷിണേന്ത്യ: ആനമുടി | നീലഗിരി: ദൊഡ്ഡബെട്ട'],
        ['<strong>പർവ്വതനിരകൾ</strong>', 'പഴയത്: ആരവല്ലി | പശ്ചിമഘട്ടം = സഹ്യാദ്രി'],
        ['<strong>മരുഭൂമികൾ</strong>', 'ലോകം: സഹാറ | ഇന്ത്യ: താർ | ധവള മരുഭൂമി: റാൻ ഓഫ് കച്ച്'],
        ['<strong>ജില്ല &amp; ഉദ്യാനങ്ങൾ</strong>', 'വലിയ ദേശീയോദ്യാനം: ഇരവികുളം | കുന്തിപ്പുഴ: സൈലന്റ് വാലി | തേക്കടി: ഇടുക്കി | പറമ്പിക്കുളം: പാലക്കാട്']
      ]) + trapBox('ഭൂമിയോട് ഏറ്റവും അടുത്ത ഗ്രഹം <strong>ശുക്രൻ</strong> ആണ് (സൂര്യനോട് അടുത്തത് മാത്രമാണ് ബുധൻ). അതുപോലെ ഏറ്റവും വലിയ കായൽ <strong>വേമ്പനാടും</strong>, ഏറ്റവും വലിയ <strong>ശുദ്ധജല തടാകം ശാസ്താംകോട്ടയും</strong> ആണ്!')) +
      sec(3, 'സ്വയം പരിശോധന', '', checks([
        ['സൈലന്റ് വാലിയിലൂടെ ഒഴുകുന്ന നദി?', 'കുന്തിപ്പുഴ', 'പാലക്കാട് ജില്ലയിലെ ശുദ്ധജല നദി.'],
        ['ഭൂമിയോട് ഏറ്റവും അടുത്ത ഗ്രഹം?', 'ശുക്രൻ', 'സൂര്യനോട് ഏറ്റവും അടുത്തത് ബുധനാണ്!']
      ]));
    },

    economics: function () {
      var svg = svgBox(254, 'ഇന്ത്യൻ സമ്പദ്‌വ്യവസ്ഥ — GDP മേഖലകളും ബാങ്കിംഗ് പ്രവാഹവും', 'ജിഡിപി മേഖലകൾ, കേന്ദ്രബാങ്ക് പണനയ പ്രവാഹം, പ്രധാന സാമ്പത്തിക നാഴികക്കല്ലുകൾ',
        /* Top band: 3 GDP Sectors */
        '<text x="24" y="61" fill="#0f172a" font-size="11" font-weight="800">GDP-യുടെ മൂന്ന് പ്രധാന മേഖലകൾ:</text>' +
        '<rect x="20" y="69" width="186" height="52" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
        '<text x="113" y="90" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">പ്രാഥമിക മേഖല</text>' +
        '<text x="113" y="109" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="600">കൃഷി · വനസമ്പത്ത് · മത്സ്യം</text>' +

        '<polygon points="211,95 221,88 221,102" fill="#475569" transform="rotate(180 216 95)"/>' +
        '<rect x="227" y="69" width="186" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="320" y="90" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">ദ്വിതീയ മേഖല</text>' +
        '<text x="320" y="109" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="600">വ്യവസായം · നിർമ്മാണം</text>' +

        '<polygon points="418,95 428,88 428,102" fill="#475569" transform="rotate(180 423 95)"/>' +
        '<rect x="434" y="69" width="186" height="52" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
        '<text x="527" y="90" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">തൃതീയ മേഖല (സേവനം)</text>' +
        '<text x="527" y="109" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">★ ഏറ്റവും വലിയ GDP വിഹിതം</text>' +

        /* Middle row: Inflation control flow */
        '<text x="24" y="142" fill="#0f172a" font-size="11" font-weight="800">പണപ്പെരുപ്പ നിയന്ത്രണ പ്രവാഹം:</text>' +
        '<rect x="20" y="150" width="134" height="38" rx="9" fill="#0f172a"/>' +
        '<text x="87" y="173" text-anchor="middle" fill="#fde68a" font-size="10.8" font-weight="800">കേന്ദ്ര ബാങ്ക് (1935)</text>' +

        '<line x1="154" y1="169" x2="174" y2="169" stroke="#dc2626" stroke-width="2.5"/><polygon points="174,169 166,164 166,174" fill="#dc2626"/>' +
        '<rect x="176" y="150" width="134" height="38" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
        '<text x="243" y="173" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="800">റിപ്പോ നിരക്ക് കൂട്ടുന്നു</text>' +

        '<line x1="310" y1="169" x2="330" y2="169" stroke="#d97706" stroke-width="2.5"/><polygon points="330,169 322,164 322,174" fill="#d97706"/>' +
        '<rect x="332" y="150" width="134" height="38" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<text x="399" y="173" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="800">വായ്പാ ഒഴുക്ക് കുറയുന്നു</text>' +

        '<line x1="466" y1="169" x2="486" y2="169" stroke="#16a34a" stroke-width="2.5"/><polygon points="486,169 478,164 478,174" fill="#16a34a"/>' +
        '<rect x="488" y="150" width="132" height="38" rx="9" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>' +
        '<text x="554" y="173" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">വിലക്കയറ്റം കുറയുന്നു</text>' +

        /* Bottom milestones */
        '<rect x="20" y="202" width="142" height="40" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>' +
        '<text x="91" y="219" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">1949</text>' +
        '<text x="91" y="234" text-anchor="middle" fill="#0f172a" font-size="8.8" font-weight="700">ബാങ്ക് ദേശസാൽക്കരണം</text>' +

        '<rect x="174" y="202" width="142" height="40" rx="8" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.2"/>' +
        '<text x="245" y="219" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="800">1969 ജൂലൈ 19</text>' +
        '<text x="245" y="234" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">14 ബാങ്ക് ദേശസാൽക്കരണം</text>' +

        '<rect x="328" y="202" width="142" height="40" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.2"/>' +
        '<text x="399" y="219" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800">2015 ജനുവരി 1</text>' +
        '<text x="399" y="234" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">നീതി ആയോഗ് രൂപീകരണം</text>' +

        '<rect x="482" y="202" width="138" height="40" rx="8" fill="#fff7ed" stroke="#fdba74" stroke-width="1.2"/>' +
        '<text x="551" y="219" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="800">2017 ജൂലൈ 1</text>' +
        '<text x="551" y="234" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">ചരക്ക് സേവന നികുതി (101)</text>'
      );

      return sec(1, 'ബാങ്കിംഗ്, നികുതി & ആസൂത്രണം', '', svg + tbl(['സ്ഥാപനം / ആശയം', 'പ്രധാന പോയിന്റ്'], [
        ['<strong>RBI</strong>', 'സ്ഥാപിതം 1935 | ദേശസാൽക്കരണം 1949 | പണപ്പെരുപ്പം കൂടുമ്പോൾ റിപ്പോ നിരക്ക് കൂട്ടും'],
        ['<strong>14 ബാങ്ക് ദേശസാൽക്കരണം</strong>', '1969 ജൂലൈ 19 (ഇന്ദിരാ ഗാന്ധി)'],
        ['<strong>GST</strong>', '2017 ജൂലൈ 1 (101-ാം ഭേദഗതി)'],
        ['<strong>SEBI / IRDAI / NABARD</strong>', 'ഓഹരി വിപണി / ഇൻഷുറൻസ് / കാർഷിക വായ്പ (1982)'],
        ['<strong>നീതി ആയോഗ്</strong>', '2015 ജനുവരി 1 | അധ്യക്ഷൻ: പ്രധാനമന്ത്രി'],
        ['<strong>വിപ്ലവങ്ങൾ</strong>', 'ഹരിത (കൃഷി — സ്വാമിനാഥൻ) · ധവള (പാൽ — കുര്യൻ) · നീല (മത്സ്യം)']
      ])) +
      sec(2, 'പ്രധാന ഓർമ്മക്കുറിപ്പുകൾ', '', '<div class="sr-callout is-gold"><strong>₹1 നോട്ട്:</strong> കേന്ദ്ര ധനകാര്യ സെക്രട്ടറി ഒപ്പിടുന്നു; മറ്റ് എല്ലാ നോട്ടുകളും RBI ഗവർണ്ണർ ഒപ്പിടുന്നു. സാമ്പത്തിക വർഷം: <strong>ഏപ്രിൽ 1 – മാർച്ച് 31</strong>.</div>' +
        trapBox('ഇന്ത്യയിൽ ഏറ്റവും കൂടുതൽ <strong>തൊഴിൽ</strong> നൽകുന്നത് കൃഷി (പ്രാഥമിക മേഖല) ആണെങ്കിലും, <strong>GDP-യിൽ ഏറ്റവും വലിയ വിഹിതം</strong> നൽകുന്നത് <strong>സേവന (തൃതീയ) മേഖലയാണ്</strong>!'));
    },

    constitution: function () {
      var svg = svgBox(262, 'ഇന്ത്യൻ ഭരണഘടന — പ്രധാന ഭാഗങ്ങളും അനുച്ഛേദ മാപ്പും', 'ഇന്ത്യൻ ഭരണഘടനയുടെ പ്രധാന ഭാഗങ്ങളും പ്രായപരിധികളും',
        /* 6 Part cards (3x2 grid) */
        '<rect x="20" y="54" width="192" height="58" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>' +
        '<text x="116" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">ഭാഗം 1 (അനു. 1 – 4)</text>' +
        '<text x="116" y="96" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">രാജ്യവും സംസ്ഥാനങ്ങളും</text>' +

        '<rect x="224" y="54" width="192" height="58" rx="10" fill="#f0fdfa" stroke="#14b8a6" stroke-width="1.5"/>' +
        '<text x="320" y="75" text-anchor="middle" fill="#115e59" font-size="11.5" font-weight="800">ഭാഗം 2 (അനു. 5 – 11)</text>' +
        '<text x="320" y="96" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">പൗരത്വ നിയമങ്ങൾ</text>' +

        '<rect x="428" y="54" width="192" height="58" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>' +
        '<text x="524" y="75" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">ഭാഗം 3 (അനു. 12 – 35)</text>' +
        '<text x="524" y="96" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">മൗലികാവകാശങ്ങൾ (17, 21A, 32)</text>' +

        '<rect x="20" y="122" width="192" height="58" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>' +
        '<text x="116" y="143" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">ഭാഗം 4 (അനു. 36 – 51)</text>' +
        '<text x="116" y="164" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">നിർദ്ദേശക തത്ത്വങ്ങൾ</text>' +

        '<rect x="224" y="122" width="192" height="58" rx="10" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>' +
        '<text x="320" y="143" text-anchor="middle" fill="#5b21b6" font-size="11.5" font-weight="800">ഭാഗം 4A (അനു. 51A)</text>' +
        '<text x="320" y="164" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">മൗലിക കർത്തവ്യങ്ങൾ (11)</text>' +

        '<rect x="428" y="122" width="192" height="58" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="524" y="143" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">അടിയന്തരാവസ്ഥ</text>' +
        '<text x="524" y="164" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">അനു. 352 · 356 · 360</text>' +

        /* Bottom Age ladder */
        '<rect x="20" y="192" width="600" height="58" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
        '<text x="320" y="210" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">കുറഞ്ഞ പ്രായപരിധി ഗോവണി (വോട്ട് → രാഷ്ട്രപതി)</text>' +

        '<rect x="34" y="218" width="96" height="24" rx="6" fill="#dbeafe"/><text x="82" y="234" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">18 · വോട്ട്</text>' +
        '<rect x="148" y="218" width="106" height="24" rx="6" fill="#dcfce7"/><text x="201" y="234" text-anchor="middle" fill="#166534" font-size="10.2" font-weight="800">21 · പഞ്ചായത്ത്</text>' +
        '<rect x="272" y="218" width="112" height="24" rx="6" fill="#fef3c7"/><text x="328" y="234" text-anchor="middle" fill="#92400e" font-size="10" font-weight="800">25 · ലോക്‌സഭ</text>' +
        '<rect x="402" y="218" width="100" height="24" rx="6" fill="#ede9fe"/><text x="452" y="234" text-anchor="middle" fill="#5b21b6" font-size="10.2" font-weight="800">30 · രാജ്യസഭ</text>' +
        '<rect x="518" y="218" width="90" height="24" rx="6" fill="#fee2e2"/><text x="563" y="234" text-anchor="middle" fill="#991b1b" font-size="9.8" font-weight="800">35 · രാഷ്ട്രപതി</text>'
      );

      return sec(1, 'പ്രധാന അനുച്ഛേദങ്ങൾ (Articles) പട്ടിക', '', svg + tbl(['അനുച്ഛേദം', 'ഉള്ളടക്കം'], [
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
      '</div>' + trapBox('അടിയന്തരാവസ്ഥാ അനുച്ഛേദങ്ങൾ <strong>+4 വീതം</strong> ഓർക്കുക: <strong>352</strong> (ദേശീയം) → <strong>356</strong> (സംസ്ഥാനം) → <strong>360</strong> (സാമ്പത്തികം)! അതുപോലെ മൗലിക കർത്തവ്യങ്ങൾ ആദ്യം 10 എണ്ണമായിരുന്നു; 86-ാം ഭേദഗതിയോടെയാണ് <strong>11</strong> ആയത്.'));
    },

    'kerala-admin': function () {
      var svg = svgBox(250, 'കേരള ഭരണം — ഒറ്റനോട്ടത്തിൽ പ്രധാന കണക്കുകളും പ്രതീകങ്ങളും', 'കേരളത്തിലെ ജില്ലകൾ, സീറ്റുകൾ, ഔദ്യോഗിക പ്രതീകങ്ങൾ',
        /* Top 4 bold stat cards */
        '<rect x="20" y="54" width="142" height="62" rx="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
        '<text x="91" y="84" text-anchor="middle" fill="#1e3a8a" font-size="24" font-weight="900">14</text>' +
        '<text x="91" y="106" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">ജില്ലകൾ</text>' +

        '<rect x="173" y="54" width="142" height="62" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
        '<text x="244" y="84" text-anchor="middle" fill="#166534" font-size="24" font-weight="900">140</text>' +
        '<text x="244" y="106" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">നിയമസഭാ സീറ്റ്</text>' +

        '<rect x="326" y="54" width="142" height="62" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="397" y="84" text-anchor="middle" fill="#92400e" font-size="24" font-weight="900">20</text>' +
        '<text x="397" y="106" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">ലോക്‌സഭാ സീറ്റ്</text>' +

        '<rect x="479" y="54" width="141" height="62" rx="11" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>' +
        '<text x="549" y="84" text-anchor="middle" fill="#5b21b6" font-size="24" font-weight="900">9</text>' +
        '<text x="549" y="106" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">രാജ്യസഭാ സീറ്റ്</text>' +

        /* Middle institutions strip */
        '<rect x="20" y="128" width="295" height="36" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>' +
        '<text x="167" y="150" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">വലിപ്പം: പാലക്കാട് (വലുത്) · ആലപ്പുഴ (ചെറുത്)</text>' +

        '<rect x="326" y="128" width="294" height="36" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>' +
        '<text x="473" y="150" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">ഹൈക്കോടതി: എറണാകുളം · ആസ്ഥാനം: പട്ടം</text>' +

        /* Bottom official symbols grid */
        '<rect x="20" y="176" width="600" height="62" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>' +
        '<text x="320" y="196" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">കേരളത്തിന്റെ ഔദ്യോഗിക പ്രതീകങ്ങൾ</text>' +
        '<text x="320" y="214" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">മൃഗം: ആന  ·  പക്ഷി: മലമുഴക്കി വേഴാമ്പൽ  ·  വൃക്ഷം: തെങ്ങ്  ·  പുഷ്പം: കണിക്കൊന്ന</text>' +
        '<text x="320" y="230" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">മത്സ്യം: കരിമീൻ  ·  ഫലം: ചക്ക  ·  ശലഭം: ബുദ്ധമയൂരി</text>'
      );

      return sec(1, 'കേരള ഭരണം, സംഖ്യകൾ & ഔദ്യോഗിക പ്രതീകങ്ങൾ', '', svg + '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>പ്രധാന കണക്കുകൾ</h5><p>ജില്ലകൾ: <strong>14</strong> (വലുത്: പാലക്കാട്, ചെറുത്: ആലപ്പുഴ)<br>നിയമസഭാ സീറ്റുകൾ: <strong>140</strong><br>ലോക്‌സഭ / രാജ്യസഭ: <strong>20 / 9</strong><br>ഹൈക്കോടതി: എറണാകുളം | PSC: പട്ടം</p></div>' +
        '<div class="sr-mini-card is-amber"><h5>ഔദ്യോഗിക പ്രതീകങ്ങൾ</h5><p>മൃഗം: ആന · പക്ഷി: മലമുഴക്കി വേഴാമ്പൽ<br>വൃക്ഷം: തെങ്ങ് · പുഷ്പം: കണിക്കൊന്ന<br>മത്സ്യം: കരിമീൻ · ഫലം: ചക്ക<br>ശലഭം: ബുദ്ധമയൂരി</p></div>' +
      '</div>') +
      sec(2, 'ആദ്യത്തേവർ & കലാരൂപങ്ങൾ', '', tbl(['വിഭാഗം', 'പ്രധാന വസ്തുത'], [
        ['<strong>ആദ്യത്തേവർ</strong>', 'CM: ഇ.എം.എസ് · സ്പീക്കർ: ആർ. ശങ്കരനാരായണൻ തമ്പി · വനിതാ മന്ത്രി: കെ.ആർ. ഗൗരിയമ്മ · വനിതാ ഗവർണ്ണർ: ജ്യോതി വെങ്കിടാചലം · വനിതാ ജഡ്ജി: അന്ന ചാണ്ടി'],
        ['<strong>ക്ലാസിക്കൽ കല</strong>', 'കഥകളി (കൊട്ടാരക്കര) · തുള്ളൽ (കുഞ്ചൻ നമ്പ്യാർ) · കൃഷ്ണനാട്ടം (ഗുരുവായൂർ) · തെയ്യം (വടക്കൻ മലബാർ) · കലാമണ്ഡലം (വള്ളത്തോൾ, 1930)']
      ]) + trapBox('<strong>വിസ്തീർണ്ണം</strong> ഏറ്റവും കുറഞ്ഞ ജില്ല <strong>ആലപ്പുഴ</strong> ആണ്; എന്നാൽ <strong>ജനസംഖ്യ</strong> ഏറ്റവും കുറഞ്ഞ ജില്ല <strong>വയനാട്</strong> ആണ്! വിസ്തീർണ്ണത്തിൽ ഒന്നാമത് പാലക്കാടും രണ്ടാമത് ഇടുക്കിയും ആണ്.'));
    },

    computer: function () {
      var svg = svgBox(254, 'കമ്പ്യൂട്ടർ മെമ്മറി യൂണിറ്റ് ഗോവണിയും വിഭാഗങ്ങളും', 'മെമ്മറി യൂണിറ്റുകളുടെ ആരോഹണ ഗോവണിയും മെമ്മറി താരതമ്യവും',
        /* Ascending Unit Staircase (Left) */
        '<rect x="20" y="52" width="382" height="148" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>' +
        '<text x="34" y="72" fill="#0f172a" font-size="11" font-weight="800">മെമ്മറി യൂണിറ്റ് ആരോഹണ ഗോവണി (ചെറുത് → വലുത്)</text>' +

        '<rect x="30" y="168" width="54" height="22" rx="5" fill="#e2e8f0"/><text x="57" y="183" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">1 ബിറ്റ്</text>' +
        '<rect x="88" y="150" width="60" height="40" rx="5" fill="#dbeafe" stroke="#60a5fa" stroke-width="1"/><text x="118" y="170" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800">നിബിൾ</text><text x="118" y="183" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">4 ബിറ്റ്</text>' +
        '<rect x="152" y="132" width="60" height="58" rx="5" fill="#bfdbfe" stroke="#3b82f6" stroke-width="1"/><text x="182" y="158" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800">ബൈറ്റ്</text><text x="182" y="172" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">8 ബിറ്റ്</text>' +
        '<rect x="216" y="114" width="60" height="76" rx="5" fill="#bbf7d0" stroke="#22c55e" stroke-width="1"/><text x="246" y="148" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="800">കിലോ</text><text x="246" y="162" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">1024 B</text>' +
        '<rect x="280" y="96" width="56" height="94" rx="5" fill="#fde68a" stroke="#f59e0b" stroke-width="1"/><text x="308" y="138" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="800">മെഗാ</text><text x="308" y="152" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">1024 K</text>' +
        '<rect x="340" y="78" width="52" height="112" rx="5" fill="#fecaca" stroke="#ef4444" stroke-width="1"/><text x="366" y="128" text-anchor="middle" fill="#7f1d1d" font-size="9.5" font-weight="800">ഗിഗാ</text><text x="366" y="142" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">1024 M</text>' +

        /* Right comparison: Volatile vs Non-Volatile */
        '<rect x="414" y="52" width="206" height="69" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="517" y="74" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">താൽക്കാലിക മെമ്മറി</text>' +
        '<text x="517" y="92" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">വൈദ്യുതി പോയാൽ നഷ്ടപ്പെടും</text>' +
        '<text x="517" y="109" text-anchor="middle" fill="#78350f" font-size="9.5" font-weight="700">വേഗതയേറിയ മുഖ്യ മെമ്മറി</text>' +

        '<rect x="414" y="131" width="206" height="69" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
        '<text x="517" y="153" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">സ്ഥിര മെമ്മറി</text>' +
        '<text x="517" y="171" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">വൈദ്യുതി പോയാലും നിലനിൽക്കും</text>' +
        '<text x="517" y="188" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="700">വായിക്കാൻ മാത്രം കഴിയുന്നത്</text>' +

        /* Bottom shortcut strip */
        '<rect x="20" y="212" width="600" height="30" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>' +
        '<text x="320" y="231" text-anchor="middle" fill="#166534" font-size="9.6" font-weight="800">കീബോർഡ് കുറുക്കുവഴികൾ: A (എല്ലാം) · C (പകർത്തുക) · X (മുറിക്കുക) · V (ഒട്ടിക്കുക) · Z (പഴയപടി)</text>'
      );

      return sec(1, 'മെമ്മറി യൂണിറ്റുകളും Shortcuts-ഉം', '', svg + tbl(['വിഭാഗം', 'പ്രധാന പോയിന്റുകൾ'], [
        ['<strong>മെമ്മറി കണക്ക്</strong>', '1 Nibble = 4 bits · 1 Byte = 8 bits · 1 KB = 1024 B · 1 MB = 1024 KB · 1 GB = 1024 MB'],
        ['<strong>RAM vs ROM</strong>', 'RAM = Volatile (താത്കാലികം) · ROM = Non-volatile (സ്ഥിരം)'],
        ['<strong>Shortcuts</strong>', 'Ctrl+A (Select All) · C (Copy) · X (Cut) · V (Paste) · Z (Undo) · Y (Redo) · S (Save)'],
        ['<strong>പ്രോട്ടോക്കോളുകൾ</strong>', 'HTTPS (സുരക്ഷിത വെബ്) · SMTP (ഇമെയിൽ അയയ്ക്കൽ) · LAN (Local Area Network) · WWW (ടിം ബർണേഴ്സ് ലീ)']
      ]) + trapBox('1 കിലോബൈറ്റ് എന്നാൽ 1000 ബൈറ്റ് അല്ല — <strong>1024 ബൈറ്റ് (2¹⁰)</strong> ആണ്! അതുപോലെ ഇമെയിൽ <strong>അയയ്ക്കാൻ</strong> ഉപയോഗിക്കുന്ന ചട്ടം <strong>SMTP</strong> ആണ്, സ്വീകരിക്കാൻ POP3 / IMAP ആണ്.'));
    },

    physics: function () {
      var svg = svgBox(256, 'SI യൂണിറ്റുകളും പ്രകാശ പ്രതിഭാസങ്ങളും', 'ഭൗതികശാസ്ത്രത്തിലെ SI യൂണിറ്റുകൾ, പ്രകാശ പ്രതിഭാസങ്ങൾ, ലെൻസ്-ദർപ്പണ നിയമങ്ങൾ',
        /* Left: 6 SI Unit Tiles (2x3) */
        '<rect x="20" y="52" width="320" height="148" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>' +
        '<text x="180" y="72" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">പ്രധാന SI യൂണിറ്റുകൾ</text>' +

        '<rect x="32" y="82" width="92" height="50" rx="8" fill="#dbeafe"/><text x="78" y="102" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">ബലം</text><text x="78" y="121" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">ന്യൂട്ടൺ</text>' +
        '<rect x="134" y="82" width="92" height="50" rx="8" fill="#dcfce7"/><text x="180" y="102" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">പ്രവൃത്തി</text><text x="180" y="121" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">ജൂൾ</text>' +
        '<rect x="236" y="82" width="92" height="50" rx="8" fill="#fef3c7"/><text x="282" y="102" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">പവർ</text><text x="282" y="121" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">വാട്ട്</text>' +

        '<rect x="32" y="140" width="92" height="50" rx="8" fill="#f5f3ff"/><text x="78" y="160" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="800">മർദ്ദം</text><text x="78" y="179" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">പാസ്കൽ</text>' +
        '<rect x="134" y="140" width="92" height="50" rx="8" fill="#ffe4e6"/><text x="180" y="160" text-anchor="middle" fill="#9f1239" font-size="10.2" font-weight="800">വൈദ്യുതി</text><text x="180" y="179" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">ആമ്പിയർ</text>' +
        '<rect x="236" y="140" width="92" height="50" rx="8" fill="#ccfbf1"/><text x="282" y="160" text-anchor="middle" fill="#115e59" font-size="10.5" font-weight="800">പ്രതിരോധം</text><text x="282" y="179" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">ഓം (Ω)</text>' +

        /* Right: Light phenomena box */
        '<rect x="352" y="52" width="268" height="148" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>' +
        '<text x="486" y="72" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">പ്രകാശ പ്രതിഭാസങ്ങൾ</text>' +

        '<rect x="366" y="82" width="240" height="24" rx="6" fill="#ffffff" stroke="#fde68a"/><text x="486" y="98" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">ആകാശം നീല നിറം → വിസരണം</text>' +
        '<rect x="366" y="111" width="240" height="24" rx="6" fill="#ffffff" stroke="#fde68a"/><text x="486" y="127" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">നക്ഷത്രമിന്നൽ → അന്തരീക്ഷ അപവർത്തനം</text>' +
        '<rect x="366" y="140" width="240" height="24" rx="6" fill="#ffffff" stroke="#fde68a"/><text x="486" y="156" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">മഴവില്ല് (7 നിറം) → പ്രകീർണ്ണനം</text>' +
        '<rect x="366" y="169" width="240" height="24" rx="6" fill="#ffffff" stroke="#fde68a"/><text x="486" y="185" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">സോപ്പ് കുമിള നിറം → വ്യതികരണം</text>' +

        /* Bottom lens/mirror strip */
        '<rect x="20" y="210" width="600" height="32" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>' +
        '<text x="320" y="230" text-anchor="middle" fill="#1e3a8a" font-size="9.4" font-weight="800">ഹ്രസ്വദൃഷ്ടി → കോൺകേവ് ലെൻസ്  |  ദീർഘദൃഷ്ടി → കോൺവെക്സ് ലെൻസ്  |  പിൻകാഴ്ച → കോൺവെക്സ് ദർപ്പണം</text>'
      );

      return sec(1, 'SI യൂണിറ്റുകളും അളവ് ഉപകരണങ്ങളും', '', svg + tbl(['അളവ്', 'SI യൂണിറ്റ്', 'ഉപകരണം / കുറിപ്പ്'], [
        ['ബലം (Force)', 'ന്യൂട്ടൺ (N)', 'F = m × a'],
        ['പ്രവൃത്തി / ഊർജ്ജം', 'ജൂൾ (J)', '1 HP = 746 W'],
        ['പവർ (Power)', 'വാട്ട് (W)', 'J/s'],
        ['മർദ്ദം (Pressure)', 'പാസ്കൽ (Pa)', 'ബാരോമീറ്റർ (അന്തരീക്ഷ മർദ്ദം)'],
        ['വൈദ്യുത പ്രവാഹം', 'ആമ്പിയർ (A)', 'അമ്മീറ്റർ (ശ്രേണിയിൽ)'],
        ['പ്രതിരോധം', 'ഓം (Ω)', 'V = I × R'],
        ['ശബ്ദം / ആവൃത്തി', 'ഡെസിബെൽ / ഹെർട്സ്', 'മനുഷ്യ ശ്രവണപരിധി: 20–20,000 Hz'],
        ['ലെൻസ് പവർ', 'ഡയോപ്റ്റർ (D)', 'മയോപ്പിയ → കോൺകേവ്']
      ])) +
      sec(2, 'പ്രകാശ പ്രതിഭാസങ്ങൾ', '', '<div class="sr-callout is-gold">ആകാശം നീല = <strong>വിസരണം</strong> | നക്ഷത്ര മിന്നൽ = <strong>അന്തരീക്ഷ അപവർത്തനം</strong> | പ്രകാശ വേഗത = <strong>3 × 10⁸ m/s</strong> | റിയർ വ്യൂ മിറർ = <strong>കോൺവെക്സ്</strong>.</div>' +
        trapBox('<strong>അമ്മീറ്റർ</strong> എപ്പോഴും <strong>ശ്രേണിയിലും</strong>, <strong>വോൾട്ട്മീറ്റർ</strong> <strong>സമാന്തരമായും</strong> ആണ് ഘടിപ്പിക്കുന്നത്! അതുപോലെ മനുഷ്യന്റെ ശ്രവണപരിധി <strong>20 ഹെർട്സ് – 20,000 ഹെർട്സ്</strong> ആണ്.'));
    },

    chemistry: function () {
      var svg = svgBox(262, 'pH സ്കെയിൽ (0 – 14) & ആവർത്തനപ്പട്ടിക പ്രധാന ഗ്രൂപ്പുകൾ', '0 മുതൽ 14 വരെയുള്ള pH സ്കെയിലും ആവർത്തനപ്പട്ടികയിലെ പ്രധാന ഗ്രൂപ്പുകളും',
        /* pH Scale Header labels */
        '<text x="155" y="64" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">← അമ്ലഗുണം (നീല → ചുവപ്പ്)</text>' +
        '<text x="320" y="64" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">നിർവീര്യം</text>' +
        '<text x="485" y="64" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">ക്ഷാരഗുണം (ചുവപ്പ് → നീല) →</text>' +

        /* 15 color segments for pH 0..14 (width 40 each, start x=20) */
        '<rect x="20" y="72" width="40" height="34" rx="4" fill="#dc2626"/><text x="40" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">0</text>' +
        '<rect x="60" y="72" width="40" height="34" fill="#ea580c"/><text x="80" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">1</text>' +
        '<rect x="100" y="72" width="40" height="34" fill="#f97316"/><text x="120" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">2</text>' +
        '<rect x="140" y="72" width="40" height="34" fill="#f59e0b"/><text x="160" y="94" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">3</text>' +
        '<rect x="180" y="72" width="40" height="34" fill="#fbbf24"/><text x="200" y="94" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">4</text>' +
        '<rect x="220" y="72" width="40" height="34" fill="#facc15"/><text x="240" y="94" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">5</text>' +
        '<rect x="260" y="72" width="40" height="34" fill="#a3e635"/><text x="280" y="94" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">6</text>' +
        '<rect x="300" y="72" width="40" height="34" fill="#16a34a" stroke="#0f172a" stroke-width="2"/><text x="320" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">7</text>' +
        '<rect x="340" y="72" width="40" height="34" fill="#2dd4bf"/><text x="360" y="94" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">8</text>' +
        '<rect x="380" y="72" width="40" height="34" fill="#38bdf8"/><text x="400" y="94" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">9</text>' +
        '<rect x="420" y="72" width="40" height="34" fill="#3b82f6"/><text x="440" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">10</text>' +
        '<rect x="460" y="72" width="40" height="34" fill="#2563eb"/><text x="480" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">11</text>' +
        '<rect x="500" y="72" width="40" height="34" fill="#4f46e5"/><text x="520" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">12</text>' +
        '<rect x="540" y="72" width="40" height="34" fill="#7c3aed"/><text x="560" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">13</text>' +
        '<rect x="580" y="72" width="40" height="34" rx="4" fill="#581c87"/><text x="600" y="94" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">14</text>' +

        /* Substance markers under pH bar */
        '<line x1="120" y1="106" x2="120" y2="119" stroke="#ea580c" stroke-width="2"/>' +
        '<rect x="64" y="119" width="112" height="24" rx="6" fill="#ffedd5"/><text x="120" y="135" text-anchor="middle" fill="#9a3412" font-size="9.8" font-weight="800">നാരങ്ങാനീര് (≈2)</text>' +

        '<line x1="220" y1="106" x2="220" y2="119" stroke="#ca8a04" stroke-width="2"/>' +
        '<rect x="182" y="119" width="84" height="24" rx="6" fill="#fef9c3"/><text x="224" y="135" text-anchor="middle" fill="#854d0e" font-size="9.8" font-weight="800">തൈര് (≈4.5)</text>' +

        '<line x1="320" y1="106" x2="320" y2="119" stroke="#16a34a" stroke-width="2"/>' +
        '<rect x="274" y="119" width="92" height="24" rx="6" fill="#dcfce7"/><text x="320" y="135" text-anchor="middle" fill="#166534" font-size="9.8" font-weight="800">ശുദ്ധജലം (7)</text>' +

        '<line x1="336" y1="106" x2="395" y2="119" stroke="#0284c7" stroke-width="2"/>' +
        '<rect x="374" y="119" width="84" height="24" rx="6" fill="#e0f2fe"/><text x="416" y="135" text-anchor="middle" fill="#075985" font-size="9.8" font-weight="800">രക്തം (7.4)</text>' +

        '<line x1="480" y1="106" x2="525" y2="119" stroke="#4f46e5" stroke-width="2"/>' +
        '<rect x="466" y="119" width="146" height="24" rx="6" fill="#ede9fe"/><text x="539" y="135" text-anchor="middle" fill="#5b21b6" font-size="9" font-weight="800">ബേക്കിംഗ് സോഡ (≈8.3)</text>' +

        /* Periodic table key groups */
        '<text x="320" y="168" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">ആവർത്തനപ്പട്ടികയിലെ പ്രധാന 4 ഗ്രൂപ്പുകൾ (ഹെൻറി മോസ്‌ലി)</text>' +

        '<rect x="20" y="178" width="142" height="68" rx="9" fill="#fee2e2" stroke="#ef4444" stroke-width="1.4"/>' +
        '<text x="91" y="198" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">ഗ്രൂപ്പ് 1</text>' +
        '<text x="91" y="216" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">ക്ഷാരലോഹങ്ങൾ</text>' +
        '<text x="91" y="233" text-anchor="middle" fill="#7f1d1d" font-size="9.2">സോഡിയം, പൊട്ടാസ്യം</text>' +

        '<rect x="173" y="178" width="142" height="68" rx="9" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>' +
        '<text x="244" y="198" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">ഗ്രൂപ്പ് 2</text>' +
        '<text x="244" y="216" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">ആൽക്കലൈൻ എർത്ത്</text>' +
        '<text x="244" y="233" text-anchor="middle" fill="#78350f" font-size="9.2">കാൽസ്യം, മഗ്നീഷ്യം</text>' +

        '<rect x="326" y="178" width="142" height="68" rx="9" fill="#dcfce7" stroke="#22c55e" stroke-width="1.4"/>' +
        '<text x="397" y="198" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">ഗ്രൂപ്പ് 17</text>' +
        '<text x="397" y="216" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">ഹാലജനുകൾ</text>' +
        '<text x="397" y="233" text-anchor="middle" fill="#14532d" font-size="9.2">ക്ലോറിൻ, ബ്രോമിൻ</text>' +

        '<rect x="479" y="178" width="141" height="68" rx="9" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.4"/>' +
        '<text x="549" y="198" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="800">ഗ്രൂപ്പ് 18</text>' +
        '<text x="549" y="216" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">ഉൽകൃഷ്ട വാതകങ്ങൾ</text>' +
        '<text x="549" y="233" text-anchor="middle" fill="#4c1d95" font-size="9.2">ഹീലിയം, നിയോൺ</text>'
      );

      return sec(1, 'മൂലകങ്ങളും ആവർത്തനപ്പട്ടികയും', '', svg + '<div class="sr-two-col">' +
        '<div class="sr-mini-card is-blue"><h5>പ്രധാന മൂലക വസ്തുതകൾ</h5><p>ഭാരം കുറഞ്ഞ മൂലകം: <strong>ഹൈഡ്രജൻ</strong><br>ദ്രാവക ലോഹം: <strong>മെർക്കുറി</strong> | ദ്രാവക അലോഹം: <strong>ബ്രോമിൻ</strong><br>വൈദ്യുതി കടത്തുന്ന അലോഹം: <strong>ഗ്രാഫൈറ്റ്</strong><br>മണ്ണെണ്ണയിൽ സൂക്ഷിക്കുന്നത്: <strong>സോഡിയം / പൊട്ടാസ്യം</strong></p></div>' +
        '<div class="sr-mini-card is-amber"><h5>ആവർത്തനപ്പട്ടിക &amp; ഓസോൺ</h5><p>ആധുനിക പട്ടിക: <strong>ഹെൻറി മോസ്‌ലി</strong><br>അന്തരീക്ഷം: N₂ (78%), O₂ (21%)<br>ഓസോൺ: <strong>O₃</strong> · ഡ്രൈ ഐസ്: <strong>ഖര CO₂</strong><br>തുരുമ്പ് തടയാൻ സിങ്ക് പൂശുന്നത്: <strong>ഗാൽവനൈസേഷൻ</strong></p></div>' +
      '</div>') +
      sec(2, 'അമ്ലങ്ങളും രാസസൂത്രങ്ങളും', '', tbl(['പദാർത്ഥം / ഉറവിടം', 'അമ്ലം / രാസസൂത്രം'], [
        ['നാരങ്ങ / ഓറഞ്ച്', 'സിട്രിക് അമ്ലം'],
        ['വിനാഗിരി / തൈര്', 'അസറ്റിക് / ലാക്റ്റിക് അമ്ലം'],
        ['ഉറുമ്പ് / തക്കാളി', 'ഫോർമിക് / ഓക്സാലിക് അമ്ലം'],
        ['ബേക്കിംഗ് സോഡ / അലക്കുകാരം', 'NaHCO₃ / Na₂CO₃ · 10H₂O'],
        ['കറിയുപ്പ് / അക്വാ റീജിയ', 'NaCl / HCl : HNO₃ (3 : 1)']
      ]) + trapBox('<strong>ദ്രാവക ലോഹം = മെർക്കുറി</strong>, എന്നാൽ <strong>ദ്രാവക അലോഹം = ബ്രോമിൻ</strong>! അതുപോലെ മനുഷ്യരക്തത്തിന്റെ pH മൂല്യം കൃത്യം <strong>7.4</strong> (നേരിയ ക്ഷാരഗുണം) ആണ്, 7 അല്ല.'));
    },

    biology: function () {
      var svg = svgBox(256, 'വൈറ്റമിനുകളും മനുഷ്യശരീര പ്രധാന വിവരങ്ങളും', 'വൈറ്റമിൻ ലയന സ്വഭാവം, കുറവുമൂലമുള്ള രോഗങ്ങൾ, മനുഷ്യശരീര പ്രധാന വസ്തുതകൾ',
        /* Solubility top split */
        '<rect x="20" y="52" width="295" height="34" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="167" y="73" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">കൊഴുപ്പിൽ ലയിക്കുന്നവ: എ · ഡി · ഇ · കെ</text>' +
        '<rect x="325" y="52" width="295" height="34" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
        '<text x="472" y="73" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">വെള്ളത്തിൽ ലയിക്കുന്നവ: ബി · സി</text>' +

        /* 5 Vitamin cards */
        '<rect x="20" y="98" width="112" height="74" rx="10" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/>' +
        '<text x="76" y="122" text-anchor="middle" fill="#9a3412" font-size="17" font-weight="900">എ</text>' +
        '<text x="76" y="142" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">നിശാന്ധത</text>' +
        '<text x="76" y="159" text-anchor="middle" fill="#7c2d12" font-size="9.2">കണ്ണിന്റെ ആരോഗ്യം</text>' +

        '<rect x="142" y="98" width="112" height="74" rx="10" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.5"/>' +
        '<text x="198" y="122" text-anchor="middle" fill="#5b21b6" font-size="17" font-weight="900">ബി₁</text>' +
        '<text x="198" y="142" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">ബെറിബെറി</text>' +
        '<text x="198" y="159" text-anchor="middle" fill="#4c1d95" font-size="9.2">നാഡീവ്യവസ്ഥ</text>' +

        '<rect x="264" y="98" width="112" height="74" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
        '<text x="320" y="122" text-anchor="middle" fill="#166534" font-size="17" font-weight="900">സി</text>' +
        '<text x="320" y="142" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">സ്കർവി</text>' +
        '<text x="320" y="159" text-anchor="middle" fill="#14532d" font-size="9.2">നെല്ലിക്ക, നാരങ്ങ</text>' +

        '<rect x="386" y="98" width="112" height="74" rx="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>' +
        '<text x="442" y="122" text-anchor="middle" fill="#854d0e" font-size="17" font-weight="900">ഡി</text>' +
        '<text x="442" y="142" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">റിക്കറ്റ്സ്</text>' +
        '<text x="442" y="159" text-anchor="middle" fill="#713f12" font-size="9.2">സൂര്യപ്രകാശം</text>' +

        '<rect x="508" y="98" width="112" height="74" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
        '<text x="564" y="122" text-anchor="middle" fill="#991b1b" font-size="17" font-weight="900">കെ</text>' +
        '<text x="564" y="142" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">രക്തം കട്ടപിടിക്കൽ</text>' +
        '<text x="564" y="159" text-anchor="middle" fill="#7f1d1d" font-size="9.2">മുറിവുണങ്ങാൻ</text>' +

        /* Bottom body quick facts */
        '<rect x="20" y="186" width="600" height="54" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>' +
        '<text x="320" y="206" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">ATP ഊർജ്ജനിലയം: മൈറ്റോകോണ്ട്രിയ  |  DNA ഇരട്ട ചുരുൾ: വാട്സൺ &amp; ക്രിക്ക്</text>' +
        '<text x="320" y="227" text-anchor="middle" fill="#1e3a8a" font-size="9.6" font-weight="800">വലിയ അവയവം: ത്വക്ക് · വലിയ ഗ്രന്ഥി: കരൾ · ചെറിയ അസ്ഥി: സ്റ്റേപ്പിസ് · വലിയ അസ്ഥി: ഫീമർ</text>'
      );

      return sec(1, 'വൈറ്റമിനുകളും കുറവുമൂലമുള്ള രോഗങ്ങളും', '', svg + tbl(['വൈറ്റമിൻ', 'കുറവുമൂലമുള്ള രോഗം', 'കുറിപ്പ്'], [
        ['<strong>വൈറ്റമിൻ A</strong>', 'നിശാന്ധത (Night blindness)', 'കണ്ണിന്റെ ആരോഗ്യം'],
        ['<strong>വൈറ്റമിൻ B₁</strong>', 'ബെറിബെറി', 'നാഡീവ്യവസ്ഥ'],
        ['<strong>വൈറ്റമിൻ C</strong>', 'സ്കർവി', 'നെല്ലിക്ക, നാരങ്ങ'],
        ['<strong>വൈറ്റമിൻ D</strong>', 'റിക്കറ്റ്സ്', 'സൂര്യപ്രകാശം'],
        ['<strong>വൈറ്റമിൻ K</strong>', 'രക്തം കട്ടപിടിക്കാത്ത അവസ്ഥ', 'മുറിവുകളിൽ അത്യാവശ്യം']
      ])) +
      sec(2, 'മനുഷ്യശരീര പ്രധാന വസ്തുതകൾ', '', '<div class="sr-explain-box"><ul><li><strong>കോശത്തിന്റെ ഊർജ്ജനിലയം:</strong> മൈറ്റോകോണ്ട്രിയ · <strong>മാസ്റ്റർ ഗ്രന്ഥി:</strong> പിറ്റ്യൂട്ടറി.</li><li><strong>ഏറ്റവും വലിയ അവയവം / ഗ്രന്ഥി:</strong> ത്വക്ക് / കരൾ · <strong>ചെറിയ / വലിയ അസ്ഥി:</strong> സ്റ്റേപ്പിസ് / ഫീമർ.</li><li><strong>സാർവ്വത്രിക ദാതാവ് / സ്വീകർത്താവ്:</strong> O− / AB+ · <strong>സാധാരണ താപനില:</strong> 37°C (98.6°F).</li><li><strong>കൊതുകുകൾ:</strong> മലേറിയ = അനോഫിലിസ് · ഡെങ്കി/ചിക്കുൻഗുനിയ = ഈഡിസ് ഈജിപ്റ്റി.</li></ul></div>' +
        trapBox('മനുഷ്യശരീരത്തിലെ ഏറ്റവും വലിയ <strong>അവയവം ത്വക്കും</strong>, ഏറ്റവും വലിയ <strong>ഗ്രന്ഥി കരളും</strong> ആണ്! അതുപോലെ മലേറിയ പരത്തുന്നത് <strong>അനോഫിലിസ്</strong> കൊതുകും ഡെങ്കിപ്പനി പരത്തുന്നത് <strong>ഈഡിസ്</strong> കൊതുകുമാണ്.'));
    },

    maths: function () {
      var svg = svgBox(256, 'LDC ഗണിതം — ഷോർട്ട്കട്ട് സൂത്രവാക്യ പോസ്റ്റർ', 'LDC ഗണിത പരീക്ഷയിലെ പ്രധാന ഷോർട്ട്കട്ട് സൂത്രവാക്യങ്ങളുടെ പോസ്റ്റർ',
        /* 3x2 rounded formula boxes */
        '<rect x="20" y="54" width="192" height="88" rx="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>' +
        '<text x="116" y="75" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">ലാഭവും ശതമാനവും</text>' +
        '<text x="116" y="100" text-anchor="middle" fill="#0f172a" font-size="9.3" font-weight="800">ലാഭം % = (ലാഭം ÷ വാ.വി) × 100</text>' +
        '<text x="116" y="124" text-anchor="middle" fill="#1e40af" font-size="9.5" font-weight="700">കിഴിവ് എപ്പോഴും പരസ്യവിലയിൽ!</text>' +

        '<rect x="224" y="54" width="192" height="88" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
        '<text x="320" y="75" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">പലിശ (SI &amp; CI)</text>' +
        '<text x="320" y="100" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="800">SI = (P × R × T) ÷ 100</text>' +
        '<text x="320" y="124" text-anchor="middle" fill="#78350f" font-size="9.6" font-weight="700">2 വർഷ വ്യത്യാസം: P(R/100)²</text>' +

        '<rect x="428" y="54" width="192" height="88" rx="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>' +
        '<text x="524" y="75" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="800">HCF &amp; LCM നിയമം</text>' +
        '<text x="524" y="100" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">HCF × LCM = a × b</text>' +
        '<text x="524" y="124" text-anchor="middle" fill="#7f1d1d" font-size="9.5" font-weight="700">രണ്ട് സംഖ്യകൾക്ക് മാത്രം!</text>' +

        '<rect x="20" y="154" width="192" height="88" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' +
        '<text x="116" y="175" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">വേഗത മാറ്റം</text>' +
        '<text x="116" y="200" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">കി.മീ./മ → മീ./സെ : × 5/18</text>' +
        '<text x="116" y="224" text-anchor="middle" fill="#14532d" font-size="10.2" font-weight="800">മീ./സെ → കി.മീ./മ : × 18/5</text>' +

        '<rect x="224" y="154" width="192" height="88" rx="11" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>' +
        '<text x="320" y="175" text-anchor="middle" fill="#5b21b6" font-size="11.5" font-weight="800">സമയവും ജോലിയും</text>' +
        '<text x="320" y="200" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">ഒരുമിച്ച് = (x × y) ÷ (x + y)</text>' +
        '<text x="320" y="224" text-anchor="middle" fill="#4c1d95" font-size="9.5" font-weight="700">വേഗതയും സമയവും വിപരീതമാണ്</text>' +

        '<rect x="428" y="154" width="192" height="88" rx="11" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>' +
        '<text x="524" y="175" text-anchor="middle" fill="#115e59" font-size="11.5" font-weight="800">ശരാശരി &amp; തുകകൾ</text>' +
        '<text x="524" y="200" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">1 മുതൽ n തുക = n(n+1) ÷ 2</text>' +
        '<text x="524" y="224" text-anchor="middle" fill="#134e4a" font-size="10" font-weight="700">ആദ്യ n ഒറ്റസംഖ്യാ തുക = n²</text>'
      );

      return sec(1, 'PSC LDC ഗണിത സൂത്രവാക്യങ്ങൾ (വേഗതയ്ക്കും കൃത്യതയ്ക്കും)', '', svg + '<div class="sr-formula-banner">km/h → m/s: × 5/18 &nbsp;|&nbsp; m/s → km/h: × 18/5 &nbsp;|&nbsp; HCF × LCM = a × b</div>' +
        tbl(['ടോപ്പിക്ക്', 'ഷോർട്ട്കട്ട് സൂത്രവാക്യം'], [
          ['<strong>സാധാരണ / കൂട്ടുപലിശ</strong>', 'SI = PRT/100 · CI (2 yr) = P(1+R/100)² − P'],
          ['<strong>സമയവും ജോലിയും</strong>', 'ഒരുമിച്ച് = (x × y) ÷ (x + y) ദിവസം'],
          ['<strong>ശരാശരി &amp; തുകകൾ</strong>', '1..n തുക = n(n+1)/2 · ആദ്യ n ഒറ്റസംഖ്യ = n²'],
          ['<strong>ലാഭം / ഡിസ്കൗണ്ട്</strong>', 'ലാഭം% = (ലാഭം/വാങ്ങിയ വില)×100 · ഡിസ്കൗണ്ട് എപ്പോഴും MP-യിൽ'],
          ['<strong>വൃത്തം / ചതുരം</strong>', 'വൃത്തം: πr² (r=7 → 154) · സമചതുരം: a²']
        ]) + trapBox('<strong>HCF × LCM = a × b</strong> എന്ന നിയമം <strong>രണ്ട് സംഖ്യകൾക്ക് മാത്രം</strong> ശരിയാണ് — മൂന്ന് സംഖ്യകൾക്ക് ബാധകമല്ല! അതുപോലെ ഡിസ്കൗണ്ട് കണക്കാക്കുന്നത് എപ്പോഴും <strong>പരസ്യവിലയിൽ</strong> നിന്നാണ്.'));
    },

    english: function () {
      var svg = svgBox(246, 'വ്യാകരണ നിയമങ്ങളുടെ ദൃശ്യ സംഗ്രഹം (LDC)', 'ആർട്ടിക്കിൾ, ഗതി, കർത്താവ്-ക്രിയ, ചോദ്യം ചേർക്കൽ നിയമങ്ങളുടെ മലയാളം ചിത്രം',
        '<rect x="20" y="54" width="292" height="84" rx="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>' +
        '<text x="166" y="76" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">1. ആർട്ടിക്കിൾ നിയമം</text>' +
        '<text x="166" y="99" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">സ്വരശബ്ദം → ‘ആൻ’ · വ്യഞ്ജനശബ്ദം → ‘എ’</text>' +
        '<text x="166" y="121" text-anchor="middle" fill="#1e40af" font-size="9.6" font-weight="800">★ അക്ഷരമല്ല, ഉച്ചാരണശബ്ദമാണ് പ്രധാനം!</text>' +

        '<rect x="328" y="54" width="292" height="84" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="474" y="76" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">2. സമയ–സ്ഥല ഗതികൾ</text>' +
        '<text x="474" y="99" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">കൃത്യമായ തുടക്കം → ‘സിൻസ്’</text>' +
        '<text x="474" y="121" text-anchor="middle" fill="#78350f" font-size="10.2" font-weight="700">ആകെ കാലയളവ് → ‘ഫോർ’</text>' +

        '<rect x="20" y="148" width="292" height="84" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>' +
        '<text x="166" y="170" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">3. കർത്താവ് – ക്രിയ യോജിപ്പ്</text>' +
        '<text x="166" y="193" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">‘ഒന്നുകിൽ…അല്ലെങ്കിൽ’ വരുന്ന വാക്യത്തിൽ</text>' +
        '<text x="166" y="215" text-anchor="middle" fill="#14532d" font-size="10" font-weight="800">ക്രിയയ്ക്ക് ഏറ്റവും അടുത്ത കർത്താവ് നോക്കുക!</text>' +

        '<rect x="328" y="148" width="292" height="84" rx="11" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>' +
        '<text x="474" y="170" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="800">4. ചോദ്യം ചേർക്കൽ (വിപരീത നിയമം)</text>' +
        '<text x="474" y="193" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="700">അനുകൂല വാക്യം → നിഷേധ ചോദ്യം</text>' +
        '<text x="474" y="215" text-anchor="middle" fill="#4c1d95" font-size="10.2" font-weight="700">നിഷേധ വാക്യം → അനുകൂല ചോദ്യം</text>'
      );

      return sec(1, 'General English — High-Yield Rules', '', svg + '<div class="sr-steps">' +
        '<div><b>Articles</b> Vowel <em>sound</em> ⇒ <strong>an</strong> (an hour, an honest man, an MLA) | Consonant sound ⇒ <strong>a</strong> (a university, a one-rupee note).</div>' +
        '<div><b>Prepositions</b> <em>afraid of · good at · prefer to · insist on · since (exact year) · for (duration)</em>.</div>' +
        '<div><b>Subject–Verb</b> Either…or / Neither…nor ⇒ verb agrees with the <u>nearest</u> subject!</div>' +
        '<div><b>Question Tag</b> Positive sentence → negative tag (<em>is → isn’t</em>); negative → positive (<em>don’t → do</em>).</div>' +
      '</div>' + trapBox('ആർട്ടിക്കിൾ തിരഞ്ഞെടുക്കുമ്പോൾ <strong>ആദ്യ അക്ഷരമല്ല, ആദ്യ ഉച്ചാരണശബ്ദമാണ്</strong> നോക്കേണ്ടത്! അതുപോലെ ‘ഭയം’, ‘സാമർത്ഥ്യം’, ‘മുൻഗണന’ എന്നീ അർത്ഥങ്ങളിൽ ഉപയോഗിക്കുന്ന സ്ഥിര ഗതികൾ ഉറപ്പായും പഠിക്കുക.'));
    },

    malayalam: function () {
      var svg = svgBox(254, 'മലയാള വ്യാകരണം — സന്ധി നിയമങ്ങളും ജ്ഞാനപീഠ ജേതാക്കളും', 'നാല് പ്രധാന സന്ധി നിയമങ്ങളും ആറ് മലയാള ജ്ഞാനപീഠ ജേതാക്കളും',
        /* Top 4 Sandhi boxes */
        '<text x="320" y="61" text-anchor="middle" fill="#0f172a" font-size="11.2" font-weight="800">പ്രധാന 4 സന്ധി നിയമങ്ങൾ</text>' +

        '<rect x="20" y="70" width="142" height="68" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>' +
        '<text x="91" y="90" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">ആഗമസന്ധി</text>' +
        '<text x="91" y="109" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">ആന + ഉം = ആനയും</text>' +
        '<text x="91" y="126" text-anchor="middle" fill="#1e40af" font-size="8.8">പുതിയ വർണ്ണം വന്നു</text>' +

        '<rect x="173" y="70" width="142" height="68" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>' +
        '<text x="244" y="90" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">ലോപസന്ധി</text>' +
        '<text x="244" y="109" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">കാറ്റ് + അടി = കാറ്റടി</text>' +
        '<text x="244" y="126" text-anchor="middle" fill="#7f1d1d" font-size="8.8">സംവൃതോകാരം പോയി</text>' +

        '<rect x="326" y="70" width="142" height="68" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>' +
        '<text x="397" y="90" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">ദ്വിത്വസന്ധി</text>' +
        '<text x="397" y="109" text-anchor="middle" fill="#0f172a" font-size="8.4" font-weight="700">കണ്ണീർ + കണം = കണ്ണീർക്കണം</text>' +
        '<text x="397" y="126" text-anchor="middle" fill="#78350f" font-size="8.8">വർണ്ണം ഇരട്ടിച്ചു</text>' +

        '<rect x="479" y="70" width="141" height="68" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' +
        '<text x="549" y="90" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">ആദേശസന്ധി</text>' +
        '<text x="549" y="109" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">നെൽ + മണി = നെന്മണി</text>' +
        '<text x="549" y="126" text-anchor="middle" fill="#14532d" font-size="8.8">‘ല’ → ‘ന’ ആയി മാറി</text>' +

        /* Bottom Jnanpith timeline (6 winners) */
        '<rect x="20" y="152" width="600" height="88" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>' +
        '<text x="320" y="172" text-anchor="middle" fill="#5b21b6" font-size="11.2" font-weight="800">മലയാളത്തിലെ 6 ജ്ഞാനപീഠ ജേതാക്കൾ</text>' +

        '<rect x="30" y="182" width="90" height="48" rx="7" fill="#f5f3ff" stroke="#8b5cf6"/>' +
        '<text x="75" y="199" text-anchor="middle" fill="#5b21b6" font-size="10.5" font-weight="800">1965</text>' +
        '<text x="75" y="215" text-anchor="middle" fill="#0f172a" font-size="8.2" font-weight="700">ശങ്കരക്കുറുപ്പ്</text>' +

        '<rect x="128" y="182" width="90" height="48" rx="7" fill="#eff6ff" stroke="#3b82f6"/>' +
        '<text x="173" y="199" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">1980</text>' +
        '<text x="173" y="215" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">പൊറ്റെക്കാട്ട്</text>' +

        '<rect x="226" y="182" width="90" height="48" rx="7" fill="#ecfdf5" stroke="#16a34a"/>' +
        '<text x="271" y="199" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">1984</text>' +
        '<text x="271" y="215" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">തകഴി</text>' +

        '<rect x="324" y="182" width="90" height="48" rx="7" fill="#fffbeb" stroke="#d97706"/>' +
        '<text x="369" y="199" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">1995</text>' +
        '<text x="369" y="215" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">എം.ടി.</text>' +

        '<rect x="422" y="182" width="90" height="48" rx="7" fill="#fff1f2" stroke="#e11d48"/>' +
        '<text x="467" y="199" text-anchor="middle" fill="#9f1239" font-size="10.5" font-weight="800">2007</text>' +
        '<text x="467" y="215" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">ഒ.എൻ.വി.</text>' +

        '<rect x="520" y="182" width="90" height="48" rx="7" fill="#fefce8" stroke="#ca8a04"/>' +
        '<text x="565" y="199" text-anchor="middle" fill="#854d0e" font-size="10.5" font-weight="800">2019</text>' +
        '<text x="565" y="215" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">അക്കിത്തം</text>'
      );

      return sec(1, 'സാഹിത്യം, ജ്ഞാനപീഠം & രചയിതാക്കൾ', '', svg + tbl(['സാഹിത്യകാരൻ', 'പ്രശസ്ത കൃതി / വിശേഷണം'], [
        ['<strong>എഴുത്തച്ഛൻ</strong>', 'മലയാള ഭാഷയുടെ പിതാവ് · അധ്യാത്മരാമായണം'],
        ['<strong>കുഞ്ചൻ നമ്പ്യാർ</strong>', 'തുള്ളൽ പ്രസ്ഥാന ഉപജ്ഞാതാവ്'],
        ['<strong>ജി. ശങ്കരക്കുറുപ്പ്</strong>', 'ഓടക്കുഴൽ — ആദ്യ ജ്ഞാനപീഠം (1965)'],
        ['<strong>ഒ. ചന്തുമേനോൻ</strong>', 'ഇന്ദുലേഖ (1889 — ആദ്യ ലക്ഷണയുക്ത നോവൽ)'],
        ['<strong>വൈക്കം മുഹമ്മദ് ബഷീർ</strong>', 'ബാല്യകാലസഖി, നീലവെളിച്ചം'],
        ['<strong>തകഴി / എം.ടി. / ഒ.വി. വിജയൻ</strong>', 'ചെമ്മീൻ / രണ്ടാമൂഴം / ഖസാക്കിന്റെ ഇതിഹാസം'],
        ['<strong>ഉറൂബ് / മാധവിക്കുട്ടി</strong>', 'പി.സി. കുട്ടിക്കൃഷ്ണൻ / കമലാ സുരയ്യ']
      ])) +
      sec(2, 'വ്യാകരണം & സന്ധികൾ (വേഗത്തിലുള്ള റിവിഷൻ)', '', '<div class="sr-callout is-gold"><strong>സവർണ്ണദീർഘസന്ധി:</strong> നീല + ആകാശം = നീലാകാശം | <strong>ദ്വിത്വസന്ധി:</strong> കണ്ണീർ + കണം = കണ്ണീർക്കണം | <strong>വിപരീതം:</strong> അതിഥി × ആതിഥേയൻ, സ്വാതന്ത്ര്യം × പാരതന്ത്ര്യം, ആനന്ദം × വിഷാദം.</div>' +
        trapBox('മലയാളത്തിലെ <strong>ആദ്യ നോവൽ ‘കുന്ദലത’</strong> (1887 — അപ്പു നെടുങ്ങാടി) ഉം <strong>ആദ്യ ലക്ഷണയുക്ത നോവൽ ‘ഇന്ദുലേഖ’</strong> (1889 — ഒ. ചന്തുമേനോൻ) ഉം തമ്മിൽ മാറിപ്പോകരുത്!'));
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
