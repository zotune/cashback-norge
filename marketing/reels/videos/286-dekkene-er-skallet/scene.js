// 286 · Bald tyres. The rate is Sparebørsen's ordinary one, and the tread rule is quoted in script.json.
// A tyre with a face. spor: tread blocks on the outside. haar: 1 is three straws, 2 a quiff, 3 a comb-over.
const dekk = (x, y, s, rot, t, {spor = 0, haar = 0, look = 0, mad = 0, shut = 0, glans = 1} = {}) => layer(x, y, () => {
  if (spor) for (let i = 0; i < 20; i++) layer(0, 0, () => box(-26, -262, 52, 46, 8, '#1b2140', C.ink, 9), i * tau / 20);
  oval(0, 0, 232, 232, '#1b2140', C.ink, 17); oval(0, 0, 208, 208, null, '#39435f', 13); oval(0, 0, 128, 128, '#c9d2e6', C.ink, 14); oval(0, 0, 108, 108, '#eef2fb');
  if (glans && !spor) { path('M-150 -140 Q-90 -196 -20 -202', null, '#ffffffd0', 20); oval(26, -196, 12, 10, '#ffffffd0'); }
  eyes(0, -26, 44, 34, look, {mad, shut}); path(shut ? 'M-40 32 Q0 74 40 32' : 'M-34 54 Q0 24 34 54', null, C.ink, 11);
  if (haar === 1) for (const [m, a] of [[-26, -.35], [0, .05], [26, .4]]) path(`M${m} -226 q${40 * a} -50 ${90 * a} -${86 + 8 * sin(t * 12 + m)}`, null, C.ink, 10);
  if (haar === 2) path('M-206 -110 C-290 -280 -150 -390 -20 -350 C60 -440 250 -390 236 -230 C232 -170 214 -130 204 -100 Q120 -226 0 -214 Q-120 -220 -206 -110Z', C.orange, C.ink, 16);
  if (haar === 2) for (const [a, b] of [[-90, -300], [30, -330], [140, -300]]) path(`M${a} ${b} q-46 40 -30 90`, null, '#a83c00', 11);
  if (haar === 3) { for (let i = 0; i < 6; i++) path(`M-214 ${-70 - i * 12} C-190 ${-236 - i * 9} 60 ${-300 - i * 7} ${196 - i * 6} ${-128 - i * 10 + 14 * sin(t * 14 + i)}`, null, C.ink, 26); for (let i = 0; i < 6; i++) path(`M-214 ${-70 - i * 12} C-190 ${-236 - i * 9} 60 ${-300 - i * 7} ${196 - i * 6} ${-128 - i * 10 + 14 * sin(t * 14 + i)}`, null, C.orange, 13); }
}, rot, s);
const kam = (x, y, s, rot) => layer(x, y, () => { box(-110, -26, 220, 44, 12, '#ff4a98', C.ink, 11); for (let i = 0; i < 9; i++) line(`M${-94 + i * 23} 18 V74`, C.ink, 14); for (let i = 0; i < 9; i++) line(`M${-94 + i * 23} 14 V70`, '#ff4a98', 6); }, rot, s);
const isen = (t, y = 1330) => { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#4aa8e8', '#d6f1ff')); for (let i = 0; i < 6; i++) { const x = 20 + i * 220; path(`M${x} 760 L${x - 120} ${y + 20} H${x + 120}Z`, '#1f7a5a', C.ink, 12); path(`M${x} 760 L${x - 40} 894 Q${x} 860 ${x + 40} 894Z`, '#fff'); } ground(y, '#bfe9ff', '#6fb6e0'); for (let i = 0; i < 6; i++) line(`M${hash(i) * 900} ${y + 60 + i * 60} l${120 + 90 * hash(i + 3)} -18`, '#ffffffb0', 10); for (let i = 0; i < 24; i++) { const q = (t * .25 + hash(i)) % 1; oval(1080 * hash(i + 50) + 40 * sin(t * 2 + i), 1920 * q, 7 + 7 * hash(i + 9), 7 + 7 * hash(i + 9), '#ffffffe0'); } };
turbo({score: 'turbo-1', build({at, duration}) {
  const dek = at('hook', 1), ska = at('hook', 5), glir = at('glir'), bal = at('glir', 3), regel = at('regel'), mm = at('regel', 6), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), fin = at('end'), hen = at('end', 7), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, glir], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: dek, power: 40}, {t: ska, power: 70, flash: .4}, ...cuts(glir, regel, cash, sum), {t: bal, power: 44}, {t: mm, power: 56, flash: .4}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: hen, power: 56, flash: .4}],
    sfx: [[0, 'horn', 1.1], [0, 'boing', 1], [dek, 'pop', 1.1], [ska, 'ding', 1.3], [ska, 'boom', .9], ...swings(glir, regel, cash, sum), [glir + .1, 'slide', 1.2], [bal, 'piano', 1.1], [bal + .4, 'slide', 1], [mm, 'press', 1.2], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'boing', 1.1], [hen, 'whoosh', 1.1], [hen, 'boing', 1.1], [bio, 'ding', .9]],
    camera: t => t < glir ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - ska)), rot: .014 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { const on = t > ska; stage(t, on ? 'orange' : 'red', {floor: 1490}); dekk(720, 1010 + 14 * sin(t * 8), 1.32, .05 * sin(t * 9), t, {haar: 1, look: -.7}); if (on) for (const [i, [x, y]] of [[560, 770], [860, 800], [700, 700]].entries()) layer(x, y, () => path('M0 -60 L13 -13 L60 0 L13 13 L0 60 L-13 13 L-60 0 L-13 -13Z', '#fff', C.ink, 7), t * 2 + i, .7 + .5 * abs(sin(t * 7 + i * 2))); dekk(960, 1420, .52, -.1, t, {look: -.6}); dekk(560, 1430, .44, .1 * sin(t * 6), t, {look: .5}); hero({t, x: 215, y: 1185, s: .96, bulge: 1, look: .8, tilt: .05 * sin(t * 16), feet: stand(), left: [-170, -100 + 24 * sin(t * 15), -.7], right: [210, -190 + 30 * sin(t * 12), .3], front: () => kam(250, -250 + 30 * sin(t * 12), .8, -.5)}); vignette(.35); }],
        [glir, () => { const on = t > bal, a = on ? .5 * sin((t - bal) * 5) : .12 * sin(t * 9), x = 540 + 90 * sin(t * 3); isen(t); path(`M-60 1450 Q${x - 200} ${1380 + 60 * sin(t * 2)} ${x} 1452`, null, '#6fb6e0', 14); layer(x, 1300 - (on ? 70 * abs(sin((t - bal) * 5)) : 0), () => { car(0, 150, .98, 0, t, {col: C.red, hi: '#ff7f90', roll: t * 14, driver: () => hero({t, x: 0, y: -205, s: .52, bulge: 1, look: .6, left: [-130, -40, -.5], right: [130, -40, .5]}), face: () => { eyes(262, -176, 34, 25, .5, {shut: on ? 1 : 0, lash: on}); if (on) { path('M-400 -70 Q-440 40 -300 10 Q-240 70 -150 22 Q-60 84 30 26 Q130 80 210 22 Q300 66 390 -70 Q0 0 -400 -70Z', '#ff9ccd', C.ink, 13); for (let i = 0; i < 6; i++) line(`M${-300 + i * 120} -30 V16`, '#ff4a98', 8); } }}); }, a); if (on) for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; ctx.globalAlpha = 1 - q; flat(i % 2 ? '♪' : '♫', 200 + i * 230, 860 - 200 * q, 120, C.ink); ctx.globalAlpha = 1; } vignette(.3); }],
        [regel, () => { const on = t > mm; stage(t, on ? 'green' : 'blue', {floor: 1490}); magnifier(735, 930, 290, -.1, () => { box(-320, 40, 640, 400, 0, '#1b2140'); for (let i = 0; i < 5; i++) { box(-310 + i * 140, -110, 96, 180, 12, '#39435f', C.ink, 12); } line('M-320 66 H320', C.ink, 10); if (on) { const k = rise(t, mm); line(`M-186 ${62} V${62 - 166 * k}`, C.yellow, 16); line(`M-212 62 H-160 M-212 ${62 - 166 * k} H-160`, C.yellow, 14); } }); if (on) badge(755, 985, 140 * rise(t, mm), .05 * sin(t * 5), C.yellow, () => { flat('3 mm', 0, -14, 74); flat('minst', 0, 48, 42); }); buddy(t, 1e9, {look: .9, mad: 0, bulge: on ? 0 : .6, wink: mm + .7, left: [-150, 70, -.2], right: [220, on ? -120 : -10, .5]}); vignette(.35); }],
        [cash, () => rateShot(t, cash, pct, 'red', '2,4 %', (inn, on) => dekk(on ? 735 : 730, (on ? 1330 : 1080) + inn, on ? .66 : 1.16, .06 * sin(t * 5), t, {spor: 1, look: -.7, shut: on ? 1 : 0}), {y: 850, r: 246})],
        [sum, () => sumShot(t, sum, got, 'violet', 'Nye dekk', '4 000 kr', '96 kr')],
        [fin, () => { const on = t > hen, inn = 500 * (1 - rise(t, fin)); stage(t, on ? 'orange' : 'pink', {floor: 1490}); if (on) for (let i = 0; i < 7; i++) { const q = (t * 1.3 + i / 7) % 1; line(`M${-200 + 1400 * q} ${640 + i * 110} h170`, '#ffffff90', 12); } dekk(745, 1130 + inn, 1.22, .05 * sin(t * 8), t, {spor: 1, haar: on ? 3 : 2, look: -.8, shut: on ? 0 : 1}); buddy(t, 1e9, {inn, bulge: on ? 1 : 0, look: .8, left: [-150, 60, -.2], right: [210, -130 + 20 * sin(t * 10), .3], front: () => kam(246, -190 + 20 * sin(t * 10), .66, -.4)}); vignette(.35); }],
      ]);
    },
    overlay(t) {
      ad('Dekkonline via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HELT SKALLET!', 540, 360, 134, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Dekkene mine', 540, 488, 96); }],
        [glir, () => { slam(t, glir, 'BILEN DANSER', 540, 370, 134, {fill: C.yellow}); slam(t, bal, 'ballett på isen', 540, 496, 92); }],
        [regel, () => { slam(t, regel, 'DYPT MØNSTER', 540, 370, 128, {fill: C.yellow}); slam(t, mm, 'minst 3 mm om vinteren', 540, 490, 76); note('Kilde: Statens vegvesen'); }],
        [cash, () => { slam(t, cash, 'HOS DEKKONLINE', 540, 370, 114, {fill: C.yellow}); slam(t, pct, '2,4 % tilbake', 540, 492, 94); note('Når kjøpet er godkjent. Nettbonus gir 3 %'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '96 kr til deg', 540, 510, 90); note('Regneeksempel med 2,4 %'); }],
        [fin, () => outro(t, fin, bio, t < hen ? 'NY SVEIS!' : 'HENTESVEIS?!', t < hen ? 'Se så fin' : 'Hvem gjorde det?', {size: 132, small: 84})],
      ]);
    },
  };
}});
