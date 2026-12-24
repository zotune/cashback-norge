// 173 · The new year's resolution runs off. The rates are the services' own (script.json).
function sko(x, y, s, rot, t, {face = 1, col = '#2f73ff', legs = 0, mad = 0, shut = 0} = {}) {
  layer(x, y, () => {
    if (legs) for (const o of [0, PI]) { const p = t * 24 + o, u = o ? 60 : -90; line(`M${u} 60 L${u + 60 * cos(p)} ${140 - 40 * max(0, sin(p))}`, C.ink, 20); oval(u + 16 + 60 * cos(p), 146 - 40 * max(0, sin(p)), 30, 16, C.yellow, C.ink, 8); }
    path('M-200 40 V-110 Q-190 -150 -150 -140 Q-110 -90 -60 -110 L-20 -150 Q30 -160 50 -110 Q80 -50 170 -30 Q230 -10 226 44Z', col, C.ink, 15); path('M-200 40 V-20 Q-120 -30 -90 40Z', '#ffffff40'); for (let i = 0; i < 3; i++) line(`M${-8 + i * 30} ${-120 + i * 34} L${40 + i * 30} ${-138 + i * 34}`, '#fff', 13);
    path('M-212 34 H238 Q246 84 206 88 H-180 Q-216 86 -212 34Z', '#fff', C.ink, 13); line('M-180 62 H200', '#b9c4dc', 8); if (face) { eyes(-70, -20, 40, 27, .7, {mad, shut}); path('M-94 22 Q-70 44 -46 22', null, C.ink, 9); }
  }, rot, s);
}
const band2 = tilt => onHead(() => { path('M-196 -88 Q10 -146 222 -88 L224 -40 Q10 -100 -198 -40Z', C.yellow, C.ink, 12); }, tilt);
turbo({score: 'turbo-2', build({at, duration}) {
  const ran = at('hook', 2), me = at('hook', 4), why = at('why'), couch = at('why', 2), cash = at('cash'), pct = at('cash', 7), name = at('cash', 10), sum = at('sum'), got = at('sum', 5), stud = at('stud'), s15 = at('stud', 6), fin = at('end'), grab = at('end', 1), bio = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: ran, power: 40, flash: .3}, {t: me, power: 56, flash: .5}, {t: why, power: 14, flash: .4}, {t: couch, power: 40}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: name, power: 24}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: stud, power: 14, flash: .4}, {t: s15, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: grab, power: 50}, {t: bio, power: 14}],
    sfx: [[0, 'whoosh', 1.2], [0, 'horn', .7], [ran, 'rocket', .8], [me, 'punch', 1.3], [me + .03, 'boing', .8], [why, 'swing', .6], [why + .4, 'press', .9], [couch, 'boing', 1], [cash, 'swing', .6], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [name, 'pop', 1], [sum, 'swing', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [stud, 'swing', .6], [s15, 'bell', 1], [s15, 'punch', .9], [fin, 'whoosh', .9], [grab, 'boing', 1.2], [grab, 'punch', .9], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .08 * exp(-6 * abs(t - me)), rot: .025 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Chase in the snow.
          const go = 1500 * t; box(-200, -200, 1480, 2320, 0, down(0, 1200, '#1457e6', '#9cc3f0')); for (let i = 0; i < 9; i++) { const x = ((i * 300 - go * .5) % 2700 + 2700) % 2700 - 400, h = 300 + 160 * hash(i); path(`M${x - 130} 1250 L${x} ${1250 - h} L${x + 130} 1250Z`, '#0a6b45', C.ink, 13); path(`M${x - 58} ${1250 - h * .56} L${x} ${1250 - h} L${x + 58} ${1250 - h * .56} Q${x} ${1250 - h * .46} ${x - 58} ${1250 - h * .56}Z`, '#fff'); }
          ground(1240, '#eaf6ff'); for (let i = 0; i < 12; i++) { const x = ((i * 230 - go * 1.3) % 2070 + 2070) % 2070 - 400; box(x, 1580 + 40 * (i % 2), 150, 16, 8, '#bcd9ee'); } speedLines(t, .32, {x: 540, y: 1080, hole: 600});
          const f = t < me ? 0 : ease(t, me, me + .5); sko(790 + 260 * f, 1330 - 30 * abs(sin(t * 24)), .98, -.12 + .05 * sin(t * 24), t, {legs: 1, mad: 1}); sko(640 + 300 * f, 1450 - 30 * abs(sin(t * 24 + 1)), 1.08, -.1 + .05 * sin(t * 24 + 1), t + .1, {legs: 1});
          hero({t, x: 270 - 40 * f, y: 1090 - 16 * abs(sin(t * 12)) + 60 * f, s: 1, rot: .14 + .2 * f, turn: .5, look: .9, bulge: 1, tilt: .09 * sin(t * 13), feet: run(t, 21), left: [-190, -20 + 60 * sin(t * 21), -.6], right: [280, -70 - 30 * sin(t * 21), .5], front: () => band2(.09 * sin(t * 13))});
          for (let i = 0; i < 10; i++) { const v = (t * 2 + i / 10) % 1; oval(520 - 640 * v + 60 * hash(i), 1530 - 120 * v * hash(i + 2), 34 * (1 - v) + 8, 26 * (1 - v) + 6, '#fff', '#bcd9ee', 5); } vignette(.35);
        }],
        [why, () => {
          // Shoes out, sofa on.
          stage(t, 'violet', {floor: 1490}); box(60, 660, 330, 800, 0, '#2b0d5c', C.ink, 15); box(80, 680, 290, 780, 0, '#9cc3f0'); path('M80 1220 Q220 1180 370 1230 V1460 H80Z', '#fff'); const far = ease(t, why, couch); layer(mix(250, 210, far), mix(1330, 1180, far), () => { sko(0, 0, 1, .06 * sin(t * 20), t, {legs: 1, shut: 1}); }, 0, mix(.62, .26, far));
          layer(60, 660, () => { box(0, 0, 330, 800, 6, C.red, C.ink, 15); oval(286, 420, 22, 22, C.yellow, C.ink, 9); }, 0, .16, 1);
          const inn = 500 * (1 - rise(t, why + .1)); layer(700, 1330 + inn, () => { path('M-320 20 V-190 Q-320 -260 -250 -260 H250 Q320 -260 320 -190 V20Z', '#14bd77', C.ink, 16); });
          hero({t, x: 700, y: 1090 + inn, s: .96, rot: -.05, look: -.3, tilt: -.06 + .03 * sin(t * 3), blink: .45, feet: [[-150, 330, -.8], [150, 330, .8]], left: [-170, 100, -.2], right: [100, 60 - 60 * abs(sin(t * 7)), -.4], front: () => { band2(-.06 + .03 * sin(t * 3)); layer(-60, 190, () => { path('M-90 -90 H90 L70 110 H-70Z', C.yellow, C.ink, 13); flat('CHIPS', 0, 16, 48, C.red, {width: 130}); for (let i = 0; i < 5; i++) oval(-64 + i * 32, -96, 24, 18, '#ffcf4a', C.ink, 7); }); }});
          layer(700, 1330 + inn, () => { box(-330, 20, 660, 130, 30, '#0a9a5f', C.ink, 15); for (const m of [-1, 1]) box(m * 330 - 60, -110, 120, 260, 44, '#14bd77', C.ink, 15); }); vignette(.4);
        }],
        [cash, () => {
          const won = t > pct, more = t > name; stage(t, won ? 'green' : 'blue', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), k = more ? rise(t, name) : 0;
          sko(735, 1390 + inn - (won ? 18 * abs(sin(t * 8)) : 0), 1.16, .03 * sin(t * 8), t, {legs: 0, shut: won ? 1 : 0});
          if (won) { badge(735, 900, 270 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('4,8 %', 0, -34, 164, C.ink, {width: 440}); flat('tilbake', 0, 92, 74, C.ink); }); coins(t - pct, 735, 1000, 38); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .4 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [205, 20, .4]}), front: () => band2(.07 * sin(t * 8))}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'orange', {floor: 1490});
          row(t, sum, 715, 850, 'Skoene koster', '1 000 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Du får tilbake', '48 kr', {on: true, w: 610, size: 150}); hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]}), front: () => band2(.07 * sin(t * 8))}); coins(t - got, 715, 1100, 34); vignette(.35);
        }],
        [stud, () => {
          const on = t > s15; stage(t, on ? 'pink' : 'teal', {floor: 1490}); const inn = 500 * (1 - rise(t, stud)); for (let i = 0; i < 4; i++) box(560 + 14 * (i % 2), 1430 - i * 62 + inn, 360, 60, 10, ['#e9213f', '#ffcf4a', '#2f73ff', '#14bd77'][i], C.ink, 12); sko(740, 1140 + inn, .9, .04 * sin(t * 8), t);
          if (on) badge(740, 830, 214 * rise(t, s15), .06 * sin(t * 4), C.mint, () => { flat('15 %', 0, -20, 150, C.ink, {width: 360}); flat('rabatt', 0, 74, 66, C.ink); });
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, s15 + .4, .18), feet: stand(), left: [-160, 80, -.2], right: on ? [190, -170, .5] : [205, 0, .4], front: () => onHead(() => { path('M-120 -120 Q10 -60 150 -120 V-190 H-120Z', '#1b2140', C.ink, 12); path('M-210 -210 L14 -300 L240 -210 L14 -124Z', '#10172e', C.ink, 13); line(`M14 -212 L190 -190 V${-90 + 12 * sin(t * 9)}`, C.yellow, 12); }, .06 * sin(t * 8))}); vignette(.35);
        }],
        [fin, () => {
          // Lasso.
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), got2 = t > grab, sx = got2 ? mix(860, 730, rise(t, grab, 13, 6)) : mix(560, 900, ease(t, fin, grab));
          sko(sx, 1390 - (got2 ? 0 : 24 * abs(sin(t * 20))), 1, .05 * sin(t * (got2 ? 7 : 22)), t, {legs: got2 ? 0 : 1, shut: got2 ? 1 : 0}); const hx = 330, d = got2 ? `M${hx + 190} ${1010 + inn} Q640 1130 ${sx - 60} 1300` : `M${hx + 190} ${980 + inn} Q600 800 ${mix(500, 860, ease(t, fin, grab))} ${mix(800, 1240, ease(t, fin, grab))}`; line(d, C.ink, 24); line(d, '#e0b070', 11); if (got2) { oval(sx - 20, 1340, 170, 46, null, C.ink, 26); oval(sx - 20, 1340, 170, 46, null, '#e0b070', 12); }
          hero({t, x: hx, y: 1180 + inn, s: .94, turn: .4, look: .8, tilt: .06 * sin(t * 5.9), wink: pulse(t, grab + .5, .2), feet: stand(), left: [-190, 40, -.3], right: [200, got2 ? -170 : -210, .4], front: () => band2(.06 * sin(t * 5.9))}); party(t - grab, 640, 1100); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Adidas via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'NYTTÅRSFORSETTET', 540, 350, 114, {fill: C.yellow, rot: -.02}); slam(t, ran, 'løp fra meg!', 540, 480, 124); }],
        [why, () => { slam(t, why, 'SKOENE STAKK', 540, 360, 136, {fill: C.yellow}); slam(t, couch, 'Jeg? Sofaen.', 540, 488, 92); }],
        [cash, () => { slam(t, cash, 'NYE SKO?', 540, 370, 160, {fill: C.yellow}); slam(t, name, 'hos Adidas', 540, 500, 96); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 130, {fill: C.yellow}); slam(t, got, '48 kr til deg', 540, 510, 96); note('Regneeksempel med 4,8 %, uten frakt'); }],
        [stud, () => { slam(t, stud, 'STUDENT?', 540, 370, 160, {fill: C.yellow}); slam(t, s15, 'med Studentkortet', 540, 498, 84); note('Ordinære varer. Ikke sammen med andre tilbud'); }],
        [fin, () => outro(t, fin, bio, 'FANG FORSETTET!', 'Og få penger tilbake', {size: 118, small: 80})],
      ]);
    },
  };
}});
