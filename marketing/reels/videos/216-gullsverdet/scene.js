// 216 · A very expensive sword that does not exist. The bank's figures and advice are in script.json.
function sverd(x, y, s, rot, t, {shine = 1} = {}) {
  layer(x, y, () => {
    path('M-46 0 V-520 L0 -640 L46 -520 V0Z', '#ffd83b', C.ink, 16); path('M-46 0 V-520 L0 -640 V0Z', '#fff1a0'); line('M0 -590 V-20', '#d98a00', 9); path('M-46 0 V-520 L0 -640 L46 -520 V0Z', null, C.ink, 16);
    path('M-150 -20 Q-170 40 -120 44 H120 Q170 40 150 -20 Q60 14 0 10 Q-60 14 -150 -20Z', '#ff8a00', C.ink, 14); box(-30, 40, 60, 150, 14, '#7434e6', C.ink, 13); for (const q of [66, 104, 142]) line(`M-26 ${q + 14} L26 ${q - 10}`, C.yellow, 9); oval(0, 206, 40, 40, C.red, C.ink, 13); oval(0, 14, 26, 26, C.mint, C.ink, 10);
    if (shine) { const v = (t * .9) % 1; ctx.save(); const p = new Path2D('M-46 0 V-520 L0 -640 L46 -520 V0Z'); ctx.clip(p); path(`M-60 ${-640 * v + 60} L60 ${-640 * v - 30} V${-640 * v - 90} L-60 ${-640 * v}Z`, '#ffffffc0'); ctx.restore(); for (let i = 0; i < 4; i++) { const q = (t * 1.3 + i * .27) % 1; shout('*', [-70, 74, -56, 60][i], -520 + i * 140, 130 * sin(q * PI) + 1, {fill: '#fff', w: 12}); } }
  }, rot, s);
}
const nettbrett = (x, y, s, rot, draw, col = '#b8f5d6') => layer(x, y, () => { box(-290, -390, 600, 800, 60, '#02051260'); box(-300, -404, 600, 800, 60, C.red, C.ink, 16); ctx.save(); const p = new Path2D(); p.roundRect(-256, -350, 512, 692, 24); ctx.clip(p); box(-256, -350, 512, 692, 0, col); draw?.(); ctx.restore(); box(-256, -350, 512, 692, 24, null, C.ink, 11); }, rot, s);
const kort = (x, y, s, rot = 0) => layer(x, y, () => { box(-150, -95, 300, 190, 24, C.blue, C.ink, 13); box(-144, -60, 288, 42, 0, '#0a1a6b'); box(-116, 10, 60, 44, 8, C.yellow, C.ink, 7); flat('MITT', 60, 40, 48, '#fff'); }, rot, s);
const spill = (t) => { box(-256, -350, 512, 420, 0, '#8fdcff'); for (let i = 0; i < 4; i++) box(-256 + i * 128, 60 - 30 * (i % 2), 128, 360, 0, ['#4fb34a', '#3f9a3b'][i % 2]); for (let i = 0; i < 3; i++) box(((i * 220 - t * 60) % 700 + 700) % 700 - 360, -290 + 50 * i, 130, 40, 0, '#fff'); };
const unge = (t, p) => { const tl = p.tilt ?? 0; hero({t, feet: stand(), ...p, front: () => { p.front?.(); kidCap(t, tl); }}); };
turbo({score: 'turbo-2', build({at, duration}) {
  const sv = at('hook', 3), mitt = at('hook', 6), game = at('game'), bare = at('game', 3), dnb = at('dnb'), num = at('dnb', 3), lock = at('lock'), alle = at('lock', 4), card2 = at('card'), bort = at('card', 1), back = at('back'), be = at('back', 2), peng = at('back', 5), fin = at('end'), barn = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, game], [fin, duration]],
    hits: [{t: .02, power: 50, flash: .8}, {t: sv, power: 54, flash: .4}, {t: mitt, power: 60, flash: .4}, ...cuts(game, dnb, lock, card2, back), {t: bare, power: 50, flash: .3}, {t: num, power: 84, flash: .6}, {t: alle, power: 50, flash: .4}, {t: bort + .15, power: 50, flash: .3}, {t: peng, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: barn, power: 40}],
    sfx: [[0, 'bell', 1.2], [.02, 'punch', 1], [0, 'whoosh', .9], [sv, 'ding', 1.1], [mitt, 'horn', 1], [mitt, 'boom', .8], ...swings(game, dnb, lock, card2, back), [bare, 'boing', 1.1], [bare, 'shatter', .5], [num - .5, 'riser', .6], [num, 'boom', 1.2], [num, 'coins', 1], [lock + .2, 'click', 1.5], [alle, 'press', 1.2], [alle, 'ding', 1], [bort + .15, 'pop', 1.2], [bort + .15, 'slide', .9], [be, 'click', 1.6], [peng, 'kaching', 1.2], [peng + .1, 'coins', 1], [fin, 'boing', .9], [barn, 'bell', .8]],
    camera: t => t < game ? {zoom: 1.03 + .18 * exp(-6 * t) + .14 * exp(-6 * abs(t - mitt)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The knight, the sword and the one who paid.
          const on = t > mitt; stage(t, 'orange', {floor: 1490}); speedLines(t, .3, {x: 640, y: 900, hole: 470, color: '#fff6cf'}); const tl = .06 * sin(t * 6), ro = .1 + .07 * sin(t * 5); unge(t, {x: 700, y: 1200, s: .92, mad: 1, tilt: tl, left: [-190, 40, -.6], right: [170, -120, .2], front: () => {}}); layer(860, 1090, () => sverd(0, -140, 1, 0, t), ro); paw(866, 1100, 0, .92);
          hero({t, x: 230, y: 1180, s: .98, bulge: 1, look: on ? .2 : .8, tilt: .05 * sin(t * 20), feet: stand(), left: [-190, on ? -40 : -160, -.7], right: [212, on ? -20 : -160, .6]}); if (on) { kort(400, 1130, .82 * rise(t, mitt), -.16 + .05 * sin(t * 26)); for (let i = 0; i < 4; i++) { const v = (t * 1.6 + i / 4) % 1; oval(400 + 50 * sin(i * 3), 1040 - 200 * v, 20 + 30 * v, 20 + 30 * v, `rgba(20,30,60,${.5 * (1 - v)})`); } } vignette(.35);
        }],
        [game, () => { const on = t > bare; stage(t, on ? 'violet' : 'blue', {floor: 1490}); nettbrett(720, 1040, 1.02, .02 * sin(t * 5), () => { spill(t); layer(0, 0, () => sverd(0, 250, .72, .1 * sin(t * 4), t)); box(-200, -320, 400, 78, 30, C.ink); flat('SVERD +1', 0, -278, 56, C.yellow); }); buddy(t, 1e9, {bulge: on ? 1 : 0, mad: 0, right: [mix(150, 268, clamp((t - game) * 3)), -40 + (on ? 10 * sin(t * 40) : 0), .2], rot: .04}); if (on) { bang(t - bare, 430, 1160, 260, C.yellow); for (let i = 0; i < 5; i++) line(`M${430 + 60 * cos(i * 1.25)} ${1150 + 60 * sin(i * 1.25)} l${46 * cos(i * 1.25)} ${46 * sin(i * 1.25)}`, C.yellow, 13); } vignette(.35); }],
        [dnb, () => {
          const won = t > num, v = won ? 140000 : Math.round(roll(t, dnb, num, 0, 139000) / 1000) * 1000; stage(t, 'red', {floor: 1490}); if (won) speedLines(t, .4, {x: 700, y: 900, hole: 420}); card(690, 790, 700, 250, () => flat(v ? kr(v) : '0 kr', 0, 8, 160, C.red, {width: 630}), {s: rise(t, dnb) * (1 + wobble(t, num, .08)), rot: -.03}); for (let i = 0; i < 7; i++) { const a = dnb + i * .13; if (t > a) sverd(500 + i * 84, 1440 + 20 * thud(t, a), .56 * rise(t, a), .05 * sin(i * 7), t, {shine: i % 3 === 0}); } buddy(t, 1e9, {bulge: 1, left: [-190, -150, -.7], right: [206, -150, .7], tilt: .05 * sin(t * 30)}); vignette(.4);
        }],
        [lock, () => {
          const won = t > alle; stage(t, won ? 'green' : 'teal', {floor: 1490}); nettbrett(725, 1040 + 700 * (1 - rise(t, lock, 13, 8)), 1, .02 * sin(t * 4), () => { layer(0, -140, () => { path(won ? 'M-80 0 V-70 C-80 -170 80 -170 80 -70 V0' : 'M-80 0 V-100 C-80 -200 80 -200 80 -100 V-70', null, C.ink, 54); path(won ? 'M-80 0 V-70 C-80 -170 80 -170 80 -70 V0' : 'M-80 0 V-100 C-80 -200 80 -200 80 -100 V-70', null, '#c9d2e6', 28); box(-125, -20, 250, 190, 30, C.yellow, C.ink, 15); oval(0, 60, 24, 24, C.ink); box(-10, 66, 20, 56, 8, C.ink); }, 0, 1 + wobble(t, alle, .1)); flat('Passord ved kjøp', 0, 116, 58, C.ink, {width: 460}); layer(0, 226, () => { box(-110, -52, 220, 104, 52, won ? C.green : '#a3adc2', C.ink, 12); oval(mix(-56, 56, ease(t, alle - .05, alle + .1)), 0, 42, 42, '#fff', C.ink, 10); }); }, '#eef2fb'); buddy(t, alle, {wink: alle + .3}); vignette(.35);
        }],
        [card2, () => { const k = ease(t, bort, bort + .22), won = t > bort + .15; stage(t, won ? 'violet' : 'blue', {floor: 1490}); nettbrett(735, 1000, .92, .02 * sin(t * 4), () => { flat('Betaling', 0, -260, 76, C.ink); box(-210, -190, 420, 250, 30, null, '#8c9bbd', 9); flat(won ? 'Tomt!' : '', 0, -60, 84, '#5d6a8c'); }, '#eef2fb'); kort(mix(735, 420, k), mix(940, 1080, k), mix(1.18, .95, k), mix(0, -.5, k)); buddy(t, bort + .15, {left: won ? [-190, -150, -.7] : [-160, 80, -.2], right: [mix(240, 214, k), mix(-120, -90, k), .2]}); vignette(.35); }],
        [back, () => {
          const on = t > be, won = t > peng; stage(t, won ? 'green' : 'orange', {floor: 1490}); refusjon(t, back, on, won); if (won) for (let i = 0; i < 12; i++) { const v = ((t - peng) * 1.5 + i / 12) % 1; layer(mix(735, 230, v), mix(1180, 1200, v) - 320 * sin(v * PI), () => coin(t * 9 + i, 44)); } buddy(t, peng, {wink: peng + .4, bulge: 0}); vignette(.35);
        }],
        [fin, () => {
          // Free, brown and just as dangerous.
          const inn = 500 * (1 - rise(t, fin)), b = i => 34 * abs(sin(t * 8 + i)); stage(t, 'pink', {floor: 1490}); const pappsverd = (x, y, r) => layer(x, y, () => { path('M-34 0 V-300 L0 -370 L34 -300 V0Z', '#d59a5b', C.ink, 13); line('M-10 -290 V-30 M14 -270 V-60', '#a86b30', 6); box(-90, -14, 180, 40, 10, '#b97a3d', C.ink, 12); box(-20, 20, 40, 90, 8, '#a86b30', C.ink, 11); }, r); const h = sin(t * 8); pappsverd(620, 1060 + inn, -.5 + .3 * h); pappsverd(470, 1060 + inn, .5 - .3 * h); if (h > .9) bang(.1, 545, 900, 160, C.yellow); hero({t, x: 280, y: 1165 + inn - b(0), s: .98, look: .7, turn: .3, tilt: .06 * sin(t * 8), wink: pulse(t, barn + .4, .2), feet: stand(), left: [-190, -60, -.7], right: [196, -50, .3], front: () => onHead(() => { path('M-150 -100 L-120 -230 L-40 -150 L30 -260 L100 -150 L180 -230 L200 -100 Q20 -170 -150 -100Z', '#d59a5b', C.ink, 13); }, .06 * sin(t * 8))}); unge(t, {x: 830, y: 1220 + inn - b(1), s: .8, flip: -1, mad: 1, tilt: .07 * sin(t * 8), left: [-190, -60, -.7], right: [230, -100, .3]}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'UNGEN KJØPTE', 540, 346, 126, {fill: C.yellow, rot: -.02}); slam(t, t < mitt ? -.3 : mitt, t < mitt ? 'et gullsverd' : 'Med MITT kort!', 540, 472, 96); }],
        [game, () => { slam(t, game, 'DET FINNES IKKE', 540, 370, 114, {fill: C.yellow}); slam(t, bare, 'Bare i et spill', 540, 490, 90); }],
        [dnb, () => { slam(t, dnb, 'ETT BARN', 540, 370, 160, {fill: C.yellow}); slam(t, num, 'brukte så mye', 540, 502, 90); note('Kilde: DNB, august 2025'); }],
        [lock, () => { slam(t, lock, 'SLÅ PÅ PASSORD', 540, 370, 116, {fill: C.yellow}); slam(t, alle, 'for ALLE kjøp', 540, 490, 92); }],
        [card2, () => { slam(t, card2, 'TA BORT KORTET', 540, 370, 114, {fill: C.yellow}); slam(t, bort + .15, 'etter kjøpet', 540, 490, 92); }],
        [back, () => { slam(t, back, 'FOR SENT?', 540, 370, 150, {fill: C.yellow}); slam(t, be, 'Søk om refusjon', 540, 500, 90); note('Butikken avgjør om du får pengene'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en med barn og nettbrett', {size: 142, small: 68})],
      ]);
    },
  };
}});
// The refund request, before and after the tap.
function refusjon(t, from, on, won) { phone(735, 1040 + 700 * (1 - rise(t, from, 13, 8)), 1.02, .02 * sin(t * 4), () => { flat('Kjøp', 0, -290, 72, C.ink); box(-210, -230, 420, 250, 28, '#fff', C.ink, 10); layer(-160, -70, () => sverd(0, 56, .24, .2, t, {shine: 0})); flat('Gullsverd', 60, -140, 50, C.ink, {width: 240}); flat('999 kr', 60, -70, 64, C.red, {width: 240}); box(-210, 100, 420, 130, 34, on ? '#0a9a5f' : C.blue, C.ink, 12); flat(won ? 'Sendt!' : 'Be om refusjon', 0, 168, 54, '#fff', {width: 380}); }); }
