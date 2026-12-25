// 231 · The holiday cash machine offers a choice, and one of the answers is bad. The banks' advice is in script.json.
// Stands on y. arm: where each hand is.
function automat(x, y, s, rot, t, {hatt = 1, slem = 1, look = 0, tunge = 0, arms = [[-330, -420], [330, -420]], skjerm} = {}) {
  layer(x, y, () => {
    for (const [i, m] of [-1, 1].entries()) { const [ax, ay] = arms[i]; path(`M${m * 230} -420 Q${m * 340} ${(ay - 420) / 2 + 60} ${ax} ${ay}`, null, C.ink, 46); path(`M${m * 230} -420 Q${m * 340} ${(ay - 420) / 2 + 60} ${ax} ${ay}`, null, '#8c9bbd', 24); oval(ax, ay, 44, 42, '#fff', C.ink, 13); }
    box(-250, -760, 500, 760, 44, '#0f8be0', C.ink, 18); box(-250, -760, 500, 120, [44, 44, 0, 0], '#0a3a8a', C.ink, 14); flat('BANK', 0, -696, 84, '#fff'); box(-206, -620, 412, 270, 20, '#10172e', C.ink, 14); ctx.save(); const p = new Path2D(); p.roundRect(-192, -606, 384, 242, 12); ctx.clip(p); box(-192, -606, 384, 242, 0, '#dff4ff'); if (skjerm) layer(0, -485, skjerm); else { eyes(0, -510, 86, 46, look, {mad: slem}); path(slem ? 'M-70 -420 Q10 -380 84 -440' : 'M-60 -430 Q0 -390 60 -430', null, C.ink, 13); } ctx.restore();
    if (!skjerm) { path('M0 -442 C-30 -470 -84 -466 -112 -426 C-70 -414 -30 -416 0 -434 C30 -416 70 -414 112 -426 C84 -466 30 -470 0 -442Z', '#451c16', C.ink, 9); }
    box(-170, -310, 340, 40, 14, '#10172e', C.ink, 9); if (tunge) { path(`M-120 -296 H120 V${-120 + 26 * sin(t * 9)} Q0 ${-30 + 26 * sin(t * 9)} -120 ${-120 + 26 * sin(t * 9)}Z`, '#ff6f80', C.ink, 13); line(`M0 -280 V${-120 + 20 * sin(t * 9)}`, '#d63b52', 10); } else for (let i = 0; i < 9; i++) box(-96 + (i % 3) * 70, -236 + ((i / 3) | 0) * 62, 52, 46, 10, '#fff', C.ink, 8);
    if (hatt) layer(0, -760, () => { box(-190, -34, 380, 46, 20, '#1b2140', C.ink, 13); box(-124, -210, 248, 190, 14, '#1b2140', C.ink, 14); box(-124, -86, 248, 40, 0, C.red, C.ink, 9); }, .06 * sin(t * 6));
  }, rot, s);
}
const palme = (x, y, s, t) => layer(x, y, () => { path('M-22 0 Q30 -240 -10 -500 H34 Q74 -240 30 0Z', '#a86b30', C.ink, 13); for (const a of [-2.7, -2.1, -1.2, -.5, .1]) layer(10, -500, () => path('M0 0 Q130 -100 270 10 Q140 -20 0 30Z', '#0fae6b', C.ink, 12), a + .06 * sin(t * 3 + a)); for (const m of [-20, 26]) oval(10 + m, -470, 24, 24, '#6d3a1a', C.ink, 8); }, 0, s);
const strand = t => { box(-200, -200, 1480, 2320, 0, down(0, 1200, '#0f8be0', '#9be3ff')); oval(160, 720, 96, 96, C.yellow, C.ink, 13); box(-200, 1130, 1480, 300, 0, '#12a0ad'); for (let j = 0; j < 3; j++) { let d = `M-100 ${1170 + j * 74}`; for (let i = 0; i < 12; i++) d += ` q55 ${-32 + 8 * sin(t * 4 + i)} 110 0`; path(d, null, '#ffffffa0', 10); } path('M-200 1390 H1280 V2200 H-200Z', '#ffd98a', C.ink, 13); };
const knapp = (x, y, w, text, sub, col, k = 1, trykk = 0) => layer(x, y + 12 * trykk, () => { box(-w / 2, -70 + 14, w, 150, 34, C.ink); box(-w / 2, -76, w, 150 - 14 * trykk, 34, col, C.ink, 13); flat(text, 0, -20, 76, C.ink, {width: w - 40}); flat(sub, 0, 38, 40, C.ink, {width: w - 40}); }, 0, k);
const solbriller = tilt => onHead(() => { for (const [x, y] of [[-57, 26], [100, 20]]) path(`M${x - 72} ${y - 44} h146 l-26 88 h-94Z`, '#0b0f20', C.ink, 12); line('M4 -2 H42', C.ink, 16); line('M-96 0 l26 42 M62 -8 l26 42', '#ffffffa0', 10); }, tilt);
turbo({score: 'turbo-2', build({at, duration}) {
  const velg = at('hook', 2), kr1 = at('hook', 4), trick = at('trick'), lur = at('trick', 5), why = at('why'), best = at('why', 3), kurs = at('why', 5), right = at('right'), alltid = at('right', 1), land = at('right', 4), kort = at('card'), k2 = at('card', 6), fin = at('end'), syd = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, trick], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: velg, power: 30}, {t: kr1, power: 60, flash: .4}, ...cuts(trick, why, right, kort), {t: lur, power: 56, flash: .3}, {t: best, power: 40}, {t: kurs, power: 56, flash: .3}, {t: alltid, power: 30}, {t: land, power: 64, flash: .6}, {t: k2, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: syd, power: 36}],
    sfx: [[0, 'horn', 1.1], [0, 'punch', 1.1], [.35, 'buzz', .7], [velg, 'click', 1], [kr1, 'buzz', 1], [kr1, 'press', 1.1], ...swings(trick, why, right, kort), [trick + .15, 'slide', .9], [trick + .5, 'slide', .9], [trick + .85, 'slide', .9], [lur, 'boing', 1.1], [best, 'slurp', 1.1], [kurs, 'slurp', 1.2], [kurs, 'coins', 1], [alltid, 'click', 1], [land, 'press', 1.2], [land, 'ding', 1.2], [k2, 'press', 1.1], [k2, 'ding', 1.1], [fin, 'splash', .9], [fin + .2, 'chirp', .8], [syd, 'boing', 1]],
    camera: t => t < trick ? {zoom: 1.03 + .18 * exp(-6 * t) + .14 * exp(-6 * abs(t - kr1)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // One finger away from a bad rate.
          strand(t); palme(1020, 1420, 1.1, t); const p = .5 + .5 * sin(t * 13); automat(705, 1500, .92, .012 * sin(t * 9), t, {arms: [[-330, -300 + 20 * sin(t * 9)], [330, -520]], skjerm: () => { flat('Betal i', 0, -84, 46, '#4b5670'); layer(-94, 26, () => { box(-86, -62, 172, 128, 24, p > .5 ? C.yellow : '#fff1a8', C.ink, 10); flat('NOK', 0, -8, 66); flat('norske kr', 0, 40, 30); }, 0, 1 + .08 * p); layer(96, 26, () => { box(-80, -56, 160, 116, 22, '#c9d2e6', C.ink, 9); flat('EUR', 0, 4, 58); }); }}); const n = t > velg ? .5 : 0; hero({t, x: 215, y: 1190, s: 1.02, bulge: 1, look: .8, tilt: .06 * sin(t * 18), feet: stand(), left: [-150, -160 + 20 * sin(t * 16), -.6], right: [316 + 16 * sin(t * 9) - 40 * n, 10 - 22 * sin(t * 9), .3]}); if (t > kr1) stamp(t, kr1, 'NEI!', 700, 1050, 140, {width: 380, rot: -.12}); vignette(.3);
        }],
        [trick, () => {
          const on = t > lur, a = (t - trick) * 7; strand(t); automat(735, 1330, .73, .03 * sin(t * 8), t, {look: -.6 + .4 * sin(t * 6), arms: [[-240 + 90 * sin(a), -90], [240 + 90 * cos(a), -90]]}); box(400, 1290, 660, 60, 12, '#a86b30', C.ink, 14); for (const x of [440, 990]) box(x, 1346, 40, 170, 6, '#7a3a14', C.ink, 11); for (let i = 0; i < 3; i++) { const x = on ? 540 + i * 190 : 730 + 190 * cos(a + i * tau / 3), y = 1290 - (on ? 0 : 26 * sin(a + i * tau / 3)); layer(x, y, () => { path('M-66 0 L-46 -130 H46 L66 0Z', [C.red, C.yellow, C.mint][i], C.ink, 13); line('M-56 -40 H56', '#ffffff90', 9); if (on) flat('?', 0, -56, 84); }); } buddy(t, 1e9, {bulge: on ? 1 : 0, look: on ? .8 : .8 + .2 * sin(a), left: [-150, 60, -.2], right: [120, -40, -.5]}); vignette(.35);
        }],
        [why, () => {
          const on = t > kurs; stage(t, 'red', {floor: 1490}); automat(735, 1490, .98, .02 * sin(t * 14), t, {hatt: 0, tunge: t > best ? 1 : 0, look: -.6, arms: [[-330, -640 + 26 * sin(t * 11)], [330, -640 - 26 * sin(t * 11)]]}); if (t > best) for (let i = 0; i < 9; i++) { const q = (t * 1.7 + i / 9) % 1; layer(mix(230, 700, q), mix(1260, 1330, q) - 240 * sin(q * PI), () => coin(t * 7 + i, 36), 0, 1 - .4 * q); } if (t > best) card(735, 640, 520, 140, () => flat(on ? 'MIN KURS!' : 'Kurs: ???', 0, 4, 84, on ? C.red : C.ink, {width: 460}), {s: rise(t, on ? kurs : best), rot: -.03}); buddy(t, 1e9, {mad: 1, left: [-190, -120 + 20 * sin(t * 14), -.7], right: [200, 30, .3]}); vignette(.4);
        }],
        [right, () => {
          const on = t > land; stage(t, on ? 'green' : 'blue', {floor: 1490}); card(735, 960 + 500 * (1 - rise(t, right)), 600, 620, () => { flat('Velg valuta', 0, -230, 72, '#4b5670'); knapp(0, -80, 500, 'NOK', 'norske kroner', '#c9d2e6'); knapp(0, 130, 500, 'EUR', 'pengene der du er', on ? C.green : C.yellow, 1 + (on ? 0 : .03 * sin(t * 9)), on ? 1 : 0); if (t > alltid) { line('M-230 -140 L230 -20', C.ink, 34); line('M-230 -140 L230 -20', C.red, 20); } }, {rot: .012 * sin(t * 4)}); if (on) badge(1000, 1010, 92 * rise(t, land), .1, C.yellow, () => path('M-40 0 L-10 34 L44 -34', null, C.ink, 22)); buddy(t, land, {wink: land + .6}); vignette(.35);
        }],
        [kort, () => {
          const on = t > k2; stage(t, on ? 'green' : 'violet', {floor: 1490}); layer(735, 1100 + 500 * (1 - rise(t, kort)), () => { box(-220, -330, 440, 690, 60, '#39435f', C.ink, 18); box(-176, -286, 352, 280, 22, '#dff4ff', C.ink, 12); flat('Velg', 0, -230, 54, '#4b5670'); box(-150, -190, 300, 74, 18, '#c9d2e6', C.ink, 8); flat('NOK', 0, -150, 52); box(-150, -100, 300, 74, 18, on ? C.green : C.yellow, C.ink, 10); flat('EUR', 0, -60, 56); for (let i = 0; i < 12; i++) box(-150 + (i % 3) * 108, 26 + ((i / 3) | 0) * 72, 84, 52, 12, i === 9 ? C.red : i === 11 ? C.green : '#fff', C.ink, 8); }, .02 * sin(t * 4)); layer(1010 - 60 * rise(t, kort + .3), 1390, () => { box(-150, -94, 300, 190, 24, C.blue, C.ink, 14); box(-120, -54, 60, 46, 8, C.yellow, C.ink, 7); line('M-120 40 H40', '#ffffffb0', 13); }, -.25); buddy(t, k2, {bulge: 0, wink: k2 + .5, right: [on ? 206 : 220, on ? -200 : -20, .4]}); vignette(.35);
        }],
        [fin, () => {
          strand(t); palme(990, 1440, 1.2, t); const inn = 500 * (1 - rise(t, fin)), tl = .06 * sin(t * 7); automat(790, 1500 + inn, .74, .03 * sin(t * 6), t, {hatt: 0, slem: 0, look: -.6, arms: [[-300, -330], [320, -600 + 40 * sin(t * 9)]]}); hero({t, x: 290, y: 1160 + inn, s: 1.04, tilt: tl, feet: stand(), left: [-200, -170 + 26 * sin(t * 12), -.8], right: [210, 20, .3], front: () => { solbriller(tl); layer(0, 130, () => { oval(0, 0, 210, 84, null, C.ink, 78); oval(0, 0, 210, 84, null, '#fff', 54); for (let i = 0; i < 8; i++) { const a = i * tau / 8 + .2; line(`M${190 * cos(a)} ${66 * sin(a)} L${232 * cos(a)} ${102 * sin(a)}`, C.red, 34); } }); }}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'IKKE TRYKK!', 540, 350, 152, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Den lurer deg i Syden', 540, 482, 80); }],
        [trick, () => { slam(t, trick, 'HVOR ER KURSEN?', 540, 370, 112, {fill: C.yellow}); slam(t, lur, 'For en luring!', 540, 490, 88); }],
        [why, () => { slam(t, why, 'KRONER?', 540, 370, 180, {fill: C.yellow}); slam(t, best, 'Da velger den kursen', 540, 506, 80); note('Den er ofte dårligere, skriver DNB'); }],
        [right, () => { slam(t, right, 'VELG LOKALT', 540, 370, 138, {fill: C.yellow}); slam(t, land, 'euro i Spania', 540, 496, 90); note('Eller «No conversion»'); }],
        [kort, () => { slam(t, kort, 'KORT OGSÅ!', 540, 370, 150, {fill: C.yellow}); slam(t, k2, 'Ikke velg kroner', 540, 500, 88); note('Kortet ditt kan ha et eget valutapåslag'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DEN SØROVER', 'til en i badebukse', {size: 106, small: 84})],
      ]);
    },
  };
}});
