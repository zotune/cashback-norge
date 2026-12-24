// 169 · Falling prices, and how far down the bottom is. Prices are from our own Tilbud page (script.json).
function tv(x, y, s, rot, t, {scared = 0, happy = 0} = {}) {
  layer(x, y, () => { box(-306, -186, 640, 400, 26, '#02051240'); for (const m of [-150, 150]) line(`M${m} 190 l${m > 0 ? 40 : -40} 54`, C.ink, 26); box(-320, -200, 640, 400, 26, '#10172e', C.ink, 16); box(-290, -172, 580, 344, 12, linear(-290, -170, 290, 170, '#5a1fc4', '#e5287d', '#ff8a00')); path('M-290 -172 H-120 L-250 172 H-290Z', '#ffffff28'); eyes(0, -30, 96, 62, .5 * sin(t * 4), {shut: happy ? 1 : 0}); if (happy) path('M-60 66 Q0 130 60 66Z', C.wine, C.ink, 12); else if (scared) oval(0, 92, 40, 46 + 8 * sin(t * 24), C.wine, C.ink, 12); else line('M-46 88 Q0 66 46 88', C.ink, 13); }, rot, s);
}
function lapp(x, y, s, rot, text, col = C.yellow) { layer(x, y, () => { path('M-150 0 L-86 -72 H170 V72 H-86Z', col, C.ink, 13); oval(-92, 0, 17, 17, '#fff', C.ink, 8); flat(text, 46, 4, 74, C.ink, {width: 200}); }, rot, s); }
function spill(x, y, s, rot, t) { layer(x, y, () => { box(-126, -166, 270, 350, 18, '#02051250'); box(-136, -176, 270, 350, 18, '#1457e6', C.ink, 14); box(-120, -160, 238, 46, 8, '#fff'); flat('PS5', 0, -136, 36, C.ink); box(-120, -104, 238, 262, 8, '#0a9a5f'); ctx.save(); const p = new Path2D(); p.rect(-120, -104, 238, 262); ctx.clip(p); path('M-120 60 L118 10 V158 H-120Z', '#14bd77'); ctx.restore(); oval(0, 22, 74, 74, '#fff', C.ink, 11); for (let i = 0; i < 5; i++) { const a = i * tau / 5 + t; oval(56 * cos(a), 22 + 56 * sin(a), 15, 15, C.ink); } eyes(0, 18, 34, 23, .3 * sin(t * 4)); path('M-22 60 Q0 82 22 60', null, C.ink, 9); }, rot, s); }
// The rescue net, with the mascot under it.
function nett(x, y, s, sag = 0) { layer(x, y, () => { path(`M-330 0 Q0 ${70 + 220 * sag} 330 0 L300 40 Q0 ${120 + 230 * sag} -300 40Z`, '#ff9d1c', C.ink, 13); for (let i = 1; i < 8; i++) { const v = i / 8, q = 4 * v * (1 - v); line(`M${-330 + 660 * v} ${(35 + 110 * sag) * q} l0 40`, C.ink, 7); } oval(0, 0, 340, 56, null, C.ink, 34); oval(0, 0, 340, 56, null, C.red, 17); }, 0, s); }
const hjelm = tilt => onHead(() => { path('M-190 -70 C-180 -270 200 -270 210 -70 Q240 -50 236 -30 Q0 -96 -220 -30 Q-222 -56 -190 -70Z', C.red, C.ink, 15); path('M0 -236 Q10 -160 6 -84', null, '#8c0c28', 16); path('M-34 -190 H46 V-120 L6 -92 L-34 -120Z', C.yellow, C.ink, 10); }, tilt);
turbo({score: 'turbo-2', build({at, duration}) {
  const look = at('hook', 1), fall = at('hook', 3), tvT = at('tv'), down1 = at('tv', 5), but = at('but'), more = at('but', 5), game = at('game'), never = at('game', 5), tool = at('tool'), list = at('tool', 1), diff = at('tool', 7), fin = at('end'), land = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560,
    captionHide: [[0, tvT], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: look, power: 34}, {t: fall, power: 40}, {t: tvT - .05, power: 74, flash: .7}, {t: down1, power: 56, flash: .5}, {t: but, power: 14, flash: .4}, {t: more, power: 60, flash: .5}, {t: game, power: 14, flash: .4}, {t: never, power: 60, flash: .6}, {t: tool, power: 14, flash: .4}, {t: list, power: 24}, {t: diff, power: 40}, {t: fin, power: 24, flash: .5}, {t: land, power: 40}, {t: bio, power: 14}],
    sfx: [[0, 'whoosh', 1.2], [0, 'horn', .7], [look, 'boing', .8], [fall, 'whoosh', 1.3], [tvT - .05, 'boing', 1.4], [tvT - .05, 'punch', 1.2], [down1, 'scratch', 1.1], [down1 + .1, 'kaching', 1], [but, 'slide', .9], [more, 'shatter', .9], [more, 'punch', 1.1], [game, 'swing', .6], [never, 'bell', 1.1], [never, 'punch', 1.1], [tool, 'swing', .6], [list, 'click', 1.4], [diff, 'ding', 1], [fin, 'whoosh', .8], [land, 'boing', 1.3], [bio, 'ding', .9]],
    camera: t => t < tvT ? {zoom: 1.03 + .14 * exp(-6 * t), rot: .02 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Tags and a television out of the sky.
          box(-200, -200, 1480, 2320, 0, down(0, 1500, '#0f8be0', '#9fdcff')); for (let i = 0; i < 6; i++) { const y = ((i * 380 - t * 900) % 2100 + 2100) % 2100 - 200, x = 1080 * hash(i + 4); for (const m of [-70, 0, 70]) oval(x + m, y + abs(m) * .2, 84, 58, '#ffffffc0'); } ground(1590, '#0a7f3f');
          for (let i = 0; i < 12; i++) { const v = (t * 1.1 + hash(i)) % 1; lapp(1080 * hash(i + 31), -160 + 1900 * v, .62, 3 * sin(t * 2 + i), ['−10 %', '−20 %', '−30 %'][i % 3], confettiColors[i % 4]); }
          const k = clamp(t / (tvT - .05)), y = mix(690, 1120, k * k); speedLines(t, .3, {x: 540, y: 1000, hole: 560}); tv(560 + 40 * sin(t * 5), y - 40, .86, .22 * sin(t * 6), t, {scared: 1});
          const px = 540 + 190 * sin(t * 6.2) * (1 - k); nett(px, 1330, 1); hero({t, x: px, y: 1420, s: .62, bulge: 1, look: .4 * sin(t * 9), tilt: .1 * sin(t * 13), feet: run(t, 21), left: [-250, -110, -.8], right: [250, -110, .8], front: () => hjelm(.1 * sin(t * 13))}); vignette(.35);
        }],
        [tvT, () => {
          stage(t, 'orange', {floor: 1490}); const u = t - tvT, b = exp(-3 * u) * cos(u * 13), sold = t > down1;
          nett(700, 1300, 1, .5 * max(0, b)); tv(700, 1090 + 110 * b, .84, .06 * sin(t * 7), t, {happy: sold});
          hero({t, x: 190, y: 1190, s: .84, turn: .4, look: .8, bulge: u < .5 ? 1 : 0, tilt: .07 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: sold ? [180, -190, .5] : [215, 70, .4], front: () => hjelm(.07 * sin(t * 8))});
          card(700, 760, 600, 190, () => { flat('24 990 kr', -266, -48, 56, '#7b89a6', {align: 'left'}); const k = ease(t, down1 - .1, down1 + .1); if (k) line(`M-272 -42 L${mix(-272, 14, k)} -54`, C.red, 13); flat(sold ? '14 490 kr' : '?', 262, 38, sold ? 96 : 90, C.ink, {align: 'right', width: 480}); }, {s: rise(t, tvT + .1), rot: -.02, fill: sold ? C.mint : C.paper}); if (sold) party(t - down1, 700, 1000); vignette(.35);
        }],
        [but, () => {
          // The floor was not the bottom.
          const br = t > more; stage(t, br ? 'red' : 'blue', {floor: 0}); const X = 760, yOf = p => mix(660, 1480, (24990 - p) / (24990 - 10700));
          box(X - 270, 610, 540, 930, 20, '#0a1236e0', C.ink, 15); for (let i = 0; i < 9; i++) line(`M${X - 262} ${700 + i * 92} h30`, '#ffffff60', 7);
          const lineAt = (p, name, col, on = 1) => { const y = yOf(p); line(`M${X - 262} ${y} H${X + 262}`, col, 11); if (on) pill(name, X, y - 46, 38, {bg: col, width: 470}); };
          lineAt(24990, 'Før: 24 990', C.paper); const y0 = yOf(14490), y1 = yOf(11990); const drop = br ? ease(t, more, more + .22) : 0;
          if (!br) lineAt(14490, 'Nå', C.yellow, 0); else { line(`M${X - 262} ${y0} L${X - 120} ${y0 + 30}`, C.yellow, 11); line(`M${X + 262} ${y0} L${X + 120} ${y0 + 30}`, C.yellow, 11); spray(t - more, X, y0, 14, {speed: 900, draw: () => path('M-16 14 L0 -18 L18 12Z', C.yellow, C.ink, 6)}); }
          line(`M${X - 262} ${y1} H${X + 262}`, C.mint, 13); tv(X, mix(y0, y1, drop) - 110, .38, .05 * sin(t * 9), t, {scared: br}); pill(br ? 'Lavest: 11 990' : 'Nå: 14 490', X, br ? y1 + 56 : y0 - 260, 44, {bg: br ? C.mint : C.yellow, width: 460});
          hero({t, x: 215, y: 1190, s: .88, turn: .4, look: .9, bulge: br ? 1 : 0, tilt: .08 * sin(t * 9), feet: stand(), left: br ? [-205, -170, -.8] : [-160, 80, -.2], right: br ? [205, -170, .8] : [200, 60, .4], front: () => hjelm(.08 * sin(t * 9))}); ground(1560, '#10172e'); vignette(.4);
        }],
        [game, () => {
          const on = t > never; stage(t, on ? 'green' : 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, game));
          spill(720, 1230 + inn - (on ? 22 * abs(sin(t * 7)) : 0), 1.25, .05 * sin(t * 6), t); if (on) { badge(885, 890, 172 * rise(t, never), .06 * sin(t * 4), C.yellow, () => { flat('439', 0, -16, 128, C.ink, {width: 270}); flat('kroner', 0, 62, 52, C.ink); }); layer(500, 1480, () => { line('M0 0 V-420', C.ink, 26); line('M0 0 V-420', '#dfe6f2', 11); path(`M8 -420 Q90 ${-450 + 14 * sin(t * 9)} 190 -400 V-290 Q90 ${-330 + 14 * sin(t * 9)} 8 -300Z`, C.mint, C.ink, 12); flat('BUNN', 92, -358, 54, C.ink, {width: 150}); }, 0, rise(t, never)); }
          hero({t, x: 200, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, never + .6, .18), feet: stand(), ...(on ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [215, 20, .4]}), front: () => hjelm(.07 * sin(t * 8))}); vignette(.35);
        }],
        [tool, () => {
          stage(t, 'violet', {floor: 1490}); const inn = 600 * (1 - rise(t, tool));
          phone(720, 1050 + inn, .98, .02 * sin(t * 3), () => {
            box(-254, -406, 508, 130, 0, '#fff'); for (const [i, w] of ['Cashback', 'Tilbud', 'Mat'].entries()) { const on = i === 1 && t > list; if (on) box(-88, -336, 176, 52, 26, C.blue); flat(w, (i - 1) * 164, -309, 32, on ? '#fff' : '#4b5670', {weight: 800}); }
            for (const [i, [n, p, l, c]] of [['LG OLED 55"', '14 490 kr', '2 500 kr over lavest', '#ffd9a0'], ['FC 27 (PS5)', '439 kr', 'Laveste registrerte', C.mint]].entries()) { const y = -110 + i * 296, k = rise(t, list + .15 + i * .18); layer(0, y, () => { box(-232, -128, 464, 260, 26, '#fff', C.ink, 10); flat(n, -206, -76, 42, '#4b5670', {align: 'left', weight: 800}); flat(p, -206, -4, 74, C.ink, {align: 'left', width: 400}); box(-212, 48, 424, 62, 20, c, t > diff ? C.ink : null, 8); flat(l, 0, 80, 38, C.ink, {width: 400}); }, 0, k * (t > diff ? 1 + .03 * sin(t * 12 + i * PI) : 1)); }
          });
          hero({t, x: 190, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, diff + .4, .18), feet: stand(), left: [-160, 80, -.2], right: [205, -60 + 20 * sin(t * 9), .5], front: () => hjelm(.06 * sin(t * 8))}); vignette(.35);
        }],
        [fin, () => {
          // Waiting under it.
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), l = t > land, v = ease(t, fin, land); for (const m of [-1, 1]) line(`M${540 + m * 250} 1490 L${540 + m * 330} ${1300 + inn}`, C.ink, 30);
          hero({t, x: 540, y: 1130 + inn - (l ? 26 * abs(sin(t * 6)) : 0), s: .92, tilt: .06 * sin(t * 5.9), look: l ? 0 : .3, wink: pulse(t, land + .5, .2), feet: stand(), ...(l ? cheer(t, 196, 212) : {left: [-190, 60, -.3], right: [190, 60, .3]}), front: () => hjelm(.06 * sin(t * 5.9))}); nett(540, 1330 + inn, 1, l ? .3 * exp(-3 * (t - land)) + .12 : .1);
          for (const [i, m] of [-1, 1].entries()) layer(540 + m * 370, mix(560, 1190, v) + 30 * sin(t * 2 + i) + (l ? 0 : 0), () => { path('M-110 -150 A110 110 0 0 1 110 -150Z', i ? C.red : C.yellow, C.ink, 11); line('M-104 -150 L-30 -40 M104 -150 L30 -40', C.ink, 7); lapp(-10, 0, .62, 0, 'LAVEST', C.mint); }, .1 * sin(t * 2.6 + i)); party(t - land, 540, 1100); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'SE OPP!', 540, 330, 200, {fill: C.yellow, rot: -.03}); slam(t, at('hook', 2), 'Prisene faller', 540, 476, 110); }],
        [tvT, () => { slam(t, t < down1 ? tvT : down1, t < down1 ? 'FANGET!' : 'NED 10 500 KR', 540, 350, 138, {fill: C.yellow}); slam(t, down1 + .1, 'Et kupp. Eller?', 540, 480, 92); note('LG OLED55C6 hos Komplett, 24. desember 2026'); }],
        [but, () => { slam(t, t < more ? but : more, t < more ? 'VENT LITT …' : '2 500 KR LAVERE', 540, 340, 130, {fill: C.yellow}); slam(t, more + .1, 'har den vært før', 540, 466, 88); note('Laveste pris registrert hos Prisjakt'); }],
        [game, () => { slam(t, game, t < never ? 'OG DENNE?' : 'PÅ BUNNEN!', 540, 350, 150, {fill: C.yellow}); slam(t, never, 'Laveste registrerte pris', 540, 480, 78); note('FC 27 (PS5) hos Proshop, til 10. januar. Pluss frakt'); }],
        [tool, () => { slam(t, tool, 'SJEKK BUNNEN', 540, 350, 138, {fill: C.yellow}); slam(t, list, 'Under «Tilbud» hos oss', 540, 474, 78); }],
        [fin, () => outro(t, fin, bio, 'VENT PÅ BUNNEN', 'Så slår du til', {size: 124, small: 84})],
      ]);
    },
  };
}});
