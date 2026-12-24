// 163 · A made-up star says her name. Prices and refund are memmo.me's, the rate is Sparebørsen's (script.json).
// The celebrity is invented: a golden star with sunglasses.
function stjerne(x, y, s, t, {open = 0, col = C.yellow, prop = '', arms = [40, 40], tilt = 0, shades = 1, shut = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) { line(`M${m * 70} 170 L${m * 90} 300`, C.ink, 66); line(`M${m * 70} 170 L${m * 90} 290`, '#5a1fc4', 40); oval(m * 108, 310, 66, 32, '#fff', C.ink, 13); const up = -arms[m > 0 ? 1 : 0]; line(`M${m * 170} 10 Q${m * 270} ${up * .3} ${m * 280} ${up}`, C.ink, 60); line(`M${m * 170} 10 Q${m * 270} ${up * .3} ${m * 280} ${up}`, col, 36); oval(m * 280, up, 40, 40, '#fff', C.ink, 12); }
    let d = ''; for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 146 : 266; d += (i ? 'L' : 'M') + r * cos(a) + ' ' + r * sin(a); } const p = new Path2D(d + 'Z'); ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 56; ctx.stroke(p); ctx.strokeStyle = col; ctx.lineWidth = 26; ctx.stroke(p); ctx.fillStyle = radial(-40, -80, 320, '#fff6b8', col); ctx.fill(p); ctx.lineJoin = 'miter';
    if (shades) { path('M-128 -52 H128 L112 26 H26 L0 -10 L-26 26 H-112Z', '#0b0f20', C.ink, 12); line('M-94 -34 L-68 4 M40 -34 L66 4', '#ffffffa0', 12); } else eyes(0, -14, 56, 36, 0, {shut});
    if (open > .05) path(`M-58 64 Q0 ${54 - 10 * open} 58 64 Q${50} ${70 + 100 * open} 0 ${74 + 100 * open} Q-50 ${70 + 100 * open} -58 64Z`, C.wine, C.ink, 12); else path('M-54 62 Q0 108 54 62', null, C.ink, 13);
    if (prop === 'gitar') layer(40, 150, () => { box(60, -22, 250, 34, 8, '#7a3a14', C.ink, 11); path('M-130 0 C-150 -90 -40 -90 0 -50 C40 -90 110 -60 100 0 C110 70 40 90 0 54 C-40 90 -150 90 -130 0Z', C.red, C.ink, 14); oval(0, 0, 28, 28, C.ink); }, -.4);
    if (prop === 'kokk') { path('M-110 -190 C-190 -230 -150 -340 -70 -310 C-50 -390 50 -390 70 -310 C150 -340 190 -230 110 -190 V-130 H-110Z', '#fff', C.ink, 14); line('M-60 -160 V-210 M0 -160 V-220 M60 -160 V-210', '#c3ccda', 8); }
    if (prop === 'sport') { box(-170, -124, 340, 56, 16, C.red, C.ink, 12); box(-60, -110, 120, 28, 6, '#fff'); oval(290, -arms[1] - 70, 60, 60, '#fff', C.ink, 13); path(`M262 ${-arms[1] - 80} l28 -22 l28 22 l-12 32 h-34Z`, C.ink); }
  }, tilt, s);
}
function ropert(x, y, s, rot, t) { layer(x, y, () => { path('M-60 -50 L190 -170 V170 L-60 50Z', C.red, C.ink, 16); box(-140, -56, 90, 112, 24, '#fff', C.ink, 14); path('M-70 50 L-40 150 H0 L-20 60Z', '#8c0c28', C.ink, 12); oval(190, 0, 40, 172, '#ff8a9a', C.ink, 14); }, rot, s); }
// Mother-in-law: glasses, perm, handbag. blow: hair and scarf fly back.
function svigermor(x, y, s, t, {blow = 0, love = 0, happy = 0, arms = 0, tilt = 0} = {}) {
  layer(x, y, () => {
    path('M-170 340 C-190 120 -90 60 0 60 C90 60 190 120 170 340Z', '#c2277a', C.ink, 16); for (let i = 0; i < 9; i++) star(-110 + (i % 3) * 110 + 20 * (Math.floor(i / 3) % 2), 170 + Math.floor(i / 3) * 62, 20, '#ffd6ec');
    for (const m of [-1, 1]) { const up = arms ? -150 + 24 * sin(t * 13 + m) : 220; line(`M${m * 130} 140 Q${m * 240} ${130 + (up - 130) * .3} ${m * (arms ? 210 : 186)} ${up}`, C.ink, 60); line(`M${m * 130} 140 Q${m * 240} ${130 + (up - 130) * .3} ${m * (arms ? 210 : 186)} ${up}`, '#c2277a', 36); oval(m * (arms ? 210 : 186), up, 38, 38, '#f7c9a5', C.ink, 11); }
    if (!arms) { box(130, 236, 130, 96, 18, '#1457e6', C.ink, 13); path('M154 236 Q194 170 236 236', null, C.ink, 12); }
    layer(0, -70, () => {
      for (const [a, b, r] of [[-130, -60, 74], [-80, -140, 80], [10, -170, 86], [100, -130, 78], [146, -40, 70], [-140, 30, 56], [150, 40, 54]]) oval(a + blow * (90 + 40 * hash(a + 300)) * (1 + .12 * sin(t * 40 + a)), b - blow * 20, r * (1 + .3 * blow), r * (1 - .2 * blow), '#b9a3e6', C.ink, 13);
      path('M-140 -30 C-150 -140 150 -140 140 -30 C150 110 70 150 0 150 C-70 150 -150 110 -140 -30Z', '#f7c9a5', C.ink, 15); for (const m of [-90, 90]) oval(m, 60, 28, 20, '#ff8fb8a0');
      if (love) for (const m of [-60, 60]) heart(m, 0, .34 * (1 + .12 * sin(t * 14)), 0); else { eyes(0, -6, 60, 40, -.4, {shut: happy}); for (const m of [-60, 60]) oval(m, -6, 56, 54, '#ffffff20', C.red, 12); }
      if (blow || love || happy) path('M-46 84 Q0 74 46 84 Q36 136 0 136 Q-36 136 -46 84Z', C.wine, C.ink, 11); else path('M-34 96 Q0 84 34 96', null, C.ink, 11);
      for (const m of [-146, 146]) oval(m, 62, 14, 20, C.yellow, C.ink, 8);
    }, tilt + .03 * sin(t * 6) + .1 * blow);
  }, 0, s);
}
function scene2(t) { box(-200, -200, 1480, 2320, 0, down(0, 1500, '#3a0f5e', '#8f2bb8')); for (let i = 0; i < 4; i++) { const a = -.5 + i * .33 + .14 * sin(t * 2 + i); layer(180 + i * 240, -120, () => path('M-40 0 H40 L230 1750 H-230Z', '#fff3a628'), a); } for (let i = 0; i < 30; i++) star(1080 * hash(i), 560 + 780 * hash(i + 60), 8 + 14 * abs(sin(t * 5 + i)), '#ffe9a0', t); ground(1490, '#2a0a45'); }
turbo({score: 'turbo-0', build({at, duration}) {
  const yell = at('hook', 2), name = at('hook', 5), how = at('how'), vid = at('how', 5), her = at('how', 7), price = at('price'), n300 = at('price', 6), cash = at('cash'), pct = at('cash', 5), ref = at('refund'), no = at('refund', 2), money = at('refund', 5), fin = at('end'), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, how], [fin, duration]],
    hits: [{t: .02, power: 28, flash: .8}, {t: yell, power: 50, flash: .4}, {t: name, power: 70, flash: .6}, {t: how, power: 14, flash: .4}, {t: vid, power: 24}, {t: her, power: 26}, {t: price, power: 14, flash: .4}, {t: n300, power: 46, flash: .4}, {t: cash, power: 14, flash: .4}, {t: pct, power: 50, flash: .5}, {t: ref, power: 14, flash: .4}, {t: no, power: 50, flash: .3}, {t: money, power: 40, flash: .3}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'horn', 1.1], [yell, 'punch', 1.1], [name, 'boom', 1.1], [name, 'horn', 1], [how, 'swing', .6], [vid, 'ding', .9], [her, 'pop', 1], [price, 'swing', .6], [price + .3, 'pop', .9], [price + .5, 'pop', .9], [n300, 'kaching', 1], [cash, 'swing', .6], [pct, 'coins', 1.1], [pct, 'punch', .9], [ref, 'swing', .6], [no, 'buzz', 1.1], [money, 'kaching', 1.1], [fin, 'bell', .9], [fin + .1, 'horn', .7], [bio, 'ding', .8]],
    camera: t => t < how ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-5 * abs(t - name)), rot: .014 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          scene2(t); const y = t > yell ? 1 : 0, b = y * (.75 + .25 * sin(t * 50));
          for (let i = 0; i < 4; i++) { const v = (t * 1.8 + i / 4) % 1; if (y) path(`M${560 + 330 * v} ${930 - 130 * v} Q${640 + 380 * v} 980 ${560 + 330 * v} ${1050 + 130 * v}`, null, `rgba(255,216,59,${1 - v})`, 34); }
          stjerne(250, 1110, .98, t, {open: y ? .6 + .4 * abs(sin(t * 16)) : .2, arms: [120, -20], tilt: -.05 + .04 * sin(t * 9)}); ropert(500, 1010, .86, .04 * sin(t * 30) * y, t);
          svigermor(860, 1130 + 6 * sin(t * 40) * y, .98, t, {blow: b});
          hero({t, x: 560, y: 1390, s: .5, bulge: y, look: .7, tilt: .06 * sin(t * 10), feet: null, left: [-205, -130, -.6], right: [205, -130, .6]});
          if (t > name - .05) card(560, 720, 820, 210, () => flat('BERIIIIIT!', 0, 6, 170, C.red, {width: 750}), {s: rise(t, name, 20, 6) * (1 + .03 * sin(t * 40)), rot: -.05});
          vignette(.4);
        }],
        [how, () => {
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, how));
          phone(680, 1050 + inn, 1.12, .02 * sin(t * 5), () => {
            box(-254, -406, 508, 828, 0, down(-406, 422, '#5a1fc4', '#e5287d')); stjerne(0, 40, .74, t, {open: .3 + .6 * abs(sin(t * 13)), arms: [130 + 30 * sin(t * 12), 40]});
            box(-224, -296, 150, 56, 28, C.red, C.ink, 7); flat('● REC', -150, -267, 34, '#fff'); if (t > vid) { box(-214, 300, 428, 16, 8, '#ffffff60'); box(-214, 300, 428 * clamp((t - vid) / 1.2), 16, 8, '#fff'); }
            if (t > her - .05) card(0, 232, 440, 110, () => flat('Kjære Berit ...', 0, 4, 60, C.ink, {width: 390}), {s: rise(t, her), r: 24});
          });
          svigermor(190, 1200 + inn, .8, t, {love: t > her ? 1 : 0, happy: 1, arms: t > her ? 1 : 0}); vignette(.35);
        }],
        [price, () => {
          stage(t, 'orange', {floor: 1490});
          [['gitar', '#6ec6ff', 'Artisten'], ['kokk', '#ff9dc6', 'Kokken'], ['sport', C.mint, 'Sporty']].forEach(([p, c, n], i) => { const v = price + i * .2, on = t > n300 && i === 1; card(200 + i * 340, 900, 310, 480, () => { ctx.save(); const q = new Path2D(); q.roundRect(-142, -226, 284, 330, 26); ctx.clip(q); box(-142, -226, 284, 330, 0, ['#5a1fc4', '#0f8be0', '#c50f2f'][i]); stjerne(0, i === 1 ? -20 : -60, .42, t + i, {prop: p, col: c, open: abs(sin(t * 6 + i)) * .5, arms: [60, 60 + 40 * sin(t * 9 + i)], shades: i !== 1}); ctx.restore(); flat(n, 0, 168, 60, C.ink, {width: 270}); }, {s: rise(t, v) * (on ? 1.08 : 1), rot: .04 * sin(t * 4 + i), fill: on ? C.yellow : C.paper}); });
          hero({t, x: 250, y: 1340, s: .62, look: .9 * sin(t * 3), tilt: .07 * sin(t * 7), wink: pulse(t, n300 + .4, .18), feet: null, left: [-200, -40 - 30 * sin(t * 6), -.6], right: [200, -40 + 30 * sin(t * 6), .6]}); box(-200, 1470, 1480, 800, 0, '#7a2f00', C.ink, 12);
          if (t > n300 - .05) layer(710, 1310, () => pill('under 300 kr', 0, 0, 78, {rot: -.05, s: rise(t, n300)})); vignette(.35);
        }],
        [cash, () => {
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), w = t > pct;
          stjerne(790, 1300 + inn, .56, t, {arms: w ? [170, 170 + 20 * sin(t * 12)] : [20, 20], open: w ? .6 : 0});
          badge(700, 850, 226 * rise(t, w ? pct : cash), .05 * sin(t * 4), w ? C.mint : C.paper, () => { if (w) { flat('14,3 %', 0, -26, 132, C.ink, {width: 376}); flat('tilbake', 0, 72, 64, C.ink); } else flat('+', 0, 4, 270, C.violet); });
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), bulge: w && t < pct + .5 ? 1 : 0, feet: stand(), ...(w ? cheer(t, 200, 200) : {left: [-160, 80, -.2], right: [210, 0, .4]})});
          coins(t - pct, 700, 900, 34); vignette(.35);
        }],
        [ref, () => {
          const n = t > no, m = t > money; stage(t, m ? 'green' : n ? 'red' : 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, ref));
          stjerne(750, 1130 + inn, .96, t, {arms: n ? [-10, 170] : [30, 30], tilt: n ? .16 * sin(t * 14) : 0, open: n && !m ? .4 : 0, shades: 1});
          if (n) card(690, 740, 440, 180, () => flat('NEI TAKK', 0, 4, 88, C.red, {width: 390}), {s: rise(t, no), rot: -.05});
          if (m) for (let i = 0; i < 9; i++) { const v = ((t - money) * 1.5 + i / 9) % 1; layer(mix(740, 260, v), 1190 - 300 * sin(v * PI) + 20 * sin(i * 5), () => { box(-82, -44, 164, 88, 10, '#c9f7dc', C.ink, 10); flat('100', 0, 2, 50, C.deep); }, 4 * v + i); }
          hero({t, x: 195, y: 1190 + inn, s: .86, turn: .4, look: .8, bulge: n && !m ? .9 : 0, tilt: .06 * sin(t * 8), wink: pulse(t, money + .4, .16), feet: stand(), ...(m ? cheer(t, 190, 204) : {left: [-160, 80, -.2], right: [200, 20, .4]})});
          vignette(.35);
        }],
        [fin, () => {
          scene2(t); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 18 * abs(sin(t * 6.7));
          stjerne(890, 960 + inn, .56, t, {arms: [150, 150 + 24 * sin(t * 12)], open: .6}); svigermor(720, 1170 + inn - hop, .9, t, {love: 1, arms: 1});
          hero({t, x: 290, y: 1170 + inn - hop, s: .94, tilt: .07 * sin(t * 6.7), wink: pulse(t, fin + .8, .2), feet: stand(), left: [-196, -190 + 24 * sin(t * 13), -.8], right: [214, 40, .3]});
          for (let i = 0; i < 9; i++) { const v = (t * .5 + hash(i)) % 1; heart(420 + 560 * hash(i + 20), 1150 - 560 * v, .22 * (1 - v * .4), .3 * sin(t * 3 + i), i % 2 ? C.red : '#ff8fb8'); } party(t - fin, 540, 1000); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Memmo');
      cut(t, [
        [-1, () => { slam(t, -.4, 'EN KJENDIS ROPER', 540, 350, 122, {fill: C.yellow, rot: -.02}); slam(t, name, 'på svigermor!', 540, 474, 110); }],
        [how, () => { slam(t, how, 'VIDEO BARE', 540, 356, 150, {fill: C.yellow}); slam(t, her, 'til henne', 540, 484, 100); }],
        [price, () => { slam(t, price, 'DU VELGER HVEM', 540, 390, 126, {fill: C.yellow}); note('Kjendisene setter prisen selv. Lest 24.12.2026'); }],
        [cash, () => { slam(t, t < pct ? cash : pct, t < pct ? 'OG SÅ ...' : 'FÅ 14,3 %', 540, 390, 156, {fill: C.yellow}); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [ref, () => { slam(t, t < money ? ref : money, t < money ? 'HVA OM ...' : 'PENGENE TILBAKE', 540, 400, t < money ? 150 : 118, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'VINN SVIGERMOR', 'Få 14,3 % tilbake', {size: 128, small: 88})],
      ]);
    },
  };
}});
