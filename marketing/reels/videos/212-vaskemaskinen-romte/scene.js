// 212 · The washing machine has had enough. The rate is Sparebørsen's ordinary one (script.json).
const sokk = (x, y, s, rot, col = C.red) => layer(x, y, () => { path('M-34 -90 H30 V20 Q36 34 80 44 Q104 80 60 88 H-6 Q-34 84 -34 40Z', col, C.ink, 11); line('M-32 -58 H28 M-32 -30 H28', '#fff', 10); }, rot, s);
// Stands on y. beina: legs that run.
function maskin(x, y, s, rot, t, {mad = 0, spin = 1, beina = 0, glad = 1, shut = 0, brille = 0} = {}) {
  layer(x, y, () => {
    if (beina) for (const o of [0, PI]) { const p = t * 17 + o; line(`M${o ? 90 : -90} -60 L${(o ? 90 : -90) + 70 * cos(p)} ${-10 - 40 * max(0, sin(p))}`, C.ink, 40); path(`M${(o ? 90 : -90) + 70 * cos(p) - 34} ${4 - 40 * max(0, sin(p))} h84 q14 -40 -40 -44 h-44Z`, C.yellow, C.ink, 10); } else for (const m of [-150, 150]) box(m - 26, -30, 52, 34, 8, C.ink);
    layer(0, beina ? -56 : -22, () => { box(-220, -520, 440, 520, 34, '#fff', C.ink, 17); box(-220, -520, 440, 104, [34, 34, 0, 0], '#dfe6f2', C.ink, 13); box(-190, -494, 130, 52, 12, C.blue, C.ink, 8); for (const a of [60, 140]) { oval(a, -468, 27, 27, '#fff', C.ink, 9); line(`M${a} -468 l${17 * cos(t * 3 * spin + a)} ${17 * sin(t * 3 * spin + a)}`, C.ink, 9); }
      eyes(0, -360, 88, 42, .5 * sin(t * 4), {mad, shut}); if (brille) { for (const m of [-1, 1]) path(`M${m * 88 - 66} -394 h132 l-24 78 h-84Z`, '#0b0f20', C.ink, 10); line('M-30 -384 H30', C.ink, 15); }
      oval(0, -156, 134, 134, '#c9d2e6', C.ink, 15); ctx.save(); const p = new Path2D(); p.arc(0, -156, 100, 0, tau); ctx.clip(p); oval(0, -156, 100, 100, '#8fdcff'); for (let i = 0; i < 6; i++) layer(0, -156, () => sokk(52, 0, .5, i, [C.red, C.yellow, C.mint, C.violet, C.orange, C.blue][i]), t * 7 * spin + i * 1.05); for (let i = 0; i < 7; i++) bubble(-70 + 24 * i, -100 - 30 * hash(i) + 8 * sin(t * 8 + i), 17); ctx.restore(); oval(0, -156, 100, 100, null, C.ink, 13); line('M-66 -190 Q-52 -226 -20 -234', '#ffffffd0', 13); if (!glad) path('M-40 -296 Q0 -324 40 -296', null, C.ink, 11); }, 0);
  }, rot, s);
}
const vater = (x, y, s, rot, b) => layer(x, y, () => { box(-260, -56, 520, 112, 20, C.yellow, C.ink, 15); box(-120, -34, 240, 68, 30, '#d8f53a', C.ink, 11); oval(mix(-80, 0, b), 0, 36, 24, '#f7ffd8', '#6d8a10', 7); line('M-46 -34 V34 M46 -34 V34', C.ink, 8); for (const m of [-190, 190]) oval(m, 0, 26, 26, '#fff', C.ink, 9); }, rot, s);
const flis = () => { for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) box(6 + i * 180, 560 + j * 156, 166, 142, 10, '#ffffff24'); };
turbo({score: 'turbo-3', build({at, duration}) {
  const romt = at('hook', 4), why = at('why'), ut = at('why', 3), level = at('level'), vat = at('level', 6), part = at('part'), ny = at('part', 5), cash = at('cash'), pct = at('cash', 7), sum = at('sum'), got = at('sum', 5), fin = at('end'), sokker = at('end', 4), bio = at('end', 9);
  return {
    captionY: 1560, captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 50, flash: .7}, {t: romt, power: 60, flash: .4}, ...cuts(why, level, part, cash, sum), {t: ut, power: 84, flash: .6}, {t: vat, power: 40, flash: .4}, {t: ny, power: 44, flash: .4}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: sokker, power: 40}],
    sfx: [[0, 'whoosh', 1.2], [0, 'horn', .9], [.3, 'boing', .7], [romt, 'boing', 1.1], [romt, 'punch', 1], ...swings(level, part, cash, sum), [why, 'rotor', 1], [why + .3, 'saw', .5], [ut, 'boom', 1.3], [ut, 'shatter', .9], [level + .2, 'slide', .8], [vat, 'ding', 1.2], [part + .2, 'press', .8], [ny, 'press', 1.1], [ny, 'ding', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'splash', .8], [fin + .1, 'bubbles', .7], [sokker, 'boing', 1], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .18 * exp(-6 * t) + .14 * exp(-6 * abs(t - romt)), rot: .014 * sin(t * 12)} : t < level ? {x: 540 + (t < ut ? 8 * sin(t * 80) : 0), zoom: 1.02 + .16 * exp(-6 * abs(t - ut))} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Down the street with the whole family's socks.
          stage(t, 'sky', {floor: 1420}); for (let i = 0; i < 5; i++) { const x = ((i * 330 - t * 900) % 1650 + 1650) % 1650 - 300; box(x, 900, 250, 520, 0, ['#ff8a5c', '#ffd83b', '#ff6fa8', '#8fdcff', '#2ef29b'][i], C.ink, 13); path(`M${x - 24} 906 L${x + 125} 780 L${x + 274} 906Z`, '#a83c20', C.ink, 13); box(x + 40, 980, 66, 80, 8, '#fff8e0', C.ink, 9); box(x + 144, 980, 66, 80, 8, '#fff8e0', C.ink, 9); } for (let i = 0; i < 7; i++) box(((i * 260 - t * 1500) % 1820 + 1820) % 1820 - 300, 1610, 150, 26, 8, '#ffffff90'); speedLines(t, .28, {x: 700, y: 1040, hole: 480});
          for (let i = 0; i < 9; i++) { const v = (t * 1.5 + i / 9) % 1; sokk(600 - 760 * v, 1160 - 420 * sin(v * 2.6) + 120 * hash(i), .7, t * 7 + i, [C.red, C.yellow, C.mint, C.violet, C.orange][i % 5]); } maskin(740, 1490 - 60 * abs(sin(t * 13)), 1.02, .1 + .05 * sin(t * 13), t, {beina: 1, mad: 0}); line(`M560 ${1400 - 30 * abs(sin(t * 13))} Q360 ${1450 + 20 * sin(t * 16)} 330 1330 q-10 -40 -50 -30`, C.ink, 18);
          hero({t, x: 185 + 14 * sin(t * 8), y: 1150 - 26 * abs(sin(t * 15)), s: .98, rot: .12, bulge: 1, look: .8, tilt: .05 * sin(t * 15), feet: run(t, 17), left: [-190, -90 + 30 * sin(t * 15), -.7], right: [236, -60, .2]}); vignette(.3);
        }],
        [why, () => {
          const u = t - ut, go = u > 0; stage(t, 'teal', {floor: 1490}); flis(); if (go) { let d = ''; for (let i = 0; i < 18; i++) { const a = i * tau / 18, r = (i % 2 ? 260 : 380) * (1 + .1 * hash(i)); d += (i ? 'L' : 'M') + (760 + r * cos(a)) + ' ' + (1080 + r * sin(a) * 1.1); } path(d + 'Z', '#8fdcff', C.ink, 18); maskin(780 + 700 * u, 1400 - 200 * u + 900 * u * u, .9, u * 2.4, t, {beina: 1}); for (let i = 0; i < 14; i++) { const a = i * .45, q = 200 + 1300 * u; layer(740 + q * cos(a), 1080 + q * sin(a) + 1500 * u * u, () => box(-38, -30, 76, 60, 6, '#fff', C.ink, 9), i + t * 9); } bang(u, 760, 1080, 420, C.yellow); } else { const j = 16 * sin(t * 70); maskin(740 + j, 1490 - 24 * abs(sin(t * 26)), 1.04, .07 * sin(t * 44), t, {mad: 1, spin: 3}); for (let i = 0; i < 6; i++) line(`M${470 - 20 * (i % 2)} ${960 + i * 90} l-54 ${i % 2 ? 16 : -16} M${1010 + 6 * (i % 2)} ${960 + i * 90} l46 ${i % 2 ? 16 : -16}`, C.yellow, 13); } buddy(t, 1e9, {bulge: 1, left: [-190, -150, -.7], right: [206, -150, .7], tilt: .05 * sin(t * 34)}); vignette(.35);
        }],
        [level, () => {
          const k = ease(t, vat - .5, vat), won = t > vat, r = -.14 * (1 - k); stage(t, won ? 'green' : 'orange', {floor: 1490}); flis(); layer(735, 1490, () => { maskin(0, 0, .98, 0, t, {spin: won ? 1 : 2, mad: won ? 0 : .001, shut: won ? 1 : 0}); vater(0, -590, .78, 0, k); }, r); if (won) for (let i = 0; i < 5; i++) heart(560 + 90 * i, 800 - 160 * ((t - vat + i * .13) % .7), .26); if (!won) path('M520 1490 L600 1450 V1490Z', '#a86b30', C.ink, 10); buddy(t, vat, {wink: vat + .3}); vignette(.35);
        }],
        [part, () => {
          const won = t > ny; stage(t, won ? 'green' : 'violet', {floor: 1490}); flis(); maskin(740, 1490, .98, won ? 0 : .02 * sin(t * 30), t, {spin: won ? 1 : 0, glad: won, mad: 0, shut: won ? 1 : -1}); const k = won ? 1 : rise(t, part + .25); if (!won) { for (const [i, [x, y]] of [[560, 760], [740, 690], [920, 760]].entries()) layer(x, y - 20 * abs(sin(t * 6 + i)), () => { if (i === 1) { path('M0 -90 C60 -90 90 -40 90 0 C90 60 40 90 0 90 C-60 90 -90 50 -90 0 C-90 -50 -50 -90 0 -90Z', '#c9d2e6', C.ink, 13); for (let q = 0; q < 6; q++) layer(0, 0, () => box(-10, -78, 20, 60, 8, C.blue, C.ink, 7), q * tau / 6 + t * 5); oval(0, 0, 22, 22, C.yellow, C.ink, 9); } else if (i) { path('M-70 40 Q-70 -60 0 -40 Q70 -20 70 -80', null, C.ink, 56); path('M-70 40 Q-70 -60 0 -40 Q70 -20 70 -80', null, '#8c9bbd', 34); } else { oval(0, 0, 74, 74, null, C.ink, 46); oval(0, 0, 74, 74, null, C.red, 24); } }, .1 * sin(t * 5 + i), k * .9); } else { bang(t - ny, 740, 1290, 300, C.yellow); badge(930, 780, 118 * rise(t, ny), .1, C.yellow, () => { flat('NY', 0, -26, 62); flat('DEL', 0, 32, 62); }); } buddy(t, ny, {wink: ny + .3, front: () => { if (!won) layer(214, 0, () => { box(-18, -210, 36, 230, 14, '#8c9bbd', C.ink, 12); path('M-58 -290 L-40 -200 H40 L58 -290 L24 -300 L16 -240 H-16 L-24 -300Z', '#c9d2e6', C.ink, 12); }, .3 + .1 * sin(t * 12)); }}); vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '8 %', inn => maskin(735, 1490 + inn, .66, .04 * sin(t * 8), t, {shut: t > pct ? 1 : 0}))],
        [sum, () => sumShot(t, sum, got, 'blue', 'Ny del', '800 kr', '64 kr')],
        [fin, () => {
          // Found, on holiday.
          stage(t, 'sky', {floor: 0}); oval(190, 720, 120, 120, C.yellow, C.ink, 14); box(-200, 1130, 1480, 300, 0, '#12a0ad'); for (let j = 0; j < 3; j++) { let d = `M-100 ${1160 + j * 70}`; for (let i = 0; i < 12; i++) d += ` q55 ${-34 + 8 * sin(t * 4 + i)} 110 0`; path(d, null, '#ffffffb0', 11); } box(-200, 1380, 1480, 800, 0, '#ffd98a'); line('M-200 1380 H1280', C.ink, 13); line('M900 1480 L860 760', C.ink, 30); line('M900 1480 L860 760', '#a86b30', 14); path('M560 860 Q640 620 860 640 Q1090 660 1130 900 Q1060 850 990 890 Q920 830 850 870 Q770 820 700 870 Q630 820 560 860Z', C.red, C.ink, 15); path('M700 870 Q740 690 860 640 Q850 740 850 870 Q770 820 700 870Z', '#fff', C.ink, 10); maskin(770, 1500, .82, -.12 + .03 * sin(t * 4), t, {brille: 1, spin: .4}); layer(1000, 1330, () => { path('M-50 -90 H50 L30 40 H-30Z', '#ff9ccd', C.ink, 11); line('M10 -80 L44 -160', C.yellow, 12); oval(-46, -92, 28, 28, C.orange, C.ink, 9); }, .06 * sin(t * 4)); const s2 = t > sokker; hero({t, x: 230, y: 1180 + 500 * (1 - rise(t, fin)), s: .96, mad: s2 ? 0 : 1, bulge: s2 && t < sokker + .6 ? 1 : 0, look: .8, tilt: .06 * sin(t * 9), wink: pulse(t, bio + .4, .2), feet: stand(), left: [-190, -100 + 20 * sin(t * 12), -.8], right: [226, -60, .3], front: () => s2 && sokk(236, -30, .9 * rise(t, sokker), .3 * sin(t * 9), C.mint)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Electrolux via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'STOPP DEN!', 540, 350, 160, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Vaskemaskinen rømmer', 540, 482, 80); }],
        [why, () => { slam(t, why, 'DEN RISTET', 540, 370, 142, {fill: C.yellow}); slam(t, ut, 'rett ut av badet', 540, 498, 88); }],
        [level, () => { slam(t, level, 'STÅR DEN I VATER?', 540, 370, 108, {fill: C.yellow}); slam(t, vat, 'Se, helt rolig!', 540, 490, 90); note('Følg alltid bruksanvisningen'); }],
        [part, () => { slam(t, part, 'NOE ØDELAGT?', 540, 370, 126, {fill: C.yellow}); slam(t, ny, 'Bytt delen', 540, 496, 92); }],
        [cash, () => { slam(t, cash, 'RESERVEDELER', 540, 370, 122, {fill: C.yellow}); slam(t, pct, '8 % tilbake', 540, 496, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '64 kr til deg', 540, 510, 90); note('Regneeksempel med 8 %'); }],
        [fin, () => outro(t, fin, bio, 'KOM HJEM!', 'Du har sokkene mine', {size: 154, small: 80})],
      ]);
    },
  };
}});
