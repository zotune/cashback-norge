// 172 · Where the salary goes. KIWI's and REMA's own terms are in script.json.
function seddel(x, y, s, rot, i = 0) { layer(x, y, () => { box(-92, -48, 184, 96, 10, ['#7fd8a0', '#9cc6ff', '#ffc27a'][i % 3], C.ink, 10); oval(0, 0, 30, 30, '#fff', C.ink, 6); flat('kr', 0, 2, 32, C.ink); line('M-72 -28 h22 M50 28 h22', C.ink, 6); }, rot, s); }
function bleie(x, y, s, rot, {face = 0, t = 0} = {}) { layer(x, y, () => { path('M-150 -70 Q0 -44 150 -70 L142 10 Q70 20 56 84 Q0 104 -56 84 Q-70 20 -142 10Z', '#fff', C.ink, 13); path('M-150 -70 L-142 10 L-104 14 L-108 -60Z', '#8fdcff', C.ink, 8); path('M150 -70 L142 10 L104 14 L108 -60Z', '#8fdcff', C.ink, 8); if (face) { eyes(0, -14, 40, 24, .4 * sin(t * 4)); path('M-20 30 Q0 50 20 30', null, C.ink, 8); } else heart(0, 10, .16, 0, '#ff8fb8'); }, rot, s); }
function pakken(x, y, s, name, col) { box(x - 190 * s, y - 330 * s, 380 * s, 330 * s, 34 * s, col, C.ink, 15); box(x - 150 * s, y - 230 * s, 300 * s, 170 * s, 24 * s, '#fff', C.ink, 10); bleie(x, y - 146 * s, .72 * s, 0); flat(name, x, y - 276 * s, 60 * s, '#fff', {width: 330 * s}); }
// The baby: same face, diaper and dummy.
function baby(p) { const {t, tilt = 0, sut = 1} = p; hero({feet: [[-96, 296, -.5], [96, 296, .5]], left: [-170, 110, -.2], right: [170, 110, .2], ...p, front: () => { bleie(0, 240, 1.06, 0); onHead(() => { path('M-24 -196 Q-30 -270 26 -276 Q70 -270 52 -230', null, '#451c16', 15); if (sut) { oval(12, 116, 62, 44, '#8fdcff', C.ink, 12); oval(12, 116, 26, 26, C.yellow, C.ink, 9); } }, tilt); }}); }
turbo({score: 'turbo-1', build({at, duration}) {
  const poo = at('hook', 2), pay = at('hook', 5), count = at('count'), two = at('count', 6), kiwi = at('kiwi'), half = at('kiwi', 5), rema = at('rema'), cut2 = at('rema', 5), free = at('free'), zero = at('free', 2), box1 = at('free', 7), fin = at('end'), love = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, count], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: poo, power: 50, flash: .5}, {t: pay, power: 50, flash: .4}, {t: count, power: 14, flash: .4}, {t: two, power: 56, flash: .5}, {t: kiwi, power: 14, flash: .4}, {t: half, power: 64, flash: .6}, {t: rema, power: 14, flash: .4}, {t: cut2, power: 60, flash: .6}, {t: free, power: 14, flash: .4}, {t: zero, power: 34}, {t: box1, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: love, power: 20}],
    sfx: [[0, 'bubbles', 1.1], [0, 'boing', .9], [poo - .04, 'horn', 1], [poo, 'splash', .9], [poo + .3, 'coins', .8], [pay, 'coins', 1.1], [pay, 'punch', .9], [count, 'riser', .8], [count + .3, 'pop', .8], [count + .6, 'pop', .8], [count + .9, 'pop', .8], [two, 'boom', 1], [two, 'punch', 1], [kiwi, 'swing', .6], [half - .1, 'swing', 1.1], [half, 'punch', 1.4], [half + .05, 'kaching', .9], [rema, 'swing', .6], [cut2 - .08, 'whoosh', 1], [cut2, 'punch', 1.3], [cut2 + .05, 'kaching', 1], [free, 'swing', .6], [zero, 'ding', 1], [box1, 'pop', 1.2], [box1 + .05, 'bell', .9], [fin, 'boing', .9], [love, 'bubbles', .8]],
    camera: t => t < count ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - poo)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Payday leaves through the back.
          stage(t, 'pink', {floor: 1490}); const go = t > poo - .05, r = go ? 1 : clamp(t / poo);
          if (go) for (let i = 0; i < 20; i++) { const v = ((t - poo + .1) * 1.5 + i / 20) % 1, a = (i % 2 ? 1 : -1) * (.35 + .9 * hash(i)); if ((t - poo + .1) * 1.5 + i / 20 > .06) seddel(540 + a * 620 * v, 1290 - 900 * v * (1 - .75 * v), .5 + .6 * v, a * 5 * v + i, i); }
          baby({t, x: 540 + (go ? 0 : 8 * sin(t * 60) * r), y: 1090 - (go ? 40 * abs(sin(t * 13)) : 0), s: 1.12, bulge: go ? 0 : r, mad: 0, tilt: .07 * sin(t * (go ? 9 : 30)), wink: go ? pulse(t, poo + .4, .16) : 0, left: go ? [-226, -120 + 40 * sin(t * 15), -.8] : [-150, 60, -.2], right: go ? [226, -120 - 40 * sin(t * 15), .8] : [150, 60, .2]});
          for (let i = 0; i < 9; i++) seddel(130 + i * 104, 1500 + 40 * hash(i), .86, .8 * (hash(i + 5) - .5) + i, i); vignette(.35);
        }],
        [count, () => {
          // The tower of a year.
          const done = t > two; stage(t, done ? 'red' : 'sky', {floor: 1490}); const n = min(15, Math.floor((t - count) / (two - count) * 15) + 1); for (let i = 0; i < n; i++) bleie(735 + (18 + i * 3) * sin(t * 3 + i * .24) * i / 15, 1420 - i * 56, .92, .05 * sin(t * 4 + i), {face: i === n - 1, t});
          card(320, 720, 470, 190, () => { flat(kr(roll(t, count, two, 0, 2000)).replace(' kr', '') + (done ? '+' : ''), 0, -14, 120, C.ink, {width: 420}); flat('bleier i året', 0, 62, 44, '#4b5670', {weight: 800}); }, {rot: -.03, s: rise(t, count) * (done ? 1 + .1 * exp(-6 * (t - two)) : 1), fill: done ? C.yellow : C.paper});
          hero({t, x: 215, y: 1190, s: .85, turn: .4, look: .8, bulge: done ? 1 : 0, tilt: -.12 + .05 * sin(t * 8), feet: stand(), left: done ? [-70, -210, -.6] : [-160, 80, -.2], right: done ? [150, -190, .6] : [205, 0, .4]}); vignette(.35);
        }],
        [kiwi, () => {
          const won = t > half; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, kiwi)), k = won ? 1 - exp(-7 * (t - half)) : 0;
          for (const m of [-1, 1]) { ctx.save(); const p = new Path2D(); const X = 735; p.rect(m < 0 ? X - 500 : X, 600, 500, 900); layer(m * 74 * k, 0, () => { ctx.clip(p); pakken(X, 1460 + inn, 1.16, 'BLEIER', '#0f8be0'); }); ctx.restore(); }
          bang(t - half, 735, 1180, 360, C.yellow, .28); if (won) { badge(735, 820, 232 * rise(t, half), .05 * sin(t * 4), C.yellow, () => { flat('50 %', 0, -22, 160, C.ink, {width: 390}); flat('bonus', 0, 78, 76, C.ink); }); coins(t - half, 735, 1100, 34); }
          hero({t, x: 200, y: 1190 + inn, s: .87, rot: won && t < half + .35 ? .12 : 0, turn: .4, look: .8, mad: won ? 0 : .5, tilt: .06 * sin(t * 8), wink: pulse(t, half + .7, .18), feet: stand(), left: [-160, 60, -.2], right: won ? (t < half + .4 ? [280, 60, .2] : [195, -180, .5]) : [212, -215 + 10 * sin(t * 30), .3], front: () => onHead(() => { path('M-190 -92 Q10 -150 222 -92 L222 -46 Q10 -106 -190 -46Z', '#fff', C.ink, 11); oval(14, -108, 22, 22, C.red); }, .06 * sin(t * 8))}); vignette(.35);
        }],
        [rema, () => {
          const won = t > cut2; stage(t, won ? 'orange' : 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, rema));
          pakken(560, 1460 + inn, .72, 'BLEIER', '#2f73ff'); layer(860, 1330 + inn, () => { box(-190, -40, 380, 170, 20, '#c9d2e6', C.ink, 14); path('M-150 -40 L-120 -330 H150 L180 -40Z', '#dfe6f2', C.ink, 14); box(-104, -300, 238, 130, 14, '#10172e', C.ink, 10); flat(won ? '½ PRIS' : 'PRIS', 14, -232, 72, C.mint, {width: 210}); for (let i = 0; i < 9; i++) box(-84 + (i % 3) * 72, -150 + Math.floor(i / 3) * 36, 54, 26, 6, '#fff', C.ink, 5); });
          if (won) stamp(t, cut2, 'HALV PRIS', 690, 800, 130, {col: C.red, rot: -.07, width: 580}); coins(t - cut2, 860, 1000, 30);
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), bulge: won && t < cut2 + .5 ? 1 : 0, feet: stand(), left: [-160, 80, -.2], right: [205, -70 + 20 * sin(t * 9), .4], front: () => layer(205, -110 + 20 * sin(t * 9), () => { box(-50, -88, 100, 170, 18, '#10172e', C.ink, 10); box(-38, -72, 76, 136, 8, '#2f73ff'); flat('APP', 0, 0, 34, '#fff'); }, .2)}); vignette(.35);
        }],
        [free, () => {
          const op = t > box1; stage(t, op ? 'pink' : 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, free)), k = op ? rise(t, box1, 12, 5) : 0;
          if (op) { layer(560, 1230 - 330 * k, () => { oval(0, 0, 76, 54, '#8fdcff', C.ink, 12); oval(0, 0, 32, 32, C.yellow, C.ink, 9); oval(0, 60, 34, 34, null, C.ink, 14); }, .2 * sin(t * 6)); bleie(735, 1230 - 430 * k, .9, .1 * sin(t * 7), {face: 1, t}); heart(905, 1230 - 330 * k, .5, .15 * sin(t * 8)); }
          parcel(735, 1460 + inn, .94, op ? rise(t, box1) : 0, {text: 'BABYPAKKE'}); if (!op && t > zero - .05) card(735, 820, 560, 210, () => { flat('Å bli med:', 0, -48, 58, '#4b5670', {weight: 800}); flat('0 kr', 0, 42, 124, C.green); }, {s: rise(t, zero), rot: -.03});
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, box1 + .4, .18), feet: stand(), ...(op ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [205, 0, .4]})}); party(t - box1, 735, 1100); vignette(.35);
        }],
        [fin, () => {
          // On the shoulders.
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 18 * abs(sin(t * 5.9)); baby({t: t + .4, x: 540, y: 860 + inn - hop, s: .6, tilt: .08 * sin(t * 5.9 + 1), wink: pulse(t, fin + .7, .2), left: [-222, -90 + 24 * sin(t * 13), -.8], right: [222, -90 - 24 * sin(t * 13), .8]});
          hero({t, x: 540, y: 1220 + inn - hop * .5, s: .84, tilt: .05 * sin(t * 5.9), feet: stand(), left: [-210, -150, -.7], right: [210, -150, .7]}); if (t > love) for (let i = 0; i < 6; i++) { const v = ((t - love) * .7 + i / 6) % 1; heart(540 + 380 * (i % 2 ? 1 : -1) * (.7 + .3 * sin(v * 4)), 1300 - 520 * v, .16 + .2 * v, .3 * sin(t * 4 + i)); } vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'BABYEN MIN', 540, 330, 150, {fill: C.yellow, rot: -.02}); slam(t, poo, 'bæsjer opp lønna!', 540, 466, 108); }],
        [count, () => { slam(t, count, 'ETT ÅR', 540, 330, 180, {fill: C.yellow}); slam(t, count + .3, 'rundt seks om dagen', 540, 470, 78); note('Kilde: KIWI'); }],
        [kiwi, () => { slam(t, kiwi, 'KIWI PLUSS', 540, 350, 150, {fill: C.yellow}); slam(t, half, 'på alle bleier', 540, 478, 92); note('Trumf-bonus: bruk den i butikk eller ta den ut'); }],
        [rema, () => { slam(t, rema, 'REMA-APPEN', 540, 350, 146, {fill: C.yellow}); slam(t, cut2, 'rett i kassa', 540, 476, 92); note('50 % priskutt på bleier i REMA-appen'); }],
        [free, () => { slam(t, t < box1 ? free : box1, t < box1 ? 'HVA KOSTER DET?' : 'GRATIS PAKKE!', 540, 350, 126, {fill: C.yellow}); slam(t, box1, 'når du er KIWI PLUSS-kunde', 540, 470, 70); note('3 md. før termin til 1 md. etter. Én per kunde'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til noen som venter barn', {size: 160, small: 80})],
      ]);
    },
  };
}});
