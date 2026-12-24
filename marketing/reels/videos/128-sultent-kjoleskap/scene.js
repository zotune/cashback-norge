// 128 · The five o'clock fridge. Discount, pan and pause rules are HelloFresh's own (script.json).
const VEG = {
  carrot(s = 1) { layer(0, 0, () => { for (const a of [-.4, 0, .4]) layer(0, -70, () => path('M0 0 C-26 -40 -16 -80 0 -96 C16 -80 26 -40 0 0Z', '#19c47a', C.ink, 8), a); path('M-46 -66 Q0 -92 46 -66 Q34 50 0 118 Q-34 50 -46 -66Z', linear(-46, 0, 46, 0, '#ffae3b', '#ff7a12'), C.ink, 10); line('M-30 -30 H0 M4 6 H28 M-16 44 H6', '#b04a00', 7); }, 0, s); },
  tomato(s = 1) { layer(0, 0, () => { oval(0, 0, 78, 70, radial(-24, -26, 110, '#ff8a7a', '#ff3048', '#a80f2c'), C.ink, 10); path('M0 -58 L-40 -74 L-16 -50 L-24 -26 L0 -44 L26 -26 L16 -50 L42 -74Z', '#19c47a', C.ink, 7); }, 0, s); },
  broccoli(s = 1) { layer(0, 0, () => { path('M-26 10 H26 L38 92 Q0 108 -38 92Z', '#a5e07a', C.ink, 10); for (const [x, y, r] of [[-54, -10, 42], [54, -10, 42], [0, -44, 54], [0, 4, 40]]) oval(x, y, r, r * .92, '#17a35e', C.ink, 10); for (const [x, y] of [[-50, -16], [6, -52], [48, -18]]) oval(x, y, 14, 12, '#5fdc95'); }, 0, s); },
  lemon(s = 1) { layer(0, 0, () => { path('M-86 0 Q-60 -62 0 -62 Q60 -62 86 0 Q60 62 0 62 Q-60 62 -86 0Z', '#ffe14d', C.ink, 10); line('M-44 -26 Q-20 -44 8 -44', '#fff8c0', 10); }, .3, s); },
};
const greens = ['carrot', 'tomato', 'broccoli', 'lemon'];
// Bottom centre at (x, y). The lower door is the mouth.
function fridge(x, y, s, t, {open = 0, full = false, rot = 0, squash = 0} = {}) {
  layer(x, y, () => {
    box(-236, -880, 496, 880, 60, '#02051255'); box(-250, -900, 500, 900, 60, linear(-250, 0, 250, 0, '#ffffff', '#dfe8f7', '#9fb0d2'), C.ink, 16);
    line('M-250 -600 H250', C.ink, 13); box(180, -810, 26, 150, 13, '#8c9bbd', C.ink, 9);
    for (const u of [-104, 78]) { oval(u, -740, 72, 78, '#fff', C.ink, 12); oval(u - 14, -730 + 8 * sin(t * 3), 28, 32, C.ink); oval(u - 24, -744, 10, 10, '#fff'); if (!full) line(`M${u - 80} ${u < 0 ? -836 : -800} L${u + 80} ${u < 0 ? -800 : -836}`, C.ink, 24); }
    const gap = 60 + 420 * open;
    ctx.save(); const p = new Path2D(); p.roundRect(-206, -550, 412, gap, 46); paint(p, full ? '#fff3c4' : '#3a0b22', C.ink, 13); ctx.clip(p);
    if (full) greens.concat(greens).forEach((g, i) => layer(-140 + (i % 4) * 94, -430 + Math.floor(i / 4) * 170, () => VEG[g](.72), .2 * sin(i * 4 + t * 3)));
    else { glow(0, -500, 200, '#fff3a688'); for (const u of [-190, 100]) line(`M${u} -330 h90`, '#ffffff40', 9); box(-26, -250 - 60, 60, 120, 16, C.red, C.ink, 9); box(-8, -340 - 14, 24, 40, 6, C.paper, C.ink, 7); flat('KETCHUP', 4, -250, 15, C.paper, {width: 56}); }
    ctx.restore();
    if (!full) for (let i = 0; i < 6; i++) { path(`M${-198 + i * 66} -546 h64 l-32 62Z`, '#fff', C.ink, 7); if (open > .15) path(`M${-198 + i * 66} ${-554 + gap} h64 l-32 -54Z`, '#fff', C.ink, 7); }
    else line('M-150 -40 Q0 40 150 -40', C.ink, 0.01);
  }, rot, s * (1 + squash * .5), s * (1 - squash));
}
function crate(x, y, s, rot, n, on = true) {
  layer(x, y, () => { box(-122, -112, 264, 240, 22, '#02051255'); box(-132, -126, 264, 240, 22, down(-126, 114, '#8fd943', '#4c9e1a'), C.ink, 13); line('M-132 -52 H132', C.ink, 9); box(-34, -126, 68, 74, 0, '#c9f08e', C.ink, 7); flat('KASSE ' + n, 0, 32, 58, C.paper, {width: 230}); if (n === 3 && on) pill('+ PANNE', 0, -150, 44, {rot: -.08}); }, rot, s);
}
function pan(x, y, s, rot) {
  layer(x, y, () => { box(120, -24, 330, 48, 24, '#33406f', C.ink, 13); box(396, -10, 30, 20, 10, C.ink); oval(0, 0, 166, 166, linear(-160, -160, 160, 160, '#ffffff', '#c3cee4', '#76839f'), C.ink, 15); oval(0, 0, 128, 128, radial(-30, -40, 200, '#eef3fc', '#9aa8c6'), '#6b7896', 8); path('M-96 -30 Q-70 -92 -8 -98', null, '#ffffffd0', 17); }, rot, s);
}
turbo({score: 'turbo-1', build({at, duration}) {
  const what = at('hook', 3), dinner = at('hook', 7), boxAt = at('box'), door = at('box', 6), deal = at('deal'), sum = at('deal', 4), five = at('deal', 8), pans = at('pan'), third = at('pan', 4), sub = at('catch'), pause = at('catch', 6), fin = at('end'), bio = at('end', 3);
  return {
    captionY: 1540,
    captionHide: [[0, boxAt], [fin, duration]],
    hits: [{t: .02, power: 46, flash: .7}, {t: what, power: 34, flash: .3}, {t: dinner, power: 50, flash: .4}, {t: boxAt + .06, power: 54, flash: .6}, {t: deal, power: 14, flash: .4}, {t: sum, power: 40, flash: .5}, ...[0, 1, 2, 3, 4].map(i => ({t: five + i * .13, power: 15})), {t: pans + .18, power: 46, flash: .5}, {t: third, power: 26}, {t: sub, power: 14, flash: .4}, {t: pause, power: 44, flash: .4}, {t: fin, power: 24, flash: .5}],
    sfx: [[0, 'thunder', .8], [.02, 'buzz', .8], [what, 'boom', .8], [dinner, 'buzz', 1], [dinner, 'thunder', .8], [boxAt + .04, 'boom', 1.2], [boxAt + .08, 'boing', .8], [door, 'pop', 1], [deal, 'swing', .7], [sum, 'punch', 1.1], [sum + .05, 'bell', .5], ...[0, 1, 2, 3, 4].map(i => [five + i * .13, 'pop', 1]), [pans + .02, 'swing', 1], [pans + .18, 'bell', 1], [pans + .2, 'splash', 1], [third, 'pop', 1], [sub, 'buzz', .7], [pause, 'punch', 1.2], [pause + .04, 'scratch', .8], [fin, 'boing', .8], [bio, 'pop', 1]],
    camera: t => t < boxAt ? {zoom: 1.02 + .22 * exp(-5 * t) + .1 * ease(t, dinner - .1, dinner + .1), rot: .016 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The door is a mouth, and it shouts.
          stage(t, 'red', {x: 690, y: 900, speed: .6});
          const roar = max(.55 * exp(-3 * t), pulse(t, what + .25, .3), ease(t, dinner - .1, dinner)), blow = .5 + .5 * roar;
          layer(214, 720, () => { oval(8, 12, 128, 128, '#02051255'); oval(0, 0, 128, 128, C.paper, C.ink, 15); for (let i = 0; i < 12; i++) layer(0, 0, () => line('M0 -104 V-90', C.ink, 9), i * tau / 12); layer(0, 0, () => line('M0 8 V-64', C.ink, 17), tau * 5 / 12); layer(0, 0, () => line('M0 10 V-94', C.red, 10), .1 * sin(t * 40)); oval(0, 0, 13, 13, C.ink); }, .12 * sin(t * 30));
          speedLines(t, .55 * roar, {x: 720, y: 1020, hole: 380});
          fridge(730, 1440, .94, t, {open: roar, rot: .03 * sin(t * 26) * roar, squash: .05 * sin(t * 22) * roar});
          hero({t, x: 226 - 26 * blow, y: 1140 + 8 * sin(t * 30), s: .84, rot: -.16 * blow, turn: .4, look: .8, bulge: 1, tilt: -.06 + .05 * sin(t * 28), feet: [[-90, 312, .1], [40, 316, .3]], left: [-190, 60 + 40 * sin(t * 20), -.6], right: [232, -150 + 20 * sin(t * 24), .6]});
          for (let i = 0; i < 9; i++) { const v = (t * 1.7 + i / 9) % 1; if (roar > .3) line(`M${520 - 560 * v} ${1020 + (i - 4) * 74 * (1 + v)} h${-60 - 70 * v}`, '#ffffffb0', 10); }
          vignette(.45);
        }],
        [boxAt, () => {
          stage(t, 'green');
          const land = clamp((t - boxAt + .1) / .16), squash = .22 * thud(t, boxAt + .06, 30), full = t > door - .5;
          fridge(810, 1440, .8, t, {full, open: full ? spring(t - door + .52, 14, 8) : .1, squash});
          parcel(330, 1450 - 1300 * (1 - land), 1.02, 0, {col: '#8fd943', dark: '#4c9e1a', text: 'MATKASSE'});
          hero({t, x: 330, y: 960 - 1300 * (1 - land) - 24 * abs(sin(t * 7)), s: .7, squash: .5 * squash, tilt: .06 * sin(t * 7), wink: pulse(t, door, .18), feet: stand(), ...cheer(t)});
          if (full) spray(t - door + .5, 330, 1100, 22, {seed: 31, speed: 1200, up: 1000, gravity: 1900, life: 2, draw: i => VEG[greens[i % 4]](.62)});
          vignette();
        }],
        [deal, () => {
          const won = t > sum; stage(t, won ? 'violet' : 'blue');
          for (let i = 0; i < 5; i++) { const u = t - five - i * .13, x = [200, 540, 880, 370, 710][i], y = i < 3 ? 1310 : 1080, k = clamp((u + .1) / .13); if (k > 0) crate(x, mix(200, y, k), 1.12 * (1 + .1 * thud(t, five + i * .13)), .03 * sin(t * 5 + i), i + 1, false); }
          const top = t > five + .5 ? 800 : 1130;
          hero({t, x: 540, y: mix(1130, 790, spring(t - five - .45, 14, 8)), s: mix(.95, .62, clamp((t - five - .4) * 4)), tilt: .06 * sin(t * 7), bulge: won && t < sum + .5 ? 1 : 0, wink: pulse(t, five + .9, .2), feet: stand(), ...cheer(t)});
          if (won) coins(t - sum, 540, 900, 40);
          vignette();
        }],
        [pans, () => {
          // A frying pan is also a racket.
          stage(t, 'orange', {speed: .5});
          const hit = pans + .18, swing = t < hit ? ease(t, pans - .1, hit) : 1, after = thud(t, hit, 26), a = mix(-1.9, .1, swing) + .1 * after;
          hero({t, x: 330, y: 1130, s: .94, rot: .08 * swing, turn: .3, look: .8, tilt: .05 * sin(t * 7), wink: pulse(t, hit + .5, .18), feet: stand(), left: [-180, 60, -.3], right: [mix(80, 214, swing), mix(-250, -70, swing), a]});
          layer(330 + .94 * mix(80, 214, swing), 1130 + .94 * mix(-250, -70, swing), () => layer(430, 0, () => pan(0, 0, 1.1, PI), 0), a - .4);
          paw(330 + .94 * mix(80, 214, swing), 1130 + .94 * mix(-250, -70, swing), a, 1);
          if (t < hit) layer(mix(1200, 760, clamp((t - pans + .1) / .28)), 830, () => VEG.tomato(1.1), t * 14);
          else { bang(t - hit, 780, 860, 250, C.yellow, .4); const u = t - hit, k = 1 + 9 * u; if (u < .32) layer(mix(780, 640, u * 3), mix(840, 760, u * 3), () => VEG.tomato(k), u * 12); else { const v = t - hit - .32; layer(690, 800 + 60 * v, () => { for (let i = 0; i < 9; i++) oval(120 * cos(i * .7) * (1 + .4 * hash(i)), 104 * sin(i * .7), 74, 66 + 26 * hash(i), '#ff3048'); oval(0, 0, 150, 120, '#ff5a6c'); for (let i = 0; i < 5; i++) line(`M${-110 + i * 54} 60 V${120 + 150 * v * hash(i + 3) + 40}`, '#ff3048', 26); }, 0, 1, 1, clamp(1 - (v - .5) * 3)); } }
          vignette();
        }],
        [sub, () => {
          // One jump on the pause button stops the line.
          const stop = t > pause; stage(t, stop ? 'green' : 'red', {speed: stop ? .08 : .5});
          const run0 = min(t, pause) - sub, slide = run0 * 420;
          box(-60, 870, 1200, 60, 30, '#33406f', C.ink, 13); for (let i = 0; i < 12; i++) layer(40 + i * 96, 900, () => { oval(0, 0, 22, 22, '#8c9bbd', C.ink, 8); line('M-14 0 H14', C.ink, 6); }, run0 * 12);
          for (let i = -4; i < 4; i++) { const x = i * 330 + slide % 330 + 100; crate(x, 752 + (stop ? 0 : 7 * sin(t * 30 + i)), .92, stop ? .06 * thud(t, pause) : 0, ((i + 9 - Math.floor(slide / 330)) % 5 + 5) % 5 + 1, false); }
          const jump = clamp((t - pause + .3) / .3), press = stop ? 1 : 0, by = 1330 + 34 * press;
          path('M230 1440 Q230 1350 300 1350 H780 Q850 1350 850 1440Z', '#33406f', C.ink, 14);
          layer(540, by, () => { box(-230, -60, 460, 120, 50, stop ? '#12b873' : '#a80f2c', C.ink, 14); box(-230, -90, 460, 110, 50, stop ? C.mint : C.red, C.ink, 14); for (const u of [-44, 44]) box(u - 22, -76, 44, 82, 10, '#fff', C.ink, 9); });
          const y = stop ? by - 90 - 250 : mix(1070, 1000, jump) - 220 * sin(PI * jump);
          hero({t, x: 540, y, s: .8, squash: .2 * thud(t, pause), bulge: stop ? 0 : 1, tilt: .05 * sin(t * 8), wink: pulse(t, pause + .5, .18), feet: stand(), ...(stop ? cheer(t, 40, 236) : {left: [-190, -120 + 30 * sin(t * 16), -.8], right: [190, -120 - 30 * sin(t * 16), .8]})});
          if (stop) bang(t - pause, 540, 1300, 330, C.yellow, .3);
          vignette();
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1480, speed: .45});
          const inn = rise(t, fin, 14, 7), hop = 24 * abs(sin(t * 6.6));
          fridge(770, 1480 + 500 * (1 - inn) - hop * .5, .84, t, {full: true, open: .9, rot: .03 * sin(t * 6.6)});
          hero({t, x: 330, y: 1190 - hop + 500 * (1 - inn), s: .92, tilt: .06 * sin(t * 6.6), turn: .2, wink: pulse(t, fin + .7, .2), feet: stand(), left: [-216, -196 + 26 * sin(t * 13), -1], right: [250, -60, .4]});
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('HelloFresh');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HVA BLIR DET', 540, 326, 124); slam(t, t < dinner ? -.35 : dinner, 'TIL MIDDAG?!', 540, 458, 132, {fill: C.yellow, rot: -.03}); }],
        [boxAt, () => { slam(t, boxAt, 'MAT PÅ DØRA', 540, 336, 128, {fill: C.yellow}); slam(t, door, 'med oppskrift', 540, 456, 84); }],
        [deal, () => { if (t < sum) slam(t, deal, 'NY KUNDE?', 540, 380, 140); else { slam(t, sum, '−1 069 KR', 540, 350, 180, {fill: C.yellow, rot: -.02}); slam(t, sum + .15, 'på det meste, over fem kasser', 540, 486, 62); } note('Tilbud hos HelloFresh 24. desember 2026'); }],
        [pans, () => { slam(t, pans + .18, '+ STEKEPANNE', 540, 336, 120, {fill: C.yellow, rot: -.03}); slam(t, third, 'i kasse nummer tre', 540, 456, 80); }],
        [sub, () => { slam(t, sub, 'ABONNEMENT!', 540, 336, 128); if (t > pause) slam(t, pause, 'TRYKK PAUSE I TIDE', 540, 462, 96, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'METT KJØLESKAP', 'opptil 1 069 kr i rabatt', {size: 108, small: 68})],
      ]);
    },
  };
}});
