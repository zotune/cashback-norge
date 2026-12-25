// 192 · The toll gate is hungry. Rates and the scam warning are in script.json.
function lappen(x, y, s, rot) { layer(x, y, () => { box(-92, -50, 184, 100, 10, '#9fe3b4', C.ink, 10); oval(0, 0, 32, 32, '#fff', C.ink, 7); flat('100', 0, 1, 32, C.ink); }, rot, s); }
// A gantry with a face. gap opens the jaw.
function porten(y, t, gap, {mad = 1, look = 0, happy = 0} = {}) {
  for (const m of [-1, 1]) { box(540 + m * 470 - 44, y, 88, 1500 - y, 10, '#8c9bbd', C.ink, 16); for (let i = 0; i < 5; i++) path(`M${540 + m * 470 - 44} ${y + 330 + i * 130} l88 -50 v50 l-88 50Z`, C.yellow); }
  const j = 190 * gap; path(`M250 ${y + 120} L270 ${y + 190 + j} Q540 ${y + 270 + j} 810 ${y + 190 + j} L830 ${y + 120}Z`, '#5d061c', C.ink, 16); if (gap > .15) path(`M400 ${y + 190 + j} Q540 ${y + 120 + j * .6} 680 ${y + 190 + j} Q540 ${y + 250 + j} 400 ${y + 190 + j}Z`, '#ff5f74', C.ink, 9); for (let i = 0; i < 6; i++) path(`M${290 + i * 84} ${y + 184 + j + 22 * sin((i + .5) * .52)} l40 ${-60 * min(1, gap * 2)} l40 ${60 * min(1, gap * 2)}Z`, '#fff', C.ink, 9);
  box(20, y - 40, 1040, 180, 30, '#39435f', C.ink, 18); for (let i = 0; i < 6; i++) path(`M${286 + i * 84} ${y + 136} l42 66 l42 -66Z`, '#fff', C.ink, 9); eyes(540, y + 36, 130, 58, look, {mad, shut: happy ? 1 : 0}); for (const x of [130, 950]) { box(x - 70, y - 4, 140, 100, 14, C.yellow, C.ink, 11); flat('BOM', x, y + 48, 48, C.ink); }
}
const sjafor = (t, p = {}) => () => hero({t, x: 0, y: -244, s: .48, left: [-150, 140, 0], right: [160, 130, 0], ...p});
const brikka = (x, y, s, rot) => layer(x, y, () => { box(-120, -76, 240, 152, 30, '#fff', C.ink, 13); box(-96, -52, 192, 60, 14, C.blue); flat('BRIKKE', 0, -21, 40, '#fff', {width: 170}); for (let i = 0; i < 3; i++) oval(-44 + i * 44, 40, 12, 12, i ? '#c9d2e6' : C.green, C.ink, 5); }, rot, s);
turbo({score: 'turbo-2', build({at, duration}) {
  const bom = at('hook', 1), eat = at('hook', 2), why = at('why'), full = at('why', 4), cutt = at('cut'), tag = at('cut', 1), pct = at('cut', 6), sum = at('sum'), got = at('sum', 7), ferry = at('ferry'), ti = at('ferry', 6), scam = at('scam'), sms = at('scam', 2), lie = at('scam', 10), fin = at('end'), uten = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 36, flash: .7}, {t: bom, power: 40}, {t: eat, power: 70, flash: .5}, ...cuts(why, cutt, sum, ferry, scam), {t: full, power: 60, flash: .4}, {t: tag, power: 34}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: ti, power: 50, flash: .5}, {t: sms, power: 30}, {t: lie, power: 74, flash: .6}, {t: fin, power: 24, flash: .5}, {t: uten, power: 44}],
    sfx: [[0, 'growl', 1.2], [0, 'whoosh', 1], [.1, 'horn', .7], [eat, 'slurp', 1.2], [eat, 'growl', 1.3], [eat + .1, 'boom', .8], ...swings(why, cutt, sum, ferry, scam), [full, 'punch', 1.1], [full, 'coins', .6], [tag, 'click', 1.6], [pct, 'ding', 1.2], [pct + .04, 'kaching', 1], [got, 'kaching', 1.1], [got, 'punch', .8], [ferry + .1, 'horn', .9], [ti, 'ding', 1.1], [ti, 'splash', .7], [sms - .1, 'buzz', .8], [sms, 'pop', 1], [lie, 'punch', 1.3], [lie, 'horn', .7], [fin, 'boing', .9], [uten, 'growl', 1.2], [uten, 'horn', .8]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-6 * abs(t - eat)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          const u = t - eat, gap = .35 + .3 * sin(t * 12) + (u > 0 ? .5 * exp(-4 * u) : 0); stage(t, 'night', {floor: 1490}); porten(600, t, clamp(gap), {look: .3 * sin(t * 4)}); for (let i = 0; i < 7; i++) { const v = (t * 1.3 + i / 7) % 1; layer(mix(560, 540 + 90 * sin(i), v), mix(1150, 830, v), () => lappen(0, 0, mix(.95, .5, v), 6 * v + i), 0, 1, 1, clamp(6 * v)); }
          car(520 + 8 * sin(t * 40), 1490, 1.08, -.02 + .01 * sin(t * 30), t, {roll: t * 6, driver: sjafor(t, {bulge: 1, tilt: .07 * sin(t * 26), right: [160, -100 + 20 * sin(t * 22), .5], left: [-150, -90 - 20 * sin(t * 22), -.5]})}); vignette(.45);
        }],
        [why, () => {
          const won = t > full; stage(t, won ? 'red' : 'violet', {floor: 1490}); car(mix(-300, 420, ease(t, why, why + .4)), 1490, .86, .01 * sin(t * 30), t, {roll: 9 * ease(t, why, why + .4), driver: sjafor(t, {look: .6, bulge: won ? 1 : 0, tilt: .05 * sin(t * 9)})}); if (won) for (let i = 0; i < 6; i++) { const v = ((t - full) * 1.1 + i / 6) % 1; lappen(420 + 560 * v, 1150 - 160 * sin(v * 2.6), .6, 7 * v + i); } card(715, 830, 600, 300, () => { flat('Uten brikke', 0, -84, 62, '#4b5670', {width: 520}); flat(won ? '100 %' : '…', 0, 34, 164, C.red, {width: 540}); }, {s: rise(t, why + .1) * (1 + wobble(t, full, .06)), rot: -.03}); vignette(.4);
        }],
        [cutt, () => {
          const won = t > pct, on = t > tag; stage(t, won ? 'green' : 'blue', {floor: 1490}); path('M-60 1490 L120 700 Q140 610 240 600 H840 Q940 610 960 700 L1140 1490Z', '#d6f1ff', C.ink, 22); path('M200 660 L120 1300 M330 660 L280 980', null, '#ffffffc0', 26); const k = rise(t, tag, 14, 7); brikka(mix(540, 720, k), mix(1500, 770, k), 1.4 * (won ? 1 + .05 * exp(-6 * (t - pct)) : 1), .03 * sin(t * 6)); if (won) for (let i = 0; i < 3; i++) { const v = clamp((t - pct) * 1.8 - i * .22); if (v > 0 && v < 1) oval(720, 770, 170 + 230 * v, 130 + 200 * v, null, C.mint, 18 * (1 - v)); }
          if (won) badge(745, 1130, 230 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('20 %', 0, -18, 154, C.ink, {width: 380}); flat('rabatt', 0, 88, 64, C.ink); }); hero({t, x: 280, y: 1210, s: .96, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .45 ? 1 : 0, wink: pulse(t, pct + .7, .18), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [mix(210, 250, k), mix(20, -190, k), .4]})}); box(-60, 1420, 1200, 100, 20, '#1b2140', C.ink, 16); vignette(.35);
        }],
        [sum, () => { stage(t, 'orange', {floor: 1490}); row(t, sum, 715, 850, 'Full pris i måneden', '1 000 kr', {w: 610, size: 118}); row(t, got, 715, 1130, 'Du sparer', '200 kr', {on: true, w: 610, size: 146}); buddy(t, got, {wink: got + .5}); coins(t - got, 715, 1100, 40); vignette(.35); }],
        [ferry, () => {
          // A small ferry with one proud passenger.
          const won = t > ti; stage(t, won ? 'green' : 'sky', {floor: 0}); const b = 14 * sin(t * 4); path(`M-60 ${1310} ${Array.from({length: 14}, (_, i) => `Q${-10 + i * 90} ${1270 + 12 * sin(t * 5 + i)} ${35 + i * 90} ${1310}`).join(' ')} V2000 H-60Z`, '#1c7fd6', C.ink, 13);
          layer(560, 1330 + b, () => { path('M-470 -120 H470 L400 120 H-390Z', '#fff', C.ink, 17); path('M-458 -30 H452 L430 20 H-446Z', C.red); box(-250, -330, 190, 220, 16, '#fff', C.ink, 15); for (let i = 0; i < 2; i++) box(-226 + i * 84, -296, 60, 60, 10, '#8fdcff', C.ink, 9); box(-200, -430, 80, 104, 10, C.red, C.ink, 13); for (let i = 0; i < 3; i++) { const v = (t * .7 + i / 3) % 1; oval(-160 - 120 * v, -460 - 140 * v, 26 + 36 * v, 24 + 30 * v, `rgba(255,255,255,${.8 * (1 - v)})`); } car(160, -116, .6, 0, t, {col: '#ff8a00', hi: '#ffc06a', driver: sjafor(t, {tilt: .08 * sin(t * 7), bulge: won && t < ti + .4 ? 1 : 0})}); }, .02 * sin(t * 3)); path(`M-60 1440 ${Array.from({length: 14}, (_, i) => `Q${-10 + i * 90} ${1400 + 12 * sin(t * 6 + i + 2)} ${35 + i * 90} ${1440}`).join(' ')} V2000 H-60Z`, '#0a5fae', C.ink, 13); if (won) badge(760, 760, 196 * rise(t, ti), .05 * sin(t * 4), C.yellow, () => { flat('10 %', 0, -14, 126, C.ink, {width: 320}); flat('rabatt', 0, 74, 54, C.ink); }); vignette(.35);
        }],
        [scam, () => {
          const no = t > lie, inn = 700 * (1 - rise(t, scam, 13, 8)); stage(t, no ? 'red' : 'violet', {floor: 1490}); phone(735, 1050 + inn, 1, .02 * sin(t * 4) + wobble(t, sms, .05), () => { flat('Meldinger', 0, -300, 54, C.ink); if (t > sms - .1) layer(0, -70, () => { box(-222, -170, 444, 380, 34, '#fff', C.ink, 10); flat('AutoPASS', -190, -118, 46, C.ink, {align: 'left', width: 370}); for (const [i, w] of ['Du skylder', '290 kr!', 'Betal i dag'].entries()) flat(w, -190, -44 + i * 62, i === 1 ? 62 : 44, i === 1 ? C.red : '#4d587a', {align: 'left', width: 370}); box(-190, 124, 380, 62, 18, C.blue, C.ink, 7); flat('BETAL NÅ', 0, 156, 40, '#fff'); }, 0, rise(t, sms - .1)); }); if (no) stamp(t, lie, 'SVINDEL!', 735, 1000, 136, {rot: -.14, width: 560}); hero({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, bulge: no ? 1 : 0, mad: no ? 0 : t > sms ? .8 : 0, tilt: .05 * sin(t * 12), feet: stand(), left: [-160, 80, -.2], right: no ? [224, -130, .6] : [208, 0, .4]}); vignette(.4);
        }],
        [fin, () => {
          const mun = t > uten, u = t - uten; stage(t, mun ? 'red' : 'sky', {floor: 1490}); porten(690, t, mun ? clamp(.9 * exp(-3 * u) + .35 + .25 * sin(t * 12)) : .1, {mad: mun ? 1 : 0, look: .4 * sin(t * 3)}); car(520, 1490, 1.02, .01 * sin(t * 30), t, {roll: t * 6, driver: sjafor(t, {bulge: mun ? 1 : 0, tilt: .06 * sin(t * (mun ? 24 : 7))})}); if (mun) for (let i = 0; i < 5; i++) { const v = (t * 1.3 + i / 5) % 1; lappen(mix(560, 540, v), mix(1160, 900, v), mix(.8, .5, v), 6 * v + i); } vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'BOMMEN SPISER', 540, 346, 132, {fill: C.yellow, rot: -.02}); slam(t, eat, 'pengene mine!', 540, 474, 104); }],
        [why, () => { slam(t, why, 'UTEN BRIKKE', 540, 370, 144, {fill: C.yellow}); slam(t, full, 'betaler du full pris', 540, 500, 84); }],
        [cutt, () => { slam(t, cutt, 'MED BRIKKE', 540, 356, 148, {fill: C.yellow}); slam(t, pct, '20 % rabatt', 540, 486, 96); note('Biler opptil 3 500 kg med AutoPASS-avtale'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '200 kr i måneden', 540, 506, 88); note('Regneeksempel med 20 %'); }],
        [ferry, () => { slam(t, ferry, 'PÅ FERJA OGSÅ', 540, 370, 128, {fill: C.yellow}); slam(t, ti, '10 % rabatt', 540, 496, 92); note('Samband med AutoPASS for ferje'); }],
        [scam, () => { slam(t, scam, 'IKKE BETAL DENNE', 540, 370, 114, {fill: C.yellow}); slam(t, lie, 'AutoPASS sender ikke slike', 540, 492, 68); note('Kilde: autopass.no, desember 2026'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en uten bombrikke', {size: 136, small: 84})],
      ]);
    },
  };
}});
