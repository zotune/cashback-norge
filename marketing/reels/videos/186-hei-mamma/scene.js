// 186 · The wrong mother. The rate is Sparebørsen's ordinary one (script.json).
function kaktus(x, y, s, rot, t, {face = 0, wave = 0} = {}) {
  layer(x, y, () => {
    const g = '#1ea862', arm = (m, h, lift) => { line(`M${m * 60} ${h} H${m * 150} V${h - lift}`, C.ink, 96); line(`M${m * 60} ${h} H${m * 150} V${h - lift}`, g, 70); };
    arm(-1, 40, 110 + 26 * sin(t * 9) * wave); arm(1, -30, 130 + 26 * sin(t * 9 + 2) * wave); box(-96, -330, 192, 560, 96, g, C.ink, 14); for (const m of [-44, 0, 44]) line(`M${m} -270 V170`, '#0f7d47', 9);
    for (let i = 0; i < 34; i++) { const a = -80 + 160 * hash(i), b = -300 + 500 * hash(i + 60); line(`M${a} ${b} l${a < 0 ? -26 : 26} -14`, '#eafff4', 6); }
    for (const [a, b] of [[-150, -110], [150, -200]]) for (let i = 0; i < 5; i++) line(`M${a + 26 * cos(i * 1.25)} ${b + 30 * sin(i * 1.25)} l${22 * cos(i * 1.25)} ${22 * sin(i * 1.25)}`, '#eafff4', 6);
    path('M-150 190 H150 L118 380 H-118Z', '#d9662b', C.ink, 14); box(-170, 160, 340, 66, 14, '#f08340', C.ink, 13);
    for (let i = 0; i < 5; i++) oval(34 * cos(i * 1.257 + .4), -344 + 28 * sin(i * 1.257 + .4), 24, 24, '#ff5f98', C.ink, 7); oval(0, -344, 17, 17, C.yellow, C.ink, 6);
    if (face) { eyes(0, -170, 48, 32, .4 * sin(t * 3)); path('M-34 -96 Q0 -58 34 -96Z', C.wine, C.ink, 9); }
  }, rot, s);
}
// Curlers and an apron: the real mother.
const ruller = tilt => onHead(() => { for (const [x, y, c] of [[-92, -168, '#ff6fa8'], [8, -200, '#ffd83b'], [108, -168, '#ff6fa8']]) { box(x - 60, y - 40, 120, 80, 34, c, C.ink, 11); for (const m of [-26, 0, 26]) line(`M${x + m} ${y - 34} V${y + 34}`, '#ffffff90', 8); } for (const [x, y] of [[-57, 26], [100, 24]]) for (const q of [-.6, 0, .6]) line(`M${x + 56 * sin(q)} ${y - 58 * cos(q)} l${26 * sin(q)} ${-26 * cos(q)}`, C.ink, 9); }, tilt);
const forkle = () => { path('M-86 20 H86 L128 214 Q0 246 -128 214Z', '#fff', C.ink, 11); for (let i = 0; i < 12; i++) oval(-84 + (i % 4) * 56, 66 + Math.floor(i / 4) * 54, 11, 11, C.blue); };
const brille = (tilt, col = C.ink, turn = 0) => onHead(() => { for (const [x, y, r] of [[-57, 26, 72], [100, 20, 68]]) { oval(x, y, r, r * .95, '#dff4ff40', col, 20); line(`M${x - 38} ${y - 16} l24 -26`, '#ffffffd0', 10); } line('M14 20 H34', col, 20); }, tilt, turn);
const pigger = (t, tilt) => onHead(() => { for (let i = 0; i < 15; i++) { const a = -2.9 + i * .42, x = 20 + 150 * cos(a), y = 16 + 118 * sin(a); line(`M${x} ${y} l${58 * cos(a) + 5 * sin(t * 30 + i)} ${58 * sin(a)}`, C.ink, 13); line(`M${x} ${y} l${54 * cos(a) + 5 * sin(t * 30 + i)} ${54 * sin(a)}`, '#eafff4', 7); } }, tilt);
turbo({score: 'turbo-1', build({at, duration}) {
  const prick = at('hook', 5), oops = at('oops'), kak = at('oops', 4), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), naf = at('naf'), off = at('naf', 8), fin = at('end'), mum = at('end', 1), bio = at('end', 5);
  return {
    captionY: 1560, captionHide: [[0, oops], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: prick, power: 54, flash: .3}, ...cuts(cash, sum, naf), {t: oops, power: 60, flash: .7}, {t: kak, power: 40}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: off, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: mum, power: 40}],
    sfx: [[0, 'whoosh', 1], [.05, 'boing', 1], [.5, 'chirp', .6], [prick, 'boing', 1.2], [prick, 'scratch', .8], [oops - .04, 'horn', .9], [oops, 'punch', 1], [kak, 'shatter', .5], [kak, 'boing', 1], ...swings(cash, sum, naf), [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [off, 'ding', 1.1], [off, 'punch', .8], [fin, 'boing', .9], [mum, 'punch', .7], [bio, 'ding', .9]],
    camera: t => t < cash ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-6 * abs(t - oops)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // A long hug for a very quiet mother.
          stage(t, 'pink', {floor: 1490}); box(60, 560, 330, 380, 14, '#8fdcff', C.ink, 16); line('M225 560 V940 M60 750 H390', C.ink, 13);
          hero({t, x: 905, y: 1150, s: .8, flip: -1, mad: 1, tilt: .03 * sin(t * 5), feet: stand(), left: [-90, 120, .4], right: [90, 130, -.4], front: () => { forkle(); ruller(.03 * sin(t * 5)); }});
          const sq = .04 * sin(t * 10); for (let i = 0; i < 6; i++) { const v = (t * .7 + i / 6) % 1; layer(200 + 460 * hash(i + 2), 980 - 420 * v, () => heart(0, 0, .3, .2 * sin(t * 4 + i)), 0, 1, 1, clamp(4 * (1 - v))); }
          kaktus(560, 1110, 1 + sq * .4, .04 * sin(t * 5), t); hero({t, x: 330, y: 1140, s: 1.06, rot: .06, turn: .6, look: .6, tilt: .2 + .04 * sin(t * 5), blink: t < prick ? 1 : 0, bulge: t > prick ? 1 : 0, feet: stand(), left: [160, 120, -.3], right: [250, -20, .3]}); if (t > prick) for (let i = 0; i < 7; i++) line(`M${500 + 30 * cos(i)} ${1010 + i * 40} l${50 + 10 * sin(t * 40 + i)} ${-20 + i * 6}`, C.yellow, 12); vignette(.3);
        }],
        [oops, () => {
          // Close up, with needles.
          const u = t - oops; stage(t, 'red', {floor: 1490}); speedLines(t, .7 * exp(-2 * u) + .15, {x: 400, y: 950, hole: 420}); kaktus(890, 1110, .92, .05 * sin(t * 7), t, {face: t > kak});
          const til = .05 * sin(t * 22); hero({t, x: 380, y: 1200, s: 1.36, bulge: 1, look: .3, tilt: til, feet: stand(), left: [-206, -60 + 20 * sin(t * 20), -.7], right: [206, -60 - 20 * sin(t * 20), .7], front: () => { pigger(t, til); for (const m of [-1, 1]) for (let i = 0; i < 4; i++) line(`M${m * (180 + i * 18)} ${-66 - i * 8} l${m * (10 + i * 12)} -58`, '#eafff4', 8); }}); vignette(.4);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), wh = clamp((t - cash) / (pct - cash));
          box(470, 640 + inn, 500, 660, 26, '#6d3a1a', C.ink, 16); for (let j = 0; j < 3; j++) { box(496, 836 + j * 210 + inn, 448, 22, 6, '#a86b30', C.ink, 8); for (let i = 0; i < 2; i++) layer(606 + i * 224, 780 + j * 210 + inn, () => { const c = [C.red, C.blue, C.yellow, C.mint, C.violet, C.orange][j * 2 + i]; for (const m of [-1, 1]) oval(m * 46, 0, 40, 36, '#dff4ff', c, 15); line('M-8 -6 H8', c, 15); }, .05 * sin(t * 4 + i + j)); }
          if (won) { badge(700, 960, 268 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('6,4 %', 0, -30, 166, C.ink, {width: 440}); flat('tilbake', 0, 92, 74, C.ink); }); coins(t - pct, 700, 1250, 40, {up: 1300}); }
          const til = .07 * sin(t * 8); buddy(t, pct, {inn, tilt: til, bulge: won && t < pct + .5 ? 1 : 0, front: () => brille(til, [C.red, C.blue, C.ink][min(2, Math.floor(wh * 3))], .3)}); vignette(.35);
        }],
        [sum, () => { stage(t, 'blue', {floor: 1490}); row(t, sum, 715, 850, 'Nye briller', '2 000 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Du får tilbake', '128 kr', {on: true, w: 610, size: 146}); const til = .09 * sin(t * 10); buddy(t, got, {tilt: til, bulge: 0, wink: got + .5, front: () => brille(til, C.ink, .3)}); coins(t - got, 715, 1100, 34); vignette(.35); }],
        [naf, () => {
          const won = t > off, inn = 500 * (1 - rise(t, naf)); stage(t, won ? 'orange' : 'teal', {floor: 1490});
          card(735, 860 + inn, 560, 330, () => { box(-274, -90, 548, 70, 0, C.ink); flat('MEDLEM', -236, 40, 92, C.ink, {align: 'left', width: 420}); flat('i NAF', -236, 118, 60, '#4b5670', {align: 'left'}); }, {rot: -.05 + .02 * sin(t * 4), fill: C.yellow}); if (won) badge(890, 1140, 200 * rise(t, off), .06 * sin(t * 4), C.mint, () => { flat('20 %', 0, 6, 130, C.ink, {width: 330}); flat('rabatt', 0, 92, 54, C.ink); });
          layer(600, 1360 + inn, () => { kaktus(0, 0, .36, .08 * sin(t * 8), t, {face: 1, wave: 1}); layer(0, -62, () => { for (const m of [-1, 1]) oval(m * 19, 0, 19, 18, null, C.red, 7); }); }); const til = .07 * sin(t * 8); buddy(t, off, {inn, tilt: til, bulge: 0, wink: off + .5, front: () => brille(til, C.ink, .3)}); vignette(.35);
        }],
        [fin, () => {
          // Now the right one.
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), hug = t > mum, til = .1 * sin(t * 5); for (let i = 0; i < 9; i++) { const v = (t * .6 + i / 9) % 1; layer(120 + 840 * hash(i + 3), 1400 - 800 * v, () => heart(0, 0, .3 + .16 * hash(i), .3 * sin(t * 4 + i)), 0, 1, 1, clamp(4 * (1 - v))); }
          kaktus(900, 1190 + inn, .7, .08 * sin(t * 6), t, {face: 1, wave: 1}); hero({t, x: 610, y: 1160 + inn, s: .96, flip: -1, tilt: -.06 + .04 * sin(t * 5), blink: hug ? 1 : 0, mad: hug ? 0 : 1, feet: stand(), left: [-60, 90, .3], right: [190, 40, -.4], front: () => { forkle(); ruller(-.06 + .04 * sin(t * 5)); }});
          hero({t, x: hug ? 330 : mix(170, 330, ease(t, fin, mum)), y: 1190 + inn, s: .92, rot: .05, turn: .4, look: .7, tilt: til + .1, wink: pulse(t, bio, .2), feet: stand(), left: [-190, 20, -.5], right: [250, 20, .3], front: () => brille(til + .1, C.ink, .4)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Brilleland via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HEI, MAMMA!', 540, 360, 168, {fill: C.yellow, rot: -.03}); slam(t, prick - .1, 'Du er litt stikkende', 540, 498, 88); }],
        [oops, () => { slam(t, oops, 'OI!', 540, 376, 210, {fill: C.yellow}); slam(t, kak, 'Det var en kaktus', 540, 516, 96); }],
        [cash, () => { slam(t, cash, 'BRILLELAND', 540, 370, 150, {fill: C.yellow}); slam(t, pct, '6,4 % tilbake', 540, 500, 94); note('Kjøp på nett via Sparebørsen, når godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '128 kr til deg', 540, 510, 90); note('Regneeksempel med 6,4 %'); }],
        [naf, () => { slam(t, naf, 'MEDLEM I NAF?', 540, 380, 130, {fill: C.yellow}); slam(t, off, '20 % i stedet', 540, 506, 92); note('Komplett brille. Velg én av fordelene'); }],
        [fin, () => outro(t, fin, bio, 'UNNSKYLD, MAMMA!', 'Nå ser jeg deg', {size: 112, small: 84})],
      ]);
    },
  };
}});
