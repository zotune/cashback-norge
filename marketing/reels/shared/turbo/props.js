// Props and shot helpers for Turbo reels from 126. Load after turbo.js.
const TONES = {
  blue: ['#1457e6', '#2f73ff', '#0a1a6b80', '#0a2a86'], green: ['#0a9a5f', '#14bd77', '#04261d80', '#066140'],
  red: ['#c50f2f', '#e9213f', '#5d061c80', '#6d0a22'], violet: ['#5a1fc4', '#7434e6', '#26096e90', '#2f0f80'],
  orange: ['#ff8a00', '#ffa21f', '#a83c0070', '#7a2f00'], sky: ['#0f8be0', '#2ba4f5', '#06306e80', '#0a3a8a'],
  pink: ['#e5287d', '#ff4a98', '#7a0a4080', '#8a0f50'], teal: ['#0a7f8c', '#12a0ad', '#03313a80', '#064a54'],
  night: ['#1a2350', '#232e66', '#05081a90', '#0c1230'],
};
function ground(y, fill, edge = C.ink) { box(-200, y, 1480, 2140 - y, 0, fill); line(`M-200 ${y} H1280`, edge, 12); }
function stage(t, tone, {x = 540, y = 960, floor = 1440, speed = .3} = {}) {
  const [a, b, dots, low] = TONES[tone];
  rays(t, a, b, {x, y, speed});
  halftone(dots, {t});
  if (floor) ground(floor, low);
}
// Picks the shot that is running: [[start, draw], ...] in order.
const cut = (t, shots) => shots.findLast(([from]) => t >= from)[1]();
// 0 to 1 with overshoot, already moving on the cut itself.
const rise = (t, at, speed = 15, damp = 8) => spring(t - at + .06, speed, damp);
const thud = (t, at, speed = 34) => t < at ? 0 : exp(-8 * (t - at)) * cos((t - at) * speed);
const note = text => pill(text, 508, 1650, 30, {bg: C.ink, ink: C.paper, edge: C.paper});
const ad = name => pill('Annonse · ' + name, 540, 214, 34, {bg: C.paper});
// Text without an outline, for signs and screens.
const flat = (text, x, y, size, fill = C.ink, options = {}) => shout(text, x, y, size, {w: 0, fill, ...options});
function outro(t, from, bio, top, bottom, {size = 128, small = 84} = {}) {
  slam(t, from, top, 540, 336, size, {fill: C.yellow, rot: -.02});
  if (bottom) slam(t, from + .16, bottom, 540, 452, small);
  if (t > bio) pill('Lenke i bio', 540, 572, 70, {s: spring(t - bio, 18, 9) * (1 + .03 * sin(t * 9))});
  pill('cashbacknorge.no', 508, 1596, 42, {bg: C.ink, ink: C.paper, edge: C.paper});
}
function card(x, y, w, h, draw, {rot = 0, s = 1, fill = C.paper, head, headFill = C.blue, r = 36} = {}) {
  if (s <= 0) return;
  layer(x, y, () => {
    box(-w / 2 + 12, -h / 2 + 16, w, h, r, '#02051255');
    box(-w / 2, -h / 2, w, h, r, fill, C.ink, 13);
    if (head) { box(-w / 2 + 6, -h / 2 + 6, w - 12, 100, [r - 6, r - 6, 0, 0], headFill); line(`M${-w / 2 + 6} ${-h / 2 + 106} H${w / 2 - 6}`, C.ink, 8); shout(head, 0, -h / 2 + 56, 56, {w: 0, width: w - 60}); }
    draw?.();
  }, rot, s);
}
// A wide price row: small name over a big price, with an optional strike.
function row(t, at, x, y, name, price, {on = false, cutAt = 1e9, unit = '', w = 640, size = 110} = {}) {
  card(x, y, w, 226, () => {
    flat(name, -w / 2 + 36, -58, 52, on ? C.deep : '#4b5670', {align: 'left', width: w - 70, weight: 800});
    flat(price, -w / 2 + 34, 38, size, C.ink, {align: 'left', width: w - (unit ? 230 : 70)});
    if (unit) flat(unit, w / 2 - 30, 52, 46, '#4b5670', {align: 'right', weight: 800});
    const k = ease(t, cutAt - .05, cutAt + .12);
    if (k > 0) { const d = `M${-w / 2 + 28} 54 L${mix(-w / 2 + 28, w / 2 - 210, k)} ${mix(54, 22, k)}`; line(d, C.ink, 30); line(d, C.red, 17); }
  }, {s: t < at ? 0 : spring(t - at + .04, 17, 8), fill: on ? C.mint : C.paper});
}
// Rubber stamp that comes down from the camera.
function stamp(t, at, text, x, y, size, {col = C.red, bg = '#fff1f1', rot = -.1, width = 700} = {}) {
  const u = t - at;
  if (u < -.1) return;
  layer(x, y, () => {
    ctx.font = `900 ${size}px Mont`;
    const w = min(width, ctx.measureText(text).width) + size * .9, h = size * 1.6;
    box(-w / 2, -h / 2, w, h, 20, bg, col, size * .16);
    flat(text, 0, 3, size, col, {width});
  }, rot, u < 0 ? 2.6 : 1 + .55 * exp(-14 * u), undefined, u < 0 ? 1 + u / .1 : 1);
}
function phone(x, y, s, rot, draw, {screen = '#eef2fb', frame = '#10172e'} = {}) {
  layer(x, y, () => {
    box(-268, -416, 560, 880, 74, '#02051260');
    box(-280, -432, 560, 880, 74, frame, C.ink, 14);
    ctx.save();
    const p = new Path2D(); p.roundRect(-254, -406, 508, 828, 54); ctx.clip(p);
    box(-254, -406, 508, 828, 0, screen);
    draw?.();
    ctx.restore();
    box(-72, -388, 144, 34, 17, frame);
  }, rot, s);
}
function book(x, y, s, rot, col, title, {spine = '#00000040', face = C.paper} = {}) {
  layer(x, y, () => {
    box(-112, -150, 250, 330, 14, '#02051255');
    box(-118, -156, 246, 322, 12, '#fff8e6', C.ink, 11);
    box(-126, -164, 236, 322, 14, col, C.ink, 12);
    box(-120, -158, 34, 310, 8, spine);
    title.split('|').forEach((w, i, all) => flat(w, 12, -20 + (i - (all.length - 1) / 2) * 62, 56, face, {width: 176}));
    line('M-52 92 H76', face, 9);
  }, rot, s);
}
function parcel(x, y, s, open = 0, {col = '#d59a5b', dark = '#a86b30', text = ''} = {}) {
  layer(x, y, () => {
    box(-300, -330, 600, 340, 20, dark, C.ink, 14);
    box(-300, -300, 600, 310, 20, down(-300, 0, col, '#b97a3d'), C.ink, 14);
    box(-46, -300, 92, 310, 0, '#f0cd94', C.ink, 8);
    for (const side of [-1, 1]) layer(side * 300, -300, () => path(`M0 0 H${-side * 296} L${-side * 280} -70 H${side * 10}Z`, '#e4b070', C.ink, 13), side * 2.2 * open);
    if (text) card(0, -130, 420, 130, () => flat(text, 0, 4, 60, C.ink, {width: 370}), {r: 18});
  }, 0, s);
}
function bubble(x, y, r) { oval(x, y, r, r, '#ffffff38', '#ffffffc8', max(3, r * .16)); oval(x - r * .35, y - r * .35, r * .2, r * .2, '#ffffffd8'); }
function magnifier(x, y, r, rot, inside) {
  layer(x, y, () => {
    box(-26, r, 52, r * 1.35, 22, '#7a3a14', C.ink, 12);
    ctx.save(); const p = new Path2D(); p.arc(0, 0, r, 0, tau); ctx.clip(p); oval(0, 0, r, r, '#dff4ff'); inside?.(); ctx.restore();
    oval(0, 0, r, r, null, C.ink, 42); oval(0, 0, r, r, null, C.yellow, 22);
    line(`M${-r * .66} ${-r * .3} Q${-r * .5} ${-r * .66} ${-r * .12} ${-r * .72}`, '#ffffffc0', 16);
  }, rot);
}
// Things worn on the head. Origin follows the head: eyes near (-57, 26) and (100, 24).
const onHead = (draw, tilt = 0, turn = 0) => layer(5 + turn * 13, -124, draw, tilt);
const coins = (u, x, y, n = 34, o = {}) => spray(u, x, y, n, {seed: 77, speed: 1500, up: 900, life: 1.7, draw: (i, q) => coin(q * 13 + i, 34), ...o});
const party = (u, x = 540, y = 1000, o = {}) => spray(u + .1, x, y, 48, {seed: 910, speed: 1450, up: 1100, gravity: 1200, life: 3.3, draw: confetti, ...o});
const cheer = (t, up = 200, wide = 212) => ({left: [-wide, -up + 26 * sin(t * 13), -1], right: [wide, -up - 26 * sin(t * 13), 1]});
