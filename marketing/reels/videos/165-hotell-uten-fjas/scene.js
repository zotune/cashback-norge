// 165 · A hotel room without the piano. The idea is Citybox's own, the rate is Sparebørsen's (script.json).
function rom(t, dark = 1) {
  box(-200, -200, 1480, 2320, 0, down(300, 1500, dark ? '#2a2352' : '#1c8f94', dark ? '#4a3a86' : '#8fe3d8')); for (let i = 0; i < 12; i++) line(`M${i * 100 - 40} -100 V1400`, dark ? '#ffffff0c' : '#ffffff30', 34);
  layer(190, 760, () => { box(-130, -150, 260, 300, 12, dark ? '#0b1238' : '#bfe6ff', C.ink, 15); if (dark) { oval(40, -60, 44, 44, '#fff3c4'); oval(60, -72, 40, 40, '#0b1238'); for (let i = 0; i < 6; i++) star(-100 + 190 * hash(i), -120 + 160 * hash(i + 9), 10 + 5 * sin(t * 5 + i), '#fff'); } line('M0 -150 V150 M-130 0 H130', C.ink, 12); });
  box(-200, 1420, 1480, 800, 0, dark ? '#1b1640' : '#0a5f66', C.ink, 14);
}
function seng(x, y, s, draw, {col = '#0f8be0'} = {}) { layer(x, y, () => { box(-440, -250, 60, 480, 20, '#7a3a14', C.ink, 15); box(400, -60, 50, 290, 18, '#7a3a14', C.ink, 14); box(-390, 20, 800, 170, 16, '#fff', C.ink, 15); box(-376, -70, 240, 110, 46, '#fff', C.ink, 14); draw?.(); path('M-170 20 Q-150 -70 20 -76 Q230 -80 400 10 V180 H-170Z', col, C.ink, 16); path('M-170 24 Q-150 -66 -90 -74 L-70 180 H-170Z', '#fff', C.ink, 13); for (const v of [40, 180, 310]) line(`M${v} -56 Q${v + 20} 60 ${v} 170`, '#ffffff50', 11); }, 0, s); }
// Grand piano with a walrus in tails.
function flygel(x, y, s, rot, t, {play = 1} = {}) {
  layer(x, y, () => {
    for (const m of [-190, 60, 250]) box(m - 18, 90, 36, 160, 8, '#0b0f20', C.ink, 9); path('M-250 -40 H300 V60 Q300 110 250 110 H-250Z', '#1b2140', C.ink, 15); path('M-120 -44 L20 -330 Q220 -330 300 -44Z', '#262e58', C.ink, 15); line('M40 -48 L110 -200', C.ink, 14); box(-300, -30, 110, 60, 8, '#fff', C.ink, 11); for (let i = 0; i < 5; i++) line(`M${-284 + i * 20} -28 V${play && Math.floor(t * 12 + i * 2) % 5 === 0 ? 24 : 6}`, C.ink, 9); line('M-200 70 H270', '#ffffff30', 9);
  }, rot, s);
}
function hvalross(x, y, s, t, {sad = 0, play = 1} = {}) {
  layer(x, y, () => {
    path('M-150 260 C-190 40 -110 -60 0 -60 C110 -60 190 40 150 260Z', '#0b0f20', C.ink, 15); path('M-50 -20 H50 L30 210 H-30Z', '#fff'); path('M0 -8 L-54 -38 V28Z M0 -8 L54 -38 V28Z', C.red, C.ink, 9);
    for (const m of [-1, 1]) { const q = play ? 40 * abs(sin(t * 11 + (m > 0 ? 1.5 : 0))) : 0; line(`M${m * 110} 60 Q${m * 60 + 150} ${130 - q} ${190 + m * 26} ${120 - q}`, C.ink, 58); line(`M${m * 110} 60 Q${m * 60 + 150} ${130 - q} ${190 + m * 26} ${120 - q}`, '#0b0f20', 40); oval(198 + m * 26, 118 - q, 34, 30, '#a56a4a', C.ink, 10); }
    layer(0, -150, () => { oval(0, 0, 146, 130, '#a56a4a', C.ink, 15); eyes(0, -36, 56, 28, .5, {shut: sad ? 0 : 1}); for (const m of [-1, 1]) path(`M${m * 20} 66 Q${m * 34} 150 ${m * 30} 190 Q${m * 58} 140 ${m * 60} 60Z`, '#fff', C.ink, 10); for (const m of [-46, 46]) oval(m, 46, 62, 50, '#c98a68', C.ink, 12); oval(0, 6, 30, 22, C.ink); for (const m of [-60, -34, 34, 60]) oval(m, 50, 6, 6, C.ink); path('M-90 -106 Q0 -170 90 -106 Q40 -124 0 -120 Q-40 -124 -90 -106Z', '#3b1a0c', C.ink, 9); }, play ? .14 * sin(t * 8) : sad ? .1 : 0);
  }, 0, s);
}
const nattlue = (tilt, t, turn = 0) => onHead(() => { path(`M-150 -70 C-140 -210 -20 -290 90 -260 C230 -220 ${300 + 20 * sin(t * 5)} -120 ${290 + 24 * sin(t * 5)} -20 C240 -110 210 -90 196 -60 Q20 -150 -150 -70Z`, '#6ec6ff', C.ink, 14); for (const d of ['M-90 -160 Q30 -220 150 -200', 'M-30 -230 Q80 -240 200 -160']) line(d, '#fff', 16); oval(290 + 24 * sin(t * 5), 0, 34, 34, '#fff', C.ink, 11); path('M-164 -52 Q20 -140 206 -50 L196 0 Q20 -86 -156 -4Z', '#fff', C.ink, 12); }, tilt, turn);
function note8(x, y, s, col = '#fff') { layer(x, y, () => { line('M20 0 V-90 L70 -76 V10', C.ink, 26); oval(0, 4, 26, 20, col, C.ink, 9); oval(50, 14, 26, 20, col, C.ink, 9); line('M20 0 V-90 L70 -76 V10', col, 11); }, 0, s); }
function by(t) { box(-200, -200, 1480, 2320, 0, down(0, 1500, '#120a3a', '#4a2f9c', '#ff7a8a')); for (let i = 0; i < 30; i++) star(1080 * hash(i), 1000 * hash(i + 60), 8 + 8 * abs(sin(t * 3 + i)), '#fff', i); for (let i = 0; i < 9; i++) { const h = 300 + 330 * hash(i + 11), x = -70 + i * 138; box(x, 1490 - h, 146, h + 700, 6, i % 2 ? '#1b2a78' : '#141d58', C.ink, 10); for (let j = 0; j < h / 74 - 1; j++) for (const m of [26, 84]) box(x + m, 1524 - h + j * 70, 34, 38, 4, hash(i * 7 + j * 5 + m) > .4 ? '#ffd873' : '#2b3990'); } ground(1490, '#0f1540'); }
turbo({score: 'turbo-1', build({at, duration}) {
  const piano = at('hook', 2), me = at('hook', 5), sleep = at('hook', 8), idea = at('idea'), snip = at('idea', 1), what = at('what'), inn1 = at('what', 2), bed = at('what', 4), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), was = at('sum', 2), now = at('sum', 5), fin = at('end'), bio = at('end', 8);
  return {
    captionY: 1560,
    captionHide: [[0, idea], [fin, duration]],
    hits: [{t: .02, power: 30, flash: .8}, {t: piano, power: 50, flash: .4}, {t: me, power: 24}, {t: sleep, power: 44, flash: .3}, {t: idea, power: 14, flash: .4}, {t: snip, power: 60, flash: .5}, {t: snip + .75, power: 60}, {t: what, power: 14, flash: .4}, {t: inn1, power: 24}, {t: bed, power: 30, flash: .3}, {t: cash, power: 14, flash: .4}, {t: pct, power: 50, flash: .5}, {t: sum, power: 14, flash: .4}, {t: was, power: 24}, {t: now, power: 56, flash: .5}, {t: fin, power: 20, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'piano', 1.3], [piano, 'piano', 1.4], [piano + .6, 'piano', .9], [me, 'growl', .6], [sleep, 'piano', 1.1], [idea, 'swing', .6], [snip, 'scratch', 1.2], [snip + .75, 'piano', 1.4], [snip + .75, 'boom', 1], [what, 'whoosh', .8], [inn1, 'click', 1.3], [inn1 + .2, 'ding', .9], [bed, 'boing', .9], [cash, 'swing', .6], [pct, 'coins', 1.1], [pct, 'punch', .8], [sum, 'swing', .6], [was, 'pop', 1], [now, 'kaching', 1.2], [fin, 'bell', .9], [fin + .1, 'whoosh', .7], [bio, 'ding', .8]],
    camera: t => t < idea ? {zoom: 1.03 + .16 * exp(-6 * t) + .07 * exp(-5 * abs(t - piano)) + .07 * exp(-5 * abs(t - sleep)), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Concert on the duvet.
          rom(t); const jump = 16 * abs(sin(t * 11));
          for (let i = 0; i < 9; i++) { const v = (t * .8 + i / 9) % 1; note8(560 + 420 * hash(i + 3) - 160 * v, 1000 - 460 * v + 30 * sin(t * 6 + i), .9 - .3 * v, [C.yellow, C.mint, '#ff8fb8', '#fff'][i % 4]); }
          seng(560, 1290 + jump * .3, 1.12, () => hero({t, x: -150, y: -170, s: .86, mad: t > sleep ? 0 : 1, bulge: t > sleep ? 1 : 0, look: .8, turn: .4, tilt: .07 * sin(t * 11), feet: null, left: [-150, -90, -.5], right: [150, -90, .5], front: () => nattlue(.07 * sin(t * 11), t, .4)}));
          hvalross(715, 1010 - jump, .64, t); flygel(965, 1088 - jump, .82, .03 * sin(t * 11), t);
          vignette(.5);
        }],
        [idea, () => {
          // The scissors cut the rope, and the nonsense falls out of the picture.
          stage(t, 'teal', {floor: 1490}); const u = max(0, t - snip), dy = min(1500 * u * u, 1200), op = t < snip ? .5 + .2 * sin(t * 10) : .04;
          if (dy < 1100) { line(`M700 -100 V${u ? 560 : 900}`, C.ink, 26); line(`M700 -100 V${u ? 560 : 900}`, '#e9d8b0', 13); layer(700, 1150 + dy, () => { line('M0 -340 L-240 -40 M0 -340 L250 -40', C.ink, 22); line('M0 -340 L-240 -40 M0 -340 L250 -40', '#e9d8b0', 10); flygel(0, 0, 1.06, 0, t, {play: 0}); hvalross(-60, -210, .56, t, {sad: 1, play: 0}); }, .06 * sin(t * 4) + .5 * u); }
          else { for (let i = 0; i < 9; i++) note8(520 + 480 * hash(i), 1430 - 340 * hash(i + 4) * sin(min(PI, (t - snip - .75) * 3)), .7, [C.yellow, C.mint, '#ff8fb8'][i % 3]); if (t > snip + .75) seng(730, 1310 + 200 * (1 - rise(t, snip + .78)), .72); }
          if (t < snip + .5) layer(mix(1040, 860, ease(t, idea, snip)), 640, () => { for (const m of [-1, 1]) layer(0, 0, () => { path('M0 -22 L-280 -10 L-290 8 L0 22Z', '#c9d2e6', C.ink, 13); oval(110, m * 46, 64, 50, null, C.ink, 46); oval(110, m * 46, 64, 50, null, C.red, 24); }, m * op); oval(0, 0, 18, 18, C.ink); });
          hero({t, x: 185, y: 1190, s: .84, turn: .4, look: .8, mad: u ? 0 : .5, wink: pulse(t, snip + .9, .18), tilt: .06 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: [180, u ? -190 : -120, .5], front: () => nattlue(.06 * sin(t * 8), t, .4)});
          vignette(.35);
        }],
        [what, () => {
          by(t); const inn = 500 * (1 - rise(t, what)), z = t > bed;
          if (!z) { layer(720, 1090 + inn, () => { box(-190, -330, 380, 520, 40, '#10172e', C.ink, 16); box(-154, -294, 308, 400, 20, '#eef2fb'); flat('Hei!', 0, -210, 110, C.ink); box(-120, -120, 240, 100, 26, t > inn1 ? C.mint : C.yellow, C.ink, 11); flat(t > inn1 ? 'Rom 12' : 'Sjekk inn', 0, -68, 54, C.ink, {width: 210}); if (t > inn1) { box(-70, 10, 140, 74, 12, '#fff', C.ink, 9); flat('NØKKEL', 0, 48, 34, C.blue, {width: 120}); } path('M-70 190 H70 L110 400 H-110Z', '#2b2f3d', C.ink, 15); }); hero({t, x: 210, y: 1190 + inn, s: .88, turn: .4, look: .8, tilt: .06 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: [300 + (abs(t - inn1) < .12 ? 26 : 0), -110, .4], front: () => nattlue(.06 * sin(t * 8), t, .4)}); }
          else { seng(560, 1300 + 200 * (1 - rise(t, bed)), 1.08, () => hero({t, x: -230, y: -120, s: .8, rot: -.16, wink: 1, blink: 1, tilt: .03 * sin(t * 3), feet: null, left: [-90, 90, .2], right: [100, 90, -.2], front: () => nattlue(.03 * sin(t * 3), t)})); for (let i = 0; i < 3; i++) { const v = (t * .7 + i / 3) % 1; flat('z', 480 + 160 * v, 960 - 260 * v, 80 + 80 * v, `rgba(255,255,255,${1 - v})`); } }
          vignette(.4);
        }],
        [cash, () => {
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)), w = t > pct;
          seng(740, 1370 + inn, .58); badge(700, 870, 236 * rise(t, w ? pct : cash), .05 * sin(t * 4), w ? C.mint : C.paper, () => { if (w) { flat('9,5 %', 0, -26, 146, C.ink, {width: 390}); flat('tilbake', 0, 74, 66, C.ink); } else flat('+', 0, 4, 280, C.violet); });
          hero({t, x: 190, y: 1190 + inn, s: .86, turn: .3, look: .7, tilt: .06 * sin(t * 8), bulge: w && t < pct + .5 ? 1 : 0, feet: stand(), ...(w ? cheer(t, 200, 200) : {left: [-160, 80, -.2], right: [210, 0, .4]}), front: () => nattlue(.06 * sin(t * 8), t, .3)});
          coins(t - pct, 700, 900, 34); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490});
          row(t, was - .1, 720, 830, 'Helg på hotell', '2 000 kr', {w: 600}); row(t, now, 720, 1100, 'Du kan få tilbake', '190 kr', {on: true, w: 600, size: 140}); seng(760, 1390, .42);
          hero({t, x: 195, y: 1190, s: .86, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > now && t < now + .5 ? 1 : 0, wink: pulse(t, now + .8, .18), feet: stand(), ...(t > now ? cheer(t, 215, 200) : {left: [-160, 80, -.2], right: [200, 20, .4]}), front: () => nattlue(.07 * sin(t * 8), t, .2)});
          coins(t - now, 720, 1080, 34); vignette(.35);
        }],
        [fin, () => {
          // The piano plays outside, he sleeps.
          by(t); const inn = 500 * (1 - rise(t, fin, 13, 7)); layer(840, 830 + inn * .4, () => { flygel(60, 60, .52, .04 * sin(t * 8), t); hvalross(-110, 0, .42, t); }); box(560, 960 + inn * .4, 600, 40, 10, '#4a5680', C.ink, 12);
          for (let i = 0; i < 4; i++) { const v = (t * .6 + i / 4) % 1; note8(720 + 260 * hash(i) + 40 * v, 780 - 130 * v, .5 * (1 - v * .5), [C.yellow, C.mint][i % 2]); }
          seng(530, 1300 + inn, 1.12, () => hero({t, x: -230, y: -124, s: .84, rot: -.14, blink: t < fin + 1.2 || t > fin + 1.9 ? 1 : 0, wink: 1, tilt: .03 * sin(t * 3), feet: null, left: [-90, 90, .2], right: [100, 90, -.2], front: () => nattlue(.03 * sin(t * 3), t)}));
          for (let i = 0; i < 3; i++) { const v = (t * .6 + i / 3) % 1; flat('z', 420 + 90 * v, 960 - 230 * v, 70 + 70 * v, `rgba(255,255,255,${1 - v})`); }
          vignette(.4);
        }],
      ]);
    },
    overlay(t) {
      ad('Citybox');
      cut(t, [
        [-1, () => { slam(t, -.4, 'PIANO PÅ ROMMET?', 540, 350, 118, {fill: C.yellow, rot: -.02}); slam(t, me, 'JEG SKULLE SOVE!', 540, 474, 104); }],
        [idea, () => { slam(t, t < snip ? idea : snip, t < snip ? 'KUTT ...' : 'KUTT FJASET', 540, 390, 144, {fill: C.yellow}); }],
        [what, () => { slam(t, t < bed ? what : bed, t < bed ? 'SJEKK INN SELV' : 'SOV MIDT I BYEN', 540, 400, 124, {fill: C.yellow}); note('Oslo, Bergen, Kristiansand og Tromsø'); }],
        [cash, () => { slam(t, t < pct ? cash : pct, t < pct ? 'OG SÅ ...' : 'FÅ 9,5 %', 540, 390, 160, {fill: C.yellow}); note('Via Sparebørsen, når oppholdet er godkjent'); }],
        [sum, () => { slam(t, sum, 'HELGETUR?', 540, 372, 156, {fill: C.yellow}); slam(t, now, '190 kr tilbake', 540, 500, 92); note('Eksempel: 9,5 % av 2 000 kr'); }],
        [fin, () => outro(t, fin, bio, 'BARE SENGA!', 'Få 9,5 % tilbake', {size: 150, small: 88})],
      ]);
    },
  };
}});
