// Turbo: short, loud reels. Everything is a pure function of timeline seconds, so frames
// can be rendered in any order (render.mjs --workers) and blurred by drawing sub-frames.
// Needs kveldstur/studio.js, kveldstur/quokka.js and jul/mascot.js first.
const C = {
  mint:'#2df29a', green:'#0fae6b', deep:'#04261d', yellow:'#ffd83b', orange:'#ff9d1c', red:'#ff3048',
  wine:'#8c0c28', ink:'#0a0f1f', paper:'#fffdf4', blue:'#2f6dff', navy:'#0c1440', violet:'#6a2bd9',
};
const exp = Math.exp;
// Damped spring from 0 to 1 with overshoot. Zero before it starts.
const spring = (u, speed = 17, damp = 7.5) => u <= 0 ? 0 : 1 - exp(-damp * u) * cos(speed * u);
const fade = (t, a, b, edge = .12) => ease(t, a, a + edge) * (1 - ease(t, b - edge, b));
const kr = n => Math.round(n).toLocaleString('nb-NO').replace(/\s/g, ' ') + ' kr';
const roll = (t, a, b, from, to) => mix(from, to, 1 - pow(1 - clamp((t - a) / (b - a)), 3));

// Outlined display type. `sub` strings share one baseline so words can be coloured separately.
function shout(text, x, y, size, {fill = C.paper, edge = C.ink, w = size * .2, rot = 0, sx = 1, sy = sx, alpha = 1, width = 960, drop = size * .07, align = 'center', weight = 900} = {}) {
  layer(x, y, () => {
    ctx.font = weight + ' ' + size + 'px Mont,sans-serif';
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = -size * .025 + 'px';
    const real = ctx.measureText(text).width;
    if (real > width) ctx.scale(width / real, width / real);
    ctx.lineJoin = 'round';
    if (w) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = w;
      ctx.strokeText(text, 0, drop);
      ctx.strokeText(text, 0, 0);
    }
    ctx.fillStyle = fill;
    ctx.fillText(text, 0, 0);
    ctx.letterSpacing = '0px';
  }, rot, sx, sy, alpha);
}
// A headline line that slams in from large to its final size.
function slam(t, at, text, x, y, size, options = {}) {
  const u = t - at;
  if (u < 0) return;
  const k = 1 + 1.5 * exp(-17 * u) - .1 * exp(-9 * u) * sin(30 * u);
  shout(text, x, y, size, {...options, sx: k, sy: k, alpha: clamp(u * 22 + .25), rot: (options.rot ?? 0) + .09 * exp(-12 * u) * cos(34 * u)});
}
function pill(text, x, y, size, {bg = C.yellow, ink = C.ink, rot = 0, s = 1, edge = C.ink, width = 860} = {}) {
  layer(x, y, () => {
    ctx.font = '900 ' + size + 'px Mont,sans-serif';
    const w = min(width, ctx.measureText(text).width) + size * 1.15, h = size * 1.62;
    box(-w / 2, -h / 2 + 9, w, h, h * .34, edge);
    box(-w / 2, -h / 2, w, h, h * .34, bg, edge, 6);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillStyle = ink;
    ctx.fillText(text, 0, size * .05, width);
  }, rot, s);
}
function rays(t, a, b, {x = 540, y = 960, n = 14, speed = .22} = {}) {
  box(0, 0, 1080, 1920, 0, a);
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const v = i * tau / n + t * speed;
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2300 * cos(v), y + 2300 * sin(v));
    ctx.lineTo(x + 2300 * cos(v + PI / n), y + 2300 * sin(v + PI / n));
  }
  ctx.fillStyle = b;
  ctx.fill();
}
function halftone(color, {top = 1150, step = 44, grow = 23, t = 0} = {}) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let j = 0, y = top; y < 1960; y += step * .86, j++) {
    const r = grow * pow((y - top) / (1920 - top), 1.15);
    for (let x = (j % 2) * step / 2 - step + (t * 22) % step; x < 1120; x += step) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, tau); }
  }
  ctx.fill();
}
function vignette(strength = .55) {
  const g = ctx.createRadialGradient(540, 880, 480, 540, 960, 1240);
  g.addColorStop(0, 'rgba(3,5,18,0)');
  g.addColorStop(1, 'rgba(3,5,18,' + strength + ')');
  ctx.fillStyle = g;
  ctx.fillRect(-200, -200, 1480, 2320);
}
// Comic speed lines, redrawn fifteen times a second.
function speedLines(t, strength, {x = 540, y = 900, color = '#ffffff', hole = 430} = {}) {
  if (strength <= .02) return;
  const seed = Math.floor(t * 15) * 71;
  ctx.fillStyle = color;
  ctx.globalAlpha = min(.92, strength);
  ctx.beginPath();
  for (let i = 0; i < 46; i++) {
    const a = hash(seed + i) * tau, r = hole + hash(seed + i + 300) * 330 + (1 - strength) * 420, w = .006 + .017 * hash(seed + i + 700);
    ctx.moveTo(x + r * cos(a), y + r * sin(a));
    ctx.lineTo(x + 1900 * cos(a - w), y + 1900 * sin(a - w));
    ctx.lineTo(x + 1900 * cos(a + w), y + 1900 * sin(a + w));
  }
  ctx.fill();
  ctx.globalAlpha = 1;
}
function bang(u, x, y, size, color = C.yellow, life = .34, seed = 1) {
  if (u < 0 || u > life) return;
  const k = spring(u, 30, 15) * (1 - ease(u, life * .55, life));
  const star = (r, spike, col) => {
    let d = '';
    for (let i = 0; i < 26; i++) {
      const a = i * tau / 26, q = i % 2 ? r * .58 : r * (.86 + spike * hash(i + seed * 40));
      d += (i ? 'L' : 'M') + q * cos(a) + ' ' + q * sin(a);
    }
    path(d + 'Z', col, C.ink, 11);
  };
  layer(x, y, () => { star(size, .48, C.paper); layer(0, 0, () => star(size, .45, color), .1, .73); }, seed + u, k);
}
// Ballistic particles. draw(i, age, life) paints one at the origin.
function spray(u, x, y, n, {speed = 1100, up = 500, gravity = 2300, life = 1.5, seed = 3, spread = tau, angle = 0, draw}) {
  if (u < 0) return;
  for (let i = 0; i < n; i++) {
    const own = life * (.6 + .4 * hash(seed + i * 9));
    if (u > own) continue;
    const a = angle + (hash(seed + i) - .5) * spread, v = speed * (.35 + .65 * hash(seed + i * 5 + 1));
    layer(x + v * cos(a) * u, y + (v * sin(a) - up) * u + gravity * u * u / 2, () => draw(i, u, own),
      (hash(seed + i * 3) - .5) * 9 * u, min(1, (own - u) * 6));
  }
}
const confettiColors = [C.yellow, C.mint, C.red, C.paper, C.blue, C.orange];
const confetti = i => layer(0, 0, () => box(-15, -9, 30, 18, 3, confettiColors[i % 6]), 0, 1, .25 + .75 * abs(sin(i * 3 + ctx.globalAlpha)));
function coin(spin = 0, r = 52) {
  const k = cos(spin), w = max(.1, abs(k));
  box(-r * w - 7, -r, r * w * 2 + 14, r * 2, r * w + 7, '#9a4a05', C.ink, 6);
  layer(-5 * Math.sign(k), 0, () => {
    oval(0, 0, r, r, linear(-r, -r, r, r, '#fff6a8', '#ffc21f', '#ff9a0d'), '#7a3a04', 3);
    oval(0, 0, r * .76, r * .76, null, '#d47a08', 5);
    ctx.font = '900 ' + r * .76 + 'px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#8d4304';
    ctx.fillText('kr', 0, r * .02);
    path(`M${-r * .72} ${-r * .3} Q${-r * .5} ${-r * .8} ${r * .05} ${-r * .84}`, null, '#ffffffc4', r * .11);
  }, 0, w, 1);
}

