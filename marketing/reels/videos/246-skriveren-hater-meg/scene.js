// 246 · The printer has opinions. The rate is Sparebørsen's ordinary one (script.json).
// Stands on y. ut: how much paper hangs out of the mouth.
function skriver(x, y, s, rot, t, {mad = 0, look = 0, ut = 0, shut = 0, tekst, krøll = 0, skjerm = 'NEI', lys = C.red} = {}) {
  layer(x, y, () => {
    layer(0, -420, () => { path('M-150 0 L-170 -230 H150 L170 0Z', '#fff', C.ink, 13); for (let i = 0; i < 4; i++) line(`M-120 ${-190 + i * 44} H${70 - i * 24}`, '#c3ccda', 9); }, .03 * sin(t * 9));
    box(-290, -430, 580, 330, 54, '#e3e8f3', C.ink, 18); box(-290, -430, 580, 92, [54, 54, 0, 0], '#c9d2e6', C.ink, 13); box(-248, -410, 220, 54, 14, '#10172e', C.ink, 8); flat(skjerm, -138, -382, 40, lys, {width: 200}); for (const [i, c] of [lys, C.yellow, C.mint].entries()) oval(90 + i * 62, -383, 20, 20, c, C.ink, 8);
    eyes(0, -262, 100, 56, look, {mad, shut}); box(-210, -186, 420, 56, 24, '#10172e', C.ink, 12);
    box(-330, -110, 660, 110, 26, '#8c9bbd', C.ink, 16); if (!ut) line('M-90 -54 H90', C.ink, 15);
    if (ut) { if (krøll) { let d = 'M-170 -150', b = ''; for (let i = 1; i <= 6; i++) { d += ` L${i % 2 ? -200 : -150} ${-150 + i * 44 * ut}`; b = ` L${i % 2 ? 150 : 200} ${-150 + i * 44 * ut}` + b; } path(d + b + ' L170 -150Z', '#fff', C.ink, 12); for (let i = 1; i < 6; i++) line(`M${i % 2 ? -196 : -146} ${-150 + i * 44 * ut} L${i % 2 ? 146 : 196} ${-150 + i * 44 * ut}`, '#c3ccda', 8); } else { path(`M-170 -158 H170 L186 ${-150 + 300 * ut} H-186Z`, '#fff', C.ink, 12); if (tekst && ut > .5) flat(tekst, 0, -150 + 180 * ut, 92, C.red, {width: 300}); } }
  }, rot, s);
}
// An ink cartridge with a mood. n: how full.
const patron = (x, y, s, rot, col, n, navn, {glad = 0, look = 0} = {}) => layer(x, y, () => { box(-76, -250, 152, 250, 20, '#fff', C.ink, 14); ctx.save(); const p = new Path2D(); p.roundRect(-68, -242, 136, 234, 14); ctx.clip(p); box(-76, -250 + 250 * (1 - n), 152, 260, 0, col); ctx.restore(); box(-34, -286, 68, 42, 8, '#8c9bbd', C.ink, 11); eyes(0, -158, 36, 25, look, {shut: n < .1 ? -1 : 0}); path(glad ? 'M-24 -106 Q0 -72 24 -106Z' : 'M-22 -88 Q0 -112 22 -88', glad ? C.wine : null, C.ink, 9); box(-64, -66, 128, 48, 10, '#fff', C.ink, 7); flat(navn, 0, -41, 32, C.ink, {width: 112}); }, rot, s);
const ark = (x, y, s, rot, text, col = C.red) => layer(x, y, () => { box(-92, -120, 184, 240, 8, '#fff', C.ink, 11); if (text) flat(text, 0, 4, 80, col, {width: 156}); else for (let i = 0; i < 4; i++) line(`M-58 ${-66 + i * 42} H${54 - 24 * (i % 2)}`, '#c3ccda', 10); }, rot, s);
turbo({score: 'turbo-1', build({at, duration}) {
  const hat = at('hook', 3), ink = at('ink'), bla = at('ink', 3), sv = at('ink', 7), tip = at('tip'), litt = at('tip', 2), tork = at('tip', 7), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), fin = at('end'), stopp = at('end', 3), bio = at('end', 5);
  return {
    captionY: 1560, captionHide: [[0, ink], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: hat, power: 56, flash: .4}, ...cuts(ink, tip, cash, sum), {t: bla, power: 40, flash: .3}, {t: sv, power: 30}, {t: litt, power: 24}, {t: tork, power: 36}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: stopp, power: 64, flash: .4}],
    sfx: [[0, 'growl', 1.1], [0, 'punch', 1.1], [.3, 'scratch', .9], [hat, 'buzz', 1], [hat, 'whoosh', .8], ...swings(ink, tip, cash, sum), [bla, 'boing', 1.1], [sv, 'buzz', .9], [litt, 'pop', 1], [tork, 'slurp', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'ding', 1.2], [stopp, 'scratch', 1.2], [stopp, 'buzz', 1.1], [bio, 'ding', .9]],
    camera: t => t < ink ? {zoom: 1.03 + .18 * exp(-6 * t) + .13 * exp(-6 * abs(t - hat)), rot: .014 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // It spits every page straight in the face.
          stage(t, 'red', {floor: 1490}); hero({t, x: 225, y: 1190, s: 1, bulge: 1, look: .8, tilt: -.1 + .06 * sin(t * 18), feet: stand(), left: [-170, -120 + 24 * sin(t * 16), -.6], right: [190, -80 - 24 * sin(t * 16), .6]});
          skriver(715, 1500, .9, .02 * sin(t * 26), t, {mad: 1, look: -.8, ut: .35 + .1 * sin(t * 20)});
          for (let i = 0; i < 6; i++) { const q = (t * 1.5 + i / 6 + .1) % 1; ark(mix(650, 60, q), mix(1360, 900, q) - 250 * sin(q * PI) - 60 * hash(i), .4 + .5 * q, -5 * q + i, i % 2 ? 'NEI!' : 'HA!'); }
          vignette(.35);
        }],
        [ink, () => {
          const on = t > bla, gr = t > sv; stage(t, 'violet', {floor: 1490}); skriver(735, 1080, .72, .02 * sin(t * 14), t, {mad: 1, look: -.4, skjerm: on ? 'BLÅTT!' : '…', lys: on ? '#6fb0ff' : C.red});
          patron(590, 1490, on ? .98 : 1.02, .04 * sin(t * 9), '#1b2140', 1, 'SVART', {glad: 0, look: .8}); patron(840, 1490, 1.12 + (on ? .08 * abs(sin(t * 12)) : 0), .05 * sin(t * 12), C.blue, .06, 'BLÅTT', {look: -.7});
          buddy(t, 1e9, {bulge: gr ? 0 : on ? 1 : 0, mad: gr ? 1 : 0, left: [-190, -90 + 20 * sin(t * 12), -.7], right: [206, -90 - 20 * sin(t * 12), .7]}); vignette(.35);
        }],
        [tip, () => {
          const on = t > tork; stage(t, 'green', {floor: 1490}); skriver(735, 1490, .94, .012 * sin(t * 9), t, {shut: 1, ut: t > litt ? .56 * rise(t, litt) : 0, skjerm: 'TAKK', lys: C.mint}); if (t > litt) heart(735, 1420, .3 * rise(t, litt + .1), .08 * sin(t * 7), C.blue); almanac(600, 860, .46, -.06, 'LITT', 'nå', 0); almanac(860, 860, .46, .06, 'IGJEN', 'snart', on ? ease(t, tork, tork + .3) : 0); buddy(t, tork, {wink: tork + .7}); vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'blue', '12 %', (inn, on) => { for (const [i, [c, n]] of [['#1b2140', 'SVART'], [C.blue, 'BLÅTT'], ['#ff4a98', 'ROSA'], [C.yellow, 'GULT']].entries()) patron(500 + i * 150, 1490 + inn - (on ? 34 * abs(sin(t * 9 + i)) : 0), .9, .05 * sin(t * 8 + i), c, on ? 1 : .3, n, {glad: on}); }, {y: 800, r: 240})],
        [sum, () => sumShot(t, sum, got, 'violet', 'Nytt blekk', '500 kr', '60 kr')],
        [fin, () => {
          const on = t > stopp, u = max(0, t - stopp), inn = 500 * (1 - rise(t, fin)); stage(t, on ? 'red' : 'green', {floor: 1490}); skriver(750, 1500 + inn, .98, on ? .03 * sin(t * 30) * exp(-1.4 * u) : .02 * sin(t * 9), t, {mad: on, shut: on ? 0 : 1, look: -.8, ut: on ? .5 + .3 * min(1, u * 2) : .5, krøll: on, skjerm: on ? 'STOPP' : 'KLAR', lys: on ? C.red : C.mint});
          if (on) spray(u, 720, 1000, 16, {speed: 900, up: 900, gravity: 1300, life: 3.2, seed: 12, draw: i => ark(0, 0, .42, i + t * 3)});
          hero({t, x: 230, y: 1180 + inn, s: .98, tilt: .06 * sin(t * 8), bulge: on && u < .8 ? 1 : 0, mad: on && u > .8 ? 1 : 0, look: .8, wink: pulse(t, fin + .4, .2), feet: stand(), ...(on ? {left: [-196, -110 + 24 * sin(t * 15), -.7], right: [200, -110 - 24 * sin(t * 15), .7]} : cheer(t, 210, 206))}); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      ad('Inkclub via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'SKRIVEREN', 540, 350, 160, {fill: C.yellow, rot: -.03}); slam(t, .06, 'hater meg!', 540, 494, 116); }],
        [ink, () => { slam(t, ink, 'VIL HA BLÅTT', 540, 370, 132, {fill: C.yellow}); slam(t, sv, 'for å skrive svart', 540, 496, 90); }],
        [tip, () => { slam(t, tip, 'SKRIV UT LITT', 540, 370, 130, {fill: C.yellow}); slam(t, tork, 'så tørker ikke blekket', 540, 494, 78); note('Blekk kan tørke når den står, skriver HP'); }],
        [cash, () => { slam(t, cash, 'NYTT BLEKK?', 540, 370, 140, {fill: C.yellow}); slam(t, pct, '12 % tilbake', 540, 498, 96); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '60 kr til deg', 540, 510, 90); note('Regneeksempel med 12 %'); }],
        [fin, () => outro(t, fin, bio, t < stopp ? 'DEN VIRKER!' : 'PAPIRSTOPP!', t < stopp ? 'Endelig!' : 'Selvfølgelig', {size: 124, small: 88})],
      ]);
    },
  };
}});
