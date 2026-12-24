// 117 · Prisboksing. The quokka knocks a price tag down in three rounds.
// Prices are a worked example (script.json), marked «Regneeksempel» on screen.
const PRICES = [2000, 1600, 1440, 1368];

// The opponent: a price tag with a face and gloves. `hurt` 0..3 adds plasters and a black eye.
function priceTag({x, y, s = 1, rot = 0, squash = 0, price, hurt = 0, mood = 'mad', arms = [[-330, 60], [330, 60]], t}) {
  layer(x, y, () => {
    for (const [i, side] of [[0, -1], [1, 1]]) {
      const [hx, hy] = arms[i];
      const d = `M${side * 205} 40 Q${side * 330} ${hy + 90} ${hx} ${hy}`;
      line(d, C.ink, 44); line(d, '#e88a10', 28);
      glove(hx, hy, side > 0 ? -.5 : PI + .5, .92, '#4b7bff', '#1c36a8');
    }
    for (const side of [-1, 1]) {
      const d = `M${side * 90} 290 Q${side * 128} 350 ${side * 104} 412`;
      line(d, C.ink, 44); line(d, '#e88a10', 28);
      path(`M${side * 104 - 46} 440 Q${side * 104 - 44} 396 ${side * 104} 396 Q${side * 104 + 62} 400 ${side * 104 + 62} 440Z`, '#1c36a8', C.ink, 9);
    }
    const body = 'M-150 -330 L150 -330 Q172 -330 186 -312 L250 -222 Q262 -204 262 -184 V270 Q262 312 220 312 H-220 Q-262 312 -262 270 V-184 Q-262 -204 -250 -222 L-186 -312 Q-172 -330 -150 -330Z';
    layer(12, 18, () => path(body, '#02051266'));
    path(body, down(-330, 312, '#fff09a', '#ffcf2e', '#ff9a12'), C.ink, 14);
    ctx.save(); ctx.clip(new Path2D(body));
    box(-262, 92, 524, 230, 0, C.paper);
    line('M-262 92 H262', C.ink, 9);
    line('M-236 -170 V72', '#fffbd2aa', 16);
    ctx.restore();
    oval(0, -268, 27, 27, C.navy, C.ink, 9);
    line('M0 -268 C-20 -390 80 -410 62 -480', C.ink, 17); line('M0 -268 C-20 -390 80 -410 62 -480', '#f5f0dc', 8);
    const ko = mood === 'ko', shock = mood === 'shock';
    const brow = mood === 'mad' ? -.42 : .42; // confident before the first round, worried after it
    for (const side of [-1, 1]) layer(side * 92, -108, () => {
      if (hurt > 1 && side > 0) oval(0, 4, 74, 74, '#8d4bc9aa');
      if (ko) { line('M-32 -32 L32 32 M32 -32 L-32 32', C.ink, 20); return; }
      oval(0, 0, 53, shock ? 66 : 56, '#fff', C.ink, 9);
      oval(shock ? 0 : -side * 10 - 9, shock ? 0 : 8, shock ? 13 : 23, shock ? 15 : 25, C.ink);
      if (!shock) {
        ctx.save(); const e = new Path2D(); e.ellipse(0, 0, 53, 56, 0, 0, tau); ctx.clip(e);
        layer(0, -36, () => box(-90, -60, 180, 62, 0, '#ffcf2e'), side * brow); ctx.restore();
        layer(0, -36, () => line('M-64 0 H64', C.ink, 18), side * brow);
      }
    });
    if (ko) { path('M-62 32 Q0 -8 62 32 Q58 66 0 62 Q-58 66 -62 32', '#5c1022', C.ink, 9); path('M6 34 Q42 30 44 72 Q40 104 14 98 Q-4 84 6 34', '#ff6b81', C.ink, 7); }
    else if (shock) oval(0, 38, 31, 38, '#5c1022', C.ink, 9);
    else if (mood === 'mad') { box(-62, 18, 124, 44, 14, '#fff', C.ink, 9); line('M-31 20 V60 M0 20 V60 M31 20 V60 M-58 40 H58', C.ink, 5); }
    else path('M-66 48 Q0 4 66 48 L56 62 Q0 30 -56 62Z', '#5c1022', C.ink, 9);
    const plaster = (px, py, a) => layer(px, py, () => { box(-54, -19, 108, 38, 18, '#ffd9b5', C.ink, 6); box(-19, -19, 38, 38, 3, '#f0b98a'); }, a);
    if (hurt > 0) plaster(-168, -224, -.6);
    if (hurt > 1) plaster(182, 26, .7);
    if (hurt > 2) plaster(-190, 26, .35);
    shout(kr(price), 0, 204, 132, {fill: C.ink, w: 0, width: 470});
  }, rot, s * (1 + squash * .7), s * (1 - squash));
}

