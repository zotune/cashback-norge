// 119 · The quokka rings the bell on its own credit score. Advertisement for Uno Score, facts in script.json.
// 612 is a made-up score. The owner's loan business is said out loud, and no loan is offered here.
function tower(x, base, height, t, {puck = 0, sign = '?', ring = 0, s = 1} = {}) {
  layer(x, base, () => {
    box(-96, -height - 30, 192, height + 40, 34, linear(-96, 0, 96, 0, '#ffde59', '#ffb21c', '#d87406'), C.ink, 13);
    box(-34, -height + 10, 68, height - 20, 30, '#2a1050', C.ink, 9);
    for (let i = 0; i <= 10; i++) {
      const y = -40 - i * (height - 90) / 10;
      line(`M-90 ${y} H-52 M52 ${y} H90`, C.ink, 8);
      oval(i % 2 ? -72 : 72, y - 32, 11, 11, (Math.floor(t * 7) + i) % 3 ? '#fff6c4' : '#ff3048', C.ink, 5);
    }
    const y = -40 - puck * (height - 90);
    if (puck > .02) box(-22, y, 44, -40 - y + 14, 20, linear(0, y, 0, 0, C.mint, C.green));
    layer(0, y, () => { oval(0, 0, 62, 40, linear(-60, 0, 60, 0, '#ff7584', C.red, '#970c2c'), C.ink, 11); oval(-14, -14, 26, 9, '#ffffff9c'); });
    layer(0, -height - 128, () => {
      if (ring > 0) glow(0, 0, 330, '#fff3a0', 1);
      for (let i = 0; i < 14; i++) oval(162 * cos(i * tau / 14 + t), 138 * sin(i * tau / 14 + t), 15, 15, (i + Math.floor(t * 9)) % 2 ? '#fff6c4' : C.orange, C.ink, 6);
      oval(0, 0, 142, 118, C.wine, C.ink, 13); oval(0, 0, 122, 98, null, '#ff8a9c', 6);
      shout(sign, 0, 4, sign.length > 2 ? 100 : 150, {fill: C.yellow, w: 0, width: 215});
    }, .16 * ring * sin(t * 47), 1 + .18 * ring);
    path('M-190 46 L-150 -30 H150 L190 46Z', '#7a22d6', C.ink, 13);
    box(-228, 40, 456, 74, 22, '#4f12a0', C.ink, 13);
  }, 0, s);
}
// The mallet belongs to the right hand. `a` is the angle of the shaft.
function mallet(hx, hy, a) {
  layer(hx, hy, () => {
    box(-16, -330, 32, 390, 14, linear(-16, 0, 16, 0, '#ffcf86', '#c77727'), C.ink, 9);
    box(-128, -420, 256, 142, 34, linear(0, -420, 0, -278, '#ff6476', C.red, '#970c2c'), C.ink, 12);
    box(-128, -420, 42, 142, [34, 0, 0, 34], '#ffd64a', C.ink, 9); box(86, -420, 42, 142, [0, 34, 34, 0], '#ffd64a', C.ink, 9);
  }, a);
}
function phone(x, y, rot, t, {open = 0, needle = 0, press = 0} = {}) {
  layer(x, y, () => {
    box(-206, -330, 424, 690, 62, '#02051260');
    box(-216, -346, 432, 690, 62, '#10172e', C.ink, 13);
    box(-194, -324, 388, 646, 44, C.paper);
    box(-62, -308, 124, 30, 15, '#10172e');
    shout('Din kredittscore', 0, -226, 42, {w: 0, fill: C.ink, width: 350});
    layer(0, 6, () => {
      const cols = ['#ff3048', '#ff8a1c', '#ffd83b', '#8ee05a', '#12b873'];
      cols.forEach((c, i) => { const p = new Path2D(); p.arc(0, 0, 138, PI + i * PI / 5 + .03, PI + (i + 1) * PI / 5 - .03); ctx.lineCap = 'butt'; paint(p, null, open > .3 ? c : '#cdd4e2', 48); ctx.lineCap = 'round'; });
      layer(0, 0, () => path('M-12 8 L0 -128 L12 8Z', C.ink), -PI / 2 + PI * needle);
      oval(0, 0, 22, 22, C.ink);
    });
    if (open > .3) { shout(String(Math.round(1000 * needle)), 0, 88, 122, {w: 0, fill: C.ink}); shout('oppdiktet eksempel', 0, 164, 28, {w: 0, fill: '#4b5670', weight: 800}); }
    else shout('???', 0, 100, 122, {w: 0, fill: '#8b95aa'});
    layer(0, 246, () => { box(-168, -46, 336, 92, 46, open > .3 ? C.green : '#ff5b24'); shout(open > .3 ? 'Helt gratis' : 'Logg inn med Vipps', 0, 2, 34, {w: 0, width: 292}); }, 0, 1 - .1 * press);
  }, rot);
}
function loanLetter(x, y, rot, s = 1) {
  layer(x, y, () => {
    box(-150, -98, 312, 212, 22, '#02051255'); box(-158, -106, 316, 212, 22, C.paper, C.ink, 11);
    path('M-150 -96 L0 34 L150 -96', '#e6ebf6', C.ink, 9);
    layer(0, 42, () => { box(-104, -44, 208, 88, 18, C.red, C.ink, 8); shout('LÅN?', 0, 3, 66, {w: 0}); }, -.06);
  }, rot, s);
}
turbo({score: 'turbo-2', build({at, end, duration}) {
  const scale = at('scale'), what = at('what'), how = at('how'), terms = at('terms'), fin = at('end');
  const smash = .16, top = .62, you = at('hook', 5), thousand = at('scale', 5);
  const blocks = [[at('what', 0), 'SKATT', C.yellow], [at('what', 1), 'GJELD', '#ff8a94'], [at('what', 3), 'BETALINGER', C.mint]];
  const login = at('how', 8) + .12, free = at('how', 6);
  const swats = [at('terms', 2), at('terms', 5), at('terms', 7), at('terms', 10)];
  const again = at('end', 2);
  // Swing the mallet: raised before the hit, down on it, and up again.
  const swing = (t, hit) => t < hit ? mix(-.9, 1.5, ease(t, hit - .1, hit)) : mix(1.5, -.35, ease(t, hit + .3, hit + .75));
  const world = t => 5200 * ease(t, scale, thousand);
  const striker = (t, hit, sign, reached, extra = {}) => {
    const u = t - hit, rise = u < 0 ? 0 : 1 - pow(1 - clamp(u / .42), 2.4), fall = extra.stay ? 0 : ease(u, 1.05, 1.7) * .4;
    tower(800, 1400, 560, t, {puck: rise - fall, sign, ring: exp(-3.2 * max(0, u - .4)) * (u > .4), s: 1});
    const a = swing(t, hit), low = ease(a, -.4, 1.5);
    oval(320, 1510, 230, 30, '#1c065088');
    hero({t, x: 312 + 26 * low, y: 1160, s: 1, rot: .15 * low, turn: .3, tilt: .07 * low + .03 * sin(t * 5), squash: .07 * exp(-9 * max(0, u)) * (u > 0) * cos(u * 30), feet: stand(), ...extra.face,
      left: [mix(-120, 60, low), mix(-90, 96, low), -.2], right: [mix(110, 214, low), mix(-150, 70, low), a * .5], front: () => mallet(mix(110, 214, low), mix(-150, 70, low), a)});
    bang(u, 700, 1330, 300, C.yellow, .3, 2);
    spray(u, 700, 1350, 14, {seed: 20, speed: 1000, life: .9, draw: i => star(0, 0, 34, i % 2 ? C.yellow : C.paper, i)});
  };
  return {
    captionY: t => t < what ? 1500 : 1450,
    captionHide: [[0, scale], [terms, terms + .01], [fin, duration]],
    hits: [{t: smash, power: 52, flash: .9}, {t: top, power: 26, flash: .4}, {t: you, power: 26}, {t: scale, power: 14}, {t: thousand, power: 36, flash: .6}, ...blocks.map(([t]) => ({t, power: 28, flash: .2})),
      {t: free, power: 18}, {t: login, power: 16, flash: .4}, ...swats.map((t, i) => ({t, power: i === 3 ? 44 : 22, flash: i === 3 ? .5 : .15})), {t: again, power: 46, flash: .7}],
    sfx: [[0, 'swing', .9], [smash, 'punch', 1.2], [smash, 'boom', .7], [top, 'bell', .9], [you, 'punch', .7], [scale, 'riser', 1], [scale + .55, 'riser', .8], [thousand, 'bell', 1], [thousand, 'boom', .6],
      ...blocks.flatMap(([t]) => [[t - .16, 'swing', .6], [t, 'punch', 1]]), [how, 'swing', .7], [free, 'pop', 1], [login, 'pop', 1.2], [login + .5, 'ding', .8],
      ...swats.flatMap((t, i) => [[t - .1, 'swing', .8], [t, 'punch', i === 3 ? 1.2 : .8]]), [swats[3], 'boom', .7], [again - .12, 'swing', 1], [again, 'punch', 1.2], [again, 'boom', .7], [again + .45, 'bell', 1], [again + .5, 'coins', .6]],
    camera(t) {
      if (t < scale) return {zoom: 1.02 + .16 * exp(-4.5 * t) + .05 * ease(t, you - .1, scale), rot: .02 * exp(-5 * t) * sin(t * 40)};
      return {};
    },
    paint(t) {
      if (t < scale) {
        rays(t, '#5a1fc4', '#7434e6', {x: 800, y: 860, speed: .5});
        halftone('#26096e90', {t});
        speedLines(t, .7 * (1 - ease(t, .16, .6)), {x: 700, y: 1100});
        striker(t, smash, '???', 0, {stay: true, face: {bulge: t > top - .1 && t < you ? 1 : 0, look: 1, wink: 0, mad: t < smash + .1 ? .5 : 0}});
        vignette(.45);
        return;
      }
      if (t < what) {
        // The quokka rides the puck past the numbers.
        const w = world(t), v = clamp((thousand - t) / .4), done = t - thousand;
        rays(t, '#3a0f96', '#4d1bb8', {y: 1000, speed: .15});
        box(300, -200, 480, 2320, 0, linear(300, 0, 780, 0, '#ffde59', '#ffb21c', '#d87406')); line('M300 -200 V2120 M780 -200 V2120', C.ink, 14);
        box(430, -200, 220, 2320, 0, '#2a1050'); line('M430 -200 V2120 M650 -200 V2120', C.ink, 10);
        for (let i = 0; i <= 10; i++) {
          const y = 1290 - i * 520 + w;
          if (y < -150 || y > 2100) continue;
          line(`M310 ${y} H420 M660 ${y} H770`, C.ink, 13);
          for (const s of [-1, 1]) shout(String(i * 100), 540 + s * 372, y, 92, {fill: i === 10 ? C.yellow : C.paper, width: 240});
        }
        speedLines(t, .5 * v * ease(t, scale, scale + .2), {y: 2600, hole: 1200});
        const bump = done > 0 ? exp(-6 * done) * cos(done * 30) : 0;
        box(496, 1330, 88, 800, 30, down(1330, 1920, C.mint, C.green), C.ink, 10);
        hero({t, x: 540, y: 1010 - 50 * bump, s: .92, bulge: done < 0 ? .8 : 0, look: 0, squash: done < 0 ? .1 : -.1 * bump, tilt: .06 * sin(t * 22) * v,
          left: done < 0 ? [-206, 70 + 18 * sin(t * 30), -.5] : [-216, -230, -1.2], right: done < 0 ? [206, 70 + 18 * cos(t * 30), .5] : [216, -230, 1.2], feet: stand()});
        layer(540, 1330 - 50 * bump, () => { oval(0, 0, 172, 62, linear(-170, 0, 170, 0, '#ff7584', C.red, '#970c2c'), C.ink, 13); oval(-40, -22, 80, 13, '#ffffff9c'); });
        spray(done, 540, 1100, 40, {seed: 130, speed: 1400, up: 700, life: 1.8, draw: confetti});
        vignette(.45);
        return;
      }
      if (t < how) {
        rays(t, '#1457e6', '#2f73ff', {y: 1000, speed: .2});
        halftone('#0a1a6b80', {t});
        const hits_ = blocks.map(([b]) => t - b), n = hits_.filter(u => u >= 0).length, last_ = n ? hits_[n - 1] : 9;
        const sq = .2 * exp(-8 * last_) * cos(last_ * 30) + .035 * n, y = 1270;
        hero({t, x: 540, y, s: 1, squash: sq, bulge: last_ < .3 ? 1 : 0, look: 0, tilt: .03 * sin(t * 6), left: [-236, -196 + 20 * n, -.6], right: [236, -196 + 20 * n, .6], feet: null});
        // Each block lands on the head and stays there.
        const headTop = y - 300 * (1 - sq);
        blocks.forEach(([b, name, color], i) => {
          const u = t - b; if (u < -.2) return;
          const rest = headTop - 62 - i * 134 + (u < 0 ? 0 : 0), yy = u < 0 ? mix(rest, -260, pow(-u / .2, 1.3)) : rest;
          layer(540 + 9 * sin(t * 5 + i) * (i + 1), yy, () => {
            box(-262 + i * 6, -62, 540 - i * 12, 134, 26, '#02051255'); box(-270 + i * 6, -68, 540 - i * 12, 134, 26, color, C.ink, 13);
            shout(name, 0, 2, 80, {w: 0, fill: C.ink, width: 450});
          }, .025 * sin(t * 5 + i) * (i + 1));
        });
        vignette(.35);
        return;
      }
      if (t < terms) {
        rays(t, '#0a9a5f', '#14bd77', {x: 740, y: 860, speed: .3});
        halftone('#04261d80', {t});
        const inn = spring(t - how + .06, 15, 8), tap = pulse(t, login, .16), open_ = t > login + .06 ? 1 : 0, needle = open_ ? .612 * spring(t - login - .06, 9, 4.5) : 0;
        hero({t, x: 278, y: 1190, s: 1, turn: .3, look: 1, bulge: 0, tilt: .05 * sin(t * 4), wink: pulse(t, login + 1, .2), feet: stand(), left: [-160, 84, -.2], right: [150, 80, .2]});
        phone(736 + 700 * (1 - inn), 836, .05 + .012 * sin(t * 3), t, {open: open_, needle, press: tap});
        const px = mix(560, 716, tap), py = mix(1270, 1096, tap);
        layer(278, 1190, () => sleeve(1, px - 278, py - 1190)); paw(px, py, -.3 + .2 * tap, 1.05);
        spray(t - login - .5, 736, 760, 26, {seed: 330, speed: 1100, life: 1.5, draw: confetti});
        vignette(.35);
        return;
      }
      if (t < fin) {
        rays(t, '#ff8a00', '#ffa21f', {x: 330, y: 1000, speed: .35});
        halftone('#a83c0070', {t});
        const hit = swats.findLast(s => s <= t) ?? -9, u = t - hit, next = swats.find(s => s > t) ?? 99, v = next - t, side = swats.indexOf(hit) % 2;
        const k = u < .16 ? 1 : v < .06 ? 1 - v / .06 : 1 - ease(u, .16, .36), big = t >= swats[3];
        hero({t, x: 330 + 24 * k, y: 1130, s: 1, turn: .3, rot: .07 * k, hands: 'glove', mad: t > swats[0] - .2 && !(big && u > .35) ? .6 : 0, look: 0, tilt: .04 * sin(t * 7), wink: big ? pulse(u, .75, .18) : 0, feet: stand(),
          left: side && k > .05 ? [mix(-60, 330, k), mix(60, -70, k), 0, 1 + .2 * k] : [-60, 60 + 8 * sin(t * 9), -.5], right: !side || big ? [mix(150, 350, k), mix(60, -90, k), -.1, 1 + .2 * k] : [150, 50, -.2]});
        swats.forEach((s, i) => {
          const q = t - s, x0 = 730, y0 = 1010 + (i % 2) * 60;
          if (q < 0 && q > -.42) loanLetter(x0 + 1300 * -q, y0 - 260 * sin(-q * 5), q * 3 + .1, .86);
          else if (q >= 0 && q < .9) loanLetter(x0 + 1100 * q * (i % 2 ? .75 : 1), y0 - 1500 * q + 1700 * q * q, 11 * q, .86 * (1 - .3 * q));
          bang(q, x0, y0, i === 3 ? 380 : 230, i === 3 ? C.yellow : C.paper, i === 3 ? .4 : .24, i + 2);
        });
        vignette(.35);
        return;
      }
      const u = t - again;
      rays(t, '#5a1fc4', '#7434e6', {x: 800, y: 860, speed: .4});
      halftone('#26096e90', {t});
      striker(t, again, '?', 0, {stay: true, face: {bulge: 0, look: 1, wink: pulse(u, 1.3, .2), mad: t < again + .1 ? .4 : 0}});
      spray(u - .42, 800, 720, 60, {seed: 800, speed: 1300, up: 900, gravity: 1300, life: 2.8, draw: confetti});
      vignette(.4);
    },
    overlay(t) {
      pill('Annonse · Uno Score', 540, 232, 34, {bg: C.paper});
      if (t < scale) {
        slam(t, -.4, 'BANKEN KAN SE', 540, 336, 116);
        if (t < you) slam(t, -.35, 'POENGENE DINE', 540, 456, 116, {fill: C.yellow});
        else slam(t, you, 'KAN DU?', 540, 474, 140, {fill: C.yellow, rot: -.03});
      } else if (t < what) {
        const n = Math.min(1000, Math.round((world(t) / 5.2) / 10) * 10);
        shout(String(n), 540, 430, 260, {fill: C.yellow, width: 800, sx: 1 + .16 * exp(-7 * max(0, t - thousand)) * (t > thousand)});
      } else if (t < how) {
        slam(t, what - .03, 'DETTE TELLER', 540, 336, 116);
      } else if (t < terms) {
        slam(t, how, 'SE DIN SCORE', 540, 336, 112);
        if (t > free) pill('0 kr', 306, 660, 92, {rot: -.1, s: spring(t - free, 20, 8)});
      } else if (t < fin) {
        if (t < swats[3]) { slam(t, terms, 'EIEREN FORMIDLER LÅN', 540, 336, 82); slam(t, swats[1], 'Du kan få tilbud', 540, 440, 86, {fill: C.paper}); }
        else slam(t, swats[3], 'SI NEI!', 540, 410, 220, {fill: C.yellow, rot: -.04});
        pill('Uno Score eies av Uno Finans', 508, 1560, 34, {bg: C.ink, ink: C.paper, edge: C.paper});
      } else {
        slam(t, fin, 'HVA ER DIN?', 540, 346, 136, {fill: C.yellow, rot: -.02});
        if (t > at('end', 3)) pill('Lenke i bio', 540, 486, 76, {s: spring(t - at('end', 3), 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no', 508, 1580, 42, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
    },
  };
}});
