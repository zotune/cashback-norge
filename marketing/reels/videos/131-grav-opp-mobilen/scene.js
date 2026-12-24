// 131 · The warranty is dead, the legal right is not. Forbrukerkjøpsloven §§ 18 and 27 (script.json).
function undead(x, y, s, rot, t, {alive = 0, wave = 0, crack = true} = {}) {
  layer(x, y, () => {
    const skin = alive > .5 ? '#2df29a' : '#7fae8e';
    for (const side of [-1, 1]) { const hy = wave ? -170 + 60 * sin(t * 12 + side) : -30 + 20 * sin(t * 5 + side); const d = `M${side * 130} 30 Q${side * 250} 60 ${side * 240} ${hy}`; line(d, C.ink, 54); line(d, skin, 32); for (let i = -1; i < 2; i++) { const f = `M${side * 240 + i * 18} ${hy} L${side * 240 + i * 26} ${hy - 44}`; line(f, C.ink, 26); line(f, skin, 13); } }
    box(-140, -250, 292, 510, 46, '#02051255'); box(-150, -264, 300, 510, 46, '#1b2446', C.ink, 14); box(-126, -236, 252, 454, 30, alive > .5 ? '#0b5a3d' : '#33483f'); glow(0, -20, 200, alive > .5 ? '#2df29a99' : '#9fe8b055');
    for (const u of [-54, 54]) { oval(u, -70, 44, 48, '#fff', C.ink, 9); if (alive > .5) { oval(u + 6 * sin(t * 4), -66, 19, 22, C.ink); oval(u - 6, -78, 7, 7, '#fff'); } else line(`M${u - 18} -88 L${u + 18} -52 M${u + 18} -88 L${u - 18} -52`, C.ink, 12); }
    if (alive > .5) path('M-56 40 Q0 110 56 40Z', '#4a0d1c', C.ink, 10); else line('M-54 74 L-28 54 L0 74 L28 54 L54 74', C.ink, 11);
    if (crack) line('M-126 -180 L-84 -150 L-96 -112 L-62 -128 M126 130 L88 116 L96 160 L60 180', '#dff4ffb0', 6);
    box(-160, 116, 70, 34, 10, '#f0cd94', C.ink, 6);
  }, rot, s);
}
function grave(x, y, s, rot, lines, {fill = '#8b98b8'} = {}) {
  layer(x, y, () => { path('M-190 0 V-300 Q-190 -470 0 -470 Q190 -470 190 -300 V0Z', linear(-190, 0, 190, 0, '#b3bfda', fill, '#5b6788'), C.ink, 15); lines.forEach(([text, py, size, col = '#26304f']) => flat(text, 0, py, size, col, {width: 320})); line('M-150 -60 L-110 -90 L-120 -130 M150 -330 L118 -300', '#5b6788', 8); path('M-230 6 q30 -60 50 0 q24 -80 50 0 q30 -50 44 0 M90 6 q24 -70 48 0 q30 -56 56 0', '#1f7a4f', C.ink, 8); }, rot, s);
}
function yard(t) {
  box(-200, -200, 1480, 2320, 0, down(0, 1500, '#0d1238', '#2d2a6e', '#5a3a8a')); glow(820, 640, 420, '#fff3a655'); oval(820, 640, 150, 150, '#fff6c4', '#f0dc8a', 8); oval(770, 600, 26, 22, '#ecd98c'); oval(860, 690, 36, 30, '#ecd98c');
  for (let i = 0; i < 26; i++) oval(1080 * hash(i + 3), 900 * hash(i + 40), 3 + 3 * hash(i), 3 + 3 * hash(i), `rgba(255,255,255,${.4 + .5 * abs(sin(t * 2 + i))})`);
  for (let i = 0; i < 3; i++) { const x = ((t * (70 + 40 * i) + i * 460) % 1500) - 200, y = 660 + i * 110 + 30 * sin(t * 4 + i), f = 34 * sin(t * 16 + i); path(`M${x} ${y} Q${x - 40} ${y - 50 - f} ${x - 92} ${y - 10 - f} Q${x - 52} ${y - 8} ${x} ${y + 26} Q${x + 52} ${y - 8} ${x + 92} ${y - 10 - f} Q${x + 40} ${y - 50 - f} ${x} ${y}Z`, '#0a0d24'); }
  path('M-200 1330 Q300 1250 700 1330 T1280 1310 V2140 H-200Z', '#1d5a3e', C.ink, 13);
}
turbo({score: 'turbo-0', build({at, duration}) {
  const dig = at('hook', 5), law = at('law'), two = at('law', 4), five = at('law', 12), who = at('who'), shop = at('who', 2), maker = at('who', 5), what = at('what'), wrong = at('what', 4), bill = at('what', 8), limit = at('limit'), floor = at('limit', 4), fin = at('end'), bio = at('end', 4);
  return {
    captionY: 1560,
    captionHide: [[0, law], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .6}, {t: dig, power: 60, flash: .7}, {t: law, power: 14, flash: .4}, {t: two, power: 40, flash: .4}, {t: five, power: 54, flash: .6}, {t: who, power: 14, flash: .4}, {t: shop, power: 44, flash: .4}, {t: maker, power: 26}, {t: what, power: 14, flash: .4}, {t: wrong, power: 24}, {t: bill, power: 36, flash: .3}, {t: limit, power: 14, flash: .4}, {t: floor, power: 56, flash: .6}, {t: fin, power: 24, flash: .5}],
    sfx: [[0, 'thunder', 1], [.3, 'scratch', .7], [.8, 'scratch', .7], [1.3, 'scratch', .7], [dig - .05, 'boom', 1.2], [dig, 'splash', .8], [dig + .1, 'boing', .8], [two, 'punch', 1], [five, 'punch', 1.2], [five + .04, 'bell', .7], [who, 'swing', .8], [shop, 'punch', 1.1], [shop + .04, 'ding', .8], [maker, 'buzz', .8], [what, 'whoosh', .7], [wrong, 'pop', 1], [bill, 'punch', 1], [bill + .04, 'ding', .6], [limit, 'whoosh', .8], [floor, 'boom', 1.1], [floor, 'buzz', .8], [fin, 'boing', .9], [bio, 'pop', 1]],
    camera: t => t < law ? {zoom: 1.02 + .18 * exp(-5 * t) + .1 * exp(-5 * abs(t - dig)), rot: .01 * sin(t * 4)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Digging until something digs back.
          yard(t);
          const up = t >= dig ? spring(t - dig + .05, 13, 6) : 0, shovel = sin(t * 9), rumble = t < dig ? .02 * sin(t * 50) * ease(t, dig - .7, dig) : 0;
          grave(740, 1380, 1.12, .04 + rumble, [['R.I.P.', -360, 96], ['GARANTIEN', -236, 72], ['1 ÅR', -140, 100]]);
          if (up) undead(540, 1450 - 420 * up, 1.02, .1 * sin(t * 9), t, {wave: 1, alive: 1});
          path('M210 1530 Q300 1370 560 1400 Q800 1360 890 1530 Q560 1580 210 1530Z', '#6b4023', C.ink, 13); for (let i = 0; i < 8; i++) oval(320 + i * 64, 1450 + 24 * hash(i), 20 + 14 * hash(i + 3), 16, '#8a5a34', C.ink, 6);
          const u = t - dig, tilt = up ? -.1 : .05 * shovel;
          hero({t, x: up ? 214 - 40 * exp(-3 * u) : 230, y: 1130, s: .86, rot: up ? -.12 * exp(-2 * u) : .06 * shovel, turn: .3, look: .8, tilt, bulge: up ? 1 : 0, mad: up ? 0 : .35, feet: stand(), left: up ? [-200, -200 + 20 * sin(t * 30), -.9] : [110, 60 + 50 * shovel, .3], right: up ? [206, -210 + 20 * sin(t * 30), .9] : [220, 120 + 60 * shovel, .5]});
          if (!up) layer(230 + 190, 1130 + 90 + 50 * shovel, () => { box(-14, -96, 28, 236, 12, '#a4561c', C.ink, 10); path('M-52 130 H52 V210 Q0 290 -52 210Z', '#c9d2e6', C.ink, 12); }, -.5 + .16 * shovel);
          if (!up) spray((t * 1.43) % 1, 520, 1420, 9, {seed: 4 + Math.floor(t * 1.43), speed: 700, up: 700, life: .8, draw: i => oval(0, 0, 16, 13, '#8a5a34', C.ink, 5)}); else spray(u, 540, 1420, 34, {seed: 90, speed: 1300, up: 900, life: 1.4, draw: i => oval(0, 0, 14 + 14 * hash(i), 13, '#8a5a34', C.ink, 5)});
          vignette(.5);
        }],
        [law, () => {
          const long = t > five; stage(t, long ? 'green' : 'blue');
          // A ruler of years that grows from two to five.
          const n = t < two ? 0 : long ? 2 + 3 * clamp((t - five) / .22) : 2;
          for (let i = 0; i < 5; i++) { const on = i < n; box(76 + i * 188, 800, 176, 176, 26, on ? (i > 1 ? C.mint : C.yellow) : '#ffffff26', C.ink, 13); flat(String(i + 1), 164 + i * 188, 892, 110, on ? C.ink : '#ffffff70'); }
          flat('ÅR ETTER KJØPET', 540, 1036, 54, C.paper);
          const hop = 30 * abs(sin(t * 7)), x = mix(300, 760, long ? clamp((t - five) / .3) : 0);
          hero({t, x: 280, y: 1270 - (long ? hop : 0) + 100, s: .74, tilt: .05 * sin(t * 7), turn: .2, bulge: t > two && t < two + .4 ? .8 : 0, wink: pulse(t, five + .6, .18), feet: [[-52, 100, 0], [52, 100, 0]], left: long ? [-206, -190, -1] : [-150, 100, -.2], right: [200, -200 + 14 * sin(t * 10), .6]});
          undead(780, 1290 - (long ? 40 * abs(sin(t * 7 + 1)) : 0), .72, .06 * sin(t * 7), t, {alive: t > two ? 1 : 0, wave: long});
          if (long) party(t - five, 540, 900, {life: 2});
          vignette();
        }],
        [who, () => {
          // Past the factory, straight to the counter.
          const there = t > shop; stage(t, there ? 'green' : 'violet');
          const sx = 760, k = clamp((t - who + .1) / (shop - who + .05));
          layer(170, 1440, () => { path('M-190 0 V-250 L-90 -330 V-250 L10 -330 V-250 L110 -330 V0Z', '#7f8cb0', C.ink, 13); box(54, -520, 62, 250, 8, '#5b6788', C.ink, 12); for (let i = 0; i < 3; i++) { const v = (t * .6 + i / 3) % 1; oval(86 + 60 * v, -540 - 170 * v, 30 + 44 * v, 26 + 36 * v, '#ffffff66'); } box(-150, -190, 220, 74, 12, C.paper, C.ink, 9); flat('PRODUSENT', -40, -152, 36, C.ink, {width: 200}); }, 0, .98);
          if (t > maker) { const c = ease(t, maker, maker + .12); for (const d of [`M40 990 L${mix(40, 300, c)} ${mix(990, 1420, c)}`, `M300 990 L${mix(300, 40, c)} ${mix(990, 1420, c)}`]) { line(d, C.ink, 58); line(d, C.red, 36); } }
          layer(sx, 1440, () => { box(-290, -620, 590, 620, 24, '#ffe7c2', C.ink, 14); for (let i = 0; i < 5; i++) path(`M${-330 + i * 132} -640 H${-198 + i * 132} V-520 A66 66 0 0 1 ${-330 + i * 132} -520Z`, i % 2 ? '#fff' : C.red, C.ink, 12); box(-230, -330, 460, 200, 20, '#1b2446', C.ink, 12); box(-300, -190, 610, 190, 18, '#a4561c', C.ink, 13); box(-250, -772, 510, 132, 22, C.paper, C.ink, 13); flat('BUTIKKEN', 4, -704, 84, C.ink, {width: 450}); });
          undead(sx + 60, 1140 - (there ? 0 : 200), there ? .5 : 0, .2 * thud(t, shop), t, {alive: 1, wave: 1});
          hero({t, x: mix(-160, 470, k), y: 1130, s: .84, turn: .4, look: .8, rot: there ? 0 : .12, mad: .35, tilt: .05 * sin(t * 9), feet: there ? stand() : run(t, 22), left: [-180, 40 + (there ? 0 : 60 * sin(t * 22)), -.4], right: there ? [250, 40, .4] : [190, -40, .3]});
          if (!there) undead(mix(-160, 470, k) + 220, 1040, .5, .2, t, {alive: 1});
          bang(t - shop, sx + 40, 1210, 210, C.yellow, .32);
          vignette();
        }],
        [what, () => {
          stage(t, 'orange');
          const inn = rise(t, what, 14, 8), done = t > bill;
          hero({t, x: 540, y: 1290 + 500 * (1 - inn), s: .9, tilt: .05 * sin(t * 6), look: 0, wink: pulse(t, bill + .5, .18), feet: null, left: [-310, -200, -.3], right: [310, -200, .3]});
          card(540, 880 - 700 * (1 - inn), 820, 560, () => {
            flat('Vare: mobil', -360, -120, 58, C.ink, {align: 'left', weight: 800});
            if (t > wrong) { layer(0, 0, () => flat('Feil: slår seg ikke på', -360, -20, 58, C.red, {align: 'left', width: 720}), 0, 1); line(`M-360 26 H${mix(-360, 300, ease(t, wrong, wrong + .3))}`, C.red, 9); }
            flat('Kvittering:', -360, 92, 58, C.ink, {align: 'left', weight: 800});
            box(-6, 48, 88, 88, 16, '#fff', C.ink, 9); if (done) line('M14 92 L36 116 L82 50', C.ink, 32), line('M14 92 L36 116 L82 50', C.green, 18);
            line('M-360 200 H40', '#b9c4da', 9);
          }, {rot: .012 * sin(t * 4), head: 'KLAGE', headFill: C.red});
          stamp(t, bill + .3, 'SENDT', 540, 1080, 64, {col: C.green, bg: '#eafff5'});
          for (const side of [-1, 1]) paw(540 + side * 286, 1110, side * .25, 1);
          vignette();
        }],
        [limit, () => {
          // Slow fall, hard floor.
          const down1 = clamp((t - limit + .1) / (floor - limit + .1)), hit = t > floor;
          stage(t, hit ? 'red' : 'night', {floor: 1440, speed: hit ? .6 : .1});
          hero({t, x: 280, y: 1130, s: .9, turn: .3, look: .8, bulge: 1, tilt: .05 * sin(t * (hit ? 30 : 6)), feet: stand(), left: hit ? [-120, -250, -.3] : [-200, -120, -.8], right: hit ? [120, -250, .3] : [250, -60, .4]});
          undead(780, hit ? 1360 : mix(560, 1300, down1 * down1), .8, hit ? 1.45 : down1 * 2.2, t, {alive: 0});
          if (hit) { for (let i = 0; i < 9; i++) { const a = PI + i * PI / 8, r = 130 + 120 * hash(i); line(`M780 1450 L${780 + r * cos(a)} ${1450 - .5 * r * sin(a)} L${780 + 1.6 * r * cos(a + .1)} ${1450 - .8 * r * sin(a + .1)}`, C.ink, 9); } bang(t - floor, 780, 1330, 280, C.yellow, .34); spray(t - floor, 780, 1330, 22, {seed: 60, speed: 1100, up: 700, life: 1, draw: i => path('M0 -18 L16 12 L-14 10Z', '#dff4ff', C.ink, 5)}); }
          vignette(.5);
        }],
        [fin, () => {
          yard(t);
          const inn = rise(t, fin, 14, 7), a = sin(t * 7.4), hop = 34 * abs(a);
          grave(884, 1370, .72, .05, [['GARANTI', -300, 72], ['1 ÅR', -200, 90]]);
          undead(730, 1160 - hop + 400 * (1 - inn), .84, .14 * a, t, {alive: 1, wave: 1});
          hero({t, x: 330, y: 1130 - 34 * abs(cos(t * 7.4)) + 400 * (1 - inn), s: .92, rot: -.08 * a, tilt: .07 * a, turn: .2, wink: pulse(t, fin + .9, .2), feet: stand(), ...cheer(t)});
          party(t - fin);
          vignette(.4);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'GARANTIEN ER DØD', 540, 300, 104); slam(t, t < dig ? -.35 : dig, 'GRAV OPP MOBILEN!', 540, 424, 104, {fill: C.yellow, rot: -.03}); }],
        [law, () => { slam(t, law, 'DU KAN KLAGE I', 540, 320, 104); if (t > two) slam(t, t > five ? five : two, t > five ? '5 ÅR' : '2 ÅR', 540, 540, 196, {fill: C.yellow}); note(t > five ? 'Når varen er ment å vare mye lenger enn to år' : 'Forbrukerkjøpsloven § 27'); }],
        [who, () => { slam(t, who, 'KLAG TIL', 540, 320, 112); if (t > shop) slam(t, shop, 'BUTIKKEN', 540, 458, 152, {fill: C.yellow}); }],
        [what, () => { slam(t, what, 'SKRIV HVA SOM', 540, 320, 104); if (t > wrong) slam(t, wrong, 'ER FEIL', 540, 446, 130, {fill: C.yellow}); }],
        [limit, () => { slam(t, limit, 'MISTET DU DEN?', 540, 320, 114); if (t > floor) slam(t, floor, 'DIN FEIL', 540, 460, 156, {fill: C.yellow}); }],
        [fin, () => { slam(t, fin, 'LAGRE DENNE!', 540, 326, 126, {fill: C.yellow, rot: -.02}); slam(t, bio, 'før neste ting ryker', 540, 446, 80); pill('cashbacknorge.no', 508, 1596, 42, {bg: C.ink, ink: C.paper, edge: C.paper}); }],
      ]);
    },
  };
}});
