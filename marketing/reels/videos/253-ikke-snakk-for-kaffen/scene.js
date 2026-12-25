// 253 · Nobody talks before the first cup. The price is dated and sourced in script.json.
// A filter coffee maker standing on y. niva: coffee in the pot.
function trakter(x, y, s, rot, t, {niva = .6, look = 0, shut = 0, damp = 1} = {}) {
  layer(x, y, () => {
    if (damp) for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; ctx.globalAlpha = 1 - q; path(`M${-60 + i * 60} ${-600 - 130 * q} q34 -30 0 -62 q-34 -30 0 -62`, null, '#fff', 18); ctx.globalAlpha = 1; }
    box(-220, -590, 440, 210, 34, '#c9d2e6', C.ink, 17); box(96, -400, 124, 330, 0, '#c9d2e6', C.ink, 16); box(-240, -80, 480, 80, 22, '#39435f', C.ink, 16); box(-196, -566, 392, 40, 16, '#eef2fb'); eyes(-20, -462, 66, 40, look, {shut}); oval(162, -200, 24, 24, C.red, C.ink, 9);
    path('M-190 -330 H70 Q110 -200 60 -92 H-180 Q-230 -200 -190 -330Z', '#e6f6ffb0'); const h = -92 - 200 * niva; path(`M-206 ${h} H84 Q100 -170 60 -92 H-180 Q-218 -170 -206 ${h}Z`, '#4a2410'); path('M-190 -330 H70 Q110 -200 60 -92 H-180 Q-230 -200 -190 -330Z', null, C.ink, 14); box(-204, -360, 290, 38, 12, '#1b2140', C.ink, 11); path('M-206 -290 Q-290 -280 -280 -200 Q-272 -140 -208 -140', null, C.ink, 26); line('M-160 -290 Q-176 -210 -152 -140', '#ffffffc0', 11); if (niva < 1) { line(`M-60 -380 V${h}`, '#4a2410', 12); }
  }, rot, s);
}
const kopp = (x, y, s, rot, t) => layer(x, y, () => { for (const m of [-26, 26]) path(`M${m} -110 q22 -26 0 -52 q-22 -26 0 -52`, null, '#ffffffb0', 12); path('M64 -70 Q140 -70 130 -10 Q120 40 60 30', null, C.ink, 26); path('M-80 -90 H80 L64 60 Q60 76 40 76 H-40 Q-60 76 -64 60Z', C.yellow, C.ink, 14); oval(0, -90, 80, 17, '#4a2410', C.ink, 11); heart(0, -2, .26); }, rot, s);
// Hair that has not been told about today. The horns grow with k.
const trynet = (tilt, k = 0) => onHead(() => { for (const [a, b, c] of [[-150, -110, -210], [-90, -160, -300], [-20, -180, -330], [60, -180, -330], [130, -150, -290], [190, -90, -210]]) path(`M${a - 40} ${b + 30} L${a + (a - 20) * .35} ${c} L${a + 40} ${b + 20}Z`, '#5b2a10', C.ink, 11); if (k) for (const m of [-1, 1]) path(`M${20 + m * 120} -150 Q${20 + m * 250} -190 ${20 + m * 220} ${-190 - 170 * k} Q${20 + m * 150} -260 ${20 + m * 60} -176Z`, C.red, C.ink, 13); }, tilt);
const kjok = t => { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#2a2350', '#6a4a8a')); box(600, 620, 420, 430, 20, '#0c1440', C.ink, 17); oval(880, 760, 54, 54, '#fff6c8'); line('M810 620 V1050 M600 836 H1020', C.ink, 15); box(-200, 1490, 1480, 700, 0, '#1b1638', C.ink, 13); };
turbo({score: 'turbo-0', build({at, duration}) {
  const jeg = at('hook', 4), kaffe = at('hook', 8), mon = at('mon'), grr = at('mon', 7), deal = at('deal'), pris = at('deal', 3), low = at('low'), lav = at('low', 3), tool = at('tool'), til = at('tool', 4), fin = at('end'), nyd = at('end', 4), bio = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, mon], [fin, duration]],
    hits: [{t: .02, power: 64, flash: .8}, {t: jeg, power: 40}, {t: kaffe, power: 50, flash: .3}, ...cuts(mon, deal, low, tool), {t: grr, power: 80, flash: .6}, {t: pris, power: 60, flash: .6}, {t: lav, power: 44, flash: .3}, {t: til, power: 36}, {t: fin, power: 24, flash: .6}],
    sfx: [[0, 'growl', 1.3], [0, 'punch', 1.1], [jeg, 'growl', .9], [kaffe, 'buzz', .9], ...swings(mon, deal, low, tool), [grr, 'growl', 1.4], [grr, 'thunder', 1], [pris, 'kaching', 1.2], [pris, 'punch', .9], [lav, 'ding', 1.1], [til, 'click', 1.1], [fin, 'chirp', 1.1], [fin + .15, 'slurp', 1.1], [nyd, 'chirp', 1], [bio, 'ding', .9]],
    camera: t => t < mon ? {zoom: 1.04 + .2 * exp(-6 * t) + .14 * exp(-6 * abs(t - kaffe)), rot: .012 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { kjok(t); const a = .05 * sin(t * 20); hero({t, x: 540, y: 1150, s: 1.34, mad: 1, look: .3 * sin(t * 5), tilt: a, feet: stand(), left: [-150, 120, -.2], right: [150, 60, .1], front: () => { trynet(a); layer(150, 30, () => { path('M64 -70 Q140 -70 130 -10 Q120 40 60 30', null, C.ink, 26); path('M-80 -90 H80 L64 60 Q60 76 40 76 H-40 Q-60 76 -64 60Z', '#fff', C.ink, 14); oval(0, -90, 80, 17, '#8c9bbd', C.ink, 11); flat('TOM', -14, -52, 44); }, .5 + .1 * sin(t * 12), .9); }}); vignette(.5); }],
        [mon, () => {
          const on = t > grr, k = on ? rise(t, grr) : 0, a = .06 * sin(t * (on ? 26 : 10)); kjok(t); if (on) { rays(t, '#8c0c28', '#c50f2f', {x: 540, y: 1000, speed: .8}); box(-200, 1490, 1480, 700, 0, '#3a0614', C.ink, 13); } hero({t, x: 540, y: on ? 1180 : 1140, s: on ? 1.1 + .2 * k : 1.14, mad: 1, tilt: a, feet: stand(), left: on ? [-230, -150 + 24 * sin(t * 18), -.9] : [-150, 120, -.2], right: on ? [230, -150 - 24 * sin(t * 18), .9] : [150, 120, .2], front: () => { trynet(a, k); if (on) onHead(() => { for (const m of [-14, 52]) path(`M${m} 112 h34 l-17 46Z`, '#fff', C.ink, 7); }, a); }}); if (on) for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; layer(540 + (i % 2 ? 1 : -1) * (250 + 200 * q), 900 - 180 * q, () => { for (const [x, y] of [[-20, 0], [16, -8], [0, 14]]) oval(x, y, 26, 23, '#fff', C.ink, 7); }, 0, 1 - q * .6); } vignette(.45);
        }],
        [deal, () => { const on = t > pris, inn = 500 * (1 - rise(t, deal)); stage(t, on ? 'green' : 'orange', {floor: 1490}); trakter(740, 1490 + inn, .92, .01 * sin(t * 9), t, {niva: clamp((t - deal) / 1.6), look: -.6}); if (on) badge(850, 800, 190 * rise(t, pris), .06 * sin(t * 5), C.yellow, () => { flat('499', 0, -14, 150); flat('kroner', 0, 80, 52); }); buddy(t, pris, {wink: pris + .6}); vignette(.35); }],
        [low, () => { const on = t > lav, k = clamp((t - low) / .8); stage(t, 'blue', {floor: 1490}); card(735, 1070, 620, 640, () => { flat('Pris hos Elkjøp', 0, -254, 56, '#4b5670', {width: 540}); for (const [i, [n, v]] of [['før', 799], ['25. des.', 499]].entries()) { const h = 380 * v / 799 * (i ? (on ? rise(t, lav) : 0) : min(1, k * 1.6)), bx = -130 + i * 260; if (h > 4) box(bx - 90, 220 - h, 180, h, 14, i ? C.green : '#c9d2e6', C.ink, 13); if (h > 120) flat(v + ' kr', bx, 220 - h + 52, 50, i ? '#fff' : C.ink, {width: 160}); flat(n, bx, 262, 44, C.ink); } line('M-260 226 H260', C.ink, 13); }, {rot: .01 * sin(t * 5), s: rise(t, low)}); buddy(t, lav, {wink: lav + .5}); vignette(.35); }],
        [tool, () => { const on = t > til; stage(t, 'violet', {floor: 1490}); sitePhone(t, 740, 1060, .98, ['Butikker', 'Tilbud'], on ? 1 : 0, () => { for (const [i, [n, p]] of (on ? [['Kaffetrakter', '499 kr'], ['Hodetelefoner', '499 kr'], ['Hårklipper', '339 kr']] : [['Butikk', 'Elkjøp'], ['Butikk', 'NetOnNet'], ['Butikk', 'Proshop']]).entries()) { const y = -140 + i * 182; box(-226, y - 74, 452, 156, 24, '#fff', C.ink, 8); flat(n, -204, y - 28, 42, '#4b5670', {align: 'left', width: 400}); flat(p, -204, y + 34, 66, C.ink, {align: 'left'}); if (on) pill('Tilbud', 146, y + 34, 32, {bg: C.mint, s: rise(t, til + i * .1)}); } }); buddy(t, 1e9, {look: .8, left: [-150, 70, -.2], right: [214, on ? -120 : 0, .5]}); vignette(.35); }],
        [fin, () => {
          const inn = 500 * (1 - rise(t, fin)), a = .08 * sin(t * 6); box(-200, -200, 1480, 2320, 0, down(0, 1400, '#2ba4f5', '#ffe9b0')); layer(850, 820, () => { for (let i = 0; i < 12; i++) layer(0, 0, () => path('M-18 -140 L0 -206 L18 -140Z', C.yellow, C.ink, 9), i * tau / 12 + t * .6); oval(0, 0, 122, 122, C.yellow, C.ink, 15); eyes(0, -14, 42, 27, 0, {shut: 1}); path('M-40 30 Q0 76 40 30', null, C.ink, 11); }); path('M-200 1330 Q250 1230 640 1310 T1280 1290 V2200 H-200Z', '#5fd068', C.ink, 13); for (let i = 0; i < 8; i++) { const x = 60 + i * 140, y = 1590 + 60 * (i % 2); line(`M${x} ${y} v-70`, '#0a7a48', 12); for (let q = 0; q < 5; q++) oval(x + 20 * cos(q * tau / 5 + t), y - 80 + 20 * sin(q * tau / 5 + t), 15, 15, i % 2 ? '#fff' : '#ff9ccd', C.ink, 6); oval(x, y - 80, 11, 11, C.yellow, C.ink, 5); }
          for (let i = 0; i < 3; i++) layer(200 + 260 * i + 40 * sin(t * 2 + i), 700 + 30 * sin(t * 4 + i), () => path(`M-44 ${-20 * sin(t * 14 + i)} Q-20 -26 0 0 Q20 -26 44 ${-20 * sin(t * 14 + i)}`, null, C.ink, 11));
          hero({t, x: 400, y: 1160 + inn - 20 * abs(sin(t * 6)), s: 1.1, tilt: a, blink: 1, feet: stand(), left: [-216, -170 + 26 * sin(t * 9), -1], right: [190, 0, .2], front: () => kopp(214, -40, .86, .06 * sin(t * 6), t)}); vignette(.2);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'IKKE SNAKK!', 540, 340, 150, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Jeg har ikke fått kaffe', 540, 472, 80); }],
        [mon, () => { slam(t, mon, 'FØR KOPP NR. 1', 540, 360, 118, {fill: C.yellow}); slam(t, grr, 'MONSTER!', 540, 488, 124, {fill: C.red, edge: '#fff'}); }],
        [deal, () => { slam(t, deal, 'KAFFETRAKTER', 540, 370, 122, {fill: C.yellow}); slam(t, pris, '499 kr hos Elkjøp', 540, 494, 88); note('Russell Hobbs, sett 25. desember. Frakt: ukjent'); }],
        [low, () => { slam(t, low, 'LAVESTE PRIS', 540, 370, 128, {fill: C.yellow}); slam(t, lav, 'vi har sett', 540, 494, 96); note('Siden vi begynte å måle 2. oktober 2025'); }],
        [tool, () => { slam(t, tool, 'FLERE TILBUD', 540, 370, 134, {fill: C.yellow}); slam(t, til, 'under fanen Tilbud', 540, 496, 84); note('Eksempler fra 25. desember. Prisene endrer seg'); }],
        [fin, () => outro(t, fin, bio, 'GOD MORGEN!', 'For en nydelig dag', {size: 126, small: 84})],
      ]);
    },
  };
}});
