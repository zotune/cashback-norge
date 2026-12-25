// 187 · Best before is not the same as use by. The rules are Mattilsynet's own (script.json).
function yoghurt(x, y, s, rot, t, {mood = 0, tag = ''} = {}) {
  layer(x, y, () => {
    path('M-130 -150 H130 L98 170 Q96 190 74 190 H-74 Q-96 190 -98 170Z', '#fff', C.ink, 15); path('M-120 -60 H120 L104 100 H-104Z', '#ff8fc0'); path('M-120 -60 H120 L104 100 H-104Z', null, C.ink, 9); box(-146, -182, 292, 48, 18, '#8fdcff', C.ink, 13); path('M146 -160 l60 -34 l-6 50Z', '#8fdcff', C.ink, 10);
    eyes(0, -4, 50, 34, .4 * sin(t * 4), {shut: mood > 1 ? 1 : 0}); path(mood ? 'M-34 48 Q0 88 34 48Z' : 'M-28 66 Q0 40 28 66', mood ? C.wine : null, C.ink, 9);
    if (tag) { box(-112, 112, 224, 62, 10, C.yellow, C.ink, 9); flat(tag, 0, 144, 36, C.ink, {width: 204}); }
  }, rot, s);
}
function pakka(x, y, s, rot, t, {mad = 1} = {}) {
  layer(x, y, () => {
    box(-250, -170, 500, 350, 40, '#2a2f45', C.ink, 16); for (let i = 0; i < 26; i++) oval(-190 + 76 * (i % 6), -100 + 52 * Math.floor(i / 6), 48, 38, i % 2 ? '#d8434f' : '#ef6b70', '#8c2030', 6); box(-250, -170, 500, 350, 40, '#ffffff1c', C.ink, 16);
    eyes(0, -70, 80, 44, .4 * sin(t * 5), {mad}); path('M-60 26 Q0 -14 60 26', null, C.ink, 13); box(-226, 62, 452, 96, 14, '#fff', C.ink, 11); flat('SISTE FORBRUKSDAG', 0, 92, 36, C.red, {width: 420}); flat('i går', 0, 134, 38, C.ink); line('M-200 -140 H-60', '#ffffff90', 13);
  }, rot, s);
}
const vinger = t => { for (const m of [-1, 1]) layer(m * 90, 40, () => path('M0 0 C70 -150 230 -150 250 -60 C230 -20 220 0 190 20 C190 50 150 70 120 70 C90 100 30 90 0 60Z', '#fff', C.ink, 11), m * .24 * sin(t * 8), m, 1); };
const glorie = tilt => onHead(() => { oval(14, -226, 116, 30, null, C.ink, 34); oval(14, -226, 116, 30, null, C.yellow, 18); }, tilt);
const skje = (x, y, rot) => layer(x, y, () => { line('M0 0 V-130', C.ink, 28); line('M0 0 V-130', '#dfe6f2', 14); oval(0, -168, 36, 50, '#dfe6f2', C.ink, 9); oval(0, -172, 24, 32, '#ff8fc0'); }, rot);
turbo({score: 'turbo-0', build({at, duration}) {
  const out = at('hook', 1), die = at('hook', 5), best = at('best'), ok = at('best', 2), good = at('best', 6), se = at('sense'), lukt = at('sense', 3), smak = at('sense', 7), but = at('but'), sist = at('but', 3), be = at('but', 5), sick = at('sick'), ill = at('sick', 4), nice = at('sick', 5), fin = at('end'), waste = at('end', 5);
  return {
    captionY: 1560, captionHide: [[0, best], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: out, power: 34}, {t: die, power: 60, flash: .6}, ...cuts(best, se, sick), {t: ok, power: 40}, {t: good, power: 56, flash: .5}, {t: lukt, power: 34, flash: .3}, {t: smak, power: 34, flash: .3}, {t: but, power: 50, flash: .6}, {t: be, power: 60, flash: .4}, {t: ill, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: waste, power: 40}],
    sfx: [[0, 'horn', .8], [0, 'whoosh', 1], [out, 'punch', .9], [die, 'bell', 1], [die, 'thunder', .5], [die + .2, 'ufo', .6], ...swings(best, se, sick), [ok, 'pop', 1], [good, 'ding', 1.2], [good, 'punch', .9], [se + .02, 'pop', 1], [lukt, 'whoosh', .9], [lukt, 'pop', 1], [smak, 'slurp', 1.1], [but, 'buzz', .8], [but, 'boom', .8], [sist, 'growl', .9], [be, 'punch', 1.2], [ill, 'bubbles', 1.2], [ill, 'growl', .7], [nice, 'chirp', .7], [fin, 'boing', .9], [waste, 'boing', 1], [waste + .25, 'press', .8]],
    camera: t => t < best ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - die)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // One spoonful in, then the date.
          const dead = t > die, u = t - die; stage(t, dead ? 'night' : 'red', {floor: 1490}); yoghurt(800, 1240, 1.28, .05 * sin(t * 14), t, {tag: 'BEST FØR I GÅR'}); if (!dead) speedLines(t, .5 * exp(-2 * t) + .12, {x: 540, y: 1000, hole: 480});
          hero({t, x: 330, y: dead ? 1230 : 1150, s: 1.06, rot: dead ? -.1 * ease(t, die, die + .2) : 0, bulge: dead ? 0 : 1, blink: dead ? 1 : 0, look: .7, tilt: dead ? -.2 : .06 * sin(t * 24), feet: stand(), left: [-200, dead ? 130 : -60 + 16 * sin(t * 20), -.6], right: [226, dead ? 120 : -70, .4], front: () => { if (!dead) skje(238, -96, .3); onHead(() => { for (const [a, b, r] of [[10, 96, 22], [52, 92, 17]]) oval(a, b, r, r * .7, '#ff8fc0', C.ink, 6); }, dead ? -.2 : .06 * sin(t * 24)); }});
          if (dead) layer(0, 0, () => { const up = min(280, 90 + 210 * u); hero({t, x: 400 + 20 * sin(t * 5), y: 1130 - up, s: .8, tilt: .08 * sin(t * 6), look: .4, feet: [[-52, 330, .3], [52, 330, .3]], left: [-170, 40, -.4], right: [170, 40, .4], behind: () => vinger(t), front: () => glorie(.08 * sin(t * 6))}); }, 0, 1, 1, .72 * ease(t, die, die + .2)); vignette(.45);
        }],
        [best, () => {
          const won = t > good, k = ease(t, best, best + .3); stage(t, won ? 'green' : 'blue', {floor: 1490}); yoghurt(770, 1200 - (won ? 30 * abs(sin(t * 8)) : 0), 1.42 * (1 + wobble(t, good, .1)), .05 * sin(t * 6), t, {mood: won ? 2 : 1, tag: 'BEST FØR'});
          if (won) stamp(t, good, 'OFTE GOD ETTER', 740, 800, 78, {col: C.green, bg: '#eafff4', rot: -.05, width: 560}); if (t < good) layer(0, 0, () => hero({t, x: 230 - 40 * k, y: mix(720, 1190, k * k), s: mix(.7, .85, k), rot: 1.2 * (1 - k), bulge: 1, feet: stand(), behind: () => { if (k < .98) vinger(t); }}), 0, 1, 1, 1); else buddy(t, good, {wink: good + .5}); party(t - good, 740, 1100); vignette(.3);
        }],
        [se, () => {
          // Look, sniff, taste.
          const step = t > smak ? 2 : t > lukt ? 1 : 0, from = [se, lukt, smak][step]; stage(t, ['teal', 'violet', 'orange'][step], {floor: 1490}); for (const [i, w] of ['SE', 'LUKT', 'SMAK'].entries()) { const on = i <= step; card(230 + i * 310, 690, 280, 150, () => { flat(w, 0, 4, 76, C.ink, {width: 230}); if (on) layer(112, -58, () => { oval(0, 0, 38, 38, C.green, C.ink, 9); line('M-16 0 L-4 14 L18 -14', '#fff', 11); }); }, {s: on ? rise(t, [se, lukt, smak][i]) : .86, fill: on ? C.mint : '#ffffff70', rot: .02 * (i - 1)}); }
          const til = step === 1 ? .2 : .06 * sin(t * 9), p = rise(t, from); hero({t, x: 330, y: 1190, s: 1.02, turn: .6, look: .9, tilt: til, bulge: step === 0 ? 1 : 0, blink: step === 1 ? 1 : 0, wink: step === 2 ? pulse(t, smak + .5, .25) : 0, feet: stand(), left: [-180, 60, -.4], right: step === 2 ? [190, -70, .1] : [230, 20, .4], front: () => { if (step === 2) skje(194, -100, -.75 + .1 * sin(t * 14)); }});
          yoghurt(step === 1 ? 690 : 760, step === 1 ? 1130 : 1220, 1.3 * p, step === 1 ? -.2 : .04 * sin(t * 6), t, {mood: 1}); if (step === 0) magnifier(700, 1160, 170 * p, -.3, () => { eyes(0, 0, 70, 56, .4 * sin(t * 6)); }); if (step === 1) for (let i = 0; i < 4; i++) { const v = (t * 1.6 + i / 4) % 1; layer(mix(640, 470, v), 960 + 40 * sin(v * 6 + i), () => line('M0 0 q-22 -20 0 -40 q22 -20 0 -40', '#ffffff', 12), .4, 1, 1, 1 - v); } if (step === 2) for (let i = 0; i < 5; i++) star(330 + 260 * cos(i * 1.257 + t * 2), 960 + 190 * sin(i * 1.257 + t * 2), 44, C.yellow, t); vignette(.3);
        }],
        [but, () => {
          const no = t > be; stage(t, 'red', {floor: 1490}); speedLines(t, .5 * exp(-2 * (t - but)) + .1, {x: 700, y: 1050, hole: 400}); pakka(720, 1110, 1.12 * rise(t, but), .03 * sin(t * 18), t); if (no) { stamp(t, be, 'IKKE SPIS!', 720, 800, 118, {rot: -.1, width: 560}); }
          hero({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, bulge: 1, rot: -.06, tilt: .05 * sin(t * 26), feet: stand(), left: [-170, 60, -.4], right: no ? [220, -110, .6] : [200, 20, .4]}); vignette(.45);
        }],
        [sick, () => {
          // Smells lovely. Is not.
          const bad = t > ill, u = t - ill; stage(t, bad ? 'green' : 'pink', {floor: 1490}); pakka(740, 1180, .96, .03 * sin(t * 8), t, {mad: bad ? 1 : 0}); if (!bad || t > nice) for (let i = 0; i < 6; i++) { const v = (t * .8 + i / 6) % 1; layer(560 + 360 * hash(i), 1040 - 330 * v, () => heart(0, 0, .3, .3 * sin(t * 5 + i), '#ff8fb8'), 0, 1, 1, clamp(4 * (1 - v))); }
          hero({t, x: 230, y: 1180, s: .98, turn: .4, look: bad ? 0 : .8, bulge: bad ? .5 : 0, blink: bad ? 0 : .9, tilt: bad ? .06 * sin(t * 16) : .16, rot: bad ? .05 * sin(t * 7) : 0, feet: stand(), left: bad ? [-60, 150, .3] : [-160, 60, -.3], right: bad ? [90, 150, -.3] : [220, 0, .4], front: () => { if (bad) onHead(() => { path('M-176 -30 C-170 -150 180 -160 206 -30 C220 60 180 130 20 132 C-120 130 -180 70 -176 -30Z', '#39c25a55'); layer(66, 70, () => { line('M0 0 L96 40', C.ink, 26); line('M0 0 L96 40', '#fff', 14); oval(100, 42, 17, 17, C.red, C.ink, 6); }); for (let i = 0; i < 3; i++) { const v = (t * 1.2 + i / 3) % 1; oval(-120 + 60 * i, -170 - 80 * v, 20 * (1 - v) + 6, 20 * (1 - v) + 6, '#8cf0a4', C.ink, 6); } }, .06 * sin(t * 16)); }});
          if (bad) spray(u, 230, 1100, 14, {speed: 700, up: 500, draw: () => oval(0, 0, 18, 18, '#8cf0a4', C.ink, 6)}); vignette(.35);
        }],
        [fin, () => {
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), u = t - waste; if (u > -.02) { const v = clamp(u / .7); yoghurt(mix(780, 720, v), 1160 - 430 * sin(v * PI * .5) + 26 * sin(t * 6) * v, .8, .4 * sin(t * 4), t, {mood: 1}); }
          layer(780, 1200 + inn, () => { const lid = .9 * rise(t, waste, 13, 7); path('M-170 -110 H170 L136 290 H-136Z', '#8c9bbd', C.ink, 16); for (const m of [-80, 0, 80]) line(`M${m} -60 L${m * .82} 240`, '#5d6a8c', 15); eyes(0, 40, 64, 40, -.5); path('M-44 130 Q0 100 44 130', null, C.ink, 12); layer(178, -120, () => { box(-370, -34, 390, 50, 18, '#c9d2e6', C.ink, 13); box(-210, -66, 80, 36, 10, '#c9d2e6', C.ink, 10); }, lid); });
          hero({t, x: 300, y: 1170 + inn, s: .98, turn: .3, look: .8, tilt: .07 * sin(t * 6), wink: pulse(t, waste + .6, .2), feet: stand(), left: [-196, -110 + 14 * sin(t * 10), -.6], right: [230, -40, .5]}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'YOGHURTEN GIKK UT!', 540, 350, 106, {fill: C.yellow, rot: -.02}); slam(t, die, 'Dør jeg nå?', 540, 478, 112); }],
        [best, () => { slam(t, best, 'SLAPP AV!', 540, 370, 170, {fill: C.yellow}); slam(t, ok, 'Best før = ofte god etter', 540, 510, 74); note('Kilde: Mattilsynet, desember 2026'); }],
        [se, () => { slam(t, se, 'BRUK HODET', 540, 370, 150, {fill: C.yellow}); slam(t, se + .2, 'og nesa', 540, 500, 90); note('Gravide, eldre og syke bør følge kostrådene'); }],
        [but, () => { slam(t, but, 'MEN DENNE?', 540, 370, 150, {fill: C.yellow}); slam(t, be, 'La den være', 540, 500, 96); }],
        [sick, () => { slam(t, sick, 'DU KAN BLI SYK', 540, 370, 130, {fill: C.yellow}); slam(t, nice, 'Lukta sier ikke alt', 540, 498, 88); note('Mat merket «Siste forbruksdag»'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en som kaster for mye', {size: 136, small: 76})],
      ]);
    },
  };
}});
