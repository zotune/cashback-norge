// 196 · Forty minutes. What a shower costs is Smarte Penger's sum (script.json).
const flis = (c = '#ffffff24') => { for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) box(18 + i * 180, 540 + j * 140, 166, 126, 10, c); };
function dusj(x, y, s, t, {on = 1, eco = 0, face = 0, cold = 0, n = 9} = {}) {
  layer(x, y, () => {
    line('M150 -170 V-60 Q150 -20 110 -20 H0', C.ink, 44); line('M150 -170 V-60 Q150 -20 110 -20 H0', '#c9d2e6', 22);
    if (on) for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const v = (t * 2.2 + hash(i * 7) + k / 4) % 1, a = -110 + 220 * i / (n - 1); line(`M${a * (1 + .4 * v)} ${70 + 560 * v} v46`, cold ? '#e6f7ff' : '#7fd4ff', 13); }
    path('M-140 60 Q-130 -40 0 -44 Q130 -40 140 60Z', eco ? C.green : '#dfe6f2', C.ink, 14); box(-150, 46, 300, 34, 14, eco ? '#0a7f4d' : '#8c9bbd', C.ink, 11); if (face) { eyes(0, 4, 40, 25, .3 * sin(t * 4)); }
  }, 0, s);
}
const damp = (t, n = 6, col = '#ffffff90') => { for (let i = 0; i < n; i++) { const v = (t * .35 + i / n) % 1; layer(60 + 960 * hash(i + 3), 1500 - 960 * v, () => { for (const [a, b] of [[-70, 60], [0, 84], [70, 58]]) oval(a, 0, b, b * .7, col); }, 0, .8 + hash(i), undefined, .8 * sin(v * PI)); } };
const hette = tilt => onHead(() => { path('M-186 -60 C-200 -280 230 -290 220 -56 Q20 -130 -186 -60Z', '#ff8fc0', C.ink, 14); line('M-186 -62 Q20 -132 220 -58', '#fff', 22); for (const [a, b] of [[-90, -150], [20, -200], [120, -150], [30, -140]]) oval(a, b, 17, 17, '#fff', C.ink, 6); }, tilt);
const skum = (t, tilt) => onHead(() => { for (const [a, b, r] of [[-100, -120, 62], [-20, -172, 76], [80, -168, 72], [150, -110, 56], [30, -110, 60]]) oval(a, b + 5 * sin(t * 6 + a), r, r * .86, '#fff', C.ink, 9); for (const [a, b, r] of [[-90, -130, 48], [-10, -176, 62], [84, -170, 58], [140, -116, 44], [30, -120, 60]]) oval(a, b + 5 * sin(t * 6 + a), r, r * .8, '#fff'); }, tilt);
turbo({score: 'turbo-0', build({at, duration}) {
  const ut = at('hook', 1), forti = at('hook', 6), cost = at('cost'), kr36 = at('cost', 2), sluk = at('cost', 5), year = at('year'), tot = at('year', 8), tip = at('tip'), eco = at('tip', 1), half = at('tip', 4), power = at('power'), swap = at('power', 4), bonus = at('power', 11), fin = at('end'), min0 = at('end', 3), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, cost], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .6}, {t: .22, power: 30}, {t: ut, power: 44}, {t: ut + .2, power: 30}, {t: forti, power: 50, flash: .4}, ...cuts(cost, year, tip, power), {t: kr36, power: 56, flash: .5}, {t: tot, power: 80, flash: .7}, {t: eco, power: 40}, {t: half, power: 50, flash: .4}, {t: swap, power: 40, flash: .3}, {t: bonus, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: min0 + .3, power: 70, flash: .8}],
    sfx: [[0, 'punch', 1.2], [.02, 'hose', .9], [.22, 'punch', 1], [ut, 'punch', 1.2], [ut + .2, 'punch', 1], [forti, 'horn', 1], ...swings(cost, year, tip, power), [kr36, 'coins', 1], [kr36, 'punch', .8], [sluk, 'slurp', 1.2], [tot, 'boom', 1.1], [tot, 'kaching', .8], [eco, 'pop', 1.2], [half, 'ding', 1.1], [half, 'punch', .7], [swap, 'click', 1.6], [bonus, 'kaching', 1.1], [bonus + .06, 'coins', .7], [fin, 'hose', .8], [min0 + .3, 'shatter', .9], [min0 + .3, 'horn', 1], [bio + .1, 'ding', .9]],
    camera: t => t < cost ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - forti)), rot: .008 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Concert behind the curtain, siege outside.
          const knock = max(0, ...[.02, .22, ut, ut + .2].map(k => t > k ? exp(-14 * (t - k)) : 0)); stage(t, 'teal', {floor: 1490}); flis(); box(500, 590, 540, 900, 30, '#d6f1ff', C.ink, 16); damp(t, 7); dusj(800, 720, .86, t, {n: 7});
          ctx.save(); const p = new Path2D(); p.roundRect(508, 598, 524, 884, 24); ctx.clip(p); hero({t, x: 750, y: 1210, s: .86, flip: -1, tilt: .16 * sin(t * 9), blink: 1, feet: stand(), left: [-200, -190 + 30 * sin(t * 9), -.6], right: [70, -10, -.4], front: () => { skum(t, .16 * sin(t * 9)); layer(62, -40, () => { box(-22, -10, 44, 130, 12, C.yellow, C.ink, 10); oval(0, -34, 40, 44, '#fff', C.ink, 10); }, -.2); }}); ctx.restore(); box(500, 590, 540, 900, 30, '#ffffff30', C.ink, 16); line('M560 640 L540 1100 M620 640 L604 900', '#ffffffb0', 16); for (let i = 0; i < 4; i++) { const v = (t * .8 + i / 4) % 1; layer(560 + 420 * hash(i + 2), 820 - 260 * v, () => { oval(-14, 26, 20, 15, C.ink); line('M4 26 V-40 Q30 -30 34 -4', C.ink, 11); }, .3 * sin(t * 5 + i), 1.1, 1.1, sin(v * PI)); }
          path(`M-60 1500 Q200 ${1440 + 12 * sin(t * 6)} 540 1484 T1140 1470 V1560 H-60Z`, '#7fd4ff', C.ink, 11); hero({t, x: 250, y: 1170, s: 1.02, turn: .5, look: .9, mad: 1, tilt: .04 * sin(t * 26), rot: .06, feet: stand(), left: [-170, 70, -.4], right: [230 + 40 * knock, -110, .3]}); bang(max(0, t - ut), 505, 1060, 130, C.yellow, .2); vignette(.35);
        }],
        [cost, () => {
          // Coins circling the drain.
          const s = t > sluk; stage(t, 'blue', {floor: 0}); flis('#ffffff18'); layer(700, 1180, () => { oval(0, 0, 420, 190, '#d6f1ff', C.ink, 17); oval(0, 6, 340, 140, '#7fd4ff', '#4aa6d8', 9); for (let i = 0; i < 3; i++) { ctx.save(); ctx.setLineDash([260, 200]); ctx.lineDashOffset = -t * 700 - i * 90; oval(0, 10, 290 - i * 80, 116 - i * 32, null, '#ffffff', 13); ctx.restore(); } oval(0, 14, 74, 32, C.ink); for (let i = 0; i < 3; i++) line(`M${-40 + i * 40} -6 v40`, '#5d6a8c', 9); for (let i = 0; i < 9; i++) { const v = (t * .8 + i / 9) % 1, a = v * 13 + i, r = 1 - v; layer(320 * r * cos(a), 12 + 120 * r * sin(a), () => coin(t * 6 + i, 42 * (.35 + .65 * r))); } });
          if (t > kr36) shout('36 kr', 700, 860, 210, {fill: C.yellow, sx: rise(t, kr36), rot: -.04, width: 600}); hero({t, x: 185, y: 1200, s: .85, turn: .3, look: .8, bulge: t > kr36 ? 1 : 0, tilt: .06 * sin(t * 20), feet: stand(), left: [-160, 70, -.3], right: [216, s ? 60 : -60, .4]}); vignette(.4);
        }],
        [year, () => {
          const won = t > tot, k = clamp((t - year) / (tot - year)); stage(t, won ? 'red' : 'violet', {floor: 1490}); almanac(735, 850, .84, .04 * sin(t * 20) * (won ? 0 : 1), 'DAG', won ? 365 : max(1, Math.floor(365 * k * k))); card(735, 1230, 640, 260, () => flat(kr(won ? 13000 : 13000 * k * k), 0, 6, 158, won ? C.red : C.ink, {width: 570}), {s: rise(t, year + .1) * (1 + wobble(t, tot, .08)), rot: -.02}); buddy(t, 1e9, {bulge: won ? 1 : 0, ...(won ? {left: [-60, -140, .6], right: [120, -150, -.6], tilt: .06 * sin(t * 24)} : {})}); vignette(.4);
        }],
        [tip, () => {
          const won = t > half, k = rise(t, eco); stage(t, won ? 'green' : 'teal', {floor: 1490}); flis('#ffffff18'); for (const [i, [w, e]] of [['Vanlig', 0], ['Sparedusj', 1]].entries()) { const x = 560 + i * 330; if (e && t < eco - .05) continue; dusj(x, 720, .78 * (e ? k : 1), t + i, {eco: e, face: 1, n: e ? 5 : 9}); const h = e ? 170 : 340, f = clamp((t - (e ? eco : tip)) * 1.6); box(x - 130, 1100, 260, 380, 20, '#ffffff50', C.ink, 13); box(x - 118, 1470 - h * f, 236, h * f, 12, e ? C.mint : '#ff7a5c'); line(`M${x - 118} ${1470 - h * f} q59 ${16 * sin(t * 6)} 118 0 t118 0`, '#fff', 9); pill(w, x, 1390, 42, {bg: '#fff'}); } if (won) pill('½', 890, 1240, 90, {bg: C.yellow, s: rise(t, half)}); buddy(t, half, {wink: half + .4}); vignette(.3);
        }],
        [power, () => {
          const won = t > bonus, inn = 700 * (1 - rise(t, power, 13, 8)), tap = t > swap; stage(t, won ? 'orange' : 'violet', {floor: 1490}); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4), () => { flat('Strøm', 0, -300, 70, C.ink); for (const [i, [n, b]] of [['Avtale A', 'Bonus'], ['Avtale B', 'Bonus'], ['Avtale C', '']].entries()) { const y = -170 + i * 150, on = tap && i === 1; box(-220, y - 62, 440, 124, 22, on ? C.mint : '#fff', C.ink, 10); layer(-176, y, () => path('M6 -40 L-24 8 H-2 L-10 42 L24 -8 H2Z', C.yellow, C.ink, 7)); flat(n, -130, y, 46, C.ink, {align: 'left', width: 210}); if (b) { box(92, y - 30, 112, 60, 16, won ? C.yellow : '#dfe6f2', C.ink, 6); flat(b, 148, y + 1, 30, C.ink, {width: 96}); } } box(-190, 290, 380, 96, 28, tap ? C.green : C.blue, C.ink, 9); flat(tap ? 'Byttet!' : 'Bytt', 0, 340, 56, '#fff'); }); if (won) coins(t - bonus, 735, 1000, 40); buddy(t, bonus, {inn: inn * .6, wink: bonus + .4}); vignette(.35);
        }],
        [fin, () => {
          // No hot water left.
          const f = min0 + .3, ice = t > f, u = t - f; stage(t, ice ? 'sky' : 'pink', {floor: 1490}); flis(ice ? '#ffffff38' : '#ffffff24'); if (!ice) damp(t, 5); dusj(560, 742, 1.02, t, {cold: ice, face: 1}); const til = ice ? .02 * sin(t * 60) : .12 * sin(t * 7); hero({t, x: 540 + (ice ? 7 * sin(t * 70) : 0), y: 1180, s: 1.02, bulge: ice ? 1 : 0, blink: ice ? 0 : 1, tilt: til, feet: stand(), left: ice ? [-130, 60, .6] : [-196, -60 + 26 * sin(t * 9), -.6], right: ice ? [130, 60, -.6] : [196, -60 - 26 * sin(t * 9), .6], front: () => { hette(til); if (ice) onHead(() => { for (const [a, b, h] of [[-120, -58, 60], [-60, -84, 44], [150, -78, 56], [200, -56, 70]]) path(`M${a - 16} ${b} h32 l-16 ${h}Z`, '#dff6ff', C.ink, 7); }, til); }}); if (ice) { path('M330 860 L760 850 L810 1130 L770 1492 L320 1494 L270 1150Z', '#bfeaff66', C.ink, 13); line('M360 910 L330 1130 M400 920 L388 1010', '#ffffffe0', 18); spray(u, 540, 1000, 20, {speed: 1200, up: 500, draw: () => star(0, 0, 34, '#fff')}); for (let i = 0; i < 10; i++) { const v = (t * .5 + i / 10) % 1; star(1080 * hash(i + 4), 600 + 900 * v, 30, '#fff', t * 2 + i); } } vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'KOM UT!', 540, 346, 196, {fill: C.yellow, rot: -.03}); slam(t, forti, '40 minutter i dusjen', 540, 492, 84); }],
        [cost, () => { slam(t, cost, 'RETT I SLUKET', 540, 370, 130, {fill: C.yellow}); slam(t, sluk, 'For én dusj', 540, 498, 90); note('16 liter i minuttet, 1,50 kr per kWh'); }],
        [year, () => { slam(t, year, 'HVER DAG I ET ÅR?', 540, 350, 114, {fill: C.yellow}); slam(t, tot, 'Over 13 000 kr', 540, 474, 92); note('Regneeksempel. Kilde: Smarte Penger'); }],
        [tip, () => { slam(t, tip, 'SPAREDUSJ', 540, 360, 158, {fill: C.yellow}); slam(t, half, 'Halvparten av varmtvannet', 540, 492, 68); }],
        [power, () => { slam(t, power, 'BYTT STRØMAVTALE', 540, 370, 108, {fill: C.yellow}); slam(t, bonus, 'Noen gir deg bonus', 540, 494, 84); }],
        [fin, () => outro(t, fin, bio, t < min0 + .3 ? 'MIN TUR!' : 'ISKALDT!', t < min0 + .3 ? '' : 'Varmtvannet er tomt', {size: 170, small: 84})],
      ]);
    },
  };
}});
