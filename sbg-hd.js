/* DP MATH WORLD — Strong Base Maths HD Arcade Engine (sbg-hd.js)
 * Zero-dependency HiDPI Canvas particle FX, ambient animations,
 * floating combo popups, micro camera shake, and layered Web Audio SFX.
 * Respects prefers-reduced-motion automatically.
 */
(function (global) {
  'use strict';

  var activeLoop = null;
  var particles = [];
  var ripples = [];
  var ambientStars = [];
  var clouds = [];
  var currentCanvas = null;
  var currentArena = null;
  var currentMode = null;
  var rocketBlasting = false;
  var lastTs = 0;

  function reducedMotion() {
    return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function soundOn() {
    try { return localStorage.getItem('dpStrongBaseSound') !== 'off'; } catch (e) { return true; }
  }

  function getAudioCtx() {
    if (global.sbgAudioCtx) return global.sbgAudioCtx;
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    global.sbgAudioCtx = new AC();
    return global.sbgAudioCtx;
  }

  function tone(ctx, freq, at, dur, type, vol, slideTo) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.setValueAtTime(freq, at);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), at + dur);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol || 0.16, at + Math.min(0.025, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(at);
    o.stop(at + dur + 0.04);
  }

  function noiseBurst(ctx, at, dur, freq, q, vol) {
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(freq, at);
    filt.Q.setValueAtTime(q || 1.2, at);
    var g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.14, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(ctx.destination);
    src.start(at);
    src.stop(at + dur + 0.03);
  }

  function playSound(kind, streak) {
    if (!soundOn()) return;
    try {
      var ctx = getAudioCtx();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      var t = ctx.currentTime + 0.01;
      var boost = Math.min(5, Math.max(0, (streak || 1) - 1));
      var pitch = Math.pow(1.06, boost);

      if (kind === 'frog-jump') {
        tone(ctx, 210, t, 0.16, 'sine', 0.18, 520);
        tone(ctx, 320, t + 0.03, 0.14, 'triangle', 0.10, 640);
      } else if (kind === 'frog-splash') {
        noiseBurst(ctx, t, 0.24, 980, 1.4, 0.16);
        tone(ctx, 420 * pitch, t + 0.04, 0.12, 'sine', 0.12, 260);
        if (streak > 0) {
          [523, 659, 784].forEach(function (f, i) {
            tone(ctx, f * pitch, t + 0.08 + i * 0.07, 0.22, 'triangle', 0.13);
          });
        }
      } else if (kind === 'catch-apple') {
        tone(ctx, 160, t, 0.09, 'sine', 0.16, 95);
        tone(ctx, 560 * pitch, t + 0.02, 0.16, 'triangle', 0.17);
        tone(ctx, 840 * pitch, t + 0.09, 0.22, 'triangle', 0.17);
      } else if (kind === 'rocket-blast') {
        noiseBurst(ctx, t, 0.62, 420, 0.7, 0.22);
        tone(ctx, 110, t, 0.35, 'sawtooth', 0.06, 220);
        [440, 554, 659, 880].forEach(function (f, i) {
          tone(ctx, f * pitch, t + 0.08 + i * 0.08, 0.3, 'triangle', 0.12);
        });
      } else if (kind === 'balloon-pop') {
        noiseBurst(ctx, t, 0.08, 1800, 1.2, 0.25);
        tone(ctx, 420 * pitch, t, 0.07, 'sine', 0.16, 120);
        if (streak > 0) {
          [587, 784, 988].forEach(function (f, i) {
            tone(ctx, f * pitch, t + 0.06 + i * 0.06, 0.2, 'triangle', 0.13);
          });
        }
      } else if (kind === 'coin-clink') {
        tone(ctx, 1318 * pitch, t, 0.18, 'sine', 0.15);
        tone(ctx, 1760 * pitch, t + 0.06, 0.28, 'sine', 0.14);
        tone(ctx, 2093 * pitch, t + 0.13, 0.34, 'triangle', 0.12);
      } else if (kind === 'laser-hit') {
        tone(ctx, 1080, t, 0.14, 'sawtooth', 0.09, 240);
        if (streak > 0) {
          tone(ctx, 784 * pitch, t + 0.08, 0.2, 'triangle', 0.15);
          tone(ctx, 1046 * pitch, t + 0.15, 0.26, 'triangle', 0.15);
        }
      } else if (kind === 'ka-ching') {
        noiseBurst(ctx, t, 0.08, 2800, 2.0, 0.14);
        tone(ctx, 1397 * pitch, t + 0.04, 0.25, 'sine', 0.17);
        tone(ctx, 1760 * pitch, t + 0.10, 0.35, 'triangle', 0.16);
        tone(ctx, 2093 * pitch, t + 0.18, 0.42, 'sine', 0.13);
      } else if (kind === 'tap-pop') {
        tone(ctx, 523 * pitch, t, 0.14, 'triangle', 0.16);
        tone(ctx, 659 * pitch, t + 0.07, 0.20, 'triangle', 0.16);
        tone(ctx, 784 * pitch, t + 0.14, 0.28, 'sine', 0.14);
      } else if (kind === 'combo') {
        [587, 740, 880, 1175].forEach(function (f, i) {
          tone(ctx, f, t + i * 0.07, 0.24, 'triangle', 0.15);
        });
      } else if (kind === 'wrong') {
        tone(ctx, 250, t, 0.18, 'sine', 0.11, 200);
        tone(ctx, 195, t + 0.13, 0.24, 'sine', 0.10, 155);
      }
    } catch (e) {}
  }

  function ensureCanvas(arena) {
    if (!arena) return null;
    var c = arena.querySelector('.sbg-hd-canvas');
    if (!c) {
      c = document.createElement('canvas');
      c.className = 'sbg-hd-canvas';
      c.setAttribute('aria-hidden', 'true');
      arena.appendChild(c);
    }
    var r = arena.getBoundingClientRect();
    var w = Math.max(100, Math.round(r.width || arena.clientWidth || 400));
    var h = Math.max(100, Math.round(r.height || arena.clientHeight || 400));
    var dpr = Math.min(2, global.devicePixelRatio || 1);
    if (c.width !== w * dpr || c.height !== h * dpr) {
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = w + 'px';
      c.style.height = h + 'px';
    }
    return { canvas: c, ctx: c.getContext('2d'), w: w, h: h, dpr: dpr };
  }

  function seedAmbient(mode) {
    ambientStars = [];
    clouds = [];
    if (mode === 'rocket') {
      for (var i = 0; i < 65; i++) {
        ambientStars.push({
          x: Math.random(),
          y: Math.random(),
          r: 0.7 + Math.random() * 1.9,
          spd: 0.015 + Math.random() * 0.055,
          ph: Math.random() * Math.PI * 2,
          col: ['#ffffff', '#fef08a', '#bae6fd', '#fde68a'][i % 4]
        });
      }
    } else if (mode === 'catch' || mode === 'frog' || mode === 'balloon') {
      for (var k = 0; k < 5; k++) {
        clouds.push({
          x: (k / 5) + Math.random() * 0.12,
          y: mode === 'balloon' ? (0.09 + (k % 3) * 0.12) : (mode === 'frog' ? (0.08 + (k % 3) * 0.075) : (0.07 + (k % 3) * 0.08)),
          s: 0.75 + (k % 3) * 0.25,
          spd: 0.008 + (k % 2) * 0.006
        });
      }
    } else if (mode === 'treasure' || mode === 'shoot' || mode === 'tap' || mode === 'shop') {
      for (var j = 0; j < 44; j++) {
        ambientStars.push({
          x: Math.random(),
          y: Math.random(),
          r: 0.9 + Math.random() * 2.2,
          spd: 0.01 + Math.random() * 0.025,
          ph: Math.random() * Math.PI * 2,
          col: mode === 'treasure' || mode === 'shop'
            ? ['#fde047', '#facc15', '#fef9c3', '#fb923c'][j % 4]
            : mode === 'tap'
            ? ['#f472b6', '#38bdf8', '#fde047', '#4ade80'][j % 4]
            : ['#38bdf8', '#22d3ee', '#a78bfa', '#f472b6'][j % 4]
        });
      }
    }
  }

  function drawStar(ctx, x, y, r, color, alpha, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.fillStyle = color;
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 === 0 ? r : r * 0.44;
      var ang = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCloud(ctx, x, y, s, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.arc(22, -7, 26, 0, Math.PI * 2);
    ctx.arc(46, 0, 20, 0, Math.PI * 2);
    ctx.arc(22, 6, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function spawnStars(x, y, count) {
    if (reducedMotion()) return;
    var palette = ['#fde047', '#facc15', '#ffffff', '#38bdf8', '#fb923c', '#4ade80'];
    for (var i = 0; i < (count || 22); i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 75 + Math.random() * 210;
      particles.push({
        kind: i % 3 === 0 ? 'dot' : 'star',
        x: x, y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 70,
        g: 360,
        r: 4 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 8,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.45,
        col: palette[i % palette.length]
      });
    }
  }

  function spawnSplash(x, y, count) {
    if (reducedMotion()) return;
    ripples.push({ x: x, y: y, r: 8, maxR: 72, life: 0, maxLife: 0.72, col: '#e0f2fe' });
    ripples.push({ x: x, y: y, r: 4, maxR: 48, life: 0, maxLife: 0.52, col: '#bae6fd' });
    for (var i = 0; i < (count || 18); i++) {
      var ang = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
      var spd = 95 + Math.random() * 195;
      particles.push({
        kind: 'drop',
        x: x + (Math.random() - 0.5) * 26,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        g: 490,
        r: 3 + Math.random() * 5,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        col: i % 2 === 0 ? '#e0f2fe' : '#67e8f9'
      });
    }
  }

  function spawnAppleBurst(x, y, isRight) {
    if (reducedMotion()) return;
    if (isRight) {
      ripples.push({ x: x, y: y, r: 10, maxR: 88, life: 0, maxLife: 0.55, col: '#fde047' });
      var cols = ['#fde047', '#fb7185', '#ef4444', '#ffffff', '#4ade80'];
      for (var i = 0; i < 24; i++) {
        var ang = Math.random() * Math.PI * 2;
        var spd = 80 + Math.random() * 200;
        particles.push({
          kind: i % 2 === 0 ? 'star' : 'dot',
          x: x, y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 65,
          g: 320,
          r: 3.5 + Math.random() * 6,
          rot: Math.random() * 6,
          vrot: (Math.random() - 0.5) * 9,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.35,
          col: cols[i % cols.length]
        });
      }
    } else {
      spawnPoof(x, y);
    }
  }

  function spawnPoof(x, y) {
    if (reducedMotion()) return;
    for (var i = 0; i < 10; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 35 + Math.random() * 65;
      particles.push({
        kind: 'smoke',
        x: x, y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        g: -15,
        r: 7 + Math.random() * 8,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.25,
        col: '#fed7aa'
      });
    }
  }

  function emitRocketPlume(arena, blasting) {
    if (!arena || reducedMotion()) return;
    var ship = arena.querySelector('.sbg-rk-ship');
    if (!ship) return;
    var ar = arena.getBoundingClientRect();
    var sr = ship.getBoundingClientRect();
    var x = sr.left - ar.left + sr.width * 0.5;
    var y = sr.top - ar.top + sr.height * 0.80;
    var n = blasting ? 4 : 1;
    for (var i = 0; i < n; i++) {
      var isSmoke = blasting ? (i % 2 === 1) : (Math.random() < 0.55);
      particles.push({
        kind: isSmoke ? 'smoke' : 'dot',
        x: x + (Math.random() - 0.5) * (blasting ? 22 : 10),
        y: y + Math.random() * 6,
        vx: (Math.random() - 0.5) * (blasting ? 78 : 24),
        vy: (blasting ? 150 : 65) + Math.random() * (blasting ? 160 : 50),
        g: isSmoke ? -40 : 40,
        r: isSmoke ? (blasting ? 12 + Math.random() * 14 : 6 + Math.random() * 6) : (3 + Math.random() * 5),
        life: 0,
        maxLife: isSmoke ? (blasting ? 0.72 : 0.45) : (blasting ? 0.36 : 0.22),
        col: isSmoke ? (blasting ? '#e2e8f0' : '#cbd5e1') : ['#fef08a', '#fb923c', '#ef4444'][i % 3]
      });
    }
  }

  function popup(arena, xPct, yPct, text, toneName) {
    if (!arena) return;
    var el = document.createElement('div');
    el.className = 'sbg-hd-popup is-' + (toneName || 'gold');
    el.textContent = text;
    el.style.left = xPct + '%';
    el.style.top = yPct + '%';
    arena.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1050);
  }

  function shake(arena, hard) {
    if (!arena || reducedMotion()) return;
    var cls = hard ? 'sbg-hd-shake-hard' : 'sbg-hd-shake';
    arena.classList.remove('sbg-hd-shake', 'sbg-hd-shake-hard');
    void arena.offsetWidth;
    arena.classList.add(cls);
    setTimeout(function () { arena.classList.remove(cls); }, 420);
  }

  function stop() {
    if (activeLoop) {
      cancelAnimationFrame(activeLoop);
      activeLoop = null;
    }
    particles = [];
    ripples = [];
    currentArena = null;
    currentCanvas = null;
    currentMode = null;
    rocketBlasting = false;
  }

  function frame(ts) {
    if (!currentArena || !document.body.contains(currentArena)) {
      stop();
      return;
    }
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    var info = ensureCanvas(currentArena);
    if (!info) { stop(); return; }
    var ctx = info.ctx, w = info.w, h = info.h, dpr = info.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // 1. Ambient Layer
    if (currentMode === 'rocket') {
      var speedMul = rocketBlasting ? 5.2 : 1;
      for (var s = 0; s < ambientStars.length; s++) {
        var st = ambientStars[s];
        st.y += st.spd * speedMul * dt;
        if (st.y > 1.03) { st.y = -0.02; st.x = Math.random(); }
        var tw = 0.45 + 0.55 * Math.sin(ts * 0.004 + st.ph);
        var sx = st.x * w, sy = st.y * h;
        if (rocketBlasting) {
          ctx.save();
          ctx.strokeStyle = st.col;
          ctx.globalAlpha = tw * 0.85;
          ctx.lineWidth = st.r * 0.9;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx, sy - 16 - st.r * 10);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = tw;
          ctx.fillStyle = st.col;
          ctx.beginPath();
          ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      if (!reducedMotion()) emitRocketPlume(currentArena, rocketBlasting);
    } else if (currentMode === 'catch' || currentMode === 'frog' || currentMode === 'balloon') {
      for (var c = 0; c < clouds.length; c++) {
        var cl = clouds[c];
        cl.x += cl.spd * dt;
        if (cl.x > 1.18) cl.x = -0.18;
        drawCloud(ctx, cl.x * w, cl.y * h, cl.s, currentMode === 'frog' ? 0.62 : 0.72);
      }
      if (currentMode === 'frog') {
        // gentle pond shimmer highlights
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        for (var lw = 0; lw < 6; lw++) {
          var py = h * (0.45 + lw * 0.088);
          var px = ((ts * 0.02 + lw * 173) % (w + 140)) - 70;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + 42 + (lw % 2) * 24, py);
          ctx.stroke();
        }
        ctx.restore();
      }
    } else if (currentMode === 'treasure' || currentMode === 'shoot' || currentMode === 'tap' || currentMode === 'shop') {
      for (var m = 0; m < ambientStars.length; m++) {
        var mo = ambientStars[m];
        mo.y -= mo.spd * dt;
        if (mo.y < -0.02) { mo.y = 1.02; mo.x = Math.random(); }
        var alM = 0.25 + 0.75 * Math.abs(Math.sin(ts * 0.003 + mo.ph));
        ctx.save();
        ctx.globalAlpha = alM;
        ctx.fillStyle = mo.col;
        ctx.beginPath();
        ctx.arc(mo.x * w, mo.y * h, mo.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 2. Expanding Ripples / Shockwaves
    for (var ri = ripples.length - 1; ri >= 0; ri--) {
      var rp = ripples[ri];
      rp.life += dt;
      if (rp.life >= rp.maxLife) { ripples.splice(ri, 1); continue; }
      var pr = rp.life / rp.maxLife;
      var rad = rp.r + (rp.maxR - rp.r) * (1 - Math.pow(1 - pr, 2));
      ctx.save();
      ctx.strokeStyle = rp.col;
      ctx.globalAlpha = (1 - pr) * 0.85;
      ctx.lineWidth = 3.5 * (1 - pr) + 0.8;
      ctx.beginPath();
      if (currentMode === 'frog') ctx.ellipse(rp.x, rp.y, rad, rad * 0.34, 0, 0, Math.PI * 2);
      else ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Particles
    for (var pi = particles.length - 1; pi >= 0; pi--) {
      var p = particles[pi];
      p.life += dt;
      if (p.life >= p.maxLife) { particles.splice(pi, 1); continue; }
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      var al = 1 - p.life / p.maxLife;
      if (p.kind === 'star') {
        p.rot += (p.vrot || 3) * dt;
        drawStar(ctx, p.x, p.y, p.r * (0.65 + 0.35 * al), p.col, al, p.rot);
      } else if (p.kind === 'smoke') {
        ctx.save();
        ctx.globalAlpha = al * 0.42;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 + (1 - al) * 0.9), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalAlpha = al;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    activeLoop = requestAnimationFrame(frame);
  }

  function mount(mode, arena, celebrate, streak) {
    if (!arena) return;
    var same = (currentArena === arena && currentMode === mode);
    if (!same) {
      stop();
      currentArena = arena;
      currentMode = mode;
      seedAmbient(mode);
      lastTs = 0;
    }
    rocketBlasting = (mode === 'rocket' && !!celebrate);
    var info = ensureCanvas(arena);
    currentCanvas = info ? info.canvas : null;

    if (!activeLoop && !reducedMotion()) {
      activeLoop = requestAnimationFrame(frame);
    }

    if (celebrate && info) {
      if (mode === 'rocket') {
        var ship = arena.querySelector('.sbg-rk-ship');
        var sr = ship ? ship.getBoundingClientRect() : null;
        var ar = arena.getBoundingClientRect();
        var bx = sr ? (sr.left - ar.left + sr.width * 0.5) : info.w * 0.5;
        var by = sr ? (sr.top - ar.top + sr.height * 0.4) : info.h * 0.45;
        spawnStars(bx, by, 28);
        shake(arena, true);
        popup(arena, 50, 26, streak >= 2 ? ('BOOST ×' + streak + '! 🚀') : 'BLAST OFF! 🚀', 'gold');
        playSound('rocket-blast', streak);
      } else if (mode === 'frog') {
        var frog = arena.querySelector('.sbg-frog-sprite');
        var fr = frog ? frog.getBoundingClientRect() : null;
        var far = arena.getBoundingClientRect();
        var fx = fr ? (fr.left - far.left + fr.width * 0.5) : info.w * 0.5;
        var fy = fr ? (fr.bottom - far.top - 10) : info.h * 0.72;
        spawnSplash(fx, fy, 20);
        spawnStars(fx, fy - 35, 18);
        popup(arena, Math.min(82, Math.max(18, (fx / info.w) * 100)), 22,
          streak >= 2 ? ('COMBO ×' + streak + '! 🐸') : 'SPLASH! ⭐', 'mint');
        if (streak >= 2) playSound('combo', streak);
      } else if (mode === 'catch') {
        var basket = arena.querySelector('#sbgBasket');
        var br = basket ? basket.getBoundingClientRect() : null;
        var bar = arena.getBoundingClientRect();
        var cx = br ? (br.left - bar.left + br.width * 0.5) : info.w * 0.5;
        var cy = br ? (br.top - bar.top + 48) : info.h * 0.65;
        spawnAppleBurst(cx, cy, true);
        popup(arena, Math.min(82, Math.max(18, (cx / info.w) * 100)), 28,
          streak >= 2 ? ('COMBO ×' + streak + '! 🍎') : 'NICE CATCH! ⭐', 'gold');
        if (streak >= 2) playSound('combo', streak);
      } else if (mode === 'balloon') {
        var bBtn = arena.querySelector('.sbg-right');
        var brc = bBtn ? bBtn.getBoundingClientRect() : null;
        var ba = arena.getBoundingClientRect();
        var blx = brc ? (brc.left - ba.left + brc.width * 0.5) : info.w * 0.5;
        var bly = brc ? (brc.top - ba.top + brc.height * 0.45) : info.h * 0.45;
        spawnStars(blx, bly, 26);
        ripples.push({ x: blx, y: bly, r: 10, maxR: 96, life: 0, maxLife: 0.55, col: '#fde047' });
        popup(arena, Math.min(80, Math.max(20, (blx / info.w) * 100)), Math.max(18, (bly / info.h) * 100 - 12),
          streak >= 2 ? ('POP ×' + streak + '! 🎈') : 'POP! ⭐', 'sky');
        if (streak >= 2) playSound('combo', streak);
      } else if (mode === 'treasure') {
        var cBtn = arena.querySelector('.sbg-right');
        var crc = cBtn ? cBtn.getBoundingClientRect() : null;
        var ca = arena.getBoundingClientRect();
        var tx = crc ? (crc.left - ca.left + crc.width * 0.5) : info.w * 0.5;
        var ty = crc ? (crc.top - ca.top + crc.height * 0.5) : info.h * 0.45;
        spawnCoinFountain(tx, ty);
        popup(arena, Math.min(80, Math.max(20, (tx / info.w) * 100)), Math.max(18, (ty / info.h) * 100 - 14),
          streak >= 2 ? ('JACKPOT ×' + streak + '! 🪙') : 'GOLD! 🪙', 'gold');
        if (streak >= 2) playSound('combo', streak);
      } else if (mode === 'shoot') {
        var tBtn = arena.querySelector('.sbg-right');
        var trc = tBtn ? tBtn.getBoundingClientRect() : null;
        var ta = arena.getBoundingClientRect();
        var shx = trc ? (trc.left - ta.left + trc.width * 0.5) : info.w * 0.5;
        var shy = trc ? (trc.top - ta.top + trc.height * 0.5) : info.h * 0.45;
        spawnStars(shx, shy, 28);
        ripples.push({ x: shx, y: shy, r: 8, maxR: 105, life: 0, maxLife: 0.52, col: '#38bdf8' });
        shake(arena, false);
        popup(arena, Math.min(80, Math.max(20, (shx / info.w) * 100)), Math.max(18, (shy / info.h) * 100 - 14),
          streak >= 2 ? ('BULLSEYE ×' + streak + '! 🎯') : 'BULLSEYE! 🎯', 'mint');
        if (streak >= 2) playSound('combo', streak);
      } else if (mode === 'tap') {
        var pBtn = arena.querySelector('.sbg-right');
        var prc = pBtn ? pBtn.getBoundingClientRect() : null;
        var pa = arena.getBoundingClientRect();
        var px = prc ? (prc.left - pa.left + prc.width * 0.5) : info.w * 0.5;
        var py = prc ? (prc.top - pa.top + prc.height * 0.5) : info.h * 0.45;
        spawnStars(px, py, 26);
        ripples.push({ x: px, y: py, r: 10, maxR: 98, life: 0, maxLife: 0.55, col: '#fde047' });
        popup(arena, Math.min(80, Math.max(20, (px / info.w) * 100)), Math.max(18, (py / info.h) * 100 - 12),
          streak >= 2 ? ('AWESOME ×' + streak + '! ⭐') : 'AWESOME! ⭐', 'mint');
        if (streak >= 2) playSound('combo', streak);
      } else if (mode === 'shop') {
        spawnCoinFountain(info.w * 0.5, info.h * 0.34);
        popup(arena, 50, 9,
          streak >= 2 ? ('KA-CHING ×' + streak + '! 🛒') : 'PAID! ✅', 'gold');
        playSound('ka-ching', streak);
      }
    }
  }

  function spawnCoinFountain(x, y) {
    if (reducedMotion()) return;
    ripples.push({ x: x, y: y, r: 10, maxR: 92, life: 0, maxLife: 0.6, col: '#fde047' });
    var cols = ['#fde047', '#facc15', '#f59e0b', '#ffffff', '#fef08a'];
    for (var i = 0; i < 28; i++) {
      var ang = -Math.PI * 0.1 - Math.random() * Math.PI * 0.8;
      var spd = 120 + Math.random() * 230;
      particles.push({
        kind: i % 3 === 0 ? 'star' : 'dot',
        x: x, y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 60,
        g: 430,
        r: i % 3 === 0 ? (6 + Math.random() * 5) : (5 + Math.random() * 4),
        rot: Math.random() * 6,
        vrot: (Math.random() - 0.5) * 10,
        life: 0,
        maxLife: 0.72 + Math.random() * 0.42,
        col: cols[i % cols.length]
      });
    }
  }

  function fireLaser(arena, xPct, yPct, isRight, streak) {
    if (!arena) return;
    playSound('laser-hit', isRight ? (streak || 1) : 0);
    if (reducedMotion()) return;
    var beam = document.createElement('div');
    beam.className = 'sbg-hd-laser' + (isRight ? ' is-right' : ' is-wrong');
    var ar = arena.getBoundingClientRect();
    var sx = ar.width * 0.5, sy = ar.height - 6;
    var tx = (xPct / 100) * ar.width, ty = (yPct / 100) * ar.height;
    var dx = tx - sx, dy = ty - sy;
    var len = Math.sqrt(dx * dx + dy * dy);
    var deg = Math.atan2(dy, dx) * (180 / Math.PI);
    beam.style.width = len + 'px';
    beam.style.left = sx + 'px';
    beam.style.top = sy + 'px';
    beam.style.transform = 'rotate(' + deg + 'deg)';
    arena.appendChild(beam);
    setTimeout(function () { if (beam.parentNode) beam.parentNode.removeChild(beam); }, 280);
  }

  function triggerJump(arena, xPct, fromXPct) {
    if (!arena) return;
    playSound('frog-jump', 1);
    var info = ensureCanvas(arena);
    if (!info) return;
    spawnSplash((fromXPct / 100) * info.w, info.h * 0.72, 10);
    setTimeout(function () {
      if (currentArena === arena) {
        spawnSplash((xPct / 100) * info.w, info.h * 0.72, 16);
      }
    }, 390);
  }

  function triggerCatch(arena, xPct, yPx, isRight, streak) {
    if (!arena) return;
    var info = ensureCanvas(arena);
    if (!info) return;
    spawnAppleBurst((xPct / 100) * info.w, yPx, isRight);
    playSound(isRight ? 'catch-apple' : 'wrong', streak || 1);
    if (!isRight) shake(arena, false);
  }

  global.sbgHD = {
    mount: mount,
    stop: stop,
    playSound: playSound,
    triggerJump: triggerJump,
    triggerCatch: triggerCatch,
    spawnCoinFountain: spawnCoinFountain,
    fireLaser: fireLaser,
    popup: popup,
    shake: shake,
    spawnStars: spawnStars,
    spawnSplash: spawnSplash,
    spawnAppleBurst: spawnAppleBurst
  };
})(window);
