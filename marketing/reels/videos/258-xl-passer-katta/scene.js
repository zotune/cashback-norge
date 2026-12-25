// 258 · One size fits the cat. The student offer is quoted in script.json.
// The cat, wearing whatever arrived. sko: 0 to 1.
function katt(x, y, s, t, {look = 0, shut = 0, genser = 1, sko = 0, arm = 0, tilt = 0, solb = 0} = {}) {
  layer(x, y, () => {
    const h = `M150 240 C330 260 370 100 ${310 + 40 * sin(t * 4)} ${-10 + 20 * sin(t * 4)}`; line(h, C.ink, 76); line(h, '#ff9d1c', 48);
    path('M-190 300 C-230 60 -130 -60 0 -60 C130 -60 230 60 190 300Z', '#ff9d1c', C.ink, 16);
    if (genser) { path('M-172 250 C-214 60 -120 -50 0 -50 C120 -50 214 60 172 250 Q0 290 -172 250Z', C.violet, C.ink, 15); box(-84, -64, 168, 44, 20, '#9a68f5', C.ink, 11); flat('XL', 0, 112, 130, C.yellow); path('M-176 214 Q0 254 176 214 L172 256 Q0 296 -172 256Z', '#9a68f5', C.ink, 10); }
    for (const m of [-90, 90]) { oval(m, 296, 66, 36, '#fff1d6', C.ink, 13); if (sko) layer(m, 296, () => { path('M-76 22 V-34 H-10 Q10 -10 56 -4 Q84 4 82 34 H-76Z', C.red, C.ink, 13); box(-82, 26, 170, 22, 9, '#fff', C.ink, 9); line('M-4 -22 l18 -14 M14 -12 l18 -14', '#fff', 8); }, 0, sko); else line(`M${m - 18} 284 v22 M${m + 14} 284 v22`, C.ink, 7); }
    if (arm) for (const m of [-1, 1]) { const d = `M${m * 150} 110 Q${m * 260} 60 ${m * 270} ${-60 - 60 * arm + 20 * sin(t * 12)}`; line(d, C.ink, 82); line(d, genser ? C.violet : '#ff9d1c', 52); oval(m * 270, -66 - 60 * arm + 20 * sin(t * 12), 50, 46, '#fff1d6', C.ink, 12); }
    layer(0, -110, () => {
      for (const m of [-1, 1]) { path(`M${m * 60} -110 L${m * 160} -230 L${m * 184} -50Z`, '#ff9d1c', C.ink, 15); path(`M${m * 96} -118 L${m * 146} -178 L${m * 156} -80Z`, '#ff8fb8'); }
      path('M-204 0 C-210 -130 -90 -160 0 -158 C90 -160 210 -130 204 0 C200 110 90 142 0 142 C-90 142 -200 110 -204 0Z', '#ff9d1c', C.ink, 16); for (const m of [-50, 0, 50]) line(`M${m} -146 V${m ? -104 : -90}`, '#c96a08', 18);
      oval(-44, 66, 66, 52, '#fff1d6'); oval(44, 66, 66, 52, '#fff1d6'); eyes(0, -26, 88, 54, look, {shut}); if (solb) { for (const m of [-88, 88]) path(`M${m - 76} -70 h152 l-26 92 h-100Z`, '#0b0f20', C.ink, 12); line('M-20 -50 H20', C.ink, 17); line('M-140 -56 l26 40 M36 -56 l26 40', '#ffffffa0', 10); } path('M-24 26 H24 L0 54Z', '#ff5f98', C.ink, 9); path('M-54 66 Q-28 98 0 66 Q28 98 54 66', null, C.ink, 11);
      for (const m of [-1, 1]) line(`M${m * 100} 52 L${m * 236} ${30 + 6 * sin(t * 6)} M${m * 100} 74 L${m * 232} ${92 + 6 * sin(t * 6)}`, C.ink, 8);
    }, tilt + .03 * sin(t * 5));
  }, 0, s);
}
// The sweater as delivered, stuck on the head.
const luegenser = tilt => onHead(() => { path('M-150 -70 C-166 -230 -80 -270 20 -270 C130 -270 214 -230 192 -70 Q20 -130 -150 -70Z', C.violet, C.ink, 15); for (const m of [-1, 1]) path(`M${20 + m * 130} -200 L${20 + m * 250} ${-150} L${20 + m * 226} ${-90} L${20 + m * 160} -120Z`, C.violet, C.ink, 13); flat('XL', 20, -176, 96, C.yellow); path('M-154 -96 Q20 -156 196 -96 V-62 Q20 -122 -154 -62Z', '#9a68f5', C.ink, 11); }, tilt);
const teip = (x, y, s, rot, k = 1) => layer(x, y, () => { box(-300 * k, -44, 600 * k, 88, 10, C.yellow, C.ink, 13); for (let i = 0; i < 13; i++) { const a = -270 + i * 45; if (abs(a) < 296 * k) line(`M${a} -38 v${i % 2 ? 24 : 40}`, C.ink, 7); if (!(i % 2) && abs(a) < 270 * k) flat(String(40 + i * 5), a, 22, 28); } }, rot, s);
turbo({score: 'turbo-2', build({at, duration}) {
  const xl = at('hook', 2), kat = at('hook', 6), ktt = at('katt'), str = at('katt', 2), tip = at('tip'), cm = at('tip', 2), bok = at('tip', 5), bilde = at('bilde'), folk = at('bilde', 5), stud = at('stud'), tretti = at('stud', 6), fin = at('end'), sko = at('end', 4), bio = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, ktt], [fin, duration]],
    hits: [{t: .02, power: 56, flash: .8}, {t: xl, power: 40, flash: .3}, {t: kat, power: 60, flash: .4}, ...cuts(ktt, tip, bilde, stud), {t: str, power: 40, flash: .3}, {t: cm, power: 40, flash: .3}, {t: bok, power: 36}, {t: folk, power: 34}, {t: tretti, power: 60, flash: .6}, {t: fin, power: 24, flash: .5}, {t: sko, power: 44, flash: .2}],
    sfx: [[0, 'horn', 1], [0, 'punch', 1.1], [xl, 'pop', 1], [kat, 'meow', 1.3], ...swings(ktt, tip, bilde, stud), [str, 'bell', 1], [str + .1, 'meow', 1], [cm, 'slide', 1.1], [bok, 'buzz', .8], [bilde + .1, 'click', 1], [folk, 'click', 1.1], [tretti, 'kaching', 1.2], [tretti, 'punch', .9], [fin, 'meow', 1.1], [sko, 'press', 1.1], [sko, 'ding', .9], [bio, 'ding', .9]],
    camera: t => t < ktt ? {zoom: 1.03 + .16 * exp(-6 * t) + .13 * exp(-6 * abs(t - kat)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { const on = t > kat, tl = .06 * sin(t * 9); stage(t, 'pink', {floor: 1490}); parcel(755, 1500, .68, 1, {text: 'STR. XL'}); if (on) katt(745, 1200, .84 * rise(t, kat), t, {arm: 1, look: -.6}); else layer(770, 1110 - 20 * abs(sin(t * 8)), () => { path('M-110 100 V-30 L-170 30 L-206 -20 L-110 -110 H110 L206 -20 L170 30 L110 -30 V100Z', C.violet, C.ink, 15); flat('XL', 0, 0, 110, C.yellow); }, .05 * sin(t * 7), .82); hero({t, x: 250, y: 1190, s: 1, bulge: 1, look: .8, tilt: tl, feet: stand(), left: [-196, -80 + 20 * sin(t * 13), -.6], right: [200, -80 - 20 * sin(t * 13), .6], front: () => luegenser(tl)}); vignette(.35); }],
        [ktt, () => { const on = t > str; stage(t, 'violet', {floor: 1490}); path('M280 1490 L540 640 L800 1490Z', '#ffffff30'); box(300, 1400, 480, 110, 20, C.red, C.ink, 15); katt(540, 1110, 1.05, t, {solb: on, arm: on ? 1 : 0, shut: 0, look: .4 * sin(t * 5), tilt: .06 * sin(t * 7)}); if (on) for (let i = 0; i < 8; i++) { const q = (t * 1.4 + i / 8) % 1; layer(130 + 820 * hash(i), 700 + 700 * hash(i + 20), () => path('M0 -46 L10 -10 L46 0 L10 10 L0 46 L-10 10 L-46 0 L-10 -10Z', '#fff', C.ink, 7), q * 2, sin(q * PI)); } vignette(.4); }],
        [tip, () => { const on = t > cm, b = t > bok; stage(t, b ? 'green' : 'blue', {floor: 1490}); layer(735, 1090, () => { path('M-190 220 V-100 L-280 20 L-350 -50 L-190 -240 H-60 Q0 -190 60 -240 H190 L350 -50 L280 20 L190 -100 V220Z', C.violet, C.ink, 17); }, .015 * sin(t * 6), .82); if (on) { teip(735, 1120, .62, 0, clamp((t - cm) * 4)); card(735, 1350, 330, 120, () => flat('52 cm', 0, 4, 90), {s: rise(t, cm + .1), fill: C.mint, r: 24}); } layer(735, 830, () => { flat('XL', 0, 0, 170, C.yellow); if (b) { line('M-150 60 L150 -60', C.ink, 40); line('M-150 60 L150 -60', C.red, 24); } }, 0, 1); buddy(t, b ? bok : 1e9, {wink: bok + .5}); vignette(.35); }],
        [bilde, () => { const on = t > folk; stage(t, 'orange', {floor: 1490}); phone(740, 1070, .96, .02 * sin(t * 4), () => { box(-254, -406, 508, 150, 0, '#fff'); flat('Bilder fra kunder', 0, -300, 50, C.ink, {width: 440}); for (let i = 0; i < 4; i++) { const x = -118 + (i % 2) * 236, y = -120 + ((i / 2) | 0) * 262, k = rise(t, bilde + .1 + i * .08); layer(x, y, () => { box(-106, -116, 212, 236, 22, ['#ffc4dc', '#d6f1ff', '#d8f5c8', '#ffe59a'][i], C.ink, 9); oval(0, -34, 46, 46, ['#ffdcb8', '#c98a55', '#8a5a34', '#ffdcb8'][i], C.ink, 9); for (const m of [-15, 15]) oval(m, -38, 6, 7, C.ink); path('M-16 -18 Q0 -2 16 -18', null, C.ink, 6); path(`M${i === 1 ? -44 : -70} 116 Q-60 20 0 20 Q60 20 ${i === 1 ? 44 : 70} 116Z`, C.violet, C.ink, 9); }, 0, k); } if (on) for (let i = 0; i < 5; i++) layer(-140 + i * 70, 330, () => path('M0 -32 L10 -10 L33 -8 L15 8 L21 31 L0 18 L-21 31 L-15 8 L-33 -8 L-10 -10Z', i < 4 ? C.yellow : '#c9d2e6', C.ink, 7), 0, rise(t, folk + i * .05)); }); buddy(t, 1e9, {look: .8, bulge: 0, left: [-150, 70, -.2], right: [214, -60 + 10 * sin(t * 10), .5]}); vignette(.35); }],
        [stud, () => { const on = t > tretti, tl = sway(t); stage(t, on ? 'green' : 'violet', {floor: 1490}); parcel(735, 1500 + 500 * (1 - rise(t, stud)), .86, on ? 1 : 0, {text: on ? '' : 'NY KUNDE?'}); if (on) { badge(735, 900, 238 * rise(t, tretti), .05 * sin(t * 4), C.yellow, () => { flat('30 %', 0, -16, 146, C.ink, {width: 390}); flat('rabatt', 0, 84, 62); }); coins(t - tretti, 735, 1240, 26, {up: 1200}); } buddy(t, tretti, {wink: tretti + .6, front: () => gradCap(tl)}); vignette(.35); }],
        [fin, () => { const on = t > sko, inn = 500 * (1 - rise(t, fin)), tl = .06 * sin(t * 8); stage(t, 'pink', {floor: 1490}); katt(735, 1190 + inn - (on ? 26 * abs(sin(t * 8)) : 0), .98, t, {look: -.7, sko: on ? rise(t, sko) : 0, arm: on ? 1 : 0}); hero({t, x: 230, y: 1190 + inn, s: .94, tilt: tl, bulge: on && t < sko + .6 ? 1 : 0, blink: on ? 0 : .3, look: .8, wink: pulse(t, bio + .4, .2), feet: stand(), left: [-160, 80, -.2], right: [200, on ? -60 : 60, .3], front: () => luegenser(tl)}); vignette(.35); }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'JEG TOK XL!', 540, 340, 148, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Den passer bare katta', 540, 472, 78); }],
        [ktt, () => { slam(t, ktt, 'KATTA ER', 540, 370, 166, {fill: C.yellow}); slam(t, str, 'strålende fornøyd', 540, 504, 88); }],
        [tip, () => { slam(t, tip, 'SE PÅ CM', 540, 380, 160, {fill: C.yellow}); slam(t, bok, 'ikke på bokstavene', 540, 512, 82); note('Mål et plagg du har, og sammenlign'); }],
        [bilde, () => { slam(t, bilde, 'SE PÅ BILDENE', 540, 380, 122, {fill: C.yellow}); slam(t, folk, 'fra folk som har kjøpt', 540, 500, 74); }],
        [stud, () => { slam(t, stud, 'NY PÅ TEMU?', 540, 378, 136, {fill: C.yellow}); slam(t, tretti, '30 % med Studentkortet', 540, 502, 74); note('For studenter. Tidsbegrenset, med vilkår'); }],
        [fin, () => outro(t, fin, bio, 'KATTA VIL HA SKO', 'Hvem betaler?', {size: 96, small: 88})],
      ]);
    },
  };
}});
