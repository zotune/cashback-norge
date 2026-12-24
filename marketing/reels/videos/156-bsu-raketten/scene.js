// 156 · BSU before New Year's Eve. The rate, the limit and the conditions are Skatteetaten's for 2026 (script.json).
function fyrverk(u, x, y, r, col, n = 16) {
  if (u < 0 || u > 1.15) return;
  const k = 1 - exp(-5 * u);
  layer(x, y + 60 * u * u, () => { glow(0, 0, r * k * 1.2, col + '70'); for (let i = 0; i < n; i++) { const a = i * tau / n, q = r * k * (i % 2 ? .72 : 1); line(`M${q * .4 * cos(a)} ${q * .4 * sin(a)} L${q * cos(a)} ${q * sin(a)}`, col, 13); oval(q * 1.1 * cos(a), q * 1.1 * sin(a), 11, 11, '#fff'); } }, 0, 1, 1, 1 - ease(u, .55, 1.15));
}
function nyttaar(t, {drop = 0, busy = 1} = {}) {
  box(-200, -200, 1480, 2320, 0, down(0, 1500, '#060a2a', '#1b2a78', '#5b3fb0')); for (let i = 0; i < 46; i++) star(1180 * hash(i) - 50, 1150 * hash(i + 90), 6 + 10 * hash(i + 200) * (.6 + .4 * sin(t * 4 + i)), '#ffffffd0', i);
  if (busy) for (let i = 0; i < 5; i++) { const p = t * .85 + hash(i + 5) * 1.6 + .3, n = Math.floor(p / 1.6), u = p % 1.6; fyrverk(u, 90 + 900 * hash(i * 3 + n * 17), 600 + 420 * hash(i * 7 + n * 5), 150 + 80 * hash(i + n), [C.yellow, C.mint, C.red, '#6ec6ff', C.orange][(i + n) % 5]); }
  layer(0, drop, () => { for (let i = 0; i < 9; i++) { const h = 150 + 240 * hash(i + 31), x = -60 + i * 136; box(x, 1480 - h, 142, h + 700, 6, i % 2 ? '#111a4c' : '#0b1238', C.ink, 9); for (let j = 0; j < h / 66 - 1; j++) for (const m of [26, 82]) box(x + m, 1510 - h + j * 62, 32, 34, 4, hash(i * 9 + j * 3 + m) > .4 ? '#ffd873' : '#26327a'); } });
}
function penger(x, y, s, rot, text = '2 750 kr') { layer(x, y, () => { for (let i = 2; i >= 0; i--) box(-150 + i * 9, -78 - i * 13, 300, 156, 16, i ? '#8fe3b6' : '#c9f7dc', C.ink, 11); box(-128, -56, 256, 112, 10, null, '#0fae6b', 7); flat(text, 0, 4, 74, C.deep, {width: 230}); }, rot, s); }
// Points up. The money is taped to the body.
function rakett(x, y, s, rot, t, {lit = 0, cash = true} = {}) {
  layer(x, y, () => {
    line('M46 60 V470', C.ink, 32); line('M46 60 V470', '#c98a4a', 15);
    if (lit) for (const [w, h, c] of [[92, 330, C.red], [64, 240, C.orange], [36, 150, '#fff3a6']]) path(`M${-w} 216 Q${-w * .8} ${216 + h * .5} ${20 * sin(t * 40)} ${216 + h * (.86 + .2 * sin(t * 53))} Q${w * .8} ${216 + h * .5} ${w} 216Z`, c, w > 90 ? C.ink : null, 13);
    ctx.save(); const p = new Path2D(); p.roundRect(-96, -240, 192, 460, 20); ctx.clip(p); box(-96, -240, 192, 460, 0, C.red); for (let i = -2; i < 5; i++) path(`M-110 ${-200 + i * 130} L110 ${-290 + i * 130} v62 L-110 ${-138 + i * 130}Z`, '#fff'); ctx.restore();
    box(-96, -240, 192, 460, 20, null, C.ink, 15); path('M-124 -232 L0 -410 L124 -232Z', C.yellow, C.ink, 15); line('M-60 -262 L-10 -340', '#ffffffc0', 14);
    if (cash) { penger(0, -66, 1.16, -.06); for (const v of [-128, -14]) box(-196, v, 392, 24, 6, '#c9d2e6', C.ink, 7); }
  }, rot, s);
}
function husbank(x, y, s, t, {level = 0, happy = 0, hat = 0} = {}) {
  layer(x, y, () => {
    box(-220, -150, 440, 400, 26, '#ff8fb8', C.ink, 17); ctx.save(); const p = new Path2D(); p.roundRect(-212, -142, 424, 384, 20); ctx.clip(p); box(-212, 242 - 384 * level, 424, 400, 0, '#ffd83b80'); ctx.restore();
    path('M-280 -130 L0 -360 L280 -130Z', C.wine, C.ink, 17); box(-86, -262, 172, 34, 15, C.ink);
    eyes(0, -40, 92, 50, .5 * sin(t * 3), {shut: happy}); oval(0, 74, 92, 58, '#ff5f98', C.ink, 13); for (const m of [-34, 34]) oval(m, 74, 14, 22, C.ink); flat('BSU', 0, 192, 84, C.wine, {width: 300});
    if (hat) layer(0, -350, () => { path('M-70 20 L0 -170 L70 20Z', C.mint, C.ink, 13); for (const [a, b] of [[-20, -20], [20, -50], [0, -100]]) oval(a, b, 12, 12, C.red); oval(0, -176, 24, 24, C.yellow, C.ink, 9); }, .06 * sin(t * 6));
  }, .02 * sin(t * 6), s);
}
turbo({score: 'turbo-0', build({at, duration}) {
  const gone = at('hook', 1), eve = at('hook', 3), rule = at('rule'), age = at('rule', 2), max1 = at('rule', 7), back = at('back'), ten = at('back', 4), tax = at('back', 9), cond = at('cond'), own = at('cond', 4), none = at('cond', 7), clock = at('clock'), dead = at('clock', 5), shut = at('clock', 10), early = at('clock', 11), fin = at('end'), who = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, rule], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .8}, {t: gone, power: 44, flash: .5}, {t: eve, power: 40, flash: .6}, {t: rule, power: 14, flash: .4}, {t: age, power: 30}, {t: max1, power: 36, flash: .3}, {t: back, power: 14, flash: .4}, {t: ten, power: 34}, {t: tax, power: 50, flash: .4}, {t: cond, power: 14, flash: .4}, {t: own, power: 40}, {t: none, power: 40}, {t: clock, power: 14, flash: .4}, {t: dead, power: 28}, {t: early, power: 70, flash: .7}, {t: fin, power: 24, flash: .5}, {t: who, power: 26, flash: .3}],
    sfx: [[0, 'punch', 1.1], [.15, 'buzz', .4], [gone, 'rocket', 1.3], [eve, 'boom', 1.1], [eve + .1, 'horn', .6], [rule, 'swing', .6], [age, 'pop', 1], [max1 - .3, 'coins', .8], [max1, 'kaching', .9], [back, 'swing', .6], [ten, 'pop', 1.1], [tax, 'kaching', 1.1], [cond, 'scratch', .9], [own, 'buzz', .9], [none, 'buzz', .9], [clock, 'whoosh', 1], [dead, 'bell', .8], [shut, 'slide', .9], [early, 'press', 1.2], [early + .05, 'punch', 1.1], [fin, 'rocket', .8], [who, 'horn', .8], [who + .1, 'boom', .6]],
    camera: t => t < rule ? {zoom: 1.02 + .16 * exp(-6 * t) + .06 * exp(-5 * abs(t - gone)), rot: .012 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          const u = max(0, t - gone), up = 420 * u * u; nyttaar(t, {drop: up * 1.7});
          if (u > 0) for (let i = 0; i < 16; i++) { const a = u - i * .05; if (a > 0) oval(700 - 44 * i * .6 + 40 * hash(i + 3), 1330 + i * 56 + 260 * a, 70 + 130 * a, 60 + 110 * a, `rgba(255,255,255,${max(0, .85 - a * .9)})`); }
          const rx = 690 + 10 * sin(t * 34) * (u > 0 ? 1 : .3), ry = 1010 - 90 * ease(t, gone, gone + 1.4);
          if (!u) { const f = clamp(t / gone); line(`M730 1440 Q820 1500 ${900 - 60 * f} 1400`, '#e9d8b0', 12); star(mix(940, 740, f), mix(1370, 1440, f), 60 + 20 * sin(t * 50), C.yellow, t * 9); star(mix(940, 740, f), mix(1370, 1440, f), 34, '#fff', -t * 9); }
          hero({t, x: rx - 330 + 20 * u, y: ry + 150 + 90 * ease(t, gone, gone + .5), s: .92, rot: .5 * ease(t, gone, gone + .35) + .05 * sin(t * 13), bulge: 1, look: .8, tilt: -.1 + .06 * sin(t * 17), feet: run(t, u ? 24 : 12), left: [150, 120, .4], right: [240, 60, .5]});
          rakett(rx, ry, .98, .13 + .02 * sin(t * 30), t, {lit: u > 0});
          paw(rx - 84, ry + 100, .3, 1.05); paw(rx - 66, ry + 206, .3, 1.05);
          vignette(.5);
        }],
        [rule, () => {
          stage(t, 'pink', {floor: 1490}); const inn = 600 * (1 - rise(t, rule)), lv = ease(t, max1 - .3, max1 + .9);
          husbank(720, 1200 + inn, 1.02, t, {level: .9 * lv, happy: t > max1 + .3 ? 1 : 0});
          if (t > max1 - .3) for (let i = 0; i < 9; i++) { const v = ((t - max1 + .3) * 1.5 + i * .19) % 1.7; if (v < 1) layer(720 + 90 * sin(i * 4) * (1 - v), 620 + 330 * v * v, () => coin(t * 9 + i, 40)); }
          hero({t, x: 200, y: 1190 + inn, s: .84, turn: .4, look: .8, tilt: .06 * sin(t * 7), wink: pulse(t, max1 + .5, .18), feet: stand(), left: [-160, 60, -.2], right: [220, -150 + 24 * sin(t * 12), .6]});
          badge(230, 730, 158 * rise(t, age), -.1 + .04 * sin(t * 5), C.yellow, () => { flat('UNDER', 0, -52, 62, C.ink); flat('34 år', 0, 26, 92, C.red, {width: 250}); });
          vignette(.35);
        }],
        [back, () => {
          stage(t, 'green', {floor: 1490});
          for (let i = 0; i < 12; i++) { const v = (t * .5 + hash(i)) % 1; penger(1080 * hash(i + 40), 560 + 1000 * v, .34, 2 * sin(t * 2 + i), '100 kr'); }
          row(t, back, 720, 770, 'Du setter inn', '27 500 kr', {w: 610}); if (t > ten - .05) layer(720, 940, () => pill('10 %', 0, 0, 84, {rot: -.04, s: rise(t, ten)})); row(t, tax, 720, 1110, 'Mindre skatt', '2 750 kr', {on: true, w: 610, size: 126});
          husbank(850, 1370, .46, t, {level: 1, happy: 1});
          hero({t, x: 200, y: 1190, s: .84, tilt: .07 * sin(t * 8), bulge: t > tax && t < tax + .5 ? 1 : 0, wink: pulse(t, tax + .8, .18), feet: stand(), ...(t > tax ? cheer(t, 210, 200) : {left: [-160, 80, -.2], right: [200, 10, .4]})});
          coins(t - tax, 720, 1100, 30); vignette(.35);
        }],
        [cond, () => {
          stage(t, 'orange', {floor: 1490}); const kryss = (x, y, v) => { if (t > v - .05) layer(x, y, () => { for (const [c, w] of [[C.ink, 74], [C.red, 44]]) line('M-110 -110 L110 110 M110 -110 L-110 110', c, w); }, 0, rise(t, v, 18, 8)); };
          card(720, 830, 600, 330, () => { path('M-250 30 L-150 -70 L-50 30 V120 H-250Z', C.red, C.ink, 12); box(-172, 50, 44, 70, 5, C.yellow, C.ink, 8); flat('Eier bolig', 122, 20, 66, C.ink, {width: 300}); }, {s: rise(t, cond), rot: -.03}); kryss(570, 850, own);
          card(720, 1200, 600, 330, () => { box(-240, -120, 170, 240, 12, '#dfe6f2', C.ink, 11); flat('SKATT', -155, -70, 44, C.ink); flat('0', -155, 40, 130, C.ink); flat('Betaler', 122, -24, 62, C.ink, {width: 300}); flat('ikke skatt', 122, 44, 62, C.ink, {width: 300}); }, {s: rise(t, cond + .12), rot: .03}); kryss(570, 1200, none);
          hero({t, x: 185, y: 1190, s: .84, turn: .3, look: .8, tilt: .08 * sin(t * 5), mad: .3, feet: stand(), left: [-180, 0, -1.1], right: [180, 0, 1.1]});
          vignette(.4);
        }],
        [clock, () => {
          // The bank pulls the shutter down before midnight.
          nyttaar(t, {busy: 0}); ground(1490, '#26306a'); const inn = 500 * (1 - rise(t, clock)), sh = t < shut ? .12 : mix(.12, 1, pow(clamp((t - shut) / (early - shut)), 2)), slam2 = t > early;
          layer(690, 1130 + inn, () => {
            box(-330, -210, 660, 580, 0, '#dfe6f2', C.ink, 17); path('M-380 -210 L0 -430 L380 -210Z', '#c9d2e6', C.ink, 17); flat('BANK', 0, -160, 78, C.ink);
            oval(0, -296, 74, 74, '#fff', C.ink, 13); const a = -.5 + .5 * ease(t, clock, dead + .3); layer(0, -296, () => line('M0 6 V-54', C.red, 11), a); layer(0, -296, () => line('M0 6 V-36', C.ink, 14), a / 12);
            for (const m of [-1, 1]) for (const k of [270, 200]) { box(m * k - 27, -110, 54, 470, 8, '#fff', C.ink, 11); }
            ctx.save(); const p = new Path2D(); p.rect(-150, -100, 300, 470); ctx.clip(p); box(-150, -100, 300, 470, 0, '#ffd873'); box(-150, -100, 300, 470 * sh, 0, '#8c9bbd'); for (let i = 0; i < 12; i++) line(`M-150 ${-100 + 470 * sh - i * 40} H150`, C.ink, 7); ctx.restore(); box(-150, -100, 300, 470, 0, null, C.ink, 13);
          }, slam2 ? .02 * sin(t * 40) * exp(-3 * (t - early)) : 0);
          if (slam2) stamp(t, early, 'STENGT', 690, 1190, 120, {rot: -.1, width: 440});
          const run1 = ease(t, clock, shut), x = mix(60, 200, run1);
          hero({t, x, y: 1200, s: .84, turn: .5, look: .9, bulge: slam2 ? 1 : 0, tilt: slam2 ? -.12 : .06 * sin(t * 16), rot: slam2 ? 0 : .08, feet: slam2 ? stand() : run(t, 20), left: slam2 ? [-150, -190, -.6] : [-150, 60, -.4], right: slam2 ? [150, -190, .6] : [180, 40, .4]});
          if (!slam2) penger(x + 170, 1250, .62, .1 * sin(t * 20)); else penger(x + 100, 1440, .62, .3);
          if (slam2) spray(t - early, 690, 1480, 16, {speed: 900, up: 300, seed: 12, draw: () => oval(0, 0, 20, 20, '#c9d2e6', C.ink, 6)});
          vignette(.5);
        }],
        [fin, () => {
          nyttaar(t); ground(1490, '#26306a'); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 18 * abs(sin(t * 6.7)), u = t - fin;
          if (u < 1.3) rakett(930 + 40 * u, 1300 - 900 * u * u, .5, .06, t, {lit: 1, cash: false}); fyrverk(t - who, 820, 700, 270, C.yellow, 22); fyrverk(t - who - .25, 300, 730, 220, C.mint, 20); fyrverk(t - who - .6, 700, 840, 230, C.red, 20);
          husbank(760, 1230 + inn - hop, .86, t, {level: 1, happy: 1, hat: 1});
          hero({t, x: 290, y: 1180 + inn - hop, s: .94, tilt: .07 * sin(t * 6.7), wink: pulse(t, who + .4, .2), feet: stand(), left: [-196, -190 + 24 * sin(t * 13), -.8], right: [170, 60, .2], front: () => layer(120, 110, () => penger(0, 0, .74, -.08))});
          vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, '2 750 KR', 540, 340, 196, {fill: C.yellow, rot: -.02}); slam(t, gone, t < eve ? 'FORSVINNER!' : 'på nyttårsaften', 540, 490, t < eve ? 120 : 98); }],
        [rule, () => { slam(t, rule, 'BSU', 540, 330, 170, {fill: C.yellow}); slam(t, max1, 'opptil 27 500 kr i året', 540, 466, 76); }],
        [back, () => { slam(t, back, '10 % TILBAKE', 540, 350, 136, {fill: C.yellow}); slam(t, tax, 'på skatten', 540, 476, 90); }],
        [cond, () => { slam(t, cond, 'IKKE HVIS DU ...', 540, 420, 124, {fill: C.yellow}); }],
        [clock, () => { slam(t, clock, 'FØR NYTTÅR!', 540, 350, 150, {fill: C.yellow}); slam(t, early, 'Sjekk fristen i dag', 540, 480, 86); }],
        [fin, () => { slam(t, fin, 'SEND DENNE', 540, 350, 160, {fill: C.yellow, rot: -.02}); slam(t, who, 'til en under 34', 540, 482, 96); pill('cashbacknorge.no', 508, 1596, 42, {bg: C.ink, ink: C.paper, edge: C.paper}); }],
      ]);
      if (t < fin) note('Regler for 2026 fra Skatteetaten');
    },
  };
}});
