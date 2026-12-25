// 195 · First flight. The rate is Sparebørsen's ordinary one for phone accessories (script.json).
function mob(x, y, s, rot, t, {mood = 1, wings = 0, helmet = 0, broken = 0, goggles = 0, cape = 0, cover = 0} = {}) {
  layer(x, y, () => {
    if (cape) path(`M-120 -200 Q${-300 - 40 * sin(t * 15)} -40 ${-250 - 50 * sin(t * 13)} 210 L${-60 + 40 * sin(t * 14)} 260 L120 -200Z`, C.red, C.ink, 13);
    if (wings) for (const m of [-1, 1]) layer(m * 134, -30, () => path('M0 0 C50 -130 190 -150 230 -70 C214 -30 200 -10 176 6 C176 40 140 60 112 58 C90 90 30 80 0 60Z', '#fff', C.ink, 12), m * (.1 + .6 * sin(t * 30)), m, 1);
    if (cover) box(-176, -266, 352, 532, 64, cover, C.ink, 15); box(-150, -240, 300, 480, 46, '#10172e', C.ink, 14); box(-128, -216, 256, 432, 28, mood > 0 ? '#8fdcff' : '#5d6a8c'); box(-34, -204, 68, 20, 10, '#10172e');
    eyes(0, -50, 58, 42, .3 * sin(t * 5), {shut: broken ? -1 : 0}); path(mood > 0 ? 'M-50 40 Q0 104 50 40Z' : 'M-44 72 Q0 34 44 72', mood > 0 ? C.wine : null, C.ink, 11);
    if (broken) { path('M-128 -130 L-60 -90 L-20 -150 L10 -60 L128 -110 M10 -60 L-30 40 L40 90 L10 216 M-30 40 L-128 90 M40 90 L128 60', null, C.ink, 12); path('M-128 -130 L-60 -90 L-20 -150 L10 -60 L128 -110 M10 -60 L-30 40 L40 90 L10 216 M-30 40 L-128 90 M40 90 L128 60', null, '#fff', 6); }
    if (goggles) { line('M-150 -52 H150', C.ink, 30); for (const m of [-1, 1]) oval(m * 58, -50, 64, 60, '#ffb84d50', C.ink, 17); }
    if (helmet) { path('M-190 -120 C-190 -330 190 -330 190 -120 Q0 -176 -190 -120Z', C.red, C.ink, 15); path('M-60 -272 Q-40 -200 -52 -152 M60 -272 Q40 -200 52 -152', null, '#ffffffa0', 15); line('M-176 -122 Q-180 60 -110 236 M176 -122 Q180 60 110 236', C.ink, 12); }
  }, rot, s);
}
const deksel = (x, y, s, rot, col, i) => layer(x, y, () => { box(-92, -150, 184, 300, 38, col, C.ink, 13); box(-70, -128, 74, 74, 22, '#10172e', C.ink, 8); for (const [a, b] of [[-46, -104], [-20, -78]]) oval(a, b, 12, 12, '#8fdcff'); if (i % 3 === 0) heart(10, 46, .32, 0, '#fff'); if (i % 3 === 1) star(10, 50, 60, '#fff'); if (i % 3 === 2) { eyes(0, 36, 34, 20, .3); path('M-24 78 Q0 104 24 78', null, C.ink, 8); } }, rot, s);
turbo({score: 'turbo-2', build({at, duration}) {
  const jump = at('hook', 2), fly = at('hook', 5), crash = at('crash'), no = at('crash', 3), hjelm = at('case'), on = at('case', 5), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 8), fin = at('end'), pop = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, crash], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: jump, power: 40, flash: .3}, {t: fly, power: 50}, {t: crash, power: 96, flash: .9}, {t: no, power: 24}, ...cuts(hjelm, cash, sum), {t: on, power: 60, flash: .4}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: pop, power: 50, flash: .4}],
    sfx: [[0, 'whoosh', 1], [0, 'rotor', .7], [jump, 'rocket', .9], [fly, 'horn', .7], [crash - .3, 'whoosh', 1.2], [crash, 'shatter', 1.4], [crash, 'boom', 1], [no, 'bell', .6], ...swings(hjelm, cash, sum), [on - .08, 'whoosh', 1], [on, 'punch', 1.1], [on, 'boing', .8], [cash + .2, 'pop', 1], [cash + .35, 'pop', 1], [cash + .5, 'pop', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'whoosh', 1], [pop, 'pop', 1.4], [pop, 'boing', 1], [bio, 'ding', .9]],
    camera: t => t < crash ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * ease(t, fly, crash), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The kitchen table is the runway.
          const u = max(0, t - jump), k = u * .62, x = 640 + 260 * k - 60 * (t < jump ? 1 : 0), y = t < jump ? 860 - 14 * abs(sin(t * 10)) : 860 - 420 * k + 760 * k * k; stage(t, 'sky', {floor: 1490}); for (let i = 0; i < 4; i++) layer((1300 - ((t * 260 + i * 370) % 1500)), 640 + 90 * (i % 3), () => { for (const [a, b] of [[-60, 50], [0, 70], [60, 48]]) oval(a, 0, b, b * .62, '#ffffffc0'); }); box(420, 1130, 760, 40, 12, '#a86b30', C.ink, 15); for (const a of [500, 1010]) box(a, 1170, 44, 326, 8, '#8c5426', C.ink, 13); speedLines(t, .3 * (t > jump ? 1 : 0), {x, y, hole: 380});
          mob(x, y, .92, (t < jump ? .1 * sin(t * 14) : .3 + .6 * k), t, {wings: 1, goggles: 1, cape: 1}); hero({t, x: 250 + 50 * ease(t, jump, fly), y: 1160 - 30 * ease(t, jump, fly), s: 1.04, rot: .1 * ease(t, jump, fly), bulge: 1, look: .9, tilt: .06 * sin(t * 24), feet: stand(), left: [-190, -90 + 18 * sin(t * 20), -.6], right: [240, -130 + 18 * sin(t * 22), .6]}); vignette(.3);
        }],
        [crash, () => {
          const u = t - crash; stage(t, 'night', {floor: 1180}); mob(650, 1260, 1.08, 1.24 + .04 * exp(-5 * u) * sin(u * 40), t, {broken: 1, mood: -1, cape: 0}); for (const m of [0, 1, 2]) path(`M${430 + m * 200} 1420 l${40 - m * 30} 60 l${-30 + m * 20} 40`, null, C.ink, 13); spray(u, 650, 1200, 30, {speed: 1500, up: 700, draw: i => path('M-14 10 L0 -18 L16 12Z', i % 2 ? '#8fdcff' : '#fff', C.ink, 5)}); bang(u, 650, 1200, 480, C.yellow, .26); for (let i = 0; i < 4; i++) { const v = (t * .8 + i / 4) % 1; layer(860 + 60 * sin(v * 6 + i), 1220 - 330 * v, () => { path('M0 0 C-20 -26 -44 -10 -30 10 C-20 24 20 24 30 8 C44 -10 20 -26 0 0Z', '#fff', C.ink, 6); }, .4 * sin(v * 8), 1, 1, 1 - v); }
          hero({t, x: 280, y: 960, s: .9, bulge: t < no ? 1 : 0, blink: t > no ? 1 : 0, look: .5, tilt: t > no ? .2 : .06 * sin(t * 30), feet: stand(), left: [-60, 130, .3], right: [70, 130, -.3]}); vignette(.55);
        }],
        [hjelm, () => {
          const ok = t > on, h = ok ? 0 : 700 * (1 - ease(t, on - .3, on)); stage(t, ok ? 'orange' : 'violet', {floor: 1490}); mob(735, 1130 + 30 * (ok ? exp(-7 * (t - on)) * sin((t - on) * 30) : 0), 1.12, .03 * sin(t * 6), t, {helmet: ok, mood: 1, cover: C.yellow}); if (!ok && t > on - .3) layer(735, 1130 - h, () => path('M-213 -134 C-213 -370 213 -370 213 -134 Q0 -197 -213 -134Z', C.red, C.ink, 16)); if (ok) for (let i = 0; i < 6; i++) star(735 + 320 * cos(i * 1.05 + t), 1100 + 360 * sin(i * 1.05 + t), 46 * (.6 + .4 * sin(t * 9 + i)), '#fff', t); buddy(t, on, {wink: on + .5}); vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'blue', {floor: 1490}); for (let i = 0; i < 6; i++) { const a = cash + .12 + i * .09, x = 510 + (i % 3) * 210, y = 830 + Math.floor(i / 3) * 420; if (t > a - .05) { line(`M${x} ${y - 220} v60`, C.ink, 14); deksel(x, y, .92 * rise(t, a), .05 * sin(t * 4 + i), [C.red, C.mint, C.violet, C.yellow, '#ff4a98', C.blue][i], i); } } if (won) { badge(715, 1050, 262 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('7 %', 0, -30, 190, C.ink, {width: 420}); flat('tilbake', 0, 96, 74, C.ink); }); coins(t - pct, 715, 1250, 40, {up: 1300}); } buddy(t, pct, {wink: pct + .7}); vignette(.35);
        }],
        [sum, () => { stage(t, 'violet', {floor: 1490}); row(t, sum, 715, 850, 'Deksel + skjermbeskytter', '500 kr', {w: 610, size: 136}); row(t, got, 715, 1130, 'Du får tilbake', '35 kr', {on: true, w: 610, size: 150}); buddy(t, got, {wink: got + .5}); mob(480, 1410, .26, .1 * sin(t * 8), t, {helmet: 1}); coins(t - got, 715, 1100, 34); vignette(.35); }],
        [fin, () => {
          // Safe landing.
          const open = t > pop, k = rise(t, pop, 13, 7), v = t - fin, y = mix(760, 1130, ease(t, fin, fin + 1.6)) + 10 * sin(t * 4); rays(t, '#0f8be0', '#2ba4f5', {y: 1100}); halftone('#06306e60', {t}); for (let i = 0; i < 4; i++) layer(140 + 270 * i, 1660 - ((v * 420 + i * 230) % 1200), () => { for (const [a, b] of [[-60, 50], [0, 70], [60, 48]]) oval(a, 0, b, b * .62, '#ffffffb0'); }); ground(1490, '#0fae6b');
          layer(740, y, () => { if (open) { layer(0, -190, () => { for (const m of [-250, -90, 90, 250]) line(`M${m} -190 L${m * .16} 110`, C.ink, 9); path('M-310 -180 C-300 -440 300 -440 310 -180 Q232 -238 155 -180 Q78 -238 0 -180 Q-78 -238 -155 -180 Q-232 -238 -310 -180Z', C.red, C.ink, 15); path('M-155 -180 C-150 -320 -60 -372 0 -374 C60 -372 150 -320 155 -180 Q78 -238 0 -180 Q-78 -238 -155 -180Z', '#fff', C.ink, 11); }, 0, k * .74); } mob(0, 120, .72, 0, t, {helmet: 1, cover: C.yellow, mood: open ? 1 : -1}); }, .1 * sin(t * 3));
          hero({t, x: 280, y: 1180, s: .98, turn: .3, look: .8, tilt: -.1 + .05 * sin(t * 6), wink: pulse(t, bio, .2), feet: stand(), left: [-200, -190 + 20 * sin(t * 10), -.8], right: [230, -150 - 20 * sin(t * 10), .7]}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('iPhonehuset via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'NEI, NEI, NEI!', 540, 356, 140, {fill: C.yellow, rot: -.02}); slam(t, jump, 'Mobilen tror den kan fly', 540, 484, 74); }],
        [crash, () => { slam(t, crash, 'KRASJ!', 540, 370, 200, {fill: C.yellow, rot: -.04}); slam(t, no, 'Det kunne den ikke', 540, 520, 88); }],
        [hjelm, () => { slam(t, hjelm, 'NESTE GANG:', 540, 370, 144, {fill: C.yellow}); slam(t, on, 'Hjelm!', 540, 504, 110); }],
        [cash, () => { slam(t, cash, 'IPHONEHUSET', 540, 370, 134, {fill: C.yellow}); slam(t, pct, '7 % på deksler', 540, 496, 92); note('Via Sparebørsen. Andre varer kan ha lavere sats'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '35 kr til deg', 540, 506, 90); note('Regneeksempel med 7 %'); }],
        [fin, () => outro(t, fin, bio, 'TRYGG LANDING', 'Gi den fallskjerm', {size: 120, small: 84})],
      ]);
    },
  };
}});
