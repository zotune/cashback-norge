// 248 · Garden furniture with wings. The number of claims is one insurer's own, the rate is Sparebørsen's (script.json).
// Its middle is at the origin. nett: with the safety net.
function trampoline(x, y, s, rot, t, {nett = 1, face = 0, look = 0, dun = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-220, -80, 80, 220]) { line(`M${m} 20 V150`, C.ink, 32); line(`M${m} 20 V146`, '#8c9bbd', 15); }
    if (nett) { for (const m of [-250, -90, 90, 250]) { line(`M${m} 0 V-330`, C.ink, 24); line(`M${m} 0 V-330`, '#c9d2e6', 9); } path('M-250 -320 Q0 -290 250 -320 V-10 H-250Z', '#ffffff30'); for (let i = 1; i < 9; i++) line(`M${-250 + i * 56} -312 V-10`, '#ffffff90', 5); for (let i = 1; i < 6; i++) line(`M-250 ${-i * 56} H250`, '#ffffff90', 5); }
    oval(0, 0, 290, 66, C.blue, C.ink, 17); oval(0, dun * 6 - 4, 220, 42, '#1b2140', C.ink, 9); if (dun) oval(0, 10 + dun * 10, 120, 22, '#39435f');
    if (face) { eyes(0, 46, 56, 34, look); }
  }, rot, s);
}
const storm = (t, k = 1) => { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#1a2350', '#5d6a8c')); for (let i = 0; i < 6; i++) { const x = ((i * 290 + t * 520) % 1700) - 300, y = 560 + 90 * hash(i + 3) + 60 * (i % 2); for (const [a, b, r] of [[-80, 10, 66], [0, -24, 92], [90, 8, 70]]) oval(x + a, y + b, r, r * .78, i % 2 ? '#39435f' : '#4b5670'); } ctx.globalAlpha = .7; for (let i = 0; i < 46 * k; i++) { const q = (hash(i) + t * 1.9) % 1, x = hash(i + 50) * 1500 - 300 + 420 * q, y = 500 + 1100 * q; line(`M${x} ${y} l34 74`, '#bfe3ff', 7); } ctx.globalAlpha = 1; box(-200, 1490, 1480, 700, 0, '#1f7a3f', C.ink, 13); };
const blad = (t, n = 9) => { for (let i = 0; i < n; i++) { const q = (hash(i + 9) + t * .9) % 1; layer(-120 + 1350 * q, 760 + 620 * hash(i + 20) + 60 * sin(t * 6 + i), () => path('M-26 0 Q0 -28 30 0 Q0 28 -26 0Z', i % 2 ? C.orange : '#d8a13a', C.ink, 7), t * 8 + i); } };
// The neighbour: grey moustache and a hat.
const nabo = tilt => onHead(() => { path('M16 84 C-20 52 -96 60 -124 114 C-76 128 -20 122 16 98 C52 122 110 128 156 108 C128 58 52 50 16 84Z', '#c9d2e6', C.ink, 11); path('M-130 -120 C-130 -260 170 -266 172 -124Z', '#4f7a3a', C.ink, 13); path('M-196 -108 Q20 -170 240 -112 Q20 -92 -196 -108Z', '#3c5f2c', C.ink, 13); }, tilt);
const plugg = (x, y, s, k) => layer(x, y - 170 * (1 - k), () => { path('M-20 -150 H20 L10 90 L0 124 L-10 90Z', '#c9d2e6', C.ink, 12); box(-52, -178, 104, 40, 14, C.yellow, C.ink, 12); }, 0, s);
turbo({score: 'turbo-0', build({at, duration}) {
  const min_ = at('hook', 2), fl = at('hook', 4), bil = at('bil'), nb = at('bil', 6), fact = at('fact'), hund = at('fact', 4), tip = at('tip'), godt = at('tip', 3), cash = at('cash'), pct = at('cash', 6), sum = at('sum'), got = at('sum', 5), fin = at('end'), gi = at('end', 3), bio = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, bil], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: min_, power: 34}, {t: fl, power: 60, flash: .5}, ...cuts(bil, fact, tip, cash, sum), {t: bil + .12, power: 70}, {t: nb, power: 40}, {t: hund, power: 60, flash: .4}, {t: godt, power: 56, flash: .2}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: gi, power: 36}],
    sfx: [[0, 'thunder', 1.2], [0, 'whoosh', 1.1], [.5, 'whoosh', .9], [fl, 'thunder', 1], [fl, 'boing', 1], ...swings(bil, fact, tip, cash, sum), [bil + .12, 'boom', 1.2], [bil + .15, 'shatter', .8], [nb, 'horn', .9], [hund, 'punch', 1.1], [hund, 'whoosh', .9], [godt, 'press', 1.2], [godt + .16, 'press', 1.1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'boing', 1.1], [fin + .7, 'boing', 1], [gi, 'boing', 1], [bio, 'ding', .9]],
    camera: t => t < bil ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - fl)), rot: .02 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Holding on to one leg of it.
          storm(t); blad(t); const y = 950 + 36 * sin(t * 6), r = -.2 + .07 * sin(t * 5); trampoline(620, y, 1.12, r, t, {face: 0}); hero({t, x: 385, y: y + 370, s: .86, rot: .5 + .16 * sin(t * 9), bulge: 1, look: .6, tilt: .1 * sin(t * 15), feet: stand(), left: [-196, -236, -.5], right: [206, -262, .5]}); box(760, 1330, 34, 170, 8, '#a86b30', C.ink, 12); box(890, 1330, 34, 170, 8, '#a86b30', C.ink, 12); box(700, 1360, 420, 34, 8, '#c98a55', C.ink, 12); vignette(.4);
        }],
        [bil, () => {
          const ned = 1 - exp(-12 * max(0, t - bil)), inn = t > nb; box(-200, -200, 1480, 2320, 0, down(0, 1300, '#5d8fc4', '#d9f3ff')); box(-200, 1490, 1480, 700, 0, '#39435f', C.ink, 13); car(700, 1500, .96, .02 * sin(t * 20) * exp(-3 * (t - bil)), t, {col: C.red, hi: '#ff8f9f'}); trampoline(690, 1010 - 600 * (1 - ned), .92, .12 * ned + .02 * sin(t * 9), t, {nett: 1}); for (let i = 0; i < 5; i++) layer(480 + i * 110, 1120 - 40 * abs(sin(t * 5 + i)), () => path('M-20 -24 L26 -8 L-4 30Z', '#e6f6ff', C.ink, 7), i + t * 2);
          if (inn) { const k = rise(t, nb), tl = .08 * sin(t * 14); hero({t, x: 900, y: 1290 + 500 * (1 - k), s: .74, mad: 1, look: -.8, tilt: tl, feet: stand(), left: [-200, -170 + 24 * sin(t * 16), -.8], right: [200, -170 - 24 * sin(t * 16), .8], front: () => nabo(tl)}); } buddy(t, 1e9, {bulge: 1, look: .8, left: [-196, -150 + 20 * sin(t * 14), -.7], right: [206, -150 - 20 * sin(t * 14), .7]}); vignette(.35);
        }],
        [fact, () => {
          const on = t > hund; storm(t, .6); for (let i = 0; i < 9; i++) { const q = (i / 9 + t * .32) % 1; trampoline(-250 + 1580 * q, 780 + 90 * (i % 4) + 40 * sin(t * 5 + i), .34, .3 * sin(t * 4 + i), t, {nett: i % 2}); } if (on) { card(700, 1290, 620, 330, () => { flat('nesten', 0, -100, 58, '#4b5670'); flat('100', 0, 26, 230, C.red); }, {s: rise(t, hund), rot: -.03 + .01 * sin(t * 5)}); } buddy(t, 1e9, {bulge: 1, look: .6 * sin(t * 5), left: [-170, -40, -.4], right: [180, -120, .4]}); vignette(.4);
        }],
        [tip, () => {
          const on = t > godt; stage(t, 'green', {floor: 1490}); trampoline(740, 1290, 1.02, on ? .006 * sin(t * 30) : .06 * sin(t * 9), t, {face: 0}); for (const [i, x] of [515, 660, 822, 965].entries()) { const k = on ? 1 - exp(-18 * max(0, t - godt - i * .08)) : 0; line(`M${x} ${1370} L${x + (i < 2 ? -44 : 44)} ${1450 - 90 * (1 - k)}`, C.ink, 22); line(`M${x} ${1370} L${x + (i < 2 ? -44 : 44)} ${1450 - 90 * (1 - k)}`, C.yellow, 9); plugg(x + (i < 2 ? -44 : 44), 1560, .8, k); } buddy(t, godt, {wink: godt + .6}); vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'sky', '5,6 %', (inn, on) => { trampoline(740, 1330 + inn, .98, 0, t, {nett: 0, dun: on ? abs(cos(t * 6)) : 0}); if (!on) shout('?', 740, 1090, 330, {fill: C.yellow, rot: .08 * sin(t * 7)}); }, {y: 850, r: 250})],
        [sum, () => sumShot(t, sum, got, 'violet', 'Trampoline', '3 000 kr', '168 kr')],
        [fin, () => {
          const inn = 500 * (1 - rise(t, fin)), h = abs(sin(t * 4.4)), on = t > gi, tl = .1 * sin(t * 8.8); box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#d9f3ff')); box(-200, 1490, 1480, 700, 0, '#2ea84f', C.ink, 12); for (let i = 0; i < 12; i++) box(-60 + i * 104, 1230, 78, 270, 12, '#fff', C.ink, 11); box(-200, 1290, 1480, 34, 0, '#e3e8f3', C.ink, 9);
          hero({t, x: 725, y: 1160 - 240 * h + inn, s: .7, tilt: tl, rot: tl, blink: 1, feet: stand(-30), ...cheer(t, 230, 206), front: () => nabo(tl)}); trampoline(725, 1440 + inn, 1.05, 0, t, {nett: 0, dun: 1 - h}); hero({t, x: 200, y: 1200 + inn, s: .9, mad: on ? 1 : 0, look: .8, tilt: .05 * sin(t * 8), feet: stand(), left: [-160, 90, -.2], right: [210, on ? -100 + 26 * sin(t * 15) : 20, .4]}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('North Trampoline via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'STOPP DEN!', 540, 350, 156, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Trampolinen flyr', 540, 484, 96); }],
        [bil, () => { slam(t, bil, 'BONK!', 540, 370, 186, {fill: C.yellow}); slam(t, nb, 'Bilen til naboen', 540, 508, 92); }],
        [fact, () => { slam(t, fact, 'FLYR HVERT ÅR', 540, 370, 122, {fill: C.yellow}); slam(t, hund, 'nesten 100 saker', 540, 494, 92); note('Hos ett forsikringsselskap, Fremtind'); }],
        [tip, () => { slam(t, tip, 'FEST DEN GODT', 540, 370, 128, {fill: C.yellow}); slam(t, godt, 'før stormen kommer', 540, 492, 82); }],
        [cash, () => { slam(t, cash, 'TRENGER DU NY?', 540, 370, 116, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 494, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '168 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [fin, () => outro(t, fin, bio, 'GI DEN TILBAKE!', 'Han nekter', {size: 108, small: 88})],
      ]);
    },
  };
}});
