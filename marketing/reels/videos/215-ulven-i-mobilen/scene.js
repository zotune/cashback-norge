// 215 · The oldest trick in the forest, now by text message. The bank's figures are in script.json.
function ulv(x, y, s, rot, t, {gap = .5, hue = 0, arms, look = 0, redd = 0} = {}) {
  layer(x, y, () => {
    const g = '#6d7894', d = '#4a5370'; if (arms) for (const m of [-1, 1]) { const [ax, ay] = m < 0 ? arms[0] : arms[1]; line(`M${m * 130} 200 Q${m * 230} ${(200 + ay) / 2} ${ax} ${ay}`, C.ink, 86); line(`M${m * 130} 200 Q${m * 230} ${(200 + ay) / 2} ${ax} ${ay}`, g, 62); }
    path('M-190 420 C-220 120 220 120 190 420Z', g, C.ink, 15); path('M-90 420 C-100 230 100 230 90 420Z', '#c9d2e6');
    for (const m of [-1, 1]) { path(`M${m * 60} -170 L${m * (190 + 10 * redd)} ${-330 + 120 * redd} L${m * 214} -70Z`, g, C.ink, 15); path(`M${m * 100} -170 L${m * 172} ${-270 + 110 * redd} L${m * 184} -110Z`, '#ff9aa8'); }
    path('M-220 -60 C-230 -220 230 -220 220 -60 L286 40 L206 40 L240 120 L150 100 Q0 200 -150 100 L-240 120 L-206 40 L-286 40Z', g, C.ink, 16); path('M-150 -40 Q0 -150 150 -40 Q120 60 0 60 Q-120 60 -150 -40Z', '#c9d2e6');
    eyes(0, -74, 76, 44, look, {mad: redd ? 0 : 1}); const o = 34 + 66 * gap; path(`M-130 34 Q0 ${-6} 130 34 Q150 ${70 + o} 0 ${90 + o} Q-150 ${70 + o} -130 34Z`, C.wine, C.ink, 13); path(`M-60 ${66 + o} Q0 ${20 + o} 60 ${66 + o} Q0 ${96 + o} -60 ${66 + o}Z`, '#ff6f80'); for (let i = 0; i < 6; i++) { const q = -98 + i * 39; path(`M${q - 17} ${28 - 8 * (1 - abs(q) / 110)} h34 l-17 38Z`, '#fff', C.ink, 6); } for (let i = 0; i < 4; i++) { const q = -60 + i * 40; path(`M${q - 14} ${80 + o - abs(q) * .16} h28 l-14 -30Z`, '#fff', C.ink, 5); } oval(0, 4, 50, 36, C.ink); oval(-14, -8, 14, 9, '#ffffffa0');
    if (hue) { path('M-250 -20 C-290 -330 290 -330 250 -20 C210 -210 -210 -210 -250 -20Z', '#ff9ccd', C.ink, 15); for (let i = 0; i < 9; i++) { const a = PI + .1 + i * .367; oval(256 * cos(a), -40 + 236 * sin(a), 36, 36, '#fff', C.ink, 9); } layer(0, 200, () => { path('M0 0 L-90 -44 V44Z M0 0 L90 -44 V44Z', '#ff6fa8', C.ink, 10); oval(0, 0, 24, 24, '#ff6fa8', C.ink, 9); }); }
    if (arms) for (const [ax, ay] of arms) { oval(ax, ay, 58, 52, g, C.ink, 13); for (const q of [-30, 0, 30]) path(`M${ax + q - 13} ${ay - 34} L${ax + q} ${ay - 74} L${ax + q + 13} ${ay - 34}Z`, '#fff', C.ink, 6); }
  }, rot, s);
}
// Curlers: this is mum.
const kroller = tilt => onHead(() => { for (const [x, y, c] of [[-92, -168, '#ff6fa8'], [8, -200, '#ffd83b'], [108, -168, '#ff6fa8']]) { box(x - 60, y - 40, 120, 80, 34, c, C.ink, 11); for (const m of [-26, 0, 26]) line(`M${x + m} ${y - 34} V${y + 34}`, '#ffffff90', 8); } }, tilt);
const boble = (y, h, lines, on, {mine = 0} = {}) => layer(mine ? 40 : -20, y, () => { box(-210, -h / 2, 420, h, 38, mine ? '#2f73ff' : '#dfe6f2', C.ink, 10); lines.forEach((w, i) => flat(w, 0, (i - (lines.length - 1) / 2) * 62 + 2, 50, mine ? '#fff' : C.ink, {width: 380})); }, 0, on);
const seddel = (x, y, rot, s = 1) => layer(x, y, () => { box(-90, -48, 180, 96, 12, '#2ef29b', C.ink, 10); oval(0, 0, 30, 30, '#eafff4', C.ink, 7); flat('kr', 0, 2, 34); }, rot, s);
turbo({score: 'turbo-3', build({at, duration}) {
  const ny = at('hook', 5), wolf = at('wolf'), er = at('wolf', 6), ask = at('ask'), pen = at('ask', 3), reg = at('ask', 6), much = at('much'), num = at('much', 4), call = at('call'), ring = at('call', 1), all = at('call', 6), fin = at('end'), fra = at('end', 4);
  return {
    captionY: 1560, captionHide: [[0, wolf], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: ny, power: 24}, {t: wolf, power: 90, flash: .8}, {t: er, power: 50, flash: .3}, ...cuts(ask, much, call), {t: pen, power: 40}, {t: reg, power: 44}, {t: num, power: 64, flash: .5}, {t: ring, power: 40}, {t: all, power: 64, flash: .5}, {t: fin, power: 24, flash: .5}, {t: fra, power: 40}],
    sfx: [[0, 'ding', 1.2], [0, 'boom', .6], [.12, 'pop', 1], [.4, 'click', 1], [.55, 'click', 1], [.7, 'click', 1], [ny, 'ding', 1.1], [ny + .1, 'growl', .5], [wolf, 'shatter', 1.2], [wolf, 'growl', 1.3], [wolf, 'horn', .8], [er, 'punch', 1.1], [er, 'growl', .8], ...swings(ask, much, call), [pen, 'pop', 1], [reg, 'press', 1.1], [num - .4, 'riser', .5], [num, 'punch', 1.1], [num, 'coins', .9], [ring, 'bell', 1.2], [ring + .3, 'bell', 1], [all, 'punch', 1.1], [all, 'boing', 1], [all + .15, 'whoosh', 1], [fin, 'chirp', .8], [fra, 'ding', 1]],
    camera: t => t < ask ? {zoom: 1.03 + .12 * exp(-6 * t) + .26 * exp(-6 * abs(t - wolf)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The ears behind the phone give it away.
          stage(t, 'night', {floor: 1490}); ulv(680, 830 - 24 * rise(t, .1), 1.1, .03 * sin(t * 5), t, {gap: .3, look: -.6}); phone(690, 1130, 1.04, -.02 + .02 * sin(t * 4), () => { box(-254, -340, 508, 110, 0, '#fff'); flat('Ukjent nummer', 0, -286, 54, C.ink, {width: 440}); boble(-130, 110, ['Hei, mamma!'], rise(t, -.1)); if (t > at('hook', 2) - .1) boble(40, 170, ['Jeg har fått', 'ny mobil!'], rise(t, at('hook', 2))); if (t > ny) boble(210, 110, ['Send penger?'], rise(t, ny + .2)); }); for (const m of [0, 1]) for (let i = 0; i < 3; i++) { const x = m ? 990 : 380, y = 1010 + i * 80 + 12 * sin(t * 18 + i); oval(x, y, 48, 36, '#6d7894', C.ink, 12); path(m ? `M${x - 36} ${y - 14} l-50 14 l50 14Z` : `M${x + 36} ${y - 14} l50 14 l-50 14Z`, '#fff', C.ink, 7); }
          const tl = .06 * sin(t * 7); hero({t, x: 190, y: 1200, s: .88, look: .8, turn: .3, tilt: tl, blink: pulse(t, .6, .14), feet: stand(), left: [-150, 60, -.3], right: [150, -30, -.6], front: () => kroller(tl)}); vignette(.45);
        }],
        [wolf, () => {
          const u = t - wolf; stage(t, 'red', {floor: 1490}); speedLines(t, .8 * exp(-1.6 * u) + .15, {x: 610, y: 980, hole: 420}); const k = rise(t, wolf); ulv(650, 1060, mix(.6, 1.32, k), .05 * sin(t * 13), t, {gap: .8 + .3 * sin(t * 16), hue: 1, arms: [[-290, 30 + 24 * sin(t * 12)], [290, 30 - 24 * sin(t * 12)]]}); if (u < .8) for (let i = 0; i < 18; i++) { const a = i * .35, q = 260 + 1900 * u; layer(650 + q * cos(a), 1000 + q * sin(a) + 900 * u * u, () => path('M-34 -26 L38 -6 L-8 38Z', i % 2 ? '#eef2fb' : '#10172e', C.ink, 7), i + t * 9); } const tl = .05 * sin(t * 30); hero({t, x: 175, y: 1240, s: .74, bulge: 1, look: .8, tilt: tl, feet: stand(), left: [-190, -170, -.7], right: [196, -170, .7], front: () => kroller(tl)}); vignette(.4);
        }],
        [ask, () => { stage(t, 'orange', {floor: 1490}); ulv(790, 1080, .98, .04 * sin(t * 9), t, {gap: .4 + .3 * sin(t * 14), hue: 1, look: -.7, arms: [[-250, 170 + 20 * sin(t * 12)], [260, 80]]}); if (t > pen) card(700, 730, 600, 270, () => { flat('Regning', 0, -76, 66, '#4b5670'); flat('18 500 kr', 0, 12, 110, C.ink, {width: 520}); }, {s: rise(t, pen), rot: -.03}); stamp(t, reg, 'HASTER!', 830, 850, 72, {rot: .1, width: 360}); const tl = sway(t); buddy(t, 1e9, {mad: t > reg ? 1 : 0, left: [-160, 80, -.2], right: [150, -30, -.6], front: () => kroller(tl)}); vignette(.35); }],
        [much, () => {
          const v = Math.round(roll(t, much, num, 0, 15000) / 100) * 100; stage(t, 'red', {floor: 1490}); ulv(760, 1120, 1.12, .05 * sin(t * 11), t, {gap: 1 + .4 * sin(t * 20), hue: 1, look: -.4}); for (let i = 0; i < 9; i++) { const q = (t * 1.9 + i / 9) % 1; seddel(mix(200, 760, q), mix(1240, 1230, q) - 330 * sin(q * PI), t * 6 + i, mix(1, .4, q)); } card(720, 720, 600, 200, () => flat(v ? kr(v) : '0 kr', 0, 6, 132, C.red, {width: 530}), {s: rise(t, much) * (1 + wobble(t, num, .08)), rot: -.03}); const tl = sway(t); buddy(t, 1e9, {bulge: 1, left: [-190, -150, -.7], right: [180, 60, .3], front: () => kroller(tl)}); vignette(.4);
        }],
        [call, () => {
          const won = t > all, u = t - all; stage(t, won ? 'green' : 'blue', {floor: 1490}); phone(735, 1040 + 700 * (1 - rise(t, call, 13, 8)), 1.02, t > ring && !won ? .04 * sin(t * 50) : 0, () => { box(-254, -406, 508, 828, 0, won ? '#bff5d8' : '#eef2fb'); flat('Ungen min', 0, -290, 72, C.ink); flat('gammelt nummer', 0, -224, 46, '#4b5670'); const tl = .05 * sin(t * 9); hero({t, x: -6, y: 104, s: .7, tilt: tl, look: won ? 0 : .4, blink: pulse(t, all + .4, .15), left: [-150, 100, -.2], right: [won ? 180 : 150, won ? -120 : 100, .3], front: () => kidCap(t, tl)}); if (won) layer(0, 330, () => { box(-200, -48, 400, 96, 40, '#fff', C.ink, 10); flat('Hæ? Nei!', 0, 3, 62); }, 0, rise(t, all)); else for (const [m, c] of [[-110, C.red], [110, C.green]]) oval(m, 330, 52, 52, c, C.ink, 10); }); if (won) ulv(900 + 900 * u * u, 1340 - 120 * abs(sin(t * 14)), .42, .3, t, {gap: 1, hue: 1, redd: 1, look: -.8}); const tl = sway(t); buddy(t, all, {bulge: 0, front: () => kroller(tl)}); vignette(.35);
        }],
        [fin, () => {
          // Mum keeps the wolf on a lead now.
          const inn = 500 * (1 - rise(t, fin)), tl = .07 * sin(t * 6); stage(t, 'pink', {floor: 1490}); for (let i = 0; i < 7; i++) { const v = (t * .6 + i / 7) % 1; heart(110 + 860 * hash(i + 3), 1400 - 700 * v, .34 * clamp(4 * (1 - v)), .3 * sin(t * 4 + i)); } ulv(790, 1160 + inn, .82, .05 * sin(t * 7), t, {gap: .1, hue: 1, redd: 1, look: -.6}); for (const [c, w] of [[C.ink, 28], [C.yellow, 14]]) path(`M420 ${1150 + inn} Q590 ${1330 + inn} 730 ${1318 + inn}`, null, c, w); hero({t, x: 280, y: 1150 + inn, s: 1.02, tilt: tl, wink: pulse(t, fra + .6, .2), feet: stand(), left: [-196, -120 + 16 * sin(t * 9), -.7], right: [160, 10, .2], front: () => kroller(tl)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'HEI, MAMMA!', 540, 350, 144, {fill: C.yellow, rot: -.02}); slam(t, ny, 'Ny mobil?', 540, 480, 100); }],
        [wolf, () => { slam(t, wolf, 'STOPP!', 540, 370, 220, {fill: C.yellow, rot: -.03}); slam(t, er, 'Det er en ulv!', 540, 518, 96); }],
        [ask, () => { slam(t, ask, 'SEND PENGER!', 540, 370, 128, {fill: C.yellow}); }],
        [much, () => { slam(t, much, 'MANGE BLIR LURT', 540, 370, 114, {fill: C.yellow}); slam(t, num, 'for så mye', 540, 490, 92); note('Kilde: DNB, juli 2026'); }],
        [call, () => { slam(t, call, 'RING FØRST', 540, 370, 144, {fill: C.yellow}); slam(t, ring, 'det gamle nummeret', 540, 500, 84); }],
        [fin, () => outro(t, fin, 1e9, 'SEND TIL MAMMA', 'fra ditt vanlige nummer', {size: 114, small: 78})],
      ]);
    },
  };
}});
