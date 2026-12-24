// 126 · A free backpack as bait. Postage, membership rules and cashback are quoted in script.json.
function hook(x, y, s, rot = 0, {shine = 0} = {}) {
  // The eye of the hook is at (x, y); the bend hangs 560 below it.
  layer(x, y, () => {
    const d = 'M0 0 V400 C0 640 -330 640 -330 420 V330', barb = 'M-330 250 L-392 392 L-330 366 L-282 410Z';
    line('M0 -2200 V-40', C.ink, 22); line('M0 -2200 V-40', '#e8f6ff', 9);
    line(d, C.ink, 96); path(barb, '#dfe8f7', C.ink, 14);
    line(d, '#8c9bbd', 68); line(d, '#dfe8f7', 40); layer(-12, -4, () => line(d, '#ffffff', 11));
    path(barb, '#dfe8f7'); oval(0, -34, 46, 46, null, C.ink, 42); oval(0, -34, 46, 46, null, '#dfe8f7', 20);
    if (shine > 0) star(-330, 250, 170 * shine, '#ffffff', shine * 2);
  }, rot, s);
}
function sack(x, y, s, rot, {open = 0, face = false, t = 0} = {}) {
  layer(x, y, () => {
    for (const side of [-1, 1]) line(`M${side * 120} -150 C${side * 250} -60 ${side * 240} 120 ${side * 150} 170`, C.ink, 54), line(`M${side * 120} -150 C${side * 250} -60 ${side * 240} 120 ${side * 150} 170`, '#1b3fa8', 30);
    line('M-50 -206 Q0 -300 50 -206', C.ink, 40); line('M-50 -206 Q0 -300 50 -206', '#1b3fa8', 18);
    path('M-170 -110 Q-170 -216 -60 -216 H60 Q170 -216 170 -110 V150 Q170 214 100 214 H-100 Q-170 214 -170 150Z', linear(-170, 0, 170, 0, '#4f8bff', '#2f6dff', '#1a45c4'), C.ink, 14);
    if (open > 0) oval(0, -150, 140, 20 + 44 * open, '#0b1840', C.ink, 12);
    box(-118, 40, 236, 136, 30, '#ffd83b', C.ink, 12); line('M-96 84 H96', C.ink, 9); box(-16, 78, 32, 42, 9, C.paper, C.ink, 7);
    layer(0, -190, () => { path('M-182 -10 Q-182 -56 -120 -56 H120 Q182 -56 182 -10 V56 Q182 104 130 104 H-130 Q-182 104 -182 56Z', C.red, C.ink, 14); line('M-150 72 H150', '#ffffff80', 8); }, -.9 * open, 1, 1 - .3 * open);
    if (face) { for (const u of [-52, 52]) { oval(u, -6, 28, 32, '#fff', C.ink, 9); oval(u + 6 * sin(t * 6), 0, 12, 14, C.ink); } }
  }, rot, s);
}
function mask(tilt) {
  onHead(() => layer(20, 24, () => {
    line('M-168 6 L-250 26 M152 -24 L226 -26', C.ink, 40);
    const p = new Path2D(); p.roundRect(-164, -74, 318, 146, 62);
    paint(p, '#a9f0ff55'); paint(p, null, C.ink, 40); paint(p, null, C.yellow, 20);
    line('M-124 -30 L-88 -50 M-116 6 L-52 -46', '#ffffffb8', 12);
    line('M168 40 Q250 30 236 -90 V-240', C.ink, 42); line('M168 40 Q250 30 236 -90 V-240', C.orange, 22);
  }, -.16), tilt);
}
function sea(t) {
  box(-200, -200, 1480, 2320, 0, down(0, 1920, '#25c3d9', '#0a7f9f', '#053a5f'));
  for (let i = 0; i < 6; i++) { const x = -60 + i * 230 + 40 * sin(t * .7 + i); path(`M${x} -200 H${x + 110} L${x + 10} 1900 H${x - 330}Z`, '#ffffff12'); }
  for (let i = 0; i < 9; i++) { const x = 40 + i * 128, h = 200 + 260 * hash(i + 4); let d = `M${x} 1960`; for (let j = 1; j <= 6; j++) d += ` Q${x + (j % 2 ? 46 : -46) + 22 * sin(t * 2 + j + i)} ${1960 - h * (j - .5) / 6 * 1.4} ${x + 20 * sin(t * 2 + j * .8 + i)} ${1960 - h * j / 6 * 1.4}`; line(d, '#032b3c', 44); line(d, i % 2 ? '#14a06b' : '#0c7f5c', 26); }
  for (let i = 0; i < 22; i++) { const v = (t * (.16 + .2 * hash(i)) + hash(i + 9)) % 1; bubble(1080 * hash(i + 30) + 24 * sin(t * 3 + i), 2000 - 2150 * v, 9 + 20 * hash(i + 60)); }
}
function fish(x, y, s, col, t) { layer(x, y, () => { path(`M70 0 L132 ${-44 + 12 * sin(t * 14)} V${44 + 12 * sin(t * 14)}Z`, col, C.ink, 9); path('M-92 0 Q-20 -66 80 0 Q-20 66 -92 0Z', col, C.ink, 9); oval(-48, -10, 14, 15, '#fff', C.ink, 5); oval(-50, -9, 6, 7, C.ink); }, 0, s); }
turbo({score: 'turbo-1', build({at, duration}) {
  const pack = at('pack'), sackAt = at('pack', 3), books = at('pack', 5), post = at('pack', 9), back = at('back'), cash = at('back', 5), trap = at('trap'), year = at('trap', 7), cancel = at('trap', 11), sum = at('sum'), total = at('sum', 5), fin = at('end'), bio = at('end', 3), where = at('hook', 2), bait = at('hook', 4);
  const titles = [['TROLL', '#6a2bd9'], ['DYR', '#0fae6b'], ['TOG', '#ff8a1c']];
  return {
    captionY: t => t >= trap && t < sum ? 1556 : 1530,
    captionHide: [[0, pack], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: where, power: 20}, {t: bait, power: 44, flash: .4}, {t: pack, power: 14, flash: .5}, {t: sackAt, power: 26}, ...[0, .14, .28].map(d => ({t: books + d, power: 16})), {t: post, power: 34, flash: .3}, {t: back, power: 14, flash: .4}, {t: cash, power: 42, flash: .5}, {t: trap, power: 40, flash: .6}, {t: year, power: 28}, {t: cancel, power: 28}, {t: sum, power: 14, flash: .4}, {t: total, power: 48, flash: .6}, {t: fin, power: 24, flash: .4}],
    sfx: [[0, 'splash', 1.2], [0, 'boom', .7], [.2, 'bubbles', 1], [where, 'swing', .8], [bait, 'boing', 1], [bait, 'bell', .5], [1.3, 'bubbles', .7], [pack, 'pop', 1], [sackAt, 'boing', .9], ...[0, .14, .28].map(d => [books + d, 'pop', 1]), [post, 'punch', 1], [back, 'swing', .7], [cash, 'coins', 1.2], [cash, 'punch', .8], [trap, 'punch', 1], [trap + .05, 'boing', .8], [year, 'punch', .9], [cancel, 'punch', .9], [sum, 'swing', .7], [total, 'punch', 1.1], [total + .05, 'bell', .6], [total, 'coins', .8], [fin, 'boing', .8], [bio, 'pop', 1]],
    camera: t => t < pack ? {zoom: 1.02 + .2 * exp(-6 * t) + .13 * ease(t, where, bait + .1), y: 960 + 60 * ease(t, where, bait), rot: .02 * sin(t * 2.2)} : t >= trap && t < sum ? {rot: .012 * sin(t * 3)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Bait on a giant hook.
          sea(t);
          fish(1180 - t * 260, 820, .9, C.orange, t); fish(1420 - t * 320, 1520, .7, C.yellow, t + 1);
          const swing = .07 * sin(t * 3.1), dip = 1 - exp(-5 * (t + .16));
          layer(690, -120, () => {
            hook(0, 700 * dip, 1, 0, {shine: pulse(t, bait + .1, .24)});
            sack(-300, 700 * dip + 470, 1.02, -.08 + .05 * sin(t * 4), {t});
          }, swing);
          const near = ease(t, .1, where), shock = t > where ? 1 : 0, tilt = -.08 + .06 * sin(t * 5);
          hero({t, x: 300 + 20 * sin(t * 2), y: mix(1560, 1420, near) + 18 * sin(t * 3.4), s: .94, rot: .12, turn: .3, look: .5, tilt, bulge: shock, left: [-210, 60 + 50 * sin(t * 6), -.5], right: [mix(180, 236, near), mix(-60, -216, near) + (shock ? 16 * sin(t * 30) : 0), .4], feet: [[-72, 322 + 26 * sin(t * 8), .3], [40, 330 - 26 * sin(t * 8), .3]], front: () => mask(tilt)});
          for (let i = 0; i < 7; i++) { const v = (t * .8 + i / 7) % 1; bubble(560 + 40 * sin(i * 3 + t * 5), 1080 - 900 * v, 14 + 16 * hash(i)); }
          vignette(.45);
        }],
        [pack, () => {
          stage(t, 'orange');
          const inn = rise(t, pack), paid = t > post;
          hero({t, x: 540, y: 1000 + 400 * (1 - inn), s: .86, bulge: t > sackAt && t < books ? 1 : 0, tilt: .06 * sin(t * 7), wink: pulse(t, post + .5, .18), feet: null, ...cheer(t, 190, 236)});
          const k = rise(t, sackAt, 14, 7); if (k > 0) sack(222, 930 - 260 * sin(min(PI, max(0, t - sackAt) * 6)) * exp(-2 * (t - sackAt)), .8 * k, -.14 + .04 * sin(t * 5), {t, face: true});
          titles.forEach(([name, col], i) => { const u = t - books - i * .14, q = spring(u + .04, 15, 7); if (q > 0) book(786 + (i - 1) * 132, 930 + 44 * abs(i - 1) - 200 * sin(min(PI, max(0, u) * 7)) * exp(-3 * max(0, u)), .72 * q, (i - 1) * .2 + .03 * sin(t * 6 + i), col, name); });
          parcel(540, 1450, 1.18 * inn, inn);
          stamp(t, post, 'PORTO 189 KR', 540, 1290, 88, {rot: -.05});
          if (paid) coins(t - post, 540, 1200, 14, {speed: 900, up: 500, life: 1});
          vignette();
        }],
        [back, () => {
          const won = t > cash; stage(t, won ? 'green' : 'blue');
          const inn = rise(t, back), pop = thud(t, cash);
          hero({t, x: 262, y: 1130 + 500 * (1 - inn), s: .9, turn: .3, look: .8, tilt: .05 * sin(t * 6), bulge: won && t < cash + .5 ? 1 : 0, wink: pulse(t, cash + .8, .18), feet: stand(), left: [-190, -150 + 20 * sin(t * 12), -.9], right: [230, -30 + 12 * sin(t * 10), .5]});
          sack(730, 1190 + 500 * (1 - inn), 1.18 * (1 + .1 * pop), .05 * sin(t * (won ? 26 : 6)), {open: won ? spring(t - cash + .02, 16, 7) : 0, t});
          if (won) for (let i = 0; i < 3; i++) coins(t - cash - i * .32, 730, 960, 20, {seed: 77 + i * 9, spread: 1.6, angle: -PI / 2, speed: 1100, up: 700});
          vignette();
        }],
        [trap, () => {
          // The catch itself, with the quokka caught by the hood.
          stage(t, 'red', {floor: 0});
          const inn = rise(t, trap, 13, 6), sway = .1 * sin(t * 4.2) * (1 + exp(-2 * (t - trap)));
          layer(860, -300 - 900 * (1 - inn), () => {
            hook(0, 700, 1.02);
            hero({t, x: -334, y: 1210, s: .82, rot: -sway * .7, bulge: t < year ? 1 : 0, mad: t >= year ? .5 : 0, tilt: .05 * sin(t * 9), feet: [[-70 + 30 * sin(t * 11), 300, .3], [66 - 30 * sin(t * 11), 300, -.3]], left: [-200, 90 + 50 * sin(t * 11), -.4], right: [200, 90 - 50 * sin(t * 11), .4]});
          }, sway * .5);
          card(330, 640, 540, 210, () => { flat('MEDLEM I', 0, -62, 58, '#4b5670'); flat('1 ÅR', 0, 44, 100, C.red); }, {s: spring(t - year + .04, 17, 8), rot: -.05});
          card(556, 1370, 860, 210, () => { flat('AVBESTILL BØKENE', 0, -40, 78, C.ink, {width: 790}); flat('du ikke vil ha, innen fristen', 0, 46, 52, '#4b5670', {weight: 800, width: 790}); }, {s: spring(t - cancel + .04, 17, 8), rot: .03});
          vignette(.5);
        }],
        [sum, () => {
          const won = t > total; stage(t, won ? 'green' : 'violet');
          const hop = won ? 44 * abs(sin(t * 8)) : 0;
          sack(806, 1210 - hop * .8, .92, .1 * sin(t * 8), {t, face: true});
          titles.forEach(([name, col], i) => book(216 + (i - 1) * 74, 1250 - i * 14 - hop * .5, .62, (i - 1) * .13, col, name));
          hero({t, x: 520, y: 1130 - hop, s: .9, tilt: .06 * sin(t * 8), wink: pulse(t, total + .5, .2), feet: stand(), ...cheer(t)});
          if (won) coins(t - total, 540, 900, 40);
          vignette();
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1470, speed: .45});
          const inn = rise(t, fin, 14, 7), hop = 30 * abs(sin(t * 6.6));
          sack(250, 1290 + 400 * (1 - inn), .8, .06 * sin(t * 7), {t, face: true});
          hero({t, x: 610, y: 1160 - hop + 500 * (1 - inn), s: 1, tilt: .06 * sin(t * 6.6), wink: pulse(t, fin + .7, .2), feet: stand(), ...cheer(t)});
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Barnas Bokverden');
      cut(t, [
        [-1, () => { slam(t, -.4, 'GRATIS SEKK?', 540, 330, 134); if (t < where) return; slam(t, where, 'HVOR ER HAKEN?', 540, 462, 118, {fill: C.yellow, rot: -.03}); }],
        [pack, () => { slam(t, pack, 'SEKK + 3 BØKER', 540, 336, 112); if (t > post) slam(t, post, 'for 189 kr i porto', 540, 452, 84, {fill: C.yellow}); note('Priser 24. desember 2026'); }],
        [back, () => { if (t < cash) slam(t, back, 'NYTT MEDLEM?', 540, 380, 124); else { slam(t, cash, '163 KR', 540, 366, 210, {fill: C.yellow, rot: -.02}); slam(t, cash + .16, 'tilbake via Sparebørsen', 540, 510, 70); } note('Når medlemskapet er godkjent'); }],
        [trap, () => { slam(t, trap, 'HER ER HAKEN', 540, 350, 126, {fill: C.yellow}); note('Går du ut før, koster det 850 kr'); }],
        [sum, () => { if (t < total) { slam(t, sum, '189 − 163 =', 540, 390, 150); } else { slam(t, total, '26 KR', 540, 380, 250, {fill: C.yellow, rot: -.03}); slam(t, total + .16, 'for alt sammen', 540, 540, 84); } note('Uten andre bøker i året'); }],
        [fin, () => outro(t, fin, bio, 'VERDT DET?', 'husk haken først')],
      ]);
    },
  };
}});
