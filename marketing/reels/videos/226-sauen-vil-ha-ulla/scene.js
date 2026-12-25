// 226 · A shorn sheep wants its property back. The rate is Sparebørsen's ordinary one (script.json).
const ullkant = (w, h) => { let d = ''; for (let i = 0; i <= 90; i++) { const a = i * tau / 90, r = 1 + .07 * abs(sin(a * 7)); d += (i ? 'L' : 'M') + w * r * cos(a) + ' ' + h * r * sin(a); } return d + 'Z'; };
// Stands on y. ull: 0 is shorn. jakke draws whatever it wears.
function sau(x, y, s, t, {ull = 0, kald = 0, look = 0, glad = 0, tygg = 0, jakke, flip = 1} = {}) {
  layer(x + kald * 6 * sin(t * 70), y, () => {
    for (const m of [-120, -50, 50, 118]) box(m - 19, -130, 38, 134, 12, '#2b2f3d', C.ink, 10);
    const hud = kald ? '#bcd4ff' : '#ffc9c0'; layer(0, -210, () => {
      if (ull) path(ullkant(218, 146), radial(-60, -80, 320, '#ffffff', '#fff6e2', '#e2d5b8'), C.ink, 15); else { path('M-190 -30 C-190 -116 190 -126 190 -20 C190 90 -190 90 -190 -30Z', hud, C.ink, 15); for (const [a, b] of [[-90, -30], [-20, 24], [60, -40], [120, 10]]) line(`M${a} ${b} l14 -14 M${a + 26} ${b + 4} l10 -16`, '#e79a92', 7); path('M40 -96 Q120 -96 176 -62 Q196 -20 176 40 Q120 66 40 66Z', '#fff', C.ink, 12); for (const [a, b] of [[84, -44], [136, -10], [80, 26]]) heart(a, b, .12, 0); }
      jakke?.();
      line(`M190 -40 q40 ${-10 + 16 * sin(t * 14)} 54 -34`, C.ink, 34); line(`M190 -40 q40 ${-10 + 16 * sin(t * 14)} 54 -34`, hud, 16);
      layer(-200, -110, () => { for (const m of [-1, 1]) layer(m * 78, -30, () => oval(m * 40, 0, 56, 24, '#3b3f52', C.ink, 11), m * (.35 + .1 * sin(t * 5))); path('M-88 -50 C-88 -136 88 -136 88 -50 L64 78 Q0 134 -64 78Z', '#3b3f52', C.ink, 14); for (const [a, b, r] of [[-44, -106, 40], [6, -124, 46], [52, -102, 38]]) oval(a, b, r, r * .86, '#fff', C.ink, 10); eyes(0, -20, 38, 30, look, {shut: glad, mad: tygg}); path(glad ? 'M-26 56 Q0 86 26 56' : tygg ? 'M-34 66 H34' : 'M-22 74 Q0 52 22 74', null, '#fff', 10); if (kald) for (const m of [-20, 0, 20]) path(`M${m - 8} 96 L${m} 136 L${m + 8} 96Z`, '#dff4ff', C.ink, 5); }, .06 * sin(t * 4));
    });
  }, 0, s * flip, s);
}
// The sweater hangs from the shoulders; k is how much of it is left.
const genser = (k, col = '#fff6e2') => layer(0, 26, () => { const b = -10 + 220 * k; path(`M-140 6 Q0 -30 140 6 L${146 + 10 * k} ${b} Q0 ${b + 34} ${-146 - 10 * k} ${b}Z`, col, C.ink, 12); box(-70, -34, 144, 44, 20, col, C.ink, 11); for (let j = 0; j < 4; j++) if (34 + j * 48 < b) { let d = ''; for (let i = 0; i < 9; i++) d += `${i ? 'L' : 'M'}${-120 + i * 30} ${34 + j * 48 + (i % 2 ? 16 : 0)}`; line(d, j % 2 ? C.blue : C.red, 10); } });
const nystet = (x, y, r, a) => layer(x, y, () => { oval(0, 0, r, r, '#fff6e2', C.ink, 13); for (let i = -2; i < 3; i++) path(`M${-r * .8} ${i * r * .3} Q0 ${i * r * .3 - r * .4} ${r * .8} ${i * r * .3}`, null, '#d9c9a3', 8); }, a);
const tonne = () => { path('M-160 -10 Q-196 110 -160 236 H160 Q196 110 160 -10Z', '#b8763a', C.ink, 14); for (const m of [-90, -30, 30, 90]) line(`M${m} -4 Q${m * 1.2} 110 ${m} 230`, '#7a4a22', 7); for (const y of [30, 184]) path(`M-172 ${y} Q0 ${y + 20} 172 ${y} V${y + 30} Q0 ${y + 50} -172 ${y + 30}Z`, '#8c9bbd', C.ink, 10); line('M-116 -8 L-108 -34 M116 -8 L108 -34', C.ink, 20); };
const hettejakke = () => { path('M-196 -20 C-190 -120 -20 -136 50 -112 V74 Q-60 98 -176 62 Q-204 30 -196 -20Z', '#f41029', C.ink, 14); line('M-150 -80 q14 60 -6 110 M-110 -90 q14 60 -2 110', '#fff8f3', 9); };
const snofnugg = (t, n = 26) => { for (let i = 0; i < n; i++) oval((hash(i) * 1200 + 60 * sin(t * 2 + i)) - 60, 560 + ((hash(i + 40) * 1000 + t * 520) % 1000), 11 + 9 * hash(i + 9), 11 + 9 * hash(i + 9), '#fff'); };
const eng = t => { box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#d9f3ff')); oval(930, 700, 86, 86, C.yellow, C.ink, 12); path('M-200 1200 Q200 1060 560 1170 T1280 1110 V2200 H-200Z', '#5fd068', C.ink, 13); path('M-200 1490 H1280 V2200 H-200Z', '#2ea84f', C.ink, 12); };
turbo({score: 'turbo-1', build({at, duration}) {
  const ulla = at('hook', 4), si = at('hook', 6), cold = at('cold'), frys = at('cold', 4), wash = at('wash'), ut = at('wash', 4), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), fin = at('end'), byt = at('end', 3), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, cold], [fin, duration]],
    hits: [{t: .02, power: 46, flash: .7}, {t: ulla, power: 44, flash: .3}, {t: si, power: 40}, ...cuts(cold, wash, cash, sum), {t: frys, power: 40, flash: .3}, {t: ut, power: 50, flash: .5}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: byt, power: 40}],
    sfx: [[0, 'baa', 1.2], [0, 'whoosh', 1], [.4, 'slide', .8], [ulla, 'saw', .6], [ulla, 'boing', 1], [si, 'baa', 1], ...swings(cold, wash, cash, sum), [cold + .1, 'buzz', .5], [frys, 'baa', 1], [ut, 'whoosh', 1.2], [ut + .1, 'chirp', .8], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'boing', 1], [byt, 'baa', 1.1], [byt, 'ding', .8], [bio, 'ding', .9]],
    camera: t => t < cold ? {x: 540 + 10 * sin(t * 30), zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - ulla)), rot: .016 * sin(t * 13)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Tug of war, and the sweater is losing.
          const k = clamp(1 - .32 * t), dra = 26 * sin(t * 13); stage(t, 'green', {floor: 1450}); speedLines(t, .2, {x: 540, y: 1100, hole: 480}); const tl = -.1 + .05 * sin(t * 26);
          hero({t, x: 270 + dra, y: 1150, s: 1.06, rot: -.1, bulge: 1, look: .8, tilt: tl, feet: stand(), left: [-170, -120, -.7], right: [168, 30 + 180 * k, .4], front: () => genser(max(.12, k))}); const hx = 640 + dra, hy = 1206; let d = `M${430 + dra} ${1150 + 230 * max(.12, k)}`; for (let i = 1; i < 12; i++) d += ` L${mix(430 + dra, hx, i / 11)} ${mix(1150 + 230 * max(.12, k), hy, i / 11) + (i % 2 ? 22 : -22) * (1 - i / 14) + 5 * sin(t * 40 + i)}`; line(d, C.ink, 22); line(d, '#fff6e2', 11);
          nystet(970, 1392, 50 + 26 * min(3, t), t * 7); sau(825 + dra, 1450, .96, t, {tygg: 1, look: -.8}); for (let i = 0; i < 5; i++) { const q = (t * 2 + i / 5) % 1; oval(560 + 60 * i + 80 * q, 1440 - 90 * q, 20 * (1 - q) + 6, 16 * (1 - q) + 5, '#dff7e6'); } vignette(.3);
        }],
        [cold, () => { stage(t, 'sky', {floor: 1450}); path('M-200 1450 Q160 1390 540 1440 T1280 1420 V2200 H-200Z', '#eef6ff', C.ink, 12); sau(735, 1470, 1.12, t, {kald: 1, look: -.3}); snofnugg(t); for (let i = 0; i < 4; i++) line(`M${1010 + 20 * (i % 2)} ${1000 + i * 60} q20 14 0 30`, '#dff4ff', 12); buddy(t, 1e9, {bulge: t > frys ? 1 : 0, left: [-150, 70, .2], right: [110, 40, -.6], front: () => genser(.55)}); vignette(.35); }],
        [wash, () => {
          const on = t > ut, vind = on ? 1 : .2; eng(t); line('M400 930 Q720 980 1180 900', C.ink, 22); line('M400 930 Q720 980 1180 900', '#fff', 9); box(396, 880, 40, 640, 10, '#a86b30', C.ink, 13); layer(730, 1010 - 440 * (1 - rise(t, on ? ut : wash)), () => { if (on) { for (const m of [-150, 150]) box(m - 12, -74, 24, 66, 6, C.yellow, C.ink, 8); layer(0, 0, () => { path('M-140 0 L-268 150 L-206 204 L-130 110Z M140 0 L268 150 L206 204 L130 110Z', '#fff6e2', C.ink, 12); genser(1.35); eyes(0, 60, 44, 28, 0, {shut: 1}); }, .12 * sin(t * 5)); } else { box(-190, -10, 380, 400, 30, '#fff', C.ink, 15); oval(0, 210, 130, 130, '#c9d2e6', C.ink, 13); oval(0, 210, 96, 96, '#8fdcff', C.ink, 10); layer(0, 210, () => path('M-60 -30 Q0 -80 60 -30 L40 40 H-40Z', '#fff6e2', C.ink, 9), t * 8); line('M-210 0 L210 400 M210 0 L-210 400', C.ink, 62); line('M-210 0 L210 400 M210 0 L-210 400', C.red, 38); } }, 0, 1.05); for (let i = 0; i < 6; i++) { const q = (t * .9 * vind + i / 6) % 1; path(`M${-100 + 1300 * q} ${760 + 110 * i} q50 -30 100 0 t100 0`, null, '#ffffffb0', 11); } if (on) for (let i = 0; i < 4; i++) heart(560 + 120 * i, 860 - 150 * ((t - ut + i * .2) % .8), .22); buddy(t, ut, {wink: ut + .5}); vignette(.3);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '6,4 %', (inn, on) => sau(750, 1490 + inn, .86, t, {ull: on ? 1 : 0, glad: on ? 1 : 0, look: -.6}), {y: 800, r: 240})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Ulltøy', '1 500 kr', '96 kr')],
        [fin, () => {
          // A fair trade, in a barrel.
          const inn = 500 * (1 - rise(t, fin)), on = t > byt, tl = .06 * sin(t * 8); stage(t, 'orange', {floor: 1490}); sau(790, 1490 + inn, 1.02, t, {glad: on ? 1 : 0, look: -.7, jakke: on ? hettejakke : undefined}); if (on) { bang(t - byt, 760, 1240, 280, C.yellow); for (let i = 0; i < 4; i++) heart(620 + 120 * i, 930 - 170 * ((t - byt + i * .2) % .8), .24); } hero({t, x: 265, y: 1165 + inn, s: 1.02, tilt: tl, bulge: on && t < byt + .7 ? 1 : 0, look: .8, wink: pulse(t, bio + .4, .2), feet: stand(), left: [-196, 20, -.3], right: [196, 20 - (on ? 0 : 60), .3], front: tonne}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Devold via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'GI MEG ULLA!', 540, 350, 146, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Sauen er kjempesur', 540, 482, 82); }],
        [cold, () => { slam(t, cold, 'SE PÅ HAM!', 540, 370, 156, {fill: C.yellow}); slam(t, frys, 'Han fryser jo!', 540, 500, 94); }],
        [wash, () => { slam(t, wash, 'SJELDEN VASK', 540, 370, 130, {fill: C.yellow}); slam(t, ut, 'Heng ulla ut i lufta', 540, 500, 84); note('Følg alltid vaskelappen'); }],
        [cash, () => { slam(t, cash, 'NYTT ULLTØY?', 540, 370, 134, {fill: C.yellow}); slam(t, pct, '6,4 % tilbake', 540, 496, 92); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '96 kr til deg', 540, 510, 90); note('Regneeksempel med 6,4 %'); }],
        [fin, () => outro(t, fin, bio, 'GREIT, DA!', 'Du får genseren min', {size: 142, small: 80})],
      ]);
    },
  };
}});
