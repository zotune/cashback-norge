// 175 · Two identical headphones, two prices. Prices are from Godpris on 24 December (script.json).
function klokker(x, y, s, t, {look = 0, mad = 0, happy = 0, sad = 0, rot = 0} = {}) {
  layer(x, y, () => {
    path('M-190 30 C-210 -300 210 -300 190 30', null, C.ink, 78); path('M-190 30 C-210 -300 210 -300 190 30', null, '#39435f', 50); path('M-150 -130 C-90 -214 90 -214 150 -130', null, '#5b6788', 16);
    for (const m of [-1, 1]) { box(m * 190 - 78, -30, 156, 250, 72, '#22283d', C.ink, 16); box(m * 134 - 26, 0, 52, 190, 26, '#4b5670', C.ink, 11); line(`M${m * 214} 20 v90`, '#ffffff50', 14); }
    eyes(0, 40, 54, 42, look, {mad, shut: happy ? 1 : 0}); if (happy) path('M-40 112 Q0 162 40 112Z', C.wine, C.ink, 10); else line(sad ? 'M-32 128 Q0 100 32 128' : 'M-32 112 Q0 138 32 112', C.ink, 12);
  }, rot, s);
}
function podium(x, y, col) { box(x - 200, y, 400, 420, 16, col, C.ink, 15); box(x - 222, y - 26, 444, 60, 16, '#fff', C.ink, 14); }
const luper = tilt => onHead(() => { path('M-196 -70 C-190 -270 214 -270 224 -70 Q10 -130 -196 -70Z', '#a4561c', C.ink, 14); path('M-240 -62 Q10 -136 268 -62 L252 -24 Q10 -92 -224 -24Z', '#7a3a14', C.ink, 13); for (let i = 0; i < 4; i++) line(`M${-120 + i * 84} ${-216 - 10 * (i % 3)} L${-150 + i * 92} -96`, '#c98543', 9); }, tilt);
turbo({score: 'turbo-3', build({at, duration}) {
  const err = at('hook', 2), three = at('hook', 5), n = [0, 1, 2].map(i => at('count', i)), ans = at('answer'), diff = at('answer', 4), same = at('same'), shops = at('same', 2), tool = at('tool'), pop = at('tool', 2), chp = at('tool', 9), free = at('free'), mob = at('free', 5), pc = at('free', 7), fin = at('end'), bio = at('end', 8);
  const scene = (t, o = {}) => { for (const [i, x] of [280, 800].entries()) { podium(x, 1270, i ? '#e9213f' : '#2f73ff'); klokker(x, 1050 - 14 * abs(sin(t * 5)), .92, t, {look: i ? -.6 : .6, ...(o.p?.[i] ?? {})}); } };
  return {
    captionY: 1560,
    captionHide: [[0, n[0]], [n[0] - .1, ans], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: err, power: 40, flash: .3}, {t: three, power: 30}, ...n.map(v => ({t: v, power: 44, flash: .4})), {t: ans, power: 74, flash: .8}, {t: diff, power: 44}, {t: same, power: 14, flash: .4}, {t: shops, power: 34}, {t: tool, power: 14, flash: .4}, {t: pop, power: 44, flash: .4}, {t: chp, power: 24}, {t: free, power: 14, flash: .4}, {t: mob, power: 30}, {t: pc, power: 30}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'bell', 1.1], [0, 'punch', .8], [err, 'pop', 1], [three, 'click', 1.2], ...n.map(v => [v, 'click', 1.6]), ...n.map(v => [v, 'punch', .8]), [ans, 'horn', .9], [ans, 'punch', 1.4], [diff, 'kaching', 1.1], [same, 'swing', .6], [shops, 'pop', 1.1], [shops + .15, 'pop', 1], [tool, 'swing', .6], [pop, 'ding', 1.3], [pop, 'pop', 1], [chp, 'kaching', .8], [free, 'swing', .6], [mob, 'pop', 1.1], [pc, 'pop', 1.1], [fin, 'boing', .9], [fin + .1, 'horn', .6], [bio, 'ding', .9]],
    camera: t => t < ans ? {zoom: 1.02 + .14 * exp(-6 * t) + (t > n[0] ? .05 * exp(-7 * ((t - n[0]) % 1)) : 0), rot: .008 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'violet', {floor: 1590}); line('M540 620 V1600', '#ffffff50', 14); scene(t); const k = (sin(t * 3.4) + 1) / 2;
          magnifier(mix(250, 830, k), 1020 + 40 * sin(t * 6), 190, -.4, () => { layer(0, 0, () => klokker(0, -10, 1.3, t, {look: mix(.6, -.6, k)})); }); hero({t, x: 540, y: 1430, s: .6, bulge: 1, look: mix(-.9, .9, k), tilt: .08 * sin(t * 8), feet: stand(), left: [-200, 60, -.3], right: [200, 60, .3], front: () => luper(.08 * sin(t * 8))}); vignette(.35);
        }],
        [n[0], () => {
          // Three, two, one.
          const i = t > n[2] ? 2 : t > n[1] ? 1 : 0; stage(t, ['blue', 'orange', 'red'][i], {floor: 1590}); scene(t, {p: [{sad: 1, look: .9}, {sad: 1, look: -.9}]}); const u = t - n[i];
          oval(540, 800, 190, 190, C.paper, C.ink, 20); ctx.save(); ctx.setLineDash([1194 * (1 - clamp(u / .45)), 2000]); oval(540, 800, 158, 158, null, C.red, 26); ctx.restore(); slam(t, n[i], String(3 - i), 540, 806, 260, {w: 0, fill: C.ink}); hero({t, x: 540, y: 1430, s: .6, bulge: 1, look: .9 * sin(t * 14), tilt: .12 * sin(t * 14), feet: stand(), left: [-215, -160, -.8], right: [215, -160, .8], front: () => luper(.12 * sin(t * 14))}); vignette(.4);
        }],
        [ans, () => {
          const d = t > diff; stage(t, 'green', {floor: 1590}); scene(t, {p: [{happy: 1}, {sad: 1, look: d ? .8 : -.8}]});
          for (const [i, [x, p]] of [[238, '4 252 kr'], [842, '4 990 kr']].entries()) layer(x, 1390, () => { box(-168, -76, 336, 152, 22, i ? '#fff' : C.mint, C.ink, 14); flat(p, 0, 4, 78, C.ink, {width: 300}); }, (i ? 1 : -1) * .04, rise(t, ans + i * .05));
          if (d) badge(800, 780, 176 * rise(t, diff), .07 * sin(t * 5), C.yellow, () => { flat('+738', 0, -14, 116, C.ink, {width: 280}); flat('kroner', 0, 62, 50, C.ink); });
          hero({t, x: 540, y: 1430, s: .56, tilt: .07 * sin(t * 9), look: .7, bulge: d ? 1 : 0, feet: stand(), left: [-200, 60, -.3], right: [206, -170, .6], front: () => luper(.07 * sin(t * 9))}); vignette(.35);
        }],
        [same, () => {
          stage(t, 'teal', {floor: 1490}); const on = t > shops; klokker(715, 860 + 10 * sin(t * 6), .82, t, {look: -.4, happy: on});
          if (on) for (const [i, [b, p]] of [['Multicom', '4 252 kr'], ['POWER, Elkjøp, Komplett', '4 990 kr']].entries()) card(715, 1150 + i * 226, 620, 200, () => { flat(b, -274, -48, 46, '#4b5670', {align: 'left', weight: 800, width: 540}); flat(p, -276, 34, 104, C.ink, {align: 'left', width: 540}); }, {s: rise(t, shops + i * .15), fill: i ? C.paper : C.mint, r: 26});
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, shops + .5, .18), feet: stand(), left: [-160, 80, -.2], right: [200, on ? -40 : -120, .4], front: () => luper(.06 * sin(t * 8))}); vignette(.35);
        }],
        [tool, () => {
          // The browser speaks up.
          stage(t, 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, tool)), on = t > pop;
          laptop(700, 1140 + inn, .98, 0, () => { box(-300, -190, 600, 54, 0, '#dfe6f2'); for (let i = 0; i < 3; i++) oval(-272 + i * 30, -163, 9, 9, [C.red, C.yellow, C.green][i]); klokker(-160, 20, .5, t, {}); flat('4 990 kr', 120, -30, 72, C.ink, {width: 260}); box(20, 40, 200, 70, 18, C.ink); flat('Kjøp', 120, 76, 42, '#fff'); });
          if (on) card(735, 1030, 560, 270, () => { flat('Billigere hos en annen', 0, -76, 42, C.deep, {weight: 800, width: 500}); flat('4 252 kr', 0, 8, 116, C.ink, {width: 500}); flat('Spar 738 kr', 0, 94, 48, C.deep); }, {s: rise(t, pop, 13, 6), fill: C.mint, rot: .02 * sin(t * 6)});
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .4, look: .8, bulge: on && t < pop + .6 ? 1 : 0, tilt: .07 * sin(t * 8), wink: pulse(t, chp, .18), feet: stand(), left: [-160, 80, -.2], right: on ? [190, -180, .5] : [205, 60, .4], front: () => luper(.07 * sin(t * 8))}); vignette(.35);
        }],
        [free, () => {
          stage(t, 'orange', {floor: 1490}); if (t > pc - .05) laptop(770, 1240, .78 * rise(t, pc), 0, () => { box(-300, -190, 600, 380, 0, C.mint); flat('PC', 0, 4, 190, C.ink); }); if (t > mob - .05) phone(500, 1230, .5 * rise(t, mob), -.06, () => { box(-254, -406, 508, 828, 0, C.mint); flat('MOBIL', 0, 20, 132, C.ink, {width: 440}); });
          badge(700, 810, 190 * rise(t, free + .1), .06 * sin(t * 4), C.yellow, () => { flat('0 kr', 0, 0, 132, C.ink, {width: 310}); });
          hero({t, x: 170, y: 1190, s: .84, turn: .3, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, pc + .3, .18), feet: stand(), ...cheer(t, 200, 206), front: () => luper(.06 * sin(t * 8))}); vignette(.35);
        }],
        [fin, () => {
          // The cheaper pair sounds the same.
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 24 * abs(sin(t * 5.9)); hero({t, x: 540, y: 1130 + inn - hop, s: 1, rot: .05 * sin(t * 5.9), tilt: .1 * sin(t * 5.9), wink: pulse(t, fin + .8, .2), feet: run(t, 6), left: [-222, -130 + 60 * sin(t * 5.9), -.8], right: [222, -130 - 60 * sin(t * 5.9), .8], front: () => onHead(() => { path('M-196 10 C-220 -290 260 -290 234 0', null, C.ink, 66); path('M-196 10 C-220 -290 260 -290 234 0', null, '#39435f', 40); for (const [x, m] of [[-200, -1], [238, 1]]) { box(x - 46, -66, 92, 160, 40, '#22283d', C.ink, 13); line(`M${x + m * 14} -36 v60`, '#ffffff50', 11); } }, .1 * sin(t * 5.9))});
          for (let i = 0; i < 6; i++) { const v = (t * .6 + i / 6) % 1; layer(540 + (i % 2 ? 1 : -1) * (290 + 130 * v), 1150 - 460 * v, () => { oval(-14, 30, 24, 18, C.yellow, C.ink, 8, -.3); line('M8 28 V-46 Q44 -34 50 0', C.ink, 13); }, .2 * sin(t * 5 + i), .8 + .5 * v); } party(t - fin, 540, 1100); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'FINN ÉN FEIL', 540, 340, 150, {fill: C.yellow, rot: -.02}); slam(t, three - .2, 'Du har 3 sekunder', 540, 470, 90); }],
        [n[0], () => { slam(t, n[0], 'HVA ER ULIKT?', 540, 340, 136, {fill: C.yellow}); }],
        [ans, () => { slam(t, ans, 'PRISEN!', 540, 330, 190, {fill: C.yellow}); slam(t, diff, 'Alt annet er likt', 540, 470, 84); note('Sony WH-1000XM6, 24. desember 2026. Uten frakt'); }],
        [same, () => { slam(t, same, 'SAMME VARE', 540, 350, 146, {fill: C.yellow}); slam(t, shops, 'to priser', 540, 476, 104); note('Sony WH-1000XM6, 24. desember 2026. Uten frakt'); }],
        [tool, () => { slam(t, t < pop ? tool : pop, t < pop ? 'FØR DU KJØPER …' : 'VI SIER FRA!', 540, 350, 132, {fill: C.yellow}); slam(t, pop, 'når en annen er billigere', 540, 472, 74); }],
        [free, () => { slam(t, free, 'HELT GRATIS', 540, 350, 146, {fill: C.yellow}); note('Chrome på PC og Mac, iPhone og Android'); }],
        [fin, () => outro(t, fin, bio, 'FINN FEILEN FØRST', 'Før du betaler', {size: 112, small: 84})],
      ]);
    },
  };
}});
