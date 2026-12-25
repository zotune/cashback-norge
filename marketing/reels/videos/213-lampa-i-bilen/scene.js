// 213 · A light nobody has ever seen before. The rates are Sparebørsen's ordinary ones (script.json).
const glod = (x, y, r, rgb, a, top = -200) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(-200, top, 1480, 2320); };
// The unknown symbol: something between a teapot, a snail and a hat.
const symbol = (x, y, s, col) => layer(x, y, () => { path('M-130 40 C-150 -60 -60 -90 0 -86 C80 -90 130 -50 126 30 L176 -40 L196 -26 L140 86 H-110 Q-130 80 -130 40Z', col, C.ink, 12); path('M-126 0 C-210 -10 -210 80 -120 70', null, C.ink, 40); path('M-126 0 C-210 -10 -210 80 -120 70', null, col, 20); oval(0, -104, 26, 24, col, C.ink, 10); shout('?', 0, 8, 120, {w: 0, fill: C.ink}); }, 0, s);
const oljekanne = (x, y, s, col) => layer(x, y, () => { path('M-150 -10 H40 L150 -70 L170 -40 L70 90 H-110Z', col); path('M-150 0 L-190 -40 L-176 -62 L-120 -10', col); box(-60, -56, 80, 30, 8, col); box(-34, -40, 28, 40, 0, col); path('M178 10 q-26 40 0 54 q26 -14 0 -54Z', col); }, 0, s);
const motor = (x, y, s, col) => layer(x, y, () => { path('M-120 -40 H-70 V-80 H70 V-40 H110 V-10 H140 V-40 H170 V70 H140 V40 H110 V80 H-60 L-100 50 H-120 V80 H-150 V-20 H-120Z', null, col, 24); box(-40, -120, 80, 22, 6, col); line('M0 -100 V-80', col, 20); }, 0, s);
// The view from the driver's seat. on: brightness of the lamp.
function dash(t, on, rgb, draw, {turn = 0} = {}) {
  box(-60, 1040, 1200, 900, [120, 120, 0, 0], '#10172e', C.ink, 18); glod(540, 1120, 620, rgb, .75 * on, 1048); box(240, 1000, 600, 270, 120, '#05081a', C.ink, 17); draw(on);
  for (const x of [120, 960]) { oval(x, 1160, 86, 86, '#05081a', C.ink, 13); for (let i = 0; i < 9; i++) line(`M${x + 62 * cos(2.4 + i * .5)} ${1160 + 62 * sin(2.4 + i * .5)} L${x + 74 * cos(2.4 + i * .5)} ${1160 + 74 * sin(2.4 + i * .5)}`, '#fff', 6); const a = 3 + sin(t * 3 + x) * .8; line(`M${x} 1160 L${x + 56 * cos(a)} ${1160 + 56 * sin(a)}`, C.red, 9); }
  layer(540, 1640, () => { oval(0, 0, 370, 330, null, C.ink, 84); oval(0, 0, 370, 330, null, '#2a2f45', 54); path('M-340 0 Q0 -90 340 0 L130 70 L90 300 H-90 L-130 70Z', '#1b2140', C.ink, 14); oval(0, 60, 84, 84, '#2a2f45', C.ink, 12); heart(0, 60, .34); }, turn);
}
const bremse = (x, y, r, t) => layer(x, y, () => { oval(0, 0, r, r, '#c9d2e6', C.ink, 14); for (let i = 0; i < 10; i++) oval(r * .74 * cos(i * tau / 10), r * .74 * sin(i * tau / 10), r * .07, r * .07, C.ink); oval(0, 0, r * .44, r * .44, '#8c9bbd', C.ink, 11); oval(0, 0, r * .15, r * .15, C.ink); }, t);
const batteri = (x, y, s) => layer(x, y, () => { for (const m of [-80, 80]) box(m - 24, -196, 48, 40, 8, m < 0 ? C.ink : C.red, C.ink, 9); box(-150, -170, 300, 180, 18, '#1b2140', C.ink, 14); box(-150, -170, 300, 56, [18, 18, 0, 0], C.blue, C.ink, 10); flat('−', -80, -60, 90, '#fff'); flat('+', 80, -60, 90, C.red); }, 0, s);
turbo({score: 'turbo-1', build({at, duration}) {
  const lampa = at('hook', 4), red = at('red'), stop = at('red', 3), yel = at('yel'), snart = at('yel', 6), tape = at('tape'), nei2 = at('tape', 4), cash = at('cash'), pct = at('cash', 6), sum = at('sum'), got = at('sum', 4), fin = at('end'), radio = at('end', 4), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, red], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: lampa, power: 60, flash: .4}, ...cuts(red, yel, tape, cash, sum), {t: stop, power: 70, flash: .5}, {t: snart, power: 40}, {t: nei2, power: 56, flash: .4}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: radio, power: 60, flash: .5}],
    sfx: [[0, 'buzz', 1.1], [.02, 'horn', .9], [.45, 'ding', .8], [.9, 'ding', .8], [lampa, 'boing', 1], [lampa, 'punch', 1], ...swings(red, yel, tape, cash, sum), [red + .1, 'buzz', .8], [stop, 'scratch', 1.3], [stop, 'punch', 1.1], [yel + .2, 'ding', .8], [snart, 'pop', 1], [tape + .1, 'saw', .4], [tape, 'horn', .9], [nei2, 'press', 1.2], [nei2, 'boing', .8], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'boing', .9], [radio, 'piano', 1], [radio, 'bell', .9], [bio, 'ding', .9]],
    camera: t => t < red ? {zoom: 1.03 + .16 * exp(-6 * t) + .18 * exp(-6 * abs(t - lampa)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      const blink = f => .55 + .45 * sin(t * f);
      cut(t, [
        [-1, () => { stage(t, 'red', {floor: 0}); hero({t, x: 540, y: 960, s: 1.24, bulge: 1, look: .1 * sin(t * 20), nod: 12, tilt: .06 * sin(t * 13), left: [-240, -60 + 14 * sin(t * 16), -.8], right: [240, -60 - 14 * sin(t * 16), .8]}); dash(t, blink(14), '255,40,80', on => { ctx.globalAlpha *= .55 + .45 * on; symbol(540, 1170, 1.02 + .1 * on, C.red); }, {turn: .06 * sin(t * 9)}); glod(540, 900, 620, '255,40,80', .3 * blink(14)); vignette(.4); }],
        [red, () => { const u = t - stop, k = clamp((t - red) / (stop - red)), x = mix(250, 640, 1 - pow(1 - k, 2)); stage(t, 'red', {floor: 1430}); if (t < stop) speedLines(t, .3, {x: 540, y: 1100, hole: 420}); if (t > stop - .1) { layer(870, 800, () => { let d = ''; for (let i = 0; i < 8; i++) { const a = PI / 8 + i * PI / 4; d += (i ? 'L' : 'M') + 176 * cos(a) + ' ' + 176 * sin(a); } box(-14, 150, 28, 470, 6, '#c9d2e6', C.ink, 10); path(d + 'Z', C.red, '#fff', 18); path(d + 'Z', null, C.ink, 7); flat('STOPP', 0, 6, 104, '#fff', {width: 300}); }, .06 * sin(t * 20) * exp(-4 * max(0, u)), rise(t, stop)); } car(x - 80, 1440, .92, u > 0 ? .08 * exp(-5 * u) : 0, t, {roll: t < stop ? t * 16 : 0, col: '#ffd83b', hi: '#fff3a6', driver: () => hero({t, x: 20, y: -196, s: .52, bulge: 1, look: .6, tilt: .05 * sin(t * 20), left: [-90, 90, 0], right: [150, 60, .2]})}); if (u > 0) { for (let i = 0; i < 6; i++) { const v = (u * 1.6 + i / 6) % 1; oval(150 - 90 * v + i * 30, 1420 - 180 * v, 26 + 60 * v, 26 + 60 * v, `rgba(255,255,255,${.5 * (1 - v)})`); } } layer(300, 760, () => { oval(0, 0, 168, 168, '#05081a', C.ink, 15); glodL(blink(16)); oljekanne(-6, 0, .72, C.red); }, 0, rise(t, red)); vignette(.35); }],
        [yel, () => { stage(t, 'orange', {floor: 1490}); layer(735, 800, () => { oval(0, 0, 210, 210, '#05081a', C.ink, 17); ctx.globalAlpha *= .6 + .4 * blink(9); motor(0, 8, .92, C.yellow); }, 0, rise(t, yel)); if (t > snart - .35) card(735, 1220, 520, 260, () => { flat('Verksted', 0, -50, 66, '#4b5670'); flat('Bestill time', 0, 38, 84, C.ink, {width: 450}); }, {s: rise(t, snart - .35), rot: -.03}); buddy(t, snart, {left: t > snart ? [-160, 80, -.2] : [-160, 80, -.2], right: [214, -90, .4], bulge: 0, wink: snart + .2}); vignette(.35); }],
        [tape, () => {
          const k = ease(t, tape + .1, nei2), nope = t > nei2; stage(t, nope ? 'red' : 'violet', {floor: 0}); hero({t, x: 540, y: 960, s: 1.2, mad: nope ? 0 : 1, bulge: nope ? 1 : 0, look: 0, tilt: .05 * sin(t * 9), left: [-240, 40, -.6], right: [mix(240, 150, k), 90, .3]}); dash(t, blink(14), '255,40,80', () => { symbol(540, 1170, 1.06, C.red); const w = 520 * k; if (k > 0) layer(540, 1160, () => { box(-w / 2, -66, w, 132, 6, '#c9d2e6', C.ink, 12); for (let i = 0; i < w / 60; i++) line(`M${-w / 2 + 30 + i * 60} -60 V60`, '#ffffff70', 8); }, -.07); if (nope) glod(540, 1160, 460, '255,40,80', .5 * blink(20)); }); if (nope) layer(540, 1160, () => { oval(0, 0, 200, 200, null, C.ink, 60); oval(0, 0, 200, 200, null, C.red, 36); line('M-138 -138 L138 138', C.ink, 60); line('M-138 -138 L138 138', C.red, 36); }, 0, rise(t, nei2)); vignette(.4);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '6,4 %', inn => { bremse(590, 1360 + inn, 122, t * 1.4); batteri(850, 1482 + inn, .98); })],
        [sum, () => sumShot(t, sum, got, 'blue', 'Bildeler', '1 500 kr', '96 kr')],
        [fin, () => {
          // All that worry for a song.
          const on = t > radio, b = on ? 40 * abs(sin((t - radio) * 9)) : 0, tl = on ? .16 * sin((t - radio) * 9) : .05; stage(t, on ? 'pink' : 'teal', {floor: 0}); if (on) for (let i = 0; i < 10; i++) { const v = ((t - radio) * .8 + i / 10) % 1; layer(130 + 820 * hash(i + 2), 1240 - 640 * v, () => { oval(-20, 40, 26, 19, C.ink); line('M4 38 V-50 L54 -66 V20', C.ink, 13); oval(34, 22, 26, 19, C.ink); line('M4 -46 L54 -62', C.ink, 22); }, .3 * sin(t * 6 + i), .9, .9, clamp(4 * (1 - v))); } hero({t, x: 540, y: 960 - b, s: 1.2, tilt: tl, blink: on ? 1 : 0, bulge: on ? 0 : 1, left: [-230, on ? -150 : 60, -.8], right: [230, on ? -150 : 60, .8]}); dash(t, on ? .8 : blink(14), on ? '46,242,155' : '255,40,80', () => { symbol(540, 1170, 1.02 + (on ? .1 * abs(sin(t * 9)) : 0), on ? C.mint : C.red); }, {turn: on ? .1 * sin(t * 9) : 0}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Autodoc via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HVA BETYR', 540, 350, 158, {fill: C.yellow, rot: -.02}); slam(t, -.3, 'denne lampa?', 540, 482, 102); }],
        [red, () => { slam(t, red, 'RØD?', 540, 370, 190, {fill: C.yellow}); slam(t, stop, 'Stopp trygt!', 540, 510, 96); note('Følg alltid bilens instruksjonsbok'); }],
        [yel, () => { slam(t, yel, 'GUL?', 540, 370, 190, {fill: C.yellow}); slam(t, snart, 'Sjekk den snart', 540, 510, 90); note('Følg alltid bilens instruksjonsbok'); }],
        [tape, () => slam(t, t < nei2 ? tape : nei2, t < nei2 ? 'PROBLEM LØST?' : 'NEI!', 540, 390, t < nei2 ? 124 : 220, {fill: C.yellow})],
        [cash, () => { slam(t, cash, 'NYE BILDELER', 540, 370, 126, {fill: C.yellow}); slam(t, pct, '6,4 % tilbake', 540, 496, 94); note('Via Sparebørsen, nye kunder. Andre 3,2 %, dekk 0,8 %'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '96 kr til deg', 540, 510, 90); note('Regneeksempel med 6,4 %, nye kunder'); }],
        [fin, () => outro(t, fin, bio, t < radio ? 'OI …' : 'BARE RADIOEN!', t < radio ? '' : 'Skru opp!', {size: t < radio ? 180 : 116, small: 92})],
      ]);
    },
  };
}});
// Red light inside the round lamp, in its own coordinates.
function glodL(a) { oval(0, 0, 150, 150, `rgba(255,40,80,${.35 * a})`); }
