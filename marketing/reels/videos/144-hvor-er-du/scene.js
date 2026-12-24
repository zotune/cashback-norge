// 144 · Which cabin? The emergency poster is a free service from Norsk Luftambulanse (script.json).
// The pilot sits behind the glass, so the window is drawn once more on top of the mascot.
function helikopter(x, y, t, rot, s = 1) {
  layer(x, y, () => {
    path('M170 -60 L560 -96 V-26 L170 60Z', '#e9213f', C.ink, 15); path('M520 -190 L590 -190 L572 -20 H530Z', C.yellow, C.ink, 13); layer(560, -110, () => { for (let i = 0; i < 3; i++) layer(0, 0, () => box(-10, -92, 20, 92, 10, '#dfe6f2', C.ink, 8), t * 40 + i * tau / 3); });
    const p = 'M-290 30 C-300 -110 -160 -190 0 -190 H120 C220 -190 230 100 130 110 H-150 C-240 110 -286 90 -290 30Z M-262 0 H-20 V-160 C-160 -160 -250 -110 -262 0Z';
    ctx.fillStyle = '#e9213f'; const q = new Path2D(p); ctx.fill(q, 'evenodd'); ctx.strokeStyle = C.ink; ctx.lineWidth = 16; ctx.stroke(q);
    path('M-262 0 H-20 V-160 C-160 -160 -250 -110 -262 0Z', '#bff0ff38', C.ink, 12); line('M-216 -40 Q-190 -106 -130 -126', '#ffffffc0', 13);
    box(14, -128, 108, 112, 18, '#bff0ff', C.ink, 12); box(-170, 30, 290, 34, 8, C.yellow);
    for (const u of [-150, 90]) line(`M${u} 110 L${u - 20} 170`, C.ink, 19); line('M-250 172 H190 Q220 170 226 146', C.ink, 21);
    line('M20 -190 V-226', C.ink, 24); const w = 440 * abs(cos(t * 33)); box(-w + 20, -242, 2 * w, 24, 12, '#dfe6f2', C.ink, 9); oval(20, -230, 450, 18, '#ffffff50');
  }, rot, s);
}
function hytte(x, y, s, t, {lit = 0, seed = 0, col = '#8a4a1c'} = {}) {
  layer(x, y, () => {
    box(-150, -110, 300, 210, 6, col, C.ink, 13); for (let i = 1; i < 4; i++) line(`M-144 ${-110 + i * 52} H144`, '#5b2d18', 7);
    path('M-204 -96 L0 -250 L204 -96Z', '#fffdf4', C.ink, 14); path('M-204 -96 L0 -250 L204 -96 L168 -92 Q140 -120 110 -94 Q70 -124 30 -94 Q-10 -122 -52 -94 Q-90 -122 -126 -94 L-170 -92Z', '#fff', C.ink, 10);
    box(-116, -64, 84, 78, 8, lit ? C.yellow : '#3b2a40', C.ink, 10); box(20, -58, 84, 158, 8, '#a80f2c', C.ink, 11); oval(86, 28, 8, 8, C.yellow);
  }, 0, s);
}
function gran(x, y, s) { layer(x, y, () => { box(-16, -20, 32, 60, 4, '#5b2d18', C.ink, 9); for (let i = 0; i < 3; i++) { path(`M${-110 + i * 24} ${-10 - i * 74} L0 ${-140 - i * 74} L${110 - i * 24} ${-10 - i * 74}Z`, '#0f6b4a', C.ink, 10); path(`M${-42 + i * 8} ${-90 - i * 74} L0 ${-140 - i * 74} L${42 - i * 8} ${-90 - i * 74} Q0 ${-68 - i * 74} ${-42 + i * 8} ${-90 - i * 74}Z`, '#fff'); } }, 0, s); }
function snowfall(t, n = 46) { for (let i = 0; i < n; i++) { const v = (t * (.35 + .3 * hash(i)) + hash(i + 70)) % 1; oval(1180 * hash(i + 20) - 50 + 40 * sin(t * 2 + i), 2000 * v - 60, 8 + 9 * hash(i + 3), 8 + 9 * hash(i + 3), '#ffffffd8'); } }
function fell(t) { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#0d1c4a', '#2b56a8', '#8fb8f0')); path('M-200 1000 L120 620 L330 860 L600 540 L860 880 L1060 690 L1320 980 V1500 H-200Z', '#5b7fc4', C.ink, 13); path('M600 540 L510 648 L570 690 L620 640 L690 690 L700 670Z', '#fff'); path('M-200 1060 Q200 960 560 1070 T1320 1030 V2200 H-200Z', '#eef5ff', C.ink, 14); }
// The poster. hot: which block is highlighted.
function nodplakat(x, y, s, rot, t, {hot = -1, thud1 = 0} = {}) {
  layer(x, y, () => {
    box(-296, -410, 620, 860, 20, '#02051255'); box(-310, -430, 620, 860, 20, '#fff', C.ink, 16); box(-302, -422, 604, 128, [13, 13, 0, 0], C.red); flat('NØDPLAKAT', 0, -354, 92, '#fff', {width: 560});
    const mark = (i, y0, h) => { if (hot >= i) box(-286, y0, 572, h, 18, i === hot ? C.yellow : '#fff7cf', i === hot ? C.ink : '#e3c65a', i === hot ? 11 : 5); };
    mark(0, -276, 272); [['110', 'Brann', C.red], ['112', 'Politi', C.blue], ['113', 'Ambulanse', '#0a9a5f']].forEach(([n, w, col], i) => { const v = -230 + i * 88; box(-264, v - 38, 150, 76, 18, col); flat(n, -189, v + 3, 66, '#fff'); flat(w, -86, v + 3, 58, C.ink, {align: 'left', width: 340, weight: 800}); });
    mark(1, 14, 150); path('M-222 130 C-290 40 -250 30 -222 30 C-194 30 -154 40 -222 130Z', C.red, C.ink, 8); oval(-222, 66, 13, 13, '#fff'); flat('60° 47,2′ N', -150, 60, 54, C.ink, {align: 'left', width: 420}); flat('08° 33,9′ Ø', -150, 118, 54, C.ink, {align: 'left', width: 420});
    mark(2, 182, 224); ['Brystsmerter', 'Tung pust', 'Lammelser'].forEach((w, i) => { oval(-252, 234 + i * 62, 15, 15, C.red); flat(w, -218, 236 + i * 62, 52, C.ink, {align: 'left', width: 470, weight: 800}); });
  }, rot, s * (1 + .1 * thud1));
}
turbo({score: 'turbo-2', build({at, duration}) {
  const way = at('hook', 3), but = at('hook', 4), where = at('hook', 5), quiz = at('quiz'), coord = at('quiz', 2), nope = at('quiz', 5), what = at('what'), free = at('what', 6), list = at('list'), nums = at('list', 2), pos = at('list', 3), sym = at('list', 5), hang = at('hang'), up = at('hang', 4), fridge = at('hang', 7), fin = at('end'), cabin = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, quiz], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .6}, {t: where, power: 50, flash: .5}, {t: quiz, power: 14, flash: .4}, {t: coord, power: 24}, {t: nope, power: 34, flash: .3}, {t: what, power: 14, flash: .4}, {t: free, power: 48, flash: .6}, {t: list, power: 14, flash: .4}, ...[nums, pos, sym].map(v => ({t: v, power: 26})), {t: hang, power: 14, flash: .4}, {t: up, power: 50, flash: .4}, {t: fin, power: 18, flash: .4}, {t: cabin, power: 26}],
    sfx: [[0, 'rotor', 1.4], [.9, 'rotor', 1.2], [where, 'boom', .9], [where, 'horn', .6], [quiz, 'swing', .7], [coord, 'pop', 1], [nope, 'boing', 1], [what, 'whoosh', .8], [free, 'punch', 1.2], [free + .04, 'ding', .8], ...[nums, pos, sym].flatMap(v => [[v, 'pop', 1.1], [v + .02, 'click', 1]]), [hang, 'swing', .8], [up, 'punch', 1.2], [fridge, 'ding', .7], [fin, 'rotor', .9], [cabin, 'pop', 1]],
    camera: t => t < quiz ? {zoom: 1.02 + .14 * exp(-5 * t), rot: .012 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // One helicopter, far too many identical cabins.
          fell(t);
          for (const [x, y, s] of [[60, 1140, .7], [430, 1120, .62], [760, 1130, .66], [1040, 1150, .74]]) gran(x, y, s);
          [[210, 1190, .62], [600, 1180, .62], [930, 1210, .66], [340, 1410, .92], [790, 1430, .96]].forEach(([x, y, s], i) => { hytte(x, y, s, t, {lit: i % 2 === 0}); if (t > where) shout('?', x, y - 280 * s + 14 * sin(t * 9 + i), 190 * s * rise(t, where + i * .04), {fill: C.yellow, rot: .12 * sin(i * 3 + t * 5)}); });
          const hx = 560 + 170 * sin(t * 2.3), hy = 760 + 16 * sin(t * 7), r = .07 * cos(t * 2.3);
          const beamx = hx - 40 + 260 * sin(t * 3.1); path(`M${hx - 60} ${hy + 90} L${beamx - 170} 1500 H${beamx + 170}Z`, linear(0, hy, 0, 1500, '#fff6bdb0', '#fff6bd18'));
          layer(hx - 116, hy - 52, () => hero({t, x: 0, y: 46, s: .42, bulge: t > but ? 1 : .3, look: .9 * sin(t * 6), tilt: .1 * sin(t * 6), feet: null, left: [-150, 30, -.3], right: [150, 30, .3]}), r); 
          helikopter(hx, hy, t, r);
          snowfall(t); vignette(.5);
        }],
        [quiz, () => {
          // Reading the map upside down.
          const no = t > nope; stage(t, no ? 'orange' : 'teal');
          const inn = 500 * (1 - rise(t, quiz)), sh = no ? .06 * sin(t * 16) : .03 * sin(t * 5);
          hero({t, x: 540, y: 1120 + inn, s: 1, tilt: no ? .13 * sin(t * 15) : .08, bulge: no ? 0 : 1, look: no ? 0 : .6 * sin(t * 8), feet: stand(), left: no ? [-236, -90, -1] : [-236, 100, .1], right: no ? [236, -90, 1] : [236, 100, -.1]});
          if (!no) { layer(540, 1276 + inn, () => { path('M-330 -170 L-110 -140 L110 -170 L330 -140 V170 L110 140 L-110 170 L-330 140Z', '#dff7c9', C.ink, 15); line('M-110 -140 V170 M110 -170 V140', '#8fbf74', 9); line('M-300 60 C-200 -60 -60 90 60 -20 S260 -60 310 20', '#2ba4f5', 18); layer(0, 62, () => flat('HYTTA', 0, 0, 66, C.red), PI); for (const [u, v] of [[-30, 70], [190, 70], [220, -80]]) path(`M${u - 34} ${v + 26} L${u} ${v - 34} L${u + 34} ${v + 26}Z`, '#0fae6b', C.ink, 8); }, sh); paw(300, 1250 + inn, .2, 1); paw(780, 1250 + inn, -.2, 1); }
          if (t > coord) card(540, no ? 700 : 690, 820, 170, () => flat(no ? 'ANER IKKE' : '6?° ??,?′ N', 0, 4, 108, no ? C.red : C.ink, {width: 740}), {s: rise(t, no ? nope : coord), rot: -.02});
          vignette();
        }],
        [what, () => {
          const won = t > free; stage(t, won ? 'green' : 'sky');
          const v = rise(t, what, 12, 8);
          nodplakat(690, 1010 + 900 * (1 - v), .94, .03 * sin(t * 5), t, {thud1: thud(t, free)});
          if (won) badge(250, 740, 164 * rise(t, free), -.1 + .05 * sin(t * 6), C.yellow, () => flat('0 KR', 0, 4, 112, C.red, {width: 260}));
          hero({t, x: 196, y: 1180, s: .84, turn: .4, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < free + .4 ? 1 : 0, wink: pulse(t, free + .55, .16), feet: stand(), left: [-206, -190 + 24 * sin(t * 13), -.9], right: [230, -40, .4]});
          vignette(.45);
        }],
        [list, () => {
          const hot = t > sym ? 2 : t > pos ? 1 : t > nums ? 0 : -1; stage(t, 'violet', {speed: .2});
          nodplakat(600, 1020, 1.08, -.015, t, {hot, thud1: thud(t, [nums, pos, sym][max(0, hot)], 26) * .5});
          hero({t, x: 120, y: 1440, s: .54, turn: .4, look: .8, tilt: .05 * sin(t * 7), feet: null, left: [-180, 40, -.3], right: [226, -120 + 40 * (hot - 1), .6]});
          vignette(.45);
        }],
        [hang, () => {
          // The fridge door.
          const on = t > up, u = t - up; stage(t, 'orange', {floor: 1470});
          box(376, 560, 640, 930, 56, '#02051255'); box(360, 540, 640, 930, 56, linear(360, 0, 1000, 0, '#f4f8ff', '#c9d8ee'), C.ink, 17); line('M360 780 H1000', C.ink, 13); for (const [y, h] of [[640, 90], [850, 190]]) box(394, y, 34, h, 16, '#8c9bbd', C.ink, 9);
          const k = ease(t, up - .16, up); nodplakat(mix(330, 710, k), mix(1080, 1090, k), mix(.5, .72, k), mix(-.3, .02, k), t, {thud1: thud(t, up)});
          if (on) { bang(u, 710, 1090, 330, C.yellow, .26); for (const m of [-1, 1]) heart(710 + m * 196, 776, .3 * rise(t, up + .05), m * .1, m < 0 ? C.red : C.blue); }
          hero({t, x: 220, y: 1180, s: .86, turn: .3, look: .8, tilt: .06 * sin(t * 7), wink: pulse(t, up + .5, .18), feet: stand(), left: on ? [-206, -190 + 24 * sin(t * 13), -.9] : [-170, 90, -.2], right: on ? [206, -190 - 24 * sin(t * 13), .9] : [mix(130, 260, k), -60, .5]});
          vignette(.45);
        }],
        [fin, () => {
          // Found.
          fell(t); gran(120, 1180, .8); gran(960, 1170, .84);
          hytte(780, 1370, 1.2, t, {lit: 1}); nodplakat(872, 1392, .1, 0, t);
          const hx = 640 + 40 * sin(t * 2), hy = 770 + 14 * sin(t * 6), r = .05 * cos(t * 2);
          layer(hx - 98, hy - 44, () => hero({t, x: 0, y: 40, s: .36, tilt: .1 * sin(t * 6), wink: pulse(t, fin + 1, .2), feet: null, left: [-150, 30, -.3], right: [150, 30, .3]}), r); helikopter(hx, hy, t, r, .84);
          hero({t, x: 320, y: 1200 - 24 * abs(sin(t * 7)) + 400 * (1 - rise(t, fin, 14, 7)), s: .86, tilt: .07 * sin(t * 7), look: .3, wink: pulse(t, fin + .7, .2), feet: stand(), ...cheer(t, 210, 226)});
          snowfall(t); vignette(.45);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'HJELPEN ER PÅ VEI', 540, 300, 104); slam(t, t < where ? -.35 : where, 'MEN HVOR ER DU?', 540, 426, 116, {fill: C.yellow, rot: -.02}); }],
        [quiz, () => { slam(t, quiz, 'KOORDINATENE', 540, 340, 124); slam(t, quiz + .14, 'til hytta?', 540, 456, 96, {fill: C.yellow}); }],
        [what, () => { slam(t, t < free ? what : free, t < free ? 'LØSNINGEN' : 'GRATIS NØDPLAKAT', 540, 380, t < free ? 134 : 112, {fill: t < free ? C.paper : C.yellow}); note('Lages på norskluftambulanse.no/nodplakat'); }],
        [list, () => { slam(t, list, t > sym ? 'SYMPTOMENE' : t > pos ? 'HVOR DU ER' : 'HVEM DU RINGER', 540, 380, 112, {fill: C.yellow}); note('Eksempel. Lag din egen med riktige koordinater'); }],
        [hang, () => { slam(t, hang, 'PÅ KJØLESKAPET', 540, 380, 116, {fill: t > up ? C.yellow : C.paper}); }],
        [fin, () => { slam(t, fin, 'SEND DENNE TIL', 540, 326, 112); slam(t, fin + .18, 'EN MED HYTTE', 540, 446, 130, {fill: C.yellow, rot: -.02}); pill('cashbacknorge.no', 508, 1660, 34, {bg: C.paper}); pill('Søk: nødplakat Norsk Luftambulanse', 508, 1580, 38, {bg: C.ink, ink: C.paper, edge: C.paper}); }],
      ]);
    },
  };
}});
