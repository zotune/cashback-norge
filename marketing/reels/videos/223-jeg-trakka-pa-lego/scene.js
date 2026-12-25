// 223 · The most painful toy in the world. The price is from the Tilbud page on 24.12.2026 (script.json).
const kfarge = [C.red, C.yellow, C.blue, C.mint, C.orange, C.violet];
// A plain toy brick, standing on y.
const kloss = (x, y, s, rot, col, {face = 0, t = 0, n = 2} = {}) => layer(x, y, () => { const w = n * 46; for (let i = 0; i < n; i++) box(-w + i * 92 + 18, -128, 56, 34, 8, col, C.ink, 10); box(-w, -100, w * 2, 102, 10, col, C.ink, 13); line(`M${-w + 16} -80 H${w - 30}`, '#ffffff80', 10); if (face) { eyes(0, -58, 34, 20, 0, {mad: 1}); path('M-30 -26 Q0 -6 34 -30', null, C.ink, 8); } }, rot, s);
const haug = (n, x0, x1, y, h, s = .8) => { for (let i = 0; i < n; i++) kloss(mix(x0, x1, hash(i)), y - h * hash(i + 40) * (1 - abs(hash(i) - .5) * 1.7), s, 1.4 * (hash(i + 9) - .5), kfarge[i % 6], {n: 1 + i % 2}); };
// Flowers with square petals.
const blomst = (x, y, s, col, t) => { path(`M${x} ${y} Q${x + 10} 1150 735 1300`, null, C.ink, 26); path(`M${x} ${y} Q${x + 10} 1150 735 1300`, null, '#1eb868', 12); layer(x, y, () => { for (let i = 0; i < 6; i++) layer(0, 0, () => box(-32, -112, 64, 82, 14, col, C.ink, 11), i * tau / 6); oval(0, 0, 40, 40, C.yellow, C.ink, 11); for (const [a, b] of [[-12, -10], [14, -8], [0, 14]]) oval(a, b, 7, 7, '#d98a00'); }, .1 * sin(t * 4 + x), s); };
const bukett = (t, y = 0) => layer(0, y, () => { for (const [x, h, s, c] of [[560, 880, .86, '#ff6fa8'], [900, 900, .86, C.violet], [640, 760, .92, C.red], [830, 750, .92, '#8fdcff'], [735, 900, 1.02, C.orange]]) blomst(x, h, s, c, t); path('M600 1200 H870 L826 1480 H644Z', '#fff', C.ink, 15); for (let i = 0; i < 3; i++) line(`M${622 + i * 10} ${1270 + i * 70} H${848 - i * 10}`, '#dfe6f2', 11); heart(735, 1350, .44); });
turbo({score: 'turbo-3', build({at, duration}) {
  const jeg = at('hook', 1), kl = at('hook', 5), kid = at('kid'), fler = at('kid', 4), price = at('price'), p1 = at('price', 3), p2 = at('price', 7), low = at('low'), lav = at('low', 3), tool = at('tool'), tab = at('tool', 4), fin = at('end'), skoT = at('end', 4), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, kid], [fin, duration]],
    hits: [{t: .02, power: 90, flash: .9}, {t: jeg, power: 40}, {t: kl, power: 60, flash: .4}, ...cuts(kid, price, low, tool), {t: fler, power: 60, flash: .4}, {t: p1, power: 34}, {t: p2, power: 70, flash: .6}, {t: lav, power: 56, flash: .5}, {t: tab, power: 34, flash: .3}, {t: fin, power: 24, flash: .5}, {t: skoT, power: 50}],
    sfx: [[0, 'punch', 1.4], [0, 'shatter', .7], [.05, 'horn', 1], [.3, 'boing', 1], [kl, 'growl', .9], [kl, 'punch', 1], ...swings(kid, price, low, tool), [kid + .2, 'pop', 1], [fler, 'horn', 1], [fler, 'coins', .7], [p1, 'pop', 1], [p2, 'kaching', 1.3], [p2, 'punch', 1], [low + .1, 'slide', 1], [lav, 'ding', 1.2], [lav, 'bell', .8], [tab, 'click', 1.8], [tab + .1, 'ding', 1], [fin, 'boing', .9], [skoT, 'boom', 1], [skoT + .35, 'boom', .7], [bio, 'ding', .9]],
    camera: t => t < kid ? {zoom: 1.03 + .3 * exp(-5 * t) + .14 * exp(-6 * abs(t - kl)), rot: .015 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Lift-off, and a very satisfied brick.
          const h = 90 * abs(sin(t * 8)); stage(t, 'red', {floor: 1490}); speedLines(t, .7 * exp(-1.5 * t) + .2, {x: 540, y: 1100, hole: 400}); kloss(620, 1490, 2.05 * (1 + wobble(t, kl, .1)), .03 * sin(t * 6), C.yellow, {face: 1}); for (const [x, c, r] of [[120, C.blue, .3], [960, C.mint, -.2], [330, C.orange, -.1]]) kloss(x, 1500, .8, r, c); hero({t, x: 470, y: 970 - h, s: 1.14, bulge: 1, look: .4, rot: -.12, tilt: .12 * sin(t * 26), feet: [[-70, 300, .3], [130, 250, -.7]], left: [-240, -150 + 26 * sin(t * 28), -.9], right: [236, -160 - 26 * sin(t * 28), .9]}); layer(650, 1240 - h, () => { oval(0, 0, 70 + 8 * sin(t * 20), 54, '#ff304888'); for (let i = 0; i < 7; i++) line(`M${96 * cos(i * .9)} ${84 * sin(i * .9)} L${(140 + 20 * sin(t * 30 + i)) * cos(i * .9)} ${(126 + 20 * sin(t * 30 + i)) * sin(i * .9)}`, C.yellow, 15); }); if (t < .4) bang(t + .02, 640, 1260, 420, C.yellow); vignette(.35);
        }],
        [kid, () => { const on = t > fler; stage(t, on ? 'orange' : 'violet', {floor: 1490}); if (on) for (let i = 0; i < 16; i++) { const v = ((t - fler) * .9 + hash(i)) % 1; kloss(1080 * hash(i + 5), 500 + 1000 * v, .62, t * 5 + i, kfarge[i % 6]); } haug(60, 330, 1090, 1500, 330, .84); const tl = .08 * sin(t * 12), j = on ? 40 * abs(sin(t * 10)) : 0; hero({t, x: 720, y: 1050 - j, s: .92, mad: on ? 0 : 1, bulge: 0, tilt: tl, feet: stand(), ...(on ? cheer(t, 210, 210) : {left: [-190, 30, -.8], right: [190, 30, .8]}), front: () => kidCap(t, tl)}); haug(20, 380, 1060, 1530, 90, .84); hero({t, x: 175, y: 1200, s: .84, bulge: on ? 1 : 0, look: .8, tilt: .05 * sin(t * 14), feet: stand(), left: [-160, 80, -.2], right: [150, 40, -.5]}); vignette(.35); }],
        [price, () => { const won = t > p2; stage(t, won ? 'green' : 'teal', {floor: 1490}); bukett(t, 700 * (1 - rise(t, price, 13, 8))); if (t > p1 && !won) card(735, 1110, 480, 190, () => flat('489 kr', 0, 6, 130, C.ink, {width: 420}), {s: rise(t, p1), rot: -.04}); if (won) { card(610, 1052, 340, 130, () => { flat('489 kr', 0, 4, 82, '#5d6a8c'); line('M-140 20 L140 -16', C.ink, 26); line('M-140 20 L140 -16', C.red, 14); }, {rot: -.08}); card(780, 1240, 540, 230, () => flat('379 kr', 0, 6, 164, C.ink, {width: 480}), {s: rise(t, p2), rot: .04, fill: C.yellow}); coins(t - p2, 735, 1200, 30); } buddy(t, p2, {wink: p2 + .5}); vignette(.35); }],
        [low, () => {
          const won = t > lav, k = clamp((t - low - .05) / (lav - low)); stage(t, won ? 'green' : 'blue', {floor: 1490}); card(720, 1020, 640, 760, () => { flat('Pris (illustrasjon)', 0, -310, 54, '#4b5670', {width: 560}); for (const h of [-190, -40, 110, 260]) line(`M-270 ${h} H270`, '#dfe6f2', 8); ctx.save(); const p = new Path2D(); p.rect(-300, -300, 40 + 580 * k, 640); ctx.clip(p); for (const [c, w] of [[C.ink, 30], [C.blue, 15]]) path('M-260 -150 L-180 -120 L-120 -190 L-40 -90 L30 -130 L100 0 L160 -40 L230 220', null, c, w); ctx.restore(); if (won) { oval(230, 220, 28, 28, C.mint, C.ink, 11); pill('379 kr', 50, 292, 88, {bg: C.mint, s: rise(t, lav)}); } }, {s: rise(t, low), rot: .015}); buddy(t, lav, {wink: lav + .4}); vignette(.35);
        }],
        [tool, () => { const on = t > tab; stage(t, on ? 'orange' : 'violet', {floor: 1490}); sitePhone(t, 735, 1040 + 700 * (1 - rise(t, tool, 13, 8)), 1.02, ['Cashback', 'Tilbud'], on ? 1 : 0, () => { if (!on) { for (let i = 0; i < 4; i++) box(-220, -190 + i * 150, 440, 124, 24, '#fff', '#c9d2e6', 8); return; } box(-220, -200, 440, 560, 28, '#fff', C.ink, 10); layer(-250, -420, () => bukett(t), 0, .34); flat('LEGO Botanicals', 0, 136, 48, C.ink, {width: 390}); layer(0, 252, () => { box(-196, -66, 392, 140, 22, C.mint, C.ink, 9); flat('Laveste nå', 0, -26, 42, C.ink); flat('379 kr', 0, 32, 66, C.ink); }, 0, rise(t, tab + .12)); }); buddy(t, tab, {bulge: 0, wink: tab + .5}); vignette(.35); }],
        [fin, () => {
          // Pillows for shoes.
          const inn = 500 * (1 - rise(t, fin)), w = t * 7, tl = .06 * sin(t * 7); stage(t, 'pink', {floor: 1490}); haug(34, -20, 1100, 1560, 90, .78); const f = [0, PI].map((o, i) => [(i ? 90 : -90) + 26 * cos(w + o), 300 - 50 * max(0, sin(w + o)), 0]); hero({t, x: 540, y: 1080 + inn, s: 1.14, bulge: t < skoT ? 1 : 0, tilt: tl, wink: pulse(t, bio + .3, .2), feet: f, left: [-230, -60 + 24 * sin(t * 9), -.9], right: [230, -60 - 24 * sin(t * 9), .9], front: () => { if (t > skoT - .15) for (const [i, [x, y]] of f.entries()) layer(x, y + 10, () => { path('M-120 40 C-150 -40 -110 -70 0 -62 C110 -70 150 -40 120 40 Q0 70 -120 40Z', i ? '#8fdcff' : '#ff9ccd', C.ink, 13); line('M-60 -56 Q0 -20 60 -56', C.ink, 10); path('M0 -44 L-40 -76 V-16Z M0 -44 L40 -76 V-16Z', '#fff', C.ink, 9); }, 0, rise(t, skoT)); onHead(() => { path('M-176 -78 C-190 -290 230 -290 214 -80 Q20 -140 -176 -78Z', C.mint, C.ink, 15); line('M-120 -150 Q20 -220 160 -152', '#ffffff90', 15); }, tl); }}); haug(12, 0, 1080, 1600, 50, .84); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'AAAU!', 540, 356, 220, {fill: C.yellow, rot: -.04}); slam(t, jeg, 'En legokloss!', 540, 504, 92); }],
        [kid, () => { slam(t, kid, 'OG UNGEN', 540, 370, 150, {fill: C.yellow}); slam(t, fler, 'vil ha FLERE!', 540, 500, 96); }],
        [price, () => { slam(t, price, 'BLOMSTER', 540, 370, 160, {fill: C.yellow}); slam(t, p2, '110 kr mindre', 540, 502, 92); note('LEGO Botanicals 10342, Elkjøp 24.12.2026'); }],
        [low, () => { slam(t, low, 'LAVESTE PRIS', 540, 370, 134, {fill: C.yellow}); slam(t, lav, 'på to år', 540, 498, 100); note('Laveste registrerte pris per 24.12.2026'); }],
        [tool, () => { slam(t, tool, 'SE DET HER', 540, 370, 148, {fill: C.yellow}); slam(t, tab, 'Trykk på Tilbud', 540, 500, 88); }],
        [fin, () => outro(t, fin, bio, 'HA PÅ DEG SKO', 'Bare et tips', {size: 126, small: 88})],
      ]);
    },
  };
}});
