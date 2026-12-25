// 210 · January, four in the afternoon. The rates are Sparebørsen's ordinary ones (script.json).
// Only the whites of the eyes. look follows the noise.
const blikk = (x, y, s, t, {blink = 0, look = 0, col = '#fff'} = {}) => layer(x, y, () => { for (const m of [-1, 1]) { ctx.save(); ctx.translate(m * 74, 0); ctx.scale(1, 1 - .96 * blink); oval(0, 0, 58, 64, col); oval(look * 24, 6, 27, 31, '#05081a'); oval(look * 24 - 9, -6, 9, 9, '#fff'); ctx.restore(); } }, 0, s);
const morke = (a = .9) => box(-200, -200, 1480, 2320, 0, `rgba(4,6,20,${a})`);
function lampe(x, top, y, s, col, on, t, i = 0) {
  layer(x, top, () => { const h = y - top; line(`M0 0 V${h - 90 * s}`, C.ink, 13); if (on) { ctx.globalAlpha *= .5; path(`M${-110 * s} ${h} L${-230 * s} ${h + 520} H${230 * s} L${110 * s} ${h}Z`, '#fff3a6'); ctx.globalAlpha *= 2; } oval(0, h + 14 * s, 46 * s, 46 * s, on ? '#fff3a6' : '#8c9bbd', C.ink, 10); path(`M${-130 * s} ${h} C${-120 * s} ${h - 130 * s} ${120 * s} ${h - 130 * s} ${130 * s} ${h}Z`, col, C.ink, 13); }, .06 * sin(t * 3 + i));
}
const solbriller = tilt => onHead(() => { for (const [x, r] of [[-57, 66], [100, 62]]) { path(`M${x - r * 1.15} ${26 - r * .7} H${x + r * 1.15} L${x + r * .8} ${26 + r * .8} H${x - r * .8}Z`, '#0b0f20', C.ink, 12); line(`M${x - 36} 4 l24 26`, '#ffffffa0', 9); } line('M14 0 H36', C.ink, 16); }, tilt);
turbo({score: 'turbo-0', build({at, duration}) {
  const jeg = at('hook', 4), ouch = at('ouch'), bord = at('ouch', 3), day = at('day'), jan = at('day', 2), fire = at('day', 6), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), code = at('code'), less = at('code', 5), fin = at('end'), bryt = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, ouch], [fin, duration]],
    hits: [{t: .02, power: 30}, {t: jeg, power: 24}, {t: ouch, power: 90, flash: .9}, {t: bord, power: 30}, ...cuts(day, cash, sum, code), {t: jan, power: 30}, {t: fire, power: 50, flash: .4}, {t: pct, power: 60, flash: .8}, {t: got, power: 56, flash: .5}, {t: less, power: 40}, {t: bryt, power: 60, flash: 1}],
    sfx: [[0, 'press', 1.2], [0, 'boom', .8], [.35, 'chirp', .5], [jeg, 'boing', .7], [jeg + .5, 'chirp', .6], [ouch, 'punch', 1.4], [ouch, 'shatter', .7], [ouch + .1, 'boing', 1], ...swings(day, cash, sum, code), [jan, 'pop', .9], [fire, 'bell', 1.1], [fire + .3, 'bell', .8], [pct, 'kaching', 1.2], [pct, 'click', 1.6], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [less, 'slide', .9], [fin, 'chirp', .5], [bryt, 'click', 1.8], [bryt, 'horn', .8], [bryt + .1, 'bell', .9], [bio, 'ding', .9]],
    camera: t => t < day ? {zoom: 1.03 + .1 * exp(-6 * t) + .24 * exp(-6 * abs(t - ouch)), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // First two eyes, then far too many.
          morke(1); halftone('#232e6640', {t}); blikk(540 + 40 * sin(t * 2), 1000 + 12 * sin(t * 5), 2.1, t, {blink: pulse(t, .5, .14) + pulse(t, jeg - .1, .14), look: sin(t * 5)}); const mer = [[190, 720, .8, '#ffe27a'], [870, 740, .95, '#c9ffd9'], [200, 1330, .7, '#ffd0e6'], [850, 1350, 1, '#cfe6ff'], [540, 1420, .55, '#ffe27a']]; for (const [i, [x, y, s, c]] of mer.entries()) { const a = jeg + .12 * i; if (t > a) blikk(x, y, s * rise(t, a), t, {look: x < 540 ? .8 : -.8, col: c, blink: pulse(t, a + .4, .12)}); }
        }],
        [ouch, () => {
          // The little toe finds the furniture.
          const u = t - ouch; stage(t, 'red', {floor: 1490}); morke(.35 * clamp(u * 3)); speedLines(t, .8 * exp(-2 * u) + .15, {x: 600, y: 1240, hole: 330}); box(560, 1080, 560, 60, 14, '#a86b30', C.ink, 17); box(620, 1140, 60, 360, 8, '#8c5426', C.ink, 15); box(980, 1140, 60, 360, 8, '#8c5426', C.ink, 15); const j = abs(sin(t * 10)) * 90; hero({t, x: 330, y: 1130 - j, s: 1.06, bulge: 1, look: .5, rot: -.08, tilt: .12 * sin(t * 24), feet: [[-52, 312, 0], [150, 210, -.6]], left: [-210, -150 + 20 * sin(t * 30), -.8], right: [170, 170, .4]}); layer(500, 1330 - j, () => { for (let i = 0; i < 7; i++) line(`M${70 * cos(i * .9)} ${70 * sin(i * .9)} L${(110 + 20 * sin(t * 30 + i)) * cos(i * .9)} ${(110 + 20 * sin(t * 30 + i)) * sin(i * .9)}`, C.yellow, 15); }); bang(u, 590, 1400, 330, C.yellow); if (t > bord) shout('BORD', 850, 1000, 110, {rot: .06, sx: rise(t, bord)}); vignette(.4);
        }],
        [day, () => {
          stage(t, 'night', {floor: 1490}); box(470, 590, 540, 460, 16, '#fff', C.ink, 16); box(498, 618, 484, 404, 6, '#070b20'); for (let i = 0; i < 12; i++) oval(520 + 440 * hash(i), 640 + 360 * hash(i + 20), 4, 4, '#fff'); line('M740 618 V1022 M498 820 H982', '#fff', 18); almanac(610, 1300, .66 * rise(t, jan), -.05, 'JANUAR', 8); if (t > fire - .3) layer(880, 1290, () => { oval(0, 0, 150, 150, '#fff', C.ink, 17); for (let i = 0; i < 12; i++) line(`M${118 * sin(i * tau / 12)} ${-118 * cos(i * tau / 12)} L${(i % 3 ? 130 : 100) * sin(i * tau / 12)} ${-(i % 3 ? 130 : 100) * cos(i * tau / 12)}`, C.ink, 9); const h = 4 * tau / 12; line(`M0 0 L${70 * sin(h)} ${-70 * cos(h)}`, C.ink, 19); line(`M0 0 V-104`, C.red, 11); oval(0, 0, 13, 13, C.ink); }, .05 * sin(t * 20) * exp(-3 * max(0, t - fire)), rise(t, fire - .25)); buddy(t, 1e9, {bulge: t > fire ? 1 : 0, left: [-190, -150, -.7], right: [206, -150, .7]}); vignette(.45);
        }],
        [cash, () => {
          rateShot(t, cash, pct, 'night', '5,6 %', (inn, on) => { for (const [i, [x, y, c]] of [[560, 700, C.red], [735, 640, C.mint], [910, 700, C.blue]].entries()) if (!on) lampe(x, 0, y - inn + 180, .86, c, false, t, i); if (on) for (const [i, [x, c]] of [[500, C.red], [970, C.blue]].entries()) lampe(x, 0, 660, .7, c, true, t, i); }, {y: 1010, front: () => t > pct && solbriller(sway(t))});
        }],
        [sum, () => sumShot(t, sum, got, 'blue', 'Lamper', '2 000 kr', '112 kr', {front: () => solbriller(sway(t))})],
        [code, () => { stage(t, 'orange', {floor: 1490}); row(t, code - .2, 735, 850, 'Uten rabattkode', '5,6 %', {on: true, w: 570, size: 138}); row(t, less, 735, 1130, 'Med rabattkode', '3,5 %', {w: 570, size: 138}); buddy(t, 1e9, {right: [206, t > less ? 0 : -90, .3], look: .7, front: () => solbriller(sway(t))}); vignette(.35); }],
        [fin, () => {
          // They were here the whole time.
          const on = t > bryt; if (!on) { morke(1); blikk(330, 1050, 1.3, t, {look: .9}); layer(760, 1080, () => { box(-70, -100, 140, 200, 20, '#39435f', '#5d6a8c', 9); }); return; }
          const u = t - bryt; stage(t, 'pink', {floor: 1490}); for (const [i, [x, c]] of [[140, C.red], [540, C.yellow], [940, C.mint]].entries()) lampe(x, 0, 690, .7, c, true, t, i); for (const [i, [x, y, s]] of [[150, 1230, .66], [930, 1230, .66], [330, 1190, .74], [760, 1190, .74]].entries()) hero({t, x, y: y - 40 * abs(sin(t * 8 + i)), s, flip: x > 540 ? -1 : 1, tilt: .1 * sin(t * 8 + i), feet: stand(), ...cheer(t + i, 210, 190), front: () => i > 1 ? kidCap(t, .1 * sin(t * 8 + i)) : i ? granny(.1 * sin(t * 8 + i)) : null}); party(u, 540, 1050); hero({t, x: 540, y: 1190, s: 1, bulge: u < .5 ? 1 : 0, tilt: .06 * sin(t * 7), feet: stand(), left: [-196, 40, -.3], right: [216, -170, .5], front: () => u > .5 && solbriller(.06 * sin(t * 7))}); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      ad('Lampegiganten via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HVEM SLO AV', 540, 356, 142, {fill: C.yellow, rot: -.02}); slam(t, -.3, 'LYSET?', 540, 506, 150); }],
        [ouch, () => slam(t, ouch, 'AU!', 540, 420, 260, {fill: C.yellow, rot: -.05})],
        [day, () => { slam(t, day, 'DET ER JANUAR', 540, 370, 124, {fill: C.yellow}); slam(t, fire, 'Klokka fire på dagen!', 540, 494, 80); }],
        [cash, () => { slam(t, cash, 'NYE LAMPER', 540, 370, 140, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 500, 94); note('Via Sparebørsen, uten rabattkode'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '112 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [code, () => { slam(t, code, 'HAR DU KODE?', 540, 370, 128, {fill: C.yellow}); slam(t, less, 'Regn ut hva som lønner seg', 540, 494, 66); }],
        [fin, () => outro(t, fin, bio, t < bryt ? 'HVOR ER DEN?' : 'DER!', t < bryt ? '' : 'Dere var her hele tiden?', {size: t < bryt ? 124 : 180, small: 70})],
      ]);
    },
  };
}});
