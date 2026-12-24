// 145 · "Fart" is Norwegian for speed. Lesson length, ages, trial and price are Novakid's own (script.json).
function kart(x, y, s, rot, t, {wheels = 1} = {}) {
  layer(x, y, () => {
    path('M-330 40 L-300 -70 H-120 L-70 10 H150 L330 -30 Q392 -20 384 60 L360 90 H-320Z', linear(0, -70, 0, 90, '#ff5a6c', '#e9213f', '#a80f2c'), C.ink, 16); box(-300, -150, 84, 100, 20, '#2b2f3d', C.ink, 13);
    path('M150 10 L330 -26 Q380 -18 374 30 L150 44Z', C.yellow, C.ink, 10); layer(-10, 40, () => { oval(0, 0, 50, 50, '#fff', C.ink, 11); flat('7', 0, 4, 72, C.ink); });
    line('M120 0 L70 -96', C.ink, 22); line('M40 -110 L104 -78', C.ink, 26);
    for (const u of [-226, 252]) { oval(u, 100, 92, 92, '#1a1d28', C.ink, 13); layer(u, 100, () => { oval(0, 0, 46, 46, '#dfe6f2', C.ink, 10); for (let i = 0; i < 5; i++) line(`M0 0 L${40 * cos(i * tau / 5)} ${40 * sin(i * tau / 5)}`, C.ink, 9); }, t * 24 * wheels); }
    box(-392, 24, 90, 34, 12, '#8c9bbd', C.ink, 11);
  }, rot, s);
}
function puffs(t, x, y, n = 7, dir = -1, col = '#fffdf4') { for (let i = 0; i < n; i++) { const v = (t * 1.6 + i / n) % 1; layer(x + dir * 560 * v, y - 150 * v + 22 * sin(i * 3 + t * 5), () => { for (const [u, w, r] of [[0, 0, 52], [44, 14, 40], [-44, 12, 42], [8, -34, 40]]) oval(u, w, r, r, col, C.ink, 9); for (const [u, w, r] of [[0, 0, 46], [44, 14, 34], [-44, 12, 36], [8, -34, 34]]) oval(u, w, r, r, col); }, i + v, .5 + 1.1 * v, undefined, clamp(3 - 3 * v)); } }
// A royal guard in a bearskin hat.
function vakt(x, y, s, t, {shock = 0, tilt = 0, faint = 0} = {}) {
  layer(x, y, () => {
    box(-86, 300, 70, 150, 12, C.ink); box(16, 300, 70, 150, 12, C.ink); path('M-140 330 V120 Q-140 30 -60 26 H60 Q140 30 140 120 V330Z', '#e9213f', C.ink, 15); for (let i = 0; i < 4; i++) oval(0, 90 + i * 60, 14, 14, C.yellow, C.ink, 6); box(-142, 214, 284, 40, 0, '#fff', C.ink, 10);
    for (const m of [-1, 1]) { const up = shock ? -1 : 1, d = `M${m * 124} 80 Q${m * 214} ${100 + 40 * up} ${m * (shock ? 190 : 156)} ${100 + 130 * up}`; line(d, C.ink, 62); line(d, '#e9213f', 38); oval(m * (shock ? 190 : 156), 96 + 136 * up, 34, 34, '#fff', C.ink, 10); }
    layer(0, 10, () => { oval(0, -76, 112, 116, '#f2b98a', C.ink, 13); eyes(0, -86, 46, shock ? 40 : 27, -.5, {shut: faint}); shock ? oval(0, 2, 26, 34, C.wine, C.ink, 10) : line('M-34 -2 H34', C.ink, 12); path('M-138 -106 C-170 -390 170 -390 138 -106 Q0 -156 -138 -106Z', '#151823', C.ink, 13); for (let i = 0; i < 7; i++) line(`M${-90 + i * 30} -290 q${10 * sin(i)} 40 0 74`, '#343a50', 9); path('M-108 -110 Q-112 40 0 52 Q112 40 108 -110', null, C.yellow, 12); }, tilt);
  }, 0, s);
}
function bigben(x, y, s) { layer(x, y, () => { box(-90, -560, 180, 900, 6, '#d9a85a', C.ink, 14); for (let i = 0; i < 6; i++) line(`M-50 ${-300 + i * 100} v70 M0 ${-300 + i * 100} v70 M50 ${-300 + i * 100} v70`, '#8a5a1c', 13); box(-112, -590, 224, 200, 8, '#e8bd74', C.ink, 14); oval(0, -490, 74, 74, '#fffdf4', C.ink, 12); line('M0 -490 V-540 M0 -490 L34 -470', C.ink, 11); path('M-112 -590 L0 -790 L112 -590Z', '#5b6788', C.ink, 14); }, 0, s); }
function skilt(x, y, s, rot, rows, bg = C.yellow) { layer(x, y, () => { line('M0 90 V460', C.ink, 38); line('M0 90 V460', '#9fb0cc', 18); box(-230, -120, 460, 230, 34, bg, C.ink, 16); rows.forEach((w, i) => flat(w, 0, (i - (rows.length - 1) / 2) * 92, 88, C.ink, {width: 410})); }, rot, s); }
function speech(x, y, w, h, text, tail = -1, fill = C.paper, size = 72) { layer(x, y, () => { const rows = text.split('|'); path(`M${tail * w * .2} ${h / 2 - 12} L${tail * w * .42} ${h / 2 + 84} L${tail * w * .02} ${h / 2 - 12}Z`, fill, C.ink, 14); box(-w / 2, -h / 2, w, h, 54, fill, C.ink, 14); path(`M${tail * w * .19} ${h / 2 - 16} L${tail * w * .37} ${h / 2 + 50} L${tail * w * .03} ${h / 2 - 16}Z`, fill); rows.forEach((r, i) => flat(r, 0, (i - (rows.length - 1) / 2) * size * 1.08, size, C.ink, {width: w - 60})); }); }
function teacher(t, talk) { box(-300, -190, 600, 380, 0, '#8fdcff'); box(-300, 90, 600, 120, 0, '#ffd98a'); layer(0, 70, () => { path('M-130 160 C-130 60 -70 40 0 40 C70 40 130 60 130 160Z', '#7434e6', C.ink, 12); path('M-108 -40 C-140 -190 140 -190 108 -40 L120 40 H-120Z', '#7a3a14', C.ink, 11); oval(0, -40, 84, 90, '#f2b98a', C.ink, 11); path('M-86 -56 C-70 -130 70 -130 86 -56 C40 -92 -30 -96 -86 -56Z', '#7a3a14', C.ink, 9); eyes(0, -40, 34, 18, .3 * sin(t * 3)); const m = talk * abs(sin(t * 14)); path(`M-28 4 Q0 ${14 + 34 * m} 28 4Z`, C.wine, C.ink, 7); }); }
turbo({score: 'turbo-2', build({at, duration}) {
  const boo = 1.6, oops = at('oops'), kids = at('oops', 2), what = at('what'), net = at('what', 4), ages = at('what', 8), how = at('how'), one = at('how', 3), child = at('how', 5), mins = at('how', 7), free = at('free'), gratis = at('free', 5), fin = at('end'), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, oops], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .8}, {t: boo, power: 56, flash: .5}, {t: oops, power: 20, flash: .4}, {t: kids, power: 28}, {t: what, power: 14, flash: .4}, {t: net, power: 22}, {t: ages, power: 38, flash: .4}, {t: how, power: 14, flash: .4}, ...[one, child, mins].map(v => ({t: v, power: 26})), {t: free, power: 14, flash: .4}, {t: gratis, power: 62, flash: .7}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'saw', 1], [.02, 'whoosh', 1], [boo, 'horn', 1.4], [boo + .05, 'boom', .8], [oops, 'scratch', 1.1], [kids, 'boing', .9], [what, 'swing', .7], [net, 'pop', 1], [ages, 'punch', 1], [ages + .04, 'ding', .7], [how, 'swing', .7], ...[one, child, mins].map(v => [v, 'pop', 1.2]), [mins + .05, 'bell', .7], [free, 'riser', .7], [gratis, 'punch', 1.3], [gratis + .04, 'kaching', .9], [fin, 'swing', .9], [bio, 'pop', 1]],
    camera: t => t < oops ? {zoom: 1.02 + .16 * exp(-6 * t), rot: .016 * sin(t * 11)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Full speed past the palace.
          box(-200, -200, 1480, 2320, 0, down(0, 1400, '#2ba4f5', '#bfeaff')); const far = -(t * 90) % 300;
          bigben(880 + far * .5, 1140, .92); for (let i = 0; i < 6; i++) box(-240 + i * 270 + far, 1120 - 90 * hash(i), 250, 420, 0, i % 2 ? '#8fb8f0' : '#a9cbf7', C.ink, 9);
          ground(1390, '#3d4760'); for (let i = 0; i < 6; i++) { const x = ((i * 330 - t * 2300) % 1980 + 1980) % 1980 - 420; box(x, 1520, 190, 26, 8, C.yellow); }
          const won = t > boo;
          vakt(890, 1040, .92, t, {shock: won, tilt: won ? .1 * sin(t * 24) : 0});
          puffs(t, 120, 1330, 8, -1, won ? '#d8f7a8' : '#fffdf4'); if (won) puffs(t + .3, 170, 1280, 5, -1, '#b9ec7a');
          const y = 1300 + 8 * sin(t * 44), tilt = -.06 + .04 * sin(t * 17);
          hero({t, x: 330, y: y - 150, s: .86, rot: -.05, tilt, turn: .4, bulge: won ? 0 : .7, look: .7, wink: pulse(t, boo + .3, .16), feet: null, left: [-230, -170 + 30 * sin(t * 21), -1.1], right: [170, 74, .3]});
          kart(380, y, .98, -.03 + .012 * sin(t * 40), t);
          speedLines(t, .42, {x: 500, y: 1080, hole: 600});
          vignette(.35);
        }],
        [oops, () => {
          // The joke, explained for everyone else.
          const k = t > kids; stage(t, 'violet');
          card(300, 850, 480, 330, () => { flat('PÅ NORSK', 0, -104, 50, '#4b5670', {weight: 800}); flat('fart', 0, -20, 116, C.ink); flat('= speed', 0, 96, 84, C.deep, {width: 430}); }, {s: rise(t, oops), rot: -.04, fill: C.mint});
          card(782, 850, 480, 330, () => { flat('IN ENGLISH', 0, -104, 50, '#4b5670', {weight: 800}); flat('fart', 0, -20, 116, C.ink); flat('= promp', 0, 96, 84, C.red, {width: 430}); }, {s: rise(t, oops + .16), rot: .04, fill: '#ffe7ea'});
          const cover = !k;
          hero({t, x: 540, y: 1270, s: .84, tilt: .05 * sin(t * 26) * (k ? .3 : 1), bulge: 1, look: k ? .7 * sin(t * 5) : 0, feet: [[-52, 260, 0], [52, 260, 0]], left: cover ? [-66, -34, 1] : [-216, 20, -.4], right: cover ? [96, -40, -1] : [216, 20, .4]});
          puffs(t, 660, 1500, 4, 1, '#d8f7a8');
          vignette(.5);
        }],
        [what, () => {
          const on = t > ages; stage(t, on ? 'green' : 'blue');
          const inn = 600 * (1 - rise(t, what));
          laptop(640, 1090 + inn, 1.14, 0, () => { teacher(t, 1); });
          if (t > net) speech(800, 770, 360, 170, 'Hello!', -1, C.yellow, 100);
          if (on) badge(236, 830, 176 * rise(t, ages), -.08 + .04 * sin(t * 6), C.red, () => { flat('4–12', 0, -22, 112, '#fff', {width: 280}); flat('ÅR', 0, 68, 70, C.yellow); });
          hero({t, x: 160, y: 1330 + inn, s: .62, turn: .4, look: .8, tilt: .06 * sin(t * 8), feet: null, left: [-190, on ? -190 : 60, -.8], right: [216, -30, .4]});
          vignette(.45);
        }],
        [how, () => {
          stage(t, 'orange');
          const items = [[one, 220, '1', 'LÆRER', C.violet], [child, 540, '1', 'BARN', C.blue], [mins, 860, '25', 'MINUTTER', C.red]];
          for (const [on, x, n, w, col] of items) if (t > on - .04) layer(x, 930, () => { box(-138, -190, 300, 400, 40, '#02051255'); box(-150, -206, 300, 400, 40, C.paper, C.ink, 15); if (n === '25') { oval(0, -50, 110, 110, '#fff', C.ink, 13); path(`M0 -50 L0 -146 A96 96 0 ${1} 1 ${96 * sin(-tau * .17 + tau)} ${-50 - 96 * cos(tau * .83)}Z`, C.yellow, C.ink, 7); flat('25', 0, -44, 104, C.red); } else flat(n, 0, -44, 230, col); flat(w, 0, 134, 54, C.ink, {width: 260}); }, .03 * sin(t * 5 + x), rise(t, on, 16, 7));
          hero({t, x: 540, y: 1360, s: .74, tilt: .06 * sin(t * 7), bulge: t > mins && t < mins + .4 ? 1 : 0, wink: pulse(t, mins + .5, .16), feet: [[-52, 200, 0], [52, 200, 0]], ...(t > mins ? cheer(t, 170) : {left: [-190, 20, -.3], right: [190, 20, .3]})});
          vignette(.45);
        }],
        [free, () => {
          const won = t > gratis; stage(t, won ? 'green' : 'night');
          const inn = 500 * (1 - rise(t, free));
          laptop(700, 1140 + inn, .96, 0, () => { if (won) { box(-300, -190, 600, 380, 0, C.yellow); flat('GRATIS', 0, 4, 170, C.red, {width: 540}); } else teacher(t, .4); });
          hero({t, x: 230, y: 1170 + inn, s: .88, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < gratis + .4 ? 1 : 0, wink: pulse(t, gratis + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [220, -40, .4]});
          if (won) party(t - gratis, 660, 1000);
          vignette();
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1450, speed: .5});
          const inn = -700 * (1 - rise(t, fin, 11, 7)), hop = 12 * abs(sin(t * 12));
          vakt(890, 1050, .84, t, {tilt: .06 * sin(t * 6.4)}); puffs(t, 100, 1360, 6);
          hero({t, x: 370 + inn, y: 1160 - hop, s: .88, tilt: .07 * sin(t * 6.4), turn: .3, wink: pulse(t, fin + .8, .2), feet: null, left: [-226, -190 + 24 * sin(t * 13), -1], right: [170, 70, .3]});
          kart(410 + inn, 1318 - hop, .94, 0, t, {wheels: .3});
          if (t > bio - .3) speech(760, 760, 420, 170, 'I love SPEED!', -1, C.yellow, 62);
          vignette(.45);
        }],
      ]);
    },
    overlay(t) {
      ad('Novakid');
      cut(t, [
        [-1, () => { slam(t, -.4, '«I AM FULL', 540, 330, 150); slam(t, t < boo ? -.35 : boo, 'OF FART!»', 540, 476, 176, {fill: C.yellow, rot: -.02}); }],
        [oops, () => { slam(t, oops, t > kids ? 'HVA MED UNGENE?' : 'OI ...', 540, 400, t > kids ? 118 : 180, {fill: C.yellow}); }],
        [what, () => { slam(t, what, 'ENGELSK PÅ NETT', 540, 380, 116, {fill: C.yellow}); note('PC eller nettbrett anbefales'); }],
        [how, () => { slam(t, how, 'HVER TIME', 540, 390, 150); }],
        [free, () => { slam(t, t < gratis ? free : gratis, t < gratis ? 'FØRSTE TIME?' : 'GRATIS PRØVETIME', 540, 390, t < gratis ? 138 : 112, {fill: t < gratis ? C.paper : C.yellow}); note('Etterpå fra 8 euro per 25 minutter, i større pakker'); }],
        [fin, () => outro(t, fin, bio, 'TEST EN TIME', 'gratis prøvetime', {size: 138, small: 84})],
      ]);
    },
  };
}});
