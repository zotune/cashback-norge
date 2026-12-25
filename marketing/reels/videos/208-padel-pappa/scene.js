// 208 · Dad has a new hobby. The rate is Sparebørsen's ordinary one (script.json).
const racket = (x, y, s, rot, col = C.red) => layer(x, y, () => { line('M0 100 V230', C.ink, 52); line('M0 100 V226', '#2a2f45', 30); path('M-28 116 C-60 60 -130 30 -130 -70 C-130 -190 130 -190 130 -70 C130 30 60 60 28 116Z', col, C.ink, 15); path('M-96 -70 C-96 -150 96 -150 96 -70 C96 10 -96 10 -96 -70Z', '#ffffff30'); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) if (abs(i - 2) + abs(j - 1.5) < 3) oval(-72 + i * 36, -126 + j * 38, 10, 10, C.ink); }, rot, s);
const ball = (x, y, r, spin = 0) => layer(x, y, () => { oval(0, 0, r, r, '#d8f53a', C.ink, r * .2); path(`M${-r * .8} ${-r * .4} Q0 ${r * .1} ${r * .8} ${-r * .4}`, null, '#fff', r * .16); }, spin);
// Sweatband and moustache.
const pappahode = tilt => onHead(() => { path('M-168 -96 Q20 -168 210 -100 L212 -46 Q20 -112 -170 -42Z', '#fff', C.ink, 13); path('M-168 -74 Q20 -144 211 -78', null, C.red, 13); path('M22 88 Q-20 66 -72 92 Q-96 106 -116 88 Q-104 138 -56 136 Q0 136 22 110 Q46 136 100 132 Q150 132 160 84 Q138 102 114 88 Q62 64 22 88Z', '#4a2a16', C.ink, 9); }, tilt);
const pappa = (t, p) => { const tl = p.tilt ?? 0; hero({t, feet: stand(), ...p, front: () => { p.front?.(); pappahode(tl); }}); };
const bane = () => { box(-20, 560, 1120, 936, 0, '#1f6fd8'); for (let i = 0; i < 8; i++) line(`M${i * 160 - 20} 560 V1496`, '#0a2a86', 11); for (let j = 0; j < 6; j++) line(`M-20 ${640 + j * 160} H1100`, '#ffffff22', 7); line('M-20 560 H1100', C.ink, 18); };
const sko = (x, y, s, col = C.mint) => layer(x, y, () => { path('M-130 0 V-110 Q-90 -90 -50 -120 Q10 -50 110 -46 Q146 -40 140 0Z', col, C.ink, 13); box(-140, -14, 292, 32, 14, '#fff', C.ink, 11); line('M-40 -96 L-10 -112 M-14 -74 L16 -92', '#fff', 9); }, 0, s);
turbo({score: 'turbo-3', build({at, duration}) {
  const pad = at('hook', 5), gear = at('gear'), en = at('gear', 3), alt = at('gear', 7), pro = at('pro'), nes = at('pro', 5), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 8), fin = at('end'), isen = at('end', 3), bio = at('end', 9);
  return {
    captionY: 1560, captionHide: [[0, gear], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: pad, power: 60, flash: .4}, ...cuts(gear, pro, cash, sum), {t: en, power: 30}, {t: alt, power: 74, flash: .5}, {t: nes + .15, power: 64, flash: .5}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: isen, power: 44}],
    sfx: [[0, 'shatter', 1.1], [.02, 'punch', 1.2], [.3, 'horn', .6], [pad, 'pump', 1.1], [pad, 'punch', 1], ...swings(gear, pro, cash, sum), [en, 'pop', 1], [alt - .08, 'boom', 1.2], [alt + .1, 'shatter', .6], [nes - .1, 'swing', 1], [nes + .15, 'boing', 1.2], [nes + .15, 'punch', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'boing', .8], [isen, 'chirp', 1], [isen, 'splash', .6], [bio, 'ding', .9]],
    camera: t => t < gear ? {zoom: 1.04 + .24 * exp(-6 * t) + .16 * exp(-6 * abs(t - pad)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Straight through the glass wall.
          stage(t, 'sky', {floor: 1490}); bane(); let d = ''; for (let i = 0; i < 20; i++) { const a = i * tau / 20, r = (i % 2 ? 330 : 520) * (1 + .08 * hash(i)); d += (i ? 'L' : 'M') + (610 + r * cos(a)) + ' ' + (1010 + r * sin(a) * .95); } path(d + 'Z', '#ffa21f', '#fff', 20); path(d + 'Z', null, C.ink, 8); speedLines(t, .5 * exp(-1.4 * t) + .12, {x: 610, y: 980, hole: 440});
          const tl = .06 * sin(t * 9), hit = pulse(t, pad, .2); pappa(t, {x: 610, y: 1090, s: 1.24, mad: 1, look: -.3, tilt: tl, rot: .05 * sin(t * 6), feet: run(t, 13), left: [-230, 10, -.5], right: [240, -150 + 90 * hit, .4 + hit], front: () => racket(262, -270 + 90 * hit, .86, .35 + 1.1 * hit)});
          if (t < 1) for (let i = 0; i < 18; i++) { const a = i * .35, q = 300 + 1700 * t; layer(610 + q * cos(a), 1000 + q * sin(a) + 900 * t * t, () => path('M-30 -24 L34 -6 L-6 34Z', '#dff4ffd0', C.ink, 7), i + t * 9); }
          const k = clamp((t - pad) / .3); if (t > pad) ball(mix(840, 330, k), mix(760, 1180, k), 40 + 270 * k * k, t * 12); else ball(300 + 30 * sin(t * 8), 760 - 60 * abs(sin(t * 9)), 46, t * 8); hero({t, x: 175, y: 1290, s: .62, bulge: 1, look: .9, tilt: .05 * sin(t * 28), feet: stand(), left: [-190, -190 + 16 * sin(t * 20), -.7], right: [196, -190 - 16 * sin(t * 20), .7]}); vignette(.35);
        }],
        [gear, () => {
          const u = t - alt, fall = (i, y) => u < -.3 ? -900 : mix(-300, y, clamp((u + .3 - i * .035) / .22)); stage(t, u > 0 ? 'red' : 'violet', {floor: 1490}); if (u < -.05) almanac(735, 1040, 1.1 * rise(t, gear), .04 * sin(t * 5), 'SPILT', t > en ? '1' : '?');
          if (u > -.3) { box(470, fall(0, 1290), 540, 206, 44, '#1b2140', C.ink, 16); line(`M560 ${fall(0, 1290)} q180 -120 360 0`, C.ink, 22); flat('PRO', 740, fall(0, 1290) + 104, 110, C.yellow); for (const [i, [x, y, r, c]] of [[540, 1090, -.5, C.red], [680, 1010, -.18, C.yellow], [830, 1020, .16, C.mint], [950, 1110, .5, C.violet]].entries()) racket(x, fall(i + 1, y), .86, r, c); sko(600, fall(6, 1286), .8, C.mint); sko(870, fall(7, 1286), .8, C.orange); for (let i = 0; i < 9; i++) ball(480 + 68 * i, fall(8 + i, 1460 - 20 * (i % 2)), 32, i); }
          pappa(t, {x: 185, y: 1190, s: .88, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: 0, wink: pulse(t, alt + .4, .2), ...(u > 0 ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, -30, .4]})}); vignette(.35);
        }],
        [pro, () => {
          const hit = nes + .15, u = t - hit, tl = u > 0 ? .28 * exp(-3 * u) * cos(u * 18) + .12 : -.05; stage(t, u > 0 ? 'orange' : 'green', {floor: 1490}); path('M250 1490 V1400 H400 V1330 H680 V1400 H830 V1490Z', C.yellow, C.ink, 15); flat('1', 540, 1420, 100, C.ink); pappa(t, {x: 540, y: 1016, s: 1.06, look: u > 0 ? .9 : 0, bulge: u > 0 ? 1 : 0, mad: 0, tilt: tl, left: [-236, -100 + 10 * sin(t * 9), -.8], right: [236, -100 - 10 * sin(t * 9), .8], front: () => racket(-262, -210, .74, -.35)});
          const v = clamp((t - nes + .12) / .27); if (v > 0) { if (u < 0) ball(mix(1140, 640, v), mix(560, 830, v), 60, t * 20); else { ball(640 + 700 * u, 800 - 900 * u + 1500 * u * u, 60, t * 20); bang(u, 640, 830, 280, C.yellow); for (let i = 0; i < 5; i++) shout('*', 545 + 230 * cos(t * 5 + i * 1.257), 700 + 50 * sin(t * 5 + i * 1.257), 120, {fill: C.yellow, w: 18}); } } vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '4,9 %', inn => { racket(620, 1240 + inn, .92, -.2, C.red); racket(850, 1240 + inn, .92, .2, C.blue); for (const x of [560, 735, 910]) ball(x, 1452 + inn - 30 * abs(sin(t * 6 + x)), 36, t * 4); }, {front: () => pappahode(sway(t))})],
        [sum, () => sumShot(t, sum, got, 'blue', 'Racket og sko', '2 000 kr', '98 kr', {front: () => pappahode(sway(t))})],
        [fin, () => {
          // Out for the season.
          const on = t > isen, tl = .06 * sin(t * 6); stage(t, 'teal', {floor: 1490}); couch(560, 1490, 1.75, 0, {col: '#e9213f', hi: '#ff5f74'}); pappa(t, {x: 470, y: 1070, s: 1.06, tilt: tl, look: .3, bulge: on && t < isen + .6 ? 1 : 0, wink: pulse(t, bio + .3, .2), feet: [[-60, 280, -.2], [70, 240, 0]], left: [-220, on ? -120 : 90, -.5], right: [226, on ? -140 : 100, .5]});
          path('M560 1290 Q700 1230 800 1300', null, C.ink, 118); path('M560 1290 Q700 1230 800 1300', null, '#8a5a2c', 92); layer(846, 1300, () => sko(0, 34, .8, C.mint), -.2); const y = mix(700, 1200, clamp((t - isen + .16) / .16)); if (t > isen - .16) layer(690, y, () => { path('M-110 60 C-150 -60 -60 -90 0 -84 C70 -92 150 -60 112 60 Q0 96 -110 60Z', '#7fd4ff', C.ink, 14); box(-34, -132, 68, 52, 12, C.red, C.ink, 10); for (const [a, b] of [[-54, -10], [14, 10], [54, -26]]) box(a - 18, b - 18, 36, 34, 8, '#ffffffc0'); }, .05 * sin(t * 9)); racket(960, 1250, .8, .3 + .03 * sin(t * 4)); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Racketspesialisten via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'PAPPA SPILLER', 540, 346, 126, {fill: C.yellow, rot: -.02}); slam(t, pad - .1, 'PADEL!', 540, 480, 130); }],
        [gear, () => { slam(t, gear, t < alt ? 'SPILT ÉN GANG' : 'KJØPT ALT', 540, 370, t < alt ? 122 : 164, {fill: C.yellow}); }],
        [pro, () => { slam(t, pro, 'NESTEN PROFF', 540, 370, 130, {fill: C.yellow}); slam(t, nes + .15, 'Veldig nesten', 540, 496, 88); }],
        [cash, () => { slam(t, cash, 'PADEL-UTSTYR', 540, 370, 126, {fill: C.yellow}); slam(t, pct, '4,9 % tilbake', 540, 496, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '98 kr til pappa', 540, 510, 90); note('Regneeksempel med 4,9 %'); }],
        [fin, () => outro(t, fin, bio, 'AU, KNEET!', 'Én kamp til?', {size: 140, small: 88})],
      ]);
    },
  };
}});
