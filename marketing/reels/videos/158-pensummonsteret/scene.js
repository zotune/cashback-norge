// 158 · The textbook that eats student loans. The rate is from Sparebørsen (script.json).
// open: 0 to 1. The upper cover lifts like a jaw.
function bokmonster(x, y, s, t, {open = 0, mad = 1, col = '#7434e6', look = -.6, old = 0, bow = 0, shut = 0, title = 'PENSUM'} = {}) {
  layer(x, y, () => {
    for (const m of [-150, 150]) { line(`M${m} 190 v70`, C.ink, 40); line(`M${m} 190 v64`, '#c9d2e6', 18); oval(m - 22, 268, 58, 28, C.ink); }
    path('M-290 60 H290 V200 Q290 226 260 226 H-290Z', '#fff4d6', C.ink, 16); for (let i = 0; i < 4; i++) line(`M-270 ${92 + i * 32} H280`, '#d9c391', 7);
    path('M-300 196 H292 Q310 196 310 214 V236 H-300Z', col, C.ink, 14);
    layer(-290, 60, () => {
      if (open > .05) { path(`M0 10 L590 10 L560 ${-40} H0Z`, C.wine); }
      box(0, -120, 580, 116, [0, 14, 0, 0], '#fff4d6', C.ink, 15); for (let i = 0; i < 3; i++) line(`M20 ${-92 + i * 32} H570`, '#d9c391', 7);
      box(-14, -330, 624, 218, [30, 34, 0, 0], col, C.ink, 17); box(-14, -330, 70, 218, [30, 0, 0, 0], '#00000038'); flat(title, 340, -160, 62, C.paper, {width: 420});
      eyes(330, -250, 110, 56, look, {mad, shut}); if (old) { layer(150, -190, () => box(-46, -34, 92, 68, 6, '#ffb8d2', C.ink, 9), -.3); line('M560 -320 l-60 50 l30 20 l-50 40', C.ink, 9); }
      for (let i = 0; i < 9; i++) path(`M${40 + i * 60} -6 l28 ${open > .05 ? 62 : 30} l28 ${open > .05 ? -62 : -30}Z`, '#fff', C.ink, 9);
      if (bow) layer(560, -330, () => { for (const m of [-1, 1]) path(`M0 0 L${m * 84} -52 V52Z`, C.red, C.ink, 11); oval(0, 0, 24, 24, C.red, C.ink, 10); }, .3);
    }, -.62 * open);
    if (open > .05) { for (let i = 0; i < 9; i++) path(`M${-262 + i * 60} 62 l28 -56 l28 56Z`, '#fff', C.ink, 9); path(`M-120 90 C-20 40 90 50 170 100 Q190 170 110 176 Q0 180 -120 130Z`, '#ff5f98', C.ink, 12); }
  }, 0, s);
}
function nudler(x, y, s, t, {lift = 0, day} = {}) {
  layer(x, y, () => {
    if (lift) { for (let i = 0; i < 6; i++) { const d = `M${-60 + i * 24} -20 q${24 * sin(t * 7 + i)} ${-lift * .5} 0 ${-lift}`; line(d, C.ink, 24); line(d, '#ffd873', 13); } }
    oval(0, -20, 150, 44, '#b9661a', C.ink, 13); for (let i = 0; i < 7; i++) line(`M${-110 + i * 30} ${-24 + 7 * sin(i * 3)} q28 -40 56 0`, '#ffd873', 15);
    path('M-156 -22 C-150 130 -80 150 0 150 C80 150 150 130 156 -22 C100 26 -100 26 -156 -22Z', C.red, C.ink, 15); line('M-116 50 L-90 76 L-60 50 L-30 76 L0 50 L30 76 L60 50 L90 76 L116 50', '#fff', 12); if (day) flat(day, 0, 112, 46, '#fff', {width: 150});
    for (const m of [-50, 30]) line(`M${m} ${-90 - 14 * sin(t * 4 + m)} q20 -30 0 -60 q-20 -30 0 -60`, '#ffffff90', 14);
  }, 0, s);
}
function sedler(u, x, y, tx, ty, n = 9) { for (let i = 0; i < n; i++) { const v = (u * 1.7 + i / n) % 1; layer(mix(x, tx, v), mix(y, ty, v * v) - 120 * sin(v * PI) + 30 * sin(i * 7), () => { box(-74, -40, 148, 80, 9, '#c9f7dc', C.ink, 9); flat('200', 0, 2, 46, C.deep); }, 3 * v + i, 1 - .5 * v); } }
turbo({score: 'turbo-1', build({at, duration}) {
  const ate = at('hook', 1), loan = at('hook', 2), why = at('why'), noodle = at('why', 7), shop = at('shop'), used = at('shop', 2), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), was = at('sum', 4), now = at('sum', 7), fin = at('end'), bio = at('end', 7);
  const chomp = t => .25 + .75 * abs(sin(t * 7.5)), bites = [0, 1, 2, 3, 4, 5].map(i => .42 * i + .42).filter(v => v < why - .1);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, ...bites.map(v => ({t: v, power: 22})), {t: loan, power: 44, flash: .4}, {t: why, power: 14, flash: .4}, {t: noodle, power: 40, flash: .3}, {t: shop, power: 14, flash: .4}, {t: used, power: 40}, {t: cash, power: 14, flash: .4}, {t: pct, power: 56, flash: .5}, {t: sum, power: 14, flash: .4}, {t: was, power: 24}, {t: now, power: 60, flash: .5}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'growl', 1.4], [0, 'punch', 1], ...bites.map(v => [v, 'press', .35]), [loan, 'growl', 1], [why, 'swing', .6], [why + .5, 'slurp', .9], [noodle, 'boing', .9], [shop, 'swing', .6], [used, 'punch', 1], [cash, 'swing', .6], [pct - .3, 'growl', .7], [pct, 'kaching', 1.1], [sum, 'swing', .6], [was, 'pop', 1], [now, 'kaching', 1.1], [now, 'boom', .7], [fin, 'boing', .9], [fin + .1, 'horn', .7], [bio, 'ding', .8]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .07 * exp(-6 * abs(t - loan)), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'violet', {floor: 1500}); const c = chomp(t);
          bokmonster(690, 1210 + 12 * sin(t * 15), 1.2, t, {open: c, col: '#c50f2f', look: -.8});
          sedler(t, 250, 1190, 640, 1290, 8);
          hero({t, x: 185 + 8 * sin(t * 26), y: 1190, s: .88, rot: -.12, turn: .4, look: .9, bulge: 1, tilt: .08 * sin(t * 15), feet: run(t, 18), left: [90, 50, .1], right: [250, 40, .3]});
          vignette(.5);
        }],
        [why, () => {
          // One bowl a day.
          stage(t, 'orange', {floor: 1490}); const inn = 500 * (1 - rise(t, why)); hero({t, x: 540, y: 1060 + inn, s: .98, look: .8 * sin(t * 3), bulge: t > noodle ? .8 : 0, mad: t > noodle ? 0 : .25, tilt: .06 * sin(t * 5), feet: null, left: [-190, 30, -.6], right: [190, 30, .6], front: () => { for (let i = 0; i < 4; i++) { const d = `M${-14 + i * 14} -40 q${16 * sin(t * 9 + i)} 60 ${4 * i} 170`; line(d, C.ink, 20); line(d, '#ffd873', 11); } }});
          box(-200, 1370, 1480, 130, 0, '#a4561c', C.ink, 14); ['MAN', 'TIR', 'ONS', 'TOR', 'FRE'].forEach((d, i) => { const v = why + .3 + i * .22; if (t > v) nudler(120 + i * 210, 1300 + (i === 2 ? 34 : 0) + 200 * (1 - rise(t, v)), .68, t + i, {day: d}); });
          vignette(.4);
        }],
        [shop, () => {
          stage(t, 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, shop));
          box(410, 760 + inn, 620, 640, 20, '#7a3a14', C.ink, 17); for (const v of [0, 310]) { box(436, 790 + v + inn, 568, 268, 6, '#4a1f0a'); [['#c50f2f', 'JUS'], ['#1457e6', 'ØKO|NOMI'], ['#0a9a5f', 'KJEMI'], ['#ff8a00', 'PSYK'], ['#5a1fc4', 'MATTE'], ['#e5287d', 'BIO']].slice(v ? 3 : 0, v ? 6 : 3).forEach(([c, w], i) => book(530 + i * 190, 926 + v + inn + 8 * abs(sin(t * 6 + i + v)), .74, .05 * sin(t * 3 + i * 2), c, w)); }
          if (t > used - .08) { stamp(t, used, 'BRUKT', 740, 1370, 120, {col: C.red, rot: -.08, width: 460}); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, used + .5, .18), feet: stand(), left: [-160, 80, -.2], right: [190, -120 + 20 * sin(t * 12), .5]});
          vignette(.4);
        }],
        [cash, () => {
          // The lion tamer.
          stage(t, 'red', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), calm = t > pct;
          oval(740, 1440, 330, 60, C.yellow, C.ink, 14); bokmonster(740, 1240 + inn, .86, t, {open: calm ? 0 : chomp(t) * .6, col: '#7434e6', look: -.8, mad: calm ? 0 : 1});
          if (t > pct - .05) badge(700, 740, 190 * rise(t, pct), .05 * sin(t * 4), C.mint, () => { flat('13,3 %', 0, -20, 112, C.ink, {width: 320}); flat('tilbake', 0, 62, 54, C.ink); });
          hero({t, x: 210, y: 1190 + inn, s: .86, turn: .4, look: .8, mad: calm ? 0 : .5, tilt: .05 * sin(t * 8), wink: pulse(t, pct + .5, .18), feet: stand(), left: [-160, 60, -.2], right: [214, -60, .3], front: () => { layer(214, -70, () => { line('M0 0 L150 -120', C.ink, 26); line('M0 0 L150 -120', '#7a3a14', 13); }, .12 * sin(t * 12)); onHead(() => { box(-130, -122, 330, 34, 14, C.ink); box(-64, -290, 196, 180, 14, '#1b2140', C.ink, 13); box(-62, -160, 192, 38, 0, C.red); }, -.06 + .05 * sin(t * 8), .4); }});
          coins(t - pct, 700, 800, 26); vignette(.4);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490});
          row(t, was - .05, 720, 830, 'Bøker for', '2 000 kr', {w: 600}); row(t, now, 720, 1100, 'Du kan få tilbake', '266 kr', {on: true, w: 600, size: 140});
          bokmonster(800, 1360, .42, t, {mad: 0, look: -.7, col: '#7434e6', open: t > now ? .25 : 0});
          hero({t, x: 195, y: 1190, s: .86, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > now && t < now + .5 ? 1 : 0, wink: pulse(t, now + .8, .18), feet: stand(), ...(t > now ? cheer(t, 215, 200) : {left: [-160, 80, -.2], right: [200, 20, .4]})});
          coins(t - now, 720, 1080, 34); vignette(.35);
        }],
        [fin, () => {
          stage(t, 'green', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 20 * abs(sin(t * 5.9));
          bokmonster(600, 1280 + inn - hop, .98, t, {mad: 0, shut: 1, bow: 1, col: '#7434e6', title: 'SNILL BOK'});
          hero({t, x: 600, y: 872 + inn - hop * 1.6, s: .58, tilt: .07 * sin(t * 5.9), wink: pulse(t, fin + .8, .2), feet: [[-70, 262, .3], [70, 262, -.3]], ...cheer(t, 195, 214)});
          party(t - fin, 540, 1000); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Bokia');
      cut(t, [
        [-1, () => { slam(t, -.4, 'PENSUM SPISTE', 540, 350, 130, {fill: C.yellow, rot: -.02}); slam(t, ate, 'STUDIELÅNET MITT!', 540, 476, 96); }],
        [why, () => { slam(t, why, 'ÉN BOK ...', 540, 360, 150, {fill: C.yellow}); slam(t, noodle, 'fem dager med nudler', 540, 490, 78); }],
        [shop, () => { slam(t, shop, 'BRUKTE BØKER', 540, 370, 132, {fill: C.yellow}); slam(t, used, 'hos Bokia', 540, 490, 88); }],
        [cash, () => { slam(t, t < pct ? cash : pct, t < pct ? 'ROLIG, BOK!' : 'FÅ 13,3 %', 540, 380, 146, {fill: C.yellow}); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'NYTT SEMESTER?', 540, 372, 122, {fill: C.yellow}); slam(t, now, '266 kr tilbake', 540, 494, 92); note('Eksempel: 13,3 % av 2 000 kr'); }],
        [fin, () => outro(t, fin, bio, 'TEMM PENSUM!', 'Brukte bøker, 13,3 % tilbake', {size: 142, small: 74})],
      ]);
    },
  };
}});
