// 135 · Three switches, three bonuses. Sources and what was left out are in script.json.
const SWITCHES = [['MOBIL', 300, C.blue], ['STRØM', 280, C.orange], ['NETT', 300, '#8f5bff']];
function icon(kind, x, y, s) {
  layer(x, y, () => {
    if (kind === 0) { box(-44, -78, 88, 156, 18, '#fff', C.ink, 10); box(-30, -56, 60, 96, 6, '#8fd6ff'); oval(0, 58, 8, 8, C.ink); }
    if (kind === 1) path('M20 -88 L-56 16 H-6 L-22 88 L58 -22 H8Z', C.yellow, C.ink, 11);
    if (kind === 2) { for (const r of [92, 58]) { line(`M${-r * .8} ${-r * .55 + 24} Q0 ${-r * 1.35 + 24} ${r * .8} ${-r * .55 + 24}`, C.ink, 32); line(`M${-r * .8} ${-r * .55 + 24} Q0 ${-r * 1.35 + 24} ${r * .8} ${-r * .55 + 24}`, '#fff', 15); } oval(0, 44, 21, 21, '#fff', C.ink, 9); }
  }, 0, s);
}
// Knife switch: `on` 0 is up/left (red), 1 is right (green).
function lever(x, y, s, kind, on, t, {name = true} = {}) {
  const [label, , col] = SWITCHES[kind];
  layer(x, y, () => {
    box(-142, -230, 308, 520, 46, '#02051255'); box(-154, -246, 308, 520, 46, linear(-150, -240, 150, 270, '#fffdf4', '#c9d3e8'), C.ink, 15);
    box(-120, -212, 240, 150, 28, col, C.ink, 11); icon(kind, 0, -138, .72);
    box(-92, -36, 184, 214, 50, '#1b2446', C.ink, 12); box(-74, -20, 148, 182, 40, on > .5 ? '#12b873' : '#a80f2c');
    const v = mix(110, 26, on); box(-68, v - 48, 136, 96, 32, '#fff', C.ink, 12); line(`M-32 ${v - 12} H32 M-32 ${v + 12} H32`, '#9fb0d2', 9);
    if (name) flat(label, 0, 226, 54, C.ink, {width: 270});
  }, 0, s);
}
function wallet(x, y, s, rot, t, {open = 0, fat = 0} = {}) {
  layer(x, y, () => {
    if (fat > 0) for (let i = 0; i < 5; i++) layer(-130 + i * 64, -120 - 90 * fat, () => { box(-90, -60, 180, 230, 12, i % 2 ? '#19c47a' : '#12a566', C.ink, 10); oval(0, 0, 34, 34, '#8ff5c4', C.ink, 6); }, (i - 2) * .13);
    layer(0, -120, () => box(-250, -190 * open - 10, 500, 200 * open + 20, 30, '#7a3a14', C.ink, 14), 0);
    box(-262, -130, 540, 330, 44, '#02051255'); box(-274, -146, 548, 330, 44, linear(-270, -140, 270, 180, '#c26a2c', '#8a4416'), C.ink, 16); box(-250, -122, 500, 282, 32, null, '#f0b070', 6);
    path('M274 -50 H150 Q96 -50 96 16 Q96 82 150 82 H274Z', '#a4561c', C.ink, 13); oval(168, 16, 25, 25, C.yellow, C.ink, 9);
    for (const u of [-140, -30]) { oval(u, 6, 36, 40, '#fff', C.ink, 9); oval(u + 6 * sin(t * 4), 12, 16, 18, C.ink); } path(fat > .5 ? 'M-124 76 Q-86 124 -46 76Z' : 'M-124 104 Q-86 66 -46 104', fat > .5 ? '#4a0d1c' : null, C.ink, 11);
  }, rot, s);
}
function moth(x, y, s, t) { layer(x, y, () => { const f = .5 + .5 * abs(sin(t * 18)); for (const side of [-1, 1]) layer(0, 0, () => { path('M0 -10 C40 -110 150 -110 150 -30 C150 20 60 40 0 20Z', '#d8c7a4', C.ink, 9); path('M0 10 C60 30 110 60 80 100 C40 120 0 60 0 20Z', '#c4ae84', C.ink, 9); oval(92, -46, 20, 20, '#8a7450'); }, 0, side * f, 1); oval(0, 10, 22, 56, '#8a7450', C.ink, 9); for (const u of [-9, 9]) oval(u, -34, 9, 10, '#fff', C.ink, 5); line('M-8 -50 L-34 -92 M8 -50 L34 -92', C.ink, 7); }, .1 * sin(t * 9), s); }
turbo({score: 'turbo-0', build({at, duration}) {
  const flip = at('hook', 2), three = at('hook', 3), mob = at('mob'), pow1 = at('pow'), net = at('net'), pays = [at('mob', 3), at('pow', 4), at('net', 3)], sum = at('sum'), total = at('sum', 2), rule = at('rule'), site = at('rule', 2), order = at('rule', 5), nothing = at('rule', 9), check = at('check'), dear = at('check', 8), fin = at('end'), bio = at('end', 3);
  const who = ['OneCall', 'Kilden Kraft', 'Telia bredbånd'], tones = ['blue', 'orange', 'violet'];
  const shot = (kind, start, pay) => t => {
    // The quokka swings on a lever as tall as itself.
    const on = ease(t, pay - .12, pay), won = t > pay; stage(t, won ? 'green' : tones[kind], {speed: .5});
    const inn = rise(t, start, 18, 9);
    lever(740, 1130 + 500 * (1 - inn), 1.34 * (1 + .05 * thud(t, pay)), kind, on, t);
    const hx = 740 + 40, hy = 1130 + 1.34 * mix(110, 26, on);
    hero({t, x: 330, y: 1130 + (won ? -30 * abs(sin(t * 8)) : 0), s: .94, turn: .3, look: .8, rot: .05 - .07 * on, mad: won ? 0 : .5, tilt: .05 * sin(t * 9), wink: pulse(t, pay + .4, .16), feet: stand(), left: won ? [-212, -190, -1] : [-170, 60, -.4], right: [won ? 230 : (hx - 330) / .94 - 60, won ? -60 : (hy - 1130) / .94, .4]});
    // Earlier winnings stay on the counter.
    for (let i = 0; i <= kind; i++) if (t > pays[i]) pill(SWITCHES[i][1] + ' kr', 250 + i * 290, 712, 58, {s: spring(t - pays[i] + .04, 18, 8), bg: C.mint});
    if (won) coins(t - pay, 740, 980, 24);
    vignette();
  };
  return {
    captionY: t => t >= rule ? 1612 : 1560,
    captionHide: [[0, mob], [fin, duration]],
    hits: [{t: .02, power: 40, flash: .6}, {t: flip, power: 40, flash: .4}, ...[0, .1, .2].map(d => ({t: three + d, power: 20})), {t: mob, power: 14, flash: .4}, {t: pow1, power: 14, flash: .4}, {t: net, power: 14, flash: .4}, ...pays.map(p => ({t: p, power: 44, flash: .4})), {t: sum, power: 14, flash: .3}, {t: total, power: 60, flash: .8}, {t: rule, power: 14, flash: .4}, {t: site, power: 26}, {t: order, power: 26}, {t: nothing, power: 40, flash: .4}, {t: check, power: 14, flash: .4}, {t: dear, power: 36, flash: .3}, {t: fin, power: 22, flash: .5}],
    sfx: [[0, 'pop', 1], [.1, 'scratch', .7], [flip, 'punch', 1], ...[0, .1, .2].map(d => [three + d, 'click', 1.2]), ...pays.flatMap(p => [[p - .05, 'click', 1.3], [p, 'punch', .9], [p + .04, 'kaching', .7]]), [sum, 'riser', .6], [total, 'boom', 1], [total + .03, 'coins', 1.2], [site, 'pop', 1], [order, 'ding', .9], [nothing, 'buzz', .9], [check, 'whoosh', .7], [dear, 'punch', 1], [dear + .04, 'scratch', .6], [fin, 'boing', .8], [bio, 'pop', 1]],
    camera: t => t < mob ? {zoom: 1.02 + .2 * exp(-5 * t) + .05 * exp(-6 * abs(t - three)), rot: .01 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          const off = t < flip; stage(t, off ? 'red' : 'violet', {speed: .5});
          if (off) {
            // Upside down, shaken, and only a moth comes out.
            hero({t, x: 540, y: 1150, s: .92, bulge: 1, look: 0, tilt: .08 * sin(t * 18), feet: stand(), left: [-270, -290 + 16 * sin(t * 26), -.5], right: [270, -290 - 16 * sin(t * 26), .5]});
            wallet(540, 740 + 14 * sin(t * 26), .96, PI + .06 * sin(t * 26), t, {open: .5}); for (const side of [-1, 1]) paw(540 + side * 262, 872 + 14 * side * -sin(t * 26), side * .4, 1);
            const u = t / flip; moth(820 + 90 * sin(t * 6), 1060 - 260 * u, 1, t);
          } else {
            [0, 1, 2].forEach(i => { const u = t - flip - i * .07, k = spring(u + .06, 15, 8); lever(196 + i * 344, 960 + 700 * (1 - k), 1.02, i, ease(t, three + i * .1 - .05, three + i * .1 + .04), t); });
            hero({t, x: 540, y: 1494, s: .7, tilt: .06 * sin(t * 8), look: 0, bulge: t > three ? 1 : 0, feet: null, ...cheer(t, 70, 230)});
          }
          vignette();
        }],
        [mob, () => shot(0, mob, pays[0])(t)], [pow1, () => shot(1, pow1, pays[1])(t)], [net, () => shot(2, net, pays[2])(t)],
        [sum, () => {
          const won = t > total; stage(t, won ? 'green' : 'blue', {speed: .6});
          const k = won ? spring(t - total + .04, 13, 6) : 0;
          wallet(540, 1290, 1.06 * (1 + .1 * thud(t, total)), .03 * sin(t * (won ? 24 : 6)), t, {fat: k});
          hero({t, x: 540, y: 960 - 90 * k, s: .78, tilt: .06 * sin(t * 8), bulge: won && t < total + .45 ? 1 : 0, wink: pulse(t, total + .7, .18), feet: null, ...cheer(t)});
          if (!won) [0, 1, 2].forEach(i => { const v = clamp((t - sum) / max(.1, total - sum)); pill(SWITCHES[i][1] + ' kr', mix(250 + i * 290, 540, v), mix(712, 1240, v * v), 58, {bg: C.mint, s: 1 - .4 * v}); });
          else { for (let i = 0; i < 3; i++) coins(t - total - i * .2, 540, 1130, 26, {seed: 77 + i * 9}); }
          vignette();
        }],
        [rule, () => {
          // Two stops in the right order; the shortcut ends in nothing.
          const bad = t > nothing; stage(t, bad ? 'red' : 'violet');
          const stop = (x, at0, n, text, col) => { if (t > at0 - .05) layer(x, 930, () => { box(-196, -170, 412, 360, 40, '#02051255'); box(-208, -184, 416, 360, 40, C.paper, C.ink, 14); oval(0, -92, 66, 66, col, C.ink, 12); flat(n, 0, -88, 84, '#fff'); flat(text, 0, 66, 70, C.ink, {width: 370}); }, 0, spring(t - at0 + .05, 17, 8)); };
          stop(270, site, '1', 'BONUSSIDEN', C.green); stop(810, order, '2', 'BESTILL', C.blue);
          if (t > order) { const v = ease(t, order, order + .2); line(`M490 930 H${mix(490, 580, v)}`, C.ink, 44); line(`M490 930 H${mix(490, 580, v)}`, C.yellow, 24); }
          const x = mix(270, 810, ease(t, order - .15, order + .1));
          hero({t, x, y: 1410 - 40 * abs(sin(t * 8)), s: .74, tilt: .06 * sin(t * 8), bulge: bad ? 1 : 0, look: 0, feet: null, ...(bad ? {left: [-120, -250, -.3], right: [120, -250, .3]} : cheer(t, 40, 226))});
          if (bad) stamp(t, nothing, '0 KR', 540, 930, 190, {rot: -.12});
          vignette();
        }],
        [check, () => {
          // A scale: the bonus against the new monthly price.
          const heavy = ease(t, dear - .15, dear + .05), wob = .05 * sin(t * 5) * (1 - heavy), a = mix(-.12, .24, heavy) + wob; stage(t, 'orange');
          line('M540 860 V1440', C.ink, 46); line('M540 860 V1440', '#8c9bbd', 24); path('M400 1440 Q420 1370 540 1370 Q660 1370 680 1440Z', '#5b6788', C.ink, 13);
          layer(540, 860, () => { line('M-330 0 H330', C.ink, 44); line('M-330 0 H330', C.yellow, 22); oval(0, 0, 36, 36, C.yellow, C.ink, 12); }, a);
          for (const [side, text, col, sub] of [[-1, '880 KR', C.mint, 'bonus'], [1, '+ ? KR', '#ff9aa8', 'per måned']]) { const px = 540 + side * 330 * cos(a), py = 860 + side * 330 * sin(a); line(`M${px} ${py} L${px - 130} ${py + 260} M${px} ${py} L${px + 130} ${py + 260}`, C.ink, 9); path(`M${px - 180} ${py + 260} H${px + 180} Q${px + 150} ${py + 340} ${px} ${py + 340} Q${px - 150} ${py + 340} ${px - 180} ${py + 260}Z`, '#c9d2e6', C.ink, 12); layer(px, py + 176, () => { box(-150, -84, 300, 168, 24, col, C.ink, 12); flat(text, 0, -18, 74, C.ink, {width: 270}); flat(sub, 0, 46, 40, C.ink, {weight: 800}); }, side === 1 ? .03 * sin(t * 30) * heavy : 0, side === 1 ? 1 + .25 * heavy : 1); }
          hero({t, x: 540, y: 1430, s: .62, look: heavy > .5 ? .8 : -.8, bulge: heavy > .5 ? 1 : 0, tilt: .1 * heavy, feet: null, left: [-190, -110, -.7], right: [190, -110, .7]});
          vignette();
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1480, speed: .45});
          const inn = rise(t, fin, 14, 7), hop = 24 * abs(sin(t * 6.4));
          wallet(740, 1290 + 400 * (1 - inn) - hop, .84, .05 * sin(t * 6.4), t, {fat: 1});
          hero({t, x: 340, y: 1160 - hop + 400 * (1 - inn), s: .98, tilt: .06 * sin(t * 6.4), turn: .2, wink: pulse(t, fin + .6, .2), feet: stand(), left: [-216, -190 + 24 * sin(t * 13), -1], right: [236, -40, .4]});
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('OneCall, Kilden Kraft og Telia');
      const single = (i, start) => () => { if (t < pays[i]) slam(t, start, who[i].toUpperCase(), 540, 400, 124); else slam(t, pays[i], '+' + SWITCHES[i][1] + ' KR', 540, 390, 190, {fill: C.yellow, rot: -.02}); note(['NettBonus', 'Sparebørsen', 'NettBonus'][i] + ' · nye kunder · når bestillingen er godkjent'); };
      cut(t, [
        [-1, () => { slam(t, -.4, 'TOM LOMMEBOK?', 540, 330, 118); if (t > flip) slam(t, flip, 'BYTT 3 TING', 540, 466, 148, {fill: C.yellow, rot: -.03}); }],
        [mob, single(0, mob)], [pow1, single(1, pow1)], [net, single(2, net)],
        [sum, () => { if (t < total) slam(t, sum, 'TIL SAMMEN', 540, 380, 132); else { slam(t, total, '880 KR', 540, 360, 210, {fill: C.yellow, rot: -.02}); slam(t, total + .15, 'tilbake, hvis du bytter alle tre', 540, 506, 60); } note('Bonuser 24. desember 2026'); }],
        [rule, () => { slam(t, rule, 'RIKTIG REKKEFØLGE', 540, 330, 96); if (t > nothing) slam(t, nothing, 'ELLERS FÅR DU 0', 540, 458, 112, {fill: C.yellow}); }],
        [check, () => { slam(t, check, 'ER DEN NYE', 540, 330, 120); if (t > dear) slam(t, dear, 'DYRERE?', 540, 470, 160, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'BYTT 3 TING', 'opptil 880 kr tilbake', {size: 136, small: 78})],
      ]);
    },
  };
}});
