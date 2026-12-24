// 125 · Birthday gifts. Every offer is quoted from the shop's own page in script.json.
const CAKE = [[330, 210, '#ff7eb0', '#d83a7c'], [250, 190, '#ffd3e4', '#f08fb8'], [170, 170, '#ff7eb0', '#d83a7c']];
function candle(x, y, t, s = 1, lit = true) {
  layer(x, y, () => {
    box(-15, -104, 30, 108, 9, '#fff', C.ink, 9); for (let i = 0; i < 3; i++) line(`M-10 ${-82 + i * 30} L10 ${-94 + i * 30}`, '#2f6dff', 9);
    if (lit) { glow(0, -140, 62, '#ffcf4ac0'); path(`M0 -112 C-30 -128 -14 -160 ${5 * sin(t * 19)} -192 C16 -160 30 -128 0 -112Z`, C.yellow, C.ink, 8); path(`M0 -116 C-12 -128 -6 -140 ${2 * sin(t * 19)} -154 C8 -140 12 -128 0 -116Z`, C.orange); }
  }, 0, s);
}
// Bottom centre at (x, y). hole > 0 leaves the top open for the quokka.
function cake(x, y, s, t, {squash = 0, candles = true, tiers = 3} = {}) {
  layer(x, y, () => {
    oval(0, 6, 420, 42, '#dfe6f5', C.ink, 13);
    let base = 0;
    CAKE.slice(0, tiers).forEach(([r, h, icing, edge], i) => {
      box(-r, base - h, 2 * r, h, 30, linear(-r, 0, r, 0, '#fff3dc', '#ffe0ad', '#eab36a'), C.ink, 13);
      let d = `M${-r - 9} ${base - h + 18} Q${-r - 9} ${base - h - 18} ${-r + 24} ${base - h - 18} H${r - 24} Q${r + 9} ${base - h - 18} ${r + 9} ${base - h + 18}`; const n = 6 - i;
      for (let j = 0; j < n; j++) { const a = r + 9 - (2 * r + 18) * j / n, b = r + 9 - (2 * r + 18) * (j + 1) / n, m = 46 + 40 * hash(j + i * 9); d += ` V${base - h + 30} C${a} ${base - h + m + 40} ${b} ${base - h + m + 40} ${b} ${base - h + 30}`; }
      path(d + 'Z', down(base - h - 18, base - h + 100, icing, edge), C.ink, 12);
      for (let j = 0; j < 9 - i * 2; j++) box(-r + 40 + (2 * r - 80) * hash(j + i * 13), base - 52 - 34 * hash(j + 40), 24, 10, 5, confettiColors[(j + i) % 6]);
      base -= h;
    });
    if (candles) for (const [cx, cy] of [[-292, -210], [292, -210], [-212, -400], [212, -400]].slice(0, tiers > 1 ? 4 : 2)) candle(cx, cy - 10, t + cx, .8);
  }, 0, s * (1 + squash * .5), s * (1 - squash));
}
const hat = (tilt = 0) => layer(5, -124, () => layer(14, -196, () => {
  path('M-72 28 L6 -148 L74 24 Q0 52 -72 28Z', linear(-70, 0, 70, 0, '#2df29a', '#12b873'), C.ink, 11);
  line('M-46 -26 Q6 4 52 -28 M-24 -78 Q6 -60 32 -78', C.yellow, 15);
  oval(6, -152, 28, 28, C.yellow, C.ink, 9);
}, .06), tilt);
function cup(x, y, s, rot, level, t) {
  layer(x, y, () => {
    line('M40 -300 L96 -486 L190 -512', C.ink, 40); line('M40 -300 L96 -486 L190 -512', C.red, 21);
    const p = new Path2D('M-168 -250 L-122 230 Q0 262 122 230 L168 -250Z'); paint(p, '#ffffff55');
    ctx.save(); ctx.clip(p); const top = mix(230, -200, level); box(-190, top, 380, 500, 0, down(top, 230, '#d69a63', '#8b4c22')); path(`M-190 ${top} Q-90 ${top - 28 * sin(t * 6)} 0 ${top} T190 ${top} V${top + 70} H-190Z`, '#fff0d8'); ctx.restore();
    paint(p, null, C.ink, 14); box(-190, -300, 380, 66, 26, '#ffffffd8', C.ink, 13); box(-140, -90, 280, 150, 24, C.paper, C.ink, 9); shout('0 kr', 0, -14, 92, {w: 0, fill: C.green});
  }, rot, s);
}
function slice(x, y, s, rot, bites) {
  layer(x, y, () => {
    // Bites are cut from the right with a clip in the shape of the remaining slice.
    const edge = 300 - bites * 190, p = new Path2D(); let d = `M-420 -420 H${edge}`;
    for (let i = 0; i < 5; i++) d += ` a62 62 0 0 0 0 124`; d += ' H-420Z'; p.addPath(new Path2D(d));
    ctx.save(); if (bites) ctx.clip(p);
    path('M-270 -110 L250 -170 Q300 -172 300 -128 V150 Q300 176 270 176 H-240 Q-270 176 -270 150Z', '#ffe0ad', C.ink, 14); box(-262, 6, 554, 46, 0, '#ff5d78'); line('M-262 6 H292 M-262 52 H292', C.ink, 8);
    path('M-284 -96 Q-286 -130 -250 -134 L250 -196 Q314 -200 314 -140 V-92 C300 -40 250 -40 240 -84 C220 -34 160 -30 140 -76 C120 -26 60 -22 40 -70 C20 -18 -50 -14 -70 -64 C-90 -10 -160 -8 -180 -60 C-200 -14 -280 -30 -284 -96Z', '#fff', C.ink, 13);
    ctx.restore();
    if (bites < .5) layer(70, -218, () => { path('M0 74 C-86 20 -84 -56 0 -46 C84 -56 86 20 0 74Z', C.red, C.ink, 11); path('M-44 -44 L0 -74 L44 -44 L0 -28Z', '#12b873', C.ink, 8); for (const [a, b] of [[-28, -10], [22, -12], [-4, 18]]) oval(a, b, 5, 7, C.yellow); });
  }, rot, s);
}
function present(x, y, s, rot, open) {
  layer(x, y, () => {
    if (open > 0) glow(0, -120, 280 * open, '#fff3a6cc');
    box(-170, -110, 340, 300, 24, down(-110, 190, '#7a3ff0', '#3d1296'), C.ink, 14); box(-32, -110, 64, 300, 0, C.mint, C.ink, 9);
    layer(-190, -120, () => layer(190, -40, () => { box(-192, -40, 384, 86, 18, '#8f5bff', C.ink, 14); box(-36, -40, 72, 86, 0, C.mint, C.ink, 9); for (const side of [-1, 1]) layer(0, -42, () => path('M0 0 C-36 -100 -160 -108 -150 -40 C-142 8 -56 8 0 0Z', C.mint, C.ink, 11), 0, side, 1); }), -.55 * open);
  }, rot, s);
}
turbo({score: 'turbo-1', build({at, end, duration}) {
  const one = at('one'), two = at('two'), three = at('three'), rit = at('three', 3), caught = at('catch'), fin = at('end');
  const free = at('hook', 6), join = at('catch', 3), before = at('catch', 6), count = at('end', 2), bio = at('end', 10);
  const bites = [two + .45, two + .85, two + 1.25].filter(b => b < three - .1);
  return {
    captionY: 1540,
    captionHide: [[0, one], [fin, duration]],
    hits: [{t: .02, power: 52, flash: .8}, {t: free, power: 38, flash: .5}, {t: one, power: 18, flash: .4}, {t: two, power: 18, flash: .4}, ...bites.map(t => ({t, power: 16})), {t: three, power: 18, flash: .4}, {t: rit, power: 26, flash: .4},
      {t: caught, power: 16, flash: .4}, {t: join, power: 18}, {t: at('catch', 5), power: 44, flash: .5}, {t: before, power: 18}, {t: fin, power: 26, flash: .5}, {t: count, power: 26}],
    sfx: [[0, 'boom', 1], [.02, 'splash', .8], [.1, 'horn', 1], [free, 'horn', .8], [free, 'punch', .8], [one, 'swing', .7], [one + .1, 'ding', .8], ...[.35, .55, .75].map(d => [one + d, 'pop', .6]), [two, 'swing', .7], [two + .08, 'ding', .8], ...bites.map(t => [t, 'punch', .6]),
      [three, 'swing', .7], [three + .1, 'ding', .8], [rit, 'pop', 1.1], [rit + .08, 'bell', .4], [caught, 'buzz', .8], [at('catch', 5), 'punch', 1.2], [at('catch', 5) + .06, 'ding', .7], [fin, 'horn', .9], [count, 'punch', .8], [bio, 'pop', 1]],
    camera(t) {
      if (t < one) return {zoom: 1.02 + .24 * exp(-5 * t) + .05 * exp(-5 * abs(t - free)), y: 960 - 50 * exp(-5 * t), rot: .012 * sin(t * 8)};
      if (t < fin && t > caught) return {zoom: 1 + .05 * exp(-6 * abs(t - at('catch', 5)))};
      return {};
    },
    paint(t) {
      if (t < one) {
        // Out of the cake on frame one.
        rays(t, '#e5287d', '#ff4a98', {y: 980, speed: .8});
        halftone('#7a0a4080', {t});
        speedLines(t, .9 * (1 - ease(t, .02, .5)), {y: 900});
        path('M-200 1480 H1280 V2140 H-200Z', '#8a0f50'); line('M-200 1480 H1280', C.ink, 12);
        const up = 1 - exp(-9 * (t + .1)), y = mix(1130, 1012, up) - 60 * sin(min(PI, t * 5)) * exp(-2 * t) - 14 * abs(sin(t * 8)), tilt = .07 * sin(t * 9);
        hero({t, x: 540, y, s: .92, tilt, bulge: t < .5 ? 1 - ease(t, .35, .5) : 0, wink: pulse(t, free + .5, .18), left: [-222, -210 + 30 * sin(t * 15), -1.1], right: [222, -210 - 30 * sin(t * 15), 1.1], feet: null, front: () => hat(tilt)});
        const squash = .14 * exp(-6 * t) * cos(t * 30);
        cake(540, 1480, .92, t, {squash, tiers: 2});
        // Icing torn open around the hole.
        layer(540, 1480, () => {
          for (let i = 0; i < 9; i++) { const x = i * 52.5 - 210, h = 44 * hash(i + 2); path(`M${x - 38} -386 Q${x - 30} ${-440 - h} ${x + 4} ${-456 - h} Q${x + 34} -434 ${x + 40} -386Z`, i % 2 ? '#ffd3e4' : '#ff7eb0', C.ink, 9); }
          box(-240, -414, 480, 46, 22, '#ffd3e4', C.ink, 11);
        }, 0, .92 * (1 + squash * .5), .92 * (1 - squash));
        spray(t + .24, 540, 1080, 40, {seed: 31, speed: 1500, up: 900, life: 1.5, spread: PI * 1.1, angle: -PI / 2, draw: i => oval(0, 0, 17 + 17 * hash(i), 15 + 12 * hash(i + 4), i % 3 ? '#ff9cc4' : '#fff3dc', C.ink, 7)});
        spray(t + .3, 540, 1000, 50, {seed: 640, speed: 1500, up: 1000, gravity: 1300, life: 3, draw: confetti});
        if (t > free) spray(t - free, 540, 900, 34, {seed: 940, speed: 1400, up: 900, gravity: 1400, life: 2.2, draw: confetti});
        vignette(.35);
        return;
      }
      if (t < two) {
        const inn = spring(t - one + .08, 14, 8), sip = ease(t, one + .3, two - .1);
        rays(t, '#1457e6', '#2f73ff', {y: 960, speed: .3});
        halftone('#0a1a6b80', {t});
        path('M-200 1440 H1280 V2140 H-200Z', '#0a2a86'); line('M-200 1440 H1280', C.ink, 12);
        cup(344, 1184 - 900 * (1 - inn), 1, .02 * sin(t * 5), mix(.96, .3, sip), t);
        const tilt = -.1 + .04 * sin(t * 9);
        hero({t, x: 806, y: 1132, s: .98, turn: -.5, look: -.8, tilt, bulge: sip > .1 ? .8 : 0, squash: .03 * sin(t * 14), feet: stand(), left: [-250, 20, -.4], right: [150, 110, .2], front: () => hat(tilt)});
        vignette(.35);
        return;
      }
      if (t < three) {
        const n = bites.filter(b => t >= b).length, last = n ? t - bites[n - 1] : 9, inn = spring(t - two + .08, 14, 8), lean = exp(-10 * last) * (n > 0);
        rays(t, '#e5287d', '#ff4a98', {y: 960, speed: .3});
        halftone('#7a0a4080', {t});
        path('M-200 1440 H1280 V2140 H-200Z', '#8a0f50'); line('M-200 1440 H1280', C.ink, 12);
        oval(372, 1420, 350, 40, '#dfe6f5', C.ink, 13);
        slice(372, 1230 - 800 * (1 - inn), 1, 0, n);
        const tilt = -.16 * lean + .04 * sin(t * 6);
        hero({t, x: 846 - 70 * n - 50 * lean, y: 1120, s: .94, turn: -.5, look: -.8, rot: -.12 * lean, tilt, squash: .05 * sin(t * 26) * (n > 0), feet: stand(), left: [-196, -30, -.4], right: [186, 60, .3], front: () => hat(tilt)});
        spray(last, 846 - 70 * n - 190, 1100, 16, {seed: 90 + n, speed: 800, up: 500, life: .7, draw: i => box(-10, -8, 20, 16, 5, i % 2 ? '#ffe0ad' : '#ff9cc4', C.ink, 4)});
        vignette(.35);
        return;
      }
      if (t < caught) {
        const inn = spring(t - three + .08, 15, 8), k = spring(t - rit + .04, 15, 8), open = clamp((t - rit - .15) / .16);
        rays(t, '#5a1fc4', '#7434e6', {y: 960, speed: .3});
        halftone('#26096e90', {t});
        path('M-200 1440 H1280 V2140 H-200Z', '#2f0f80'); line('M-200 1440 H1280', C.ink, 12);
        const tilt = .06 * sin(t * 7);
        hero({t, x: 540, y: 1216, s: .8, tilt, turn: t < rit ? -.3 : .3, look: t < rit ? -.8 : .8, wink: pulse(t, rit + .5, .18), feet: [[-52, 300, 0], [52, 300, 0]], left: [mix(-150, -230, inn), mix(100, -130 + 10 * sin(t * 10), inn), -.6], right: [mix(150, 230, k), mix(100, -130 - 10 * sin(t * 10), k), .6], front: () => hat(tilt)});
        layer(252 - 700 * (1 - inn), 860, () => {
          const p = 'M-206 -128 H206 V-40 A34 34 0 0 0 206 40 V128 H-206 V40 A34 34 0 0 0 -206 -40Z'; layer(9, 16, () => path(p, '#02051266')); path(p, C.yellow, C.ink, 14);
          shout('BURSDAG', 0, -56, 66, {w: 0, fill: C.ink, width: 330}); shout('KUPONG', 0, 14, 76, {w: 0, fill: C.red, width: 330}); shout('i Narvesen-appen', 0, 84, 38, {w: 0, fill: C.ink, width: 340, weight: 800});
        }, -.07 + .02 * sin(t * 5));
        if (k > 0) { present(832 + 700 * (1 - k), 880, .88, .04 * sin(t * 6), open); if (open) spray(t - rit - .16, 808, 800, 26, {seed: 210, speed: 1000, up: 900, life: 1.5, draw: confetti}); }
        vignette(.35);
        return;
      }
      if (t < fin) {
        // Sign up first: the card is stamped before the candles are lit.
        const stamped = at('catch', 5), u = t - stamped, inn = spring(t - caught + .08, 15, 8), thud = u > 0 ? exp(-8 * u) * cos(u * 34) : 0, glad = u > 0;
        rays(t, glad ? '#0a9a5f' : '#c50f2f', glad ? '#14bd77' : '#e9213f', {y: 900, speed: .3});
        halftone(glad ? '#04261d80' : '#5d061c80', {t});
        const tilt = glad ? .06 * sin(t * 8) : .04 * sin(t * 26);
        hero({t, x: 540, y: 1330 + 400 * (1 - inn), s: .86, squash: .1 * thud, bulge: glad ? 0 : 1, tilt, wink: pulse(t, stamped + .7, .18), left: [-300, -300, -.3], right: [300, -300, .3], feet: null});
        layer(540, 850 - 600 * (1 - inn), () => {
          box(-388, -232, 800, 500, 44, '#02051255'); box(-400, -248, 800, 500, 44, C.paper, C.ink, 14); box(-394, -242, 788, 118, [38, 38, 0, 0], '#2f6dff'); line('M-394 -124 H394', C.ink, 9);
          shout('KUNDEKLUBB', 0, -182, 74, {w: 0});
          [['Navn', 'Quokka'], ['Født', '14. januar']].forEach(([a, b], i) => { shout(a, -350, -58 + i * 104, 46, {w: 0, fill: '#5b6480', align: 'left', weight: 800}); box(-190, -98 + i * 104, 540, 80, 18, '#e7edfa', C.ink, 6); shout(b, -164, -56 + i * 104, 50, {w: 0, fill: C.ink, align: 'left', width: 490}); });
          if (u > -.12) layer(110, 176, () => { box(-226, -56, 452, 112, 18, '#eafff5', C.green, 13); shout('MELDT INN', 0, 2, 76, {w: 0, fill: C.green, width: 410}); }, -.09, u < 0 ? 2.2 + u * -4 : 1 + .5 * exp(-14 * u), undefined, u < 0 ? 1 + u / .12 : 1);
        }, .012 * sin(t * 4), 1 + .04 * thud);
        for (const s of [-1, 1]) paw(540 + s * 258, 1090 - 600 * (1 - inn), s * .25, .98);
        vignette(.35);
        return;
      }
      const u = t - fin, inn = spring(u + .05, 13, 7), hop = 16 * abs(sin(t * 7)), tilt = .06 * sin(t * 7);
      rays(t, '#e5287d', '#ff4a98', {y: 1000, speed: .5});
      halftone('#7a0a4080', {t});
      path('M-200 1500 H1280 V2140 H-200Z', '#8a0f50'); line('M-200 1500 H1280', C.ink, 12);
      hero({t, x: 540, y: 1094 - hop + 700 * (1 - inn), s: .84, tilt, wink: pulse(u, 1.4, .2), left: [-216, -200 + 26 * sin(t * 14), -1.1], right: [216, -200 - 26 * sin(t * 14), 1.1], feet: null, front: () => hat(tilt)});
      cake(540, 1510 + 700 * (1 - inn), .74, t, {tiers: 2, squash: .03 * sin(t * 14)});
      spray(u + .1, 540, 1000, 54, {seed: 910, speed: 1500, up: 1100, gravity: 1200, life: 3.4, draw: confetti});
      vignette(.35);
    },
    overlay(t) {
      const note = text => pill(text, 508, 1650, 32, {bg: C.ink, ink: C.paper, edge: C.paper});
      if (t < one) {
        slam(t, -.4, 'BURSDAG I JANUAR?', 540, 330, 104);
        slam(t, t < free ? -.35 : free, 'GRATIS TING!', 540, 456, 138, {fill: C.yellow, rot: -.03});
      } else if (t < two) {
        slam(t, one, 'GRATIS DRIKKE', 540, 330, 122, {fill: C.yellow});
        slam(t, one + .14, 'Espresso House', 540, 448, 82);
        note('For medlemmer av Fika Club');
      } else if (t < three) {
        slam(t, two, 'GRATIS KAKE', 540, 330, 134, {fill: C.yellow});
        slam(t, two + .14, 'Jordbærpikene', 540, 448, 82);
        note('Krever minst ett kjøp siste 6 måneder');
      } else if (t < caught) {
        slam(t, three, 'KUPONG', 540, 330, 134, {fill: t < rit ? C.yellow : C.paper});
        if (t > rit) slam(t, rit, '+ GAVE', 540, 466, 134, {fill: C.yellow});
        note('Narvesen-appen · My Rituals');
      } else if (t < fin) {
        slam(t, caught, 'MELD DEG INN', 540, 330, 126);
        slam(t, before, 'FØR BURSDAGEN!', 540, 456, 116, {fill: C.yellow, rot: -.02});
      } else {
        slam(t, fin, 'OVER 50', 540, 320, 150, {fill: C.yellow, rot: -.02});
        slam(t, count + .2, 'bursdagsfordeler', 540, 440, 84);
        if (t > bio) pill('Lenke i bio', 540, 556, 70, {s: spring(t - bio, 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no', 508, 1600, 42, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
    },
  };
}});