function arena(t, heat = 0) {
  box(-200, -200, 1480, 2320, 0, down(-100, 1500, heat ? '#4a0d2b' : '#141a5c', heat ? '#a01036' : '#2b2aa8', '#0a0d33'));
  for (const [x, a] of [[70, .24], [400, .05], [690, -.05], [1010, -.24]]) {
    const sway = a + .05 * sin(t * 1.7 + x);
    layer(x, -80, () => path('M-26 0 L26 0 L250 1650 L-250 1650Z', down(0, 1500, '#fff6cf78', '#fff6cf08')), sway);
  }
  // The crowd bounces on the beat, with camera flashes.
  for (let row = 0; row < 3; row++) for (let i = 0; i < 15; i++) {
    const x = i * 84 - 60 + row * 37, h = 26 * abs(sin(t * 6.7 + hash(i + row * 31) * 5));
    const y = 960 + row * 56 - h;
    oval(x, y, 41, 45, ['#0e1040', '#0b0c33', '#080926'][row]);
    box(x - 58, y + 34, 116, 170, 46, ['#0e1040', '#0b0c33', '#080926'][row]);
  }
  const f = Math.floor(t * 9);
  for (let i = 0; i < 3; i++) glow(hash(f + i * 17) * 1080, 900 + 160 * hash(f * 3 + i), 120, '#ffffffcc', .5);
  path('M-200 1330 L1280 1330 L1280 2140 L-200 2140Z', down(1330, 1900, '#eef4ff', '#aebcf0', '#6d7bd0'));
  line('M-200 1330 H1280', C.ink, 12);
  layer(540, 1610, () => {
    oval(0, 0, 470, 470, '#ffffff8c', '#e2304b', 34);
    shout('CASHBACK', 0, -86, 158, {w: 0, fill: '#e2304b', width: 760});
    shout('NORGE', 0, 96, 176, {w: 0, fill: '#27389f', width: 700});
  }, 0, 1, .43);
  for (const [i, c] of [C.red, C.paper, '#4b7bff'].entries()) {
    const y = 1010 + i * 100, d = `M-200 ${y + 14} Q540 ${y + 26 + 9 * sin(t * 9 + i)} 1280 ${y + 14}`;
    line(d, C.ink, 27); line(d, c, 16);
  }
}

