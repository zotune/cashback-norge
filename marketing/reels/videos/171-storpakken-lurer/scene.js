// 171 · Sumo: one big jar against three small ones. Prices are from the flyers of 24 December (script.json).
function glass(x, y, s, rot, t, {big = 0, mad = 0, happy = 0, look = 0, label = '', arms = 0, belt = 0} = {}) {
  const w = big ? 190 : 112, h = big ? 330 : 190;
  layer(x, y, () => {
    for (const m of [-1, 1]) { const u = m * w * .52, st = 12 * sin(t * 12 + m); line(`M${u} -20 V24`, C.ink, big ? 60 : 38); oval(u + m * 10, 24 + (arms ? min(0, st) : 0), big ? 56 : 34, big ? 26 : 17, '#7a3a14', C.ink, 10); }
    if (arms) for (const m of [-1, 1]) { const d = `M${m * w * .92} ${-h * .5} Q${m * (w + 70)} ${-h * .5} ${m * (w + (big ? 90 : 56))} ${-h * .5 - (big ? 90 : 60) + 16 * sin(t * 14 + m)}`; line(d, C.ink, big ? 58 : 38); line(d, '#8a4b22', big ? 34 : 20); }
    path(`M${-w} -16 Q${-w - 14} ${-h * .5} ${-w * .86} ${-h} H${w * .86} Q${w + 14} ${-h * .5} ${w} -16 Q${w * .5} 6 0 6 Q${-w * .5} 6 ${-w} -16Z`, linear(-w, 0, w, 0, '#8a4b22', '#6b3414', '#4a220c'), C.ink, 15); box(-w * .92, -h - (big ? 74 : 50), w * 1.84, big ? 82 : 56, 16, '#fff', C.ink, 13); path(`M${-w * .74} ${-h * .84} Q${-w * .86} ${-h * .5} ${-w * .8} ${-h * .2}`, null, '#ffffff50', 14);
    const e = big ? 1 : .62; eyes(0, -h * .72, 62 * e, 42 * e, look, {mad, shut: happy ? 1 : 0}); path(happy ? `M${-44 * e} ${-h * .5} Q0 ${-h * .5 + 62 * e} ${44 * e} ${-h * .5}Z` : `M${-44 * e} ${-h * .46} Q0 ${-h * .46 - 24 * e} ${44 * e} ${-h * .46}`, happy ? '#ff5f74' : null, C.ink, 11);
    if (belt) { box(-w - 8, -h * .3, w * 2 + 16, h * .16, 14, C.red, C.ink, 12); path(`M-30 ${-h * .3} h60 l8 ${h * .3} h-76Z`, C.red, C.ink, 11); } if (label) layer(0, -h * (belt ? .1 : .22), () => { box(-w * .78, -h * .15, w * 1.56, h * .3, 12, C.paper, C.ink, 9); flat(label, 0, 3, h * .2, C.ink, {width: w * 1.4}); });
  }, rot, s);
}
const ring = (y = 1440) => { oval(540, y, 620, 120, '#e9d8b0', C.ink, 16); oval(540, y, 540, 96, null, '#b98a4a', 20); };
const dommer = tilt => onHead(() => { path('M-120 -150 L-60 -290 H90 L160 -150Z', C.ink, C.ink, 10); path('M-150 -140 H190 L176 -112 H-136Z', C.ink); line('M-118 -150 Q-150 60 -20 150 M160 -150 Q210 60 80 150', C.red, 10); }, tilt);
turbo({score: 'turbo-0', build({at, duration}) {
  const lur = at('hook', 1), watch = at('hook', 3), big = at('big'), p1 = at('big', 3), small = at('small'), p2 = at('small', 3), more = at('more'), thr = at('more', 3), mer = at('more', 7), rule = at('rule'), kilo = at('rule', 3), tool = at('tool'), sort = at('tool', 4), fin = at('end'), love = at('end', 5);
  const jars = (t, y, o = {}) => [[-150, 0], [150, 0], [0, -262]].forEach(([u, v], i) => glass(o.x + u * (o.s ?? 1), y + v * (o.s ?? 1), (o.s ?? 1), .03 * sin(t * 9 + i), t, {look: o.look ?? 0, happy: o.happy, mad: o.mad, arms: i === 2 ? 1 : 0, label: o.label ? '350 g' : ''}));
  return {
    captionY: 1560,
    captionHide: [[0, big], [fin, duration]],
    hits: [{t: .02, power: 50, flash: .8}, {t: lur, power: 34}, {t: watch, power: 50, flash: .4}, {t: big, power: 14, flash: .4}, {t: p1, power: 60, flash: .5}, {t: small, power: 14, flash: .4}, ...[0, 1, 2].map(i => ({t: at('small', i), power: 24})), {t: p2, power: 50, flash: .5}, {t: more, power: 14, flash: .4}, {t: thr, power: 74, flash: .7}, {t: mer, power: 30}, {t: rule, power: 14, flash: .4}, {t: kilo, power: 40}, {t: tool, power: 14, flash: .4}, {t: sort, power: 34}, {t: fin, power: 24, flash: .5}, {t: love, power: 20}],
    sfx: [[0, 'boom', 1.3], [0, 'growl', .8], [lur, 'punch', .9], [watch, 'boom', 1.1], [big, 'swing', .6], [p1, 'boom', 1.2], [p1, 'punch', 1], ...[0, 1, 2].map(i => [at('small', i), 'pop', 1.1]), [p2, 'kaching', 1.1], [more, 'swing', .6], [thr - .12, 'whoosh', 1.2], [thr, 'punch', 1.4], [thr + .03, 'boom', .9], [thr + .5, 'shatter', .7], [mer, 'bell', 1], [rule, 'swing', .6], [kilo, 'ding', 1.1], [tool, 'swing', .6], [sort, 'slide', 1], [sort + .15, 'pop', 1], [fin, 'boing', .9], [fin + .1, 'horn', .6], [love, 'pop', 1]],
    camera: t => t < big ? {zoom: 1.03 + .16 * exp(-6 * t) + .08 * exp(-6 * abs(t - watch)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Stare-down.
          stage(t, 'red', {floor: 1400}); ring(1460); const st = abs(sin(t * 6)); glass(300, 1430 - 26 * st, 1.36, .05 * sin(t * 6), t, {big: 1, mad: 1, look: .8, arms: 1, belt: 1, label: '1 KG'});
          jars(t, 1430, {x: 800, s: .92, look: -.8, mad: 1}); for (let i = 0; i < 10; i++) { const v = (t * 1.9 + i / 10) % 1; oval(300 + (i % 2 ? 1 : -1) * (180 + 200 * v), 1450 - 60 * v, 30 * (1 - v) + 5, 22 * (1 - v) + 4, '#fff8e0'); }
          vignette(.45);
        }],
        [big, () => {
          const on = t > p1; stage(t, 'orange', {floor: 1490}); const inn = 500 * (1 - rise(t, big)); glass(745, 1450 + inn - (on ? 0 : 14 * abs(sin(t * 7))), 1.36, .03 * sin(t * 6), t, {big: 1, mad: 0, look: -.6, happy: on, arms: 1, label: '1 KG'});
          if (on) card(735, 780, 560, 180, () => flat('179 kr', 0, 4, 150, C.ink, {width: 500}), {s: rise(t, p1), rot: -.03});
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .4, look: .8, bulge: on && t < p1 + .5 ? 1 : 0, tilt: .06 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: [200, -30, .4], front: () => dommer(.06 * sin(t * 8))}); vignette(.35);
        }],
        [small, () => {
          const on = t > p2; stage(t, 'teal', {floor: 1490}); for (let i = 0; i < 3; i++) { const a = at('small', i); if (t > a - .05) glass(500 + i * 232, 1450 - 300 * (1 - rise(t, a, 13, 7)), .98, .04 * sin(t * 9 + i), t, {look: -.4, happy: on, arms: 0, label: '350 g'}); }
          if (on) card(735, 900, 560, 220, () => { flat('3 × 49,90', 0, -52, 60, '#4b5670', {weight: 800}); flat('150 kr', 0, 36, 128, C.ink, {width: 500}); }, {s: rise(t, p2), rot: .03, fill: C.mint});
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, p2 + .4, .18), feet: stand(), left: [-160, 80, -.2], right: [200, on ? -170 : 0, .4], front: () => dommer(.06 * sin(t * 8))}); vignette(.35);
        }],
        [more, () => {
          // Out of the ring.
          const u = t - thr, up = u > 0; stage(t, up ? 'green' : 'violet', {floor: 1400}); ring(1460); const push = ease(t, more, thr);
          if (up) glass(420 - 900 * u, 1260 - 1500 * u + 1500 * u * u, 1.2, -8 * u, t, {big: 1, arms: 1, belt: 1, label: '1 KG'}); else glass(mix(330, 420, sin(t * 20) * .1 + .3) - 60 * push, 1430, 1.24, -.18 * push + .03 * sin(t * 30), t, {big: 1, mad: 1, look: .8, arms: 1, belt: 1, label: '1 KG'});
          jars(t, 1430 - (up ? 36 * abs(sin(t * 8)) : 0), {x: up ? mix(720, 540, ease(t, thr, thr + .3)) : 790 - 60 * push, s: 1.08, look: -.6, happy: up, mad: !up, label: 1}); bang(u, 430, 1180, 420, C.yellow, .3); speedLines(t, up ? .5 * exp(-3 * u) : .2, {x: 540, y: 1150, hole: 560});
          if (t > mer - .05) badge(880, 800, 150 * rise(t, mer), .08 * sin(t * 5), C.yellow, () => { flat('+50 g', 0, 4, 96, C.ink, {width: 240}); }); party(t - thr, 540, 1000); vignette(.35);
        }],
        [rule, () => {
          // The small print on the shelf.
          stage(t, 'blue', {floor: 1490}); const k = ease(t, rule + .1, kilo); for (const [i, [n, p, q, best]] of [['1 kg', '179 kr', '179 kr/kg', 0], ['350 g', '49,90 kr', '143 kr/kg', 1]].entries()) card(705, 880 + i * 330, 640, 270, () => { flat(n, -284, -76, 56, '#4b5670', {align: 'left', weight: 800}); flat(p, -284, 34, 110, C.ink, {align: 'left', width: 360}); box(94, 26, 202, 80, 14, t > kilo ? (best ? C.mint : '#ffc9c9') : '#dfe6f2', C.ink, 8); flat(q, 195, 68, 36, C.ink, {width: 184}); }, {s: rise(t, rule + i * .1), rot: (i ? 1 : -1) * .012});
          if (t > kilo - .4) magnifier(mix(400, 890, k), mix(1500, 1262, k) + 8 * sin(t * 5), 150, -.5, () => { box(-300, -300, 600, 600, 0, C.mint); flat('143', 0, -24, 116, C.ink); flat('kr/kg', 0, 60, 58, C.ink); });
          hero({t, x: 170, y: 1190, s: .82, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, kilo + .5, .18), feet: stand(), left: [-150, 80, -.2], right: [170, 40, .3], front: () => dommer(.06 * sin(t * 8))}); vignette(.35);
        }],
        [tool, () => {
          stage(t, 'violet', {floor: 1490}); const inn = 600 * (1 - rise(t, tool)), s = ease(t, sort, sort + .28), order = [2, 0, 1];
          phone(720, 1050 + inn, .98, .02 * sin(t * 3), () => { box(-254, -406, 508, 128, 0, '#fff'); box(-214, -350, 428, 58, 29, t > sort ? C.blue : '#dfe6f2', C.ink, 8); flat('Sorter: kilopris', 0, -319, 36, t > sort ? '#fff' : C.ink, {width: 390});
            for (const [i, [n, k]] of [['Pålegg 1 kg', '179'], ['Pålegg 350 g', '143'], ['Pizza 575 g', '52']].entries()) layer(0, -170 + mix(i, order[i] === 2 ? 2 : [2, 1, 0][i], s) * 190, () => { const best = t > sort && i === 2; box(-230, -80, 460, 160, 24, best ? C.mint : '#fff', C.ink, 10); flat(n, -204, -32, 42, '#4b5670', {align: 'left', weight: 800, width: 400}); flat(k + ' kr/kg', -204, 32, 60, C.ink, {align: 'left'}); }); });
          hero({t, x: 190, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, sort + .5, .18), feet: stand(), left: [-160, 80, -.2], right: [205, -80 + 24 * sin(t * 9), .5], front: () => dommer(.06 * sin(t * 8))}); vignette(.35);
        }],
        [fin, () => {
          stage(t, 'orange', {floor: 1400}); ring(1470); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 20 * abs(sin(t * 5.9));
          hero({t, x: 540, y: 1140 + inn - hop, s: .98, tilt: .06 * sin(t * 5.9), wink: pulse(t, fin + .8, .2), feet: stand(), ...cheer(t, 196, 214), front: () => dommer(.06 * sin(t * 5.9))}); for (const m of [-1, 1]) glass(540 + m * 380, 1450 + inn - 20 * abs(sin(t * 5.9 + m)), .92, .05 * sin(t * 6 + m), t, {happy: 1, arms: 1, label: '350 g'}); party(t - fin, 540, 1100); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'STORPAKKEN', 540, 330, 160, {fill: C.yellow, rot: -.02}); slam(t, lur, 'LURER DEG!', 540, 476, 150); }],
        [big, () => { slam(t, big, '1 KILO', 540, 350, 170, {fill: C.yellow}); slam(t, p1, 'sjokoladepålegg', 540, 484, 88); note('Nutella hos Gigaboks, kundeavis 24. desember 2026'); }],
        [small, () => { slam(t, small, '3 SMÅ GLASS', 540, 350, 146, {fill: C.yellow}); slam(t, p2, 'samme pålegg', 540, 476, 90); note('Nutella hos Obs, kundeavis 24. desember 2026'); }],
        [more, () => { slam(t, t < thr ? more : thr, t < thr ? 'SMÅ MOT STOR' : '29 KR BILLIGERE', 540, 340, 130, {fill: C.yellow}); slam(t, mer, 'og 50 gram mer', 540, 466, 92); }],
        [rule, () => { slam(t, rule, 'SE PÅ KILOPRISEN', 540, 350, 118, {fill: C.yellow}); slam(t, kilo, 'Den står på hylla', 540, 470, 84); }],
        [tool, () => { slam(t, tool, 'VI SORTERER', 540, 350, 146, {fill: C.yellow}); slam(t, sort, 'alle kundeavisene', 540, 476, 88); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en som elsker storpakker', {size: 160, small: 76})],
      ]);
    },
  };
}});
