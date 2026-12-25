// 180 · A loan for popcorn. Card terms, rate and the DNB discount are in script.json.
function korn(x, y, r, i = 0) { layer(x, y, () => { for (const [a, b, q] of [[-.5, -.2, .62], [.45, -.35, .6], [.1, .45, .66]]) oval(a * r, b * r, q * r, q * r, '#fff3c4', C.ink, r * .16); oval(0, 0, r * .5, r * .46, '#fffdf4'); path(`M${-r * .16} ${r * .1} Q0 ${r * .34} ${r * .2} ${r * .06}`, null, '#e0a030', r * .16); }, i * 1.7); }
function popp(x, y, s, t, {mad = 0, boss = 0, happy = 0, look = 0, legs = 0, shades = 0} = {}) {
  layer(x, y, () => {
    if (legs) for (const m of [-1, 1]) line(`M${m * 60} 190 V270 h${m * 34}`, C.ink, 24);
    for (let i = 0; i < 15; i++) korn(-170 + (i % 8) * 49 + (i > 7 ? 24 : 0), -232 - (i > 7 ? 54 : 0) - 16 * hash(i) - 8 * abs(sin(t * 9 + i)), 46, i);
    path('M-206 -220 H206 L150 200 H-150Z', '#fff', C.ink, 16); for (const m of [-1, 0, 1]) path(`M${m * 138 - 34} -212 H${m * 138 + 34} L${m * 100 + 25} 192 H${m * 100 - 25}Z`, C.red); path('M-206 -220 H206 L150 200 H-150Z', null, C.ink, 16);
    if (shades) path('M-120 -110 H120 L104 -40 H22 L0 -76 L-22 -40 H-104Z', '#0b0f20', C.ink, 10); else eyes(0, -84, 74, 46, look, {mad});
    path(happy ? 'M-50 0 Q0 74 50 0Z' : 'M-46 34 Q0 -10 46 34', happy ? C.wine : null, C.ink, 13);
    if (boss) { path('M0 72 L-30 104 L0 190 L30 104Z', C.blue, C.ink, 10); for (const m of [-1, 1]) oval(m * 74, -84, 66, 66, '#dff4ff28', C.ink, 13); line('M-10 -84 H10', C.ink, 13); }
  }, 0, s);
}
function billett(x, y, s, rot, text = 'KINO', col = C.yellow) { layer(x, y, () => { path('M-170 -80 H170 V-26 A26 26 0 0 0 170 26 V80 H-170 V26 A26 26 0 0 0 -170 -26Z', col, C.ink, 13); ctx.save(); ctx.setLineDash([12, 14]); line('M96 -70 V70', C.ink, 7); ctx.restore(); flat(text, -26, 4, 84, C.ink, {width: 186}); star(132, 0, 26, C.ink); }, rot, s); }
function gavekort(x, y, s, rot, t, {face = 0} = {}) { layer(x, y, () => { box(-190, -112, 400, 250, 26, '#02051255'); box(-200, -126, 400, 250, 26, '#8c0c28', C.ink, 14); box(-194, -20, 388, 44, 0, C.yellow); box(-22, -120, 44, 238, 0, C.yellow); layer(0, -4, () => { for (const m of [-1, 1]) path(`M0 0 Q${m * 40} -78 ${m * 104} -54 Q${m * 116} 10 0 0Z`, C.yellow, C.ink, 11); oval(0, 0, 21, 21, '#ff9d1c', C.ink, 9); }); flat('KINO', -110, -76, 54, '#fff', {width: 130}); flat('GAVE', 110, 74, 50, '#fff', {width: 140}); if (face) eyes(0, -2, 0.01, 1); }, rot, s); }
const briller3d = tilt => onHead(() => { for (const [x, y, r, c] of [[-57, 26, 66, '#ff3048c8'], [100, 20, 62, '#2f6dffc8']]) box(x - r * 1.12, y - r * .84, r * 2.24, r * 1.68, 18, c, C.ink, 15); line('M8 22 H42', C.ink, 15); }, tilt);
turbo({score: 'turbo-2', build({at, duration}) {
  const loan = at('hook', 4), pop = at('hook', 8), idea = at('idea'), give = at('idea', 1), card1 = at('idea', 5), works = at('works'), tick = at('works', 3), corn = at('works', 5), cash = at('cash'), pct = at('cash', 3), dnb = at('dnb'), bank = at('dnb', 5), ten = at('dnb', 9), fin = at('end'), dark = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560,
    captionHide: [[0, idea], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: loan, power: 44}, {t: pop, power: 74, flash: .6}, {t: idea, power: 50, flash: .5}, {t: give, power: 24}, {t: card1, power: 44, flash: .4}, {t: works, power: 14, flash: .4}, {t: tick, power: 34}, {t: corn, power: 44}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: dnb, power: 14, flash: .4}, {t: bank, power: 24}, {t: ten, power: 60, flash: .6}, {t: fin, power: 24, flash: .5}, {t: dark, power: 20}, {t: bio, power: 14}],
    sfx: [[0, 'boom', .8], [0, 'pop', 1], [.35, 'pop', .7], [.6, 'pop', .8], [loan, 'press', 1], [loan, 'punch', .9], [pop - .1, 'pop', 1], [pop, 'boom', 1], [pop + .08, 'pop', 1.1], [pop + .2, 'pop', 1], [pop + .3, 'pop', .9], [idea, 'horn', .9], [give, 'whoosh', .9], [card1, 'bell', 1], [works, 'swing', .6], [tick, 'click', 1.5], [tick + .03, 'pop', 1], [corn, 'click', 1.5], [corn + .03, 'pop', 1.2], [cash, 'swing', .6], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [dnb, 'swing', .6], [bank, 'click', 1.4], [ten, 'kaching', 1.2], [ten, 'punch', 1], [fin, 'boing', .9], [dark, 'slide', .7], [bio, 'ding', .9]],
    camera: t => t < idea ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - pop)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The bank manager is a bucket.
          stage(t, t > pop ? 'orange' : 'violet', {floor: 1490}); const u = t - pop; popp(705, 1016 - 10 * abs(sin(t * 9)), 1.22, t, {mad: 1, boss: 1, look: -.8}); box(410, 1230, 720, 270, 18, '#7a3a14', C.ink, 17); box(380, 1196, 760, 64, 16, '#a4561c', C.ink, 15);
          card(715, 1372, 400, 120, () => flat('BANKSJEF', 0, 4, 62, C.ink, {width: 360}), {fill: C.yellow, r: 16});
          layer(560, 1168, () => { box(-120, -30, 250, 60, 8, C.paper, C.ink, 11); for (const y of [-10, 10]) line(`M-90 ${y} H40`, '#8c9bbd', 7); }, -.05); if (t > loan) stamp(t, loan, 'LÅN?', 560, 1150, 74, {rot: -.12, width: 200});
          hero({t, x: 215, y: 1230, s: .96, bulge: 1, look: .8, tilt: .06 * sin(t * 14), feet: [[-70, 262, -.4], [50, 262, .3]], left: [72 + 6 * sin(t * 22), -6, .5], right: [122 + 6 * sin(t * 22), -6, -.5]});
          if (u > 0) { spray(u, 715, 720, 40, {speed: 1700, up: 900, life: 2, draw: i => korn(0, 0, 40, i)}); bang(u, 715, 700, 360, C.yellow, .28); } vignette(.35);
        }],
        [idea, () => {
          // A present from me to me.
          const got = t > card1; stage(t, got ? 'pink' : 'red', {floor: 1490}); const k = ease(t, give, card1 + .1), bow = tilt => onHead(() => { for (const m of [-1, 1]) path(`M16 -178 Q${16 + m * 40} -256 ${16 + m * 112} -230 Q${16 + m * 124} -140 16 -178Z`, C.yellow, C.ink, 12); oval(16, -180, 24, 24, C.orange, C.ink, 10); }, tilt);
          hero({t, x: 250, y: 1170, s: .94, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, card1 + .4, .2), feet: stand(), left: [-180, 60, -.3], right: [k < .5 ? 220 : 200, k < .5 ? 10 : -100, .4]}); hero({t: t + .4, x: 830, y: 1170, s: .94, flip: -1, turn: .4, look: .8, bulge: got ? 1 : 0, tilt: .06 * sin(t * 8 + 1), feet: stand(), left: got ? [-206, -170, -.8] : [-180, 60, -.3], right: got ? [206, -40, .8] : [214, 10, .4], front: () => bow(.06 * sin(t * 8 + 1))});
          gavekort(mix(440, 620, k), 1140 - 220 * sin(k * PI) + 6 * sin(t * 8), .74, mix(-.1, .1, k) + .3 * sin(k * PI), t); if (got) for (let i = 0; i < 6; i++) star(620 + 250 * cos(i * 1.05 + t * 2), 1130 + 170 * sin(i * 1.05 + t * 2), 44, C.yellow, t); vignette(.35);
        }],
        [works, () => {
          stage(t, 'teal', {floor: 1490}); const b = rise(t, tick), c = rise(t, corn);
          const check = (x, y, a) => t > a && layer(x, y, () => { oval(0, 0, 58, 58, C.green, C.ink, 12); line('M-24 0 L-4 22 L30 -20', '#fff', 16); }, 0, rise(t, a + .1));
          if (t > tick - .06) billett(735, 740, 1.42 * b, -.06 + .04 * sin(t * 6), 'BILLETT'); check(990, 640, tick); if (t > corn - .06) popp(735, 1262, .94 * c, t, {happy: 1, look: .4 * sin(t * 4)}); check(960, 1000, corn);
          hero({t, x: 185, y: 1190, s: .85, turn: .4, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, corn + .5, .18), feet: stand(), left: [-160, 80, -.2], right: [214, t < corn ? -190 : -40, .4], front: () => layer(214, t < corn ? -230 : -80, () => gavekort(0, 0, .34, .1, t))}); vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)); gavekort(735, 1330 + inn - (won ? 30 * abs(sin(t * 7)) : 0), 1.12, .04 * sin(t * 6), t);
          if (won) { badge(735, 890, 262 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('6,4 %', 0, -30, 164, C.ink, {width: 430}); flat('tilbake', 0, 92, 74, C.ink); }); coins(t - pct, 735, 1150, 38); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [214, 10, .4]})}); vignette(.35);
        }],
        [dnb, () => {
          const won = t > ten; stage(t, won ? 'orange' : 'blue', {floor: 1490}); if (won) spray(t - ten, 715, 1000, 26, {speed: 1500, up: 900, draw: i => korn(0, 0, 34, i)});
          row(t, dnb, 715, 850, 'Via Sparebørsen', '6,4 %', {w: 610, size: 124}); row(t, won ? ten : bank, 715, 1130, 'Med DNB-kort', won ? '10 %' : '? %', {on: won, w: 610, size: 146}); if (t > ten + .3) pill('Velg én av dem', 715, 1340, 50, {bg: C.paper, s: rise(t, ten + .3)});
          hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < ten + .5 ? 1 : 0, feet: stand(), ...(won ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]})}); vignette(.35);
        }],
        [fin, () => {
          // Lights down, feet up.
          stage(t, 'night', {floor: null}); const inn = 500 * (1 - rise(t, fin, 13, 7)), fl = .5 + .5 * sin(t * 13) * sin(t * 7); path('M540 -100 L-300 1920 H1380Z', linear(540, 0, 540, 1700, '#8fdcff60', '#8fdcff08')); glow(540, 1050, 640, fl > .5 ? '#8fdcff80' : '#ffb0e080');
          for (const [x, c] of [[330, '#8c0c28'], [780, '#8c0c28']]) box(x - 210, 1010 + inn, 420, 600, [70, 70, 0, 0], c, C.ink, 17);
          hero({t, x: 330, y: 1190 + inn, s: .96, tilt: .05 * sin(t * 5.9), feet: null, left: [-170, 90, -.2], right: [120 - 40 * abs(sin(t * 7)), 60 - 90 * abs(sin(t * 7)), .2], front: () => briller3d(.05 * sin(t * 5.9))}); popp(780, 1180 + inn - 10 * abs(sin(t * 5.9)), .92, t, {happy: 1, shades: 1});
          for (let i = 0; i < 6; i++) { const x = -20 + i * 216; box(x - 100, 1430 + inn, 200, 700, [46, 46, 0, 0], '#5d061c', C.ink, 14); } party(t - dark, 540, 1100, {draw: i => korn(0, 0, 26, i)}); vignette(.45);
        }],
      ]);
    },
    overlay(t) {
      ad('Kinogavekort via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'LÅN TIL POPKORN?', 540, 360, 116, {fill: C.yellow, rot: -.02}); slam(t, loan + .2, 'Det koster jo skjorta', 540, 486, 82); }],
        [idea, () => { slam(t, idea, 'NEI!', 540, 356, 200, {fill: C.yellow}); slam(t, give, 'Gi deg selv et gavekort', 540, 504, 78); }],
        [works, () => { slam(t, works, 'KINOGAVEKORT', 540, 380, 124, {fill: C.yellow}); slam(t, tick, 'billetter og popkorn', 540, 504, 80); note('De aller fleste kinoer. Gyldig i 12 måneder'); }],
        [cash, () => { slam(t, cash, 'PENGER TILBAKE', 540, 380, 118, {fill: C.yellow}); slam(t, pct, '32 kr når du kjøper for 500', 540, 502, 68); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [dnb, () => { slam(t, dnb, 'HAR DU DNB-KORT?', 540, 380, 116, {fill: C.yellow}); slam(t, ten, '10 % rabatt', 540, 502, 92); note('Med rabattkoden fra DNB. Sjekket 24.12.2026'); }],
        [fin, () => outro(t, fin, bio, 'KOS DEG I MØRKET', 'Popkornet er med', {size: 112, small: 84})],
      ]);
    },
  };
}});
