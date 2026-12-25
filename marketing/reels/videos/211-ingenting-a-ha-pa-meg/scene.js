// 211 · A full wardrobe and nothing to wear. Discount and rate are in script.json.
const kleslager = [C.red, C.blue, C.yellow, C.mint, '#ff6fa8', C.violet, C.orange, '#8fdcff'];
// kind: 0 shirt, 1 dress, 2 trousers, 3 sock
const plagg = (x, y, s, rot, kind, col) => layer(x, y, () => {
  if (kind === 0) { path('M-50 -90 L-120 -50 L-92 14 L-64 0 V100 H64 V0 L92 14 L120 -50 L50 -90 Q0 -56 -50 -90Z', col, C.ink, 12); heart(0, 24, .18, 0, '#fff'); }
  else if (kind === 1) { path('M-44 -110 L-34 -30 L-104 116 Q0 140 104 116 L34 -30 L44 -110 Q0 -76 -44 -110Z', col, C.ink, 12); line('M-36 -28 H36', C.ink, 11); for (const [a, b] of [[-40, 60], [10, 30], [48, 80], [-6, 96]]) oval(a, b, 9, 9, '#fff'); }
  else if (kind === 2) path('M-60 -110 H60 L76 116 H16 L0 -20 L-16 116 H-76Z', col, C.ink, 12);
  else { path('M-34 -90 H30 V20 Q36 34 80 44 Q104 80 60 88 H-6 Q-34 84 -34 40Z', col, C.ink, 11); line('M-32 -60 H28', '#fff', 11); }
}, rot, s);
function skap(x, y, s, t, {bulk = 0, open = 0, mad = 0} = {}) {
  layer(x, y, () => {
    const b = bulk * (24 + 8 * sin(t * 24)); box(-290, -900, 580, 900, 24, '#6d3a1a', C.ink, 17); if (open) box(-262, -870, 524, 830, 12, '#2a1408');
    for (const m of [-1, 1]) if (open < .5) path(`M0 -872 H${m * 262} Q${m * (262 + b)} -450 ${m * 262} -40 H0Z`, '#c07a3c', C.ink, 13); else path(`M${m * 268} -872 L${m * 420} -820 V-20 L${m * 268} -40Z`, '#a86b30', C.ink, 13);
    if (open < .5) { eyes(0, -620, 116, 62, .4 * sin(t * 5), {mad}); for (const m of [-1, 1]) box(m * 34 - 12, -480, 24, 90, 12, C.yellow, C.ink, 9); path('M-110 -300 Q0 -360 110 -300 Q120 -210 60 -200 Q0 -240 -60 -200 Q-120 -210 -110 -300Z', C.wine, C.ink, 12); for (const [i, a] of [-70, 0, 66].entries()) plagg(a, -196 + 10 * sin(t * 13 + i), .62, .3 * sin(i * 3) + .06 * sin(t * 9), [3, 0, 3][i], kleslager[i]); }
  }, 0, s);
}
const natthue = (t, tilt) => onHead(() => { path(`M-150 -106 C-130 -250 60 -300 170 -260 Q290 -220 ${300 + 14 * sin(t * 7)} -80 Q220 -190 176 -112 Q20 -172 -150 -106Z`, C.blue, C.ink, 14); for (const [a, b] of [[-60, -170], [40, -210], [130, -190], [220, -200]]) oval(a, b, 12, 12, '#fff'); path('M-164 -118 Q20 -190 196 -120 L190 -72 Q20 -138 -158 -70Z', '#fff', C.ink, 12); oval(302 + 14 * sin(t * 7), -66, 36, 36, '#fff', C.ink, 10); }, tilt);
// One new outfit every quarter of a second.
const antrekk = [
  tl => onHead(() => { path('M-240 -96 Q20 -190 290 -100 Q20 -50 -240 -96Z', '#ffe9bf', C.ink, 13); path('M-120 -128 C-110 -270 150 -270 164 -130 Q20 -170 -120 -128Z', '#ffe9bf', C.ink, 13); path('M-120 -140 Q20 -180 164 -142 L164 -112 Q20 -148 -120 -110Z', C.red); }, tl),
  tl => { onHead(() => { path('M-150 -92 V-250 H190 V-94 Q20 -142 -150 -92Z', '#1b2140', C.ink, 13); path('M-150 -130 Q20 -178 190 -132 V-96 Q20 -142 -150 -94Z', C.red); path('M-220 -86 Q20 -160 264 -90 Q20 -108 -220 -86Z', '#1b2140', C.ink, 12); }, tl); path('M0 40 L-70 6 V80Z M0 40 L70 6 V80Z', C.yellow, C.ink, 9); },
  tl => { onHead(() => { for (const [x, r] of [[-57, 68], [100, 64]]) heart(x, 26, r / 125, 0, '#ff6fa8'); line('M8 18 H40', C.ink, 13); }, tl); for (let i = 0; i < 11; i++) { const a = PI * i / 10; oval(-150 * cos(a), 20 + 90 * sin(a), 38, 34, i % 2 ? '#ff9ccd' : '#ff6fa8', C.ink, 8); } },
  tl => onHead(() => { path('M-160 -60 C-190 -290 230 -290 200 -60 L236 90 Q190 70 176 -20 Q20 -140 -140 -20 Q-150 70 -196 90Z', '#8a5a2c', C.ink, 14); for (const m of [-1, 1]) oval(20 + m * 110, -230, 44, 44, '#8a5a2c', C.ink, 11); }, tl),
];
turbo({score: 'turbo-2', build({at, duration}) {
  const ing = at('hook', 2), op = at('open'), bang1 = at('open', 3), rule = at('rule'), so = at('rule', 5), stud = at('stud'), off = at('stud', 6), sum = at('sum'), got = at('sum', 4), cash = at('cash'), pct = at('cash', 4), fin = at('end'), pys = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, op], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: ing, power: 50, flash: .3}, ...cuts(op, rule, stud, sum, cash), {t: bang1, power: 90, flash: .7}, {t: so, power: 40}, {t: off, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: pct, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: pys, power: 50, flash: .6}],
    sfx: [[0, 'horn', .9], [.02, 'punch', 1], [ing, 'growl', 1], ...swings(op, rule, stud, sum, cash), [op, 'saw', .4], [bang1, 'boom', 1.3], [bang1, 'shatter', .7], [bang1 + .1, 'splash', .8], ...[0, 1, 2, 3, 4, 5].map(i => [rule + .1 + i * .3, 'pop', .9]), [so, 'ding', .9], [off, 'kaching', 1.2], [off + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [pct, 'ding', 1.1], [pct, 'punch', .8], [fin, 'whoosh', 1], [pys - .3, 'click', 1.4], [pys, 'click', 1.8], [pys, 'bell', .9], [pys + .3, 'click', 1.5], [bio, 'ding', .9]],
    camera: t => t < rule ? {zoom: 1.03 + .16 * exp(-6 * t) + .2 * exp(-6 * abs(t - bang1)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { stage(t, 'pink', {floor: 1490}); skap(690, 1490, 1, t, {bulk: 1 + .5 * (t > ing), mad: 1}); hero({t, x: 250, y: 1160, s: 1.04, mad: t > ing ? 0 : 1, bulge: t > ing ? 1 : 0, turn: -.2, look: -.2, tilt: .08 * sin(t * 9), feet: stand(), left: [-206, -20 + 12 * sin(t * 9), -.9], right: [206, -20 - 12 * sin(t * 9), .9]}); vignette(.35); }],
        [op, () => {
          // The doors never had a chance.
          const u = t - bang1, go = u > 0; stage(t, 'red', {floor: 1490}); skap(620, 1490, 1.02, t, {bulk: 2, open: go ? 1 : 0, mad: 1}); if (!go) hero({t, x: 220, y: 1170, s: .98, bulge: 1, look: .8, tilt: .05 * sin(t * 28), feet: stand(), left: [-190, -150, -.7], right: [240, -20, .3]});
          else { speedLines(t, .7 * exp(-2 * u) + .1, {x: 540, y: 1100, hole: 420}); const k = min(1, u * 5); for (let i = 0; i < 46; i++) { const a = hash(i) * tau, rr = 90 + 420 * hash(i + 50); plagg(540 + rr * cos(a) * 1.05 * k, mix(900, 1300 - 110 * sin(a) - 150 * (1 - rr / 520), k) + 10 * sin(t * 6 + i), .82, a + t * .3, i % 4, kleslager[i % 8]); } const pop = rise(t, bang1 + .18); hero({t, x: 520, y: 1200 + 330 * (1 - pop), s: 1.12, bulge: 1, tilt: .12 * sin(t * 13), left: [-230, -130, -.8], right: [230, -130, .8], front: () => onHead(() => plagg(40, -150, 1.15, .5, 3, C.mint))}); for (let i = 0; i < 13; i++) plagg(40 + i * 84, 1410 + 30 * sin(i * 2) + 260 * (1 - k), .95, i * 1.3, i % 4, kleslager[(i * 3) % 8]); } vignette(.35);
        }],
        [rule, () => {
          const i = Math.floor((t - rule - .1) / .3), won = t > so, tl = .07 * sin(t * 10); stage(t, ['teal', 'violet', 'orange', 'blue'][max(0, i) % 4], {floor: 1490}); box(230, 560, 620, 940, [310, 310, 20, 20], '#c9d2e6', C.ink, 18); box(270, 600, 540, 860, [270, 270, 10, 10], '#eaf6ff'); line('M330 760 L470 640 M330 860 L560 660', '#fff', 26); const j = 40 * exp(-10 * ((t - rule - .1) % .3)); hero({t, x: 540, y: 1140 - j, s: 1.14, tilt: tl, wink: won ? 1 : 0, look: .2, feet: stand(), left: [-196, 20 + 60 * (i % 2), -.5], right: [196, 80 - 60 * (i % 2), .5], front: () => antrekk[max(0, i) % 4](tl)}); vignette(.3);
        }],
        [stud, () => rateShot(t, stud, off, 'violet', '15 %', (inn, on) => { line(`M500 ${1000 + inn} H980`, C.ink, 26); line(`M500 ${1000 + inn} H980`, '#c9d2e6', 12); for (const m of [520, 960]) line(`M${m} ${1000 + inn} V${1480}`, C.ink, 22); for (let i = 0; i < 4; i++) { line(`M${576 + i * 106} ${1000 + inn} v44`, C.ink, 9); plagg(576 + i * 106, 1160 + inn, .98, .06 * sin(t * 6 + i), i % 3, kleslager[(i * 3 + 4) % 8]); } }, {small: 'rabatt', y: 790, front: () => gradCap(sway(t))})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Nye klær', '1 500 kr', '225 kr', {name: 'Du sparer', front: () => gradCap(sway(t))})],
        [cash, () => rateShot(t, cash, pct, 'teal', '3,2 %', inn => { for (const [i, c] of ['#ff6fa8', C.yellow].entries()) layer(620 + i * 230, 1480 + inn, () => { path('M-60 -230 Q-60 -320 0 -320 Q60 -320 60 -230', null, C.ink, 13); path('M-110 -240 H110 L126 0 H-126Z', c, C.ink, 14); heart(0, -110, .34, 0, '#fff'); }, .04 * sin(t * 6 + i)); })],
        [fin, () => {
          // Red carpet, own dress code.
          const inn = 500 * (1 - rise(t, fin)), tl = .07 * sin(t * 6); stage(t, 'night', {floor: 1490}); path('M360 1490 H720 L1010 2100 H70Z', C.red, C.ink, 14); for (const x of [130, 950]) { box(x - 14, 1130, 28, 370, 8, C.yellow, C.ink, 11); oval(x, 1120, 30, 30, C.yellow, C.ink, 11); } path('M130 1180 Q240 1330 300 1200 M950 1180 Q840 1330 780 1200', null, C.ink, 40); path('M130 1180 Q240 1330 300 1200 M950 1180 Q840 1330 780 1200', null, '#d8152f', 22);
          for (let i = 0; i < 7; i++) { const v = (t * 2.3 + hash(i)) % 1; if (v < .16) { const x = i % 2 ? 60 + 160 * hash(i + 8) : 860 + 160 * hash(i + 8), y = 700 + 420 * hash(i + 3); oval(x, y, 130, 130, '#ffffff40'); shout('*', x, y + 40, 260, {w: 0, fill: '#fff'}); } }
          hero({t, x: 540, y: 1130 + inn, s: 1.16, tilt: tl, look: .3, wink: pulse(t, pys + .5, .2) + pulse(t, bio + .4, .2), feet: stand(), left: [-216, 60, -.9], right: [206, -40, .4], front: () => { ctx.save(); const p = new Path2D('M-112 40 Q0 74 112 40 L134 200 Q0 232 -134 200Z'); ctx.clip(p); for (let i = 0; i < 9; i++) box(-170 + i * 40, 0, 19, 290, 0, '#ffffffd0'); ctx.restore(); natthue(t, tl); layer(212, 70, () => { for (const m of [-1, 1]) oval(m * 32, -74, 22, 22, '#b97a3d', C.ink, 8); oval(0, -40, 52, 46, '#c98549', C.ink, 10); eyes(0, -46, 19, 10); oval(0, -26, 9, 7, C.ink); oval(0, 42, 48, 52, '#c98549', C.ink, 10); }, .1 * sin(t * 7)); }}); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Bubbleroom via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'JEG HAR INGENTING', 540, 344, 108, {fill: C.yellow, rot: -.02}); slam(t, -.3, 'å ha på meg!', 540, 462, 100); }],
        [op, () => slam(t, t < bang1 ? op : bang1, t < bang1 ? 'IKKE ÅPNE!' : 'FOR SENT!', 540, 390, 156, {fill: C.yellow})],
        [rule, () => { slam(t, rule, 'PRØV FØRST', 540, 370, 144, {fill: C.yellow}); slam(t, so, 'så kan du handle', 540, 496, 86); }],
        [stud, () => { slam(t, stud, 'STUDENT?', 540, 370, 160, {fill: C.yellow}); slam(t, off, '15 % hos Bubbleroom', 540, 500, 80); note('Med Studentkortet, én gang. Noen merker er unntatt'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '225 kr mindre', 540, 510, 90); note('Regneeksempel med 15 %'); }],
        [cash, () => { slam(t, cash, 'IKKE STUDENT?', 540, 370, 122, {fill: C.yellow}); slam(t, pct, '3,2 % tilbake', 540, 496, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [fin, () => outro(t, fin, bio, 'JEG GÅR I PYSJ', 'Og jeg er best kledd', {size: 122, small: 80})],
      ]);
    },
  };
}});
