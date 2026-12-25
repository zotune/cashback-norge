// 197 · Bottles in the shed. The rates are Infinitum's (script.json).
const SORT = ['#43b0ff', '#2df29a', '#ff8a00', '#ff5f98', '#ffd83b', '#8a4df0', '#e9213f'];
function flaske(x, y, s, rot, col, {can = 0, squash = 0, big = 0, kode = 0} = {}) {
  layer(x, y, () => {
    if (can) { box(-46, -76, 92, 152, 18, col, C.ink, 11); box(-38, -88, 76, 20, 8, '#dfe6f2', C.ink, 8); line('M-26 -50 V46', '#ffffff90', 9); return; }
    const h = big ? 150 : 100; if (squash) { path(`M-70 60 L-90 20 L-40 -10 L-76 -50 L-20 -80 L20 -66 L60 -90 L40 -30 L92 0 L60 60Z`, col, C.ink, 11); return; }
    path(`M-18 ${-h - 46} H18 V${-h - 10} Q54 ${-h + 14} 54 ${-h + 62} V${h - 24} Q54 ${h} 30 ${h} H-30 Q-54 ${h} -54 ${h - 24} V${-h + 62} Q-54 ${-h + 14} -18 ${-h - 10}Z`, col + 'e0', C.ink, 11); box(-24, -h - 66, 48, 28, 8, '#fff', C.ink, 8); box(-54, -26, 108, 64, 0, '#fff', C.ink, 8); line(`M-34 ${-h + 70} V-40`, '#ffffffb0', 10); if (kode) for (let i = 0; i < 9; i++) box(-42 + i * 9.4, -18, 3 + 4 * hash(i), 48, 0, C.ink);
  }, rot, s, s * (squash ? .8 : 1));
}
// Bottles in rows, thirteen deep, with eyes on top.
function beist(x, y, s, t, {open = .5, happy = 0, wave = 1, rot = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) for (let i = 0; i < 4; i++) { const a = m * (230 + i * 76), b = -330 - i * 54 * wave + 26 * sin(t * 8 + i * .7 + m); flaske(a, b, .74, m * (1.1 - i * .2) + .1 * sin(t * 8 + i), SORT[(i * 3 + (m > 0 ? 2 : 0)) % 7], {can: i % 2}); }
    for (const m of [-1, 1]) for (const k of [0, 1]) flaske(m * (90 + k * 66), -60, .8, m * .08, SORT[(k + 3 + (m > 0 ? 2 : 0)) % 7], {can: k}); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const w = 1 - .09 * abs(j - 1.8); flaske((i - 2.5) * 88 * w + 5 * sin(t * 7 + i + j), -560 + j * 104 + 5 * sin(t * 9 + i * 2), .84, .16 * sin(i * 3 + j * 5) + .04 * sin(t * 9 + i), SORT[(i * 2 + j * 3) % 7], {can: (i + j) % 3 === 0}); }
    eyes(0, -560, 96, 74, .4 * sin(t * 4), {mad: happy ? 0 : 1}); const g = 40 + 90 * open; path(happy ? `M-150 -380 Q0 ${-380 + g * 2.4} 150 -380Z` : `M-170 -400 Q0 -450 170 -400 L150 ${-380 + g} Q0 ${-330 + g} -150 ${-380 + g}Z`, '#5d061c', C.ink, 15); for (let i = 0; i < 4; i++) path(`M${-120 + i * 64} ${happy ? -376 : -424} h52 l-26 48Z`, '#fff', C.ink, 7);
  }, rot, s);
}
turbo({score: 'turbo-3', build({at, duration}) {
  const mon = at('hook', 4), bod = at('hook', 6), what = at('what'), pen = at('what', 5), rates = at('rates'), to = at('rates', 3), tre = at('rates', 6), sum = at('sum'), tot = at('sum', 5), crush = at('crush'), stopp = at('crush', 4), scan = at('crush', 5), kode = at('crush', 8), fin = at('end'), full = at('end', 5);
  return {
    captionY: 1560, captionHide: [[0, what], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .6}, {t: .4, power: 24}, {t: mon, power: 74, flash: .5}, {t: bod, power: 24}, ...cuts(what, rates, sum, crush), {t: pen, power: 60, flash: .5}, {t: to, power: 40}, {t: tre, power: 50}, {t: tot, power: 74, flash: .6}, {t: stopp, power: 60, flash: .5}, {t: scan, power: 20, flash: .3}, {t: kode, power: 30}, {t: fin, power: 24, flash: .5}, {t: full, power: 40}],
    sfx: [[0, 'growl', 1.1], [0, 'whoosh', 1], [.4, 'shatter', .5], [mon, 'growl', 1.4], [mon, 'boom', .9], ...swings(what, rates, sum, crush), [pen, 'coins', 1.2], [pen, 'kaching', 1], [to, 'pop', 1.1], [to + .05, 'ding', .8], [tre, 'pop', 1.2], [tre + .05, 'ding', 1], [tot, 'kaching', 1.3], [tot, 'punch', .9], [crush + .3, 'press', .9], [stopp, 'horn', 1], [stopp, 'punch', .9], [scan, 'swing', .6], [kode, 'ding', 1.2], [kode, 'click', 1.4], [fin, 'boing', .9], [full, 'shatter', .5], [full, 'growl', .8]],
    camera: t => t < what ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-6 * abs(t - mon)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Something moved behind the skis.
          const u = t - mon, out = u > 0, k = out ? rise(t, mon, 13, 7) : .3 + .06 * sin(t * 18); stage(t, out ? 'red' : 'night', {floor: 1490}); box(470, 590, 620, 906, 16, '#120a06', C.ink, 20); box(520, 548, 460, 92, 14, '#e0aa6a', C.ink, 14); flat('BOD', 750, 596, 70, C.ink); if (out) speedLines(t, .6 * exp(-2 * u) + .12, {x: 740, y: 1000, hole: 420});
          ctx.save(); if (!out) { const p = new Path2D(); p.rect(480, 600, 600, 890); ctx.clip(p); } beist(740, 1490, mix(.7, 1.04, k), t, {open: out ? .7 + .3 * sin(t * 18) : .3, wave: out ? 1 : 0}); ctx.restore(); if (!out) layer(470, 590, () => { path('M0 0 L190 60 V880 L0 906Z', '#a86b30', C.ink, 16); oval(150, 480, 18, 18, C.yellow, C.ink, 7); }, 0, 1 + .1 * sin(t * 18)); else for (let i = 0; i < 5; i++) { const v = clamp(u * 1.2 - i * .08); if (v > 0 && v < 1) flaske(560 - 460 * v + 90 * i * v, 900 + 700 * v * v - 260 * v, .6, 7 * v + i, SORT[i], {can: i % 2}); }
          hero({t, x: 210, y: 1170, s: .98, rot: out ? -.12 : 0, bulge: 1, look: .9, tilt: .06 * sin(t * 26), feet: stand(), left: [-190, -150 + 20 * sin(t * 20), -.7], right: [200, -150 - 20 * sin(t * 20), .7]}); vignette(.5);
        }],
        [what, () => { const won = t > pen; stage(t, won ? 'orange' : 'violet', {floor: 1490}); beist(715, 1490, .98 * (1 + wobble(t, pen, .05)), t, {happy: won ? 1 : 0, open: .5}); if (won) { for (let i = 0; i < 16; i++) { const v = ((t - pen) * .9 + hash(i)) % 1; layer(440 + 560 * hash(i + 7), 560 + 940 * v, () => coin(t * 9 + i, 44), 0, 1, 1, min(1, 6 * v)); } } buddy(t, pen, {}); vignette(.35); }],
        [rates, () => {
          stage(t, 'teal', {floor: 1490}); for (const [i, [a, p, b]] of [[to, '2 kr', 0], [tre, '3 kr', 1]].entries()) { const x = 560 + i * 320, on = t > a; card(x, 1080, 290, 700, () => { flaske(0, b ? -90 : -60, b ? 1.24 : 1, .05 * sin(t * 6 + i), SORT[i ? 1 : 0], {big: b}); flat(b ? 'over ½ liter' : 'opptil ½ liter', 0, 160, 38, '#4b5670', {width: 250}); if (on) flat(p, 0, 262, 118, C.green, {width: 250}); }, {s: rise(t, rates + i * .12) * (1 + wobble(t, a, .07)), rot: (i ? 1 : -1) * .015, fill: on ? '#eafff4' : C.paper}); if (on) coins(t - a, x, 1330, 14); } buddy(t, tre, {}); vignette(.35);
        }],
        [sum, () => {
          const won = t > tot; stage(t, won ? 'green' : 'blue', {floor: 1490}); for (let j = 0; j < 4; j++) for (let i = 0; i < 7 - j; i++) { const a = sum + (j * 7 + i) * .035; if (t > a) flaske(440 + i * 90 + j * 45, 1410 - j * 118, .62 * rise(t, a), .04 * sin(t * 6 + i), SORT[(i * 2 + j) % 7], {can: (i + j) % 2}); } if (won) card(715, 790, 620, 290, () => { flat('200 tomflasker', 0, -78, 54, '#4b5670', {width: 540}); flat('500 kr', 0, 42, 180, C.green, {width: 560}); }, {s: rise(t, tot), rot: -.03}); coins(t - tot, 715, 1000, 44); buddy(t, tot, {wink: tot + .5}); vignette(.35);
        }],
        [crush, () => {
          const s = t > scan, no = t > stopp; if (!s) { stage(t, no ? 'red' : 'orange', {floor: 1490}); const p = (t - crush) * 5.4, h = no ? 0 : abs(sin(p)), flatt = !no && t > crush + .3; hero({t, x: 540, y: 1130 - 260 * h, s: .92, mad: no ? 0 : .7, bulge: no ? 1 : 0, tilt: .06 * sin(t * 12), feet: [[-60, 312 - 40 * h, 0], [60, 312 - 40 * h, 0]], ...cheer(t, 160, 210)}); for (let i = 0; i < 3; i++) flaske(330 + i * 210, 1430, .82, i ? .2 : -.2, SORT[i], {squash: flatt || no ? i === 1 : 0, can: 0}); if (no) layer(540, 1090, () => { oval(0, 0, 330, 330, null, C.ink, 92); oval(0, 0, 330, 330, null, C.red, 62); line('M-232 -232 L232 232', C.ink, 92); line('M-232 -232 L232 232', C.red, 62); }, 0, rise(t, stopp)); }
          else { const ok = t > kode; stage(t, ok ? 'green' : 'violet', {floor: 1490}); box(470, 640, 560, 850, 36, '#dfe6f2', C.ink, 18); box(510, 690, 480, 130, 18, '#10172e', C.ink, 11); flat(ok ? 'TAKK!' : 'LESER …', 750, 758, 74, ok ? C.mint : C.yellow, {width: 420}); oval(750, 1090, 210, 210, '#1b2140', C.ink, 18); flaske(mix(420, 750, ease(t, scan, kode - .1)), 1090, .96, PI / 2 + .04 * sin(t * 9), SORT[1], {big: 1, kode: 1}); line(`M${600} ${1090 + 90 * sin(t * 14)} H900`, ok ? C.mint : C.red, 13); if (ok) pill('+ 3 kr', 750, 1390, 74, {bg: C.mint, s: rise(t, kode)}); buddy(t, kode, {right: ok ? undefined : [214, -60, .3], ...(ok ? cheer(t, 200, 206) : {})}); } vignette(.35);
        }],
        [fin, () => {
          // Off to the shop, hand in hand.
          const bob = t * 9; stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)); for (let i = 0; i < 3; i++) layer(1250 - ((t * 200 + i * 460) % 1500), 700 + 60 * i, () => { for (const [a, b] of [[-60, 50], [0, 70], [60, 48]]) oval(a, 0, b, b * .62, '#ffffffc0'); }); beist(710, 1490 + inn - 16 * abs(sin(bob * .5)), .92, t, {happy: 1, open: .4, wave: .3, rot: .03 * sin(bob * .5)}); hero({t, x: 250, y: 1180 + inn - 20 * abs(sin(bob * .5 + 1)), s: .92, turn: .3, look: .6, tilt: .08 * sin(t * 6), wink: pulse(t, full + .3, .2), feet: run(t, 9), left: [-190, -120 + 20 * sin(t * 9), -.6], right: [214, 30, .3]}); if (t > full) spray(t - full, 700, 1000, 12, {speed: 1200, up: 900, draw: i => flaske(0, 0, .4, 0, SORT[i % 7], {can: i % 2})}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'HJELP!', 540, 336, 170, {fill: C.yellow, rot: -.03}); slam(t, mon, 'Monster i boden!', 540, 462, 92); }],
        [what, () => { slam(t, what, 'DET ER LAGET AV', 540, 360, 122, {fill: C.yellow}); slam(t, pen, 'PENGER!', 540, 492, 128); }],
        [rates, () => { slam(t, rates, 'PANTEN I NORGE', 540, 380, 118, {fill: C.yellow}); slam(t, tre, '2 og 3 kroner', 540, 502, 90); note('Kilde: Infinitum, desember 2026'); }],
        [sum, () => { slam(t, sum, 'TELL BODEN', 540, 370, 140, {fill: C.yellow}); slam(t, tot, 'Rett i lomma', 540, 500, 92); note('Eksempel: 100 små og 100 store'); }],
        [crush, () => { slam(t, t < scan ? crush : scan, t < scan ? 'IKKE TRAMP!' : 'STREKKODEN', 540, 370, 138, {fill: C.yellow}); slam(t, scan, 'må kunne leses', 540, 500, 88); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en med full bod', {size: 136, small: 84})],
      ]);
    },
  };
}});