// The mascot. The face is the brand illustration (jul/mascot.js), with expressions on top.
function eyeball(x, y, r, tilt, {bulge, mad, look}) {
  layer(x, y, () => {
    if (bulge > .02) {
      const k = 1 + .75 * bulge;
      oval(0, -8 * bulge, r * k, r * 1.13 * k, down(-r * k, r * k, '#ffffff', '#ffffff', '#cfe0f5'), '#3b1518', 6);
      oval(look * 17, -8 * bulge, r * .47, r * .52, '#1c0d14');
      oval(look * 17 - 8, -17 - 8 * bulge, r * .17, r * .17, '#fff');
    }
    if (mad > .02) {
      ctx.save();
      const eye = new Path2D(); eye.ellipse(0, 0, r * 1.12, r * 1.16, 0, 0, tau); ctx.clip(eye);
      box(-r * 1.3, -r * 1.5, r * 2.6, r * (.35 + .95 * mad), 0, '#f2a348');
      ctx.restore();
      line(`M${-r * 1.18} ${-r * (.98 - .84 * mad)} H${r * 1.18}`, '#451c16', 17);
    }
  }, tilt);
}
function heroHead({t, turn = 0, tilt = 0, nod = 0, blink = 0, wink = 0, bulge = 0, mad = 0, look = 0}) {
  layer(5 + turn * 13, -124 + nod, () => layer(0, 0, () => {
    ctx.translate(-473, -449);
    ctx.save(); ctx.clip(faceRegion); ctx.drawImage(original, 0, 0); ctx.restore();
    eyeball(425, 495, 47, -.33 + .3 * mad, {bulge, mad, look});
    eyeball(582, 438, 43, -.33 - .3 * mad, {bulge, mad, look});
    if (!bulge && !mad) { lid(425, 495, 49, 47, max(wink, blink), -.31); lid(582, 438, 43, 45, blink, -.46); }
  }, .333, .94), tilt);
}
function glove(x, y, angle = 0, s = 1, color = C.yellow, shade = '#e08a00') {
  layer(x, y, () => {
    box(-98, -45, 62, 90, 16, C.paper, C.ink, 8);
    line('M-80 -40 V40 M-60 -42 V42', '#c3ccda', 5);
    path('M-46 -58 C-20 -96 74 -100 98 -44 C118 6 96 66 40 72 C4 78 -40 72 -50 48Z', radial(20, -40, 150, '#fff3a6', color, shade), C.ink, 9);
    path('M-30 -34 C-10 -66 44 -62 52 -36 C56 -14 28 -6 4 -8 Q-24 -8 -30 -34Z', radial(5, -48, 80, '#fff3a6', color, shade), C.ink, 8);
    line('M66 -56 Q84 -38 84 -14', '#ffffffb8', 11);
  }, angle, s);
}
function hero(p) {
  const {t, x, y, s = 1, rot = 0, squash = 0, flip = 1, turn = 0, swing = 0, left = [-150, 130, -.2], right = [150, 130, .2],
    feet, hands = 'paw', front, behind, over = true} = p;
  const hand = ([hx, hy, a = 0, size = 1], side) => hands === 'glove' ? glove(hx, hy, a, size * 1.12) : paw(hx, hy, a, size);
  layer(x, y, () => {
    if (behind) behind();
    if (feet) for (const [i, side] of [[1, 1], [0, -1]]) foot(side, ...feet[i]);
    if (!over) sleeve(1, right[0], right[1]);
    hoodie(t, turn, swing);
    heroHead(p);
    sleeve(-1, left[0], left[1]);
    if (over) sleeve(1, right[0], right[1]);
    if (front) front();
    hand(left, -1);
    hand(right, 1);
  }, rot, s * flip * (1 + squash * .6), s * (1 - squash));
}
const stand = (lift = 0) => [[-52, 312 + lift, 0], [52, 312 + lift, 0]];
// Feet for running on the spot.
function run(t, speed = 15) {
  return [0, PI].map((o, i) => { const p = t * speed + o; return [(i ? 48 : -48) + 88 * cos(p), 306 - 62 * max(0, sin(p)), -.5 * sin(p)]; });
}

