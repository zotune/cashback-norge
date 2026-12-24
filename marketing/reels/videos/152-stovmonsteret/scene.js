// 152 · Something lives in the ventilation. The yearly rule is from VKE, prices are Filterhuset's own (script.json).
function lodott(x, y, s, t, {mad = 0, mouth = 0, scared = 0, happy = 0, bag = false, rot = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) { const w = 30 * sin(t * 13 + m), up = scared ? -160 : mouth ? -110 : 40; line(`M${m * 150} 20 Q${m * 260} ${10 + up * .3} ${m * 300} ${up + w}`, C.ink, 58); line(`M${m * 150} 20 Q${m * 260} ${10 + up * .3} ${m * 300} ${up + w}`, '#8b93a7', 32); for (let i = -1; i < 2; i++) line(`M${m * 300} ${up + w} l${m * 34} ${-26 + i * 34}`, C.ink, 18); line(`M${m * 80} 170 V260`, C.ink, 52); line(`M${m * 80} 170 V250`, '#6b7387', 28); oval(m * 96, 268, 56, 28, '#6b7387', C.ink, 12); }
    let d = ''; for (let i = 0; i < 52; i++) { const a = i * tau / 52, r = (i % 2 ? 196 : 244) + 16 * hash(i) + 9 * sin(t * 9 + i * 2); d += (i ? 'L' : 'M') + r * cos(a) + ' ' + r * .94 * sin(a); } path(d + 'Z', radial(-60, -80, 330, '#c3cadb', '#8b93a7', '#535b70'), C.ink, 16);
    for (let i = 0; i < 9; i++) layer(260 * (hash(i + 2) - .5), 250 * (hash(i + 30) - .5) + 60, () => path('M-26 0 Q-8 -20 6 0 T34 4', null, ['#6b7387', '#e4e8f2', '#7a4a22'][i % 3], 7), i); path('M-150 -160 Q-190 -250 -130 -270 M20 -210 Q40 -300 90 -280 M110 -170 Q190 -210 200 -160', null, '#535b70', 12); box(-128, 96, 46, 30, 6, C.yellow, C.ink, 7); oval(116, 116, 22, 22, C.red, C.ink, 7);
    eyes(0, -60, 84, 58, .4 * sin(t * 4), {mad, shut: happy});
    if (mouth) { path(`M-110 40 Q0 ${70 + 150 * mouth} 110 40Z`, '#3a0a16', C.ink, 13); for (let i = 0; i < 4; i++) path(`M${-84 + i * 46} ${46} l20 34 l22 -34Z`, '#fff', C.ink, 6); } else path(scared ? 'M-36 70 Q0 34 36 70' : 'M-40 48 Q0 84 40 48', null, C.ink, 13);
    if (bag) layer(290, 90, () => { line('M-34 -40 Q0 -90 34 -40', C.ink, 26); box(-100, -44, 200, 150, 22, '#a4561c', C.ink, 14); line('M-60 -40 V100 M60 -40 V100', '#5b2a0e', 13); }, .08 * sin(t * 8));
  }, rot, s);
}
function rist(x, y, s, open, t, draw) {
  layer(x, y, () => {
    box(-300, -200, 600, 400, 26, '#c9d2e6', C.ink, 17); ctx.save(); const p = new Path2D(); p.roundRect(-250, -150, 500, 300, 12); ctx.clip(p); box(-250, -150, 500, 300, 0, '#06080f'); draw?.(); ctx.restore(); box(-250, -150, 500, 300, 12, null, C.ink, 14);
    layer(-250, 150, () => { for (let i = 0; i < 5; i++) { box(6, -290 + i * 58, 488, 26, 8, linear(0, -290 + i * 58, 0, -264 + i * 58, '#f3f6fd', '#9fb0cc'), C.ink, 9); } }, 1.9 * open + (open ? .05 * sin(t * 20) : 0), 1);
    for (const [u, v] of [[-276, -176], [276, -176], [-276, 176], [276, 176]]) oval(u, v, 12, 12, '#7b89a6', C.ink, 6);
  }, 0, s);
}
function filterbox(x, y, s, rot, dirt, t) { layer(x, y, () => { box(-190, -150, 400, 320, 14, '#02051255'); box(-204, -164, 400, 320, 14, '#e4b070', C.ink, 15); for (let i = 0; i < 9; i++) path(`M${-178 + i * 40} -136 h26 v264 h-26Z`, dirt ? ['#6b7387', '#535b70', '#7a7466'][i % 3] : i % 2 ? '#ffffff' : '#dfeeff', C.ink, 6); if (dirt) for (let i = 0; i < 14; i++) oval(-150 + 300 * hash(i), -110 + 220 * hash(i + 9), 14 + 18 * hash(i + 4), 11 + 13 * hash(i + 5), '#3a3f4d'); else star(120, -110, 60, '#fff', t); }, rot, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const some = at('hook', 3), vent = at('hook', 5), reveal = at('reveal'), roar = at('reveal', 1), last = at('reveal', 5), rule = at('rule'), once = at('rule', 3), price = at('price'), sum = at('price', 4), pay = at('price', 9), how = at('how'), mark = at('how', 1), search = at('how', 6), fin = at('end'), kick = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, reveal], [fin, duration]],
    hits: [{t: some, power: 14}, {t: vent, power: 24}, {t: reveal, power: 30, flash: .4}, {t: roar, power: 74, flash: .8}, {t: last, power: 30}, {t: rule, power: 14, flash: .4}, {t: once, power: 46, flash: .4}, {t: price, power: 14, flash: .4}, {t: sum, power: 40, flash: .3}, {t: pay, power: 56, flash: .6}, {t: how, power: 14, flash: .4}, {t: mark, power: 24}, {t: search, power: 26}, {t: fin, power: 20, flash: .4}, {t: kick, power: 66, flash: .6}],
    sfx: [[0, 'growl', .9], [some, 'click', 1.4], [vent, 'growl', .8], [reveal - .25, 'riser', .5], [roar - .1, 'thunder', .7], [roar, 'growl', 1.7], [roar + .02, 'punch', 1.1], [last, 'boing', .7], [rule, 'swing', .7], [once, 'punch', 1.1], [once + .04, 'bell', .6], [price, 'swing', .6], [sum, 'punch', .9], [pay, 'coins', 1.3], [pay, 'punch', 1], [how, 'swing', .7], [mark, 'click', 1.3], [search, 'ding', 1], [fin, 'growl', .7], [kick - .1, 'swing', 1], [kick, 'punch', 1.4], [kick + .1, 'boing', .9], [bio, 'pop', 1]],
    camera: t => t < reveal ? {zoom: 1.06 + .06 * ease(t, 0, reveal), y: 940, rot: .008 * sin(t * 3)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Lights out. A torch, a grate and two eyes.
          box(-200, -200, 1480, 2320, 0, '#0c1230'); for (let i = 0; i < 7; i++) line(`M${-60 + i * 200} -100 V1460`, '#141c42', 60); ground(1480, '#080c20');
          const aim = ease(t, some - .3, vent), gx = mix(330, 660, aim) + 14 * sin(t * 5), gy = mix(1080, 850, aim) + 10 * sin(t * 7);
          ctx.save(); path(`M326 1130 L${gx - 330} ${gy - 230} L${gx + 330} ${gy + 230}Z`, '#ffe9a055'); ctx.restore(); glow(gx, gy, 460, '#ffe9a0c0');
          rist(660, 850, 1.1, 0, t, () => { const b = 1 - max(pulse(t, .75, .09), pulse(t, 1.5, .08)); layer(20 * sin(t * 2), 14, () => { oval(0, 60, 230, 210, '#2a3040'); layer(0, 0, () => eyes(0, 0, 88, 66, .5 * sin(t * 3), {mad: t > vent ? 1 : 0}), 0, 1, max(.06, b)); }); });
          hero({t, x: 230, y: 1200, s: .88, turn: .4, look: .9, tilt: .04 * sin(t * 20), bulge: .8, feet: stand(), left: [-40, -10, 1.1], right: [150, -60 + 10 * sin(t * 6), .4]});
          layer(372, 1140, () => { box(-70, -26, 130, 52, 12, '#47506a', C.ink, 12); path('M54 -38 L110 -58 V58 L54 38Z', C.yellow, C.ink, 12); }, mix(.05, -.72, aim) + .05 * sin(t * 5)); paw(352, 1160, .2, .8);
          vignette(.85);
        }],
        [reveal, () => {
          stage(t, 'red', {speed: .8, floor: 1500}); const u = t - roar, out = u > -.05 ? rise(t, roar, 15, 6) : 0;
          rist(620, 900, 1, .5 + .5 * out, t, () => { if (u < 0) eyes(0, 10, 88, 66, 0, {mad: 1}); });
          if (u > -.05) lodott(640, 990 + 80 * out, .4 + .86 * out, t, {mad: 1, mouth: .55 + .45 * abs(sin(t * 10)), rot: .06 * sin(t * 11)});
          for (let i = 0; i < 16; i++) { const v = (t * .9 + i / 16) % 1; oval(620 + 620 * (hash(i) - .5) * (1 + v), 800 + 760 * v, 12 + 14 * hash(i + 3), 10 + 10 * hash(i + 4), '#8b93a7b0'); }
          hero({t, x: 190 - 40 * (1 - exp(-8 * max(0, u))), y: 1240, s: .74, rot: u > 0 ? -.14 : 0, turn: .4, look: .9, bulge: 1, tilt: .07 * sin(t * 26), feet: stand(), left: [-200, -140 + 20 * sin(t * 30), -1], right: [170, -150 - 20 * sin(t * 30), 1]});
          if (u > 0) speedLines(t, .5 * exp(-1.2 * u), {x: 640, y: 1060, hole: 560});
          vignette(.5);
        }],
        [rule, () => {
          const won = t > once; stage(t, 'blue', {floor: 1500});
          filterbox(250, 860, .86, -.1 + .02 * sin(t * 12), 1, t); if (won) { const u = t - once; line('M90 700 L410 1020 M410 700 L90 1020', C.ink, 62 * min(1, u * 9)); line('M90 700 L410 1020 M410 700 L90 1020', C.red, 36 * min(1, u * 9)); }
          almanac(740, 960, 1.16 * rise(t, rule), .04 * sin(t * 5), 'HVERT ÅR', won ? '1×' : '?', won ? ease(t, once, once + .3) : 0);
          hero({t, x: 330, y: 1370, s: .74, look: .8, turn: .3, tilt: .06 * sin(t * 7), wink: pulse(t, once + .4, .16), feet: null, left: [-190, 20, -.4], right: [220, -170 + 14 * sin(t * 9), .8]});
          vignette(.4);
        }],
        [price, () => {
          const won = t > pay; stage(t, won ? 'green' : 'teal', {floor: 1500});
          filterbox(690, 900 - 14 * abs(sin(t * 5)), 1.16 * rise(t, price), .05 * sin(t * 5), 0, t);
          if (t > sum - .06) badge(880, 1110, 160 * rise(t, sum), .1, C.red, () => { flat('fra', 0, -76, 50, C.yellow); flat('35 kr', 0, 10, 100, '#fff', {width: 270}); });
          if (won) card(690, 1360, 660, 180, () => flat('9,5 % tilbake', 0, 4, 100, C.ink, {width: 600}), {s: rise(t, pay), fill: C.yellow, rot: -.03});
          hero({t, x: 200, y: 1170, s: .84, turn: .4, look: .9, tilt: .06 * sin(t * 7), bulge: won && t < pay + .4 ? 1 : 0, wink: pulse(t, pay + .6, .16), feet: won ? null : stand(), left: [-160, 60, -.3], right: won ? [170, -190 - 20 * sin(t * 13), .9] : [200, -20, .4]});
          if (won) coins(t - pay, 600, 1250, 30);
          vignette(.45);
        }],
        [how, () => {
          stage(t, 'orange', {floor: 1500}); const inn = 500 * (1 - rise(t, how));
          layer(620, 1050 + inn, () => { box(-330, -390, 700, 820, 30, '#02051255'); box(-346, -406, 700, 820, 30, linear(-346, 0, 354, 0, '#f3f6fd', '#c9d2e6'), C.ink, 17); for (const u of [-180, 190]) { oval(u, -406, 86, 30, '#8c9bbd', C.ink, 13); box(u - 80, -640, 160, 240, 0, linear(u - 80, 0, u + 80, 0, '#8c9bbd', '#e3e8f3', '#7b89a6'), C.ink, 13); } box(-250, 180, 508, 170, 16, '#dfe6f2', C.ink, 11); for (let i = 0; i < 8; i++) line(`M${-214 + i * 62} 210 V320`, '#8c9bbd', 15); box(-190, -250, 390, 220, 16, '#fff', C.ink, 12); flat('MERKE', 0, -196, 56, '#4b5670'); flat('MODELL 123', 0, -104, 76, C.ink, {width: 350}); });
          const mk = rise(t, mark, 12, 8), px = mix(980, 640, clamp(mk)), py = mix(1400, 900, clamp(mk)) + 8 * sin(t * 5) + inn;
          if (t > mark - .1) magnifier(px, py, 190, -.3, () => { box(-300, -300, 600, 600, 0, '#fff'); flat('MODELL', 0, -46, 78, C.ink, {width: 270}); flat('123', 0, 60, 130, C.red); });
          if (t > search - .05) card(690, 1370, 680, 150, () => { oval(-272, -6, 28, 28, null, C.ink, 13); line('M-252 16 L-230 38', C.ink, 15); flat('modell 123 filter', 44, 4, 70, C.ink, {width: 500}); }, {s: rise(t, search), r: 75, fill: C.yellow});
          hero({t, x: 170, y: 1200 + inn, s: .8, turn: .4, look: .9, tilt: .06 * sin(t * 7), wink: pulse(t, search + .3, .16), feet: t > search ? null : stand(), left: [-150, 90, -.2], right: [180, -30, .5]});
          vignette(.4);
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1500, speed: .5}); const gone = t > kick, u = t - kick, inn = 500 * (1 - rise(t, fin, 13, 8));
          box(700, 700, 340, 790, 12, '#bfeaff', C.ink, 17); layer(700, 1095, () => box(-14, -392, 250, 780, 10, linear(-14, 0, 236, 0, '#a4561c', '#7a3a14'), C.ink, 14), 0, .3, 1);
          const mx = gone ? 620 + 900 * u : 600, my = gone ? 1200 - 760 * u + 900 * u * u : 1220 + 6 * sin(t * 20);
          if (u < 1.2) lodott(mx, my + inn, gone ? .84 * max(.2, 1 - .5 * u) : .84, t, {scared: 1, bag: true, rot: gone ? 7 * u : .04 * sin(t * 18)}); bang(u, 560, 1230, 320);
          hero({t, x: 240, y: 1180 + inn, s: .92, rot: gone ? -.16 * exp(-3 * u) : -.05, turn: .3, tilt: .07 * sin(t * 6.4), mad: gone ? 0 : .8, wink: pulse(t, kick + .5, .2), feet: [[-52, 312, 0], gone && u < .5 ? [250, 170, -.6] : [52, 312, 0]], left: [-200, gone ? -190 + 24 * sin(t * 13) : 60, -.8], right: [200, gone ? -190 - 24 * sin(t * 13) : 40, .8]});
          for (let i = 0; i < 8; i++) if (gone && u < .8) oval(560 + 500 * u * hash(i), 1240 - 400 * u * hash(i + 4), 26 * (1 - u), 22 * (1 - u), '#8b93a7');
          vignette(.4);
        }],
      ]);
    },
    overlay(t) {
      ad('Filterhuset');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HYSJ!', 540, 350, 168, {fill: C.yellow, rot: -.02}); slam(t, some, 'DET BOR NOE DER INNE', 540, 488, 90); }],
        [reveal, () => { slam(t, t < roar ? reveal : roar, t < roar ? 'DET ER ET ...' : 'STØVMONSTER!', 540, 350, 142, {fill: C.yellow}); if (t > last - .5) slam(t, last - .5, 'Når byttet du filter?', 540, 484, 86); }],
        [rule, () => { slam(t, rule, 'BYTT FILTER', 540, 370, 142, {fill: C.yellow}); slam(t, once, 'minst én gang i året', 540, 496, 82); note('Råd fra VKE, foreningen for ventilasjon, kulde og energi'); }],
        [price, () => { slam(t, price, 'NYTT FILTER', 540, 400, 148, {fill: C.yellow}); note('Prisen avhenger av anlegget · tidsbegrenset sats'); }],
        [how, () => { slam(t, how, 'FINN MERKET', 540, 360, 148, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'KAST UT LEIEBOEREN', '9,5 % tilbake på filtre', {size: 104, small: 78})],
      ]);
    },
  };
}});
