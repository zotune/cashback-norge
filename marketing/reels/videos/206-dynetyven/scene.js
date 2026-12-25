// 206 · One bed, one duvet, one thief. The rate is Sparebørsen's ordinary one (script.json).
const maske = tilt => onHead(() => { path('M-176 -6 Q20 -58 236 -10 L232 52 Q170 104 98 82 Q40 62 22 42 Q-6 74 -58 88 Q-130 98 -172 58Z', '#ff6fa8', C.ink, 13); for (const x of [-60, 104]) { path(`M${x - 36} 24 Q${x} 54 ${x + 36} 24`, null, C.ink, 10); for (const q of [-24, 0, 24]) line(`M${x + q} ${42 - abs(q) * .2} l${q * .3} 16`, C.ink, 8); } }, tilt);
const istapper = tilt => onHead(() => { for (const [x, h] of [[-146, 60], [-104, 44], [176, 62], [214, 40]]) path(`M${x - 17} 78 H${x + 17} L${x} ${84 + h}Z`, '#c9f0ff', C.ink, 7); }, tilt);
const zzz = (t, x, y) => { for (let i = 0; i < 3; i++) { const v = (t * .6 + i / 3) % 1; shout('Z', x + 70 * v + 14 * sin(t * 4 + i), y - 220 * v, 60 + 60 * v, {alpha: clamp(4 * (1 - v)), rot: .2}); } };
// The whole duvet, with somebody inside.
function rull(x, y, s, rot, t, {col = '#5fb0ff', who = 'mask', smile = 0} = {}) {
  layer(x, y, () => {
    const tl = .05 * sin(t * 3); hero({t, x: 0, y: -40, s: .98, tilt: tl, blink: 1, left: [-50, 150, .3], right: [50, 150, -.3], front: () => who === 'mask' && maske(tl)});
    path('M-196 -4 C-190 -44 -100 30 0 30 C100 30 190 -44 196 -4 C250 150 240 400 176 486 Q0 556 -176 486 C-240 400 -250 150 -196 -4Z', col, C.ink, 16);
    for (let i = 0; i < 4; i++) path(`M${-214 + i * 4} ${70 + i * 112} Q0 ${176 + i * 108} ${214 - i * 6} ${34 + i * 108}`, null, i % 2 ? '#ffffff' : '#ffffffa0', 20); for (let i = 0; i < 9; i++) oval(-140 + (i % 3) * 140, 116 + Math.floor(i / 3) * 128, 13, 13, C.yellow); if (smile) heart(0, 250, .5, 0);
  }, rot, s);
}
const seng = (y = 0) => { box(40, 560 + y, 1000, 190, 40, '#8c5426', C.ink, 17); box(64, 680 + y, 952, 860, 44, '#f2f6ff', C.ink, 16); for (const x of [295, 785]) box(x - 205, 710 + y, 410, 210, 60, '#fff', C.ink, 13); };
const fjaer = (u, x, y, n = 40) => spray(u, x, y, n, {speed: 1100, up: 700, gravity: 500, life: 2.4, seed: 21, draw: (i, q) => layer(0, 0, () => { path('M-26 0 Q0 -20 26 0 Q0 16 -26 0Z', '#fff', C.ink, 5); line('M-20 0 H18', '#c3ccda', 4); }, i + q * 3)});
turbo({score: 'turbo-2', build({at, duration}) {
  const stj = at('hook', 3), who = at('who'), kja = at('who', 2), hver = at('who', 3), fix = at('fix'), to = at('fix', 1), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), stud = at('stud'), off = at('stud', 6), fin = at('end'), rip = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, who], [fin, duration]],
    hits: [{t: .02, power: 40, flash: .7}, {t: stj, power: 60, flash: .4}, ...cuts(who, fix, cash, sum, stud), {t: kja, power: 50, flash: .3}, {t: hver, power: 30}, {t: to, power: 56, flash: .5}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: off, power: 54, flash: .5}, {t: fin, power: 24, flash: .5}, {t: rip, power: 64, flash: .5}],
    sfx: [[0, 'whoosh', 1.1], [.02, 'boing', 1], [stj, 'slide', 1.1], [stj, 'punch', 1.1], [stj + .2, 'chirp', .6], ...swings(who, fix, cash, sum, stud), [kja, 'horn', .9], [hver, 'rotor', .6], [to, 'bell', 1.1], [to, 'boing', .9], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [off, 'ding', 1.1], [off, 'punch', .8], [fin, 'growl', .8], [rip, 'scratch', 1.3], [rip, 'punch', 1], [bio, 'ding', .9]],
    camera: t => t < who ? {zoom: 1.03 + .16 * exp(-6 * t) + .14 * exp(-6 * abs(t - stj)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The last corner slips away.
          const k = ease(t, stj - .04, stj + .14), sh = 5 * sin(t * 70); stage(t, 'night', {floor: 0}); seng();
          hero({t, x: 290 + sh, y: 990, s: .98, bulge: 1, look: .7, tilt: -.05 + .03 * sin(t * 60), feet: stand(), left: [-180, 60 + 10 * sin(t * 40), -.4], right: [mix(230, 190, k), mix(120, -150, k), .3], front: () => istapper(-.05 + .03 * sin(t * 60))});
          if (k < 1) { path(`M${mix(510, 640, k)} 1060 Q600 ${1000 + 20 * sin(t * 30)} 700 960 V1400 Q610 1330 ${mix(500, 640, k)} 1150Z`, '#5fb0ff', C.ink, 14); line(`M${mix(540, 650, k)} 1100 Q620 1090 690 1080`, '#fff', 14); }
          rull(785, 960, 1, -.05 + .06 * sin(t * 9) * (1 - k) + wobble(t, stj, .1), t); zzz(t, 850, 740); for (let i = 0; i < 12; i++) { const v = (t * .5 + hash(i)) % 1; shout('*', 60 + 460 * hash(i + 9), 700 + 800 * v, 70, {w: 10, alpha: .8}); } vignette(.35);
        }],
        [who, () => {
          // Rolls up a little tighter for every night.
          const r = t > hver ? (t - hver) * 9 : 0; stage(t, 'violet', {floor: 0}); seng(); layer(650, 1080, () => rull(0, -230, 1.02, 0, t), r); hero({t, x: 175, y: 1190, s: .84, mad: 1, turn: .3, look: .8, tilt: .05 * sin(t * 18), feet: stand(), left: [-150, 90, -.2], right: [215, -40 + 10 * sin(t * 14), .1]}); if (t > hver) card(845, 660, 350, 170, () => { flat('Natt', 0, -44, 46, '#4b5670'); flat(String(Math.floor(roll(t, hver, fix, 1, 365))), 0, 24, 100, C.ink, {width: 300}); }, {s: rise(t, hver), rot: .05}); vignette(.35);
        }],
        [fix, () => {
          const won = t > to; stage(t, won ? 'pink' : 'teal', {floor: 0}); seng(); if (won) { rull(295, 990 + 30 * thud(t, to), .98 * rise(t, to), .03 * sin(t * 4), t, {col: '#ff5f74', who: '', smile: 1}); rull(785, 990 + 30 * thud(t, to), .98 * rise(t, to), -.03 * sin(t * 4), t, {smile: 1}); for (let i = 0; i < 7; i++) { const v = (t * .7 + i / 7) % 1; heart(300 + 480 * hash(i + 3), 1000 - 420 * v, .34 * clamp(4 * (1 - v)), .3 * sin(t * 4 + i)); } }
          else { rull(785, 960, 1, .02 * sin(t * 6), t); hero({t, x: 290, y: 990, s: .98, look: .6, tilt: .12, feet: stand(), left: [-150, 90, -.2], right: [150, -70, -.6]}); } vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '8 %', inn => { for (const [i, c] of ['#5fb0ff', '#fff', '#ff5f74'].entries()) { const y = 1420 - i * 104 + inn; box(490 + 18 * (i % 2), y - 40, 500, 112, 52, c, C.ink, 14); line(`M${540 + 18 * (i % 2)} ${y + 16} H940`, i === 1 ? '#dfe6f2' : '#ffffff90', 12); } })],
        [sum, () => sumShot(t, sum, got, 'blue', 'Sengetøy', '1 500 kr', '120 kr')],
        [stud, () => rateShot(t, stud, off, 'teal', '20 %', inn => { for (const [i, c] of [C.blue, C.red, C.mint].entries()) box(560 + 16 * (i % 2), 1424 - i * 60 + inn, 400, 60, 10, c, C.ink, 12); if (t < off) shout('?', 750, 1010 + inn, 330, {rot: .08 * sin(t * 6)}); }, {small: 'rabatt', front: () => gradCap(sway(t))})],
        [fin, () => {
          // Tug of war, until there are two duvets after all.
          const u = t - rip, go = u > 0, p = 24 * sin(t * 9) * (go ? 0 : 1), a = go ? -46 * exp(-5 * u) : 0, tl = .05 * sin(t * 3); stage(t, 'orange', {floor: 1490});
          for (const m of [0, 1]) { const f = m ? -1 : 1, x = m ? 1080 : 0; path(`M${x + f * 330} 1090 Q${x + f * 430} ${1040 + 24 * sin(t * 12)} ${go ? x + f * 480 : 546 + p} 1080 ${go ? `l${f * -30} 60 l${f * 40} 60 l${f * -40} 70` : 'V1270'} Q${x + f * 430} ${1310 + 20 * sin(t * 12)} ${x + f * 330} 1230Z`, '#5fb0ff', C.ink, 14); }
          hero({t, x: 225 + p + a, y: 1170, s: .98, rot: -.12, mad: go ? 0 : 1, bulge: go && u < .5 ? 1 : 0, look: .7, tilt: .05 * sin(t * 10), wink: pulse(t, bio + .3, .2), feet: stand(), left: [130, 40, .1], right: [190, 0, .1]}); hero({t, x: 855 + p - a, y: 1170, s: .98, flip: -1, rot: .12, tilt: tl, blink: 1, feet: stand(), left: [130, 40, .1], right: [190, 0, .1], front: () => maske(tl)}); if (go) { bang(u, 540, 1160, 300, C.paper); fjaer(u, 540, 1150); fjaer(u - .5, 540, 1000, 24); } vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Stille via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'DYNETYVEN!', 540, 352, 152, {fill: C.yellow, rot: -.03}); slam(t, stj, 'Den tok ALT', 540, 484, 88); }],
        [who, () => { slam(t, who, 'KJÆRESTEN!', 540, 370, 150, {fill: C.yellow}); slam(t, hver, 'Hver eneste natt', 540, 498, 88); }],
        [fix, () => { slam(t, fix, t < to ? 'LØSNINGEN?' : 'TO DYNER!', 540, 370, t < to ? 146 : 168, {fill: C.yellow}); if (t > to) slam(t, to, 'og fred i huset', 540, 502, 88); }],
        [cash, () => { slam(t, cash, 'SENGETØY', 540, 370, 156, {fill: C.yellow}); slam(t, pct, '8 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '120 kr til deg', 540, 510, 90); note('Regneeksempel med 8 %'); }],
        [stud, () => { slam(t, stud, 'STUDENT?', 540, 380, 156, {fill: C.yellow}); slam(t, off, 'med Studentkortet', 540, 508, 84); note('Velg ett av tilbudene'); }],
        [fin, () => outro(t, fin, bio, 'GI MEG DYNA!', 'Den er MIN', {size: 124, small: 88})],
      ]);
    },
  };
}});