// Captions follow the voice. Two or three words at a time with the spoken word in colour.
function captionChunks(segments, limit = 17) {
  const chunks = [];
  for (const seg of segments) {
    let cur = null;
    for (const tok of seg.tokens) {
      const len = cur ? cur.words.reduce((n, w) => n + w.text.length + 1, 0) : 0;
      if (!cur || len + tok.text.length > limit || /[.!?:]$/.test(cur.words.at(-1).text)) { cur = {t0: tok.t0, words: []}; chunks.push(cur); }
      cur.words.push(tok);
      cur.t1 = tok.t1;
    }
  }
  chunks.forEach((c, i) => { c.end = min(c.t1 + .3, chunks[i + 1]?.t0 ?? c.t1 + .5); });
  return chunks;
}
function captions(t, chunks, y, size = 78) {
  const c = chunks.find(c => t >= c.t0 - .03 && t < c.end);
  if (!c) return;
  ctx.font = '900 ' + size + 'px Mont';
  ctx.letterSpacing = -size * .025 + 'px';
  const space = size * .27, widths = c.words.map(w => ctx.measureText(w.text).width);
  ctx.letterSpacing = '0px';
  const total = widths.reduce((a, b) => a + b, 0) + space * (widths.length - 1), fit = min(1, 860 / total);
  layer(508, y, () => {
    let x = -total / 2;
    c.words.forEach((w, i) => {
      const on = t >= w.t0 - .03, now = on && t < (c.words[i + 1]?.t0 ?? c.end) - .03;
      const k = now ? 1 + .13 * exp(-9 * (t - w.t0 + .03)) : 1;
      shout(w.text, x + widths[i] / 2, 0, size, {fill: now ? C.yellow : C.paper, w: size * .24, sx: k, sy: k, width: 2000});
      x += widths[i] + space;
    });
  }, 0, fit * mix(.82, 1, spring(t - c.t0 + .06, 26, 14)));
}

