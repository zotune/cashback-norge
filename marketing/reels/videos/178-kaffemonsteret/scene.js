// 178 · Before and after coffee. The rate is Sparebørsen's ordinary one (script.json).
function kopp(x, y, s, rot, t, {face = 0, steam = 1, col = '#fff'} = {}) {
  layer(x, y, () => {
    if (steam) for (const m of [-44, 4, 50]) line(`M${m} -128 q${26 * sin(t * 5 + m)} -34 0 -66 q${-26 * sin(t * 5 + m)} -34 0 -62`, '#ffffffb8', 13);
    path('M96 -56 h36 a56 58 0 0 1 0 116 h-40', null, C.ink, 40); path('M96 -56 h36 a56 58 0 0 1 0 116 h-40', null, col, 16);
    path('M-116 -106 H116 L100 88 Q96 112 70 112 H-70 Q-96 112 -100 88Z', col, C.ink, 14); oval(0, -106, 116, 26, '#5a2c14', C.ink, 12);
    if (face) { eyes(0, -20, 44, 27, .3 * sin(t * 4), {shut: face > 1 ? 1 : 0}); path('M-28 34 Q0 70 28 34Z', C.wine, C.ink, 8); }
  }, rot, s);
}
function maskin(x, y, s, t, {pour = 0, face = 1, col = '#8c0c28'} = {}) {
  layer(x, y, () => {
    box(-190, -30, 380, 66, 18, '#1b2140', C.ink, 14); path('M-60 -30 V-470 Q-60 -560 40 -560 H150 Q190 -560 190 -510 V-30Z', col, C.ink, 15); path('M-190 -470 Q-190 -560 -100 -560 H60 V-360 H-150 Q-190 -360 -190 -400Z', col, C.ink, 15); box(-150, -360, 70, 40, 8, '#c9d2e6', C.ink, 11); line('M120 -500 V-120', '#ffffff50', 20);
    line(`M-20 -560 Q${20} ${-650 + 20 * sin(t * 9)} 130 -636`, C.ink, 38); line(`M-20 -560 Q${20} ${-650 + 20 * sin(t * 9)} 130 -636`, '#c9d2e6', 18);
    if (face) { eyes(-60, -478, 48, 32, -.3); path('M-88 -418 Q-60 -384 -32 -418Z', C.wine, C.ink, 9); }
    if (pour) { box(-128, -326, 26, 190, 8, '#5a2c14', C.ink, 6); }
  }, 0, s);
}
function fugl(x, y, s, rot, t, {scared = 0, flap = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-14, 18]) line(`M${m} 50 v38 h16`, C.ink, 9); path('M-60 10 L-128 -14 L-116 34Z', '#2f73ff', C.ink, 10); oval(0, 0, 74, 64, '#43b0ff', C.ink, 12); oval(14, 22, 44, 36, '#fff1d6');
    layer(-14, 4, () => path('M-46 -20 Q10 -40 44 4 Q0 46 -46 -20Z', '#2f73ff', C.ink, 9), flap ? .9 * sin(t * 34) : .1); path(scared ? 'M66 -26 L112 -34 L70 0 L108 16 L62 14Z' : 'M66 -20 L112 -6 L66 10Z', C.orange, C.ink, 8); eyes(28, -20, scared ? 24 : 0.01, scared ? 21 : 17, .3);
  }, rot, s);
}
const natthette = tilt => onHead(() => { path('M-176 -84 C-160 -250 120 -330 196 -176 Q262 -120 250 -20 Q214 -70 178 -86 Q0 -140 -176 -84Z', '#7ab8ff', C.ink, 14); for (const m of [-90, 0, 90]) line(`M${m} -${200 + 30 * (m === 0)} L${m + 14} -118`, '#ffffff90', 14); path('M-196 -84 Q10 -146 218 -84 L218 -40 Q10 -104 -196 -40Z', '#fff', C.ink, 12); oval(250, -8, 34, 34, '#fff', C.ink, 10); }, tilt);
const kappe = tilt => onHead(() => { path('M-150 -118 L16 -196 L190 -112 L30 -44Z', C.ink, '#39435f', 9); path('M-86 -92 V-34 Q30 26 126 -28 V-88 L30 -44Z', '#1b2140', C.ink, 9); line('M190 -112 L206 -10', C.yellow, 11); oval(206, 2, 15, 22, C.yellow, C.ink, 7); }, tilt);
turbo({score: 'turbo-0', build({at, duration}) {
  const roar = at('hook', 3), no = at('hook', 4), sip = at('sip'), love = at('sip', 1), all = at('sip', 4), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 8), stud = at('stud'), off = at('stud', 4), fin = at('end'), world = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, sip], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: roar, power: 80, flash: .4}, {t: no, power: 30}, {t: sip, power: 60, flash: .9}, {t: love, power: 30}, {t: all, power: 30}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: stud, power: 14, flash: .4}, {t: off, power: 54, flash: .5}, {t: fin, power: 40, flash: .6}, {t: world, power: 24}, {t: bio, power: 14}],
    sfx: [[0, 'growl', 1.2], [.02, 'thunder', .5], [.35, 'chirp', 1], [roar - .04, 'growl', 1.4], [roar, 'boom', .9], [roar + .1, 'whoosh', 1], [sip - .32, 'slurp', 1.3], [sip, 'bell', 1.1], [sip, 'pop', 1], [love, 'boing', .8], [all, 'chirp', 1], [cash, 'swing', .6], [cash + .2, 'hose', .4], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [sum, 'swing', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [stud, 'swing', .6], [off, 'ding', 1.1], [off, 'punch', .8], [fin, 'rocket', 1], [world, 'whoosh', 1], [world + .1, 'chirp', 1], [bio, 'ding', .9]],
    camera: t => t < sip ? {zoom: 1.03 + .16 * exp(-6 * t) + .14 * exp(-6 * abs(t - roar)), rot: .008 * sin(t * 30) * (t > roar - .1 && t < roar + .5 ? 2 : 1)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Do not greet the monster.
          stage(t, 'night', {floor: 1490}); const u = t - roar, blow = u > 0; box(590, 560, 390, 420, 14, '#ff9d1c', C.ink, 18); oval(790, 900, 110, 110, '#ffe27a'); box(582, 960, 406, 40, 8, '#8c9bbd', C.ink, 12); line('M785 560 V980', C.ink, 12);
          if (blow) speedLines(t, .8 * exp(-2 * u) + .1, {x: 340, y: 1010, hole: 330}); fugl(blow ? 820 + 1500 * u : 820 + 30 * sin(t * 4), blow ? 890 - 900 * u + 400 * u * u : 880 - 8 * abs(sin(t * 12)), 1.05, blow ? 11 * u : .06 * sin(t * 12), t, {scared: blow || t > roar - .25, flap: blow});
          if (!blow && t > .28) card(800, 690, 260, 130, () => flat('Hei!', 0, 4, 84, C.ink), {s: rise(t, .3), rot: .04, r: 60});
          const shake = blow ? 12 * exp(-2 * u) * sin(t * 90) : 5 * sin(t * 60); for (let i = 0; i < 5; i++) { const a = -2.5 + i * .46, r = 330 + 24 * sin(t * 16 + i); line(`M${360 + r * cos(a)} ${1010 + r * sin(a)} l${64 * cos(a)} ${64 * sin(a)}`, C.red, 18); }
          hero({t, x: 350 + shake, y: 1130, s: 1.12 + (blow ? .1 * exp(-4 * u) : 0), mad: 1, tilt: .04 * sin(t * 30), nod: blow ? 10 * exp(-3 * u) : 0, feet: [[-70, 312, -.1], [70, 312, .1]], left: [-222, blow ? -60 : 40, -.8], right: [222, blow ? -60 : 40, .8], front: () => { natthette(.04 * sin(t * 30)); for (const [x, y] of [[-60, 66], [112, 52]]) onHead(() => line(`M${x - 36} ${y} q36 26 72 0`, '#7a3a5c', 9), .04 * sin(t * 30)); if (blow && u < .6) onHead(() => { path('M-24 84 Q22 66 70 78 Q84 170 26 176 Q-34 170 -24 84Z', '#5d061c', C.ink, 11); path('M-14 92 L-2 112 L12 90 M40 88 L52 108 L62 84', '#fff', C.ink, 5); }, .04 * sin(t * 30)); }}); vignette(.55);
        }],
        [sip, () => {
          // One sip later.
          stage(t, 'pink', {floor: 1490}); for (let i = 0; i < 12; i++) { const v = (t * .55 + i / 12) % 1; layer(90 + 900 * hash(i + 3), 1480 - 960 * v, () => heart(0, 0, .3 + .2 * hash(i), .3 * sin(t * 4 + i), i % 2 ? C.red : '#ff8fb8'), 0, 1, 1, clamp(4 * (1 - v))); }
          const hug = t > love; hero({t, x: 540, y: 1110, s: 1.12 * (1 + .05 * exp(-6 * (t - sip))), tilt: .1 * sin(t * 5.6), wink: pulse(t, all + .3, .2), blink: hug ? 0 : 1 - ease(t, sip + .3, sip + .5), feet: stand(), left: hug ? [-226, -110 + 24 * sin(t * 11), -.8] : [-80, 40, .2], right: hug ? [226, 0, .5] : [100, 40, -.2]});
          kopp(hug ? 800 : 552, hug ? 1080 : 1140, hug ? .8 : .95, .08 * sin(t * 6), t, {face: 2}); if (t > all - .3) fugl(mix(1200, 330, ease(t, all - .3, all + .1)), mix(700, 1010, ease(t, all - .3, all + .1)), .8, .06 * sin(t * 9), t, {flap: t < all + .1}); vignette(.25);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash));
          maskin(800, 1470 + inn, .94, t, {pour: t > cash + .25 && !won}); kopp(692, 1370 + inn, .62, 0, t, {face: 1});
          if (won) { badge(690, 850, 256 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('8,4 %', 0, -30, 158, C.ink, {width: 420}); flat('tilbake', 0, 88, 72, C.ink); }); coins(t - pct, 690, 1280, 40, {up: 1300}); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .08 * sin(t * 10), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [214, 10, .4]})}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490}); row(t, sum, 715, 850, 'Maskin og kapsler', '2 000 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Du får tilbake', '168 kr', {on: true, w: 610, size: 146}); hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .09 * sin(t * 12), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]})}); coins(t - got, 715, 1100, 34); vignette(.35);
        }],
        [stud, () => {
          const won = t > off; stage(t, won ? 'orange' : 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, stud));
          for (const [i, c] of [C.blue, C.red, C.yellow].entries()) box(560 + 14 * (i % 2), 1428 - i * 58 + inn, 400, 58, 10, c, C.ink, 12); maskin(740, 1300 + inn - (won ? 24 * abs(sin(t * 7)) : 0), .72, t, {col: '#0a7f8c'}); if (won) badge(880, 772, 180 * rise(t, off), .06 * sin(t * 4), C.mint, () => { flat('−30 %', 0, 14, 108, C.ink, {width: 300}); flat('opptil', 0, -72, 46, C.ink); }); 
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < off + .4 ? 1 : 0, wink: pulse(t, off + .7, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [214, 0, .4]}), front: () => kappe(.07 * sin(t * 8))}); vignette(.35);
        }],
        [fin, () => {
          // Caffeine takes over.
          rays(t, '#0f8be0', '#2ba4f5', {y: 1100, speed: .6}); for (let i = 0; i < 7; i++) { const v = (t * .9 + hash(i)) % 1; layer(1300 - 1600 * v, 660 + 900 * hash(i + 4), () => { for (const [a, b] of [[-70, 60], [0, 84], [70, 56]]) oval(a, 0, b, b * .66, '#ffffffd0'); }, 0, .7 + hash(i)); }
          const wob = 26 * sin(t * 6), u = t - fin; layer(540, 1150 + wob, () => { for (let i = 0; i < 9; i++) { const v = (t * 2.4 + i / 9) % 1; oval(-40 + 30 * sin(i * 9), 250 + 420 * v, 60 * (1 - v * .4), 60 * (1 - v * .4), i % 2 ? '#fff' : C.yellow, C.ink, 9 * (1 - v)); } }, .16);
          hero({t, x: 560, y: mix(1700, 1120, rise(t, fin, 9, 7)) + wob, s: 1.05, rot: .14, tilt: .06 * sin(t * 12), wink: pulse(t, world + .5, .2), feet: [[-52, 330, .3], [52, 330, .3]], left: [-190, 90 + 10 * sin(t * 20), -.6], right: [176, -300 + 10 * sin(t * 20), .3], behind: () => path(`M-110 40 Q${-260 + 40 * sin(t * 11)} 220 ${-190 + 60 * sin(t * 9)} 430 L${40 + 40 * sin(t * 10)} 400 L110 40Z`, C.red, C.ink, 14), front: () => kopp(186, -370, .56, .1, t, {face: 2, steam: 0})});
          if (t > world) fugl(210 + 20 * sin(t * 5), 880 + 30 * sin(t * 7), .9, -.1, t, {flap: 1}); party(u, 540, 1100); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      ad('Nespresso via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'IKKE SNAKK TIL MEG!', 540, 350, 104, {fill: C.yellow, rot: -.02}); slam(t, no, 'Jeg har ikke fått kaffe', 540, 470, 82); }],
        [sip, () => { slam(t, sip, 'AAAH!', 540, 370, 200, {fill: C.yellow}); slam(t, love, 'Nå elsker jeg alle', 540, 520, 92); }],
        [cash, () => { slam(t, cash, 'NESPRESSO', 540, 370, 148, {fill: C.yellow}); slam(t, pct, '8,4 % tilbake', 540, 498, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '168 kr til deg', 540, 506, 88); note('Regneeksempel med 8,4 %, uten frakt'); }],
        [stud, () => { slam(t, stud, 'STUDENT?', 540, 380, 156, {fill: C.yellow}); slam(t, off, 'med Studentkortet', 540, 508, 84); note('Vertuo POP og Next, ordinær pris. Ikke sett'); }],
        [fin, () => outro(t, fin, bio, 'GOD MORGEN!', 'Sagt etter tre kopper', {size: 132, small: 78})],
      ]);
    },
  };
}});
