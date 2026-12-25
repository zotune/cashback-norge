// 185 · One henhouse too many. Rate, count and freight limit are in script.json.
function hus(x, y, s, rot, t, {col = '#e9213f', tak = '#39435f', face = 0, hole = 1, wings = 0} = {}) {
  layer(x, y, () => {
    if (wings) for (const m of [-1, 1]) layer(m * 170, -190, () => path(`M0 40 Q${m * 60} -120 ${m * 230} -130 Q${m * 220} -60 ${m * 170} -40 Q${m * 180} 0 ${m * 120} 10 Q${m * 110} 50 0 60Z`, '#fff', C.ink, 13), m * .5 * sin(t * 20));
    for (const m of [-120, 120]) line(`M${m} -60 V0`, C.ink, 32); box(-170, -300, 340, 250, 10, col, C.ink, 15); for (const m of [-100, -34, 34, 100]) line(`M${m} -290 V-60`, '#0a102438', 8); path('M-220 -280 L0 -440 L220 -280Z', tak, C.ink, 16); if (hole) path('M-62 -56 V-150 A62 62 0 0 1 62 -150 V-56Z', '#1c0a10', C.ink, 12); line('M0 -52 L-150 6', '#a86b30', 24); if (face) { eyes(0, -240, 60, 36, .4 * sin(t * 5)); }
  }, rot, s);
}
function hone(x, y, s, rot, t, {scream = 0, flip = 1, body = 1, col = '#fff'} = {}) {
  layer(x, y, () => {
    const p = 8 * sin(t * 14); if (body) { for (const m of [-22, 26]) line(`M${m} 90 V150 m-22 14 L${m} 146 L${m + 22} 164`, C.orange, 12); path('M-120 -20 Q-190 -60 -176 -116 Q-120 -96 -84 -46Z', col, C.ink, 12); path('M-130 10 Q-130 112 0 112 Q120 112 116 -10 L96 -110 H24 Q10 -30 -130 10Z', col, C.ink, 14); path('M-70 20 Q-60 82 30 56 Q-10 40 -4 6Z', '#dfe7f7', C.ink, 10); }
    layer(66, -120 + p * .4, () => { path('M-34 -62 Q-44 -116 -12 -96 Q0 -134 20 -98 Q50 -112 38 -58Z', C.red, C.ink, 10); oval(0, 0, 66, 70, col, C.ink, 13); path(scream ? 'M50 -24 L118 -38 L66 0 L112 34 L48 24Z' : 'M56 -16 L116 4 L56 20Z', C.orange, C.ink, 9); path('M40 30 Q66 78 34 82 Q14 70 24 34Z', C.red, C.ink, 8); eyes(14, -16, 0.01, scream ? 26 : 20, .4); }, .1 * sin(t * 14));
  }, rot, s * flip, s);
}
const kam = tilt => onHead(() => path('M-66 -168 Q-92 -262 -26 -226 Q-14 -300 34 -232 Q84 -282 90 -168Z', C.red, C.ink, 13), tilt);
const FARGE = ['#e9213f', '#2f73ff', '#19c37d', '#ff8a00', '#7434e6', '#12a0ad', '#ff4a98'];
turbo({score: 'turbo-2', build({at, duration}) {
  const stands = at('hook', 1), house = at('hook', 4), why = at('why'), xl = at('why', 4), n47 = at('why', 7), cash = at('cash'), pct = at('cash', 4), sum = at('sum'), got = at('sum', 6), ship = at('ship'), free = at('ship', 6), fin = at('end'), hens = at('end', 4), bio = at('end', 8);
  const popup = house + .1;
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 40, flash: .8}, {t: popup, power: 64, flash: .5}, {t: why, power: 14, flash: .4}, {t: xl, power: 24}, {t: n47, power: 70, flash: .6}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: ship, power: 14, flash: .4}, {t: free, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: hens, power: 30}, {t: bio, power: 14}],
    sfx: [[0, 'boom', 1], [0, 'boing', .8], [.45, 'cluck', 1], [popup - .03, 'pop', 1.1], [popup, 'cluck', 1.5], [popup + .4, 'boing', .8], [why, 'swing', .6], ...[0, 1, 2, 3, 4, 5].map(i => [mix(xl, n47, i / 6), 'pop', .8]), [n47, 'punch', 1.2], [n47 + .1, 'cluck', 1.2], [cash, 'swing', .6], [cash + .25, 'cluck', .8], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [sum, 'swing', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [ship, 'whoosh', 1], [free, 'ding', 1.1], [free, 'pop', 1], [fin, 'boing', .9], [hens, 'cluck', 1.4], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - popup)), rot: .008 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // It does not go with the curtains.
          const u = t - popup, out = u > 0 ? rise(t, popup, 12, 8) : 0; rays(t, '#ff9d7a', '#ffae8f', {y: 1000, speed: .15}); box(-60, 1420, 1200, 600, 0, '#7a3a14', C.ink, 14); oval(560, 1520, 560, 90, '#8a6cff', C.ink, 12); oval(560, 1520, 440, 62, null, '#ffffff80', 8);
          box(60, 610, 250, 200, 10, '#a86b30', C.ink, 14); box(86, 636, 198, 148, 4, '#8fdcff', C.ink, 9); path('M86 784 L160 690 L214 750 L240 716 L284 784Z', C.green, C.ink, 8); layer(1010, 1430, () => { line('M0 0 V-560', C.ink, 24); path('M-96 -540 L-56 -700 H56 L96 -540Z', C.yellow, C.ink, 14); oval(0, 0, 80, 20, '#39435f', C.ink, 11); });
          const jolt = u > 0 ? .06 * exp(-4 * u) * sin(u * 30) : .02 * sin(t * 26) * (t > .4 ? 1 : 0); hus(700, 1500, 1.42, jolt, t); if (u > -.1) { ctx.save(); const p = new Path2D(); p.rect(612 - 260 * out, 900, 900, 540); ctx.clip(p); hone(690 - 60 * out, 1400 + 60 * (1 - out), .95 * out, -.1 + .1 * sin(t * 18), t, {scream: 1, flip: -1}); ctx.restore(); } else for (const m of [-26, 26]) { oval(700 + m, 1310, 17, abs(sin(t * 2.2)) > .12 ? 20 : 3, '#fff'); oval(695 + m, 1312, 8, 10, C.ink); }
          for (let i = 0; i < 12; i++) if (u > 0) { const v = u * (.5 + hash(i)), a = -PI * hash(i + 9); layer(640 + 560 * v * cos(a), 1180 + 460 * v * sin(a) + 260 * v * v, () => path('M0 -44 Q30 0 0 44 Q-30 0 0 -44Z', '#fff', C.ink, 7), t * 3 + i); }
          hero({t, x: 250, y: 1190 - (u > 0 ? 120 * abs(sin(u * 6)) * exp(-2 * u) : 0), s: 1, bulge: 1, look: .8, turn: .4, tilt: .06 * sin(t * 12), feet: stand(), left: u > 0 ? [-200, -160, -.8] : [-180, 60, -.4], right: u > 0 ? [180, -230, .4] : [190, 40 + 8 * sin(t * 18), .5]}); vignette(.35);
        }],
        [why, () => {
          // Just browsing.
          const n = t < xl ? 1 : t < n47 ? 1 + Math.floor(45 * clamp((t - xl) / (n47 - xl)) ** 1.4) : 47, all = t > n47; stage(t, all ? 'orange' : 'sky', {floor: n === 1 ? 1490 : null});
          if (n === 1) hus(745, 1490, 1.05, .03 * sin(t * 6), t, {col: C.blue, face: 1}); else for (let i = 0; i < n; i++) { const r = Math.floor(i / 8), c = i % 8, a = xl + (n47 - xl) * (i / 46) ** .714; hus(80 + c * 138 + (r % 2 ? 50 : 0) - 30, 830 + r * 146 - (all ? 14 * abs(sin(t * 9 + i)) : 0), .4 * (i ? rise(t, min(a, n47)) : 1), .03 * sin(t * 6 + i), t, {col: FARGE[i % 7]}); }
          if (all) badge(735, 1080, 262 * rise(t, n47), .05 * sin(t * 4), C.yellow, () => { flat('47', 0, -40, 230, C.ink, {width: 420}); flat('HØNSEHUS', 0, 100, 74, C.ink, {width: 400}); });
          hero({t, x: 250, y: 1190, s: .95, bulge: all ? 1 : 0, look: .8, turn: .3, tilt: .07 * sin(t * 8), feet: stand(), ...(all ? cheer(t, 206, 210) : {left: [-170, 60, -.3], right: [200, 0, .4]})}); vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)); hone(735, 1300 + inn - (won ? 30 * abs(sin(t * 9)) : 0), 1.08, .04 * sin(t * 9), t, {flip: -1, scream: won ? 1 : 0}); for (let i = 0; i < 4; i++) { const v = clamp((t - pct - i * .12) / .3); if (v > 0) layer(560 + i * 118, mix(1330, 1456, v), () => { oval(0, 0, 40, 50, '#ffc933', C.ink, 11); oval(-12, -16, 9, 14, '#fff6cf'); }, .2 * sin(i + t * 4), v); }
          if (won) { badge(735, 846, 240 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('5,6 %', 0, -30, 150, C.ink, {width: 400}); flat('tilbake', 0, 84, 68, C.ink); }); coins(t - pct, 735, 1100, 34); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [214, 10, .4]})}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490}); row(t, sum, 715, 850, 'Hønsehuset koster', '2 500 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Du får tilbake', '140 kr', {on: true, w: 610, size: 146}); hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]})}); coins(t - got, 715, 1100, 34); vignette(.35);
        }],
        [ship, () => {
          const won = t > free; stage(t, won ? 'orange' : 'sky', {floor: 1490}); const k = ease(t, ship, min(free, ship + .9)); hus(mix(1400, 735, k), mix(760, 1230, k) + 24 * sin(t * 6), 1.02, .06 * sin(t * 5), t, {wings: 1, face: 1, col: C.blue}); if (won) stamp(t, free, '0 KR FRAKT', 735, 1350, 92, {col: C.green, bg: '#eafff4', rot: -.05, width: 520});
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .9, tilt: -.06 + .06 * sin(t * 8), bulge: won && t < free + .4 ? 1 : 0, feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 60, -.2], right: [206, -190 + 16 * sin(t * 12), .5]})}); vignette(.35);
        }],
        [fin, () => {
          // Somebody has to live there.
          stage(t, 'green', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), h = rise(t, hens); layer(540, 1500 + inn, () => { for (const m of [-280, 280]) line(`M${m} -90 V0`, C.ink, 46); box(-380, -640, 760, 560, 16, '#e9213f', C.ink, 18); for (const m of [-280, -200, 200, 280]) line(`M${m} -620 V-96`, '#0a102438', 10); path('M-460 -600 L0 -810 L460 -600Z', '#39435f', C.ink, 18); path('M-230 -84 V-330 A230 230 0 0 1 230 -330 V-84Z', '#1c0a10', C.ink, 15); });
          ctx.save(); const p = new Path2D(); p.rect(-60, 0, 1200, 1416 + inn); ctx.clip(p); hero({t, x: 540, y: 1230 + inn - 10 * abs(sin(t * 6)), s: .86, look: .5 * sin(t * 2), tilt: .08 * sin(t * 6), wink: pulse(t, hens + .7, .2), feet: null, left: [-180, 40 + 30 * sin(t * 12), -.8], right: [180, 40 - 30 * sin(t * 12), .8], front: () => kam(.08 * sin(t * 6))}); ctx.restore(); box(290, 1410 + inn, 500, 30, 8, '#a86b30', C.ink, 12);
          if (t > hens - .06) { hone(160, 1290, .92 * h, .04 * sin(t * 10), t, {scream: sin(t * 7) > .5 ? 1 : 0}); hone(930, 1290, .92 * h, -.04 * sin(t * 10), t + .3, {flip: -1, col: '#ffc27a', scream: sin(t * 7 + 2) > .5 ? 1 : 0}); } party(t - hens, 540, 1050); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('vidaXL via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HØNSEHUS I STUA?!', 540, 356, 112, {fill: C.yellow, rot: -.02}); slam(t, popup, 'Hvem har kjøpt det?', 540, 480, 84); }],
        [why, () => { slam(t, why, 'JEG SKULLE BARE SE', 540, 370, 108, {fill: C.yellow}); slam(t, xl, 'hos vidaXL', 540, 494, 92); note('Treff på «hønsehus» 24.12.2026'); }],
        [cash, () => { slam(t, cash, 'PENGER TILBAKE', 540, 370, 118, {fill: C.yellow}); slam(t, pct, '5,6 % hos vidaXL', 540, 494, 86); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '140 kr til deg', 540, 506, 88); note('Regneeksempel med 5,6 %'); }],
        [ship, () => { slam(t, ship, 'GRATIS LEVERT', 540, 380, 128, {fill: C.yellow}); slam(t, free, 'over 1 149 kr', 540, 506, 88); }],
        [fin, () => outro(t, fin, bio, 'JEG FLYTTER INN', 'Nå mangler jeg bare høner', {size: 112, small: 70})],
      ]);
    },
  };
}});
