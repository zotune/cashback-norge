// 183 · The red button. The law (angrerettloven §§ 21, 22, 24 and 25) is linked in script.json.
function knapp(x, y, s, t, {down = 0, face = 0} = {}) {
  layer(x, y, () => { path('M-190 40 L-226 330 H226 L190 40Z', '#39435f', C.ink, 16); for (let i = -2; i < 3; i++) path(`M${i * 84 - 24} 250 L${i * 84 + 24} 250 L${i * 84 + 4} 320 L${i * 84 - 44} 320Z`, C.yellow); path('M-190 40 L-226 330 H226 L190 40Z', null, C.ink, 16); oval(0, 34, 216, 60, '#c9d2e6', C.ink, 16); const d = 92 * (1 - down * .75); path(`M-166 24 V${-d} A166 96 0 0 1 166 ${-d} V24 A166 46 0 0 1 -166 24Z`, '#c8143c', C.ink, 16); oval(0, -d, 166, 92, '#ff3048', C.ink, 13); oval(-54, -d - 34, 50, 20, '#ffffff80'); if (face) { eyes(0, -d + 2, 58, 34, .4 * sin(t * 5)); path(`M-32 ${-d + 46} Q0 ${-d + 82} 32 ${-d + 46}Z`, C.wine, C.ink, 9); } }, 0, s);
}
function klokke(x, y, s, t, run = 1) { layer(x, y, () => { box(-22, -196, 44, 50, 8, '#8c9bbd', C.ink, 11); oval(0, 0, 158, 158, '#8c9bbd', C.ink, 15); oval(0, 0, 124, 124, '#fff', C.ink, 9); for (let i = 0; i < 12; i++) line(`M${100 * cos(i * 6.2832 / 12)} ${100 * sin(i * 6.2832 / 12)} L${114 * cos(i * 6.2832 / 12)} ${114 * sin(i * 6.2832 / 12)}`, C.ink, 9); layer(0, 0, () => line('M0 16 V-88', C.red, 14), run * t * 5); oval(0, 0, 15, 15, C.ink); }, .05 * sin(t * 16) * run, s); }
turbo({score: 'turbo-0', build({at, duration}) {
  const red = at('hook', 4), press = at('press'), regret = at('press', 3), rule = at('rule'), can = at('rule', 5), days = at('rule', 8), start = at('start'), land = at('start', 4), extra = at('extra'), tolv = at('extra', 9), but = at('but'), pay = at('but', 5), fin = at('end'), hug = at('end', 3);
  return {
    captionY: 1560,
    captionHide: [[0, rule], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .7}, {t: red, power: 40, flash: .3}, {t: press, power: 90, flash: 1}, {t: regret, power: 50}, {t: rule, power: 14, flash: .4}, {t: days, power: 64, flash: .6}, {t: start, power: 14, flash: .4}, {t: land, power: 60, flash: .4}, {t: extra, power: 14, flash: .4}, {t: tolv, power: 64, flash: .6}, {t: but, power: 14, flash: .4}, {t: pay, power: 44, flash: .3}, {t: fin, power: 24, flash: .5}, {t: hug, power: 24}],
    sfx: [[0, 'horn', .9], [.3, 'riser', .9], [red, 'buzz', .8], [press - .1, 'boing', .9], [press, 'click', 1.6], [press, 'boom', 1.3], [press + .06, 'shatter', .9], [press + .3, 'horn', .9], [regret, 'thunder', .6], [rule, 'swing', .6], [days, 'punch', 1.1], [days, 'bell', 1], [start, 'swing', .6], [land, 'boom', .9], [land + .15, 'click', 1.4], [land + .5, 'click', 1.1], [land + .85, 'click', 1.1], [extra, 'swing', .6], [tolv, 'horn', 1], [tolv, 'punch', 1], [but, 'scratch', .8], [pay, 'coins', 1], [fin, 'boing', .9], [hug, 'bell', .8]],
    camera: t => t < press ? {zoom: 1.04 + .16 * exp(-6 * t) + .09 * ease(t, .3, press), rot: .006 * sin(t * 14)} : t < rule ? {zoom: 1.08 + .1 * exp(-3 * (t - press)), rot: .03 * sin(t * 22) * exp(-1.4 * (t - press))} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The paw knows it is wrong.
          stage(t, sin(t * 12) > 0 ? 'red' : 'pink', {floor: 1490}); glow(700, 1080, 520, '#ff304890'); knapp(715, 1170, 1.16, t);
          const near = ease(t, .3, press - .1), sh = 8 * sin(t * 46), px = mix(500, 660, near) + sh, py = mix(800, 890, near) + 12 * sin(t * 9); hero({t, x: 270, y: 1140, s: 1.02, bulge: 1, look: .9, turn: .5, tilt: .05 * sin(t * 22), feet: stand(), left: [-190, 40 + 6 * sin(t * 30), -.5], right: [(px - 270) / 1.02, (py - 1140) / 1.02, .7]});
          card(790, 690, 330, 150, () => flat('FARE!', 0, 4, 100, C.ink, {width: 290}), {fill: C.yellow, rot: .03 + .02 * sin(t * 9), r: 14}); for (let i = 0; i < 3; i++) path(`M${212 + 26 * i} ${760 - 20 * ((t * 2 + i / 3) % 1)} q14 26 0 34 q-14 -8 0 -34Z`, '#43b0ff', C.ink, 6); vignette(.5);
        }],
        [press, () => {
          // Everything it regrets.
          const u = t - press; rays(t, '#ff5a1c', '#ff8a00', {y: 1200, speed: 1.5}); speedLines(t, .8 * exp(-1.2 * u) + .2, {x: 540, y: 1150, hole: 380}); knapp(540, 1260, 1.12, t, {down: 1});
          for (let i = 0; i < 9; i++) { const a = -PI * (.06 + .88 * hash(i + 20)), v = 260 + 900 * hash(i + 4), x = 540 + 1.1 * v * cos(a) * u * 1.6, y = 1150 + 1.5 * v * sin(a) * u * 1.3 + 520 * u * u; if (i % 3 === 0) layer(x, y, () => parcel(0, 60, .36), a * u * 3); else if (i % 3 === 1) layer(x, y, () => coin(t * 6 + i, 56)); else layer(x, y, () => { box(-70, -80, 140, 160, 12, '#fff', C.ink, 11); flat('KVITT.', 0, -40, 34, C.ink); for (const m of [0, 26, 50]) line(`M-44 ${m} H44`, '#8c9bbd', 7); }, a + u * 4, .9); }
          hero({t, x: 540, y: 1010 - 120 * abs(sin(u * 5)) * exp(-1 * u), s: .98, bulge: 1, look: .4 * sin(t * 8), tilt: .1 * sin(t * 15), feet: [[-80, 280, -.4], [80, 280, .4]], left: [-216, -190 + 40 * sin(t * 24), -.8], right: [216, -190 - 40 * sin(t * 24), .8]}); bang(u, 540, 1160, 420, C.yellow, .3); vignette(.4);
        }],
        [rule, () => {
          const won = t > days; stage(t, won ? 'green' : 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, rule)); almanac(735, 1060 + inn, 1.15, .03 * sin(t * 5), won ? 'DAGER' : 'ANGRE', won ? '14' : '?'); if (won) for (let i = 0; i < 8; i++) star(735 + 330 * cos(i * .785 + t), 1050 + 300 * sin(i * .785 + t), 40, C.yellow, t);
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < days + .4 ? 1 : 0, feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [204, 10, .4]})}); vignette(.35);
        }],
        [start, () => {
          // The clock waits for the doorbell.
          const u = t - land, on = u > 0; stage(t, on ? 'orange' : 'violet', {floor: 1490}); layer(735, on ? 1470 - 60 * exp(-6 * u) * abs(sin(u * 14)) : mix(-200, 1470, clamp((t - land + .45) / .45) ** 2), () => parcel(0, 0, .98, 0, {text: 'TIL DEG'}), on ? .03 * exp(-5 * u) * sin(u * 40) : -.16); thud(u, 735, 1490, 340);
          klokke(735, 880, 1.05, on ? u : 0, on ? 1 : 0); if (!on && t < land - .4) pill('Venter …', 735, 1100, 48, {bg: C.paper}); hero({t, x: 185, y: 1190 - (on ? 80 * exp(-5 * u) * abs(sin(u * 9)) : 0), s: .85, turn: .3, look: .8, tilt: .06 * sin(t * 8), bulge: on && u < .4 ? 1 : 0, feet: stand(), left: [-160, 80, -.2], right: [204, on ? -170 : 10, .4]}); vignette(.35);
        }],
        [extra, () => {
          const won = t > tolv; stage(t, won ? 'pink' : 'teal', {floor: 1490}); almanac(won ? 600 : 735, won ? 900 : 1040, won ? .82 : 1.05, -.04, 'DAGER', '14'); if (won) { badge(815, 1200, 236 * rise(t, tolv), .06 * sin(t * 4), C.yellow, () => { flat('+12', 0, -36, 190, C.ink, {width: 380}); flat('MÅNEDER', 0, 92, 70, C.ink, {width: 360}); }); party(t - tolv, 735, 1150); }
          hero({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, tilt: .08 * sin(t * 9), bulge: won ? 1 : 0, feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [150 + 6 * sin(t * 5), -40, -.6]})}); vignette(.35);
        }],
        [but, () => {
          const on = t > pay; stage(t, 'blue', {floor: 1490}); layer(735, 1470, () => parcel(0, 0, 1.05, 0, {text: 'RETUR'}), .012 * sin(t * 9)); if (on) { badge(860, 900, 176 * rise(t, pay), .06 * sin(t * 4), C.yellow, () => { flat('DU', 0, -36, 96, C.ink); flat('BETALER', 0, 50, 58, C.ink, {width: 280}); }); for (let i = 0; i < 4; i++) { const v = clamp((t - pay - i * .14) / .5); if (v > 0 && v < 1) layer(mix(370, 735, v), mix(1090, 1080, v) - 260 * sin(v * PI), () => coin(t * 6 + i, 60)); } }
          hero({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, mad: on ? 0 : 1, tilt: .06 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: [210, on ? -80 : 20, .4]}); vignette(.35);
        }],
        [fin, () => {
          // They made up.
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), h = t > hug; for (let i = 0; i < 9; i++) { const v = (t * .5 + i / 9) % 1; layer(120 + 860 * hash(i + 3), 1460 - 900 * v, () => heart(0, 0, .32 + .2 * hash(i), .3 * sin(t * 4 + i), i % 2 ? C.red : '#ffd0e2'), 0, 1, 1, clamp(4 * (1 - v))); }
          knapp(680, 1160 + inn, 1.02 * (1 + (h ? .03 * sin(t * 9) : 0)), t, {face: 1}); hero({t, x: 330, y: 1140 + inn, s: 1, turn: .4, look: .7, tilt: h ? .16 + .03 * sin(t * 5) : .05 * sin(t * 6), blink: h && t < hug + 1.2 ? 1 : 0, wink: pulse(t, hug + 1.5, .2), feet: stand(), left: [-170, 70, -.3], right: h ? [218, 70, .8] : [214, -60, .4]}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'IKKE TRYKK!', 540, 360, 158, {fill: C.yellow, rot: -.02}); slam(t, red, 'på den røde knappen', 540, 496, 82); }],
        [press, () => { slam(t, press, 'OI!', 540, 366, 220, {fill: C.yellow}); slam(t, regret, 'Nå angrer jeg på alt', 540, 526, 82); }],
        [rule, () => { slam(t, rule, 'KJØPT PÅ NETT?', 540, 376, 130, {fill: C.yellow}); slam(t, days, 'Angre i 14 dager', 540, 502, 92); note('Angrerettloven. Noen varer er unntatt'); }],
        [start, () => { slam(t, start, 'NÅR STARTER DE?', 540, 376, 122, {fill: C.yellow}); slam(t, land, 'Når pakka er hos deg', 540, 500, 82); }],
        [extra, () => { slam(t, extra, 'SA DE IKKE FRA?', 540, 376, 126, {fill: C.yellow}); slam(t, tolv, 'Tolv måneder ekstra', 540, 500, 84); note('Angrerettloven § 21'); }],
        [but, () => { slam(t, but, 'MEN …', 540, 370, 180, {fill: C.yellow}); slam(t, pay, 'returfrakten må du ofte betale', 540, 510, 64); }],
        [fin, () => outro(t, fin, 1e9, 'LAGRE DENNE', 'før du angrer', {size: 136, small: 92})],
      ]);
    },
  };
}});
