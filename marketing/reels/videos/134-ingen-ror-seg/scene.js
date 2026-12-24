// 134 · A lens on the floor. Sale, example price and barcode scan are Lenson's own (script.json).
function lens(x, y, s, rot, t, {face = false} = {}) {
  layer(x, y, () => {
    path('M-150 -30 C-140 130 140 130 150 -30Z', linear(-150, 0, 150, 0, '#d9f6ff', '#7fd4ff', '#38a8ee'), C.ink, 12);
    oval(0, -30, 150, 46, '#a8e6ff', C.ink, 12); oval(0, -24, 92, 26, '#5fc3f7'); line('M-104 10 Q-86 58 -40 76', '#ffffffd8', 13);
    if (face) { for (const u of [-46, 46]) { oval(u, 30, 21, 24, '#fff', C.ink, 7); oval(u + 6 * sin(t * 4), 34, 9, 11, C.ink); } }
  }, rot, s);
}
function eskebox(x, y, s, rot, {code = false} = {}) {
  layer(x, y, () => { box(-228, -158, 480, 340, 26, '#02051255'); box(-240, -172, 480, 340, 26, linear(-240, -170, 240, 170, '#ffffff', '#d6efff'), C.ink, 14); box(-233, -165, 466, 92, [20, 20, 0, 0], '#1295e6'); flat('90 ENDAGSLINSER', 0, -116, 48, '#fff', {width: 430});
    if (code) { box(-170, -46, 340, 180, 14, '#fff', C.ink, 8); let u = -144; for (let i = 0; u < 138; i++) { const w = 6 + 12 * hash(i + 5); box(u, -26, w, 140, 0, C.ink); u += w + 6 + 9 * hash(i + 40); } }
    else { oval(-110, 44, 78, 78, '#a8e6ff', C.ink, 11); oval(-110, 44, 36, 36, '#1457e6', C.ink, 9); oval(-122, 30, 11, 11, '#fff'); [0, 1, 2].forEach(i => line(`M10 ${10 + i * 38} H${190 - i * 34}`, '#9fb6cf', 14)); } }, rot, s);
}
turbo({score: 'turbo-1', build({at, duration}) {
  const none = at('hook', 1), seg = at('hook', 4), lost = at('lost'), crack = at('lost', 3), sale = at('lost', 8), ex = at('ex'), was = at('ex', 4), now = at('ex', 6), scan = at('scan'), code = at('scan', 1), found = at('scan', 5), back = at('back'), pct = at('back', 4), fin = at('end'), day = at('end', 5), bio = at('end', 9);
  return {
    captionY: 1560,
    captionHide: [[0, lost], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .9}, {t: none, power: 24}, {t: seg, power: 44, flash: .4}, {t: lost, power: 14, flash: .4}, {t: crack, power: 60, flash: .5}, {t: sale, power: 48, flash: .6}, {t: ex, power: 14, flash: .4}, {t: was, power: 24}, {t: now, power: 46, flash: .5}, {t: scan, power: 14, flash: .4}, {t: code + .3, power: 16, flash: .3}, {t: found, power: 36, flash: .4}, {t: back, power: 14, flash: .4}, {t: pct, power: 44, flash: .5}, {t: fin, power: 20, flash: .4}, {t: day, power: 36, flash: .3}],
    sfx: [[0, 'scratch', 1.3], [.02, 'punch', 1.1], [none, 'boom', .7], [seg, 'boing', .8], [crack, 'punch', 1.2], [crack + .02, 'bell', .8], [sale, 'punch', 1.2], [sale + .04, 'kaching', .7], [was, 'pop', 1], [now, 'punch', 1.1], [now + .04, 'ding', .8], [scan, 'whoosh', .7], [code + .3, 'click', 1.2], [code + .34, 'ding', .9], [found, 'pop', 1.1], [back, 'swing', .7], [pct, 'coins', 1.1], [pct, 'punch', .9], [fin, 'whoosh', .9], [day, 'punch', 1], [bio, 'pop', 1]],
    camera: t => t < lost ? {zoom: 1.02 + .3 * exp(-9 * t) + .08 * ease(t, 0, lost), rot: 0} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Total freeze: one foot hangs over the lens.
          stage(t, 'violet', {x: 700, y: 1380, speed: .03, floor: 1360});
          const shake = 5 * sin(t * 46), sweat = (t * 1.3) % 1;
          oval(890, 1424, 180, 52, '#ffffff30'); lens(890, 1400, .66, .06, t, {face: true});
          star(985, 1352, 60 + 34 * abs(sin(t * 8)), '#ffffff', t * 2);
          hero({t, x: 740 + shake * .5, y: 960, s: .92, rot: -.1, turn: -.2, look: -.4, bulge: 1, tilt: .1 + shake * .003, feet: [[-40, 330, .5], [150, 236, -.4]], left: [-262, -90 + shake, -1.2], right: [262, -130 - shake, 1.2]});
          path(`M${900} ${640 + 130 * sweat} q-20 34 0 46 q20 -12 0 -46Z`, '#7fdcff', C.ink, 7);
          const tilt = .2 + .03 * sin(t * 6);
          hero({t, x: 262, y: 1290, s: .88, rot: .22, turn: .4, look: .9, mad: .5, tilt, feet: [[-80, 220, 0], [30, 230, 0]], left: [-216, -170, -1.1], right: [220, 10, .6]});
          magnifier(560, 1268, 118, -1, () => { oval(0, 0, 160, 160, '#cdeeff'); layer(24 * sin(t * 5), 0, () => { oval(0, 0, 70, 70, '#fff', C.ink, 10); oval(0, 0, 32, 32, C.blue, C.ink, 7); oval(-9, -10, 9, 9, '#fff'); }); });
          vignette(.5);
        }],
        [lost, () => {
          // The foot comes down anyway.
          const down1 = ease(t, crack - .09, crack), won = t > sale; stage(t, won ? 'green' : 'red', {floor: 1400});
          if (!won) {
            if (t < crack) lens(540, 1330, 1.1, 0, t, {face: true});
            layer(560, mix(560, 1250, down1), () => {
              // A sneaker and a trouser leg that runs out of the frame.
              path('M-90 -2200 H190 L170 -120 H-70Z', linear(-90, 0, 190, 0, '#3f7bff', '#2458d6', '#163a9c'), C.ink, 16); line('M60 -2200 L62 -130', '#8fb4ff', 7); box(-96, -170, 292, 74, 16, '#8fb4ff', C.ink, 14);
              path('M-300 80 Q-320 -20 -170 -40 L-60 -100 H176 Q222 -20 214 80Z', linear(-300, 0, 214, 0, '#ff5a6c', '#ff3048', '#c50f2f'), C.ink, 16);
              path('M-310 70 H222 Q232 128 190 128 H-270 Q-322 126 -310 70Z', '#ffffff', C.ink, 14); for (let i = 0; i < 9; i++) line(`M${-262 + i * 54} 92 v18`, '#b9c4da', 9);
              for (let i = 0; i < 3; i++) line(`M${-150 + i * 46} ${-44 - i * 24} l44 42`, '#ffffff', 15); path('M-300 70 Q-300 10 -226 0 Q-190 30 -190 70Z', '#ffffff', C.ink, 10);
            });
            if (t > crack) { const u = t - crack; bang(u, 540, 1330, 330, C.yellow, .36); spray(u, 540, 1340, 26, {seed: 14, speed: 1300, up: 700, life: 1.1, draw: i => path('M0 -30 L24 16 L-22 14Z', i % 2 ? '#a8e6ff' : '#fff', C.ink, 6)}); layer(540, 1050, () => shout('KNAS!', 0, 0, 190, {rot: -.1, fill: C.yellow}), 0, 1 + .5 * exp(-9 * u)); }
          } else {
            eskebox(330, 1290, .78, -.08 + .02 * sin(t * 5)); lens(800, 1290 - 40 * abs(sin(t * 7)), .7, .1 * sin(t * 7), t, {face: true});
            hero({t, x: 540, y: 1010, s: .76, tilt: .06 * sin(t * 8), bulge: t < sale + .45 ? 1 : 0, wink: pulse(t, sale + .7, .18), feet: null, ...cheer(t)});
            party(t - sale, 540, 1000);
          }
          vignette();
        }],
        [ex, () => {
          const won = t > now; stage(t, won ? 'green' : 'blue');
          eskebox(760, 1230 + 300 * (1 - rise(t, ex)), .9 * (1 + .08 * thud(t, now)), .07 + .03 * sin(t * 5));
          hero({t, x: 262, y: 1130, s: .9, turn: .3, look: .8, tilt: .05 * sin(t * 7), bulge: t > was && !won ? 1 : 0, wink: pulse(t, now + .5, .18), feet: stand(), left: won ? [-212, -190 + 24 * sin(t * 13), -.9] : [-160, 100, -.2], right: [226, -40, .4]});
          row(t, was, 690, 690, 'Før', '999 kr', {cutAt: now, w: 600});
          row(t, now, 690, 940, 'Nå', '799 kr', {on: true, w: 600});
          if (won) coins(t - now, 690, 940, 28);
          vignette();
        }],
        [scan, () => {
          const beep = t > code + .3, ok = t > found; stage(t, ok ? 'green' : 'night', {speed: .2});
          const inn = rise(t, scan, 14, 8), sweep = sin(t * 9);
          eskebox(560, 1300, 1.1, 0, {code: true});
          if (!ok) { glow(560, 1330 + 70 * sweep, 330, '#ff304866'); box(330, 1322 + 74 * sweep, 460, 13, 6, C.red); }
          phone(600, 900 - 700 * (1 - inn), .84, -.04 + .01 * sin(t * 5), () => {
            if (!ok) { box(-254, -406, 508, 828, 0, '#0b1026'); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) line(`M${a * 190} ${b * 90} V${b * 150} H${a * 130}`, beep ? C.mint : C.paper, 14); let u = -140; for (let i = 0; u < 134; i++) { const w = 6 + 12 * hash(i + 5); box(u, -80, w, 160, 0, C.paper); u += w + 6 + 9 * hash(i + 40); } flat(beep ? 'LEST' : 'SKANN', 0, 240, 72, beep ? C.mint : C.paper); }
            else { box(-254, -406, 508, 828, 0, '#d9f3ff'); lens(0, -110, 1.1 * spring(t - found + .04, 16, 7), .08 * sin(t * 6), t, {face: true}); flat('LINSA DI', 0, 110, 76, C.ink); for (const [i, v] of ['Høyre  −2,25', 'Venstre  −1,75'].entries()) flat(v, 0, 210 + i * 70, 46, '#4b5670', {weight: 800}); }
          });
          paw(600 + 236, 1010 - 700 * (1 - inn), .4, 1.3);
          hero({t, x: 210, y: 1130, s: .84, turn: .4, look: .8, tilt: .05 * sin(t * 7), bulge: ok && t < found + .4 ? 1 : 0, wink: pulse(t, found + .6, .18), feet: stand(), left: [-170, 100, -.2], right: [210, -90, .5]});
          vignette(.5);
        }],
        [back, () => {
          const won = t > pct; stage(t, won ? 'violet' : 'blue');
          const inn = rise(t, back), big = .9 + .12 * thud(t, pct);
          // An eye that turns into a coin.
          layer(740, 1080 + 400 * (1 - inn), () => { path('M-300 0 Q0 -290 300 0 Q0 290 -300 0Z', '#fff', C.ink, 17); if (won) coin((t - pct) * 7, 138); else { oval(30 * sin(t * 4), 0, 130, 130, radial(0, 0, 130, '#8fe0ff', '#1457e6', '#0a2a86'), C.ink, 13); oval(30 * sin(t * 4), 0, 60, 60, C.ink); oval(30 * sin(t * 4) - 30, -36, 24, 24, '#fff'); } for (let i = -2; i < 3; i++) line(`M${i * 96} ${-170 + 22 * i * i} L${i * 128} ${-250 + 30 * i * i}`, C.ink, 20); }, .03 * sin(t * 5), big);
          hero({t, x: 262, y: 1150 + 400 * (1 - inn), s: .9, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < pct + .4 ? 1 : 0, wink: pulse(t, pct + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [226, -50, .4]});
          if (won) coins(t - pct, 740, 1080, 34);
          vignette();
        }],
        [fin, () => {
          stage(t, 'orange', {floor: 1480, speed: .5});
          const stop = t > day, k = clamp((t - fin + .1) / (day - fin)), x = mix(-160, 320, k);
          layer(770, 1130, () => { box(-216, -250, 450, 520, 34, '#02051255'); box(-228, -264, 456, 520, 34, C.paper, C.ink, 14); box(-221, -257, 442, 136, [27, 27, 0, 0], C.red); flat('JANUAR', 0, -186, 82, '#fff'); for (const u of [-120, 120]) box(u - 14, -304, 28, 80, 12, '#8c9bbd', C.ink, 9); flat('17', 0, 70, 270, C.ink); if (stop) oval(0, 62, 200 * (1 + .4 * exp(-12 * (t - day))), 140, null, C.red, 18); }, .04 * sin(t * 6), 1 + .1 * thud(t, day));
          if (!stop) speedLines(t, .5, {x: 700, y: 1100});
          hero({t, x, y: 1160 - (stop ? 20 * abs(sin(t * 6.4)) : 0), s: .96, rot: stop ? 0 : .13, turn: .3, tilt: .06 * sin(t * 7), wink: pulse(t, day + .6, .2), feet: stop ? stand() : run(t, 24), left: stop ? [-212, -190 + 24 * sin(t * 13), -1] : [-190, 60 * sin(t * 24), -.5], right: stop ? [230, -90, .5] : [190, -60 * sin(t * 24), .5]});
          party(t - day);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Lenson');
      cut(t, [
        [-1, () => { slam(t, -.4, 'STOPP!', 540, 340, 190, {fill: C.red}); slam(t, t < none ? -.35 : none, 'INGEN RØR SEG', 540, 494, 118, {rot: -.02}); }],
        [lost, () => { if (t < sale) slam(t, lost, 'MISTET LINSA?', 540, 380, 122); else { slam(t, sale, '−20 %', 540, 360, 220, {fill: C.yellow, rot: -.02}); slam(t, sale + .15, 'på linser hos Lenson', 540, 508, 74); } if (t > sale) note('Tilbud til og med 17. januar 2027'); }],
        [ex, () => { slam(t, ex, '90 LINSER', 540, 380, 148, {fill: C.yellow}); note('Acuvue Oasys 1-Day hos Lenson 24. desember 2026'); }],
        [scan, () => { slam(t, scan, t > found ? 'FANT DEN!' : 'SKANN ESKA', 540, 380, 136, {fill: t > found ? C.yellow : C.paper}); note('Eksempel på styrke'); }],
        [back, () => { if (t < pct) slam(t, back, 'OG SÅ TIL', 540, 380, 132); else { slam(t, pct, '+ 7,6 %', 540, 360, 200, {fill: C.yellow, rot: -.02}); slam(t, pct + .15, 'tilbake via Sparebørsen', 540, 500, 70); } note('Når kjøpet er godkjent'); }],
        [fin, () => outro(t, fin, bio, 'SKYND DEG!', '20 % til og med 17. januar', {size: 140, small: 66})],
      ]);
    },
  };
}});
