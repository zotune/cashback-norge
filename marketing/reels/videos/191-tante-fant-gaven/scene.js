// 191 · The gift with a card on it. Every price here is an example.
function vasen(x, y, s, rot, t, {sad = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) line(`M${m * 100} -130 q${m * 100} 0 ${m * 90} 90 q${m * -4} 70 ${m * -70} 70`, C.ink, 44); for (const m of [-1, 1]) line(`M${m * 100} -130 q${m * 100} 0 ${m * 90} 90 q${m * -4} 70 ${m * -70} 70`, '#ff8a00', 22);
    path('M-70 -230 H70 L50 -170 Q170 -110 150 50 Q130 180 70 190 H-70 Q-130 180 -150 50 Q-170 -110 -50 -170Z', '#8fd14f', C.ink, 15); path('M-148 20 Q0 90 148 20 L140 90 Q0 150 -140 90Z', '#ff5f98', C.ink, 9); for (let i = 0; i < 6; i++) oval(-100 + i * 40, 88 + 14 * sin(i * 2), 12, 12, C.yellow, C.ink, 5); box(-86, -252, 172, 40, 16, '#7434e6', C.ink, 12);
    for (const [a, b, r] of [[-62, -70, 32], [62, -70, 32], [0, -124, 24]]) { oval(a, b, r, r * 1.1, '#fff', C.ink, 9); oval(a + r * .3 * sin(t * 4 + a), b + 4, r * .42, r * .46, C.ink); } path(sad ? 'M-46 6 Q0 -28 46 6' : 'M-50 -18 Q0 30 50 -18Z', sad ? null : C.wine, C.ink, 9);
  }, rot, s);
}
const gavekort2 = (x, y, s, rot) => layer(x, y, () => { line('M-150 -40 Q-210 -110 -170 -170', C.red, 9); box(-150, -86, 320, 180, 14, '#fff', C.ink, 12); box(-126, -62, 272, 132, 8, '#ffe1ec'); flat('Klem fra', 10, -28, 50, C.ink, {width: 250}); flat('TANTE ♥', 10, 32, 60, C.red, {width: 250}); }, rot, s);
const hatten = tilt => onHead(() => { oval(18, -128, 236, 46, '#e5287d', C.ink, 14); path('M-110 -134 Q-104 -280 18 -286 Q140 -280 146 -134 Q18 -96 -110 -134Z', '#ff4a98', C.ink, 14); path('M-112 -152 Q18 -112 148 -152 L144 -188 Q18 -150 -108 -188Z', C.yellow, C.ink, 9); for (let i = 0; i < 5; i++) oval(-70 + 26 * cos(i * 1.257), -206 + 26 * sin(i * 1.257), 20, 20, '#fff', C.ink, 7); oval(-70, -206, 14, 14, C.yellow, C.ink, 6); for (const [x, y] of [[-57, 26], [100, 24]]) for (const q of [-.6, 0, .6]) line(`M${x + 56 * sin(q)} ${y - 58 * cos(q)} l${26 * sin(q)} ${-26 * cos(q)}`, C.ink, 9); path('M-10 88 Q24 72 62 84 Q50 122 26 122 Q0 120 -10 88Z', null, '#e5287d', 13); }, tilt);
const perler = () => { for (let i = 0; i < 9; i++) { const a = PI * (i + .5) / 9; oval(96 * cos(a), 24 + 74 * sin(a), 17, 17, '#fff', C.ink, 7); } };
const tante = (t, p) => hero({t, feet: stand(), left: [-92, 118, .4], right: [92, 130, -.4], ...p, front: () => { perler(); hatten(p.tilt ?? 0); p.front?.(); }});
const annonse = (t, price) => { box(-254, -406, 508, 128, 0, '#0063fb'); flat('Til salgs', 0, -318, 50, '#fff'); box(-220, -272, 440, 380, 24, '#dce8ff', C.ink, 8); vasen(0, -66, .72, .04 * sin(t * 5), t); flat('Flott vase', 0, 156, 62, C.ink, {width: 420}); flat('Helt ny. Aldri brukt.', 0, 222, 38, '#4d587a', {width: 430}); box(-190, 270, 380, 108, 26, C.yellow, C.ink, 9); flat(price, 0, 326, 70, C.ink, {width: 340}); };
turbo({score: 'turbo-3', build({at, duration}) {
  const fant = at('hook', 1), finn = at('hook', 5), why = at('why'), kort = at('why', 5), price = at('price'), hm = at('price', 5), ny = at('price', 8), check = at('check'), shop = at('check', 6), cheap = at('check', 11), tool = at('tool'), list = at('tool', 1), many = at('tool', 5), fin = at('end'), hide = at('end', 9);
  return {
    captionY: 1560, captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: fant, power: 40, flash: .4}, {t: finn, power: 60, flash: .4}, ...cuts(why, price, check, tool), {t: kort, power: 60, flash: .5}, {t: hm, power: 24}, {t: ny, power: 30}, {t: shop, power: 44, flash: .3}, {t: cheap, power: 60, flash: .5}, {t: list, power: 24}, {t: many, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: hide, power: 36}],
    sfx: [[0, 'whoosh', 1], [0, 'piano', .8], [fant, 'boom', .9], [finn, 'piano', 1.1], [finn, 'punch', .8], ...swings(why, price, check, tool), [kort - .1, 'whoosh', 1], [kort, 'horn', .9], [kort, 'boing', .8], [hm, 'click', 1.4], [hm + .15, 'click', 1.4], [ny, 'pop', 1], [shop, 'ding', 1], [cheap, 'buzz', .8], [cheap, 'punch', 1], [list, 'pop', 1], [list + .2, 'pop', 1], [many, 'ding', 1.1], [fin, 'boing', .9], [hide, 'slide', 1], [hide + .25, 'pop', 1]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .14 * exp(-6 * abs(t - finn)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // She is right behind you.
          const k = rise(t, fant, 13, 8); stage(t, t > finn ? 'red' : 'night', {floor: 1490}); if (t > finn) speedLines(t, .6 * exp(-2 * (t - finn)) + .12, {x: 540, y: 950, hole: 480});
          tante(t, {x: mix(1000, 820, k), y: 1120, s: 1.12, flip: -1, mad: 1, tilt: .03 * sin(t * 26)}); phone(520, 1130, .86, -.05 + .015 * sin(t * 20), () => annonse(t, '200 kr')); hero({t, x: 210, y: 1190, s: .94, bulge: 1, look: t > finn ? .9 : -.3, tilt: .06 * sin(t * 24), feet: stand(), left: [-170, 70, -.3], right: [156, 40, .3], front: () => onHead(() => { for (let i = 0; i < 3; i++) { const v = (t * 1.4 + i / 3) % 1; path(`M${-130 + i * 30} ${-90 + 170 * v} q-18 30 0 42 q18 -12 0 -42Z`, '#7fd4ff', C.ink, 5); } }, .06 * sin(t * 24))}); vignette(.45);
        }],
        [why, () => {
          const on = t > kort; stage(t, on ? 'orange' : 'violet', {floor: 1490}); vasen(730, 1210, 1.42 * (on ? 1 + wobble(t, kort, .06) : 1), .03 * sin(t * 6), t, {sad: 1}); if (on) { const k = rise(t, kort, 13, 7); gavekort2(mix(840, 730, k), mix(1000, 1330, k), 1.25 * k, -.08 + .05 * sin(t * 9)); } hero({t, x: 190, y: 1190, s: .88, bulge: on ? 1 : 0, turn: .3, look: .8, tilt: .05 * sin(t * 20), feet: stand(), left: on ? [-60, -130, .6] : [-160, 70, -.2], right: on ? [130, -140, -.5] : [210, 10, .4]}); vignette(.35);
        }],
        [price, () => {
          stage(t, 'blue', {floor: 1490}); vasen(735, 1310, .9, .04 * sin(t * 5), t); const k = Math.floor(t * 11), v = t > ny ? '? kr' : [200, 450, 90, 700, 1200, 350][k % 6] + ' kr'; card(735, 820, 520, 240, () => flat(v, 0, 6, 136, C.ink, {width: 450}), {s: rise(t, price) * (1 + wobble(t, ny, .08)), rot: .05 * sin(t * 6), fill: C.yellow}); for (let i = 0; i < 3; i++) shout('?', 480 + i * 240, 1010 + 26 * sin(t * 5 + i * 2), 110, {rot: .3 * sin(t * 4 + i), fill: '#fff'}); buddy(t, 1e9, {left: [-150, 90, -.2], right: [92, -30, -.7], tilt: .15 + .05 * sin(t * 6), look: 0}); vignette(.35);
        }],
        [check, () => { const bad = t > cheap; stage(t, bad ? 'red' : 'teal', {floor: 1490}); row(t, check + .1, 715, 850, 'Du tar', '200 kr', {w: 610, size: 132}); row(t, shop - .1, 715, 1130, 'Butikken tar', '799 kr', {on: true, w: 610, size: 132}); if (bad) stamp(t, cheap, 'FOR BILLIG!', 735, 990, 104, {rot: -.1, width: 560}); buddy(t, 1e9, {bulge: bad ? 1 : 0, ...(bad ? {left: [-60, -140, .6], right: [120, -150, -.6], tilt: .06 * sin(t * 24)} : {})}); vignette(.35); }],
        [tool, () => {
          const won = t > many, inn = 700 * (1 - rise(t, tool, 13, 8)); stage(t, won ? 'green' : 'violet', {floor: 1490}); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4), () => { vasen(0, -210, .42, .05 * sin(t * 5), t); for (const [i, [n, p]] of [['Butikk A', '899 kr'], ['Butikk B', '849 kr'], ['Butikk C', '799 kr']].entries()) { const a = list + i * .18, y = -40 + i * 134; if (t > a) layer(0, y, () => { box(-216, -56, 432, 112, 20, won && i === 2 ? C.mint : '#fff', C.ink, 10); flat(n, -194, 2, 38, C.ink, {align: 'left', width: 180}); flat(p, 198, 2, 50, C.ink, {align: 'right', width: 200}); }, 0, rise(t, a) * (won && i === 2 ? 1 + .05 * exp(-6 * (t - many)) : 1)); } }); pill('Eksempel', 735, 1444, 38, {bg: C.paper}); buddy(t, many, {inn: inn * .6, wink: many + .5}); vignette(.35);
        }],
        [fin, () => {
          // Nobody here.
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), k = rise(t, hide, 14, 9); tante(t, {x: 270, y: 1170 + inn, s: .98, mad: 1, turn: .4, tilt: .05 * sin(t * 4), left: [-100, 118, .4], right: [t > hide ? 230 : 92, t > hide ? -30 : 130, t > hide ? .5 : -.4]}); const y = mix(1110, 1330, k); hero({t, x: 790, y: y + inn, s: .82, flip: -1, bulge: 1, look: .6, tilt: .05 * sin(t * 22), left: [-170, -60, -.4], right: [170, -60, .4]}); parcel(790, 1490 + inn, .82, .5 + .2 * k, {text: 'Ikke her'}); if (k > .5) for (const m of [-1, 1]) paw(790 + m * 120, 1246 + inn, m * .2, .85); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'TANTE FANT DEN!', 540, 350, 124, {fill: C.yellow, rot: -.02}); slam(t, finn, 'Gaven lå på FINN', 540, 474, 90); }],
        [why, () => { slam(t, why, 'JEG GLEMTE', 540, 370, 154, {fill: C.yellow}); slam(t, kort, 'Kortet satt på!', 540, 504, 96); }],
        [price, () => { slam(t, price, 'HVA SKAL DU TA?', 540, 370, 122, {fill: C.yellow}); slam(t, ny, 'Gaven er jo helt ny', 540, 496, 84); }],
        [check, () => { slam(t, check, 'SJEKK FØRST', 540, 380, 140, {fill: C.yellow}); slam(t, shop, 'Hva tar butikken?', 540, 506, 86); note('Eksempelpriser'); }],
        [tool, () => { slam(t, tool, 'VI VISER PRISEN', 540, 370, 122, {fill: C.yellow}); slam(t, many, 'hos flere butikker', 540, 496, 84); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en som blir tatt', {size: 136, small: 84})],
      ]);
    },
  };
}});
