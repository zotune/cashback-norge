// 267 · The wheel is there to make you shop. What people say about it is quoted in script.json.
const felt = ['#ff3048', '#ffd83b', '#2f73ff', '#2df29a', '#ff9d1c', '#7434e6', '#ff4a98', '#fffdf4'];
// The prize wheel. rot turns the slices, the pointer stays put.
function hjul(x, y, r, rot, t, {look = 0, mad = 0, tekst = ['-90 %', 'GRATIS', '-70 %', 'VINN', '-80 %', 'MER!', '-50 %', 'IGJEN']} = {}) {
  layer(x, y, () => {
    path(`M-60 ${r * .5} L-190 ${r + 210} H190 L60 ${r * .5}Z`, '#8c0c28', C.ink, 16); oval(0, 0, r + 34, r + 34, '#8c0c28', C.ink, 17);
    layer(0, 0, () => { for (let i = 0; i < 8; i++) { const a = i * PI / 4 - PI / 8, b = a + PI / 4; path(`M0 0 L${r * cos(a)} ${r * sin(a)} A${r} ${r} 0 0 1 ${r * cos(b)} ${r * sin(b)}Z`, felt[i], C.ink, 9); layer(0, 0, () => flat(tekst[i], r * .67, 0, r * .17, [0, 2, 5].includes(i) ? '#fff' : C.ink, {width: r * .5}), i * PI / 4); } }, rot);
    for (let i = 0; i < 16; i++) oval((r + 17) * cos(i * tau / 16), (r + 17) * sin(i * tau / 16), 13, 13, (i + Math.floor(t * 8)) % 2 ? '#fff' : C.yellow, C.ink, 5);
    oval(0, 0, r * .34, r * .34, C.yellow, C.ink, 14); eyes(0, -r * .06, r * .13, r * .085, look, {mad}); path(mad ? `M${-r * .13} ${r * .16} Q0 ${r * .07} ${r * .13} ${r * .16}` : `M${-r * .13} ${r * .1} Q0 ${r * .24} ${r * .13} ${r * .1}`, null, C.ink, 9);
    path(`M-46 ${-r - 78} H46 L0 ${-r + 34}Z`, '#fff', C.ink, 14);
  });
}
const premie = i => layer(0, 0, () => { box(-44, -36, 88, 74, 10, felt[i % 7], C.ink, 9); box(-8, -36, 16, 74, 0, '#fff'); path('M0 -36 C-60 -80 -60 -20 0 -36 C60 -20 60 -80 0 -36Z', '#fff', C.ink, 7); });
const kurv = (x, y, s, rot, draw) => layer(x, y, () => { draw?.(); path('M-330 -300 H-262 L-200 40 H190', null, C.ink, 30); path('M-330 -300 H-262 L-200 40 H190', null, '#c9d2e6', 14); path('M-250 -230 H250 L196 -20 H-212Z', '#ff9d1cd0', C.ink, 14); for (const m of [-130, -20, 90]) line(`M${m} -226 L${m + 10} -26`, C.ink, 9); for (const m of [-150, 150]) oval(m, 86, 40, 40, '#39435f', C.ink, 12); }, rot, s);
turbo({score: 'turbo-3', build({at, duration}) {
  const vant = at('hook', 1), ti = at('hook', 3), hj = at('hjul'), mer = at('hjul', 7), vent = at('vent'), mor = at('vent', 5), lyst = at('lyst'), sjekk = at('lyst', 5), tool = at('tool'), temu = at('tool', 5), fin = at('end'), snu = at('end', 2), bio = at('end', 3);
  return {
    captionY: 1560, captionHide: [[0, hj], [fin, duration]],
    hits: [{t: .02, power: 56, flash: .8}, {t: vant, power: 66, flash: .6}, {t: ti, power: 40}, ...cuts(hj, vent, lyst, tool), {t: mer, power: 60, flash: .4}, {t: mor, power: 44, flash: .3}, {t: sjekk, power: 40, flash: .3}, {t: temu, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: snu, power: 60, flash: .4}],
    sfx: [[0, 'riser', .7], [0, 'punch', .9], [vant, 'bell', 1.2], [vant, 'coins', 1], [ti, 'bell', 1], [ti + .25, 'bell', .9], ...swings(hj, vent, lyst, tool), [hj + .1, 'growl', .9], [mer, 'growl', 1.3], [mer, 'boom', 1], [mor, 'ding', 1.1], [sjekk, 'click', 1.1], [temu, 'kaching', 1.1], [fin, 'swing', .8], [snu, 'boing', 1.2], [snu, 'scratch', .9], [bio, 'ding', .9]],
    camera: t => t < hj ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - vant)), rot: .014 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { stage(t, 'orange', {floor: 1490, speed: 1.1}); hjul(650, 960, 330, 9 * (1 - exp(-1.6 * t)) + t * .5, t); for (let i = 0; i < 10; i++) layer(120 + i * 96, 1470 - 40 * (i % 3), () => premie(i), .1 * sin(i * 3), .9); hero({t, x: 250, y: 1170, s: 1.06, bulge: .7, look: .7, tilt: .08 * sin(t * 14), feet: stand(), ...cheer(t, 210, 212)}); spray(t - vant, 560, 900, 46, {seed: 12, speed: 1500, up: 1000, life: 2.4, draw: confetti}); if (t > ti) badge(870, 1360, 130 * rise(t, ti), .12 * sin(t * 6), C.mint, () => { flat('10.', 0, -24, 116); flat('gang', 0, 60, 50); }); vignette(.3); }],
        [hj, () => { const on = t > mer, k = on ? rise(t, mer) : 0; stage(t, on ? 'red' : 'violet', {floor: 1490}); hjul(720 + (on ? 9 * sin(t * 60) : 0), 1010, 270 + 40 * k, t * 1.4, t, {look: -.8, mad: on ? 1 : 0, tekst: on ? Array(8).fill('KJØP!') : undefined}); hero({t, x: 200, y: 1190, s: .88, bulge: 1, look: .9, tilt: -.08, feet: stand(), left: [-150, 60, -.2], right: on ? [206, 40, .3] : [206, -110, .5], front: () => { if (on) for (let i = 0; i < 3; i++) premieHand(i, t); }}); vignette(.4); }],
        [vent, () => { const on = t > mor, k = on ? rise(t, mor) : 0; box(-200, -200, 1480, 2320, 0, down(0, 1500, on ? '#2ba4f5' : '#141a3a', on ? '#ffe9b0' : '#3a3a7a')); if (on) layer(850, 780 + 160 * (1 - k), () => { for (let i = 0; i < 12; i++) layer(0, 0, () => path('M-16 -122 L0 -180 L16 -122Z', C.yellow, C.ink, 9), i * tau / 12 + t * .5); oval(0, 0, 106, 106, C.yellow, C.ink, 14); eyes(0, -10, 38, 24, 0, {shut: 1}); path('M-34 28 Q0 66 34 28', null, C.ink, 10); }); else { path('M850 660 A120 120 0 1 0 950 850 A96 96 0 0 1 850 660Z', '#fff6c8', C.ink, 13); for (let i = 0; i < 9; i++) oval(80 + i * 110, 640 + 90 * (i % 3), 6, 6, '#fff'); } ground(1490, on ? '#2f8a4a' : '#0c1026'); kurv(740, 1400, 1.06, .01 * sin(t * 6), () => { layer(-90, -260, () => premie(0), -.1, 1.5); layer(60, -270, () => premie(4), .1, 1.6); layer(-10, -330, () => premie(2), .05, 1.3); }); hero({t, x: 210, y: 1180, s: .92, blink: on ? 0 : 1, look: .8, wink: pulse(t, mor + .4, .2), tilt: .05 * sin(t * (on ? 9 : 3)), feet: stand(), left: [-150, 80, -.2], right: on ? [206, -110, .6] : [170, 90, .2]}); if (!on) for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1; flat('Z', 330 + 90 * q, 880 - 230 * q, 50 + 60 * q, '#ffffffd0'); } vignette(.3); }],
        [lyst, () => { const on = t > sjekk; stage(t, 'blue', {floor: 1490}); for (const [i, [n, p]] of [['Butikk 1', '249 kr'], ['Butikk 2', '199 kr'], ['Butikk 3', '129 kr']].entries()) row(t, i ? sjekk + i * .12 : lyst, 735, 830 + i * 244, n, p, {on: i === 2, w: 560, size: 112}); buddy(t, sjekk + .3, {wink: sjekk + .8}); vignette(.35); }],
        [tool, () => { const on = t > temu; stage(t, on ? 'orange' : 'violet', {floor: 1490}); sitePhone(t, 740, 1060, .98, ['Butikker', 'Tilbud'], 0, () => { box(-226, -220, 452, 100, 50, '#fff', C.ink, 9); flat(on ? 'temu' : '', -190, -168, 56, C.ink, {align: 'left'}); if (!on) line(`M-186 -196 V-142`, sin(t * 16) > 0 ? C.ink : '#ffffff00', 7); for (const [i, n] of ['Nettbonus', 'Studentkortet', 'UNiDAYS'].entries()) { const k = on ? rise(t, temu + i * .1) : 0; if (k > .02) layer(0, -30 + i * 160, () => { box(-226, -66, 452, 136, 24, '#fff', C.ink, 9); flat(n, -204, 2, 46, C.ink, {align: 'left', width: 244}); pill('Fordel', 144, 2, 30, {bg: C.mint}); }, 0, k); } }); buddy(t, temu, {wink: temu + .5, look: .8}); vignette(.35); }],
        [fin, () => { const on = t > snu, u = t - snu, inn = 500 * (1 - rise(t, fin)); stage(t, on ? 'red' : 'orange', {floor: 1490, speed: on ? .2 : 1.4}); hjul(735, 1020 + inn, 280, on ? 4 : t * 9, t, {look: -.8, mad: on ? 1 : 0}); if (on) layer(735, 1020, () => { for (const a of [-.6, .6]) layer(0, 0, () => { box(-330, -38, 660, 76, 14, '#c78a48', C.ink, 14); for (const m of [-290, 290]) oval(m, 0, 12, 12, '#39435f', C.ink, 5); }, a); card(0, 0, 360, 130, () => flat('STENGT', 0, 4, 84, C.red, {width: 310}), {r: 14, rot: -.05}); }, 0, rise(t, snu)); hero({t, x: 225, y: 1180 + inn, s: .98, mad: on ? .6 : 0, bulge: on ? 0 : 1, look: .8, tilt: .06 * sin(t * 8) + wobble(t, snu), feet: stand(), left: [-160, 60, -.3], right: [206, on ? -40 : -120 + 40 * sin(t * 20), .5]}); vignette(.35); }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'JEG VANT!', 540, 350, 176, {fill: C.yellow, rot: -.03}); slam(t, .06, t < ti ? 'Igjen!' : 'For tiende gang i dag', 540, 486, t < ti ? 110 : 80); }],
        [hj, () => { slam(t, hj, 'HJULET VIL', 540, 370, 148, {fill: C.yellow}); slam(t, mer, 'at du skal handle mer', 540, 500, 78); }],
        [vent, () => { slam(t, vent, 'LEGG I KURVEN', 540, 370, 122, {fill: C.yellow}); slam(t, mor, 'og vent til i morgen', 540, 490, 84); }],
        [lyst, () => { slam(t, lyst, 'VIL DU HA DEN?', 540, 370, 118, {fill: C.yellow}); slam(t, sjekk, 'Sjekk prisen flere steder', 540, 488, 72); note('Prisene er et eksempel'); }],
        [tool, () => { slam(t, tool, 'TEMU?', 540, 370, 180, {fill: C.yellow}); slam(t, temu, 'Sjekk rabattene først', 540, 502, 82); note('Noen gjelder bare nye kunder eller studenter'); }],
        [fin, () => outro(t, fin, bio, 'SLUTT Å SNURRE!', on(t, snu) ? 'Hjulet tar fri' : 'Bare én gang til', {size: 108, small: 84})],
      ]);
    },
  };
}});
function premieHand(i, t) { layer(206 + (i - 1) * 40, -40 - i * 70, () => premie(i + 2), .1 * sin(t * 9 + i), .8); }
function on(t, at) { return t > at; }
