// 121 · The empty discount-code field is a hungry monster. Codes and amounts are made up (script.json).
function codeBox({x, y, s = 1, rot = 0, squash = 0, open = 0, mood = 'hungry', look = 0, text = 'Rabattkode?', eyes = 150, t}) {
  const h = 176 + 300 * open, glad = mood === 'glad', edge = glad ? C.green : C.red;
  layer(x, y, () => {
    for (const side of [-1, 1]) {
      line(`M${side * 210} ${h / 2} v64`, C.ink, 46); line(`M${side * 210} ${h / 2} v60`, glad ? '#12b873' : '#8a1fd0', 28);
      path(`M${side * 210 - 62} ${h / 2 + 96} Q${side * 210 - 56} ${h / 2 + 44} ${side * 210} ${h / 2 + 44} Q${side * 210 + 62} ${h / 2 + 46} ${side * 210 + 66} ${h / 2 + 96}Z`, glad ? '#0a7d4e' : '#5c12a0', C.ink, 10);
    }
    box(-356, -h / 2 + 18, 738, h, 58, '#02051255');
    box(-370, -h / 2, 740, h, 58, glad ? down(-h / 2, h / 2, '#eafff5', '#b9f5d9') : down(-h / 2, h / 2, '#ffffff', '#f1e6ff', '#cfb2f7'), C.ink, 15);
    box(-352, -h / 2 + 18, 704, h - 36, 44, null, edge, 9);
    shout(text, 10, -h / 2 + 84, 72, {w: 0, fill: glad ? C.green : '#7c83a0', width: 430, weight: 800});
    if (glad) layer(286, -h / 2 + 84, () => { oval(0, 0, 40, 40, C.green, C.ink, 8); line('M-17 1 L-4 15 L19 -13', '#fff', 12); });
    else if (Math.floor(t * 3) % 2) line(`M${250} ${-h / 2 + 54} v62`, '#7c83a0', 8);
    if (open > .04) {
      // Two rows of teeth around a dark mouth.
      const top = -h / 2 + 140, bottom = h / 2 - 34, m = new Path2D(); m.roundRect(-318, top, 636, bottom - top, 40);
      paint(m, down(top, bottom, '#2a0616', '#6d0f2e'), C.ink, 11);
      ctx.save(); ctx.clip(m);
      oval(0, bottom + 22, 200, 100 + 16 * sin(t * 9), '#ff5d78', '#a51638', 8);
      const tooth = min(66, (bottom - top) * .42);
      for (let i = 0; i < 9; i++) {
        const tx = -318 + i * 72;
        path(`M${tx} ${top - 6} L${tx + 70} ${top - 6} L${tx + 35} ${top + tooth}Z`, '#fff', C.ink, 7);
        path(`M${tx - 34} ${bottom + 6} L${tx + 36} ${bottom + 6} L${tx + 1} ${bottom - tooth * .8}Z`, '#fff', C.ink, 7);
      }
      ctx.restore();
    }
    for (const side of [-1, 1]) layer(side * eyes, -h / 2 - 46, () => {
      if (glad) { oval(0, 0, 78, 78, '#eafff5', C.ink, 12); line('M-42 16 Q0 -46 42 16', C.ink, 20); return; }
      oval(0, 0, 80, 82, '#fff', C.ink, 13); oval(26 * look, 14, 30, 34, C.ink); oval(26 * look - 9, 2, 10, 10, '#fff');
      ctx.save(); const e = new Path2D(); e.ellipse(0, 0, 80, 82, 0, 0, tau); ctx.clip(e); layer(0, -52, () => box(-120, -80, 240, 88, 0, '#8a1fd0'), side * .42); ctx.restore();
      layer(0, -46, () => line('M-92 0 H92', C.ink, 20), side * .42);
    });
  }, rot, s * (1 + squash * .6), s * (1 - squash));
}
function bill(x, y, s, rot, alpha = 1) {
  layer(x, y, () => {
    box(-104, -56, 208, 112, 14, linear(-104, -56, 104, 56, '#8ff0bd', '#2fc77f', '#138a55'), C.ink, 9);
    box(-86, -39, 172, 78, 8, null, '#0b6b40', 5); oval(0, 0, 34, 34, '#d9ffe9', '#0b6b40', 5); shout('kr', 0, 1, 34, {w: 0, fill: '#0b6b40'});
  }, rot, s, s, alpha);
}
function coupon(x, y, text, s, rot, {color = C.yellow, stamp = 0} = {}) {
  layer(x, y, () => {
    const p = 'M-190 -74 H190 V-26 A26 26 0 0 0 190 26 V74 H-190 V26 A26 26 0 0 0 -190 -26Z';
    layer(8, 14, () => path(p, '#02051255')); path(p, color, C.ink, 12);
    ctx.setLineDash([12, 13]); line('M-116 -64 V64', C.ink, 6); ctx.setLineDash([]);
    shout('%', -152, 2, 56, {w: 0, fill: C.ink}); shout(text, 26, 3, 56, {w: 0, fill: C.ink, width: 232});
    if (stamp) layer(30, 0, () => { box(-168, -46, 336, 92, 14, '#fffdf4ee', C.red, 11); shout('UTGÅTT', 0, 3, 74, {w: 0, fill: C.red}); }, -.2, 2 - stamp);
  }, rot, s);
}
function total(x, y, amount, t, {s = 1, green = 0} = {}) {
  layer(x, y, () => {
    box(-292, -80, 600, 176, 32, '#02051255'); box(-300, -88, 600, 176, 32, C.paper, C.ink, 12);
    shout('Å betale', -262, -40, 42, {w: 0, fill: '#4b5670', align: 'left', weight: 800});
    shout(kr(amount), 262, 24, 104, {w: 0, fill: green ? C.green : C.ink, align: 'right', width: 500});
  }, 0, s);
}
turbo({score: 'turbo-1', build({at, end, duration}) {
  const feed = at('feed'), one = at('one'), two = at('two'), three = at('three'), tool = at('tool'), fin = at('end');
  const eats = at('hook', 4), win = at('three', 2), saved = at('three', 3), bio = at('end', 3);
  // Codes land in the mouth just before the voice gives the verdict.
  const throws = [{t: one - .1, code: 'SOMMER25', color: '#ffb0bb'}, {t: two - .1, code: 'JUNI10', color: '#b9d2ff'}, {t: win - .06, code: 'VINTER15', color: C.yellow}];
  const flight = .2;
  const rows = [[tool + .42, 'VINTER15', '15 %'], [tool + .72, 'FRAKT0', 'fri frakt'], [tool + 1.02, 'JULI10', '10 %']];
  return {
    captionY: 1540,
    captionHide: [[0, feed], [one, tool], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: eats, power: 30, flash: .3}, {t: at('hook', 6), power: 16}, {t: throws[0].t, power: 24}, {t: one + .1, power: 26, flash: .3}, {t: throws[1].t, power: 24}, {t: two + .1, power: 26, flash: .3},
      {t: throws[2].t, power: 30}, {t: win + .04, power: 56, flash: .9}, {t: saved, power: 26}, {t: tool, power: 14, flash: .4}, ...rows.map(([t]) => ({t, power: 11})), {t: fin, power: 26, flash: .5}],
    sfx: [[0, 'boom', .8], [.04, 'scratch', .9], [eats, 'punch', 1], ...[.45, .75, 1.3, 1.6].map(t => [t, 'coins', .35]), [feed, 'swing', .7], [at('feed', 3), 'ding', .7],
      ...throws.flatMap(({t}) => [[t - flight, 'swing', .9], [t, 'punch', .8]]), [one + .1, 'buzz', 1.1], [two + .1, 'buzz', 1.1], [win + .04, 'boom', 1], [win + .04, 'bell', .8], [saved, 'coins', 1], [saved, 'punch', .7],
      [tool, 'swing', .8], ...rows.map(([t]) => [t, 'pop', 1.1]), [fin, 'boing', .9], [fin + .1, 'ding', .7], [bio, 'pop', 1]],
    camera(t) {
      if (t < feed) return {zoom: 1.03 + .22 * exp(-5 * t) + .06 * exp(-6 * abs(t - eats)), y: 960 - 40 * exp(-5 * t), rot: .015 * sin(t * 9)};
      if (t < tool) return {zoom: 1 + .06 * exp(-5 * abs(t - win))};
      return {};
    },
    paint(t) {
      if (t < tool) {
        const won = t > win, u = t - win, bx = 622, by = 850;
        const hit = throws.findLast(c => c.t <= t), next = throws.find(c => c.t > t), v = hit ? t - hit.t : 9, w = next ? next.t - t : 9;
        rays(t, won ? '#0a9a5f' : t < feed ? '#c50f2f' : '#5a1fc4', won ? '#14bd77' : t < feed ? '#e9213f' : '#7434e6', {x: bx, y: by, speed: t < feed ? .8 : .3});
        halftone(won ? '#04261d80' : t < feed ? '#5d061c80' : '#26096e90', {t});
        speedLines(t, .6 * (1 - ease(t, .05, .5)) + (won ? .8 * (1 - ease(u, .02, .5)) : 0), {x: bx, y: by});
        path('M-200 1430 H1280 V2140 H-200Z', won ? '#066140' : t < feed ? '#6d0a22' : '#2f0f80'); line('M-200 1430 H1280', C.ink, 12);
        // Chew in the hook, gape for each code, clench when it lands.
        const chew = .3 + .3 * abs(sin(t * 11));
        const gape = t < feed ? chew : won ? .34 + .06 * sin(t * 12) : v < .1 ? .06 : v < .3 && hit ? .7 : mix(.36, .78, clamp(1 - (w - flight) / .25)) + .03 * sin(t * 8);
        const spit = !won && hit ? exp(-9 * max(0, v - .2)) * (v > .2) : 0;
        codeBox({x: bx - 40 * spit * -1, y: by - (won ? 26 * abs(sin(t * 8)) : 0), s: .94, t, open: gape, mood: won ? 'glad' : 'hungry', look: t < feed ? -.7 : -.6, text: won ? 'VINTER15' : 'Rabattkode?',
          rot: .02 * sin(t * 7) + .05 * spit, squash: v < .5 && hit ? .1 * exp(-9 * v) * cos(v * 36) : 0});
        const amount = won ? roll(t, saved - .1, saved + .45, 1200, 1020) : 1200;
        total(700, 1272, amount, t, {green: won, s: 1 + (won ? .1 * exp(-5 * max(0, t - saved)) * (t > saved) : 0)});
        // The quokka loses banknotes first and then throws codes.
        const wind = t >= feed && !won ? (w < flight ? 0 : w < flight + .3 ? 1 - (w - flight) / .3 : .25) : 0, release = !won && w < flight ? 1 - w / flight * .3 : hit && v < .16 ? 1 - v / .16 : 0;
        const lost = t < feed;
        const hand = lost ? [214, -36 + 12 * sin(t * 40)] : release > 0 ? [mix(150, 292, release), mix(-190, -130, release)] : [mix(166, 96, wind), mix(20, -250, wind)];
        const shot = hit && !won && v > .28 && v < .62 ? exp(-6 * (v - .28)) : 0;
        hero({t, x: 214 - 34 * shot, y: 1110 - (won ? 40 * abs(sin(t * 8.5)) : 0), s: .96, turn: .3, rot: lost ? -.12 + .03 * sin(t * 30) : -.14 * shot + .06 * release, bulge: lost ? 1 : shot, look: .9,
          mad: !lost && !won && !shot ? .5 : 0, tilt: .05 * sin(t * (lost ? 24 : 6)), wink: won ? pulse(u, 1.1, .2) : 0, feet: lost ? run(t, 18) : stand(),
          left: won ? [-206, -240, -1.1] : lost ? [120, 74, .1] : [-156, 82, -.3], right: won ? [206, -240, 1.1] : [...hand, .2, 1.08]});
        if (lost) for (let i = 0; i < 8; i++) {
          const q = (t * 1.5 + i / 8) % 1, k = pow(q, 1.25);
          bill(mix(420, bx + 30, k), mix(1080, by + 70, k) - 60 * sin(PI * k), mix(.95, .42, k), .5 * sin(i * 3 + t * 9), min(1, q * 8) * (q > .93 ? 0 : 1));
        }
        if (lost) paw(214 + 205, 1110 - 34 + 12 * sin(t * 40), .2, 1.08);
        throws.forEach((c, i) => {
          const q = t - c.t, held = i === 0 ? t >= feed + .1 : t > throws[i - 1].t + .42;
          if (q < -flight && held) coupon(214 + hand[0] * .96 + 30, 1110 + hand[1] * .96 - 74, c.code, .66 * spring(t - (i === 0 ? feed + .1 : throws[i - 1].t + .42), 24, 11), -.16, {color: c.color});
          else if (q >= -flight && q < 0) { const k = 1 + q / flight; coupon(mix(420, bx, k), mix(930, by + 60, k) - 170 * sin(PI * k), c.code, mix(.72, .46, k), 7 * k, {color: c.color}); }
          else if (i < 2 && q > .18 && q < .9) { const k = min(.24, q - .18), f = max(0, q - .42); coupon(bx + 20 + 1500 * f, by + 60 - 500 * f + 2600 * f * f, c.code, .5 + 2.3 * k, -.1 + 7 * f, {color: c.color, stamp: clamp(k / .07)}); }
        });
        if (won) {
          bang(u, bx, by, 560, C.yellow, .3, 5);
          spray(u, bx, by + 60, 46, {seed: 140, speed: 1500, up: 700, life: 1.7, draw: (i, k) => coin(k * 13 + i, 36)});
          spray(u - .1, bx, by, 40, {seed: 640, speed: 1500, up: 900, gravity: 1400, life: 2.3, draw: confetti});
        }
        vignette(.4);
        return;
      }
      if (t < fin) {
        rays(t, '#1457e6', '#2f73ff', {y: 820, speed: .25});
        halftone('#0a1a6b80', {t});
        const inn = spring(t - tool + .06, 15, 8);
        layer(556, 856 + 900 * (1 - inn), () => {
          box(-446, -320, 912, 700, 40, '#02051255'); box(-460, -340, 920, 700, 40, C.paper, C.ink, 14);
          box(-453, -333, 906, 84, [33, 33, 0, 0], '#dfe6f5'); line('M-453 -249 H453', C.ink, 8);
          ['#ff5f57', '#ffbd2e', '#28c840'].forEach((c, i) => oval(-412 + i * 40, -291, 13, 13, c));
          box(-280, -318, 520, 54, 27, C.paper); shout('nettbutikk.no/kasse', -20, -290, 32, {w: 0, fill: '#4b5670', weight: 800});
          // A plain shop page behind the extension panel.
          box(-420, -216, 250, 240, 24, '#e5eaf6'); path('M-352 -128 L-326 -156 H-264 L-238 -128 L-262 -104 L-268 -112 V-36 H-322 V-112 L-328 -104Z', '#9aa7c7');
          for (const [y, w] of [[56, 230], [96, 180], [136, 210]]) box(-420, y, w, 24, 12, '#d3daea');
          layer(136, 24, () => {
            box(-262, -236, 556, 540, 34, '#02051240'); box(-272, -250, 556, 540, 34, '#fff', C.ink, 11);
            box(-266, -244, 544, 96, [28, 28, 0, 0], C.deep); shout('Cashback Norge', 0, -194, 50, {w: 0, fill: C.mint, width: 480});
            shout('Rabattkoder', -236, -100, 44, {w: 0, fill: C.ink, align: 'left'});
            rows.forEach(([b, code, value], i) => {
              const k = spring(t - b, 20, 9); if (k <= 0) return;
              layer(6, -14 + i * 104, () => { box(-246, -44, 492, 88, 20, i ? '#eef2fb' : '#fff0ae', C.ink, 7); shout(code, -220, 3, 44, {w: 0, fill: C.ink, align: 'left', width: 250}); shout(value, 224, 3, 40, {w: 0, fill: C.green, align: 'right', width: 200}); }, 0, k);
            });
          });
        });
        const point = spring(t - tool - .2, 15, 8);
        hero({t, x: 206, y: 1310 + 500 * (1 - inn), s: .94, turn: .3, look: .8, tilt: .05 * sin(t * 5), wink: pulse(t, rows[2][0] + .4, .2), feet: stand(), left: [-160, 86, -.2], right: [mix(160, 236, point), mix(70, -178 + 10 * sin(t * 9), point), .5, 1.08]});
        vignette(.35);
        return;
      }
      // Tamed: the quokka rides the box.
      const u = t - fin, hop = abs(sin(t * 6.4)), inn = spring(u + .05, 14, 7), y = 1300 - 66 * hop + 700 * (1 - inn);
      rays(t, '#0a9a5f', '#14bd77', {y: 1000, speed: .5});
      halftone('#04261d80', {t});
      path('M-200 1490 H1280 V2140 H-200Z', '#066140'); line('M-200 1490 H1280', C.ink, 12);
      oval(540, 1500, 330 - 60 * hop, 26, '#02211877');
      hero({t, x: 540, y: y - 268, s: .82, squash: .06 * (1 - hop), tilt: .07 * sin(t * 6.4), rot: .05 * sin(t * 6.4), wink: pulse(u, 1.2, .2), left: [-206, -226 + 40 * sin(t * 12.8), -1.1], right: [206, -226 - 40 * sin(t * 12.8), 1.1], feet: null});
      codeBox({x: 540, y, s: 1, t, open: .3 + .1 * hop, mood: 'glad', text: 'Mett og glad', eyes: 268, squash: .07 * (1 - hop), rot: .05 * sin(t * 6.4)});
      spray(u + .1, 540, 1100, 44, {seed: 910, speed: 1400, up: 1100, gravity: 1200, life: 3.2, draw: confetti});
      vignette(.35);
    },
    overlay(t) {
      if (t < feed) {
        slam(t, -.4, 'DENNE BOKSEN', 540, 330, 124);
        slam(t, t < eats ? -.35 : eats, t < eats ? 'I KASSA' : 'SPISER PENGENE', 540, 456, t < eats ? 124 : 112, {fill: C.yellow});
      } else if (t < one) {
        slam(t, feed, 'GI DEN EN', 540, 330, 116);
        slam(t, at('feed', 3), 'RABATTKODE', 540, 456, 132, {fill: C.yellow});
      } else if (t < three) {
        slam(t, t < two ? one : two, 'UTGÅTT', 540, 400, 200, {fill: '#ff8a94', rot: t < two ? -.05 : .05});
      } else if (t < tool) {
        slam(t, three, 'DER SATT DEN!', 540, 336, 122, {fill: C.yellow, rot: -.02});
        slam(t, saved, '−180 kr', 540, 480, 156, {fill: C.mint});
      } else if (t < fin) {
        slam(t, tool, 'SE KODENE', 540, 330, 120, {fill: C.yellow});
        slam(t, at('tool', 4), 'mens du handler', 540, 442, 84);
      } else {
        slam(t, fin, 'GRATIS', 540, 330, 180, {fill: C.yellow, rot: -.03});
        slam(t, at('end', 1), 'i nettleseren', 540, 466, 90);
        if (t > bio) pill('Lenke i bio', 540, 588, 70, {s: spring(t - bio, 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no', 508, 1580, 42, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
      if (t < fin) pill('Oppdiktet eksempel', 508, 1636, 30, {bg: C.ink, ink: C.paper, edge: C.paper});
    },
  };
}});
