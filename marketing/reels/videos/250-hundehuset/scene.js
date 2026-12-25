// 250 · He forgot the date. The dog remembers everything. The rate is Sparebørsen's ordinary one (script.json).
const flekk = '#e0914a';
const vov = (x, y, s, rot, t, {sov = 0, look = 0, gap = 0} = {}) => layer(x, y, () => { if (gap) path(`M-90 20 Q0 ${50 + 150 * gap} 90 20Z`, '#5d061c', C.ink, 12); path('M-150 -30 C-156 -160 -80 -196 0 -196 C80 -196 156 -160 150 -30 C146 40 90 60 64 60 Q0 30 -64 60 C-90 60 -146 40 -150 -30Z', '#fff', C.ink, 16); path('M14 -192 C100 -194 152 -150 146 -30 C130 26 70 20 42 -30 Q20 -100 14 -192Z', flekk); for (const m of [-1, 1]) layer(m * 130, -124, () => path(`M0 -30 C${m * 100} -30 ${m * 110} 120 ${m * 40} 160 C${m * -14} 140 ${m * -14} 30 0 -30Z`, '#a85a20', C.ink, 13), m * .08 * sin(t * (sov ? 3 : 12))); eyes(0, -50, 64, 44, look, {shut: sov ? -1 : 0}); path('M-38 10 H38 Q34 46 0 50 Q-34 46 -38 10Z', C.ink); if (!gap) path('M0 50 V66 M-40 66 Q-20 88 0 66 Q20 88 40 66', null, C.ink, 9); if (sov) oval(44, 52, 20 + 34 * (.5 + .5 * sin(t * 4)), 20 + 34 * (.5 + .5 * sin(t * 4)), '#bfe9ff90', '#ffffffd0', 7); }, rot, s);
// A kennel standing on y. inne() is painted in the opening.
function hytte(x, y, s, rot, inne, navn = 'BAMSE') {
  layer(x, y, () => {
    box(-330, -520, 660, 520, 16, '#e9213f', C.ink, 18); for (let i = 1; i < 5; i++) line(`M-322 ${-i * 104} H322`, '#b3132c', 9);
    const p = 'M-200 0 V-260 C-200 -470 200 -470 200 -260 V0Z'; path(p, '#2a0c10', C.ink, 14); ctx.save(); const c = new Path2D('M-200 40 V-260 C-200 -470 200 -470 200 -260 V40Z'); ctx.clip(c); inne?.(); ctx.restore(); path('M-200 0 V-260 C-200 -470 200 -470 200 -260 V0', null, C.ink, 14);
    path('M-400 -490 L0 -790 L400 -490 L356 -430 L0 -696 L-356 -430Z', '#39435f', C.ink, 17); path('M-300 -520 L0 -740 L300 -520Z', '#ff5f6f', C.ink, 0); card(0, -580, 250, 88, () => flat(navn, 0, 3, 58, C.ink, {width: 220}), {r: 14, rot: -.03});
  }, rot, s);
}
const natt = (t, y = 1490) => { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#0c1440', '#34408a')); oval(170, 690, 74, 74, '#fff6c8', C.ink, 12); for (let i = 0; i < 18; i++) oval(1080 * hash(i), 520 + 520 * hash(i + 30), 4 + 3 * abs(sin(t * 3 + i)), 4 + 3 * abs(sin(t * 3 + i)), '#fff'); box(-200, y, 1480, 700, 0, '#1f5a3a', C.ink, 13); };
const rose = (x, y, s, col) => layer(x, y, () => { oval(0, 0, 58, 54, col, C.ink, 12); path('M-26 -6 Q0 -40 26 -6 Q0 26 -20 6 Q-4 -14 12 2', null, '#00000050', 9); }, 0, s);
const bukett = (x, y, s, rot, t) => layer(x, y, () => { for (const [a, h, c] of [[-.5, 250, C.red], [-.24, 300, '#ff9ccd'], [0, 330, C.yellow], [.24, 300, C.red], [.5, 250, '#ff9ccd']]) layer(0, 0, () => { line(`M0 0 V${-h}`, C.ink, 20); line(`M0 0 V${-h}`, '#0a9a5f', 9); path(`M0 ${-h * .6} q46 -34 66 6 q-40 22 -66 -6Z`, '#14bd77', C.ink, 8); rose(0, -h, 1, c); }, a + .03 * sin(t * 6)); path('M-150 -190 Q0 -150 150 -190 L60 90 H-60Z', '#fff', C.ink, 15); path('M-74 -10 L0 26 L74 -10 L64 50 L0 34 L-64 50Z', C.violet, C.ink, 10); }, rot, s);
turbo({score: 'turbo-1', build({at, duration}) {
  const bry = at('hook', 2), hh = at('hook', 7), dog = at('dog'), sn = at('dog', 2), tip = at('tip'), mob = at('tip', 4), vars = at('tip', 6), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), fin = at('end'), nei = at('end', 5), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, dog], [fin, duration]],
    hits: [{t: .02, power: 56, flash: .8}, {t: bry, power: 40, flash: .3}, {t: hh, power: 56, flash: .4}, ...cuts(dog, tip, cash, sum), {t: sn, power: 50}, {t: mob, power: 24}, {t: vars, power: 46, flash: .3}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: nei, power: 66, flash: .4}],
    sfx: [[0, 'horn', 1.1], [0, 'punch', 1], [bry, 'shatter', 1], [hh, 'boom', 1], [hh, 'boing', .9], ...swings(dog, tip, cash, sum), [sn, 'growl', 1.2], [mob, 'click', 1], [vars, 'bell', 1.2], [vars + .3, 'bell', .8], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'chirp', 1], [fin + .4, 'press', .8], [nei, 'press', 1.2], [nei, 'boom', .8], [bio, 'ding', .9]],
    camera: t => t < dog ? {zoom: 1.03 + .16 * exp(-6 * t) + .13 * exp(-6 * abs(t - hh)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The landlord sleeps on the roof side of the bed.
          natt(t); hytte(565, 1500, 1.04, 0, () => hero({t, x: 0, y: -150, s: .98, bulge: 1, look: .5 * sin(t * 5), tilt: .06 * sin(t * 9), left: [-150, 120, -.2], right: [150, 120, .2]})); vov(240, 1430, .8, -.06, t, {sov: 1}); if (t > bry) heart(870, 760, .62 * rise(t, bry), .1 * sin(t * 6), C.red, () => line('M0 -84 L-26 -40 L22 0 L-14 50 L0 146', C.ink, 13)); vignette(.35);
        }],
        [dog, () => {
          const on = t > sn, k = on ? .5 + .5 * sin(t * 9) : 0; natt(t); hytte(550, 1540, 1.16, on ? .012 * sin(t * 30) : 0, () => { hero({t, x: -90, y: -150, s: .76, bulge: on ? 1 : 0, blink: on ? 0 : .4, look: .9, tilt: -.14, left: [-150, 60, -.2], right: [150, -60 + 10 * sin(t * 20), .4]}); vov(96, -90, .74, .1, t, {sov: 1, gap: k}); }); if (on) for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; flat('Z', 760 + 200 * q + 30 * sin(t * 4 + i), 1130 - 480 * q, 70 + 110 * q, '#ffffffd8'); } vignette(.4);
        }],
        [tip, () => {
          const on = t > vars; stage(t, on ? 'green' : 'violet', {floor: 1490}); phone(740, 1090, .96, on ? .05 * sin(t * 34) : .02 * sin(t * 4), () => { box(-254, -406, 508, 170, 0, C.red); flat('BRYLLUPSDAG', 0, -296, 58, '#fff', {width: 440}); for (let i = 0; i < 28; i++) { const x = -196 + (i % 7) * 65, y = -178 + ((i / 7) | 0) * 80; if (i === 17 && t > mob) heart(x, y, .3 * rise(t, mob), 0); else flat(String(i + 1), x, y, 34, '#4b5670'); } box(-214, 160, 428, 96, 26, on ? C.green : '#c9d2e6', C.ink, 9); flat(on ? 'Varsel: PÅ' : 'Varsel: av', 0, 210, 52); if (on) { const k = rise(t, vars); box(-226, 288, 452, 100, 24, '#fff', C.ink, 9); flat('Om 14 dager!', 0, 340, 54 * k, C.red); } }); buddy(t, vars, {wink: vars + .7}); vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'pink', '5,6 %', (inn, on) => bukett(735, 1390 + inn, on ? 1.05 : 1.45, .05 * sin(t * 7), t), {y: 780, r: 216})],
        [sum, () => sumShot(t, sum, got, 'violet', 'Blomster', '500 kr', '28 kr')],
        [fin, () => {
          const on = t > nei, inn = 500 * (1 - rise(t, fin)); box(-200, -200, 1480, 2320, 0, down(0, 1400, '#ffb547', '#ffe2ae')); for (let j = 0; j < 14; j++) line(`M-200 ${200 + j * 100} H1280`, '#f0a02c70', 10); box(500, 660, 480, 840, 20, '#fff', C.ink, 18); box(540, 700, 400, 800, 10, C.blue, C.ink, 14); box(590, 760, 300, 230, 12, '#ffe59a', C.ink, 12); eyes(740, 870, 56, 40, -.8, {mad: 1, lash: true}); path(on ? 'M700 940 Q740 916 780 940' : 'M700 936 H780', null, C.ink, 12); oval(890, 1130, 24, 24, C.yellow, C.ink, 9); box(-200, 1490, 1480, 700, 0, '#1f5a3a', C.ink, 13); box(470, 1450, 540, 60, 10, '#8c9bbd', C.ink, 13); if (on) stamp(t, nei, 'NEI!', 740, 1240, 130, {width: 330, rot: -.08});
          hero({t, x: 220, y: 1180 + inn, s: .96, tilt: .06 * sin(t * 8), blink: on ? .6 : 0, look: .8, feet: stand(), left: [-150, 110, -.2], right: [190, 20, .3], front: () => bukett(196, 40, .5, .2 + .06 * sin(t * 9), t)}); vov(410, 1450 + inn, .5, 0, t, {look: -.6}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Interflora via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'I HUNDEHUSET', 540, 350, 130, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Jeg glemte bryllupsdagen', 540, 476, 72); }],
        [dog, () => { slam(t, dog, 'OG HUNDEN', 540, 370, 154, {fill: C.yellow}); slam(t, sn, 'snorker!', 540, 504, 112); }],
        [tip, () => { slam(t, tip, 'LEGG INN DATOEN', 540, 370, 108, {fill: C.yellow}); slam(t, vars, 'med varsel i god tid', 540, 488, 82); }],
        [cash, () => { slam(t, cash, 'BLOMSTER?', 540, 370, 156, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '28 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [fin, () => outro(t, fin, bio, 'KAN JEG KOMME INN?', t < nei ? 'Jeg har med blomster' : 'Greit!', {size: 88, small: t < nei ? 76 : 96})],
      ]);
    },
  };
}});
