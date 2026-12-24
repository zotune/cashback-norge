// 137 · Two free audiobook trials run a relay. Lengths and conditions are sourced in script.json.
function headset(tilt = 0, turn = 0, col = C.yellow) {
  onHead(() => { const d = 'M-196 34 C-214 -250 236 -262 222 20'; line(d, C.ink, 52); line(d, col, 28); for (const [x, y] of [[-198, 40], [222, 26]]) { box(x - 40, y - 62, 80, 134, 36, C.ink); box(x - 28, y - 50, 56, 110, 26, col); } }, tilt, turn);
}
// Equalizer bars as a sea.
function soundSea(t, y, height, col, edge, {n = 19, speed = 6, gap = 60} = {}) {
  for (let i = 0; i < n; i++) { const h = height * (.55 + .28 * sin(i * .62 - t * speed) + .17 * sin(i * 1.7 + t * speed * 1.4)); box(i * gap - 12, y - h, gap - 12, 2100 - y + h, 22, col, edge, 9); }
}
function flyingBook(x, y, s, rot, t) {
  layer(x, y, () => {
    const f = 24 * sin(t * 12);
    path(`M0 40 C-120 -30 -300 ${-40 + f} -430 ${10 + f} L-410 ${80 + f} C-290 ${40 + f} -120 50 0 110 C120 50 290 ${40 + f} 410 ${80 + f} L430 ${10 + f} C300 ${-40 + f} 120 -30 0 40Z`, C.red, C.ink, 14);
    path(`M0 26 C-120 -46 -290 ${-62 + f} -410 ${-14 + f} L-398 ${46 + f} C-280 ${8 + f} -120 26 0 88 C120 26 280 ${8 + f} 398 ${46 + f} L410 ${-14 + f} C290 ${-62 + f} 120 -46 0 26Z`, '#fffdf4', C.ink, 11);
    line('M0 26 V88', C.ink, 9); for (const m of [-1, 1]) for (let i = 0; i < 2; i++) line(`M${m * 60} ${22 + i * 22} C${m * 150} ${-14 + i * 20} ${m * 260} ${-24 + f + i * 20} ${m * 350} ${-2 + f + i * 20}`, '#b9c4da', 7);
  }, rot, s);
}
// A phone with headphones and legs that carries one trial.
function runner(x, y, s, t, name, days, col, {go = false, tired = 0, phase = 0} = {}) {
  const p = t * 19 + phase, bob = go ? 16 * abs(sin(p)) : 5 * sin(t * 6 + phase);
  layer(x, y - bob, () => {
    for (const o of [0, PI]) { const a = go ? sin(p + o) : 0, fx = (o ? 58 : -58) + 110 * a, fy = 330 - (go ? 80 * max(0, cos(p + o)) : 0) + bob; line(`M${o ? 58 : -58} 190 Q${(o ? 58 : -58) + 70 * abs(a) + 20} 260 ${fx} ${fy}`, C.ink, 34); path(`M${fx - 34} ${fy - 26} H${fx + 20} Q${fx + 76} ${fy - 10} ${fx + 76} ${fy + 26} H${fx - 34}Z`, C.red, C.ink, 11); }
    box(-172, -262, 360, 480, 54, '#02051255'); box(-182, -276, 360, 480, 54, '#10172e', C.ink, 14); box(-158, -250, 312, 428, 34, col);
    const d = 'M-206 -130 C-216 -390 214 -390 204 -130'; line(d, C.ink, 46); line(d, C.yellow, 24); for (const u of [-206, 204]) { box(u - 36, -164, 72, 120, 32, C.ink); box(u - 25, -153, 50, 98, 24, C.yellow); }
    eyes(0, -142, 62, 40, go ? .8 : .3 * sin(t * 2), {shut: tired ? -1 : 0});
    path(tired ? 'M-34 -52 Q0 -80 34 -52' : 'M-44 -72 Q0 -10 44 -72Z', tired ? null : C.wine, C.ink, 11);
    flat(name, -2, 22, 72, '#fff', {width: 280}); flat(days, -2, 110, 66, C.yellow, {width: 280});
  }, go ? .1 : .02 * sin(t * 5 + phase), s);
}
function baton(x, y, rot, s = 1) { layer(x, y, () => { box(-92, -26, 184, 52, 26, C.yellow, C.ink, 12); flat('GRATIS', 0, 2, 38, C.ink); }, rot, s); }
function track(t, speed) { ground(1290, '#d9572b', C.ink); for (let i = 0; i < 4; i++) line(`M-200 ${1370 + i * i * 34 + i * 60} H1280`, '#ffffffb0', 8 + i * 3); for (let i = 0; i < 7; i++) { const x = ((i * 220 - t * speed) % 1540 + 1540) % 1540 - 230; layer(x, 1240, () => { line('M0 50 V-90', C.ink, 13); path('M0 -90 L92 -58 L0 -26Z', i % 2 ? C.yellow : C.mint, C.ink, 9); }); } }
turbo({score: 'turbo-1', build({at, duration}) {
  const free = at('hook', 2), one = at('one'), sixty = at('one', 5), hours = at('one', 7), two = at('two'), weeks = at('two', 5), trick = at('trick'), pass = at('trick', 4), done = at('trick', 9), stop = at('stop'), press = at('stop', 3), fin = at('end'), list = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560,
    captionHide: [[0, one], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .8}, {t: free, power: 36, flash: .4}, {t: one, power: 14, flash: .4}, {t: sixty, power: 46, flash: .5}, {t: hours, power: 24}, {t: two, power: 14, flash: .4}, {t: weeks, power: 46, flash: .5}, {t: trick, power: 14, flash: .4}, {t: pass, power: 34, flash: .3}, {t: stop, power: 16, flash: .4}, {t: press, power: 60, flash: .7}, {t: fin, power: 20, flash: .4}, {t: list, power: 28}],
    sfx: [[0, 'riser', 1], [.02, 'punch', 1], [free, 'punch', 1], [free + .04, 'ding', .8], [one, 'swing', .8], [sixty, 'punch', 1.1], [sixty + .04, 'kaching', .6], [hours, 'pop', 1], [two, 'swing', .8], [weeks, 'punch', 1.1], [weeks + .04, 'kaching', .6], [trick, 'whoosh', .9], [pass, 'pop', 1.2], [pass + .04, 'ding', .8], [done, 'boing', .7], [stop, 'bell', .9], [press, 'punch', 1.3], [press + .02, 'boom', .7], [fin, 'swing', .8], [list, 'pop', 1], [bio, 'pop', 1]],
    camera: t => t < one ? {zoom: 1.02 + .18 * exp(-6 * t), rot: .02 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Surfing on sound while the calendar blows past.
          rays(t, '#12308f', '#1d47c8', {x: 540, y: 1100, speed: .5}); halftone('#0a1a6b80', {t});
          for (let i = 0; i < 13; i++) { const v = (t * (1 + .5 * hash(i)) + hash(i + 9)) % 1; layer(1240 - 1500 * v, 620 + 760 * hash(i + 3) - 130 * v, () => { box(-58, -64, 116, 128, 14, C.paper, C.ink, 9); box(-53, -59, 106, 34, [10, 10, 0, 0], C.red); flat(String(1 + Math.floor(102 * hash(i + 40))), 0, 18, 60, C.ink); }, 5 * v + i, .8 + .5 * hash(i + 60)); }
          soundSea(t, 1430, 300, '#7434e6', C.ink, {speed: 5});
          const r = -.1 + .07 * sin(t * 5), y = 1040 + 26 * sin(t * 5 + 1), tilt = .07 * sin(t * 6);
          flyingBook(540, y + 330, 1.06, r, t);
          hero({t, x: 540 + 330 * r, y, s: .98, rot: r, tilt, turn: .2, wink: pulse(t, free + .3, .16), feet: [[-110, 322, -.1], [100, 322, .1]], left: [-256, -60 + 40 * sin(t * 9), -1.2], right: [256, -110 - 40 * sin(t * 9), 1.1], front: () => headset(tilt, .2)});
          soundSea(t, 1640, 210, '#14bd77', C.ink, {speed: 8, gap: 74, n: 16});
          speedLines(t, .3, {x: 540, y: 1000, hole: 620});
          vignette(.45);
        }],
        [one, () => {
          const won = t > sixty; stage(t, won ? 'orange' : 'blue');
          const inn = rise(t, one), tilt = .05 * sin(t * 8);
          runner(720, 1056 + 500 * (1 - inn), 1.22, t, 'BookBeat', won ? '60 dager' : '? dager', '#e5287d');
          hero({t, x: 262, y: 1130, s: .88, tilt, turn: .3, look: .8, bulge: won && t < sixty + .4 ? 1 : 0, feet: stand(), left: won ? [-212, -190 + 24 * sin(t * 13), -.9] : [-170, 100, -.2], right: [226, -60, .4], front: () => headset(tilt, .3)});
          if (won) party(t - sixty, 720, 1000);
          vignette();
        }],
        [two, () => {
          const won = t > weeks; stage(t, won ? 'orange' : 'teal');
          const inn = rise(t, two), tilt = .05 * sin(t * 8);
          runner(350, 1056 + 500 * (1 - inn), 1.22, t, 'Fabel', won ? '42 dager' : '? dager', '#5a1fc4', {phase: 2});
          hero({t, x: 812, y: 1130, s: .88, tilt, turn: -.3, look: -.8, bulge: won && t < weeks + .4 ? 1 : 0, feet: stand(), left: [-226, -60, -.4], right: won ? [212, -190 - 24 * sin(t * 13), .9] : [170, 100, .2], front: () => headset(tilt, -.3)});
          if (won) party(t - weeks, 350, 1000);
          vignette();
        }],
        [trick, () => {
          // Relay: the second trial starts when the first is out of breath.
          const passed = t > pass, u = t - pass;
          box(-200, -200, 1480, 2320, 0, down(0, 1300, '#0f8be0', '#8fdcff')); track(t, passed ? 900 : 700);
          const slow = passed ? 420 * u : 0;
          runner(330 - slow, 1070, .96, t, 'BookBeat', 'ferdig', '#e5287d', {go: !passed, tired: passed});
          runner(770 + (passed ? 14 * sin(t * 9) : 0), 1070, .96, t, 'Fabel', passed ? 'start!' : 'venter', '#5a1fc4', {go: passed, phase: 2});
          const k = ease(t, pass - .16, pass);
          baton(mix(480, 960, k) - 0, mix(1130, 1090, k) - 90 * sin(PI * k) + 14 * sin(t * 19), mix(-.4, .3, k) + 6 * k * (1 - k), 1.05);
          if (passed) { bang(u, 640, 1070, 230, C.yellow, .3); speedLines(t, .45, {x: 760, y: 1050, hole: 560}); }
          vignette(.4);
        }],
        [stop, () => {
          // One big button.
          const hit = t > press, u = t - press; stage(t, hit ? 'green' : 'red', {floor: 1450});
          almanac(820, 860, .74, .08 + .03 * sin(t * 40) * (hit ? 0 : 1), 'I MORGEN', hit ? '0 kr' : '99 kr', 0);
          const low = hit ? 58 : 0;
          box(270, 1390, 540, 130, 40, '#8c9bbd', C.ink, 15);
          box(310, 1250 + low, 460, 190 - low, [90, 90, 20, 20], hit ? '#b50f2c' : C.red, C.ink, 15); if (!hit) flat('SI OPP', 540, 1346, 104, '#fff'); else flat('SI OPP', 540, 1366, 92, '#ffd6dc');
          const go = ease(t, press - .14, press), jump = 330 * sin(PI * clamp((t - stop) / (press - stop)));
          const y = hit ? 1000 + 40 * exp(-6 * u) - 26 * abs(sin(u * 7)) : 990 - jump, tilt = .04 * sin(t * 8);
          hero({t, x: 460, y: y - 10, s: .84, squash: hit ? .16 * exp(-7 * u) : -.05, tilt, mad: hit ? 0 : .6, wink: pulse(t, press + .6, .18), feet: stand(), left: hit ? [-212, -190 + 24 * sin(t * 13), -.9] : [-240, -160, -1], right: [226, hit ? -170 : -170, 1], front: () => headset(tilt)});
          if (hit) { bang(u, 540, 1330, 340); party(u, 540, 1200); }
          if (!hit && go) speedLines(t, .5 * go, {x: 460, y: 1000});
          vignette();
        }],
        [fin, () => {
          stage(t, 'violet', {floor: 0, speed: .5});
          soundSea(t, 1500, 240, '#14bd77', C.ink, {speed: 6});
          const inn = 400 * (1 - rise(t, fin, 14, 7)), hop = 22 * abs(sin(t * 6.4)), tilt = .07 * sin(t * 6.4);
          runner(196, 1130 + inn, .7, t, 'BookBeat', '60 dager', '#e5287d'); runner(884, 1130 + inn, .7, t, 'Fabel', '42 dager', '#5a1fc4', {phase: 2});
          hero({t, x: 540, y: 1140 - hop + inn, s: .98, tilt, wink: pulse(t, fin + .7, .2), feet: stand(), ...cheer(t), front: () => headset(tilt)});
          party(t - list);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      pill('Tips fra Cashback Norge', 540, 214, 34, {bg: C.paper});
      cut(t, [
        [-1, () => { slam(t, -.4, '102 DAGER', 540, 336, 176, {fill: C.yellow, rot: -.02}); slam(t, t < free ? -.35 : free, 'GRATIS LYDBØKER', 540, 470, 112); }],
        [one, () => { if (t < sixty) slam(t, one, 'FØRST DENNE', 540, 380, 126); else { slam(t, sixty, '60 DAGER', 540, 350, 178, {fill: C.yellow, rot: -.02}); slam(t, t < hours ? sixty + .15 : hours, 'og 40 timer gratis', 540, 486, 78); } note('Nye kunder, med koden sekstidager'); }],
        [two, () => { if (t < weeks) slam(t, two, 'SÅ DENNE', 540, 380, 138); else { slam(t, weeks, '+ 6 UKER', 540, 350, 178, {fill: C.yellow, rot: -.02}); slam(t, weeks + .15, 'gratis hos Fabel', 540, 486, 80); } note('Prøveperiode. Sjekk vilkårene før du starter'); }],
        [trick, () => { slam(t, trick, 'ÉN OM GANGEN', 540, 340, 120); if (t > pass) slam(t, pass, '60 + 42 = 102', 540, 476, 124, {fill: C.yellow}); }],
        [stop, () => { slam(t, stop, t > press ? 'OPPSAGT!' : 'STOPP I TIDE', 540, 380, 136, {fill: t > press ? C.yellow : C.paper}); note('Ellers koster BookBeat fra 99 kr i måneden'); }],
        [fin, () => outro(t, fin, bio, 'GRATISLISTA', 'begge ligger der', {size: 134, small: 80})],
      ]);
    },
  };
}});
