// 115 · The quokka pumps up the small print of a credit card.
// Credit advertising (forskrift om markedsføring av kreditt § 4): the rebate never gets more
// room than the price example, the price segment is calm, and the last frame repeats the price.
const COSTS = [['Effektiv rente', '22,85 %'], ['Beløp', '45 000 kr o/1 år'], ['Kostnad', '5 219 kr'], ['Totalt', '50 219 kr']];

function creditCard(x, y, s, rot, shine = 0) {
  layer(x, y, () => {
    box(-318, -186, 660, 410, 42, '#02051266');
    box(-330, -205, 660, 410, 42, linear(-330, -205, 330, 205, '#5dffb4', '#00f585', '#00c26c'), C.ink, 13);
    ctx.save(); const p = new Path2D(); p.roundRect(-324, -199, 648, 398, 38); ctx.clip(p);
    path('M60 230 Q170 -40 380 -60 V240Z', '#33414b26');
    layer(-520 + shine * 1100, 0, () => path('M-60 -260 L40 -260 L-60 260 L-160 260Z', '#ffffff7a'));
    ctx.restore();
    shout('Instabank', -282, -128, 66, {w: 0, fill: '#26333b', align: 'left', width: 400});
    shout('KREDITTKORT', 288, -128, 30, {w: 0, fill: '#26333b', align: 'right', weight: 800});
    box(-284, -58, 98, 76, 15, linear(-284, -58, -186, 18, '#fff0a8', '#e2a92b'), C.ink, 6);
    line('M-284 -20 H-186 M-252 -58 V18 M-218 -58 V18', '#8a5b0d', 5);
    shout('•••• •••• •••• 2026', -282, 84, 50, {w: 0, fill: '#26333b', align: 'left', weight: 800});
  }, rot, s);
}
// Foil-balloon letters: `air` 0 is flat print, 1 is full.
function balloon(text, x, y, size, air, t, color = C.red, i = 0) {
  layer(x, y + 9 * sin(t * 3 + i) * air, () => {
    shout(text, 0, 0, size, {fill: color, w: size * (.06 + .2 * air), width: 940});
    if (air > .25) {
      ctx.save(); ctx.globalAlpha *= air;
      shout(text, -size * .02, -size * .045, size * .985, {fill: '#ffffff40', w: 0, width: 940});
      shout(text, 0, size * .018, size * .985, {fill: color, w: 0, width: 940});
      ctx.restore();
    }
  }, .02 * sin(t * 2.2 + i) * air);
}
function airPump(x, y, press) {
  const h = 210 * (1 - press);
  layer(x, y, () => {
    box(-120, 196, 240, 34, 14, '#3a4568', C.ink, 9);
    box(-15, -150 - h + 90, 30, 250 + h, 8, '#dfe6f3', C.ink, 8);
    box(-56, -50, 112, 256, 24, linear(-56, 0, 56, 0, '#ff6a78', C.red, '#9d0f2c'), C.ink, 10);
    box(-40, -30, 18, 210, 9, '#ffffff5c');
    box(-150, -112 - h + 40, 300, 46, 23, linear(-150, 0, 150, 0, '#2b3558', '#56638f', '#2b3558'), C.ink, 10);
  });
}
// Price and rebate in two panels with identical size, type and colour.
function panel(x, y, rot, title, big, lines, glowing = 0) {
  layer(x, y, () => {
    box(-236, -276, 484, 590, 38, '#02051270');
    box(-242, -292, 484, 590, 38, C.paper, C.ink, 12);
    box(-236, -286, 472, 92, [32, 32, 0, 0], C.ink);
    shout(title, 0, -240, 44, {w: 0, fill: C.paper, width: 430});
    shout(big, 0, -112, 124, {w: 0, fill: C.ink, width: 430});
    lines.forEach((l, i) => {
      if (glowing && i === lines.length - 2) box(-222, 0 + i * 60 - 30, 444, 58, 16, C.yellow, null);
      shout(l, 0, i * 60, 39, {w: 0, fill: C.ink, width: 430, weight: 800});
    });
  }, rot);
}
turbo({score: 'turbo-2', build({at, end, duration}) {
  const free = at('free'), cost = at('cost'), perk = at('perk'), cap = at('cap'), fin = at('end');
  const strokes = [.12, .55, .98, 1.41, 1.84, 2.27, 2.7].filter(p => p < free - .3);
  const press = t => max(0, ...strokes.map(p => { const u = t - p; return u < -.13 || u > .3 ? 0 : u < 0 ? 1 + u / .13 : 1 - ease(u, .04, .3); }));
  const airAt = t => strokes.reduce((a, p) => a + clamp(spring(t - p, 13, 8)) / strokes.length, 0);
  const rows = [at('cost', 3), at('cost', 4), at('cost', 9), at('cost', 9) + .55];
  return {
    // Every spoken line is already on screen, and the price example should not compete with captions.
    captionHide: [[0, duration]],
    hits: [...strokes.map(t => ({t, power: 11})), {t: free, power: 48, flash: .9}, {t: at('free', 3), power: 20}, {t: perk, power: 10}, {t: fin, power: 8}],
    sfx: [...strokes.flatMap(t => [[t - .08, 'pump', 1.2]]), [free - .6, 'riser', .8], [free, 'boom', 1.1], [free, 'pop', 1], [at('free', 3), 'punch', .8],
      ...rows.map(t => [t, 'pop', .8]), [perk, 'swing', .6], [perk + .1, 'boing', .5], [fin, 'swing', .6]],
    camera(t) {
      if (t < free) return {zoom: 1.02 + .1 * airAt(t) * ease(t, free - .7, free) + .1 * exp(-6 * t), rot: .012 * sin(t * 5)};
      return {};
    },
    paint(t) {
      if (t < free) {
        rays(t, '#4415a8', '#5a22cc', {y: 900, speed: .35});
        halftone('#1c0757a0', {t});
        const a = airAt(t), k = press(t), tense = ease(t, free - .6, free);
        creditCard(540, 690 + 20 * a, .84 - .06 * a, -.07 + .05 * a + .02 * sin(t * 3), (t * .8 + .3) % 1.6);
        // The hose carries a bulge of air for every stroke.
        const hose = 'M590 1720 C960 1790 1110 1330 900 1040';
        line(hose, C.ink, 40); line(hose, '#ffb22e', 23);
        const s = mix(.17, 1, a), y = mix(925, 850, a), wob = tense * 7 * sin(t * 80);
        layer(540 + wob, y, () => {
          if (a < .5) box(-520, -190, 1040, 380, 60, 'rgba(255,253,244,' + (.96 - a * 1.9) + ')', C.ink, 10);
          balloon('INGEN', 0, -140, 190, a, t, C.red, 0);
          balloon('RENTEFRI', 0, 14, 190, a, t, C.red, 1);
          balloon('PERIODE', 0, 168, 190, a, t, C.red, 2);
        }, 0, s * (1 + .1 * k * (1 - a) + .02 * tense * sin(t * 60)));
        if (a < .45) { ctx.globalAlpha = 1 - a * 2.2; line('M850 1075 Q820 965 690 932 M690 932 L742 914 M690 932 L724 974', C.yellow, 15); ctx.globalAlpha = 1; }
        const drop = 105 * k;
        airPump(540, 1610, k);
        hero({t, x: 540, y: 1380 + drop, s: .8, squash: .12 * k, mad: .55, tilt: .06 * sin(t * 8), look: 0, bulge: 0,
          left: [-150, 92 + 30 * k, -.1], right: [150, 92 + 30 * k, .1], feet: null});
        vignette(.45);
        return;
      }
      if (t < cost) {
        const u = t - free;
        rays(t, '#c50f2f', '#e9213f', {y: 760, speed: .5});
        halftone('#5d061c90', {t});
        speedLines(t, .8 * (1 - ease(u, .02, .4)), {y: 720});
        hero({t, x: 540, y: 1260 + 380 * exp(-9 * u), s: .98, bulge: 1 - ease(t, at('free', 3) + .5, at('free', 3) + .8), look: 0, tilt: .06 * sin(t * 6),
          left: [-196, -130, -.5], right: [196, -130, .5], feet: null});
        const k = 1 + .35 * exp(-10 * u) * cos(u * 30);
        layer(540, 524, () => {
          balloon('INGEN', 0, -120, 196, 1, t, C.yellow, 0);
          balloon('RENTEFRI', 0, 46, 196, 1, t, C.yellow, 1);
          balloon('PERIODE', 0, 212, 196, 1, t, C.yellow, 2);
        }, 0, k);
        spray(u, 540, 560, 34, {seed: 77, speed: 1500, life: 1.1, draw: i => box(-22, -8, 44, 16, 4, [C.red, C.paper, C.yellow][i % 3], C.ink, 4)});
        vignette(.4);
        return;
      }
      rays(t, '#0d1550', '#121c66', {y: 900, speed: .06});
      halftone('#060a30a0', {t: 0});
      if (t < perk) {
        const rise = ease(t, cost, cost + .3);
        hero({t, x: 540, y: 1420 + 300 * (1 - rise), s: .8, tilt: .03 * sin(t * 3), left: [-330, -500, -.3], right: [330, -500, .3], feet: null});
        layer(540, 730 + 300 * (1 - rise), () => {
          box(-456, -378, 920, 790, 50, '#02051270');
          box(-464, -396, 928, 790, 50, C.paper, C.ink, 13);
          box(-458, -390, 916, 110, [44, 44, 0, 0], C.ink);
          shout('PRISEKSEMPEL', 0, -334, 60, {w: 0, fill: C.paper});
          COSTS.forEach(([name, value], i) => {
            const on = clamp((t - rows[i] + .05) / .16), y = -206 + i * 156;
            if (i) line(`M-410 ${y - 76} H410`, '#cfd5e2', 5);
            shout(name, -416, y, 46, {w: 0, fill: '#4b5670', align: 'left', weight: 800, width: 330});
            shout(value, 418, y, 92, {w: 0, fill: C.ink, align: 'right', width: 560, alpha: on, sx: mix(.85, 1, on), sy: mix(.85, 1, on)});
          });
        });
        for (const s of [-1, 1]) paw(540 + s * 400, 1118 + 300 * (1 - rise), s * .25, .95);
        vignette(.3);
        return;
      }
      // The scales settle level: same panel, same type.
      const u = t - perk, sway = .11 * exp(-1.5 * u) * cos(u * 6), low = 74 * ease(t, fin, fin + .3);
      hero({t, x: 540, y: 1290 + low, s: .9, rot: sway * .5, tilt: sway, look: 0, wink: pulse(t - fin, .9, .2),
        left: [-262, -262 - sway * 500, -.2], right: [262, -262 + sway * 500, .2], feet: null});
      panel(287, 740 + low - sway * 480, sway * .35, 'PRISEN', '22,85 %', ['effektiv rente', '45 000 kr o/1 år', 'kostnad 5 219 kr', 'totalt 50 219 kr', 'termingebyr 40 kr']);
      panel(793, 740 + low + sway * 480, sway * .35, 'FORDELEN', '5 %', ['rabatt på elbillading', 'og kollektivtransport', 'trekkes fra faktura', 'maks 500 kr/md.', 'maks 3 000 kr/år'], t > cap && t < fin);
      for (const s of [-1, 1]) paw(540 + s * 238, 1054 + low + s * sway * 480, s * .2, 1);
      vignette(.3);
    },
    overlay(t) {
      pill('Annonse · Instabank kredittkort', 540, 232, 34, {bg: C.paper});
      if (t < free) {
        slam(t, -.4, 'LITEN SKRIFT?', 540, 342, 128, {fill: C.paper});
        slam(t, .3, 'VI BLÅSER DEN OPP', 540, 462, 96, {fill: C.yellow, rot: -.02});
      } else if (t < cost) {
        slam(t, at('free', 3), 'Renter fra første dag', 540, 900, 84);
      } else if (t >= perk && t < fin) {
        slam(t, perk, 'To sider av samme kort', 540, 356, 72);
      } else if (t >= fin) {
        slam(t, fin, 'Passer det for deg?', 540, 330, 80);
        pill('Les vilkårene · lenke i bio', 540, 430, 42, {s: spring(t - fin - .15, 18, 9)});
        pill('Ingen rentefri periode · kreditt gis etter vurdering', 508, 1478, 32, {bg: C.ink, ink: C.paper, edge: C.paper, width: 800});
      }
    },
  };
}});
