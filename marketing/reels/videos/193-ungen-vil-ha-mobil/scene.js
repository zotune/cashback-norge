// 193 · A watch for the smallest one. Price, rate and features are in script.json.
const sloyfer = tilt => onHead(() => { for (const [x, y, m] of [[-128, -128, -1], [160, -126, 1]]) layer(x, y, () => { path('M0 0 L-62 -42 Q-78 0 -62 42Z', '#ff5f98', C.ink, 10); path('M0 0 L62 -42 Q78 0 62 42Z', '#ff5f98', C.ink, 10); oval(0, 0, 19, 19, C.yellow, C.ink, 8); }, m * .3); }, tilt);
const unge = (t, p) => hero({t, feet: stand(), ...p, front: () => { sloyfer(p.tilt ?? 0); p.front?.(); }});
// A watch lying flat. face() draws inside a 300 by 300 screen.
function klokka(x, y, s, rot, face, {col = '#ff5f98', screen = '#eef2fb'} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) { path(`M-104 ${m * 150} H104 L84 ${m * 400} Q0 ${m * 420} -84 ${m * 400}Z`, col, C.ink, 15); for (let i = 0; i < 3; i++) oval(0, m * (220 + i * 52), 13, 13, C.ink); } box(180, -52, 34, 104, 12, '#c9d2e6', C.ink, 10); box(-190, -190, 380, 380, 84, '#10172e', C.ink, 16);
    ctx.save(); const p = new Path2D(); p.roundRect(-152, -152, 304, 304, 52); ctx.clip(p); box(-152, -152, 304, 304, 0, screen); face?.(); ctx.restore();
  }, rot, s);
}
const smil = (t, happy = 1) => () => { eyes(0, -26, 64, 44, .4 * sin(t * 4)); path(happy ? 'M-56 56 Q0 122 56 56Z' : 'M-46 86 Q0 50 46 86', happy ? C.wine : null, C.ink, 11); };
const kontakt = (y, name, ok, k) => layer(0, y, () => { box(-290, -62, 580, 124, 26, ok ? '#fff' : '#ffe1e6', C.ink, 11); oval(-226, 0, 40, 40, ok ? C.yellow : '#8c9bbd', C.ink, 9); flat(name[0], -226, 2, 46, C.ink); flat(name, -164, 2, 56, C.ink, {align: 'left', width: 300}); oval(226, 0, 40, 40, ok ? C.green : C.red, C.ink, 9); line(ok ? 'M208 0 L222 16 L246 -14' : 'M212 -14 L240 14 M240 -14 L212 14', '#fff', 12); }, 0, k);
turbo({score: 'turbo-1', build({at, duration}) {
  const five = at('hook', 2), mob = at('hook', 7), idea = at('idea'), kl = at('idea', 3), safe = at('safe'), only = at('safe', 3), okd = at('safe', 7), gps = at('gps'), here = at('gps', 4), no = at('gps', 8), cash = at('cash'), pris = at('cash', 2), pct = at('cash', 6), abo = at('abo'), sub = at('abo', 6), fin = at('end'), all = at('end', 3), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, idea], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: five, power: 24}, {t: mob, power: 74, flash: .5}, ...cuts(idea, safe, gps, cash, abo), {t: kl, power: 60, flash: .6}, {t: only, power: 24}, {t: okd, power: 44, flash: .3}, {t: here, power: 44, flash: .3}, {t: no, power: 50, flash: .4}, {t: pris, power: 40}, {t: pct, power: 60, flash: .5}, {t: sub, power: 40}, {t: fin, power: 24, flash: .5}, {t: all, power: 40}],
    sfx: [[0, 'whoosh', 1], [.1, 'boing', .8], [five, 'pop', 1], [mob, 'horn', 1.1], [mob, 'boom', .8], ...swings(idea, safe, gps, cash, abo), [kl - .1, 'riser', .6], [kl, 'bell', 1.2], [only, 'pop', 1], [only + .25, 'pop', 1], [okd, 'buzz', .8], [okd, 'punch', .7], [here, 'ding', 1.1], [no, 'punch', 1], [no, 'scratch', .8], [pris, 'pop', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .8], [sub, 'click', 1.6], [fin, 'buzz', .9], [fin + .3, 'buzz', .9], [all, 'buzz', 1], [all, 'pop', 1.1], [bio, 'ding', .9]],
    camera: t => t < idea ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-6 * abs(t - mob)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The smallest one makes her case.
          const u = t - mob, roar = u > 0; stage(t, roar ? 'red' : 'pink', {floor: 1490}); if (roar) speedLines(t, .7 * exp(-1.6 * u) + .14, {x: 760, y: 1150, hole: 330}); hero({t, x: 290, y: 1140, s: 1.08, rot: roar ? -.1 * exp(-2 * u) - .04 : 0, turn: .5, look: .8, bulge: roar ? 1 : 0, tilt: roar ? .04 * sin(t * 24) : .06 * sin(t * 5), feet: stand(), left: [-190, roar ? -100 : 60, -.5], right: [200, roar ? -100 : 40, .5]});
          const til = .09 * sin(t * (roar ? 26 : 9)); unge(t, {x: 790, y: 1300 - (roar ? 40 * abs(sin(u * 9)) : 0), s: .62 * (1 + wobble(t, mob, .1)), mad: roar ? 1 : 0, look: -.6, tilt: til, left: [-190, roar ? -200 : 40, -.7], right: [190, roar ? -200 : 40, .7]}); const k = rise(t, five, 14, 8); if (t > five) layer(800, 860, () => { path('M-30 96 L-10 176 L60 92Z', '#fff', C.ink, 12); box(-190, -110, 380, 214, 60, '#fff', C.ink, 13); if (roar) { flat('MOBIL!', 0, 0, 100, C.red, {width: 320}); } else { box(-40, -80, 80, 150, 16, '#10172e', C.ink, 9); box(-30, -66, 60, 118, 8, '#8fdcff'); } box(-28, 84, 84, 30, 0, '#fff'); }, .03 * sin(t * 9), k * (1 + wobble(t, mob, .12))); vignette(.35);
        }],
        [idea, () => {
          const on = t > kl; stage(t, on ? 'orange' : 'violet', {floor: 1490}); if (on) for (let i = 0; i < 8; i++) star(700 + 370 * cos(i * .785 + t), 1010 + 370 * sin(i * .785 + t), 50 * (.6 + .4 * sin(t * 9 + i)), '#fff', t); klokka(700, on ? 1040 : 1040 - 1100 * (1 - ease(t, kl - .2, kl)), 1.1 * (1 + wobble(t, kl, .1)), .05 * sin(t * 5), smil(t)); if (t < kl - .2) shout('?', 700, 1040, 420, {rot: .1 * sin(t * 6)}); buddy(t, kl, {wink: kl + .5}); vignette(.3);
        }],
        [safe, () => {
          const bad = t > okd; stage(t, 'teal', {floor: 1490}); for (const [i, [n, a]] of [['Mamma', safe + .25], ['Bestefar', only], ['Ukjent', okd]].entries()) if (t > a - .05) layer(715, 800 + i * 160, () => kontakt(0, n, i < 2, rise(t, a)), i === 2 && bad ? wobble(t, okd, .1) : 0); const til = .08 * sin(t * 8); unge(t, {x: 185, y: 1240, s: .72, turn: .3, look: .8, tilt: til, wink: pulse(t, okd + .6, .18), left: [-160, 80, -.2], right: [220, bad ? -120 : 0, .4], front: () => { layer(196, bad ? -86 : 26, () => { box(-46, -46, 92, 92, 22, '#10172e', C.ink, 10); box(-32, -32, 64, 64, 14, C.mint); }, .3); }}); vignette(.35);
        }],
        [gps, () => {
          const nope = t > no; stage(t, nope ? 'violet' : 'green', {floor: 1490}); if (!nope) { card(715, 1040, 620, 700, () => { ctx.save(); const p = new Path2D(); p.roundRect(-300, -340, 600, 680, 30); ctx.clip(p); box(-300, -340, 600, 680, 0, '#c8f0cf'); for (const d of ['M-320 -120 H320', 'M-60 -360 V360', 'M-320 200 L320 60']) { line(d, '#8fb79a', 74); line(d, '#fff', 58); } box(-280, -310, 176, 120, 12, '#ffd9a0', '#c78a4a', 8); flat('SKOLE', -192, -250, 44, C.ink, {width: 150}); oval(-190, 60, 74, 60, '#8fdcff', '#4aa6d8', 8); ctx.restore(); const k = rise(t, here, 13, 7), y = t > here ? 0 : -60; for (let i = 0; i < 2; i++) { const v = (t * 1.2 + i / 2) % 1; oval(120, 70, 130 * v, 70 * v, null, `rgba(255,48,72,${1 - v})`, 12); } layer(120, 70 + y, () => { path('M0 0 C-40 -70 -84 -100 -84 -160 A84 84 0 0 1 84 -160 C84 -100 40 -70 0 0Z', C.red, C.ink, 13); oval(0, -160, 40, 40, '#fff', C.ink, 9); eyes(0, -160, 15, 11); }, 0, .9 + .5 * k * (t > here ? 1 : 0)); }, {s: rise(t, gps), rot: .02}); }
          else for (const [i, [c, d]] of [['#ff4a98', () => heart(0, 6, .38, 0, '#fff')], [C.blue, () => { path('M-44 30 V-40 H44 V20 H0 L-24 48 V20Z', '#fff', C.ink, 7); }], ['#7434e6', () => path('M-26 -40 L44 0 L-26 40Z', '#fff', C.ink, 7)], [C.orange, () => { oval(0, -16, 24, 24, '#fff', C.ink, 7); path('M-44 46 Q0 0 44 46Z', '#fff', C.ink, 7); }]].entries()) { const a = no + i * .07; layer(570 + (i % 2) * 290, 860 + Math.floor(i / 2) * 300, () => { box(-110, -110, 220, 220, 54, c, C.ink, 14); d(); if (t > a) { oval(0, 0, 146, 146, null, C.ink, 44); oval(0, 0, 146, 146, null, C.red, 26); line('M-100 -100 L100 100', C.ink, 44); line('M-100 -100 L100 100', C.red, 26); } }, .05 * sin(t * 5 + i), rise(t, no - .05)); }
          buddy(t, nope ? no : here, {wink: here + .5}); vignette(.3);
        }],
        [cash, () => { stage(t, 'blue', {floor: 1490}); row(t, pris - .15, 715, 850, 'Xplora XGO3', '1 890 kr', {w: 610, size: 126}); row(t, pct, 715, 1130, 'Du får 8 % tilbake', '151 kr', {on: true, w: 610, size: 146}); buddy(t, pct, {wink: pct + .5}); unge(t, {x: 470, y: 1400, s: .27, tilt: .1 * sin(t * 9), ...cheer(t, 200, 206)}); coins(t - pct, 715, 1100, 40); vignette(.35); }],
        [abo, () => {
          const on = t > sub; stage(t, on ? 'orange' : 'teal', {floor: 1490}); klokka(735, 1060, 1.02, .03 * sin(t * 5), () => { smil(t, on ? 1 : 0)(); }); layer(mix(1200, 735, on ? 1 : ease(t, sub - .35, sub)), 1330, () => { path('M-150 -96 H96 L150 -42 V96 H-150Z', '#fff', C.ink, 14); box(-100, -52, 116, 104, 16, C.yellow, C.ink, 10); line('M-42 -52 V52 M-100 0 H16', C.ink, 8); flat('SIM', 82, 26, 50, C.ink); }, .05 * sin(t * 6), 1 + wobble(t, sub, .1)); buddy(t, sub, {bulge: 0}); vignette(.3);
        }],
        [fin, () => {
          // Be careful what you wish for.
          stage(t, 'red', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), n = min(9, 2 + Math.floor(max(0, t - fin) * 5)); const hop = 20 * sin(t * 60) * (sin(t * 7) > -.2 ? 1 : 0); for (let i = 0; i < n; i++) { const a = fin + i * .2 - .3; layer([790, 640, 910, 250, 950, 900, 160, 700, 520][i], [770, 900, 1010, 740, 650, 1180, 890, 1060, 760][i] - 30, () => { box(-124, -58, 248, 116, 44, i % 2 ? C.mint : '#fff', C.ink, 11); path('M-60 52 L-84 96 L-20 54Z', i % 2 ? C.mint : '#fff', C.ink, 10); flat(['Hei!', 'Hallo!', 'Hei!', 'Er du der?', 'Hei!', 'Mamma?', 'Hei!', 'Igjen!', 'Pappa?'][i], 0, 2, 54, C.ink, {width: 210}); }, .06 * sin(t * 6 + i), .9 * rise(t, a)); }
          hero({t, x: 330 + hop * .3, y: 1190 + inn, s: .92, bulge: 1, look: .6, tilt: .06 * sin(t * 20), feet: stand(), left: [-150, -170, .5], right: [214, 10, .3]}); layer(560 + hop, 1240 + inn, () => { box(-64, -112, 128, 214, 24, '#10172e', C.ink, 12); box(-52, -96, 104, 180, 12, C.mint); flat('9+', 0, 0, 62, C.ink); }, .12 + hop * .01); unge(t, {x: 880, y: 1370 + inn, s: .42, look: -.7, tilt: .1 * sin(t * 8), left: [-190, -80, -.6], right: [150, 60, .3], front: () => { sloyfer(.1 * sin(t * 8)); layer(-170, -40, () => { box(-52, -52, 104, 104, 24, '#10172e', C.ink, 12); box(-36, -36, 72, 72, 14, C.mint); }, -.3); }}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Xplora via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'JEG VIL HA MOBIL!', 540, 356, 116, {fill: C.yellow, rot: -.02}); slam(t, five, 'Hun er fem år', 540, 484, 96); }],
        [idea, () => { slam(t, idea, 'HVA MED EN', 540, 370, 144, {fill: C.yellow}); slam(t, kl, 'klokke i stedet?', 540, 500, 94); }],
        [safe, () => { slam(t, safe, 'HVEM KAN RINGE?', 540, 380, 120, {fill: C.yellow}); slam(t, okd, 'Bare de du godkjenner', 540, 504, 78); note('Kilde: xplora.no, desember 2026'); }],
        [gps, () => { slam(t, t < no ? gps : no, t < no ? 'HER ER HUN!' : 'IKKE NOE AV DETTE', 540, 380, t < no ? 144 : 108, {fill: C.yellow}); slam(t, t < no ? here : no, t < no ? 'Du ser det i appen' : 'Ingen sosiale medier', 540, 506, 82); }],
        [cash, () => { slam(t, cash, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, pct, '151 kr til deg', 540, 510, 90); note('Pris 25.12.2026. Via Sparebørsen når godkjent'); }],
        [abo, () => { slam(t, abo, 'MEN HUSK', 540, 370, 156, {fill: C.yellow}); slam(t, sub, 'Abonnement i tillegg', 540, 504, 82); }],
        [fin, () => outro(t, fin, bio, 'NÅ RINGER HUN', 'hele tiden!', {size: 122, small: 96})],
      ]);
    },
  };
}});
