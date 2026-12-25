// 254 · A gift that keeps on giving. The price is dated and sourced in script.json.
// Drum kit standing on y. slag: beats per second.
function trommer(x, y, s, t, slag = 9) {
  const b = abs(sin(t * slag));
  layer(x, y, () => {
    for (const m of [-1, 1]) { line(`M${m * 290} 0 V-470`, C.ink, 20); line(`M${m * 290} 0 V-470`, '#c9d2e6', 8); layer(m * 290, -476, () => { oval(0, 0, 130, 22, C.yellow, C.ink, 12); oval(0, -8, 26, 12, '#e08a00', C.ink, 7); }, m * .16 + .12 * sin(t * slag * 2 + m)); }
    for (const m of [-1, 1]) layer(m * 116, -330, () => { box(-92, -30, 184, 130, 18, C.red, C.ink, 14); oval(0, -30, 92, 26, '#fff', C.ink, 12); }, m * .08);
    oval(0, -150, 178 + 8 * b, 170 + 8 * b, C.red, C.ink, 17); oval(0, -150, 140 + 8 * b, 132 + 8 * b, '#fff', C.ink, 11); flat('BANG', 0, -146, 92 + 12 * b, C.red, {width: 240}); for (const m of [-1, 1]) line(`M${m * 130} -30 L${m * 176} 4`, C.ink, 20);
  }, 0, s);
}
const stikke = (x, y, a) => layer(x, y, () => { line('M0 0 V-150', C.ink, 26); line('M0 0 V-150', '#ffdca0', 13); oval(0, -154, 15, 19, '#ffdca0', C.ink, 7); }, a);
const onkel = tilt => onHead(() => { path('M20 92 C-10 60 -80 66 -112 118 C-70 132 -20 128 20 104 C60 128 110 132 150 108 C120 62 50 60 20 92Z', '#6d3a1a', C.ink, 11); path('M-150 -100 C-170 -220 40 -270 170 -200 Q220 -160 196 -104 Q20 -160 -150 -100Z', '#5d6a8c', C.ink, 14); path('M60 -130 C170 -150 300 -120 310 -76 C240 -90 150 -84 90 -74Z', '#39435f', C.ink, 13); }, tilt);
const klokker = (tilt, k = 1) => onHead(() => { path('M-168 30 C-180 -290 220 -300 206 20', null, C.ink, 44); path('M-168 30 C-180 -290 220 -300 206 20', null, '#39435f', 22); for (const [x, m] of [[-170, -1], [208, 1]]) { box(x - 48, -40, 96, 150, 36, '#1b2140', C.ink, 14); box(x - 20 - m * 14, -14, 40, 98, 18, '#39435f'); } line('M-120 -156 Q-60 -212 20 -212', '#ffffff90', 12); }, tilt, 0);
const noter = (t, x, y, n = 7, sp = 1) => { for (let i = 0; i < n; i++) { const q = (t * 1.3 * sp + i / n) % 1, a = -PI * (.12 + .76 * hash(i)); shout(['BOM', 'TSJ', 'DUNK', 'KLONK'][i % 4], x + (250 + 260 * q) * cos(a), y + 60 + (270 + 170 * q) * sin(a), 46 + 34 * q, {fill: [C.yellow, '#fff', C.mint][i % 3], rot: .4 * (hash(i + 9) - .5), alpha: min(1, (1 - q) * 5)}); } };
const vekker = (x, y, s, t) => layer(x, y, () => { for (const m of [-1, 1]) { oval(m * 110, -170, 70, 56, C.yellow, C.ink, 13); line(`M${m * 90} 110 L${m * 130} 170`, C.ink, 30); } oval(0, 0, 190, 190, C.red, C.ink, 17); oval(0, 0, 150, 150, '#fff', C.ink, 12); flat('06.00', 0, 4, 98, C.ink, {width: 262}); line(`M0 -190 V-240 M-40 -240 H40`, C.ink, 18); }, .07 * sin(t * 40), s);
turbo({score: 'turbo-3', build({at, duration}) {
  const ga = at('hook', 2), tr = at('hook', 5), kl = at('kl'), seks = at('kl', 2), uncle = at('uncle'), ler = at('uncle', 6), deal = at('deal'), pris = at('deal', 5), tool = at('tool'), finn = at('tool', 2), fin = at('end'), tromp = at('end', 8), bio = at('end', 9);
  const unge = (t, x, y, s, rask = 13, more = {}) => { const tl = .1 * sin(t * rask); hero({t, x, y, s, tilt: tl, look: .3 * sin(t * 5), left: [-170, -40 + 70 * sin(t * rask), -.4], right: [170, -40 - 70 * sin(t * rask), .4], front: () => { stikke(-176, -30 + 70 * sin(t * rask), .5 + .5 * sin(t * rask)); stikke(176, -30 - 70 * sin(t * rask), -.5 + .5 * sin(t * rask)); kidCap(t, tl); }, ...more}); };
  return {
    captionY: 1560, captionHide: [[0, kl], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: .4, power: 30}, {t: ga, power: 40}, {t: tr, power: 64, flash: .4}, ...cuts(kl, uncle, deal, tool), {t: seks, power: 56, flash: .3}, {t: ler, power: 40}, {t: pris, power: 60, flash: .6}, {t: finn, power: 30}, {t: fin, power: 24, flash: .5}, {t: tromp, power: 60, flash: .4}],
    sfx: [[0, 'boom', 1.2], [0, 'punch', 1.1], [.25, 'press', 1], [.45, 'boom', .9], [.65, 'shatter', .5], [ga, 'press', 1], [tr, 'boom', 1.2], [tr + .15, 'shatter', .7], ...swings(kl, uncle, deal, tool), [kl + .05, 'boom', .9], [seks, 'bell', 1.3], [seks + .3, 'bell', 1], [ler, 'cluck', 1.1], [ler + .25, 'boing', .8], [pris, 'kaching', 1.2], [pris, 'punch', .9], [finn, 'click', 1], [fin, 'boing', 1], [tromp, 'horn', 1.4], [bio, 'ding', .9]],
    camera: t => t < kl ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - tr)) + .014 * abs(sin(t * 13)), rot: .012 * sin(t * 13)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { stage(t, 'red', {floor: 1490}); unge(t, 690, 1030, .82); trommer(690, 1500, .92, t, 13); noter(t, 690, 960, 8); const tl = .05 * sin(t * 30); hero({t, x: 200, y: 1200, s: .94, bulge: 1, look: .7, tilt: tl, feet: stand(), left: [-160, -90, .3], right: [170, -90, -.3]}); vignette(.35); }],
        [kl, () => {
          const on = t > seks; box(-200, -200, 1480, 2320, 0, down(0, 1400, '#0c1440', '#34408a')); box(-200, 1490, 1480, 700, 0, '#1b1638', C.ink, 13); unge(t, 800, 1020, .7, 15); trommer(800, 1440, .74, t, 15); noter(t, 800, 940, 6, 1.3); if (on) vekker(400, 860, .92 * rise(t, seks), t);
          box(20, 1160, 60, 400, 16, '#a86b30', C.ink, 14); box(40, 1310, 640, 200, 40, '#fff', C.ink, 15); hero({t, x: 210, y: 1240, s: .78, bulge: 1, look: .8, tilt: -.1 + .04 * sin(t * 24), rot: -.04, left: [-140, -60, .3], right: [160, -60, -.3]}); box(40, 1390, 660, 130, 40, C.violet, C.ink, 15); for (let i = 0; i < 6; i++) oval(110 + i * 104, 1450, 15, 15, C.yellow); vignette(.4);
        }],
        [uncle, () => {
          const on = t > ler, tl = on ? .12 * sin(t * 16) : .05 * sin(t * 7); stage(t, 'orange', {floor: 1490}); couch(720, 1500, 1.12, 0, {col: '#0a7f8c', hi: '#12a0ad'}); hero({t, x: 720, y: 1130 - (on ? 16 * abs(sin(t * 16)) : 0), s: .98, tilt: tl, blink: on ? 1 : 0, look: -.6, feet: [[-52, 270, 0], [52, 270, 0]], left: on ? [-90, 130, .3] : [-160, 100, -.2], right: on ? [210, -120 + 20 * sin(t * 16), .7] : [160, 100, .2], front: () => onkel(tl)}); if (on) for (let i = 0; i < 6; i++) { const q = (t * 1.1 + i / 6) % 1; shout('HA', 480 + 96 * i, 860 - 40 * sin(i * PI / 5) - 90 * q, 54 + 40 * q, {fill: C.yellow, rot: .5 * (hash(i + 4) - .5), alpha: min(1, (1 - q) * 5)}); } buddy(t, 1e9, {mad: 1, look: .8, left: [-170, 20, -.4], right: [190, 20, .4]}); vignette(.35);
        }],
        [deal, () => {
          const on = t > pris; stage(t, on ? 'green' : 'violet', {floor: 1490}); unge(t, 870, 1060, .56, 13); trommer(870, 1420, .56, t, 13); if (!on) noter(t, 850, 960, 5); const tl = .05 * sin(t * 5), k = rise(t, deal + .15); hero({t, x: 330, y: 1130, s: 1.12, tilt: tl, blink: k > .5 ? 1 : 0, feet: stand(), ...(on ? cheer(t, 210, 212) : {left: [-150, 110, -.2], right: [150, 110, .2]}), front: () => layer(0, -420 * (1 - k), () => klokker(tl))}); if (on) badge(820, 790, 200 * rise(t, pris), .06 * sin(t * 5), C.yellow, () => { flat('499', 0, -14, 158); flat('kroner', 0, 84, 54); }); vignette(.35);
        }],
        [tool, () => { const on = t > finn, tl = sway(t); stage(t, 'blue', {floor: 1490}); sitePhone(t, 740, 1060, .98, ['Butikker', 'Tilbud'], on ? 1 : 0, () => { for (const [i, [n, p]] of (on ? [['Hodetelefoner', '499 kr'], ['Kaffetrakter', '499 kr'], ['Hårklipper', '339 kr']] : [['Butikk', 'NetOnNet'], ['Butikk', 'Elkjøp'], ['Butikk', 'Proshop']]).entries()) { const y = -140 + i * 182; box(-226, y - 74, 452, 156, 24, '#fff', C.ink, 8); flat(n, -204, y - 28, 42, '#4b5670', {align: 'left', width: 400}); flat(p, -204, y + 34, 66, C.ink, {align: 'left'}); if (on) pill('Tilbud', 146, y + 34, 32, {bg: C.mint, s: rise(t, finn + i * .1)}); } }); buddy(t, 1e9, {look: .8, left: [-150, 70, -.2], right: [214, on ? -120 : 0, .5], front: () => klokker(tl)}); vignette(.35); }],
        [fin, () => {
          // Revenge comes with a mouthpiece.
          const on = t > tromp, inn = 500 * (1 - rise(t, fin)), tl = on ? .1 * sin(t * 26) : .05 * sin(t * 7); stage(t, on ? 'red' : 'violet', {floor: 1490}); hero({t, x: 735, y: 1180 + inn, s: .96, bulge: on ? 1 : 0, look: -.7, tilt: tl, feet: stand(), ...(on ? {left: [-170, -100, .3], right: [180, -100, -.3]} : {left: [-160, 100, -.2], right: [160, 100, .2]}), front: () => onkel(tl)});
          const tr2 = .08 * sin(t * 9); hero({t, x: 225, y: 1200 + inn, s: .88, tilt: tr2, blink: on ? 1 : 0, look: .8, feet: stand(), left: [-150, 100, -.2], right: [130, -10, .3], front: () => { klokker(tr2); layer(96, -40, () => { path('M0 -10 H190 L300 -90 V90 L190 10 H0Z', C.yellow, C.ink, 13); oval(300, 0, 26, 92, '#e08a00', C.ink, 12); box(60, 10, 100, 54, 24, null, C.ink, 13); for (const m of [80, 110, 140]) line(`M${m} -14 V-44`, C.ink, 13); oval(-6, 0, 12, 20, '#e08a00', C.ink, 8); }, -.12 + .05 * sin(t * 12)); }}); if (on) for (let i = 0; i < 4; i++) { const q = (t * 2 + i / 4) % 1; ctx.globalAlpha = 1 - q; path(`M${610 + 180 * q} ${1010 - 90 * q} q70 ${110 + 60 * q} 0 ${220 + 160 * q}`, null, '#fff', 18); ctx.globalAlpha = 1; } if (on) shout('TUUUT!', 700, 780, 130 + 14 * sin(t * 24), {fill: C.yellow, rot: -.08}); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'ET TROMMESETT!', 540, 340, 118, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Takk, onkel', 540, 466, 100); }],
        [kl, () => { slam(t, kl, 'KLOKKA ER', 540, 370, 150, {fill: C.yellow}); slam(t, seks, '06.00 på en lørdag', 540, 500, 82); }],
        [uncle, () => { slam(t, uncle, 'HAN HAR IKKE', 540, 370, 128, {fill: C.yellow}); slam(t, ler, 'barn selv', 540, 494, 100); }],
        [deal, () => { slam(t, deal, 'HODETELEFONER', 540, 370, 108, {fill: C.yellow}); slam(t, pris, '499 kr hos NetOnNet', 540, 490, 78); note('Marshall Major IV, sett 25. des. Frakt: ukjent'); }],
        [tool, () => { slam(t, tool, 'FLERE TILBUD', 540, 370, 134, {fill: C.yellow}); slam(t, finn, 'på Cashback Norge', 540, 496, 84); note('Eksempler fra 25. desember. Prisene endrer seg'); }],
        [fin, () => outro(t, fin, bio, 'VENT, ONKEL!', t < tromp ? 'Vi husker dette' : 'Da blir det trompet', {size: 126, small: 80})],
      ]);
    },
  };
}});
