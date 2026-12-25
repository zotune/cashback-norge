// 221 · The most expensive free shipping in Norway. Every price is an example (script.json).
const kano = (x, y, s, rot, t, inni) => layer(x, y, () => { inni?.(); path('M-440 -130 Q-400 60 -250 70 H250 Q400 60 440 -130 Q330 -40 230 -36 H-230 Q-330 -40 -440 -130Z', '#c8323c', C.ink, 17); path('M-396 -50 Q-340 40 -240 40 H240 Q340 40 396 -50', null, '#ff8a7a', 14); path('M-440 -130 Q-330 -40 -230 -36 H230 Q330 -40 440 -130', null, C.ink, 34); path('M-440 -130 Q-330 -40 -230 -36 H230 Q330 -40 440 -130', null, '#e8c86a', 17); }, rot, s);
const aare = (x, y, s, rot) => layer(x, y, () => { line('M0 -250 V250', C.ink, 38); line('M0 -250 V250', '#d59a5b', 20); for (const m of [-1, 1]) path(`M-46 ${m * 220} Q-60 ${m * 390} 0 ${m * 410} Q60 ${m * 390} 46 ${m * 220}Z`, C.yellow, C.ink, 13); }, rot, s);
const hjelm = tilt => onHead(() => { path('M-176 -78 C-190 -290 230 -290 214 -80 Q20 -140 -176 -78Z', C.orange, C.ink, 15); for (const m of [-70, 20, 110]) oval(m, -190 + abs(m - 20) * .2, 22, 14, C.ink); path('M-150 -70 Q-140 80 -20 150 M192 -72 Q196 70 60 150', null, C.ink, 14); }, tilt);
const vest = () => { path('M-140 24 L-44 40 L-30 210 L-160 214 Q-172 110 -140 24Z M140 24 L44 40 L30 210 L160 214 Q172 110 140 24Z', C.orange, C.ink, 12); for (const y of [100, 160]) line(`M-36 ${y} H36`, C.ink, 15); };
const lastebil = (x, y, s, t) => layer(x, y, () => { box(-210, -190, 260, 180, 16, '#fff', C.ink, 14); flat('GRATIS', -80, -98, 60, C.red, {width: 220}); path('M56 -140 H130 L196 -70 V-10 H56Z', C.red, C.ink, 14); path('M84 -116 H122 L166 -68 H84Z', '#d6f1ff', C.ink, 9); for (const m of [-130, 110]) { oval(m, -4, 40, 40, C.ink); oval(m, -4, 17, 17, '#c9d2e6'); } }, 0, s);
const stue = t => { box(90, 600, 300, 260, 12, '#8fdcff', C.ink, 15); line('M240 600 V860 M90 730 H390', C.ink, 11); couch(780, 1490, 1.1, 0, {}); };
turbo({score: 'turbo-1', build({at, duration}) {
  const fifty = at('hook', 2), buy = at('buy'), kan = at('buy', 4), math = at('math'), sytti = at('math', 2), kano2 = at('math', 3), fire = at('math', 5), rule = at('rule'), bet = at('rule', 4), tool = at('tool'), pris = at('tool', 3), fr = at('tool', 5), best = at('tool', 7), fin = at('end'), ro = at('end', 2), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, buy], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: fifty, power: 50, flash: .3}, ...cuts(buy, math, rule, tool), {t: kan - .05, power: 90, flash: .7}, {t: sytti, power: 34}, {t: fire, power: 74, flash: .5}, {t: bet, power: 60, flash: .5}, {t: best, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: ro, power: 40}],
    sfx: [[0, 'horn', .9], [0, 'boing', .9], [fifty, 'buzz', 1], [fifty, 'punch', .9], ...swings(buy, math, rule, tool), [kan - .1, 'boom', 1.3], [kan - .05, 'shatter', .9], [kan + .1, 'splash', .6], [sytti, 'pop', 1], [fire, 'kaching', .9], [fire, 'horn', 1], [rule + .2, 'buzz', .8], [bet, 'press', 1.2], [bet, 'ding', 1], [pris, 'pop', 1], [fr, 'pop', 1.1], [best, 'ding', 1.2], [fin, 'splash', .8], [ro, 'hose', .5], [ro, 'boing', .9], [bio, 'ding', .9]],
    camera: t => t < math ? {zoom: 1.03 + .15 * exp(-6 * t) + .2 * exp(-6 * abs(t - kan)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // So close to the finish line.
          const k = .86 + .015 * sin(t * 22); stage(t, 'red', {floor: 1490}); box(70, 760, 940, 130, 65, '#5d061c', C.ink, 17); box(84, 774, 912 * k, 102, 50, C.mint, C.ink, 9); for (let i = 0; i < 8; i++) line(`M${140 + i * 88} 856 l40 -66`, '#ffffff70', 16); layer(1000, 800, () => { line('M0 60 V-190', C.ink, 22); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) box(-150 + i * 37, -190 + j * 37, 38, 38, 0, (i + j) % 2 ? '#fff' : C.ink); box(-150, -190, 148, 112, 4, null, C.ink, 9); }, .04 * sin(t * 6)); layer(780, 1030, () => { path('M60 -50 L112 -130 L130 -40Z', C.yellow, C.ink, 12); box(-240, -72, 480, 144, 40, C.yellow, C.ink, 14); flat('Mangler 50 kr', 0, 3, 70, C.ink, {width: 440}); }, -.03, 1 + .16 * pulse(t, fifty, .2)); lastebil(820, 1480, 1.02, t); hero({t, x: 330, y: 1190, s: .94, bulge: 1, look: .7, tilt: .05 * sin(t * 30), feet: stand(), left: [-40, 30, .6], right: [70, 30, -.6]}); for (let i = 0; i < 4; i++) { const v = (t * 1.2 + i / 4) % 1; path(`M${170 + (i % 2) * 320} ${980 + 220 * v} q-16 26 0 36 q16 -10 0 -36Z`, '#7fd4ff', C.ink, 6); } vignette(.35);
        }],
        [buy, () => {
          const u = t - kan + .06, go = u > 0, k = clamp(u / .16); stage(t, go ? 'orange' : 'violet', {floor: 1490}); stue(t); if (go) speedLines(t, .5 * exp(-2 * u) + .1, {x: 540, y: 1000, hole: 450}); if (go) { let d = ''; for (let i = 0; i < 16; i++) { const a = i * tau / 16, r = (i % 2 ? 190 : 290) * (1 + .1 * hash(i)); d += (i ? 'L' : 'M') + (90 + r * cos(a)) + ' ' + (1060 + r * sin(a) * 1.1); } path(d + 'Z', '#8fdcff', C.ink, 17); const x = mix(-600, 560, k); kano(x, 1270 + wobble(t, kan + .1, 40), 1.12, -.05 + wobble(t, kan + .1, .12), t, () => hero({t, x: -20, y: -190, s: .92, bulge: u < .8 ? 1 : 0, look: .4, tilt: .08 * sin(t * 12), left: [-200, -140, -.8], right: [206, -100, .5], front: () => { vest(); hjelm(.08 * sin(t * 12)); }})); aare(x + 230, 1000, .82, .5 + .1 * sin(t * 9)); if (u < .9) for (let i = 0; i < 13; i++) { const a = -.9 + i * .15, q = 150 + 1300 * u; layer(90 + q * cos(a), 1040 + q * sin(a) + 1200 * u * u, () => box(-40, -28, 80, 56, 6, '#e8b48a', C.ink, 9), i + t * 9); } } else hero({t, x: 330, y: 1180, s: 1, look: .4, tilt: .08 * sin(t * 9), feet: stand(), left: [-160, 80, -.3], right: [190, -80, .4]}); vignette(.35);
        }],
        [math, () => { const w = t > fire; stage(t, w ? 'red' : 'blue', {floor: 1490}); row(t, sytti - .15, 735, 850, 'Frakten', '79 kr', {on: true, w: 570, size: 138}); row(t, kano2, 735, 1130, 'Kanoen', t > fire ? '4 000 kr' : '…', {w: 570, size: 118}); if (w) kano(740, 1400, .5, .06 * sin(t * 7), t); buddy(t, 1e9, {bulge: w ? 1 : 0, left: w ? [-190, -150, -.7] : [-160, 80, -.2], right: w ? [206, -150, .7] : [210, 10, .4], front: () => hjelm(sway(t))}); vignette(.35); }],
        [rule, () => {
          const won = t > bet; stage(t, won ? 'green' : 'violet', {floor: 1490}); card(735, 960, 600, 560, () => { flat('Trenger du', 0, -200, 76, C.ink); flat('en kano?', 0, -112, 76, C.ink); for (const [i, [w, c]] of [['Ja', '#dfe6f2'], ['Nei', C.red]].entries()) { box(-250 + i * 260, -40, 240, 110, 34, c, C.ink, 12); flat(w, -130 + i * 260, 17, 70, i ? '#fff' : C.ink); } layer(0, 180, () => { box(-250, -66, 500, 132, 40, won ? C.green : '#a3adc2', C.ink, 13); flat('Betal 79 kr', 0, 4, 74, '#fff', {width: 440}); }, 0, 1 + wobble(t, bet, .12)); }, {s: rise(t, rule), rot: .015}); if (won) { layer(890, 1200, () => paw(0, 40, -.5, 1.1), 0, rise(t, bet)); parcel(740, 1480, .34 * rise(t, bet + .1), 0); } buddy(t, bet, {bulge: 0, wink: bet + .3}); vignette(.35);
        }],
        [tool, () => {
          const won = t > best; stage(t, won ? 'green' : 'teal', {floor: 1490}); card(735, 1020, 610, 840, () => { for (const [i, [n, p, f, s]] of [['Butikk A', 499, 'Frakt 79 kr', 578], ['Butikk B', 529, 'Gratis frakt', 529], ['Butikk C', 549, 'Frakt 49 kr', 598]].entries()) { const y = -170 + i * 214, on = won && i === 1; box(-276, y - 94, 552, 192, 26, on ? C.mint : '#fff', C.ink, 11); flat(n, -248, y - 46, 48, '#4b5670', {align: 'left'}); if (t > pris) flat(p + ' kr', -248, y + 34, 78, C.ink, {align: 'left', width: 260}); if (t > fr) { flat(f, 250, y - 46, 42, '#4b5670', {align: 'right', width: 240}); flat('= ' + s, 250, y + 34, 72, on ? C.ink : '#5d6a8c', {align: 'right', width: 240}); } } }, {s: rise(t, tool), head: 'Prismatch'}); buddy(t, best, {wink: best + .3}); vignette(.35);
        }],
        [fin, () => {
          // Well, now it is here.
          const inn = 500 * (1 - rise(t, fin)), p = sin(t * 5), tl = .06 * sin(t * 5); stage(t, 'sky', {floor: 1490}); stue(t); box(-200, 1330, 1480, 800, 0, '#2ba4f5'); for (let j = 0; j < 2; j++) { let d = `M-160 ${1340 + j * 110}`; for (let i = 0; i < 13; i++) d += ` q55 ${-36 + 12 * sin(t * 5 + i)} 110 0`; path(d, null, j ? '#ffffff70' : C.ink, j ? 13 : 15); } kano(540, 1300 + inn + 14 * sin(t * 5), 1.1, .05 * p, t, () => hero({t, x: -30, y: -190, s: .94, look: .3, tilt: tl, wink: pulse(t, bio + .3, .2), left: [-150, -10 + 30 * p, -.3], right: [190, -60 - 30 * p, .3], front: () => { vest(); hjelm(tl); }})); aare(650, 1120 + inn, .86, .5 + .34 * p); layer(170 + 40 * sin(t * 3), 1470, () => { path('M-80 0 Q0 -66 84 0 Q0 66 -80 0Z M-70 0 L-130 -44 V44Z', C.yellow, C.ink, 11); eyes(40, -8, 12, 11); }); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'NESTEN GRATIS', 540, 350, 126, {fill: C.yellow, rot: -.02}); slam(t, -.3, 'frakt!', 540, 480, 110); }],
        [buy, () => slam(t, t < kan - .06 ? buy : kan - .06, t < kan - .06 ? 'SÅ JEG KJØPTE …' : 'EN KANO!', 540, 390, t < kan - .06 ? 118 : 180, {fill: C.yellow})],
        [math, () => { slam(t, math, 'BRA DEAL?', 540, 370, 160, {fill: C.yellow}); slam(t, fire, 'Nei', 540, 506, 110); note('Prisene er eksempler'); }],
        [rule, () => { slam(t, rule, 'TRENGER DU DEN?', 540, 370, 112, {fill: C.yellow}); slam(t, bet, 'Betal frakten!', 540, 490, 92); }],
        [tool, () => { slam(t, tool, 'SE HELE PRISEN', 540, 370, 122, {fill: C.yellow}); slam(t, best, 'med frakt', 540, 496, 92); note('Eksempel. Frakten vises når den er kjent'); }],
        [fin, () => outro(t, fin, bio, 'NOEN SOM VIL RO?', 'Jeg har en kano', {size: 110, small: 84})],
      ]);
    },
  };
}});
