// 122 · A delayed flight can be shaken for money. Amounts, exceptions and the fee are quoted in script.json.
function plane(x, y, s, rot, {scared = 0, t = 0, flipY = 1, prop = 0} = {}) {
  layer(x, y, () => {
    path('M-40 -52 L-168 -214 L-86 -214 L96 -52Z', '#b9c6e4', C.ink, 13);
    path('M-352 -34 L-424 -198 L-322 -198 L-218 -62Z', down(-198, -34, '#ff9d1c', '#ff6a1c'), C.ink, 13);
    path('M-398 -34 Q-300 -96 -120 -98 H170 Q352 -92 396 18 Q372 92 190 96 H-150 Q-330 88 -398 -34Z', down(-98, 96, '#ffffff', '#e8eefb', '#a9b7d8'), C.ink, 14);
    path('M-384 -8 Q-180 34 396 20 Q386 52 350 66 Q-120 88 -300 42Z', '#ff8a1c');
    for (let i = 0; i < 6; i++) box(-214 + i * 66, -58, 38, 50, 17, '#2a4a9c', C.ink, 7);
    // The cockpit has eyes, so the plane can look caught.
    for (const [ex, r] of [[236, 40], [316, 35]]) { oval(ex, -34, r, r * 1.1, '#fff', C.ink, 9); oval(ex + (scared ? 0 : 9), -30 + (scared ? 4 * sin(t * 50) : 0), r * (scared ? .28 : .5), r * (scared ? .3 : .55), C.ink); }
    if (scared) oval(300, 40, 24, 19 + 5 * sin(t * 40), '#4a0d1c', C.ink, 7); else line('M262 34 Q300 60 336 32', C.ink, 10);
    path('M-30 44 L-196 214 L-96 214 L132 44Z', down(44, 214, '#dfe7f7', '#9fb0d6'), C.ink, 13);
    layer(-58, 132, () => { box(-62, -30, 124, 60, 28, '#56638f', C.ink, 10); oval(62, 0, 15, 29, '#1b2446', C.ink, 7); }, 0, .9);
  }, rot, s, s * flipY);
}
function suitcase(x, y, s, col, rot = 0) {
  layer(x, y, () => {
    line('M-38 -84 V-128 H38 V-84', C.ink, 26); line('M-38 -84 V-128 H38 V-84', '#c9d2e6', 11);
    box(-104, -90, 208, 176, 28, col, C.ink, 12); for (const u of [-46, 46]) line(`M${u} -80 V76`, '#00000038', 12);
    for (const u of [-66, 66]) oval(u, 98, 17, 17, C.ink);
  }, rot, s);
}
function cloud(x, y, s, t) {
  layer(x, y, () => {
    path('M-24 60 L-92 190 L-32 190 L-66 300 L70 142 L6 142 L52 60Z', C.yellow, C.ink, 12);
    for (const [cx, cy, r] of [[-140, 20, 92], [-50, -52, 122], [86, -30, 106], [160, 34, 76], [10, 40, 100]]) oval(cx, cy, r + 8, r + 8, C.ink);
    for (const [cx, cy, r] of [[-140, 20, 92], [-50, -52, 122], [86, -30, 106], [160, 34, 76], [10, 40, 100]]) oval(cx, cy, r - 6, r - 6, '#7f8fb8');
    for (const u of [-54, 58]) { oval(u, 0, 25, 28, '#fff', C.ink, 7); oval(u, 6, 11, 12, C.ink); line(`M${u - 34} ${u < 0 ? -44 : -22} L${u + 34} ${u < 0 ? -22 : -44}`, C.ink, 14); }
    line('M-28 62 Q2 40 32 62', C.ink, 11);
    for (let i = 0; i < 12; i++) { const v = (t * 1.1 + i / 12) % 1; star(-190 + 380 * hash(i + 4) + 26 * sin(t * 4 + i), 110 + 330 * v, 21 * min(1, 5 * (1 - v)), '#fff', t * 3 + i); }
  }, 0, s);
}
function engine(x, y, s, t) {
  layer(x, y, () => {
    for (let i = 0; i < 9; i++) { const v = (t * .9 + i / 9) % 1; oval(-30 + 90 * sin(i * 2.4 + v * 3), -110 - 210 * v, 28 + 52 * v, 28 + 52 * v, 'rgba(40,46,76,' + .55 * (1 - v) + ')'); }
    box(-168, -112, 336, 224, 104, down(-112, 112, '#cbd5ec', '#7587b5'), C.ink, 13);
    oval(128, 0, 66, 112, '#1b2446', C.ink, 12);
    layer(128, 0, () => { for (let i = 0; i < 6; i++) layer(0, 0, () => box(-9, -84, 18, 84, 8, '#9fb0d6'), i * tau / 6); oval(0, 0, 20, 20, C.orange, C.ink, 7); }, t * 2 + .35 * sin(t * 25), .56, 1);
    layer(-46, -6, () => { line('M-64 62 L28 -30', C.ink, 48); line('M-64 62 L28 -30', C.yellow, 27); path('M10 -78 A54 54 0 1 0 82 -4 L46 -2 L16 -34Z', C.yellow, C.ink, 11); }, .3 * sin(t * 12));
  }, .03 * sin(t * 40), s);
}
function verdict(x, y, text, good, k, size = 56) {
  if (k <= 0) return;
  layer(x, y, () => { ctx.font = `900 ${size}px Mont`; const w = ctx.measureText(text).width + 64; box(-w / 2 + 6, -46, w, 108, 20, '#02051266'); box(-w / 2, -56, w, 108, 20, good ? C.mint : C.red, C.ink, 11); shout(text, 0, 0, size, {w: 0, fill: good ? C.deep : '#fff'}); }, -.06, k);
}
turbo({score: 'turbo-0', build({at, end, duration}) {
  const rule = at('rule'), fam = at('family'), but = at('but'), how = at('how'), fin = at('end');
  const shake = at('hook', 2), late = at('rule', 3), money = at('rule', 12), top = at('rule', 14);
  const total = at('family', 6), bad = at('but', 1), good = at('but', 3), okay = at('but', 6), self = at('how', 2), hired = at('how', 5), fee = at('how', 10), bio = at('end', 6);
  const steps = [[money - .06, 250, 'under 150 mil', ''], [mix(money, top, .5), 400, 'over 150 mil', 'i EU/EØS'], [top - .04, 600, 'over 350 mil', 'ut av EU/EØS']];
  const kids = [[196, .7, 0], [444, .62, .1], [676, .5, .2], [884, .44, .3]].map(([x, s, d], i) => ({x, s, pop: fam + .12 + d, coin: mix(at('family', 1), total - .3, i / 3)}));
  return {
    captionY: t => t > money - .12 && t < fam ? 1590 : t < how ? 1500 : 1540,
    captionHide: [[0, rule], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .7}, {t: shake, power: 34, flash: .4}, {t: at('hook', 3), power: 26}, {t: at('hook', 4), power: 22}, {t: rule, power: 14, flash: .4}, {t: late, power: 34, flash: .4}, ...steps.map(([t]) => ({t: t + .1, power: 24})),
      ...kids.map(k => ({t: k.coin, power: 8})), {t: total, power: 42, flash: .6}, {t: but, power: 14, flash: .3}, {t: bad, power: 26}, {t: good, power: 14}, {t: okay, power: 26}, {t: how, power: 12, flash: .3}, {t: self, power: 18}, {t: hired, power: 18}, {t: fee, power: 14}, {t: fin, power: 24, flash: .5}],
    sfx: [[0, 'boom', .7], [.04, 'swing', .9], ...[0, .14, .28, .42, .56, .7].map(d => [shake + d, 'coins', .55]), [shake, 'punch', 1], [at('hook', 4), 'coins', .8], [rule, 'swing', .7], ...[.1, .2, .3, .4].map(d => [rule + d, 'pop', .5]), [late, 'buzz', 1], [late, 'punch', .8],
      ...steps.flatMap(([t]) => [[t, 'swing', .6], [t + .1, 'punch', .8]]), [top + .1, 'bell', .5], ...kids.map(k => [k.coin, 'ding', .5]), [total, 'boom', .9], [total, 'coins', 1.1], [but, 'swing', .7], [bad, 'buzz', .9], [good, 'swing', .7], [okay, 'ding', 1], [okay, 'punch', .6],
      [how, 'swing', .7], [self, 'pop', 1.1], [hired, 'pop', 1.1], [fee, 'punch', .5], [fin, 'swing', 1], [fin + .1, 'ding', .7], [bio, 'pop', 1]],
    camera(t) {
      if (t < rule) return {zoom: 1.03 + .2 * exp(-6 * t) + .05 * exp(-5 * abs(t - shake)), rot: .014 * sin(t * 9)};
      if (t < fam) return {zoom: 1 + .06 * exp(-6 * abs(t - late))};
      if (t < but) return {zoom: 1 + .06 * exp(-5 * abs(t - total))};
      return {};
    },
    paint(t) {
      if (t < rule) {
        // Upside down, the plane drops coins with every shake.
        const go = ease(t, 0, .3), amp = mix(.5, 1, ease(t, shake - .1, shake + .05)), w = t * 34;
        rays(t, '#0f8be0', '#2ba4f5', {y: 860, speed: .7});
        halftone('#06306e90', {t});
        speedLines(t, .7 * (1 - ease(t, .05, .5)) + .35 * exp(-4 * max(0, t - shake)) * (t > shake), {y: 800});
        path('M-200 1560 H1280 V2140 H-200Z', '#0a3a8a'); line('M-200 1560 H1280', C.ink, 12);
        const px = 540 + 34 * amp * sin(w), py = 800 + 46 * amp * cos(w * .5) + 30 * (1 - go), tip = .13 * amp * sin(w * .5 + .6);
        const heap = ease(t, .2, rule);
        for (let i = 0; i < 46; i++) { if (i / 46 > heap) continue; layer(120 + 840 * hash(i + 17), 1590 - 74 * hash(i + 3) * (1 - abs(hash(i + 17) - .5) * 1.3), () => coin(i * 1.3, 44), hash(i) - .5); }
        const falling = back => { for (let i = 0; i < 26; i++) {
          if ((i % 3 > 0) !== back) continue;
          const v = (t * 1.35 + i / 26) % 1;
          const x0 = px + (hash(i + 5) - .5) * 620;
          layer(mix(x0, x0 + (hash(i + 8) - .5) * 260, v), py + 60 + 840 * v * v + 60 * v, () => coin(t * 11 + i, 38 + 14 * hash(i + 2)), 0, min(1, v * 9) * (v > .95 ? 0 : 1));
        } };
        falling(true);
        hero({t, x: 540, y: 1258 + 14 * abs(cos(w * .5)), s: 1.02, bulge: t < shake ? 1 : 0, mad: t >= shake ? .55 : 0, look: 0, tilt: .07 * sin(w * .5), squash: .05 * cos(w), feet: stand(), left: [px - 540 - 226, py - 1258 + 104, -.4], right: [px - 540 + 226, py - 1258 + 104, .4]});
        plane(px, py, 1.06, PI + tip, {scared: 1, t, flipY: 1});
        for (const s of [-1, 1]) paw(px + s * 226, py + 96, s * .3, 1.1);
        falling(false);
        vignette(.4);
        return;
      }
      if (t < money - .12) {
        // The arrivals board flips from on time to three hours late.
        const inn = spring(t - rule + .08, 15, 8), k = clamp((t - late) / .16), red = t > late;
        rays(t, red ? '#c50f2f' : '#1b2a6b', red ? '#e02644' : '#24388a', {y: 800, speed: .25});
        halftone('#050a2a90', {t});
        path('M-200 1430 H1280 V2140 H-200Z', '#0d1440'); line('M-200 1430 H1280', C.ink, 12);
        layer(540, 850 - 700 * (1 - inn), () => {
          for (const u of [-330, 330]) line(`M${u} -900 V-190`, C.ink, 24);
          box(-446, -190, 906, 392, 36, '#02051266'); box(-460, -206, 920, 392, 36, '#10162f', C.ink, 14);
          shout('ANKOMST', -416, -148, 52, {w: 0, fill: '#8fa3df', align: 'left'});
          const cell = (cx, cy, text, col, w, flip = 1) => layer(cx, cy, () => { box(-w / 2, -62, w, 124, 16, '#232c55', '#05081a', 7); shout(text, 0, 2, 92, {w: 0, fill: col, width: w - 34}); line(`M${-w / 2} 0 H${w / 2}`, '#05081a55', 3); }, 0, 1, max(.05, abs(flip)));
          cell(-210, -36, 'SYDEN', C.paper, 430);
          cell(236, -36, k < .5 ? '10:15' : '13:15', k < .5 ? C.paper : C.yellow, 400, cos(PI * k));
          cell(16, 110, k < .5 ? 'I RUTE' : '3 TIMER FORSINKET', k < .5 ? C.mint : '#ff6b7c', 860, cos(PI * k));
        });
        suitcase(812, 1354, .92, '#6a2bd9', .03 * sin(t * 5)); suitcase(916, 1382, .62, C.orange);
        hero({t, x: 360, y: 1300 + 500 * (1 - inn), s: .8, bulge: red ? 1 : 0, look: .4, tilt: red ? .06 * sin(t * 30) : .05 * sin(t * 4), feet: [[-52, 162, 0], [52, 162, 0]], left: red ? [-196, -190, -.8] : [-150, 100, -.2], right: red ? [196, -190, .8] : [150, 100, .2]});
        vignette(.45);
        return;
      }
      if (t < fam) {
        // Three stacks of euro coins, taller with distance.
        rays(t, '#5a1fc4', '#6f34dd', {y: 900, speed: .3});
        halftone('#26096e90', {t});
        path('M-200 1400 H1280 V2140 H-200Z', '#2f0f80'); line('M-200 1400 H1280', C.ink, 12);
        const xs = [206, 540, 874], hs = [190, 320, 490], tops = steps.map(([b], i) => 1400 - hs[i] * spring(t - b, 17, 8));
        steps.forEach(([b, n, label, area], i) => {
          if (t < b) return;
          const h = 1400 - tops[i], x = xs[i], rows = Math.ceil(hs[i] / 46);
          for (let j = 0; j < rows; j++) { const y = 1400 - h * (j + 1) / rows; box(x - 136, y, 272, h / rows + 6, 18, linear(x - 136, 0, x + 136, 0, '#ffb21c', '#fff0a0', '#ffc21f', '#d97a08'), C.ink, 8); }
          pill(n + ' €', x, 1400 - h * .5, 76, {bg: C.paper, s: spring(t - b - .06, 20, 9), width: 230});
          [label, area].forEach((text, j) => shout(text, x, 1444 + j * 44, 40, {w: 0, weight: 800, width: 300, alpha: clamp((t - b) * 8)}));
        });
        // The quokka hops from stack to stack.
        const n = steps.findLastIndex(([b]) => t >= b), i = max(0, n), b = steps[i][0], k = clamp((t - b + .02) / .22), from = i ? xs[i - 1] : 60, fy = i ? tops[i - 1] : 1400;
        const hx = mix(from, xs[i], ease(k, 0, 1)), hy = mix(fy, tops[i], k) - 190 * sin(PI * k), done = i === 2 && k === 1;
        hero({t, x: hx, y: hy - 205, s: .64, squash: k === 1 ? .12 * exp(-7 * (t - b - .2)) : -.05, bulge: k < 1 ? 1 : 0, tilt: .06 * sin(t * 8), turn: done ? -.2 : .2, feet: stand(), wink: done ? pulse(t, b + .7, .18) : 0, left: [-196, -200 + 20 * sin(t * 14), -.9], right: [196, -200 - 20 * sin(t * 14), .9]});
        if (n === 2) spray(t - top, xs[2], tops[2], 26, {seed: 210, speed: 1100, up: 700, life: 1.4, draw: (i, q) => coin(q * 13 + i, 30)});
        vignette(.4);
        return;
      }
      if (t < but) {
        const u = t - total, sum = u > 0;
        rays(t, '#ff9d1c', '#ffb23a', {x: 860, y: 700, speed: .3});
        oval(872, 700, 128, 128, '#fff3a6', C.ink, 12);
        path('M-200 1190 H1280 V1330 H-200Z', '#19b6d8'); line('M-200 1190 H1280', C.ink, 10);
        path('M-200 1300 Q540 1230 1280 1300 V2140 H-200Z', '#ffe08a', C.ink, 12);
        halftone('#e08a0070', {t, top: 1420});
        kids.forEach((k, i) => {
          const inn = spring(t - k.pop, 15, 7), hop = sum ? 46 * abs(sin(t * 9 + i)) : 0, got = t > k.coin;
          if (inn <= 0) return;
          const y = 1420 - 312 * k.s - hop + 300 * (1 - inn);
          oval(k.x, 1424, 130 * k.s, 20 * k.s, '#a8620088');
          hero({t: t + i, x: k.x, y, s: k.s, tilt: .06 * sin(t * 6 + i * 2), feet: stand(), wink: pulse(t, total + .5 + i * .1, .15), left: got ? [-206, -210, -1] : [-150, 120, -.2], right: got ? [206, -210, 1] : [150, 120, .2]});
          if (got) layer(k.x, y - 372 * k.s - (i % 2 ? 40 : 34), () => pill('+400 €', 0, 0, 46), i % 2 ? .05 : -.05, spring(t - k.coin, 20, 9));
        });
        if (sum) spray(u, 540, 1000, 44, {seed: 77, speed: 1500, up: 900, life: 1.8, draw: (i, q) => coin(q * 13 + i, 36)});
        vignette(.3);
        return;
      }
      if (t < how) {
        const storm = t < good, inn = spring(t - but + .06, 15, 8), inn2 = spring(t - good + .06, 15, 8), sway = clamp((t - good + .1) / .2);
        rays(t, storm ? '#33406f' : '#0a9a5f', storm ? '#3f4e85' : '#14bd77', {y: 900, speed: .25});
        halftone(storm ? '#10183c90' : '#04261d80', {t});
        path('M-200 1420 H1280 V2140 H-200Z', storm ? '#dfe8fa' : '#066140'); line('M-200 1420 H1280', C.ink, 12);
        layer(mix(540, 262, sway), 800 - 700 * (1 - inn), () => cloud(0, 0, mix(1.02, .72, sway), t));
        if (inn2 > 0) layer(790 + 700 * (1 - inn2), 836, () => engine(0, 0, 1.02, t));
        verdict(mix(540, 262, sway), mix(980, 960, sway), 'TELLER IKKE', false, spring(t - bad, 22, 9) * mix(1, .72, sway), 72);
        verdict(772, 1010, 'TELLER SOM REGEL', true, spring(t - okay, 22, 9), 43);
        hero({t, x: 540, y: 1296, s: .76, bulge: storm ? 0 : 0, mad: storm && t > bad ? .5 : 0, tilt: storm ? .04 * sin(t * 34) : .05 * sin(t * 6), look: 0, wink: pulse(t, okay + .5, .18), feet: [[-52, 162, 0], [52, 162, 0]],
          left: storm ? [70, 118, .3] : [-160, 100, -.2], right: storm ? [-70, 134, -.3] : [206, -196 + 12 * sin(t * 9), .7]});
        vignette(.4);
        return;
      }
      if (t < fin) {
        // Two trays: do it yourself for nothing, or pay a share if they win.
        const lean = .05 * sin(t * 3.4), inn = spring(t - how + .06, 14, 8);
        rays(t, '#1457e6', '#2f73ff', {y: 900, speed: .25});
        halftone('#0a1a6b80', {t});
        path('M-200 1490 H1280 V2140 H-200Z', '#0a2a86'); line('M-200 1490 H1280', C.ink, 12);
        const card = (x, y, b, head, big, small, col) => { const k = spring(t - b, 17, 8); if (k <= 0) return; layer(x, y, () => {
          box(-222, -196, 460, 420, 38, '#02051255'); box(-232, -212, 460, 420, 38, C.paper, C.ink, 13); box(-226, -206, 448, 112, [32, 32, 0, 0], col); line('M-226 -94 H222', C.ink, 8);
          shout(head, -2, -150, 50, {w: 0, width: 410}); shout(big, -2, 14, 142, {w: 0, fill: C.ink, width: 410}); shout(small, -2, 140, 44, {w: 0, fill: '#4b5670', width: 410, weight: 800}); }, lean, k); };
        const dy = 30 * sin(t * 3.4);
        hero({t, x: 540, y: 1310 + 500 * (1 - inn), s: .92, tilt: lean, look: 0, turn: .3 * sin(t * 1.7), wink: pulse(t, fee + .5, .18), feet: [[-52, 262, 0], [52, 262, 0]], left: [-270, -190 - dy, -.6], right: [270, -190 + dy, .6]});
        card(270, 800 - dy, self, 'KREV SELV', '0 kr', 'hos flyselskapet', C.green);
        card(810, 800 + dy, hired, 'FLYFORSINKELSER', t < fee ? '?' : '35 %', 'bare hvis de vinner', C.violet);
        for (const [x, d] of [[270, -dy], [810, dy]]) paw(x + (x < 540 ? 22 : -22), 1030 + d, x < 540 ? -.3 : .3, 1);
        vignette(.35);
        return;
      }
      // Back in the air with the quokka on top.
      const u = t - fin, inn = spring(u + .05, 11, 6), bob = 26 * sin(t * 4.4);
      rays(t, '#0f8be0', '#2ba4f5', {y: 1100, speed: .35});
      for (let i = 0; i < 6; i++) { const cx = 1500 - ((t * (260 + 90 * i) + i * 420) % 2000), cy = 760 + i * 170; for (const [a, b, r] of [[-70, 8, 50], [0, -18, 70], [74, 10, 54]]) oval(cx + a, cy + b, r, r * .8, '#ffffffd0'); }
      layer(540 - 1000 * (1 - inn), 1230 + bob, () => {
        hero({t, x: -30, y: -290, s: .82, tilt: .06 * sin(t * 4.4), wink: pulse(u, 1.1, .2), feet: null, left: [-206, -200 + 30 * sin(t * 9), -.9], right: [206, -210 - 30 * sin(t * 9), .9]});
        plane(0, 0, 1.12, 0, {t});
      }, -.06 + .03 * sin(t * 4.4));
      spray(u + .1, 540, 1000, 34, {seed: 910, speed: 1300, up: 1000, gravity: 1200, life: 3.2, draw: confetti});
      vignette(.3);
    },
    overlay(t) {
      pill('Annonse · Flyforsinkelser', 540, 214, 34, {bg: C.paper});
      if (t < rule) {
        slam(t, -.4, 'FLY FORSINKET?', 540, 330, 124);
        slam(t, t < shake ? -.35 : shake, 'RIST UT PENGENE!', 540, 466, 116, {fill: C.yellow, rot: -.03});
      } else if (t < money - .12) {
        slam(t, rule, 'FRAMME', 540, 326, 110);
        slam(t, late, '3 TIMER FOR SENT?', 540, 452, 112, {fill: C.yellow});
      } else if (t < fam) {
        slam(t, money - .1, '250–600 EURO', 540, 340, 130, {fill: C.yellow});
        slam(t, money + .1, 'per person, etter distanse', 540, 458, 62);
      } else if (t < but) {
        if (t < total) { slam(t, fam, 'FIRE TIL SYDEN', 540, 326, 116); slam(t, at('family', 1), '4 × 400 €', 540, 456, 132, {fill: C.yellow}); }
        else { shout('Rundt', 540, 312, 80); slam(t, total, '17 000 KR', 540, 446, 184, {fill: C.yellow, rot: -.02}); }
        pill('Eksempel: Oslo–Gran Canaria', 508, 1610, 34, {bg: C.ink, ink: C.paper, edge: C.paper});
      } else if (t < how) {
        if (t < good) slam(t, but, 'UVÆR?', 540, 360, 170);
        else slam(t, good, 'TEKNISK FEIL?', 540, 360, 128, {fill: C.yellow});
      } else if (t < fin) {
        slam(t, how, 'HVEM TAR JOBBEN?', 540, 340, 108);
        slam(t, self, 'Du kan alltid kreve det selv', 540, 456, 60, {fill: C.yellow});
      } else {
        slam(t, fin, 'SØK PÅ', 540, 332, 92);
        slam(t, fin + .16, 'FLYFORSINKELSER', 540, 446, 116, {fill: C.yellow});
        if (t > bio) pill('Lenke i bio', 540, 572, 70, {s: spring(t - bio, 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no', 508, 1580, 42, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
    },
  };
}});
