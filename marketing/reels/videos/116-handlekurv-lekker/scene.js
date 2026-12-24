// 116 · The shopping bag leaks coins until the quokka goes through Sparebørsen first.
// Advertisement: rates, bonus and payout conditions are quoted in script.json.
function bagShape({x, y, s = 1, rot = 0, squash = 0, mood = 'sad', holes = 0, patch = 0, t}) {
  layer(x, y, () => {
    for (const side of [0, 1]) {
      const d = `M${-104 + side * 8} -200 C-110 -400 110 -400 ${104 + side * 8} -200`;
      line(d, C.ink, 40); line(d, side ? '#ff5b6e' : '#b5142f', 24);
    }
    layer(14, 20, () => path('M-215 -200 L215 -200 L250 260 H-250Z', '#02051255'));
    path('M-215 -200 L215 -200 L250 260 H-250Z', down(-200, 260, '#ffffff', '#fff4dc', '#f0cf9c'), C.ink, 14);
    path('M140 -194 L209 -194 L243 254 L176 254Z', '#c98e4a4d');
    line('M-208 -150 H206', '#e7c793', 7);
    const happy = mood === 'happy';
    for (const side of [-1, 1]) layer(side * 78, -40, () => {
      if (happy) { line('M-38 14 Q0 -44 38 14', C.ink, 19); return; }
      oval(0, 0, 44, 52, '#fff', C.ink, 9);
      oval(6, 14, 20, 23, C.ink); oval(0, 6, 7, 7, '#fff');
      line(`M-50 ${side < 0 ? -44 : -76} L50 ${side < 0 ? -76 : -44}`, C.ink, 15);
      const v = (t * 1.6 + (side > 0 ? .5 : 0)) % 1;
      layer(8, 50 + v * 120, () => path('M0 -28 Q26 8 0 22 Q-26 8 0 -28', '#58c8ff', C.ink, 6), 0, 1 - v * .5);
    });
    if (happy) { path('M-52 44 Q0 62 52 44 Q44 112 0 112 Q-44 112 -52 44', '#7d1129', C.ink, 9); }
    else path(`M-48 82 Q0 ${32 + 10 * sin(t * 26)} 48 82`, null, C.ink, 14);
    const hole = (hx, hy, k) => layer(hx, hy, () => path('M-52 -14 L-20 -46 L4 -26 L34 -50 L40 -8 L58 18 L16 30 L-4 52 L-24 26 L-56 28Z', '#1a0b12', C.ink, 8), .2, k);
    if (holes > 0) hole(158, 130, min(1, holes));
    if (holes > 1) hole(-166, 168, min(1, holes - 1));
    if (patch) for (const [px, py, a] of [[158, 130, .7], [-166, 168, -.7]]) layer(px, py, () => {
      box(-96, -33, 192, 66, 32, '#ffcf9e', C.ink, 9); box(-34, -33, 68, 66, 5, '#f2b181');
      for (const dx of [-14, 14]) for (const dy of [-13, 13]) oval(dx, dy, 5, 5, '#c97e4c');
    }, a, patch);
  }, rot, s * (1 + squash * .7), s * (1 - squash));
}
function leak(t, x, y, dir, rate = 1, n = 13) {
  for (let i = 0; i < n; i++) {
    const v = (t * 1.25 * rate + i / n) % 1, u = v * .95;
    const vx = dir * (90 + 620 * hash(i + 11)), vy = -640 - 620 * hash(i + 31);
    layer(x + vx * u, y + vy * u + 1500 * u * u, () => coin(t * 11 + i, 42), dir * u * 2, min(1, v * 9));
  }
}
function portal(x, front) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(front ? x - 400 : x, -100, 400, 2200);
  ctx.clip();
  for (const [w, c] of [[104, C.ink], [80, '#c98b12'], [54, '#ffd64a'], [16, '#fff6c4']]) oval(x, 960, 150, 500, null, c, w);
  ctx.restore();
}
turbo({score: 'turbo-1', build({at, end, duration}) {
  const how = at('how'), sum = at('sum'), bonus = at('bonus'), terms = at('terms'), fin = at('end');
  const second = at('hook', 3), through = at('how', 2) + .1, land = at('sum', 9), lift = at('bonus', 6), patchAt = at('end', 1);
  const checks = [terms + .1, at('terms', 6), at('terms', 11)];
  return {
    captionY: 1300,
    captionHide: [[0, how], [terms, fin], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .7}, {t: second, power: 34, flash: .5}, {t: through, power: 26, flash: .9}, {t: land, power: 36, flash: .5},
      {t: lift, power: 26, flash: .5}, ...checks.map(t => ({t, power: 7})), {t: patchAt, power: 44, flash: .8}],
    sfx: [[0, 'scratch', 1.1], [.02, 'boom', .9], [.35, 'coins', .9], [second, 'boing', .9], [second + .1, 'coins', .9],
      [through - .7, 'riser', .7], [through, 'boom', .8], [through + .15, 'coins', .9], [sum, 'swing', .8], [at('sum', 3), 'pop', 1], [at('sum', 5), 'pop', 1],
      [land - .2, 'swing', .8], [land, 'boing', 1], [land + .05, 'coins', .9], [bonus, 'swing', .8], [lift, 'boom', .7], [lift + .05, 'coins', .8],
      ...checks.map(t => [t, 'pop', 1.1]), [patchAt - .14, 'swing', 1], [patchAt, 'punch', 1.2], [patchAt + .25, 'ding', .7]],
    camera(t) {
      if (t < how) return {zoom: 1.06 + .22 * exp(-5 * t) + .05 * ease(t, second, how), rot: .02 * sin(t * 7)};
      if (t < sum) return {zoom: 1.02 + .1 * exp(-5 * abs(t - through)), rot: -.02};
      return {};
    },
    paint(t) {
      if (t < how) {
        rays(t, '#c50f2f', '#e9213f', {y: 1000, speed: .9, n: 12});
        halftone('#5d061c80', {t});
        speedLines(t, .5 * (1 - ease(t, .05, .5)), {y: 960});
        const plug = ease(t, .55, .72), shake = 7 * sin(t * 70);
        const bx = 640 + shake, by = 980, holes = 1 + spring(t - second, 20, 9);
        bagShape({x: bx, y: by, s: .98, rot: .05 * sin(t * 31), t, mood: 'sad', holes, squash: .04 * sin(t * 40)});
        leak(t + 2, bx + 158, by + 130, .8, 1, 16);
        if (t > second) leak(t, bx - 160, by + 165, -.8, 1.2, 12);
        hero({t, x: 255 - 15 * plug, y: 1110 + 14 * sin(t * 26), s: .92, bulge: 1 + .2 * sin(t * 30), look: 1, tilt: .1 * sin(t * 24), rot: .1 * plug,
          left: [-186, -150 + 18 * sin(t * 33), -.6], right: t < second ? [mix(186, 490, plug), mix(-150, 0, plug), 0, 1.1] : [190 + 20 * sin(t * 39), -165, .6], feet: run(t, 21)});
        vignette(.45);
        return;
      }
      if (t < sum) {
        const px = 420 + (through - t) * 900;
        const world = (a, b, dark) => { rays(t, a, b, {y: 1000, speed: .3}); halftone(dark, {t: t * 6}); };
        world('#c50f2f', '#e9213f', '#5d061c80');
        ctx.save(); ctx.beginPath(); ctx.rect(px, -200, 4000, 2400); ctx.clip(); world('#0a9a5f', '#14bd77', '#04261d80'); ctx.restore();
        box(-200, 1392, 1480, 700, 0, down(1392, 1900, '#26314f', '#0c1230'), C.ink, 12);
        for (let i = 0; i < 6; i++) box(1400 - ((t * 1300 + i * 330) % 1980), 1520, 190, 26, 10, '#ffd64a');
        const happy = t > through, hop = 26 * abs(sin(t * 15));
        if (px > -400) portal(px, false);
        bagShape({x: 760, y: 1050 - hop * 1.2, s: .62, rot: .12 + .05 * sin(t * 15), t, mood: happy ? 'happy' : 'sad', holes: 1.99, patch: 0});
        hero({t, x: 400, y: 1080 - hop, s: 1.0, rot: .13, turn: .3, tilt: .04 * sin(t * 15), bulge: happy ? 0 : .5, look: 1, feet: run(t), swing: sin(t * 15),
          left: [-150 - 60 * sin(t * 15), 70, -.4], right: [222, 34 - hop * .2, .1]});
        if (!happy) leak(t, 850, 1130, 1, 1, 8);
        else for (let i = 0; i < 12; i++) {
          const v = (t * 1.5 + i / 12) % 1;
          layer(742 + (hash(i) - .5) * 760 * (1 - v), 260 + 640 * v * v, () => coin(t * 12 + i, 42), 0, 1, 1, min(1, v * 6) * (v > .93 ? 0 : 1));
        }
        if (px > -400) portal(px, true);
        speedLines(t, .28, {x: 1500, y: 900, hole: 900});
        vignette(.4);
        return;
      }
      if (t < bonus) {
        rays(t, '#ffb400', '#ffcb2e', {y: 1150});
        halftone('#b3550066', {t});
        const u = t - land, fall = 1 - clamp((land - t) / .28), bonk = u > 0 ? exp(-7 * u) * cos(u * 30) : 0;
        hero({t, x: 540, y: 1200 + 30 * bonk, s: 1.06, squash: .24 * bonk, bulge: u > 0 && u < .55 ? 1 : 0, wink: pulse(u, 1.1, .2), tilt: .05 * sin(t * 4), look: 0,
          left: [-215, 20 - 30 * spring(u, 14, 6), -.5], right: [215, 20 - 30 * spring(u, 14, 6), .5], feet: null});
        if (t > land - .28) layer(540, u < 0 ? mix(-200, 830, fall * fall) : 830 - 120 * abs(sin(min(u * 6, PI))) * exp(-2 * u), () => coin(u < 0 ? 0 : .35 * sin(u * 5), 116), u < 0 ? 0 : .12 * sin(u * 8));
        spray(u, 540, 800, 18, {seed: 210, speed: 1100, life: 1.3, draw: (i, k) => coin(k * 14 + i, 34)});
        vignette(.3);
        return;
      }
      if (t < terms) {
        rays(t, '#2257f0', '#3b74ff', {y: 860});
        halftone('#0a1a6b80', {t});
        const u = t - lift, up = spring(u + .12, 16, 7), crouch = ease(t, bonus, lift - .1) * (1 - clamp(up));
        hero({t, x: 540, y: 1180 + 60 * crouch, s: 1.05, squash: .14 * crouch, mad: .45 * crouch, tilt: .05 * sin(t * 5) * up,
          left: [mix(-190, -170, up), mix(90, -330, up), -.4], right: [mix(190, 170, up), mix(90, -330, up), .4], feet: null});
        layer(540, mix(1345, 745, up), () => {
          for (let i = 0; i < 8; i++) layer(0, 0, () => box(-9, -218, 18, 40, 9, '#fff3b0'), i * PI / 4 + t, clamp(up));
          coin(.18 * sin(t * 4), 150);
        }, .04 * sin(t * 6), mix(.8, 1, clamp(up)));
        spray(u, 540, 760, 30, {seed: 510, speed: 1300, life: 1.7, draw: confetti});
        vignette(.35);
        return;
      }
      if (t < fin) {
        rays(t, '#141a5c', '#1d2680', {y: 860, speed: .1});
        halftone('#070a33a0', {t});
        const rise = spring(t - terms + .08, 13, 7);
        hero({t, x: 540, y: 1330 + 500 * (1 - rise), s: .92, tilt: .04 * sin(t * 4), left: [-330, -330, -.3], right: [330, -330, .3], feet: null, look: 0});
        layer(540, 800 + 500 * (1 - rise), () => {
          box(-430, -245, 860, 510, 46, '#02051270');
          box(-430, -262, 860, 510, 46, C.paper, C.ink, 13);
          for (const [i, text] of ['Registrert med Vipps', 'Ett godkjent kjøp', 'Minst 100 kr på saldoen'].entries()) {
            const k = spring(t - checks[i], 22, 9), y = -160 + i * 156;
            shout(text, -262, y, 54, {w: 0, fill: k ? C.ink : '#9aa3b5', align: 'left', width: 650, weight: 800});
            box(-392, y - 44, 88, 88, 24, k ? C.green : '#e3e7ef', C.ink, 8);
            if (k) layer(-348, y, () => line('M-24 2 L-6 22 L28 -22', '#fff', 17), 0, k);
          }
        }, .012 * sin(t * 3));
        for (const s of [-1, 1]) paw(540 + s * 408, 1052 + 500 * (1 - rise), s * .3, 1.1);
        vignette(.35);
        return;
      }
      const u = t - patchAt;
      rays(t, u < 0 ? '#c50f2f' : '#0a9a5f', u < 0 ? '#e9213f' : '#14bd77', {y: 1000, speed: .4});
      halftone('#04261d80', {t});
      const wind = ease(t, fin, patchAt - .12), slap = u > -.06 ? 1 : 0, back_ = ease(u, .3, .55);
      if (u < 0) leak(t, 840, 1130, 1, 1, 12);
      bagShape({x: 690, y: 1010, s: .98, t, mood: u < 0 ? 'sad' : 'happy', holes: 2, patch: u < 0 ? 0 : spring(u + .05, 26, 9), squash: u > 0 ? .2 * exp(-7 * u) * cos(u * 32) : 0, rot: u > 0 ? .05 * sin(t * 6) : .05 * sin(t * 30)});
      const reachX = slap ? mix(520, 210, back_) : mix(170, -60, wind), reachY = slap ? mix(120, -200, back_) : mix(80, -210, wind);
      hero({t, x: 265, y: 1110 - (back_ ? 34 * abs(sin(t * 8)) : 0), s: .98, turn: .2, mad: u < 0 ? .5 : 0, wink: pulse(u, 1.2, .2), tilt: .05 * sin(t * 5), rot: slap ? .12 * (1 - back_) : -.12 * wind,
        left: [mix(-150, -200, back_), mix(110, -190, back_), -.4], right: [reachX, reachY, 0, 1.15], feet: stand()});
      bang(u, 800, 1100, 300, C.yellow, .32, 5);
      spray(u, 700, 900, 50, {seed: 610, speed: 1400, up: 900, gravity: 1400, life: 2.6, draw: confetti});
      vignette(.35);
    },
    overlay(t) {
      pill('Annonse · Sparebørsen', 540, 232, 34, {bg: C.paper});
      if (t < how) {
        slam(t, -.45, 'STOPP!', 540, 372, 214, {fill: C.yellow, rot: -.04});
        slam(t, -.4, 'Handlekurven', 540, 536, 104);
        slam(t, .14, 'LEKKER PENGER', 540, 640, 112, {fill: C.yellow});
      } else if (t < sum) {
        slam(t, how, 'Gå via', 540, 344, 104);
        slam(t, through - .06, 'SPAREBØRSEN', 540, 468, 138, {fill: C.yellow, width: 930});
        slam(t, at('how', 3), 'før du handler', 540, 588, 84);
      } else if (t < bonus) {
        slam(t, sum, 'Handle for 1 000 kr', 540, 340, 84);
        slam(t, at('sum', 5), '5 % cashback', 540, 446, 104, {fill: C.paper});
        slam(t, land, '= 50 kr', 540, 590, 188, {fill: C.mint});
        pill('Regneeksempel · satsen varierer', 508, 1392, 32, {bg: C.ink, ink: C.paper, edge: C.paper});
      } else if (t < terms) {
        slam(t, bonus, 'NY KUNDE?', 540, 350, 148);
        slam(t, lift, '+50 kr på saldoen', 540, 498, 104, {fill: C.yellow});
        pill('Når du registrerer deg med Vipps', 508, 1392, 34, {bg: C.ink, ink: C.paper, edge: C.paper});
      } else if (t < fin) {
        slam(t, terms, 'Slik får du', 540, 336, 96);
        slam(t, terms + .12, 'tatt ut pengene', 540, 446, 104, {fill: C.yellow});
      } else {
        slam(t, fin, 'TETT HULLET!', 540, 366, 142, {fill: C.yellow, rot: -.03});
        if (t > at('end', 2)) pill('Lenke i bio', 540, 530, 82, {s: spring(t - at('end', 2), 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no', 508, 1392, 44, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
    },
  };
}});
