// 218 · One tooth, one salary. Prices here are examples; the advice is in script.json.
function tann(x, y, s, rot, t, {glad = 1, hull = 0, look = 0, krone = 0, arms = 0, shut = 0} = {}) {
  layer(x, y, () => {
    if (arms) for (const m of [-1, 1]) { line(`M${m * 120} 0 Q${m * 210} ${-30} ${m * 196} ${-110 + 26 * sin(t * 10 + m)}`, C.ink, 26); oval(m * 196, -116 + 26 * sin(t * 10 + m), 30, 30, '#fff', C.ink, 10); }
    path('M-150 -70 C-160 -190 -50 -190 0 -150 C50 -190 160 -190 150 -70 C146 20 130 60 112 170 C100 230 60 220 50 160 C40 90 -40 90 -50 160 C-60 220 -100 230 -112 170 C-130 60 -146 20 -150 -70Z', radial(-40, -90, 260, '#ffffff', '#eef4ff', '#bccbe6'), C.ink, 16); path('M-112 -90 Q-106 -140 -70 -144', null, '#ffffff', 16);
    if (hull) oval(84, -104, 32, 26, '#2a1408', '#8a5a2c', 9); eyes(-6, -44, 52, 32, look, {shut}); path(glad ? 'M-46 22 Q-6 72 38 22Z' : 'M-40 50 Q-4 14 36 50', glad ? C.wine : null, C.ink, 11); if (krone) path('M-100 -150 L-112 -260 L-50 -204 L0 -284 L50 -204 L112 -260 L100 -150 Q0 -190 -100 -150Z', C.yellow, C.ink, 13);
  }, rot, s);
}
const munnbind = (t, tilt) => { path('M-146 20 Q0 62 146 20 L170 238 Q0 278 -170 238Z', '#8ff0e0', C.ink, 12); onHead(() => { path('M-120 70 Q20 40 176 66 Q180 150 110 172 Q30 190 -56 174 Q-122 152 -120 70Z', '#8ff0e0', C.ink, 12); for (const q of [98, 126]) path(`M-96 ${q} Q30 ${q - 14} 156 ${q - 4}`, null, '#4cc4b2', 7); path('M-170 -110 Q20 -180 210 -114 L206 -70 Q20 -132 -166 -64Z', '#8ff0e0', C.ink, 12); oval(20, -146, 46, 46, '#fff6cf', C.ink, 12); }, tilt); };
const tannlege = (t, p) => { const tl = p.tilt ?? 0; hero({t, feet: stand(), ...p, front: () => { munnbind(t, tl); p.front?.(); }}); };
const seddel = (x, y, rot, s = 1) => layer(x, y, () => { box(-90, -48, 180, 96, 12, '#2ef29b', C.ink, 10); oval(0, 0, 30, 30, '#eafff4', C.ink, 7); flat('kr', 0, 2, 34); }, rot, s);
const tang = (x, y, rot, s = 1) => layer(x, y, () => { path('M-26 0 L-60 170 M26 0 L60 170', null, C.ink, 44); path('M-26 0 L-60 170 M26 0 L60 170', null, C.red, 22); path('M-26 6 C-90 -50 -70 -120 -16 -150 M26 6 C90 -50 70 -120 16 -150', null, C.ink, 40); path('M-26 6 C-90 -50 -70 -120 -16 -150 M26 6 C90 -50 70 -120 16 -150', null, '#c9d2e6', 20); oval(0, 6, 28, 28, '#c9d2e6', C.ink, 11); }, rot, s);
const prislapp = (x, y, text, s, rot, fill = C.yellow) => layer(x, y, () => { path('M-190 -70 H130 L200 0 L130 70 H-190Z', fill, C.ink, 14); oval(140, 0, 16, 16, '#fff', C.ink, 8); flat(text, -34, 3, 84, C.ink, {width: 280}); }, rot, s);
turbo({score: 'turbo-3', build({at, duration}) {
  const tok = at('hook', 1), lonn = at('hook', 5), free = at('free'), pris = at('free', 2), same = at('same'), koste = at('same', 5), mer = at('same', 7), ask = at('ask'), gap = at('ask', 6), two = at('two'), to = at('two', 2), til = at('two', 4), fin = at('end'), vondt = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, free], [fin, duration]],
    hits: [{t: .02, power: 54, flash: .8}, {t: lonn, power: 64, flash: .5}, ...cuts(free, same, ask, two), {t: pris, power: 50, flash: .3}, {t: koste, power: 34}, {t: mer, power: 64, flash: .4}, {t: gap, power: 50, flash: .3}, {t: to, power: 34}, {t: til, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: vondt, power: 40}],
    sfx: [[0, 'pop', 1.4], [.02, 'punch', 1.1], [.1, 'saw', .8], [lonn, 'hose', 1.1], [lonn, 'coins', .8], [lonn, 'horn', .8], ...swings(free, same, ask, two), [free + .2, 'scratch', .8], [pris, 'press', 1.1], [koste, 'pop', 1], [mer, 'horn', .9], [mer, 'punch', 1.1], [ask + .2, 'pop', 1], [gap, 'boing', 1.2], [to, 'pop', 1.1], [til, 'pop', 1.2], [til + .25, 'ding', 1.2], [fin, 'boing', .9], [vondt, 'bell', 1]],
    camera: t => t < free ? {zoom: 1.03 + .2 * exp(-6 * t) + .16 * exp(-6 * abs(t - lonn)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Tooth in one hand, the salary in the hose.
          const on = t > lonn, tl = .05 * sin(t * 8); stage(t, 'red', {floor: 1490}); speedLines(t, .35 * exp(-2 * t) + .1, {x: 600, y: 900, hole: 450}); box(120, 1290, 420, 90, 40, '#2f73ff', C.ink, 16); path('M150 1310 L60 900 Q50 850 110 850 Q160 850 170 900 L250 1300Z', '#2f73ff', C.ink, 16); box(300, 1380, 70, 116, 8, '#8c9bbd', C.ink, 13); tannlege(t, {x: 745, y: 1120, s: 1.16, mad: on ? 1 : 0, look: -.5, turn: -.3, tilt: tl, left: [-210, on ? 40 : 90, -.3], right: [146, -212, .2]}); tang(908, 850, .1 + .05 * sin(t * 9), .9); tann(916, 640 + 8 * sin(t * 12), .62, .1 * sin(t * 12), t, {glad: 0, hull: 1, look: -.5});
          hero({t, x: 285, y: 1110, s: .96, bulge: 1, look: .7, tilt: .08 * sin(t * 26), left: [-180, -90, -.7], right: [140, -20, -.8], front: () => onHead(() => { path('M-20 92 Q26 116 72 92 L66 126 Q26 140 -14 126Z', C.wine, C.ink, 8); box(14, 96, 22, 18, 3, C.ink); })}); if (on) { path('M505 1150 Q470 1330 380 1330', null, C.ink, 70); path('M505 1150 Q470 1330 380 1330', null, '#c9d2e6', 44); for (let i = 0; i < 9; i++) { const v = ((t - lonn) * 2 + i / 9) % 1; seddel(mix(120, 385, v), mix(980 + 60 * sin(i * 3), 1320, v * v), t * 6 + i, mix(1, .4, v)); } } vignette(.35);
        }],
        [free, () => { const won = t > pris; stage(t, won ? 'orange' : 'teal', {floor: 1490}); card(700, 750, 660, 300, () => { flat('Prisliste', 0, -90, 64, '#4b5670'); flat(won ? 'Det jeg vil!' : '…', 0, 32, 110, C.ink, {width: 540}); }, {s: rise(t, free), rot: -.03 + wobble(t, pris, .05)}); const tl = .06 * sin(t * 7); tannlege(t, {x: 360, y: 1200, s: .9, tilt: tl, look: .5, wink: pulse(t, pris + .3, .25), left: [-190, 60, -.5], right: [236, -190 + (won ? 0 : 16 * sin(t * 22)), .3], front: () => layer(254, -240 + (won ? 0 : 16 * sin(t * 22)), () => { box(-13, -110, 26, 150, 6, C.yellow, C.ink, 10); path('M-13 -110 L0 -146 L13 -110Z', '#ffe9bf', C.ink, 8); }, .5)}); tann(850, 1300, .82, .05 * sin(t * 6), t, {glad: 0, hull: 1, look: -.7}); vignette(.35); }],
        [same, () => {
          const k = t > mer; stage(t, k ? 'red' : 'violet', {floor: 1490}); for (const [i, [x, a, p, f]] of [[290, same, '900 kr', C.mint], [790, koste, '1 700 kr', '#ff9aa8']].entries()) if (t > a - .05) layer(x, 1490, () => { box(-215, -760, 430, 762, 22, i ? '#8fdcff' : '#ffd98a', C.ink, 16); path('M-245 -750 L0 -900 L245 -750Z', i ? '#2f73ff' : '#ff8a00', C.ink, 16); flat(i ? 'Tannlege B' : 'Tannlege A', 0, -690, 56, C.ink, {width: 380}); box(-150, -620, 300, 330, 14, '#fff', C.ink, 12); tann(0, -450, .76, .05 * sin(t * 6 + i), t, {hull: 1, glad: !i || !k, look: i ? -.6 : .6}); if (t > (i ? mer : same + .5) - .05) prislapp(0, -170, p, rise(t, i ? mer : same + .5) * 1.02, -.04, f); }, 0, 1, rise(t, a)); vignette(.35);
        }],
        [ask, () => {
          // Ask first, open wide afterwards.
          const g = t > gap, k = rise(t, gap); stage(t, g ? 'pink' : 'blue', {floor: 1490}); hero({t, x: 330, y: 1170, s: 1.12, look: .7, turn: .2, mad: 0, bulge: 0, tilt: -.05 + .04 * sin(t * 7), feet: stand(), left: [-190, 90, -.3], right: [206, g ? 60 : -100, .4], front: () => g && onHead(() => { const h = 50 + 74 * k + 8 * sin(t * 20); path(`M-64 84 Q20 62 116 80 Q128 ${100 + h} 24 ${116 + h} Q-76 ${100 + h} -64 84Z`, C.wine, C.ink, 13); box(-20, 84, 34, 30, 5, '#fff', C.ink, 6); box(38, 84, 34, 30, 5, '#fff', C.ink, 6); path(`M-24 ${98 + h} Q24 ${60 + h} 78 ${96 + h} Q24 ${118 + h} -24 ${98 + h}Z`, '#ff6f80'); }, -.05 + .04 * sin(t * 7))}); card(690, 760, 640, 220, () => flat('Hva koster det?', 0, 4, 92, C.ink, {width: 570}), {s: rise(t, ask + .1), rot: .02}); path('M560 862 L480 960 L640 866Z', C.paper, C.ink, 12); path('M562 850 L640 850 L638 868 L560 868Z', C.paper); const tl = .05 * sin(t * 6); tannlege(t, {x: 860, y: 1215, s: .84, flip: -1, tilt: tl, look: .6, blink: pulse(t, ask + .8, .15), left: [-160, 90, -.3], right: [190, 0, .3], front: () => layer(196, -60, () => { line('M0 60 L-60 -60', C.ink, 24); line('M0 60 L-60 -60', '#c9d2e6', 12); oval(-72, -84, 38, 38, '#dff4ff', C.ink, 12); })}); vignette(.3);
        }],
        [two, () => {
          const won = t > til + .25; stage(t, won ? 'green' : 'teal', {floor: 1490}); card(720, 1050, 640, 800, () => { box(-290, -370, 580, 740, 20, '#dff5d8'); for (const d of ['M-290 -120 H290', 'M-90 -370 V370', 'M-290 210 Q0 120 290 240', 'M170 -370 Q130 0 200 370']) { line(d, C.ink, 46); line(d, '#fff', 34); } }, {s: rise(t, two), rot: .02}); for (const [i, [x, y, a, p]] of [[530, 850, two + .1, '1 700'], [890, 960, to, '1 200'], [640, 1290, til, '900']].entries()) if (t > a) layer(x, y + 26 * thud(t, a), () => { const best = won && i === 2; path('M0 110 C-120 -10 -100 -130 0 -130 C100 -130 120 -10 0 110Z', best ? C.mint : C.red, C.ink, 14); tann(0, -44, .36, 0, t, {glad: i > 0, shut: best ? 1 : 0}); pill(p + ' kr', 0, 138, 56, {bg: best ? C.mint : C.paper}); }, 0, rise(t, a) * (won && i === 2 ? 1.12 + .04 * sin(t * 9) : 1)); buddy(t, til + .25, {wink: til + .6}); vignette(.35);
        }],
        [fin, () => {
          const inn = 500 * (1 - rise(t, fin)), b = i => 26 * abs(sin(t * 7 + i)); stage(t, 'violet', {floor: 1490}); tann(750, 1230 + inn - b(1), 1.2, .08 * sin(t * 7), t, {krone: 1, arms: 1, look: -.5}); const tl = .05 * sin(t * 6); hero({t, x: 285, y: 1165 + inn - b(0) * .5, s: 1.02, look: .7, turn: .3, tilt: tl, wink: pulse(t, vondt + .5, .2), feet: stand(), left: [-196, 60, -.4], right: [216, -110 + 16 * sin(t * 9), .5], front: () => onHead(() => { path('M-176 60 C-236 -80 -150 -216 20 -226 C190 -216 286 -80 226 60', null, C.ink, 60); path('M-176 60 C-236 -80 -150 -216 20 -226 C190 -216 286 -80 226 60', null, '#fff', 40); layer(24, -250, () => { path('M0 0 L-76 -46 V34Z M0 0 L76 -46 V34Z', '#fff', C.ink, 11); oval(0, 0, 22, 22, '#fff', C.ink, 10); }); oval(-128, 84, 46, 38, '#ff8f7a', C.ink, 9); }, tl)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'TANNLEGEN TOK', 540, 346, 118, {fill: C.yellow, rot: -.02}); slam(t, t < lonn ? -.3 : lonn, t < lonn ? 'en tann' : 'og hele lønna!', 540, 470, 94); }],
        [free, () => { slam(t, free, 'HVA ER PRISEN?', 540, 370, 120, {fill: C.yellow}); slam(t, pris, 'Tannlegen bestemmer', 540, 492, 80); }],
        [same, () => { slam(t, same, 'SAMME HULL', 540, 370, 144, {fill: C.yellow}); slam(t, mer, 'ikke samme pris', 540, 500, 86); note('Prisene er eksempler'); }],
        [ask, () => { slam(t, ask, 'SPØR FØRST', 540, 370, 144, {fill: C.yellow}); slam(t, gap, 'gap etterpå', 540, 500, 92); }],
        [two, () => { slam(t, two, 'SJEKK TO TIL', 540, 370, 136, {fill: C.yellow}); slam(t, til + .25, 'Der var den!', 540, 498, 90); note('Prisene er eksempler'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en som har vondt', {size: 142, small: 80})],
      ]);
    },
  };
}});
