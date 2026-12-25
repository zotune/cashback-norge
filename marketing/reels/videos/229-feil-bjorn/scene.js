// 229 · The money went to a bear. What Vipps can and cannot do is in script.json.
// Stands on y. mage: how much honey is inside.
function bjorn(x, y, s, rot, t, {look = 0, glad = 0, mad = 0, brille = 0, mage = 0, arms = [[-250, -330], [250, -330]], honning = 0, bak = 0} = {}) {
  const f = '#9a5a2c', d = '#6d3a1a'; layer(x, y, () => {
    if (!bak) for (const m of [-1, 1]) { oval(m * 120, -30, 92, 56, f, C.ink, 15); oval(m * 124, -26, 46, 28, '#e0aa6a', C.ink, 9); }
    path(`M${-200 - 50 * mage} -200 C${-230 - 60 * mage} -500 ${230 + 60 * mage} -500 ${200 + 50 * mage} -200 C${210 + 40 * mage} 10 ${-210 - 40 * mage} 10 ${-200 - 50 * mage} -200Z`, f, C.ink, 17); oval(0, -190, 136 + 50 * mage, 150 + 14 * mage, '#e0aa6a', C.ink, 12); if (honning) for (const [a, b, r] of [[-60, -250, 34], [50, -200, 42], [-10, -120, 30]]) { oval(a, b, r, r * .8, C.orange, C.ink, 8); box(a - 10, b, 20, 50 + 20 * sin(t * 3 + a), 10, C.orange, C.ink, 7); }
    for (const [i, m] of [-1, 1].entries()) { const [ax, ay] = arms[i]; line(`M${m * 160} -350 Q${m * 270} ${(-350 + ay) / 2 + 40} ${ax} ${ay}`, C.ink, 100); line(`M${m * 160} -350 Q${m * 270} ${(-350 + ay) / 2 + 40} ${ax} ${ay}`, f, 74); oval(ax, ay, 58, 54, f, C.ink, 14); oval(ax, ay + 6, 28, 24, d); }
    layer(0, -500, () => { for (const m of [-1, 1]) { oval(m * 140, -120, 62, 62, f, C.ink, 15); oval(m * 140, -116, 32, 32, '#e0aa6a'); } path('M-190 -20 C-200 -200 200 -200 190 -20 C190 110 -190 110 -190 -20Z', f, C.ink, 17); oval(0, 34, 104, 74, '#e0aa6a', C.ink, 13); eyes(0, -56, 72, 36, look, {shut: glad, mad}); if (brille) { for (const m of [-1, 1]) path(`M${m * 74 - 62} -92 h124 l-20 76 h-84Z`, '#0b0f20', C.ink, 11); line('M-20 -82 H20', C.ink, 15); line('M-116 -76 l22 40 M34 -76 l22 40', '#ffffffa0', 9); } oval(0, 0, 42, 30, C.ink); oval(-12, -10, 12, 8, '#ffffffa0'); path(glad || brille ? 'M-50 50 Q0 104 50 50Z' : 'M-34 66 Q0 84 34 66', glad || brille ? C.wine : null, C.ink, 11); }, .04 * sin(t * 6));
  }, rot, s);
}
const lapp = (x, y, rot, s = 1) => layer(x, y, () => { box(-96, -52, 192, 104, 12, '#2ef29b', C.ink, 11); oval(0, 0, 32, 32, '#eafff4', C.ink, 7); flat('kr', 0, 2, 36); }, rot, s);
const krukke = (x, y, s, rot = 0) => layer(x, y, () => { path('M-110 -190 H110 Q150 -90 110 0 H-110 Q-150 -90 -110 -190Z', '#ffb11c', C.ink, 15); box(-124, -226, 248, 50, 18, '#fff', C.ink, 12); path('M-60 -190 V-140 Q-40 -110 -20 -140 V-190Z', '#ffe08a', C.ink, 7); card(4, -84, 168, 80, () => flat('HONNING', 0, 3, 34, C.ink, {width: 146}), {r: 10}); }, rot, s);
const hule = (x, y, s) => layer(x, y, () => { path('M-460 0 C-500 -520 -260 -780 20 -780 C320 -780 500 -480 470 0Z', '#5d6a8c', C.ink, 18); path('M-280 0 C-300 -380 -140 -540 10 -540 C190 -540 300 -340 290 0Z', '#0b0f20', C.ink, 14); for (const [a, b] of [[-380, -260], [-300, -500], [340, -520]]) line(`M${a} ${b} l40 -16 l20 40`, '#8c9bbd', 11); }, 0, s);
const kontakt = (y, navn, sub, valgt, k = 1, bj = 0) => layer(0, y, () => { box(-228, -76, 456, 152, 28, valgt ? '#fff1c4' : '#fff', C.ink, valgt ? 13 : 8); oval(-150, 0, 52, 52, bj ? '#9a5a2c' : '#2f73ff', C.ink, 9); if (bj) { for (const m of [-34, 34]) oval(-150 + m, -44, 17, 17, '#9a5a2c', C.ink, 7); eyes(-150, -10, 19, 10); oval(-150, 18, 17, 12, C.ink); } else { oval(-150, -14, 20, 20, '#fff'); path('M-186 34 Q-150 -6 -114 34Z', '#fff'); } flat(navn, -76, -22, 56, C.ink, {align: 'left', width: 288}); flat(sub, -76, 34, 38, '#4b5670', {align: 'left', width: 288}); }, 0, k);
turbo({score: 'turbo-3', build({at, duration}) {
  const feil = at('hook', 4), bj = at('hook', 5), bear = at('bear'), num = at('bear', 2), undo = at('undo'), ikke = at('undo', 2), ask = at('ask'), selv = at('ask', 4), hyg = at('ask', 6), check = at('check'), navn = at('check', 2), hver = at('check', 6), fin = at('end'), alt = at('end', 3), hon = at('end', 5);
  return {
    captionY: 1560, captionHide: [[0, bear], [fin, duration]],
    hits: [{t: .02, power: 46, flash: .8}, {t: feil, power: 40}, {t: bj, power: 80, flash: .6}, ...cuts(bear, undo, ask, check), {t: num, power: 64, flash: .5}, {t: ikke, power: 56, flash: .3}, {t: hyg, power: 36, flash: .3}, {t: navn, power: 40}, {t: hver, power: 54, flash: .4}, {t: fin, power: 24, flash: .5}, {t: hon, power: 44}],
    sfx: [[0, 'whoosh', 1], [0, 'horn', .9], [.3, 'pop', .8], [feil, 'buzz', .8], [bj, 'growl', 1.3], [bj, 'boom', 1], ...swings(bear, undo, ask, check), [num, 'kaching', 1.2], [num, 'coins', 1], [num + .3, 'growl', .7], [undo + .1, 'pump', .8], [ikke, 'boing', 1.1], [ikke, 'buzz', .8], [selv, 'growl', .8], [hyg, 'chirp', 1], [hyg, 'ding', .8], [navn, 'click', 1], [hver, 'punch', 1], [hver, 'ding', 1], [fin, 'slurp', 1.1], [alt, 'pop', 1], [hon, 'slurp', 1], [hon + .2, 'boing', .8]],
    camera: t => t < bear ? {zoom: 1.03 + .16 * exp(-6 * t) + .2 * exp(-6 * abs(t - bj)), rot: .014 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The contact picture should have been a clue.
          const on = t > bj; stage(t, on ? 'red' : 'orange', {floor: 1490}); phone(730, 1050, 1.12, .03 * sin(t * 8), () => { box(-254, -406, 508, 828, 0, on ? '#ffe1cf' : '#eef2fb'); flat('Sendt til', 0, -312, 56, '#4b5670'); flat('Bjørn', 0, -230, 110, C.ink); bjorn(0, 236 - 12 * abs(sin(t * 6)), .5 * (1 + .1 * rise(t, bj)), 0, t, {look: -.5, glad: on ? 0 : 0, brille: on ? 1 : 0, arms: [[-250, -300 + 40 * sin(t * 12)], [250, -300 - 40 * sin(t * 12)]]}); box(-210, 250, 420, 120, 40, C.green, C.ink, 11); flat('5 000 kr  ✓', 0, 312, 66, C.ink, {width: 380}); }); for (let i = 0; i < 5; i++) { const q = (t * 1.2 + i / 5) % 1; lapp(mix(300, 640, q), 1160 - 240 * sin(q * PI), q * 6, .8 * (1 - .5 * q)); }
          hero({t, x: 190, y: 1190, s: 1, bulge: 1, look: .8, tilt: .08 * sin(t * 18), feet: stand(), left: [-150, -150 + 14 * sin(t * 20), -.6], right: [176, -130 - 14 * sin(t * 20), .5]}); vignette(.35);
        }],
        [bear, () => {
          const on = t > num; stage(t, 'violet', {floor: 1490}); for (let i = 0; i < 16; i++) { const q = (t * .7 + i / 16) % 1; lapp(400 + 660 * hash(i), 600 + 900 * q, sin(t * 4 + i), .8); } bjorn(735, 1490, 1.06, .04 * sin(t * 9), t, {brille: 1, arms: [[-250, -520 + 60 * sin(t * 12)], [260, -520 - 60 * sin(t * 12)]]}); for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; lapp(420 + 90 * (i % 2) + 480 * (i > 1), 700 + 840 * q, sin(t * 4 + i), .8); } if (on) badge(735, 1210, 200 * rise(t, num), .05 * sin(t * 5), C.yellow, () => { flat('5 000', 0, -18, 116, C.ink, {width: 310}); flat('kroner', 0, 74, 60); }); buddy(t, 1e9, {bulge: 1, left: [-190, -150, -.7], right: [200, -120, .7], tilt: .06 * sin(t * 24)}); vignette(.35);
        }],
        [undo, () => {
          const on = t > ikke, j = on ? 0 : 14 * sin(t * 24); stage(t, 'red', {floor: 1490}); hule(760, 1490, .98); eyes(770, 1190, 70, 38, -.6, {mad: 1}); lapp(560 + j * 2, 1390, -.1 + .04 * sin(t * 24), 1.05); for (const [c, w] of [[C.ink, 26], [C.yellow, 12]]) path(`M${340 + j} 1240 Q${430} ${1330 + 8 * sin(t * 30)} ${490 + j * 2} 1384`, null, c, w); if (on) stamp(t, ikke, 'GÅR IKKE', 730, 830, 112, {width: 500}); hero({t, x: 185 + j, y: 1190, s: .85, rot: on ? 0 : -.16, mad: on ? 0 : 1, bulge: on && t < ikke + .6 ? 1 : 0, look: .8, tilt: .05 * sin(t * 24), feet: stand(), left: [130, 90, .2], right: [190, 50, .3]}); vignette(.4);
        }],
        [ask, () => {
          const on = t > hyg; stage(t, on ? 'pink' : 'night', {floor: 1490}); bjorn(800, 1520, 1, 0, t, {look: -.7, glad: on ? 1 : 0, mad: on ? 0 : 1, arms: [[-190, -230], [on ? 230 : 190, on ? -480 + 30 * sin(t * 10) : -230]]}); if (t > selv) card(390, 720, 640, 210, () => { flat('Hei, Bjørn! Kan jeg', 0, -38, 62, C.ink, {width: 580}); flat('få pengene, er du snill?', 0, 40, 62, C.ink, {width: 580}); }, {s: rise(t, selv), rot: -.02}); if (on) for (let i = 0; i < 5; i++) heart(350 + 56 * i, 1090 - 170 * ((t - hyg + i * .17) % .8), .24); hero({t, x: 215, y: 1290, s: .66, look: .8, tilt: .06 * sin(t * (on ? 8 : 30)), bulge: on ? 0 : 1, feet: stand(), left: [-150, 110, -.2], right: [170, -10, .3], front: () => layer(196, -60, () => { for (const [i, c] of [C.red, C.yellow, '#ff9ccd'].entries()) { line(`M0 60 L${-46 + i * 46} -40`, '#0a9a5f', 10); oval(-46 + i * 46, -54, 32, 32, c, C.ink, 9); oval(-46 + i * 46, -54, 11, 11, '#fff'); } }, .1 * sin(t * 8))}); vignette(.35);
        }],
        [check, () => {
          const on = t > hver; stage(t, on ? 'green' : 'blue', {floor: 1490}); phone(735, 1040 + 600 * (1 - rise(t, check)), 1.02, .02 * sin(t * 4), () => { flat('Hvem er det?', 0, -286, 66, C.ink); kontakt(-140, 'Bjørn Hansen', 'naboen', t > navn, 1); kontakt(50, 'Bjørn', 'i skogen', false, 1, 1); if (on) { box(-200, 200, 400, 120, 50, C.green, C.ink, 11); flat('Riktig!', 0, 262, 78); } }); if (t > navn && !on) magnifier(800 + 20 * sin(t * 6), 910, 120, .2, () => flat('Hansen', 0, 0, 72, C.ink, {width: 210})); buddy(t, hver, {wink: hver + .5}); vignette(.35);
        }],
        [fin, () => {
          // Five thousand kroner of honey, by volume.
          const inn = 500 * (1 - rise(t, fin)); stage(t, 'orange', {floor: 1450}); path(`M-200 1450 Q200 ${1410 + 10 * sin(t * 3)} 540 1440 T1280 1430 V2200 H-200Z`, C.orange, C.ink, 14); for (const [x, y, s, r] of [[470, 1450, .7, -.1], [1010, 1440, .8, .1], [560, 1540, .9, .05], [980, 1610, .9, -.1]]) krukke(x, y + inn, s, r); bjorn(760, 1540 + inn, 1.02, .03 * sin(t * 5), t, {mage: 1, glad: 1, honning: 1, arms: [[-120, -230 + 12 * sin(t * 6)], [260, -300 - 60 * abs(sin(t * 5))]]}); krukke(1010, 1290 + inn - 60 * abs(sin(t * 5)), .5, -.6); const tl = .05 * sin(t * 7); hero({t, x: 215, y: 1180 + inn, s: .9, bulge: t > hon && t < hon + .8 ? 1 : 0, mad: t > hon + .8 ? 1 : 0, look: .8, tilt: tl, feet: stand(), left: [-150, 60, -.2], right: [170, 20, .3], front: () => onHead(() => krukke(20, -90, .7), tl)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'FEIL BJØRN!', 540, 350, 156, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Jeg vippset 5 000 kr!', 540, 482, 80); }],
        [bear, () => { slam(t, bear, 'HAN ER RIK!', 540, 370, 150, {fill: C.yellow}); slam(t, num, 'og jeg er blakk', 540, 500, 88); }],
        [undo, () => { slam(t, undo, 'ANGRE?', 540, 370, 190, {fill: C.yellow}); slam(t, ikke, 'Vipps kan ikke hjelpe', 540, 508, 78); }],
        [ask, () => { slam(t, ask, 'DU MÅ SPØRRE', 540, 370, 128, {fill: C.yellow}); slam(t, hyg, 'veldig hyggelig', 540, 494, 88); }],
        [check, () => { slam(t, check, 'LES NAVNET', 540, 370, 150, {fill: C.yellow}); slam(t, hver, 'før du betaler', 540, 500, 90); note('Får du ikke svar? Snakk med banken'); }],
        [fin, () => outro(t, fin, 1e9, 'BARE HONNING!', 'Send til en Bjørn', {size: 126, small: 84})],
      ]);
    },
  };
}});
