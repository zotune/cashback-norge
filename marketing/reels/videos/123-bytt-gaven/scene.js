// 123 · Exchanging a gift is a favour from the shop, not a right (Forbrukerrådet). Prices on the phone are made up.
function gift(x, y, s, rot, {face = 0, col = '#e01f3d', rib = C.yellow} = {}) {
  layer(x, y, () => {
    box(-178, -128, 372, 330, 26, '#02051255');
    box(-186, -140, 372, 330, 26, down(-140, 190, col, '#7a0a26'), C.ink, 14);
    box(-34, -140, 68, 330, 0, rib, C.ink, 9); box(-208, -176, 416, 92, 20, down(-176, -84, '#ff4a62', col), C.ink, 14); box(-38, -176, 76, 92, 0, rib, C.ink, 9);
    for (const side of [-1, 1]) layer(0, -178, () => path('M0 0 C-40 -110 -170 -120 -160 -44 C-152 8 -60 10 0 0Z', rib, C.ink, 12), 0, side, 1);
    oval(0, -182, 32, 28, rib, C.ink, 11);
    if (face) { for (const u of [-92, 92]) { oval(u, -16, 34, 38, '#fff', C.ink, 9); oval(u, -10, 14, 16, C.ink); line(`M${u - 40} ${u < 0 ? -74 : -52} L${u + 40} ${u < 0 ? -52 : -74}`, C.ink, 16); } line('M-60 104 Q0 58 60 104', C.ink, 14); }
  }, rot, s);
}
function counter(x, y, t, {open = 0, word = 'NEI', light = C.red} = {}) {
  // The shop: a striped awning over a hatch that spits the parcel back.
  layer(x, y, () => {
    box(-318, -330, 660, 760, 30, '#02051255'); box(-330, -346, 660, 760, 30, '#ffe7c2', C.ink, 14);
    for (let i = 0; i < 6; i++) path(`M${-372 + i * 124} -346 H${-248 + i * 124} V-238 A62 62 0 0 1 ${-372 + i * 124} -238Z`, i % 2 ? '#fff' : C.red, C.ink, 11);
    shout('BUTIKK', 0, -130, 88, {w: 0, fill: C.ink});
    box(-222, -58, 444, 316, 34, '#1b2446', C.ink, 13);
    if (open < .98) box(-216, -52, 432, 304 * (1 - open), 28, '#56638f', C.ink, 9);
    if (open < .3) shout(word, 0, 100, 130, {w: 0, fill: '#fff', width: 380});
    oval(258, 60, 28, 28, light, C.ink, 9); glow(258, 60, 84, light + '99');
    box(-262, 258, 524, 52, 16, '#a4561c', C.ink, 11);
  });
}
function badge(x, y, text, k, {bg = C.mint, ink = C.deep, rot = -.06, size = 74} = {}) {
  if (k <= 0) return;
  layer(x, y, () => { ctx.font = `900 ${size}px Mont`; const w = ctx.measureText(text).width + 76, h = size * 1.75; box(-w / 2 + 8, -h / 2 + 12, w, h, 24, '#02051266'); box(-w / 2, -h / 2, w, h, 24, bg, C.ink, 13); shout(text, 0, 2, size, {w: 0, fill: ink}); }, rot, k);
}
function sheet(x, y, s, rot, day, head = C.red) {
  layer(x, y, () => {
    box(-230, -220, 480, 460, 36, '#02051255'); box(-240, -236, 480, 460, 36, C.paper, C.ink, 13); box(-234, -230, 468, 116, [30, 30, 0, 0], head); line('M-234 -114 H234', C.ink, 9);
    for (const u of [-130, 130]) { oval(u, -222, 22, 22, C.ink); box(u - 10, -276, 20, 66, 10, '#c9d2e6', C.ink, 7); }
    shout('ROMJULA', 0, -170, 66, {w: 0, width: 400}); shout(day, 0, 62, 250, {w: 0, fill: C.ink, width: 420});
  }, rot, s);
}
turbo({score: 'turbo-1', build({at, end, duration}) {
  const law = at('law'), limit = at('limit'), list = at('list'), price = at('price'), fin = at('end');
  const no = at('hook', 2), back = at('hook', 5), yes = at('law', 6), out = at('limit', 4), check = at('price', 5), bio = at('end', 6);
  const items = [[at('list', 2), 'BYTTELAPPEN', 'ta den med'], [at('list', 4), 'MERKELAPPEN', 'la den sitte'], [at('list', 7), 'GAVEN', 'ikke bruk den']];
  const shops = [[check, 'Butikk A', '1 299 kr'], [check + .22, 'Butikk B', '1 099 kr'], [check + .44, 'Butikk C', '899 kr']];
  // The parcel is pushed in and shot back twice during the hook.
  const push = [[0, .02, .26], [no + .12, back - .1, back + .2]];
  return {
    captionY: 1520,
    captionHide: [[0, law], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .8}, {t: no, power: 34, flash: .4}, {t: back, power: 46, flash: .5}, {t: law, power: 14, flash: .4}, {t: at('law', 4), power: 20}, {t: yes, power: 24}, {t: limit, power: 14, flash: .4}, {t: out, power: 34, flash: .5},
      {t: list, power: 12, flash: .3}, ...items.map(([t]) => ({t, power: 24})), {t: price, power: 12, flash: .4}, ...shops.map(([t]) => ({t, power: 11})), {t: fin, power: 24, flash: .5}],
    sfx: [[0, 'boom', .9], [.02, 'buzz', .9], [.06, 'boing', .8], [no, 'buzz', 1], [back - .26, 'swing', .8], [back, 'punch', 1.2], [back + .05, 'boing', .9], [law, 'swing', .7], [at('law', 4), 'punch', .7], [yes, 'ding', 1],
      ...[0, .13, .26, .39].map(d => [limit + .1 + d, 'pop', .6]), [out, 'punch', 1.1], [out + .05, 'buzz', .7], ...items.flatMap(([t]) => [[t, 'punch', .8], [t + .05, 'ding', .5]]),
      [price, 'swing', .8], ...shops.map(([t]) => [t, 'pop', 1.1]), [shops[2][0] + .3, 'bell', .4], [fin, 'boing', .8], [fin + .1, 'ding', .7], [bio, 'pop', 1]],
    camera(t) {
      if (t < law) return {zoom: 1.02 + .16 * exp(-6 * t) + .06 * exp(-6 * abs(t - back)), rot: .012 * sin(t * 9)};
      if (t < list) return {zoom: 1 + .05 * exp(-6 * min(abs(t - yes), abs(t - out)))};
      return {};
    },
    paint(t) {
      if (t < law) {
        rays(t, '#c50f2f', '#e9213f', {x: 720, y: 980, speed: .8});
        halftone('#5d061c80', {t});
        speedLines(t, .7 * (1 - ease(t, .02, .45)) + .7 * exp(-6 * max(0, t - back)) * (t > back), {x: 720, y: 980});
        path('M-200 1400 H1280 V2140 H-200Z', '#6d0a22'); line('M-200 1400 H1280', C.ink, 12);
        // Two throws: v is the time since the hatch fired.
        const second = t > no + .1, fire = second ? back : .02, v = t - fire, bump = v > .14 ? exp(-6 * (v - .14)) : 0;
        const load = second && v < 0 ? clamp((t - no - .1) / max(.1, back - no - .2)) : 0;
        counter(730, 984, t, {open: second ? (v < 0 ? .2 + .8 * load : 1 - ease(v, .16, .3)) : 1 - ease(v, .2, .34), light: Math.floor(t * 9) % 2 ? C.red : '#ffb0bb'});
        const hx = 226 - 70 * bump, hit = v > 0 && v < .14 ? v / .14 : 0;
        hero({t, x: hx, y: 1090 - 40 * bump, s: .98, turn: .3, rot: -.16 * bump, bulge: bump > .15 ? 1 : 0, mad: bump <= .15 ? .55 : 0, look: .9, tilt: .05 * sin(t * 22), squash: .08 * bump * cos(v * 30), feet: stand(),
          left: load ? [mix(60, 250, load), 30, .1] : [-196, -150 * bump + 60, -.6], right: load ? [mix(150, 360, load), 40, .2] : [mix(180, 206, bump), mix(40, -210, bump), .6]});
        let gx, gy, gr = 0;
        if (v < 0) { gx = mix(430, 730, load); gy = mix(1130, 1086, load); }
        else if (v < .14) { gx = mix(730, 400, hit); gy = mix(1086, 1130, hit); gr = -.5 * hit; }
        else { const w = v - .14; gx = 400 + 330 * w; gy = 1130 - 1500 * w + 3300 * w * w; gr = -.5 - 5 * w; if (gy > 1276) { gy = 1276; gr = .1; gx = 566; } }
        if (!(v < 0 && load > .97)) gift(gx, gy, v < 0 ? mix(.76, .7, load) : .76, gr, {face: 1});
        bang(v - .12, 380, 1090, 300, C.yellow, .26, 4);
        vignette(.4);
        return;
      }
      if (t < limit) {
        const glad = t > at('law', 5) - .1;
        rays(t, glad ? '#0a9a5f' : '#1457e6', glad ? '#14bd77' : '#2f73ff', {x: 730, y: 960, speed: .3});
        halftone(glad ? '#04261d80' : '#0a1a6b80', {t});
        path('M-200 1400 H1280 V2140 H-200Z', glad ? '#066140' : '#0a2a86'); line('M-200 1400 H1280', C.ink, 12);
        const open = ease(t, yes - .05, yes + .15);
        counter(730, 984, t, {open: open * .999, word: glad ? 'HM ...' : 'SJEFEN', light: glad ? '#2df29a' : '#ffd83b'});
        if (open > 0) gift(730, 1096, .62 * spring(t - yes, 18, 8), .05 * sin(t * 6));
        badge(716, 700, 'DE FLESTE SIER JA', spring(t - yes, 20, 9), {size: 50});
        hero({t, x: 226, y: 1090, s: .98, turn: .3, look: .8, tilt: .05 * sin(t * 5), wink: pulse(t, yes + .4, .18), feet: stand(), left: glad ? [-206, -210 + 14 * sin(t * 12), -1] : [-150, 120, -.2], right: glad ? [200, -214 - 14 * sin(t * 12), 1] : [206, -40, .4]});
        vignette(.35);
        return;
      }
      if (t < list) {
        // Pages fly off until the deadline is gone.
        const u = t - out, day = min(30, 27 + Math.floor(clamp((t - limit - .1) / max(.2, out - limit - .2)) * 3.99)), gone = u > 0;
        rays(t, gone ? '#c50f2f' : '#ff8a00', gone ? '#e9213f' : '#ffa21f', {y: 860, speed: .4});
        halftone(gone ? '#5d061c80' : '#a83c0070', {t});
        const inn = spring(t - limit + .08, 15, 8), thud = gone ? exp(-8 * u) * cos(u * 34) : 0;
        hero({t, x: 540, y: 1310 + 400 * (1 - inn), s: .92, squash: .1 * thud, bulge: gone ? 1 : .0, look: 0, tilt: gone ? .05 * sin(t * 32) : .05 * sin(t * 6), left: [-262, -300, -.3], right: [262, -300, .3], feet: null});
        sheet(540, 862 - 500 * (1 - inn), 1 + .08 * thud, .015 * sin(t * 4), day + '.');
        for (let i = 0; i < 3; i++) { const v = t - limit - .22 - i * (out - limit - .2) / 4; if (v > 0 && v < .7) sheet(540 + (i % 2 ? -1 : 1) * 900 * v, 862 - 600 * v + 2300 * v * v, 1 + .6 * v, (i % 2 ? -3 : 3) * v, 27 + i + '.'); }
        for (const s of [-1, 1]) paw(540 + s * 236, 1056 - 500 * (1 - inn), s * .25, .98);
        badge(540, 900, 'FRISTEN UTE', spring(u, 24, 10), {bg: C.red, ink: '#fff', rot: -.13, size: 108});
        vignette(.35);
        return;
      }
      if (t < price) {
        rays(t, '#5a1fc4', '#7434e6', {y: 900, speed: .25});
        halftone('#26096e90', {t});
        path('M-200 1440 H1280 V2140 H-200Z', '#2f0f80'); line('M-200 1440 H1280', C.ink, 12);
        const n = items.filter(([b]) => t >= b).length, last = n ? t - items[n - 1][0] : 9;
        items.forEach(([b, name, tip], i) => {
          const k = spring(t - list - i * .07 + .05, 16, 8), done = t >= b, d = t - b; if (k <= 0) return;
          layer(560 + 700 * (1 - k), 560 + i * 226, () => {
            box(-374, -92, 768, 208, 34, '#02051255'); box(-386, -106, 768, 208, 34, done ? C.paper : '#cbb8f2', C.ink, 13);
            shout(name, -176, -36, 70, {w: 0, fill: C.ink, align: 'left', width: 530}); shout(tip, -176, 40, 48, {w: 0, fill: '#5b6480', align: 'left', width: 530, weight: 800});
            box(-352, -72, 138, 138, 26, done ? C.mint : '#e7dcff', C.ink, 11);
            if (done) layer(-283, -3, () => line('M-42 2 L-10 38 L48 -38', C.deep, 25), 0, 1 + 1.4 * exp(-15 * d));
          }, 0, 1 + (done ? .06 * exp(-8 * d) * cos(d * 30) : 0));
        });
        hero({t, x: 540, y: 1362, s: .78, tilt: .05 * sin(t * 6), wink: pulse(t, items[2][0] + .5, .18), feet: null, left: [-206, mix(-120, -230, exp(-6 * last)), -.8], right: [206, mix(-120, -230, exp(-6 * last)), .8]});
        vignette(.4);
        return;
      }
      if (t < fin) {
        rays(t, '#1457e6', '#2f73ff', {y: 860, speed: .25});
        halftone('#0a1a6b80', {t});
        const inn = spring(t - price + .06, 14, 8);
        layer(690 + 700 * (1 - inn), 960, () => {
          box(-268, -396, 560, 860, 74, '#02051260'); box(-280, -412, 560, 860, 74, '#10172e', C.ink, 14); box(-254, -386, 508, 808, 54, C.paper); box(-72, -368, 144, 34, 17, '#10172e');
          box(-226, -306, 452, 92, 24, C.deep); shout('Cashback Norge', 0, -258, 50, {w: 0, fill: C.mint, width: 400});
          layer(-160, -118, () => { path('M-52 -44 H20 L36 0 Q76 6 84 40 V56 H-52Z', '#ff8a1c', C.ink, 9); line('M-52 40 H84', C.ink, 9); });
          shout('Nye joggesko', 82, -112, 40, {w: 0, fill: C.ink, width: 264}); 
          shops.forEach(([b, name, value], i) => { const k = spring(t - b, 20, 9), best = i === 2 && t > shops[2][0] + .28; if (k <= 0) return;
            layer(0, 36 + i * 132, () => { box(-226, -54, 452, 108, 24, best ? C.mint : '#eef2fb', C.ink, 8); shout(name, -200, 2, 42, {w: 0, fill: C.ink, align: 'left', weight: 800, width: 180}); shout(value, 204, 2, 50, {w: 0, fill: best ? C.deep : C.ink, align: 'right', width: 220}); }, 0, k * (best ? 1 + .06 * exp(-6 * (t - shops[2][0] - .28)) : 1)); });
        }, .025 * sin(t * 2.4));
        hero({t, x: 214, y: 1190 + 500 * (1 - inn), s: .96, turn: .3, look: .8, tilt: .05 * sin(t * 5), wink: pulse(t, shops[2][0] + .7, .2), feet: stand(), left: [-160, 100, -.2], right: [mix(160, 226, inn), mix(80, -100 + 10 * sin(t * 9), inn), .5, 1.08]});
        vignette(.35);
        return;
      }
      const u = t - fin, inn = spring(u + .05, 14, 7), hop = 34 * abs(sin(t * 7));
      rays(t, '#0a9a5f', '#14bd77', {y: 1000, speed: .45});
      halftone('#04261d80', {t});
      path('M-200 1470 H1280 V2140 H-200Z', '#066140'); line('M-200 1470 H1280', C.ink, 12);
      gift(850, 1310 + 500 * (1 - inn), .62, .05 * sin(t * 6), {col: '#2f6dff'}); gift(206, 1326 + 500 * (1 - inn), .52, -.05 * sin(t * 6), {col: '#6a2bd9', rib: C.mint});
      hero({t, x: 540, y: 1148 - hop + 600 * (1 - inn), s: 1.04, tilt: .06 * sin(t * 7), wink: pulse(u, 1.1, .2), feet: stand(), left: [-216, -216 + 24 * sin(t * 14), -1.1], right: [216, -216 - 24 * sin(t * 14), 1.1]});
      spray(u + .1, 540, 1100, 44, {seed: 910, speed: 1400, up: 1100, gravity: 1200, life: 3.2, draw: confetti});
      vignette(.35);
    },
    overlay(t) {
      if (t < law) {
        slam(t, -.4, t < no ? 'BYTTE GAVEN?' : 'DU HAR IKKE', 540, 330, 128);
        slam(t, no, 'RETT TIL Å BYTTE', 540, 462, 118, {fill: C.yellow, rot: -.02});
      } else if (t < limit) {
        slam(t, law, 'BUTIKKEN', 540, 320, 130);
        slam(t, at('law', 4), 'BESTEMMER', 540, 446, 136, {fill: C.yellow});
      } else if (t < list) {
        slam(t, limit, 'NOEN FRISTER', 540, 320, 118);
        slam(t, at('limit', 3), 'GÅR UT NÅ', 540, 450, 146, {fill: C.yellow});
      } else if (t < price) {
        slam(t, list, 'FØR DU GÅR', 540, 340, 136, {fill: C.yellow});
      } else if (t < fin) {
        slam(t, price, 'NOE NYTT?', 540, 316, 130);
        slam(t, at('price', 5), 'SJEKK PRISEN', 540, 440, 124, {fill: C.yellow});
        pill('Oppdiktet eksempel', 508, 1640, 30, {bg: C.ink, ink: C.paper, edge: C.paper});
      } else {
        slam(t, fin, 'BYTT SMART', 540, 330, 150, {fill: C.yellow, rot: -.03});
        slam(t, at('end', 3), 'gratis i nettleseren', 540, 456, 76);
        if (t > bio) pill('Lenke i bio', 540, 580, 70, {s: spring(t - bio, 18, 9) * (1 + .03 * sin(t * 9))});
        pill('cashbacknorge.no', 508, 1580, 42, {bg: C.ink, ink: C.paper, edge: C.paper});
      }
    },
  };
}});
