// 188 · Blow-dried. The rate is Sparebørsen's ordinary one (script.json).
function pels(x, y, r, t, {n = 40, col = '#c98549', hi = '#f0b878', sx = 1} = {}) {
  layer(x, y, () => {
    for (const [k, c] of [[1, col], [.86, hi]]) { let d = ''; for (let i = 0; i <= n * 2; i++) { const a = i * PI / n, q = r * k * (i % 2 ? .82 : 1 + .09 * hash(i % (n * 2)) + .025 * sin(t * 13 + i)); d += (i ? 'L' : 'M') + q * cos(a) + ' ' + q * sin(a); } path(d + 'Z', c, k === 1 ? C.ink : '#a9672f', k === 1 ? 14 : 5); }
  }, .03 * sin(t * 4), sx, 1);
}
function foner(x, y, s, rot, t, {on = 0, face = 0} = {}) {
  layer(x, y, () => {
    if (on) for (let i = 0; i < 5; i++) { const v = (t * 3 + i / 5) % 1; line(`M${-190 - 220 * v} ${-70 + i * 34} q-40 ${20 * sin(t * 20 + i)} -80 0`, '#ffffff', 13 * (1 - v)); }
    path('M-20 60 H70 L58 300 Q56 330 24 330 Q-8 330 -10 300Z', '#39435f', C.ink, 14); box(-160, -110, 330, 190, 90, '#8a4df0', C.ink, 16); box(-190, -76, 66, 122, 16, '#c9d2e6', C.ink, 13); oval(110, -14, 48, 62, '#ff8fc0', C.ink, 12); box(6, 130, 40, 60, 14, C.yellow, C.ink, 8); line('M-90 -80 H40', '#ffffff80', 14);
    if (face) { eyes(-30, -30, 38, 26, -.4); path('M-52 22 Q-30 46 -8 22', null, C.ink, 9); }
  }, rot, s);
}
const kappen = tilt => onHead(() => { path('M-150 -118 L16 -196 L190 -112 L30 -44Z', C.ink, '#39435f', 9); path('M-86 -92 V-34 Q30 26 126 -28 V-88 L30 -44Z', '#1b2140', C.ink, 9); line('M190 -112 L206 -10', C.yellow, 11); oval(206, 2, 15, 22, C.yellow, C.ink, 7); }, tilt);
// Everything except face, hands and feet is hair.
const dott = (t, r, p) => { const s = p.s ?? 1; layer(p.x, p.y, () => { for (const [i, side] of [[1, 1], [0, -1]]) foot(side, ...(p.feet ?? stand())[i]); }, p.rot ?? 0, s); pels(p.x, p.y - 30 * s, r * s, t, {sx: p.sx ?? 1}); layer(p.x, p.y, () => { heroHead({t, ...p}); p.top?.(); for (const h of [p.left ?? [-r - 10, 40, -.4], p.right ?? [r + 10, 40, .4]]) paw(...h); }, p.rot ?? 0, s); };
turbo({score: 'turbo-2', build({at, duration}) {
  const fluff = at('hook', 3), why = at('why'), stuck = at('why', 4), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 5), stud = at('stud'), off = at('stud', 7), fin = at('end'), comb = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .5}, {t: .12, power: 60, flash: .5}, {t: fluff, power: 60, flash: .4}, ...cuts(why, cash, sum, stud), {t: stuck, power: 60, flash: .3}, {t: stuck + .4, power: 40}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: off, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: comb, power: 40}],
    sfx: [[0, 'hose', 1.2], [.1, 'pop', 1.3], [.1, 'boing', 1], [fluff, 'boing', 1.1], [fluff, 'pop', 1.2], ...swings(why, cash, sum, stud), [stuck, 'punch', 1.1], [stuck + .4, 'boing', 1.1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [cash + .1, 'hose', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [off, 'ding', 1.1], [off, 'punch', .8], [fin, 'boing', .9], [comb, 'scratch', 1.2], [comb + .45, 'scratch', 1], [bio, 'ding', .9]],
    camera: t => t < cash ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - fluff)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Two seconds too long on the highest setting.
          stage(t, 'teal', {floor: 1490}); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) box(20 + i * 180, 560 + j * 160, 164, 144, 10, '#ffffff22'); const r = mix(210, 350, rise(t, .12, 16, 6)) + 90 * rise(t, fluff, 16, 6);
          foner(940, 800, .98, .5 + .05 * sin(t * 30), t, {on: 1, face: 0}); dott(t, r, {x: 480, y: 1130, s: 1, bulge: 1, look: .3, tilt: .06 * sin(t * 22), left: [-r + 10, 90 + 20 * sin(t * 18), -.4], right: [r - 40, -130, .5]}); if (t > .1) spray(t - .1, 480, 1050, 24, {speed: 1300, up: 500, gravity: 900, life: 1.6, draw: i => line('M-18 0 q18 -14 36 0', i % 2 ? '#f0b878' : '#c98549', 11)}); vignette(.35);
        }],
        [why, () => {
          // A door made for ordinary hair.
          const u = t - stuck, hit = u > 0; stage(t, 'orange', {floor: 1490}); box(0, 540, 1080, 960, 0, '#ffd9a0'); box(250, 620, 580, 880, 0, '#5a2c14', C.ink, 16); const push = 26 * sin(t * 20) * (hit ? 1 : .3); dott(t, 420, {x: 540 + push * .4, y: 1130, s: .98 * (hit ? 1 + wobble(t, stuck, .06) : .84), sx: .8, bulge: 1, tilt: .07 * sin(t * 20), left: [-280, 120, .8], right: [280, 120, -.8]});
          for (const m of [-1, 1]) { box(540 + m * 335 - 48, 560, 96, 940, 10, '#fff', C.ink, 15); if (hit) paw(540 + m * 330, 1130 + 12 * sin(t * 18) * m, m * -.5, 1.05); } box(200, 540, 680, 90, 10, '#fff', C.ink, 15); flat('BAD', 540, 588, 60, C.ink); if (hit) for (const m of [-1, 1]) { line(`M${540 + m * 390} 800 l${m * 46} -40 l${m * 4} -50 l${m * 50} -40`, C.ink, 11); bang(u, 540 + m * 320, 950, 180, C.yellow, .25); } vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)); foner(840, 1190 + inn, 1.02, .12 * sin(t * 6), t, {on: !won, face: 1});
          if (won) { badge(735, 850, 256 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('3,2 %', 0, -30, 158, C.ink, {width: 420}); flat('tilbake', 0, 88, 72, C.ink); }); for (let i = 0; i < 9; i++) { const v = ((t - pct) * 1.3 + i / 9) % 1; layer(640 - 640 * v, 1150 - 160 * sin(v * 3 + i), () => coin(t * 8 + i, 40), 0, 1, 1, clamp(5 * (1 - v))); } coins(t - pct, 735, 1200, 30, {up: 1300}); }
          dott(t, 262, {x: 235, y: 1190 + inn, s: .8, turn: .3, look: .8, tilt: .08 * sin(t * 10), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), left: won ? [-240, -190 + 20 * sin(t * 12), -.8] : undefined, right: won ? [240, -190 - 20 * sin(t * 12), .8] : undefined}); vignette(.35);
        }],
        [sum, () => { stage(t, 'blue', {floor: 1490}); row(t, sum, 735, 850, 'Føneren', '5 000 kr', {w: 570, size: 118}); row(t, got, 735, 1130, 'Du får tilbake', '160 kr', {on: true, w: 570, size: 138}); const w = t > got; dott(t, 262, {x: 222, y: 1190, s: .8, turn: .2, look: .8, tilt: .09 * sin(t * 12), bulge: w && t < got + .5 ? 1 : 0, left: w ? [-240, -190 + 20 * sin(t * 12), -.8] : undefined, right: w ? [236, -190 - 20 * sin(t * 12), .8] : undefined}); coins(t - got, 735, 1100, 34); vignette(.35); }],
        [stud, () => {
          const won = t > off, inn = 500 * (1 - rise(t, stud)); stage(t, won ? 'orange' : 'teal', {floor: 1490}); for (const [i, c] of [C.blue, C.red, C.yellow].entries()) box(560 + 14 * (i % 2), 1428 - i * 58 + inn, 400, 58, 10, c, C.ink, 12); foner(790, 1170 + inn, .62, .1 * sin(t * 5), t, {face: 1}); if (won) badge(760, 820, 218 * rise(t, off), .06 * sin(t * 4), C.mint, () => { flat('opptil', 0, -88, 54, C.ink); flat('15 %', 0, 14, 136, C.ink, {width: 360}); flat('rabatt', 0, 112, 54, C.ink); });
          const til = .07 * sin(t * 8); dott(t, 262, {x: 235, y: 1190 + inn, s: .8, turn: .3, look: .8, tilt: til, wink: pulse(t, off + .5, .18), left: won ? [-240, -190 + 20 * sin(t * 12), -.8] : undefined, right: won ? [240, -190 - 20 * sin(t * 12), .8] : undefined, top: () => layer(0, -60, () => kappen(til))}); vignette(.35);
        }],
        [fin, () => {
          // Only a garden rake is big enough.
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), pull = .5 + .5 * sin((t - comb) * 11), r = 350 + 10 * sin(t * 6); dott(t, r, {x: 440, y: 1150 + inn, s: .94, tilt: t > comb ? .12 + .08 * sin(t * 11) : .06 * sin(t * 6), look: .5, bulge: t > comb && t < comb + .5 ? 1 : 0, wink: pulse(t, bio + .2, .2), left: [-r + 20, 60, -.4], right: [r - 40, -60 + 60 * (t > comb ? pull : 0), .5]});
          layer(800, 860 + inn + 170 * (t > comb ? pull : 0), () => { line('M0 0 L190 560', C.ink, 44); line('M0 0 L190 560', '#a86b30', 24); layer(-10, -20, () => { box(-190, -26, 300, 50, 16, C.red, C.ink, 13); for (let i = 0; i < 6; i++) { line(`M${-170 + i * 52} 20 v90 q-6 24 -30 24`, C.ink, 26); line(`M${-170 + i * 52} 20 v90 q-6 24 -30 24`, '#c9d2e6', 11); } }, .14); }); if (t > comb) for (const k of [0, .55]) spray(t - comb - k, 640, 1000, 14, {speed: 900, up: 500, gravity: 1000, seed: 9 + k * 20, draw: () => line('M-18 0 q18 -14 36 0', '#f0b878', 11)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Dyson via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'OI, OI, OI!', 540, 356, 176, {fill: C.yellow, rot: -.03}); slam(t, .1, 'Skulle bare føne håret', 540, 498, 84); }],
        [why, () => slam(t, why, t < stuck ? 'NÅ KOMMER JEG' : 'IKKE UT!', 540, 390, t < stuck ? 124 : 190, {fill: C.yellow})],
        [cash, () => { slam(t, cash, 'DYSON', 540, 370, 180, {fill: C.yellow}); slam(t, pct, '3,2 % tilbake', 540, 506, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '160 kr til deg', 540, 510, 90); note('Regneeksempel med 3,2 %'); }],
        [stud, () => { slam(t, stud, 'STUDENT?', 540, 380, 156, {fill: C.yellow}); slam(t, off, 'med Studentkortet', 540, 508, 84); note('Utvalgte produkter, ikke nedsatte varer'); }],
        [fin, () => outro(t, fin, bio, 'HAR NOEN EN BØRSTE?', 'En stor en', {size: 100, small: 88})],
      ]);
    },
  };
}});
