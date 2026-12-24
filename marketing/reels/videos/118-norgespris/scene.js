// 118 · Norgespris ends on New Year's Eve and has to be ordered again. Dates and price are quoted in script.json.
function bomb(x, y, s, rot, left, t) {
  layer(x, y, () => {
    // The fuse burns down towards the cap while the display counts to zero.
    const burn = clamp(left / 2.8), fx = mix(96, 330, burn), fy = -205 - 78 * sin(burn * 2.3);
    const d = `M88 -196 Q${mix(90, 190, burn)} ${mix(-210, -330, burn)} ${fx} ${fy}`;
    line(d, C.ink, 30); line(d, '#e9d9ae', 15);
    layer(66, -176, () => box(-52, -34, 104, 68, 14, '#56638f', C.ink, 11), .36);
    oval(0, 0, 212, 212, radial(-70, -80, 300, '#5b6798', '#262f55', '#0b1026'), C.ink, 14);
    path('M-150 -92 Q-112 -160 -42 -172', null, '#ffffff8c', 22);
    path('M18 -166 L-62 -34 L-8 -34 L-34 62 L70 -78 L10 -78 L52 -166Z', C.yellow, C.ink, 10);
    box(-146, 66, 292, 92, 20, '#1a0509', C.ink, 10);
    shout('00:0' + max(0, left).toFixed(1).replace('.', ':'), 0, 113, 66, {w: 0, fill: Math.floor(t * 8) % 2 ? '#ff3048' : '#ff8a94', width: 260});
    layer(fx, fy, () => {
      glow(0, 0, 130, '#ffcf4acc');
      star(0, 0, 74 + 16 * sin(t * 61), '#fff3b0', t * 9); star(0, 0, 60, C.orange, -t * 13);
    });
    for (let i = 0; i < 14; i++) { const v = (t * 2.6 + i / 14) % 1, a = hash(i + 5) * tau; oval(fx + 170 * v * cos(a), fy + 170 * v * sin(a) + 120 * v * v, 9 * (1 - v), 9 * (1 - v), i % 2 ? C.yellow : '#fff'); }
  }, rot, s);
}
function page(x, y, s, rot, month, day, {head = C.red, alpha = 1, note = ''} = {}) {
  layer(x, y, () => {
    box(-300, -238, 612, 520, 40, '#02051255');
    box(-310, -260, 620, 520, 40, C.paper, C.ink, 13);
    box(-304, -254, 608, 132, [34, 34, 0, 0], head);
    line('M-304 -122 H304', C.ink, 9);
    for (const u of [-170, 170]) { oval(u, -246, 25, 25, C.ink); box(u - 11, -306, 22, 74, 11, '#c9d2e6', C.ink, 7); }
    shout(month, 0, -186, 78, {w: 0, width: 520});
    shout(day, 0, note ? 30 : 68, 270, {w: 0, fill: C.ink, width: 500});
    if (note) shout(note, 0, 196, 48, {w: 0, fill: '#4b5670', width: 520, weight: 800});
  }, rot, s, s, alpha);
}
turbo({score: 'turbo-1', build({at, end, duration}) {
  const dark = at('dark'), open = at('open'), limit = at('limit'), lock = at('lock'), fin = at('end');
  const tear = at('open', 8), five = at('open', 12), twenty = at('limit', 3), valid = at('limit', 5), ball = at('lock', 4), check = at('lock', 7), send = at('end', 1);
  const blast = dark - .06;
  return {
    captionY: t => t < lock ? 1450 : 1500,
    captionHide: [[0, open], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .7}, {t: at('hook', 3), power: 24, flash: .4}, {t: at('hook', 7), power: 22}, {t: blast, power: 74, flash: 1}, {t: open, power: 16, flash: .8},
      {t: five, power: 34, flash: .5}, {t: twenty, power: 34, flash: .5}, {t: valid, power: 14}, {t: ball, power: 60, flash: .4}, {t: check, power: 14}, {t: send + .1, power: 20, flash: .4}],
    sfx: [[0, 'boom', .7], [.05, 'scratch', .9], [at('hook', 3), 'punch', .8], [at('hook', 7), 'punch', .8], [blast - .75, 'riser', 1], [blast, 'boom', 1.35], [blast, 'punch', 1],
      [at('dark', 5), 'boing', .5], [open, 'pop', 1.2], [open + .02, 'ding', .7], [tear, 'swing', 1], [five, 'punch', 1.1], [five + .06, 'bell', .4],
      ...[0, .07, .14, .21, .28, .35].map(d => [limit + d, 'pop', .6]), [twenty, 'punch', 1.1], [valid, 'pop', 1],
      [ball - .3, 'swing', .9], [ball, 'boom', 1.2], [ball + .12, 'coins', .4], [check, 'boing', .7], [send - .1, 'swing', 1.1], [send + .3, 'ding', .7]],
    camera(t) {
      if (t < dark) return {zoom: 1.03 + .16 * exp(-6 * t) + .13 * ease(t, dark - .8, dark), y: 960 + 30 * ease(t, dark - .8, dark), rot: .018 * sin(t * 9)};
      if (t < open) return {zoom: 1.02 + .06 * ease(t, dark, open)};
      return {zoom: 1 + .05 * exp(-6 * min(abs(t - five), abs(t - twenty)))};
    },
    paint(t) {
      if (t < blast) {
        rays(t, '#ff5a1f', '#ff7a2b', {y: 960, speed: 1.1, n: 12});
        halftone('#8c0c2890', {t});
        speedLines(t, .55 * (1 - ease(t, .05, .5)) + .5 * ease(t, blast - .7, blast), {y: 940, color: '#fff2c9'});
        const x = 540 + 58 * sin(t * 6.2), hop = 22 * abs(sin(t * 21));
        oval(x, 1700, 250, 34, '#7a1030aa');
        hero({t, x, y: 1378 - hop, s: .98, bulge: 1 + .25 * sin(t * 31), look: .7 * sin(t * 13), tilt: .09 * sin(t * 26), rot: .05 * sin(t * 6.2),
          left: [-190, -338, -.5], right: [190, -338, .5], feet: run(t, 21), front: () => {}});
        bomb(x + 6 * sin(t * 66), 906 - hop, .9 + .05 * ease(t, blast - .7, blast) * (1 + sin(t * 44)), .08 * sin(t * 6.2 + 1), blast - t, t);
        for (const s of [-1, 1]) paw(x + s * 186, 1066 - hop, s * .4, .98);
        vignette(.4);
        return;
      }
      if (t < open) {
        // Lights out: only the eyes are left.
        const u = t - blast;
        box(-200, -200, 1480, 2320, 0, '#05060f');
        for (let i = 0; i < 16; i++) {
          const a = hash(i + 2) * tau, r = 120 + 640 * (1 - exp(-3.2 * u)) * (.4 + .6 * hash(i + 40)), k = 150 + 170 * hash(i + 80);
          oval(540 + r * cos(a), 980 + r * sin(a) - 120 * u, k, k, i % 2 ? '#ffffff0b' : '#ff8a3a12');
        }
        bang(u, 540, 940, 620, C.orange, .26, 3);
        const wide = spring(u - .22, 20, 9), look = u < .75 ? -1 : u < 1.15 ? 1 : 0, blink = max(pulse(t, blast + .72, .07), pulse(t, blast + 1.12, .07));
        for (const s of [-1, 1]) layer(540 + s * 104, 1010 + (s < 0 ? 12 : -8), () => {
          oval(0, 0, 84, 96 * (1 - .95 * blink), '#fff');
          if (blink < .5) { oval(30 * look, 4, 33, 38, '#0b0810'); oval(30 * look - 11, -12, 11, 11, '#fff'); }
        }, 0, max(0, wide));
        return;
      }
      if (t < lock) {
        const late = t >= limit;
        rays(t, late ? '#ff8a00' : '#1457e6', late ? '#ffa21f' : '#2f73ff', {y: 760, speed: .3});
        halftone(late ? '#a83c0070' : '#0a1a6b80', {t});
        const u = t - tear, day = !late ? 5 : min(20, 5 + Math.floor(15 * ease(t, limit, twenty)));
        const thud = max(exp(-8 * max(0, t - five)) * (t > five), exp(-8 * max(0, t - twenty)) * (t > twenty)) * cos((t - (late ? twenty : five)) * 34);
        const inn = spring(t - open + .08, 15, 8), y = 762 + 700 * (1 - inn);
        hero({t, x: 540, y: 1330 + 300 * (1 - inn), s: .9, squash: .1 * thud, bulge: late && t < twenty + .35 ? 1 : 0, look: 0, tilt: .05 * sin(t * 5), wink: late ? 0 : pulse(t, five + .5, .18),
          left: [-330, -346, -.3], right: [330, -346, .3], feet: null});
        page(540, y, 1 + .08 * thud, .014 * sin(t * 3), 'JANUAR 2027', day + '.', {head: late ? C.red : C.green, note: !late ? 'Elhub Min side, kl. 9' : t < valid ? 'siste frist' : 'gjelder fra 1. januar'});
        // The old page is torn off, and the fast pages fly past the camera.
        if (!late) page(540 + (u > 0 ? 900 * u : 0), y + (u > 0 ? -500 * u + 2100 * u * u : 0), 1 + max(0, u) * .5, u > 0 ? 2.6 * u : .014 * sin(t * 3), 'DESEMBER', '31.', {note: 'Norgespris 2026 er slutt'});
        else for (let i = 0; i < 7; i++) {
          const v = t - limit - i * .055;
          if (v > 0 && v < .8) page(540 + (hash(i + 3) - .5) * 1900 * v, y - 700 * v + 2300 * v * v, 1 + v * .8, (hash(i + 9) - .5) * 9 * v, 'JANUAR 2027', 5 + i * 2 + '.', {head: C.red});
        }
        for (const s of [-1, 1]) paw(540 + s * 300, y + 246, s * .25, .98);
        vignette(.3);
        return;
      }
      if (t < fin) {
        const u = t - ball, look = ease(t, check - .05, check + .12);
        rays(t, '#5a1fc4', '#6f34dd', {y: 980, speed: .25});
        halftone('#26096e90', {t});
        path('M-200 1400 H1280 V2140 H-200Z', '#2f0f80'); line('M-200 1400 H1280', C.ink, 12);
        const jolt = u > 0 ? exp(-6 * u) : 0, by = u < 0 ? mix(1210, -400, clamp(-u / .3)) : 1210 - 90 * abs(sin(min(PI, u * 9))) * exp(-3 * u);
        const footX = 300;
        if (u > -.3) {
          for (let i = 0; i < 7; i++) {
            const v = i / 6; const cx = mix(footX + 74, 610, v), cy = 1372 - 44 * sin(PI * v) * jolt;
            layer(cx, cy, () => { box(-31, -17, 62, 34, 17, null, C.ink, 23); box(-31, -17, 62, 34, 17, null, '#b9c4dc', 11); }, i % 2 ? .5 : -.3);
          }
          layer(762, by, () => {
            oval(0, 0, 196, 196, radial(-70, -80, 290, '#7e8bb5', '#36406b', '#141a36'), C.ink, 14);
            path('M-134 -84 Q-100 -146 -36 -156', null, '#ffffff8c', 20);
            shout('2027', 0, 6, 132, {w: 0, width: 330});
          }, .06 * jolt * sin(u * 40));
        }
        hero({t, x: 300, y: 1040 - 130 * jolt * abs(sin(min(PI, u * 8 + .4))), s: 1, bulge: u > 0 && !look ? 1 : 0, look: look ? 0 : .9, tilt: look ? .07 * sin(t * 4) : .04 * sin(t * 5), mad: .32 * look, squash: .1 * jolt * cos(u * 30), feet: stand(),
          left: [-176, mix(90, 40, look), -.2], right: [mix(176, 176, look), mix(90, -60, look), .2],
          front: look > .02 ? () => layer(118, -146, () => {
            line('M34 62 L74 132', C.ink, 38); line('M34 62 L74 132', '#ff9d1c', 22);
            oval(0, 0, 100, 100, '#dff5ff', C.ink, 13);
            ctx.save(); const p = new Path2D(); p.arc(0, 0, 92, 0, tau); ctx.clip(p);
            box(-100, -100, 200, 200, 0, '#ffb24d'); oval(4, 10, 76, 84, '#fff', '#3b1518', 7); oval(4 + 18 * sin(t * 3), 14, 39, 44, '#1c0d14'); oval(-9 + 18 * sin(t * 3), -3, 14, 14, '#fff');
            ctx.restore(); path('M-62 -46 Q-40 -76 -4 -78', null, '#ffffffd0', 13);
          }, 0, look) : undefined});
        bang(u, 762, 1340, 330, C.yellow, .3, 7);
        vignette(.4);
        return;
      }
      const u = t - send;
      rays(t, '#0a9a5f', '#14bd77', {y: 1040, speed: .4});
      halftone('#04261d80', {t});
      const wind = ease(t, fin, send), go = clamp(u / .12), back_ = ease(u, .45, .8);
      hero({t, x: 540, y: 1250 - (back_ ? 26 * abs(sin(t * 7)) : 0), s: 1.08, turn: .1, tilt: .05 * sin(t * 4), wink: pulse(u, 1.3, .2), rot: .08 * (go - wind) * (1 - back_),
        left: [mix(-160, -236, back_), mix(100, -40, back_), -.4], right: u < 0 ? [mix(150, 60, wind), mix(60, -40, wind), .2, 1.1] : [mix(300, 236, back_), mix(-190, -40, back_), .3, 1.15], feet: null});
      // The share icon as a paper plane: first at the viewer, then in loops around the quokka.
      const plane = (x, y, s, r) => layer(x, y, () => { path('M-150 -34 L170 -130 L70 160 L6 40Z', C.paper, C.ink, 13); path('M170 -130 L6 40 L-22 150 L-62 14Z', '#c7d7f5', C.ink, 11); line('M170 -130 L6 40', C.ink, 9); }, r, s);
      if (u < 0) plane(620 - 50 * wind, 1160, .62, .2 - .5 * wind);
      else { const w = u * 2.1; plane(540 + 372 * sin(w + .6), 930 - 150 * cos(w * 1.0 + .6) - 40 * u * 0, .62 + 1.3 * exp(-5 * u) * min(1, u * 9) + .13 * cos(w), .5 * sin(w * 1.0)); }
      spray(u, 760, 1000, 34, {seed: 710, speed: 1300, up: 800, gravity: 1500, life: 2.2, draw: confetti});
      vignette(.35);
    },
    overlay(t) {
      if (t < blast) {
        slam(t, -.4, 'HAR DU NORGESPRIS?', 540, 330, 108, {width: 960});
        slam(t, at('hook', 3), 'DEN GÅR UT', 540, 448, 128, {fill: C.yellow});
        slam(t, at('hook', 7), '31. DESEMBER', 540, 578, 128, {rot: -.03});
      } else if (t < open) {
        slam(t, at('dark', 1), 'DEN FORNYES', 540, 380, 122);
        slam(t, at('dark', 5), 'IKKE AV SEG SELV', 540, 510, 108, {fill: C.yellow});
      } else if (t < limit) {
        slam(t, at('open', 6), 'BESTILL PÅ NYTT', 540, 336, 116, {fill: C.yellow});
      } else if (t < lock) {
        slam(t, limit, 'FRIST 20. JANUAR', 540, 336, 112);
      } else if (t < fin) {
        if (t < check) { slam(t, ball - .02, 'BUNDET', 540, 344, 172); slam(t, ball + .2, 'ut 2027', 540, 490, 112, {fill: C.yellow}); }
        else {
          slam(t, check, 'LØNNER DET SEG?', 540, 336, 116, {fill: C.yellow});
          pill('56,25 øre/kWh med mva', 540, 462, 50, {s: spring(t - check - .12, 20, 9)});
          if (t > check + .4) pill('Se ditt tall på Elhub Min side', 540, 572, 42, {bg: C.paper, s: spring(t - check - .4, 20, 9)});
        }
      } else {
        slam(t, fin, 'SEND DENNE', 540, 340, 150, {fill: C.yellow, rot: -.03});
        slam(t, at('end', 2), 'til en som glemmer alt', 540, 478, 78);
        pill('cashbacknorge.no', 508, 1450, 46, {bg: C.ink, ink: C.paper, edge: C.paper});
        shout('Kilde: Elhub og NVE, 23.12.2026', 508, 1540, 30, {w: 0, weight: 800});
      }
    },
  };
}});
