// 167 · The sofa was smaller than expected. The rate is Sparebørsen's (script.json).
function sofa(x, y, s, rot = 0, col = '#e9213f', hi = '#ff5f74') {
  layer(x, y, () => {
    for (const m of [-190, 190]) line(`M${m} 120 V160`, C.ink, 30); path('M-220 20 V-130 Q-220 -180 -170 -180 H170 Q220 -180 220 -130 V20Z', col, C.ink, 15); line('M0 -170 V-10', C.ink, 9);
    box(-210, -20, 206, 110, 26, hi, C.ink, 13); box(4, -20, 206, 110, 26, hi, C.ink, 13); box(-230, 70, 460, 66, 18, col, C.ink, 14); for (const m of [-1, 1]) box(m * 236 - 44, -80, 88, 216, 36, col, C.ink, 14); line('M-190 -150 H-60', '#ffffff80', 13);
  }, rot, s);
}
function hamster(x, y, s, t, {pop = 0, look = 0, shades = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) oval(m * 58, 130, 34, 20, '#ffb8a0', C.ink, 9); oval(0, 50, 112, 98, '#f0a044', C.ink, 13); oval(0, 72, 74, 70, '#fff1d6');
    layer(0, -50, () => { for (const m of [-1, 1]) { oval(m * 76, -70, 36, 36, '#f0a044', C.ink, 11); oval(m * 76, -68, 17, 17, '#ff8fb8'); } path('M-128 20 C-134 -90 -60 -104 0 -104 C60 -104 134 -90 128 20 C122 80 60 92 0 92 C-60 92 -122 80 -128 20Z', '#f0a044', C.ink, 13); for (const m of [-1, 1]) oval(m * 66, 40, 58, 44, '#fff1d6'); eyes(0, -20, 50, 30, look); path('M-12 12 H12 L0 28Z', '#ff5f98', C.ink, 7); path(`M-20 34 Q0 ${46 + 14 * abs(sin(t * 12)) * (pop ? 1 : 0)} 20 34`, pop ? C.wine : null, C.ink, 8); box(-11, 36, 22, 24, 4, '#fff', C.ink, 6); if (shades) path('M-100 -46 H100 L82 14 H14 L0 -16 L-14 14 H-82Z', '#0b0f20', C.ink, 9); }, .05 * sin(t * 6));
    if (pop) { layer(76, 76, () => { path('M-50 -40 H50 L38 60 H-38Z', '#fff', C.ink, 10); for (const m of [-24, 8]) path(`M${m} -36 h16 l-3 90 h-12Z`, C.red); for (let i = 0; i < 6; i++) oval(-40 + i * 16, -46 - 10 * hash(i), 14, 13, '#ffe9a0', C.ink, 6); }, .08); for (let i = 0; i < 3; i++) { const v = (t * 1.6 + i / 3) % 1; oval(mix(70, 0, v), mix(20, -10, v) - 90 * sin(v * PI), 11, 10, '#ffe9a0', C.ink, 5); } for (const m of [-1, 1]) oval(m * 70, 70 - (m > 0 ? 0 : 20 * abs(sin(t * 8))), 22, 18, '#ffb8a0', C.ink, 8); } else for (const m of [-1, 1]) oval(m * 72, 60, 22, 18, '#ffb8a0', C.ink, 8);
  }, 0, s);
}
function tape(x, y, w, text, k = 1) { layer(x, y, () => { box(-w / 2, -36, w * k, 72, 8, C.yellow, C.ink, 12); for (let i = 1; i < w * k / 26; i++) line(`M${-w / 2 + i * 26} -34 v${i % 5 ? 22 : 40}`, C.ink, 5); box(-w / 2 - 64, -58, 96, 116, 20, C.red, C.ink, 13); if (k > .9) pill(text, 0, 84, 62, {bg: C.paper}); }); }
turbo({score: 'turbo-1', build({at, duration}) {
  const home = at('hook', 3), ham = at('hook', 8), why = at('why'), size = at('why', 4), tip = at('tip'), s1 = at('tip', 2), s2 = at('tip', 3), s3 = at('tip', 5), cash = at('cash'), pct = at('cash', 4), code = at('code'), stop = at('code', 8), fin = at('end'), happy = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: home, power: 40, flash: .4}, {t: ham, power: 64, flash: .6}, {t: why, power: 14, flash: .4}, {t: size, power: 54, flash: .5}, {t: tip, power: 14, flash: .4}, ...[s1, s2, s3].map(v => ({t: v, power: 30})), {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: code, power: 14, flash: .4}, {t: stop, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'scratch', 1], [0, 'punch', .9], [home, 'pop', 1.2], [home + .1, 'boing', .8], [ham - .3, 'swing', .8], [ham, 'boing', 1.2], [ham, 'punch', .9], [why, 'slide', 1], [size, 'horn', .9], [size, 'punch', .8], [tip, 'swing', .6], ...[s1, s2, s3].map(v => [v, 'click', 1.4]), ...[s1, s2, s3].map(v => [v + .04, 'pop', .9]), [cash, 'whoosh', .8], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [code, 'coins', .6], [stop, 'press', 1.2], [stop + .02, 'punch', 1.2], [stop + .2, 'buzz', .8], [fin, 'boing', .9], [happy, 'horn', .6], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - ham)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Big parcel, small sofa.
          stage(t, 'sky', {floor: 1490}); parcel(540, 1480, 1.5, 1); const u = rise(t, home, 15, 6), y = mix(1100, 905, u);
          hero({t, x: 540, y: 1150, s: 1.06, bulge: t > home ? 1 : 0, look: t > ham ? .7 : .2, tilt: .07 * sin(t * 10), feet: null, left: [-170, 40, -.2], right: [170, 40, .2]});
          parcel(540, 1660, 1.5, 0, {text: 'SOFA'});
          bang(t - ham, 540, 1230, 420, C.yellow, .4);
          if (t > home - .1) { layer(540, y + 340, () => { oval(0, 110, 150, 32, '#02051240'); sofa(0, 0, .46, .04 * sin(t * 9)); if (t > ham - .3) hamster(0, mix(-420, -26, ease(t, ham - .3, ham)), .56, t, {look: .2}); }, 0, 1.25); for (const m of [-1, 1]) paw(540 + m * 190, y + 440, -m * .5, 1.2); }
          vignette(.4);
        }],
        [why, () => {
          // The page said twenty centimetres all along.
          stage(t, 'red', {floor: 1490}); const inn = 500 * (1 - rise(t, why));
          card(690, 940 + inn, 640, 470, () => { sofa(0, -60, .72); flat('Sofa', -270, 130, 62, C.ink, {align: 'left'}); if (t > size - .05) { ctx.save(); ctx.setLineDash([900 * ease(t, size, size + .2), 2000]); oval(160, 182, 146, 54, null, C.red, 15); ctx.restore(); } flat('20 cm', 160, 184, t > size ? 86 : 34, t > size ? C.red : '#8c9bbd', {width: 240}); });
          tape(720, 1330 + inn, 500, '20 cm', ease(t, why + .2, size));
          hero({t, x: 185, y: 1190 + inn, s: .84, turn: .4, look: .8, bulge: t > size ? 1 : 0, tilt: .09 * sin(t * (t > size ? 16 : 6)), feet: stand(), left: t > size ? [-70, -210, -.6] : [-160, 80, -.2], right: t > size ? [150, -190, .6] : [200, 30, .4]}); vignette(.4);
        }],
        [tip, () => {
          stage(t, 'violet', {floor: 1490});
          for (const [i, [a, text]] of [[s1, 'Mål i cm'], [s2, 'Stjerner'], [s3, 'Kundebilder']].entries()) card(720, 790 + i * 232, 610, 200, () => {
            layer(-216, 0, () => { box(-68, -68, 136, 136, 26, [C.yellow, C.blue, C.orange][i], C.ink, 11); if (i === 0) { box(-52, -22, 104, 44, 6, C.paper, C.ink, 8); for (let k = 0; k < 4; k++) line(`M${-32 + k * 22} -20 v18`, C.ink, 6); } if (i === 1) star(0, 0, 60, C.yellow, .1 * sin(t * 6)); if (i === 2) { box(-46, -34, 92, 70, 12, '#1b2140', C.ink, 8); oval(0, 2, 25, 25, '#8fdcff', C.ink, 7); } });
            flat(text, 58, 4, 74, C.ink, {width: 370}); const k = rise(t, a + .12); if (t > a + .1) layer(256, -76, () => { oval(0, 0, 46, 46, C.green, C.ink, 10); line('M-20 0 L-4 18 L24 -16', '#fff', 13); }, 0, k);
          }, {s: rise(t, a), rot: (i - 1) * .015});
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, s3 + .3, .18), feet: stand(), left: [-160, 80, -.2], right: [200, -100 + 90 * clamp((t - s1) / (s3 - s1)), .5]}); vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'orange', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), hop = won ? 60 * abs(sin(t * 7)) : 0;
          sofa(735, 1360 + inn, .98, .02 * sin(t * 8)); hamster(735, 1236 + inn - hop, 1.05, t, {look: -.4});
          if (won) { badge(730, 812, 214 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('5 %', 0, -22, 186, C.ink, {width: 380}); flat('tilbake', 0, 86, 68, C.ink); }); coins(t - pct, 730, 1000, 40); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .7, tilt: .07 * sin(t * 8), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 0, .4]})}); vignette(.35);
        }],
        [code, () => {
          // A stray coupon plugs the money pipe.
          const no = t > stop; stage(t, no ? 'red' : 'blue', {floor: 1490}); const k = ease(t, code + .2, stop);
          for (const [w, c] of [[190, C.ink], [150, '#14bd77']]) line('M1200 760 H820 Q700 760 700 880 V1080', c, w); box(586, 1050, 228, 80, 14, '#0a9a5f', C.ink, 14); line('M860 712 H1080', '#ffffff70', 15);
          for (let i = 0; i < 9; i++) { const v = (t * 1.5 + i / 9) % 1, y = 1150 + 300 * v * v; if (no && y < 1150 + 340 * min(1, (t - stop) * 2.2)) continue; layer(700 + 60 * (hash(i) - .5) * 2 * v, y, () => coin(t * 7 + i, 44)); }
          layer(mix(1160, 700, k), mix(1420, 1168, k), () => { box(-160, -78, 320, 156, 18, '#ffe7ea', C.ink, 14); flat('KODE', 0, 4, 92, C.red, {width: 270}); if (no) eyes(0, -96, 40, 26, -.6, {mad: 1}); }, no ? .03 * sin(t * 30) * exp(-3 * (t - stop)) : .4 * (1 - k), 1.05); bang(t - stop, 700, 1160, 300, C.yellow, .26);
          hero({t, x: 190, y: 1190, s: .86, turn: .4, look: .9, bulge: no ? 1 : 0, tilt: .07 * sin(t * 9), feet: stand(), ...(no ? {left: [-205, -170, -.8], right: [212, -160, .8]} : {left: [-150, 60, -.2], right: [250, 90, .3]})}); vignette(.4);
        }],
        [fin, () => {
          // Film night.
          stage(t, 'night', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)); glow(540, 1080, 620, '#8fdcff70');
          hero({t, x: 540, y: 1060 + inn, s: .96, tilt: .05 * sin(t * 5.9), wink: pulse(t, fin + .9, .2), feet: null, left: [-215, 60 + 16 * sin(t * 12), -.4], right: [215, 60 - 16 * sin(t * 12), .4]}); sofa(540, 1390 + inn, 1.1, 0); hamster(540, 1270 + inn - 16 * abs(sin(t * 5.9)), 1.16, t, {pop: 1, shades: 1});
          party(t - happy, 540, 1100); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('AliExpress via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'SOFAEN ER HER!', 540, 360, 136, {fill: C.yellow, rot: -.02}); slam(t, at('hook', 5), t > ham ? 'Den passer til en hamster' : 'Den passer til en …', 540, 490, 82); }],
        [why, () => { slam(t, t < size ? why : size, t < size ? 'VENT LITT …' : '20 CENTIMETER', 540, 370, 124, {fill: C.yellow}); slam(t, size, 'Det sto der hele tida', 540, 490, 76); }],
        [tip, () => { slam(t, tip, 'SJEKK DETTE FØRST', 540, 390, 108, {fill: C.yellow}); }],
        [cash, () => { slam(t, cash, 'ALIEXPRESS', 540, 370, 148, {fill: C.yellow}); slam(t, pct, '5 % tilbake', 540, 498, 96); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [code, () => { slam(t, code, t < stop ? 'FREMMED KODE?' : 'INGEN PENGER', 540, 390, 128, {fill: C.yellow}); note('Koder fra andre sider kan stoppe cashbacken'); }],
        [fin, () => outro(t, fin, bio, 'HAMSTEREN: 5 AV 5', 'Sjekk målene du også', {size: 104, small: 76})],
      ]);
    },
  };
}});
