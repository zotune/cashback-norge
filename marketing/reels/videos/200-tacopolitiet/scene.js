// 200 · It is Friday. The page is described in script.json, and every price here is an example.
function taco(x, y, s, rot, t, {face = 1, glad = 1} = {}) {
  layer(x, y, () => {
    for (let i = 0; i < 8; i++) { const a = PI + .3 + i * .36; oval(196 * cos(a), 40 + 176 * sin(a), 44, 38, ['#4fb34a', '#e9213f', '#6b3518', C.yellow][i % 4], C.ink, 10); } for (let i = 0; i < 7; i++) { const a = PI + .4 + i * .38; oval(170 * cos(a), 40 + 150 * sin(a), 40, 34, ['#7fd45a', '#6b3518', '#ff5f4a'][i % 3], C.ink, 8); }
    path('M-230 90 C-230 -190 230 -190 230 90 Q230 112 206 112 H-206 Q-230 112 -230 90Z', '#ffc94a', C.ink, 16); path('M-190 70 C-180 -120 100 -140 160 -60', null, '#ffe59a', 16); for (const [a, b] of [[-150, 60], [150, 40], [100, 84], [-60, 88], [30, -80]]) oval(a, b, 9, 7, '#d08a10'); if (face) { eyes(0, -10, 62, 38, .4 * sin(t * 4)); path(glad ? 'M-46 50 Q0 98 46 50Z' : 'M-34 70 Q0 44 34 70', glad ? C.wine : null, C.ink, 10); }
  }, rot, s);
}
const lue = tilt => onHead(() => { path('M-180 -128 Q-206 -254 20 -264 Q246 -254 220 -128 Q20 -196 -180 -128Z', '#1b2140', C.ink, 15); path('M-146 -128 Q20 -188 186 -128 L176 -84 Q20 -138 -136 -84Z', '#0a0f1f', C.ink, 9); path('M-130 -86 Q20 -138 172 -86 Q170 -46 20 -58 Q-128 -46 -130 -86Z', '#0a0f1f', C.ink, 11); layer(20, -196, () => { path('M-46 26 C-46 -36 46 -36 46 26Z', '#ffc94a', C.ink, 8); for (const [m, c] of [[-24, '#4fb34a'], [0, C.red], [24, '#4fb34a']]) oval(m, -16 - 6 * (m === 0), 13, 11, c, C.ink, 5); }); }, tilt);
const blalys = (t, s = 1) => { const on = Math.floor(t * 7) % 2; for (const [x, c, i] of [[-100, '255,48,72', 0], [1180, '47,111,255', 1]]) { const g = ctx.createRadialGradient(x, 900, 0, x, 900, 1000); const a = (on === i ? .62 : .14) * s; g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, 2320); } };
const tacofrakk = () => { box(-128, 60, 256, 26, 6, '#1b2140', C.ink, 9); box(-26, 52, 52, 42, 8, C.yellow, C.ink, 8); };
const politi = (t, p) => hero({t, feet: stand(), ...p, front: () => { tacofrakk(); lue(p.tilt ?? 0); p.front?.(); }});
function flagg(x, y, s, t) { layer(x, y, () => { box(-8, -20, 18, 560, 6, '#fff', C.ink, 10); ctx.save(); const w = 12 * sin(t * 6), p = new Path2D(`M10 0 Q110 ${-24 + w} 190 0 T370 0 V250 Q280 ${274 - w} 190 250 T10 250Z`); ctx.clip(p); box(0, -40, 400, 340, 0, '#d8152f'); box(104, -40, 84, 340, 0, '#fff'); box(0, 84, 400, 84, 0, '#fff'); box(126, -40, 40, 340, 0, '#14307c'); box(0, 106, 400, 40, 0, '#14307c'); ctx.restore(); path(`M10 0 Q110 ${-24 + w} 190 0 T370 0 V250 Q280 ${274 - w} 190 250 T10 250Z`, null, C.ink, 13); }, 0, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const pol = at('hook', 1), hvor = at('hook', 2), day = at('day'), fre = at('day', 2), nor = at('day', 6), search = at('search'), typ = at('search', 2), res = at('search', 5), kilo = at('kilo'), kp = at('kilo', 2), til = at('kilo', 7), shops = at('shops'), s2 = at('shops', 1), s3 = at('shops', 2), alt = at('shops', 5), fin = at('end'), adv = at('end', 4), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, day], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: pol, power: 50, flash: .4}, {t: hvor, power: 24}, ...cuts(day, search, kilo, shops), {t: fre, power: 56, flash: .4}, {t: nor, power: 34}, {t: res, power: 40, flash: .3}, {t: kp, power: 40, flash: .3}, {t: til, power: 34}, {t: s2, power: 24}, {t: s3, power: 24}, {t: alt, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: adv, power: 64, flash: .5}],
    sfx: [[0, 'horn', 1.2], [.02, 'punch', 1.2], [0, 'shatter', .5], [.35, 'ufo', .7], [pol, 'horn', 1], [pol, 'boom', .8], ...swings(day, search, kilo, shops), [fre, 'punch', 1], [fre, 'bell', .8], [nor, 'horn', .7], [typ, 'click', 1.4], [typ + .12, 'click', 1.4], [typ + .24, 'click', 1.4], [typ + .36, 'click', 1.4], [res, 'pop', 1.1], [res + .15, 'pop', 1], [kp, 'scratch', 1], [kp, 'ding', .9], [til, 'scratch', 1], [shops, 'pop', 1], [s2, 'pop', 1.1], [s3, 'pop', 1.2], [alt, 'ding', 1.2], [alt, 'whoosh', .8], [fin, 'boing', .9], [adv, 'punch', 1.2], [adv, 'press', .8], [bio, 'ding', .9]],
    camera: t => t < day ? {zoom: 1.03 + .2 * exp(-6 * t) + .12 * exp(-6 * abs(t - pol)), rot: .01 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Caught with a slice of bread.
          stage(t, 'night', {floor: 1490}); blalys(t); path('M-60 620 L700 900 L700 1220 L-60 1500Z', '#ffe27a38'); box(620, 1260, 560, 40, 10, '#a86b30', C.ink, 14); box(680, 1300, 36, 196, 6, '#8c5426', C.ink, 11); hero({t, x: 820, y: 1060, s: .8, flip: -1, bulge: 1, look: .5, tilt: .05 * sin(t * 30), left: [-190, -200 + 12 * sin(t * 22), -.7], right: [190, -200 - 12 * sin(t * 22), .7]}); box(620, 1260, 560, 40, 10, '#a86b30', C.ink, 14); layer(850, 1236, () => { oval(0, 6, 150, 30, '#fff', C.ink, 11); path('M-86 0 C-110 -76 110 -76 86 0Z', '#e0aa6a', C.ink, 11); box(-60, -44, 120, 16, 6, C.yellow, C.ink, 6); });
          const k = rise(t, 0, 13, 7), tl = .04 * sin(t * 10); politi(t, {x: mix(130, 290, k), y: 1140, s: 1.12, mad: 1, turn: .5, look: .8, tilt: tl, left: [-190, 60, -.4], right: [262, -80 + 6 * sin(t * 20), .1], front: () => layer(292, -90, () => { box(-22, -14, 90, 48, 12, '#1b2140', C.ink, 10); path('M66 -30 h36 v80 h-36Z', C.yellow, C.ink, 9); }, .1)}); if (t < .3) for (let i = 0; i < 6; i++) layer(120 + 500 * t + 60 * i, 1200 - 400 * t * i * .3, () => box(-40, -12, 80, 24, 4, '#a86b30', C.ink, 7), i + t * 9); vignette(.4);
        }],
        [day, () => {
          const on = t > nor; stage(t, on ? 'red' : 'blue', {floor: 1490}); if (on) flagg(890, 640, .5 * rise(t, nor), t); almanac(720, 1080, 1.14 * rise(t, day) * (1 + wobble(t, fre, .07)), .03 * sin(t * 5), t > fre ? 'FREDAG' : 'DAG', t > fre ? '' : '?', 0); if (t > fre) taco(720, 1170, .94 * rise(t, fre), .06 * sin(t * 6), t); const tl = .06 * sin(t * 8); politi(t, {x: 185, y: 1190, s: .85, turn: .3, look: .8, mad: on ? 0 : .7, tilt: tl, left: [-160, 80, -.2], right: [200, on ? -170 : 0, .4]}); vignette(.35);
        }],
        [search, () => {
          const q = 'kjøttdeig'.slice(0, max(0, Math.ceil((t - typ + .05) / .07))), won = t > res, inn = 700 * (1 - rise(t, search, 13, 8)); stage(t, won ? 'green' : 'violet', {floor: 1490}); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4), () => { flat('Dagligvarer', 0, -300, 58, C.ink); box(-220, -248, 440, 96, 40, '#fff', C.ink, 10); oval(-172, -204, 20, 20, null, C.ink, 9); line('M-158 -190 l18 18', C.ink, 10); flat(q || 'Søk', -126, -199, 48, q ? C.ink : '#8c9bbd', {align: 'left', width: 320}); if (won) for (const [i, [n, p]] of [['Butikk A', '49,90'], ['Butikk B', '54,90'], ['Butikk C', '59,90']].entries()) { const a = res + i * .1, y = -60 + i * 146; if (t > a) layer(0, y, () => { box(-220, -62, 440, 124, 22, i ? '#fff' : C.mint, C.ink, 10); flat(n, -196, -24, 36, '#4d587a', {align: 'left', width: 220}); flat('Kjøttdeig', -196, 22, 44, C.ink, {align: 'left', width: 230}); flat(p, 200, 0, 58, C.ink, {align: 'right', width: 160}); }, 0, rise(t, a)); } }); pill('Eksempel', 735, 1444, 38, {bg: C.paper}); const tl = .07 * sin(t * 8); politi(t, {x: 185, y: 1190 + inn * .6, s: .85, turn: .3, look: .8, tilt: tl, bulge: won && t < res + .4 ? 1 : 0, ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]})}); vignette(.35);
        }],
        [kilo, () => {
          const a = ease(t, kp - .05, kp + .2), b = ease(t, til - .05, til + .2); stage(t, b > .5 ? 'orange' : 'teal', {floor: 1490}); card(720, 1040, 620, 740, () => { flat('Kjøttdeig 400 g', 0, 6, 66, C.ink, {width: 550}); layer(0, -180, () => { box(-190, -110, 380, 220, 30, '#2a2f45', C.ink, 13); for (let i = 0; i < 15; i++) oval(-130 + 65 * (i % 5), -56 + 56 * Math.floor(i / 5), 42, 34, i % 2 ? '#d8434f' : '#ef6b70', '#8c2030', 5); }); flat('49,90', 0, 112, 140, C.red, {width: 540}); flat('124,75 kr/kg', 0, 222, 64, C.ink, {width: 500}); flat('Til søndag', 0, 306, 58, C.ink, {width: 500}); for (const [k, y, w] of [[a, 222, 250], [b, 306, 216]]) if (k > 0) { ctx.save(); ctx.setLineDash([1300 * k, 3000]); oval(0, y, w, 48, null, C.red, 15); ctx.restore(); } }, {s: rise(t, kilo), rot: .02}); const tl = .06 * sin(t * 8); politi(t, {x: 185, y: 1190, s: .85, turn: .4, look: .8, tilt: tl, wink: pulse(t, til + .3, .18), left: [-160, 80, -.2], right: [214, -40, .4], front: () => layer(252, -90, () => magnifier(0, 0, 78, .5, () => {}), 0)}); vignette(.35);
        }],
        [shops, () => {
          const won = t > alt, k = ease(t, alt - .1, alt + .25); stage(t, won ? 'green' : 'blue', {floor: 1490}); if (k > 0) phone(735, 1060, 1 * k, .02 * sin(t * 4), () => { flat('Ukens tilbud', 0, -292, 56, C.ink); }); for (const [i, [n, c, a]] of [['KIWI', '#14bd77', shops], ['REMA', '#2f73ff', s2], ['EXTRA', '#e9213f', s3]].entries()) if (t > a - .05) layer(mix([520, 850, 720][i], 735, k), mix([760, 930, 1200][i], 890 + i * 170, k), () => { box(-190, -78, 380, 156, 26, c, C.ink, 15); flat(n, 0, 4, 96, '#fff', {width: 330}); }, mix([-.08, .07, -.04][i], 0, k) + .02 * sin(t * 6 + i), rise(t, a) * mix(1.05, 1, k)); const tl = .07 * sin(t * 8); politi(t, {x: 185, y: 1190, s: .85, turn: .3, look: .8, tilt: tl, wink: pulse(t, alt + .4, .18), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]})}); vignette(.35);
        }],
        [fin, () => {
          // Bribed with a taco.
          stage(t, 'violet', {floor: 1490}); blalys(t, .7); const inn = 500 * (1 - rise(t, fin)), tl = .06 * sin(t * 6); politi(t, {x: 310, y: 1165 + inn, s: 1.02, look: .7, turn: .3, tilt: tl, wink: pulse(t, adv + .5, .2), left: [-196, -110 + 14 * sin(t * 9), -.6], right: [230, 20, .3]}); taco(740, 1230 + inn - 16 * abs(sin(t * 7)), .92, .05 * sin(t * 6), t); if (t > adv) layer(770, 860, () => { box(-210, -120, 420, 250, 14, '#fff', C.ink, 13); flat('BOT', 0, -66, 70, C.ink); line('M-160 -16 H160 M-160 24 H90', '#8c9bbd', 12); }, .06 + .02 * sin(t * 4), rise(t, adv - .1)); stamp(t, adv, 'ADVARSEL', 770, 900, 84, {rot: -.12, width: 440}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'TACOPOLITIET!', 540, 350, 132, {fill: C.yellow, rot: -.02}); slam(t, hvor, 'Hvor er tacoen?', 540, 480, 96); }],
        [day, () => { slam(t, day, 'DET ER FREDAG', 540, 370, 128, {fill: C.yellow}); slam(t, nor, 'og dette er Norge!', 540, 496, 88); }],
        [search, () => { slam(t, search, 'SØK FØRST', 540, 370, 156, {fill: C.yellow}); slam(t, res, 'i kundeavisene', 540, 502, 84); }],
        [kilo, () => { slam(t, kilo, 'SE KILOPRISEN', 540, 370, 126, {fill: C.yellow}); slam(t, til, 'og siste dag', 540, 496, 92); note('Eksempel. Tilbudene skifter hver uke'); }],
        [shops, () => { slam(t, shops, 'ALT I ÉN LISTE', 540, 370, 130, {fill: C.yellow}); slam(t, alt, 'Helt gratis', 540, 498, 92); }],
        [fin, () => outro(t, fin, bio, 'DU SLIPPER', 'med en advarsel', {size: 140, small: 88})],
      ]);
    },
  };
}});
