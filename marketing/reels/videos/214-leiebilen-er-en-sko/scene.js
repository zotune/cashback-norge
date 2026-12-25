// 214 · Not quite the car in the picture. The member discounts are in script.json.
function skobil(x, y, s, rot, t, {roll = 0, driver, col = C.red, topp} = {}) {
  layer(x, y, () => {
    driver?.(); path('M-330 -70 V-330 Q-330 -372 -290 -372 Q-250 -372 -230 -340 Q-170 -300 -90 -330 Q-50 -346 -30 -300 Q30 -200 180 -186 Q340 -170 346 -70Z', col, C.ink, 17); path('M-320 -140 Q-120 -40 80 -90 Q200 -120 338 -110', null, '#fff', 20); for (let i = 0; i < 4; i++) { line(`M${-34 + i * 46} ${-276 + i * 30} l-64 40`, C.ink, 22); line(`M${-34 + i * 46} ${-276 + i * 30} l-64 40`, '#fff', 11); } path('M190 -182 Q340 -168 346 -76 H240 Q250 -140 190 -182Z', '#fff', C.ink, 12); box(-350, -92, 712, 56, 24, '#fff', C.ink, 14);
    oval(338, -128, 24, 28, C.yellow, C.ink, 9); box(-352, -160, 26, 44, 8, C.orange, C.ink, 8); for (const m of [-200, 210]) layer(m, -40, () => { oval(0, 0, 66, 66, '#1b2140', C.ink, 12); oval(0, 0, 34, 34, '#c9d2e6', C.ink, 8); line('M-28 0 H28 M0 -28 V28', C.ink, 8); }, roll); topp?.();
  }, rot, s);
}
const koffert = (x, y, s, rot = 0, col = C.blue) => layer(x, y, () => { path('M-60 -250 v-46 h120 v46', null, C.ink, 26); box(-210, -260, 420, 262, 34, col, C.ink, 16); for (const m of [-120, 120]) box(m - 18, -260, 36, 262, 0, '#0a2a86', C.ink, 8); layer(-20, -170, () => { box(-60, -34, 120, 68, 8, C.yellow, C.ink, 8); flat('SOL', 0, 2, 50); }, -.1); heart(60, -80, .26); }, rot, s);
const medlemskort = (t, y, navn, fill) => card(735, y, 520, 270, () => { box(-254, -82, 508, 60, 0, C.ink); flat('MEDLEM', -214, 32, 80, C.ink, {align: 'left', width: 400}); flat('i ' + navn, -214, 98, 56, '#4b5670', {align: 'left'}); }, {rot: -.04 + .02 * sin(t * 4), fill});
turbo({score: 'turbo-0', build({at, duration}) {
  const fikk = at('hook', 4), skoen = at('hook', 7), small = at('small'), tak = at('small', 4), naf = at('naf'), p1 = at('naf', 8), ob = at('obos'), p2 = at('obos', 6), pic = at('pic'), rip = at('pic', 4), fin = at('end'), horn = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, small], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: skoen, power: 70, flash: .5}, ...cuts(small, naf, ob, pic), {t: tak, power: 60, flash: .4}, {t: p1, power: 60, flash: .6}, {t: p2, power: 60, flash: .6}, {t: rip, power: 44, flash: .8}, {t: fin, power: 24, flash: .5}, {t: horn, power: 40}],
    sfx: [[0, 'horn', 1], [.02, 'pop', 1], [.3, 'bell', .6], [skoen, 'boing', 1.3], [skoen, 'punch', 1.1], [skoen + .12, 'horn', 1], ...swings(small, naf, ob, pic), [tak, 'press', 1.2], [tak, 'boom', .9], [tak + .1, 'boing', .8], [p1, 'ding', 1.1], [p1, 'punch', .9], [p2, 'kaching', 1.1], [p2, 'punch', .9], [pic + .2, 'click', 1.8], [rip, 'click', 1.8], [rip + .35, 'click', 1.6], [fin, 'boing', .9], [horn, 'slide', 1.1], [horn, 'boing', 1], [bio, 'ding', .9]],
    camera: t => t < small ? {zoom: 1.03 + .16 * exp(-6 * t) + .2 * exp(-6 * abs(t - skoen)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      const sjofor = (o = {}) => () => hero({t, x: -150, y: -440, s: .9, look: .6, turn: .3, tilt: .06 * sin(t * 13), left: [-150, 90, -.2], right: [170, 60, .2], ...o});
      cut(t, [
        [-1, () => {
          // The brochure, and the thing outside.
          const k = rise(t, 0, 14, 7), won = t > skoen, b = 14 * abs(sin(t * 16)); stage(t, won ? 'orange' : 'sky', {floor: 1430}); for (let i = 0; i < 6; i++) box(((i * 280 - t * 700) % 1680 + 1680) % 1680 - 300, 1600, 160, 26, 8, '#ffffff80'); card(815, 730, 420, 300, () => { flat('Du bestilte', 0, -108, 50, '#4b5670'); car(0, 122, .42, 0, t, {col: '#2f73ff'}); }, {rot: .05, s: k}); skobil(500, 1450 - b, 1.26 * (1 + wobble(t, skoen, .08)), .02 * sin(t * 16), t, {roll: t * 14, driver: sjofor({bulge: 1, left: [-210, -140 + 20 * sin(t * 18), -.8], right: [216, -140 - 20 * sin(t * 18), .8]})}); for (let i = 0; i < 5; i++) { const v = (t * 1.6 + i / 5) % 1; oval(60 - 120 * v, 1390 - 70 * v, 20 + 44 * v, 18 + 40 * v, `rgba(255,255,255,${.7 * (1 - v)})`, `rgba(5,8,26,${.7 * (1 - v)})`, 7); } vignette(.3);
        }],
        [small, () => { const u = t - tak, sq = u > 0 ? .16 * exp(-5 * u) * cos(u * 26) + .1 : 0, y = u > 0 ? 0 : mix(-900, 0, clamp((t - tak + .18) / .18)); stage(t, 'violet', {floor: 1430}); layer(540, 1456, () => { skobil(0, 0, .98, 0, t, {driver: sjofor({squash: sq, y: -400 + 120 * sq, bulge: u > 0 ? 1 : 0, look: -.2, left: [-210, -170, -.8], right: [216, -170, .8]})}); }, 0, 1, 1 - sq * .8); if (t > tak - .18) { koffert(398, 806 + y + 90 * sq, .92, .04 * sin(t * 6)); koffert(424, 572 + y * 1.3 + 90 * sq, .5, -.05 * sin(t * 6), C.mint); } if (u > 0) bang(u, 398, 820, 260, C.yellow); vignette(.35); }],
        [naf, () => rateShot(t, naf, p1, 'teal', '20 %', inn => { medlemskort(t, (t > p1 ? 1290 : 1000) + inn, 'NAF', C.yellow); }, {top: 'opptil', small: 'rabatt', bulge: 0})],
        [ob, () => rateShot(t, ob, p2, 'violet', '30 %', inn => { medlemskort(t, (t > p2 ? 1290 : 1000) + inn, 'OBOS', '#ffd98a'); }, {top: 'opptil', small: 'rabatt', bulge: 0})],
        [pic, () => {
          // Click, before anybody can blame the quokka.
          const f = [pic + .25, rip, rip + .35].some(a => t > a && t < a + .07); stage(t, 'blue', {floor: 1430}); skobil(650, 1450, 1.12, 0, t, {topp: () => { for (const [x, y] of [[-240, -220], [90, -130], [230, -110]]) { path(`M${x} ${y} l62 -34 M${x + 4} ${y + 18} l74 -40 M${x + 18} ${y + 30} l58 -30`, null, C.ink, 9); } }}); if (t > rip) for (const [i, [x, y]] of [[380, 1190], [752, 1300], [908, 1322]].entries()) if (t > rip + i * .16) { ctx.save(); ctx.setLineDash([900 * ease(t, rip + i * .16, rip + i * .16 + .16), 2000]); oval(x + 24, y, 90, 74, null, C.yellow, 16); ctx.restore(); } const n = [pic + .25, rip, rip + .35].filter(a => t > a).length; for (let i = 0; i < n; i++) layer(430 + 230 * i, 760, () => { box(-104, -110, 208, 240, 10, '#fff', C.ink, 11); box(-86, -92, 172, 158, 4, '#ff8a9a', C.ink, 7); path('M-46 6 l80 -44 M-44 28 l94 -52 M-26 42 l70 -38', null, C.ink, 9); }, .06 * (i - 1), rise(t, [pic + .25, rip, rip + .35][i])); hero({t, x: 180, y: 1160, s: .86, look: .8, turn: .4, tilt: .05 * sin(t * 6), wink: 1, feet: stand(), left: [-20, -40, .3], right: [210, -60, 0], front: () => layer(120, -90, () => { box(-96, -64, 192, 128, 20, '#1b2140', C.ink, 12); box(-40, -88, 80, 34, 8, '#1b2140', C.ink, 10); oval(10, 2, 48, 48, '#8fdcff', C.ink, 13); oval(10, 2, 20, 20, C.ink); })}); if (f) box(-200, -200, 1480, 2320, 0, '#ffffffb0'); vignette(.3);
        }],
        [fin, () => {
          const inn = 500 * (1 - rise(t, fin)), on = t > horn, pull = on ? 16 * sin(t * 24) : 0; stage(t, 'pink', {floor: 1430}); skobil(540 + pull, 1450 + inn, 1.24, .03 * sin(t * 18) * on, t, {driver: sjofor({y: -400, bulge: on && t < horn + .7 ? 1 : 0, wink: pulse(t, bio + .4, .2), look: .2, left: [-214, -150 + 24 * sin(t * 12), -.8], right: [214, -150 - 24 * sin(t * 12), .8]})}); if (on) layer(170 + pull, 1010, () => { path('M-46 -260 C-70 -100 -60 160 0 240 C60 160 70 -100 46 -260 Q0 -290 -46 -260Z', '#e8c86a', C.ink, 14); path('M-18 -220 Q-30 -40 -10 140', null, '#fff6cf', 13); oval(0, -230, 14, 14, C.ink); }, -.18 + .06 * sin(t * 24), rise(t, horn)); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'LEIEBILEN MIN', 540, 350, 126, {fill: C.yellow, rot: -.02}); slam(t, skoen, 'er en SKO!', 540, 476, 104); }],
        [small, () => slam(t, small, 'IKKE PLASS', 540, 350, 134, {fill: C.yellow})],
        [naf, () => { slam(t, naf, 'MEDLEM I NAF?', 540, 370, 126, {fill: C.yellow}); slam(t, p1, 'Avis i Norge', 540, 496, 92); note('Personbiler i Norge. Les vilkårene'); }],
        [ob, () => { slam(t, ob, 'MEDLEM I OBOS?', 540, 370, 114, {fill: C.yellow}); slam(t, p2, 'Avis i Norge', 540, 492, 92); note('Ikke helgepriser, forsikring og månedsleie'); }],
        [pic, () => { slam(t, pic, 'TA BILDER!', 540, 370, 146, {fill: C.yellow}); slam(t, rip, 'av alle ripene', 540, 500, 88); }],
        [fin, () => outro(t, fin, bio, 'TRENGER SKOHORN', 'Det haster', {size: 104, small: 92})],
      ]);
    },
  };
}});
