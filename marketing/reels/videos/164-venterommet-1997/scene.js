// 164 · A magazine from 1997. Price and renewal are Bladkongen's, the rate is Sparebørsen's (script.json).
function venterom(t, fresh = 0) {
  box(-200, -200, 1480, 2320, 0, down(300, 1500, fresh ? '#9fe8d0' : '#a9b48c', fresh ? '#e2fff4' : '#7f8a66')); for (let i = 0; i < 9; i++) line(`M${i * 150 - 40} -100 V1400`, fresh ? '#ffffff60' : '#6b7552', 26);
  layer(150, 700, () => { box(-110, -90, 220, 180, 10, '#fff', C.ink, 13); if (fresh) heart(0, 0, .4, 0); else { path('M-90 60 L-20 -40 L30 20 L60 -20 L90 60Z', '#8a9a70', C.ink, 9); } }, fresh ? 0 : .16);
  layer(900, 720, () => { oval(0, 0, 104, 104, '#fff', C.ink, 15); layer(0, 0, () => line('M0 10 V-70', C.red, 11), t * (fresh ? 1 : 26)); layer(0, 0, () => line('M0 10 V-48', C.ink, 15), t * (fresh ? .1 : 2.2)); });
  box(-200, 1400, 1480, 800, 0, fresh ? '#0f8f7a' : '#4d5638', C.ink, 14); for (let i = 0; i < 9; i++) line(`M${i * 170 - 100} 1410 L${i * 230 - 420} 2100`, '#00000022', 10);
}
function spindelvev(x, y, s, flip = 1) { layer(x, y, () => { for (let i = 0; i < 5; i++) { const a = i * PI / 8; line(`M0 0 L${330 * cos(a)} ${330 * sin(a)}`, '#ffffffc0', 6); } for (const r of [90, 170, 250, 320]) { let d = ''; for (let i = 0; i < 5; i++) { const a = i * PI / 8; d += i ? ` Q${r * .82 * cos(a - PI / 16)} ${r * .82 * sin(a - PI / 16)} ${r * cos(a)} ${r * sin(a)}` : `M${r} 0`; } line(d, '#ffffffc0', 6); } }, 0, s * flip, s); }
function edderkopp(x, y, t) { line(`M${x} -100 V${y}`, '#ffffffc0', 6); layer(x, y, () => { for (const m of [-1, 1]) for (let i = 0; i < 4; i++) line(`M${m * 20} ${-10 + i * 10} L${m * 60} ${-34 + i * 22 + 5 * sin(t * 9 + i)} L${m * 82} ${4 + i * 22}`, C.ink, 9); oval(0, 6, 46, 44, '#3b3f52', C.ink, 9); eyes(0, 0, 18, 15, .4 * sin(t * 4)); }); }
// A magazine, front cover. old: brown, torn and dusty.
function blad(x, y, s, rot, {old = 0, title = 'UKE|BLADET', year = '', col = C.red, face = 1, look = 0, shut = 0} = {}) {
  layer(x, y, () => {
    box(-152, -206, 330, 430, 8, '#02051240'); box(-150, -210, 316, 424, 8, old ? '#cdbb8c' : '#fff', C.ink, 11); path(old ? 'M-160 -218 H150 V120 L118 160 L140 214 H-160Z' : 'M-160 -218 H150 V214 H-160Z', old ? '#d9a441' : col, C.ink, 13);
    title.split('|').forEach((w, i, a) => flat(w, -5, -160 + i * 66, a.length > 1 ? 64 : 88, old ? '#5b2a10' : '#fff', {width: 280}));
    if (face) { oval(-5, 50, 92, 84, old ? '#f0d9a0' : '#ffe9a0', C.ink, 11); eyes(-5, 34, 36, 24, look, {shut}); path('M-36 78 Q-5 112 26 78', null, C.ink, 10); }
    if (year) { box(-150, 142, 170, 62, 8, old ? '#fff1c4' : C.yellow, C.ink, 9); flat(year, -65, 175, 52, C.ink); }
    if (old) for (let i = 0; i < 12; i++) oval(-140 + 270 * hash(i + 2), -200 + 390 * hash(i + 40), 7 + 9 * hash(i), 6 + 7 * hash(i), '#7a5a2470');
  }, rot, s);
}
const skjegg = (tilt, long = 1, turn = 0) => onHead(() => { path(`M-120 80 C-140 ${200 + 120 * long} -70 ${240 + 190 * long} 30 ${250 + 210 * long} C130 ${240 + 190 * long} 200 ${200 + 120 * long} 172 70 C126 150 90 116 30 114 C-30 118 -70 156 -120 80Z`, '#eef2fb', C.ink, 13); for (const m of [-50, 20, 90]) line(`M${m} 190 Q${m + 14} ${220 + 80 * long} ${m} ${230 + 130 * long}`, '#c3ccda', 9); path('M-60 92 Q-10 62 28 92 Q70 60 122 84 Q80 128 28 106 Q-20 132 -60 92Z', '#fff', C.ink, 11); }, tilt, turn);
function pc97(x, y, s, t, draw) { layer(x, y, () => { box(-230, -260, 460, 380, 34, '#e3dcc4', C.ink, 16); box(-184, -216, 368, 276, 26, '#0b2a5c', C.ink, 13); ctx.save(); const p = new Path2D(); p.roundRect(-178, -210, 356, 264, 22); ctx.clip(p); draw(); for (let i = 0; i < 9; i++) line(`M-178 ${-200 + i * 32} H178`, '#ffffff14', 6); ctx.restore(); box(-90, 120, 180, 40, 6, '#c9c0a2', C.ink, 12); box(-280, 160, 560, 120, 16, '#e3dcc4', C.ink, 15); box(40, 192, 190, 22, 6, C.ink); oval(-220, 220, 15, 15, sin(t * 16) > 0 ? C.mint : '#0a6b45', C.ink, 6); }, 0, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const ready = at('hook', 2), year = at('hook', 6), joke = at('joke'), net = at('joke', 4), shop = at('shop'), n15 = at('shop', 4), n369 = at('shop', 10), per = at('per'), n25 = at('per', 3), cash = at('cash'), pct = at('cash', 5), hon = at('honest'), auto = at('honest', 2), stop = at('honest', 5), fin = at('end'), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, joke], [fin, duration]],
    hits: [{t: .02, power: 22, flash: .8}, {t: ready, power: 24}, {t: year, power: 70, flash: .7}, {t: joke, power: 14, flash: .4}, {t: net, power: 40, flash: .3}, {t: shop, power: 14, flash: .4}, {t: n15, power: 30}, {t: n369, power: 50, flash: .4}, {t: per, power: 14, flash: .4}, {t: n25, power: 36}, {t: cash, power: 14, flash: .4}, {t: pct, power: 50, flash: .5}, {t: hon, power: 14, flash: .4}, {t: auto, power: 24}, {t: stop, power: 44, flash: .3}, {t: fin, power: 26, flash: .6}, {t: bio, power: 14}],
    sfx: [[0, 'bell', .9], [ready, 'swing', .7], [year, 'boom', 1.2], [year, 'scratch', .9], [joke, 'swing', .6], [net - .2, 'ufo', .8], [net, 'ding', 1], [shop, 'whoosh', .9], [n15, 'pop', 1.1], [n369, 'kaching', 1.1], [per, 'swing', .6], [n25, 'punch', 1], [cash, 'swing', .6], [pct, 'coins', 1.1], [pct, 'punch', .8], [hon, 'swing', .6], [auto, 'riser', .5], [stop, 'press', 1], [fin, 'horn', .8], [fin, 'whoosh', .9], [bio, 'ding', .8]],
    camera: t => t < joke ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-5 * abs(t - year)), rot: .01 * sin(t * 4)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          venterom(t); spindelvev(-10, 560, 1); spindelvev(1090, 560, .8, -1); edderkopp(720, 720 + 60 * sin(t * 2.4), t);
          for (const x of [150, 540, 930]) { box(x - 150, 1210, 300, 66, 18, '#c96a08', C.ink, 13); box(x - 140, 960, 280, 250, 26, '#d98a3e', C.ink, 13); for (const m of [-110, 110]) line(`M${x + m} 1276 V1420`, C.ink, 20); }
          hero({t, x: 540, y: 1080, s: .98, look: t > year ? 0 : .5 * sin(t * 4), bulge: t > year ? 1 : 0, tilt: .04 * sin(t * 5), feet: [[-70, 270, .2], [70, 270, -.2]], left: [-130, 210, -.1], right: [130, 210, .1], front: () => skjegg(.04 * sin(t * 5), 1)});
          blad(540, 1405, .84 + (t > year ? .12 * exp(-6 * (t - year)) : 0), .03 * sin(t * 4), {old: 1, year: '1997', look: .4 * sin(t * 3)}); for (const m of [-1, 1]) paw(540 + m * 130, 1412, m * .2, .98);
          for (let i = 0; i < 16; i++) { const v = (t * .35 + hash(i)) % 1; oval(330 + 430 * hash(i + 9) + 30 * sin(t * 2 + i), 1300 - 420 * v, 8, 8, `rgba(255,250,220,${.7 * (1 - v)})`); }
          vignette(.5);
        }],
        [joke, () => {
          // The page he is reading.
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, joke)); layer(690, 1040 + inn, () => { box(-330, -400, 676, 830, 14, '#02051240'); box(-340, -410, 676, 830, 14, '#efdfb0', C.ink, 15); flat('Side 14 · 1997', 0, -350, 46, '#7a5a24', {weight: 800}); flat('INTERNETT', 0, -262, 112, C.ink, {width: 610}); flat('er på vei!', 0, -168, 78, C.red); line('M-300 -112 H300', C.ink, 8); for (let i = 0; i < 3; i++) line(`M-290 ${340 + i * 28} H${290 - i * 90}`, '#b79c62', 11); }, .02 * sin(t * 4));
          pc97(690, 1160 + inn, .78, t, () => { if (t < net) { flat('KOBLER TIL', 0, -100, 48, C.mint, {width: 320}); for (let i = 0; i < 6; i++) if (i < ((t - joke) * 8) % 7) box(-150 + i * 52, -50, 38, 50, 5, C.mint); } else { flat('PLING!', 0, -120, 90, C.yellow, {width: 320}); flat('Du har post', 0, -30, 48, C.paper, {width: 320}); } });
          hero({t, x: 185, y: 1200 + inn, s: .84, turn: .4, look: .8, bulge: t > net ? 1 : 0, tilt: .05 * sin(t * 6), feet: stand(), left: t > net ? [-170, -190, -.5] : [-150, 80, -.2], right: t > net ? [150, -190, .5] : [200, 20, .3], front: () => skjegg(.05 * sin(t * 6), .7, .4)});
          vignette(.4);
        }],
        [shop, () => {
          stage(t, 'red', {floor: 1490}); const inn = 500 * (1 - rise(t, shop)), cols = ['#1457e6', '#0a9a5f', '#ff8a00', '#5a1fc4', '#e5287d'], n = Math.floor(clamp((t - shop) / max(.1, n15 - shop + .25)) * 15);
          for (let i = 0; i < n; i++) { const v = shop + i * (n15 - shop + .25) / 15, k = 1 - exp(-12 * (t - v)); blad(560 + (i % 5) * 104, 850 + Math.floor(i / 5) * 118 - 500 * (1 - k), .52, (hash(i) - .5) * .22, {title: 'VI|MENN', col: cols[i % 5], shut: 1}); }
          if (t > n369 - .05) row(t, n369, 720, 1360, '15 nummer av Vi Menn', '369 kr', {on: true, w: 610, size: 126});
          else if (t > n15 - .05) badge(760, 1360, 120 * rise(t, n15), .05 * sin(t * 5), C.yellow, () => flat('15', 0, 4, 140, C.ink));
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, n369 + .4, .18), feet: stand(), left: [-160, 80, -.2], right: [190, -140 + 20 * sin(t * 12), .5]});
          vignette(.35);
        }],
        [per, () => {
          stage(t, 'orange', {floor: 1490}); blad(710, 1080, 1.34, -.05 + .03 * sin(t * 5), {title: 'VI|MENN', col: '#1457e6', look: -.5});
          badge(830, 1330, 176 * rise(t, n25), .08 * sin(t * 5), C.mint, () => { flat('under', 0, -58, 54, C.ink); flat('25 kr', 0, 26, 104, C.ink, {width: 290}); });
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, tilt: .07 * sin(t * 8), feet: stand(), ...cheer(t, 195, 200)}); vignette(.35);
        }],
        [cash, () => {
          stage(t, 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), w = t > pct;
          for (let i = 0; i < 4; i++) blad(560 + i * 120, 1370 + inn, .46, -.16 + i * .1, {title: 'VI|MENN', col: ['#c50f2f', '#1457e6', '#5a1fc4', '#ff8a00'][i], shut: 1});
          badge(700, 890, 236 * rise(t, w ? pct : cash), .05 * sin(t * 4), w ? C.mint : C.paper, () => { if (w) { flat('9,5 %', 0, -26, 146, C.ink, {width: 390}); flat('tilbake', 0, 74, 66, C.ink); } else flat('+', 0, 4, 280, '#0a7f8c'); });
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), bulge: w && t < pct + .5 ? 1 : 0, feet: stand(), ...(w ? cheer(t, 200, 200) : {left: [-160, 80, -.2], right: [210, 0, .4]})});
          coins(t - pct, 700, 900, 34); vignette(.35);
        }],
        [hon, () => {
          // The magazines go round and round until he presses the button.
          const off = t > stop, spin = off ? stop * 3 + (1 - exp(-4 * (t - stop))) * .5 : t * 3; stage(t, off ? 'green' : 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, hon));
          layer(710, 1010 + inn, () => { ctx.save(); ctx.setLineDash([70, 34]); ctx.lineDashOffset = -spin * 150; oval(0, 0, 270, 270, null, C.ink, 50); ctx.lineDashOffset = -spin * 150; oval(0, 0, 270, 270, null, off ? '#8c9bbd' : C.yellow, 26); ctx.restore(); for (let i = 0; i < 4; i++) { const a = spin * .55 + i * tau / 4; blad(270 * cos(a), 270 * sin(a), .4, .1 * sin(a), {title: 'VI|MENN', col: ['#c50f2f', '#1457e6', '#5a1fc4', '#ff8a00'][i], shut: off ? 1 : 0}); } });
          layer(710, 1010 + inn, () => { oval(0, 14, 122, 122, '#6d0a22', C.ink, 14); oval(0, off ? 10 : -10, 116, 112, C.red, C.ink, 13); flat('SI OPP', 0, off ? 12 : -8, 58, '#fff', {width: 190}); });
          hero({t, x: 185, y: 1190 + inn, s: .86, turn: .4, look: .8, mad: off ? 0 : .4, tilt: .06 * sin(t * 8), wink: pulse(t, stop + .4, .18), feet: stand(), left: [-160, 80, -.2], right: off ? [270, -120, .5] : [200, -140 + 30 * sin(t * 12), .5]});
          vignette(.35);
        }],
        [fin, () => {
          venterom(t, 1); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 14 * abs(sin(t * 5.6));
          for (const x of [230, 800]) { box(x - 210, 1230, 420, 66, 18, C.blue, C.ink, 13); box(x - 196, 960, 392, 270, 26, '#6b95ff', C.ink, 13); for (const m of [-150, 150]) line(`M${x + m} 1296 V1420`, C.ink, 20); }
          granny0(800, 1080 + inn - hop, t); hero({t, x: 230, y: 1080 + inn - hop, s: .92, tilt: .07 * sin(t * 5.6), wink: pulse(t, fin + .8, .2), feet: [[-70, 270, .2], [70, 270, -.2]], left: [-190, -190 + 24 * sin(t * 13), -.8], right: [120, 190, .1], front: () => blad(20, 200, .62, .04, {title: 'VI|MENN', col: C.red, shut: 1})});
          party(t - fin, 540, 1000); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      ad('Bladkongen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'BLADET ER FRA', 540, 350, 128, {fill: C.yellow, rot: -.02}); slam(t, year, '1997!', 540, 498, 156); }],
        [joke, () => { slam(t, joke, 'SISTE NYTT', 540, 390, 156, {fill: C.yellow}); }],
        [shop, () => { slam(t, shop, '15 BLADER', 540, 350, 160, {fill: C.yellow}); slam(t, n369, 'for 369 kr', 540, 482, 98); note('Pris hos Bladkongen 24.12.2026'); }],
        [per, () => { slam(t, per, 'PER BLAD?', 540, 390, 156, {fill: C.yellow}); note('369 kr delt på 15 er 24,60 kr'); }],
        [cash, () => { slam(t, t < pct ? cash : pct, t < pct ? 'OG SÅ ...' : 'FÅ 9,5 %', 540, 390, 160, {fill: C.yellow}); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [hon, () => { slam(t, hon, t < stop ? 'FORNYES SELV' : 'SI OPP I TIDE', 540, 390, 134, {fill: C.yellow}); note('Løper hos forlaget til du sier opp'); }],
        [fin, () => outro(t, fin, bio, 'BYTT UT 1997!', '15 Vi Menn for 369 kr', {size: 140, small: 80})],
      ]);
    },
  };
}});
// The next patient is hooked too.
function granny0(x, y, t) { hero({t, x, y, s: .92, flip: -1, look: .4, tilt: .06 * sin(t * 5.6 + 1), feet: [[-70, 270, .2], [70, 270, -.2]], left: [-120, 200, -.1], right: [120, 200, .1], front: () => { granny(.06 * sin(t * 5.6 + 1)); layer(0, 210, () => blad(0, 0, .72, -.03, {title: 'VI|MENN', col: '#1457e6', shut: 1}), 0, -1, 1); }}); }
