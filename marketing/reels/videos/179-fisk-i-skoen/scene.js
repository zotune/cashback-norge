// 179 · Wet shoes with a tenant. The rate is Sparebørsen's ordinary one (script.json).
function fisk(x, y, s, rot, t, {hat = 0, bag = 0, col = '#ff9d1c'} = {}) {
  layer(x, y, () => {
    const w = .3 * sin(t * 16); layer(-96, 0, () => path('M10 0 L-74 -62 Q-50 0 -74 62Z', col, C.ink, 12), w); path('M-110 0 Q-30 -96 70 -66 Q130 -40 132 0 Q130 40 70 66 Q-30 96 -110 0Z', col, C.ink, 13); path('M-40 -70 Q0 -130 50 -72', '#ffc27a', C.ink, 11); path('M10 -50 Q-20 0 10 50', null, C.ink, 9);
    layer(-6, 26, () => path('M0 0 Q-50 10 -52 44 Q-10 48 14 8Z', '#ffc27a', C.ink, 9), .4 * sin(t * 18)); oval(74, -18, 27, 30, '#fff', C.ink, 9); oval(80, -14, 12, 14, C.ink); path(`M96 26 q${18} ${8 + 10 * abs(sin(t * 12))} 34 -6`, null, C.ink, 9);
    if (hat) { box(28, -116, 96, 60, 8, '#7a3a14', C.ink, 10); box(4, -64, 144, 20, 8, '#7a3a14', C.ink, 10); }
    if (bag) { path('M10 60 V94 H70 V60', null, C.ink, 11); box(-20, 92, 120, 86, 14, '#a4561c', C.ink, 12); line('M-20 128 H100', C.yellow, 9); }
  }, rot, s);
}
function stovel(x, y, s, rot, t, {col = '#0a9a5f', face = 0, water = 0, flip = 1} = {}) {
  layer(x, y, () => { path('M-92 -250 H82 V-40 Q120 -12 200 0 Q250 14 246 74 H-92Z', col, C.ink, 15); box(-104, 66, 362, 46, 16, '#1b2140', C.ink, 13); box(-104, -276, 198, 58, 18, '#fff', C.ink, 13); line('M-50 -190 V20', '#ffffff50', 20); if (water) path('M-88 -236 Q-40 -262 0 -240 T78 -240 L78 -200 H-88Z', '#43b0ff', C.ink, 9); if (face) { eyes(6, -120, 44, 28, .4 * sin(t * 5)); path('M-22 -72 Q6 -34 34 -72Z', C.wine, C.ink, 8); } }, rot, s * flip, s);
}
function drops(u, x, y, n = 20, o = {}) { spray(u, x, y, n, {speed: 1200, up: 800, seed: 31, draw: i => { path('M0 -26 Q22 4 0 20 Q-22 4 0 -26Z', i % 2 ? '#43b0ff' : '#8fdcff', C.ink, 6); }, ...o}); }
function pytt(x, y, w, t) { oval(x, y, w, w * .2, '#43b0ff', C.ink, 13); oval(x, y - 4, w * (.6 + .1 * sin(t * 6)), w * .1, null, '#ffffff90', 8); }
turbo({score: 'turbo-1', build({at, duration}) {
  const fish = at('hook', 4), shoe = at('hook', 6), why = at('why'), step = at('why', 1), deep = at('why', 8), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 5), ship = at('ship'), free = at('ship', 3), fin = at('end'), out = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: fish, power: 60, flash: .5}, {t: shoe, power: 30}, {t: why, power: 14, flash: .4}, {t: step, power: 70, flash: .4}, {t: deep, power: 40}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: ship, power: 14, flash: .4}, {t: free, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: out, power: 24}, {t: bio, power: 14}],
    sfx: [[0, 'splash', 1.1], [0, 'boing', .8], [fish - .05, 'splash', 1], [fish, 'boing', 1.2], [fish + .3, 'punch', .8], [shoe, 'bubbles', 1], [why, 'swing', .5], [step, 'splash', 1.5], [step + .05, 'boom', .7], [step + .25, 'bubbles', 1.2], [deep, 'bubbles', 1], [cash, 'swing', .6], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [sum, 'swing', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [ship, 'whoosh', 1], [free, 'ding', 1.1], [free, 'pop', 1], [fin, 'splash', .9], [out, 'boing', .9], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - fish)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Something in there slaps back.
          const up = t > fish - .1, u = t - fish; stage(t, up ? 'orange' : 'teal', {floor: 1490}); pytt(560, 1500, 420, t);
          hero({t, x: 330, y: 1140, s: 1.04, bulge: 1, look: .7, tilt: .08 * sin(t * 12), rot: -.04, feet: [[-52, 312, 0], [70, 300 + 8 * sin(t * 20), .2]], left: [-206, -150 + 20 * sin(t * 15), -.8], right: [286, -150, .3]});
          const j = up ? 210 * abs(sin(clamp(u + .1) * 3.1)) + 40 * sin(t * 9) : 0; fisk(730 + (up ? 22 : 7) * sin(t * 22), up ? 780 - j * .5 : 846 + 20 * sin(t * 9), 1.15, -1.2 + (up ? .5 : .14) * sin(t * 21), t); stovel(720, 1070, .98, .1 + .06 * sin(t * 26), t, {col: '#2f73ff', water: 1}); paw(646, 984, .3, 1.02);
          for (let i = 0; i < 8; i++) { const v = (t * 1.9 + i / 8) % 1; oval(640 + 190 * hash(i), 1190 + 300 * v * v, 13, 20, '#43b0ff', C.ink, 6); } drops(t, 720, 860, 16); drops(u, 730, 830, 26, {seed: 5}); vignette(.35);
        }],
        [why, () => {
          // The puddle has a deep end.
          const u = t - step, down = u > 0; stage(t, down ? 'blue' : 'sky', {floor: 1300}); const sink = down ? 1 - exp(-6 * u) : 0; box(-60, 1306, 1200, 700, 0, '#39435f'); 
          if (!down) { pytt(560, 1420, 300, t); hero({t, x: mix(340, 500, clamp((t - why) / (step - why))), y: 1080, s: .95, tilt: .08 * sin(t * 10), feet: run(t, 14), left: [-190, 40, -.4], right: [190, 40, .4]}); }
          else { ctx.save(); const p = new Path2D(); p.rect(-60, 0, 1200, 1424); ctx.clip(p); hero({t, x: 540 + 12 * sin(t * 9), y: mix(1080, 1500, sink) + 10 * sin(t * 6), s: .95, bulge: 1, look: .4 * sin(t * 5), tilt: .1 * sin(t * 8), feet: null, left: [-226, -250 + 40 * sin(t * 15), -.8], right: [226, -250 - 40 * sin(t * 15), .8]}); ctx.restore(); oval(540, 1424, 380, 64, '#43b0ff', C.ink, 14); ctx.save(); const q = new Path2D(); q.rect(-60, 0, 1200, 1412); ctx.clip(q); hero({t, x: 540 + 12 * sin(t * 9), y: mix(1080, 1500, sink) + 10 * sin(t * 6), s: .95, bulge: 1, look: .4 * sin(t * 5), tilt: .1 * sin(t * 8), feet: null, left: [-226, -250 + 40 * sin(t * 15), -.8], right: [226, -250 - 40 * sin(t * 15), .8]}); ctx.restore(); path('M200 1424 Q540 1510 880 1424 L880 1430 Q540 1520 200 1430Z', '#8fdcff'); for (let i = 0; i < 6; i++) { const v = (t * 1.3 + i / 6) % 1; bubble(420 + 240 * hash(i), 1450 - 120 * v, 22 * (1 - v * .5)); } drops(u, 540, 1390, 34, {speed: 1700, up: 1200}); }
          layer(900, 1330, () => { box(-16, -330, 32, 340, 8, '#a86b30', C.ink, 12); box(-150, -470, 300, 170, 18, C.yellow, C.ink, 14); flat(t > deep ? '2 METER' : 'PYTT', 0, -384, t > deep ? 62 : 84, C.ink, {width: 260}); }, .04 * sin(t * 8) + (t > deep ? .2 * exp(-5 * (t - deep)) * sin(t * 40) : 0)); vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), hop = won ? 40 * abs(sin(t * 8)) : 0;
          stovel(850, 1380 + inn - hop, .82, .05 * sin(t * 8), t, {col: '#0a9a5f', face: 1}); stovel(620, 1380 + inn - (won ? 40 * abs(cos(t * 8)) : 0), .82, -.05 * sin(t * 8), t, {col: '#e9213f', face: 1});
          if (won) { badge(735, 840, 250 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('6,4 %', 0, -30, 156, C.ink, {width: 410}); flat('tilbake', 0, 86, 70, C.ink); }); coins(t - pct, 735, 1100, 38); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [214, 10, .4]})}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490}); row(t, sum, 715, 850, 'Støvlene koster', '1 500 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Du får tilbake', '96 kr', {on: true, w: 610, size: 146}); hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]})}); coins(t - got, 715, 1100, 34); vignette(.35);
        }],
        [ship, () => {
          // Boots by air mail.
          const won = t > free; stage(t, won ? 'orange' : 'sky', {floor: 1490}); const k = ease(t, ship, free), x = mix(1300, 735, k), y = mix(620, 1010, k) + 22 * sin(t * 6);
          layer(x, y, () => { for (const m of [-1, 1]) layer(m * 190, -90, () => { path(`M0 40 Q${m * 60} -120 ${m * 230} -130 Q${m * 220} -60 ${m * 170} -40 Q${m * 180} 0 ${m * 120} 10 Q${m * 110} 50 0 60Z`, '#fff', C.ink, 13); }, m * .5 * sin(t * 20)); parcel(0, 130, .74, 0, {text: 'STØVLER'}); }, .06 * sin(t * 5));
          if (won) stamp(t, free, '0 KR FRAKT', 735, 1340, 92, {col: C.green, bg: '#eafff4', rot: -.05, width: 520}); 
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .9, tilt: -.06 + .06 * sin(t * 8), bulge: won && t < free + .4 ? 1 : 0, feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 60, -.2], right: [206, -190 + 16 * sin(t * 12), .5]})}); vignette(.35);
        }],
        [fin, () => {
          // The tenant moves on.
          stage(t, 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)); pytt(400, 1478, 330, t); const hop = 60 * abs(sin(t * 7)); fisk(mix(700, 900, ease(t, out, bio + .6)), 1210 - 26 * abs(sin(t * 9)), .95, .05 * sin(t * 9), t, {hat: 1, bag: 1});
          hero({t, x: 370, y: 1120 + inn - hop, s: 1.02, look: .5, tilt: .08 * sin(t * 7), wink: pulse(t, fin + 1, .2), feet: null, ...cheer(t, 200, 214)}); for (const m of [-1, 1]) stovel(370 + m * 66, 1430 + inn - hop, .46, 0, t, {col: '#e9213f', flip: m}); for (let i = 0; i < 4; i++) drops((t * 1 + i * .45) % 1.8 - .1, 400, 1470, 9, {seed: 40 + i, up: 600, speed: 900}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Viking via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HJELP!', 540, 356, 190, {fill: C.yellow, rot: -.03}); slam(t, fish, 'Fisk i skoen min!', 540, 500, 92); }],
        [why, () => { slam(t, t < step ? why : step, t < step ? 'BARE EN DAM …' : 'PLASK!', 540, 370, t < step ? 124 : 190, {fill: C.yellow}); slam(t, deep, 'Den var ganske dyp', 540, 518, 84); }],
        [cash, () => { slam(t, cash, 'NYE STØVLER?', 540, 370, 132, {fill: C.yellow}); slam(t, pct, 'hos Viking', 540, 498, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '96 kr til deg', 540, 506, 88); note('Regneeksempel med 6,4 %'); }],
        [ship, () => { slam(t, ship, 'GRATIS FRAKT', 540, 380, 134, {fill: C.yellow}); slam(t, free, 'for medlemmer', 540, 506, 88); }],
        [fin, () => outro(t, fin, bio, 'FISKEN FLYTTA UT', 'Tørre tær igjen', {size: 112, small: 84})],
      ]);
    },
  };
}});
