// 157 · Photos in phone jail. The code and the cashback are from Sparebørsen (script.json).
function polaroid(x, y, s, rot, t, kind = 0, {sad = 0, beard = 0} = {}) {
  layer(x, y, () => {
    box(-112, -130, 240, 290, 12, '#02051240'); box(-120, -140, 240, 290, 12, C.paper, C.ink, 12);
    ctx.save(); const p = new Path2D(); p.rect(-98, -118, 196, 190); ctx.clip(p);
    if (kind === 0) { box(-98, -118, 196, 190, 0, '#6ec6ff'); oval(60, -80, 34, 34, C.yellow); box(-98, 16, 196, 60, 0, '#ffe09a'); path('M-60 70 L-26 -30 L8 70Z', '#e0a055', C.ink, 8); oval(-26, -40, 40, 40, C.red, C.ink, 8); }
    if (kind === 1) { box(-98, -118, 196, 190, 0, '#14bd77'); path('M-98 40 L-30 -50 L20 10 L60 -40 L98 20 V80 H-98Z', '#0a6b45', C.ink, 8); }
    if (kind === 2) { box(-98, -118, 196, 190, 0, '#ff9d1c'); box(-60, -10, 120, 90, 12, '#ff8fb8', C.ink, 9); for (const m of [-30, 0, 30]) { line(`M${m} -14 V-46`, '#fff', 11); star(m, -58, 16 + 4 * sin(t * 20 + m), C.yellow); } }
    ctx.restore(); box(-98, -118, 196, 190, 0, null, C.ink, 8);
    eyes(0, -26, 44, 28, .5 * sin(t * 3 + x), {shut: sad < 0 ? 1 : 0}); path(sad > 0 ? 'M-26 44 Q0 14 26 44' : 'M-28 20 Q0 56 28 20', null, C.ink, 10);
    if (beard) path('M-70 26 Q-60 180 0 196 Q60 180 70 26 Q0 60 -70 26Z', '#e8edf7', C.ink, 9);
    for (const m of [-1, 1]) line(`M${m * 60} 150 v40`, C.ink, 13);
  }, rot, s);
}
function gitter(x, y, w, h, n = 5) { for (let i = 0; i < n; i++) { const u = x - w / 2 + w * (i + .5) / n; box(u - 19, y - h / 2, 38, h, 8, linear(u - 19, 0, u + 19, 0, '#6b7894', '#e3e8f3', '#5b6680'), C.ink, 10); } for (const v of [-.34, .34]) box(x - w / 2, y + h * v - 17, w, 34, 6, '#8c9bbd', C.ink, 10); }
function hengelaas(x, y, s, rot, open = 0) { layer(x, y, () => { layer(-66, -60, () => path('M0 20 V-60 C0 -170 132 -170 132 -60 V20', null, C.ink, 58), -.7 * open); layer(-66, -60, () => path('M0 20 V-60 C0 -170 132 -170 132 -60 V20', null, '#c9d2e6', 32), -.7 * open); box(-120, -50, 240, 200, 30, C.yellow, C.ink, 15); oval(0, 34, 28, 28, C.ink); path('M-14 40 L-24 100 H24 L14 40Z', C.ink); }, rot, s); }
function fotobok(x, y, s, rot, t) { layer(x, y, () => { path('M0 -150 Q-150 -200 -320 -150 V150 Q-150 100 0 150Z', C.paper, C.ink, 15); path('M0 -150 Q150 -200 320 -150 V150 Q150 100 0 150Z', '#f2ead2', C.ink, 15); polaroid(-160, -20, .72, -.05, t, 0, {sad: -1}); polaroid(160, -20, .72, .05, t, 1, {sad: -1}); }, rot, s); }
turbo({score: 'turbo-1', build({at, duration}) {
  const photo = at('hook', 3), jail = at('hook', 7), why = at('why'), summer = at('why', 6), code = at('code'), key = at('code', 3), forty = at('code', 5), cash = at('cash'), pct = at('cash', 4), sum = at('sum'), was = at('sum', 5), now = at('sum', 9), fin = at('end'), bio = at('end', 8);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: at('hook', 2), power: 40}, {t: photo, power: 20}, {t: jail, power: 60, flash: .6}, {t: why, power: 14, flash: .4}, {t: summer, power: 30}, {t: code, power: 14, flash: .4}, {t: key, power: 26}, {t: forty, power: 64, flash: .6}, {t: cash, power: 14, flash: .4}, {t: pct, power: 50, flash: .5}, {t: sum, power: 14, flash: .4}, {t: was, power: 26}, {t: now, power: 64, flash: .5}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'press', 1], [at('hook', 2), 'punch', 1], [jail, 'press', 1.2], [jail, 'punch', 1], [why, 'swing', .6], [summer, 'boing', .8], [code, 'swing', .6], [key, 'click', 1.4], [forty - .1, 'click', 1.2], [forty, 'punch', 1.4], [forty + .05, 'coins', .8], [cash, 'whoosh', 1], [pct, 'kaching', 1.1], [sum, 'swing', .6], [was, 'pop', 1], [now, 'kaching', 1.1], [now, 'boom', .8], [fin, 'boing', .9], [fin + .1, 'horn', .7], [bio, 'ding', .8]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .08 * exp(-6 * abs(t - jail)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'night', {floor: 0}); const sh = 9 * sin(t * 38) * (.35 + exp(-4 * abs(t - at('hook', 1))));
          phone(540, 1070, 1.24, .012 * sin(t * 7), () => {
            box(-254, -406, 508, 828, 0, down(-406, 422, '#2a3350', '#4b5670')); path('M-254 -406 L-120 -406 L160 422 H-200Z', '#ffe9a028');
            polaroid(-150, 160, .82, -.1 + .04 * sin(t * 6), t, 0, {sad: 1}); polaroid(156, 180, .82, .1 + .04 * sin(t * 6 + 2), t, 2, {sad: 1});
            hero({t, x: sh * .4, y: 70, s: .82, bulge: 1, look: .7 * sin(t * 5), tilt: .07 * sin(t * 9), feet: null, left: [-130, 20, -.1], right: [130, 20, .1]});
            gitter(sh, 8, 520, 860, 5);
          });
          for (const m of [-1, 1]) paw(540 + sh * 1.3 + m * 128, 1118 + 14 * sin(t * 9 + m), m * .12, 1.12);
          if (t > jail - .05) hengelaas(540, 1450, .92 * rise(t, jail), .12 * sin(t * 14) * exp(-2 * (t - jail)));
          vignette(.5);
        }],
        [why, () => {
          // Tally marks on the wall, and beards.
          box(-200, -200, 1480, 2320, 0, down(300, 1500, '#39435f', '#5b6680')); for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) box(-60 + i * 230 + (j % 2) * 115, 560 + j * 106, 218, 94, 8, '#ffffff10', '#1b233d', 6); ground(1490, '#2a3350');
          const n = Math.floor(clamp((t - why) / 1.3) * 34); for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), x = 150 + (g % 4) * 210, y = 640 + Math.floor(g / 4) * 150; line(i % 5 === 4 ? `M${x - 22} ${y + 78} L${x + 128} ${y + 12}` : `M${x + (i % 5) * 34} ${y} v92`, '#fff', 13); }
          const inn = 500 * (1 - rise(t, why));
          polaroid(180, 1250 + inn, 1.1, -.08 + .03 * sin(t * 4), t, 0, {sad: 1, beard: 1}); polaroid(910, 1250 + inn, 1.1, .08 + .03 * sin(t * 4 + 1), t, 2, {sad: 1, beard: 1});
          hero({t, x: 545, y: 1190 + inn, s: .94, look: .8 * sin(t * 4), mad: .25, tilt: .06 * sin(t * 5), feet: stand(), left: [-160, 70, -.3], right: [170, -150 + 16 * sin(t * 15), .6], front: () => onHead(() => path('M-120 90 C-130 300 -40 400 30 400 C120 390 190 260 170 76 C120 150 90 118 30 116 C-30 120 -70 160 -120 90Z', '#eef2fb', C.ink, 13), .06 * sin(t * 5))});
          gitter(540, 1050, 1160, 1100, 6); vignette(.55);
        }],
        [code, () => {
          const op = t > forty; stage(t, op ? 'orange' : 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, code)), k = ease(t, key - .1, forty);
          card(690, 740 + inn, 660, 210, () => { flat('Koden', -280, -46, 50, '#4b5670', {align: 'left', weight: 800}); flat('XM26AFS', 0, 32, 116, C.blue, {width: 580}); }, {rot: -.03});
          hengelaas(700, 1200 + inn, 1.42, op ? -.05 : .04 * sin(t * 20) * k, op ? ease(t, forty, forty + .12) : 0);
          layer(mix(420, 640, k), 1250 + inn, () => { for (const [c, w] of [[C.ink, 58], ['#ffb000', 32]]) { oval(-90, 0, 62, 62, null, c, w); line('M-30 0 H120 M70 0 V54 M112 0 V46', c, w * .82); } }, op ? 1.5 * (1 - exp(-12 * (t - forty))) : 0, 1);
          if (op) stamp(t, forty, '−40 %', 720, 1270, 150, {rot: -.08, width: 460});
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .4, look: .8, bulge: op && t < forty + .6 ? 1 : 0, tilt: .06 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: op ? [180, -200 + 20 * sin(t * 14), .5] : [230, 60, .4]});
          if (op) party(t - forty, 700, 1100); vignette(.35);
        }],
        [cash, () => {
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash));
          fotobok(700, 1300 + inn, .9, .02 * sin(t * 6), t);
          if (t > pct - .05) badge(700, 850, 236 * rise(t, pct), .05 * sin(t * 4), C.mint, () => { flat('14,3 %', 0, -26, 138, C.ink, {width: 390}); flat('tilbake', 0, 74, 66, C.ink); }); else card(700, 850, 440, 170, () => flat('Ny kunde?', 0, 4, 84, C.ink, {width: 390}), {s: rise(t, cash), rot: -.04});
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), wink: pulse(t, pct + .6, .18), feet: stand(), ...(t > pct ? cheer(t, 200, 200) : {left: [-160, 80, -.2], right: [210, 0, .4]})});
          coins(t - pct, 700, 900, 30); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'teal', {floor: 1490});
          row(t, sum, 720, 740, 'Fotobok', '600 kr', {w: 600, cutAt: was + .5}); row(t, was + .35, 720, 985, 'Med koden', '360 kr', {w: 600, cutAt: now - .1}); row(t, now, 720, 1230, 'Etter cashback', '309 kr', {on: true, w: 600, size: 134});
          hero({t, x: 195, y: 1190, s: .86, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > now && t < now + .6 ? 1 : 0, feet: stand(), ...(t > now ? cheer(t, 215, 200) : {left: [-160, 80, -.2], right: [200, 20, .4]})});
          coins(t - now, 720, 1200, 36); vignette(.35);
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 18 * abs(sin(t * 5.9));
          layer(800, 1200 + inn, () => { box(-190, -330, 380, 620, 50, '#10172e', C.ink, 15); box(-160, -300, 320, 560, 26, '#8fdcff'); flat('Koden', 0, 10, 56, C.ink, {weight: 800}); flat('XM26AFS', 0, 88, 90, C.blue, {width: 296}); layer(-190, 0, () => gitter(110, -20, 300, 600, 4), 0, -.42, 1); hengelaas(150, 270, .5, .6, 1); }, .04);
          for (let i = 0; i < 6; i++) { const v = (t * .42 + i / 6) % 1; polaroid(800 + 330 * sin(i * 2.2 + v * 3), 1090 - 440 * v, .2 + .46 * min(1, v * 3), .5 * sin(t * 3 + i), t, i % 3, {sad: -1}); }
          hero({t, x: 300, y: 1180 + inn - hop, s: .96, tilt: .07 * sin(t * 5.9), wink: pulse(t, fin + .8, .2), feet: stand(), ...cheer(t, 195, 214)});
          party(t - fin, 540, 1100); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Smartphoto');
      cut(t, [
        [-1, () => { slam(t, -.4, 'SLIPP OSS UT!', 540, 350, 144, {fill: C.yellow, rot: -.02}); slam(t, photo, 'Bildene dine er i fengsel', 540, 470, 74); }],
        [why, () => { slam(t, why, 'INNESPERRET', 540, 360, 136, {fill: C.yellow}); slam(t, summer, 'siden sommeren', 540, 484, 92); }],
        [code, () => { slam(t, code, t < forty ? 'KODEN ER NØKKELEN' : 'OPPTIL −40 %', 540, 360, 130, {fill: C.yellow}); slam(t, forty, 'når du handler for 600 kr', 540, 482, 72); note('25 % fra 300 kr · 40 % fra 600 kr'); }],
        [cash, () => { slam(t, cash, 'NY KUNDE?', 540, 356, 140, {fill: C.yellow}); slam(t, pct, '14,3 % i tillegg', 540, 484, 92); note('Via Sparebørsen. Gamle kunder: 4,8 %'); }],
        [sum, () => { slam(t, sum, t < now ? 'REGN MED MEG' : 'RUNDT 309 KR', 540, 380, 130, {fill: C.yellow}); slam(t, now, 'i stedet for 600', 540, 500, 84); note('Ny kunde. Frakt kommer i tillegg'); }],
        [fin, () => outro(t, fin, bio, 'SLIPP DEM UT!', 'Koden gjelder til 4. januar', {size: 142, small: 76})],
      ]);
    },
  };
}});
