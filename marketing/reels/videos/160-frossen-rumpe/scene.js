// 160 · Frozen to the bench. Price and returns are Saueskinnet's, the rate is Sparebørsen's (script.json).
function park(t, warm = 0) {
  box(-200, -200, 1480, 2320, 0, down(0, 1500, warm ? '#ff9d1c' : '#1457a8', warm ? '#ffe5b0' : '#cbeaff')); oval(880, 700, 90, 90, warm ? '#fff3a6' : '#eef7ff');
  for (let i = 0; i < 6; i++) layer(40 + i * 210, 1330 - 40 * (i % 2), () => { box(-16, -20, 32, 120, 4, '#5b2a10', C.ink, 9); for (const [w, y] of [[110, 0], [88, -90], [60, -170]]) path(`M${-w} ${y} L0 ${y - 150} L${w} ${y}Z`, warm ? '#14833f' : '#0f6f55', C.ink, 11); path('M-40 -236 L0 -320 L40 -236 Q0 -210 -40 -236Z', '#fff'); }, 0, 1 + .3 * hash(i));
  path('M-200 1400 Q300 1350 700 1400 T1300 1390 V2200 H-200Z', '#fff', C.ink, 13);
}
function benk(x, y, w) { for (const m of [-1, 1]) { box(x + m * (w / 2 - 70) - 20, y, 40, 190, 6, '#2b2f3d', C.ink, 11); box(x + m * (w / 2 - 70) - 18, y - 300, 36, 310, 6, '#2b2f3d', C.ink, 11); } for (const v of [-290, -200]) box(x - w / 2, y + v, w, 66, 12, '#c0702c', C.ink, 13); box(x - w / 2 - 20, y - 24, w + 40, 60, 12, '#d98a3e', C.ink, 14); }
function isklump(x, y, s = 1) { layer(x, y, () => { path('M-210 40 C-230 -60 -150 -110 -60 -90 C0 -130 90 -120 130 -80 C220 -90 240 0 210 40 L180 34 L166 130 L130 40 L90 40 L70 170 L30 40 H-20 L-44 120 L-80 40 L-120 38 L-140 150 L-172 38Z', linear(0, -110, 0, 160, '#ffffff', '#9fe3ff', '#4fb8ea'), C.ink, 13); line('M-160 -10 Q-140 -60 -70 -56 M40 -84 Q90 -84 110 -50', '#ffffff', 14); }, 0, s); }
function sau(x, y, s, t, {shades = 0, look = 0, happy = 0, legs = 1, tilt = 0} = {}) {
  layer(x, y, () => {
    if (legs) for (const m of [-110, -50, 60, 116]) box(m - 20, 120, 40, 150, 12, '#2b2f3d', C.ink, 10);
    let d = ''; for (let i = 0; i <= 100; i++) { const a = i * tau / 100, r = 1 + .085 * abs(sin(a * 6)); d += (i ? 'L' : 'M') + 230 * r * cos(a) + ' ' + 165 * r * sin(a); } path(d + 'Z', radial(-60, -90, 330, '#ffffff', '#fff6e2', '#e2d5b8'), C.ink, 15);
    for (const [a, b] of [[-90, -20], [20, 40], [90, -50], [-10, -80], [-120, 60]]) line(`M${a - 24} ${b} q24 -34 48 0`, '#d9c9a3', 10);
    layer(-190, -90, () => { for (const m of [-1, 1]) layer(m * 78, -30, () => oval(m * 40, 0, 56, 24, '#3b3f52', C.ink, 11), m * (.35 + .1 * sin(t * 5))); path('M-84 -50 C-84 -130 84 -130 84 -50 L62 74 Q0 128 -62 74Z', '#3b3f52', C.ink, 14); for (const [a, b, r] of [[-44, -100, 40], [6, -118, 46], [52, -96, 38]]) oval(a, b, r, r * .86, '#fff', C.ink, 10); if (shades) { path('M-76 -44 H76 L60 14 H14 L0 -14 L-14 14 H-60Z', '#0b0f20', C.ink, 10); line('M-54 -30 L-40 -4 M26 -30 L40 -4', '#ffffffa0', 9); } else eyes(0, -20, 34, 25, look, {shut: happy}); path('M-26 62 Q0 88 26 62', null, '#fff', 9); }, tilt + .05 * sin(t * 4));
  }, 0, s);
}
function skinn(x, y, s, rot = 0) { layer(x, y, () => { let d = ''; for (let i = 0; i <= 120; i++) { const a = i * tau / 120, r = .98 + .05 * abs(sin(a * 11)) - .17 * cos(a * 4); d += (i ? 'L' : 'M') + 230 * r * cos(a) + ' ' + 150 * r * sin(a); } path(d + 'Z', radial(0, -40, 280, '#ffffff', '#fff6e2', '#e2d0a8'), C.ink, 14); for (let i = 0; i < 14; i++) line(`M${-150 + 300 * hash(i)} ${-90 + 170 * hash(i + 30)} q16 -26 34 -4`, '#d9c49a', 9); }, rot, s); }
turbo({score: 'turbo-1', build({at, duration}) {
  const bum = at('hook', 1), stuck = at('hook', 4), bench = at('hook', 6), sheep = at('sheep'), never = at('sheep', 2), shop = at('shop'), price = at('shop', 4), cash = at('cash'), pct = at('cash', 5), kron = at('cash', 10), back = at('back'), days = at('back', 3), fin = at('end'), bio = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, sheep], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: bum, power: 26}, {t: stuck, power: 44, flash: .5}, {t: bench, power: 26}, {t: sheep, power: 14, flash: .4}, {t: never, power: 24}, {t: shop, power: 14, flash: .4}, {t: price, power: 46, flash: .4}, {t: cash, power: 14, flash: .4}, {t: pct, power: 40, flash: .4}, {t: kron, power: 56, flash: .5}, {t: back, power: 14, flash: .4}, {t: days, power: 40, flash: .3}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'punch', 1.1], [.12, 'boing', .8], [bum, 'pump', .9], [stuck, 'shatter', 1], [bench, 'boing', .9], [sheep, 'swing', .5], [sheep + .25, 'baa', 1.2], [shop, 'swing', .6], [price, 'kaching', 1.1], [cash, 'swing', .6], [pct, 'pop', 1.1], [kron, 'kaching', 1.1], [kron, 'coins', .7], [back, 'swing', .6], [days, 'bell', .9], [fin, 'shatter', .9], [fin + .1, 'horn', .7], [fin + .8, 'baa', .9], [bio, 'ding', .8]],
    camera: t => t < sheep ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * ease(t, stuck - .1, stuck + .1), y: 960 + 60 * ease(t, stuck - .1, stuck + .1), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // He pulls, the trousers stay.
          park(t); benk(560, 1290, 760); const p = abs(sin(t * 6.2)), pull = 70 * p;
          layer(560, 1270, () => hero({t, x: -40 * p, y: -200 - pull * .4, s: .98, rot: -.1 - .16 * p, bulge: 1, look: .7 * sin(t * 7), tilt: .1 * sin(t * 12), feet: [[-130 - 40 * p, 250, .7 + .3 * sin(t * 22)], [-20 - 40 * p, 270, .7 - .3 * sin(t * 22)]], left: [-220, -80 + 60 * sin(t * 15), -.8], right: [220, -80 - 60 * sin(t * 15), .8], behind: () => { for (let i = 0; i < 5; i++) path(`M${40 + i * 24} 190 Q${70 + i * 28} ${250 + pull * .5} ${70 + i * 30} ${330 + pull}`, null, i % 2 ? '#c50f2f' : '#ff3048', 26); }}));
          isklump(600, 1292, 1.1); for (let i = 0; i < 4; i++) star(470 + 90 * i, 1230 + 50 * hash(i + 5), 34 * abs(sin(t * 7 + i * 2)), '#fff', t);
          for (let i = 0; i < 40; i++) { const r = 6 + 12 * hash(i + 7); oval((hash(i) * 1300 - t * 160 * (.5 + hash(i + 3)) + 13000) % 1300 - 100, (hash(i + 50) * 2000 + t * 300 * (.5 + hash(i + 9))) % 2000 - 40, r, r, '#ffffffd0'); }
          vignette(.35);
        }],
        [sheep, () => {
          park(t); const inn = 400 * (1 - rise(t, sheep));
          path('M250 1330 H1010 L950 1470 H330Z', linear(0, 1330, 0, 1470, '#ffffff', '#6cc7f2'), C.ink, 14); sau(650, 1190 + inn, 1.2, t, {shades: 1, legs: 0}); layer(860, 1040 + inn, () => { path('M-44 -70 H44 L30 60 H-30Z', '#ffb0d0', C.ink, 11); line('M10 -60 L40 -150', C.red, 14); oval(-34, -80, 28, 28, C.orange, C.ink, 9); }, .1 + .04 * sin(t * 4));
          hero({t, x: 170, y: 1200 + inn, s: .8, turn: .4, look: .9, bulge: t > never ? .7 : 0, tilt: .05 * sin(t * 30), feet: stand(), left: [90, 60, .2], right: [-90, 90, -.2]});
          if (t < never + 1.4) { const v = (t * .8) % 1; flat('z', 520 - 40 * v, 900 - 90 * v, 60 + 40 * v, `rgba(255,255,255,${1 - v})`); }
          vignette(.35);
        }],
        [shop, () => {
          stage(t, 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, shop));
          layer(720, 860 + inn, () => { glow(0, 0, 380, '#ffffff70'); skinn(0, 0, 1.15, .04 * sin(t * 4)); eyes(0, -10, 60, 36, -.5, {shut: 1}); path('M-30 50 Q0 80 30 50', null, C.ink, 11); });
          row(t, price - .05, 720, 1250, 'Saueskinn, 65 × 45 cm', '999 kr', {on: true, w: 610, size: 130});
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, price + .5, .18), feet: stand(), left: [-160, 80, -.2], right: [190, -140 + 20 * sin(t * 10), .5]});
          vignette(.35);
        }],
        [cash, () => {
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), won = t > kron;
          badge(700, 860, 240 * rise(t, won ? kron : t > pct ? pct : cash), .05 * sin(t * 4), t > pct ? C.mint : C.paper, () => { if (won) { flat('190 kr', 0, -24, 146, C.ink, {width: 400}); flat('tilbake', 0, 78, 66, C.ink); } else if (t > pct) { flat('19 %', 0, -24, 170, C.ink, {width: 390}); flat('tilbake', 0, 84, 66, C.ink); } else flat('?', 0, 4, 280, C.red); });
          sau(760, 1330 + inn, .62, t, {look: -.6});
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), bulge: won && t < kron + .5 ? 1 : 0, feet: stand(), ...(t > pct ? cheer(t, 200, 200) : {left: [-160, 80, -.2], right: [210, 0, .4]})});
          coins(t - kron, 700, 900, 36); vignette(.35);
        }],
        [back, () => {
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, back)), n = Math.round(100 * ease(t, back, days + .1));
          almanac(710, 1010 + inn, 1.12, .03 * sin(t * 5), 'ANGRE?', n, ease(t, days + .1, days + .5)); sau(860, 1390 + inn, .42, t, {look: -.6});
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .8, tilt: .07 * sin(t * 6), wink: pulse(t, days + .5, .18), feet: stand(), left: [-160, 80, -.2], right: [200, -130 + 20 * sin(t * 12), .5]});
          vignette(.35);
        }],
        [fin, () => {
          park(t, 1); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 14 * abs(sin(t * 5.9)); benk(540, 1300, 900); skinn(330, 1290, 1.02); skinn(760, 1290, 1.02);
          sau(790, 1120 + inn - hop, .84, t, {happy: 1, legs: 0});
          hero({t, x: 300, y: 1090 + inn - hop, s: .9, tilt: .07 * sin(t * 5.9), wink: pulse(t, fin + .8, .2), feet: [[-76, 250 + 10 * sin(t * 9), .4], [66, 250 - 10 * sin(t * 9), -.2]], ...cheer(t, 195, 214)});
          spray(t - fin, 400, 1260, 24, {speed: 1100, up: 700, seed: 9, draw: i => path('M-20 -30 L26 -10 L6 34Z', i % 2 ? '#dff6ff' : '#4fb8ea', C.ink, 7)}); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      ad('Saueskinnet.no');
      cut(t, [
        [-1, () => { slam(t, -.4, 'RUMPA FRØS', 540, 350, 150, {fill: C.yellow, rot: -.02}); slam(t, stuck, 'FAST I BENKEN!', 540, 484, 112); }],
        [sheep, () => { slam(t, sheep, 'SAUEN FRYSER', 540, 362, 134, {fill: C.yellow}); slam(t, never, 'aldri på rumpa', 540, 486, 96); }],
        [shop, () => { slam(t, shop, 'LÅN TRIKSET', 540, 370, 146, {fill: C.yellow}); slam(t, price, 'saueskinn til 999 kr', 540, 494, 78); note('Mini Merino, 24.12.2026. Frakt fra 79 kr'); }],
        [cash, () => { slam(t, t < pct ? cash : pct, t < pct ? 'OG TILBAKE?' : '19 % TILBAKE', 540, 390, 136, {fill: C.yellow}); note('19 % av 999 kr, via Sparebørsen'); }],
        [back, () => { slam(t, back, '100 DAGER', 540, 362, 160, {fill: C.yellow}); slam(t, days, 'til å ombestemme deg', 540, 490, 76); }],
        [fin, () => outro(t, fin, bio, 'REDD RUMPA!', 'Få 19 % tilbake', {size: 150, small: 88})],
      ]);
    },
  };
}});
