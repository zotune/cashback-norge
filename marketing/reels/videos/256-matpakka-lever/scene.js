// 256 · Something was left in the school bag before Christmas. The tool is described in script.json.
const barten = (y, s, t) => layer(0, y, () => { for (const m of [-1, 1]) layer(0, 0, () => path('M0 -14 C30 -56 100 -52 130 -14 C150 12 184 12 200 -22 C206 40 152 70 100 58 C54 48 24 32 0 28Z', '#5b2a10', C.ink, 11), .06 * sin(t * 9) * m, m, 1); }, 0, s);
// Geir. Greaseproof paper, elastic band, fur. Stands on y.
function geir(x, y, s, rot, t, {look = 0, bart = 0, glad = 1, bein = 1, cap = 0, gap = 0} = {}) {
  layer(x, y, () => {
    if (bein) for (const m of [-1, 1]) { const h = 26 * max(0, sin(t * 12 + (m > 0 ? 0 : PI))); line(`M${m * 84} -70 V${-14 - h}`, C.ink, 30); line(`M${m * 84} -70 V${-14 - h}`, '#8fd05a', 13); oval(m * 98, -8 - h, 46, 22, '#8fd05a', C.ink, 12); }
    layer(0, -60, () => {
      let d = ''; for (let i = 0; i <= 60; i++) { const a = PI + i * PI / 60, r = 1 + .06 * sin(i * 2.7 + t * 5); d += (i ? 'L' : 'M') + 206 * r * cos(a) + ' ' + (-320 + 116 * r * sin(a)); } path(d + 'Z', '#8fd05a', C.ink, 14); for (const [a, b] of [[-90, -396], [40, -410], [120, -370]]) oval(a, b, 15, 13, '#5f9a34');
      path('M-226 -330 L-176 -356 L-90 -334 L0 -358 L96 -334 L178 -356 L226 -330 L236 -10 Q120 14 0 0 Q-120 14 -236 -10Z', '#f6e7c4', C.ink, 17); path('M-226 -330 L-140 -190 L-236 -60 M226 -330 L140 -190 L236 -60', null, '#d9c08a', 9); for (const [a, b, r] of [[-120, -60, 40], [130, -250, 34], [60, -40, 26]]) oval(a, b, r, r * .8, '#e2c77a90'); path('M-196 -30 q30 -40 66 -6 q40 -34 60 8Z', '#8fd05a', C.ink, 9);
      eyes(0, -224, 78, 48, look); if (gap) path(`M-70 -128 Q0 -146 70 -128 Q60 ${-120 + 90 * gap} 0 ${-120 + 96 * gap} Q-60 ${-120 + 90 * gap} -70 -128Z`, C.wine, C.ink, 11); else path(glad ? 'M-56 -122 Q0 -70 56 -122' : 'M-56 -96 Q0 -130 56 -96', null, C.ink, 13);
      if (bart) barten(-146, .62 * bart, t); if (cap) { path('M-150 -350 C-150 -480 150 -480 150 -350Z', C.red, C.ink, 14); path('M110 -364 Q270 -364 266 -318 Q190 -338 116 -330Z', C.blue, C.ink, 12); }
    }, .03 * sin(t * 6));
  }, rot, s);
}
const sekk = (x, y, s, rot, t, {gap = 0, look = 0} = {}) => layer(x, y, () => { path('M-90 -420 Q0 -520 90 -420', null, C.ink, 22); path('M-200 0 Q-236 -330 -140 -430 H140 Q236 -330 200 0Z', C.blue, C.ink, 17); if (gap) path(`M-150 -400 Q0 ${-400 - 60 * gap} 150 -400 Q120 ${-400 + 110 * gap} 0 ${-400 + 120 * gap} Q-120 ${-400 + 110 * gap} -150 -400Z`, '#0c1440', C.ink, 13); box(-126, -190, 252, 150, 30, '#5f9bff', C.ink, 13); line('M-80 -130 H80', C.ink, 11); eyes(0, -262, 56, 32, look); }, rot, s);
const stank = (t, x, y, n = 5) => { for (let i = 0; i < n; i++) { const q = (t * .7 + i / n) % 1; ctx.globalAlpha = .85 * (1 - q); path(`M${x - 160 + i * 80} ${y - 260 * q} q40 -36 0 -74 q-40 -36 0 -74`, null, '#b6f06a', 20); ctx.globalAlpha = 1; } };
const ost = (x, y, s, rot) => layer(x, y, () => { path('M-150 60 L-150 -20 L110 -110 Q160 -60 160 -20 V60Z', C.yellow, C.ink, 14); line('M-150 -20 H160', C.ink, 9); for (const [a, b, r] of [[-80, 20, 20], [20, 30, 26], [110, 10, 17]]) oval(a, b, r, r * .9, '#e0a400', C.ink, 7); }, rot, s);
const avis = (x, y, s, rot, tittel, col) => layer(x, y, () => { box(-120, -160, 240, 320, 10, '#fff', C.ink, 13); box(-114, -154, 228, 78, 6, col); flat(tittel, 0, -112, 52, '#fff', {width: 204}); for (let i = 0; i < 4; i++) { box(-96 + (i % 2) * 100, -58 + ((i / 2) | 0) * 100, 88, 84, 10, ['#ffe59a', '#d8f5c8', '#ffd0d8', '#d6f1ff'][i], C.ink, 6); } }, rot, s);
turbo({score: 'turbo-3', build({at, duration}) {
  const mat = at('hook', 1), bev = at('hook', 5), liv = at('liv'), bart = at('liv', 3), navn = at('liv', 7), tip = at('tip'), fre = at('tip', 3), tool = at('tool'), cb = at('tool', 3), sok = at('sok'), ost_ = at('sok', 2), bill = at('sok', 8), fin = at('end'), skole = at('end', 6), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, liv], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: mat, power: 30}, {t: bev, power: 60, flash: .4}, ...cuts(liv, tip, tool, sok), {t: bart, power: 50, flash: .4}, {t: navn, power: 40, flash: .2}, {t: fre, power: 40}, {t: cb, power: 44, flash: .4}, {t: ost_, power: 24}, {t: bill, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: skole, power: 30}],
    sfx: [[0, 'growl', 1.2], [0, 'punch', 1], [.4, 'bubbles', 1], [bev, 'boing', 1.2], [bev, 'growl', .8], ...swings(liv, tip, tool, sok), [bart, 'pop', 1.2], [navn, 'press', 1.1], [fre, 'splash', 1], [cb, 'ding', 1.1], [tool + .1, 'slide', .8], [ost_, 'click', 1.1], [bill, 'kaching', 1.1], [bill, 'ding', 1], [fin, 'bell', 1.2], [skole, 'boing', 1], [bio, 'ding', .9]],
    camera: t => t < liv ? {zoom: 1.03 + .17 * exp(-6 * t) + .14 * exp(-6 * abs(t - bev)), rot: .014 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { stage(t, 'green', {floor: 1490}); stank(t, 700, 1010); geir(705, 1240 - 26 * abs(sin(t * 9)), .94, .06 * sin(t * 12), t, {look: -.8, gap: .5 + .5 * abs(sin(t * 6)), bein: 0}); sekk(705, 1500, 1.02, .03 * sin(t * 14), t, {gap: 0, look: 0}); hero({t, x: 215, y: 1190, s: .98, bulge: 1, look: .8, tilt: -.1 + .06 * sin(t * 18), feet: stand(), left: [-190, -120 + 24 * sin(t * 16), -.7], right: [200, -100 - 24 * sin(t * 16), .7]}); vignette(.4); }],
        [liv, () => {
          const on = t > bart, n = t > navn; stage(t, 'violet', {floor: 1490}); stank(t, 730, 980, 4); geir(735, 1490, 1.02, 0, t, {look: on ? 0 : .7 * sin(t * 7), bart: on ? rise(t, bart) : 0}); if (n) card(735, 1452, 300, 110, () => flat('GEIR', 0, 4, 82), {s: rise(t, navn), rot: -.05, fill: C.yellow, r: 20}); buddy(t, n ? navn : 1e9, {bulge: on && !n ? 1 : 0, look: .8, left: [-170, 40, -.4], right: [200, -40, .4]}); vignette(.35);
        }],
        [tip, () => {
          const on = t > fre, u = t - fre; stage(t, on ? 'orange' : 'blue', {floor: 1490}); almanac(860, 850, .62, .05, 'FREDAG', 'TØM', on ? ease(t, fre, fre + .3) : 0); layer(560, on ? 1050 : 1130, () => sekk(0, 200, .84, 0, t, {gap: 1, look: 0}), on ? 2.5 * (1 - exp(-9 * u)) : .1 * sin(t * 9)); if (on) for (let i = 0; i < 9; i++) { const v = max(0, u - .1 - i * .09); if (v > 0) layer(640 + (i - 4) * 70 * min(1, v * 2), min(1460 - 34 * (i % 2), 1230 + 1500 * v * v), () => { if (i % 3 === 0) ost(0, 0, .5, 0); else if (i % 3 === 1) { path('M-40 -10 Q0 -60 40 -10 Q30 40 0 30 Q-30 40 -40 -10Z', '#8fd05a', C.ink, 9); } else box(-40, -26, 80, 52, 12, '#f6e7c4', C.ink, 9); }, i); } hero({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, tilt: sway(t), feet: stand(), left: [-160, 80, -.2], right: [214, on ? -170 : -60, .5]}); vignette(.35);
        }],
        [tool, () => {
          const on = t > cb; stage(t, on ? 'green' : 'red', {floor: 1490}); for (let i = 0; i < 7; i++) { const q = on ? min(1, (t - cb) * 2.2 - i * .1) : 0, a = i * .9 + t * .7, x = 735 + 250 * cos(a), y = 960 + 210 * sin(a), k = clamp(q); if (k < 1) avis(mix(x, 740, k), mix(y, 1080, k), .8 * (1 - .75 * k), .3 * sin(t * 5 + i), ['UKE 52', 'TILBUD', 'KUPP'][i % 3], [C.red, C.blue, C.green, C.orange][i % 4]); } if (on) layer(0, 0, () => sitePhone(t, 740, 1060, .96 * rise(t, cb), ['Dagligvarer'], 0, () => { flat('939', 0, -110, 170, C.green); flat('tilbud', 0, 10, 80); flat('14', 0, 160, 150, C.blue); flat('kjeder', 0, 270, 76); })); buddy(t, cb, {wink: cb + .8}); vignette(.35);
        }],
        [sok, () => {
          const o = t > ost_, b = t > bill; stage(t, b ? 'green' : 'blue', {floor: 1490}); sitePhone(t, 740, 1060, .98, ['Dagligvarer'], 0, () => { box(-222, -214, 444, 96, 48, '#fff', C.ink, 9); oval(-172, -170, 20, 20, null, C.ink, 9); line('M-158 -154 l18 18', C.ink, 10); flat(o ? 'ost' : '', -116, -164, 58, C.ink, {align: 'left'}); if (Math.floor(t * 4) % 2) box(o ? -14 : -116, -192, 6, 54, 0, C.ink); if (o) for (const [i, [n, p]] of [['Butikk A', '79,90'], ['Butikk B', '94,90'], ['Butikk C', '99,90']].entries()) { const y = -26 + i * 146, k = rise(t, ost_ + .12 + i * .09); layer(0, y, () => { box(-222, -60, 444, 126, 24, b && !i ? C.mint : '#fff', C.ink, b && !i ? 12 : 8); ost(-164, 8, .26, 0); flat(n, -108, 2, 38, '#4b5670', {align: 'left', width: 150}); flat(p, 204, 2, 54, C.ink, {align: 'right'}); }, 0, k * (b && !i ? 1.07 : 1)); } }); if (b) coins(t - bill, 740, 1000, 18, {up: 1000}); buddy(t, bill, {wink: bill + .3}); vignette(.35);
        }],
        [fin, () => {
          const inn = 500 * (1 - rise(t, fin)), on = t > skole; box(-200, -200, 1480, 2320, 0, down(0, 1400, '#2ba4f5', '#d9f3ff')); layer(740, 1300, () => { box(-330, -420, 660, 460, 10, '#ffd98a', C.ink, 16); path('M-370 -410 L0 -620 L370 -410Z', C.red, C.ink, 16); flat('SKOLE', 0, -458, 84, '#fff', {width: 320}); for (const m of [-220, 220]) for (const q of [-330, -170]) box(m - 60, q, 120, 100, 8, '#d6f1ff', C.ink, 11); box(-70, -200, 140, 240, 10, '#a35a2a', C.ink, 13); }); path('M-200 1330 Q300 1290 700 1320 T1280 1310 V2200 H-200Z', '#5fd068', C.ink, 13); hero({t, x: 250, y: 1170 + inn, s: .98, blink: on ? .6 : 0, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, bio + .4, .2), feet: stand(), left: [-160, 80, -.2], right: [220, 40, .3], front: () => kidCap(t, .06 * sin(t * 8))}); layer(730, 1500 + inn - 24 * abs(sin(t * 8)), () => { for (const m of [-1, 1]) box(m * 232 - 34, -330, 68, 240, 26, C.blue, C.ink, 13); geir(0, 0, .9, .04 * sin(t * 8), t, {bart: 1, cap: 1, look: -.6}); }); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'MATPAKKA LEVER!', 540, 340, 110, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Den er fra før jul', 540, 460, 88); }],
        [liv, () => { slam(t, liv, 'DEN HAR BART', 540, 370, 134, {fill: C.yellow}); slam(t, navn, 'Vi kaller den Geir', 540, 494, 86); }],
        [tip, () => { slam(t, tip, 'TØM SEKKEN', 540, 370, 142, {fill: C.yellow}); slam(t, fre, 'hver fredag', 540, 498, 100); }],
        [tool, () => { slam(t, tool, 'NYTT PÅLEGG?', 540, 378, 126, {fill: C.yellow}); slam(t, cb, 'Kundeavisene på ett sted', 540, 498, 72); note('939 tilbud fra 14 kjeder, 25. desember'); }],
        [sok, () => { slam(t, sok, 'SØK PÅ «OST»', 540, 376, 128, {fill: C.yellow}); slam(t, bill, 'og se hvem som er billigst', 540, 498, 70); note('Eksempelpriser'); }],
        [fin, () => outro(t, fin, bio, 'HA DET, GEIR!', t < skole ? 'Han vil bli med' : 'Første skoledag', {size: 118, small: 84})],
      ]);
    },
  };
}});
