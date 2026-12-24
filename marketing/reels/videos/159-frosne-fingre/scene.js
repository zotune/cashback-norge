// 159 · Icicle fingers. The price is AktivVinter's and the rate is Sparebørsen's (script.json).
// A big mitt with five icicles. warm: 0 to 1 turns ice into fingers.
function ishaand(x, y, s, rot, t, {warm = 0, broken = -1} = {}) {
  layer(x, y, () => {
    [[-150, -40, -.5, 210], [-86, -128, -.16, 300], [0, -150, 0, 330], [84, -130, .16, 300], [152, -60, .42, 240]].forEach(([a, b, r, h], i) => layer(a, b, () => {
      if (warm > .5) { const l = 160 + h * .18; box(-42, -l, 84, l + 60, 42, '#8a4b32', C.ink, 14); line(`M-14 ${-l + 40} V-20`, '#b97355', 14); return; }
      const cut2 = i === broken ? .35 : 1; path(cut2 < 1 ? `M-50 40 L-38 ${-h * .3} L-10 ${-h * .22} L14 ${-h * .36} L40 ${-h * .24} L50 40Z` : `M-50 40 Q-46 ${-h * .4} 0 ${-h} Q46 ${-h * .4} 50 40Z`, linear(-50, 0, 50, 0, '#ffffff', '#9fe3ff', '#4fb8ea'), C.ink, 14); if (cut2 === 1) line(`M-20 10 Q-20 ${-h * .4} -4 ${-h * .66}`, '#ffffffe0', 13);
    }, r));
    path('M-190 -60 Q0 -190 190 -60 L160 130 Q0 190 -160 130Z', warm > .5 ? '#8a4b32' : linear(0, -150, 0, 150, '#bdeaff', '#8a4b32'), C.ink, 16); box(-176, 110, 352, 130, 30, C.red, C.ink, 15); for (let i = 0; i < 6; i++) line(`M${-130 + i * 52} 130 V220`, '#8c0c28', 11);
  }, rot, s);
}
function snoe(t, n = 60) { for (let i = 0; i < n; i++) { const r = 6 + 16 * hash(i + 7); oval((hash(i) * 1300 + 60 * sin(t * 2 + i) - t * 320 * (.4 + hash(i + 3)) + 13000) % 1300 - 100, (hash(i + 50) * 2000 + t * 420 * (.5 + hash(i + 9))) % 2000 - 40, r, r, '#ffffffd0'); } }
function fjell(t, warm = 0) { box(-200, -200, 1480, 2320, 0, down(200, 1500, warm ? '#ff9d1c' : '#0f6fc4', warm ? '#ffe09a' : '#bfe6ff')); path('M-200 1200 L160 720 L360 980 L640 640 L980 1040 L1300 800 V1560 H-200Z', warm ? '#e5762a' : '#6aa9dd', C.ink, 12); path('M160 720 L90 814 L170 850 L230 810Z M640 640 L550 750 L640 800 L740 760Z', '#fff'); path('M-200 1440 Q300 1380 700 1440 T1300 1430 V2200 H-200Z', '#fff', C.ink, 13); }
function varmer(x, y, s, rot, t, k = 0) { layer(x, y, () => { for (const m of [-54, 0, 54]) line(`M${m} ${-140 - 10 * sin(t * 6 + m)} q22 -26 0 -52 q-22 -26 0 -52`, '#fff6dcd0', 15); box(-120, -110, 240, 230, 56, k % 2 ? C.orange : C.red, C.ink, 15); box(-100, -92, 200, 40, 20, '#ffffff40'); eyes(0, -6, 48, 26, 0, {shut: 1}); path('M-30 44 Q0 78 30 44', null, C.ink, 11); for (const m of [-82, 82]) oval(m, 34, 18, 13, '#ff8fb8'); }, rot, s); }
const frostNose = (tilt, turn = 0) => onHead(() => { path('M12 86 Q16 170 30 214 Q46 170 52 84Z', '#bdeaff', C.ink, 9); for (const [x, y] of [[-140, -40], [-100, -110], [180, -60]]) star(x, y, 40, '#dff6ff', x); path('M-160 -110 C-150 -250 -30 -300 40 -296 C130 -290 210 -230 220 -120 Q30 -190 -160 -110Z', '#1457e6', C.ink, 14); path('M-172 -92 Q30 -186 232 -104 L226 -50 Q30 -130 -164 -40Z', '#fff', C.ink, 13); oval(34, -312, 48, 48, '#fff', C.ink, 12); }, tilt, turn);
turbo({score: 'turbo-0', build({at, duration}) {
  const ice = at('hook', 4), how = at('how'), msg = at('how', 5), shop = at('shop'), ten = at('shop', 2), price = at('shop', 6), cash = at('cash'), pct = at('cash', 5), tip = at('tip'), over = at('tip', 4), free = at('tip', 7), fin = at('end'), bio = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, how], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .8}, {t: ice, power: 50, flash: .6}, {t: how, power: 14, flash: .4}, {t: msg, power: 70, flash: .6}, {t: shop, power: 14, flash: .4}, {t: ten, power: 20}, {t: price, power: 50, flash: .4}, {t: cash, power: 14, flash: .4}, {t: pct, power: 50, flash: .5}, {t: tip, power: 14, flash: .4}, {t: over, power: 26}, {t: free, power: 40, flash: .3}, {t: fin, power: 26, flash: .6}, {t: bio, power: 14}],
    sfx: [[0, 'whoosh', 1.2], [0, 'punch', .9], [.3, 'buzz', .3], [ice, 'shatter', 1.2], [how, 'swing', .6], [how + .4, 'click', 1], [how + .75, 'click', 1], [how + 1.05, 'click', 1], [msg, 'shatter', 1.5], [msg, 'punch', 1], [shop, 'swing', .6], [ten, 'pop', 1], [price, 'kaching', 1.1], [cash, 'swing', .6], [pct, 'coins', 1], [pct, 'punch', .9], [tip, 'slide', .8], [over, 'pop', 1], [free, 'bell', .9], [fin, 'splash', .9], [fin + .1, 'horn', .7], [bio, 'ding', .8]],
    camera: t => t < how ? {zoom: 1.04 + .16 * exp(-6 * t), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          fjell(t); const br = 6 * sin(t * 44);
          hero({t, x: 540 + br, y: 1060, s: 1.02, bulge: 1, look: .8 * sin(t * 5), tilt: .03 * sin(t * 44), feet: stand(), left: [-250, 60, -.4], right: [250, 60, .4], front: () => frostNose(.03 * sin(t * 44))});
          for (const m of [-1, 1]) ishaand(540 + m * 312 + br * 1.5, 1230 + 16 * sin(t * 5 + m), 1.02, m * .16 + .02 * sin(t * 40), t);
          for (let i = 0; i < 5; i++) star(140 + 200 * i, 900 + 240 * hash(i), 40 * abs(sin(t * 6 + i * 2)), '#fff', t);
          snoe(t); vignette(.4);
        }],
        [how, () => {
          const hit = t > msg, u = t - msg; stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, how)), txt = ['', 'K', 'Km', 'Kmmn', 'Kmmnmr nå'][Math.min(4, Math.floor((t - how) / .33))];
          phone(520, 1040 + inn, 1.12, hit ? .04 * sin(t * 40) * exp(-3 * u) : .02 * sin(t * 6), () => {
            box(-254, -406, 508, 150, 0, C.green); flat('Mamma', 0, -300, 58, '#fff'); box(-230, -226, 360, 110, 30, '#fff', C.ink, 9); flat('Hvor er du?', -204, -170, 50, C.ink, {align: 'left', width: 320, weight: 800});
            box(-150, -80, 380, 116, 30, C.mint, C.ink, 9); flat(txt + (sin(t * 14) > 0 ? '|' : ''), -124, -20, 56, C.ink, {align: 'left', width: 340});
            for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) box(-232 + i * 78, 130 + j * 92, 68, 80, 12, '#fff', '#4b5670', 6);
            if (hit) { line('M60 180 L-20 60 L-120 90 M60 180 L-60 260 L-190 230 M60 180 L150 60 L120 -80 M60 180 L190 220 M60 180 L20 320 L90 410', C.ink, 10); oval(60, 180, 46, 42, '#dff6ff', C.ink, 9); }
          });
          const tap = hit ? 0 : 70 * abs(sin((t - how) * 9.4)); layer(0, 0, () => ishaand(mix(840, 760, hit ? exp(-9 * u) : 0) + tap * .6, 1530 + tap + inn, .86, -.42, t, {broken: hit ? 1 : -1}));
          if (hit) { spray(u, 600, 1180, 22, {speed: 1000, up: 500, seed: 31, draw: i => path('M-20 -30 L26 -10 L6 34Z', i % 2 ? '#dff6ff' : '#4fb8ea', C.ink, 7)}); }
          hero({t, x: 150, y: 1210 + inn, s: .78, turn: .5, look: .9, bulge: hit ? 1 : 0, mad: hit ? 0 : .4, tilt: .03 * sin(t * 40), feet: stand(), left: [-150, 80, -.2], right: hit ? [170, -190, .5] : [180, 50, .3], front: () => frostNose(.03 * sin(t * 40), .5)});
          vignette(.4);
        }],
        [shop, () => {
          stage(t, 'orange', {floor: 1490}); const inn = 500 * (1 - rise(t, shop));
          for (let i = 0; i < 6; i++) { const v = ten - .2 + i * .08; if (t > v) varmer(500 + (i % 3) * 200, 800 + Math.floor(i / 3) * 280, .74 * rise(t, v), .08 * sin(t * 5 + i), t, i); }
          row(t, price - .06, 720, 1330, '10 par håndvarmere', '199 kr', {on: true, w: 600});
          hero({t, x: 190, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, price + .4, .18), feet: stand(), left: [-160, 40, -.2], right: [170, -110 + 18 * sin(t * 12), .4], front: () => { varmer(-160, 30, .5, -.1, t); }});
          vignette(.3);
        }],
        [cash, () => {
          stage(t, 'red', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), w = t > pct ? 1 : 0;
          badge(700, 870, 236 * rise(t, w ? pct : cash), .05 * sin(t * 4), w ? C.mint : C.paper, () => { if (w) { flat('7,6 %', 0, -26, 146, C.ink, {width: 390}); flat('tilbake', 0, 74, 66, C.ink); } else flat('+', 0, 4, 280, C.red); });
          varmer(620, 1350 + inn, .82, -.08 + .04 * sin(t * 7), t); varmer(850, 1350 + inn, .82, .08 + .04 * sin(t * 7 + 1), t, 1);
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), wink: pulse(t, pct + .5, .18), feet: stand(), ...(w ? cheer(t, 200, 200) : {left: [-160, 80, -.2], right: [210, 0, .4]})});
          coins(t - pct, 700, 900, 30); vignette(.35);
        }],
        [tip, () => {
          fjell(t); const inn = 700 * (1 - rise(t, tip, 12, 8));
          layer(690 + inn, 1290 + 6 * sin(t * 14), () => { path('M-330 150 H250 Q330 150 330 70', null, C.ink, 40); path('M-330 150 H250 Q330 150 330 70', null, '#ffb000', 20); box(-270, -20, 520, 130, 24, '#a4561c', C.ink, 15); });
          layer(690 + inn, 1180 + 6 * sin(t * 14), () => { for (const [a, c] of [[-150, C.red], [-104, C.blue]]) { line(`M${a} 90 V-330 q0 -50 30 -60`, C.ink, 40); line(`M${a} 90 V-330 q0 -50 30 -60`, c, 22); } path('M-30 90 V-90 H60 V20 Q160 20 170 90Z', '#1b2140', C.ink, 14); box(-34, -104, 100, 40, 12, '#c9d2e6', C.ink, 10); varmer(190, 30, .5, .1, t); oval(120, -150, 96, 84, C.yellow, C.ink, 14); box(40, -170, 170, 56, 26, '#8fdcff', C.ink, 12); });
          if (t > over - .05) card(690, 730, 600, 190, () => { flat(t > free ? 'GRATIS FRAKT' : 'Over 1 499 kr', 0, 4, t > free ? 86 : 84, t > free ? C.green : C.ink, {width: 550}); }, {s: rise(t, t > free ? free : over), rot: -.03});
          hero({t, x: 200, y: 1190, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 9), feet: run(t, 16), left: [-150, 60, -.3], right: [230, 40, .3]});
          snoe(t, 40); vignette(.35);
        }],
        [fin, () => {
          fjell(t, 1); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 16 * abs(sin(t * 6.7));
          hero({t, x: 540, y: 1090 + inn - hop, s: 1, tilt: .06 * sin(t * 6.7), wink: pulse(t, fin + .8, .2), feet: stand(), left: [-250, 60, -.4], right: [250, 60, .4]});
          for (const m of [-1, 1]) { ishaand(540 + m * 312, 1230 + inn - hop, .98, m * (.16 + .16 * sin(t * 9)), t, {warm: 1}); varmer(540 + m * 312, 1256 + inn - hop, .5, m * .16, t, m > 0 ? 1 : 0); }
          spray(t - fin, 540, 900, 26, {speed: 1100, up: 700, seed: 5, draw: () => path('M0 -30 Q24 6 0 22 Q-24 6 0 -30Z', '#8fdcff', C.ink, 6)}); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      ad('AktivVinter');
      cut(t, [
        [-1, () => { slam(t, -.4, 'FINGRENE MINE', 540, 350, 128, {fill: C.yellow, rot: -.02}); slam(t, ice, 'ER ISTAPPER!', 540, 480, 124); }],
        [how, () => { slam(t, t < msg ? how : msg, t < msg ? 'ÉN MELDING' : 'KNEKK!', 540, 390, t < msg ? 140 : 190, {fill: C.yellow}); }],
        [shop, () => { slam(t, shop, '10 PAR VARME', 540, 350, 134, {fill: C.yellow}); slam(t, price, 'for 199 kr', 540, 476, 100); note('Accezzi håndvarmere, pris 24.12.2026'); }],
        [cash, () => { slam(t, t < pct ? cash : pct, t < pct ? 'OG SÅ ...' : 'FÅ 7,6 %', 540, 390, 160, {fill: C.yellow}); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [tip, () => { slam(t, tip, 'HANDLE SAMLET', 540, 380, 126, {fill: C.yellow}); slam(t, free, 'over 1 499 kr', 540, 500, 88); }],
        [fin, () => outro(t, fin, bio, 'TIN FINGRENE!', '199 kr for 10 par', {size: 142, small: 86})],
      ]);
    },
  };
}});
