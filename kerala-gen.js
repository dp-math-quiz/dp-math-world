/* DP MATH WORLD — Unlimited Verified Maths Generator
 * Generates brand-new questions every time for:
 *  1) Kerala PSC LD Clerk (Maths & Mental Ability — Malayalam)
 *  2) Kerala SCERT Class 9 (English Medium & Malayalam Medium)
 *  3) Kerala SSLC (English Medium & Malayalam Medium)
 */
(function () {
  'use strict';

  function rInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function makeOpts(ans, suffix, isFloat) {
    var set = [ans];
    var fmt = function (v) { return (isFloat ? String(v) : String(v)) + (suffix || ''); };
    var deltas = [1, -1, 2, -2, 3, -3, 4, 5, -5, 10, -10];
    while (set.length < 4) {
      var cand = ans + pick(deltas);
      if (cand >= 0 && set.indexOf(cand) === -1) set.push(cand);
    }
    // Fisher-Yates shuffle
    for (var i = set.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = set[i]; set[i] = set[j]; set[j] = tmp;
    }
    return { o: set.map(fmt), a: set.indexOf(ans) };
  }

  function genPscMath() {
    var t = rInt(1, 9);
    if (t === 1) {
      var p = pick([10, 15, 20, 25, 30, 40, 50, 75]);
      var base = rInt(2, 18) * 20;
      var ans = (base * p) / 100;
      var op = makeOpts(ans, '');
      return { q: base + '-ന്റെ ' + p + '% എത്രയാണ്?', o: op.o, a: op.a, e: base + ' × ' + p + ' / 100 = ' + ans + '.' };
    }
    if (t === 2) {
      var cp = rInt(2, 12) * 100;
      var pct = pick([10, 15, 20, 25, 30]);
      var sp = cp + (cp * pct) / 100;
      var op2 = makeOpts(pct, '%');
      return { q: 'ഒരു സാധനം ₹' + cp + '-ന് വാങ്ങി ₹' + sp + '-ന് വിറ്റാൽ ലാഭശതമാനം എത്ര?', o: op2.o, a: op2.a, e: 'ലാഭം = ₹' + (sp - cp) + '; ലാഭശതമാനം = (' + (sp - cp) + ' / ' + cp + ') × 100 = ' + pct + '%.' };
    }
    if (t === 3) {
      var P = rInt(1, 8) * 1000;
      var R = pick([5, 6, 8, 10, 12]);
      var T = rInt(2, 4);
      var si = (P * R * T) / 100;
      var op3 = makeOpts(si, '');
      return { q: '₹' + P + '-ന് വർഷം ' + R + '% നിരക്കിൽ ' + T + ' വർഷത്തെ സാധാരണ പലിശ (SI) എത്ര രൂപ?', o: op3.o.map(function (x) { return '₹' + x; }), a: op3.a, e: 'SI = (' + P + ' × ' + R + ' × ' + T + ') / 100 = ₹' + si + '.' };
    }
    if (t === 4) {
      var k = rInt(2, 12);
      var spd = k * 18;
      var ms = k * 5;
      var op4 = makeOpts(ms, ' m/s');
      return { q: spd + ' km/h എന്ന വേഗത m/s-ൽ എത്രയാണ്?', o: op4.o, a: op4.a, e: spd + ' × (5 / 18) = ' + ms + ' m/s.' };
    }
    if (t === 5) {
      var n = rInt(10, 30);
      var sum = (n * (n + 1)) / 2;
      var op5 = makeOpts(sum, '');
      return { q: '1 മുതൽ ' + n + ' വരെയുള്ള എണ്ണൽ സംഖ്യകളുടെ തുക എത്ര?', o: op5.o, a: op5.a, e: 'n(n+1)/2 = ' + n + ' × ' + (n + 1) + ' / 2 = ' + sum + '.' };
    }
    if (t === 6) {
      var a1 = rInt(2, 9), d1 = rInt(2, 7), step = rInt(2, 4);
      var s = [a1];
      for (var i = 1; i < 5; i++) s.push(s[i - 1] + d1 + (i - 1) * step);
      var ans6 = s[4] + d1 + 4 * step;
      var op6 = makeOpts(ans6, '');
      return { q: s.join(', ') + ', ? — അടുത്ത സംഖ്യ ഏത്?', o: op6.o, a: op6.a, e: 'വ്യത്യാസം ഓരോ തവണയും +' + step + ' വീതം കൂടുന്നു; ' + s[4] + ' + ' + (d1 + 4 * step) + ' = ' + ans6 + '.' };
    }
    if (t === 7) {
      var r1 = rInt(2, 5), r2 = rInt(3, 7);
      while (r2 === r1) r2 = rInt(2, 7);
      var unit = rInt(3, 12) * 20;
      var total = (r1 + r2) * unit;
      var big = Math.max(r1, r2) * unit;
      var op7 = makeOpts(big, '');
      return { q: '₹' + total + ' എന്ന തുക ' + r1 + ' : ' + r2 + ' അനുപാതത്തിൽ വിഭജിച്ചാൽ വലിയ ഓഹരി എത്ര?', o: op7.o.map(function (x) { return '₹' + x; }), a: op7.a, e: 'ആകെ ഭാഗങ്ങൾ = ' + (r1 + r2) + '; ഒരു ഭാഗം = ₹' + unit + '; വലിയ ഓഹരി = ₹' + big + '.' };
    }
    if (t === 8) {
      var cnt = rInt(4, 9), avg = rInt(12, 35);
      var tot = cnt * avg;
      var op8 = makeOpts(tot, '');
      return { q: cnt + ' സംഖ്യകളുടെ ശരാശരി ' + avg + ' ആയാൽ അവയുടെ ആകെ തുക എത്ര?', o: op8.o, a: op8.a, e: 'തുക = ശരാശരി × എണ്ണം = ' + avg + ' × ' + cnt + ' = ' + tot + '.' };
    }
    var pairs = [[6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [15, 30, 10], [8, 24, 6]];
    var pr = pick(pairs);
    var op9 = makeOpts(pr[2], ' ദിവസം');
    return { q: 'A ഒരു ജോലി ' + pr[0] + ' ദിവസത്തിലും B ' + pr[1] + ' ദിവസത്തിലും തീർക്കും. ഇരുവരും ചേർന്നാൽ എത്ര ദിവസം?', o: op9.o, a: op9.a, e: '(' + pr[0] + ' × ' + pr[1] + ') / (' + pr[0] + ' + ' + pr[1] + ') = ' + pr[2] + ' ദിവസം.' };
  }

  function genClass9(isMl) {
    var t = rInt(1, 5);
    if (t === 1) {
      var x = rInt(5, 16), y = rInt(1, x - 2);
      var s = x + y, df = x - y;
      var op = makeOpts(x, '');
      return {
        q: isMl ? 'x + y = ' + s + ', x − y = ' + df + ' ആയാൽ x-ന്റെ വില എത്ര?' : 'If x + y = ' + s + ' and x − y = ' + df + ', find x.',
        o: op.o, a: op.a,
        e: isMl ? 'കൂട്ടിയാൽ 2x = ' + (s + df) + ' ⇒ x = ' + x + '.' : 'Adding both: 2x = ' + (s + df) + ' ⇒ x = ' + x + '.'
      };
    }
    if (t === 2) {
      var a = rInt(2, 9), x2 = rInt(2, 7);
      var ans = x2 * x2 + 2 * a * x2;
      var op2 = makeOpts(ans, '');
      return {
        q: isMl ? 'p(x) = x² + ' + (2 * a) + 'x ആയാൽ p(' + x2 + ') കാണുക.' : 'If p(x) = x² + ' + (2 * a) + 'x, find p(' + x2 + ').',
        o: op2.o, a: op2.a,
        e: 'p(' + x2 + ') = ' + (x2 * x2) + ' + ' + (2 * a * x2) + ' = ' + ans + '.'
      };
    }
    if (t === 3) {
      var ba = rInt(4, 15) * 2, h = rInt(3, 12);
      var v = ba * h;
      var op3 = makeOpts(v, isMl ? ' ഘ.സെ.മീ.' : ' cm³');
      return {
        q: isMl ? 'പാദപരപ്പളവ് ' + ba + ' ച.സെ.മീ., ഉയരം ' + h + ' സെ.മീ. ആയ പ്രിസത്തിന്റെ വ്യാപ്തം എത്ര?' : 'Find the volume of a prism with base area ' + ba + ' cm² and height ' + h + ' cm.',
        o: op3.o, a: op3.a,
        e: (isMl ? 'വ്യാപ്തം = പാദപരപ്പളവ് × ഉയരം = ' : 'Volume = Base Area × Height = ') + ba + ' × ' + h + ' = ' + v + (isMl ? ' ഘ.സെ.മീ.' : ' cm³.')
      };
    }
    if (t === 4) {
      var m = rInt(2, 8), xA = rInt(2, 6), xB = rInt(xA + 2, xA + 7);
      var yB = m * xB;
      var op4 = makeOpts(yB, '');
      return {
        q: isMl ? 'y, x-ന് നേരനുപാതത്തിലാണ്. x = ' + xA + ' ആകുമ്പോൾ y = ' + (m * xA) + ' ആയാൽ x = ' + xB + ' ആകുമ്പോൾ y?' : 'If y ∝ x and y = ' + (m * xA) + ' when x = ' + xA + ', find y when x = ' + xB + '.',
        o: op4.o, a: op4.a,
        e: 'k = y/x = ' + m + ' ⇒ y = ' + m + ' × ' + xB + ' = ' + yB + '.'
      };
    }
    var m1 = rInt(10, 25), k5 = rInt(1, 5);
    var vals = [m1 - 2 * k5, m1 - k5, m1, m1 + k5, m1 + 2 * k5];
    var op5 = makeOpts(m1, '');
    return {
      q: isMl ? vals.join(', ') + ' എന്നിവയുടെ മാധ്യം എത്ര?' : 'Find the arithmetic mean of ' + vals.join(', ') + '.',
      o: op5.o, a: op5.a,
      e: (isMl ? 'തുക = ' : 'Sum = ') + (m1 * 5) + '; ' + (isMl ? 'മാധ്യം = ' : 'Mean = ') + (m1 * 5) + ' / 5 = ' + m1 + '.'
    };
  }

  function genSslc(isMl) {
    var t = rInt(1, 6);
    if (t === 1) {
      var a = rInt(2, 12), d = rInt(2, 8), n = rInt(8, 16);
      var ans = a + (n - 1) * d;
      var op = makeOpts(ans, '');
      return {
        q: isMl ? a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', … എന്ന സമാന്തരശ്രേണിയുടെ ' + n + '-ാം പദം കാണുക.' : 'Find the ' + n + 'th term of the AP: ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', …',
        o: op.o, a: op.a,
        e: 'xₙ = x₁ + (n−1)d = ' + a + ' + ' + (n - 1) + '×' + d + ' = ' + ans + '.'
      };
    }
    if (t === 2) {
      var cAng = rInt(2, 14) * 10;
      var ins = cAng / 2;
      var op2 = makeOpts(ins, '°');
      return {
        q: isMl ? 'ഒരു ചാപത്തിന്റെ കേന്ദ്രകോൺ ' + cAng + '° ആയാൽ മറുചാപത്തിലുണ്ടാകുന്ന കോൺ എത്ര?' : 'If the central angle of an arc is ' + cAng + '°, what is the angle on the remaining circle?',
        o: op2.o, a: op2.a,
        e: isMl ? 'മറുചാപത്തിലെ കോൺ = ' + cAng + '° / 2 = ' + ins + '°.' : 'Inscribed angle = ' + cAng + '° / 2 = ' + ins + '°.'
      };
    }
    if (t === 3) {
      var r1 = rInt(2, 7), r2 = rInt(r1 + 1, 9);
      var b = -(r1 + r2), c = r1 * r2;
      var op3 = makeOpts(r1 + r2, '');
      return {
        q: isMl ? 'x² − ' + (r1 + r2) + 'x + ' + c + ' = 0 എന്ന രണ്ടാംകൃതി സമവാക്യത്തിന്റെ പരിഹാരങ്ങളുടെ തുക എത്ര?' : 'Find the sum of the roots of x² − ' + (r1 + r2) + 'x + ' + c + ' = 0.',
        o: op3.o, a: op3.a,
        e: isMl ? 'പരിഹാരങ്ങൾ ' + r1 + '-ഉം ' + r2 + '-ഉം ⇒ തുക = ' + (-b) + '.' : 'Roots are ' + r1 + ' and ' + r2 + ' ⇒ Sum = ' + (-b) + '.'
      };
    }
    if (t === 4) {
      var triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
      var tr = pick(triples);
      var op4 = makeOpts(tr[2], isMl ? ' സെ.മീ.' : ' cm');
      return {
        q: isMl ? 'ആരം ' + tr[0] + ' സെ.മീ., ഉയരം ' + tr[1] + ' സെ.മീ. ആയ വൃത്തസ്തൂപികയുടെ ചെരിവുയരം എത്ര?' : 'Find the slant height of a cone with radius ' + tr[0] + ' cm and height ' + tr[1] + ' cm.',
        o: op4.o, a: op4.a,
        e: 'l = √(' + tr[0] + '² + ' + tr[1] + '²) = ' + tr[2] + (isMl ? ' സെ.മീ.' : ' cm.')
      };
    }
    if (t === 5) {
      var x1 = rInt(0, 6), y1 = rInt(0, 6), x2 = x1 + rInt(1, 5) * 2, y2 = y1 + rInt(1, 5) * 2;
      var sl = (y2 - y1) / (x2 - x1);
      var m = rInt(2, 6);
      var y2b = y1 + m * (x2 - x1);
      var op5 = makeOpts(m, '');
      return {
        q: isMl ? '(' + x1 + ', ' + y1 + '), (' + x2 + ', ' + y2b + ') എന്നിവയെ യോജിപ്പിക്കുന്ന വരയുടെ ചരിവ് (Slope) എത്ര?' : 'Find the slope of the line joining (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2b + ').',
        o: op5.o, a: op5.a,
        e: 'm = (' + y2b + ' − ' + y1 + ') / (' + x2 + ' − ' + x1 + ') = ' + m + '.'
      };
    }
    var angA = rInt(4, 12) * 10;
    var angB = 180 - angA;
    var op6 = makeOpts(angB, '°');
    return {
      q: isMl ? 'ചക്രീയ ചതുർഭുജം ABCD-യിൽ ∠A = ' + angA + '° ആയാൽ ∠C എത്ര?' : 'In cyclic quadrilateral ABCD, if ∠A = ' + angA + '°, find ∠C.',
      o: op6.o, a: op6.a,
      e: isMl ? 'എതിർകോണുകളുടെ തുക 180° ⇒ ∠C = 180° − ' + angA + '° = ' + angB + '°.' : 'Opposite angles sum to 180° ⇒ ∠C = 180° − ' + angA + '° = ' + angB + '°.'
    };
  }

  window.KERALA_GEN = {
    pscMathBatch: function (n) { var out = []; for (var i = 0; i < (n || 10); i++) out.push(genPscMath()); return out; },
    scertBatch: function (grade, isMl, n) {
      var out = [];
      for (var i = 0; i < (n || 10); i++) out.push(grade === 'sslc' ? genSslc(isMl) : genClass9(isMl));
      return out;
    }
  };
})();
