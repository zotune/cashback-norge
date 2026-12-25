// 198 · King of the ferry to Denmark. Price and rate are in script.json.
const krone = (tilt, fisk = 0, t = 0) => onHead(() => layer(16, -6, () => { path('M-128 -92 L-150 -236 L-74 -170 L0 -262 L74 -170 L150 -236 L128 -92 Q0 -50 -128 -92Z', C.yellow, C.ink, 14); for (const [x, y] of [[-150, -244], [0, -272], [150, -244]]) oval(x, y, 20, 20, C.red, C.ink, 8); for (const x of [-70, 0, 70]) oval(x, -112, 16, 18, [C.blue, C.mint, C.blue][(x + 70) / 70], C.ink, 7); if (fisk) sild(20, -250, .8, .2 + .16 * sin(t * 14)); }), tilt);
function sild(x, y, s, rot) { layer(x, y, () => { path('M-120 0 Q-40 -70 60 -20 L124 -54 L108 0 L124 54 L60 20 Q-40 70 -120 0Z', '#8fdcff', C.ink, 11); oval(-70, -8, 13, 13, '#fff', C.ink, 6); path('M-20 -30 Q0 0 -20 30 M16 -26 Q34 0 16 26', null, C.ink, 7); }, rot, s); }
const bolge = (t, y, col, amp = 26, seed = 0, edge = C.ink) => { let d = `M-80 ${y}`; for (let i = 0; i < 11; i++) d += ` Q${-30 + i * 120} ${y - amp * 2 - amp * sin(t * 4 + i + seed)} ${40 + i * 120} ${y + amp * .3 * sin(t * 5 + i + seed)}`; path(d + ' V2100 H-80Z', col, edge, 13); };
function baat(x, y, s, rot, t) {
  layer(x, y, () => {
    for (let i = 0; i < 3; i++) { const v = (t * .5 + i / 3) % 1; oval(-150 - 200 * v, -560 - 160 * v, 40 + 60 * v, 34 + 48 * v, `rgba(255,255,255,${.75 * (1 - v)})`); } box(-210, -540, 130, 190, 12, C.red, C.ink, 15); box(-210, -500, 130, 40, 0, '#fff'); box(-430, -260, 700, 130, 16, '#fff', C.ink, 15); box(-350, -380, 520, 130, 16, '#fff', C.ink, 15); for (let j = 0; j < 2; j++) for (let i = 0; i < 8 - j * 2; i++) box(-394 + i * 80 + j * 74, -226 - j * 120, 48, 52, 12, '#8fdcff', C.ink, 8);
    path('M-520 -140 H560 Q500 60 410 170 H-470 Q-510 60 -520 -140Z', '#1b3a8c', C.ink, 18); path('M-512 -40 H524 L510 0 H-506Z', '#fff'); for (let i = 0; i < 9; i++) oval(-430 + i * 96, 60, 20, 20, '#ffe98a', C.ink, 8);
  }, rot, s);
}
const maake = (x, y, s, t) => layer(x, y, () => { for (const m of [-1, 1]) layer(0, 0, () => path('M0 0 Q60 -70 140 -30 Q80 -30 10 26Z', '#fff', C.ink, 9), m * .4 * sin(t * 13), m, 1); oval(0, 6, 34, 24, '#fff', C.ink, 9); path('M28 2 l34 8 l-34 10Z', C.orange, C.ink, 6); oval(12, 0, 5, 5, C.ink); }, .1 * sin(t * 3), s);
const sydvest = tilt => onHead(() => { path('M-240 -70 Q-120 -110 -110 -130 C-110 -270 140 -270 142 -130 Q150 -110 270 -70 Q20 -20 -240 -70Z', C.yellow, C.ink, 15); path('M-112 -140 Q16 -96 142 -140', null, '#e08a00', 15); }, tilt);
const kappe2 = t => { path(`M-130 -10 Q${-300 - 30 * sin(t * 7)} 160 ${-250 - 40 * sin(t * 6)} 330 L${250 + 40 * sin(t * 6.4)} 330 Q${300 + 30 * sin(t * 7.3)} 160 130 -10Z`, C.red, C.ink, 15); for (let i = 0; i < 6; i++) oval(-220 + i * 88, 326, 48, 26, '#fff', C.ink, 9); };
turbo({score: 'turbo-2', build({at, duration}) {
  const king = at('hook', 2), boat = at('hook', 4), wave = at('wave'), smack = at('wave', 2), dry = at('wave', 5), price = at('price'), kbh = at('price', 2), kr249 = at('price', 5), cash = at('cash'), pct = at('cash', 3), naf = at('naf'), off = at('naf', 8), fin = at('end'), rain = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, wave], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: king, power: 40, flash: .3}, {t: boat, power: 24}, {t: wave, power: 30, flash: .4}, {t: smack, power: 90, flash: .8}, {t: dry, power: 24}, ...cuts(price, cash, naf), {t: kbh, power: 24}, {t: kr249, power: 60, flash: .5}, {t: pct, power: 60, flash: .6}, {t: off, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: rain + .25, power: 70, flash: .6}],
    sfx: [[0, 'horn', 1.1], [0, 'whoosh', 1], [king, 'bell', 1.1], [.6, 'chirp', .6], [wave, 'swing', .7], [smack - .2, 'whoosh', 1.2], [smack, 'splash', 1.5], [smack, 'boom', .8], [dry, 'slurp', .7], ...swings(price, cash, naf), [kbh, 'horn', .7], [kr249, 'ding', 1.2], [kr249, 'punch', .8], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [off, 'ding', 1.1], [off, 'punch', .8], [fin, 'boing', .9], [rain + .1, 'whoosh', 1.1], [rain + .25, 'splash', 1.4], [bio, 'ding', .9]],
    camera: t => t < price ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - smack)), rot: .02 * sin(t * 3)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Arms out, crown on.
          const r = .06 * sin(t * 3); rays(t, '#ff8a00', '#ffa21f', {y: 900}); oval(800, 900, 210, 210, '#ffe27a', '#ffb000', 12); maake(850 + 40 * sin(t * 2), 640, .9, t); maake(170 + 30 * sin(t * 2.4), 760, .7, t + 1); bolge(t, 1340, '#1c7fd6', 26, 2); layer(540, 1400, () => { hero({t, x: 170, y: -390, s: 1.02, rot: -r * .6, tilt: .08 * sin(t * 4), blink: t < king ? 0 : 1 - ease(t, boat, boat + .1), feet: stand(), left: [-250, -20 + 10 * sin(t * 6), -1], right: [250, -20 - 10 * sin(t * 6), 1], behind: () => kappe2(t), front: () => krone(.08 * sin(t * 4))}); path('M-760 -90 H470 Q430 80 330 230 H-760Z', '#1b3a8c', C.ink, 19); path('M-760 0 H446 L430 44 H-760Z', '#fff'); for (let i = 0; i < 6; i++) oval(-480 + i * 130, 110, 27, 27, '#ffe98a', C.ink, 9); flat('KONG KVOKKA', -110, -46, 64, '#fff', {width: 560}); line('M-540 -96 V-190 M-400 -96 V-190 M-260 -96 V-190 M-560 -186 H-220', '#fff', 14); }, r); bolge(t, 1610, '#0a5fae', 26); vignette(.3);
        }],
        [wave, () => {
          // The sea bows to no one.
          const u = t - smack, hit = u > 0, h = hit ? 0 : ease(t, wave, smack); stage(t, 'teal', {floor: 1490}); if (!hit) layer(1080 - 420 * h, 1500, () => { path(`M700 80 V-700 Q300 -1000 ${-60 - 160 * h} -760 Q160 -800 150 -560 Q80 -200 -260 80Z`, '#1c7fd6', C.ink, 19); path('M120 -700 Q240 -640 230 -460 M260 -720 Q380 -600 370 -360', null, '#8fdcff', 22); for (let i = 0; i < 6; i++) oval(-60 + i * 60 - 140 * h * (1 - i / 6), -780 - 30 * sin(i * 1.4), 62, 54, '#fff', C.ink, 9); });
          const til = hit ? .05 * sin(t * 40) * exp(-1.5 * u) : -.1; hero({t, x: 400, y: 1160, s: 1.1, bulge: hit && t < dry ? 1 : hit ? 0 : .8, mad: t > dry ? 1 : 0, look: .8, tilt: til, feet: stand(), left: hit ? [-180, 130, -.2] : [-190, -80, -.6], right: hit ? [180, 130, .2] : [210, -120, .5], behind: () => kappe2(t * .3), front: () => { krone(til, hit, t); if (hit) onHead(() => { for (let i = 0; i < 3; i++) path(`M${[-172, 24, 200][i]} ${[-50, -84, -50][i]} q-22 60 4 110 q24 -50 14 -112Z`, i % 2 ? '#0fae6b' : '#7fd4ff', C.ink, 7); }, til); }}); if (hit) { spray(u, 520, 1000, 50, {speed: 1900, up: 700, life: 1.4, draw: i => path('M0 -26 Q22 6 0 20 Q-22 6 0 -26Z', i % 3 ? '#7fd4ff' : '#fff', C.ink, 5)}); if (u < .22) { ctx.globalAlpha = 1 - u / .22; box(-100, -100, 1300, 2200, 0, '#8fdcff'); ctx.globalAlpha = 1; } for (let i = 0; i < 6; i++) { const v = (t * 1.2 + i / 6) % 1; path(`M${220 + i * 74} ${1180 + 280 * v} q-16 26 0 38 q16 -12 0 -38Z`, '#7fd4ff', C.ink, 6); } box(110, 1456, 620, 50, 25, '#7fd4ff', C.ink, 11); } vignette(.35);
        }],
        [price, () => {
          const won = t > kr249; stage(t, won ? 'green' : 'sky', {floor: 0}); for (const [i, c] of ['#e9213f', '#ffd83b', '#2f73ff', '#ff8a00', '#0fae6b', '#ff8fb8'].entries()) { const h = 230 + 70 * hash(i + 2), x = 330 + i * 130; layer(x, 1280, () => { box(0, -h, 124, h, 4, c, C.ink, 12); path(`M-6 ${-h} L62 ${-h - 84} L130 ${-h}Z`, '#6d3a1a', C.ink, 11); for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) box(20 + k * 50, -h + 30 + j * 86, 34, 50, 4, '#fff8d0', C.ink, 7); }, 0, 1, rise(t, price + i * .05)); } bolge(t, 1300, '#1c7fd6', 14, 2); baat(mix(-500, 700, ease(t, price, kbh + .5)), 1370, .52, .02 * sin(t * 4), t); bolge(t, 1450, '#0a5fae', 16);
          if (won) badge(740, 790, 226 * rise(t, kr249), .05 * sin(t * 4), C.yellow, () => { flat('fra', 0, -96, 56, C.ink); flat('249 kr', 0, 6, 132, C.ink, {width: 390}); flat('per person', 0, 104, 48, C.ink); }); hero({t, x: 185, y: 1190, s: .8, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < kr249 + .4 ? 1 : 0, feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]}), front: () => krone(.07 * sin(t * 8))}); vignette(.3);
        }],
        [cash, () => { const won = t > pct, inn = 500 * (1 - rise(t, cash)); stage(t, won ? 'green' : 'violet', {floor: 0}); bolge(t, 1400, '#1c7fd6', 18, 2); baat(735, 1420 + inn, .62, .04 * sin(t * 4), t); bolge(t, 1500, '#0a5fae', 18); if (won) { badge(715, 850, 250 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('4,1 %', 0, -30, 156, C.ink, {width: 410}); flat('tilbake', 0, 88, 72, C.ink); }); coins(t - pct, 715, 1250, 40, {up: 1300}); } const til = .07 * sin(t * 8); buddy(t, pct, {inn, tilt: til, front: () => krone(til)}); vignette(.35); }],
        [naf, () => {
          const won = t > off, inn = 500 * (1 - rise(t, naf)); stage(t, won ? 'orange' : 'teal', {floor: 1490}); card(735, 900 + inn, 560, 330, () => { box(-274, -90, 548, 70, 0, C.ink); flat('MEDLEM', -236, 40, 92, C.ink, {align: 'left', width: 420}); flat('i NAF', -236, 118, 60, '#4b5670', {align: 'left'}); }, {rot: -.05 + .02 * sin(t * 4), fill: C.yellow}); if (won) badge(850, 1210, 208 * rise(t, off), .06 * sin(t * 4), C.mint, () => { flat('10 %', 0, 0, 132, C.ink, {width: 340}); flat('rabatt', 0, 90, 56, C.ink); }); const til = .07 * sin(t * 8); buddy(t, off, {inn, tilt: til, wink: off + .5, front: () => krone(til)}); vignette(.35);
        }],
        [fin, () => {
          // Same wave, better clothes.
          const hit = rain + .25, u = t - hit; rays(t, '#1a4a78', '#24609a', {y: 900}); for (let i = 0; i < 34; i++) { const v = (t * 2 + hash(i)) % 1; line(`M${1100 * hash(i + 5) - 60 * v} ${560 + 1000 * v} l-16 56`, '#bfe6ff90', 9); } bolge(t, 1390, '#1c7fd6', 26, 2); const til = .06 * sin(t * 6); layer(540, 1400, () => { hero({t, x: 0, y: -300, s: 1.04, tilt: til, bulge: u > 0 && u < .5 ? 1 : 0, wink: pulse(t, bio, .2), feet: stand(), left: [-214, -110 + 20 * sin(t * 9), -.7], right: [214, -110 - 20 * sin(t * 9), .7], front: () => { path('M-128 10 Q0 40 128 10 L150 210 Q0 250 -150 210Z', C.yellow, C.ink, 14); line('M0 30 V226', '#e08a00', 12); for (const y of [70, 120, 170]) oval(26, y, 11, 11, '#fff', C.ink, 6); sydvest(til); }}); box(-620, 0, 1240, 260, 10, '#1b3a8c', C.ink, 19); box(-620, 60, 1240, 40, 0, '#fff'); }, .05 * sin(t * 3)); bolge(t, 1610, '#0a5fae', 26); if (u > 0) { spray(u, 540, 1000, 44, {speed: 1900, up: 700, life: 1.4, draw: i => path('M0 -26 Q22 6 0 20 Q-22 6 0 -26Z', i % 3 ? '#7fd4ff' : '#fff', C.ink, 5)}); if (u < .2) { ctx.globalAlpha = .9 * (1 - u / .2); box(-100, -100, 1300, 2200, 0, '#8fdcff'); ctx.globalAlpha = 1; } } vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Go Nordic via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'JEG ER KONGEN', 540, 356, 134, {fill: C.yellow, rot: -.02}); slam(t, boat, 'av danskebåten!', 540, 486, 94); }],
        [wave, () => { slam(t, wave, t < smack ? 'OI …' : 'PLASK!', 540, 370, 190, {fill: C.yellow}); slam(t, dry, 'Den så jeg ikke', 540, 514, 92); }],
        [price, () => { slam(t, price, 'TIL KØBENHAVN', 540, 360, 126, {fill: C.yellow}); slam(t, kr249, 'Minicruise i januar', 540, 484, 84); note('Fra Oslo. Pris hos Go Nordic 25.12.2026'); }],
        [cash, () => { slam(t, cash, 'GO NORDIC', 540, 370, 148, {fill: C.yellow}); slam(t, pct, '4,1 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [naf, () => { slam(t, naf, 'MEDLEM I NAF?', 540, 380, 130, {fill: C.yellow}); slam(t, off, '10 % i stedet', 540, 506, 92); note('På minicruise. Velg én av fordelene'); }],
        [fin, () => outro(t, fin, bio, 'TA MED REGNJAKKE', 'Hilsen kongen', {size: 108, small: 88})],
      ]);
    },
  };
}});
