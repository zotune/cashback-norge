// 149 · Mittens on the run. Label prices are Smartlapper's own, the 48 kr is Sparebørsen's (script.json).
const WOOL = [['#e9213f', '#8c0c28'], ['#2f73ff', '#0a2a86'], ['#14bd77', '#066140'], ['#ff9d1c', '#a83c00'], ['#ff4a98', '#8a0f50']];
function vott(x, y, s, n, t, {run: go = 0, happy = 0, sad = 0, name = '', rot = 0, mad = 0} = {}) {
  const [a, b] = WOOL[n % 5];
  layer(x, y, () => {
    if (go) for (const o of [0, PI]) { const p = t * 17 + n + o, u = (o ? 44 : -44) + 60 * cos(p), v = 214 - 44 * max(0, sin(p)); line(`M${o ? 44 : -44} 130 Q${u * .6} ${v - 40} ${u} ${v}`, C.ink, 28); line(`M${o ? 44 : -44} 130 Q${u * .6} ${v - 40} ${u} ${v}`, '#5b6788', 12); path(`M${u - 24} ${v + 16} V${v - 14} H${u + 10} Q${u + 46} ${v - 8} ${u + 46} ${v + 16}Z`, '#2b2f3d', C.ink, 9); }
    path('M-112 100 V-60 C-112 -190 112 -190 112 -60 V-50 C130 -110 214 -96 204 -28 C196 26 136 48 112 66 V100Z', linear(-120, -160, 160, 100, a, b), C.ink, 15);
    path('M-80 -60 L-50 -96 L-20 -60 L10 -96 L40 -60 L70 -96', null, '#ffffffc0', 13); box(-128, 82, 256, 66, 22, '#fff7e5', C.ink, 13); for (let i = 0; i < 6; i++) line(`M${-96 + i * 38} 96 V134`, '#d8c9a4', 7);
    eyes(0, -6, 50, 32, happy ? 0 : .5 * sin(t * 4 + n), {shut: happy, mad}); path(sad ? 'M-28 58 Q0 34 28 58' : 'M-30 42 Q0 76 30 42', sad ? null : C.wine, C.ink, 9);
    if (sad) oval(-62 + 4 * sin(t * 6), 30 + 40 * ((t * 1.2 + n * .3) % 1), 11, 16, '#6fd0ff', C.ink, 6);
    if (name) { box(-92, 88, 184, 54, 10, '#fff', C.ink, 7); flat(name, 0, 117, 42, C.ink, {width: 166}); }
  }, rot, s);
}
function snowyard(t, pan = 0) {
  box(-200, -200, 1480, 2320, 0, down(0, 1300, '#4aa8ff', '#d9f0ff')); path('M-200 1010 Q180 880 540 990 T1300 940 V2200 H-200Z', '#cfe6ff', C.ink, 12);
  layer(((-pan % 220) + 220) % 220 - 220, 0, () => { for (let i = 0; i < 8; i++) path(`M${i * 220} 1260 V980 L${i * 220 + 46} 930 L${i * 220 + 92} 980 V1260Z M${i * 220 + 110} 1260 V980 L${i * 220 + 156} 930 L${i * 220 + 202} 980 V1260Z`, i % 2 ? '#ffd83b' : '#ff9d1c', C.ink, 12); line('M-20 1040 H1760 M-20 1180 H1760', C.ink, 30); line('M-20 1040 H1760 M-20 1180 H1760', '#fffdf4', 14); });
  path('M-200 1270 Q100 1230 400 1262 T1300 1250 V2200 H-200Z', '#f4f9ff', C.ink, 13);
  for (let i = 0; i < 34; i++) { const v = (t * (.3 + .3 * hash(i)) + hash(i + 70)) % 1; oval(1180 * hash(i + 20) - 50 + 40 * sin(t * 2 + i), 1900 * v - 60, 7 + 8 * hash(i + 3), 7 + 8 * hash(i + 3), '#ffffffe0'); }
}
function net(x, y, s, rot) { layer(x, y, () => { line('M0 0 V-330', C.ink, 32); line('M0 0 V-330', '#a4561c', 14); path('M-130 -400 C-150 -230 -40 -190 60 -220 C150 -250 150 -350 130 -400Z', '#ffffff50', C.ink, 9); for (let i = 0; i < 5; i++) line(`M${-100 + i * 50} -396 L${-60 + i * 40} -224`, '#ffffffd0', 6); oval(0, -402, 134, 44, null, C.ink, 26); oval(0, -402, 134, 44, null, C.red, 11); }, rot, s); }
function merkelapp(x, y, w, name, on, rot = 0) { layer(x, y, () => { box(-w / 2, -w * .2, w, w * .4, 9, on ? '#fff' : '#e8edf7', C.ink, 6); if (on) flat(name, 0, 2, w * .27, C.ink, {width: w - 14}); }, rot); }
turbo({score: 'turbo-1', build({at, duration}) {
  const flee = at('hook', 2), kids = at('hook', 5), why = at('why'), never = at('why', 4), price = at('price'), nn = at('price', 3), ship = at('price', 7), cash = at('cash'), pay = at('cash', 4), half = at('cash', 9), where = at('where'), w1 = at('where', 1), w2 = at('where', 2), w3 = at('where', 4), fin = at('end'), bio = at('end', 5);
  const names = ['Ola', 'Mia', 'Jo', 'Eva', 'Ali', 'Nora', 'Leo'];
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: flee, power: 30, flash: .3}, {t: kids, power: 26}, {t: why, power: 14, flash: .4}, {t: never, power: 30}, {t: price, power: 14, flash: .4}, {t: nn, power: 50, flash: .5}, {t: ship, power: 40, flash: .3}, {t: cash, power: 14, flash: .4}, {t: pay, power: 56, flash: .6}, {t: half, power: 40, flash: .3}, {t: where, power: 14, flash: .4}, ...[w1, w2, w3].map(v => ({t: v, power: 30})), {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'horn', 1], [.05, 'swing', 1], [flee, 'boing', 1], [flee + .3, 'boing', .7], [kids, 'swing', 1], [why, 'scratch', .8], [never, 'slurp', .6], [price, 'whoosh', .8], ...[0, 1, 2, 3, 4, 5].map(i => [price + .1 + i * .09, 'click', 1.2]), [nn, 'punch', 1.2], [ship, 'bell', .8], [cash, 'swing', .7], [pay, 'coins', 1.4], [pay, 'punch', 1], [half, 'pop', 1.2], [where, 'swing', .7], ...[w1, w2, w3].flatMap(v => [[v, 'pop', 1.2], [v, 'punch', .5]]), [fin, 'boing', .9], [bio, 'pop', 1]],
    camera: t => t < why ? {zoom: 1.02 + .14 * exp(-5 * t), rot: .018 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The great escape.
          snowyard(t, t * 900); const bob = o => -26 * abs(sin(t * 17 + o));
          vott(300, 1010 + bob(2), .62, 2, t, {run: 1, rot: .1}); vott(960, 1020 + bob(4), .6, 4, t, {run: 1, rot: .12});
          hero({t, x: 220, y: 1230 - 22 * abs(sin(t * 15)), s: .86, rot: .1, turn: .4, look: .9, mad: .7, tilt: .05 * sin(t * 15), feet: run(t), left: [-200, -40 + 40 * sin(t * 15), -.8], right: [180, -130, .6]});
          net(376, 1130 - 22 * abs(sin(t * 15)), .9, .62 + .24 * sin(t * 10)); paw(376, 1130 - 22 * abs(sin(t * 15)), .6, .86);
          vott(620, 1230 + bob(0), 1, 0, t, {run: 1, rot: .1}); vott(900, 1330 + bob(1), 1.12, 1, t, {run: 1, rot: .12 + .05 * sin(t * 17)}); vott(560, 1420 + bob(3), .8, 3, t, {run: 1, rot: .1});
          for (let i = 0; i < 10; i++) { const v = (t * 2.2 + i / 10) % 1; oval(900 - 900 * v, 1520 - 90 * sin(v * PI) + 20 * hash(i), 26 * (1 - v) + 8, 22 * (1 - v) + 8, '#fff', C.ink, 6); }
          speedLines(t, .3, {x: 640, y: 1150, hole: 640});
          vignette(.35);
        }],
        [why, () => {
          stage(t, 'night', {floor: 1500}); const inn = 500 * (1 - rise(t, why));
          layer(0, inn, () => {
            [[330, 960, 1, -.3], [560, 890, 4, .1], [780, 950, 2, .3], [440, 1040, 3, .2], [680, 1050, 0, -.15]].forEach(([x, y, n, r], i) => vott(x, y + 8 * sin(t * 4 + i), .8, n, t, {sad: 1, rot: r}));
            box(170, 1110, 760, 370, 20, down(1110, 1480, '#d59a5b', '#a86b30'), C.ink, 18); line('M190 1240 H910', '#8a5520', 9); card(550, 1300, 560, 150, () => flat('HITTEGODS', 0, 4, 92, C.ink, {width: 480}), {rot: -.03});
          });
          if (t > never) { const v = clamp((t - never) / .5); layer(870, 790, () => flat('?', 0, 0, 260, C.yellow, {w: 44, edge: C.ink}), .1 * sin(t * 6), rise(t, never)); }
          vignette(.55);
        }],
        [price, () => {
          const won = t > nn; stage(t, 'sky', {floor: 1500}); const inn = 500 * (1 - rise(t, price)), n = 42 * clamp((t - price - .08) / .55);
          layer(600, 1080 + inn, () => { box(-376, -420, 780, 830, 26, '#02051255'); box(-390, -436, 780, 830, 26, '#fffdf4', C.ink, 16); for (let i = 0; i < 42; i++) merkelapp(-310 + (i % 6) * 124, -370 + Math.floor(i / 6) * 116, 112, names[(i + Math.floor(i / 6)) % 7], i < n); }, .02 * sin(t * 4));
          if (won) badge(820, 800, 200 * rise(t, nn), .1 + .04 * sin(t * 5), C.red, () => { flat('99', 0, -22, 190, '#fff'); flat('kroner', 0, 92, 62, C.yellow); });
          if (t > ship) stamp(t, ship, 'GRATIS FRAKT', 620, 1360, 88, {col: C.green, bg: '#eafff5', rot: -.06});
          hero({t, x: 170, y: 1200 + inn, s: .82, turn: .4, look: .9, tilt: .06 * sin(t * 7), bulge: won && t < nn + .35 ? 1 : 0, wink: pulse(t, ship + .3, .16), feet: stand(), left: [-150, 90, -.2], right: [190, -20 + 14 * sin(t * 9), .5]});
          vignette(.4);
        }],
        [cash, () => {
          const won = t > pay; stage(t, won ? 'green' : 'violet', {floor: 1500});
          row(t, cash + .1, 722, 840, '42 lapper', '99 kr', {cutAt: pay, size: 150, w: 590}); if (won) row(t, pay + .06, 722, 1100, 'Etter 48 kr tilbake', '51 kr', {on: true, size: 170, w: 590});
          vott(860, 1360 - 30 * abs(sin(t * 9)), .7, 1, t, {happy: won, name: 'Ola'});
          hero({t, x: 210, y: 1190, s: .86, turn: .3, look: .8, tilt: .07 * sin(t * 7), bulge: won && t < pay + .4 ? 1 : 0, wink: pulse(t, half, .18), feet: stand(), ...(won ? cheer(t, 200, 204) : {left: [-160, 80, -.2], right: [200, 10, .4]})});
          if (won) coins(t - pay, 700, 1050, 34);
          vignette();
        }],
        [where, () => {
          stage(t, 'orange', {floor: 1500}); line('M-60 730 Q540 830 1140 730', C.ink, 26); line('M-60 730 Q540 830 1140 730', '#fffdf4', 11);
          const tagOn = (v, x, y, n, r) => { if (t > v - .05) layer(x, y, () => merkelapp(0, 0, 176, n, true), r, 1 + 1.2 * exp(-14 * max(0, t - v))); };
          layer(230, 1010 + 8 * sin(t * 3), () => { path('M-150 -210 L-60 -250 H60 L150 -210 L196 40 L120 70 L104 -40 V200 H-104 V-40 L-120 70 L-196 40Z', linear(-150, 0, 150, 0, '#2f73ff', '#1457e6'), C.ink, 16); line('M0 -240 V196', C.yellow, 15); for (const m of [-1, 1]) box(m * 58 - 32, 60, 64, 70, 10, '#0a2a86', C.ink, 9); for (const m of [-1, 1]) box(m * 60 - 13, -282, 26, 62, 6, '#e4b070', C.ink, 8); }, .05 * sin(t * 4)); tagOn(w1, 230, 990, 'Ola', -.05);
          layer(566, 1240, () => { box(-90, -250, 180, 420, 40, linear(-90, 0, 90, 0, '#14bd77', '#0a9a5f'), C.ink, 16); box(-56, -330, 112, 90, 18, '#fffdf4', C.ink, 14); box(-22, -386, 44, 66, 14, C.red, C.ink, 12); line('M-52 -200 V100', '#ffffff80', 14); }, .06 * sin(t * 5)); tagOn(w2, 566, 1230, 'Mia', .04);
          layer(860, 1310, () => { box(-190, -130, 380, 240, 34, linear(0, -130, 0, 110, '#ff4a98', '#e5287d'), C.ink, 16); box(-206, -166, 412, 84, 30, '#ff9dc6', C.ink, 15); box(-46, -110, 92, 60, 14, C.yellow, C.ink, 11); }, -.03); tagOn(w3, 860, 1334, 'Jo', -.05);
          hero({t, x: 880, y: 1010, s: .56, look: -.7, tilt: .06 * sin(t * 7), wink: pulse(t, w3 + .3, .16), feet: null, left: [-230, 30 + 40 * pulse(t, w2, .12), -.6], right: [180, 60, .3]});
          vignette(.4);
        }],
        [fin, () => {
          snowyard(t, 0); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = o => -34 * abs(sin(t * 6.4 + o));
          vott(180, 1240 + inn + hop(1), .8, 2, t, {happy: 1, name: 'Mia', rot: -.08}); vott(900, 1240 + inn + hop(2), .84, 4, t, {happy: 1, name: 'Eva', rot: .08});
          hero({t, x: 540, y: 1140 + inn + hop(0) * .6, s: .92, tilt: .07 * sin(t * 6.4), wink: pulse(t, fin + .7, .2), feet: stand(), left: [-230, 40, -.6], right: [230, 40, .6]});
          vott(330, 1390 + inn + hop(.6), .82, 0, t, {happy: 1, name: 'Ola'}); vott(740, 1390 + inn + hop(1.6), .82, 1, t, {happy: 1, name: 'Leo'});
          if (t > bio - .4) party(t - bio + .4, 540, 1000);
          vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Smartlapper');
      cut(t, [
        [-1, () => { slam(t, -.4, 'STOPP DEM!', 540, 342, 150, {fill: C.yellow, rot: -.02}); slam(t, t < flee ? -.35 : flee, 'VOTTENE RØMMER', 540, 476, 120); }],
        [why, () => { slam(t, why, 'UTEN NAVN', 540, 370, 150, {fill: C.yellow}); slam(t, never, 'kommer de ikke hjem', 540, 500, 84); }],
        [price, () => { slam(t, price, '42 NAVNELAPPER', 540, 420, 124, {fill: C.yellow}); }],
        [cash, () => { slam(t, t < pay ? cash : pay, t < pay ? 'OG SÅ ...' : '48 KR TILBAKE', 540, 400, t < pay ? 158 : 136, {fill: C.yellow}); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [where, () => { slam(t, where, 'MERK ALT', 540, 400, 168, {fill: C.yellow}); slam(t, w3 + .2, 'på én kveld', 540, 530, 84); }],
        [fin, () => outro(t, fin, bio, 'REDD VOTTENE!', '99 kr − 48 kr = 51 kr', {size: 132, small: 78})],
      ]);
    },
  };
}});
