// 207 · The most serious illness known to man. The rate is Sparebørsen's ordinary one (script.json).
const ispose = (t, tilt) => onHead(() => { path('M-90 -118 C-150 -240 -70 -270 20 -264 C120 -270 190 -236 130 -118 Q20 -168 -90 -118Z', '#7fd4ff', C.ink, 14); box(-18, -304, 78, 52, 14, C.red, C.ink, 10); for (const [x, y] of [[-50, -190], [40, -206], [84, -170]]) box(x - 18, y - 16, 36, 32, 8, '#ffffffb0'); line('M130 -118 q8 26 0 40', '#c9f0ff', 11); }, tilt);
const rodnese = tilt => onHead(() => { oval(24, 74, 32, 27, '#ff3b52', C.ink, 9); oval(14, 64, 9, 7, '#ffffffc0'); }, tilt);
const termo = tilt => onHead(() => layer(58, 116, () => { box(-10, -15, 190, 30, 15, '#fff', C.ink, 9); box(0, -6, 90, 12, 6, C.red); box(110, -11, 54, 22, 6, '#bfe8d5', C.ink, 5); }, .18), tilt);
const syk = (t, p) => { const tl = p.tilt ?? 0; hero({t, feet: stand(), ...p, front: () => { ispose(t, tl); rodnese(tl); if (p.termo) termo(tl); p.front?.(); }}); };
const lege = tilt => { path('M-150 10 L-40 10 L0 90 L40 10 L150 10 L176 250 Q0 290 -176 250Z', '#fff', C.ink, 13); path('M-60 20 Q-70 130 0 150 Q70 130 60 20', null, C.ink, 13); oval(0, 160, 26, 26, '#c9d2e6', C.ink, 10); onHead(() => { path('M-160 -96 Q20 -166 200 -96', null, C.ink, 26); path('M-160 -96 Q20 -166 200 -96', null, '#c9d2e6', 13); oval(20, -150, 56, 56, '#dff4ff', C.ink, 13); oval(20, -150, 16, 16, C.ink); }, tilt); };
const lys = (x, y, t, i) => layer(x, y, () => { box(-22, -150, 44, 150, 8, '#fff8e6', C.ink, 10); const f = 1 + .15 * sin(t * 20 + i * 2); path(`M0 ${-216 * f} C36 -186 30 -156 0 -154 C-30 -156 -36 -186 0 ${-216 * f}Z`, C.orange, C.ink, 8); oval(0, -170, 9, 13, C.yellow); });
const eske = (x, y, s, t) => layer(x, y, () => { path(`M-60 -140 Q-90 -260 ${-10 + 16 * sin(t * 9)} -270 Q30 -230 80 -262 Q90 -190 56 -140Z`, '#fff', C.ink, 12); box(-170, -160, 340, 170, 22, C.blue, C.ink, 14); oval(0, -140, 100, 22, '#0a2a86', C.ink, 9); path(`M-56 -140 Q-40 -190 0 -186 Q50 -190 56 -140Z`, '#fff'); flat('ATSJO', 0, -62, 84, '#fff', {width: 290}); }, 0, s);
turbo({score: 'turbo-0', build({at, duration}) {
  const test = at('hook', 3), temp = at('temp'), num = at('temp', 2), doc = at('doc'), ov = at('doc', 4), kan = at('doc', 5), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), ob = at('obos'), off = at('obos', 7), fin = at('end'), saft = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, temp], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: test, power: 54, flash: .4}, ...cuts(temp, doc, cash, sum, ob), {t: num, power: 60, flash: .5}, {t: ov, power: 50, flash: .3}, {t: kan, power: 50, flash: .3}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: off, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: saft, power: 40}],
    sfx: [[0, 'thunder', 1], [0, 'boom', 1], [.3, 'bell', .6], [test, 'slide', 1], [test, 'punch', .9], ...swings(temp, doc, cash, sum, ob), [num - .3, 'riser', .5], [num, 'boing', 1.1], [num, 'ding', .9], [ov, 'press', 1.1], [kan, 'press', 1.1], [kan, 'boing', .8], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [off, 'ding', 1.1], [off, 'punch', .8], [fin, 'bell', 1], [fin + .22, 'bell', 1], [fin + .44, 'bell', 1], [saft, 'slurp', 1.1], [bio, 'ding', .9]],
    camera: t => t < temp ? {zoom: 1.03 + .18 * exp(-6 * t) + .14 * exp(-6 * abs(t - test)), rot: .01 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Candles, thunder and a very long will.
          const k = ease(t, test - .05, test + .5); stage(t, 'night', {floor: 1490}); if (t < .2 || (t > test && t < test + .12)) box(-200, -200, 1480, 2320, 0, '#dff4ff50'); path('M540 480 L980 1500 H100Z', '#ffe27a30'); for (const [i, x] of [70, 165, 1000].entries()) lys(x, 1490, t, i);
          box(180, 1180, 700, 260, 40, '#8c5426', C.ink, 16); box(200, 1040, 660, 330, 60, '#fff', C.ink, 14); const tl = .1 * sin(t * 6); syk(t, {x: 520, y: 1050, s: 1.15, bulge: 1, look: .2, tilt: tl, termo: 1, left: [-224, -110 + 22 * sin(t * 12), -.8], right: [226, 0, .2]}); path('M190 1240 Q540 1160 880 1240 V1480 H190Z', '#5fb0ff', C.ink, 15); for (let i = 0; i < 6; i++) oval(270 + i * 108, 1360, 16, 16, '#fff');
          if (t > test - .05) { layer(800, 1050, () => { box(-120, 0, 260, 480 * k + 20, 6, '#ffe9bf', C.ink, 12); ctx.save(); const p = new Path2D(); p.rect(-116, 0, 250, 480 * k + 10); ctx.clip(p); flat('Testament', 10, 56, 46, C.ink, {width: 220}); for (const [i, w] of ['Grillen: pappa', 'Sokkene: mor', 'Chipsen: ingen!'].entries()) flat(w, 10, 134 + i * 74, 40, C.ink, {width: 220}); line('M-80 370 q40 -50 60 0 t60 -10 t50 10', C.blue, 9); ctx.restore(); box(-140, -26, 300, 52, 26, '#e0aa6a', C.ink, 12); box(-140, 480 * k, 300, 52, 26, '#e0aa6a', C.ink, 12); }, .06); } vignette(.45);
        }],
        [temp, () => {
          const won = t > num, v = won ? 37.2 : 36 + 6 * hash(Math.floor(t * 22)); stage(t, won ? 'teal' : 'red', {floor: 1490}); layer(735, 1010, () => { box(-280, -190, 560, 390, 60, '#fff', C.ink, 16); box(-226, -138, 452, 220, 28, won ? '#bff5d8' : '#ffd0d0', C.ink, 12); flat(v.toFixed(1).replace('.', ','), 0, -22, 200, C.ink, {width: 410}); path('M250 140 L330 260 L300 290 L190 190Z', '#c9d2e6', C.ink, 12); flat(won ? 'normalt' : 'måler …', -30, 138, 62, won ? '#0a7f4e' : '#8c9bbd', {width: 400}); }, .04 * sin(t * (won ? 5 : 30)), rise(t, temp) * (1 + wobble(t, num, .06))); const tl = .06 * sin(t * 9); syk(t, {x: 185, y: 1190, s: .85, turn: .3, look: .8, bulge: 1, tilt: tl, left: [-190, -150, -.7], right: [206, -150, .7]}); vignette(.35);
        }],
        [doc, () => {
          stage(t, 'blue', {floor: 1490}); box(560, 600, 420, 330, 12, '#10172e', C.ink, 14); path('M590 770 H690 l24 -90 l40 180 l36 -130 l20 40 H950', null, C.mint, 12); const tl = .05 * sin(t * 6); hero({t, x: 790, y: 1150, s: 1.02, flip: -1, tilt: tl, look: .5, turn: .2, mad: t < kan ? 0 : 1, blink: pulse(t, ov, .25), feet: stand(), left: [-150, 110, -.2], right: [186, 20, .3], front: () => { lege(tl); layer(196, -20, () => { box(-100, -130, 200, 250, 14, '#a86b30', C.ink, 12); box(-84, -104, 168, 208, 6, '#fff'); line('M-60 -60 H60 M-60 -20 H60 M-60 20 H20', '#8c9bbd', 11); }, -.1); }});
          const s2 = .06 * sin(t * 8); syk(t, {x: 250, y: 1180, s: .9, look: .8, turn: .3, bulge: t > kan ? 1 : 0, tilt: s2, termo: 1, left: [-160, 60, -.3], right: [130, 60, -.5]}); stamp(t, ov, 'OVERLEVER', 540, 640, 112, {col: '#0a9a5f', bg: '#eafff4', rot: -.08, width: 760}); stamp(t, kan, 'KANSKJE', 600, 822, 104, {rot: .07}); vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '5,6 %', inn => { eske(680, 1470 + inn, 1.05, t); layer(930, 1470 + inn, () => { path('M-56 -240 H56 L48 -40 H-48Z', '#ff9ccd', C.ink, 13); box(-44, -46, 88, 50, 12, '#fff', C.ink, 11); heart(0, -150, .24); }); }, {front: () => { ispose(t, sway(t)); rodnese(sway(t)); }})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Du handler for', '500 kr', '28 kr', {front: () => { ispose(t, sway(t)); rodnese(sway(t)); }})],
        [ob, () => rateShot(t, ob, off, 'teal', '20 %', inn => card(735, (t > off ? 1290 : 1010) + inn, 520, 280, () => { box(-254, -86, 508, 62, 0, C.ink); flat('MEDLEM', -214, 32, 80, C.ink, {align: 'left', width: 400}); flat('i OBOS', -214, 100, 56, '#4b5670', {align: 'left'}); }, {rot: -.04 + .02 * sin(t * 4), fill: '#ffd98a'}), {small: 'rabatt', front: () => { ispose(t, sway(t)); rodnese(sway(t)); }})],
        [fin, () => {
          // Ring for service.
          const k = ease(t, saft - .2, saft + .1), tl = .08 * sin(t * 7); stage(t, 'pink', {floor: 1490}); hero({t, x: mix(1300, 850, k), y: 1150, s: .96, flip: -1, mad: 1, look: .5, tilt: .03 * sin(t * 5), feet: t < saft + .1 ? run(t) : stand(), left: [-150, 110, -.2], right: [222, -30, .1], front: () => layer(230, -80, () => { path('M-50 -90 H50 L40 70 H-40Z', '#dff4ffb0', C.ink, 11); path('M-44 -40 H44 L38 62 H-38Z', C.red); line('M10 -20 L40 -150', C.yellow, 13); })});
          box(-60, 1200, 620, 290, 40, '#8c5426', C.ink, 16); syk(t, {x: 290, y: 1080, s: 1.02, look: .7, turn: .3, tilt: tl, bulge: t > saft && t < saft + .5 ? 1 : 0, wink: pulse(t, bio + .3, .2), left: [-190, 30, -.4], right: [216, -150 + 14 * sin(t * 40), .5 * sin(t * 40)], front: () => layer(222, -262, () => { path('M-60 50 C-54 -50 54 -50 60 50 H-60Z', C.yellow, C.ink, 12); oval(0, 60, 17, 17, C.orange, C.ink, 8); }, .5 * sin(t * 40))}); path('M-60 1270 Q280 1180 560 1270 V1500 H-60Z', '#5fb0ff', C.ink, 15); for (let i = 0; i < 5; i++) oval(60 + i * 108, 1380, 15, 15, '#fff'); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Apotekhjem via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'MANNEFLUENSA!', 540, 350, 128, {fill: C.yellow, rot: -.02}); slam(t, test, 'Skriv testamentet!', 540, 476, 90); }],
        [temp, () => { slam(t, temp, 'HØY FEBER?', 540, 370, 144, {fill: C.yellow}); slam(t, num, 'Ikke akkurat', 540, 500, 92); }],
        [doc, () => slam(t, doc, 'LEGEN SIER …', 540, 390, 128, {fill: C.yellow})],
        [cash, () => { slam(t, cash, 'TIL DEN SYKE', 540, 370, 132, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '28 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [ob, () => { slam(t, ob, 'FARMASIET', 540, 370, 150, {fill: C.yellow}); slam(t, off, 'for OBOS-medlemmer', 540, 500, 80); note('Ikke legemidler og nedsatte varer'); }],
        [fin, () => outro(t, fin, bio, 'HENT SAFT!', 'Jeg er kjempesyk', {size: 142, small: 84})],
      ]);
    },
  };
}});
