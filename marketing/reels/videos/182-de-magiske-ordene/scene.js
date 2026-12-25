// 182 · The spell that works at the till. Elkjøp's own terms are in script.json. Every price here is an example.
const flosshatt = (tilt, y = 0) => onHead(() => layer(16, y, () => { path('M-120 -120 L-134 -330 H134 L120 -120Z', '#1b2140', C.ink, 14); path('M-122 -150 L-126 -204 H126 L122 -150Z', C.red, C.ink, 9); oval(0, -112, 206, 36, '#1b2140', C.ink, 14); line('M-92 -300 L-84 -222', '#ffffff50', 14); }), tilt);
const kappa = (t, w = 1) => { path(`M-130 -10 Q${-280 - 30 * w * sin(t * 7)} 170 ${-230 - 40 * w * sin(t * 6)} 330 L${230 + 40 * w * sin(t * 6.4)} 330 Q${280 + 30 * w * sin(t * 7.3)} 170 130 -10Z`, '#7434e6', C.ink, 15); path(`M-108 20 Q${-210} 180 ${-176} 306 L${176} 306 Q210 180 108 20Z`, '#e9213f'); };
function stav(x, y, rot, s = 1) { layer(x, y, () => { box(-13, -190, 26, 250, 10, '#1b2140', C.ink, 9); box(-14, -200, 28, 52, 8, '#fff', C.ink, 9); }, rot, s); }
function glitter(t, x, y, r, n = 9) { for (let i = 0; i < n; i++) { const a = i * 6.2832 / n + t * 2.2, v = r * (.7 + .3 * sin(t * 5 + i * 2)); star(x + v * cos(a), y + v * sin(a) * .8, 26 + 20 * hash(i), i % 3 ? C.yellow : '#fff', t * 2 + i); } }
function tv(x, y, s, rot, t, {face = 1, text = ''} = {}) { layer(x, y, () => { box(-60, 170, 120, 50, 8, '#39435f', C.ink, 12); box(-150, 208, 300, 34, 12, '#39435f', C.ink, 12); box(-310, -190, 620, 370, 26, '#0b0f20', C.ink, 16); box(-282, -164, 564, 316, 14, '#2f73ff'); ctx.save(); const p = new Path2D(); p.roundRect(-282, -164, 564, 316, 14); ctx.clip(p); for (let i = 0; i < 6; i++) box(-300 + ((i * 130 + t * 140) % 780) - 90, -170, 60, 330, 0, '#ffffff20'); ctx.restore(); if (face) { eyes(0, -40, 90, 50, .4 * sin(t * 5)); path('M-70 50 Q0 130 70 50Z', C.wine, C.ink, 12); } if (text) flat(text, 0, 0, 100, '#fff', {width: 520}); }, rot, s); }
turbo({score: 'turbo-1', build({at, duration}) {
  const words = at('hook', 2), shop = at('hook', 5), say = at('say'), spell = at('say', 2), who = at('who'), n1 = at('who', 1), n2 = at('who', 2), n3 = at('who', 4), same = at('who', 9), how = at('how'), ask = at('how', 3), show = at('how', 7), mob = at('how', 11), find = at('find'), best = at('find', 7), fin = at('end'), next = at('end', 4), tvv = at('end', 8);
  return {
    captionY: 1560,
    captionHide: [[0, who], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: words, power: 40, flash: .3}, {t: shop, power: 40}, {t: say, power: 30, flash: .5}, {t: spell, power: 76, flash: .7}, {t: who, power: 14, flash: .4}, {t: n1, power: 24}, {t: n2, power: 24}, {t: n3, power: 24}, {t: same, power: 60, flash: .6}, {t: how, power: 14, flash: .4}, {t: ask, power: 40}, {t: mob, power: 34, flash: .3}, {t: find, power: 14, flash: .4}, {t: best, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: tvv, power: 64, flash: .6}],
    sfx: [[0, 'bell', 1.1], [0, 'whoosh', 1], [.4, 'chirp', .4], [words, 'coins', .8], [shop, 'bell', .8], [say, 'swing', .8], [spell - .08, 'whoosh', 1], [spell, 'thunder', .8], [spell, 'bell', 1.2], [who, 'swing', .6], [n1, 'pop', 1], [n2, 'pop', 1], [n3, 'pop', 1], [same, 'kaching', 1.2], [same, 'punch', 1], [how, 'swing', .6], [ask, 'horn', .7], [show, 'swing', .6], [mob, 'click', 1.5], [mob + .03, 'ding', 1], [find, 'press', .8], [best, 'ding', 1.2], [best, 'punch', .7], [fin, 'swing', .7], [tvv - .1, 'whoosh', 1], [tvv, 'bell', 1.2], [tvv, 'boing', .9]],
    camera: t => t < who ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - spell)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Ladies and gentlemen.
          stage(t, 'violet', {floor: 1490}); path('M540 -60 L40 1500 H1040Z', linear(540, 0, 540, 1500, '#ffe27a70', '#ffe27a08')); for (const m of [-1, 1]) for (let i = 0; i < 3; i++) path(`M${540 + m * (540 - i * 62)} 0 Q${540 + m * (470 - i * 62 + 14 * sin(t * 2 + i))} 800 ${540 + m * (540 - i * 62)} 1500 L${540 + m * 700} 1500 V0Z`, i % 2 ? '#c8143c' : '#a00f30', C.ink, 9);
          const w = -.5 + .5 * sin(t * 9); hero({t, x: 540, y: 1140, s: 1.12, tilt: .06 * sin(t * 6), look: .5, wink: pulse(t, words + .3, .2), feet: stand(), left: [-214, 40 - 20 * sin(t * 9), -.6], right: [214, -190 + 40 * sin(t * 9), .4], behind: () => kappa(t), front: () => { flosshatt(.06 * sin(t * 6), -18 * abs(sin(t * 6))); stav(232, -230 + 40 * sin(t * 9), .5 + .4 * w); }}); glitter(t, 860, 760, 150); vignette(.4);
        }],
        [say, () => {
          // Abracadabra, but useful.
          const on = t > spell; stage(t, on ? 'orange' : 'night', {floor: 1490}); if (on) { speedLines(t, .7 * exp(-1.4 * (t - spell)) + .2, {x: 540, y: 800, hole: 420}); }
          const s = 1 + (on ? .1 * exp(-5 * (t - spell)) * sin((t - spell) * 40) : 0); card(540, 670, 940, 350, () => { flat('«Kan dere', 0, -78, 128, C.ink, {width: 860}); if (on) flat('prismatche?»', 0, 78, 132, C.red, {width: 860}); }, {s: rise(t, say) * s, rot: -.03, r: 70}); path('M560 822 L470 930 L680 826Z', C.paper, C.ink, 14); box(556, 800, 130, 34, 0, C.paper);
          hero({t, x: 290, y: 1262, s: .74, turn: .4, look: .7, tilt: -.08 + .05 * sin(t * 8), feet: stand(), left: [-190, 40, -.5], right: [240, on ? -110 : -40, .7], behind: () => kappa(t), front: () => { flosshatt(-.08 + .05 * sin(t * 8)); stav(262, on ? -140 : -70, 1); }});
          tv(815, 1330, .62, .03 * sin(t * 20) * (on ? 1 : 0), t, {face: 1}); if (on) { glitter(t, 815, 1290, 240, 11); bang(t - spell, 815, 1290, 300, C.yellow, .25); } vignette(.35);
        }],
        [who, () => {
          const won = t > same; stage(t, won ? 'green' : 'blue', {floor: 1490});
          for (const [i, [n, a]] of [['POWER', n1], ['Komplett', n2], ['NetOnNet', n3]].entries()) if (t > a - .06) card(715, 700 + i * 162, 620, 136, () => { flat(n, -270, 4, 70, C.ink, {align: 'left', width: 420}); oval(236, 0, 46, 46, C.green, C.ink, 10); line('M216 0 L232 18 L260 -16', '#fff', 13); }, {s: rise(t, a), rot: .012 * (i - 1), r: 28});
          if (won) stamp(t, same, 'SAMME PRIS', 715, 1310, 104, {col: C.green, bg: '#eafff4', rot: -.05, width: 560});
          hero({t, x: 190, y: 1190, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < same + .4 ? 1 : 0, feet: stand(), behind: () => kappa(t), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [204, 0, .4]}), front: () => flosshatt(.07 * sin(t * 8), won ? -60 * abs(sin((t - same) * 6)) : 0)}); vignette(.35);
        }],
        [how, () => {
          // At the till, before the card comes out.
          const up = t > show; stage(t, 'teal', {floor: 1490}); box(560, 1200, 620, 310, 18, '#1b2140', C.ink, 16); box(530, 1166, 660, 62, 14, '#39435f', C.ink, 14); layer(930, 1166, () => { box(-24, -70, 48, 76, 6, '#39435f', C.ink, 10); box(-140, -240, 280, 180, 16, '#0b0f20', C.ink, 13); flat(t > ask ? 'VENT!' : 'BETAL', 0, -148, 74, t > ask ? C.yellow : C.mint, {width: 230}); }, -.04);
          if (t > ask && !up) card(470, 610, 560, 150, () => flat('Prismatch?', 0, 4, 88, C.ink), {s: rise(t, ask), rot: -.04, r: 60});
          const k = ease(t, show, mob); hero({t, x: 250, y: 1180, s: .94, turn: .4, look: .8, tilt: .06 * sin(t * 8), feet: stand(), left: [-170, 60, -.3], right: [mix(200, 236, k), mix(-150, -170, k), .4], behind: () => kappa(t, .6), front: () => flosshatt(.06 * sin(t * 8))});
          if (up) phone(mix(470, 660, k), mix(1150, 880, k), .62 * rise(t, show), mix(-.5, -.06, k), () => { flat('TV 55"', 0, -210, 76, C.ink, {width: 360}); tv(0, -20, .52, 0, t, {face: 0}); card(0, 200, 340, 130, () => { flat('3 990,-', 0, 4, 76, C.ink, {width: 300}); }, {fill: C.yellow, r: 24}); }); if (up) paw(470, 1030, .3, .96); if (t > mob) pill('Eksempel', 660, 1140, 40, {bg: C.paper, s: rise(t, mob)}); vignette(.35);
        }],
        [find, () => {
          // The price list does the walking.
          const won = t > best; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 700 * (1 - rise(t, find, 13, 8)); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4), () => { flat('Samme TV', 0, -250, 66, C.ink, {width: 380}); for (const [i, [n, p]] of [['Butikk A', '4 990,-'], ['Butikk B', '4 490,-'], ['Butikk C', '3 990,-']].entries()) { const y = -140 + i * 142, on = won && i === 2, a = find + .3 + i * .22; if (t > a) layer(0, y, () => { box(-200, -58, 400, 116, 20, on ? C.mint : '#fff', C.ink, 10); flat(n, -176, -20, 34, '#4d587a', {align: 'left', width: 200}); flat(p, -176, 22, 54, C.ink, {align: 'left', width: 300}); }, 0, rise(t, a) * (on ? 1 + .06 * exp(-6 * (t - best)) : 1)); } });
          if (won) badge(925, 1330, 120 * rise(t, best), .1 * sin(t * 5), C.yellow, () => flat('BILLIGST', 0, 0, 48, C.ink, {width: 200})); pill('Eksempel', 735, 1444, 38, {bg: C.paper});
          hero({t, x: 200, y: 1190 + inn * .6, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, best + .4, .18), feet: stand(), behind: () => kappa(t), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [200, 10, .4]}), front: () => flosshatt(.07 * sin(t * 8))}); vignette(.35);
        }],
        [fin, () => {
          // Nothing up the sleeve.
          const u = t - tvv, out = u > 0 ? rise(t, tvv, 10, 7) : 0; stage(t, out ? 'orange' : 'pink', {floor: 1490}); if (out) glitter(t, 720, 880, 380, 14); if (t > tvv - .12) { ctx.save(); const p = new Path2D(); p.rect(-60, 0, 1200, 1196); ctx.clip(p); tv(730, mix(1420, 900, out), .92, .05 * sin(t * 7), t); ctx.restore(); }
          layer(730, 1220, () => { path('M-150 10 L-122 250 H122 L150 10Z', '#1b2140', C.ink, 15); path('M-138 96 L-132 150 H132 L138 96Z', C.red, C.ink, 9); path('M-218 0 A218 40 0 0 0 218 0 L150 6 Q0 34 -150 6Z', '#1b2140', C.ink, 13); if (!out) { oval(0, 0, 218, 38, '#1b2140', C.ink, 13); oval(0, -2, 150, 22, '#04060f'); } }, out ? 0 : .04 * sin(t * 30));
          hero({t, x: 260, y: 1170, s: .96, turn: .3, look: .8, tilt: .06 * sin(t * 6), bulge: out && u < .5 ? 1 : 0, wink: pulse(t, tvv + .8, .2), feet: stand(), behind: () => kappa(t), ...(out ? cheer(t, 200, 212) : {left: [-180, 60, -.3], right: [230, -60 + 20 * sin(t * 10), .7]}), front: () => { if (!out) stav(250, -90 + 20 * sin(t * 10), 1); }}); party(u, 540, 1050); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'DE MAGISKE ORDENE', 540, 356, 112, {fill: C.yellow, rot: -.02}); slam(t, words, 'på Elkjøp', 540, 486, 100); }],
        [say, () => slam(t, say, 'SI DETTE:', 540, 340, 150, {fill: C.yellow})],
        [who, () => { slam(t, who, 'BILLIGERE HOS …', 540, 370, 124, {fill: C.yellow}); slam(t, same, 'Da får du samme pris', 540, 500, 80); note('Samme vare på lager. Unntak finnes'); }],
        [how, () => { slam(t, how, 'SPØR FØRST', 540, 370, 148, {fill: C.yellow}); slam(t, show, 'og vis prisen på mobilen', 540, 500, 74); note('Vis nettsiden til butikken som er billigst'); }],
        [find, () => { slam(t, find, 'HVEM ER BILLIGST?', 540, 370, 118, {fill: C.yellow}); slam(t, best, 'Vi viser deg det', 540, 496, 84); }],
        [fin, () => outro(t, fin, 1e9, 'LAGRE DENNE', 'til du skal ha ny TV', {size: 136, small: 80})],
      ]);
    },
  };
}});
