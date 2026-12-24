// 127 · Printer ink against champagne. 469 kr for 4 ml is 117 250 kr per litre (script.json).
function drop(x, y, r, {t = 0, face = false, col = '#141a3a', crown = false} = {}) {
  layer(x, y, () => {
    path(`M0 ${-r * 1.75} C${r * .5} ${-r * .8} ${r} ${-r * .3} ${r} ${r * .22} A${r} ${r} 0 0 1 ${-r} ${r * .22} C${-r} ${-r * .3} ${-r * .5} ${-r * .8} 0 ${-r * 1.75}Z`, radial(-r * .3, -r * .1, r * 1.5, '#5663c9', col, '#04061a'), C.ink, max(5, r * .08));
    line(`M${-r * .62} ${r * .3} Q${-r * .6} ${-r * .2} ${-r * .3} ${-r * .62}`, '#ffffffb0', r * .1);
    if (face) {
      box(-r * .74, -r * .1, r * .66, r * .36, r * .1, '#05060f', C.yellow, 7); box(r * .08, -r * .1, r * .66, r * .36, r * .1, '#05060f', C.yellow, 7); line(`M${-r * .1} ${r * .02} H${r * .1}`, C.yellow, 9);
      line(`M${-r * .3} ${r * .56} Q0 ${r * .78} ${r * .36} ${r * .5}`, '#fff', r * .08);
    }
    if (crown) layer(0, -r * 1.42, () => { path(`M${-r * .5} 0 L${-r * .6} ${-r * .56} L${-r * .24} ${-r * .26} L0 ${-r * .7} L${r * .24} ${-r * .26} L${r * .6} ${-r * .56} L${r * .5} 0Z`, C.yellow, C.ink, 11); for (const u of [-.3, 0, .3]) oval(u * r, -r * .1, r * .07, r * .07, C.red); }, .06 * sin(t * 6));
  });
}
function flute(x, y, s, rot, level, col, t) {
  layer(x, y, () => {
    const p = new Path2D('M-92 -420 C-100 -160 -70 -40 0 -20 C70 -40 100 -160 92 -420Z');
    line('M0 -24 V170', C.ink, 34); line('M0 -24 V170', '#dff2ff', 16); oval(0, 178, 110, 22, '#dff2ff', C.ink, 11);
    paint(p, '#ffffff50'); ctx.save(); ctx.clip(p); const top = mix(-20, -390, level); box(-120, top, 240, 500, 0, col); for (let i = 0; i < 9; i++) { const v = (t * .9 + i / 9) % 1; oval(-60 + 120 * hash(i), mix(-20, top, v), 6, 6, '#ffffffa0'); } ctx.restore();
    paint(p, null, C.ink, 13); line('M-62 -380 Q-68 -220 -44 -120', '#ffffffc0', 12);
  }, rot, s);
}
function bottle(x, y, s, rot, sad) {
  layer(x, y, () => {
    path('M-46 -400 H46 V-250 C46 -190 116 -170 116 -70 V210 Q116 240 86 240 H-86 Q-116 240 -116 210 V-70 C-116 -170 -46 -190 -46 -250Z', linear(-116, 0, 116, 0, '#2f9a5b', '#156b3b', '#0a4023'), C.ink, 14);
    path('M-54 -420 H54 V-270 Q0 -240 -54 -270Z', C.yellow, C.ink, 12); box(-102, -40, 204, 190, 14, C.paper, C.ink, 10);
    for (const u of [-42, 42]) { oval(u, 34, 20, 24, '#fff', C.ink, 7); oval(u, sad ? 42 : 34, 9, 10, C.ink); } line(sad ? 'M-34 110 Q0 78 34 110' : 'M-34 88 Q0 120 34 88', C.ink, 10); if (sad) oval(-52, 84, 9, 14, '#39c6ff', C.ink, 4);
  }, rot, s);
}
function printer(x, y, s, t, {open = .3, happy = false, greedy = false} = {}) {
  layer(x, y, () => {
    box(-230, -330, 460, 170, 18, '#fff', C.ink, 12); for (let i = 0; i < 3; i++) line(`M-180 ${-290 + i * 38} H${120 - i * 50}`, '#b9c4da', 12);
    box(-330, -200, 660, 390, 60, down(-200, 190, '#f3f6fd', '#aab6d3'), C.ink, 15);
    for (const u of [-130, 130]) { oval(u, -96, 62, 66, '#fff', C.ink, 11); oval(u + (greedy ? 0 : 12 * sin(t * 3)), greedy ? -82 : -92, 26, 28, C.ink); if (!happy) line(`M${u - 70} ${u < 0 ? -178 : -140} L${u + 70} ${u < 0 ? -140 : -178}`, C.ink, 22); }
    const h = 26 + 104 * open; box(-218, 20, 436, h, 34, '#2a0d1c', C.ink, 13);
    if (!happy) for (let i = 0; i < 6; i++) path(`M${-200 + i * 68} 26 h60 l-30 ${20 + 18 * open}Z`, '#fff', C.ink, 6); else { ctx.save(); const p = new Path2D(); p.roundRect(-218, 20, 436, h, 34); ctx.clip(p); oval(0, h + 34, 120, 50, C.red); ctx.restore(); }
    oval(276, -150, 18, 18, happy ? C.mint : C.red, C.ink, 7);
  }, 0, s);
}
function cartridge(x, y, s, rot, col, label) {
  layer(x, y, () => { box(-120, -150, 256, 310, 26, '#02051255'); path('M-130 -140 H60 V-190 H130 V150 Q130 170 110 170 H-110 Q-130 170 -130 150Z', col, C.ink, 14); box(-92, -70, 184, 150, 18, C.paper, C.ink, 9); drop(0, 6, 34, {}); flat(label, 0, 126, 42, C.paper, {width: 220}); }, rot, s);
}
turbo({score: 'turbo-0', build({at, duration}) {
  const than = at('hook', 3), liter = at('liter'), sum = at('liter', 3), swap = at('swap'), orig = at('swap', 4), alt = at('swap', 7), zero = at('zero'), nil = at('zero', 6), fin = at('end'), bio = at('end', 6);
  return {
    captionY: 1540,
    captionHide: [[0, liter], [fin, duration]],
    hits: [{t: .02, power: 42, flash: .7}, {t: than, power: 24}, {t: at('hook', 5), power: 38, flash: .4}, {t: liter, power: 14, flash: .5}, {t: sum, power: 50, flash: .6}, {t: swap, power: 14, flash: .4}, {t: orig, power: 26}, {t: alt, power: 38, flash: .4}, {t: zero, power: 14, flash: .4}, {t: nil, power: 46, flash: .6}, {t: fin, power: 24, flash: .5}],
    sfx: [[0, 'boom', .8], [.02, 'splash', .8], [than, 'swing', .7], [at('hook', 5), 'punch', 1], [at('hook', 5) + .05, 'bell', .5], [liter, 'slurp', 1], [liter + .5, 'slurp', .8], [sum, 'punch', 1.2], [sum, 'coins', 1], [swap, 'buzz', .7], [orig, 'punch', .8], [alt, 'pop', 1.2], [alt + .05, 'ding', .8], [zero, 'swing', .7], [nil, 'punch', 1.1], [nil + .05, 'bell', .6], [fin, 'boing', .9], [bio, 'pop', 1]],
    camera: t => t < liter ? {zoom: 1.02 + .24 * exp(-5 * t) + .05 * exp(-5 * abs(t - at('hook', 5))), rot: .014 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // A drop with a crown lands in the champagne glass.
          stage(t, 'violet', {y: 820, speed: .5});
          const loud = t > than, shy = ease(t, than, than + .3), bob = 16 * sin(t * 5);
          bottle(mix(890, 930, shy), 1210, mix(1, .72, shy), .06 + .03 * sin(t * (loud ? 20 : 4)), loud);
          hero({t, x: 330, y: 1130, s: .95, turn: .3, look: .6, tilt: .05 * sin(t * 6), bulge: 1, feet: stand(), left: [-190, 100 + 10 * sin(t * 9), -.2], right: [258, 70, .2]});
          flute(600, 1250, 1.04, .03 * sin(t * 5), .6, '#ffd66b', t);
          paw(574, 1180, .1, .95);
          glow(590, 700 + bob, 300, '#fff3a6b0'); drop(590, 730 + bob, 124, {t, face: true, crown: true});
          for (let i = 0; i < 6; i++) star(590 + 220 * cos(i * 1.05 + t), 700 + bob + 200 * sin(i * 1.05 + t), 30 + 24 * abs(sin(t * 5 + i)), '#fff');
          vignette();
        }],
        [liter, () => {
          const done = t > sum; stage(t, done ? 'red' : 'blue');
          const fill = ease(t, liter, sum), shake = done ? .03 * sin(t * 40) * exp(-2 * (t - sum)) : .012 * sin(t * 40);
          // A pump display that runs up to the price of a litre.
          card(660, 1010, 640, 620, () => {
            box(-270, -170, 540, 180, 22, '#0b1026', C.ink, 10); flat(kr(roll(t, liter, sum, 0, 117000)).replace(' kr', ''), 0, -76, 140, done ? C.yellow : C.mint, {width: 500});
            flat('KRONER PER LITER', 0, 52, 48, '#4b5670', {width: 520});
            box(-230, 110, 460, 150, 26, '#dfe8fa', C.ink, 10); ctx.save(); const p = new Path2D(); p.roundRect(-225, 115, 450, 140, 22); ctx.clip(p); box(-230, 115, 460 * fill, 150, 0, '#141a3a'); ctx.restore(); flat('BLEKK', 0, 188, 84, fill > .45 ? '#fff' : C.ink);
          }, {rot: shake, head: 'PUMPE 1', headFill: C.red, s: rise(t, liter)});
          line(`M350 1000 C200 1060 420 1240 ${300} ${1190}`, C.ink, 46); line(`M350 1000 C200 1060 420 1240 ${300} ${1190}`, '#33406f', 24);
          hero({t, x: 210, y: 1150, s: .88, turn: .3, look: .8, bulge: done ? 1 : 0, mad: done ? 0 : .4, tilt: .05 * sin(t * (done ? 26 : 8)), feet: stand(), left: done ? [-120, -250, -.4] : [-160, 90, -.2], right: [120, 40 + 8 * sin(t * 30), .4]});
          if (done) spray(t - sum, 660, 900, 26, {seed: 51, speed: 1300, up: 800, life: 1.4, draw: i => drop(0, 0, 20 + 14 * hash(i))});
          vignette();
        }],
        [swap, () => {
          const cheap = t > alt; stage(t, cheap ? 'green' : 'blue');
          printer(290, 1240, .86, t, {open: .5 + .5 * abs(sin(t * 7)), greedy: true, happy: cheap});
          hero({t, x: 280, y: 880, s: .62, tilt: .06 * sin(t * 6), turn: .3, look: .8, wink: pulse(t, alt + .5, .18), feet: stand(), left: [-150, 90, -.2], right: [210, -60 + 14 * sin(t * 10), .5]});
          row(t, orig, 750, 850, 'Original HP 305XL', '469 kr', {w: 580, cutAt: alt + .1});
          row(t, alt, 750, 1120, 'Erstatning', '210 kr', {w: 580, on: true});
          if (!cheap && t < orig + .9) cartridge(750, 1290 - 260 * rise(t, swap, 12, 8) + 100, .6, .05 * sin(t * 6), '#26305c', 'HP 305XL');
          stamp(t, alt + .55, '−259 KR', 750, 1330, 96, {col: C.green, bg: '#eafff5', rot: -.06});
          vignette();
        }],
        [zero, () => {
          const got = t > nil; stage(t, got ? 'green' : 'orange');
          const inn = rise(t, zero), k = thud(t, nil);
          printer(540, 1250 + 500 * (1 - inn) - (got ? 26 * abs(sin(t * 9)) : 0), 1, t, {happy: true, open: .7});
          hero({t, x: 236, y: 960 - (got ? 30 * abs(sin(t * 9)) : 0), s: .62, tilt: .06 * sin(t * 8), feet: stand(), wink: pulse(t, nil + .4, .18), ...cheer(t)});
          cartridge(690, 800 - 500 * (1 - inn), 1.1 * (1 + .12 * k), .08 * sin(t * 6), '#6a2bd9', 'PRØVE');
          stamp(t, nil, '0 KR', 720, 900, 170, {col: C.green, bg: '#eafff5', rot: -.14});
          if (got) party(t - nil, 690, 860);
          vignette();
        }],
        [fin, () => {
          // Riding the printer on a stream of paper.
          stage(t, 'sky', {floor: 1500, speed: .5});
          const inn = rise(t, fin, 13, 7), buck = .06 * sin(t * 9), hop = 26 * abs(sin(t * 9));
          for (let i = 0; i < 7; i++) { const v = (t * .8 + i / 7) % 1; layer(620 + 700 * v, 1330 - 520 * v + 700 * v * v, () => { box(-70, -90, 140, 180, 10, '#fff', C.ink, 8); for (let j = 0; j < 3; j++) line(`M-44 ${-50 + j * 40} H${40 - j * 16}`, '#b9c4da', 10); }, v * 7 + i, .9); }
          layer(500, 1330 - hop + 600 * (1 - inn), () => {
            hero({t, x: 0, y: -330, s: .82, tilt: .08 * sin(t * 9), wink: pulse(t, fin + .9, .2), feet: null, ...cheer(t)});
            printer(0, 0, .96, t, {happy: true, open: .8});
          }, buck);
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Inkclub');
      cut(t, [
        [-1, () => { slam(t, -.4, 'DYRERE ENN', 540, 326, 124); slam(t, t < at('hook', 5) ? -.35 : at('hook', 5), 'CHAMPAGNE!', 540, 458, 138, {fill: C.yellow, rot: -.03}); }],
        [liter, () => { if (t < sum) slam(t, liter, 'SKRIVERBLEKK', 540, 380, 124); else { slam(t, sum, '117 000 KR', 540, 366, 168, {fill: C.yellow, rot: -.02}); slam(t, sum + .15, 'for én liter blekk', 540, 500, 80); } note('HP 305XL svart: 469 kr for 4 ml'); }],
        [swap, () => { slam(t, swap, t < alt ? 'SAMME JOBB?' : 'UNDER HALVPARTEN', 540, 350, t < alt ? 126 : 104, {fill: t < alt ? C.paper : C.yellow}); note('Inkclub 24. desember 2026, uten frakt'); }],
        [zero, () => { slam(t, zero, 'PRØV BLEKK', 540, 336, 126); if (t > nil) slam(t, nil, 'FOR 0 KR + FRAKT', 540, 466, 104, {fill: C.yellow}); note('De fleste skrivere, én gang per kunde'); }],
        [fin, () => outro(t, fin, bio, 'SJEKK SKRIVEREN', 'før neste patron', {size: 108})],
      ]);
    },
  };
}});
