/* DP MATH WORLD — Zero-to-Hero Visual Study Guides: SSC, RRB & CTET (study-guides-exams.js)
 * Complete visual guides with custom SVG diagrams, step-by-step solved examples,
 * exam traps, and tap-to-reveal self-check questions.
 */
(function () {
  'use strict';
  if (typeof window.DP_STUDY_REGISTER !== 'function') return;

  function checks(items) {
    return items.map(function (c, i) {
      return '<details class="sr-check"><summary>Q' + (i + 1) + '. ' + c[0] + '</summary><p><strong>' + c[1] + '</strong> ' + c[2] + '</p></details>';
    }).join('');
  }

  window.DP_STUDY_REGISTER([
    /* 1. TIME & WORK / PIPES */
    {
      match: /time.*work|pipe|cistern/i,
      badge: 'SSC & RRB · VISUAL SPEED GUIDE',
      title: 'Time & Work / Pipes & Cisterns — Visual Guide',
      subtitle: 'Master the LCM Efficiency method — solve any work or tank problem in 20 seconds!',
      readTime: '6 min read',
      topics: ['LCM Bar SVG', 'Efficiency', 'Two Workers', 'Inlet/Outlet Pipes'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The Magic LCM Method (Zero Fractions!)</h4><p>Set <strong>Total Work = LCM of days</strong> instead of messy fractions!</p></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 125" width="100%" role="img" aria-label="LCM Efficiency bar diagram">' +
            '<rect x="35" y="18" width="570" height="32" rx="8" fill="#0f234c"/><text x="320" y="39" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">Total Work = LCM(12, 18) = 36 units</text>' +
            '<rect x="35" y="64" width="342" height="28" rx="7" fill="#2563eb"/><text x="206" y="83" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">A = 36 ÷ 12 = 3 units/day</text>' +
            '<rect x="383" y="64" width="222" height="28" rx="7" fill="#16a34a"/><text x="494" y="83" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">B = 36 ÷ 18 = 2 units/day</text>' +
            '<text x="320" y="114" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Together = 3 + 2 = 5 units/day  ⇒  36 ÷ 5 = 7.2 days ✓</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">Work = Efficiency × Time &nbsp;|&nbsp; Together = (x × y) / (x + y) days</div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Pipes Trap:</strong> Inlet (filling) pipes are <strong>+ve</strong> efficiency; outlet/leak (emptying) pipes are <strong>−ve</strong> efficiency!</div>' +
          '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 205" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Time and Work efficiency, leaving/joining bar, and pipes sign shortcut infographic">' +
            '<rect x="6" y="6" width="628" height="193" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="29" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">Time, Work &amp; Pipes — Shortcut &amp; Efficiency Map</text>' +
            '<rect x="16" y="42" width="194" height="114" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="113" y="61" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Efficiency ∝ 1 / Time</text>' +
            '<text x="113" y="81" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Time A:B = 2 : 3</text>' +
            '<text x="113" y="98" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="800">⇒ Eff A:B = 3 : 2</text>' +
            '<line x1="30" y1="108" x2="196" y2="108" stroke="#bfdbfe" stroke-width="1.2"/>' +
            '<text x="113" y="126" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Chain Rule (MDH):</text>' +
            '<text x="113" y="143" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">M₁D₁H₁/W₁ = M₂D₂H₂/W₂</text>' +
            '<rect x="223" y="42" width="194" height="114" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="320" y="61" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Leaves / Joins Split</text>' +
            '<text x="320" y="79" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="700">A=12d (3u), B=18d (2u), W=36u</text>' +
            '<rect x="236" y="89" width="56" height="22" rx="5" fill="#2563eb"/>' +
            '<text x="264" y="104" text-anchor="middle" fill="#ffffff" font-size="9.2" font-weight="800">A:4d=12u</text>' +
            '<rect x="295" y="89" width="109" height="22" rx="5" fill="#16a34a"/>' +
            '<text x="349" y="104" text-anchor="middle" fill="#ffffff" font-size="9.2" font-weight="800">A+B: 24u (5u/d)</text>' +
            '<text x="320" y="129" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Left = 36 − 12 = 24 units</text>' +
            '<text x="320" y="145" text-anchor="middle" fill="#92400e" font-size="10.2" font-weight="800">24 ÷ 5 = 4.8 days more ✓</text>' +
            '<rect x="430" y="42" width="194" height="114" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="1.4"/>' +
            '<text x="527" y="61" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Pipes &amp; Leak Signs</text>' +
            '<rect x="444" y="73" width="60" height="44" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
            '<rect x="446" y="95" width="56" height="20" rx="3" fill="#60a5fa"/>' +
            '<text x="474" y="89" text-anchor="middle" fill="#1e3a8a" font-size="9.2" font-weight="800">24 u</text>' +
            '<text x="560" y="84" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">Inlet: +4 u/h</text>' +
            '<text x="560" y="100" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="800">Leak: −1 u/h</text>' +
            '<text x="560" y="116" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">Net: +3 u/h</text>' +
            '<text x="527" y="142" text-anchor="middle" fill="#166534" font-size="10.2" font-weight="800">Time = 24 ÷ 3 = 8 hrs ✓</text>' +
            '<rect x="16" y="164" width="608" height="26" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<text x="320" y="181" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">2 Workers: xy/(x+y)   |   3 Workers: xyz/(xy+yz+zx)   |   Wages ∝ Actual Work Done</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-gold"><strong>⚡ Speed Trick (Alternate Days):</strong> Always compute <strong>1 full cycle (2 days)</strong> first, stop right before the total exceeds W, then finish the remaining units with whoever starts Day 1!</div>' +
          checks([
            ['A fills a tank in 6 hrs, B empties it in 12 hrs. Both open — time to fill?', 'Answer: 12 hours!', 'LCM = 12. Net = +2 − 1 = +1 unit/hr ⇒ 12 ÷ 1 = 12 hrs.'],
            ['A takes 10 days, B takes 15 days. Working together?', 'Answer: 6 days!', '(10 × 15) ÷ (10 + 15) = 150 ÷ 25 = 6 days.']
          ]) +
        '</section>';
      }
    },

    /* 2. TIME, SPEED, DISTANCE, TRAINS & BOATS */
    {
      match: /speed|distance|train|boat|stream/i,
      badge: 'SSC & RRB · VISUAL SPEED GUIDE',
      title: 'Speed, Distance, Trains & Boats — Visual Guide',
      subtitle: 'Train crossing SVG, 5/18 conversion, relative speed & downstream/upstream rules.',
      readTime: '6 min read',
      topics: ['Train Crossing SVG', '5/18 Trick', 'Relative Speed', 'Boats & Streams'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Train Crossing a Platform (Visual Distance Rule!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Train length plus platform length equals total distance">' +
            '<rect x="35" y="34" width="190" height="36" rx="8" fill="#2563eb"/><text x="130" y="57" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">Train (L₁)</text>' +
            '<rect x="225" y="54" width="290" height="22" rx="4" fill="#d97706"/><text x="370" y="70" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">Platform / Bridge (L₂)</text>' +
            '<line x1="35" y1="90" x2="515" y2="90" stroke="#0f172a" stroke-width="2.4"/><polygon points="35,90 47,84 47,96" fill="#0f172a"/><polygon points="515,90 503,84 503,96" fill="#0f172a"/>' +
            '<text x="275" y="110" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">Total Distance = L₁ + L₂ (Pole only = L₁!)</text>' +
            '<rect x="530" y="28" width="95" height="58" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
            '<text x="577" y="51" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">BOAT:</text>' +
            '<text x="577" y="66" text-anchor="middle" fill="#15803d" font-size="10">Down: u+v</text><text x="577" y="80" text-anchor="middle" fill="#15803d" font-size="10">Up: u−v</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">km/h → m/s: × 5/18 &nbsp;|&nbsp; m/s → km/h: × 18/5</div>' +
          '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 218" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Distance Speed Time triangle, relative speed, and boats shortcut infographic">' +
            '<rect x="6" y="6" width="628" height="206" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="29" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">Speed, Distance, Trains &amp; Boats — Shortcut Visual</text>' +
            '<rect x="16" y="42" width="194" height="126" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="113" y="60" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">D–S–T Magic Triangle</text>' +
            '<polygon points="113,68 62,130 164,130" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>' +
            '<line x1="87" y1="99" x2="139" y2="99" stroke="#2563eb" stroke-width="1.8"/>' +
            '<line x1="113" y1="99" x2="113" y2="130" stroke="#2563eb" stroke-width="1.8"/>' +
            '<text x="113" y="92" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="900">D</text>' +
            '<text x="96" y="121" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="900">S</text>' +
            '<text x="130" y="121" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="900">T</text>' +
            '<text x="113" y="147" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">D = S×T  |  S = D/T  |  T = D/S</text>' +
            '<text x="113" y="161" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">18 km/h = 5 m/s  •  72 = 20 m/s</text>' +
            '<rect x="223" y="42" width="194" height="126" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="320" y="60" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Relative Speed &amp; Trains</text>' +
            '<text x="320" y="79" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Opposite (→ ←):  S₁ + S₂</text>' +
            '<text x="320" y="95" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Same Dir (→ →): |S₁ − S₂|</text>' +
            '<line x1="237" y1="105" x2="403" y2="105" stroke="#fbbf24" stroke-width="1.2"/>' +
            '<text x="320" y="121" text-anchor="middle" fill="#92400e" font-size="9.8" font-weight="800">Pole / Man:  Dist = L₁</text>' +
            '<text x="320" y="137" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">Platform / Bridge: L₁ + L₂</text>' +
            '<text x="320" y="154" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">2 Trains Crossing: L₁ + L₂</text>' +
            '<rect x="430" y="42" width="194" height="126" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="1.4"/>' +
            '<text x="527" y="60" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Boats &amp; Streams</text>' +
            '<text x="527" y="80" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Downstream: D = u + v</text>' +
            '<text x="527" y="97" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Upstream:   U = u − v</text>' +
            '<line x1="444" y1="107" x2="610" y2="107" stroke="#86efac" stroke-width="1.2"/>' +
            '<text x="527" y="124" text-anchor="middle" fill="#166534" font-size="10.2" font-weight="800">Boat (u) = (D + U) / 2</text>' +
            '<text x="527" y="140" text-anchor="middle" fill="#166534" font-size="10.2" font-weight="800">Stream (v) = (D − U) / 2</text>' +
            '<text x="527" y="157" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="700">Ex: D=14, U=10 ⇒ u=12, v=2 ✓</text>' +
            '<rect x="16" y="176" width="608" height="27" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<text x="320" y="194" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">Avg Speed (equal dist): 2xy/(x+y)   |   Early/Late: D = [S₁·S₂ / |S₁−S₂|] × Δt  (in hrs!)</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Exam Trap / Speed Trick:</strong> Average speed for equal distances is <strong>2xy/(x+y)</strong>, <em>never</em> (x+y)/2! Always convert <strong>km/h ↔ m/s</strong> before dividing by seconds (memorise 5-table: <strong>18→5, 36→10, 54→15, 72→20, 90→25</strong>).</div>' +
          '<table class="sr-table"><thead><tr><th>Case</th><th>Formula</th></tr></thead><tbody>' +
            '<tr><td><strong>Equal Distance Avg Speed</strong></td><td>2xy / (x + y) &nbsp;(NOT (x+y)/2!)</td></tr>' +
            '<tr><td><strong>Same / Opposite Direction</strong></td><td>Same: |S₁ − S₂| &nbsp;|&nbsp; Opposite: S₁ + S₂</td></tr>' +
          '</tbody></table>' +
          checks([
            ['Convert 72 km/h to m/s.', 'Answer: 20 m/s!', '72 × 5/18 = 4 × 5 = 20 m/s.'],
            ['A 150 m train crosses a 250 m platform in 20 s. Speed?', 'Answer: 20 m/s (72 km/h)!', 'Total distance = 150 + 250 = 400 m ⇒ 400 ÷ 20 = 20 m/s.']
          ]) +
        '</section>';
      }
    },

    /* 3. AVERAGE, MIXTURE & ALLIGATION */
    {
      match: /average|mixture|alligation/i,
      badge: 'SSC & RRB · SHORTCUT GUIDE',
      title: 'Averages, Mixtures & Alligation — Visual Guide',
      subtitle: 'Cross-diagram alligation SVG, sum tricks & replacement rules.',
      readTime: '5 min read',
      topics: ['Alligation Cross SVG', 'Average Shift', 'Weighted Avg'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The Cross-Diagram Alligation Rule (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 145" width="100%" role="img" aria-label="Alligation cross diagram mixing 40 and 60 to get 48">' +
            '<rect x="130" y="14" width="90" height="34" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="175" y="36" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="800">₹40 (C)</text>' +
            '<rect x="420" y="14" width="90" height="34" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="465" y="36" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">₹60 (D)</text>' +
            '<line x1="220" y1="40" x2="290" y2="66" stroke="#475569" stroke-width="2"/><line x1="420" y1="40" x2="350" y2="66" stroke="#475569" stroke-width="2"/>' +
            '<circle cx="320" cy="74" r="24" fill="#0f234c" stroke="#f59e0b" stroke-width="2.5"/><text x="320" y="79" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="900">₹48</text>' +
            '<line x1="294" y1="88" x2="215" y2="112" stroke="#16a34a" stroke-width="2.4"/><line x1="346" y1="88" x2="425" y2="112" stroke="#16a34a" stroke-width="2.4"/>' +
            '<rect x="115" y="102" width="110" height="30" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="170" y="122" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">60−48 = 12</text>' +
            '<rect x="415" y="102" width="110" height="30" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="470" y="122" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">48−40 = 8</text>' +
            '<text x="320" y="128" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="900">Ratio = 12 : 8 = 3 : 2 ✓</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-gold"><strong>Average Shift Rule:</strong> If EVERY number increases by <em>k</em>, the average increases by <em>k</em>. If multiplied by <em>k</em>, average multiplies by <em>k</em>!</div>' +
          '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 214" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Average deviation balance, Alligation rules, and repeated replacement shortcut infographic">' +
            '<rect x="6" y="6" width="628" height="202" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="29" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">Averages, Mixtures &amp; Alligation — Shortcut Visual</text>' +
            '<rect x="16" y="42" width="194" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="113" y="60" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Deviation Balance</text>' +
            '<line x1="28" y1="88" x2="198" y2="88" stroke="#1e3a8a" stroke-width="2"/>' +
            '<polygon points="113,88 106,99 120,99" fill="#d97706"/>' +
            '<text x="48" y="81" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="800">46(−4)</text>' +
            '<text x="86" y="81" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="800">47(−3)</text>' +
            '<text x="139" y="81" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="800">52(+2)</text>' +
            '<text x="178" y="81" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="800">55(+5)</text>' +
            '<text x="113" y="113" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">Mean = 50  (Σdev = 0 ✓)</text>' +
            '<text x="113" y="133" text-anchor="middle" fill="#1e3a8a" font-size="9.4" font-weight="800">New Member Added:</text>' +
            '<text x="113" y="149" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">Old Avg ± (n+1) × ΔAvg</text>' +
            '<rect x="223" y="42" width="194" height="122" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="320" y="60" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Alligation X-Rules</text>' +
            '<text x="262" y="79" text-anchor="middle" fill="#1e3a8a" font-size="10.2" font-weight="800">C (low)</text>' +
            '<text x="378" y="79" text-anchor="middle" fill="#92400e" font-size="10.2" font-weight="800">D (high)</text>' +
            '<line x1="278" y1="84" x2="362" y2="115" stroke="#475569" stroke-width="1.6"/>' +
            '<line x1="362" y1="84" x2="278" y2="115" stroke="#475569" stroke-width="1.6"/>' +
            '<circle cx="320" cy="99" r="12" fill="#0f234c"/>' +
            '<text x="320" y="103" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="900">M</text>' +
            '<text x="264" y="128" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">D − M</text>' +
            '<text x="320" y="128" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="900">:</text>' +
            '<text x="376" y="128" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">M − C</text>' +
            '<text x="320" y="145" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Must have C &lt; M &lt; D</text>' +
            '<text x="320" y="158" text-anchor="middle" fill="#92400e" font-size="9.1" font-weight="700">Bottom = Qty Ratio (q₁:q₂)</text>' +
            '<rect x="430" y="42" width="194" height="122" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="1.4"/>' +
            '<text x="527" y="60" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Repeated Replacement</text>' +
            '<text x="527" y="84" text-anchor="middle" fill="#0f172a" font-size="10.4" font-weight="900">Final = x · (1 − y/x)ⁿ</text>' +
            '<text x="527" y="101" text-anchor="middle" fill="#166534" font-size="9.3" font-weight="700">x=total, y=drawn, n=times</text>' +
            '<line x1="444" y1="110" x2="610" y2="110" stroke="#86efac" stroke-width="1.2"/>' +
            '<text x="527" y="126" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="700">Ex: 100 L, draw 10 L × 2</text>' +
            '<text x="527" y="142" text-anchor="middle" fill="#166534" font-size="10" font-weight="800">100×(0.9)² = 81 L pure ✓</text>' +
            '<text x="527" y="156" text-anchor="middle" fill="#0f172a" font-size="9.4" font-weight="700">Pure : Water = 81 : 19</text>' +
            '<rect x="16" y="172" width="608" height="27" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<text x="320" y="190" text-anchor="middle" fill="#0f172a" font-size="10.1" font-weight="800">1st n Natural Avg = (n+1)/2   |   1st n Odd Avg = n   |   1st n Even Avg = n + 1   |   Sum = Avg × Count</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Exam Trap / Speed Trick:</strong> In Alligation, all 3 values MUST be in the <strong>same unit</strong> (e.g., all CP — never mix SP with CP; convert <strong>CP = SP × 100/(100±%)</strong> first!). Speed trick: pick a nice <strong>assumed mean</strong> and only sum the tiny ± deviations!</div>' +
          checks([
            ['Average of 5 numbers is 20. If each increases by 4, new average?', 'Answer: 24!', '20 + 4 = 24 instantly!']
          ]) +
        '</section>';
      }
    },

    /* 4. NUMBER SYSTEM, BODMAS & DIVISIBILITY */
    {
      match: /number\s*system|simplification|bodmas|lcm|hcf|we the travellers|large number|place value|whole number|prime time|factor|multiple/i,
      badge: 'NUMBER SYSTEM · ZERO-TO-HERO',
      title: 'Number System, BODMAS & Divisibility — Visual Guide',
      subtitle: 'BODMAS order SVG, divisibility rules table, Indian/International place value & HCF/LCM.',
      readTime: '6–7 min read',
      topics: ['BODMAS SVG', 'Divisibility Rules', 'Place Value', 'HCF × LCM'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>BODMAS Priority Ladder (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 84" width="100%" role="img" aria-label="BODMAS execution order">' +
            '<rect x="18" y="20" width="90" height="44" rx="10" fill="#dc2626"/><text x="63" y="42" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">B</text><text x="63" y="57" text-anchor="middle" fill="#fee2e2" font-size="9.5">Brackets</text>' +
            '<text x="119" y="47" text-anchor="middle" fill="#334155" font-size="16" font-weight="900">→</text>' +
            '<rect x="130" y="20" width="90" height="44" rx="10" fill="#ea580c"/><text x="175" y="42" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">O</text><text x="175" y="57" text-anchor="middle" fill="#ffedd5" font-size="9.5">Orders / √</text>' +
            '<text x="231" y="47" text-anchor="middle" fill="#334155" font-size="16" font-weight="900">→</text>' +
            '<rect x="242" y="20" width="175" height="44" rx="10" fill="#2563eb"/><text x="329" y="42" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">D / M (Left→Right)</text><text x="329" y="57" text-anchor="middle" fill="#dbeafe" font-size="9.5">Divide &amp; Multiply</text>' +
            '<text x="428" y="47" text-anchor="middle" fill="#334155" font-size="16" font-weight="900">→</text>' +
            '<rect x="440" y="20" width="180" height="44" rx="10" fill="#16a34a"/><text x="530" y="42" text-anchor="middle" fill="#fff" font-size="15" font-weight="900">A / S (Left→Right)</text><text x="530" y="57" text-anchor="middle" fill="#dcfce7" font-size="9.5">Add &amp; Subtract</text>' +
          '</svg></div>' +
          '<table class="sr-table"><thead><tr><th>Divisor</th><th>Fast Test Rule</th></tr></thead><tbody>' +
            '<tr><td><strong>2 / 5 / 10</strong></td><td>Last digit even / 0 or 5 / 0</td></tr>' +
            '<tr><td><strong>3 &amp; 9</strong></td><td>Sum of digits divisible by 3 / 9</td></tr>' +
            '<tr><td><strong>4 &amp; 8</strong></td><td>Last 2 digits ÷ 4 / Last 3 digits ÷ 8</td></tr>' +
            '<tr><td><strong>6</strong></td><td>Divisible by BOTH 2 and 3</td></tr>' +
            '<tr><td><strong>11</strong></td><td>(Odd-place sum) − (Even-place sum) = 0 or multiple of 11</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 212" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Number System HCF-LCM, unit digit cycle, and Indian vs International place value chart">' +
            '<rect x="6" y="6" width="628" height="200" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="29" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">Number System &amp; Simplification — Shortcut Chart</text>' +
            '<rect x="16" y="42" width="194" height="120" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="113" y="60" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">HCF × LCM Shortcuts</text>' +
            '<text x="113" y="81" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">HCF × LCM = a × b</text>' +
            '<text x="113" y="99" text-anchor="middle" fill="#1e3a8a" font-size="9.6" font-weight="800">Frac HCF = HCF(N) / LCM(D)</text>' +
            '<text x="113" y="115" text-anchor="middle" fill="#1e3a8a" font-size="9.6" font-weight="800">Frac LCM = LCM(N) / HCF(D)</text>' +
            '<line x1="30" y1="125" x2="196" y2="125" stroke="#bfdbfe" stroke-width="1.2"/>' +
            '<text x="113" y="141" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Ex: (12, 18) ⇒ HCF=6, LCM=36</text>' +
            '<text x="113" y="155" text-anchor="middle" fill="#166534" font-size="9.5" font-weight="800">6 × 36 = 216 = 12 × 18 ✓</text>' +
            '<rect x="223" y="42" width="194" height="120" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="320" y="60" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">Unit Digit Power Cycle</text>' +
            '<text x="320" y="80" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">0, 1, 5, 6 → ALWAYS same</text>' +
            '<text x="320" y="97" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">4: odd→4, even→6  |  9: 9 / 1</text>' +
            '<text x="320" y="114" text-anchor="middle" fill="#92400e" font-size="9.8" font-weight="800">2, 3, 7, 8 → Cycle of 4 (÷4)</text>' +
            '<text x="320" y="129" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="700">(If remainder = 0, use power 4)</text>' +
            '<text x="320" y="149" text-anchor="middle" fill="#166534" font-size="9.6" font-weight="800">Ex: 7¹⁴ → rem 2 → 7² = 9 ✓</text>' +
            '<rect x="430" y="42" width="194" height="120" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="1.4"/>' +
            '<text x="527" y="60" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Indian vs International</text>' +
            '<text x="527" y="81" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">1 Lakh = 10⁵ = 100 Thousand</text>' +
            '<text x="527" y="99" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">10 Lakh = 10⁶ = 1 Million</text>' +
            '<text x="527" y="117" text-anchor="middle" fill="#0f172a" font-size="9.8" font-weight="800">1 Crore = 10⁷ = 10 Million</text>' +
            '<text x="527" y="135" text-anchor="middle" fill="#166534" font-size="9.8" font-weight="800">100 Crore = 10⁹ = 1 Billion</text>' +
            '<text x="527" y="153" text-anchor="middle" fill="#0f172a" font-size="9.1" font-weight="700">12 = 2²×3¹ ⇒ (2+1)(1+1) = 6 fac</text>' +
            '<rect x="16" y="170" width="608" height="27" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<text x="320" y="188" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="800">Factors of pᵃqᵇ = (a+1)(b+1)  |  Sum 1..n = n(n+1)/2  |  1 is NOT prime; 2 = only even prime</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Exam Trap / Speed Trick:</strong> <strong>“of” binds tighter than ÷ and ×!</strong> So <code>12 ÷ 2 of 3 = 12 ÷ 6 = 2</code> (NOT <code>6 × 3 = 18</code>). Also remember <strong>HCF × LCM = a × b</strong> works for <em>two</em> numbers only — never three!</div>' +
          checks([
            ['Evaluate: 20 − 6 ÷ 2 × 3', 'Answer: 11!', '6 ÷ 2 = 3; 3 × 3 = 9; 20 − 9 = 11 (NOT 20 − 1 = 19!).'],
            ['Is 72,819 divisible by 9?', 'Answer: YES!', '7+2+8+1+9 = 27, which is divisible by 9!']
          ]) +
        '</section>';
      }
    },

    /* 5. REASONING & MENTAL ABILITY */
    {
      match: /reasoning|coding|analogy|direction|blood|odd|syllogism|non-verbal|ranking|seating|series|clock|calendar/i,
      badge: 'SSC & RRB REASONING · VISUAL GUIDE',
      title: 'Reasoning & Mental Ability — Visual Cheat Sheet',
      subtitle: 'Compass Rose SVG, EJOTY codes, opposite letters, blood relations & clock angle.',
      readTime: '6 min read',
      topics: ['Directions SVG', 'EJOTY (A–Z)', 'Opposite = 27', 'Clock Angle'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Compass Rose &amp; Shortest Distance (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 135" width="100%" role="img" aria-label="Compass rose and 3-4-5 direction distance">' +
            '<line x1="120" y1="18" x2="120" y2="118" stroke="#0f172a" stroke-width="2.4"/><line x1="70" y1="68" x2="170" y2="68" stroke="#0f172a" stroke-width="2.4"/>' +
            '<text x="120" y="13" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="900">N ↑</text>' +
            '<text x="120" y="131" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="900">S ↓</text>' +
            '<text x="180" y="72" fill="#15803d" font-size="12" font-weight="900">E →</text>' +
            '<text x="58" y="72" text-anchor="end" fill="#b45309" font-size="12" font-weight="900">← W</text>' +
            '<line x1="300" y1="108" x2="300" y2="34" stroke="#2563eb" stroke-width="2.6"/><line x1="300" y1="34" x2="410" y2="34" stroke="#16a34a" stroke-width="2.6"/>' +
            '<line x1="300" y1="108" x2="410" y2="34" stroke="#dc2626" stroke-width="3" stroke-dasharray="6,4"/>' +
            '<text x="275" y="74" fill="#1e3a8a" font-size="11.5" font-weight="800">3 km</text><text x="355" y="25" text-anchor="middle" fill="#15803d" font-size="11.5" font-weight="800">4 km</text><text x="372" y="84" fill="#dc2626" font-size="12" font-weight="900">5 km</text>' +
            '<rect x="460" y="22" width="160" height="88" rx="10" fill="#0f234c"/><text x="540" y="52" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">E=5 J=10 O=15</text><text x="540" y="74" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">T=20 Y=25</text><text x="540" y="96" text-anchor="middle" fill="#93c5fd" font-size="10.5">Opposite sum = 27</text>' +
          '</svg></div>' +
          '<div class="sr-formula-banner">Clock Angle = |30H − 5.5M|</div>' +
          '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="Reasoning 5-in-1 formula board for ranking, calendar, syllogism, blood relations, and clock mirror tricks">' +
            '<rect x="6" y="6" width="628" height="208" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="29" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">Reasoning &amp; Mental Ability — 5-in-1 Formula Board</text>' +
            '<rect x="16" y="42" width="194" height="86" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="113" y="60" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">Ranking &amp; Seating</text>' +
            '<text x="113" y="79" text-anchor="middle" fill="#0f172a" font-size="10.2" font-weight="800">Total = Left + Right − 1</text>' +
            '<text x="113" y="96" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">L=7, R=5 ⇒ 7+5−1 = 11 ✓</text>' +
            '<text x="113" y="114" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="700">Overlap if Total &lt; L + R</text>' +
            '<rect x="223" y="42" width="194" height="86" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="320" y="60" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">Calendar Odd Days</text>' +
            '<text x="320" y="79" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">Normal: 1 odd  |  Leap: 2 odd</text>' +
            '<text x="320" y="96" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">100y=5 • 200y=3 • 300y=1 • 400y=0</text>' +
            '<text x="320" y="114" text-anchor="middle" fill="#0f172a" font-size="9.2" font-weight="700">1900 ≠ leap, 2000 = leap (÷400)</text>' +
            '<rect x="430" y="42" width="194" height="86" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="1.4"/>' +
            '<text x="527" y="60" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">Syllogism Venn Check</text>' +
            '<circle cx="470" cy="88" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>' +
            '<circle cx="470" cy="92" r="8" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.2"/>' +
            '<text x="470" y="117" text-anchor="middle" fill="#0f172a" font-size="8.6" font-weight="800">All</text>' +
            '<circle cx="520" cy="88" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>' +
            '<circle cx="534" cy="88" r="13" fill="#bbf7d0" fill-opacity="0.7" stroke="#16a34a" stroke-width="1.3"/>' +
            '<text x="527" y="117" text-anchor="middle" fill="#0f172a" font-size="8.6" font-weight="800">Some</text>' +
            '<circle cx="574" cy="88" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>' +
            '<circle cx="600" cy="88" r="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>' +
            '<text x="587" y="117" text-anchor="middle" fill="#0f172a" font-size="8.6" font-weight="800">No</text>' +
            '<rect x="16" y="138" width="297" height="65" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="164" y="156" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Blood Relations Family-Tree Symbols</text>' +
            '<text x="164" y="175" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">□ Male  |  ○ Female  |  = Couple  |  — Sibling  |  | Child</text>' +
            '<text x="164" y="192" text-anchor="middle" fill="#1d4ed8" font-size="9.4" font-weight="700">Tip: Trace “my/I” backwards in pointing questions!</text>' +
            '<rect x="327" y="138" width="297" height="65" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="475" y="156" text-anchor="middle" fill="#92400e" font-size="11" font-weight="800">Clock &amp; Mirror Time Tricks</text>' +
            '<text x="475" y="175" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">Mirror = 11:60 − Time  (use 23:60 for 12:xx)</text>' +
            '<text x="475" y="192" text-anchor="middle" fill="#166534" font-size="9.6" font-weight="800">Ex: 4:20 ⇒ 11:60 − 4:20 = 7:40 ✓  |  Reflex = 360°−θ</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Exam Trap / Speed Trick:</strong> Facing <strong>South flips Left &amp; Right</strong> (Right = West, Left = East)! For number series, always test in order: <strong>Difference → 2nd Difference → n²±1 / n³±1 → Alternate terms</strong>.</div>' +
          checks([
            ['Find the angle between clock hands at 3:00.', 'Answer: 90°!', '|30×3 − 5.5×0| = 90°.'],
            ['Which letter is opposite to G (7th letter)?', 'Answer: T (20th)!', '27 − 7 = 20 = T.']
          ]) +
        '</section>';
      }
    },

    /* 6. CTET PEDAGOGY */
    {
      match: /pedagog|cdp|child|learning|teaching|ctet/i,
      badge: 'CTET PAPER II · VISUAL HIGH-YIELD GUIDE',
      title: 'Mathematics & Child Pedagogy — Visual Guide',
      subtitle: 'Bruner CPA staircase SVG, Piaget, Vygotsky ZPD, Van Hiele & NCF 2005.',
      readTime: '6–7 min read',
      topics: ['CPA Staircase SVG', 'Piaget', 'Vygotsky ZPD', 'Van Hiele'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>Bruner’s CPA Learning Staircase (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 120" width="100%" role="img" aria-label="Concrete Pictorial Abstract staircase">' +
            '<rect x="35" y="72" width="170" height="36" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="120" y="95" text-anchor="middle" fill="#1e3a8a" font-size="12.5" font-weight="800">1. Concrete (Objects)</text>' +
            '<rect x="235" y="44" width="170" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="320" y="80" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">2. Pictorial (Draw)</text>' +
            '<rect x="435" y="16" width="170" height="92" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="520" y="66" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">3. Abstract (Formula)</text>' +
          '</svg></div>' +
          '<table class="sr-table"><thead><tr><th>Theorist / Model</th><th>Core Exam Keyword</th></tr></thead><tbody>' +
            '<tr><td><strong>Piaget</strong></td><td>Sensorimotor (0–2) → Pre-op (2–7) → Concrete (7–11) → Formal (11+)</td></tr>' +
            '<tr><td><strong>Vygotsky</strong></td><td><strong>ZPD</strong> + <strong>Scaffolding</strong> (social learning)</td></tr>' +
            '<tr><td><strong>Van Hiele</strong></td><td>Visualization → Analysis → Informal Deduction → Deduction → Rigor</td></tr>' +
            '<tr><td><strong>NCF 2005</strong></td><td><strong>Mathematisation</strong> of child’s thinking (NOT rote memorisation!)</td></tr>' +
          '</tbody></table>' +
          '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="CTET Pedagogy visual map showing Vygotsky ZPD rings, Bloom revised taxonomy pyramid, and Van Hiele geometry levels">' +
            '<rect x="6" y="6" width="628" height="208" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="29" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">CTET Pedagogy &amp; CDP — High-Yield Visual Map</text>' +
            '<rect x="16" y="42" width="194" height="126" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="113" y="59" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">Vygotsky’s ZPD Rings</text>' +
            '<circle cx="113" cy="109" r="44" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>' +
            '<circle cx="113" cy="109" r="30" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>' +
            '<circle cx="113" cy="109" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' +
            '<text x="113" y="77" text-anchor="middle" fill="#1e3a8a" font-size="7.6" font-weight="800">Cannot Yet</text>' +
            '<text x="113" y="92" text-anchor="middle" fill="#92400e" font-size="8.2" font-weight="900">ZPD</text>' +
            '<text x="113" y="112" text-anchor="middle" fill="#166534" font-size="7.6" font-weight="900">Alone</text>' +
            '<text x="113" y="162" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="800">Scaffolding = temp help (MKO)</text>' +
            '<rect x="223" y="42" width="194" height="126" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="320" y="59" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">Bloom’s Revised Pyramid</text>' +
            '<rect x="278" y="66" width="84" height="15" rx="4" fill="#dc2626"/><text x="320" y="77" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="800">6. Create</text>' +
            '<rect x="268" y="83" width="104" height="15" rx="4" fill="#ea580c"/><text x="320" y="94" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="800">5. Evaluate</text>' +
            '<rect x="258" y="100" width="124" height="15" rx="4" fill="#d97706"/><text x="320" y="111" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="800">4. Analyse</text>' +
            '<rect x="248" y="117" width="144" height="15" rx="4" fill="#2563eb"/><text x="320" y="128" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="800">3. Apply</text>' +
            '<rect x="238" y="134" width="164" height="15" rx="4" fill="#0d9488"/><text x="320" y="145" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="800">2. Understand</text>' +
            '<rect x="230" y="151" width="180" height="14" rx="4" fill="#16a34a"/><text x="320" y="161" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="800">1. Remember</text>' +
            '<rect x="430" y="42" width="194" height="126" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="1.4"/>' +
            '<text x="527" y="59" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">Van Hiele &amp; Assessment</text>' +
            '<text x="441" y="77" fill="#0f172a" font-size="9.5" font-weight="800">L0: Visualise (shape look)</text>' +
            '<text x="441" y="92" fill="#0f172a" font-size="9.5" font-weight="800">L1: Analyse (properties)</text>' +
            '<text x="441" y="107" fill="#0f172a" font-size="9.5" font-weight="800">L2: Informal Deduction</text>' +
            '<text x="441" y="122" fill="#0f172a" font-size="9.5" font-weight="800">L3: Formal Proof  |  L4: Rigor</text>' +
            '<line x1="441" y1="131" x2="612" y2="131" stroke="#86efac" stroke-width="1.2"/>' +
            '<text x="527" y="146" text-anchor="middle" fill="#166534" font-size="9.4" font-weight="800">Formative = FOR learning</text>' +
            '<text x="527" y="160" text-anchor="middle" fill="#1e3a8a" font-size="9.4" font-weight="800">Summative = OF learning</text>' +
            '<rect x="16" y="177" width="608" height="27" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<text x="320" y="195" text-anchor="middle" fill="#0f172a" font-size="9.6" font-weight="800">Dyslexia = Reading  |  Dyscalculia = Maths  |  Dysgraphia = Writing  |  Errors = Learning Window!</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Exam Trap / Speed Trick:</strong> In CTET MCQs, <strong>cut instantly</strong> any option saying <em>“rote memorisation”</em>, <em>“punishment/drill”</em>, <em>“segregation/labelling”</em>, or <em>“passive lecture”</em>. Pick <strong>child-centred exploration, real-life context, peer dialogue, and formative feedback</strong>!</div>' +
          checks([
            ['According to NCF 2005, what is the main goal of school maths?', 'Mathematisation of thinking!', 'Never rote memorisation or speed drills alone.']
          ]) +
        '</section>';
      }
    },

    /* 7. ENGLISH, GA, SST, SCIENCE */
    {
      match: /english|grammar|comprehension|synonym|antonym|idiom|vocabulary|sst|social|history|geography|polity|civics|economy|science|general\s*awareness|gk|culture|computer/i,
      badge: 'COMPETITIVE EXAM · STRATEGY VISUAL GUIDE',
      title: 'High-Accuracy Exam Study & Elimination Guide',
      subtitle: '50–50 Elimination Funnel SVG, grammar checks, keyword traps & timer pacing.',
      readTime: '5 min read',
      topics: ['Elimination SVG', 'Keyword Traps', 'Grammar Rules', 'Timer Pacing'],
      html: function () {
        return '' +
        '<section class="sr-sec"><div class="sr-sec-head"><span class="sr-num">1</span><div><h4>The 50–50 Elimination Funnel (SVG!)</h4></div></div>' +
          '<div class="sr-svg-box"><svg viewBox="0 0 640 105" width="100%" role="img" aria-label="50-50 elimination funnel from 4 options to 1 answer">' +
            '<rect x="20" y="26" width="150" height="52" rx="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="95" y="49" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="800">4 Options</text><text x="95" y="67" text-anchor="middle" fill="#b91c1c" font-size="11">25% blind chance</text>' +
            '<text x="190" y="57" text-anchor="middle" fill="#475569" font-size="18" font-weight="900">→</text>' +
            '<rect x="210" y="26" width="180" height="52" rx="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="300" y="49" text-anchor="middle" fill="#92400e" font-size="12.5" font-weight="800">Cut 2 Clearly Wrong</text><text x="300" y="67" text-anchor="middle" fill="#b45309" font-size="11">Jumps to 50% accuracy!</text>' +
            '<text x="410" y="57" text-anchor="middle" fill="#475569" font-size="18" font-weight="900">→</text>' +
            '<rect x="430" y="26" width="190" height="52" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="525" y="49" text-anchor="middle" fill="#166534" font-size="12.5" font-weight="800">Pick Best Match ✓</text><text x="525" y="67" text-anchor="middle" fill="#15803d" font-size="11">Check NOT / EXCEPT / ONLY</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-gold"><strong>⏱ Timer Strategy:</strong> Never stall over 35s on one MCQ. Always check <strong>Subject–Verb Agreement</strong>, <strong>Tense</strong>, and <strong>Prepositions</strong> first in English!</div>' +
          '<div class="sr-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 216" style="width:100%;max-width:640px;height:auto;display:block;margin:.6rem auto;border-radius:14px;" role="img" aria-label="English grammar checklist, negative marking expected value chart, and 3-pass exam strategy">' +
            '<rect x="6" y="6" width="628" height="204" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
            '<text x="320" y="29" text-anchor="middle" fill="#0f172a" font-size="13.5" font-weight="900">English, GA &amp; Accuracy — Exam Score Booster</text>' +
            '<rect x="16" y="42" width="194" height="122" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>' +
            '<text x="113" y="60" text-anchor="middle" fill="#1e3a8a" font-size="11.2" font-weight="800">English Error Checklist</text>' +
            '<text x="27" y="79" fill="#0f172a" font-size="9.4" font-weight="800">1. Each / Every + Sing. Verb</text>' +
            '<text x="27" y="96" fill="#0f172a" font-size="9.4" font-weight="800">2. Tense match across clauses</text>' +
            '<text x="27" y="113" fill="#0f172a" font-size="9.4" font-weight="800">3. Prepositions (in/on/at/by)</text>' +
            '<text x="27" y="130" fill="#0f172a" font-size="9.4" font-weight="800">4. Parallelism (and / or / but)</text>' +
            '<text x="27" y="147" fill="#1e3a8a" font-size="9.4" font-weight="800">5. Active↔Passive / Narration</text>' +
            '<rect x="223" y="42" width="194" height="122" rx="10" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.4"/>' +
            '<text x="320" y="60" text-anchor="middle" fill="#92400e" font-size="11.2" font-weight="800">Negative Marking EV</text>' +
            '<text x="320" y="78" text-anchor="middle" fill="#0f172a" font-size="9.3" font-weight="700">Expected marks per guess:</text>' +
            '<text x="234" y="97" fill="#0f172a" font-size="9.2" font-weight="800">50–50 SSC (+1/−0.25)</text>' +
            '<rect x="234" y="101" width="128" height="11" rx="4" fill="#16a34a"/>' +
            '<text x="366" y="110" fill="#166534" font-size="9" font-weight="900">+0.38</text>' +
            '<text x="234" y="125" fill="#0f172a" font-size="9.2" font-weight="800">50–50 RRB (+1/−0.33)</text>' +
            '<rect x="234" y="129" width="112" height="11" rx="4" fill="#2563eb"/>' +
            '<text x="350" y="138" fill="#1e3a8a" font-size="9" font-weight="900">+0.33</text>' +
            '<text x="234" y="153" fill="#0f172a" font-size="9.2" font-weight="800">Blind 25% (RRB): EV = 0.00!</text>' +
            '<rect x="430" y="42" width="194" height="122" rx="10" fill="#dcfce7" stroke="#86efac" stroke-width="1.4"/>' +
            '<text x="527" y="60" text-anchor="middle" fill="#166534" font-size="11.2" font-weight="800">3-Pass Paper Strategy</text>' +
            '<rect x="442" y="70" width="170" height="24" rx="6" fill="#16a34a"/>' +
            '<text x="527" y="86" text-anchor="middle" fill="#ffffff" font-size="9.6" font-weight="800">Pass 1: Sure Easy Qs (&lt;25s)</text>' +
            '<rect x="442" y="100" width="170" height="24" rx="6" fill="#d97706"/>' +
            '<text x="527" y="116" text-anchor="middle" fill="#ffffff" font-size="9.6" font-weight="800">Pass 2: 50–50 &amp; Quick Calc</text>' +
            '<rect x="442" y="130" width="170" height="24" rx="6" fill="#2563eb"/>' +
            '<text x="527" y="146" text-anchor="middle" fill="#ffffff" font-size="9.6" font-weight="800">Pass 3: Flagged Review Only</text>' +
            '<rect x="16" y="173" width="608" height="27" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<text x="320" y="191" text-anchor="middle" fill="#0f172a" font-size="10.1" font-weight="800">Extreme Words Alert: ALWAYS / NEVER / ONLY / ALL → re-read!   |   Circle NOT / EXCEPT / INCORRECT first</text>' +
          '</svg></div>' +
          '<div class="sr-callout is-red"><strong>⚠️ Exam Trap / Speed Trick:</strong> With <strong>neither…nor / either…or</strong>, the verb agrees with the <strong>nearest subject</strong>! In GA/SST/Science, ALWAYS underline <strong>NOT / EXCEPT / INCORRECT / FALSE</strong> — half of silly mistakes happen from skipping one negative word.</div>' +
        '</section>';
      }
    }
  ]);
})();
