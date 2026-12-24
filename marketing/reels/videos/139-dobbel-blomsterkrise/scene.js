// 139 · Mother's Day and Valentine's Day both fall on 14 February 2027. Sources are in script.json.
function mamma(x, y, s, t, {look = 0, mad = 0, happy = 0, rot = 0} = {}) {
  heart(x, y, s, rot, '#ff9d1c', () => {
    oval(0, -196, 62, 56, '#c9ced9', C.ink, 13); path('M-150 -140 C-120 -236 120 -236 150 -140 C90 -176 -90 -176 -150 -140Z', '#c9ced9', C.ink, 13);
    eyes(0, -54, 58, 34, look, {mad, shut: happy});
    for (const m of [-1, 1]) oval(m * 58, -52, 54, 50, null, C.wine, 12); line('M-8 -58 H8', C.wine, 12);
    path(happy ? 'M-40 24 Q0 86 40 24Z' : 'M-34 48 Q0 16 34 48', happy ? C.wine : null, C.ink, 11);
    for (let i = -3; i < 4; i++) oval(i * 27, 104 - 5 * i * i, 14, 14, '#fff', C.ink, 6);
  });
}
function kjaereste(x, y, s, t, {look = 0, mad = 0, happy = 0, rot = 0} = {}) {
  heart(x, y, s, rot, '#ff4a98', () => {
    eyes(0, -54, 58, 36, look, {mad, shut: happy, lash: !mad && !happy});
    path(happy ? 'M-40 24 Q0 86 40 24Z' : 'M-34 48 Q0 16 34 48', happy ? C.wine : null, C.ink, 11);
    layer(88, -176, () => { path('M0 0 L-66 -42 V42Z', C.yellow, C.ink, 10); path('M0 0 L66 -42 V42Z', C.yellow, C.ink, 10); oval(0, 0, 20, 20, C.orange, C.ink, 9); }, .3);
    for (const m of [-1, 1]) oval(m * 108, -8, 26, 17, '#ffffff70');
  });
}
function bouquet(x, y, s, rot, t, {grow = 1} = {}) {
  layer(x, y, () => {
    const cols = ['#ff3048', '#ffd83b', '#ff4a98', '#fffdf4', '#ff9d1c', '#a06bff', '#ff3048', '#ffd83b', '#ff4a98'], at = [[-150, -170], [150, -180], [0, -290], [-80, -260], [90, -270], [-190, -80], [190, -90], [-64, -150], [70, -150]];
    for (const [u, v] of at) line(`M0 130 Q${u * .4} ${v * .3} ${u * grow} ${v * grow}`, '#066140', 14);
    for (let i = 0; i < 7; i++) layer((i - 3) * 62 * grow, (-120 - 30 * (i % 2)) * grow, () => oval(0, 0, 30, 74, '#14bd77', C.ink, 9), (i - 3) * .3);
    at.forEach(([u, v], i) => layer(u * grow, v * grow, () => { for (let j = 0; j < 6; j++) { const a = j * tau / 6; oval(42 * cos(a), 42 * sin(a), 34, 34, cols[i], C.ink, 7); } oval(0, 0, 26, 26, cols[i] === '#ffd83b' ? '#8d4304' : '#ffd83b', C.ink, 7); }, .12 * sin(t * 4 + i), .92 * grow));
    path('M-150 -40 Q0 40 150 -40 L58 240 H-58Z', '#fff1f1', C.ink, 13); path('M-150 -40 Q0 40 150 -40 L118 40 Q0 110 -120 40Z', '#ffc6da', C.ink, 9);
    layer(0, 120, () => { path('M0 0 L-74 -40 V44Z', C.red, C.ink, 10); path('M0 0 L74 -40 V44Z', C.red, C.ink, 10); oval(0, 0, 20, 20, C.red, C.ink, 9); });
  }, rot, s);
}
const petals = (u, x, y, n = 30, o = {}) => spray(u, x, y, n, {seed: 41, speed: 1300, up: 900, gravity: 1500, life: 2, draw: i => oval(0, 0, 26, 15, ['#ff3048', '#ff4a98', '#ffd83b', '#fff'][i % 4], C.ink, 5), ...o});
// A stretched arm to a grabbing hand.
function pull(x0, y0, x1, y1) { const d = `M${x0} ${y0} Q${(x0 + x1) / 2} ${max(y0, y1) + 26} ${x1} ${y1}`; line(d, C.ink, 60); line(d, '#e9213f', 38); }
turbo({score: 'turbo-1', build({at, duration}) {
  const mum = at('hook', 1), val = at('hook', 3), same = at('hook', 5), when = at('when'), day = at('when', 1), both = at('when', 5), offer = at('offer'), price = at('offer', 4), back = at('back'), pct = at('back', 5), swap = at('swap'), oops = at('swap', 2), fin = at('end'), bio = at('end', 9);
  return {
    captionY: 1560,
    captionHide: [[0, when], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .8}, {t: mum, power: 34}, {t: val, power: 34}, {t: same, power: 48, flash: .5}, {t: when, power: 14, flash: .4}, {t: day, power: 44, flash: .5}, {t: both, power: 28}, {t: offer, power: 16, flash: .4}, {t: price, power: 42, flash: .5}, {t: back, power: 14, flash: .4}, {t: pct, power: 54, flash: .6}, {t: swap, power: 14, flash: .4}, {t: oops, power: 46, flash: .5}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'scratch', 1.2], [.02, 'horn', .8], [mum, 'boing', .9], [mum, 'punch', .8], [val, 'boing', .9], [val, 'punch', .8], [same, 'boom', .9], [when, 'swing', .7], [day, 'punch', 1.1], [day + .04, 'bell', .7], [both, 'pop', 1], [both + .16, 'pop', 1], [offer, 'pump', 1], [offer + .1, 'whoosh', .7], [price, 'kaching', 1], [back, 'swing', .7], [pct, 'coins', 1.2], [pct, 'punch', 1], [swap, 'swing', .8], [oops, 'scratch', 1.2], [oops + .05, 'boom', .8], [fin, 'pop', 1], [bio, 'pop', 1]],
    camera: t => t < when ? {zoom: 1.02 + .18 * exp(-6 * t), rot: .035 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Tug of war with the mascot as the rope.
          box(-200, -200, 760, 2320, 0, '#ff8a00'); rays(t, '#e5287d', '#ff4a98', {x: 540, y: 1050, speed: .4});
          ctx.save(); const p = new Path2D('M-300 -300 H600 L480 2200 H-300Z'); ctx.clip(p); rays(-t, '#ff8a00', '#ffa21f', {x: 540, y: 1050, speed: .4}); ctx.restore(); line('M600 -300 L480 2200', C.ink, 16);
          halftone('#7a0a4060', {t}); ground(1440, '#5d061c');
          const sway = 46 * sin(t * 9) + 30 * exp(-6 * abs(t - mum)) * -1 + 30 * exp(-6 * abs(t - val)), x = 540 + sway, y = 1060;
          mamma(170 + sway * .4, 1120, 1.02 * (1 + .12 * thud(t, mum)), t, {look: .8, mad: 1, rot: -.14 + .04 * sin(t * 9)}); kjaereste(910 + sway * .4, 1120, 1.02 * (1 + .12 * thud(t, val)), t, {look: -.8, mad: 1, rot: .14 + .04 * sin(t * 9)});
          pull(x - 90, y + 50, 262 + sway * .4, 1150); pull(x + 90, y + 50, 818 + sway * .4, 1150);
          hero({t, x, y, s: .92, rot: .06 * sin(t * 9), tilt: .1 * sin(t * 13), bulge: 1, look: .9 * sin(t * 9), feet: [[-52, 330 + 20 * sin(t * 18), .2], [52, 330 - 20 * sin(t * 18), -.2]], left: [(262 + sway * .4 - x) / .92, 98, -.4], right: [(818 + sway * .4 - x) / .92, 98, .4]});
          card(186, 1390, 330, 104, () => flat('MAMMA', 0, 4, 64, C.ink, {width: 290}), {rot: -.04, r: 22, fill: C.yellow}); card(886, 1390, 350, 104, () => flat('KJÆRESTEN', 0, 4, 60, C.ink, {width: 310}), {rot: .04, r: 22, fill: C.yellow});
          vignette(.4);
        }],
        [when, () => {
          const on = t > day; stage(t, 'red');
          almanac(540, 1010, 1.18 * (1 + .12 * thud(t, day)), .03 * sin(t * 6), 'FEBRUAR', on ? 14 : 1 + Math.floor(t * 22) % 28, ease(t, day, day + .3));
          const stamps = () => { stamp(t, both, 'MORSDAG', 420, 1190, 76, {col: '#c26a00', bg: '#fff3dc', rot: -.14}); stamp(t, both + .16, 'VALENTIN', 760, 1330, 76, {col: '#e5287d', bg: '#ffeef6', rot: .1}); };
          hero({t, x: 170, y: 1420, s: .58, turn: .3, look: .7, tilt: .06 * sin(t * 9), bulge: on ? 1 : 0, feet: null, left: [-190, -120 + 20 * sin(t * 18), -.8], right: [200, -140 - 20 * sin(t * 18), .8]});
          stamps();
          vignette();
        }],
        [offer, () => {
          const on = t > price; stage(t, on ? 'green' : 'teal');
          const g = rise(t, offer, 13, 6);
          hero({t, x: 540, y: 1180, s: .86, tilt: .06 * sin(t * 7), bulge: on && t < price + .4 ? 1 : 0, wink: pulse(t, price + .6, .16), feet: stand(), left: [-216, 30, -.3], right: [216, 30, .3]});
          bouquet(232, 1200, .98 * g, -.14 + .04 * sin(t * 6), t, {grow: clamp(g)}); bouquet(848, 1200, .98 * g, .14 - .04 * sin(t * 6), t, {grow: clamp(g)});
          paw(356, 1216, -.2, 1); paw(724, 1216, .2, 1);
          petals(t - offer - .06, 540, 1050, 26);
          if (on) petals(t - price, 540, 900, 26, {seed: 90});
          vignette();
        }],
        [back, () => {
          const won = t > pct; stage(t, won ? 'violet' : 'pink');
          const inn = 500 * (1 - rise(t, back));
          bouquet(720, 1160 + inn, 1.5 * (1 + .08 * thud(t, pct)), .05 * sin(t * 6), t);
          hero({t, x: 250, y: 1160 + inn, s: .88, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < pct + .4 ? 1 : 0, wink: pulse(t, pct + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [270, 20, .3]});
          if (won) for (let i = 0; i < 2; i++) coins(t - pct - i * .24, 720, 900, 30, {seed: 77 + i * 9});
          vignette();
        }],
        [swap, () => {
          // The wrong card.
          const bad = t > oops, u = t - oops; stage(t, bad ? 'night' : 'pink', {speed: bad ? .1 : .4});
          kjaereste(740, 960 + (bad ? 14 * sin(t * 40) * exp(-3 * u) : 0), 1.32, t, {look: -.4, mad: bad ? 1 : 0, happy: bad ? 0 : 1, rot: .04 * sin(t * 5)});
          card(690, 1290, 640, 280, () => { flat('Kjære deg,', 0, -72, 58, '#4b5670', {weight: 800}); flat('takk for at', 0, 6, 68, C.ink); flat('du fødte meg!', 0, 82, 74, C.red); }, {rot: -.05 + .03 * sin(t * 6), s: rise(t, swap)});
          hero({t, x: 216, y: 1170, s: .86, turn: .2, look: .8, tilt: bad ? .05 * sin(t * 34) : .06 * sin(t * 7), bulge: bad ? 1 : 0, feet: stand(), left: bad ? [-120, -60, 1] : [-170, 100, -.2], right: bad ? [150, -70, -1] : [220, 0, .3]});
          if (bad) { bang(u, 740, 940, 300, C.red, .3); shout('?!', 960, 660 + 10 * sin(t * 12), 170, {fill: C.yellow, rot: .14}); }
          vignette(bad ? .7 : .45);
        }],
        [fin, () => {
          stage(t, 'pink', {floor: 1470, speed: .5});
          const inn = 400 * (1 - rise(t, fin, 14, 7)), hop = 22 * abs(sin(t * 6.4));
          mamma(190, 1180 + inn - hop, .84, t, {happy: 1, rot: -.05}); kjaereste(890, 1180 + inn - 22 * abs(cos(t * 6.4)), .84, t, {happy: 1, rot: .05});
          bouquet(196, 1400 + inn - hop, .56, -.1, t); bouquet(884, 1400 + inn, .56, .1, t);
          hero({t, x: 540, y: 1140 - hop + inn, s: .94, tilt: .07 * sin(t * 6.4), wink: pulse(t, fin + .8, .2), feet: stand(), ...cheer(t)});
          petals((t - fin) % 1.9, 540, 1000, 30);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Euroflorist');
      cut(t, [
        [-1, () => { slam(t, -.4, 'MORSDAG', 540, 312, 128, {fill: C.yellow}); slam(t, t < mum ? -.35 : mum, '+ VALENTIN', 540, 436, 128, {fill: C.yellow}); slam(t, t < same ? -.3 : same, 'SAMME DAG!', 540, 566, 142, {rot: -.02}); }],
        [when, () => { slam(t, when, t > day ? '14. FEBRUAR' : 'SETT KRYSS!', 540, 390, 142, {fill: t > day ? C.yellow : C.paper}); note('Søndag 14. februar 2027'); }],
        [offer, () => { slam(t, offer, 'BUKETTER', 540, 340, 140); if (t > price) slam(t, price, 'FRA 379 KR', 540, 480, 148, {fill: C.yellow, rot: -.02}); note('Euroflorist 24. desember 2026 · levering kan komme i tillegg'); }],
        [back, () => { slam(t, t < pct ? back : pct, t < pct ? 'OG SÅ TIL' : '9,5 % TILBAKE', 540, 360, 128, {fill: t < pct ? C.paper : C.yellow}); if (t > pct) slam(t, pct + .15, 'via Sparebørsen', 540, 482, 80); note('Når kjøpet er godkjent · satsen kan bli endret'); }],
        [swap, () => slam(t, swap, t > oops ? 'FEIL KORT!' : 'OG HUSK KORTET', 540, 390, 126, {fill: t > oops ? C.red : C.paper})],
        [fin, () => outro(t, fin, bio, 'SEND TIL EN', 'som alltid glemmer det', {size: 140, small: 80})],
      ]);
    },
  };
}});
