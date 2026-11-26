/* The pictures for the Loop Board. Each one is either a small drawing routine for the flat canvas,
   or a small program for the graphics card (a shader). All of them are driven by the same numbers:
   bass, mid and high loudness, the kick pulse, a clock that surges on each kick, and the note colour. */
(function () {
  'use strict';
  var TAU = 6.283185;
  var list = [];
  function add(group, id, name, def) { def.id = id; def.name = name; def.group = group; list.push(def); }

  /* ---------- flat canvas helpers ---------- */
  function bg(e, a) { var g = e.g; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = 'rgba(14,11,31,' + a + ')'; g.fillRect(0, 0, e.W, e.H); }
  function hsl(h, s, l, a) { return 'hsla(' + (((h % 360) + 360) % 360) + ',' + s + '%,' + l + '%,' + (a == null ? 1 : a) + ')'; }
  var st = {};   // per-picture memory

  /* ---------- Classics ---------- */
  add('Classics', 'rings', 'Rings', { draw: function (e) {
    bg(e, 0.2);
    var g = e.g, N = 72, cx = e.W / 2, cy = e.H / 2, S = e.S, n, i;
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    var r0 = S * 0.17 * (1 + e.bass * 0.35 + e.pulse * 0.25);
    g.lineWidth = Math.max(2, r0 * TAU / (2 * N) * 0.55);
    for (n = 0; n < 2 * N; n++) {
      i = n < N ? n : 2 * N - 1 - n;
      var a = n / (2 * N) * TAU - 1.5708, len = 2 + e.amp(i / N) * S * 0.3;
      g.strokeStyle = hsl(e.hue + i / N * 140, 90, 60, 0.85);
      g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len)); g.stroke();
    }
    g.lineWidth = 2; g.strokeStyle = hsl(e.hue, 90, 75, 0.9); g.beginPath();
    for (n = 0; n <= 128; n++) {
      var aa = n / 128 * TAU, rr = r0 * 0.75 + (e.td[(n % 128) * 4] - 128) / 128 * r0 * 0.6 + Math.sin(aa * 6 + e.t * 1.5) * r0 * 0.03 * e.quiet;
      if (n) g.lineTo(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr); else g.moveTo(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr);
    }
    g.stroke();
  } });
  add('Classics', 'ribbons', 'Ribbons', { draw: function (e) {
    bg(e, 0.12);
    var g = e.g; g.globalCompositeOperation = 'lighter'; g.lineWidth = 3;
    for (var layer = 0; layer < 3; layer++) {
      g.strokeStyle = hsl(e.hue + layer * 50, 90, 62, 0.9); g.beginPath();
      for (var n = 0; n <= 160; n++) {
        var y = e.H / 2 + (layer - 1) * e.H * 0.16 + (e.td[Math.floor(n / 160 * 1023)] - 128) / 128 * e.H * 0.3 * (1 + layer * 0.2) + Math.sin(n * 0.08 + e.t * 1.2 + layer * 2) * e.H * 0.03 * (0.3 + e.quiet);
        if (n) g.lineTo(n / 160 * e.W, y); else g.moveTo(0, y);
      }
      g.stroke();
    }
  } });
  add('Classics', 'sparks', 'Sparks', { draw: function (e) {
    bg(e, 0.2);
    var g = e.g, B = 64, bw = e.W / B; g.globalCompositeOperation = 'lighter';
    for (var n = 0; n < B; n++) {
      var hh = e.amp(n / B) * e.H * 0.45, hue = e.hue + n / B * 300;
      g.fillStyle = hsl(hue, 90, 58, 0.8); g.fillRect(n * bw + 1, e.H - hh, bw - 2, hh);
      g.fillStyle = hsl(hue, 90, 58, 0.3); g.fillRect(n * bw + 1, 0, bw - 2, hh * 0.5);
    }
  } });
  add('Classics', 'mandala', 'Mandala', { draw: function (e) {
    bg(e, 0.1);
    var g = e.g, k = 3 + e.kicks % 5, R = e.S * 0.36 * (1 + e.bass * 0.5);
    g.globalCompositeOperation = 'lighter'; g.lineWidth = 2;
    for (var L = 0; L < 3; L++) {
      g.strokeStyle = hsl(e.hue + L * 60, 90, 62, 0.8); g.beginPath();
      for (var i = 0; i <= 360; i++) {
        var a = i / 360 * TAU, r = R * (0.55 + 0.45 * Math.sin(k * a + e.phase * (1 + L * 0.4))) * (1 - L * 0.22);
        var x = e.W / 2 + Math.cos(a + L * 0.3) * r, y = e.H / 2 + Math.sin(a + L * 0.3) * r;
        if (i) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.stroke();
    }
  } });
  add('Classics', 'fireworks', 'Fireworks', { draw: function (e) {
    var s = st.fw || (st.fw = { p: [], next: 0 }), g = e.g, i;
    bg(e, 0.18);
    if (e.kicked || e.t > s.next) {
      s.next = e.t + (e.quiet > 0.5 ? 1.1 : 0.5);
      var x = e.W * (0.15 + Math.random() * 0.7), y = e.H * (0.15 + Math.random() * 0.5), hue = Math.random() * 360;
      for (i = 0; i < 46 && s.p.length < 700; i++) { var a = Math.random() * TAU, v = 60 + Math.random() * 220; s.p.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, h: hue + Math.random() * 40 }); }
    }
    g.globalCompositeOperation = 'lighter';
    for (i = s.p.length - 1; i >= 0; i--) {
      var p = s.p[i]; p.vy += 90 * e.dt; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx * e.dt; p.y += p.vy * e.dt; p.l -= e.dt * 0.6;
      if (p.l <= 0) { s.p.splice(i, 1); continue; }
      g.fillStyle = hsl(p.h, 95, 65, p.l); g.beginPath(); g.arc(p.x, p.y, 2.5, 0, TAU); g.fill();
    }
  } });
  add('Classics', 'bubbles', 'Bubbles', { draw: function (e) {
    var s = st.bub || (st.bub = []), g = e.g, i;
    bg(e, 0.25);
    if (s.length < 90 && Math.random() < 0.08 + e.energy * 1.5) s.push({ x: Math.random() * e.W, y: e.H + 30, r: 6 + Math.random() * 26, v: 30 + Math.random() * 70, h: e.hue + Math.random() * 80, w: Math.random() * TAU });
    g.lineWidth = 2;
    for (i = s.length - 1; i >= 0; i--) {
      var b = s[i]; b.y -= b.v * e.dt * (1 + e.bass * 2); b.w += e.dt * 2;
      if (b.y < -40) { s.splice(i, 1); continue; }
      var x = b.x + Math.sin(b.w) * 12, r = b.r * (1 + e.pulse * 0.25);
      g.strokeStyle = hsl(b.h, 85, 68, 0.9); g.beginPath(); g.arc(x, b.y, r, 0, TAU); g.stroke();
      g.fillStyle = hsl(b.h, 85, 68, 0.12); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.arc(x - r * 0.35, b.y - r * 0.35, r * 0.14, 0, TAU); g.fill();
    }
  } });

  /* ---------- Old video and scopes ---------- */
  add('Old video and scopes', 'scope', 'Oscilloscope', { draw: function (e) {
    var g = e.g, i; bg(e, 0.35);
    g.strokeStyle = 'rgba(70,255,130,0.13)'; g.lineWidth = 1; g.beginPath();
    for (i = 1; i < 10; i++) { g.moveTo(e.W * i / 10, 0); g.lineTo(e.W * i / 10, e.H); }
    for (i = 1; i < 8; i++) { g.moveTo(0, e.H * i / 8); g.lineTo(e.W, e.H * i / 8); }
    g.stroke();
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#5dff8f'; g.lineWidth = 2.5; g.beginPath();
    for (i = 0; i <= 512; i++) {
      var y = e.H / 2 + (e.td[i * 2] - 128) / 128 * e.H * 0.42 + Math.sin(i * 0.05 + e.t * 2) * e.H * 0.05 * e.quiet;
      if (i) g.lineTo(i / 512 * e.W, y); else g.moveTo(0, y);
    }
    g.stroke();
  } });
  add('Old video and scopes', 'xy', 'X-Y scope', { draw: function (e) {
    var g = e.g, i, S = e.S * 0.45; bg(e, 0.16);
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = hsl(e.hue, 90, 65, 0.9); g.lineWidth = 2; g.beginPath();
    for (i = 0; i < 700; i++) {
      var a = i / 700 * TAU;
      var x = (e.td[i] - 128) / 128 * 1.6 + Math.sin(3 * a + e.t * 0.7) * (0.25 + 0.6 * e.quiet);
      var y = (e.td[i + 400] - 128) / 128 * 1.6 + Math.sin(2 * a) * (0.25 + 0.6 * e.quiet);
      if (i) g.lineTo(e.W / 2 + x * S, e.H / 2 + y * S); else g.moveTo(e.W / 2 + x * S, e.H / 2 + y * S);
    }
    g.stroke();
  } });
  add('Old video and scopes', 'leds', 'LED meter', { draw: function (e) {
    var g = e.g, B = 24, SEG = 16, bw = e.W * 0.8 / B, sh = e.H * 0.7 / SEG; bg(e, 1);
    for (var b = 0; b < B; b++) {
      var lit = Math.round(e.amp(b / B) * SEG * 1.2);
      for (var s = 0; s < SEG; s++) {
        var on = s < lit, c = s < 10 ? '80,255,120' : s < 13 ? '255,220,60' : '255,70,70';
        g.fillStyle = 'rgba(' + c + ',' + (on ? 1 : 0.1) + ')';
        g.fillRect(e.W * 0.1 + b * bw + 2, e.H * 0.85 - (s + 1) * sh + 2, bw - 4, sh - 4);
      }
    }
  } });
  add('Old video and scopes', 'vu', 'VU needles', { draw: function (e) {
    var s = st.vu || (st.vu = [0, 0]), g = e.g, vals = [e.bass, Math.min(1, e.mid * 1.6 + e.high)];
    bg(e, 1);
    for (var m = 0; m < 2; m++) {
      s[m] += ((e.quiet > 0.9 ? 0.2 + 0.1 * Math.sin(e.t + m) : vals[m]) - s[m]) * 0.2;
      var cx = e.W * (0.28 + m * 0.44), cy = e.H * 0.68, R = Math.min(e.W * 0.19, e.H * 0.42), i;
      g.strokeStyle = '#ffcf7a'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, Math.PI * 1.2, Math.PI * 1.68); g.stroke();
      g.strokeStyle = '#ff5d6c'; g.beginPath(); g.arc(cx, cy, R, Math.PI * 1.68, Math.PI * 1.8); g.stroke();
      g.lineWidth = 2; g.strokeStyle = '#ffcf7a';
      for (i = 0; i <= 10; i++) { var a = Math.PI * (1.2 + 0.06 * i); g.beginPath(); g.moveTo(cx + Math.cos(a) * R * 0.9, cy + Math.sin(a) * R * 0.9); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke(); }
      var na = Math.PI * (1.2 + 0.6 * Math.min(1, s[m] * 1.3));
      g.strokeStyle = '#f1ecff'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(na) * R * 0.95, cy + Math.sin(na) * R * 0.95); g.stroke();
      g.fillStyle = '#ffcf7a'; g.beginPath(); g.arc(cx, cy, 7, 0, TAU); g.fill();
    }
  } });
  add('Old video and scopes', 'waterfall', 'Waterfall', { draw: function (e) {
    var g = e.g, c = g.canvas, B = 128, bw = e.W / B;
    g.globalCompositeOperation = 'copy'; g.globalAlpha = 1;
    g.drawImage(c, 0, 0, c.width, c.height, 0, -3, e.W, e.H);
    g.globalCompositeOperation = 'source-over';
    for (var b = 0; b < B; b++) { var v = e.amp(b / B); g.fillStyle = hsl(260 - v * 260, 90, 8 + v * 60); g.fillRect(b * bw, e.H - 3, bw + 1, 3); }
  } });
  add('Old video and scopes', 'feedback', 'Video feedback', { draw: function (e) {
    var g = e.g, c = g.canvas;
    g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.94;
    g.translate(e.W / 2, e.H / 2); g.rotate(0.015 + e.pulse * 0.04); g.scale(1.035 + e.bass * 0.03, 1.035 + e.bass * 0.03);
    g.drawImage(c, 0, 0, c.width, c.height, -e.W / 2, -e.H / 2, e.W, e.H);
    g.restore();
    bg(e, 0.05);
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = hsl(e.hue + e.t * 20, 95, 62, 0.9); g.lineWidth = 3; g.beginPath();
    var R = e.S * (0.1 + e.bass * 0.1);
    for (var i = 0; i <= 64; i++) {
      var a = i / 64 * TAU, r = R + (e.td[(i % 64) * 8] - 128) / 128 * R * 1.5 + Math.sin(a * 3 + e.t * 2) * R * 0.3 * e.quiet;
      if (i) g.lineTo(e.W / 2 + Math.cos(a) * r, e.H / 2 + Math.sin(a) * r); else g.moveTo(e.W / 2 + Math.cos(a) * r, e.H / 2 + Math.sin(a) * r);
    }
    g.stroke();
  } });
  add('Old video and scopes', 'ridges', 'Ridge lines', { draw: function (e) {
    var s = st.rd || (st.rd = { rows: [], f: 0 }), g = e.g, N = 64, MAX = 26, i, r;
    if (s.f++ % 4 === 0) { var row = []; for (i = 0; i < N; i++) row.push(e.amp(i / N * 0.6)); s.rows.unshift(row); if (s.rows.length > MAX) s.rows.pop(); }
    bg(e, 1); g.strokeStyle = '#f1ecff'; g.lineWidth = 1.5; g.fillStyle = '#0e0b1f';
    for (r = s.rows.length - 1; r >= 0; r--) {
      var y0 = e.H * 0.86 - r * (e.H * 0.62 / MAX); g.beginPath(); g.moveTo(e.W * 0.2, y0);
      for (i = 0; i < N; i++) { var f = i / (N - 1); g.lineTo(e.W * (0.2 + 0.6 * f), y0 - s.rows[r][i] * e.H * 0.2 * Math.sin(Math.PI * f)); }
      g.lineTo(e.W * 0.8, y0); g.fill(); g.stroke();
    }
  } });
  add('Old video and scopes', 'terminal', 'Text terminal', { draw: function (e) {
    var g = e.g, cw = 9, lh = 16, cols = Math.floor(e.W * 0.9 / cw), rows = Math.floor(e.H * 0.8 / lh), levels = [], c, r;
    bg(e, 1); g.font = '14px monospace'; g.textBaseline = 'top';
    for (c = 0; c < cols; c++) levels.push(Math.round(e.amp(c / cols) * rows * 1.1));
    g.fillStyle = '#5dff8f';
    g.fillText('> LOOP BOARD   BASS ' + Math.round(e.bass * 99) + '   MID ' + Math.round(e.mid * 99) + '   HIGH ' + Math.round(e.high * 99) + (Math.floor(e.t * 2) % 2 ? ' _' : ''), e.W * 0.05, e.H * 0.04);
    for (r = 0; r < rows; r++) {
      var line = '', up = rows - r;
      for (c = 0; c < cols; c++) line += levels[c] > up ? '#' : levels[c] === up ? '=' : (up === 1 ? '.' : ' ');
      g.fillStyle = up > rows * 0.75 ? '#c8ffd6' : '#5dff8f';
      g.fillText(line, e.W * 0.05, e.H * 0.12 + r * lh);
    }
  } });

  /* ---------- Sci-fi (flat canvas) ---------- */
  add('Sci-fi', 'rain', 'Code rain', { draw: function (e) {
    var s = st.rain || (st.rain = []), g = e.g, cw = 16, cols = Math.ceil(e.W / cw), CH = '01<>[]{}#$%&*+=/ABCDEFXYZ';
    bg(e, 0.1); g.font = '15px monospace'; g.textBaseline = 'top';
    for (var c = 0; c < cols; c++) {
      if (s[c] == null) s[c] = Math.random() * e.H;
      s[c] += (2 + (c * 7 % 5)) * (0.6 + e.energy * 5 + e.pulse);
      if (s[c] > e.H + 40) s[c] = -Math.random() * 200;
      g.fillStyle = '#d6ffe2'; g.fillText(CH[Math.floor(Math.random() * CH.length)], c * cw, s[c]);
      g.fillStyle = 'rgba(70,255,130,0.8)'; g.fillText(CH[Math.floor(Math.random() * CH.length)], c * cw, s[c] - 18);
    }
  } });
  add('Sci-fi', 'radar', 'Radar', { draw: function (e) {
    var s = st.radar || (st.radar = []), g = e.g, cx = e.W / 2, cy = e.H / 2, R = e.S * 0.44, a = e.t * 1.6, i;
    bg(e, 0.07); g.strokeStyle = 'rgba(70,255,130,0.35)'; g.lineWidth = 1;
    for (i = 1; i <= 4; i++) { g.beginPath(); g.arc(cx, cy, R * i / 4, 0, TAU); g.stroke(); }
    g.beginPath(); g.moveTo(cx - R, cy); g.lineTo(cx + R, cy); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke();
    g.strokeStyle = '#8dffb0'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.stroke();
    if (e.kicked || Math.random() < 0.01 + e.energy * 0.3) s.push({ a: a - 0.05, r: R * (0.15 + Math.random() * 0.8), l: 1 });
    for (i = s.length - 1; i >= 0; i--) {
      var b = s[i]; b.l -= e.dt * 0.4; if (b.l <= 0) { s.splice(i, 1); continue; }
      g.fillStyle = 'rgba(200,255,214,' + b.l + ')'; g.beginPath(); g.arc(cx + Math.cos(b.a) * b.r, cy + Math.sin(b.a) * b.r, 4 + e.pulse * 3, 0, TAU); g.fill();
    }
  } });
  add('Sci-fi', 'globe', 'Wire globe', { draw: function (e) {
    var g = e.g, R = e.S * 0.33 * (1 + e.bass * 0.25), rot = e.phase * 0.5, tilt = 0.45, ct = Math.cos(tilt), sn = Math.sin(tilt), i, j;
    bg(e, 0.3); g.globalCompositeOperation = 'lighter'; g.lineWidth = 1.5;
    function pt(lat, lon, first) {
      var x = Math.cos(lat) * Math.sin(lon + rot), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon + rot);
      var y2 = y * ct - z * sn, px = e.W / 2 + x * R, py = e.H / 2 - y2 * R;
      if (first) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.strokeStyle = hsl(e.hue + 180, 90, 62, 0.75);
    for (i = -2; i <= 2; i++) { g.beginPath(); for (j = 0; j <= 48; j++) pt(i * 0.5, j / 48 * TAU, j === 0); g.stroke(); }
    g.strokeStyle = hsl(e.hue, 90, 62, 0.75);
    for (i = 0; i < 12; i++) { g.beginPath(); for (j = 0; j <= 24; j++) pt(-1.5708 + j / 24 * Math.PI, i / 12 * TAU, j === 0); g.stroke(); }
  } });
  add('Sci-fi', 'panel', 'Control panel', { draw: function (e) {
    var g = e.g, cx = e.W / 2, cy = e.H / 2, S = e.S, i;
    bg(e, 0.3); g.globalCompositeOperation = 'lighter'; g.lineCap = 'butt';
    for (i = 0; i < 6; i++) {
      var r = S * (0.1 + 0.06 * i), a0 = e.phase * (i % 2 ? -1 : 1) * (0.4 + 0.15 * i), len = 0.5 + e.amp(i / 6) * 4.5;
      g.strokeStyle = i % 3 === 2 ? 'rgba(255,170,60,0.9)' : 'rgba(90,220,255,0.9)'; g.lineWidth = i === 2 ? 8 : 2.5;
      g.beginPath(); g.arc(cx, cy, r, a0, a0 + len); g.stroke();
      g.beginPath(); g.arc(cx, cy, r, a0 + Math.PI, a0 + Math.PI + len * 0.5); g.stroke();
    }
    g.strokeStyle = 'rgba(90,220,255,0.7)'; g.lineWidth = 2;
    for (i = 0; i < 72; i++) {
      var a = i / 72 * TAU, L = S * (0.01 + e.amp((i % 36) / 36) * 0.05);
      g.beginPath(); g.moveTo(cx + Math.cos(a) * S * 0.47, cy + Math.sin(a) * S * 0.47); g.lineTo(cx + Math.cos(a) * (S * 0.47 - L), cy + Math.sin(a) * (S * 0.47 - L)); g.stroke();
    }
    g.strokeStyle = 'rgba(90,220,255,0.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, cy); g.lineTo(e.W, cy); g.moveTo(cx, 0); g.lineTo(cx, e.H); g.stroke();
  } });
  add('Sci-fi', 'dna', 'DNA', { draw: function (e) {
    var g = e.g, A = e.H * 0.2 * (1 + e.bass * 0.6), N = 64;
    bg(e, 0.3);
    for (var i = 0; i <= N; i++) {
      var x = i / N * e.W, ph = i * 0.33 + e.phase * 2, y1 = e.H / 2 + Math.sin(ph) * A, y2 = e.H / 2 - Math.sin(ph) * A, d = Math.cos(ph);
      if (i % 2 === 0) { g.strokeStyle = 'rgba(241,236,255,0.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y1); g.lineTo(x, y2); g.stroke(); }
      g.fillStyle = hsl(e.hue, 90, 62); g.beginPath(); g.arc(x, y1, 4.5 + d * 2.5, 0, TAU); g.fill();
      g.fillStyle = hsl(e.hue + 150, 90, 62); g.beginPath(); g.arc(x, y2, 4.5 - d * 2.5, 0, TAU); g.fill();
    }
  } });
  add('Rave', 'disco', 'Disco lights', { draw: function (e) {
    var g = e.g, cx = e.W / 2, by = e.H * 0.16, br = e.S * 0.08, i;
    bg(e, 0.25); g.globalCompositeOperation = 'lighter';
    for (i = 0; i < 40; i++) {
      var a = i * 2.4 + e.phase * 0.5, k = (i % 6 + 1) / 6;
      var x = cx + Math.cos(a) * e.W * 0.47 * k, y = e.H * 0.58 + Math.sin(a) * e.H * 0.36 * k, r = 5 + e.pulse * 9 + e.amp(i / 40) * 14;
      g.fillStyle = hsl(i * 37 + e.hue, 95, 62, 0.75); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      g.strokeStyle = hsl(i * 37 + e.hue, 95, 62, 0.07); g.lineWidth = 1; g.beginPath(); g.moveTo(cx, by); g.lineTo(x, y); g.stroke();
    }
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#cfc8ee'; g.beginPath(); g.arc(cx, by, br, 0, TAU); g.fill();
    g.strokeStyle = '#0e0b1f'; g.lineWidth = 1;
    for (i = -3; i <= 3; i++) {
      g.beginPath(); g.ellipse(cx, by, Math.abs(br * Math.sin(i * 0.5 + e.phase * 0.3)), br, 0, 0, TAU); g.stroke();
      var w = Math.sqrt(Math.max(0, 1 - (i / 4) * (i / 4))) * br; g.beginPath(); g.moveTo(cx - w, by + i / 4 * br); g.lineTo(cx + w, by + i / 4 * br); g.stroke();
    }
  } });

  /* ---------- graphics card pictures ---------- */
  var HEAD = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform vec2 uRes; uniform float uTime, uKick, uCount, uPhase, uBass, uMid, uHigh, uEnergy, uHue;',
    'const float TAU = 6.28318;',
    'mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }',
    'vec3 pal(float t) { return 0.5 + 0.5 * cos(TAU * (t + uHue + vec3(0.0, 0.33, 0.67))); }',
    'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }',
    'float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; } return v; }',
    'float ngon(vec2 p, float r, float n) { float a = atan(p.x, p.y); float seg = TAU / n; return cos(floor(0.5 + a / seg) * seg - a) * length(p) - r; }',
    'float stars(vec2 uv, float n) { return step(0.997, hash(floor(uv * n))); }'
  ].join('\n');
  var FOOT = 'void main() { vec2 st = gl_FragCoord.xy / uRes; vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y; gl_FragColor = vec4(max(scene(uv, st), 0.0), 1.0); }';
  function gl(group, id, name, body) { add(group, id, name, { frag: 'vec3 scene(vec2 uv, vec2 st) {\n' + body + '\n}' }); }

  gl('Rave', 'shapes', 'Shapes',
    'uv /= 1.0 + 0.25 * uKick; uv = uv * rot(uPhase * 0.5);' +
    'float sides = 3.0 + mod(uCount, 4.0); float hue = uCount * 0.13 + uTime * 0.01; vec3 col = vec3(0.0);' +
    'for (int i = 0; i < 6; i++) { float fi = float(i); float r = fract(fi / 6.0 + uPhase * 0.25); float dir = mod(fi, 2.0) * 2.0 - 1.0;' +
    '  vec2 p = uv * rot(fi * 0.4 + uPhase * 0.3 * dir); float d = abs(ngon(p, r * 1.2, sides)); float w = 0.004 + 0.02 * uKick;' +
    '  col += pal(hue + fi * 0.08) * (w / (d + w)) * (1.0 - r); }' +
    'float ring = abs(length(uv) - (1.0 - uKick) * 1.3); col += vec3(1.0) * uKick * 0.02 / (ring + 0.02);' +
    'float core = (0.02 + 0.10 * uKick + 0.05 * uBass) / (length(uv) + 0.05); col += pal(hue + 0.5) * core * 0.3;' +
    'return (col + vec3(0.055, 0.043, 0.12)) * (1.0 - 0.4 * dot(uv, uv));');
  gl('Rave', 'tunnel', 'Tunnel',
    'float a = atan(uv.y, uv.x) / TAU; float r = length(uv) + 0.001; float z = 0.3 / r + uPhase * 0.6;' +
    'float ch = mod(floor(a * 16.0) + floor(z * 4.0), 2.0);' +
    'return mix(pal(z * 0.05), pal(z * 0.05 + 0.5), ch) * smoothstep(0.0, 0.45, r) * (0.6 + uKick * 0.6);');
  gl('Rave', 'plasma', 'Plasma',
    'vec2 p = uv * 4.0; float t = uTime * 0.6 + uPhase;' +
    'float v = sin(p.x + t) + sin(p.y * 1.3 - t * 0.7) + sin((p.x + p.y) * 0.7 + t * 0.5) + sin(length(p - vec2(sin(t * 0.3), cos(t * 0.4)) * 2.0) * 1.5 - t);' +
    'return pal(v * 0.15 + uBass * 0.3) * (0.7 + 0.3 * uKick);');
  gl('Rave', 'kaleido', 'Kaleidoscope',
    'float a = atan(uv.y, uv.x), r = length(uv); float seg = TAU / 6.0; a = abs(mod(a, seg) - seg * 0.5);' +
    'vec2 p = r * vec2(cos(a), sin(a)); p = p * rot(uPhase * 0.2) * 3.0;' +
    'float v = sin(p.x * 4.0 + uTime) + sin(p.y * 5.0 - uPhase * 2.0) + fbm(p * 2.0 + uTime * 0.2) * 2.0;' +
    'return pal(v * 0.2 + r) * (0.5 + 0.5 * sin(v * 3.0)) * (0.8 + uKick * 0.5);');
  gl('Rave', 'lasers', 'Lasers',
    'vec3 col = vec3(0.0); vec2 o = vec2(0.0, -0.55);' +
    'for (int i = 0; i < 8; i++) { float fi = float(i); float ang = sin(uPhase * 0.7 + fi * 1.3) * 0.9 * (0.5 + uEnergy) + (fi - 3.5) * 0.12;' +
    '  vec2 d = vec2(sin(ang), cos(ang)); vec2 p = uv - o; float dist = abs(p.x * d.y - p.y * d.x);' +
    '  col += pal(fi * 0.12 + uCount * 0.1) * (0.004 + 0.006 * uKick) / (dist + 0.004) * step(0.0, dot(p, d)); }' +
    'return col * (0.5 + fbm(uv * 3.0 + vec2(uTime * 0.1, 0.0)));');
  gl('Rave', 'strobe', 'Flashing squares',
    'vec2 id = floor(uv * 8.0); vec2 f = fract(uv * 8.0) - 0.5; float h = hash(id + floor(uCount));' +
    'float on = step(0.6 - uKick * 0.5 - uBass * 0.3, h); float box = smoothstep(0.45, 0.4, max(abs(f.x), abs(f.y)));' +
    'return pal(h + uCount * 0.07) * on * box * (0.4 + uKick * 0.6);');
  gl('Rave', 'smiley', 'Smiley',
    'vec2 p = uv / (0.32 + 0.06 * uKick + 0.03 * uBass); p = p * rot(sin(uPhase * 0.5) * 0.2);' +
    'float face = smoothstep(1.0, 0.97, length(p));' +
    'float eyes = smoothstep(0.16, 0.13, length(vec2(abs(p.x) - 0.36, (p.y - 0.3) * 0.6)));' +
    'float mouth = smoothstep(0.06, 0.03, abs(length(p) - 0.62)) * step(p.y, -0.12);' +
    'float rays = step(0.5, fract(atan(uv.y, uv.x) / TAU * 12.0 + uPhase * 0.1));' +
    'vec3 col = mix(pal(0.0) * 0.35, pal(0.5) * 0.35, rays); col = mix(col, vec3(1.0, 0.85, 0.1), face);' +
    'return mix(col, vec3(0.05), max(eyes, mouth) * face);');
  gl('Rave', 'spiral', 'Spiral',
    'float a = atan(uv.y, uv.x), r = length(uv); float v = sin(a * 3.0 + log(r + 0.02) * 8.0 - uPhase * 3.0);' +
    'return mix(pal(r - uTime * 0.05), pal(r + 0.5), smoothstep(-0.2, 0.2, v)) * (0.5 + 0.5 * smoothstep(0.0, 0.15, r)) * (0.8 + 0.4 * uKick);');
  gl('Rave', 'neonrings', 'Neon rings',
    'float r = length(uv); vec3 col = vec3(0.0);' +
    'for (int i = 0; i < 7; i++) { float fi = float(i); float rr = fract(fi / 7.0 + uPhase * 0.15);' +
    '  col += pal(fi * 0.14) * (0.004 + 0.01 * uBass) / (abs(r - rr * 0.9) + 0.004) * (1.0 - rr); }' +
    'return col;');
  gl('Rave', 'floor', 'Checker floor',
    'vec3 col = vec3(0.0); float y = uv.y;' +
    'if (y < -0.02) { float z = 0.25 / (-y); vec2 p = vec2(uv.x * z * 2.0, z + uPhase * 0.8);' +
    '  float ch = mod(floor(p.x * 2.0) + floor(p.y * 2.0), 2.0); col = mix(pal(0.1), pal(0.6), ch) * min(1.0, -y * 4.0); }' +
    'else { col = pal(0.3 + y * 0.4) * 0.25 * (1.0 - y) + vec3(uKick * 0.15) + stars(uv, 200.0); }' +
    'return col;');
  gl('Rave', 'fractal', 'Fractal zoom',
    'vec2 z = uv * 2.6 * rot(uTime * 0.05); vec2 c = vec2(-0.78 + 0.1 * sin(uPhase * 0.3) + uBass * 0.05, 0.16 + 0.1 * cos(uPhase * 0.23)); float it = 0.0;' +
    'for (int i = 0; i < 48; i++) { z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c; if (dot(z, z) > 16.0) break; it += 1.0; }' +
    'float v = it / 48.0; if (it > 47.5) return vec3(0.0);' +
    'return pal(v * 2.0 + uTime * 0.03) * sqrt(v) * 1.6;');
  gl('Rave', 'lava', 'Lava lamp',
    'float v = 0.0;' +
    'for (int i = 0; i < 6; i++) { float fi = float(i); vec2 c = 0.38 * vec2(1.5 * sin(uTime * 0.4 + fi * 2.1 + uPhase * 0.2), cos(uTime * 0.31 + fi * 1.7));' +
    '  v += (0.012 + 0.01 * uBass) / dot(uv - c, uv - c); }' +
    'float e = smoothstep(0.9, 1.1, v);' +
    'return mix(pal(0.6) * 0.15, pal(v * 0.08), e) + pal(0.2) * smoothstep(0.8, 1.0, v) * (1.0 - e);');
  gl('Rave', 'moire', 'Moire',
    'vec2 a = vec2(sin(uTime * 0.3), cos(uTime * 0.4)) * 0.3, b = vec2(cos(uTime * 0.25), sin(uTime * 0.35)) * 0.3;' +
    'float v = sin(length(uv - a) * (60.0 + 30.0 * uBass)) * sin(length(uv - b) * 60.0);' +
    'return mix(vec3(0.02), pal(length(uv) + uCount * 0.1), smoothstep(-0.1, 0.1, v));');
  gl('Rave', 'roto', 'Rotozoom',
    'vec2 p = uv * rot(uPhase * 0.4) * (3.0 + 2.0 * sin(uTime * 0.5) + uKick); vec2 i = floor(p * 4.0);' +
    'float v = mod(abs(i.x * i.y), 7.0) / 7.0;' +
    'return pal(v + uTime * 0.05) * (0.4 + 0.6 * mod(abs(i.x + i.y), 2.0));');
  gl('Rave', 'hex', 'Hex pulse',
    'vec2 p = uv * 7.0; vec2 r = vec2(1.0, 1.732); vec2 h = r * 0.5; vec2 a = mod(p, r) - h; vec2 b = mod(p - h, r) - h;' +
    'vec2 gv = dot(a, a) < dot(b, b) ? a : b; vec2 id = p - gv; float d = length(id) / 7.0;' +
    'float wave = sin(d * 10.0 - uPhase * 4.0) * 0.5 + 0.5;' +
    'float edge = smoothstep(0.5, 0.42, max(abs(gv.x), dot(abs(gv), normalize(r))));' +
    'return pal(d + uCount * 0.1) * edge * (0.15 + wave * (0.6 + uKick));');
  gl('Rave', 'maze', 'Maze',
    'vec2 p = uv * 8.0 + vec2(uTime * 0.2, 0.0); vec2 id = floor(p); vec2 f = fract(p);' +
    'if (hash(id + floor(uCount * 0.25)) > 0.5) f.x = 1.0 - f.x;' +
    'float d = min(abs(length(f) - 0.5), abs(length(f - 1.0) - 0.5));' +
    'return pal(id.y * 0.05 + uTime * 0.05) * (0.02 + 0.03 * uBass) / (d + 0.02);');
  gl('Rave', 'cells', 'Cells',
    'vec2 p = uv * 5.0; vec2 i = floor(p), f = fract(p); float md = 9.0; float mid = 0.0;' +
    'for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y));' +
    '  vec2 o = vec2(hash(i + g), hash(i + g + 7.3)); o = 0.5 + 0.5 * sin(uTime * 0.6 + TAU * o + uPhase * 0.3);' +
    '  float d = length(g + o - f); if (d < md) { md = d; mid = hash(i + g + 3.1); } }' +
    'return pal(mid + uCount * 0.05) * (1.0 - md) * (0.5 + uBass) + vec3(smoothstep(0.06, 0.0, md));');

  gl('Sci-fi', 'warp', 'Warp stars',
    'vec3 col = vec3(0.02, 0.01, 0.05) + uKick * 0.05;' +
    'for (int i = 0; i < 5; i++) { float fi = float(i); float z = fract(uPhase * 0.2 + fi * 0.2); float sc = mix(22.0, 0.6, z);' +
    '  vec2 p = uv * sc + fi * 37.0; vec2 id = floor(p); vec2 f = fract(p) - 0.5; float h = hash(id);' +
    '  vec2 o = (vec2(h, fract(h * 31.7)) - 0.5) * 0.6; float s = smoothstep(0.1 * z + 0.03, 0.0, length(f - o)) * step(0.6, h);' +
    '  col += mix(vec3(1.0), pal(h), 0.4) * s * smoothstep(0.0, 0.2, z) * smoothstep(1.0, 0.8, z); }' +
    'return col;');
  gl('Sci-fi', 'sunset', 'Neon grid sunset',
    'vec3 col = vec3(0.0); float y = uv.y + 0.05;' +
    'if (y < 0.0) { float z = 0.2 / (-y); vec2 p = vec2(uv.x * z * 3.0, z * 2.0 + uPhase * 1.5); vec2 q = abs(fract(p) - 0.5);' +
    '  float line = smoothstep(0.44, 0.5, max(q.x, q.y)); col = mix(vec3(0.05, 0.0, 0.12), vec3(1.0, 0.2, 0.8), line) * min(1.0, -y * 6.0 + 0.1) * (1.0 + uKick * 0.5); }' +
    'else { col = mix(vec3(0.9, 0.2, 0.5), vec3(0.05, 0.0, 0.15), smoothstep(0.0, 0.5, y)); vec2 sp = uv - vec2(0.0, 0.17);' +
    '  float rad = 0.2 + 0.02 * uBass; float sun = smoothstep(rad, rad - 0.005, length(sp));' +
    '  float cut = min(1.0, step(0.0, sp.y) + step(0.45, fract(sp.y * 22.0 - uTime * 0.2)));' +
    '  col = mix(col, mix(vec3(1.0, 0.3, 0.5), vec3(1.0, 0.9, 0.2), smoothstep(-0.2, 0.2, sp.y)), sun * cut) + stars(uv, 220.0) * smoothstep(0.2, 0.4, y); }' +
    'return col;');
  gl('Sci-fi', 'wormhole', 'Wormhole',
    'float a = atan(uv.y, uv.x), r = length(uv) + 0.001; float z = 0.4 / r + uPhase * 0.5;' +
    'float n = fbm(vec2(cos(a) * 1.5, sin(a) * 1.5) + vec2(0.0, z));' +
    'return pal(n + z * 0.05) * n * smoothstep(0.0, 0.4, r) * 2.0 * (0.7 + uKick * 0.5);');
  gl('Sci-fi', 'lightning', 'Lightning ball',
    'float r = length(uv); vec3 col = vec3(0.0);' +
    'for (int i = 0; i < 5; i++) { float fi = float(i); vec2 p = uv * rot(fi * 1.2566 + uTime * 0.2 + sin(uPhase + fi) * 0.5);' +
    '  float wob = (fbm(vec2(p.x * 6.0, uTime * 3.0 + fi * 9.0)) - 0.5) * 0.25 * smoothstep(0.0, 0.3, p.x);' +
    '  col += vec3(0.5, 0.6, 1.0) * (0.003 + 0.004 * uEnergy) / (abs(p.y - wob) + 0.003) * step(0.0, p.x) * smoothstep(0.48, 0.4, p.x); }' +
    'col += vec3(0.7, 0.5, 1.0) * 0.03 / (r + 0.03) * (1.0 + uKick); col += vec3(0.3, 0.2, 0.6) * 0.01 / (abs(r - 0.46) + 0.01);' +
    'return col;');
  gl('Sci-fi', 'circuit', 'Circuit',
    'vec2 p = uv * 10.0; vec2 id = floor(p), f = fract(p) - 0.5; float h = hash(id);' +
    'float d = h < 0.5 ? abs(f.x) : abs(f.y); float line = smoothstep(0.08, 0.03, d);' +
    'float node = smoothstep(0.2, 0.15, length(f)) * step(0.8, hash(id + 3.0));' +
    'float flow = 0.3 + 0.7 * step(0.7, fract(hash(id + 1.0) + uPhase * 0.4));' +
    'return vec3(0.02, 0.05, 0.04) + vec3(0.1, 1.0, 0.6) * line * flow * (0.5 + uEnergy * 2.0) + pal(h) * node * (0.5 + uKick);');
  gl('Sci-fi', 'blackhole', 'Black hole',
    'float r = length(uv) + 0.001; float a = atan(uv.y, uv.x) + 0.6 / r - uPhase * 0.3;' +
    'float disk = fbm(vec2(cos(a), sin(a)) * 3.0 + r * 6.0); float band = smoothstep(0.12, 0.16, r) * smoothstep(0.5, 0.2, r);' +
    'vec3 col = mix(vec3(1.0, 0.5, 0.1), vec3(1.0, 0.9, 0.7), disk) * disk * band * (1.5 + uBass);' +
    'col += vec3(1.0, 0.8, 0.5) * 0.004 / (abs(r - 0.13) + 0.004); col *= smoothstep(0.1, 0.125, r);' +
    'return col + stars(uv + uv / (r * r + 0.01) * 0.02, 250.0) * smoothstep(0.2, 0.5, r);');

  gl('Old video and scopes', 'bars', 'Colour bars',
    'vec2 s = st; float row = floor(s.y * 30.0);' +
    'float band = step(0.98 - uKick * 0.2, hash(vec2(row, floor(uTime * 8.0)))); s.x += band * (hash(vec2(row, uCount)) - 0.5) * 0.3;' +
    's.x += sin(s.y * 40.0 + uTime * 5.0) * 0.003 * (1.0 + uBass * 8.0);' +
    'float i = floor(clamp(s.x, 0.0, 0.999) * 7.0);' +
    'vec3 col = vec3(step(mod(i, 4.0), 1.5), step(i, 3.5), 1.0 - mod(i, 2.0)) * 0.75;' +
    'if (s.y < 0.25) col = vec3(floor(clamp(s.x, 0.0, 0.999) * 10.0) / 10.0) * (0.5 + uEnergy);' +
    'col *= 0.85 + 0.15 * sin(gl_FragCoord.y * 3.1416);' +
    'return col + (hash(gl_FragCoord.xy + fract(uTime) * 50.0) - 0.5) * 0.12;');
  gl('Old video and scopes', 'static', 'Tape static',
    'float n = hash(floor(gl_FragCoord.xy / 2.0) + fract(uTime) * 100.0);' +
    'float trk = smoothstep(0.08, 0.0, abs(st.y - fract(uTime * 0.15 + uCount * 0.1)));' +
    'vec2 s = st; s.x += trk * 0.1 * sin(st.y * 200.0);' +
    'float pic = 0.5 + 0.5 * sin(s.x * 20.0 + uPhase * 2.0) * sin(s.y * 6.0 + uTime);' +
    'vec3 col = mix(pal(pic * 0.3) * pic * 0.6, vec3(n), 0.3 + trk * 0.5 + uKick * 0.2);' +
    'return col * (0.8 + 0.2 * sin(gl_FragCoord.y * 3.1416));');
  gl('Old video and scopes', 'scan', 'Scan lines',
    'vec3 col = vec3(0.0, 0.03, 0.01);' +
    'for (int i = 0; i < 5; i++) { float fi = float(i);' +
    '  float y = sin(uv.x * (3.0 + fi * 2.0) + uPhase * (1.0 + fi * 0.3) + fi) * (0.08 + 0.25 * uBass) * (1.0 - abs(uv.x));' +
    '  col += vec3(0.2, 1.0, 0.4) * 0.004 / (abs(uv.y - y - (fi - 2.0) * 0.08) + 0.004); }' +
    'col *= 0.7 + 0.3 * sin(gl_FragCoord.y * 3.1416); vec2 v = st - 0.5;' +
    'return col * (1.0 - dot(v, v) * 1.5);');
  gl('Old video and scopes', 'raster', 'Raster bars',
    'vec3 col = vec3(0.02);' +
    'for (int i = 0; i < 8; i++) { float fi = float(i); float y = sin(uPhase * 1.5 + fi * 0.5) * 0.32 * (0.6 + uBass * 0.6);' +
    '  float d = abs(uv.y - y) / 0.035; if (d < 1.0) col = pal(fi / 8.0) * (1.0 - d * d) * 1.2 + vec3(0.3) * (1.0 - d) * (1.0 - d); }' +
    'return col;');

  gl('Nature and space', 'nebula', 'Nebula',
    'vec2 p = uv * 2.0 + vec2(uTime * 0.02, 0.0); float n = fbm(p + fbm(p * 2.0 + uPhase * 0.05)); float n2 = fbm(p * 1.7 + 5.0 + n);' +
    'vec3 col = pal(0.6 + n * 0.3) * n * n * 1.6 + pal(0.1 + n2 * 0.2) * pow(n2, 3.0) * 1.5 * (0.6 + uBass);' +
    'return col + stars(uv, 300.0) * (0.5 + 0.5 * sin(uTime * 3.0 + uv.x * 50.0));');
  gl('Nature and space', 'aurora', 'Northern lights',
    'vec3 col = mix(vec3(0.0, 0.02, 0.08), vec3(0.0, 0.0, 0.02), st.y);' +
    'for (int i = 0; i < 3; i++) { float fi = float(i); float x = uv.x * 1.5 + fi * 0.7;' +
    '  float base = 0.05 + fi * 0.08 + 0.12 * fbm(vec2(x * 1.2 + uTime * 0.07, fi * 3.0 + uPhase * 0.05)); float h = uv.y - base + 0.25;' +
    '  float curtain = smoothstep(0.0, 0.02, h) * exp(-max(h, 0.0) * (5.0 - 2.0 * uBass)) * (0.6 + 0.4 * fbm(vec2(x * 12.0, uTime * 0.3)));' +
    '  col += mix(vec3(0.1, 1.0, 0.5), vec3(0.5, 0.2, 1.0), clamp(h * 3.0, 0.0, 1.0)) * curtain * 0.7; }' +
    'return col + stars(uv, 220.0) * 0.6;');
  gl('Nature and space', 'fire', 'Fire',
    'vec2 p = vec2(uv.x * 3.0, uv.y * 2.0 - uTime * 1.2); float n = fbm(p + fbm(p * 2.0));' +
    'float f = clamp(n * (1.4 + uBass * 1.5 + uKick * 0.6) - st.y * 1.6, 0.0, 1.0);' +
    'return vec3(f * 1.6, f * f * 1.3, f * f * f * f * 0.9);');
  gl('Nature and space', 'sea', 'Night sea',
    'vec3 col = vec3(0.0); float y = uv.y;' +
    'if (y < 0.0) { float z = 0.15 / (-y + 0.02); float w = sin(uv.x * z * 6.0 + uTime) * 0.5 + fbm(vec2(uv.x * z * 3.0, z * 2.0 + uTime * 0.6));' +
    '  float glint = pow(max(0.0, w - 0.3), 2.0); col = vec3(0.01, 0.03, 0.08) + vec3(0.6, 0.7, 1.0) * glint * (0.5 + uBass * 2.0) * smoothstep(0.6, 0.0, abs(uv.x)); }' +
    'else { col = mix(vec3(0.02, 0.04, 0.12), vec3(0.0, 0.0, 0.03), y * 2.0); float mr = 0.085 + 0.01 * uKick;' +
    '  col = mix(col, vec3(1.0, 0.97, 0.85), smoothstep(mr + 0.005, mr, length(uv - vec2(0.0, 0.22)))); col += stars(uv, 240.0) * 0.7; }' +
    'return col;');
  gl('Nature and space', 'ripples', 'Ripples',
    'float v = 0.0;' +
    'for (int i = 0; i < 4; i++) { float fi = float(i); vec2 c = 0.35 * vec2(cos(fi * 1.57 + uTime * 0.2), sin(fi * 1.57 + uTime * 0.17)); float d = length(uv - c);' +
    '  v += sin(d * 40.0 - uPhase * 6.0) / (1.0 + d * 6.0); }' +
    'return pal(0.55 + v * 0.1) * (0.4 + 0.3 * v) + vec3(pow(max(0.0, v * 0.5), 3.0)) * (1.0 + uKick);');

  /* ---------- running a picture ---------- */
  var order = ['Classics', 'Rave', 'Sci-fi', 'Old video and scopes', 'Nature and space'];
  list.sort(function (a, b) { return order.indexOf(a.group) - order.indexOf(b.group); });
  var map = {}; list.forEach(function (p) { map[p.id] = p; });
  var ctx = null, tried = false, UNI = ['uRes', 'uTime', 'uKick', 'uCount', 'uPhase', 'uBass', 'uMid', 'uHigh', 'uEnergy', 'uHue'];
  function program(p, canvas) {
    if (p.prog !== undefined) return p.prog;
    p.prog = null;
    try {
      if (!tried) { tried = true; ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl'); if (ctx) { ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer()); ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ctx.STATIC_DRAW); } }
      if (!ctx) return null;
      var c = ctx, prog = c.createProgram();
      [[c.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'], [c.FRAGMENT_SHADER, HEAD + '\n' + p.frag + '\n' + FOOT]].forEach(function (s) {
        var sh = c.createShader(s[0]); c.shaderSource(sh, s[1]); c.compileShader(sh);
        if (!c.getShaderParameter(sh, c.COMPILE_STATUS)) throw new Error(c.getShaderInfoLog(sh));
        c.attachShader(prog, sh);
      });
      c.bindAttribLocation(prog, 0, 'p'); c.linkProgram(prog);
      if (!c.getProgramParameter(prog, c.LINK_STATUS)) throw new Error('link failed');
      var u = {}; UNI.forEach(function (n) { u[n] = c.getUniformLocation(prog, n); });
      p.prog = { prog: prog, u: u };
    } catch (err) { if (window.console) console.error('Picture failed: ' + p.id + ' ' + err.message); }
    return p.prog;
  }
  function render(id, e) {
    var p = map[id] || map.rings, g = e.g;
    if (p.frag) {
      var pr = program(p, e.glc);
      if (pr) {
        var c = ctx, k = e.reduce ? e.pulse * 0.3 : e.pulse;
        e.glc.hidden = false;
        g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, e.W, e.H);
        c.viewport(0, 0, e.glc.width, e.glc.height); c.useProgram(pr.prog);
        c.enableVertexAttribArray(0); c.vertexAttribPointer(0, 2, c.FLOAT, false, 0, 0);
        c.uniform2f(pr.u.uRes, e.glc.width, e.glc.height); c.uniform1f(pr.u.uTime, e.t % 3600); c.uniform1f(pr.u.uKick, k);
        c.uniform1f(pr.u.uCount, e.kicks % 1000); c.uniform1f(pr.u.uPhase, e.phase % 1200); c.uniform1f(pr.u.uBass, e.bass); c.uniform1f(pr.u.uMid, e.mid);
        c.uniform1f(pr.u.uHigh, e.high); c.uniform1f(pr.u.uEnergy, e.energy); c.uniform1f(pr.u.uHue, e.hue / 360);
        c.drawArrays(c.TRIANGLES, 0, 3);
        return;
      }
      p = map.rings;
    }
    e.glc.hidden = true;
    g.save(); p.draw(e); g.restore();
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  }
  window.Pictures = { list: list.map(function (p) { return { id: p.id, name: p.name, group: p.group }; }), render: render };
})();
