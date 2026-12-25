// 247 · There is something in the hallway, and it wants dinner. The rate is Sparebørsen's ordinary one (script.json).
const gj = '#7a4a22', gjm = '#5a3314';
// Stands on y. A heap of mud with a mouth.
function monster(x, y, s, t, {look = 0, gap = .6, arms = 1} = {}) {
  layer(x, y, () => {
    if (arms) for (const m of [-1, 1]) { const d = `M${m * 190} -330 Q${m * 330} ${-420 + 40 * sin(t * 9 + m)} ${m * 300} ${-600 + 50 * sin(t * 9 + m)}`; line(d, C.ink, 104); line(d, gj, 74); for (const a of [-.6, 0, .6]) layer(m * 300, -600 + 50 * sin(t * 9 + m), () => { line('M0 0 V-74', C.ink, 48); line('M0 0 V-74', gj, 24); }, a); }
    let d = 'M-290 0'; for (let i = 0; i <= 24; i++) { const a = PI + i * PI / 24, r = 1 + .06 * sin(i * 2.1 + t * 6); d += ` L${270 * r * cos(a)} ${-60 + 640 * r * sin(a) * .96}`; } path(d + ' L290 0Z', gj, C.ink, 18);
    for (const [a, b, r] of [[-150, -180, 38], [150, -240, 30], [90, -90, 44], [-60, -560, 24], [-180, -60, 26]]) oval(a, b, r, r * .8, gjm);
    for (const [i, a] of [-210, -120, 40, 170].entries()) { const q = (t * .9 + i / 4) % 1; oval(a, -260 + 260 * q, 17, 24, gj, C.ink, 8); }
    eyes(0, -440, 84, 58, look); path(`M-140 -330 Q0 ${-300 + 20 * gap} 140 -330 Q130 ${-330 + 220 * gap} 0 ${-330 + 230 * gap} Q-130 ${-330 + 220 * gap} -140 -330Z`, '#2a0c10', C.ink, 14); for (const m of [-70, 0, 70]) path(`M${m - 26} -318 h52 l-26 46Z`, '#fff', C.ink, 7);
  }, .03 * sin(t * 6), s);
}
const gang = () => { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#ffe2ae', '#ffc97a')); for (let i = 0; i < 9; i++) box(-100 + i * 150, -200, 14, 1700, 0, '#f0b45c80'); box(560, 640, 470, 850, 20, '#0a7f8c', C.ink, 18); box(604, 690, 382, 340, 14, '#12a0ad', C.ink, 10); oval(620, 1110, 28, 28, C.yellow, C.ink, 10); box(60, 720, 380, 34, 12, '#a86b30', C.ink, 11); for (const x of [120, 250, 380]) line(`M${x} 754 v40 q0 24 26 20`, C.ink, 15); box(-200, 1490, 1480, 700, 0, '#a86b30', C.ink, 14); };
const dress = (x, y, s, rot, {skitt = 0, col = '#e9213f'} = {}) => layer(x, y, () => { path('M-96 -500 H96 L236 -330 L170 -270 L120 -320 V-180 L140 0 H20 L0 -130 L-20 0 H-140 L-120 -180 V-320 L-170 -270 L-236 -330Z', col, C.ink, 17); path('M-80 -500 Q0 -610 80 -500 Q0 -450 -80 -500Z', '#8c0c28', C.ink, 12); line('M0 -470 V-170', C.yellow, 14); for (const m of [-1, 1]) { box(m * 78 - 58, -54, 116, 40, 8, '#ffffffd0', C.ink, 8); } if (skitt) for (const [a, b, r] of [[-60, -300, 44], [70, -390, 34], [60, -220, 40], [-80, -110, 36], [90, -90, 34], [-180, -320, 28]]) oval(a, b, r * skitt, r * .8 * skitt, gj, C.ink, 6); }, rot, s);
const flekker = k => { for (const [a, b, r] of [[-110, 60, 40], [80, 120, 46], [-40, 190, 36], [120, 10, 28], [-90, -170, 34], [140, -190, 40], [30, -260, 36], [-30, -40, 24]]) oval(a, b, r * k, r * .82 * k, gj, C.ink, 7); };
turbo({score: 'turbo-3', build({at, duration}) {
  const mo = at('hook', 4), kid = at('kid'), un = at('kid', 4), tip = at('tip'), ute = at('tip', 2), ikke = at('tip', 4), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), fin = at('end'), fire = at('end', 2), bio = at('end', 5);
  const unge = (t, x, y, s, k, more = {}) => { const tl = .07 * sin(t * 11); hero({t, x, y, s, tilt: tl, feet: stand(), front: () => { kidCap(t, tl); if (k) flekker(k); }, ...cheer(t, 200, 206), ...more}); };
  return {
    captionY: 1560, captionHide: [[0, kid], [fin, duration]],
    hits: [{t: .02, power: 64, flash: .8}, {t: mo, power: 60, flash: .4}, ...cuts(kid, tip, cash, sum), {t: un, power: 56, flash: .5}, {t: ute, power: 34}, {t: ikke, power: 46, flash: .3}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: fire, power: 66, flash: .3}],
    sfx: [[0, 'growl', 1.3], [0, 'punch', 1], [.4, 'splash', .8], [mo, 'growl', 1.1], [mo, 'boom', .8], ...swings(kid, tip, cash, sum), [un, 'splash', 1.1], [un, 'boing', 1.1], [ute, 'hose', 1], [ikke, 'buzz', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'ding', 1.2], [fire, 'splash', 1.3], [fire, 'boing', 1], [bio, 'ding', .9]],
    camera: t => t < kid ? {zoom: 1.03 + .18 * exp(-6 * t) + .14 * exp(-6 * abs(t - mo)), rot: .014 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          gang(); monster(720, 1500, 1.02, t, {look: -.7, gap: .7 + .3 * sin(t * 9)}); for (const [a, b, r] of [[420, 1580, 60], [560, 1640, 44], [320, 1620, 34]]) oval(a, b, r * 1.6, r * .5, gj, C.ink, 9); hero({t, x: 205, y: 1190, s: .96, bulge: 1, look: .8, tilt: -.12 + .06 * sin(t * 20), feet: stand(), left: [-180, -150 + 24 * sin(t * 18), -.8], right: [190, -110 - 24 * sin(t * 18), .7]}); vignette(.35);
        }],
        [kid, () => {
          const on = t > un, u = t - un; gang(); if (!on) monster(720, 1500, .9, t, {look: .6 * sin(t * 6), gap: .2}); else { unge(t, 720, 1200, .92, 1, {bulge: u < .3 ? 1 : 0}); spray(u, 720, 1150, 26, {speed: 1300, up: 600, life: 1.2, seed: 5, draw: i => oval(0, 0, 26 + 18 * hash(i), 22 + 14 * hash(i), gj, C.ink, 8)}); } buddy(t, 1e9, {bulge: on && u < .7 ? 1 : 0, look: .8, left: [-170, 60, -.4], right: [on ? 200 : 214, on ? -160 : -30, .5]}); vignette(.35);
        }],
        [tip, () => {
          const on = t > ikke, k = clamp((t - ute) / 1.1); if (!on) {
            box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#d9f3ff')); path('M-200 1200 Q300 1060 700 1160 T1280 1110 V2200 H-200Z', '#5fd068', C.ink, 13); box(-200, 1490, 1480, 700, 0, '#2ea84f', C.ink, 12); line('M560 640 H1060', C.ink, 20); line('M560 640 H1060', '#c9d2e6', 8);
            dress(800, 1240, 1.02, .05 * sin(t * 10), {skitt: 1 - k}); if (t > ute) { for (let i = 0; i < 26; i++) { const q = (t * 2.6 + i / 26) % 1; oval(mix(370, 800, q) + 30 * sin(i * 7) * q, mix(1160, 820 + 420 * hash(i + 4), q), 10 + 12 * q, 10 + 10 * q, '#8fdcff', C.ink, 5); } for (let i = 0; i < 7; i++) { const q = (t * 1.6 + i / 7) % 1; oval(720 + 170 * hash(i), 1230 + 260 * q, 13, 18, gj, C.ink, 6); } }
            buddy(t, 1e9, {look: .8, left: [-150, 70, -.2], right: [176, 0, .1], front: () => { line('M-60 300 Q220 260 150 20', C.ink, 44); line('M-60 300 Q220 260 150 20', C.green, 24); box(150, -46, 90, 50, 12, C.yellow, C.ink, 11); }});
          } else {
            stage(t, 'red', {floor: 1490}); layer(740, 1490, () => { box(-260, -700, 520, 700, 24, '#d9f3ff', C.ink, 16); for (let i = 1; i < 6; i++) line(`M-250 ${-i * 116} H250 M${-260 + i * 86} -690 V-10`, '#a8d8ee', 7); line('M-160 -690 V-610 H-60', C.ink, 26); box(-110, -626, 100, 40, 10, '#8c9bbd', C.ink, 10); box(-240, -90, 480, 90, 18, gj, C.ink, 13); }, .01 * sin(t * 20)); dress(740, 1420, .8, .08 * sin(t * 12), {skitt: 1}); stamp(t, ikke + .08, 'NEI!', 740, 1000, 150, {width: 380}); buddy(t, 1e9, {mad: 1, left: [-190, -100 + 20 * sin(t * 12), -.7], right: [206, -100 - 20 * sin(t * 12), .7]});
          } vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'orange', '5,6 %', (inn, on) => { dress(640, 1490 + inn, .86, -.05 + .04 * sin(t * 8), {col: C.blue}); dress(880, 1490 + inn, .72, .06 + .04 * sin(t * 8 + 1), {col: C.green}); }, {y: 780, r: 226})],
        [sum, () => sumShot(t, sum, got, 'teal', 'Klær til ungen', '2 000 kr', '112 kr')],
        [fin, () => {
          const on = t > fire, u = t - fire, inn = 500 * (1 - rise(t, fin)); box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#d9f3ff')); path('M-200 1200 Q300 1060 700 1160 T1280 1110 V2200 H-200Z', '#5fd068', C.ink, 13); box(-200, 1490, 1480, 700, 0, '#2ea84f', C.ink, 12); oval(740, 1500, 290, 62, gjm, C.ink, 14); oval(740, 1494, 230, 40, gj);
          unge(t, 740, 1170 + inn - (on ? 60 * abs(sin(t * 9)) : 0), .92, on ? 1 : 0, {bulge: on && u < .4 ? 1 : 0}); if (!on) for (const [a, b] of [[560, 880], [930, 960], [900, 760]]) layer(a, b, () => path('M0 -46 L10 -10 L46 0 L10 10 L0 46 L-10 10 L-46 0 L-10 -10Z', '#fff', C.ink, 8), t * 2, .8 + .3 * sin(t * 9 + a)); else for (let n = 0; n < 3; n++) spray(u - n * .6, 740, 1460, 18, {speed: 900, up: 900, life: 1.2, seed: 5 + n, draw: i => oval(0, 0, 24 + 14 * hash(i), 20 + 12 * hash(i), gj, C.ink, 7)});
          hero({t, x: 215, y: 1180 + inn, s: .94, tilt: .06 * sin(t * 8), bulge: on ? 1 : 0, look: .8, feet: stand(), ...(on ? {left: [-120, -230, -.6], right: [140, -230, .6], front: () => flekker(min(1, .5 * u))} : cheer(t, 200, 206))}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Polarn O. Pyret via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'GJØRMEMONSTER', 540, 350, 116, {fill: C.yellow, rot: -.03}); slam(t, .06, 'i gangen!', 540, 480, 116); }],
        [kid, () => { slam(t, kid, 'VENT!', 540, 370, 176, {fill: C.yellow}); slam(t, un, 'Det er ungen min!', 540, 506, 92); }],
        [tip, () => { if (t < ikke) { slam(t, tip, 'SPYL DEN UTE', 540, 370, 134, {fill: C.yellow}); slam(t, ute, 'før den skal inn', 540, 496, 88); } else { slam(t, ikke, 'IKKE I DUSJEN', 540, 370, 128, {fill: C.yellow}); slam(t, ikke + .12, 'Badet er nettopp vasket', 540, 494, 78); } }],
        [cash, () => { slam(t, cash, 'NYE KLÆR?', 540, 370, 156, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 502, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '112 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [fin, () => outro(t, fin, bio, 'REN IGJEN!', t < fire ? 'Helt ren!' : 'I fire sekunder', {size: 136, small: 88})],
      ]);
    },
  };
}});
