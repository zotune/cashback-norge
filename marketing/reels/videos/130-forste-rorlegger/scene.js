// 130 · Three offers for one leak. The prices are invented and labelled so in the picture.
function pipe(d) { line(d, C.ink, 92); line(d, '#7f93b8', 66); line(d, '#b7c6e2', 34); }
function joint(x, y, rot = 0) { layer(x, y, () => { box(-34, -64, 68, 128, 14, '#5d6f94', C.ink, 12); box(-20, -52, 14, 104, 6, '#9fb0d2'); }, rot); }
function spurt(x, y, angle, length, t, w = 26) {
  const pts = [];
  for (let i = 0; i <= 12; i++) { const v = i / 12, d = length * v; pts.push([x + d * cos(angle) + 12 * v * sin(t * 30 - v * 9), y + d * sin(angle) + 520 * v * v * (length / 900), w * (.5 + 1.2 * v)]); }
  const side = k => pts.map(([a, b, r]) => `${a - sin(angle) * r * k} ${b + cos(angle) * r * k}`), d = 'M' + side(1).join(' L') + ' L' + side(-1).reverse().join(' L') + 'Z';
  path(d, null, C.ink, 20); path(d, '#28b6f6'); line('M' + side(.3).join(' L'), '#a8ecff', 10);
  const [ex, ey] = pts.at(-1);
  for (let i = 0; i < 7; i++) { const v = (t * 2.6 + i / 7) % 1; oval(ex + 150 * v * cos(angle + hash(i) - .5), ey + 180 * v * v + 60 * v * sin(angle), 12, 14, '#39c6ff', C.ink, 5); }
}
function water(y, t, fill = '#1f9fe8') {
  let d = `M-200 ${y}`; for (let i = 0; i < 8; i++) d += ` q90 ${(i % 2 ? 26 : -26) * cos(t * 5)} 180 0`;
  path(d + ' V2140 H-200Z', fill, C.ink, 13); let e = `M-200 ${y + 40}`; for (let i = 0; i < 8; i++) e += ` q90 ${(i % 2 ? -20 : 20) * cos(t * 4)} 180 0`; line(e, '#8fdcff', 11);
}
function duck(x, y, s, rot) { layer(x, y, () => { path('M-120 10 C-140 110 110 120 130 10 C140 -40 90 -30 60 -14 C40 -60 -30 -40 -40 -20 Z', C.yellow, C.ink, 12); oval(-52, -62, 66, 62, C.yellow, C.ink, 12); path('M-112 -66 L-168 -48 L-110 -34Z', C.orange, C.ink, 10); oval(-70, -76, 10, 13, C.ink); path('M0 20 Q50 60 90 6', null, '#d79a00', 10); }, rot, s); }
function offer(x, y, s, rot, name, price, fill = C.paper, stars = 4) {
  card(x, y, 420, 300, () => { flat(name, 0, -92, 46, '#4b5670', {weight: 800, width: 370}); flat(price, 0, 6, 92, C.ink, {width: 380}); for (let i = 0; i < 5; i++) layer(-96 + i * 48, 96, () => { let d = ''; for (let j = 0; j < 10; j++) { const a = j * PI / 5 - PI / 2, r = j % 2 ? 9 : 21; d += (j ? 'L' : 'M') + r * cos(a) + ' ' + r * sin(a); } path(d + 'Z', i < stars ? C.orange : '#cfd6e6', C.ink, 4); }); }, {s, rot, fill});
}
turbo({score: 'turbo-1', build({at, duration}) {
  const first = at('hook', 5), man = at('hook', 6), how = at('how'), once = at('how', 2), come = at('how', 7), diff = at('diff'), sum = at('diff', 3), free = at('free'), zero = at('free', 2), nope = at('free', 6), fin = at('end'), bio = at('end', 6);
  const offers = [['Rørlegger A', '24 000 kr', 3], ['Rørlegger B', '19 500 kr', 4], ['Rørlegger C', '15 000 kr', 5]];
  return {
    captionY: 1550,
    captionHide: [[0, how], [fin, duration]],
    hits: [{t: .02, power: 48, flash: .7}, {t: first, power: 46, flash: .5}, {t: man, power: 20}, {t: how, power: 14, flash: .5}, {t: once, power: 24}, ...[0, .16, .32].map(d => ({t: come + d, power: 18})), {t: diff, power: 14, flash: .4}, {t: sum, power: 48, flash: .6}, {t: free, power: 14, flash: .4}, {t: zero, power: 36, flash: .4}, ...[0, .16, .32].map(d => ({t: nope + d, power: 26})), {t: fin, power: 22, flash: .5}],
    sfx: [[0, 'hose', 1.1], [0, 'boom', .8], [.6, 'hose', .8], [1.2, 'hose', .7], [first, 'punch', 1.2], [first + .04, 'kaching', .6], [how, 'swing', .7], [once, 'click', 1.2], [once + .04, 'ding', .8], ...[0, .16, .32].map(d => [come + d, 'whoosh', .8]), [diff, 'pop', .9], [sum, 'punch', 1.2], [sum + .04, 'coins', 1], [zero, 'ding', 1], ...[0, .16, .32].map(d => [nope + d, 'punch', .9]), [fin, 'splash', .9], [fin + .2, 'bubbles', .8], [bio, 'pop', 1]],
    camera: t => t < how ? {zoom: 1.02 + .2 * exp(-5 * t) + .06 * exp(-6 * abs(t - first)), rot: .014 * sin(t * 13)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Too few hands for too many leaks.
          stage(t, 'teal', {floor: 0, speed: .4});
          pipe('M-80 760 H700 Q800 760 800 860 V2000'); pipe('M300 760 V2000');
          joint(120, 760, 0); joint(640, 760, 0); joint(800, 1080, PI / 2); joint(300, 1240, PI / 2);
          const panic = sin(t * 26);
          spurt(640, 720, -1.05, 300, t, 24); spurt(120, 726, -1.9, 260, t + 1, 22); if (t > .5) spurt(838, 1080, -.35, 330, t + 2, 26); if (t > 1) spurt(262, 1240, PI + .4, 330, t + 3, 24);
          hero({t, x: 480, y: 1140 + 6 * panic, s: .94, rot: .05 * sin(t * 13), bulge: 1, look: sin(t * 8) > 0 ? .8 : -.8, tilt: .09 * sin(t * 15), feet: [[-52, 312, 0], [mix(52, 290, ease(t, .5, .7)), mix(312, 60, ease(t, .5, .7)), -1.1]], left: [-191, 104 + 10 * panic, -.6], right: [176, -386 + 8 * panic, .3]});
          water(mix(1480, 1340, ease(t, 0, how)), t);
          duck(880, mix(1470, 1330, ease(t, 0, how)) + 12 * sin(t * 6), .62, .1 * sin(t * 5));
          // The first bill unrolls on the word.
          const k = rise(t, first - .06, 15, 7);
          if (k > 0) card(826, 1030 - 760 * (1 - k), 470, 370, () => { flat('Fikser i dag', 0, -30, 54, '#4b5670', {weight: 800}); flat('24 000 kr', 0, 74, 104, C.red, {width: 410}); }, {rot: .07 + .02 * sin(t * 9), head: 'TILBUD NR. 1'});
          vignette(.4);
        }],
        [how, () => {
          stage(t, 'blue');
          const inn = rise(t, how, 14, 8), tap = pulse(t, once, .13), sent = t > once;
          phone(690, 960 + 700 * (1 - inn), 1, .03 * sin(t * 2.5), () => {
            box(-254, -406, 508, 130, 0, '#1457e6'); flat('Ny jobb', 0, -316, 56, '#fff');
            card(0, -160, 440, 180, () => { flat('Hva trenger du?', -190, -44, 38, '#4b5670', {align: 'left', weight: 800}); flat('Lekkasje på badet', -190, 22, 46, C.ink, {align: 'left', width: 380}); }, {r: 24});
            card(0, 40, 440, 130, () => { [0, 1, 2].forEach(i => box(-196 + i * 134, -44, 120, 88, 14, ['#8fd6ff', '#b7c6e2', '#7f93b8'][i], C.ink, 6)); }, {r: 24});
            box(-190, 180, 380, 120, 30, sent ? C.mint : C.yellow, C.ink, 11); flat(sent ? 'SENDT' : 'LEGG UT', 0, 242, 60, C.ink);
          });
          [0, 1, 2].forEach(i => { const u = t - come - i * .16, k = clamp((u + .16) / .2); if (k > 0) offer(mix(1400, 690 + (i - 1) * 24, k), mix(300 + i * 160, 760 + i * 210, k) - 60 * sin(PI * k), .82, mix(.8, (i - 1) * .07, k), offers[i][0], offers[i][1], C.paper, offers[i][2]); });
          hero({t, x: 216, y: 1160 + 400 * (1 - inn), s: .9, turn: .3, look: .8, tilt: .05 * sin(t * 6), wink: pulse(t, once + .5, .18), bulge: t > come && t < come + .7 ? 1 : 0, feet: stand(), left: [-170, 100, -.2], right: [mix(200, 330, tap), mix(20, 60, tap), .4]});
          vignette();
        }],
        [diff, () => {
          const won = t > sum; stage(t, won ? 'green' : 'violet');
          // Bars with the offers on top; the quokka stands on the lowest price.
          const hs = [560, 440, 320], xs = [196, 540, 884];
          offers.forEach(([name, price], i) => { const k = rise(t, diff + i * .1, 14, 9), h = hs[i] * k, y = 1440 - h, on = won && i === 2; box(xs[i] - 150, y, 300, h, [28, 28, 0, 0], on ? C.mint : i ? '#7f93b8' : C.red, C.ink, 13); flat(price.replace(' kr', ''), xs[i], y + 74, 78, on ? C.deep : '#fff', {width: 270}); flat(name.slice(-1), xs[i], y + 176, 110, on ? '#04261d66' : '#ffffff70'); });
          const y = 1440 - hs[2] - 230, hop = won ? 34 * abs(sin(t * 9)) : 0;
          hero({t, x: 884, y: y - hop, s: .72, tilt: .06 * sin(t * 8), bulge: won ? 0 : .8, look: -.6, turn: -.3, wink: pulse(t, sum + .6, .18), feet: stand(), left: won ? [-212, -196, -1] : [-190, -40, -.5], right: won ? [212, -196, 1] : [150, 110, .2]});
          if (won) { const a = ease(t, sum, sum + .2), top = 1440 - hs[0], low = 1440 - hs[2]; line(`M330 ${top} H372 M372 ${top} V${mix(top, low, a)} M330 ${low} H372`, C.ink, 30); line(`M330 ${top} H372 M372 ${top} V${mix(top, low, a)} M330 ${low} H372`, C.yellow, 15); coins(t - sum, 540, 900, 38); }
          vignette();
        }],
        [free, () => {
          const kick = t > nope - .08; stage(t, kick ? 'orange' : 'green');
          const u = t - nope;
          offers.forEach(([name, price, stars], i) => { const v = t - nope - i * .16, k = rise(t, free + i * .06, 15, 8); if (v < 0) offer(800, 1240 - i * 230, .82 * k, .04 * sin(t * 5 + i), name, price, C.paper, stars); else if (v < .9) offer(800 + 1500 * v, 1240 - i * 230 - 700 * v + 900 * v * v, .82, v * 10, name, price, C.paper, stars); });
          const n = Math.floor(clamp(u / .48) * 3), jab = u > 0 && u < .6 ? abs(sin(u / .16 * PI / 2 + PI / 2)) : 0;
          hero({t, x: 330, y: 1130, s: .96, hands: 'glove', turn: .3, look: .8, mad: kick && u < .7 ? .5 : 0, tilt: .05 * sin(t * 8), wink: pulse(t, nope + 1, .2), feet: stand(), left: [-190, 40, -.3], right: [mix(170, 360, jab), mix(20, 60 - 190 * min(2, n), kick && u < .5 ? 1 : 0), .1]});
          [0, 1, 2].forEach(i => bang(t - nope - i * .16, 760, 1240 - i * 230, 190, C.yellow, .3, i + 1));
          vignette();
        }],
        [fin, () => {
          // Calm water, one duck.
          stage(t, 'sky', {floor: 0, speed: .35});
          const inn = rise(t, fin, 12, 7), bob = 14 * sin(t * 4), y = 1330 + 300 * (1 - inn);
          hero({t, x: 520, y: y - 190 + bob, s: .94, tilt: .06 * sin(t * 4), wink: pulse(t, fin + .7, .2), feet: null, ...cheer(t)});
          water(y, t); duck(820, y - 6 + 16 * sin(t * 4 + 1), .8, .1 * sin(t * 4)); duck(180, y + 6 + 16 * sin(t * 4 + 2), .56, -.1 * sin(t * 4));
          for (let i = 0; i < 12; i++) { const v = (t * .35 + i / 12) % 1; bubble(1080 * hash(i + 3), y - 760 * v, (18 + 26 * hash(i)) * (1 - .3 * v)); }
          party(t - fin);
          vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Mittanbud');
      cut(t, [
        [-1, () => { slam(t, -.4, 'IKKE SI JA', 540, 326, 130); slam(t, t < first ? -.35 : first, 'TIL DEN FØRSTE!', 540, 458, 116, {fill: C.yellow, rot: -.03}); }],
        [how, () => { slam(t, how, 'BESKRIV JOBBEN', 540, 330, 112); if (t > once) slam(t, once, 'ÉN GANG', 540, 456, 136, {fill: C.yellow}); }],
        [diff, () => { if (t < sum) slam(t, diff, 'SAMME JOBB', 540, 380, 132); else { slam(t, sum, '9 000 KR', 540, 360, 200, {fill: C.yellow, rot: -.02}); slam(t, sum + .15, 'i forskjell', 540, 500, 84); } note('Oppdiktet eksempel'); }],
        [free, () => { slam(t, zero, 'GRATIS Å SPØRRE', 540, 336, 108, {fill: C.yellow}); if (t > nope) slam(t, nope, 'LOV Å SI NEI', 540, 462, 108); }],
        [fin, () => outro(t, fin, bio, 'FÅ FLERE TILBUD', 'før du velger', {size: 108})],
      ]);
    },
  };
}});
