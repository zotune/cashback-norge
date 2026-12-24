// 141 · A flying saucer delivers. The fixed amount and its conditions are Sparebørsen's (script.json).
function pizza(x, y, s, rot, t, {face = false} = {}) {
  layer(x, y, () => {
    oval(10, 16, 236, 236, '#02051255'); oval(0, 0, 236, 236, '#d98a36', C.ink, 14); oval(0, 0, 196, 196, '#ffcf4a', '#e2622a', 14);
    for (const [u, v] of [[-100, -84], [66, -120], [130, 10], [-130, 50], [40, 122], [-30, 10]]) { oval(u, v, 42, 42, '#d9341f', C.ink, 9); oval(u - 11, v - 11, 11, 9, '#ff8a70'); }
    for (const [u, v, r] of [[-30, -130, .4], [110, 100, 2], [-70, 130, 1.2], [60, -30, 2.6]]) layer(u, v, () => oval(0, 0, 32, 15, '#14bd77', C.ink, 7), r);
    if (face) { eyes(0, -10, 58, 44, .4 * sin(t * 3)); path('M-50 56 Q0 122 50 56Z', C.wine, C.ink, 11); }
  }, rot, s);
}
function alien(x, y, s, t, {tilt = 0, up = 0, happy = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) { line(`M${m * 60} -150 Q${m * 90} -230 ${m * 128} ${-236 + 12 * sin(t * 9 + m)}`, C.ink, 16); oval(m * 128, -240 + 12 * sin(t * 9 + m), 24, 24, C.yellow, C.ink, 9); }
    for (const m of [-1, 1]) { const d = `M${m * 90} 110 Q${m * 190} ${120 - 80 * up} ${m * 196} ${90 - 210 * up + 18 * sin(t * 12 + m)}`; line(d, C.ink, 52); line(d, '#5ee05a', 30); oval(m * 196, 84 - 210 * up + 18 * sin(t * 12 + m), 36, 36, '#5ee05a', C.ink, 10); }
    path('M-110 60 C-130 220 130 220 110 60Z', '#7434e6', C.ink, 13);
    path('M0 100 C-110 90 -210 -10 -190 -90 C-170 -190 170 -190 190 -90 C210 -10 110 90 0 100Z', radial(-40, -90, 260, '#b7ff9a', '#5ee05a', '#1f9a3c'), C.ink, 14);
    if (happy) for (const m of [-1, 1]) path(`M${m * 86 - 44} -54 Q${m * 86} -104 ${m * 86 + 44} -54`, null, C.ink, 16);
    else for (const m of [-1, 1]) layer(m * 84, -56, () => { oval(0, 0, 60, 74, '#0a0f1f'); oval(-16, -26, 18, 22, '#fff'); }, m * -.35);
    path('M-38 32 Q0 70 38 32Z', '#1c4d22', C.ink, 9);
  }, tilt, s);
}
function ufo(x, y, s, rot, t, {beam = 0, len = 900, col = '#9dffb8', pilot = true} = {}) {
  layer(x, y, () => {
    if (beam) { const w = 210 + 10 * sin(t * 20), g = linear(0, 60, 0, 60 + len, col + 'd8', col + '22'); path(`M-150 60 H150 L${w + 120} ${60 + len} H${-w - 120}Z`, g); for (let i = 0; i < 5; i++) { const v = (t * 1.2 + i / 5) % 1; oval(0, 60 + len * (1 - v), mix(150, w + 110, 1 - v), 26, null, col, 9); } }
    path('M-170 -30 C-170 -250 170 -250 170 -30Z', '#bff0ffb0', C.ink, 13); if (pilot) alien(0, -74, .46, t); line('M-116 -110 Q-90 -170 -40 -184', '#ffffffd0', 15);
    path('M-390 20 C-300 -80 300 -80 390 20 C300 110 -300 110 -390 20Z', linear(-390, -60, 390, 80, '#e3e8f3', '#9fb0d6', '#5b6788'), C.ink, 16);
    for (let i = 0; i < 7; i++) { const u = (i - 3) * 104; oval(u, 28 - .05 * abs(u), 25, 25, (i + Math.floor(t * 9)) % 3 ? C.yellow : C.red, C.ink, 9); }
  }, rot, s);
}
function space(t, top = '#0b1036', low = '#3b1a80') { box(-200, -200, 1480, 2320, 0, down(0, 1500, top, low)); for (let i = 0; i < 60; i++) star(1200 * hash(i) - 60, 1400 * hash(i + 90), 7 + 13 * hash(i + 200) * (.6 + .4 * sin(t * 6 + i)), '#ffffffd0', i); }
function sushi(x, y, s, rot) { layer(x, y, () => { for (const u of [-120, 120]) { path(`M${u - 100} 10 C${u - 110} 90 ${u + 110} 90 ${u + 100} 10Z`, '#fffdf4', C.ink, 12); path(`M${u - 118} 14 C${u - 100} -76 ${u + 100} -76 ${u + 118} 14 C${u + 60} 40 ${u - 60} 40 ${u - 118} 14Z`, u < 0 ? '#ff7a45' : '#ff4a5e', C.ink, 12); for (let i = -1; i < 2; i++) line(`M${u + i * 52 - 12} -36 l22 48`, '#ffd2c0', 11); } }, rot, s); }
function kupong(x, y, s, rot, text) { layer(x, y, () => { path('M-230 -90 H230 V-28 A28 28 0 0 0 230 28 V90 H-230 V28 A28 28 0 0 0 -230 -28Z', '#ffe7ea', C.ink, 13); ctx.save(); ctx.setLineDash([18, 15]); line('M-120 -74 V74', C.red, 8); ctx.restore(); flat('%', -174, 4, 90, C.red); flat(text, 54, 4, 66, C.ink, {width: 300}); }, rot, s); }
turbo({score: 'turbo-2', build({at, duration}) {
  const saucer = at('hook', 2), pie = at('hook', 5), offer = at('offer'), pay = at('offer', 9), any = at('any'), raw = at('any', 7), baked = at('any', 9), how = at('how'), s1 = at('how', 2), s2 = at('how', 5), s3 = at('how', 7), code = at('code'), no = at('code', 3), stop = at('code', 5), fin = at('end'), bio = at('end', 4);
  return {
    captionY: 1560,
    captionHide: [[0, offer], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: saucer, power: 30, flash: .3}, {t: pie, power: 56, flash: .6}, {t: offer, power: 14, flash: .4}, {t: pay, power: 56, flash: .6}, {t: any, power: 14, flash: .4}, {t: raw, power: 30}, {t: baked, power: 30}, {t: how, power: 14, flash: .4}, ...[s1, s2, s3].map(v => ({t: v, power: 26})), {t: code, power: 14, flash: .4}, {t: no, power: 54, flash: .6}, {t: stop, power: 24}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'ufo', 1.3], [saucer, 'boom', .7], [pie - .3, 'ufo', .9], [pie, 'punch', 1.1], [pie + .05, 'horn', .7], [offer, 'swing', .7], [pay, 'coins', 1.2], [pay, 'punch', 1.1], [any, 'ufo', .9], [raw, 'pop', 1.1], [baked, 'pop', 1.1], [how, 'swing', .7], ...[s1, s2, s3].flatMap(v => [[v, 'click', 1.2], [v + .03, 'pop', .9]]), [code, 'whoosh', .9], [no - .1, 'swing', 1], [no, 'punch', 1.3], [no + .02, 'boom', .8], [stop, 'buzz', .8], [fin, 'ufo', .8], [fin, 'boing', .8], [bio, 'pop', 1]],
    camera: t => t < offer ? {zoom: 1.02 + .16 * exp(-5 * t), y: 960 - 20 * exp(-4 * t), rot: .015 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The pizza comes down while the mascot goes up.
          space(t); ground(1470, '#0f4d3a'); for (let i = 0; i < 6; i++) path(`M${i * 210 - 90} 1476 l60 -150 l60 150Z`, '#0a3a2c', C.ink, 10);
          const drop = clamp((t + .2) / (pie + .2)), landed = t > pie, y = mix(1230, 1130, ease(t, 0, pie)) + 14 * sin(t * 6);
          ufo(540 + 26 * sin(t * 3.4), 742 + 12 * sin(t * 6), .96, .05 * sin(t * 4), t, {beam: 1, len: 800});
          hero({t, x: 540 - 150 * (landed ? 0 : 1) * (1 - .3 * drop), y: landed ? 1200 : y, s: .82, rot: landed ? 0 : -.16 + .1 * sin(t * 5), tilt: .06 * sin(t * 9), bulge: landed ? 0 : 1, look: .6, wink: pulse(t, pie + .3, .14), feet: landed ? stand() : [[-70, 290 + 26 * sin(t * 14), .3], [60, 300 - 26 * sin(t * 14), -.3]], left: landed ? [-190, 60, -.3] : [-230, -140 + 40 * sin(t * 15), -1], right: landed ? [190, 60, .3] : [230, -100 - 40 * sin(t * 15), 1]});
          if (!landed) pizza(mix(700, 690, drop), mix(1040, 1270, drop) + 10 * sin(t * 8), .74, t * 2.6, t);
          else { pizza(540, 1310, .84, .05 * sin(t * 9), t, {face: true}); paw(382, 1270, .3, .95); paw(698, 1270, -.3, .95); bang(t - pie, 540, 1300, 320); }
          vignette(.5);
        }],
        [offer, () => {
          const won = t > pay; stage(t, won ? 'green' : 'violet');
          const inn = 500 * (1 - rise(t, offer));
          alien(760, 1080 + inn, 1.24, t, {tilt: .08 * sin(t * 6), up: won ? 1 : 0, happy: won});
          hero({t, x: 260, y: 1160 + inn, s: .88, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < pay + .4 ? 1 : 0, wink: pulse(t, pay + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [200, 70, .3]});
          pizza(500, 1310 + inn, .56, .05 * sin(t * 8), t, {face: true});
          if (won) for (let i = 0; i < 2; i++) coins(t - pay - i * .24, 640, 900, 30, {seed: 77 + i * 9});
          else card(790, 660, 420, 128, () => flat('NY HER?', 0, 4, 82, C.ink), {rot: .05, s: rise(t, offer + .1), r: 40});
          vignette();
        }],
        [any, () => {
          space(t, '#120a3a', '#7a1f6a'); ground(1500, '#26096e');
          for (const [x, on, col, k] of [[250, raw, '#ffb0f0', 0], [830, baked, '#9dffb8', 2]]) {
            const v = rise(t, any + k * .06, 13, 8), y = 720 - 500 * (1 - v) + 12 * sin(t * 5 + k);
            ufo(x, y, .56, .06 * sin(t * 4 + k), t + k, {beam: 1, len: 900, col});
            { const d = ease(t, any + .1 + k * .12, any + .4 + k * .12), yy = mix(790, 1060, d) + 16 * sin(t * 6 + k) - 50 * thud(t, on); if (d > 0) k ? pizza(x, yy, .7, .1 * sin(t * 6), t) : sushi(x, yy, .84, .06 * sin(t * 6)); if (t > on) card(x, 1330, 400, 150, () => flat('82,80 kr', 0, 4, 92, C.ink, {width: 370}), {s: rise(t, on), fill: C.yellow, rot: k ? .03 : -.03}); }
          }
          hero({t, x: 540, y: 1110, s: .6, look: t > baked - .2 ? .9 : t > raw - .2 ? -.9 : .9 * sin(t * 6), tilt: .07 * sin(t * 7), bulge: t > baked ? 0 : .8, wink: pulse(t, baked + .25, .14), feet: stand(), ...cheer(t, 120, 200)});
          if (t > baked) shout('=', 540, 1350, 150, {fill: C.mint, sx: rise(t, baked + .1)});
          vignette(.5);
        }],
        [how, () => {
          stage(t, 'blue');
          const inn = 500 * (1 - rise(t, how)), n = [s1, s2, s3].filter(v => t > v).length;
          phone(690, 1040 + inn, 1.02, .03 * sin(t * 5), () => {
            [['1', 'Sparebørsen', C.blue], ['2', 'Ny Wolt-bruker', '#12a0ad'], ['3', 'Bestill', '#0fae6b']].forEach(([k, w, col], i) => { const on = n > i, y = -190 + i * 210; box(-220, y - 84, 440, 168, 34, on ? col : '#d5dceb', C.ink, 11); oval(-152, y, 46, 46, '#fff', C.ink, 9); if (on) line(`M-174 ${y} l16 20 l32 -40`, C.green, 15); else flat(k, -152, y + 3, 58, C.ink); flat(w, 48, y + 3, 54, on ? '#fff' : '#7b89a6', {width: 290}); });
          });
          paw(520 + 20 * sin(t * 9), 1000 + (n - 1) * 200 + inn, .7, 1.4);
          hero({t, x: 220, y: 1180 + inn, s: .84, turn: .4, look: .8, tilt: .05 * sin(t * 7), wink: pulse(t, s3 + .2, .16), feet: stand(), left: [-170, 100, -.2], right: [226, -20, .4]});
          vignette();
        }],
        [code, () => {
          // Coupons as meteors.
          const hit = t > no, u = t - no; space(t, '#2a0716', '#a80f2c'); ground(1470, '#5d061c');
          const k = clamp((t - code + .1) / (no - code + .1));
          if (!hit) { const x = mix(1040, 740, pow(k, 1.4)), y = mix(600, 1010, pow(k, 1.4)); for (let i = 0; i < 5; i++) { const q = i * 58; oval(x + q * .8, y - q, 92 - i * 14, 92 - i * 14, ['#ffd83b', '#ff9d1c', '#ff6a00', '#ff3048', '#a80f2c'][i] + 'c0'); } kupong(x, y, .92, -.5 + .5 * k, 'KODE50'); }
          else { bang(u, 720, 1010, 330); for (const m of [-1, 1]) kupong(720 + m * 420 * u + 120, 1010 - 520 * u + 1300 * u * u, .5, m * 6 * u, 'KODE'); }
          const a = hit ? 1.25 : mix(.24, 1.25, ease(t, no - .13, no));
          hero({t, x: 350, y: 1160, s: .94, turn: .3, look: .8, mad: hit ? 0 : .8, rot: hit ? .1 * exp(-4 * u) : -.1, tilt: .05 * sin(t * 7), wink: pulse(t, no + .4, .16), feet: stand(), left: [-170, 60, -.4], right: [200, -70, a]});
          layer(350 + .94 * 200, 1160 - .94 * 70, () => { line('M0 60 V-120', C.ink, 42); line('M0 60 V-120', '#a4561c', 22); oval(0, -270, 160, 176, '#d59a5b', C.ink, 15); oval(0, -270, 118, 134, '#e4b070'); }, a); paw(350 + .94 * 200, 1160 - .94 * 70, a, 1);
          if (t > stop) stamp(t, stop, 'INGEN CASHBACK', 700, 1330, 72, {rot: -.08, width: 620});
          vignette(.5);
        }],
        [fin, () => {
          space(t, '#0b1036', '#5a1fc4'); ground(1470, '#0f4d3a');
          const inn = 400 * (1 - rise(t, fin, 14, 7)), hop = 20 * abs(sin(t * 6.4));
          ufo(540, 770 + 10 * sin(t * 5), .62, .05 * sin(t * 4), t, {beam: 1, len: 760, pilot: false});
          alien(830, 1240 + inn - hop, 1, t, {up: 1, happy: 1, tilt: .08 * sin(t * 6.4)});
          hero({t, x: 300, y: 1160 - hop + inn, s: .94, tilt: .07 * sin(t * 6.4), turn: .2, wink: pulse(t, fin + .7, .2), feet: stand(), left: [-216, -190 + 24 * sin(t * 13), -1], right: [190, 90, .3]});
          pizza(560, 1330 + inn - hop, .66, .06 * sin(t * 7), t, {face: true});
          vignette(.5);
        }],
      ]);
    },
    overlay(t) {
      ad('Wolt');
      cut(t, [
        [-1, () => { slam(t, -.4, 'EN UFO KOMMER', 540, 326, 124); slam(t, t < pie ? -.35 : pie, 'MED PIZZA!', 540, 458, 158, {fill: C.yellow, rot: -.02}); }],
        [offer, () => { slam(t, t < pay ? offer : pay, t < pay ? 'NY HOS WOLT?' : '82,80 KR', 540, 360, t < pay ? 128 : 184, {fill: t < pay ? C.paper : C.yellow}); if (t > pay) slam(t, pay + .15, 'tilbake til deg', 540, 496, 80); note('Bare din aller første Wolt-bruker · når kjøpet er godkjent'); }],
        [any, () => { slam(t, any, 'SAMME SUM', 540, 346, 148, {fill: C.yellow}); slam(t, any + .15, 'uansett hva du spiser', 540, 470, 76); }],
        [how, () => { slam(t, how, 'SÅNN GJØR DU', 540, 380, 126); }],
        [code, () => { slam(t, code, t < no ? 'ANDRE KODER?' : 'NEI TAKK!', 540, 380, 138, {fill: t < no ? C.paper : C.yellow}); note('Andre rabattkoder kan stoppe cashbacken'); }],
        [fin, () => outro(t, fin, bio, 'SULTEN?', '82,80 kr til nye kunder', {size: 170, small: 74})],
      ]);
    },
  };
}});
