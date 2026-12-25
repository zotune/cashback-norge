// 232 · A small dog with a large lunch. The rate is Sparebørsen's ordinary one (script.json).
const flekk = '#e0914a';
// The head, facing us. gap opens the mouth.
const valphode = (t, {gap = 0, look = 0, shut = 0, mad = 0} = {}) => { if (gap) path(`M-104 20 Q0 ${60 + 190 * gap} 104 20Z`, '#5d061c', C.ink, 13); path('M-150 -30 C-156 -160 -80 -196 0 -196 C80 -196 156 -160 150 -30 C146 40 90 60 64 60 Q0 30 -64 60 C-90 60 -146 40 -150 -30Z', '#fff', C.ink, 16); path('M14 -192 C100 -194 152 -150 146 -30 C130 26 70 20 42 -30 Q20 -100 14 -192Z', flekk); for (const m of [-1, 1]) layer(m * 130, -124, () => path(`M0 -30 C${m * 100} -30 ${m * 110} 120 ${m * 40} 160 C${m * -14} 140 ${m * -14} 30 0 -30Z`, '#a85a20', C.ink, 13), m * .12 * sin(t * 13)); eyes(0, -50, 64, 44, look, {shut, mad}); path('M-38 10 H38 Q34 46 0 50 Q-34 46 -38 10Z', C.ink); line('M-16 18 H4', '#ffffff90', 8); if (!gap) { path('M0 50 V66 M-40 66 Q-20 88 0 66 Q20 88 40 66', null, C.ink, 9); path(`M-16 78 V${112 + 8 * sin(t * 12)} Q0 ${132 + 8 * sin(t * 12)} 16 ${112 + 8 * sin(t * 12)} V78Z`, '#ff6f80', C.ink, 8); } for (const m of [-64, 0, 64]) if (gap) path(`M${m - 15} 28 h30 l-15 32Z`, '#fff', C.ink, 6); };
const hale = (t, x, y, m = 1) => { const a = 26 * sin(t * 20); path(`M${x} ${y} q${m * 90} -20 ${m * (100 + a)} -120`, null, C.ink, 50); path(`M${x} ${y} q${m * 90} -20 ${m * (100 + a)} -120`, null, '#fff', 27); };
// Sitting, on y.
function valp(x, y, s, rot, t, {front, ...o} = {}) { layer(x, y, () => { hale(t, 120, -50); path('M-130 0 Q-150 -200 0 -220 Q150 -200 130 0Z', '#fff', C.ink, 16); path('M20 -214 Q140 -190 128 -40 Q60 -60 20 -214Z', flekk); for (const m of [-66, 66]) oval(m, -10, 58, 34, '#fff', C.ink, 14); box(-84, -230, 168, 36, 16, C.red, C.ink, 11); layer(0, -300, () => valphode(t, o), .05 * sin(t * 6)); front?.(); }, rot, s); }
// The same dog after lunch: every bit a two-seater.
function sofavalp(x, y, s, t, o = {}) { layer(x, y - 14 * abs(sin(t * 5)) * s, () => { hale(t, 250, -260); couch(0, 0, 1.14, 0, {col: '#fff', hi: '#fff'}); path('M60 -426 H200 Q246 -420 246 -370 V-250 Q150 -230 100 -300 Q70 -350 60 -426Z', flekk); oval(-120, -60, 70, 34, flekk); for (const m of [-190, 190]) oval(m, 0, 54, 30, '#fff', C.ink, 13); layer(0, -430, () => valphode(t, o), .05 * sin(t * 6), .94); }, 0, s); }
const fyll = (u, x, y, n = 20) => spray(u, x, y, n, {speed: 900, up: 700, gravity: 700, life: 2.4, seed: 51, draw: i => { for (const [a, b] of [[-16, 0], [14, -6], [0, 12]]) oval(a, b, 20, 17, i % 3 ? '#fff' : '#c9a2ff', C.ink, 6); }});
const beinleke = (x, y, s, rot, col = C.mint) => layer(x, y, () => { for (const m of [-1, 1]) for (const q of [-1, 1]) oval(m * 96, q * 30, 44, 40, col, C.ink, 13); box(-96, -28, 192, 56, 20, col, C.ink, 12); box(-92, -20, 184, 40, 14, col); line('M-50 -8 H40', '#ffffffb0', 10); }, rot, s);
turbo({score: 'turbo-0', build({at, duration}) {
  const sp = at('hook', 2), so = at('hook', 3), look = at('look'), mage = at('look', 2), to = at('look', 6), tip = at('tip'), noe = at('tip', 2), tygg = at('tip', 8), cash = at('cash'), pct = at('cash', 7), sum = at('sum'), got = at('sum', 6), fin = at('end'), tv = at('end', 2), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, look], [fin, duration]],
    hits: [{t: .02, power: 54, flash: .8}, {t: sp, power: 46}, {t: so, power: 80, flash: .5}, ...cuts(look, tip, cash, sum), {t: mage, power: 44, flash: .3}, {t: to, power: 60, flash: .4}, {t: noe, power: 40}, {t: tygg, power: 44, flash: .4}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 30, flash: .5}, {t: tv, power: 56, flash: .3}],
    sfx: [[0, 'press', 1.2], [0, 'horn', .8], [.25, 'saw', .7], [.6, 'press', 1], [sp, 'slurp', 1.1], [so, 'boom', 1], [so, 'boing', 1], ...swings(look, tip, cash, sum), [mage, 'boing', 1.1], [to, 'press', 1.1], [to, 'punch', .9], [noe, 'pop', 1.1], [tygg, 'chirp', 1], [tygg + .15, 'chirp', .9], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'horn', .9], [tv, 'press', 1.2], [tv, 'shatter', .8], [bio, 'ding', .9]],
    camera: t => t < look ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-6 * abs(t - so)), rot: .014 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Half a sofa left, and the mouth is not full.
          const inn = clamp(t / max(.4, so)), b = abs(sin(t * 11)); stage(t, 'orange', {floor: 1490}); layer(775, 1490, () => { hale(t, 170, -90); path('M-170 0 Q-200 -260 0 -290 Q200 -260 170 0Z', '#fff', C.ink, 17); path('M40 -280 Q180 -250 166 -50 Q90 -80 40 -280Z', flekk); for (const m of [-90, 90]) oval(m, -10, 70, 40, '#fff', C.ink, 15); layer(0, -400, () => valphode(t, {gap: 1.15 + .3 * b, look: -.7}), -.05 + .05 * sin(t * 11), 1.5); }); layer(mix(560, 700, inn), 1240 - 20 * b, () => { ctx.save(); ctx.beginPath(); ctx.rect(-420, -420, mix(470, 300, inn), 760); ctx.clip(); couch(0, 160, .92, 0); ctx.restore(); const kx = mix(50, -120, inn); path(`M${kx} -210 l26 40 l-30 34 l30 40 l-30 40 l30 40 l-28 40 l24 50`, null, C.ink, 18); }, -.1 + .04 * sin(t * 22)); fyll(t + .25, 640, 1080, 26); fyll(max(-1, t - so), 700, 1060, 24);
          hero({t, x: 185, y: 1180, s: .98, bulge: 1, look: .8, tilt: .08 * sin(t * 18), feet: stand(), left: [-190, -170 + 20 * sin(t * 18), -.8], right: [196, -160 - 20 * sin(t * 18), .7]}); vignette(.35);
        }],
        [look, () => { const on = t > to; stage(t, 'violet', {floor: 1490}); sofavalp(738, 1480, .94, t, {look: -.5, shut: on ? 1 : 0}); if (t > mage) { line('M470 1400 H1030', C.ink, 20); for (const x of [470, 1030]) line(`M${x} 1350 V1450`, C.ink, 20); line('M480 1400 H1020', C.yellow, 9); } if (on) badge(940, 800, 128 * rise(t, to), .1, C.yellow, () => { flat('2', 0, -24, 120); flat('seter', 0, 54, 50); }); buddy(t, 1e9, {bulge: t > mage && t < to + .3 ? 1 : 0, left: [-160, 60, -.2], right: [206, -40, .4]}); vignette(.35); }],
        [tip, () => { const on = t > noe, bra = t > tygg - .4; stage(t, bra ? 'green' : 'sky', {floor: 1490}); valp(745, 1490, 1.18, .02 * sin(t * 8), t, {shut: bra ? 1 : 0, look: on ? -.3 : -.7, front: () => on && beinleke(0, -210 + 6 * sin(t * 22), 1.1 * rise(t, noe), .06 * sin(t * 22))}); if (!on) couch(960, 900, .42, .1 * sin(t * 6), {}); else for (const [x, y, c, i] of [[540, 720, C.yellow, 0], [930, 720, '#ff9ccd', 1]]) layer(x, y - 24 * abs(sin(t * 5 + i)), () => { if (i) { oval(0, 0, 66, 66, c, C.ink, 13); path('M-60 -20 Q0 20 60 -20', null, '#fff', 10); } else beinleke(0, 0, .74, t * 1.2, c); }, 0, rise(t, noe + .1 + i * .1)); buddy(t, tygg - .3, {bulge: 0, wink: tygg + .3}); vignette(.35); }],
        [cash, () => rateShot(t, cash, pct, 'violet', '5,6 %', (inn, on) => valp(735, 1490 + inn, .94, .03 * sin(t * 9), t, {shut: on ? 1 : 0, look: -.6, front: () => beinleke(0, -210, 1, .05 * sin(t * 20))}), {y: 800, r: 230})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Tyggeleker', '500 kr', '28 kr')],
        [fin, () => {
          // Dessert.
          const inn = 500 * (1 - rise(t, fin)), on = t > tv, b = abs(sin(t * 12)); stage(t, 'red', {floor: 1490}); speedLines(t, .3, {x: 700, y: 1080, hole: 420}); layer(712 + 14 * sin(t * 12), 1490 + inn - 30 * b, () => { hale(t, 170, -90); path('M-170 -30 Q-200 -250 0 -280 Q200 -250 170 -30Z', '#fff', C.ink, 17); path('M40 -270 Q180 -240 166 -70 Q90 -100 40 -270Z', flekk); for (const o2 of [0, PI]) { const p = t * 18 + o2; oval((o2 ? 90 : -90) + 60 * cos(p), -8 - 40 * max(0, sin(p)), 66, 38, '#fff', C.ink, 14); } layer(0, -390, () => { valphode(t, {gap: .9, look: -.6}); layer(0, 116, () => { box(-250, -100, 500, 290, 22, '#0b0f20', C.ink, 16); box(-226, -78, 452, 246, 10, '#2f73ff'); if (on) { for (let i = 0; i < 14; i++) box(-226 + 452 * hash(i + ((t * 20) | 0)), -78 + 246 * hash(i + 40 + ((t * 20) | 0)) * .94, 70, 13, 0, '#ffffffb0'); line('M-100 -78 L-40 0 L-90 60 L20 168', '#fff', 10); } }, .06 * sin(t * 20)); }, .06 * sin(t * 12), 1.24); }, .03 * sin(t * 12)); hero({t, x: 185, y: 1190 + inn, s: .96, rot: .1, bulge: 1, look: .8, tilt: .08 * sin(t * 18), feet: run(t, 17), left: [-190, -140 + 20 * sin(t * 18), -.8], right: [220, -60, .3]}); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Hund i Norge via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'SLIPP SOFAEN!', 540, 350, 132, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Valpen er sulten', 540, 478, 88); }],
        [look, () => { slam(t, look, 'SE PÅ MAGEN!', 540, 370, 134, {fill: C.yellow}); slam(t, to, 'Den er en toseter', 540, 494, 86); }],
        [tip, () => { slam(t, tip, 'TYGG PÅ DETTE', 540, 370, 126, {fill: C.yellow}); slam(t, tygg, 'ikke på møblene', 540, 494, 86); }],
        [cash, () => { slam(t, cash, 'NOE Å TYGGE PÅ', 540, 370, 120, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 494, 92); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '28 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [fin, () => outro(t, fin, bio, 'IKKE TV-EN!', 'Å nei, å nei', {size: 142, small: 84})],
      ]);
    },
  };
}});
