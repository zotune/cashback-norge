// 251 · A search party for one mitten. The rate is Sparebørsen's ordinary one (script.json).
// A mitten standing on its cuff. lapp: a name label on the palm.
function vott(x, y, s, rot, t, {col = '#2f73ff', look = 0, trist = 0, shut = 0, lapp = '', face = 1, flip = 1} = {}) {
  layer(x, y, () => { path('M-110 -60 C-150 -330 -90 -430 10 -430 C110 -430 140 -330 118 -60Z', col, C.ink, 16); path('M104 -190 C150 -300 220 -300 226 -240 C230 -170 170 -110 108 -90Z', col, C.ink, 15); path('M-116 -330 Q10 -270 126 -330 L130 -290 Q10 -230 -122 -290Z', '#ffffff90'); box(-128, -92, 260, 92, 24, '#fff', C.ink, 14); for (const m of [-70, -10, 50, 104]) line(`M${m} -78 V-14`, '#c3ccda', 9);
    if (face) layer(0, 0, () => { eyes(0, -230, 48, 32, look, {shut}); if (trist) { path('M-34 -146 Q0 -176 34 -146', null, C.ink, 11); const q = (t * 1.1) % 1; path(`M-52 ${-190 + 110 * q} q-16 26 0 38 q16 -12 0 -38Z`, '#bfe9ff', C.ink, 6); } else path('M-36 -168 Q0 -120 36 -168Z', C.wine, C.ink, 10); });
    if (lapp) card(0, -112, 178, 66, () => flat(lapp, 0, 3, 46, C.ink, {width: 154}), {r: 12, rot: -.05});
  }, rot, s * flip, s);
}
const blafarger = ['#2f73ff', '#1f5ad0', '#4a8bff', '#1b48b0', '#5f9bff'];
const plakat = (x, y, s, rot, t) => layer(x, y, () => { box(-280, -400, 580, 820, 10, '#02051255'); box(-290, -410, 580, 820, 10, '#fff3cf', C.ink, 16); flat('SAVNET', 0, -318, 136, C.red, {width: 520}); box(-230, -240, 460, 410, 10, '#fff', C.ink, 12); vott(-20, 140, .84, -.06, t, {trist: 1, look: .5 * sin(t * 4)}); flat('Blå. Myk. Sist sett', 0, 232, 50, C.ink, {width: 520}); flat('i vinduskarmen.', 0, 290, 50, C.ink, {width: 520}); flat('FINNERLØNN: 1 KJEKS', 0, 362, 46, C.red, {width: 520}); for (const m of [-1, 1]) oval(m * 246, -372, 15, 15, C.yellow, C.ink, 7); }, rot, s);
const snofall = (t, n = 22) => { for (let i = 0; i < n; i++) oval(((hash(i) * 1200 + 50 * sin(t * 2 + i)) % 1200) - 60, 520 + ((hash(i + 40) * 1000 + t * 260) % 1000), 8 + 8 * hash(i + 9), 8 + 8 * hash(i + 9), '#fff'); };
const ute = t => { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#4b86d8', '#d9f3ff')); path('M-200 1330 Q250 1240 640 1320 T1280 1290 V2200 H-200Z', '#fff', C.ink, 13); snofall(t); };
const merke = (x, y, s, rot, navn, col) => layer(x, y, () => { box(-130, -50, 260, 100, 18, col, C.ink, 12); heart(-86, 2, .17, 0); flat(navn, 30, 3, 58, C.ink, {width: 160}); }, rot, s);
turbo({score: 'turbo-3', build({at, duration}) {
  const har = at('hook', 1), bhg = at('bhg'), fire = at('bhg', 4), bla = at('bhg', 9), tip = at('tip'), navn = at('tip', 1), sokk = at('tip', 6), cash = at('cash'), pct = at('cash', 6), sum = at('sum'), got = at('sum', 6), fin = at('end'), andre = at('end', 3), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, bhg], [fin, duration]],
    hits: [{t: .02, power: 56, flash: .8}, {t: har, power: 34}, ...cuts(bhg, tip, cash, sum), {t: fire, power: 50, flash: .3}, {t: bla, power: 50, flash: .3}, {t: navn, power: 36}, {t: sokk, power: 36}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: andre, power: 44, flash: .2}],
    sfx: [[0, 'horn', 1.1], [0, 'press', 1.1], [har, 'boing', .8], ...swings(bhg, tip, cash, sum), [bhg + .1, 'slide', .8], [fire, 'boom', 1], [bla, 'boing', 1.1], [navn, 'press', 1.1], [sokk, 'press', 1.1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'ding', 1.2], [fin + .1, 'pop', 1], [andre, 'scratch', 1], [bio, 'ding', .9]],
    camera: t => t < bhg ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - har)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { ute(t); box(675, 760, 60, 740, 10, '#a86b30', C.ink, 13); plakat(705, 1040, .88, .03 + .02 * sin(t * 6), t); hero({t, x: 215, y: 1200, s: .96, bulge: 1, look: .8, tilt: -.05 + .06 * sin(t * 9), feet: stand(), left: [-190, -110 + 20 * sin(t * 13), -.7], right: [236, -70 + 12 * sin(t * 13), .5]}); vignette(.3); }],
        [bhg, () => {
          // Every one of them could be ours.
          const on = t > bla; stage(t, 'orange', {floor: 1490}); const n = Math.floor(clamp((t - bhg) / (fire + .3 - bhg)) * 40); for (let i = 0; i < n; i++) { const rad = i < 13 ? 0 : i < 25 ? 1 : i < 34 ? 2 : 3, k = [0, 13, 25, 34][rad], x = 100 + rad * 50 + (i - k) * [74, 72, 78, 84][rad]; vott(x, 1530 - rad * 118, .43, .5 * (hash(i) - .5) + (on ? .08 * sin(t * 14 + i) : 0), t, {col: blafarger[i % 5], look: .8 * sin(t * 3 + i)}); } hero({t, x: 540, y: 1000 - 14 * abs(sin(t * 8)), s: .82, bulge: 1, look: .8 * sin(t * 7), tilt: .06 * sin(t * 9), left: [-212, -170 + 26 * sin(t * 13), -1], right: [212, -170 - 26 * sin(t * 13), 1], front: () => { vott(-216, -150 + 26 * sin(t * 13), .4, -.4, t, {}); vott(216, -150 - 26 * sin(t * 13), .4, .4, t, {}); }}); for (let i = 0; i < n; i++) if (i < 13) vott(100 + i * 74, 1530, .43, .5 * (hash(i) - .5), t, {col: blafarger[i % 5], look: .8 * sin(t * 3 + i)}); vignette(.3);
        }],
        [tip, () => {
          const on = t > sokk; stage(t, 'green', {floor: 1490}); vott(640, 1490, .98, .03 * sin(t * 8), t, {lapp: t > navn ? 'OLA' : '', shut: t > navn ? 1 : 0}); layer(890, 1490, () => { path('M-70 -330 H70 V-150 Q80 -110 150 -96 Q196 -70 176 -20 Q170 0 130 0 H-20 Q-70 -10 -70 -80Z', C.red, C.ink, 15); path('M-70 -330 H70 V-270 H-70Z', '#fff', C.ink, 12); eyes(0, -210, 34, 23, .5, {shut: on ? 1 : 0}); if (on) card(56, -58, 170, 60, () => flat('OLA', 0, 3, 44), {r: 12, rot: .04, s: rise(t, sokk)}); }, .04 * sin(t * 8 + 1), .84); if (t > navn) card(735, 830, 420, 150, () => flat('OLA', 0, 6, 110), {s: rise(t, navn), rot: -.04, fill: C.yellow}); buddy(t, sokk, {wink: sokk + .5}); if (on) { const tl = sway(t); layer(185, 1190, () => onHead(() => card(30, -86, 190, 72, () => flat('OLA', 0, 4, 54), {r: 12, rot: .08}), tl), 0, .85); } vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '8,4 %', (inn, on) => layer(735, 1270 + inn, () => { box(-280, -220, 560, 430, 26, '#fff', C.ink, 15); for (let i = 0; i < 8; i++) merke(-134 + (i % 2) * 268, -156 + ((i / 2) | 0) * 104, .9, 0, ['OLA', 'EMMA', 'NORA', 'EMIL', 'OLA', 'EMMA', 'NORA', 'EMIL'][i], [C.yellow, '#bfe9ff', '#ffc4dc', C.mint][((i / 2) | 0) % 4]); }, .02 * sin(t * 6), .96), {y: 800, r: 214})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Navnelapper', '250 kr', '21 kr')],
        [fin, () => {
          const on = t > andre, inn = 500 * (1 - rise(t, fin)), h = 26 * abs(sin(t * 8)); ute(t); box(560, 760, 460, 740, 18, '#a35a2a', C.ink, 17); box(600, 800, 380, 700, 10, '#5d2f12', C.ink, 12); vott(780, 1490 + inn - h, .92, .05 * sin(t * 9), t, {lapp: 'OLA', look: on ? .9 * sin(t * 5) : 0, trist: 0}); layer(610, 1500 + inn - h * .6, () => { box(-70, -120, 140, 120, 16, C.red, C.ink, 13); path('M-30 -120 V-152 H30 V-120', null, C.ink, 13); }, 0, .9); if (on) shout('?', 960, 990 - 16 * abs(sin(t * 7)), 170, {fill: C.yellow, rot: .12}); hero({t, x: 230, y: 1190 + inn, s: .96, bulge: on && t < andre + .8 ? 1 : 0, look: .8, wink: pulse(t, bio + .4, .2), tilt: .06 * sin(t * 8), feet: stand(), ...(on ? {left: [-190, -120, -.6], right: [206, 40, .3]} : cheer(t, 200, 206))}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Askeladden via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'SAVNET!', 540, 350, 176, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Har du sett votten?', 540, 484, 86); }],
        [bhg, () => { slam(t, bhg, '400 VOTTER', 540, 370, 152, {fill: C.yellow}); slam(t, bla, 'Alle er blå', 540, 504, 100); }],
        [tip, () => { slam(t, tip, 'SETT NAVN PÅ ALT', 540, 370, 104, {fill: C.yellow}); slam(t, sokk, 'Også på sokkene', 540, 486, 88); }],
        [cash, () => { slam(t, cash, 'NAVNELAPPER?', 540, 370, 122, {fill: C.yellow}); slam(t, pct, '8,4 % tilbake', 540, 494, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '21 kr til deg', 540, 510, 90); note('Regneeksempel med 8,4 %'); }],
        [fin, () => outro(t, fin, bio, 'DEN KOM HJEM!', t < andre ? 'Etter tre uker' : 'Hvor er den andre?', {size: 112, small: 82})],
      ]);
    },
  };
}});