turbo({score: 'turbo-0', build({at, end, duration}) {
  // One punch per round, landing on the word that names the tool.
  const rounds = [
    {t: at('one', 2), start: at('one'), name: 'PRISMATCH', note: 'Samme vare hos en annen butikk', off: 400, color: C.mint},
    {t: at('two', 2), start: at('two'), name: 'RABATTKODE', note: '10 % av 1 600 kr', off: 160, color: C.yellow},
    {t: at('three', 2), start: at('three'), name: 'CASHBACK', note: '5 % av 1 440 kr', off: 72, color: '#ff8bd1'},
  ];
  const opener = .2, ko = at('ko'), finish = at('end');
  const punches = [opener, ...rounds.map(r => r.t), ko];
  const last = t => punches.findLast(p => p <= t) ?? -9;
  const next = t => punches.find(p => p > t) ?? 99;
  // Wind up for .28 s, hit in .06 s, hold, and return.
  const reach = t => {
    const u = t - last(t), v = next(t) - t;
    if (v < .06) return mix(-.35, 1, 1 - v / .06);
    if (v < .34) return -.35 * ease(.34 - v, 0, .2);
    return u < .16 ? 1 : 1 - ease(u, .16, .42);
  };
  // Quick left jabs keep the round alive while the voice explains the number.
  const jabs = rounds.flatMap(r => [r.t + .95, r.t + 1.2, r.t + 1.95, r.t + 2.2].filter(j => j < next(r.t + .01) - .75));
  const jab = t => max(0, ...jabs.map(j => { const u = t - j; return u < -.07 || u > .2 ? 0 : u < 0 ? 1 + u / .07 : 1 - ease(u, .05, .2); }));
  const priceAt = t => {
    let p = PRICES[0];
    rounds.forEach((r, i) => { if (t >= r.t) p = roll(t, r.t, r.t + .5, PRICES[i], PRICES[i + 1]); });
    return p;
  };
  return {
    captionY: 1300, captionHide: [[0, rounds[0].start], [ko - .1, finish]],
    hits: [{t: opener, power: 34, flash: .85}, ...rounds.map(r => ({t: r.t, power: 38, flash: .8})), ...jabs.map(t => ({t, power: 11})), {t: ko, power: 62, flash: 1}, {t: ko + .62, power: 26}, {t: finish, power: 12}],
    sfx: [[opener - .1, 'swing', .9], [opener, 'punch', 1.1],
      ...rounds.flatMap(r => [[r.start - .04, 'bell', .6], [r.t - .12, 'swing', 1], [r.t, 'punch', 1.2], [r.t + .1, 'coins', .55]]),
      ...jabs.map(t => [t, 'punch', .45]),
      [ko - .62, 'riser', .8], [ko, 'boom', 1.25], [ko, 'punch', 1.2], [ko + .62, 'boom', .6], [ko + .3, 'bell', .8], [ko + .7, 'coins', .9], [finish, 'boing', .7]],
    camera(t) {
      if (t >= finish) return {};
      const u = t - last(t), v = next(t) - t;
      const push = v < .34 ? ease(.34 - v, 0, .3) : 0;
      const first = .34 * (1 - ease(t, opener, opener + .55));
      return {zoom: 1 + .1 * push + .1 * exp(-4 * u) + first, x: 540 + 34 * push, y: mix(960, 900, push) - 60 * first, rot: -.022 * push + .03 * exp(-6 * u)};
    },
    paint(t) {
      if (t >= finish) return ending(t, t - finish);
      const hit = t - last(t), down_ = t - ko, k = reach(t);
      const round = rounds.filter(r => t >= r.t).length;
      arena(t, t > ko);
      if (t > ko) speedLines(t, .75 * (1 - ease(down_, .1, .6)), {x: 640, y: 780, color: '#ffe9a0'});
      else speedLines(t, .8 * (1 - ease(hit, .02, .3)), {x: 690, y: 880});
      // Opponent
      const poke = jab(t), bob = 13 * sin(t * 9), rec = exp(-5.5 * hit) * min(1, hit * 26);
      const falling = clamp(down_ / .62);
      const tagPose = t < ko
        ? {x: 756 + 96 * rec + 34 * poke, y: 960 + bob - 50 * rec * (round === 2 ? 2.6 : 1), rot: .05 * sin(t * 4) + .09 * poke + rec * (round === 2 ? .9 : .4), squash: .22 * exp(-13 * hit) * cos(hit * 34), s: .94 - round * .07}
        : {x: 742 + 40 * falling, y: 960 - 560 * falling + 800 * falling * falling, rot: falling * (tau + PI / 2), squash: down_ > .62 ? .26 * exp(-9 * (down_ - .62)) : 0, s: .73};
      const flail = rec * 210;
      oval(tagPose.x, 1392, 230 - 90 * sin(PI * falling), 30, '#1a236699');
      oval(300, 1400, 170, 26, '#1a236699');
      priceTag({...tagPose, t, price: priceAt(t), hurt: t >= ko ? 3 : round, mood: t >= ko ? 'ko' : hit < .42 && t > opener ? 'shock' : round ? 'sad' : 'mad',
        arms: [[-300 + 20 * sin(t * 9), 20 - flail + 18 * cos(t * 8)], [312, 10 - flail * 1.2]]});
      if (down_ > .62) for (let i = 0; i < 5; i++) {
        const a = t * 5 + i * tau / 5;
        layer(560 + 190 * cos(a), 1030 + 46 * sin(a), () => { star(0, 0, 44, C.ink); star(0, 0, 33, C.yellow); }, a);
      }
      // Quokka
      const upper = t >= rounds[1].start && t < rounds[1].t + .4;
      const cheer = ease(down_, .3, .6), hop = down_ > .3 ? 70 * abs(sin((down_ - .3) * 8)) : 12 * abs(sin(t * 9));
      const target = upper ? [400, -250] : [470, -62];
      const right = cheer ? [mix(target[0], 210, cheer), mix(target[1], -260, cheer), -1.3]
        : [mix(150, target[0], max(0, k)) + min(0, k) * 420, mix(66, target[1], max(0, k)) - min(0, k) * (upper ? 330 : 40), upper ? -1.25 * max(0, k) : -.12, 1 + .35 * max(0, k)];
      hero({t, x: 290 + 60 * max(0, k) + 30 * min(0, k), y: 1070 - hop, s: 1.02, rot: .16 * k * (1 - cheer), turn: .3, hands: 'glove',
        tilt: .02 + .14 * k * (1 - cheer), mad: t < ko ? .62 : 0, squash: .1 * min(0, k) * -1 + .06 * sin(t * 18) * (hop > 20 ? 1 : .3), swing: sin(t * 9),
        left: cheer ? [-210, -240, -1.8] : [mix(-40, 430, poke), mix(70 + 10 * sin(t * 9), -30, poke), mix(-.5, -.05, poke), 1 + .15 * poke], right, feet: stand(hop * .5)});
      punches.forEach((p, i) => bang(t - p, upper && i === 2 ? 716 : 712, upper && i === 2 ? 780 : 900, i === 4 ? 420 : 300, [C.yellow, ...rounds.map(r => r.color), C.red][i], i === 4 ? .5 : .3, i + 1));
      for (const [i, j] of jabs.entries()) bang(t - j, 700 + 50 * (i % 2), 960 - 70 * (i % 2), 120, C.paper, .16, 30 + i);
      for (const [i, r] of rounds.entries()) spray(t - r.t, 740, 880, 16, {seed: 40 + i * 50, speed: 900, life: 1.2, draw: (j, u) => coin(u * 13 + j, 34)});
      if (t > ko) spray(down_, 600, 900, 60, {seed: 400, speed: 1500, up: 950, gravity: 1500, life: 2.6, draw: confetti});
      if (t > ko) spray(down_ - 1.1, 760, 700, 50, {seed: 480, speed: 1500, up: 1000, gravity: 1500, life: 2.4, draw: confetti});
      vignette(.5);
    },
    overlay(t) {
      if (t >= finish) return;
      pill('Regneeksempel', 508, 1400, 32, {bg: C.ink, ink: C.paper, edge: C.paper});
      if (t < rounds[0].start) {
        slam(t, -.4, 'FULL PRIS?', 540, 330, 150);
        slam(t, at('hook', 2), 'IKKE I DAG!', 540, 478, 142, {fill: C.yellow, rot: -.035});
        return;
      }
      if (t >= ko) {
        slam(t, ko, 'K.O.!', 540, 380, 250, {fill: C.yellow, rot: -.05});
        slam(t, at('ko', 2) - .05, '−632 kr', 540, 590, 176, {fill: C.mint});
        return;
      }
      const i = rounds.findLastIndex(r => t >= r.start), r = rounds[i];
      if (t < r.t) {
        slam(t, r.start - .02, 'RUNDE ' + (i + 1), 540, 380, 176);
      } else {
        slam(t, r.t, r.name, 540, 330, 138, {fill: r.color, width: 930});
        slam(t, r.t + .16, '−' + kr(r.off), 540, 480, 140);
        if (t > r.t + .3) pill(r.note, 540, 596, 38, {s: spring(t - r.t - .3, 22, 11)});
      }
    },
  };
  function ending(t, u) {
    rays(t, '#0b8f5a', '#12b873', {y: 1000, n: 12});
    halftone('#04261d8c', {t});
    spray(u + .5, 540, 1100, 44, {seed: 900, speed: 1400, up: 1200, gravity: 1200, life: 3.4, draw: confetti});
    const inn = spring(u + .03, 15, 7);
    hero({t, x: 540, y: 1100 + 900 * (1 - inn), s: 1.12, tilt: .06 * sin(t * 4), wink: pulse(u, 1.15, .22), hands: 'glove', turn: 0,
      left: [-255, -30 - 20 * sin(t * 8), -2.2], right: [255, -30 + 20 * sin(t * 8), -.9], feet: null, swing: sin(t * 5)});
    vignette(.35);
    slam(t, finish, 'GRATIS', 540, 330, 190, {fill: C.yellow, rot: -.03});
    slam(t, finish + .14, 'i nettleseren', 540, 476, 92);
    if (u > .3) pill('cashbacknorge.no', 540, 612, 66, {s: spring(u - .3, 18, 9) * (1 + .025 * sin(t * 9))});
    if (u > .3) shout('Kode og cashback kan ikke alltid kombineres', 508, 1392, 32, {w: 0, weight: 800, width: 860});
  }
}});
