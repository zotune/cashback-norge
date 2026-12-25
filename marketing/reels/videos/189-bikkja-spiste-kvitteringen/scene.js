// 189 · No receipt, no problem. The rules are in script.json.
function strimmel(x, y, s, rot, h, {bitt = 0} = {}) {
  layer(x, y, () => { let d = 'M-90 0 H90 V' + h; for (let i = 0; i < 9; i++) d += ` L${90 - (i + .5) * 20} ${h + (i % 2 ? 0 : 22)} L${90 - (i + 1) * 20} ${h}`; path(d + 'Z', '#fff', C.ink, 11); if (h > 90) { flat('KVITTERING', 0, 44, 26, C.ink, {width: 156}); for (let i = 0; i < (h - 90) / 34; i++) { line(`M-66 ${88 + i * 34} H${10 + 20 * hash(i)}`, '#8c9bbd', 9); line(`M44 ${88 + i * 34} H68`, C.ink, 9); } } if (bitt) for (const [a, b] of [[90, 70], [90, 104], [-90, 150]]) oval(a, b, 24, 24, C.ink); }, rot, s);
}
// Sitting dog, facing us. chew moves the jaw, sleep closes the eyes.
function bikkje(x, y, s, rot, t, {chew = 0, sleep = 0, papir = 0, mad = 0, look = 0} = {}) {
  layer(x, y, () => {
    path(`M130 -60 q90 -20 ${100 + 24 * sin(t * 16)} -110`, null, C.ink, 48); path(`M130 -60 q90 -20 ${100 + 24 * sin(t * 16)} -110`, null, '#fff', 26); path('M-140 0 Q-160 -210 0 -230 Q160 -210 140 0Z', '#fff', C.ink, 15); path('M30 -222 Q150 -200 138 -40 Q70 -60 30 -222Z', '#6d3a1a'); for (const m of [-70, 70]) oval(m, -10, 58, 34, '#fff', C.ink, 13);
    layer(0, -330, () => {
      const jaw = chew * (14 + 12 * sin(t * 26)); path(`M-70 60 Q0 ${116 + jaw * 2} 70 60Z`, '#5d061c', C.ink, 11); if (papir) strimmel(0, 74, .86, .06 * sin(t * 24), papir, {bitt: 1}); path('M-134 -30 C-140 -140 -70 -170 0 -170 C70 -170 140 -140 134 -30 C130 30 90 40 74 74 Q0 40 -74 74 C-90 40 -130 30 -134 -30Z', '#fff', C.ink, 15);
      path('M20 -164 C90 -166 138 -130 130 -30 C110 20 60 10 40 -30 Q20 -90 20 -164Z', '#6d3a1a'); for (const m of [-1, 1]) layer(m * 118, -100, () => path(`M0 -30 C${m * 90} -20 ${m * 90} 120 ${m * 30} 150 C${m * -10} 130 ${m * -10} 30 0 -30Z`, '#4a2410', C.ink, 12), m * .08 * sin(t * 14) * (1 - sleep)); eyes(0, -40, 58, 34, look, {shut: sleep ? -1 : 0, mad}); path('M-34 10 H34 Q30 44 0 48 Q-30 44 -34 10Z', C.ink); line('M-14 18 H4', '#ffffff90', 8);
    }, .05 * sin(t * (chew ? 20 : 4)));
  }, rot, s);
}
const banken = (t, a, b) => { flat('Nettbank', 0, -300, 60, C.ink); for (const [i, [n, p, d]] of [['Matbutikken', '−412 kr', '12. nov.'], ['Elektrobutikken', '−2 499 kr', '14. nov.'], ['Bensin', '−650 kr', '15. nov.']].entries()) { const y = -170 + i * 180, on = i === 1; box(-226, y - 74, 452, 156, 22, on ? '#ffe98a' : '#fff', C.ink, on ? 11 : 7); flat(n, -202, y - 28, 42, C.ink, {align: 'left', width: 400}); flat(d, -202, y + 34, 38, '#4d587a', {align: 'left', width: 180}); flat(p, 204, y + 34, 44, C.ink, {align: 'right', width: 230}); if (on) for (const [k, cx, cy, rx] of [[a, -46, y - 28, 186], [b, -126, y + 34, 104]]) if (k > 0) { ctx.save(); ctx.setLineDash([1000 * k, 2000]); oval(cx, cy, rx, 40, null, C.red, 14); ctx.restore(); } } };
turbo({score: 'turbo-3', build({at, duration}) {
  const dog = at('hook', 1), eat = at('hook', 2), calm = at('calm'), no = at('calm', 4), bank = at('bank'), snap = at('bank', 1), show = at('show'), hvor = at('show', 3), naar = at('show', 7), time = at('time'), two = at('time', 4), five = at('time', 9), tip = at('tip'), pic = at('tip', 2), wake = at('tip', 9), fin = at('end'), hund = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, calm], [fin, duration]],
    hits: [{t: .02, power: 36, flash: .7}, {t: dog, power: 30}, {t: eat, power: 50}, ...cuts(calm, bank, show, time, tip), {t: no, power: 60, flash: .4}, {t: snap, power: 40, flash: 1}, {t: hvor, power: 30}, {t: naar, power: 34}, {t: two, power: 46}, {t: five, power: 50, flash: .3}, {t: pic, power: 30, flash: 1}, {t: wake, power: 60, flash: .4}, {t: fin, power: 24, flash: .5}, {t: hund, power: 44}],
    sfx: [[0, 'growl', 1], [0, 'whoosh', 1], [dog, 'scratch', 1], [eat, 'scratch', 1.2], [eat + .3, 'slurp', 1], ...swings(calm, bank, show, time, tip), [no - .1, 'whoosh', 1], [no, 'punch', 1.2], [snap, 'click', 1.7], [snap + .05, 'ding', .9], [hvor, 'scratch', 1], [naar, 'scratch', 1], [two, 'punch', .9], [two, 'pop', 1], [five, 'punch', 1], [five, 'ding', 1], [tip + .2, 'growl', .4], [pic, 'click', 1.7], [wake, 'horn', .8], [wake, 'growl', 1.2], [fin, 'boing', .9], [hund, 'growl', 1], [hund + .1, 'scratch', 1]],
    camera: t => t < calm ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - eat)), rot: .01 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Tug of war with the only proof.
          const pull = 34 * sin(t * 15), gone = t > eat, u = t - eat; stage(t, 'red', {floor: 1490}); speedLines(t, .4 * exp(-2 * t) + .1, {x: 560, y: 1050, hole: 470}); bikkje(780 + pull * .5, 1490, 1.2, 0, t, {chew: 1, papir: gone ? max(0, 100 - 160 * u) : 0, mad: gone ? 0 : 1});
          hero({t, x: 290 + pull, y: 1150, s: 1.02, rot: gone ? -.16 : -.08 + .03 * sin(t * 15), bulge: 1, look: .8, tilt: .06 * sin(t * 22), feet: stand(), left: gone ? [-196, -190, -.8] : [170, 60, .2], right: gone ? [214, -180 + 14 * sin(t * 20), .7] : [260, 20, .2]});
          if (!gone) layer(520 + pull * .8, 1172, () => { path('M0 -76 H262 V70 H0 L16 48 L0 24 L16 0 L0 -26 L16 -50Z', '#fff', C.ink, 12); flat('KVITTERING', 136, -34, 34, C.ink, {width: 216}); for (const m of [6, 36]) { line(`M30 ${m} H150`, '#8c9bbd', 11); line(`M196 ${m} H240`, C.ink, 11); } }, -.1 + .04 * sin(t * 15)); if (!gone) paw(520 + pull, 1180, .2, 1.05); else spray(u, 740, 1120, 22, {speed: 1100, up: 600, draw: i => box(-18, -12, 36, 24, 3, '#fff', C.ink, 6)}); vignette(.4);
        }],
        [calm, () => {
          // The counter.
          const won = t > no, inn = 400 * (1 - rise(t, calm)); stage(t, won ? 'green' : 'blue', {floor: 1490}); box(480, 1230 + inn, 700, 290, 16, '#6d3a1a', C.ink, 16); box(450, 1190 + inn, 740, 62, 14, '#a86b30', C.ink, 14); layer(960, 1190 + inn, () => { box(-120, -190, 240, 190, 18, '#1b2140', C.ink, 14); box(-90, -164, 180, 84, 10, C.mint, C.ink, 9); flat('KASSE', 0, -122, 44, C.ink); });
          card(720, 820, 590, 300, () => { flat('Original', 0, -62, 74, C.ink, {width: 500}); flat('kvittering', 0, 38, 92, C.ink, {width: 520}); const k = ease(t, no - .05, no + .14); if (k > 0) { line(`M-270 110 L${mix(-270, 270, k)} ${mix(110, -110, k)}`, C.ink, 40); line(`M-270 110 L${mix(-270, 270, k)} ${mix(110, -110, k)}`, C.red, 24); } }, {s: rise(t, calm + .1), rot: -.03 + wobble(t, no, .06)}); if (won) pill('Ikke et krav', 720, 1040, 74, {bg: C.mint, s: rise(t, no)}); buddy(t, no, {wink: no + .5}); vignette(.35);
        }],
        [bank, () => {
          const hv = ease(t, hvor - .05, hvor + .2), nå = ease(t, naar - .05, naar + .2), z = ease(t, show - .1, show + .25), taken = t > snap; stage(t, z > .5 ? 'orange' : taken ? 'teal' : 'violet', {floor: 1490}); const inn = 700 * (1 - rise(t, bank, 13, 8)), f = taken ? exp(-9 * (t - snap)) : 0;
          phone(735, 1040 + inn, mix(1.02, 1.05, z) * (1 - .05 * f), .02 * sin(t * 4), () => { banken(t, hv, nå); if (f > .1) { ctx.globalAlpha = f; box(-254, -406, 508, 828, 0, '#fff'); ctx.globalAlpha = 1; } }); if (hv > .1) pill('HVOR', 935, 975, 46, {bg: C.yellow, s: rise(t, hvor), rot: .06}); if (nå > .1) pill('NÅR', 566, 1158, 46, {bg: C.yellow, s: rise(t, naar), rot: -.05});
          buddy(t, z > .5 ? naar : snap, {inn: inn * .6, wink: naar + .4}); vignette(.35);
        }],
        [time, () => { stage(t, 'blue', {floor: 1490}); row(t, two - .3, 715, 850, 'De fleste ting', '2 år', {w: 610, size: 140}); row(t, five - .3, 715, 1130, 'Skal vare lenge', '5 år', {on: true, w: 610, size: 150}); if (t > five) for (const [i, c] of [[0, '#fff'], [1, '#c9d2e6']]) layer(948, 1164, () => { if (i) return; box(-62, -76, 124, 150, 14, c, C.ink, 11); oval(0, 12, 42, 42, '#8fdcff', C.ink, 10); path(`M-36 ${14 + 5 * sin(t * 12)} q18 -14 36 0 t36 0`, null, C.blue, 9); oval(-34, -52, 8, 8, C.red); oval(-10, -52, 8, 8, C.blue); }, .05 * sin(t * 20), .8 * rise(t, five)); buddy(t, five, {}); vignette(.35); }],
        [tip, () => {
          // Do it while the beast sleeps.
          const up = t > wake, u = t - pic; stage(t, up ? 'red' : 'night', {floor: 1490}); bikkje(800, 1490, 1.12, 0, t, {sleep: up ? 0 : 1, mad: 1, look: -.7}); if (!up) for (let i = 0; i < 3; i++) { const v = (t * .7 + i / 3) % 1; shout('Z', 880 + 90 * v + 20 * sin(v * 9), 960 - 260 * v, 60 + 60 * v, {alpha: min(1, 4 * (1 - v)), fill: '#9cc0ff'}); }
          layer(520, 1450, () => strimmel(0, -20, .8, PI / 2 - .1, 200)); const tip2 = 8 * abs(sin(t * 7)); hero({t, x: 250, y: 1150 - (up ? 40 * exp(-4 * (t - wake)) : tip2), s: .98, turn: .5, look: up ? .9 : .4, bulge: up ? 1 : 0, tilt: up ? .06 * sin(t * 30) : .14, feet: stand(), left: [-150, 90, -.2], right: [220, -10, .3]}); layer(478, 1130 - tip2, () => { box(-60, -104, 120, 196, 22, '#10172e', C.ink, 11); box(-48, -90, 96, 164, 12, '#8fdcff'); oval(-26, -68, 14, 14, '#10172e'); }, .4); paw(446, 1172 - tip2, .3, .9); if (u > 0 && u < .16) glow(520, 1150, 620, '#ffffffff'); vignette(up ? .35 : .6);
        }],
        [fin, () => {
          // Second course.
          const ate = t > hund; stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)); bikkje(770, 1490 + inn, 1.24, 0, t, {chew: ate ? 1 : 0, look: ate ? 0 : -.6}); if (ate) { layer(770, 1200 + inn + 8 * sin(t * 26), () => { box(-130, -60, 260, 130, 26, '#10172e', C.ink, 13); box(-104, -42, 208, 94, 10, '#8fdcff'); line('M-60 -40 L-20 10 L-50 50 M-20 10 L50 -20', '#fff', 7); }, .06 * sin(t * 24)); spray(t - hund, 770, 1200, 16, {speed: 900, up: 400, draw: i => box(-12, -9, 24, 18, 3, i % 2 ? '#8fdcff' : '#10172e', C.ink, 5)}); }
          hero({t, x: 290, y: 1170 + inn, s: .96, turn: .3, look: .8, bulge: ate ? 1 : 0, tilt: ate ? .06 * sin(t * 24) : .07 * sin(t * 6), feet: stand(), left: ate ? [-190, -200, -.8] : [-180, 60, -.3], right: ate ? [210, -196, .8] : [220, -60, .5], front: () => { if (!ate) layer(236, -150, () => { box(-56, -96, 112, 184, 20, '#10172e', C.ink, 11); box(-44, -82, 88, 152, 10, '#8fdcff'); }, .15); }}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'BIKKJA SPISTE DEN!', 540, 350, 110, {fill: C.yellow, rot: -.02}); slam(t, eat, 'Kvitteringen er borte', 540, 478, 86); }],
        [calm, () => { slam(t, calm, 'INGEN PANIKK', 540, 370, 140, {fill: C.yellow}); slam(t, no, 'Du kan klage uten den', 540, 498, 80); note('Kilde: Forbrukerrådet, desember 2026'); }],
        [bank, () => { slam(t, bank, t < show ? 'NETTBANKEN' : 'VIS DETTE:', 540, 370, 148, {fill: C.yellow}); slam(t, t < show ? snap : naar, t < show ? 'Et skjermbilde holder' : 'Hvor og når', 540, 500, 84); note('Eksempel'); }],
        [time, () => { slam(t, time, 'SÅ LENGE KAN DU KLAGE', 540, 380, 96, {fill: C.yellow}); slam(t, five, 'Si fra når du ser feilen', 540, 498, 74); note('Forbrukerkjøpsloven § 27'); }],
        [tip, () => { slam(t, tip, t < wake ? 'TA BILDE!' : 'LØP!', 540, 370, t < wake ? 164 : 220, {fill: C.yellow}); slam(t, pic, t < wake ? 'med en gang' : '', 540, 510, 90); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en som har hund', {size: 136, small: 84})],
      ]);
    },
  };
}});
