// 199 · A car with a thirst. Bonus per litre is in script.json, and depends on staffed stations.
const pumpe = (x, y, s, t, {navn = '', tall = '', col = C.red, face = 0} = {}) => layer(x, y, () => { box(-120, -470, 240, 470, 26, col, C.ink, 16); box(-150, -24, 300, 40, 10, '#39435f', C.ink, 12); box(-92, -436, 184, 130, 14, '#10172e', C.ink, 10); flat(tall, 0, -370, 62, C.mint, {width: 166}); if (navn) { box(-100, -280, 200, 84, 12, '#fff', C.ink, 9); flat(navn, 0, -237, 54, C.ink, {width: 180}); } if (face) { eyes(0, -120, 44, 30, -.4); path('M-26 -62 Q0 -42 26 -62', null, C.ink, 9); } }, 0, s);
const snute = (t, open, {glad = 0, sut = 0} = {}) => () => { eyes(206, -270, 50, 46, .5, {shut: glad ? 1 : 0}); const o = 26 + 30 * open; path(`M250 -150 Q310 ${-180 - o * .3} 356 -150 Q362 ${-110 + o * .5} 300 ${-110 + o * .5} Q246 ${-112 + o * .5} 250 -150Z`, '#5d061c', C.ink, 12); if (sut) { box(318, -160, 90, 44, 14, '#39435f', C.ink, 11); } };
const caps = tilt => onHead(() => { path('M-120 -112 C-110 -270 150 -270 156 -112 Q18 -160 -120 -112Z', C.blue, C.ink, 14); path('M20 -132 Q170 -150 268 -84 Q150 -88 40 -92Z', '#1a4fd0', C.ink, 12); flat('SJÅFØR', 20, -186, 44, '#fff', {width: 190}); }, tilt);
turbo({score: 'turbo-1', build({at, duration}) {
  const drink = at('hook', 2), ig = at('hook', 7), why = at('why'), full = at('why', 4), trumf = at('trumf'), a40 = at('trumf', 5), coop = at('coop'), a45 = at('coop', 3), naf = at('naf'), a75 = at('naf', 4), sum = at('sum'), got = at('sum', 6), fin = at('end'), sj = at('end', 3);
  return {
    captionY: 1560, captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: drink, power: 40}, {t: ig, power: 50, flash: .4}, ...cuts(why, trumf, sum), {t: full, power: 44, flash: .3}, {t: a40, power: 40, flash: .3}, {t: coop, power: 14}, {t: a45, power: 44, flash: .3}, {t: naf, power: 14}, {t: a75, power: 74, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: sj, power: 80, flash: .4}],
    sfx: [[0, 'slurp', 1.3], [0, 'whoosh', 1], [.6, 'slurp', 1.2], [drink, 'horn', .9], [ig, 'horn', 1.1], [ig, 'growl', .8], ...swings(why, trumf, sum), [why + .1, 'hose', .8], [full, 'bell', 1], [full, 'bubbles', 1], [a40, 'ding', 1], [a40, 'pump', .8], [a45, 'ding', 1.1], [a45, 'pump', .9], [a75, 'kaching', 1.2], [a75, 'boom', .8], [got, 'kaching', 1.1], [got, 'coins', .8], [fin, 'boing', .9], [sj - .15, 'growl', .8], [sj, 'boom', 1], [sj, 'horn', 1]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - ig)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Straight from the hose.
          const gulp = .5 + .5 * sin(t * 11), mad = t > ig; stage(t, mad ? 'red' : 'sky', {floor: 1490}); hero({t, x: 230, y: 1050, s: .98, mad: 1, turn: .5, look: .9, tilt: .05 * sin(t * 26), rot: -.06, left: [-180, -160 + 24 * sin(t * 20), -.7], right: [214, 20, .4]}); pumpe(960, 1490, 1.16, t, {navn: 'DIESEL', tall: String(Math.floor(20 + t * 17)), face: 1}); const v = .5 + .5 * sin(t * 11 + 1);
          line(`M900 1010 C760 ${900 + 20 * sin(t * 9)} 800 1200 846 1346`, C.ink, 46); line(`M900 1010 C760 ${900 + 20 * sin(t * 9)} 800 1200 846 1346`, '#39435f', 26); for (let i = 0; i < 3; i++) { const q = (t * 1.6 + i / 3) % 1; oval(mix(880, 846, q) - 70 * sin(q * PI), mix(1010, 1330, q), 27, 27, '#39435f', C.ink, 9); }
          layer(480, 1490, () => car(0, 0, 1.06, -.02, t, {col: '#ff8a00', hi: '#ffc06a', face: snute(t, gulp, {sut: 1})}), 0, 1 + .03 * v, 1 + .05 * gulp); paw(300, 1192, .3, 1); paw(420, 1174, -.1, 1); for (let i = 0; i < 4; i++) { const q = (t * 1.3 + i / 4) % 1; path(`M${830 + i * 14} ${1390 + 100 * q} q-14 24 0 34 q14 -10 0 -34Z`, C.yellow, C.ink, 5); } vignette(.35);
        }],
        [why, () => {
          const won = t > full, n = min(50, Math.floor(50 * ease(t, why, full + .1))); stage(t, won ? 'orange' : 'violet', {floor: 1490}); card(715, 800, 580, 300, () => { flat('Tanken', 0, -92, 58, '#4b5670'); flat(n + ' liter', 0, 34, 150, C.ink, {width: 520}); }, {s: rise(t, why) * (1 + wobble(t, full, .07)), rot: -.02}); const f = n / 50; layer(660, 1490, () => car(0, 0, .98, 0, t, {col: '#ff8a00', hi: '#ffc06a', face: snute(t, won ? .9 : .5 + .5 * sin(t * 12))}), 0, 1 + .06 * f, 1 + .12 * f + wobble(t, full, .05)); hero({t, x: 185, y: 1190, s: .8, turn: .3, look: .8, bulge: won ? 1 : 0, tilt: .06 * sin(t * 20), feet: stand(), left: [-160, 70, -.3], right: [206, -40, .4]}); if (won) for (let i = 0; i < 4; i++) bubble(960 + 30 * sin(t * 5 + i), 1330 - 90 * i - 60 * ((t * 1.3) % 1), 26 + 6 * i); vignette(.35);
        }],
        [trumf, () => {
          // Three pumps, three cards.
          const top = t > a75; stage(t, top ? 'green' : t > coop ? 'blue' : 'teal', {floor: 1490}); for (const [i, [navn, sted, p, a, b, col]] of [['TRUMF', 'Esso', 40, trumf, a40, '#14bd77'], ['COOP', 'Circle K, YX', 45, coop, a45, '#e9213f'], ['NAF', 'Circle K', 75, naf, a75, '#ffd83b']].entries()) { if (t < a - .05) continue; const x = 505 + i * 212, on = t > b, h = on ? (p * 7.4) * rise(t, b, 15, 9) : 20; box(x - 96, 1360 - h, 192, h + 130, 20, col, C.ink, 14); flat(navn, x, 1410, 52, i === 2 ? C.ink : '#fff', {width: 176}); flat(sted, x, 1456, 30, i === 2 ? C.ink : '#fff', {width: 170}); if (on) { shout(p + ' øre', x, 1300 - h, 74, {fill: C.yellow, width: 210, sx: rise(t, b)}); } } if (top) for (let i = 0; i < 6; i++) star(930 + 150 * cos(i * 1.05 + t * 2), 800 + 130 * sin(i * 1.05 + t * 2), 42, '#fff', t); const til = .07 * sin(t * 8); buddy(t, a75, {x: 175, s: .8, tilt: til, wink: a75 + .5, front: () => caps(til)}); vignette(.35);
        }],
        [sum, () => { stage(t, 'violet', {floor: 1490}); row(t, sum, 715, 850, 'Rabatt med NAF', '75 øre', {w: 610, size: 98, unit: 'per liter'}); row(t, got, 715, 1130, 'Du sparer', '37,50 kr', {on: true, w: 610, size: 134}); const til = .08 * sin(t * 9); buddy(t, got, {tilt: til, front: () => caps(til)}); coins(t - got, 715, 1100, 34); vignette(.35); }],
        [fin, () => {
          // Excuse me.
          const u = t - sj, b = u > 0, k = b ? exp(-3 * u) : 0; stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)); layer(620, 1490 + inn, () => car(0, 0, 1.02, 0, t, {col: '#ff8a00', hi: '#ffc06a', face: snute(t, b ? .4 + 1.6 * k : .1, {glad: 1})}), -.05 * k, 1.06, 1.12 - .06 * k + .02 * sin(t * 7)); if (b) { for (let i = 0; i < 7; i++) { const v = clamp(u * .9 - i * .05); if (v > 0 && v < 1) layer(960 + 20 * v + 24 * sin(i * 2), 1330 - 420 * v - 12 * i, () => oval(0, 0, 56, 46, '#d8f08a', C.ink, 9), 0, .6 + v, undefined, 1 - v); } shout('RAP!', 760, 830 - 20 * min(u, 1), 220, {fill: C.mint, rot: .1, sx: rise(t, sj, 16, 6), width: 520}); }
          const til = .07 * sin(t * 6) - .1 * k; hero({t, x: 220, y: 1185 + inn, s: .88, look: .8, turn: .3, tilt: til, bulge: b && u < .7 ? 1 : 0, wink: pulse(t, sj + 1.1, .2), feet: stand(), left: [-196, -60 + 14 * sin(t * 9), -.6], right: b && u < .9 ? [90, -90, -.8] : [200, 20, .4], front: () => caps(til)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'SLUTT Å DRIKKE!', 540, 356, 124, {fill: C.yellow, rot: -.02}); slam(t, ig - .5, 'Du fikk jo i går', 540, 486, 92); }],
        [why, () => { slam(t, why, 'HAN VIL HA', 540, 360, 152, {fill: C.yellow}); slam(t, full, '50 liter til', 540, 492, 100); }],
        [trumf, () => { const s = t > naf ? 2 : t > coop ? 1 : 0; slam(t, [trumf, coop, naf][s], ['MED TRUMF', 'MED COOP', 'MED NAF'][s], 540, 370, 154, {fill: C.yellow}); slam(t, [a40, a45, a75][s], ['opptil 40 øre literen', 'opptil 45 øre literen', 'opptil 75 øre literen'][s], 540, 502, 80); note('Full sats på betjente stasjoner. Du må være medlem'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, 'For hver tank', 540, 506, 88); note('50 liter × 75 øre, høyeste sats'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til sjåføren', {size: 136, small: 96})],
      ]);
    },
  };
}});
