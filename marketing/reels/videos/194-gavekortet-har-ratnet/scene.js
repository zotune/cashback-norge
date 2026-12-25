// 194 · A gift card with an expiry date. The rules are ung.no's and Forbrukerrådet's (script.json).
function gkort(x, y, s, rot, t, {rot2 = 0, face = 0, text = 'GAVEKORT', sum = '500 kr'} = {}) {
  layer(x, y, () => {
    box(-228, -142, 470, 300, 34, '#02051255'); box(-240, -156, 480, 300, 34, rot2 ? '#8a9a4a' : '#e9213f', C.ink, 15); if (!rot2) { box(-40, -156, 60, 300, 0, C.yellow, C.ink, 8); for (const m of [-1, 1]) path(`M-10 -156 q${m * 90} -96 ${m * 104} -10 q${m * -20} 30 ${m * -104} 10Z`, C.yellow, C.ink, 10); }
    if (rot2) { for (const [a, b, r] of [[-170, -90, 50], [150, 70, 60], [40, -110, 34], [-90, 90, 42], [190, -100, 30]]) { oval(a, b, r, r * .8, '#5f7030', '#46541f', 6); oval(a - r * .2, b - r * .2, r * .4, r * .3, '#b9cc6a'); } path('M200 -160 q50 60 0 90 q-30 -40 0 -90Z', '#0a0f1f'); }
    if (face) { eyes(-104, -46, 44, 30, .3 * sin(t * 4), {shut: rot2 ? -1 : 0}); path(rot2 ? 'M-132 34 Q-104 4 -76 34' : 'M-136 14 Q-104 60 -72 14Z', rot2 ? null : C.wine, C.ink, 8); flat(sum, 120, -20, 68, '#fff', {width: 190}); shout(text, 0, 106, 44, {fill: '#fff', w: 11, width: 400}); } else { shout(text, 0, -40, 70, {fill: '#fff', w: 15, width: 410}); shout(sum, 0, 58, 88, {fill: '#fff', w: 17, width: 410}); }
  }, rot, s);
}
const flue = (t, i, x, y, r = 150) => layer(x + r * cos(t * (4 + i) + i * 2), y + r * .6 * sin(t * (5 + i * .7) + i), () => { for (const m of [-1, 1]) oval(m * 14, -14, 16, 9 + 7 * abs(sin(t * 60)), '#ffffffa0', C.ink, 4, m * .5); oval(0, 0, 17, 13, C.ink); oval(-6, -4, 5, 5, C.red); });
const stank = (t, x, y, n = 4, w = 340) => { for (let i = 0; i < n; i++) { const v = (t * .6 + i / n) % 1; layer(x - w / 2 + w * i / (n - 1), y - 200 * v, () => line('M0 0 q-34 -34 0 -68 q34 -34 0 -68', '#b9e04a', 15), 0, 1, 1, sin(v * PI)); } };
const klype = tilt => onHead(() => { for (const m of [-1, 1]) layer(31 + m * 21, -26, () => { box(-15, -78, 30, 160, 9, '#e0aa6a', C.ink, 9); }, m * .1); box(-8, -46, 78, 24, 11, '#c9d2e6', C.ink, 8); line('M14 -44 V-24 M31 -44 V-24 M48 -44 V-24', C.ink, 6); }, tilt);
turbo({score: 'turbo-3', build({at, duration}) {
  const card0 = at('hook', 1), rotten = at('hook', 4), who = at('who'), dec = at('who', 1), three = at('three'), none = at('three', 2), tre = at('three', 6), late = at('late'), out = at('late', 2), lost = at('late', 7), tip = at('tip'), ask = at('tip', 1), ny = at('tip', 3), yes = at('tip', 10), fin = at('end'), now = at('end', 2), send = at('end', 4);
  return {
    captionY: 1560, captionHide: [[0, who], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: card0, power: 24}, {t: rotten, power: 56, flash: .5}, ...cuts(who, three, late, tip), {t: dec, power: 40}, {t: none, power: 24}, {t: tre, power: 60, flash: .5}, {t: out, power: 40, flash: .3}, {t: lost, power: 74, flash: .5}, {t: ny, power: 24}, {t: yes, power: 60, flash: .5}, {t: fin, power: 24, flash: .5}, {t: now, power: 44, flash: .3}, {t: send, power: 20}],
    sfx: [[0, 'whoosh', 1], [0, 'mosquito', .6], [rotten, 'bubbles', 1.1], [rotten, 'horn', .8], ...swings(who, three, late, tip), [dec, 'punch', .9], [none, 'pop', .8], [tre, 'ding', 1.2], [tre, 'punch', .9], [out, 'bell', .8], [out + .1, 'whoosh', 1], [lost, 'boom', 1.1], [lost, 'coins', .7], [ask, 'click', 1.4], [ny, 'pop', 1], [yes, 'kaching', 1.1], [yes, 'ding', 1], [fin, 'slide', 1], [now, 'pop', 1.2], [now, 'boing', 1], [send, 'mosquito', .5]],
    camera: t => t < who ? {zoom: 1.03 + .16 * exp(-6 * t) + .14 * exp(-6 * abs(t - rotten)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Found behind the batteries.
          const til = .07 * sin(t * 16); stage(t, t > rotten ? 'red' : 'violet', {floor: 1490}); stank(t, 730, 960); gkort(730, 1070 + 8 * sin(t * 9), 1.08 * (1 + wobble(t, rotten, .08)), .08 * sin(t * 5), t, {rot2: 1, face: 1}); for (let i = 0; i < 5; i++) flue(t, i, 730, 980, 200 + 24 * i); for (let i = 0; i < 4; i++) { const v = (t * .9 + i / 4) % 1; path(`M${560 + i * 110} ${1230 + 190 * v} q-20 34 0 48 q20 -14 0 -48Z`, '#8a9a4a', C.ink, 7); }
          hero({t, x: 270, y: 1150, s: 1.06, rot: -.08, bulge: t > rotten ? .8 : 0, mad: t > rotten ? 0 : .8, look: .8, tilt: til, feet: stand(), left: [-190, -40 + 14 * sin(t * 18), -.6], right: [256, 10, .3], front: () => klype(til)}); vignette(.4);
        }],
        [who, () => {
          const on = t > dec; stage(t, 'blue', {floor: 1490}); const inn = 400 * (1 - rise(t, who)); layer(735, 1190 + inn, () => { box(-260, -210, 520, 510, 14, '#fff7e5', C.ink, 16); for (let i = 0; i < 6; i++) path(`M${-290 + i * 97} -330 h97 v130 q-48 46 -97 0Z`, i % 2 ? '#fff' : C.red, C.ink, 12); box(-200, -120, 250, 240, 12, '#8fdcff', C.ink, 13); box(84, -120, 130, 420, 12, '#a86b30', C.ink, 13); oval(108, 100, 11, 11, C.yellow, C.ink, 5); flat('BUTIKK', 0, -384, 100, '#fff', {w: 24, edge: C.ink}); eyes(-76, -20, 56, 38, .5 * sin(t * 4)); path('M-120 50 Q-76 96 -32 50Z', C.wine, C.ink, 9); }); if (on) for (const [i, w] of ['1 år?', '2 år?', '3 år?'].entries()) { const a = dec + i * .22; pill(w, 560 + i * 176, 640 + (i % 2) * 40, 54, {s: t > a - .05 ? rise(t, a) : 0, bg: [C.yellow, C.mint, '#fff'][i], rot: .06 * sin(t * 5 + i)}); } buddy(t, 1e9, {inn, right: [140, -60, -.4], tilt: .13}); vignette(.35);
        }],
        [three, () => {
          const won = t > tre; stage(t, won ? 'orange' : 'violet', {floor: 1490}); if (!won) { gkort(735, 1000, 1.14 * rise(t, three), .03 * sin(t * 5), t, {}); card(735, 1270, 520, 130, () => flat(t > none ? 'Gyldig til: ???' : 'Gyldig til:', 0, 4, 62, C.ink, {width: 470}), {s: rise(t, three + .1), rot: -.02}); } else almanac(735, 1080, 1.16 * (1 + wobble(t, tre, .08)), .03 * sin(t * 5), 'ÅR', 3, ease(t, tre + .1, tre + .4)); buddy(t, tre, {wink: tre + .5}); vignette(.35);
        }],
        [late, () => {
          // Money with wings.
          const gone = t > out, u = t - out, dead = t > lost; stage(t, dead ? 'night' : 'red', {floor: 1490}); if (dead) { const k = rise(t, lost, 14, 8); layer(735, 1490 + 620 * (1 - k), () => { path('M-210 0 V-340 A210 210 0 0 1 210 -340 V0Z', '#8c9bbd', C.ink, 17); flat('R.I.P.', 0, -400, 110, C.ink); flat('500 kr', 0, -270, 104, C.ink, {width: 360}); line('M-120 -190 H120', '#5d6a8c', 12); path('M-280 0 Q-200 -60 -110 -24 Q0 -70 110 -24 Q210 -60 290 0Z', '#0f7d47', C.ink, 13); }); for (let i = 0; i < 4; i++) layer(620 + i * 74, 1440, () => { line('M0 40 V-20', C.green, 11); for (let k2 = 0; k2 < 5; k2++) oval(17 * cos(k2 * 1.26), -34 + 17 * sin(k2 * 1.26), 13, 13, ['#fff', '#ff8fb8'][i % 2], C.ink, 5); oval(0, -34, 9, 9, C.yellow); }); }
          else gkort(735, 1130, 1.1, .04 * sin(t * 16), t, {rot2: gone ? 1 : 0, face: 1}); if (gone) for (let i = 0; i < 5; i++) { const v = clamp(u * .8 - i * .06); if (v > 0 && v < 1) layer(735 + (i - 2) * 190 * v, 1080 - 640 * v, () => { for (const m of [-1, 1]) layer(m * 80, -20, () => path('M0 0 C20 -70 110 -80 130 -36 C110 -10 60 20 0 30Z', '#fff', C.ink, 9), m * .5 * sin(t * 24), m, 1); box(-92, -50, 184, 100, 10, '#9fe3b4', C.ink, 10); oval(0, 0, 32, 32, '#fff', C.ink, 7); flat('100', 0, 1, 32, C.ink); }, .2 * sin(t * 6 + i), .9, .9, 1 - v); }
          hero({t, x: 185, y: 1190, s: .85, turn: .3, look: dead ? .3 : .8, bulge: gone && !dead ? 1 : 0, blink: dead ? 1 : 0, tilt: dead ? .16 : .06 * sin(t * 20), feet: stand(), left: [-160, dead ? 100 : -60, -.4], right: [dead ? 130 : 214, dead ? 110 : -100, .4]}); vignette(dead ? .55 : .35);
        }],
        [tip, () => {
          const won = t > yes; stage(t, won ? 'green' : 'teal', {floor: 1490}); gkort(735, 1190, 1.06 * (1 + wobble(t, yes, .08)), .03 * sin(t * 5), t, {face: 1}); if (t > ask) card(420, 730, 460, 150, () => flat('Ny frist?', 0, 4, 82, C.ink, {width: 400}), {s: rise(t, ask), rot: -.04, r: 60}); if (won) { card(850, 880, 340, 150, () => flat('Ja!', 0, 4, 104, C.green), {s: rise(t, yes), rot: .05, r: 60}); stamp(t, yes + .1, 'NY FRIST', 760, 1330, 92, {col: C.green, bg: '#eafff4', rot: -.08, width: 460}); } buddy(t, yes, {wink: yes + .5, ...(won ? {} : {right: [168, -110, -.3], tilt: .1 + .04 * sin(t * 8)})}); if (!won) layer(312, 1090, () => { box(-44, -92, 88, 184, 20, '#10172e', C.ink, 10); }, .25); if (!won) paw(322, 1110, -.2, .84); vignette(.35);
        }],
        [fin, () => {
          // The drawer everyone has.
          const open = rise(t, now, 13, 8); stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)); layer(740, 1490 + inn, () => { box(-290, -520, 580, 520, 20, '#a86b30', C.ink, 17); box(-250, -230, 500, 190, 14, '#d59a5b', C.ink, 13); oval(0, -134, 24, 24, C.yellow, C.ink, 9); box(-250, -480, 500, 200, 14, '#3a2412', C.ink, 13); if (t > now) for (let i = 0; i < 6; i++) { const u = t - now, h = 260 + 90 * hash(i), y = -430 - h * abs(sin(min(PI * .55, u * 5))); gkort(-190 + i * 76, y - 14 * sin(t * 6 + i), .4, (i - 2.5) * .13 + .06 * sin(t * 5 + i), t, {rot2: i % 3 === 1 ? 1 : 0, text: ['BOK', 'SPA', 'KLÆR', 'SKO', 'MAT', 'KINO'][i], sum: '500 kr'}); } box(-262, -470 + 70 * open, 524, 190, 14, '#e0aa6a', C.ink, 14); oval(0, -376 + 70 * open, 24, 24, C.yellow, C.ink, 9); }); if (t > send) for (let i = 0; i < 2; i++) flue(t, i, 740, 760, 150);
          hero({t, x: 270, y: 1170 + inn, s: .98, turn: .4, look: .8, bulge: t > now && t < now + .5 ? 1 : 0, tilt: .07 * sin(t * 6), wink: pulse(t, send + .5, .2), feet: stand(), left: [-196, -110 + 14 * sin(t * 10), -.6], right: [234, 40 + 30 * open, .3]}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'ÆSJ!', 540, 356, 220, {fill: C.yellow, rot: -.03}); slam(t, card0, 'Gavekortet har råtnet', 540, 510, 84); }],
        [who, () => { slam(t, who, 'HVOR LENGE?', 540, 370, 140, {fill: C.yellow}); slam(t, dec, 'Butikken bestemmer', 540, 500, 86); note('Kilde: Forbrukerrådet via ung.no'); }],
        [three, () => { slam(t, three, 'STÅR DET INGENTING?', 540, 370, 106, {fill: C.yellow}); slam(t, tre, 'Da gjelder det i 3 år', 540, 492, 84); }],
        [late, () => { slam(t, late, t < lost ? 'GÅR DET UT …' : 'BORTE!', 540, 370, t < lost ? 144 : 190, {fill: C.yellow}); slam(t, lost, 'Nesten alltid tapt', 540, 508, 88); }],
        [tip, () => { slam(t, tip, 'SPØR I TIDE', 540, 370, 150, {fill: C.yellow}); slam(t, yes, 'Noen sier ja', 540, 500, 92); note('Før datoen har gått ut'); }],
        [fin, () => outro(t, fin, 1e9, 'SJEKK SKUFFEN', 'og send til en som samler', {size: 122, small: 72})],
      ]);
    },
  };
}});
