// 146 · An old address at a new job. Prices are Epost.no's own (script.json).
function bunmouse(x, y, s, t, {happy = 0, shades = false, tilt = 0, legs = true} = {}) {
  layer(x, y, () => {
    if (legs) for (const m of [-1, 1]) { line(`M${m * 60} 120 V196`, C.ink, 34); line(`M${m * 60} 120 V190`, '#f7b6c8', 16); oval(m * 72, 200, 42, 22, '#f7b6c8', C.ink, 10); }
    for (const m of [-1, 1]) { oval(m * 118, -148, 82, 82, '#d98a36', C.ink, 14); oval(m * 118, -148, 48, 48, '#ffb3c7', C.ink, 8); }
    oval(0, 0, 196, 158, radial(-50, -60, 260, '#ffd592', '#e59b45', '#b9681f'), C.ink, 15);
    path('M-150 40 C-160 -90 60 -130 92 -20 C110 60 -40 90 -66 20 C-80 -30 0 -50 22 -8', null, '#8a4312', 20); for (const [u, v, r] of [[-120, -70, .4], [70, -100, 1.2], [130, 40, 2], [-90, 96, .2], [40, 108, 2.4]]) layer(u, v, () => box(-15, -5, 30, 11, 5, '#fff', '#c9a06a', 3), r);
    if (shades) { path('M-120 -46 H-14 L-26 20 H-104Z M14 -46 H120 L104 20 H26Z', '#0b0f20', C.ink, 12); line('M-20 -38 H20', C.ink, 13); line('M-94 -30 L-66 2 M44 -30 L72 2', '#ffffffa0', 10); } else eyes(0, -30, 66, 42, .5 * sin(t * 3), {shut: happy, lash: true});
    oval(0, 32, 22, 17, '#ff6f96', C.ink, 9); path('M-34 60 Q0 100 34 60', null, C.ink, 11); for (const m of [-1, 1]) line(`M${m * 44} 36 L${m * 150} 18 M${m * 44} 48 L${m * 150} 60`, C.ink, 7);
  }, tilt, s);
}
function boss(x, y, s, t, {laugh = 0, tilt = 0} = {}) {
  layer(x, y, () => {
    path('M-240 420 V150 Q-240 20 -110 10 H110 Q240 20 240 150 V420Z', '#27325f', C.ink, 16); path('M-84 12 L0 160 L84 12Z', '#fff', C.ink, 11); path('M-26 40 H26 L42 250 L0 300 L-42 250Z', C.red, C.ink, 11); path('M-110 12 L-20 260 L-130 170Z M110 12 L20 260 L130 170Z', '#1a2350', C.ink, 11);
    layer(0, 0, () => {
      for (const m of [-1, 1]) path(`M${m * 60} -250 L${m * 196} -330 L${m * 186} -170Z`, '#7a4a22', C.ink, 13);
      oval(0, -130, 196, 172, radial(-40, -190, 260, '#c98a4c', '#9a5f2a', '#6d3d16'), C.ink, 16); for (const m of [-1, 1]) oval(m * 78, -142, 88, 92, '#f7e3bd', C.ink, 11);
      if (laugh) { for (const m of [-1, 1]) { path(`M${m * 78 - 46} -128 Q${m * 78} -188 ${m * 78 + 46} -128`, null, C.ink, 18); layer(m * 190, -100 + 90 * ((t * 1.6) % 1), () => path('M0 -30 C-30 10 -20 26 0 26 C20 26 30 10 0 -30Z', '#6fd0ff', C.ink, 8)); } } else eyes(0, -142, 78, 44, -.4);
      const o = laugh * (30 + 26 * abs(sin(t * 15))); path(`M-46 -92 H46 L0 ${-30}Z`, C.orange, C.ink, 11); if (o) path(`M-40 -44 H40 L0 ${-30 + o}Z`, '#d9341f', C.ink, 10);
    }, tilt);
  }, 0, s);
}
function tie() { path('M-22 36 H22 L12 64 L36 176 L0 214 L-36 176 L-12 64Z', C.blue, C.ink, 10); line('M-20 108 L26 88 M-28 148 L32 124', '#8fb8ff', 9); }
function resume(x, y, s, rot, t, {hot = 0} = {}) {
  layer(x, y, () => {
    box(-296, -386, 620, 820, 16, '#02051255'); box(-310, -404, 620, 820, 16, '#fffdf8', C.ink, 15); flat('CV', -194, -316, 130, C.ink); box(120, -372, 156, 176, 12, '#bfe4ff', C.ink, 10); oval(198, -300, 40, 42, '#d98a36', C.ink, 9); path('M128 -204 Q134 -262 198 -262 Q262 -262 268 -204Z', C.red, C.ink, 9);
    box(-286, -178, 572, 156, 24, mix(0, 1, hot) > .5 ? '#ffb3d1' : '#ffe0ec', C.red, 11); flat('bollemus92@', 0, -98, 92 + 5 * sin(t * 11), '#d3125f', {width: 536});
    for (let i = 0; i < 6; i++) { box(-270, 26 + i * 60, 60 + 440 * hash(i + 4), 24, 12, i % 3 ? '#c9d2e6' : '#7b89a6'); }
  }, rot, s);
}
turbo({score: 'turbo-2', build({at, duration}) {
  const mus = at('hook', 4), bossT = at('boss'), loud = at('boss', 3), job = at('boss', 5), name = at('name'), check = at('name', 4), free = at('name', 9), price = at('price'), sum = at('price', 3), cash = at('price', 8), then = at('then'), full = at('then', 3), fin = at('end'), bio = at('end', 9);
  const typed = 'ditt.navn';
  return {
    captionY: 1560,
    captionHide: [[0, bossT], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .8}, {t: mus, power: 56, flash: .6}, {t: bossT, power: 14, flash: .4}, {t: loud, power: 50, flash: .5}, {t: job, power: 24}, {t: name, power: 14, flash: .4}, {t: free, power: 26}, {t: price, power: 14, flash: .4}, {t: sum, power: 36, flash: .3}, {t: cash, power: 56, flash: .6}, {t: then, power: 14, flash: .4}, {t: full, power: 40, flash: .3}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'swing', 1], [.04, 'boing', .8], [mus, 'punch', 1.2], [mus + .05, 'horn', .7], [bossT, 'swing', .7], [loud, 'boom', .9], [loud + .1, 'boing', .8], [job, 'buzz', .6], [name, 'whoosh', .8], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => [name + .25 + i * .1, 'click', 1]), [free, 'ding', 1.1], [price, 'swing', .7], [sum, 'punch', 1], [cash, 'coins', 1.2], [cash, 'punch', 1.1], [then, 'swing', .7], [full, 'boom', .7], [fin, 'slurp', .7], [bio, 'pop', 1]],
    camera: t => t < bossT ? {zoom: 1.02 + .2 * exp(-6 * t) + .1 * exp(-6 * abs(t - mus)), rot: .014 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The address owns the page.
          stage(t, 'pink', {speed: .5, floor: 1500}); const out = rise(t, mus, 16, 7);
          resume(600, 990 + 8 * sin(t * 6), 1.02, .04 + .02 * sin(t * 5), t, {hot: t > mus ? 1 : 0});
          if (t > mus - .05) bunmouse(800, 1400 - 80 * out, .86 * out, t, {happy: 1, tilt: .12 * sin(t * 9)});
          hero({t, x: 200, y: 1250, s: .92, turn: .4, look: .9, tilt: .07 * sin(t * 22), bulge: 1, feet: stand(), left: [-46, -30, 1], right: [226, 30 + 10 * sin(t * 20), .4], front: tie});
          bang(t - mus, 800, 1320, 360, C.yellow, .26);
          vignette(.5);
        }],
        [bossT, () => {
          stage(t, 'blue', {floor: 1500}); const ha = t > loud, shrink = mix(1, .56, ease(t, loud, loud + .5));
          boss(700, 1130 + 500 * (1 - rise(t, bossT)), 1.16, t, {laugh: ha ? 1 : 0, tilt: ha ? .07 * sin(t * 15) : 0});
          box(330, 1390, 900, 60, 14, '#8a4b20', C.ink, 14); box(380, 1450, 60, 300, 0, '#6d3616', C.ink, 12); box(980, 1450, 60, 300, 0, '#6d3616', C.ink, 12);
          resume(560, 1300, .34, -.12, t, {hot: 1});
          if (ha) card(300, 760, 480 + 14 * sin(t * 20), 180, () => flat('BOLLEMUS?!', 0, 4, 82, C.red, {width: 430}), {s: rise(t, loud), rot: -.06});
          hero({t, x: 176, y: 1500 - 312 * shrink, s: .92 * shrink, turn: .3, look: .9, tilt: .05 * sin(t * 26), bulge: ha ? 1 : .5, feet: stand(), left: [-66, 20, .8], right: [90, 20, -.8], front: tie});
          vignette(.45);
        }],
        [name, () => {
          stage(t, 'teal', {floor: 1500}); const inn = 600 * (1 - rise(t, name)), n = Math.floor(clamp((t - name - .2) / .95) * typed.length + .001);
          laptop(650, 1000 + inn, 1.2, 0, () => {
            box(-300, -190, 600, 90, 0, C.deep); flat('Er navnet ditt ledig?', 0, -142, 50, '#fff', {width: 540});
            box(-266, -70, 532, 104, 20, '#fff', C.ink, 9); flat(typed.slice(0, n) + (Math.floor(t * 4) % 2 ? '|' : ''), -244, -16, 56, C.ink, {align: 'left', width: 236}); flat('@epost.no', 250, -16, 46, C.green, {align: 'right', width: 214});
            const on = t > check; box(-266, 62, 532, 96, 20, on ? C.yellow : '#d5dceb', C.ink, 9); flat(on ? 'SJEKK NAVNET' : '...', 0, 112, 60, C.ink);
          });
          paw(930 + 14 * sin(t * 9), 1250 - 60 * pulse(t, free, .16), -.5, 1.3);
          hero({t, x: 160, y: 1262 + inn, s: .76, turn: .4, look: .8, tilt: .05 * sin(t * 8), wink: pulse(t, free + .2, .16), feet: stand(), left: [-170, 90, -.2], right: [200, 60, .3], front: tie});
          vignette();
        }],
        [price, () => {
          const won = t > cash; stage(t, won ? 'green' : 'orange');
          row(t, sum - .3, 716, 820, 'Epost.no, første år', '495 kr', {size: 140, w: 600});
          row(t, cash, 716, 1090, 'Tilbake via Sparebørsen', '26,6 %', {on: true, size: 140, w: 600});
          hero({t, x: 196, y: 1200, s: .84, turn: .2, look: .8, tilt: .07 * sin(t * 7), bulge: won && t < cash + .4 ? 1 : 0, wink: pulse(t, cash + .6, .18), feet: stand(), ...(won ? cheer(t, 200, 200) : {left: [-170, 80, -.2], right: [180, 40, .4]}), front: tie});
          if (won) coins(t - cash, 760, 1100, 34);
          vignette();
        }],
        [then, () => {
          stage(t, 'violet'); const inn = rise(t, then);
          almanac(730, 1010, 1.12 * inn, .04 * sin(t * 5), 'ÅR 2', '', 0); if (t > full - .1) { flat('990', 730, 1040, 230 * rise(t, full - .08), C.ink, {width: 440}); flat('kr i året', 730, 1190, 84, '#4b5670'); }
          hero({t, x: 220, y: 1170, s: .88, turn: .3, look: .8, tilt: .05 * sin(t * 6), feet: stand(), left: [-160, 80, -.3], right: [220, -60 + 10 * sin(t * 9), .6], front: tie});
          vignette();
        }],
        [fin, () => {
          // Retirement by the pool.
          box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#bfeaff')); layer(890, 760, () => { for (let i = 0; i < 12; i++) line(`M0 -130 V-176`, C.orange, 18), ctx.rotate(tau / 12); oval(0, 0, 104, 104, C.yellow, C.ink, 14); }, t * .4);
          ground(1300, '#ffe0a0'); path('M-200 1500 Q200 1450 540 1500 T1280 1490 V2200 H-200Z', '#2ba4f5', C.ink, 13);
          const inn = 500 * (1 - rise(t, fin, 13, 8));
          layer(730, 1290 + inn, () => { for (const [u, h] of [[-250, 120], [180, 120]]) line(`M${u} 40 V${40 + h}`, C.ink, 30); path('M-290 30 L210 30 L330 -200 L372 -178 L250 76 H-290Z', C.red, C.ink, 15); for (let i = 0; i < 4; i++) line(`M${-200 + i * 110} 34 v36`, '#fff', 22); });
          bunmouse(740, 1140 + inn, .92, t, {shades: true, tilt: .06 * sin(t * 3), legs: false});
          layer(960, 1150 + inn, () => { path('M-50 -60 H50 L30 60 H-30Z', '#ff9d1c', C.ink, 11); line('M10 -50 L44 -130', C.red, 13); oval(-46, -60, 34, 34, C.yellow, C.ink, 9); }, .06 * sin(t * 4));
          hero({t, x: 220, y: 1190 + inn, s: .86, turn: .3, tilt: .07 * sin(t * 6.4), wink: pulse(t, fin + .8, .2), feet: stand(), left: [-160, 90, -.3], right: [216, -220 + 26 * sin(t * 13), 1], front: tie});
          vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Epost.no');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HETER E-POSTEN', 540, 326, 118); slam(t, t < mus ? -.35 : mus, t < mus ? 'DIN FORTSATT ...' : 'BOLLEMUS92?!', 540, 458, t < mus ? 118 : 150, {fill: C.yellow, rot: -.02}); }],
        [bossT, () => { slam(t, bossT, t < job ? 'SJEFEN LESER HØYT' : 'PÅ JOBBINTERVJUET!', 540, 380, 112, {fill: C.yellow}); }],
        [name, () => { slam(t, name, 'ER NAVNET DITT', 540, 350, 124); slam(t, name + .15, 'LEDIG?', 540, 480, 150, {fill: C.yellow}); note('Reklamefri e-post med 10 GB plass'); }],
        [price, () => { const w = t > cash; slam(t, w ? cash : price, w ? '26,6 % TILBAKE' : 'FØRSTE ÅR', 540, 400, 136, {fill: w ? C.yellow : C.paper}); note('26,6 % av 495 kr er rundt 131 kr · når kjøpet er godkjent'); }],
        [then, () => { slam(t, then, 'ETTERPÅ', 540, 400, 150); note('Fornyes automatisk hvert år, til du sier opp'); }],
        [fin, () => outro(t, fin, bio, 'FARVEL, BOLLEMUS', '26,6 % tilbake på ny e-post', {size: 112, small: 70})],
      ]);
    },
  };
}});
