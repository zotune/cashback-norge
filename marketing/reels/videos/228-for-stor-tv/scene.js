// 228 · A television with a house attached. The deal and the size are in script.json.
const bilde = (t, w, h) => { box(-w, -h, 2 * w, 2 * h, 0, down(-h, h, '#2ba4f5', '#bfe9ff')); oval(w * .6, -h * .5, h * .24, h * .24, C.yellow, C.ink, 8); path(`M${-w} ${h * .3} L${-w * .5} ${-h * .5} L${-w * .1} ${h * .2} L${w * .3} ${-h * .3} L${w} ${h * .5} V${h} H${-w}Z`, '#8fa6d8', C.ink, 9); path(`M${-w} ${h * .5} Q0 ${h * .1} ${w} ${h * .5} V${h} H${-w}Z`, '#2ea84f', C.ink, 9); layer(((t * w * .7) % (2.6 * w)) - 1.3 * w, h * .52, () => { path('M-70 0 C-70 -60 60 -60 70 -10 L100 -60 L120 -20 L84 20 Q0 40 -70 0Z', '#a86b30', C.ink, 8); for (const m of [-46, 40]) line(`M${m} 10 l${24 * sin(t * 18 + m)} 56`, C.ink, 13); for (const m of [-1, 1]) line(`M104 -56 q${m * 26} -20 ${m * 20} -56 M104 -56 q${m * 40} -10 ${m * 46} -26`, C.ink, 9); }, 0, h / 260); };
// w and h are half the size of the screen.
function skjerm(x, y, w, h, rot, t, draw) { layer(x, y, () => { box(-w - 24, -h - 24, 2 * w + 48, 2 * h + 48, 22, '#0b0f20', C.ink, 17); ctx.save(); const p = new Path2D(); p.roundRect(-w, -h, 2 * w, 2 * h, 10); ctx.clip(p); (draw ?? (() => bilde(t, w, h)))(); path(`M${-w} ${-h} h${w * .5} l${-w * .3} ${2 * h} h${-w * .2}Z`, '#ffffff26'); ctx.restore(); }, rot); }
const gulv = t => { stage(t, 'orange', {floor: 1490}); };
const teip = (x, y, w, k, text) => layer(x, y, () => { box(-w / 2, -38, w * k, 76, 8, C.yellow, C.ink, 13); for (let i = 1; i < w * k / 28; i++) line(`M${-w / 2 + i * 28} -36 v${i % 5 ? 22 : 40}`, C.ink, 5); box(-w / 2 - 74, -64, 108, 128, 22, C.red, C.ink, 14); oval(-w / 2 - 20, 0, 26, 26, '#fff', C.ink, 9); if (k > .92) pill(text, 0, 96, 70, {bg: '#fff'}); });
const vindu = (x, y, w, h) => { box(x - w, y - h, 2 * w, 2 * h, 10, '#ffe9a8', C.ink, 16); };
turbo({score: 'turbo-0', build({at, duration}) {
  const alt = at('hook', 3), tv = at('hook', 5), size = at('size'), bred = at('size', 5), price = at('price'), ned = at('price', 3), low = at('price', 6), tip = at('tip'), vegg = at('tip', 1), tool = at('tool'), cn = at('tool', 5), fin = at('end'), hage = at('end', 5), bio = at('end', 9);
  return {
    captionY: 1560, captionHide: [[0, size], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: alt, power: 40}, {t: tv, power: 80, flash: .5}, ...cuts(size, price, tip, tool), {t: bred, power: 56, flash: .4}, {t: ned, power: 30}, {t: low, power: 66, flash: .6}, {t: vegg, power: 44, flash: .3}, {t: cn, power: 40, flash: .4}, {t: fin, power: 24, flash: .5}, {t: hage, power: 40}],
    sfx: [[0, 'boom', 1.2], [0, 'shatter', .9], [.3, 'press', .8], [alt, 'press', 1], [tv, 'boom', 1.2], [tv, 'shatter', 1], ...swings(size, price, tip, tool), [size + .1, 'slide', 1.1], [bred, 'ding', 1.1], [bred, 'punch', .8], [ned, 'slide', .8], [low, 'kaching', 1.2], [low, 'punch', 1], [tip + .1, 'slide', .9], [vegg, 'ding', 1], [cn, 'ding', 1], [fin, 'whoosh', .8], [hage, 'chirp', 1], [hage + .3, 'boing', .8], [bio, 'ding', .9]],
    camera: t => t < size ? {x: 540 + 9 * exp(-3 * t) * sin(t * 60), zoom: 1.03 + .16 * exp(-6 * t) + .18 * exp(-6 * abs(t - tv)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // It fits, as long as nobody needs the walls.
          const v = t > tv ? 1 + .1 * rise(t, tv) : 1 + .03 * abs(sin(t * 9)); stage(t, 'sky', {floor: 1450}); path('M-200 1490 H1280 V2200 H-200Z', '#2ea84f', C.ink, 13); layer(540, 1490, () => { box(-330, -640, 660, 640, 0, '#ffd3a0', C.ink, 18); path('M-400 -620 L0 -900 L400 -620Z', C.red, C.ink, 18); for (const [a, b] of [[-300, -560], [290, -540], [-290, -70], [270, -90]]) line(`M${a} ${b} l26 30 l-30 24 l24 34`, C.ink, 10); box(-60, -170, 130, 170, 10, '#7a3a14', C.ink, 14); }, .012 * sin(t * 20), v, 1); const tl = .08 * sin(t * 20); hero({t, x: 540, y: 800, s: .58, bulge: 1, look: .6 * sin(t * 6), tilt: tl, left: [-190, -150 + 26 * sin(t * 18), -.8], right: [196, -150 - 26 * sin(t * 18), .8]}); skjerm(540, 1130, 505 * v, 215 * v, -.03 + .012 * sin(t * 11), t); for (let i = 0; i < 12; i++) { const q = (t * 1.3 + i / 12) % 1, m = i % 2 ? 1 : -1; layer(540 + m * (330 + 260 * q), 1070 + 300 * hash(i) - 200 * q + 560 * q * q, () => box(-26, -18, 52, 36, 5, '#c9674a', C.ink, 8), q * 7 + i, 1 - .3 * q); } vignette(.3);
        }],
        [size, () => {
          const k = ease(t, size + .05, bred); stage(t, 'violet', {floor: 1490}); skjerm(540, 900, 470, 264, .01 * sin(t * 6), t); box(480, 1184, 120, 60, 6, '#39435f', C.ink, 12); box(250, 1236, 580, 40, 12, '#39435f', C.ink, 13); teip(560, 1200, 900, max(.08, k), '188 cm'); hero({t, x: mix(180, 900, k), y: 1370 - 20 * abs(sin(t * 16)) * (k < 1), s: .6, look: k < 1 ? .8 : -.6, bulge: k >= 1 && t < bred + .6 ? 1 : 0, tilt: .08 * sin(t * 12), feet: k < 1 ? run(t, 20) : stand(), left: [-170, 30, -.3], right: k < 1 ? [160, -160, .3] : [190, -180, .8]}); vignette(.35);
        }],
        [price, () => { const on = t > low; stage(t, on ? 'green' : 'red', {floor: 1490}); skjerm(735, 830, 262, 150, .03 * sin(t * 5), t); row(t, price + .1, 735, 1150, 'Før', '29 990 kr', {cutAt: ned, w: 560, size: 104}); row(t, low, 735, 1380, 'Hos NetOnNet', '14 990 kr', {on: true, w: 570, size: 122}); coins(t - low, 735, 1300, 34, {up: 1300}); buddy(t, low, {wink: low + .7}); vignette(.35); }],
        [tip, () => {
          const on = t > vegg, k = ease(t, tip + .1, vegg + .35); stage(t, 'teal', {floor: 1490}); box(400, 640, 760, 850, 0, '#dff4ea', C.ink, 14); for (let i = 0; i < 5; i++) line(`M${470 + i * 150} 650 V1480`, '#bfe3d2', 12); ctx.save(); ctx.setLineDash([40, 24]); box(470, 760, 520, 296, 8, '#ffffff80', C.blue, 15); ctx.restore(); flat('TV-EN', 730, 880, 96, C.blue); flat('her?', 730, 970, 72, C.blue); teip(745, 1150, 480, max(.1, k), 'passer'); if (on) stamp(t, vegg + .5, 'MÅL!', 860, 1350, 100, {width: 330}); buddy(t, vegg + .35, {left: [-170, 60, -.2], right: [220, 20, .4], bulge: 0}); vignette(.35);
        }],
        [tool, () => { const on = t > cn; stage(t, on ? 'green' : 'blue', {floor: 1490}); sitePhone(t, 735, 1020 + 600 * (1 - rise(t, tool)), .98, ['Forside', 'Tilbud'], 1, () => { box(-226, -220, 452, 84, 42, '#fff', C.ink, 8); flat('samsung tv', -20, -176, 48, '#4b5670'); layer(160, -178, () => { oval(0, 0, 20, 20, null, C.ink, 8); line('M14 14 L30 30', C.ink, 9); }); for (const [i, c] of ['#2f73ff', '#ff4a98', '#14bd77'].entries()) { const y = -100 + i * 158; box(-226, y, 452, 138, 24, '#fff', C.ink, 8); layer(-140, y + 68, () => { box(-66, -44, 132, 80, 8, '#0b0f20', C.ink, 7); box(-56, -34, 112, 60, 4, c); }); box(-50, y + 30, 240, 22, 11, '#c9d2e6'); badge(120, y + 88, 0, 0, C.yellow); flat('TILBUD', 70, y + 92, 48, C.red); } }); buddy(t, cn, {wink: cn + .5}); vignette(.35); }],
        [fin, () => {
          // Best seat in the house is outside it.
          const inn = 300 * (1 - rise(t, fin)); box(-200, -200, 1480, 2320, 0, down(0, 1300, '#0c1230', '#3a4aa0')); for (let i = 0; i < 40; i++) oval(1160 * hash(i) - 40, 560 * hash(i + 60) + 40, 4 + 4 * hash(i + 7), 4 + 4 * hash(i + 7), '#fff'); path('M-200 1240 H1280 V2200 H-200Z', '#e9f3ff', C.ink, 13); box(90, 690, 900, 560, 0, '#8a3b2c', C.ink, 18); path('M20 710 L540 540 L1060 710Z', '#e9f3ff', C.ink, 16); ctx.save(); ctx.globalAlpha *= .35 + .1 * sin(t * 9); path('M170 1200 L-260 2100 H1340 L910 1200Z', '#8fdcff'); ctx.restore(); skjerm(540, 950, 390, 214, 0, t); couch(540, 1680 + inn, 1.12, 0, {col: '#e9213f', hi: '#ff5f74'}); layer(0, inn, () => { for (const [m, hat] of [[-1, 0], [1, 1]]) { const tl = m * .05 + .05 * sin(t * 6 + m); hero({t, x: 540 + m * 128, y: 1420, s: .62, look: 0, tilt: tl, wink: hat ? 0 : pulse(t, bio + .4, .2), left: [-150, m > 0 ? 90 : -120 + 16 * sin(t * 9), -.4], right: [150, m > 0 ? -120 + 16 * sin(t * 9) : 90, .4], front: () => hat && granny(tl)}); } }); for (let i = 0; i < 24; i++) oval(hash(i) * 1160 - 40, 560 + ((hash(i + 40) * 1000 + t * 260) % 1000), 9 + 7 * hash(i + 9), 9 + 7 * hash(i + 9), '#fff'); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'FOR STOR TV!', 540, 350, 142, {fill: C.yellow, rot: -.02}); slam(t, .06, 'Hvor ble det av huset?', 540, 476, 74); }],
        [size, () => { slam(t, size, 'NESTEN 2 METER', 540, 370, 122, {fill: C.yellow}); slam(t, bred, 'fra side til side', 540, 492, 86); note('85 tommer, 16:9'); }],
        [price, () => { slam(t, price, 'MEN PRISEN, DA!', 540, 370, 114, {fill: C.yellow}); slam(t, low, 'halv pris', 540, 490, 100); note('Pris 25.12.2026. Frakt ukjent. Kan endre seg'); }],
        [tip, () => { slam(t, tip, 'MÅL VEGGEN', 540, 370, 146, {fill: C.yellow}); slam(t, vegg + .3, 'før du kjøper', 540, 500, 88); }],
        [tool, () => { slam(t, tool, 'FLERE TILBUD?', 540, 370, 128, {fill: C.yellow}); slam(t, cn, 'Se under Tilbud', 540, 494, 86); note('Illustrasjon'); }],
        [fin, () => outro(t, fin, bio, 'KINO I HAGEN!', 'Ta med votter', {size: 126, small: 84})],
      ]);
    },
  };
}});
