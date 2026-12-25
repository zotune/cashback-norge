// 204 · Breakfast for a week. Discounts and rate are in script.json.
const pannekake = (x, y, s = 1, i = 0) => layer(x, y, () => { oval(0, 0, 150, 34, '#e0a04a', C.ink, 11); oval(-6, -7, 128, 22, '#ffd08a'); if (i % 4 === 1) path('M-120 4 Q-110 44 -96 10 M60 14 Q72 58 90 10', '#8c2b10', C.ink, 6); }, 0, s);
function stabel(x, y, n, t, s = 1, sway = 1) { for (let i = 0; i < n; i++) pannekake(x + sway * i * i * .55 * sin(t * 5), y - i * 40 * s, s, i); if (n) { const i = n - 1, a = x + sway * i * i * .55 * sin(t * 5), b = y - i * 40 * s; layer(a, b - 22 * s, () => { box(-32, -26, 64, 32, 8, '#fff2a0', C.ink, 8); }, 0, s); } }
const vaffel = (x, y, s, rot) => layer(x, y, () => { let d = ''; for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * tau / 5, b = a + tau / 10; d += (i ? 'L' : 'M') + 40 * cos(a - tau / 10) + ' ' + 40 * sin(a - tau / 10) + ` C${170 * cos(a - .55)} ${170 * sin(a - .55)} ${170 * cos(a + .55)} ${170 * sin(a + .55)} ${40 * cos(b)} ${40 * sin(b)}`; } path(d + 'Z', '#e8a94a', C.ink, 12); ctx.save(); ctx.clip(new Path2D(d + 'Z')); for (let i = -4; i <= 4; i++) line(`M${i * 34} -160 V160 M-160 ${i * 34} H160`, '#b97420', 7); ctx.restore(); }, rot, s);
const kokk = tilt => onHead(() => { path('M-100 -112 V-190 C-190 -210 -170 -330 -70 -310 C-40 -380 80 -380 110 -310 C200 -330 220 -210 140 -190 V-112 Q20 -146 -100 -112Z', '#fff', C.ink, 13); line('M-100 -176 Q20 -206 140 -176', '#c3ccda', 9); }, tilt);
// k: how much breakfast is inside.
const mage = (k, t) => { if (k <= 0) return; oval(0, 120 + 56 * k, 150 + 90 * k, 110 + 50 * k, radial(40, 60, 260, '#ff5f4a', '#f41029', '#aa0826'), '#820c24', 6); oval(80 * k, 70 + 40 * k, 60 * k, 30 * k, '#ffffff30'); line(`M-30 ${40 + 10 * k} V${90 + 40 * k} M34 ${40 + 10 * k} V${80 + 40 * k}`, '#fff', 8); };
const ansikt = () => onHead(() => { for (const [a, b, r] of [[-30, 104, 15], [84, 100, 18], [110, 72, 10]]) oval(a, b, r, r * .8, '#ff9d1c', C.ink, 5); });
const bord = (y, t) => { box(-60, y, 1200, 56, 10, '#fff', C.ink, 15); path(`M-60 ${y + 50} H1140 V1500 H-60Z`, '#8c0c28', C.ink, 14); for (let i = 0; i < 9; i++) path(`M${-60 + i * 140} ${y + 50} q70 90 140 0Z`, '#fff', C.ink, 10); };
turbo({score: 'turbo-1', build({at, duration}) {
  const jeg = at('hook', 2), uka = at('hook', 5), food = at('food'), pan = at('food', 1), vaf = at('food', 4), lom = at('food', 6), deal = at('deal'), lo = at('deal', 4), naf = at('deal', 6), pct = at('deal', 10), sum = at('sum'), got = at('sum', 5), cash = at('cash'), four = at('cash', 7), fin = at('end'), rom = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, food], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: jeg, power: 24}, {t: uka, power: 50, flash: .4}, ...cuts(food, deal, sum, cash), {t: pan, power: 44}, {t: vaf, power: 34, flash: .3}, {t: lom, power: 34}, {t: lo, power: 30}, {t: naf, power: 30}, {t: pct, power: 64, flash: .6}, {t: got, power: 56, flash: .5}, {t: four, power: 56, flash: .5}, {t: fin, power: 30, flash: .5}, {t: rom, power: 30}],
    sfx: [[0, 'bell', 1.1], [0, 'whoosh', 1], [.3, 'slurp', 1], [.8, 'slurp', 1], [uka, 'growl', .8], [uka, 'boing', 1], ...swings(food, deal, sum, cash), ...Array.from({length: 6}, (_, i) => [food + .04 + i * .1, 'pop', .8]), [vaf, 'pop', 1.2], [lom, 'slide', 1], [lom + .1, 'boing', .7], [lo, 'pop', 1.1], [naf, 'pop', 1.2], [pct, 'ding', 1.2], [pct, 'kaching', 1], [got, 'kaching', 1.1], [got, 'punch', .8], [four, 'coins', .9], [four, 'kaching', 1], [fin, 'growl', .7], [fin, 'boing', 1], [rom, 'whoosh', 1], [bio, 'ding', .9]],
    camera: t => t < food ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - uka)), rot: .008 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Buffet, meet your match.
          const til = .05 * sin(t * 16), chew = abs(sin(t * 13)); stage(t, 'orange', {floor: 1490}); hero({t, x: 540, y: 1090, s: 1.18, bulge: t > uka ? 1 : 0, look: .7 * sin(t * 5), tilt: til, left: [-200, -30 - 60 * abs(sin(t * 8)), -.6], right: [200, -30 - 60 * abs(cos(t * 8)), .6], front: () => { ansikt(); vaffel(-226, -90 - 60 * abs(sin(t * 8)), .56, .3); layer(214, -110 - 60 * abs(cos(t * 8)), () => { oval(0, 0, 66, 50, '#fff', C.ink, 9); oval(4, -4, 27, 25, C.yellow, C.ink, 6); }, .2); }}); bord(1240, t); stabel(170, 1226, 9, t, .92, .5); stabel(910, 1226, 7, t + 1, .92, .5); layer(540, 1226, () => { oval(0, 6, 190, 34, '#fff', C.ink, 11); for (let i = 0; i < 5; i++) layer(-110 + i * 55, -24, () => path('M-40 10 C-50 -40 50 -40 40 10 Q0 -14 -40 10Z', '#e0a04a', C.ink, 8), .2 * (i - 2)); }); for (let i = 0; i < 5; i++) { const v = (t * 2 + i / 5) % 1; oval(540 + (i - 2) * 60 * v * 2, 1000 + 160 * v, 9, 9, '#e0a04a', C.ink, 4); } vignette(.3);
        }],
        [food, () => {
          const n = min(12, Math.floor(max(0, t - food) / .07)), v = t > vaf, in2 = ease(t, lom - .1, lom + .15); stage(t, v ? 'pink' : 'teal', {floor: 1490}); oval(760, 1480, 230, 36, '#fff', C.ink, 13); stabel(760, 1450, n, t, 1.12, .55); if (n > 11) pill('12', 760, 830, 100, {bg: C.yellow, s: rise(t, food + .84)}); hero({t, x: 270, y: 1165, s: 1, turn: .3, look: in2 > .5 ? -.3 : .8, tilt: .07 * sin(t * 7), wink: pulse(t, lom + .3, .2), feet: stand(), left: [-196, -60 + 16 * sin(t * 9), -.6], right: v ? [mix(230, 96, in2), mix(-160, 130, in2), .3] : [220, 10, .4], front: () => { ansikt(); if (v) { ctx.save(); if (in2 > .3) { const p = new Path2D(); p.rect(-400, -600, 900, 700); ctx.clip(p); } vaffel(mix(240, 62, in2), mix(-240, 74, in2), .5, .2 + .1 * sin(t * 9)); ctx.restore(); if (in2 > .3) path('M-30 96 H120 L108 190 Q44 204 -18 190Z', '#c81230', C.ink, 8); } }}); vignette(.3);
        }],
        [deal, () => {
          const won = t > pct; stage(t, won ? 'green' : 'blue', {floor: 1490}); for (const [i, [w, a, c]] of [['LO', lo, C.red], ['NAF', naf, C.yellow]].entries()) if (t > a - .05) card(560 + i * 320, won ? 720 : 960, 280, 200, () => flat(w, 0, 4, 110, i ? C.ink : '#fff', {width: 240}), {s: rise(t, a), fill: c, rot: (i ? 1 : -1) * .05}); if (won) badge(720, 1120, 262 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('15 %', 0, -26, 174, C.ink, {width: 440}); flat('rabatt', 0, 96, 74, C.ink); }); buddy(t, pct, {wink: pct + .6, front: () => { mage(.2, t); }}); vignette(.35);
        }],
        [sum, () => { stage(t, 'violet', {floor: 1490}); row(t, sum, 715, 850, 'Helga på hotell', '3 000 kr', {w: 610, size: 126}); row(t, got, 715, 1130, 'Du sparer', '450 kr', {on: true, w: 610, size: 146}); buddy(t, got, {wink: got + .5, front: () => mage(.3, t)}); coins(t - got, 715, 1100, 40); vignette(.35); }],
        [cash, () => {
          const won = t > four, inn = 500 * (1 - rise(t, cash)); stage(t, won ? 'green' : 'sky', {floor: 1490}); layer(735, 1490 + inn, () => { box(-250, -640, 500, 640, 16, '#fff7e5', C.ink, 17); box(-200, -760, 400, 126, 18, '#e5287d', C.ink, 14); flat('HOTELL', 0, -694, 82, '#fff', {width: 350}); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) box(-206 + i * 110, -590 + j * 140, 78, 92, 8, (i + j + Math.floor(t * 3)) % 3 ? '#ffe27a' : '#8fdcff', C.ink, 9); box(-66, -160, 132, 160, 10, '#6d3a1a', C.ink, 12); }); if (won) { badge(735, 1010, 244 * rise(t, four), .05 * sin(t * 4), C.yellow, () => { flat('opptil', 0, -104, 56, C.ink); flat('4 %', 0, 6, 176, C.ink, {width: 380}); flat('tilbake', 0, 116, 62, C.ink); }); coins(t - four, 735, 1200, 40, {up: 1300}); } buddy(t, four, {inn, wink: four + .5, front: () => mage(.4, t)}); vignette(.35);
        }],
        [fin, () => {
          // Checked in as luggage.
          const go = t > rom, x = mix(-350, 560, rise(t, fin, 9, 7)) + (go ? 10 * sin(t * 12) : 0), y = 1190 + 6 * abs(sin(t * 14)); stage(t, 'violet', {floor: 1490}); for (let i = 0; i < 4; i++) { const q = 1300 - ((t * 420 + i * 380) % 1520); box(q - 80, 700, 170, 790, 10, '#5d1fa8', C.ink, 13); flat(String(201 + i), q + 5, 790, 50, C.yellow); oval(q + 60, 1100, 12, 12, C.yellow, C.ink, 5); } layer(x, y, () => { path('M-330 250 V-250 Q-330 -400 -180 -400 H180 Q330 -400 330 -250 V250', null, C.ink, 44); path('M-330 250 V-250 Q-330 -400 -180 -400 H180 Q330 -400 330 -250 V250', null, C.yellow, 22); box(-370, 210, 740, 50, 14, C.red, C.ink, 14); for (const m of [-260, 260]) layer(m, 278, () => { oval(0, 0, 38, 38, C.ink); oval(0, 0, 15, 15, '#c9d2e6'); }); }); const til = .08 * sin(t * 6); hero({t, x, y: y - 20, s: .98, rot: .05 * sin(t * 12), tilt: til, blink: t < rom ? 1 : 0, wink: pulse(t, bio, .2), feet: [[-130, 222, -.5], [130, 222, .5]], left: [-236, 70, -.5], right: [236, 60 - 20 * sin(t * 9), .5], front: () => { mage(1, t); ansikt(); vaffel(120, 214, .3, .2); }}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Strawberry');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HOTELLFROKOST!', 540, 356, 122, {fill: C.yellow, rot: -.02}); slam(t, jeg, 'Jeg spiser for hele uka', 540, 482, 80); }],
        [food, () => { slam(t, food, '12 PANNEKAKER', 540, 370, 128, {fill: C.yellow}); slam(t, vaf, 'og en vaffel i lomma', 540, 496, 82); }],
        [deal, () => { slam(t, deal, 'LO ELLER NAF?', 540, 370, 132, {fill: C.yellow}); slam(t, pct, '15 % på Strawberry', 540, 496, 84); note('Noen priser og hoteller er unntatt. Se vilkårene'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '450 kr spart', 540, 506, 90); note('Regneeksempel med 15 %'); }],
        [cash, () => { slam(t, cash, 'IKKE MEDLEM?', 540, 370, 136, {fill: C.yellow}); slam(t, four, 'opptil 4 % tilbake', 540, 498, 88); note('Via Sparebørsen, når oppholdet er godkjent'); }],
        [fin, () => outro(t, fin, bio, 'RULL MEG', 'til rommet!', {size: 160, small: 96})],
      ]);
    },
  };
}});
