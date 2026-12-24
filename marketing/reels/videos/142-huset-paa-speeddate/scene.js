// 142 · A house goes speed dating. The free service and the cashback are sourced in script.json.
function hus(x, y, s, rot, t, {look = 0, love = 0, shut = 0, shock = 0, sold = false} = {}) {
  layer(x, y, () => {
    box(150, -400, 84, 170, 6, '#a80f2c', C.ink, 13);
    for (let i = 0; i < 3; i++) { const v = (t * .6 + i / 3) % 1; layer(192 + 30 * sin(t * 3 + i), -430 - 150 * v, () => love ? heart(0, 0, .22 + .1 * v, .2 * sin(t * 4 + i), C.red) : oval(0, 0, 24 + 24 * v, 24 + 24 * v, '#ffffffb0'), 0, 1, 1, 1 - v); }
    box(-250, -200, 500, 440, 12, linear(-250, 0, 250, 0, '#ffe7a0', '#ffcf4a'), C.ink, 16); for (let i = 1; i < 5; i++) line(`M-242 ${-200 + i * 88} H242`, '#e0a82a', 7);
    path('M-320 -184 L0 -440 L320 -184 Z', linear(0, -440, 0, -180, '#ff5a6c', '#c50f2f'), C.ink, 17); line('M-228 -212 H228 M-140 -282 H140', '#8c0c28', 9);
    for (const m of [-1, 1]) { box(m * 118 - 82, -166, 164, 164, 18, '#fff', C.ink, 14); if (shut) path(`M${m * 118 - 48} -62 Q${m * 118} -124 ${m * 118 + 48} -62`, null, C.ink, 16); else { const r = shock ? 30 : 44; oval(m * 118 + 26 * look, -80, r, r * 1.1, C.ink); oval(m * 118 + 26 * look - 14, -98, 14, 16, '#fff'); if (love) heart(m * 118, -84, .42, 0, C.red); } for (const q of [-46, 0, 46]) line(`M${m * 118 + q} -168 l${q * .34} -38`, C.ink, 13); }
    for (const m of [-1, 1]) oval(m * 190, 38, 38, 24, '#ff5a6c80');
    path('M-62 240 V104 Q-62 40 0 40 Q62 40 62 104 V240Z', C.wine, C.ink, 14); path('M-62 190 Q0 150 62 190 V240 H-62Z', '#ff7a8a', C.ink, 9);
    layer(0, 262, () => { path('M0 0 L-104 -58 V60Z', C.blue, C.ink, 13); path('M0 0 L104 -58 V60Z', C.blue, C.ink, 13); oval(0, 0, 30, 30, C.navy, C.ink, 11); });
    if (sold) stamp(t, -9, 'SOLGT', 0, -90, 108, {rot: -.16});
  }, rot, s);
}
// An estate agent: a sign in a suit.
function megler(x, y, s, col, t, {n = 0, up = 0, tie = C.red, sign = 'TIL SALGS'} = {}) {
  layer(x, y, () => {
    line('M0 -40 V80', C.ink, 34); path('M-140 300 V120 Q-140 50 -60 44 H60 Q140 50 140 120 V300Z', col, C.ink, 14); path('M-46 44 L0 130 L46 44Z', '#fff', C.ink, 10); path('M-16 66 H16 L26 170 L0 200 L-26 170Z', tie, C.ink, 9);
    const w = 16 * sin(t * 12 + n); line(`M124 130 Q210 ${150 - 90 * up} 200 ${110 - 190 * up + w}`, C.ink, 58); line(`M124 130 Q210 ${150 - 90 * up} 200 ${110 - 190 * up + w}`, col, 34); oval(200, 104 - 190 * up + w, 36, 36, '#f2b98a', C.ink, 10);
    layer(0, -120, () => { box(-162, -118, 324, 200, 24, '#fffdf4', C.ink, 14); box(-154, -110, 308, 58, [17, 17, 0, 0], col); flat(sign, 0, -78, 44, '#fff', {width: 280}); eyes(0, 0, 58, 32, .6 * sin(t * 3 + n)); path('M-42 42 Q0 84 42 42Z', C.wine, C.ink, 9); }, .06 * sin(t * 6 + n));
  }, 0, s);
}
function rose(x, y, s, rot) { layer(x, y, () => { line('M0 20 Q14 110 -6 210', '#066140', 15); layer(4, 110, () => oval(0, 0, 40, 18, '#14bd77', C.ink, 8), -.5); oval(0, 0, 50, 46, C.red, C.ink, 11); path('M-26 -6 Q0 -36 26 -6 Q0 20 -26 -6 M-14 8 Q0 24 18 6', null, C.wine, 9); }, rot, s); }
function candle(x, y, t) { box(x - 22, y - 150, 44, 150, 10, '#fffdf4', C.ink, 10); glow(x, y - 196, 150, '#ffd98a90'); path(`M${x} ${y - 250 + 8 * sin(t * 19)} C${x + 34} ${y - 200} ${x + 22} ${y - 164} ${x} ${y - 160} C${x - 22} ${y - 164} ${x - 34} ${y - 200} ${x} ${y - 250 + 8 * sin(t * 19)}Z`, C.orange, C.ink, 9); }
const agents = [['#1457e6', C.yellow], ['#0a9a5f', C.red], ['#5a1fc4', C.mint], ['#e5287d', C.yellow], ['#2b2f3d', C.red]];
turbo({score: 'turbo-1', build({at, duration}) {
  const date = at('hook', 4), what = at('what'), five = at('what', 1), give = at('what', 4), free = at('free'), zero = at('free', 4), loose = at('free', 9), back = at('back'), pay = at('back', 5), tip = at('tip'), total = at('tip', 3), only = at('tip', 6), fin = at('end'), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, what], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .8}, {t: date, power: 52, flash: .5}, {t: what, power: 14, flash: .4}, ...agents.map((_, i) => ({t: five + i * .13, power: 18})), {t: give, power: 34, flash: .3}, {t: free, power: 14, flash: .4}, {t: zero, power: 52, flash: .6}, {t: loose, power: 24}, {t: back, power: 14, flash: .4}, {t: pay, power: 56, flash: .6}, {t: tip, power: 14, flash: .4}, {t: total, power: 44, flash: .4}, {t: only, power: 24}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'bell', .9], [.05, 'swing', .8], [date, 'boing', 1], [date, 'punch', 1], [what, 'whoosh', .7], ...agents.map((_, i) => [five + i * .13, 'pop', 1]), [give, 'horn', .8], [free, 'swing', .7], [zero, 'punch', 1.2], [zero + .04, 'ding', .8], [loose, 'boing', .8], [back, 'swing', .7], [pay, 'coins', 1.2], [pay, 'punch', 1], [tip, 'bell', .8], [total, 'punch', 1.1], [total + .04, 'kaching', .6], [only, 'scratch', .8], [fin, 'pop', 1], [bio, 'pop', 1]],
    camera: t => t < what ? {zoom: 1.02 + .16 * exp(-5 * t) + .06 * exp(-6 * abs(t - date)), rot: 0} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Candlelight, a nervous house and a wingman.
          box(-200, -200, 1480, 2320, 0, down(0, 1500, '#3a0a3a', '#a80f4c')); for (let i = 0; i < 16; i++) { const v = (t * .4 + hash(i)) % 1; layer(1100 * hash(i + 5), 1500 - 1100 * v, () => heart(0, 0, .16 + .14 * hash(i + 9), .3 * sin(t * 3 + i), '#ff4a98'), 0, 1, 1, .7 * (1 - v)); }
          const j = t > date;
          hus(340, 1080, .98 * (1 + .05 * thud(t, date)), -.03 + .03 * sin(t * 6), t, {look: .8, love: j});
          megler(850, 1080 + 500 * (1 - rise(t, .1, 14, 8)), .92, agents[0][0], t, {tie: C.yellow, up: j ? 1 : .2});
          box(-200, 1330, 1480, 700, 0, '#fffdf4', C.ink, 15); for (let i = 0; i < 9; i++) box(i * 150 - 90, 1338, 75, 620, 0, '#ff3048'); line('M-200 1338 H1280', C.ink, 15);
          candle(600, 1340, t); rose(770, 1170, .8, .3);
          hero({t, x: 170, y: 1480, s: .52, turn: .3, look: .7, tilt: .08 * sin(t * 9), wink: pulse(t, .55, .18), feet: null, left: [-190, -120, -.8], right: [206, -170 - 20 * sin(t * 13), .9]});
          vignette(.45);
        }],
        [what, () => {
          const all = t > give; stage(t, all ? 'orange' : 'blue', {floor: 1480});
          agents.forEach(([col, tie], i) => { const on = five - .1 + i * .13, x = [190, 540, 890, 350, 730][i], y = i < 3 ? 830 : 1140; if (t > on) megler(x, y + 500 * (1 - spring(t - on, 15, 8)), .82, col, t, {tie, n: i * 2, up: all ? 1 : 0}); });
          hus(150, 1390, .44, .04 * sin(t * 8), t, {look: .8, love: all}); hero({t, x: 910, y: 1420, s: .54, turn: -.3, look: -.8, tilt: .06 * sin(t * 7), bulge: all ? 0 : 1, feet: null, ...cheer(t, all ? 170 : 60, 206)});
          if (all) for (let i = 0; i < 5; i++) card([190, 540, 890, 350, 730][i], [990, 990, 990, 1300, 1300][i], 230, 92, () => flat('TILBUD', 0, 3, 52, C.ink, {width: 200}), {s: spring(t - give - i * .05, 17, 8), rot: .05 * (i % 2 ? 1 : -1), r: 18, fill: C.yellow});
          vignette(.45);
        }],
        [free, () => {
          const won = t > zero; stage(t, won ? 'green' : 'violet');
          const inn = 500 * (1 - rise(t, free));
          hus(730, 1120 + inn, 1, .04 * sin(t * 6), t, {look: -.6, shut: won, love: won});
          hero({t, x: 240, y: 1170 + inn, s: .86, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < zero + .4 ? 1 : 0, wink: pulse(t, zero + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [226, -30, .4]});
          if (t > loose) { const u = t - loose; for (const m of [-1, 1]) layer(560 + m * (70 + 330 * u), 1330 + 900 * u * u - 260 * u, () => { oval(0, 0, 70, 46, null, C.ink, 40); oval(0, 0, 70, 46, null, '#c9d2e6', 20); }, m * 4 * u); bang(u, 560, 1320, 200); }
          else layer(560, 1330 + inn, () => { for (let i = -2; i < 3; i++) { oval(i * 92, 0, 66, i % 2 ? 26 : 44, null, C.ink, 36); oval(i * 92, 0, 66, i % 2 ? 26 : 44, null, '#c9d2e6', 17); } }, .02 * sin(t * 30));
          if (won) party(t - zero, 730, 900);
          vignette();
        }],
        [back, () => {
          const won = t > pay; stage(t, won ? 'orange' : 'teal');
          const inn = 500 * (1 - rise(t, back));
          // The chimney pays out.
          hus(700, 1130 + inn, 1.1 * (1 + .06 * thud(t, pay)), .03 * sin(t * 7), t, {look: -.6, shut: won});
          hero({t, x: 220, y: 1180 + inn, s: .86, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < pay + .4 ? 1 : 0, wink: pulse(t, pay + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: won ? [212, -190 - 24 * sin(t * 13), .9] : [226, -30, .4]});
          if (won) for (let i = 0; i < 4; i++) coins(t - pay - i * .2, 910, 700, 20, {seed: 77 + i * 9, up: 1100, speed: 900});
          vignette();
        }],
        [tip, () => {
          const on = t > total, x = t > only; stage(t, on ? 'green' : 'night', {speed: .2});
          card(640, 1050 + 600 * (1 - rise(t, tip, 14, 9)), 700, 640, () => {
            [['Provisjon', 1], ['Annonser', 0], ['Oppgjør', 0], ['Visninger', 0]].forEach(([w, first], i) => { const y = -130 + i * 92; flat(w, -300, y, 56, on || first ? C.ink : '#b9c4da', {align: 'left', weight: 800}); line(`M60 ${y + 14} H296`, on || first ? '#4b5670' : '#d5dceb', 13); if (x && first) box(-316, y - 44, 632, 86, 18, null, C.red, 11); });
            box(-316, 210, 632, 96, 20, on ? C.yellow : '#e3e8f3', C.ink, 11); flat('TOTALPRIS', 0, 261, 72, on ? C.ink : '#9fb0cc');
          }, {rot: -.02, head: 'TILBUD'});
          hero({t, x: 176, y: 1430, s: .58, turn: .4, look: .8, tilt: .05 * sin(t * 6), bulge: on && t < total + .4 ? 1 : 0, feet: null, left: [-190, -60, -.4], right: [250, on ? -30 : -120, .5]});
          megler(960, 1300 + 500 * (1 - rise(t, tip + .15)), .56, agents[4][0], t, {tie: C.red, sign: on ? 'OI!' : 'HM ...', up: on ? 1 : 0});
          vignette(.5);
        }],
        [fin, () => {
          stage(t, 'pink', {floor: 1470, speed: .5});
          const inn = 400 * (1 - rise(t, fin, 14, 7)), hop = 22 * abs(sin(t * 6.4));
          hus(740, 1160 - hop + inn, .96, .05 * sin(t * 6.4), t, {love: 1});
          hero({t, x: 270, y: 1160 - 22 * abs(cos(t * 6.4)) + inn, s: .94, tilt: .07 * sin(t * 6.4), turn: .2, wink: pulse(t, fin + .7, .2), feet: stand(), left: [-216, -190 + 24 * sin(t * 13), -1], right: [206, 40, .3]}); rose(478, 1110 - 22 * abs(cos(t * 6.4)) + inn, .95, .12);
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Tjenestetorget');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HUSET MITT ER PÅ', 540, 326, 108); slam(t, t < date ? -.35 : date, 'SPEEDDATE!', 540, 458, 168, {fill: C.yellow, rot: -.02}); }],
        [what, () => { slam(t, t < give ? what : give, t < give ? 'OPPTIL FEM MEGLERE' : 'FLERE TILBUD', 540, 376, 122, {fill: t < give ? C.paper : C.yellow}); }],
        [free, () => { slam(t, t < zero ? free : zero, t < zero ? 'HVA KOSTER DET?' : 'GRATIS!', 540, 366, t < zero ? 116 : 190, {fill: t < zero ? C.paper : C.yellow}); if (t > loose) slam(t, loose, 'og uforpliktende', 540, 502, 80); note('Gjelder å hente tilbud, ikke selve meglingen'); }],
        [back, () => { slam(t, t < pay ? back : pay, t < pay ? 'OG SÅ TIL' : '243 KR', 540, 356, t < pay ? 130 : 196, {fill: t < pay ? C.paper : C.yellow}); if (t > pay) slam(t, pay + .15, 'tilbake via Sparebørsen', 540, 494, 72); note('Når forespørselen er godkjent'); }],
        [tip, () => { slam(t, tip, 'SPØR OM', 540, 336, 116); if (t > total) slam(t, total, 'TOTALPRISEN', 540, 466, 138, {fill: C.yellow, rot: -.02}); }],
        [fin, () => outro(t, fin, bio, 'SKAL DU SELGE?', 'la meglerne fri til deg', {size: 112, small: 76})],
      ]);
    },
  };
}});
