// 203 · A membership for the sofa. The discounts are in script.json, with their conditions.
const ben = (t, x, y, s, fast) => { for (const [i, m] of [-150, -50, 60, 160].entries()) { const a = sin(t * fast + i * 1.6); line(`M${x + m * s} ${y - 170 * s} Q${x + (m + 40 * a) * s} ${y - 80 * s} ${x + (m + 66 * a) * s} ${y - (24 + 44 * max(0, cos(t * fast + i * 1.6))) * s}`, C.ink, 34 * s); layer(x + (m + 66 * a) * s, y - (12 + 44 * max(0, cos(t * fast + i * 1.6))) * s, () => { path('M-26 14 V-20 Q0 -34 20 -14 L48 0 V14Z', '#fff', C.ink, 9); line('M-26 8 H48', C.red, 8); }, 0, s); } };
function svettsofa(x, y, s, rot, t, {go = 1, mad = 0, happy = 0, col = '#7434e6', hi = '#9a68f5'} = {}) {
  if (go) ben(t, x, y, s, 17); couch(x, y - (go ? 150 * s + 14 * abs(sin(t * 17)) : 0), s, rot, {col, hi, face: () => { box(-222, -196, 444, 46, 10, '#fff', C.ink, 10); box(-222, -182, 444, 18, 0, C.red); eyes(0, -108, 74, 40, .3 * sin(t * 4), {mad}); path(happy ? 'M-50 -58 Q0 -10 50 -58Z' : `M-40 -40 Q0 ${-70 - 12 * sin(t * 17)} 40 -40Z`, C.wine, C.ink, 10); }});
  if (go) for (let i = 0; i < 6; i++) { const v = (t * 1.7 + i / 6) % 1, m = i % 2 ? 1 : -1; path(`M${x + m * (200 + 120 * v) * s} ${y - (430 + 90 * sin(v * PI) - 160 * v) * s} q-15 26 0 36 q15 -10 0 -36Z`, '#7fd4ff', C.ink, 6); }
}
const molle = (x, y, t) => layer(x, y, () => { path('M-420 0 L360 -60 V-14 L-420 46Z', '#1b2140', C.ink, 15); for (let i = 0; i < 7; i++) { const v = ((t * 1.5 + i / 7) % 1); line(`M${330 - 720 * v} ${-54 + 55 * v} l-34 3`, '#5d6a8c', 10); } line('M350 -40 L400 -520', C.ink, 44); line('M350 -40 L400 -520', '#8c9bbd', 24); box(300, -620, 200, 130, 18, '#39435f', C.ink, 13); flat(String(Math.floor(12 + t * 3)), 400, -554, 66, C.mint, {width: 160}); });
const boks = (x, y, s, rot, t) => layer(x, y, () => { for (let i = 0; i < 6; i++) oval(-56 + i * 22, -84 - 12 * hash(i), 24, 20, '#ffd76a', C.ink, 7, i); path('M-84 -80 H84 L70 90 H-70Z', C.red, C.ink, 12); flat('CHIPS', 0, 6, 44, '#fff', {width: 130}); }, rot, s);
const band = tilt => onHead(() => { path('M-172 -92 Q20 -168 210 -92 L206 -48 Q20 -124 -170 -48Z', '#fff', C.ink, 11); path('M-170 -78 Q20 -152 208 -78 L207 -62 Q20 -138 -170 -62Z', C.red); }, tilt);
turbo({score: 'turbo-2', build({at, duration}) {
  const bet = at('hook', 1), sofa = at('hook', 6), once = at('once'), two = at('once', 5), tiss = at('once', 11), deal = at('deal'), pct = at('deal', 7), who = at('who'), tek = at('who', 4), lhl = at('who', 6), you = at('who', 8), find = at('find'), typ = at('find', 2), all = at('find', 9), fin = at('end'), off = at('end', 2), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, once], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: bet, power: 20}, {t: sofa, power: 60, flash: .4}, ...cuts(once, deal, who, find), {t: two, power: 40, flash: .3}, {t: tiss, power: 40}, {t: pct, power: 64, flash: .6}, {t: tek, power: 34}, {t: lhl, power: 34}, {t: you, power: 50, flash: .4}, {t: all, power: 50, flash: .4}, {t: fin, power: 60, flash: .6}, {t: off, power: 30}],
    sfx: [[0, 'whoosh', 1], [0, 'pump', 1], [.45, 'pump', 1], [.9, 'pump', 1], [bet, 'coins', .7], [sofa, 'boing', 1.1], [sofa, 'splash', .6], ...swings(once, deal, who, find), [two, 'scratch', 1], [two + .2, 'scratch', 1], [tiss, 'hose', .8], [tiss, 'boing', .9], [pct, 'ding', 1.2], [pct, 'kaching', 1], [tek, 'pop', 1.1], [lhl, 'pop', 1.2], [you, 'bell', 1], [typ, 'click', 1.4], [typ + .12, 'click', 1.4], [typ + .24, 'click', 1.4], [all, 'ding', 1.2], [fin, 'boom', 1.1], [fin, 'boing', 1], [off, 'horn', .8], [bio, 'ding', .9]],
    camera: t => t < once ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - sofa)), rot: .008 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Roles reversed.
          stage(t, 'teal', {floor: 1490}); box(60, 600, 960, 420, 18, '#ffffff22', C.ink, 13); molle(640, 1440, t); svettsofa(640, 1430, .98, .03 * sin(t * 17), t); for (let i = 0; i < 3; i++) { const v = (t * .9 + i / 3) % 1; layer(200 + 60 * i, 1060 - 340 * v, () => { path('M-60 -30 H60 V30 H-60Z', '#9fe3b4', C.ink, 8); oval(0, 0, 18, 18, '#fff', C.ink, 5); }, .4 * sin(v * 7 + i), 1, 1, t > bet - .3 ? sin(v * PI) : 0); }
          path('M20 1490 Q10 1300 200 1290 Q400 1300 390 1490Z', C.yellow, C.ink, 15); hero({t, x: 205, y: 1230, s: .84, rot: -.14, blink: t < sofa ? .9 : 0, look: .8, tilt: .05 * sin(t * 8), wink: pulse(t, sofa + .5, .2), feet: [[-20, 306, .4], [96, 296, .3]], left: [-150, 110, -.3], right: [90 - 30 * abs(sin(t * 7)), 40 - 60 * abs(sin(t * 7)), .2], front: () => boks(-120, 112, .84, -.1, t)}); vignette(.35);
        }],
        [once, () => {
          // Attendance record.
          const u = t - tiss, wc = u > -.1; stage(t, wc ? 'sky' : 'violet', {floor: 1490}); if (!wc) { card(720, 1030, 640, 760, () => { box(-307, -367, 614, 110, [30, 30, 0, 0], C.red); flat('I FJOR', 0, -308, 68, '#fff'); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) box(-280 + i * 95, -220 + j * 138, 82, 120, 10, '#eef2fb', '#c3ccda', 6); for (const [i, [a, b]] of [[-240 + 95 * 1, -160], [-240 + 95 * 4, -160 + 138 * 2]].entries()) { const k = ease(t, two - .1 + i * .2, two + .05 + i * .2); if (k > 0) { line(`M${a - 40} ${b - 46} L${a - 40 + 82 * k} ${b - 46 + 92 * k}`, C.red, 20); line(`M${a + 42} ${b - 46} L${a + 42 - 82 * k} ${b - 46 + 92 * k}`, C.red, 20); } } }, {s: rise(t, once), rot: .02}); }
          else layer(740, 1490, () => { const k = rise(t, tiss - .1); box(-230, -860, 460, 860, 18, '#fff', C.ink, 17); box(-120, -800, 240, 110, 16, C.blue, C.ink, 11); flat('WC', 0, -742, 78, '#fff'); oval(170, -420, 24, 24, '#c9d2e6', C.ink, 9); path('M-34 -560 Q-50 -520 0 -500 Q50 -520 34 -560 A34 34 0 1 0 -34 -560Z', C.ink); }, 0, 1, rise(t, tiss - .1)); const til = .07 * sin(t * 8); buddy(t, 1e9, {tilt: til, wink: tiss + .3, front: () => band(til), ...(wc ? {left: [-60, 170, .4], right: [60, 170, -.4], feet: [[-20, 312, .2], [20, 312, -.2]]} : {})}); vignette(.35);
        }],
        [deal, () => {
          const won = t > pct, inn = 500 * (1 - rise(t, deal)); stage(t, won ? 'green' : 'orange', {floor: 1490}); layer(735, 1330 + inn, () => { line('M-260 0 H260', C.ink, 46); line('M-260 0 H260', '#c9d2e6', 24); for (const m of [-1, 1]) for (const [k, h] of [[190, 130], [250, 96]]) box(m * k - 26, -h, 52, h * 2, 14, C.ink, '#39435f', 8); }, .06 * sin(t * 5)); if (won) badge(735, 900, 262 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('15 %', 0, -26, 174, C.ink, {width: 440}); flat('rabatt', 0, 96, 74, C.ink); }); else card(735, 900, 480, 260, () => flat('SATS', 0, 6, 150, C.ink, {width: 400}), {s: rise(t, deal), rot: -.03}); const til = .07 * sin(t * 8); buddy(t, pct, {inn, tilt: til, wink: pct + .7, front: () => band(til)}); vignette(.35);
        }],
        [who, () => {
          const won = t > you; stage(t, won ? 'green' : 'blue', {floor: 1490}); for (const [i, [n, a]] of [['TEKNA', tek], ['LHL', lhl]].entries()) if (t > a - .05) card(735, 830 + i * 300, 540, 250, () => { box(-264, -96, 528, 50, 0, C.ink); flat(n, -226, 40, 112, C.ink, {align: 'left', width: 330}); if (won) { oval(190, 40, 52, 52, C.green, C.ink, 11); line('M168 40 L184 60 L216 20', '#fff', 15); } }, {s: rise(t, a), rot: (i ? 1 : -1) * .03, fill: i ? C.mint : C.yellow}); const til = .07 * sin(t * 8); buddy(t, you, {tilt: til, front: () => band(til)}); vignette(.35);
        }],
        [find, () => {
          const q = 'sats'.slice(0, max(0, Math.ceil((t - typ + .05) / .09))), won = t > all, inn = 700 * (1 - rise(t, find, 13, 8)); stage(t, won ? 'orange' : 'violet', {floor: 1490}); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4), () => { flat('Cashback Norge', 0, -300, 50, C.ink, {width: 440}); box(-220, -248, 440, 96, 40, '#fff', C.ink, 10); oval(-172, -204, 20, 20, null, C.ink, 9); line('M-158 -190 l18 18', C.ink, 10); flat(q || 'Søk', -126, -199, 52, q ? C.ink : '#8c9bbd', {align: 'left', width: 320}); if (t > typ + .4) for (const [i, [n, p]] of [['Tekna', '15 %'], ['LHL', '15 %'], ['DNB Saga', '20 %']].entries()) { const a = typ + .4 + i * .14, y = -60 + i * 142; if (t > a) layer(0, y, () => { box(-220, -58, 440, 116, 22, won ? C.mint : '#fff', C.ink, 10); flat(n, -196, 2, 48, C.ink, {align: 'left', width: 240}); flat(p, 200, 2, 58, C.ink, {align: 'right', width: 160}); }, 0, rise(t, a)); } }); const til = .07 * sin(t * 8); buddy(t, all, {inn: inn * .6, tilt: til, wink: all + .4, front: () => band(til)}); vignette(.35);
        }],
        [fin, () => {
          // The sofa sits down after its workout.
          const u = t - fin, sq = .1 * exp(-5 * u) * cos(u * 30); stage(t, 'pink', {floor: 1490}); oval(540, 1420, 390, 74, down(1350, 1490, '#ff483a', '#f41029', '#aa0826'), '#820c24', 6); layer(540, 1350, () => svettsofa(0, 0, 1.2, .02 * sin(t * 4), t, {go: 0, happy: 1}), 0, 1 + sq, 1 - sq); { const tl = .08 * sin(t * 9), p = {t, tilt: tl, look: .3 * sin(t * 4), bulge: t < off ? 1 : 0, wink: pulse(t, bio, .2)}; layer(540, 1470, () => { heroHead(p); band(tl); }, 0, .78 * (1 + sq), .78 * (1 - sq)); } for (const m of [-1, 1]) paw(540 + m * 330, 1440 + 22 * sin(t * 14) * m, m * -.5, 1); if (u < .6) for (const m of [-1, 1]) for (let i = 0; i < 4; i++) oval(560 + m * (340 + 260 * u + 40 * i), 1470 - 26 * i, 44 * (1 - u / .6), 34 * (1 - u / .6), '#ffffffc0', C.ink, 7); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'JEG BETALER', 540, 346, 156, {fill: C.yellow, rot: -.02}); slam(t, bet, t < sofa - .05 ? 'for å trene' : 'Men sofaen trener', 540, 476, 90); }],
        [once, () => { slam(t, t < tiss - .1 ? once : tiss - .1, t < tiss - .1 ? 'I FJOR: 2 GANGER' : 'EN GANG FOR DO', 540, 370, 122, {fill: C.yellow}); }],
        [deal, () => { slam(t, deal, 'BETAL MINDRE', 540, 370, 130, {fill: C.yellow}); slam(t, pct, '15 % på SATS', 540, 498, 96); note('For medlemmer. Bindingstid kan gjelde'); }],
        [who, () => { slam(t, who, 'ER DU MED HER?', 540, 370, 126, {fill: C.yellow}); slam(t, you, 'Da gjelder det deg', 540, 496, 86); }],
        [find, () => { slam(t, find, 'SØK PÅ SATS', 540, 370, 140, {fill: C.yellow}); slam(t, all, 'Se alle rabattene', 540, 498, 88); note('Sjekket 24.12.2026. Vilkår hos hver fordel'); }],
        [fin, () => outro(t, fin, bio, 'HOPP AV MEG!', 'Sofaen er sliten', {size: 130, small: 84})],
      ]);
    },
  };
}});
