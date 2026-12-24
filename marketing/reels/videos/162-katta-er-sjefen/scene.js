// 162 · The cat is the boss. Free shipping is from the shop, the rate is Sparebørsen's (script.json).
// The boss. arm: 0 to 1 lifts the front paw.
function katt(x, y, s, t, {look = 0, mad = 0, shut = 0, tie = 1, crown = 0, arm = 0, tilt = 0, flip = 1, open = 0} = {}) {
  layer(x, y, () => {
    line(`M150 240 C330 260 370 100 ${310 + 40 * sin(t * 4)} ${-10 + 20 * sin(t * 4)}`, C.ink, 76); line(`M150 240 C330 260 370 100 ${310 + 40 * sin(t * 4)} ${-10 + 20 * sin(t * 4)}`, '#ff9d1c', 48);
    path('M-190 300 C-230 60 -130 -60 0 -60 C130 -60 230 60 190 300Z', '#ff9d1c', C.ink, 16); path('M-100 300 C-110 130 -50 60 0 60 C50 60 110 130 100 300Z', '#fff1d6'); for (const m of [-1, 1]) for (let i = 0; i < 3; i++) line(`M${m * 184} ${120 + i * 54} L${m * 128} ${132 + i * 50}`, '#c96a08', 18);
    for (const m of [-90, 90]) { oval(m, 296, 66, 36, '#fff1d6', C.ink, 13); line(`M${m - 18} 284 v22 M${m + 14} 284 v22`, C.ink, 7); }
    if (tie) { path('M-26 26 H26 L16 62 H-16Z', C.blue, C.ink, 10); path('M-16 62 H16 L36 190 L0 226 L-36 190Z', C.blue, C.ink, 11); line('M-24 124 L30 100 M-28 168 L34 144', '#ffffff90', 9); }
    if (arm) { line(`M-150 120 Q-260 60 ${-230 - 60 * arm} ${60 - 190 * arm}`, C.ink, 88); line(`M-150 120 Q-260 60 ${-230 - 60 * arm} ${60 - 190 * arm}`, '#ff9d1c', 58); oval(-230 - 60 * arm, 60 - 190 * arm, 54, 50, '#fff1d6', C.ink, 13); }
    layer(0, -110, () => {
      for (const m of [-1, 1]) { path(`M${m * 60} -110 L${m * 160} -230 L${m * 184} -50Z`, '#ff9d1c', C.ink, 15); path(`M${m * 96} -118 L${m * 146} -178 L${m * 156} -80Z`, '#ff8fb8'); }
      path('M-204 0 C-210 -130 -90 -160 0 -158 C90 -160 210 -130 204 0 C200 110 90 142 0 142 C-90 142 -200 110 -204 0Z', '#ff9d1c', C.ink, 16); for (const m of [-50, 0, 50]) line(`M${m} -146 V${m ? -104 : -90}`, '#c96a08', 18);
      oval(-44, 66, 66, 52, '#fff1d6'); oval(44, 66, 66, 52, '#fff1d6'); eyes(0, -26, 88, 54, look, {mad, shut}); path('M-24 26 H24 L0 54Z', '#ff5f98', C.ink, 9); if (open) path('M-40 74 Q0 60 40 74 Q30 128 0 128 Q-30 128 -40 74Z', C.wine, C.ink, 11); else path('M-54 66 Q-28 98 0 66 Q28 98 54 66', null, C.ink, 11);
      for (const m of [-1, 1]) line(`M${m * 100} 52 L${m * 236} ${30 + 6 * sin(t * 6)} M${m * 100} 74 L${m * 232} ${92 + 6 * sin(t * 6)}`, C.ink, 8);
      if (crown) path('M-100 -140 L-130 -270 L-60 -210 L0 -300 L60 -210 L130 -270 L100 -140Z', C.yellow, C.ink, 14);
    }, tilt + .03 * sin(t * 5));
  }, 0, s * flip, s);
}
const tjener = tilt => onHead(() => { path('M0 262 L-76 222 V306Z M52 262 L128 222 V306Z', C.ink); oval(26, 264, 32, 28, '#1b2140', C.ink, 9); }, tilt);
function skaal(x, y, s, text = 'MAT') { layer(x, y, () => { for (let i = 0; i < 9; i++) oval(-100 + i * 25, -20 - 26 * sin((i + .5) * PI / 9), 26, 22, i % 2 ? '#a4561c' : '#c0702c', C.ink, 7); path('M-150 0 H150 L118 96 H-118Z', C.red, C.ink, 14); flat(text, 0, 50, 58, '#fff', {width: 200}); }, 0, s); }
function sandkasse(x, y, s) { layer(x, y, () => { path('M-220 -20 H220 L190 120 H-190Z', C.blue, C.ink, 15); path('M-206 -20 Q-100 -90 0 -50 Q110 -96 206 -20Z', '#e9d8b0', C.ink, 12); for (let i = 0; i < 12; i++) oval(-160 + i * 29, -34 - 12 * hash(i), 6, 6, '#b79c62'); }, 0, s); }
turbo({score: 'turbo-1', build({at, duration}) {
  const hired = at('hook', 2), zero = at('hook', 5), job = at('job'), food = at('job', 2), door = at('job', 3), dig = at('job', 6), shop = at('shop'), s1 = at('shop', 4), s2 = at('shop', 5), s3 = at('shop', 7), cash = at('cash'), pct = at('cash', 5), tip = at('tip'), free = at('tip', 4), fin = at('end'), bio = at('end', 9);
  return {
    captionY: 1560,
    captionHide: [[0, job], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .8}, {t: hired, power: 30}, {t: zero, power: 64, flash: .6}, ...[food, door, dig].map(v => ({t: v, power: 26, flash: .4})), {t: shop, power: 14, flash: .4}, ...[s1, s2, s3].map(v => ({t: v, power: 28})), {t: cash, power: 14, flash: .4}, {t: pct, power: 50, flash: .5}, {t: tip, power: 14, flash: .4}, {t: free, power: 44, flash: .3}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'meow', 1.5], [0, 'punch', .8], [hired, 'click', 1.2], [zero, 'punch', 1.4], [zero + .05, 'boing', .7], [job, 'swing', .6], [food, 'pop', 1.1], [door, 'whoosh', 1], [dig, 'slide', 1], [shop, 'swing', .6], [s1, 'pop', 1], [s2, 'boing', .9], [s3, 'pop', 1.1], [cash, 'swing', .6], [pct, 'kaching', 1.1], [pct + .1, 'coins', .7], [tip, 'whoosh', .8], [free, 'pop', 1], [free + .15, 'meow', 1.1], [fin, 'meow', 1.4], [fin + .1, 'horn', .6], [bio, 'ding', .8]],
    camera: t => t < job ? {zoom: 1.03 + .16 * exp(-6 * t) + .08 * exp(-6 * abs(t - zero)), rot: .01 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The interview.
          stage(t, 'violet', {floor: 1490}); box(560, 640, 440, 620, 90, '#3b1010', C.ink, 17); for (let i = 0; i < 6; i++) oval(650 + (i % 3) * 130, 730 + Math.floor(i / 3) * 130, 12, 12, C.yellow, C.ink, 5);
          katt(760, 1030, 1.08, t, {look: -.6, mad: 1, arm: t > zero - .2 ? clamp((t - zero + .2) * 9) * .3 : .5 + .3 * sin(t * 9)}); box(360, 1290, 800, 80, 14, '#a4561c', C.ink, 15); box(400, 1370, 760, 130, 0, '#7a3a14', C.ink, 13); card(800, 1428, 330, 84, () => flat('SJEF', 0, 2, 62, C.ink), {r: 12, fill: C.yellow});
          hero({t, x: 190, y: 1190, s: .86, turn: .4, look: .8, bulge: t > zero ? 1 : 0, tilt: .05 * sin(t * 8), feet: stand(), left: [-140, 130, -.2], right: t > zero ? [170, -180, .5] : [140, 120, .2], front: () => tjener(.05 * sin(t * 8))});
          if (t > hired - .05) card(300, 700, 400, 310, () => { flat('Kontrakt', 0, -96, 58, C.ink); for (let i = 0; i < 2; i++) line(`M-160 ${-34 + i * 38} H160`, '#b9c4dc', 12); flat('Lønn:', -160, 90, 56, C.ink, {align: 'left', width: 150}); if (t > zero) flat('0 kr', 160, 90, 84, C.red, {align: 'right', width: 190}); }, {s: rise(t, hired), rot: -.05}); vignette(.4);
        }],
        [job, () => {
          // Three jobs in three seconds.
          const k = t > dig ? 2 : t > door - .1 ? 1 : 0, at0 = [job, door - .1, dig][k], u = t - at0; stage(t, ['orange', 'sky', 'green'][k], {floor: 1490});
          if (k === 0) { skaal(720, 1370, 1.2); katt(780, 1000, .84, t, {look: -.2, open: abs(sin(t * 10)) > .5, tie: 1}); hero({t, x: 250, y: 1170, s: .9, turn: .3, look: .8, tilt: .06 * sin(t * 9), feet: run(t, 18), left: [-150, 70, -.2], right: [250, 40, .3], front: () => { tjener(.06 * sin(t * 9)); layer(250, 0, () => { oval(0, 6, 150, 30, '#dfe6f2', C.ink, 12); skaal(0, -78, .56, 'MER'); }); }}); }
          if (k === 1) { const w = (sin(t * 7) + 1) / 2; box(520, 640, 460, 850, 8, '#bfe6ff', C.ink, 17); path('M528 1200 L700 1060 L972 1220 V1482 H528Z', '#fff'); katt(750, 1230, .72, t, {look: -.6, mad: .4, shut: 0}); layer(980, 640, () => { box(-460, 0, 460, 850, 8, C.red, C.ink, 17); for (const v of [70, 460]) box(-390, v, 320, 310, 10, '#ff5f74', C.ink, 11); oval(-410, 450, 26, 26, C.yellow, C.ink, 10); }, 0, mix(.12, .95, w), 1); hero({t, x: 250, y: 1190, s: .88, turn: .3, look: .8, mad: .4, tilt: .06 * sin(t * 9), feet: stand(), left: [-150, 70, -.2], right: [mix(300, 170, w), 30, .3], front: () => tjener(.06 * sin(t * 9))}); }
          if (k === 2) { sandkasse(710, 1340, 1.5); const q = abs(sin(u * 8)); hero({t, x: 330, y: 1150, s: .92, rot: .1, turn: .4, look: .8, mad: .4, tilt: .06 * sin(t * 9), feet: stand(), left: [60, 90, .1], right: [220, 60, .4], front: () => { tjener(.06 * sin(t * 9)); layer(160, 70, () => { line('M-60 -40 L190 120', C.ink, 30); line('M-60 -40 L190 120', '#ffb000', 15); path('M180 90 L320 150 L250 250 L130 170Z', '#c9d2e6', C.ink, 13); }, .3 - .5 * q); }}); for (let i = 0; i < 12; i++) { const a = (u * 1.4 + i / 12) % 1; oval(620 - 420 * a, 1200 - 700 * a * (1 - a) * 2, 20 - 8 * a, 18 - 8 * a, '#b79c62', C.ink, 6); } katt(900, 980, .56, t, {look: -.6, shut: 1}); }
          vignette(.35);
        }],
        [shop, () => {
          stage(t, 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, shop));
          box(420, 1010 + inn, 640, 46, 8, '#a4561c', C.ink, 13); box(420, 1400 + inn, 640, 46, 8, '#a4561c', C.ink, 13);
          if (t > s1 - .05) layer(590, 1000, () => { path('M-120 0 V-250 L-90 -290 H90 L120 -250 V0Z', C.red, C.ink, 14); flat('MAT', 0, -190, 74, '#fff'); path('M-60 -70 Q0 -130 50 -70 L84 -100 V-40 L50 -70 Q0 -10 -60 -70Z', C.yellow, C.ink, 9); }, 0, rise(t, s1));
          if (t > s2 - .05) layer(880, 920, () => { line('M0 0 Q70 -170 120 -240', C.ink, 12); path('M-110 20 C-110 -60 40 -70 70 -6 C90 60 -80 80 -110 20Z', '#c9d2e6', C.ink, 13); for (const m of [-70, -30]) oval(m, -44, 26, 26, '#ff8fb8', C.ink, 9); oval(-74, 4, 9, 9, C.ink); line(`M70 0 q60 40 100 ${10 * sin(t * 12)}`, '#ff5f98', 13); }, .06 * sin(t * 9), rise(t, s2));
          if (t > s3 - .05) layer(740, 1390, () => { path('M-190 0 V-230 H190 V0Z', C.blue, C.ink, 15); path('M-190 -230 L-160 -290 H160 L190 -230Z', '#6b95ff', C.ink, 13); flat('KATTESAND', 0, -120, 78, '#fff', {width: 330}); }, 0, rise(t, s3));
          hero({t, x: 185, y: 1190 + inn, s: .84, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, s3 + .4, .18), feet: stand(), left: [-160, 80, -.2], right: [190, -130 + 20 * sin(t * 12), .5], front: () => tjener(.06 * sin(t * 8))});
          vignette(.35);
        }],
        [cash, () => {
          // The cat pushes the coins off the table, as cats do.
          stage(t, 'red', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), w = t > pct;
          katt(800, 1170 + inn, .78, t, {look: -.4, arm: .1 + .5 * abs(sin(t * 5)), shut: w ? 1 : 0}); box(420, 1370 + inn, 740, 60, 12, '#a4561c', C.ink, 14); for (const m of [500, 1040]) box(m, 1430 + inn, 46, 90, 4, '#7a3a14', C.ink, 11);
          for (let i = 0; i < 7; i++) { const v = (t * 1.1 + i / 7) % 1; layer(620 - 210 * v, 1330 - 60 * sin(min(1, v * 2) * PI) + (v > .5 ? 760 * (v - .5) * (v - .5) : 0) + inn, () => coin(t * 7 + i, 42)); }
          if (w) badge(630, 780, 210 * rise(t, pct), .05 * sin(t * 4), C.mint, () => { flat('7,6 %', 0, -22, 128, C.ink, {width: 350}); flat('tilbake', 0, 68, 58, C.ink); });
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .7, tilt: .06 * sin(t * 8), bulge: w && t < pct + .5 ? 1 : 0, feet: stand(), left: [-150, 60, -.3], right: [200, 60, .3], front: () => tjener(.06 * sin(t * 8))});
          vignette(.35);
        }],
        [tip, () => {
          // The parcel is empty: the cat moved in.
          stage(t, 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, tip)), up = t > free ? rise(t, free, 16, 7) : 0;
          if (up) katt(735, 1230 - 170 * up, .7, t, {shut: 1, tie: 0}); parcel(735, 1440 + inn, .9, 1, {text: '699 kr +'});
          if (up) card(690, 700, 600, 170, () => flat('GRATIS FRAKT', 0, 4, 84, C.green, {width: 550}), {s: rise(t, free), rot: -.03});
          hero({t, x: 180, y: 1190 + inn, s: .84, turn: .4, look: .8, bulge: up && t < free + .6 ? 1 : 0, tilt: .06 * sin(t * 8), feet: stand(), left: [-160, 70, -.2], right: up ? [170, -190, .5] : [210, 30, .3], front: () => tjener(.06 * sin(t * 8))});
          vignette(.35);
        }],
        [fin, () => {
          // Carried through the living room.
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 20 * abs(sin(t * 5.9));
          katt(620, 965 + inn - hop, .68, t, {look: -.2, shut: t > fin + 1.2 ? 1 : 0, crown: 1, arm: .4 + .3 * sin(t * 6)});
          layer(620, 1176 + inn - hop, () => { box(-300, -14, 600, 60, 28, C.red, C.ink, 14); for (const m of [-270, 270]) oval(m, 16, 34, 34, C.yellow, C.ink, 11); });
          hero({t, x: 620, y: 1336 + inn - hop * .5, s: .66, tilt: .05 * sin(t * 5.9), wink: pulse(t, fin + .8, .2), feet: run(t, 13), left: [-222, -214, -.3], right: [222, -214, .3], front: () => tjener(.05 * sin(t * 5.9))});
          vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Katt i Norge');
      cut(t, [
        [-1, () => { slam(t, -.4, 'KATTA ANSATTE MEG', 540, 350, 118, {fill: C.yellow, rot: -.02}); slam(t, zero, 'LØNN: 0 KR', 540, 474, 120); }],
        [job, () => { const k = t > dig ? 2 : t > door - .1 ? 1 : 0; slam(t, [job, door - .1, dig][k], ['KELNER', 'DØRVAKT', 'RENHOLD'][k], 540, 400, 170, {fill: C.yellow}); }],
        [shop, () => { slam(t, shop, 'SJEFENS LISTE', 540, 390, 134, {fill: C.yellow}); }],
        [cash, () => { slam(t, t < pct ? cash : pct, t < pct ? 'ENDELIG LØNN?' : 'FÅ 7,6 %', 540, 390, t < pct ? 124 : 160, {fill: C.yellow}); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [tip, () => { slam(t, tip, 'OVER 699 KR', 540, 390, 144, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'SEND DENNE', 'til en annen kattetjener', {size: 160, small: 84})],
      ]);
    },
  };
}});
