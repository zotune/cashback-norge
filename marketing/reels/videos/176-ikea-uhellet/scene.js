// 176 · IKEA Family replaces what you break. The terms are IKEA's own (script.json).
// Each plank: place in the shelf, size, then place and angle in the pile.
const PLANKS = [[-150, 0, 34, 640, -210, 262, 1.36], [150, 0, 34, 640, 170, 280, -1.44], [0, -305, 334, 34, -90, 168, .5], [0, -100, 300, 28, 110, 196, -.42], [0, 105, 300, 28, -130, 306, .1], [0, 305, 334, 34, 60, 306, -.06]];
function hylle(x, y, s, rot, k, t, {face = 1, happy = 0, col = '#ffe2ae'} = {}) {
  layer(x, y, () => {
    if (k < .08) box(-150, -305, 300, 610, 0, '#d59a5b');
    for (const [a, b, w, h, c, d, r] of PLANKS) layer(mix(a, c, k), mix(b, d, k), () => { box(-w / 2, -h / 2, w, h, 6, col, C.ink, 12); }, r * k);
    if (face && k < .3) { eyes(0, -204, 56, 34, .5 * sin(t * 5)); path(happy ? 'M-34 -152 Q0 -112 34 -152Z' : 'M-24 -140 Q0 -164 24 -140', happy ? C.wine : null, C.ink, 9); }
    if (face && k > .7) { eyes(-10, 206, 52, 30, 0, {shut: -1}); }
  }, rot, s);
}
function skrue(x, y, s, rot) { layer(x, y, () => { path('M-15 -40 H15 L8 88 L0 112 L-8 88Z', '#c9d2e6', C.ink, 9); for (let i = 0; i < 5; i++) line(`M-15 ${-18 + i * 22} L15 ${-8 + i * 22}`, C.ink, 6); path('M-46 -70 H46 L30 -36 H-30Z', '#e3e8f3', C.ink, 10); line('M-20 -54 H20', C.ink, 9); }, rot, s); }
function skjold(x, y, s, rot, draw) { layer(x, y, () => { const d = 'M0 -290 Q120 -226 240 -236 Q256 110 0 310 Q-256 110 -240 -236 Q-120 -226 0 -290Z'; layer(12, 18, () => path(d, '#02051255')); path(d, '#1457e6', C.ink, 38); path(d, null, C.yellow, 18); draw?.(); }, rot, s); }
function kort(x, y, s, rot) { layer(x, y, () => { box(-170, -100, 360, 226, 26, '#02051255'); box(-180, -112, 360, 226, 26, '#1457e6', C.ink, 13); box(-174, -70, 348, 50, 0, C.yellow); flat('MEDLEM', -148, 22, 58, '#fff', {align: 'left', width: 300}); for (let i = 0; i < 4; i++) box(-148 + i * 76, 62, 54, 14, 6, '#9cc0ff'); }, rot, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const brk = .22, broke = at('hook', 1), bonk = at('hook', 5), why = at('why'), jam = at('why', 4), jam2 = at('why', 5), oops = at('oops'), fam = at('oops', 1), free = at('oops', 5), name = at('oops', 6), rule = at('rule'), w1 = at('rule', 4), w2 = at('rule', 8), fresh = at('rule', 12), gratis = at('rule', 13), card1 = at('card'), beep = at('card', 3), days = at('card', 7), ring14 = at('card', 10), fin = at('end'), screw = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 20, flash: .5}, {t: brk, power: 86, flash: .7}, {t: broke, power: 20}, {t: bonk, power: 60, flash: .4}, {t: why, power: 14, flash: .4}, {t: jam, power: 50}, {t: jam2, power: 56, flash: .3}, {t: oops, power: 14, flash: .4}, {t: fam, power: 26}, {t: free, power: 50, flash: .5}, {t: name, power: 40}, {t: rule, power: 14, flash: .4}, {t: w1, power: 24}, {t: w2, power: 24}, {t: fresh, power: 60, flash: .6}, {t: gratis, power: 30}, {t: card1, power: 14, flash: .4}, {t: beep, power: 30}, {t: days, power: 14, flash: .3}, {t: ring14, power: 40}, {t: fin, power: 24, flash: .5}, {t: screw, power: 36}],
    sfx: [[0, 'whoosh', 1], [brk, 'punch', 1.3], [brk, 'shatter', .7], [brk + .06, 'boom', .8], [bonk, 'punch', 1.1], [bonk + .02, 'boing', 1.1], [why, 'swing', .6], [jam, 'punch', 1.1], [jam + .02, 'pop', .9], [jam2, 'punch', 1.2], [oops, 'swing', .6], [fam, 'whoosh', .9], [free, 'ding', 1.1], [free, 'punch', .8], [name + .1, 'boing', 1], [rule, 'slide', .9], [w1, 'click', 1.4], [w2, 'click', 1.4], [fresh - .1, 'whoosh', 1], [fresh, 'bell', 1.1], [fresh, 'pop', 1.2], [gratis, 'kaching', 1], [card1, 'swing', .6], [beep, 'ding', 1.2], [days, 'swing', .6], [ring14, 'scratch', 1.1], [fin, 'boing', .9], [screw, 'coins', .8], [screw, 'pop', 1]],
    camera: t => t < why ? {zoom: 1.03 + .1 * exp(-6 * t) + .1 * exp(-6 * abs(t - brk)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // It was fine a second ago.
          const u = t - brk, off = u > 0, k = off ? 1 - exp(-15 * u) : 0; stage(t, off ? 'red' : 'sky', {floor: 1490});
          hylle(mix(640, 760, clamp(t / brk)), 1160, 1, off ? 0 : mix(.12, .62, clamp(t / brk) ** 2), k, t, {});
          const hit = t > bonk; hero({t, x: 310, y: 1160, s: 1.02, bulge: 1, look: hit ? 0 : .8, tilt: hit ? .16 * exp(-5 * (t - bonk)) * sin(t * 40) : .08 * sin(t * 13), rot: off ? -.05 : .1, feet: stand(), left: off ? [-190, -186, -.8] : [-170, 60, -.3], right: off ? [226, -150 + 14 * sin(t * 16), .7] : [276, -60, .5]});
          const v = clamp((t - bonk + .3) / .3); if (t > bonk - .3) layer(hit ? 330 + 420 * (t - bonk) : 330, hit ? 786 - 500 * (t - bonk) + 1900 * (t - bonk) ** 2 : mix(300, 786, v * v), () => box(-150, -18, 300, 36, 6, '#ffe2ae', C.ink, 12), hit ? 5 * (t - bonk) : .1);
          if (hit) for (let i = 0; i < 5; i++) { const a = t * 6 + i * tau / 5; star(330 + 190 * cos(a), 850 + 44 * sin(a), 40, C.yellow, a); }
          if (off) { spray(u, 720, 1330, 22, {speed: 1700, up: 700, draw: i => { if (i % 3) box(-26, -9, 52, 18, 4, '#ffe2ae', C.ink, 7); else skrue(0, 0, .5, i); }}); bang(u, 740, 1250, 480, C.yellow, .3); } vignette(.35);
        }],
        [why, () => {
          // Six months earlier in the same shelf's life.
          stage(t, 'orange', {floor: 1490}); box(150, 560, 780, 936, 0, '#fff7e5', C.ink, 16); path('M90 590 L540 330 L990 590Z', '#e9213f', C.ink, 17); box(354, 830, 372, 666, 10, '#3a2412', C.ink, 18); for (const m of [-1, 1]) { box(540 + m * 290 - 62, 900, 124, 150, 8, '#8fdcff', C.ink, 12); line(`M${540 + m * 290} 900 v150`, C.ink, 9); }
          const push = max(exp(-7 * max(0, t - jam)) * (t > jam), exp(-7 * max(0, t - jam2)) * (t > jam2)), wig = 12 * sin(t * 26);
          hero({t, x: 540 + wig * .5, y: 1128, s: .86, mad: 1, tilt: .07 * sin(t * 22), feet: stand(), left: [-196, 60, -.4], right: [196, 130, .4]});
          layer(540 + wig, 1268, () => { hylle(0, 0, 1.08 + .1 * push, PI / 2, 0, t, {face: 0}); eyes(0, -40, 64, 38, .6 * sin(t * 6), {shut: push > .3 ? -1 : 0}); path('M-26 40 Q0 12 26 40', null, C.ink, 10); }, .06 * sin(t * 21)); for (const m of [-1, 1]) paw(540 + wig + m * 196, 1172, -m * .4, .98);
          for (const j of [jam, jam2]) for (const m of [-1, 1]) bang(t - j, 540 + m * 230, 1230, 170, C.yellow, .24); if (t > jam) for (const m of [-1, 1]) line(`M${540 + m * 200} 1080 l${m * 40} -40 l${m * 6} -46 l${m * 40} -30`, C.ink, 9); vignette(.35);
        }],
        [oops, () => {
          const on = t > free; stage(t, on ? 'green' : 'violet', {floor: 1490}); const k = rise(t, fam, 14, 7), hop = 14 * sin(t * 5);
          if (t > fam - .06) skjold(735, 1080 + hop, 1.02 * k, .03 * sin(t * 4), () => { flat('OOPS!', 0, -60, 150, C.yellow, {width: 400}); flat('forsikring', 0, 46, 62, '#fff', {width: 350}); if (on) pill('GRATIS', 0, 156, 66, {bg: C.mint, s: rise(t, free)}); });
          for (const [j, a] of [[name - .22, .3], [name + .5, -.2]]) { const u = t - j; if (u < 0) continue; const hit = u > .24, v = u - .24; layer(hit ? 950 + 900 * v : mix(1250, 950, u / .24), hit ? 800 - 700 * v + 1900 * v * v : mix(540, 800, u / .24), () => box(-120, -17, 240, 34, 6, '#ffe2ae', C.ink, 11), a + 9 * u); bang(v, 960, 830, 120, C.yellow, .18); }
          hero({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, bulge: on && t < free + .4 ? 1 : 0, tilt: .07 * sin(t * 8), wink: pulse(t, name + .7, .18), feet: stand(), ...(on ? cheer(t, 196, 204) : {left: [-160, 80, -.2], right: [206, 10, .4]})}); vignette(.35);
        }],
        [rule, () => {
          // Bring the broken part, leave with a whole one.
          const won = t > fresh, k = won ? 1 - rise(t, fresh, 15, 8) : 1; stage(t, won ? 'green' : 'blue', {floor: 1490});
          for (const [i, [a, text]] of [[w1, 'På vei hjem'], [w2, 'Når du skrur']].entries()) card(735, 646 + i * 142, 560, 122, () => { flat(text, -40, 4, 64, C.ink, {width: 400}); if (t > a) layer(222, 0, () => { oval(0, 0, 38, 38, C.red, C.ink, 9); line('M-14 -14 L14 14 M14 -14 L-14 14', '#fff', 11); }, 0, rise(t, a)); }, {s: rise(t, a), rot: (i ? 1 : -1) * .015});
          hylle(735, won ? 1202 : 1190, .88, won ? .05 * sin(t * 8) : 0, k, t, {happy: 1}); if (won) for (let i = 0; i < 6; i++) star(735 + 270 * cos(i * 1.05 + t), 1200 + 290 * sin(i * 1.05 + t), 46 * (.6 + .4 * sin(t * 9 + i)), C.yellow, t);
          if (t > gratis) pill('0 kr', 735, 1420, 96, {bg: C.yellow, s: rise(t, gratis), rot: -.05}); party(t - fresh, 735, 1050);
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, bulge: won && t < fresh + .5 ? 1 : 0, tilt: won ? .07 * sin(t * 9) : -.1 + .03 * sin(t * 5), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-196, -70, -.7], right: [208, -70, .7]})}); vignette(.35);
        }],
        [card1, () => {
          const day = t > days - .05; stage(t, day ? 'teal' : 'pink', {floor: 1490});
          if (!day) { const ok = t > beep; layer(790, 1300, () => { box(-210, 0, 420, 190, 22, '#c9d2e6', C.ink, 14); path('M-160 0 L-120 -330 H150 L190 0Z', '#dfe6f2', C.ink, 14); box(-92, -296, 218, 150, 16, '#10172e', C.ink, 11); if (ok) line('M-30 -222 L6 -186 L68 -258', C.mint, 24); else flat('KORT?', 16, -218, 56, '#fff', {width: 190}); for (let i = 0; i < 6; i++) box(-86 + (i % 3) * 74, -116 + Math.floor(i / 3) * 44, 56, 30, 7, '#fff', C.ink, 6); }); if (ok) for (let i = 0; i < 3; i++) { const v = clamp((t - beep) * 2.4 - i * .25); if (v > 0 && v < 1) oval(790, 1080, 120 + 200 * v, 120 + 200 * v, null, C.mint, 14 * (1 - v)); } kort(mix(420, 640, ease(t, card1 + .1, beep)), mix(820, 900, ease(t, card1 + .1, beep)) + 10 * sin(t * 7), 1.05, mix(-.3, .12, ease(t, card1 + .1, beep))); }
          else almanac(735, 1070, 1.12 * rise(t, days), .03 * sin(t * 5), 'DAGER', 14, ease(t, ring14 - .05, ring14 + .25));
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), bulge: t > beep && t < beep + .35 ? 1 : 0, wink: pulse(t, ring14 + .5, .18), feet: stand(), left: [-160, 80, -.2], right: day ? [214, -40 + 10 * sin(t * 9), .4] : [mix(214, 250, ease(t, card1, beep)), -190, .4]}); vignette(.35);
        }],
        [fin, () => {
          // The leaning tower of shelf.
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), lean = .1 * sin(t * 3.2);
          layer(790, 1490 + inn, () => { hylle(0, -310, .98, .05, 0, t, {happy: 1}); }, .1 + lean * .6); if (t > screw) for (let i = 0; i < 16; i++) { const v = ((t - screw) * .8 + hash(i)) % 1; if ((t - screw) * .8 + hash(i) < 1.0 && v < hash(i)) continue; skrue(60 + 960 * hash(i + 9), mix(640, 1560, v * v), .52, t * 5 + i); }
          hero({t, x: 330, y: 1165 + inn, s: .98, look: .6, tilt: .07 * sin(t * 5.9), wink: pulse(t, fin + 1, .2), feet: stand(), left: [-206, -110 + 12 * sin(t * 9), -.6], right: [218, -170, .5], front: () => skrue(-206, -190 + 12 * sin(t * 9), 1.05, -.2)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'KRASJ!', 540, 356, 200, {fill: C.yellow, rot: -.03}); slam(t, broke, t < bonk - .05 ? 'Jeg ødela hylla' : 'Jeg ødela IKEA-hylla', 540, 504, 92); }],
        [why, () => { slam(t, why, 'DEN KOM IKKE INN', 540, 256, 116, {fill: C.yellow}); }],
        [oops, () => { slam(t, oops, 'IKEA FAMILY', 540, 380, 144, {fill: C.yellow}); slam(t, free, 'Gratis Oops-forsikring', 540, 508, 80); }],
        [rule, () => { slam(t, t < fresh ? rule : fresh, t < fresh ? 'NOE SOM KNAKK?' : 'DU FÅR NYTT!', 540, 380, 128, {fill: C.yellow}); slam(t, gratis, 'Helt gratis', 540, 506, 88); note('Ta med kvittering og den skadede delen'); }],
        [card1, () => { slam(t, t < days ? card1 : days, t < days ? 'BRUK KORTET' : '14 DAGER', 540, 380, 140, {fill: C.yellow}); slam(t, t < days ? beep : days, t < days ? 'når du betaler' : 'fra du får varen', 540, 508, 84); note('Ikke Gjenbruksbutikken eller målbestilte plater'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en som mister skruene', {size: 136, small: 78})],
      ]);
    },
  };
}});
