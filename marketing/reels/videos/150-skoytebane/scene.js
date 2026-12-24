// 150 · The pavement is an ice rink. Prices are Fotakutten's own, the rate is Sparebørsen's (script.json).
function gate(t, pan) {
  box(-200, -200, 1480, 2320, 0, down(0, 1200, '#2c4f9e', '#9cc3f0')); const cols = ['#e9213f', '#ffcf4a', '#14bd77', '#f3efe2', '#2f73ff', '#ff8a00'];
  layer(-(((pan * .5) % 1800) + 1800) % 1800, 0, () => { for (let i = 0; i < 11; i++) { const x = i * 300, h = 330 + 130 * hash(i % 6 + 3); box(x, 1240 - h, 280, h, 0, cols[i % 6], C.ink, 14); path(`M${x - 24} ${1244 - h} L${x + 140} ${1100 - h} L${x + 304} ${1244 - h}Z`, '#fff', C.ink, 14); for (let k = 0; k < 4; k++) box(x + 40 + (k % 2) * 116, 1290 - h + Math.floor(k / 2) * 130, 78, 88, 8, '#ffe9a0', C.ink, 9); } });
  box(-200, 1236, 1480, 900, 0, down(1236, 1920, '#d9f3ff', '#7cc4f0')); line('M-200 1236 H1280', C.ink, 13);
  for (let i = 0; i < 16; i++) { const x = ((i * 210 - pan * (1 + .3 * hash(i))) % 1700 + 1700) % 1700 - 300, y = 1290 + 520 * hash(i + 9); line(`M${x} ${y} h${120 + 160 * hash(i + 2)}`, '#ffffffc0', 12); line(`M${x + 40} ${y + 26} h${70 * hash(i + 5)}`, '#ffffff90', 8); }
}
function snowman(x, y, s, t, broken = 0) {
  if (broken > 0) { spray(broken, x, y - 120, 30, {speed: 1500, up: 700, draw: i => oval(0, 0, 26 + 26 * hash(i), 26 + 24 * hash(i + 1), '#fff', C.ink, 8)}); layer(x + 300 * broken, y - 300 - 700 * broken + 1500 * broken * broken, () => { box(-74, -110, 148, 116, 10, '#1a2350', C.ink, 12); box(-112, -8, 224, 26, 10, '#1a2350', C.ink, 11); }, 8 * broken, s); layer(x + 160 * broken, y - 200 - 500 * broken + 1500 * broken * broken, () => path('M0 -18 L110 0 L0 18Z', C.orange, C.ink, 9), 11 * broken, s); return; }
  layer(x, y, () => { oval(0, -20, 160, 146, '#fff', C.ink, 15); oval(0, -210, 116, 108, '#fff', C.ink, 14); oval(0, -354, 86, 82, '#fff', C.ink, 13); box(-60, -520, 120, 104, 10, '#1a2350', C.ink, 12); box(-96, -432, 192, 24, 10, '#1a2350', C.ink, 11); eyes(0, -370, 32, 22, -.6); path('M0 -350 L-110 -330 L0 -322Z', C.orange, C.ink, 9); oval(0, -300, 16, 20 + 5 * sin(t * 30), C.wine, C.ink, 7); for (let i = 0; i < 3; i++) oval(0, -240 + i * 50, 13, 13, C.ink); }, .04 * sin(t * 20), s);
}
function boot(x, y, s, rot, t) {
  layer(x, y, () => {
    for (let i = 0; i < 7; i++) path(`M${-190 + i * 74} 150 l18 74 l18 -74Z`, '#dfe6f2', C.ink, 9);
    path('M-220 140 V-200 Q-220 -260 -150 -260 H-10 Q40 -260 44 -200 L60 -60 Q250 -40 310 40 Q340 90 330 140Z', linear(-200, -200, 260, 140, '#a4561c', '#7a3a14', '#5b2a0e'), C.ink, 17); box(-236, -284, 300, 74, 30, '#fff7e5', C.ink, 14);
    for (let i = 0; i < 3; i++) line(`M10 ${-160 + i * 62} L96 ${-172 + i * 66}`, C.yellow, 17);
    path('M-232 146 V110 H338 V146 Q338 170 310 170 H-206 Q-232 170 -232 146Z', '#22262f', C.ink, 13); path('M-180 124 C-150 40 -40 90 40 60 S230 30 290 122', null, C.ink, 40); path('M-180 124 C-150 40 -40 90 40 60 S230 30 290 122', null, C.red, 20);
  }, rot, s);
}
turbo({score: 'turbo-2', build({at, duration}) {
  const rink = at('hook', 3), gran = at('gran'), fine = at('gran', 3), spikes = at('gran', 7), price = at('price'), sum = at('price', 4), cash = at('cash'), pay = at('cash', 5), was = at('cash', 10), tip = at('tip'), nab = at('tip', 3), lim = at('tip', 5), ship = at('tip', 8), fin = at('end'), home = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560,
    captionHide: [[0, gran], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: rink, power: 66, flash: .7}, {t: gran, power: 14, flash: .4}, {t: spikes, power: 46, flash: .4}, {t: price, power: 14, flash: .4}, {t: sum, power: 52, flash: .5}, {t: cash, power: 14, flash: .4}, {t: pay, power: 56, flash: .6}, {t: was, power: 24}, {t: tip, power: 14, flash: .4}, {t: nab, power: 26}, {t: ship, power: 44, flash: .4}, {t: fin, power: 20, flash: .4}, {t: home, power: 30}],
    sfx: [[0, 'slide', 1.7], [.3, 'horn', .6], [rink - .35, 'slide', 1.2], [rink, 'punch', 1.4], [rink + .02, 'splash', 1], [gran, 'swing', .7], [gran + .2, 'click', 1.4], [gran + .5, 'click', 1.4], [gran + .8, 'click', 1.4], [gran + 1.1, 'slide', 1.1], [spikes, 'punch', 1], [spikes + .04, 'ding', .8], [price, 'swing', .7], [sum, 'punch', 1.2], [sum + .03, 'kaching', .8], [cash, 'swing', .6], [pay, 'coins', 1.3], [pay, 'punch', 1], [was, 'scratch', .7], [tip, 'swing', .7], [nab, 'boing', .8], [ship, 'bell', 1], [ship, 'punch', .8], [fin, 'slide', 1], [home, 'ding', .9], [bio, 'pop', 1]],
    camera: t => t < gran ? {zoom: 1.02 + .12 * exp(-5 * t), rot: .03 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // No grip, no brakes.
          const hit = t > rink, u = t - rink, pan = 1500 * min(t, rink) + 1500 * (hit ? .25 * (1 - exp(-4 * u)) : 0); gate(t, pan);
          const sx = mix(1240, 640, clamp(t / rink)); snowman(sx, 1430, 1, t, hit ? u : 0);
          const flail = sin(t * 24);
          for (let i = 0; i < 12; i++) { const v = (t * 2.6 + i / 12) % 1; oval(300 - 460 * v, 1450 - 170 * sin(v * 2.6) - 30 * hash(i), 22 * (1 - v) + 6, 18 * (1 - v) + 6, '#fff', C.ink, 6); }
          hero({t, x: 330 + (hit ? 60 * exp(-3 * u) * sin(u * 20) : 0), y: 1180 - (hit ? 300 * u * exp(-2.6 * u) : 0), s: .98, rot: hit ? -.2 - 6.283 * (1 - exp(-4 * u)) : -.3 + .09 * flail, turn: .4, look: .9, bulge: 1, tilt: .1 * flail, feet: [[70, 292 + 14 * flail, -.3], [170, 268 - 14 * flail, -.4]], left: [-220, -130 + 80 * flail, -1], right: [220, -130 - 80 * flail, 1]});
          bang(u, 600, 1160, 380, '#d9f3ff', .3); speedLines(t, hit ? .1 : .4, {x: 520, y: 1100, hole: 620});
          vignette(.35);
        }],
        [gran, () => {
          gate(t, 210 * t); const step = sin(t * 9), on = t > spikes;
          // The mascot passes behind her, upside down.
          const s = (t - gran - .5) / 1.3; if (s > 0 && s < 1.1) hero({t, x: mix(-160, 1300, s), y: 1010, s: .56, rot: 3.1 + 5 * s, bulge: 1, feet: stand(), left: [-220, -120, -1], right: [220, -120, 1]});
          for (const m of [0, 1]) { const p = t * 9 + m * PI; if (sin(p) < 0) for (let i = 0; i < 4; i++) star(560 + 70 * cos(p) + 40 * hash(i + Math.floor(t * 12)), 1470 - 30 * hash(i + 4), 26, C.yellow, i); }
          hero({t, x: 540, y: 1150 - 12 * abs(step), s: 1, tilt: .03 * step, turn: .2, feet: [0, PI].map((o, i) => [(i ? 48 : -48) + 56 * cos(t * 9 + o), 312 - 40 * max(0, sin(t * 9 + o)), 0]), left: [-180, 90 + 14 * step, -.2], right: [206, 60, .3], front: () => granny(.03 * step, .2, {shades: true})});
          layer(752, 1230, () => { line('M-80 -20 Q0 -190 80 -20', C.ink, 36); line('M-80 -20 Q0 -190 80 -20', '#8f5bff', 17); path('M-130 -20 H130 L156 150 Q156 180 120 180 H-120 Q-156 180 -156 150Z', '#7434e6', C.ink, 14); oval(0, 60, 24, 24, C.yellow, C.ink, 9); }, .1 * step, .66);
          if (on) layer(0, 0, () => { magnifier(270, 880, 210 * rise(t, spikes), -.5, () => { box(-300, -300, 600, 600, 0, '#d9f3ff'); boot(-30, 10, .56, 0, t); }); });
          vignette(.35);
        }],
        [price, () => {
          const won = t > sum; stage(t, 'sky', {floor: 1480}); const inn = 600 * (1 - rise(t, price));
          boot(640, 1220 + inn - 18 * abs(sin(t * 5)), 1.14, -.06 + .03 * sin(t * 5), t);
          if (won) badge(820, 800, 206 * rise(t, sum), .08 + .04 * sin(t * 5), C.red, () => { flat('fra', 0, -104, 58, C.yellow); flat('179', 0, 0, 176, '#fff', {width: 330}); flat('kroner', 0, 104, 58, C.yellow); });
          hero({t, x: 170, y: 1190 + inn, s: .84, turn: .4, look: .9, tilt: .06 * sin(t * 7), bulge: won && t < sum + .35 ? 1 : 0, wink: pulse(t, sum + .5, .16), feet: stand(), left: [-150, 90, -.2], right: [170, -40, .4]});
          vignette(.4);
        }],
        [cash, () => {
          const won = t > pay; stage(t, won ? 'green' : 'violet', {floor: 1480}); const k = t < pay - .06 ? 0 : rise(t, pay - .04);
          layer(724, 1010, () => { path('M-300 -230 L-250 -290 H290 L330 -240 V270 L280 320 H-260 L-310 270Z', linear(-300, -290, 330, 320, '#e9fbff', '#9fe0ff', '#4fb8ea'), C.ink, 17); line('M-240 -220 L-150 -250 M-250 -140 L-200 -164 M230 260 L290 200', '#ffffffe0', 18); if (won) { flat('19 %', 0, -20, 240 * k, C.ink, {width: 500}); flat('tilbake', 0, 160, 104 * k, C.blue); } else flat('?', 0, 10, 380, '#ffffffd0'); }, .03 * sin(t * 4), rise(t, cash));
          if (t > was - .1) card(830, 1390, 330, 130, () => { flat('16 %', 0, 4, 100, '#7b89a6'); line('M-130 26 L130 -22', C.ink, 26); line('M-130 26 L130 -22', C.red, 14); }, {s: rise(t, was - .06), rot: .06});
          hero({t, x: 210, y: 1180, s: .88, turn: .3, look: .8, tilt: .07 * sin(t * 7), bulge: won && t < pay + .4 ? 1 : 0, wink: pulse(t, pay + .7, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [220, 0, .4]})});
          if (won) coins(t - pay, 700, 950, 34);
          vignette();
        }],
        [tip, () => {
          const won = t > ship; gate(t, 300); const inn = 500 * (1 - rise(t, tip)), nb = t > nab - .1 ? rise(t, nab - .06) : 0;
          hero({t, x: 230, y: 1130 + inn, s: .8, turn: .4, look: .9, tilt: .06 * sin(t * 7), wink: pulse(t, ship + .3, .16), feet: stand(), left: [-150, 90, -.2], right: [190, 0 + 12 * sin(t * 9), .5]});
          ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 1700, 1790); ctx.clip();
          hero({t: t + 1, x: 850, y: 1130 + 500 * (1 - nb), s: .8, flip: -1, turn: .3, look: .9, tilt: -.06 * sin(t * 7 + 1), feet: stand(), left: [-150, 90, -.2], right: [190, 0 + 12 * sin(t * 9 + 1), .5], front: () => granny(-.06 * sin(t * 7 + 1), .3)}); ctx.restore();
          for (let i = 0; i < 7; i++) { const x = -70 + i * 180; path(`M${x} 1520 V1250 L${x + 74} 1190 L${x + 148} 1250 V1520Z`, '#fffdf4', C.ink, 14); } line('M-100 1330 H1200', C.ink, 32); line('M-100 1330 H1200', '#fffdf4', 13);
          parcel(540, 1300 - 26 * abs(sin(t * 6)) * (won ? 1 : .2), .62, 0, {text: won ? 'FRI FRAKT' : t > lim ? '499 kr' : '? kr'});
          if (won) party(t - ship, 540, 1000);
          vignette(.4);
        }],
        [fin, () => {
          gate(t, 260 * t); const inn = 500 * (1 - rise(t, fin, 13, 7)), step = sin(t * 9);
          const walk = o => [0, PI].map((p, i) => [(i ? 48 : -48) + 52 * cos(t * 9 + p + o), 312 - 40 * max(0, sin(t * 9 + p + o)), 0]);
          hero({t: t + 1, x: 800, y: 1130 + inn - 12 * abs(step), s: .84, tilt: .05 * step, turn: .2, feet: walk(1), left: [-190, 10, -.4], right: [190, 90, .2], front: () => granny(.05 * step, .2, {shades: true})});
          hero({t, x: 330, y: 1140 + inn - 12 * abs(cos(t * 9)), s: .96, tilt: .07 * sin(t * 6.4), turn: .2, wink: pulse(t, home + .3, .2), feet: walk(0), left: [-216, -190 + 24 * sin(t * 13), -1], right: [200, -10, .5]});
          for (let i = 0; i < 5; i++) star(180 + 200 * i + 40 * sin(t * 20 + i), 1450 + 16 * hash(i), 24, C.yellow, t + i);
          vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Fotakutten');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HJELP!', 540, 348, 168, {fill: C.yellow, rot: -.03}); slam(t, t < rink ? -.35 : rink, t < rink ? 'JEG FÅR IKKE BREMSET' : 'SKØYTEBANE?!', 540, 486, t < rink ? 92 : 130); }],
        [gran, () => { slam(t, gran, t < spikes ? 'MORMOR, DA?' : 'HUN HAR BRODDER!', 540, 400, t < spikes ? 138 : 110, {fill: C.yellow}); }],
        [price, () => { slam(t, price, 'BRODDER', 540, 400, 190, {fill: C.yellow}); note('Frakt kommer i tillegg på små ordrer'); }],
        [cash, () => { slam(t, cash, t < pay ? 'OG NÅ ...' : '19 % TILBAKE', 540, 400, 142, {fill: C.yellow}); note('Tidsbegrenset sats via Sparebørsen · når kjøpet er godkjent'); }],
        [tip, () => { slam(t, tip, 'SPØR NABOEN', 540, 380, 138, {fill: C.yellow}); slam(t, ship, 'gratis frakt fra 499 kr', 540, 500, 76); }],
        [fin, () => outro(t, fin, bio, 'KOM DEG HEL HJEM', '19 % tilbake på brodder', {size: 112, small: 74})],
      ]);
    },
  };
}});
