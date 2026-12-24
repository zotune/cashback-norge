// 174 · Kids outgrow everything. The rate is Sparebørsen's (script.json).
function genser(x, y, s, rot, col = C.blue, {k = 1, rip = 0} = {}) {
  layer(x, y, () => { for (const m of [-1, 1]) layer(m * 96, -70, () => { box(m > 0 ? 0 : -110 * k, -34, 110 * k, 66, 18, col, C.ink, 12); box(m > 0 ? 110 * k - 26 : -110 * k, -34, 26, 66, 8, '#fff', C.ink, 9); }, m * .5);
    path('M-116 -110 Q-50 -126 -46 -110 Q0 -70 46 -110 Q50 -126 116 -110 L108 116 H-108Z', col, C.ink, 13); box(-110, 92, 220, 32, 10, '#fff', C.ink, 9); star(0, 6, 46, C.yellow, .1); if (rip) path(`M0 -86 L${-26 * rip} -40 L${18 * rip} 10 L${-22 * rip} 60 L0 116 L${40 * rip} 60 L${-6 * rip} 10 L${36 * rip} -40Z`, C.ink); }, rot, s);
}
const bart = tilt => onHead(() => { path('M14 74 C-30 44 -96 56 -118 104 C-70 122 -20 116 14 92 C48 116 100 120 146 100 C124 52 58 44 14 74Z', '#451c16', C.ink, 10); for (const m of [-1, 1]) oval(22 + m * 79, 23, 62, 60, '#dff4ff30', C.ink, 12); line('M4 22 H40', C.ink, 12); }, tilt);
const lue = (tilt, s = 1) => onHead(() => layer(16, -186, () => { path('M-70 40 C-70 -60 70 -60 70 40Z', C.blue, C.ink, 12); box(-82, 26, 164, 34, 14, '#fff', C.ink, 10); oval(0, -44, 22, 22, C.yellow, C.ink, 9); }, .12, s), tilt);
turbo({score: 'turbo-0', build({at, duration}) {
  const fit = at('hook', 2), rip = at('hook', 5), why = at('why'), g1 = at('why', 1), g2 = at('why', 4), kaffe = at('why', 7), cash = at('cash'), pct = at('cash', 4), name = at('cash', 7), sum = at('sum'), got = at('sum', 7), tip = at('tip'), big = at('tip', 5), fin = at('end'), roof = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: fit, power: 34}, {t: rip, power: 74, flash: .7}, {t: why, power: 14, flash: .4}, {t: g1, power: 30}, {t: g2, power: 40}, {t: kaffe, power: 56, flash: .4}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: name, power: 24}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: tip, power: 14, flash: .4}, {t: big, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: roof, power: 60, flash: .4}, {t: bio, power: 14}],
    sfx: [[0, 'scratch', 1.1], [0, 'boing', .8], [fit, 'scratch', 1], [rip - .1, 'scratch', 1.3], [rip, 'punch', 1.3], [rip + .08, 'pop', 1.1], [rip + .18, 'pop', 1], [rip + .3, 'ding', .7], [why, 'swing', .5], [g1, 'pump', 1.1], [g2, 'pump', 1.1], [kaffe, 'punch', 1.2], [kaffe + .05, 'splash', .7], [cash, 'swing', .6], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [name, 'pop', 1], [sum, 'swing', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [tip, 'swing', .6], [big, 'whoosh', 1.1], [big + .1, 'boing', 1], [fin, 'pump', 1], [roof, 'shatter', .9], [roof, 'punch', 1.2], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - rip)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Yesterday's jumper gives up.
          const u = t - rip, off = u > 0; stage(t, off ? 'orange' : 'teal', {floor: 1490}); const strain = off ? 0 : clamp(t / rip), sh = 9 * strain * sin(t * 55), grow = 1.02 + .14 * strain + (off ? .1 : 0);
          hero({t, x: 540 + sh, y: 1130, s: grow, bulge: off ? 0 : 1, tilt: .07 * sin(t * (off ? 8 : 22)), wink: pulse(t, rip + .45, .16), feet: stand(), left: off ? [-226, -170 + 26 * sin(t * 13), -.9] : [-214, 40 + sh, -.5], right: off ? [226, -170 - 26 * sin(t * 13), .9] : [214, 40 - sh, .5], front: () => { lue(.07 * sin(t * (off ? 8 : 22)), off ? .8 : .95); if (!off) genser(0, 142, .92 + .05 * strain, 0, C.blue, {k: .75, rip: .25 + .75 * strain}); }});
          if (off) { for (const m of [-1, 1]) layer(540 + m * 1100 * u, 1230 - 500 * u + 1500 * u * u, () => path('M-60 -110 L40 -90 L14 -20 L50 30 L10 80 L30 130 H-60Z', C.blue, C.ink, 12), m * 6 * u, 1.05 * m, 1.05); spray(u, 540, 1180, 16, {speed: 1500, up: 700, draw: i => { oval(0, 0, 26, 26, confettiColors[i % 6], C.ink, 8); for (const q of [-8, 8]) oval(q, 0, 4, 4, C.ink); }}); const z = clamp(u * 2.6); if (u < .5) layer(mix(560, 330, z), mix(1160, 700, z), () => { oval(0, 0, 40, 40, C.yellow, C.ink, 9); for (const [a, b] of [[-12, -12], [12, -12], [-12, 12], [12, 12]]) oval(a, b, 6, 6, C.ink); }, 9 * u, 1 + 5 * z); bang(u, 540, 1240, 460, C.yellow, .28); } vignette(.35);
        }],
        [why, () => {
          // Coffee takes one minute. So does this.
          stage(t, 'violet', {floor: 1490}); const s = .42 + .2 * rise(t, g1, 13, 6) * (t > g1 - .06 ? 1 : 0) + .24 * (t > g2 - .06 ? rise(t, g2, 13, 6) : 0) + .3 * (t > kaffe - .06 ? rise(t, kaffe, 13, 6) : 0), top = 1490 - 312 * s - 330 * s;
          box(860, 640, 150, 850, 10, C.yellow, C.ink, 14); for (let i = 0; i < 9; i++) { line(`M866 ${1400 - i * 86} h${i % 2 ? 34 : 52}`, C.ink, 10); if (i % 2 === 0) flat(String(80 + i * 10), 966, 1400 - i * 86, 34, C.ink); } line(`M620 ${top + 30} H1000`, C.red, 15);
          hero({t, x: 640, y: 1490 - 312 * s, s, bulge: t > kaffe && t < kaffe + .4 ? 1 : 0, tilt: .06 * sin(t * 9), feet: stand(), left: [-170, 90, -.2], right: [170, 90, .2], front: () => lue(.06 * sin(t * 9), .9)});
          const inn = 260 * (1 - rise(t, kaffe - .2)) * (t < kaffe + 1 ? 1 : 0); hero({t, x: 190 - (t < kaffe - .3 ? 420 : inn), y: 1190, s: .84, turn: .4, look: .9, bulge: t > kaffe ? 1 : 0, tilt: .06 * sin(t * 9), feet: stand(), left: [-160, 80, -.2], right: [170, 40, .4], front: () => { bart(.06 * sin(t * 9)); layer(200, 10, () => { box(-46, -56, 92, 104, 14, '#fff', C.ink, 11); path('M46 -34 h24 a22 24 0 0 1 0 50 h-24', null, C.ink, 14); for (const m of [-18, 14]) line(`M${m} -74 q${14 * sin(t * 6)} -24 0 -48`, '#ffffffc0', 9); }, .1); }}); vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'red', {floor: 1490}); const inn = 500 * (1 - rise(t, cash));
          layer(735, inn, () => { line('M-290 1180 H290 M-260 1180 V1480 M260 1180 V1480 M-300 1484 H-210 M210 1484 H300', C.ink, 34); line('M-290 1180 H290 M-260 1180 V1480 M260 1180 V1480 M-300 1484 H-210 M210 1484 H300', '#c9d2e6', 15); for (let i = 0; i < 3; i++) { const a = .06 * sin(t * 6 + i * 1.4); layer(-170 + i * 170, 1184, () => { line('M0 0 V40 M-40 60 L0 34 L40 60', C.ink, 10); genser(0, 142, .74, 0, [C.blue, C.orange, '#ff4a98'][i], {k: .6}); }, a); } });
          if (won) { badge(735, 860, 252 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('5,6 %', 0, -32, 154, C.ink, {width: 410}); flat('tilbake', 0, 86, 70, C.ink); }); coins(t - pct, 735, 1000, 38); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .4 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [205, 20, .4]}), front: () => bart(.07 * sin(t * 8))}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490});
          row(t, sum, 715, 850, 'Ny garderobe', '1 500 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Du får tilbake', '84 kr', {on: true, w: 610, size: 146}); hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]}), front: () => bart(.07 * sin(t * 8))}); coins(t - got, 715, 1100, 34); vignette(.35);
        }],
        [tip, () => {
          // One size up. Or six.
          const on = t > big; stage(t, on ? 'pink' : 'sky', {floor: 1490}); const k = on ? rise(t, big, 13, 6) : 0;
          hero({t, x: 540, y: 1090, s: .98, bulge: on && t < big + .5 ? 1 : 0, look: .5 * sin(t * 4), tilt: .06 * sin(t * 8), feet: stand(), left: on ? [-150, 60, 0] : [-200, -40, -.4], right: on ? [150, 60, 0] : [200, -40, .4], front: () => lue(.06 * sin(t * 8), .95)});
          if (on) layer(540, 1290 - 380 * (1 - min(1, k)), () => { for (const m of [-1, 1]) { const d = `M${m * 230} -120 Q${m * 440} ${40 + 30 * sin(t * 9 + m)} ${m * 370} 250`; line(d, C.ink, 170); line(d, C.blue, 138); line(`M${m * 384} 214 L${m * 360} 262`, '#fff', 138); } path('M-240 -170 Q0 -90 240 -170 Q310 -120 316 240 H-316 Q-310 -120 -240 -170Z', C.blue, C.ink, 17); path('M-170 -166 Q0 -70 170 -166 Q150 -90 0 -76 Q-150 -90 -170 -166Z', '#1a3f99', C.ink, 12); star(0, 90, 110, C.yellow, .1); box(-322, 196, 644, 60, 18, '#fff', C.ink, 13); }, .02 * sin(t * 7), 1);
          else { card(540, 760, 520, 170, () => flat('Størrelse?', 0, 4, 90, C.ink, {width: 470}), {s: rise(t, tip), rot: -.03}); } vignette(.35);
        }],
        [fin, () => {
          // Through the roof.
          stage(t, 'sky', {floor: 1490}); const r = t > roof, u = t - roof, k = r ? rise(t, roof, 13, 6) : 0; if (r) hero({t, x: 540, y: mix(1290, 1012, min(1.05, k)), s: .92, tilt: .06 * sin(t * 5.9), wink: pulse(t, roof + .6, .2), feet: null, left: [-90, 150, 0], right: [90, 150, 0], front: () => lue(.06 * sin(t * 5.9), .9)});
          box(250, 1210, 580, 306, 0, '#e9213f', C.ink, 17); for (let i = 0; i < 4; i++) line(`M258 ${1270 + i * 62} H822`, '#8c0c28', 8); if (r) { path('M190 1230 L300 1110 L352 1150 L410 1080 L440 1140 H640 L672 1080 L730 1150 L782 1110 L890 1230Z', '#39435f', C.ink, 17); spray(u, 540, 1080, 22, {speed: 1300, up: 900, draw: i => path('M-34 20 L-20 -24 L30 -16 L36 22Z', i % 2 ? '#39435f' : '#e9213f', C.ink, 8)}); } else path('M180 1230 L540 920 L900 1230Z', '#39435f', C.ink, 17);
          for (const m of [-1, 1]) { box(540 + m * 170 - 66, 1290, 132, 130, 8, '#ffe9a0', C.ink, 13); if (r) { const wv = 40 * sin(t * 12 + m); const d = `M${540 + m * 190} 1360 Q${540 + m * 360} 1370 ${540 + m * 400} ${1230 + wv}`; line(d, C.ink, 84); line(d, '#e0182f', 60); paw(540 + m * 402, 1216 + wv, m * .4, .95); } else line(`M${540 + m * 170} 1290 v130`, C.ink, 9); } box(490, 1380, 100, 136, 8, '#fff', C.ink, 13); oval(568, 1464, 9, 9, C.ink); party(t - roof, 540, 1000); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Lindex via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HJELP!', 540, 356, 190, {fill: C.yellow, rot: -.03}); slam(t, fit - .15, 'Den passet jo i går!', 540, 500, 92); }],
        [why, () => { slam(t, why, 'BARN VOKSER', 540, 360, 146, {fill: C.yellow}); slam(t, kaffe - .3, 'mens du henter kaffe', 540, 488, 80); }],
        [cash, () => { slam(t, cash, 'NYE KLÆR?', 540, 370, 150, {fill: C.yellow}); slam(t, name, 'hos Lindex', 540, 498, 96); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 130, {fill: C.yellow}); slam(t, got, '84 kr til deg', 540, 510, 96); note('Regneeksempel med 5,6 %, uten frakt'); }],
        [tip, () => { slam(t, tip, 'ET LITE TRIKS', 540, 370, 142, {fill: C.yellow}); slam(t, big, 'Én størrelse større!', 540, 498, 84); }],
        [fin, () => outro(t, fin, bio, 'HAN VOKSER!', 'Skynd deg', {size: 146, small: 88})],
      ]);
    },
  };
}});
