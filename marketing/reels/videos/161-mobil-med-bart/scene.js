// 161 · The phone from Trøndelag. Price, speed and binding are Trøndermobil's, the bonus is Sparebørsen's (script.json).
function bart(x, y, s, t, col = '#5b2a10') { layer(x, y, () => { for (const m of [-1, 1]) layer(0, 0, () => { path('M0 -20 C40 -74 130 -70 170 -20 C196 14 240 14 262 -30 C268 50 200 92 130 74 C70 62 30 40 0 34Z', col, C.ink, 13); line('M40 -14 Q100 -30 150 12 M60 22 Q110 26 160 46', '#ffffff38', 9); }, .06 * sin(t * 9) * m, m, 1); }, 0, s); }
function skyggelue(x, y, s) { layer(x, y, () => { path('M-230 30 C-250 -150 -80 -190 60 -180 C200 -170 270 -90 270 20 Q20 -40 -230 30Z', '#6b4a2c', C.ink, 15); path('M60 4 C180 -30 330 0 350 60 C240 50 160 60 60 60Z', '#4a3018', C.ink, 13); for (const d of ['M-200 -30 Q20 -110 250 -40', 'M-160 -90 Q20 -160 210 -100', 'M-60 -170 L-90 0', 'M90 -176 L110 -20']) line(d, '#8a6440', 9); oval(20, -184, 20, 13, '#4a3018', C.ink, 9); }, 0, s); }
// The phone as a character: eyes, moustache and flat cap.
function trondermobil(x, y, s, rot, t, {look = 0, mad = 0, shut = 0, grow = 1, hat = 1, arms = 0, mouth = 1} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) { const up = arms ? -150 + 30 * sin(t * 12 + m) : 130 + 10 * sin(t * 6 + m); line(`M${m * 270} 90 Q${m * 400} ${80 + up * .2} ${m * 390} ${up}`, C.ink, 58); line(`M${m * 270} 90 Q${m * 400} ${80 + up * .2} ${m * 390} ${up}`, '#1457e6', 34); oval(m * 390, up, 46, 46, '#fff', C.ink, 12); line(`M${m * 120} 430 v90`, C.ink, 56); line(`M${m * 120} 430 v80`, '#1457e6', 32); oval(m * 134, 530, 74, 34, '#7a3a14', C.ink, 13); }
    phone(0, 0, 1, 0, () => { box(-254, -406, 508, 828, 0, down(-406, 422, '#ffe9a0', '#ffb84a')); for (const m of [-1, 1]) oval(m * 176, 40, 50, 34, '#ff8fb8a0'); if (mouth) { path('M-70 140 Q0 230 70 140Z', C.wine, C.ink, 12); path('M-34 184 Q0 164 34 184 Q0 210 -34 184Z', '#ff5f98'); } });
    eyes(0, -96, 112, 74, look, {mad, shut}); oval(0, 6, 46, 38, '#ff9d1c', C.ink, 13); if (grow > 0) bart(0, 88, grow, t); if (hat) skyggelue(-6, -330, 1.06);
  }, rot, s);
}
function fjos(t) { box(-200, -200, 1480, 2320, 0, down(0, 1500, '#2ba4f5', '#d9f3ff')); for (let i = 0; i < 4; i++) { const x = ((i * 380 + t * 40) % 1600) - 240; for (const [u, v, r] of [[-70, 10, 50], [0, -20, 70], [74, 8, 52]]) oval(x + u, 660 + 90 * hash(i) + v, r, r * .7, '#fff'); } path('M-200 1200 Q200 980 560 1160 T1280 1080 V1560 H-200Z', '#14bd77', C.ink, 13); path('M700 1130 V900 L860 780 L1020 900 V1130Z', C.red, C.ink, 14); path('M660 920 L860 760 L1060 920', null, C.ink, 40); path('M660 920 L860 760 L1060 920', null, '#fff', 20); box(800, 960, 120, 176, 6, '#fff', C.ink, 11); line('M800 960 L920 1136 M920 960 L800 1136', C.red, 13); path('M-200 1400 Q400 1340 1280 1400 V2200 H-200Z', '#0a9a5f', C.ink, 13); }
turbo({score: 'turbo-0', build({at, duration}) {
  const grow = at('hook', 4), who = at('who'), tr = at('who', 3), net = at('who', 6), price = at('price'), n297 = at('price', 5), cash = at('cash'), n250 = at('cash', 4), sum = at('sum'), n47 = at('sum', 5), after = at('after'), slow = at('after', 2), free = at('after', 5), bind = at('after', 8), fin = at('end'), bio = at('end', 7);
  return {
    captionY: 1560,
    captionHide: [[0, who], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .8}, {t: grow, power: 64, flash: .7}, {t: who, power: 14, flash: .4}, {t: tr, power: 40, flash: .3}, {t: net, power: 24}, {t: price, power: 14, flash: .4}, {t: n297, power: 46, flash: .4}, {t: cash, power: 14, flash: .4}, {t: n250, power: 50, flash: .5}, {t: sum, power: 14, flash: .4}, {t: n47, power: 64, flash: .6}, {t: after, power: 14, flash: .4}, {t: slow, power: 24}, {t: free, power: 14, flash: .4}, {t: bind, power: 50, flash: .3}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'buzz', .5], [0, 'swing', .8], [.3, 'riser', .6], [grow, 'pop', 1.3], [grow, 'boing', 1], [who, 'swing', .6], [tr, 'horn', 1], [net, 'ding', .9], [price, 'swing', .6], [n297, 'punch', 1], [cash, 'swing', .6], [n250, 'coins', 1.1], [sum, 'swing', .6], [n47, 'kaching', 1.2], [n47, 'boom', .7], [after, 'whoosh', .8], [slow, 'slide', .9], [free, 'swing', .6], [bind, 'click', 1.4], [bind, 'boing', .9], [fin, 'pop', 1.1], [fin + .1, 'horn', .7], [bio, 'ding', .8]],
    camera: t => t < who ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-4 * abs(t - grow)), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'orange', {floor: 1500}); const g = t < grow ? .1 + .16 * abs(sin(t * 9)) : rise(t, grow, 18, 6);
          trondermobil(680, 1010 + 8 * sin(t * 30), .9, .05 * sin(t * (t < grow ? 34 : 9)), t, {look: -.4, shut: t < grow ? -1 : 0, grow: g * 1.02, hat: t > grow, arms: t > grow, mouth: t > grow});
          hero({t, x: 185, y: 1200, s: .82, turn: .4, look: .9, bulge: 1, tilt: t > grow ? -.14 : .05 * sin(t * 12), feet: stand(), left: t > grow ? [-170, -190, -.6] : [-150, 80, -.2], right: t > grow ? [170, -190, .6] : [180, 40, .4]});
          bang(t - grow, 680, 1090, 420, C.yellow); vignette(.4);
        }],
        [who, () => {
          fjos(t); const inn = 500 * (1 - rise(t, who));
          trondermobil(330, 1090 + inn, .72, .05 * sin(t * 6), t, {look: .5, shut: t > tr && t < net ? 1 : 0, arms: t > tr});
          if (t > net - .05) { layer(850, 1180, () => { path('M-90 270 L-14 -190 H14 L90 270 M-66 130 H66 M-40 -20 H40 M-66 130 L40 -20 M66 130 L-40 -20', null, C.ink, 30); path('M-90 270 L-14 -190 H14 L90 270 M-66 130 H66 M-40 -20 H40 M-66 130 L40 -20 M66 130 L-40 -20', null, C.red, 14); for (let i = 0; i < 3; i++) { const v = (t * .9 + i / 3) % 1; for (const m of [-1, 1]) layer(0, -210, () => path(`M${60 + 170 * v} ${-60 - 60 * v} Q${100 + 190 * v} 0 ${60 + 170 * v} ${60 + 60 * v}`, null, `rgba(20,87,230,${1 - v})`, 24), 0, m, 1); } oval(0, -210, 26, 26, C.yellow, C.ink, 10); }, 0, rise(t, net)); }
          if (t > tr - .05) card(t > net ? 400 : 560, 690, t > net ? 560 : 620, 170, () => flat(t > net ? 'Æ har dekning!' : 'Æ e trønder!', 0, 4, 84, C.ink, {width: 540}), {s: rise(t, t > net ? net : tr), rot: -.03});
          hero({t, x: 700, y: 1290 + inn, s: .56, turn: -.3, look: -.8, tilt: .06 * sin(t * 8), feet: stand(), ...cheer(t, 190, 204)});
          vignette(.3);
        }],
        [price, () => {
          stage(t, 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, price));
          trondermobil(720, 1230 + inn, .5, .05 * sin(t * 7), t, {look: -.5, arms: t > n297});
          if (t > n297 - .05) row(t, n297, 720, 790, 'Fri data', '297 kr', {unit: '/md.', w: 610, size: 134}); else card(720, 790, 610, 226, () => flat('Fri data', 0, 4, 110, C.ink), {s: rise(t, price), rot: -.02});
          hero({t, x: 185, y: 1190 + inn, s: .84, turn: .3, look: .8, tilt: .06 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: [200, -120 + 20 * sin(t * 11), .5]});
          vignette(.35);
        }],
        [cash, () => {
          stage(t, 'green', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), w = t > n250;
          badge(700, 870, 240 * rise(t, w ? n250 : cash), .05 * sin(t * 4), w ? C.yellow : C.paper, () => { if (w) { flat('250 kr', 0, -24, 142, C.ink, {width: 400}); flat('tilbake', 0, 78, 66, C.ink); } else flat('+', 0, 4, 280, C.green); }); bart(700, 1250 + inn, 1.1, t);
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), bulge: w && t < n250 + .5 ? 1 : 0, feet: stand(), ...(w ? cheer(t, 200, 200) : {left: [-160, 80, -.2], right: [210, 0, .4]})});
          coins(t - n250, 700, 900, 34); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'violet', {floor: 1490});
          row(t, sum, 720, 740, 'Første måned', '297 kr', {w: 600, cutAt: n47 - .1}); row(t, sum + .5, 720, 985, 'Du kan få tilbake', '250 kr', {w: 600}); row(t, n47, 720, 1240, 'Igjen', '47 kr', {on: true, w: 600, size: 144});
          hero({t, x: 195, y: 1190, s: .86, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > n47 && t < n47 + .5 ? 1 : 0, wink: pulse(t, n47 + .8, .18), feet: stand(), ...(t > n47 ? cheer(t, 215, 200) : {left: [-160, 80, -.2], right: [200, 20, .4]})});
          coins(t - n47, 720, 1200, 34); vignette(.35);
        }],
        [after, () => {
          // First on a rocket kick sled, then behind a snail.
          fjos(t * (t < slow ? 9 : 1)); const sl = t > slow, sp = sl ? 0 : 1; if (sp) for (let i = 0; i < 12; i++) { const y = 700 + 60 * i, x = 1200 - ((t * 2600 + i * 377) % 1600); line(`M${x} ${y} h260`, '#ffffffb0', 13); }
          layer(600, 1330 + 8 * sin(t * (sl ? 6 : 40)), () => { line('M-330 110 H280 Q340 110 350 60', C.ink, 40); line('M-330 110 H280 Q340 110 350 60', C.red, 20); for (const m of [-200, 160]) line(`M${m} 100 V20`, C.ink, 28); });
          trondermobil(560, 1070 + 8 * sin(t * (sl ? 6 : 40)), .56, sl ? .02 : -.12, t, {look: .7, shut: sl ? -1 : 0, arms: !sl});
          if (sl) layer(930, 1390, () => { path('M-110 60 H70 Q130 60 130 -20 V-70 Q100 -80 90 -40 Q80 10 30 10 H-90Z', '#b8e08a', C.ink, 13); oval(-24, -40, 86, 80, '#c0702c', C.ink, 13); path('M-24 -40 m0 -46 a46 46 0 1 1 -46 46 a24 24 0 1 0 24 -24', null, C.ink, 11); eyes(116, -96, 22, 20, .4); }, 0, rise(t, slow) * 1.05);
          card(560, 700, 640, 180, () => flat(sl ? 'Etter 100 GB' : 'Full fart', 0, 4, 100, sl ? C.red : C.green, {width: 580}), {s: rise(t, sl ? slow : after), rot: -.03});
          vignette(.3);
        }],
        [free, () => {
          stage(t, 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, free)), op = t > bind, k = op ? 1 - exp(-6 * (t - bind)) : 0;
          for (const m of [-1, 1]) layer(700 + m * (92 + 130 * k), 1010 + inn - 60 * k, () => { oval(m * 50, 0, 120, 120, null, C.ink, 66); oval(m * 50, 0, 120, 120, null, '#c9d2e6', 38); if (!op) box(-30, -26, 60, 52, 14, '#8c9bbd', C.ink, 11); }, m * .5 * k + .04 * sin(t * 24));
          if (op) card(710, 1260, 580, 170, () => flat('Ingen binding', 0, 4, 84, C.green, {width: 520}), {s: rise(t, bind), rot: -.03}); bang(t - bind, 700, 1010, 300, C.yellow, .3, 4);
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), wink: pulse(t, bind + .4, .18), feet: stand(), ...(op ? cheer(t, 210, 204) : {left: [-160, 80, -.2], right: [220, 0, .4]})});
          vignette(.35);
        }],
        [fin, () => {
          fjos(t); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 18 * abs(sin(t * 6.7));
          trondermobil(790, 1130 + inn - hop, .62, .05 * sin(t * 6.7), t, {look: -.4, shut: 1, arms: 1});
          hero({t, x: 300, y: 1170 + inn - hop, s: .96, tilt: .07 * sin(t * 6.7), wink: pulse(t, fin + .8, .2), feet: stand(), ...cheer(t, 195, 214), front: () => onHead(() => { bart(26, 128, .56 * rise(t, fin + .2, 18, 6), t); skyggelue(18, -118, .74); }, .07 * sin(t * 6.7))});
          party(t - fin, 540, 1000); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      ad('Trøndermobil');
      cut(t, [
        [-1, () => { slam(t, -.4, 'MOBILEN MIN', 540, 350, 136, {fill: C.yellow, rot: -.02}); slam(t, grow, 'HAR FÅTT BART!', 540, 478, 112); }],
        [who, () => { slam(t, t < tr ? who : t < net ? tr : net, t < tr ? 'DEN ER BLITT ...' : t < net ? 'TRØNDER!' : 'TELENORS NETT', 540, 400, t < tr ? 116 : t < net ? 160 : 122, {fill: C.yellow}); }],
        [price, () => { slam(t, price, 'FRI DATA', 540, 356, 156, {fill: C.yellow}); slam(t, n297, '297 kr i måneden', 540, 486, 88); }],
        [cash, () => { slam(t, t < n250 ? cash : n250, t < n250 ? 'OG SÅ ...' : 'FÅ 250 KR', 540, 390, 156, {fill: C.yellow}); note('Via Sparebørsen, når bestillingen er godkjent'); }],
        [sum, () => { slam(t, sum, t < n47 ? 'FØRSTE MÅNED' : 'BARE 47 KR', 540, 372, 134, {fill: C.yellow}); slam(t, n47, 'den første måneden', 540, 496, 80); note('Deretter 297 kr i måneden'); }],
        [after, () => { slam(t, after, 'LITEN SKRIFT', 540, 370, 134, {fill: C.yellow}); slam(t, slow, 'så går farten ned', 540, 494, 88); note('Opptil 15 Mbit/s, og 3 Mbit/s etter 100 GB'); }],
        [free, () => { slam(t, free, 'FRI SOM EN ELG', 540, 390, 126, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'GRO BART!', 'Første måned til 47 kr', {size: 170, small: 82})],
      ]);
    },
  };
}});
