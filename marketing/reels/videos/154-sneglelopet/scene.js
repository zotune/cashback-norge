// 154 · Three snails, one shop. The rates are from our own index 24 December 2026 (script.json).
const SNAILS = [['Rabble', 4.5, '4,5 %', '#ff8a00', '#a83c00'], ['NettBonus', 6, '6 %', '#2f73ff', '#0a2a86'], ['Sparebørsen', 8.5, '8,5 %', '#14bd77', '#066140']];
function snegl(x, y, s, n, t, {mad = 0, happy = 0, go = 1, tilt = 0, crown = false, tag = true} = {}) {
  const [name, , , a, b] = SNAILS[n], st = go * .07 * sin(t * 12 + n * 2);
  layer(x, y, () => {
    path('M-250 40 Q-280 0 -200 -4 H120 C170 -10 160 -120 190 -150 C250 -200 330 -140 306 -70 C290 0 280 50 220 56 H-220 Q-244 56 -250 40Z', linear(0, -160, 0, 60, '#ffe0a0', '#e5a85a'), C.ink, 15);
    for (const m of [0, 1]) { const u = 222 + m * 62, v = -290 + 12 * sin(t * 9 + m + n); line(`M${226 + m * 42} -150 Q${u} -210 ${u} ${v}`, C.ink, 30); line(`M${226 + m * 42} -150 Q${u} -210 ${u} ${v}`, '#ffe0a0', 13); oval(u, v, 36, 38, '#fff', C.ink, 10); if (happy) path(`M${u - 20} ${v + 6} Q${u} ${v - 22} ${u + 20} ${v + 6}`, null, C.ink, 10); else oval(u + 12, v + 3, 15, 17, C.ink); if (mad) line(`M${u - 34} ${v - 44 + m * 22} L${u + 34} ${v - 22 - m * 22}`, C.ink, 14); }
    path(happy ? 'M236 -76 Q266 -30 296 -82Z' : 'M244 -66 Q268 -48 292 -70', happy ? C.wine : null, C.ink, 10);
    layer(-40, -110, () => { oval(0, 0, 164, 156, radial(-50, -60, 230, '#ffffff', a, b), C.ink, 16); path('M100 20 C110 100 -10 130 -70 80 C-140 20 -90 -90 10 -86 C80 -80 90 10 30 34 C-20 48 -50 0 -14 -18', null, '#ffffff90', 17); }, st);
    if (tag) card(-40, -100, 296, 84, () => flat(name, 0, 3, 54, C.ink, {width: 262}), {r: 16, rot: st});
    if (crown) path('M-124 -270 L-140 -370 L-84 -326 L-40 -396 L4 -326 L60 -370 L44 -270Z', C.yellow, C.ink, 13);
  }, tilt + st * .3, s * (1 + st * .5), s * (1 - st * .5));
}
function bane(t, y0, h, n = 3) { box(-200, -200, 1480, 2320, 0, down(0, 1200, '#4aa8ff', '#bfeaff')); for (let i = 0; i < 26; i++) { oval(-20 + i * 46, y0 - 46 - 16 * abs(sin(t * 8 + i * 1.7)), 30, 32, ['#ffcf4a', '#ff7a45', '#8fb8ff', '#ff9dc6', '#9dffb8'][i % 5], C.ink, 8); } box(-200, y0 - 20, 1480, 40, 0, '#fff', C.ink, 12); for (let i = 0; i < n; i++) { box(-200, y0 + i * h, 1480, h, 0, i % 2 ? '#c96a35' : '#dd7f45', C.ink, 9); line(`M-200 ${y0 + (i + 1) * h} H1280`, '#fffdf4', 10); } ground(y0 + n * h, '#14833f'); }
function flagg(x, y, s, rot, t) { layer(x, y, () => { line('M0 0 V-330', C.ink, 30); line('M0 0 V-330', '#e4b070', 13); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) box(6 + i * 44, -330 + j * 44 + 12 * sin(t * 12 - i * .8), 45, 45, 0, (i + j) % 2 ? '#fff' : C.ink); }, rot, s); }
function butikk(x, y, s) { layer(x, y, () => { box(-220, -420, 440, 420, 10, '#fffdf4', C.ink, 17); box(-180, -200, 150, 200, 8, '#7a3a14', C.ink, 12); box(10, -210, 170, 130, 8, '#8fdcff', C.ink, 12); for (let i = 0; i < 6; i++) path(`M${-240 + i * 80} -310 h80 v70 q-40 40 -80 0Z`, i % 2 ? '#fff' : C.red, C.ink, 10); card(0, -400, 470, 120, () => flat('Björn Borg', 0, 4, 82, C.ink, {width: 420}), {r: 18, fill: C.yellow}); }, 0, s); }
function bokser(x, y, s, rot) { layer(x, y, () => { path('M-150 -110 H150 L176 120 H34 L0 30 L-34 120 H-176Z', '#ff4a98', C.ink, 15); box(-160, -134, 320, 52, 12, '#fff', C.ink, 12); for (const [u, v] of [[-90, -20], [90, -20], [-110, 70], [110, 70], [0, -40]]) heart(u, v, .16, 0, '#fff'); }, rot, s); }
turbo({score: 'turbo-1', build({at, duration}) {
  const go = at('hook', 2), same = at('same'), shop = at('same', 5), race = at('race'), r = [at('race', 2), at('race', 4), at('race', 7)], point = at('point'), twice = at('point', 1), brief = at('point', 7), site = at('site'), list = at('site', 3), free = at('site', 6), fin = at('end'), bio = at('end', 7);
  return {
    captionY: 1580,
    captionHide: [[0, same], [fin, duration]],
    hits: [{t: .02, power: 24, flash: .8}, {t: go, power: 46, flash: .6}, {t: same, power: 14, flash: .4}, {t: shop, power: 34, flash: .3}, {t: race, power: 14, flash: .4}, {t: r[0], power: 28}, {t: r[1], power: 34}, {t: r[2], power: 64, flash: .7}, {t: point, power: 14, flash: .4}, {t: twice, power: 46, flash: .4}, {t: brief, power: 24}, {t: site, power: 14, flash: .4}, {t: list, power: 24}, {t: free, power: 40, flash: .4}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'riser', .5], [.02, 'swing', .8], [go, 'horn', 1.2], [go + .03, 'punch', .9], [same, 'swing', .7], [shop, 'pop', 1.2], [race, 'whoosh', 1], [r[0], 'pop', 1.2], [r[1], 'pop', 1.2], [r[2], 'punch', 1.2], [r[2] + .03, 'horn', .9], [r[2] + .06, 'coins', .8], [point, 'swing', .7], [twice, 'bell', .9], [brief, 'boing', 1], [site, 'swing', .7], [list, 'click', 1.4], [list + .14, 'click', 1.4], [list + .28, 'click', 1.4], [free, 'ding', 1.1], [free, 'punch', .7], [fin, 'boing', .9], [bio, 'pop', 1]],
    camera: t => t < same ? {zoom: 1.02 + .13 * exp(-5 * t) + .1 * exp(-6 * abs(t - go)), rot: .012 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // On your marks.
          const off = t > go, u = t - go; bane(t, 830, 214); for (let j = 0; j < 14; j++) for (let i = 0; i < 2; i++) box(560 + i * 44, 850 + j * 44, 44, 44, 0, (i + j) % 2 ? '#fff' : C.ink);
          SNAILS.forEach((_, i) => { const k = off ? 60 * u + 26 * sin(u * 9 + i) : -14 * abs(sin(t * 14 + i)); snegl(330 + k, 990 + i * 214, .74, i, t, {mad: 1, go: off ? 1.6 : .4, tilt: off ? 0 : -.04}); if (off) for (let j = 0; j < 3; j++) { const v = (t * 3 + j / 3) % 1; oval(110 - 110 * v, 1010 + i * 214 - 40 * v, 20 + 30 * v, 18 + 24 * v, `rgba(255,253,244,${.9 * (1 - v)})`); } });
          hero({t, x: 880, y: 1130, s: .9, flip: -1, turn: .3, look: .8, tilt: .07 * sin(t * 9), bulge: off && u < .4 ? 1 : 0, wink: pulse(t, go + .5, .16), feet: stand(), left: [-170, 80, -.3], right: off ? [210, 60, .4] : [170, -180, .6]});
          const fx = off ? 690 : 726, fy = off ? 1184 : 968; flagg(fx, fy, 1, off ? -1.5 + .3 * exp(-6 * u) * cos(u * 20) : -.12 + .05 * sin(t * 9), t); paw(fx, fy, -.3, .86);
          vignette(.35);
        }],
        [same, () => {
          bane(t, 960, 170); butikk(820, 1010, 1.06 * rise(t, same)); if (t > shop) bang(t - shop, 820, 660, 220, C.yellow, .3);
          SNAILS.forEach((_, i) => snegl(210 + 60 * (t - same) + 20 * sin(t * 8 + i * 2), 1090 + i * 170, .6, i, t, {go: 1.3, mad: 1}));
          hero({t, x: 560, y: 880, s: .5, look: .8 * sin(t * 4), tilt: .06 * sin(t * 8), feet: null, ...cheer(t, 160, 210)});
          vignette(.35);
        }],
        [race, () => {
          bane(t, 740, 250); const won = t > r[2];
          SNAILS.forEach(([, v, text, a], i) => {
            const y = 910 + i * 250, k = ease(t, r[i] - .34, r[i] + .04), x = mix(160, 160 + 60 * v, k); box(-60, y - 30, x + 40, 70, 0, a + 'b0'); if (t < r[i] + .1) for (let j = 0; j < 4; j++) line(`M${x - 260 - j * 40} ${y - 120 + j * 40} h${-120 * k}`, '#ffffffc0', 12);
            snegl(x, y, .72, i, t, {go: t < r[i] ? 1.7 : .3, mad: t < r[i] ? 1 : 0, happy: i === 2 && won});
            if (t > r[i]) card(i === 2 ? 240 : x + 372, y - 90, 290, 130, () => flat(text, 0, 4, 104, C.ink, {width: 260}), {s: rise(t, r[i]), fill: i === 2 ? C.yellow : C.paper, rot: -.03});
          });
          if (won) party(t - r[2], 800, 1300);
          vignette(.3);
        }],
        [point, () => {
          stage(t, 'green', {floor: 1500}); const inn = 500 * (1 - rise(t, point));
          box(390, 1330 + inn, 640, 180, 12, C.yellow, C.ink, 17); flat('1', 710, 1424 + inn, 160, C.ink); snegl(690, 1280 + inn - 14 * abs(sin(t * 8)), 1.12, 2, t, {happy: 1, crown: true, go: .4});
          if (t > brief - .1) layer(0, 0, () => bokser(690, 780 + 20 * sin(t * 6), 1.1 * rise(t, brief - .06), .1 * sin(t * 7)));
          else card(690, 740, 560, 170, () => flat('8,5 % mot 4,5 %', 0, 4, 78, C.ink, {width: 510}), {s: rise(t, twice), rot: .03});
          hero({t, x: 200, y: 1180 + inn, s: .88, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: t > brief && t < brief + .4 ? 1 : 0, wink: pulse(t, twice + .4, .16), feet: stand(), ...cheer(t, 190, 196)});
          vignette(.4);
        }],
        [site, () => {
          stage(t, 'blue', {floor: 1500}); const inn = 500 * (1 - rise(t, site)), won = t > free;
          phone(680, 1060 + inn, 1.08, .02 * sin(t * 5), () => {
            box(-254, -406, 508, 128, 0, C.deep); flat('Cashback Norge', 0, -334, 58, C.mint, {width: 440}); box(-224, -254, 448, 92, 46, '#fff', C.ink, 9); flat('björn borg', 0, -206, 58, C.ink);
            [2, 1, 0].forEach((n, i) => { const v = list - .05 + i * .14; if (t > v) layer(0, -70 + i * 150, () => { box(-226, -62, 452, 128, 24, i ? '#fff' : C.yellow, C.ink, 9); flat(SNAILS[n][0], -200, 2, 46, C.ink, {align: 'left', width: 212}); flat(SNAILS[n][2], 206, 2, 74, i ? '#4b5670' : C.red, {align: 'right', width: 166}); }, 0, rise(t, v)); });
          });
          if (won) badge(880, 1420, 150 * rise(t, free), .12, C.red, () => { flat('HELT', 0, -36, 64, '#fff'); flat('GRATIS', 0, 38, 66, C.yellow, {width: 250}); });
          hero({t, x: 200, y: 1180 + inn, s: .86, turn: .4, look: .8, tilt: .06 * sin(t * 7), wink: pulse(t, free + .3, .16), feet: stand(), left: [-160, 90, -.2], right: [210, -30 + 10 * sin(t * 9), .4]});
          vignette(.4);
        }],
        [fin, () => {
          bane(t, 1180, 150); const inn = -900 * (1 - rise(t, fin, 9, 6)), b = 12 * sin(t * 12);
          for (let i = 0; i < 5; i++) { const v = (t * 1.8 + i / 5) % 1; oval(200 - 300 * v + inn, 1410 - 60 * v, 26 + 40 * v, 22 + 32 * v, `rgba(255,253,244,${1 - v})`, null); }
          hero({t, x: 500 + inn, y: 960 + b, s: .82, rot: .03 * sin(t * 12), tilt: .07 * sin(t * 6.4), turn: .3, wink: pulse(t, fin + .9, .2), feet: [[-90, 250, .3], [110, 250, -.3]], left: [-216, -190 + 24 * sin(t * 13), -1], right: [190, 70, .3]});
          snegl(560 + inn, 1370, 1.42, 2, t, {happy: 1, go: 1.3, tag: false});
          vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Cashback Norge');
      cut(t, [
        [-1, () => { slam(t, -.4, t < go ? 'KLAR, FERDIG ...' : 'SNEGLELØPET', 540, 330, 136, {fill: C.yellow, rot: -.02}); slam(t, -.35, 'I CASHBACK', 540, 470, 128); }],
        [same, () => { slam(t, same, 'SAMME BUTIKK', 540, 380, 134, {fill: C.yellow}); }],
        [race, () => { slam(t, t < r[2] ? race : r[2], t < r[2] ? 'HVEM GIR MEST?' : 'SPAREBØRSEN!', 540, 400, 126, {fill: C.yellow}); note('Satser 24.12.2026 · de kan endre seg'); }],
        [point, () => { slam(t, point, 'NESTEN DOBBELT', 540, 400, 124, {fill: C.yellow}); }],
        [site, () => { slam(t, site, 'ALT I ÉN LISTE', 540, 400, 136, {fill: C.yellow}); note('Vi kan få provisjon når du bruker lenkene våre'); }],
        [fin, () => outro(t, fin, bio, 'SJEKK FØRST', 'så handler du', {size: 158, small: 86})],
      ]);
    },
  };
}});
