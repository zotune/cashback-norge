// 133 · The mark-up is a mosquito. Both price lists are Kilden Kraft's own agreements (script.json).
function mosquito(x, y, s, rot, t, {full = .5, dizzy = false, legs = 0} = {}) {
  // Faces left; the tip of the snout is at (-330, 120).
  layer(x, y, () => {
    const flap = sin(t * 70);
    for (const [r, k] of [[-.5, 1], [.15, .8]]) layer(40, -110, () => path('M0 0 C30 -260 190 -350 300 -250 C330 -140 160 -30 0 0Z', '#d9f3ffb8', C.ink, 9), r + .3 * flap, k);
    for (const [a, b] of [[-20, 0], [40, 1], [100, 2]]) { const d = `M${a} 60 L${a - 60 + b * 80} 190 L${a - 80 + b * 110} ${330 + legs + 12 * sin(t * 20 + b)}`; line(d, C.ink, 22); line(d, '#5b6788', 9); }
    const w = 150 + 120 * full, h = 70 + 110 * full;
    layer(90 + w * .8, 70 + h * .4, () => { oval(0, 0, w, h, radial(-w * .3, -h * .4, w * 1.3, '#ff9aa8', '#ff3048', '#a80f2c'), C.ink, 14); const p = new Path2D(); p.ellipse(0, 0, w - 10, h - 10, 0, 0, tau); ctx.save(); ctx.clip(p); for (let i = 0; i < 4; i++) line(`M${-w * .5 + i * w * .36} ${-h} q30 ${h} 0 ${h * 2}`, '#7a0a20', 13); for (let i = 0; i < Math.round(9 * full); i++) layer(-w * .5 + (i % 3) * w * .45, h * .55 - Math.floor(i / 3) * 56 + 6 * sin(t * 9 + i), () => coin(t * 3 + i, 30)); ctx.restore(); oval(-w * .35, -h * .5, w * .22, h * .14, '#ffffff80'); }, .22);
    oval(20, 0, 110, 96, linear(-90, -90, 90, 90, '#7f8cb0', '#3a4568'), C.ink, 14);
    line('M-140 20 L-330 120', C.ink, 34); line('M-140 20 L-330 120', full > .9 ? C.yellow : '#c9d2e6', 15);
    oval(-90, -20, 92, 86, linear(-160, -90, 0, 90, '#8f9cc0', '#46527a'), C.ink, 14); line('M-120 -96 q-30 -80 -90 -90 M-70 -100 q0 -80 -40 -120', C.ink, 12);
    for (const u of [-132, -50]) { oval(u, -34, 42, 46, '#fff', C.ink, 9); if (dizzy) line(`M${u - 18} -52 l36 36 M${u + 18} -52 l-36 36`, C.ink, 11); else { oval(u - 12, -24, 18, 20, C.red); oval(u - 12, -24, 9, 11, C.ink); } }
    if (!dizzy) line('M-186 -92 L-96 -72 M-10 -92 L-84 -72', C.ink, 18);
  }, rot, s);
}
function socket(x, y, s, t, hurt = 0) {
  layer(x, y, () => { box(-168, -158, 360, 360, 60, '#02051255'); box(-180, -180, 360, 360, 60, '#fffdf4', C.ink, 15); oval(0, 0, 138, 138, '#e3e8f3', C.ink, 11); for (const u of [-54, 54]) { oval(u, -8, 27, 30, C.ink); if (hurt) oval(u + 6 * sin(t * 30), -14, 9, 10, '#fff'); } path(hurt ? 'M-40 82 Q0 48 40 82' : 'M-40 66 Q0 96 40 66', null, C.ink, 12); if (hurt) for (const u of [-96, 96]) path(`M${u} ${20 + 60 * ((t * 1.6) % 1)} q-18 30 0 40 q18 -10 0 -40Z`, '#39c6ff', C.ink, 6); }, .03 * sin(t * 34) * hurt, s);
}
function plan(x, y, s, name, unit, month, year, on) {
  card(x, y, 460, 520, () => { flat(name, 0, -200, 54, on ? C.deep : C.ink, {width: 410}); flat(unit, 0, -96, 82, C.ink, {width: 400}); flat('påslag per kWh', 0, -30, 38, '#4b5670', {weight: 800}); line('M-190 16 H190', '#b9c4da', 7); flat(month, 0, 76, 66, C.ink, {width: 400}); flat('i måneden', 0, 126, 38, '#4b5670', {weight: 800}); if (year) flat(year, 0, 210, 62, on ? C.deep : C.red, {width: 410}); }, {s, fill: on ? C.mint : C.paper});
}
turbo({score: 'turbo-2', build({at, duration}) {
  const sucks = at('hook', 1), wall = at('hook', 5), what = at('what'), name = at('what', 2), each = at('what', 7), ex = at('ex'), sum = at('ex', 5), check = at('check'), mark = at('check', 1), month = at('check', 3), back = at('back'), smack = at('back', 10), fin = at('end'), bio = at('end', 3);
  return {
    captionY: 1560,
    captionHide: [[0, what], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .6}, {t: sucks, power: 22}, {t: wall, power: 46, flash: .5}, {t: what, power: 14, flash: .4}, {t: name, power: 44, flash: .4}, ...[0, .2, .4].map(d => ({t: each + d, power: 14})), {t: ex, power: 14, flash: .4}, {t: sum, power: 48, flash: .5}, {t: check, power: 14, flash: .4}, {t: mark, power: 26}, {t: month, power: 26}, {t: back, power: 14, flash: .4}, {t: smack, power: 64, flash: .9}, {t: fin, power: 22, flash: .4}],
    sfx: [[0, 'mosquito', 1.2], [.1, 'slurp', 1], [sucks + .3, 'slurp', .9], [wall, 'slurp', 1], [wall, 'boom', .8], [what, 'mosquito', .8], [name, 'punch', 1.1], ...[0, .2, .4].map(d => [each + d, 'slurp', .7]), [ex, 'pop', .9], [ex + .3, 'pop', .9], [sum, 'punch', 1.1], [sum + .04, 'kaching', .6], [check, 'whoosh', .7], [mark, 'ding', .8], [month, 'ding', .8], [back, 'mosquito', 1.1], [smack - .16, 'swing', 1.1], [smack, 'punch', 1.3], [smack + .02, 'boom', .8], [smack + .05, 'coins', 1.2], [fin, 'boing', .8], [bio, 'pop', 1]],
    camera: t => t < what ? {zoom: 1.02 + .2 * exp(-5 * t) + .1 * exp(-5 * abs(t - wall)), rot: .012 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Money leaves through the wall, one gulp at a time.
          stage(t, 'teal', {speed: .5});
          const gulp = abs(sin(t * 7)), full = .3 + .6 * ease(t, 0, what) + .06 * gulp;
          socket(190, 940, 1.1, t, 1);
          mosquito(620, 820 + 10 * sin(t * 14), 1.12, .02 * sin(t * 9), t, {full});
          for (let i = 0; i < 5; i++) { const v = (t * 1.8 + i / 5) % 1; layer(mix(250, 520, v), mix(954, 830, v), () => coin(t * 9 + i, 25)); }
          hero({t, x: 330, y: 1290, s: .76, bulge: 1, look: .7, turn: .2, tilt: .08 * sin(t * 16), feet: [[-52, 200, 0], [52, 200, 0]], left: [-196, -150 + 20 * sin(t * 22), -.8], right: [206, -170 - 20 * sin(t * 22), .8]});
          vignette(.4);
        }],
        [what, () => {
          stage(t, 'red');
          const known = t > name, k = [0, .2, .4].reduce((n, d) => n + (t > each + d ? 1 : 0), 0);
          mosquito(520, 850 + 16 * sin(t * 9), 1.2, .03 * sin(t * 5), t, {full: .5 + .17 * k + .06 * exp(-8 * abs((t - each) % .2)), legs: -60});
          if (known) layer(470, 1260, () => { line('M-160 -60 L-40 -210 M200 -60 L80 -210', C.ink, 13); box(-290, -70, 600, 190, 26, C.yellow, C.ink, 15); flat('PÅSLAG', 10, 30, 142, C.ink, {width: 540}); }, .05 * sin(t * 7) + .3 * thud(t, name, 18), 1);
          hero({t, x: 900, y: 1210, s: .66, turn: -.3, look: -.8, mad: known ? .7 : 0, tilt: .05 * sin(t * 8), feet: stand(), left: [-216, -60 + 14 * sin(t * 9), -.6], right: [170, 90, .2]});
          vignette();
        }],
        [ex, () => {
          const won = t > sum; stage(t, won ? 'violet' : 'blue');
          plan(284, 1010, spring(t - ex + .06, 16, 8), 'Spot Standard', '14,90 øre', '35 kr', won ? '2 804 kr/år' : '', false);
          plan(796, 1010, t < ex + .22 ? 0 : spring(t - ex - .22, 16, 8), 'Spot Garanti', '5,90 øre', '59 kr', won ? '1 652 kr/år' : '', won);
          mosquito(300, 604 + 5 * sin(t * 13), .42, -.04, t, {full: won ? 1 : .6});
          hero({t, x: 540, y: 1436, s: .52, tilt: .06 * sin(t * 7), bulge: won && t < sum + .5 ? 1 : 0, feet: null, ...cheer(t, 60, 236)});
          if (won) coins(t - sum, 540, 900, 34);
          vignette();
        }],
        [check, () => {
          // The bill, under glass.
          stage(t, 'orange');
          const k = ease(t, month - .22, month), a = ease(t, mark - .22, mark), inn = rise(t, check, 14, 9);
          card(560, 1030 + 700 * (1 - inn), 800, 740, () => { [['Strømpris', 'følger markedet', -170], ['Påslag', '14,90 øre', -20], ['Månedspris', '35 kr', 130]].forEach(([l, v, y], i) => { const on = i === 1 && t > mark || i === 2 && t > month; if (on) box(-370, y - 62, 740, 124, 22, C.yellow, C.ink, 10); flat(l, -340, y, 58, C.ink, {align: 'left', weight: 800}); flat(v, 340, y, i ? 62 : 44, i ? C.red : '#4b5670', {align: 'right', width: 380}); }); flat('eksempel: Spot Standard', 0, 286, 38, '#4b5670', {weight: 800}); }, {rot: -.02, head: 'STRØMREGNING'});
          hero({t, x: 190, y: 1440 + 400 * (1 - inn), s: .56, turn: .4, look: .8, mad: .3, tilt: .05 * sin(t * 6), feet: null, left: [-170, 110, -.2], right: [230, -90, .5]});
          magnifier(mix(mix(900, 800, a), 820, k), mix(mix(700, 1010, a), 1160, k), 128, -.5, () => { box(-200, -200, 400, 400, 0, C.yellow); flat(t > month ? '35 kr' : t > mark ? '14,90' : '?', 0, 4, t > mark ? 78 : 150, C.red, {width: 220}); });
          vignette();
        }],
        [back, () => {
          // Two seconds of hovering, one smack.
          const hit = t > smack, u = t - smack; stage(t, hit ? 'green' : 'night', {speed: hit ? .4 : .12});
          const fx = 690 + 150 * sin(t * 3.1), fy = 830 + 90 * sin(t * 4.7), wind = ease(t, smack - .5, smack - .16), go = ease(t, smack - .13, smack), a = hit ? 1.1 + .1 * thud(t, smack) : mix(mix(-.5, -1.1, wind), 1.1, go);
          if (!hit) mosquito(mix(fx, 760, go), mix(fy, 960, go), .74, .08 * sin(t * 6), t, {full: 1});
          hero({t, x: 320, y: 1130, s: .94, rot: .05 * (hit ? 1 : go), turn: .3, look: .8, mad: hit ? 0 : .6, tilt: .05 * sin(t * 7), bulge: hit && u < .4 ? 1 : 0, wink: pulse(t, smack + .6, .18), feet: stand(), left: hit ? [-210, -190 + 24 * sin(t * 13), -.9] : [-160, 90, -.3], right: [190, -120, a]});
          layer(320 + .94 * 190, 1130 - .94 * 120, () => { line('M0 60 V-330', C.ink, 36); line('M0 60 V-330', '#a4561c', 18); box(-140, -640, 280, 320, 60, C.mint, C.ink, 15); for (let i = 0; i < 4; i++) { line(`M${-84 + i * 56} -610 V-350`, C.ink, 7); line(`M-116 ${-590 + i * 62} H116`, C.ink, 7); } }, a);
          paw(320 + .94 * 190, 1130 - .94 * 120, a, 1);
          if (hit) { bang(u, 760, 960, 330, C.yellow, .4); for (let i = 0; i < 3; i++) coins(u - i * .22, 760, 960, 26, {seed: 77 + i * 9}); if (u < 1.4) mosquito(790 + 260 * u, 1000 + 900 * u * u, .5, 5 * u, t, {full: 0, dizzy: true}); }
          vignette(hit ? .5 : .65);
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1480, speed: .4});
          const inn = rise(t, fin, 14, 7), hop = 22 * abs(sin(t * 6.4));
          socket(810, 1130 + 400 * (1 - inn) - hop, 1.1, t, 0);
          hero({t, x: 350, y: 1160 - hop + 400 * (1 - inn), s: .98, tilt: .06 * sin(t * 6.4), turn: .2, wink: pulse(t, fin + .6, .2), feet: stand(), left: [-216, -190 + 24 * sin(t * 13), -1], right: [270, -60, .4]});
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Kilden Kraft');
      cut(t, [
        [-1, () => { slam(t, -.4, 'NOE SUGER PENGER', 540, 326, 104); slam(t, t < wall ? -.35 : wall, 'UT AV VEGGEN DIN!', 540, 448, 98, {fill: C.yellow, rot: -.03}); }],
        [what, () => { slam(t, what, 'DEN HETER', 540, 330, 112); if (t > name) slam(t, name, 'PÅSLAG', 540, 470, 168, {fill: C.yellow}); note('Kommer oppå strømprisen'); }],
        [ex, () => { if (t < sum) slam(t, ex, 'SAMME STRØM', 540, 380, 124); else { slam(t, sum, '1 150 KR', 540, 350, 190, {fill: C.yellow, rot: -.02}); slam(t, sum + .15, 'i forskjell på et år', 540, 486, 76); } note('Kilden Krafts egne priser · 16 000 kWh i året'); }],
        [check, () => { slam(t, check, 'SJEKK REGNINGEN', 540, 330, 104); if (t > mark) slam(t, t > month ? month : mark, t > month ? 'OG MÅNEDSPRISEN' : 'PÅSLAGET', 540, 454, 104, {fill: C.yellow}); }],
        [back, () => { if (t < smack) slam(t, back, 'BYTT STRØM', 540, 380, 132); else { slam(t, smack, '280 KR', 540, 350, 200, {fill: C.yellow, rot: -.02}); slam(t, smack + .15, 'tilbake via Sparebørsen', 540, 490, 70); } note('For nye kunder, når byttet er godkjent'); }],
        [fin, () => outro(t, fin, bio, 'KNUS MYGGEN', 'sjekk påslaget ditt i dag', {size: 124, small: 70})],
      ]);
    },
  };
}});
