// 177 · Trippel-Trumf Thursday. Rates and shops are from trumf.no (script.json).
const KJEDER = [['KIWI', '#14bd77'], ['MENY', '#8c0c28'], ['SPAR', '#0a9a5f'], ['JOKER', '#7434e6']];
function vare(i) {
  if (i % 5 === 0) { path('M-40 -34 L0 -76 L40 -34 V74 H-40Z', '#fff', C.ink, 10); box(-34, 0, 68, 34, 0, C.blue); flat('MELK', 0, 18, 24, '#fff'); }
  if (i % 5 === 1) { path('M-70 30 C-90 -50 90 -50 70 30 Q70 46 50 46 H-50 Q-70 46 -70 30Z', '#e0a565', C.ink, 10); for (const m of [-30, 6, 40]) line(`M${m - 12} 6 L${m} -20`, '#a86b30', 8); }
  if (i % 5 === 2) path('M-60 -20 Q-10 60 66 -16 Q74 -4 64 14 Q-6 96 -78 -4Z', C.yellow, C.ink, 10);
  if (i % 5 === 3) { oval(0, 0, 46, 42, C.red, C.ink, 10); path('M-20 -40 L0 -26 L20 -40 L6 -54 L0 -70 L-6 -54Z', C.green, C.ink, 7); }
  if (i % 5 === 4) { path('M-70 40 L70 40 L70 -6 L-60 -40Z', '#ffcf4a', C.ink, 10); oval(-10, 14, 12, 10, '#e09a1a'); oval(38, 20, 10, 9, '#e09a1a'); }
}
function vogna(x, y, s, t, rot = 0, {full = 1, face = 1, spin = 0} = {}) {
  layer(x, y, () => {
    if (full) for (let i = 0; i < 7; i++) layer(-170 + i * 56, -176 - 34 * (i % 2) + 5 * sin(t * 12 + i), () => vare(i), .3 * sin(i * 2));
    path('M-230 -150 H230 L180 60 H-180Z', '#dfe6f2', C.ink, 15); for (const m of [-120, -40, 40, 120]) line(`M${m * 1.2} -140 L${m} 50`, '#8c9bbd', 9); line('M-206 -76 H206 M-196 -10 H196', '#8c9bbd', 9); line('M-230 -150 L-310 -196', C.ink, 26); line('M-180 60 L-120 100 M180 60 L120 100', C.ink, 15);
    if (face) { eyes(10, -62, 62, 38, .4 * sin(t * 6), {shut: face < 0 ? -1 : 0}); path(face < 0 ? 'M-20 18 Q10 -12 40 18' : 'M-24 -2 Q10 40 44 -2', null, C.ink, 11); }
    for (const m of [-120, 120]) { oval(m, 120, 40, 40, '#1b2140', C.ink, 13); line(`M${m} 120 l${32 * cos(spin)} ${32 * sin(spin)}`, '#fff', 8); }
  }, rot, s);
}
function sjapp(x, y, s, i, t, hop = 0) { const [n, c] = KJEDER[i]; layer(x, y - hop, () => { box(-190, -330, 380, 330, 10, '#fff7e5', C.ink, 14); for (let k = 0; k < 6; k++) path(`M${-200 + k * 67} -230 h67 v30 a33 30 0 0 1 -67 0Z`, k % 2 ? '#fff' : c, C.ink, 8); box(-210, -330, 420, 104, 14, c, C.ink, 14); flat(n, 0, -276, 72, '#fff', {width: 370}); eyes(0, -112, 74, 38, .5 * sin(t * 5 + i)); path('M-44 -54 Q0 6 44 -54Z', C.wine, C.ink, 10); }, .03 * sin(t * 9 + i * 2), s); }
turbo({score: 'turbo-2', build({at, duration}) {
  const hit = .3, no = at('hook', 1), today = at('hook', 4), day = at('day'), thu = at('day', 2), pct = at('day', 6), one = at('day', 9), sum = at('sum'), got = at('sum', 6), pay = at('pay'), four = at('pay', 5), shops = at('shops'), w = [2, 3, 4, 6].map(i => at('shops', i)), date = at('date'), nope = at('date', 3), where = at('date', 6), fin = at('end'), go = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, day], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .6}, {t: hit, power: 86, flash: .6}, {t: no, power: 24}, {t: today, power: 44, flash: .3}, {t: day, power: 14, flash: .4}, {t: thu, power: 50, flash: .4}, {t: pct, power: 60, flash: .6}, {t: one, power: 34}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: pay, power: 14, flash: .4}, {t: four, power: 60, flash: .6}, {t: shops, power: 14, flash: .4}, ...w.map(v => ({t: v, power: 28})), {t: date, power: 14, flash: .4}, {t: nope, power: 40}, {t: where, power: 40, flash: .4}, {t: fin, power: 24, flash: .5}, {t: go, power: 24}],
    sfx: [[0, 'whoosh', 1.2], [0, 'horn', .6], [hit, 'punch', 1.4], [hit + .05, 'shatter', .5], [today, 'horn', .9], [day, 'swing', .6], ...[0, 1, 2].map(i => [mix(day, thu, i / 3), 'scratch', .9]), [thu, 'punch', 1], [pct, 'kaching', 1.2], [pct, 'bell', .8], [one, 'buzz', .8], [sum, 'swing', .6], [got, 'kaching', 1.1], [got + .05, 'coins', .8], [pay, 'swing', .6], [four, 'ding', 1.3], [four, 'punch', .9], [shops, 'swing', .6], ...w.map(v => [v, 'pop', 1.2]), [date, 'swing', .6], [nope, 'scratch', 1.2], [nope + .15, 'scratch', 1.1], [where, 'ding', 1.1], [fin, 'boing', .9], [go, 'whoosh', .9]],
    camera: t => t < day ? {zoom: 1.03 + .1 * exp(-6 * t) + .1 * exp(-6 * abs(t - hit)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Tackle the trolley.
          const u = t - hit, off = u > 0; stage(t, off ? 'red' : 'sky', {floor: 1490});
          if (!off) { speedLines(t, .8, {x: 700, y: 1050, hole: 520}); vogna(790, 1310, 1.02, t, .03 * sin(t * 40), {spin: t * 26}); const v = clamp((t + .16) / (hit + .16)); hero({t, x: mix(-60, 430, v), y: 1080 - 70 * sin(v * PI), s: .96, rot: 1.12, bulge: 1, look: .5, feet: [[-60, 330, -.5], [70, 350, .5]], left: [-150, -270, -.3], right: [130, -290, .3]}); }
          else { const back = 170 * (1 - exp(-5 * u)); vogna(720 + back, 1310, 1.02, t, .5 * exp(-3 * u) * cos(u * 14), {face: -1, full: 0, spin: u * 30 * exp(-2 * u)}); spray(u, 740, 1160, 18, {speed: 1500, up: 1000, life: 1.9, draw: i => vare(i)}); bang(u, 640, 1150, 420, C.yellow, .3);
            hero({t, x: 330, y: 1160, s: 1, mad: .9, tilt: .05 * sin(t * 9), feet: [[-86, 312, -.1], [86, 312, .1]], left: [-226, -70 + 10 * sin(t * 11), -.6], right: [250, -90 + 10 * sin(t * 11 + 1), .2, 1.15]}); } vignette(.35);
        }],
        [day, () => {
          // Tear off the week until the good day.
          const won = t > pct, i = min(3, Math.floor((t - day) / (thu - day) * 3.001)), torn = (t - day) / (thu - day) * 3 % 1; stage(t, won ? 'green' : 'violet', {floor: 1490});
          almanac(735, 1040, 1.12, .02 * sin(t * 5), 'UKA', ['MAN', 'TIR', 'ONS', 'TOR'][i], won ? 0 : ease(t, thu, thu + .25)); if (i > 0 && i < 4 && t < thu + .5) { const k = i === 3 ? (t - thu) * 3 : torn; layer(735 + 520 * k, 1060 - 340 * k + 560 * k * k, () => { box(-200, -120, 400, 290, 16, C.paper, C.ink, 12); flat(['MAN', 'TIR', 'ONS'][i - 1], 0, 24, 170, '#8c9bbd', {width: 330}); }, 2.4 * k, 1.05, 1.05, 1 - k * .5); }
          if (won) { badge(735, 1020, 268 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('3 %', 0, -26, 200, C.ink, {width: 420}); flat('bonus', 0, 96, 84, C.ink); }); coins(t - pct, 735, 1000, 36); if (t > one) card(735, 1392, 400, 130, () => { flat('Ellers 1 %', 0, 4, 68, '#4b5670', {width: 340}); }, {s: rise(t, one), rot: -.03}); }
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, bulge: (t > thu && t < thu + .3) || (won && t < pct + .5) ? 1 : 0, tilt: .07 * sin(t * 9), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [220, -60 + 60 * sin(t * 18), .5]})}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490}); row(t, sum, 715, 850, 'Du handler for', '1 000 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Bonus på torsdagen', '30 kr', {on: true, w: 610, size: 146}); if (t > got + .35) pill('Vanlig dag: 10 kr', 715, 1340, 50, {bg: C.paper, s: rise(t, got + .35)});
          hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]})}); coins(t - got, 715, 1100, 34); vignette(.35);
        }],
        [pay, () => {
          const won = t > four; stage(t, won ? 'orange' : 'teal', {floor: 1490}); const k = ease(t, pay + .2, four);
          layer(800, 1400, () => { box(-190, -30, 380, 130, 22, '#c9d2e6', C.ink, 14); box(-150, -92, 300, 90, 18, '#1b2140', C.ink, 12); for (let i = 0; i < 3; i++) line(`M${-34 + i * 22} ${-62 - i * 9} q${16 + i * 6} ${16 + i * 9} 0 ${32 + i * 18}`, C.mint, 9); });
          phone(mix(560, 735, k), mix(860, 930, k) + 8 * sin(t * 8), .74, mix(-.25, .04, k), () => { box(-254, -406, 508, 190, 0, '#1457e6'); flat('TRUMF PAY', 0, -290, 70, '#fff', {width: 420}); if (won) { flat('4 %', 0, -20, 250 * rise(t, four), C.ink, {width: 440}); flat('bonus', 0, 150, 96, C.green); line('M-60 282 L-14 326 L74 236', C.green, 30); } else { box(-180, -120, 360, 90, 16, '#cfd8ea'); box(-180, 0, 360, 90, 16, '#cfd8ea'); box(-180, 120, 360, 90, 16, '#cfd8ea'); } });
          if (won) { for (let i = 0; i < 3; i++) { const v = clamp((t - four) * 2 - i * .25); if (v > 0 && v < 1) oval(790, 1300, 150 + 260 * v, 110 + 160 * v, null, C.mint, 16 * (1 - v)); } coins(t - four, 735, 1050, 30); }
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, bulge: won && t < four + .5 ? 1 : 0, tilt: .07 * sin(t * 8), wink: pulse(t, four + .8, .18), feet: stand(), left: [-160, 80, -.2], right: [220, mix(-240, -120, k), .4]}); vignette(.35);
        }],
        [shops, () => {
          stage(t, t > w[3] ? 'green' : 'sky', {floor: 1490});
          for (let i = 0; i < 4; i++) if (t > w[i] - .06) sjapp(i % 2 ? 800 : 280, i < 2 ? 950 : 1470, 1.16 * rise(t, w[i]), i, t, 26 * abs(sin(t * 7 + i * .8)));
          vignette(.3);
        }],
        [date, () => {
          // Two Thursdays out of three are just Thursdays.
          const found = t > where; stage(t, found ? 'teal' : 'red', {floor: 1490});
          for (let i = 0; i < 4; i++) { const x = 580 + (i % 2) * 300, y = 830 + Math.floor(i / 2) * 340, ok = i === 2, a = nope + [0, .15, 0, .3][i]; card(x, y, 270, 300, () => { box(-128, -143, 256, 84, [26, 26, 0, 0], ok && found ? C.green : '#8c9bbd'); flat('UKE ' + (i + 1), 0, -98, 48, '#fff'); flat('TOR', 0, 42, 104, C.ink, {width: 220}); if (!ok && t > a) { const q = ease(t, a, a + .14); line(`M-92 -30 L${mix(-92, 92, q)} ${mix(-30, 116, q)}`, C.red, 24); if (q > .6) line('M92 -30 L-92 116', C.red, 24); } if (ok && found) { ctx.save(); ctx.setLineDash([900 * ease(t, where, where + .25), 2000]); oval(0, 42, 126, 88, null, C.green, 18); ctx.restore(); } }, {s: rise(t, date + i * .06) * (ok && found ? 1.08 + .03 * sin(t * 9) : 1), rot: .02 * sin(i * 3)}); }
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, bulge: t > nope && t < where ? .7 : 0, tilt: .07 * sin(t * 8), wink: pulse(t, where + .7, .18), feet: stand(), left: found ? [-196, -190, -.8] : [-160, 80, -.2], right: [210, found ? 10 : -80, .4]}); vignette(.35);
        }],
        [fin, () => {
          stage(t, 'pink', {floor: 1490}); const x = 640 + 26 * sin(t * 3.4), bump = 10 * abs(sin(t * 11.8)); vogna(x + 90, 1330 - bump, 1.06, t, .02 * sin(t * 12), {spin: t * 12});
          hero({t, x: x - 352, y: 1150, s: 1, look: .5, tilt: .07 * sin(t * 5.9), wink: pulse(t, fin + 1, .2), feet: run(t, 11), left: [92, 14 - bump, .2], right: [128, -6 - bump, .3]}); for (let i = 0; i < 5; i++) { const v = (t * .7 + i / 5) % 1; layer(x + 90 + 420 * (hash(i) - .5), 1060 - 420 * v, () => heart(0, 0, .26 * (1 - v * .4), .3 * sin(t * 4 + i)), 0, 1, 1, 1 - v); } vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'STOPP!', 540, 356, 200, {fill: C.yellow, rot: -.03}); slam(t, no, 'Ikke handle mat i dag!', 540, 504, 88); }],
        [day, () => { slam(t, t < thu ? day : thu, t < thu ? 'VENT …' : 'VENT TIL TORSDAG', 540, 370, t < thu ? 150 : 118, {fill: C.yellow}); slam(t, thu + .15, 'Trippel-Trumf-torsdag', 540, 494, 78); if (t > pct) note('Ikke på pant, spill og gavekort'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '30 kr til deg', 540, 506, 88); note('Regneeksempel med 3 %, uten Trumf Pay'); }],
        [pay, () => { slam(t, pay, 'TRUMF PAY', 540, 370, 150, {fill: C.yellow}); slam(t, four, '4 % på dagligvarer', 540, 498, 86); }],
        [shops, () => { slam(t, shops, 'HER GJELDER DET', 540, 360, 122, {fill: C.yellow}); slam(t, w[3] + .1, 'og noen til', 540, 482, 82); }],
        [date, () => { slam(t, t < where ? date : where, t < where ? 'IKKE HVER UKE' : 'SJEKK DATOEN', 540, 380, 132, {fill: C.yellow}); slam(t, where, 'på trumf.no', 540, 506, 88); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til den som handler hjemme', {size: 136, small: 78})],
      ]);
    },
  };
}});
