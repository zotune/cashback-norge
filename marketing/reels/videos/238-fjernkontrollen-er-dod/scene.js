// 238 · A medical drama for the living room. The rate is Sparebørsen's ordinary one (script.json).
// Centred on x, y. dod: crossed-out eyes. luke: 1 shows the batteries.
function fjern(x, y, s, rot, t, {dod = 0, look = 0, glad = 0, luke = 0, vri = 0, bein = 0} = {}) {
  layer(x, y, () => {
    if (bein) for (const o of [0, PI]) { const p = t * 19 + o; line(`M${o ? 50 : -50} 330 L${(o ? 50 : -50) + 66 * cos(p)} ${410 - 40 * max(0, sin(p))}`, C.ink, 30); path(`M${(o ? 50 : -50) + 66 * cos(p) - 32} ${424 - 40 * max(0, sin(p))} h82 q8 -36 -36 -40 h-46Z`, C.yellow, C.ink, 10); }
    box(-140, -360, 280, 720, 66, '#2b3350', C.ink, 18); line('M-104 -300 V280', '#ffffff30', 13); oval(0, -304, 34, 34, C.red, C.ink, 10);
    if (dod) { for (const m of [-1, 1]) line(`M${m * 58 - 30} -232 l60 60 M${m * 58 + 30} -232 l-60 60`, '#fff', 17); path('M-44 -106 Q0 -138 44 -106', null, '#fff', 13); path('M10 -118 Q20 -60 44 -70 Q62 -80 46 -112Z', '#ff6f80', C.ink, 8); } else { eyes(0, -200, 58, 38, look, {shut: 0}); path(glad ? 'M-46 -128 Q0 -72 46 -128Z' : 'M-34 -112 Q0 -90 34 -112', glad ? '#ff6f80' : null, glad ? C.ink : '#fff', 11); }
    if (luke) { box(-104, -40, 208, 330, 26, '#10172e', C.ink, 13); for (const m of [-1, 1]) layer(m * 50, 124, () => { box(-38, -130, 76, 260, 14, m > 0 ? C.yellow : C.mint, C.ink, 11); box(-20, -152, 40, 26, 6, '#c9d2e6', C.ink, 8); for (let i = 0; i < 4; i++) line(`M${-30 + ((vri * 40 + i * 20) % 76)} -110 V110`, '#00000030', 9); flat(m > 0 ? '+' : '−', 0, -80, 62); }, 0); } else for (let i = 0; i < 9; i++) oval(-62 + (i % 3) * 62, 10 + ((i / 3) | 0) * 72, 23, 23, ['#8c9bbd', '#c9d2e6', '#8c9bbd', C.blue, C.yellow, C.green, '#c9d2e6', '#8c9bbd', '#c9d2e6'][i], C.ink, 8);
  }, rot, s);
}
const elektrode = (x, y, rot) => layer(x, y, () => { box(-70, -30, 140, 64, 18, '#c9d2e6', C.ink, 13); box(-34, -92, 68, 74, 16, C.red, C.ink, 12); }, rot);
// A heart monitor; liv: the line has a beat.
const monitor = (x, y, s, t, liv) => layer(x, y, () => { box(-210, -160, 420, 300, 30, '#c9d2e6', C.ink, 16); box(-180, -130, 360, 220, 16, '#04261d', C.ink, 11); ctx.save(); const p = new Path2D(); p.roundRect(-180, -130, 360, 220, 16); ctx.clip(p); let d = ''; for (let i = 0; i <= 60; i++) { const q = i / 60, v = ((q * 2 - t * 1.4) % 1 + 1) % 1, b = liv ? v < .08 ? -90 * v / .08 : v < .16 ? -90 + 150 * (v - .08) / .08 : v < .22 ? 60 - 60 * (v - .16) / .06 : 0 : 3 * sin(i * 3 + t * 30); d += (i ? 'L' : 'M') + (-180 + 360 * q) + ' ' + (-20 + b); } path(d, null, liv ? '#2ef29b' : C.red, 13); ctx.restore(); oval(-150, 114, 13, 13, liv ? C.green : C.red); }, 0, s);
const cella = (x, y, s, rot, t, {gammel = 0, look = 0, col = C.yellow, front} = {}) => layer(x, y, () => { for (const m of [-34, 34]) { line(`M${m} -20 V-2`, C.ink, 22); oval(m + 8, 0, 30, 15, C.ink); } box(-32, -372, 64, 44, 10, '#c9d2e6', C.ink, 11); box(-90, -336, 180, 320, 24, gammel ? '#8c9bbd' : col, C.ink, 15); box(-90, -336, 180, 70, [24, 24, 0, 0], '#1b2140', C.ink, 11); eyes(0, -196, 42, 29, look, {shut: gammel ? -1 : 0}); if (gammel) { path('M0 -150 C-26 -166 -60 -154 -74 -124 C-48 -122 -34 -88 0 -80 C34 -88 48 -122 74 -124 C60 -154 26 -166 0 -150Z', '#fff', C.ink, 9); line('M112 -140 V0', C.ink, 26); line('M112 -140 V0', '#a86b30', 11); path('M112 -140 q0 -34 -34 -30', null, C.ink, 22); } else path('M-26 -130 Q0 -96 26 -130Z', C.wine, C.ink, 9); front?.(); }, rot, s);
const legelue = tilt => onHead(() => { path('M-150 -96 C-160 -240 200 -250 190 -96 Q20 -150 -150 -96Z', '#5fd0c0', C.ink, 14); path('M-154 -104 Q20 -156 194 -104 V-74 Q20 -126 -154 -74Z', '#3aa596', C.ink, 9); }, tilt);
turbo({score: 'turbo-2', build({at, duration}) {
  const fj = at('hook', 1), dd = at('hook', 3), turn = at('turn'), bat = at('turn', 2), alle = at('turn', 3), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), old = at('old'), gratis = at('old', 5), fin = at('end'), lev = at('end', 1), tok = at('end', 4), bio = at('end', 10);
  return {
    captionY: 1560, captionHide: [[0, turn], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .9}, {t: fj, power: 40}, {t: dd, power: 70, flash: .6}, ...cuts(turn, cash, sum, old), {t: bat, power: 40}, {t: alle, power: 44, flash: .4}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: gratis, power: 50, flash: .4}, {t: fin, power: 30, flash: .6}, {t: lev, power: 50}, {t: tok, power: 50}],
    sfx: [[0, 'buzz', 1.2], [0, 'punch', 1], [.4, 'riser', .5], [fj, 'buzz', .9], [dd, 'buzz', 1.2], [dd, 'punch', 1.1], [dd + .2, 'bell', .8], ...swings(turn, cash, sum, old), [turn + .15, 'slide', 1], [bat, 'slide', 1], [bat + .2, 'slide', .9], [alle, 'ding', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [old + .2, 'pop', 1], [old + .5, 'pop', 1], [gratis, 'ding', 1.2], [fin, 'ding', 1], [lev, 'chirp', 1.1], [lev, 'boing', 1], [tok, 'slurp', 1.2], [tok + .1, 'boing', .9], [bio, 'ding', .9]],
    camera: t => t < turn ? {x: 540 + 8 * exp(-4 * t) * sin(t * 90), zoom: 1.03 + .18 * exp(-6 * t) + .16 * exp(-6 * abs(t - dd)), rot: .012 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Clear!
          const p = [.05, dd].findLast(a => t >= a) ?? -1, u = t - p, z = p >= 0 && u < .25 ? 1 : 0, hopp = z ? 90 * sin(PI * u / .25) : 0; stage(t, z ? 'orange' : 'teal', {floor: 1490}); monitor(850, 800, .92, t, 0); box(400, 1330, 690, 60, 22, '#fff', C.ink, 16); for (const m of [470, 1010]) { line(`M${m} 1390 V1470`, C.ink, 26); oval(m, 1480, 30, 30, '#39435f', C.ink, 11); } fjern(745, 1220 - hopp, .84, 1.48 + .06 * sin(t * 40) * z, t, {dod: 1}); if (z) for (let i = 0; i < 6; i++) line(`M${600 + i * 60} ${1090 - 20 * (i % 2)} l${20 * (i % 2 ? 1 : -1)} -50 l24 16 l${-14 * (i % 2 ? 1 : -1)} -56`, C.yellow, 13); const tl = .06 * sin(t * 16); hero({t, x: 250, y: 1130, s: .98, mad: t > dd + .3 ? 0 : 1, bulge: t > dd + .3 ? 1 : 0, look: .8, rot: .1, tilt: tl, feet: stand(26), left: [170, 40 - hopp * .5, .1], right: [330, 20 - hopp * .5, .1], front: () => { legelue(tl); elektrode(170, 78 - hopp * .5, 0); elektrode(330, 58 - hopp * .5, 0); }}); vignette(.35);
        }],
        [turn, () => { const v = t > bat ? 5 * (t - bat) : 0, on = t > alle; stage(t, on ? 'green' : 'violet', {floor: 1490}); fjern(740, 1080 + 500 * (1 - rise(t, turn)), 1.06, .02 * sin(t * 6), t, {dod: 1, luke: 1, vri: v}); paw(610 + 30 * sin(t * 12), 1250, .4, 1.3); paw(860 - 30 * sin(t * 12), 1250, -.4, 1.3); for (const m of [-1, 1]) path(`M${740 + m * 190} ${1140} q${m * 60} 60 0 130`, null, C.yellow, 15); buddy(t, 1e9, {mad: on ? 0 : 1, wink: alle + .2, look: .8, left: [-160, 80, -.2], right: [200, 40, .3], front: () => legelue(sway(t))}); vignette(.35); }],
        [cash, () => rateShot(t, cash, pct, 'red', '8 %', (inn, on) => { for (const [i, c] of [C.mint, C.yellow, '#ff9ccd'].entries()) cella(560 + i * 175, 1490 + inn - (on ? 60 * abs(sin(t * 9 + i)) : 0), .9, .05 * sin(t * 8 + i), t, {col: c, look: -.5}); }, {y: 790, r: 240})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Batterier', '400 kr', '32 kr')],
        [old, () => {
          // The retirement home for batteries.
          const on = t > gratis; stage(t, on ? 'green' : 'orange', {floor: 1490}); for (let i = 0; i < 8; i++) { const a = old + .15 + i * .3, q = clamp((t - a) / .45); if (q < 1) cella(mix(400, 800, q), 1490 - 480 * sin(q * PI * .62), .56, q * 4, t, {gammel: 1}); } path('M560 1060 H1040 L1000 1490 H600Z', C.green, C.ink, 17); box(530, 1010, 540, 76, 22, '#0a7a48', C.ink, 15); flat('BATTERIER', 800, 1190, 76, '#fff', {width: 380}); layer(800, 1340, () => { for (let i = 0; i < 3; i++) layer(0, 0, () => path('M-50 -56 L30 -66 L14 -92 L78 -58 L30 -10 L22 -38 L-44 -30Z', '#fff', C.ink, 7), i * tau / 3 + t); }, 0, .74); if (on) badge(900, 800, 140 * rise(t, gratis), .1, C.yellow, () => { flat('0 kr', 0, 0, 96); }); buddy(t, gratis, {wink: gratis + .5}); vignette(.35);
        }],
        [fin, () => {
          // The couch has been waiting for this.
          const on = t > tok, q = clamp((t - tok) / .4), inn = 400 * (1 - rise(t, fin)); stage(t, on ? 'red' : 'pink', {floor: 1490}); monitor(200, 760, .7, t, 1); couch(716, 1490 + inn, 1.2, .02 * sin(t * (on ? 26 : 5)), {face: () => { eyes(0, -130, 70, 40, on ? 0 : -.4 + .3 * sin(t * 4), {mad: on ? 1 : 0, shut: on && t > tok + .5 ? 1 : 0}); if (on) path(`M-90 -66 Q0 ${-10 - 24 * (1 - q)} 90 -66 Q0 ${20 - 40 * q} -90 -66Z`, C.wine, C.ink, 11); }}); if (q < 1) fjern(mix(700 + 60 * sin(t * 6), 730, q), mix(980 - 50 * abs(sin(t * 10)), 1200, q) + inn, mix(.62, .16, q), mix(.1 * sin(t * 12), 5, q), t, {glad: 1, bein: 1, look: -.4}); else for (let i = 0; i < 3; i++) shout('?', 560 + 170 * i, 880 - 24 * abs(sin(t * 5 + i)), 130, {fill: C.yellow, rot: .15 * sin(t * 4 + i)}); hero({t, x: 185, y: 1200 + inn, s: .88, bulge: on ? 1 : 0, look: .8, tilt: .07 * sin(t * (on ? 18 : 8)), wink: pulse(t, bio + .5, .2), feet: stand(), ...(on ? {left: [-190, -150, -.8], right: [196, -150, .8]} : cheer(t)), front: () => legelue(.07 * sin(t * (on ? 18 : 8)))}); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Batteriexperten via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HOLD UT!', 540, 366, 170, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Fjernkontrollen er død', 540, 494, 78); }],
        [turn, () => { slam(t, turn, 'VRI PÅ DEM!', 540, 370, 144, {fill: C.yellow}); slam(t, alle, 'Alle gjør det', 540, 498, 90); }],
        [cash, () => { slam(t, cash, 'NYE BATTERIER', 540, 370, 122, {fill: C.yellow}); slam(t, pct, '8 % tilbake', 540, 494, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '32 kr til deg', 540, 510, 90); note('Regneeksempel med 8 %'); }],
        [old, () => { slam(t, old, 'DE GAMLE?', 540, 370, 160, {fill: C.yellow}); slam(t, gratis, 'Lever dem gratis', 540, 500, 84); note('I butikker som selger samme type. Kilde: Sortere.no'); }],
        [fin, () => outro(t, fin, bio, 'DEN LEVER!', 'Men hvor er den nå?', {size: 146, small: 82})],
      ]);
    },
  };
}});