/**
 * paint(t, api) draws the picture inside the camera. overlay(t, api) stays still on top.
 * hits: [{t, power, flash}] shake the camera. sfx: [[t, name, gain]].
 */
function turbo({score, build}) {
  const {segments, duration} = window.TIMELINE;
  const seg = id => segments.find(s => s.id === id);
  const at = (id, word) => word === undefined ? seg(id).t0 : seg(id).tokens.at(word).t0;
  const api = {at, end: id => seg(id).t1, duration};
  const scene = build(api);
  const {hits = [], sfx = [], captionY = 1440, captionHide = []} = scene;
  const chunks = captionChunks(segments);
  const mixer = document.createElement('canvas');
  mixer.width = 1080; mixer.height = 1920;
  const mix2d = mixer.getContext('2d', {alpha: false});
  function draw(t) {
    let dx = 0, dy = 0, dr = 0, zoom = 1;
    for (const [i, h] of hits.entries()) {
      const u = t - h.t;
      if (u < 0 || u > .8) continue;
      const a = h.power * exp(-7.5 * u);
      dx += a * sin(u * 88 + i * 2); dy += a * cos(u * 71 + i); dr += a * .0007 * sin(u * 63 + i); zoom += a * .0022;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    box(0, 0, 1080, 1920, 0, C.ink);
    const cam = scene.camera?.(t) ?? {};
    layer(540 + dx, 960 + dy, () => {
      ctx.translate(-(cam.x ?? 540), -(cam.y ?? 960));
      scene.paint(t, api);
    }, dr + (cam.rot ?? 0), zoom * (cam.zoom ?? 1) * 1.02);
    for (const h of hits) {
      const u = t - h.t;
      if (h.flash && u >= 0 && u < .1) { ctx.globalAlpha = h.flash * (1 - u / .1); box(0, 0, 1080, 1920, 0, '#fff'); ctx.globalAlpha = 1; }
    }
    scene.overlay?.(t, api);
    if (!captionHide.some(([a, b]) => t >= a && t < b)) captions(t, chunks, typeof captionY === 'function' ? captionY(t) : captionY);
  }
  window.__init = async () => {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    await Promise.all([original.decode(), ...(scene.images ?? []).map(i => i.decode()), ...[600, 800, 900].map(w => document.fonts.load(w + ' 48px Mont', 'Åå5'))]);
    return {duration, score, sfx: sfx.map(([t, name, gain = 1]) => ({t: max(0, t), name, gain}))};
  };
  const blur = Number(new URLSearchParams(location.search).get('blur') ?? 7);
  window.__seek = t => {
    // A 180 degree shutter at 30 fps: average several moments within half a frame.
    for (let i = 0; i < blur; i++) {
      draw(max(0, t + i / blur / 60));
      mix2d.globalAlpha = 1 / (i + 1);
      mix2d.drawImage(canvas, 0, 0);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.drawImage(mixer, 0, 0);
  };
}
