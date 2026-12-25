// 268 · Grandma pays in coins. Section 3-5 of the central bank act is quoted in script.json.
const gris = (x, y, s, rot, {look = 0, shut = 0} = {}) => layer(x, y, () => {
  for (const m of [-120, -50, 60, 130]) box(m - 28, 90, 56, 110, 16, '#e5287d', C.ink, 12); path('M214 -30 q60 -40 40 -80 q-30 -20 -34 20 q10 40 54 30', null, C.ink, 13); oval(0, 0, 226, 160, '#ff7ab8', C.ink, 17); path('M-170 -110 L-200 -210 L-86 -150Z', '#e5287d', C.ink, 13);
  oval(-196, 22, 62, 52, '#ffb3d6', C.ink, 13); for (const m of [-216, -178]) oval(m, 22, 9, 15, C.ink); eyes(-100, -36, 42, 28, look, {shut}); box(-10, -166, 110, 20, 10, C.ink); line('M40 -120 Q130 -110 170 -40', '#ffffffa0', 15);
}, rot, s);
// A heap of coins on y, h high.
const haug = (x, y, w, h, seed = 1, solv = 4) => { for (let j = 0; j < h / 34; j++) { const k = 1 - j / (h / 34 + .6), n = Math.max(1, Math.floor(w * k / 58)); for (let i = 0; i < n; i++) layer(x + (i - (n - 1) / 2) * 58 + 16 * (hash(seed + i * 7 + j * 31) - .5), y - j * 34, () => { oval(0, 9, 40, 21, '#9a4a05', C.ink, 7); oval(0, 0, 40, 21, (i + j) % solv ? '#ffc21f' : '#dbe2f0', C.ink, 7); }); } };
const kasse = (x, y, s, t, tekst, col = C.ink) => layer(x, y, () => { box(-330, -30, 660, 380, 24, '#7a3a14', C.ink, 16); box(-360, -76, 720, 70, 20, '#c78a48', C.ink, 15); layer(180, -80, () => { box(-120, -190, 240, 190, 22, '#39435f', C.ink, 14); box(-98, -168, 196, 104, 12, '#d8f5c8', C.ink, 8); flat(tekst, 0, -114, 62, col, {width: 180}); for (let i = 0; i < 6; i++) box(-90 + (i % 3) * 64, -50 + ((i / 3) | 0) * 26, 50, 18, 6, '#c9d2e6'); }); }, 0, s);
turbo({score: 'turbo-2', build({at, duration}) {
  const bes = at('hook', 1), myn = at('hook', 5), ko = at('ko'), park = at('ko', 5), lov = at('lov'), t25 = at('lov', 4), nei = at('nei'), sine = at('nei', 6), tip = at('tip'), litt = at('tip', 3), fin = at('end'), full = at('end', 5);
  return {
    captionY: 1560, captionHide: [[0, ko], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: bes, power: 36}, {t: myn, power: 70, flash: .4}, ...cuts(ko, lov, nei, tip), {t: park, power: 34}, {t: t25, power: 60, flash: .5}, {t: sine, power: 66, flash: .5}, {t: litt, power: 34}, {t: fin, power: 24, flash: .5}, {t: full, power: 40, flash: .3}],
    sfx: [[0, 'horn', 1.1], [0, 'coins', 1.2], [bes, 'coins', 1], [myn, 'coins', 1.3], [myn, 'boom', 1], ...swings(ko, lov, nei, tip), [park, 'horn', .9], [park + .3, 'horn', .7], [t25, 'bell', 1.2], [t25, 'punch', .9], [nei + .2, 'coins', .9], [sine, 'press', 1.2], [sine, 'buzz', 1], [litt, 'coins', .8], [litt + .4, 'coins', .8], [fin, 'chirp', 1], [full, 'boing', 1], [full, 'coins', .9]],
    camera: t => t < ko ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - myn)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { const h = 120 + 240 * clamp((t - .1) / 1.5); stage(t, 'teal', {floor: 1490}); const a = .05 * sin(t * 8); hero({t, x: 280, y: 1090, s: 1.02, look: .6, tilt: a, wink: pulse(t, bes + .3, .2), left: [-160, 60, -.3], right: [214, -60 + 40 * sin(t * 13), .5], front: () => granny(a)}); hero({t, x: 860, y: 1090, s: .8, bulge: 1, look: -.8, tilt: .06 * sin(t * 15), left: [-170, -130, -.6], right: [170, -130, .6]}); kasse(560, 1240, 1.16, t, '7 990', C.ink); haug(480, 1150, 380, h, 3); for (let i = 0; i < 9; i++) { const q = (t * 1.6 + i / 9) % 1; layer(470 + 50 * sin(i * 5) - 60 * q, 900 + 230 * q * q, () => coin(t * 9 + i, 34)); } vignette(.35); }],
        [ko, () => { const on = t > park; box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#bfe9ff')); box(580, 560, 700, 700, 12, '#ffd83b', C.ink, 16); box(700, 850, 230, 410, 8, '#3a2350', C.ink, 13); card(840, 690, 420, 130, () => flat('MØBLER', 0, 4, 90, C.ink), {r: 14}); ground(1260, '#5d6a8c'); for (let i = 0; i < 6; i++) line(`M${-60 + i * 220} 1290 L${-160 + i * 220} 1490`, '#ffffffa0', 15); for (let i = 0; i < 9; i++) { const f = 1 - i * .075, x = 930 - 100 * i + 40 * sin(i), y = 1160 + i * 36; hero({t: t + i, x, y: y - 9 * abs(sin(t * 6 + i)), s: .3 + .035 * i, mad: i % 3 === 0 ? 1 : 0, look: .8, tilt: .07 * sin(t * 5 + i * 2), feet: stand(), left: [-150, 110, -.2], right: [150, i % 2 ? 110 : -110, .2]}); } if (on) for (const m of [0, 1]) car(300 + m * 440, 1560, .5, 0, t, {col: m ? C.red : '#2f73ff'}); vignette(.3); }],
        [lov, () => { const on = t > t25; stage(t, on ? 'green' : 'blue', {floor: 1490}); for (const [i, v] of [1, 5, 10, 20].entries()) { const x = 600 + (i % 2) * 280, y = 850 + ((i / 2) | 0) * 330; card(x, y, 260, 300, () => { oval(0, -46, 86, 86, i < 2 ? '#dbe2f0' : '#ffc21f', C.ink, 12); if (i < 2) oval(0, -46, 20, 20, C.paper, C.ink, 9); flat(v + ' kr', 0, i < 2 ? -98 : -44, i < 2 ? 40 : 62, C.ink, {width: 130}); if (on) flat('25 stk', 0, 100, 72, C.red, {width: 220}); }, {s: rise(t, lov + i * .08), rot: .02 * sin(t * 5 + i)}); } buddy(t, t25, {wink: t25 + .5}); vignette(.35); }],
        [nei, () => { const on = t > sine; stage(t, on ? 'red' : 'orange', {floor: 1490}); haug(735, 1470, 580, on ? 400 : 400 * clamp((t - nei) / .5), 9, 1); if (on) stamp(t, sine, 'NEI TAKK', 735, 1010, 120, {width: 520}); const a = sway(t); buddy(t, 1e9, {look: .8, bulge: on ? 1 : 0, left: [-150, on ? -110 : 70, -.4], right: [214, on ? -110 : -20, .5], front: () => granny(a)}); vignette(.35); }],
        [tip, () => { const on = t > litt; stage(t, 'pink', {floor: 1490}); const r = on ? .5 + .1 * sin(t * 9) : 0; gris(740, 1100, 1.16, -r, {look: -.6}); if (on) for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; layer(640 - 70 * q, 940 + 480 * q * q + 60, () => coin(t * 8 + i, 34)); } haug(560, 1476, 240, on ? 90 : 34, 5); buddy(t, 1e9, {look: .8, left: [-150, 70, -.2], right: [214, -30, .5], front: () => granny(sway(t))}); vignette(.35); }],
        [fin, () => { const on = t > full, inn = 500 * (1 - rise(t, fin)), a = .07 * sin(t * 8); stage(t, 'violet', {floor: 1490}); gris(740, 1230 + inn, 1.2 + (on ? .2 * rise(t, full) : 0), .03 * sin(t * (on ? 30 : 6)), {look: -.6, shut: on ? -1 : 0}); if (on) spray((t - full) % 1.1, 780, 1010, 14, {seed: 40, speed: 700, up: 900, life: 1.1, draw: (i, q) => coin(q * 13 + i, 30)}); hero({t, x: 240, y: 1180 + inn, s: 1, tilt: a, wink: pulse(t, full + .4, .2), feet: stand(), ...cheer(t, 200, 206), front: () => granny(a)}); vignette(.35); }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, '8 000 KR I MYNT!', 540, 350, 118, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Bestemor, hva gjør du?', 540, 476, 78); }],
        [ko, () => { slam(t, ko, 'SE PÅ KØEN!', 540, 370, 140, {fill: C.yellow}); slam(t, park, 'Helt ut på parkeringen', 540, 496, 78); }],
        [lov, () => { slam(t, lov, 'BARE 25', 540, 370, 176, {fill: C.yellow}); slam(t, t25, 'av hver mynt', 540, 504, 98); note('Så mange må butikken ta imot i én betaling'); }],
        [nei, () => { slam(t, nei, '500 ENKRONER?', 540, 370, 122, {fill: C.yellow}); slam(t, sine, 'Da kan de si nei', 540, 492, 92); }],
        [tip, () => { slam(t, tip, 'TØM GRISEN', 540, 370, 146, {fill: C.yellow}); slam(t, litt, 'litt og litt', 540, 500, 104); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DEN TIL EN', 'med full sparegris', {size: 108, small: 86})],
      ]);
    },
  };
}});
