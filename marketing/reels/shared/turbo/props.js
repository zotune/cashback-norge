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
// A tear-off calendar. ring: 0 to 1 draws a red circle around the day.
function almanac(x, y, s, rot, month, day, ring = 0) {
  layer(x, y, () => {
    box(-216, -250, 450, 520, 34, '#02051255'); box(-228, -264, 456, 520, 34, C.paper, C.ink, 14);
    box(-221, -257, 442, 136, [27, 27, 0, 0], C.red); flat(month, 0, -186, 82, '#fff', {width: 400});
    for (const u of [-120, 120]) box(u - 14, -304, 28, 80, 12, '#8c9bbd', C.ink, 9);
    flat(String(day), 0, 70, 270, C.ink, {width: 390});
    if (ring > 0) { ctx.save(); ctx.setLineDash([1100 * ring, 2000]); oval(0, 62, 200, 146, null, C.red, 20); ctx.restore(); }
  }, rot, s);
}
// An open laptop. The screen is 600 by 380 with its middle at the origin.
function laptop(x, y, s, rot, draw, {screen = '#eef2fb', lid = '#c9d2e6'} = {}) {
  layer(x, y, () => {
    box(-330, -220, 660, 440, 34, lid, C.ink, 14);
    ctx.save(); const p = new Path2D(); p.roundRect(-300, -190, 600, 380, 16); ctx.clip(p); box(-300, -190, 600, 380, 0, screen); draw?.(); ctx.restore();
    path('M-330 220 H330 L420 306 H-420Z', '#e3e8f3', C.ink, 14); line('M-280 262 H280', '#9aa7c2', 16); path('M-420 306 H420 V326 Q420 340 400 340 H-400 Q-420 340 -420 326Z', '#8c9bbd', C.ink, 12);
  }, rot, s);
}
function heart(x, y, s, rot, fill = C.red, draw) {
  layer(x, y, () => { path('M0 150 C-250 10 -210 -170 -90 -160 Q-20 -154 0 -84 Q20 -154 90 -160 C210 -170 250 10 0 150Z', fill, C.ink, 14); line('M-128 -84 Q-116 -118 -84 -122', '#ffffffb0', 16); draw?.(); }, rot, s);
}
// Round price sticker with a wavy edge.
function badge(x, y, r, rot, fill, draw) {
  if (r > 0) layer(x, y, () => { let d = ''; for (let i = 0; i <= 96; i++) { const a = i * tau / 96, q = r * (1 + .055 * cos(a * 16)); d += (i ? 'L' : 'M') + q * cos(a) + ' ' + q * sin(a); } path(d + 'Z', fill, C.ink, 14); draw?.(); }, rot);
}
// Cartoon eyes on things. look: -1 to 1. shut: 1 is happy, -1 is worn out.
function eyes(x, y, gap, r, look = 0, {mad = 0, shut = 0, lash = false} = {}) {
  for (const side of [-1, 1]) layer(x + side * gap, y, () => {
    if (shut) { path(`M${-r} ${shut * r * .3} Q0 ${-shut * r} ${r} ${shut * r * .3}`, null, C.ink, r * .3); return; }
    oval(0, 0, r, r * 1.12, '#fff', C.ink, r * .22); oval(look * r * .4, r * .1, r * .46, r * .52, C.ink); oval(look * r * .4 - r * .16, -r * .14, r * .15, r * .15, '#fff');
    if (mad) line(`M${-side * r * 1.1} ${-r * .55} L${side * r * 1.1} ${-r * 1.35}`, C.ink, r * .36);
    if (lash) for (const q of [-.5, 0, .5]) line(`M${r * 1.1 * sin(q)} ${-r * 1.2 * cos(q)} L${r * 1.65 * sin(q)} ${-r * 1.7 * cos(q)}`, C.ink, r * .2);
  });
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
// Grandma: bun, knitting needle and glasses, drawn on the mascot's head.
function granny(tilt, turn = 0, {shades = false} = {}) {
  onHead(() => {
    for (const [x, y, r] of [[-60, -176, 58], [10, -196, 66], [80, -184, 58]]) oval(x, y + 6, r, r * .74, '#dfe4ee', C.ink, 10);
    oval(18, -262, 74, 62, radial(0, -280, 100, '#ffffff', '#d5dbe8', '#a3adc2'), C.ink, 11); line('M-20 -270 Q18 -304 56 -268 M-14 -244 Q20 -270 52 -242', '#97a2ba', 7);
    line('M-60 -304 L104 -214', C.ink, 20); line('M-60 -304 L104 -214', C.red, 9); oval(-62, -306, 15, 15, C.red, C.ink, 7);
    const lens = (x, y, r) => shades ? path(`M${x - r * 1.15} ${y - r * .7} H${x + r * 1.15} L${x + r * .8} ${y + r * .8} H${x - r * .8}Z`, '#0b0f20', C.ink, 12) : oval(x, y, r * 1.14, r * 1.1, '#dff4ff38', C.ink, 13);
    layer(0, 0, () => { lens(-57, 26, 62); lens(100, 20, 58); line('M8 22 H42', C.ink, 13); if (shades) line('M-96 2 L-70 26 M62 -4 L88 20', '#ffffffa0', 10); });
  }, tilt, turn);
}
// The usual companion from 186 on: the quokka to the left, cheering once `won` is reached.
function buddy(t, won = 1e9, {inn = 0, wink = 1e9, ...more} = {}) {
  const on = t > won;
  hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: on && t < won + .45 ? 1 : 0, wink: pulse(t, wink, .18), feet: stand(), ...(on ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]}), ...more});
}
// The small bump and flash that go with every change of shot, and the matching sound.
const cuts = (...times) => times.map(t => ({t, power: 14, flash: .4}));
const swings = (...times) => times.map(t => [t, 'swing', .6]);
const wobble = (t, at, size = .1) => t < at ? 0 : size * exp(-5 * (t - at)) * sin((t - at) * 40);
// A car from the side, nose to the right, with its wheels on y. driver() is clipped to the window.
function car(x, y, s, rot, t, {col = '#2f73ff', hi = '#7fa9ff', roll = 0, face, driver} = {}) {
  layer(x, y, () => {
    path('M-360 -84 Q-372 -210 -300 -226 L-210 -238 L-120 -396 Q-104 -420 -70 -420 H70 Q104 -420 126 -394 L214 -240 L320 -214 Q372 -200 368 -84 Q368 -54 340 -54 H-330 Q-358 -54 -360 -84Z', col, C.ink, 16);
    const w = 'M-176 -236 L-94 -366 Q-86 -380 -68 -380 H64 Q82 -380 92 -366 L172 -236Z'; path(w, '#d6f1ff'); ctx.save(); ctx.clip(new Path2D(w)); driver?.(); ctx.restore(); path(w, null, C.ink, 13);
    line('M-330 -186 H190', hi, 13); box(-366, -110, 60, 42, 12, '#c9d2e6', C.ink, 10); box(316, -110, 60, 42, 12, '#c9d2e6', C.ink, 10); box(-362, -190, 30, 46, 10, C.red, C.ink, 8); box(-20, -200, 62, 18, 8, C.ink);
    for (const m of [-212, 206]) { path(`M${m - 98} -54 A98 98 0 0 1 ${m + 98} -54Z`, C.ink); layer(m, -66, () => { oval(0, 0, 74, 74, '#1b2140', C.ink, 12); oval(0, 0, 40, 40, '#c9d2e6', C.ink, 9); line('M-32 0 H32 M0 -32 V32', C.ink, 9); }, roll); }
    face?.();
  }, rot, s);
}
// A two-seat sofa standing on y. face() is drawn on the backrest.
function couch(x, y, s, rot = 0, {col = '#7434e6', hi = '#9a68f5', face} = {}) {
  layer(x, y - 160 * s, () => {
    for (const m of [-190, 190]) line(`M${m} 120 V152`, C.ink, 30); path('M-220 20 V-170 Q-220 -220 -170 -220 H170 Q220 -220 220 -170 V20Z', col, C.ink, 15); line('M-190 -186 H-60', '#ffffff70', 13); face?.();
    box(-210, -20, 206, 110, 26, hi, C.ink, 13); box(4, -20, 206, 110, 26, hi, C.ink, 13); box(-230, 70, 460, 66, 18, col, C.ink, 14); for (const m of [-1, 1]) box(m * 236 - 44, -90, 88, 226, 36, col, C.ink, 14);
  }, rot, s);
}
// The tilt buddy() uses, for things worn on its head.
const sway = t => .07 * sin(t * 8);
// The money shots most ad reels share: a prop beside the mascot, then the rate on a sticker.
function rateShot(t, from, won, tone, rate, prop, {small = 'tilbake', top, y = 850, r = 256, ...more} = {}) {
  const on = t > won, inn = 500 * (1 - rise(t, from));
  stage(t, on ? 'green' : tone, {floor: 1490}); prop(inn, on);
  if (on) {
    badge(735, y, r * rise(t, won), .05 * sin(t * 4), C.yellow, () => { if (top) flat(top, 0, -.4 * r, .22 * r, C.ink); flat(rate, 0, top ? .03 * r : -.11 * r, .62 * r, C.ink, {width: 1.64 * r}); flat(small, 0, (top ? .45 : .36) * r, .27 * r, C.ink); });
    coins(t - won, 735, 1200, 34, {up: 1300});
  }
  buddy(t, won, {inn, wink: won + .8, ...more}); vignette(.35);
}
// What it costs, then what comes back.
function sumShot(t, from, got, tone, buy, price, back, {name = 'Du får tilbake', ...more} = {}) {
  stage(t, tone, {floor: 1490}); row(t, from, 735, 850, buy, price, {w: 570, size: 118}); row(t, got, 735, 1130, name, back, {on: true, w: 570, size: 138});
  buddy(t, got, {wink: got + .6, ...more}); coins(t - got, 735, 1100, 34); vignette(.35);
}
// The site on a phone, with the open tab underlined.
function sitePhone(t, x, y, s, tabs, open, draw) {
  phone(x, y, s, .02 * sin(t * 4), () => { box(-254, -340, 508, 96, 0, '#fff'); tabs.forEach((w, i) => { const mid = tabs.length > 1 ? -120 + i * 244 : 0; flat(w, mid, -292, 48, open === i ? C.ink : '#8c9bbd', {width: 220 + 200 * (tabs.length < 2)}); if (open === i) box(mid - 100, -254, 200, 12, 6, C.green); }); draw?.(); });
}
// A student's cap and a child's propeller cap, both for onHead's place on the head.
const gradCap = tilt => onHead(() => { path('M-120 -120 Q20 -196 164 -124 L156 -74 Q20 -140 -112 -72Z', '#1b2140', C.ink, 12); path('M-190 -176 L20 -252 L236 -180 L28 -104Z', '#1b2140', C.ink, 13); line('M28 -178 Q150 -170 176 -146 V-84', C.yellow, 10); oval(176, -72, 15, 22, C.yellow, C.ink, 7); }, tilt);
const kidCap = (t, tilt = 0) => onHead(() => { path('M-140 -112 C-140 -260 180 -264 180 -112 Q20 -170 -140 -112Z', C.red, C.ink, 14); path('M-30 -148 C-20 -230 60 -230 70 -148 Q20 -158 -30 -148Z', C.yellow, C.ink, 9); path('M130 -128 Q290 -132 290 -84 Q210 -104 140 -92Z', C.blue, C.ink, 12); line('M20 -226 V-262', C.ink, 13); const w = 92 * cos(t * 26); path(`M20 -262 Q${20 + w / 2} -296 ${20 + w} -262 Q${20 + w / 2} -240 20 -262 Q${20 - w / 2} -296 ${20 - w} -262 Q${20 - w / 2} -240 20 -262Z`, C.mint, C.ink, 9); }, tilt);
