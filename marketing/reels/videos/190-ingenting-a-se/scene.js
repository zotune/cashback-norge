// 190 · Five subscriptions, zero films. 150 kr a month is an example, and the sums are in script.json.
const FARGE = ['#e9213f', '#2f73ff', '#7434e6', '#ff8a00', '#0fae6b'];
function skjerm(x, y, s, rot, t, i, {on = 1, mood = 0, text = ''} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) line(`M${m * 60} 126 L${m * 100} 168`, C.ink, 20); box(-210, -140, 420, 276, 26, '#0b0f20', C.ink, 14); box(-186, -118, 372, 230, 14, on ? FARGE[i % 5] : '#1b2140');
    if (on) { ctx.save(); const p = new Path2D(); p.roundRect(-186, -118, 372, 230, 14); ctx.clip(p); for (let k = 0; k < 4; k++) box(-260 + ((k * 130 + t * 160 + i * 50) % 560), -130, 50, 260, 0, '#ffffff1c'); ctx.restore(); if (text) flat(text, 0, 0, 92, '#fff', {width: 340}); else { eyes(0, -30, 62, 40, .4 * sin(t * 4 + i)); path(mood ? 'M-50 44 Q0 100 50 44Z' : 'M-40 66 Q0 36 40 66', mood ? C.wine : null, C.ink, 11); } } else line('M-60 0 H60', '#39435f', 14);
  }, rot, s);
}
const fjern = (x, y, s, rot) => layer(x, y, () => { box(-44, -130, 88, 260, 30, '#1b2140', C.ink, 12); oval(0, -84, 21, 21, C.red, C.ink, 6); for (let i = 0; i < 6; i++) oval(-17 + 34 * (i % 2), -30 + 42 * Math.floor(i / 2), 12, 12, i % 3 ? '#c9d2e6' : C.yellow); }, rot, s);
turbo({score: 'turbo-1', build({at, duration}) {
  const none = at('hook', 3), sum = at('sum'), per = at('sum', 2), tot = at('sum', 6), trick = at('trick'), one = at('trick', 3), how = at('how'), quit = at('how', 3), next = at('how', 6), save = at('save'), big = at('save', 3), sky = at('sky'), got = at('sky', 6), fin = at('end'), rem = at('end', 2), bio = at('end', 6);
  const P = [[790, 660, .88], [300, 690, .74], [830, 1000, .8], [560, 830, .7], [250, 960, .1]];
  return {
    captionY: 1560, captionHide: [[0, sum], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: .5, power: 14, flash: .2}, {t: .95, power: 14, flash: .2}, {t: none, power: 56, flash: .4}, ...cuts(sum, trick, how, save, sky), {t: per, power: 30}, {t: tot, power: 74, flash: .6}, {t: one, power: 60, flash: .5}, {t: quit, power: 40, flash: .3}, {t: next, power: 40, flash: .3}, {t: big, power: 56, flash: .5}, {t: got, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: rem, power: 30}],
    sfx: [[0, 'buzz', .6], [0, 'whoosh', 1], [.5, 'click', 1.4], [.95, 'click', 1.4], [none, 'horn', .9], [none, 'punch', .8], ...swings(sum, trick, how, save, sky), [per, 'pop', 1], [tot, 'boom', 1], [tot, 'shatter', .7], [one - .28, 'click', 1.4], [one - .2, 'click', 1.4], [one - .12, 'click', 1.4], [one - .04, 'click', 1.4], [one, 'bell', 1], [quit, 'press', 1.1], [next, 'whoosh', 1], [next, 'ding', 1], [big, 'kaching', 1.2], [big, 'punch', .8], [got, 'kaching', 1], [got, 'coins', .8], [fin, 'boing', .9], [rem, 'boing', 1], [bio, 'ding', .9]],
    camera: t => t < sum ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - none)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Zap, zap, zap.
          stage(t, 'night', {floor: 1490}); const k = Math.floor(max(0, t) / .45), no = t > none; for (const [i, [x, y, r]] of [[230, 670, 0], [845, 670, 1], [545, 830, 2], [180, 960, 3], [905, 960, 4]].map((p, i) => [i, p])) skjerm(x, y, .84 + (i === k % 5 && !no ? .08 * exp(-6 * (t % .45)) : 0), [-.08, .07, .02, .05, -.05][i], t, i, {on: 1, text: no ? 'NEI' : i === k % 5 ? '?' : ''});
          couch(540, 1530, 1.5, 0, {col: '#0a7f8c', hi: '#12a0ad'}); hero({t, x: 540, y: 1240, s: .92, look: .8 * sin(t * 7), mad: no ? 1 : 0, tilt: no ? .04 * sin(t * 24) : .06 * sin(t * 7), feet: [[-90, 268, -.2], [90, 268, .2]], left: [-190, 110, -.4], right: [196, -60 + 20 * sin(t * 14), .5], front: () => fjern(214, -130 + 20 * sin(t * 14), .74, .3)}); vignette(.4);
        }],
        [sum, () => {
          const won = t > tot, n = min(5, 1 + Math.floor(max(0, t - per + .1) / .13)); stage(t, won ? 'red' : 'violet', {floor: 1490}); for (let i = 0; i < 5; i++) { const x = i < 2 ? 580 + i * 310 : 440 + (i - 2) * 250; if (t > per - .1 + i * .13 || i === 0) layer(i < 2 ? 590 + i * 300 : 500 + (i - 2) * 230, i < 2 ? 690 : 900, () => { skjerm(0, 0, .56, .04 * sin(t * 5 + i), t, i); pill('150 kr', 0, 108, 42, {bg: C.yellow}); }, 0, i ? rise(t, per - .1 + i * .13) : rise(t, sum)); }
          if (won) card(715, 1240, 640, 320, () => { flat('Hvert år', 0, -92, 66, C.ink); flat('9 000 kr', 0, 36, 156, C.red, {width: 580}); }, {s: rise(t, tot), rot: -.03 + wobble(t, tot, .06)}); buddy(t, 1e9, {bulge: won ? 1 : 0, ...(won ? {left: [-60, -140, .6], right: [120, -150, -.6], tilt: .06 * sin(t * 24)} : {})}); if (won) for (let i = 0; i < 5; i++) { const v = (t * 1.1 + i / 5) % 1; layer(mix(300, 1120, v), 1130 - 240 * sin(v * 3), () => coin(t * 9 + i, 34), 0, 1, 1, 1 - v); } vignette(.35);
        }],
        [trick, () => {
          const u = t - one, off = u > 0; stage(t, off ? 'green' : 'blue', {floor: 1490}); for (let i = 1; i < 5; i++) { const o = one - .3 + i * .07, [x, y] = [[], [470, 700], [900, 700], [470, 1330], [930, 1330]][i]; skjerm(x, y + (t > o ? 300 * (t - o) * (off ? 1 : 0) : 0), .56, .05 * (i % 2 ? 1 : -1), t, i, {on: t < o}); } skjerm(715, 1020, mix(.7, 1.36, off ? rise(t, one) : 0), .03 * sin(t * 6), t, 0, {mood: 1}); if (off) for (let i = 0; i < 7; i++) star(715 + 360 * cos(i * .9 + t), 1000 + 300 * sin(i * .9 + t), 44 * (.6 + .4 * sin(t * 9 + i)), C.yellow, t); buddy(t, one, {wink: one + .5}); vignette(.3);
        }],
        [how, () => {
          // One in, one out.
          const st = t > next ? 2 : t > quit ? 1 : 0; stage(t, ['teal', 'red', 'green'][st], {floor: 1490}); const k = ease(t, next - .1, next + .22), q = ease(t, quit, quit + .15); skjerm(715 + 900 * k, 1040, 1.4 * (1 - .06 * q), .02 * sin(t * 5) + .5 * k, t, 0, {mood: 1 - q > .5 ? 1 : 0, on: st < 1 || t < quit + .5}); if (st === 1) stamp(t, quit, 'SAGT OPP', 715, 1010, 118, {rot: -.12, width: 560}); if (k > 0) skjerm(mix(-300, 715, k), 1040, 1.4, .02 * sin(t * 5) - .5 * (1 - k), t, 1, {mood: 1});
          for (const [i, w] of ['Se ferdig', 'Si opp', 'Bytt'].entries()) { const on = i === st; pill(w, [430, 700, 930][i], 1400, 46, {bg: on ? C.yellow : '#ffffff80', s: on ? 1.08 : .9}); } buddy(t, next, {}); vignette(.3);
        }],
        [save, () => { stage(t, 'orange', {floor: 1490}); row(t, save, 715, 850, 'Fem hele året', '9 000 kr', {w: 610, size: 118, cutAt: big}); row(t, big, 715, 1130, 'Én om gangen', '1 800 kr', {on: true, w: 610, size: 130}); buddy(t, big, {wink: big + .5}); coins(t - big, 715, 1100, 40); vignette(.35); }],
        [sky, () => {
          const won = t > got, inn = 500 * (1 - rise(t, sky)); stage(t, won ? 'green' : 'violet', {floor: 1490}); skjerm(735, 1180 + inn, 1.42, .02 * sin(t * 5), t, 2, {text: 'Klar?', on: 1}); if (won) { badge(760, 850, 220 * rise(t, got), .05 * sin(t * 4), C.yellow, () => { flat('41 kr', 0, -20, 148, C.ink, {width: 370}); flat('tilbake', 0, 84, 62, C.ink); }); coins(t - got, 735, 1100, 30, {up: 1300}); } buddy(t, got, {inn}); vignette(.35);
        }],
        [fin, () => {
          // It is on his head.
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), til = .09 * sin(t * 4); couch(760, 1500 + inn, 1.2, .02 * sin(t * 6), {col: '#0a7f8c', hi: '#12a0ad', face: () => { eyes(0, -120, 74, 44, -.6); path('M-40 -46 Q0 -64 40 -46', null, C.ink, 11); }}); hero({t, x: 360, y: 1165 + inn, s: 1.02, look: .8 * sin(t * 5), tilt: til, wink: pulse(t, bio + .2, .2), feet: stand(), left: [-200, -30 + 14 * sin(t * 9), -.5], right: [210, -30 - 14 * sin(t * 9), .5], front: () => onHead(() => fjern(18, -186, .84, 1.35 + .04 * sin(t * 10)), til)}); if (t > rem) { const v = clamp((t - rem) * 5); for (const m of [-1, 0, 1]) line(`M${370 + m * 130} ${730 - 30 * v} l${m * 30} ${-60 * v}`, C.yellow, 16); } vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('SkyShowtime via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'INGENTING Å SE!', 540, 350, 122, {fill: C.yellow, rot: -.02}); slam(t, none, 'Fem abonnementer', 540, 472, 86); }],
        [sum, () => { slam(t, sum, 'REGN SAMMEN', 540, 360, 134, {fill: C.yellow}); slam(t, tot, '9 000 kr i året', 540, 484, 88); note('Eksempel: 5 × 150 kr × 12 måneder'); }],
        [trick, () => { slam(t, trick, 'TRIKSET?', 540, 370, 160, {fill: C.yellow}); slam(t, one, 'Bare én om gangen', 540, 504, 88); }],
        [how, () => { slam(t, how, 'SÅNN GJØR DU', 540, 370, 134, {fill: C.yellow}); slam(t, next, 'Neste, takk', 540, 498, 90); }],
        [save, () => { slam(t, save, 'NÅ BETALER DU', 540, 380, 126, {fill: C.yellow}); slam(t, big, 'bare 1 800 kr', 540, 504, 90); note('Eksempel: 1 × 150 kr × 12 måneder'); }],
        [sky, () => { slam(t, sky, 'SKYSHOWTIME', 540, 370, 136, {fill: C.yellow}); slam(t, got, '41 kr tilbake', 540, 496, 92); note('Standard, via Sparebørsen når godkjent'); }],
        [fin, () => outro(t, fin, bio, 'HVEM TOK', 'fjernkontrollen?', {size: 150, small: 92})],
      ]);
    },
  };
}});
