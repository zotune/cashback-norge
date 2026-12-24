// 124 · Paying for mobile data that is never used. Averages from Nkom, prices from Talkmore (script.json).
function drop(x, y, r, a = 0, col = '#39c6ff') { layer(x, y, () => path(`M0 ${-r * 1.7} C${r * .5} ${-r * .8} ${r} ${-r * .3} ${r} ${r * .25} A${r} ${r} 0 0 1 ${-r} ${r * .25} C${-r} ${-r * .3} ${-r * .5} ${-r * .8} 0 ${-r * 1.7}Z`, col, C.ink, 6), a); }
// A jet from the nozzle, drawn as a widening ribbon that bends with gravity.
function jet(x, y, angle, length, t, width = 46) {
  const pts = [], n = 16;
  for (let i = 0; i <= n; i++) { const v = i / n, d = length * v; pts.push([x + d * cos(angle) + 22 * v * sin(t * 26 - v * 9), y + d * sin(angle) + 420 * v * v * (length / 1100), width * (1 + 1.5 * v)]); }
  const side = k => pts.map(([a, b, w]) => `${a - sin(angle) * w * k} ${b + cos(angle) * w * k}`);
  const d = 'M' + side(1).join(' L') + ' L' + side(-1).reverse().join(' L') + 'Z';
  path(d, null, C.ink, 26); path(d, '#28b6f6');
  line('M' + side(.35).join(' L'), '#a8ecff', 20); line('M' + side(-.45).join(' L'), '#0f86cf', 14);
  return pts.at(-1);
}
function hydrant(x, y, s, t) {
  layer(x, y, () => {
    box(-140, 190, 280, 62, 18, '#b1122e', C.ink, 12); box(-104, -150, 208, 350, 30, linear(-104, 0, 104, 0, '#ff5a6c', '#ff3048', '#a80f2c'), C.ink, 13);
    path('M-128 -150 Q-120 -262 0 -270 Q120 -262 128 -150Z', '#ff3048', C.ink, 13); box(-34, -304, 68, 48, 12, '#ffd83b', C.ink, 10);
    box(90, -70, 72, 104, 18, '#ffd83b', C.ink, 11); shout('GB', -6, 46, 108, {w: 22});
  }, .02 * sin(t * 40), s);
}
function glass(x, y, s, level, text, {w = 190, h = 330, over = 0, t = 0} = {}) {
  layer(x, y, () => {
    const p = new Path2D(`M${-w} ${-h} L${-w * .8} 0 H${w * .8} L${w} ${-h}Z`);
    paint(p, '#ffffff30');
    ctx.save(); ctx.clip(p);
    const top = -h * level; path(`M${-w - 20} ${top} Q${-w / 2} ${top - 20 * sin(t * 7)} 0 ${top} T${w + 20} ${top} V20 H${-w - 20}Z`, down(top, 0, '#5fd8ff', '#1291df')); 
    for (let i = 0; i < 7; i++) { const v = (t * .7 + i / 7) % 1; oval(-w * .6 + w * 1.2 * hash(i + 3), mix(0, top, v), 9, 9, '#ffffff8c'); }
    ctx.restore(); paint(p, null, C.ink, 14); line(`M${-w * .78} ${-h * .84} L${-w * .68} ${-h * .3}`, '#ffffffb0', 15);
    if (text) shout(text, 0, -h * .32, 92, {w: 20, width: w * 1.5});
  }, 0, s);
}
function settings(x, y, s, rot, t, use) {
  layer(x, y, () => {
    box(-268, -416, 560, 880, 74, '#02051260'); box(-280, -432, 560, 880, 74, '#10172e', C.ink, 14); box(-254, -406, 508, 828, 54, '#eef2fb'); box(-72, -388, 144, 34, 17, '#10172e');
    shout('Innstillinger', -222, -300, 50, {w: 0, fill: C.ink, align: 'left', width: 420});
    [['Wi-Fi', '#2f6dff'], ['Mobilnett', C.green], ['Batteri', '#ff8a1c']].forEach(([name, col], i) => { const on = i === 1 && use > 0; box(-226, -240 + i * 104, 452, 90, 22, on ? '#fff0ae' : '#fff', C.ink, on ? 9 : 4); box(-206, -224 + i * 104, 58, 58, 16, col); shout(name, -126, -193 + i * 104, 40, {w: 0, fill: C.ink, align: 'left', weight: 800}); shout('›', 196, -198 + i * 104, 54, {w: 0, fill: '#8b95aa'}); });
    box(-226, 96, 452, 290, 28, '#fff', C.ink, 8); shout('Brukt denne perioden', 0, 142, 34, {w: 0, fill: '#4b5670', weight: 800, width: 410});
    shout((14 * use).toFixed(0) + ' GB', 0, 226, 110, {w: 0, fill: C.ink}); box(-190, 312, 380, 40, 20, '#dfe6f5', C.ink, 6); if (use > .02) box(-187, 315, max(34, 374 * .14 * use), 34, 17, '#28b6f6');
  }, rot, s);
}
turbo({score: 'turbo-0', build({at, end, duration}) {
  const use = at('use'), big = at('big'), check = at('check'), save = at('save'), fin = at('end');
  const blast = at('hook', 1), avg = at('use', 2), third = at('big', 2), hundred = at('big', 5), menu = at('check', 3), cash = at('save', 4), from = at('save', 11), to = at('save', 13), bio = at('end', 6);
  return {
    captionY: t => t >= big && t < check ? 1560 : 1530,
    captionHide: [[0, use], [fin, duration]],
    hits: [{t: .02, power: 40, flash: .7}, {t: blast, power: 30, flash: .3}, {t: at('hook', 3), power: 26}, {t: use, power: 14, flash: .4}, {t: avg, power: 30}, {t: big, power: 14, flash: .3}, {t: third, power: 18}, {t: hundred, power: 44, flash: .5}, {t: check, power: 12, flash: .3}, {t: menu, power: 14},
      {t: save, power: 12, flash: .4}, {t: cash, power: 40, flash: .5}, {t: from, power: 14}, {t: to, power: 22}, {t: fin, power: 24, flash: .5}],
    sfx: [[0, 'boom', .8], [0, 'hose', 1], [.62, 'hose', .8], [1.24, 'hose', .7], [blast, 'punch', .7], [use, 'swing', .7], [avg, 'splash', 1], [big, 'swing', .6], [third, 'pop', 1], [hundred, 'splash', 1.3], [hundred, 'boom', .9],
      [check, 'swing', .8], [menu, 'pop', 1.2], [menu + .3, 'ding', .7], [save, 'swing', .7], [cash, 'coins', 1.1], [cash, 'punch', .9], [from, 'pop', 1], [to, 'punch', .7], [to + .05, 'ding', .7], [fin, 'boing', .8], [fin + .1, 'ding', .7], [bio, 'pop', 1]],
    camera(t) {
      if (t < use) return {zoom: 1.03 + .18 * exp(-6 * t) + .05 * exp(-5 * abs(t - blast)), rot: .022 * sin(t * 11)};
      if (t < check) return {zoom: 1 + .06 * exp(-6 * min(abs(t - avg), abs(t - hundred)))};
      return {zoom: 1 + .05 * exp(-6 * abs(t - cash))};
    },
    paint(t) {
      if (t < use) {
        // The hose has its own will, and the quokka hangs on.
        rays(t, '#ff8a00', '#ffa21f', {x: 420, y: 980, speed: .7});
        halftone('#a83c0070', {t});
        path('M-200 1500 H1280 V2140 H-200Z', '#7a2f00'); line('M-200 1500 H1280', C.ink, 12);
        path(`M-200 ${1560 - 40 * ease(t, 0, use)} Q200 ${1520 - 60 * ease(t, 0, use)} 540 ${1560 - 40 * ease(t, 0, use)} T1280 ${1560 - 40 * ease(t, 0, use)} V2140 H-200Z`, '#28b6f6', C.ink, 12);
        const sway = sin(t * 8.4), lift = 40 * abs(sin(t * 8.4 + .8)), hx = 372 + 44 * sway, hy = 1150 - lift, nx = hx + 250, ny = hy - 34 + 60 * sway, ang = -.42 + .42 * sway;
        line(`M168 1352 C360 1640 40 1290 ${hx - 60} ${hy + 180} S${nx - 190} ${ny + 70} ${nx} ${ny}`, C.ink, 74); line(`M168 1352 C360 1640 40 1290 ${hx - 60} ${hy + 180} S${nx - 190} ${ny + 70} ${nx} ${ny}`, C.yellow, 48);
        hydrant(112, 1330, .72, t);
        const [ex, ey] = jet(nx + 70 * cos(ang), ny + 70 * sin(ang), ang, 720, t);
        for (let i = 0; i < 26; i++) { const v = (t * 2.1 + i / 26) % 1, a = ang + (hash(i + 6) - .5) * 1.1, d = 300 + 900 * v; drop(nx + d * cos(a), ny + d * sin(a) + 620 * v * v, 13 + 15 * hash(i + 3), a + PI / 2, i % 3 ? '#39c6ff' : '#c9f3ff'); }
        hero({t, x: hx, y: hy, s: .96, turn: .3, rot: -.12 + .1 * sway, bulge: 1, look: .8, tilt: .08 * sin(t * 24), feet: [[-52, 312 + lift * .4, -.4 * sway], [70, 300 + lift * .5, .5 * sway]], left: [130, 40 + 60 * sway, .1], right: [226, -10 + 60 * sway, .2]});
        layer(nx, ny, () => { box(-40, -42, 122, 84, 18, '#c9d2e6', C.ink, 12); box(66, -52, 42, 104, 14, C.red, C.ink, 11); }, ang);
        paw(nx - 40, ny + 20, .2, 1.05);
        vignette(.35);
        return;
      }
      if (t < big) {
        const u = t - avg, k = u > 0 ? spring(u, 12, 7) : 0;
        rays(t, '#1457e6', '#2f73ff', {y: 960, speed: .3});
        halftone('#0a1a6b80', {t});
        path('M-200 1420 H1280 V2140 H-200Z', '#0a2a86'); line('M-200 1420 H1280', C.ink, 12);
        glass(700, 1420, 1.5, .1 + .55 * k, u > 0 ? '14 GB' : '', {t});
        if (u < .3) for (let i = 0; i < 9; i++) { const v = (t * 2.4 + i / 9) % 1; drop(700 + 60 * (hash(i) - .5), mix(560, 1180, v * v), 20); }
        spray(u, 700, 1120, 22, {seed: 61, speed: 900, up: 700, life: 1.1, draw: i => drop(0, 0, 14 + 8 * hash(i))});
        hero({t, x: 262, y: 1108, s: .98, turn: .3, look: .8, tilt: .05 * sin(t * 5), wink: pulse(t, avg + .6, .2), feet: stand(), left: [-160, 100, -.2], right: [220, -110 + 12 * sin(t * 9), .5]});
        vignette(.35);
        return;
      }
      if (t < check) {
        // Three people; one of them stands under a tank.
        const u = t - hundred, burst = u > 0;
        rays(t, burst ? '#c50f2f' : '#5a1fc4', burst ? '#e9213f' : '#7434e6', {y: 900, speed: .35});
        halftone(burst ? '#5d061c80' : '#26096e90', {t});
        path('M-200 1440 H1280 V2140 H-200Z', burst ? '#6d0a22' : '#2f0f80'); line('M-200 1440 H1280', C.ink, 12);
        [190, 540, 890].forEach((x, i) => {
          const one = i === 1, k = spring(t - big - i * .1 + .05, 15, 8), y = 1440 - 200 + 500 * (1 - k);
          hero({t: t + i, x, y, s: one ? .72 : .6, bulge: one && burst ? 1 : 0, look: 0, tilt: .05 * sin(t * 5 + i * 2) + (one && burst ? .05 * sin(t * 34) : 0), feet: one ? [[-52, 270, 0], [52, 270, 0]] : [[-52, 326, 0], [52, 326, 0]],
            left: one && t > third ? [-196, -260, -.4] : [-150, 110, -.2], right: one && t > third ? [196, -260, .4] : [150, 110, .2]});
          if (!one) glass(x + 104, y + 74, .26, .6, '', {t: t + i});
        });
        const drop0 = spring(t - third + .05, 15, 8);
        if (drop0 > 0) {
          layer(540, 1040 - 600 * (1 - drop0), () => { glass(0, 0, 1.5, burst ? 1.02 : .92, '', {t, w: 230, h: 260}); shout('100+ GB', 0, -190, 128, {w: 26, width: 560}); }, burst ? .02 * sin(t * 50) : 0);
          if (burst) for (const side of [-1, 1]) for (let i = 0; i < 12; i++) { const v = (t * 1.5 + i / 12) % 1; drop(540 + side * (330 + 190 * v + 30 * hash(i)), 690 + 820 * v * v, 16 + 12 * hash(i + 7)); }
          for (const side of [-1, 1]) if (t > third) paw(540 + side * 150, 1050 - 600 * (1 - drop0), side * .3, .9);
        }
        vignette(.4);
        return;
      }
      if (t < save) {
        rays(t, '#0a9a5f', '#14bd77', {y: 900, speed: .25});
        halftone('#04261d80', {t});
        const inn = spring(t - check + .06, 14, 8), tap = pulse(t, menu, .14), open = ease(t, menu + .05, menu + .55);
        settings(686 + 700 * (1 - inn), 950, 1, .02 * sin(t * 2.4), t, open);
        hero({t, x: 208, y: 1200 + 400 * (1 - inn), s: .94, turn: .3, look: .8, tilt: .05 * sin(t * 5), feet: stand(), left: [-160, 100, -.2], right: [mix(210, 336, tap), mix(-60, -276, max(tap, .55 * ease(t, check, menu))), .5, 1.08]});
        vignette(.35);
        return;
      }
      if (t < fin) {
        // The price tag is sawn down from unlimited to what is needed.
        const won = t > cash, less = t > to;
        rays(t, won ? '#0a9a5f' : '#1457e6', won ? '#14bd77' : '#2f73ff', {y: 960, speed: .3});
        halftone(won ? '#04261d80' : '#0a1a6b80', {t});
        path('M-200 1440 H1280 V2140 H-200Z', won ? '#066140' : '#0a2a86'); line('M-200 1440 H1280', C.ink, 12);
        const row = (y, b, name, price, on, cut) => { const k = spring(t - b, 17, 8); if (k <= 0) return; layer(706, y, () => {
          box(-310, -104, 640, 226, 36, '#02051255'); box(-322, -120, 640, 226, 36, on ? C.mint : C.paper, C.ink, 13);
          shout(name, -286, -62, 54, {w: 0, fill: on ? C.deep : '#4b5670', align: 'left', width: 560, weight: 800}); shout(price, -286, 34, 110, {w: 0, fill: C.ink, align: 'left', width: 400}); shout('/mnd.', 290, 48, 46, {w: 0, fill: '#4b5670', align: 'right', weight: 800});
          if (cut > 0) { const d = `M-292 46 L${mix(-292, 90, cut)} ${mix(46, 18, cut)}`; line(d, C.ink, 30); line(d, C.red, 17); }
        }, 0, k); };
        row(860, save, 'Ubegrenset', '549 kr', false, ease(t, to - .05, to + .12)); row(1130, less ? to - .05 : 1e9, '18 GB', '399 kr', true, 0);
        hero({t, x: 184, y: 1140 - (won ? 26 * abs(sin(t * 7)) : 0), s: .88, turn: .3, look: .8, tilt: .05 * sin(t * 6), wink: pulse(t, to + .45, .18), feet: stand(), left: won ? [-206, -210, -1] : [-160, 100, -.2], right: won ? [166, 60 + 10 * sin(t * 12), .1] : [200, -20, .6]});
        spray(t - cash, 540, 900, 34, {seed: 77, speed: 1500, up: 900, life: 1.7, draw: (i, q) => coin(q * 13 + i, 34)});
        vignette(.35);
        return;
      }
      const u = t - fin, inn = spring(u + .05, 14, 7), hop = 30 * abs(sin(t * 6.6));
      rays(t, '#0f8be0', '#2ba4f5', {y: 1000, speed: .45});
      halftone('#06306e80', {t});
      path('M-200 1470 H1280 V2140 H-200Z', '#0a3a8a'); line('M-200 1470 H1280', C.ink, 12);
      glass(842, 1470 + 400 * (1 - inn), .94, .72, '18 GB', {t});
      hero({t, x: 398, y: 1154 - hop + 500 * (1 - inn), s: 1.02, turn: .2, tilt: .06 * sin(t * 6.6), wink: pulse(u, 1.1, .2), feet: stand(), left: [-216, -216 + 24 * sin(t * 13), -1.1], right: [226, -180 - 24 * sin(t * 13), 1]});
      spray(u + .1, 540, 1100, 44, {seed: 910, speed: 1400, up: 1100, gravity: 1200, life: 3.2, draw: confetti});
      vignette(.35);
    },
    overlay(t) {
      pill('Annonse · Talkmore', 540, 214, 34, {bg: C.paper});
      const note = text => pill(text, 508, 1650, 30, {bg: C.ink, ink: C.paper, edge: C.paper});
      if (t < use) {
        slam(t, -.4, 'DU SPYLER BORT', 540, 340, 118);
        slam(t, t < at('hook', 3) ? -.35 : at('hook', 3), 'MOBILDATA!', 540, 470, 146, {fill: C.yellow, rot: -.03});
      } else if (t < big) {
        slam(t, use, 'SNITTET ER', 540, 340, 118);
        slam(t, avg, '14 GB', 540, 490, 200, {fill: C.yellow});
        if (t > avg + .15) shout('i måneden', 540, 622, 72);
        note('Privatkunder i 2025, tall fra Nkom');
      } else if (t < check) {
        slam(t, big, 'HVER TREDJE HAR', 540, 340, 108);
        slam(t, hundred, 'OVER 100 GB', 540, 462, 136, {fill: C.yellow});
        note('Kilde: Nkom, mai 2026');
      } else if (t < save) {
        slam(t, check, 'HVA BRUKER DU?', 540, 340, 114, {fill: C.yellow});
      } else if (t < fin) {
        if (t < cash) slam(t, save, 'HOS TALKMORE', 540, 380, 124);
        else { slam(t, cash, '1 800 KR', 540, 370, 196, {fill: C.yellow, rot: -.02}); slam(t, cash + .16, 'spart på et år', 540, 510, 84); }
        note('Priser 24. desember 2026');
      } else {
        slam(t, fin, 'SAMMENLIGN', 540, 340, 134, {fill: C.yellow, rot: -.02});
        slam(t, at('end', 1), 'før du betaler mer', 540, 458, 76);
        if (t > bio) pill('Lenke i bio', 540, 580, 70, {s: spring(t - bio, 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no', 508, 1590, 42, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
    },
  };
}});
