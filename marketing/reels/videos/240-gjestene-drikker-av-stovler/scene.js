// 240 · A party with three glasses and a lot of imagination. The rate is Sparebørsen's ordinary one (script.json).
const vin = '#c50f2f';
// Stands on y. niva: how full it is.
const glasset = (x, y, s, rot, {niva = .6, col = vin} = {}) => layer(x, y, () => { path('M-76 -300 Q-90 -130 0 -120 Q90 -130 76 -300Z', '#e6f6ffd0'); if (niva) path(`M${-82 + 4 * niva} ${-150 - 120 * niva} Q-70 -128 0 -126 Q70 -128 ${82 - 4 * niva} ${-150 - 120 * niva}Z`, col); path('M-76 -300 Q-90 -130 0 -120 Q90 -130 76 -300Z', null, C.ink, 13); oval(0, -300, 76, 15, '#ffffff90', C.ink, 10); line('M0 -120 V-14', C.ink, 20); oval(0, -6, 62, 15, '#e6f6ff', C.ink, 11); line('M-52 -270 Q-58 -190 -34 -158', '#ffffffe0', 10); }, rot, s);
function gullfisk(x, y, s, rot, t, {look = 0} = {}) { layer(x, y, () => { layer(-70, 0, () => path('M10 0 L-64 -52 Q-44 0 -64 52Z', '#ff8a00', C.ink, 11), .3 * sin(t * 15)); path('M-86 0 Q-20 -76 60 -50 Q106 -30 106 0 Q106 30 60 50 Q-20 76 -86 0Z', '#ff9d1c', C.ink, 12); path('M-20 -54 Q10 -100 44 -56', '#ffc27a', C.ink, 9); oval(56, -14, 28, 30, '#fff', C.ink, 9); oval(62 + 6 * look, -12, 13, 15, C.ink); oval(100, 14, 11, 9 + 7 * abs(sin(t * 11)), C.wine, C.ink, 6); }, rot, s); }
const bolle = (x, y, s, rot, t, inn) => layer(x, y, () => { path('M-90 -230 C-220 -190 -220 0 -90 0 H90 C220 0 220 -190 90 -230Z', '#e6f6ffb0'); path('M-172 -140 Q0 -160 172 -140 C176 -60 150 0 90 0 H-90 C-150 0 -176 -60 -172 -140Z', '#43b0ffb0'); inn?.(); path('M-90 -230 C-220 -190 -220 0 -90 0 H90 C220 0 220 -190 90 -230Z', null, C.ink, 15); oval(0, -230, 92, 18, '#ffffff80', C.ink, 12); line('M-150 -150 Q-160 -90 -130 -50', '#ffffffe0', 12); for (let i = 0; i < 3; i++) bubble(-50 + 40 * i, -40 - ((t * 70 + i * 40) % 110), 9); }, rot, s);
const stovel = (x, y, s, rot, t, inn) => layer(x, y, () => { inn?.(); path('M-80 -240 H76 V-44 Q112 -14 190 -2 Q236 12 232 66 H-80Z', '#0a9a5f', C.ink, 15); box(-92, 58, 338, 42, 15, '#1b2140', C.ink, 12); box(-92, -266, 182, 54, 17, '#fff', C.ink, 12); line('M-42 -180 V16', '#ffffff50', 18); }, rot, s);
const vase = (x, y, s, rot, t) => layer(x, y, () => { for (const [a, c] of [[-.4, C.red], [0, C.yellow], [.4, '#ff9ccd']]) layer(0, -190, () => { line('M0 0 V-120', '#0a7a48', 13); for (let k = 0; k < 6; k++) oval(28 * cos(k * tau / 6), -140 + 28 * sin(k * tau / 6), 22, 22, c, C.ink, 7); oval(0, -140, 16, 16, '#fff', C.ink, 6); }, a + .05 * sin(t * 7)); path('M-50 -210 H50 Q30 -150 76 -90 Q90 0 40 0 H-40 Q-90 0 -76 -90 Q-30 -150 -50 -210Z', '#7434e6', C.ink, 14); line('M-46 -90 Q-54 -50 -34 -24', '#ffffffa0', 11); }, rot, s);
// The uncle: moustache, flat cap and a big appetite.
const onkel = tilt => onHead(() => { path('M20 92 C-10 60 -80 66 -112 118 C-70 132 -20 128 20 104 C60 128 110 132 150 108 C120 62 50 60 20 92Z', '#6d3a1a', C.ink, 11); path('M-150 -100 C-170 -220 40 -270 170 -200 Q220 -160 196 -104 Q20 -160 -150 -100Z', '#5d6a8c', C.ink, 14); path('M60 -130 C170 -150 300 -120 310 -76 C240 -90 150 -84 90 -74Z', '#39435f', C.ink, 13); }, tilt);
const duk = (y, tone = '#fff') => { box(-200, y, 1480, 1000, 0, tone, C.ink, 16); for (let i = 0; i < 9; i++) path(`M${-60 + i * 140} ${y} v60 a70 46 0 0 0 140 0 v-60Z`, i % 2 ? '#ffe1ea' : '#fff', C.ink, 9); };
turbo({score: 'turbo-2', build({at, duration}) {
  const gj = at('hook', 2), tre = at('hook', 7), boot = at('boot'), st = at('boot', 2), ta = at('boot', 3), bo = at('boot', 5), cash = at('cash'), pct = at('cash', 6), sum = at('sum'), got = at('sum', 6), tip = at('tip'), knus = at('tip', 4), ett = at('tip', 6), fin = at('end'), fi = at('end', 5), bio = at('end', 9);
  return {
    captionY: 1560, captionHide: [[0, boot], [fin, duration]],
    hits: [{t: .02, power: 46, flash: .8}, {t: gj, power: 40}, {t: tre, power: 56, flash: .4}, ...cuts(boot, cash, sum, tip), {t: st, power: 44, flash: .3}, {t: ta, power: 30, flash: .4}, {t: bo, power: 50}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: knus, power: 70, flash: .5}, {t: fin, power: 24, flash: .5}, {t: fi, power: 44}],
    sfx: [[0, 'bell', 1.1], [0, 'horn', .7], [.4, 'slurp', .9], [gj, 'boing', .9], [tre, 'ding', 1], [tre + .1, 'ding', .9], [tre + .2, 'ding', .9], ...swings(boot, cash, sum, tip), [st, 'slurp', 1.2], [ta, 'swing', .6], [bo, 'bubbles', 1.1], [bo, 'boing', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [knus, 'shatter', 1.3], [knus, 'boing', .8], [ett, 'horn', .7], [fin, 'ding', 1.1], [fi, 'splash', 1], [fi + .1, 'pop', 1], [bio, 'ding', .9]],
    camera: t => t < boot ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - tre)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // A vase, a boot, a bowl. Cheers.
          stage(t, 'orange', {floor: 0}); const a = .06 * sin(t * 8), b = .06 * sin(t * 8 + 2), c = .06 * sin(t * 8 + 4); hero({t, x: 330, y: 930, s: .72, tilt: b, look: .4, left: [-150, 90, -.2], right: [170, -30, .3], front: () => { granny(b); vase(180, 40, .72, .5 + .1 * sin(t * 9), t); }}); hero({t, x: 750, y: 930, s: .74, tilt: c, look: -.5, left: [-150, 90, -.2], right: [170, -30, .3], front: () => { onkel(c); stovel(170, 60, .66, -.4 + .1 * sin(t * 9), t); }}); duk(1280); const n = t > tre ? 1 + .12 * abs(sin(t * 12)) : 1; for (const [i, x] of [640, 790, 940].entries()) glasset(x, 1370, .82 * (n + .02 * i), .03 * sin(t * 9 + i), {niva: 0}); hero({t, x: 280, y: 1330, s: .96, bulge: 1, look: .7 * sin(t * 6), tilt: a * 1.4, left: [-190, -150 + 24 * sin(t * 18), -.8], right: [200, -90 - 24 * sin(t * 18), .7]}); box(-200, 1540, 1480, 700, 0, '#fff', C.ink, 13); vignette(.3);
        }],
        [boot, () => {
          const tante = t > ta; stage(t, tante ? 'pink' : 'teal', {floor: 1490}); const tl = .05 * sin(t * 8);
          if (!tante) { const on = t > st, k = on ? rise(t, st) : 0; hero({t, x: 540, y: 1130, s: 1.2, tilt: tl - .1 * k, shut: 0, blink: on ? .9 : 0, look: .6, feet: stand(), left: [-160, 100, -.2], right: [120, 40 - 30 * k, .2], front: () => { onkel(tl - .1 * k); layer(150, 50 - 40 * k, () => stovel(0, 0, .86, -.3 - 1.1 * k, t)); }}); if (on) for (let i = 0; i < 8; i++) { const q = (t * 2 + i / 8) % 1; path(`M${600 + 70 * hash(i)} ${1130 + 300 * q} q-14 26 0 36 q14 -10 0 -36Z`, vin, C.ink, 6); } }
          else { const on = t > bo, k = on ? rise(t, bo) : .4; hero({t, x: 540, y: 1130, s: 1.2, tilt: tl, look: .5, blink: on ? 1 : 0, feet: stand(), left: [-90, 80, .3], right: [140, 80, -.3], front: () => { granny(tl); bolle(24, 120 + 40 * (1 - k), .78, .05 * sin(t * 9), t, () => gullfisk(30 * sin(t * 7), -80, .74, 0, t, {look: 1})); line('M60 -70 L110 -190', C.ink, 26); line('M60 -70 L110 -190', C.red, 13); }}); shout('!', 860, 900 - 20 * abs(sin(t * 9)), 190, {fill: C.yellow, rot: .1}); }
          vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '4,2 %', (inn, on) => { for (const [i, c] of [vin, C.yellow, '#ff9ccd'].entries()) glasset(570 + i * 170, 1490 + inn - (on ? 40 * abs(sin(t * 8 + i)) : 0), 1.15, .05 * sin(t * 8 + i), {niva: on ? .6 : 0, col: c}); }, {y: 790, r: 236})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Nye glass', '1 000 kr', '42 kr')],
        [tip, () => {
          const u = t - knus, on = u > 0, tl = .06 * sin(t * 9); stage(t, on ? 'red' : 'green', {floor: 1490}); if (!on) for (let i = 0; i < 6; i++) { const k = rise(t, tip + i * .06); glasset(560 + (i % 3) * 170, i < 3 ? 1130 : 1490, .98 * k, .02 * sin(t * 8 + i), {niva: 0}); } else { hero({t, x: 720, y: 1180, s: .98, bulge: u < .7 ? 1 : 0, look: -.7, tilt: tl, feet: stand(), left: [-180, -60, -.5], right: [180, -60, .5], front: () => onkel(tl)}); for (let i = 0; i < 16; i++) { const a = i * tau / 16, q = 500 * min(u, .5) + 30; layer(490 + q * cos(a) * (.6 + hash(i)), 1270 + q * sin(a) * .7 + 900 * u * u, () => path('M-20 -24 L26 -8 L-4 30Z', '#e6f6ff', C.ink, 7), i + t * 8); } bang(u, 490, 1260, 240, '#fff'); } buddy(t, 1e9, {bulge: on && u < .8 ? 1 : 0, mad: on && u >= .8 ? 1 : 0, left: [-170, on ? -120 : 60, -.4], right: [206, on ? -120 : -40, .5]}); vignette(.35);
        }],
        [fin, () => {
          // The fish found the punch.
          const inn = 500 * (1 - rise(t, fin)), on = t > fi, tl = .06 * sin(t * 7), k = on ? rise(t, fi) : 0; stage(t, 'violet', {floor: 0}); hero({t, x: 830, y: 1010 + inn, s: .8, flip: -1, tilt: -tl, look: .6, left: [-150, 90, -.2], right: [190, -120 + 20 * sin(t * 9), .4], front: () => { granny(-tl); glasset(190, -90 + 20 * sin(t * 9), .66, .1); }}); duk(1330 + inn); hero({t, x: 290, y: 1120 + inn, s: 1.02, tilt: tl, bulge: on && t < fi + .7 ? 1 : 0, look: .8, wink: pulse(t, bio + .4, .2), left: [-190, -130 + 20 * sin(t * 9), -.7], right: [200, -110 - 20 * sin(t * 9), .4], front: () => glasset(206, -84 - 20 * sin(t * 9), .74, .1)});  layer(660, 1530 + inn, () => { bolle(0, 0, 1.25, 0, t); path('M-210 -170 Q0 -200 210 -170 C216 -70 180 -6 110 -6 H-110 C-180 -6 -216 -70 -210 -170Z', '#c50f2fc0'); for (const [a, b] of [[-110, -160], [40, -172], [130, -150]]) oval(a, b, 34, 20, C.orange, C.ink, 7); if (on) { gullfisk(0, -330 - 60 * abs(sin(t * 4)) * k, 1.1 * k, -.5 + .2 * sin(t * 4), t, {look: -1}); for (let i = 0; i < 6; i++) { const q = (t * 1.4 + i / 6) % 1; oval(-90 + 180 * hash(i), -220 - 180 * sin(q * PI), 13, 15, vin, C.ink, 6); } } }); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Christiania Glasmagasin via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'BARE 3 GLASS!', 540, 350, 134, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Og gjestene er her', 540, 478, 86); }],
        [boot, () => { if (t < ta) { slam(t, boot, 'ONKEL', 540, 370, 190, {fill: C.yellow}); slam(t, st, 'får støvelen', 540, 508, 92); } else { slam(t, ta, 'TANTE', 540, 370, 190, {fill: C.yellow}); slam(t, bo, 'får gullfiskbollen', 540, 508, 84); } }],
        [cash, () => { slam(t, cash, 'NYE GLASS?', 540, 370, 150, {fill: C.yellow}); slam(t, pct, '4,2 % tilbake', 540, 498, 92); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '42 kr til deg', 540, 510, 90); note('Regneeksempel med 4,2 %'); }],
        [tip, () => { slam(t, tip, 'KJØP TO EKSTRA', 540, 370, 116, {fill: C.yellow}); slam(t, knus, 'Onkel!', 540, 490, 96); }],
        [fin, () => outro(t, fin, bio, 'SKÅL!', 'Hvor er fisken?', {size: 118, small: 88})],
      ]);
    },
  };
}});
