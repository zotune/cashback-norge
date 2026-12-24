// 120 · The quokka pulls the «−50 %» mask off a price tag. The product and all prices are made up (script.json).
function tag({x, y, s = 1, rot = 0, squash = 0, mood = 'shame', rows, t}) {
  layer(x, y, () => {
    for (const side of [-1, 1]) {
      const d = `M${side * 90} 290 Q${side * 124} 350 ${side * 104} 404`;
      line(d, C.ink, 44); line(d, '#e88a10', 28);
      path(`M${side * 104 - 50} 440 Q${side * 104 - 46} 396 ${side * 104} 396 Q${side * 104 + 60} 400 ${side * 104 + 60} 440Z`, '#1c36a8', C.ink, 9);
    }
    const body = 'M-150 -330 L150 -330 Q172 -330 186 -312 L250 -222 Q262 -204 262 -184 V270 Q262 312 220 312 H-220 Q-262 312 -262 270 V-184 Q-262 -204 -250 -222 L-186 -312 Q-172 -330 -150 -330Z';
    layer(12, 18, () => path(body, '#02051266'));
    path(body, down(-330, 312, '#fff09a', '#ffcf2e', '#ff9a12'), C.ink, 14);
    ctx.save(); ctx.clip(new Path2D(body)); box(-262, 52, 524, 270, 0, C.paper); line('M-262 52 H262', C.ink, 9); line('M-236 -170 V34', '#fffbd2aa', 16); ctx.restore();
    oval(0, -272, 25, 25, C.navy, C.ink, 9);
    line('M0 -272 C-20 -390 80 -410 62 -470', C.ink, 17); line('M0 -272 C-20 -390 80 -410 62 -470', '#f5f0dc', 8);
    const glad = mood === 'glad', shock = mood === 'shock';
    for (const side of [-1, 1]) layer(side * 88, -136, () => {
      if (glad) { line('M-42 14 Q0 -46 42 14', C.ink, 20); return; }
      oval(0, 0, 53, shock ? 66 : 56, '#fff', C.ink, 9);
      oval(shock ? 0 : 23, shock ? 0 : -4, shock ? 13 : 22, shock ? 15 : 24, C.ink);
      if (!shock) line(`M-54 ${side < 0 ? -60 : -88} L54 ${side < 0 ? -88 : -60}`, C.ink, 16);
    });
    if (glad) path('M-64 -44 Q0 -22 64 -44 Q54 36 0 36 Q-54 36 -64 -44', '#7d1129', C.ink, 9);
    else if (shock) oval(0, -14, 28, 36, '#5c1022', C.ink, 9);
    else {
      path(`M-52 -6 Q-26 ${-32 + 6 * sin(t * 20)} 0 -8 T52 -10`, null, C.ink, 14);
      for (const [px, o] of [[-204, 0], [204, .5]]) { const v = (t * 1.3 + o) % 1; layer(px, -190 + v * 190, () => path('M0 -30 Q28 8 0 24 Q-28 8 0 -30', '#58c8ff', C.ink, 6), 0, 1 - v * .4); }
    }
    if (rows.length === 1) shout(rows[0][1], 0, 184, 124, {w: 0, fill: C.ink, width: 470});
    else rows.forEach(([name, value, k = 1], i) => {
      if (k <= 0) return;
      layer(0, 122 + i * 118, () => { box(-226, -48, 452, 100, 22, i ? '#ffe37a' : '#dfe6f5'); shout(name, -204, 4, 44, {w: 0, fill: '#4b5670', align: 'left', width: 130}); shout(value, 206, 4, 72, {w: 0, fill: C.ink, align: 'right', width: 290}); }, 0, k);
    });
  }, rot, s * (1 + squash * .7), s * (1 - squash));
}
function mask(x, y, s, rot, t, {stretch = 0, limp = 0} = {}) {
  layer(x, y, () => {
    ctx.transform(1 + stretch, 0, 0, 1 - stretch * .22, -150 * stretch, 0);
    const burst = r => { let d = ''; for (let i = 0; i < 36; i++) { const a = i * tau / 36, q = i % 2 ? r * .87 : r * (1 + .03 * sin(i * 4)); d += (i ? 'L' : 'M') + q * cos(a) + ' ' + q * 1.02 * sin(a); } return d + 'Z'; };
    layer(14, 20, () => path(burst(342), '#02051255'));
    path(burst(342), C.yellow, C.ink, 14); path(burst(302), radial(-60, -110, 420, '#ff6a78', '#f01c38', '#a30a28'), C.ink, 9);
    for (const side of [-1, 1]) layer(side * 104, -108, () => {
      if (limp) { oval(0, 6, 50, 34, '#1a0509', C.ink, 7); return; }
      path('M-66 -26 Q0 -8 62 34 Q26 58 -22 44 Q-62 22 -66 -26Z', '#fff6c4', C.ink, 9); oval(4 + 5 * sin(t * 9), 20, 17, 19, C.ink);
    }, 0, -side, 1);
    shout('−50 %', 0, 40, 158, {width: 500});
    path('M-150 128 Q0 178 150 128 Q120 232 0 232 Q-120 232 -150 128Z', '#1a0509', C.ink, 10);
    if (!limp) path('M-140 134 L-108 172 L-76 146 L-40 186 L0 152 L40 186 L76 146 L108 172 L140 134 Q0 176 -140 134Z', '#fff', C.ink, 6);
  }, rot, s);
}
// Made-up price history. World x is time; the curve returns to today's price after the dip.
const DIP = 1760, level = price => 1130 - (price - 1000) * 1.08;
const hill = (x, at, w) => exp(-pow((x - at) / w, 2));
const priceY = x => 1130 - 66 * hill(x, 330, 150) - 128 * hill(x, 960, 210) + (level(799) - 1130) * hill(x, DIP, 190);
turbo({score: 'turbo-0', build({at, end, duration}) {
  const same = at('same'), rule = at('rule'), tool = at('tool'), der = at('drop'), fin = at('end');
  const grab = at('hook', 3) - .1, rip = at('hook', 5), equal = at('same', 5), bangs = [at('rule', 4), at('rule', 8)], less = at('drop', 4), bio = at('end', 6);
  const spot = (t, a, b) => { rays(t, a, b, {x: 690, y: 900, speed: .3}); };
  // World position of the skateboard: steady speed to the dip, then rocking in it.
  const ride = t => t < der ? DIP * (t - tool) / (der - tool) : DIP + 125 * exp(-1.9 * (t - der)) * sin((t - der) * 5.2);
  return {
    captionY: 1520,
    captionHide: [[0, same], [tool, duration]],
    hits: [{t: .02, power: 30, flash: .6}, {t: rip, power: 60, flash: .9}, {t: equal, power: 32, flash: .3}, {t: at('same', 7), power: 16}, ...bangs.map(t => ({t, power: 44, flash: .4})),
      {t: at('tool', 5), power: 14}, {t: der, power: 40, flash: .6}, {t: less, power: 30, flash: .3}, {t: fin, power: 16, flash: .4}],
    sfx: [[0, 'boom', .8], [.03, 'scratch', .9], [grab, 'riser', .9], [rip, 'scratch', 1.2], [rip, 'punch', 1.2], [rip + .1, 'boing', .8], [equal, 'punch', .9], [at('same', 7), 'punch', .7],
      ...bangs.flatMap(t => [[t - .12, 'swing', .9], [t, 'punch', 1.2], [t, 'boom', .6]]), [tool, 'swing', .8], [at('tool', 5), 'pop', 1], [der - .5, 'riser', .6], [der, 'boom', 1], [der + .05, 'coins', .9],
      [less, 'punch', .9], [less + .1, 'ding', .7], [fin, 'swing', .7], [fin + .12, 'boing', .7], [bio, 'pop', 1]],
    camera(t) {
      if (t < same) return {zoom: 1.03 + .2 * exp(-5 * t) + .09 * ease(t, grab, rip) * (t < rip) + .08 * exp(-5 * abs(t - rip)), x: 540 + 30 * ease(t, grab, rip), rot: .016 * sin(t * 8) - .02 * ease(t, grab, rip) * (t < rip)};
      if (t >= der && t < fin) return {zoom: 1 + .06 * exp(-4 * (t - der))};
      return {};
    },
    paint(t) {
      if (t < same) {
        const u = t - rip, pull = u < 0 ? ease(t, grab, rip) : 0, off = u >= 0;
        spot(t, off ? '#1457e6' : '#c50f2f', off ? '#2f73ff' : '#e9213f');
        halftone(off ? '#0a1a6b80' : '#5d061c80', {t});
        speedLines(t, .6 * (1 - ease(t, .05, .5)) + .8 * (off ? 1 - ease(u, .02, .4) : 0), {x: 660, y: 880});
        const roar = off ? 0 : .04 * sin(t * 34) * (1 - pull), x = 690, y = 950;
        tag({x: x + (off ? 24 * exp(-6 * u) * sin(u * 50) : 0), y, s: .88, t, mood: 'shock', rows: [['', '1 000 kr']], squash: off ? .16 * exp(-8 * u) * cos(u * 30) : 0, rot: .03 * sin(t * 6)});
        const gx = mix(150, -8, pull) - (off ? 60 * exp(-4 * u) : 0);
        const reachOut = off ? 1 - ease(u, .2, .5) : ease(t, grab - .14, grab);
        hero({t, x: 244 - 46 * pull - (off ? 40 * exp(-5 * u) : 0), y: 1170, s: .98, turn: .3, rot: -.16 * pull + (off ? -.24 * exp(-5 * u) * cos(u * 16) : 0), mad: off ? 0 : .55, bulge: off && u < .4 ? .9 : 0, look: .8, feet: stand(),
          tilt: .04 * sin(t * 7), left: [mix(-160, gx + 40, reachOut), mix(76, -118, reachOut), -.3], right: [mix(160, gx + 100, reachOut), mix(60, -186, reachOut), .2]});
        if (!off) mask(x - 74 * pull, y - 40, .88 + roar, .05 * sin(t * 9) - .05 * pull, t, {stretch: .3 * pull});
        else if (u < .6) mask(x - 74 - 800 * u, y - 40 - 2300 * u, .9 + 2 * u, -5 * u, t, {limp: 1});
        if (!off && reachOut > .5) { paw(244 - 46 * pull + gx + 104, 1170 - 206, .2, 1.05); paw(244 - 46 * pull + gx + 54, 1170 - 112, -.2, 1.05); }
        spray(u, 640, 860, 26, {seed: 60, speed: 1300, life: 1, draw: i => box(-22, -10, 44, 20, 4, [C.red, C.yellow, C.paper][i % 3], C.ink, 4)});
        vignette(.4);
        return;
      }
      if (t < rule) {
        box(-200, -200, 1480, 2320, 0, '#0a1140');
        path('M620 -200 L800 -200 L1120 1420 L330 1420Z', down(-200, 1420, '#fff6cfa0', '#fff6cf30'));
        path('M-200 1400 H1280 V2140 H-200Z', '#060a2b'); line('M-200 1400 H1280', C.ink, 12); oval(715, 1414, 400, 62, '#fff6cf50');
        const e = t - equal;
        tag({x: 718, y: 966, s: .96, t, mood: 'shame', rows: [['NOV', '1 000 kr', spring(e, 20, 9)], ['NÅ', '1 000 kr']], rot: .02 * sin(t * 3), squash: e > 0 ? .1 * exp(-8 * e) * cos(e * 30) : 0});
        hero({t, x: 236, y: 1086, s: .98, turn: .3, mad: .42, tilt: .05 * sin(t * 5), look: .5, feet: stand(), left: [-150, 92, -.3], right: [252, -60 + 8 * sin(t * 12), -.2]});
        mask(120, 1330, .42, .5, t, {limp: 1});
        vignette(.5);
        return;
      }
      if (t < tool) {
        rays(t, '#5a1fc4', '#6f34dd', {y: 900, speed: .2});
        halftone('#26096e90', {t});
        const hit = bangs.findLast(b => b <= t) ?? -9, next = bangs.find(b => b > t) ?? 99, u = t - hit, v = next - t;
        const drop_ = v < .1 ? 1 - v / .1 : u < .14 ? 1 : 1 - ease(u, .14, .5), j = u < 1 ? exp(-7 * u) * cos(u * 34) : 0;
        const inn = spring(t - rule + .08, 15, 8), hy = 1080 + 500 * (1 - inn);
        const gx = mix(214, 236, drop_), gy = mix(-190, 20, drop_), ga = mix(-.7, 1.1, drop_);
        hero({t, x: 520, y: hy, s: 1, mad: .42, tilt: .03 * sin(t * 5) + .05 * drop_, squash: .05 * j, left: [-226, 70, -.3], right: [gx, gy, ga * .5], front: () => {
          for (let i = 0; i <= 13; i++) { const a = PI * 1.02 + i * PI * .96 / 13; oval(5 + 188 * cos(a), -124 + 178 * sin(a), 45, 43, i % 2 ? '#f2f5ff' : '#ffffff', '#8d9bc0', 7); }
          for (const s of [-1, 1]) for (let i = 0; i < 4; i++) oval(5 + s * (196 - i * 6), -96 + i * 58, 42, 33, i % 2 ? '#ffffff' : '#f2f5ff', '#8d9bc0', 7);
          layer(gx, gy, () => { box(-13, -210, 26, 250, 11, '#c77727', C.ink, 8); box(-92, -272, 184, 96, 24, linear(0, -272, 0, -176, '#e39a4c', '#8b4513'), C.ink, 11); box(-92, -272, 28, 96, [24, 0, 0, 24], C.yellow, C.ink, 7); box(64, -272, 28, 96, [0, 24, 24, 0], C.yellow, C.ink, 7); }, ga);
        }});
        layer(540, 8 * j, () => {
          box(-660, 1196, 1320, 900, 30, down(1196, 1900, '#b8672a', '#6e3413', '#3c1a0a'), C.ink, 14);
          box(-660, 1180, 1320, 62, 20, '#dc8a3f', C.ink, 13);
          for (const px of [-400, 0, 400]) box(px - 170, 1300, 340, 460, 24, '#00000022', '#4a200b', 9);
          box(318, 1138, 210, 50, 20, '#8b4513', C.ink, 11);
        });
        paw(520 - 226, hy + 96, -.2, 1.05);
        bang(u, 930, 1120, 260, C.yellow, .28, 4);
        vignette(.4);
        return;
      }
      if (t < fin) {
        const w = ride(t), u = t - der, sx = mix(400, 500, ease(t, der - .5, der + .2)), cam = w - sx;
        box(-200, -200, 1480, 2320, 0, down(0, 1900, '#0f1a63', '#122a8f', '#0a1140'));
        for (let i = -1; i < 9; i++) { const gx = i * 180 - (cam % 180); line(`M${gx} -100 V2100`, '#ffffff14', 5); }
        for (const p of [799, 1000, 1200]) line(`M-100 ${level(p)} H1180`, '#ffffff1c', 5);
        let d = '';
        for (let x = -60; x <= 1140; x += 12) d += (d ? 'L' : 'M') + x + ' ' + priceY(x + cam).toFixed(1);
        path(d + 'L1140 2200 L-60 2200Z', down(1000, 1900, '#1fd488', '#0b8f5a', '#04261d'));
        line(d, C.ink, 34); line(d, u > 0 ? C.yellow : C.mint, 18);
        if (u > -.6) {
          // Today's price as a dashed level, with the gap down to the lowest price.
          ctx.setLineDash([26, 26]); line(`M-60 ${level(1000)} H1140`, C.paper, 9); ctx.setLineDash([]);
          const gap = spring(t - less, 14, 9), gx = DIP - cam + 262;
          pill('I dag 1 000 kr', 866, level(1000) - 74, 46, {bg: C.paper, s: spring(t - der + .3, 18, 9)});
          if (gap > 0) { const b = mix(level(1000), level(799) - 26, gap); line(`M${gx} ${level(1000) + 16} V${b}`, C.ink, 34); line(`M${gx} ${level(1000) + 16} V${b}`, C.red, 17); path(`M${gx - 40} ${b - 26} L${gx} ${b + 24} L${gx + 40} ${b - 26}Z`, C.red, C.ink, 9); }
          pill('Lavest 799 kr', DIP - cam + 20, level(799) + 100, 60, {s: spring(u, 18, 9)});
        }
        const y = priceY(w), slope = (priceY(w + 8) - priceY(w - 8)) / 16, a = Math.atan(slope) * .8, crouch = clamp(abs(slope)), cheer = ease(u, .1, .35);
        layer(sx, y, () => {
          box(-150, -66, 300, 26, 13, '#ff8a1c', C.ink, 9);
          for (const x of [-92, 92]) { oval(x, -28, 25, 25, C.paper, C.ink, 9); oval(x, -28, 8, 8, C.ink); }
          hero({t, x: 0, y: -326, s: .82, squash: .1 * crouch, bulge: u < 0 && slope > .3 ? 1 : 0, look: .5, turn: .3, tilt: .05 * sin(t * 6), wink: pulse(u, 1.6, .2), feet: [[-84, 312, 0], [84, 312, 0]],
            left: [mix(-226, -216, cheer), mix(-20 + 24 * sin(t * 8), -250, cheer), -.8], right: [mix(226, 216, cheer), mix(-30 + 24 * cos(t * 8), -250, cheer), .8]});
        }, a);
        if (u < 0) speedLines(t, .26, {x: 1500, y: 900, hole: 950});
        spray(u, sx, y - 60, 30, {seed: 260, speed: 1300, up: 700, life: 1.4, draw: (i, k) => coin(k * 13 + i, 32)});
        vignette(.4);
        return;
      }
      const u = t - fin, inn = spring(u + .05, 14, 7), hop = 20 * abs(sin(t * 7));
      rays(t, '#0a9a5f', '#14bd77', {y: 1000, speed: .4});
      halftone('#04261d80', {t});
      tag({x: 762 + 500 * (1 - inn), y: 1010 - hop, s: .86, t, mood: 'glad', rows: [['', '799 kr']], rot: .06 * sin(t * 7)});
      hero({t, x: 312 - 400 * (1 - inn), y: 1096 - hop, s: 1.02, turn: .2, tilt: .05 * sin(t * 5), wink: pulse(u, 1.2, .2), rot: .03 * sin(t * 7), feet: stand(), left: [-210, -210, -1], right: [262, -128, .1, 1.1]});
      spray(u + .1, 540, 1100, 44, {seed: 910, speed: 1400, up: 1100, gravity: 1200, life: 3.2, draw: confetti});
      vignette(.35);
    },
    overlay(t) {
      if (t < same) {
        slam(t, -.4, 'HALV PRIS?', 540, 340, 160);
        slam(t, at('hook', 2), 'AV MED MASKA!', 540, 486, 116, {fill: C.yellow, rot: -.03});
      } else if (t < rule) {
        pill('Regneeksempel', 508, 1622, 34, {bg: C.ink, ink: C.paper, edge: C.paper});
        if (t < equal) {
          slam(t, same, 'Førpris 2 000 kr?', 540, 350, 98);
          const k = ease(t, at('same', 3), at('same', 3) + .16);
          if (k) { const d = `M70 392 L${mix(70, 1010, k)} ${mix(392, 312, k)}`; line(d, C.ink, 36); line(d, C.red, 20); }
        } else {
          slam(t, equal, 'SAMME PRIS', 540, 340, 148, {fill: C.yellow});
          slam(t, at('same', 7), 'I NOVEMBER', 540, 480, 130);
        }
      } else if (t < tool) {
        slam(t, rule, 'FØRPRIS =', 540, 330, 120);
        slam(t, bangs[0], 'LAVESTE PRIS', 540, 456, 128, {fill: C.yellow});
        slam(t, bangs[1], 'SISTE 30 DAGER', 540, 586, 112, {fill: C.yellow});
        shout('Prisopplysningsforskriften § 9a', 508, 1610, 32, {w: 0, weight: 800});
      } else if (t < der) {
        if (t < at('tool', 5)) slam(t, tool, 'CASHBACK NORGE', 540, 350, 108);
        else { slam(t, at('tool', 5), 'LAVESTE', 540, 326, 150, {fill: C.yellow}); slam(t, at('tool', 6), 'registrerte pris', 540, 446, 92); }
        pill('Tilbudene på cashbacknorge.no/tilbud', 508, 1600, 36, {bg: C.ink, ink: C.paper, edge: C.paper});
      } else if (t < fin) {
        if (t < less) slam(t, der, 'DER!', 540, 440, 250, {fill: C.yellow, rot: -.04});
        else { shout('Har vært', 540, 326, 78); slam(t, less, '201 KR', 540, 466, 200, {fill: C.mint}); slam(t, at('drop', 5), 'billigere', 540, 620, 104); }
        pill('Regneeksempel', 508, 1600, 34, {bg: C.ink, ink: C.paper, edge: C.paper});
      } else {
        slam(t, fin, 'SJEKK FØRST!', 540, 336, 136, {fill: C.yellow, rot: -.02});
        slam(t, at('end', 5), 'Så handler du i romjula', 540, 456, 72);
        if (t > bio) pill('Lenke i bio', 540, 578, 74, {s: spring(t - bio, 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no/tilbud', 508, 1500, 44, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
    },
  };
}});
