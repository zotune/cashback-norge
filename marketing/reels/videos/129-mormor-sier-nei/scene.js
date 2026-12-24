// 129 · Grandma refuses the pendant but keeps the watch. Price and functions are Sensorem's own (script.json).
function granny(tilt, turn = 0, {shades = false} = {}) {
  // Behind: the bun. Front: glasses. Drawn on the mascot's head.
  onHead(() => {
    for (const [x, y, r] of [[-60, -176, 58], [10, -196, 66], [80, -184, 58]]) oval(x, y + 6, r, r * .74, '#dfe4ee', C.ink, 10);
    oval(18, -262, 74, 62, radial(0, -280, 100, '#ffffff', '#d5dbe8', '#a3adc2'), C.ink, 11); line('M-20 -270 Q18 -304 56 -268 M-14 -244 Q20 -270 52 -242', '#97a2ba', 7);
    line('M-60 -304 L104 -214', C.ink, 20); line('M-60 -304 L104 -214', C.red, 9); oval(-62, -306, 15, 15, C.red, C.ink, 7);
    const lens = (x, y, r) => shades ? path(`M${x - r * 1.15} ${y - r * .7} H${x + r * 1.15} L${x + r * .8} ${y + r * .8} H${x - r * .8}Z`, '#0b0f20', C.ink, 12) : oval(x, y, r * 1.14, r * 1.1, '#dff4ff38', C.ink, 13);
    layer(0, 0, () => { lens(-57, 26, 62); lens(100, 20, 58); line('M8 22 H42', C.ink, 13); if (shades) line('M-96 2 L-70 26 M62 -4 L88 20', '#ffffffa0', 10); });
  }, tilt, turn);
}
function watch(x, y, s, rot, t, draw) {
  layer(x, y, () => {
    for (const side of [-1, 1]) path(`M-130 ${side * 170} H130 L104 ${side * 470} H-104Z`, linear(-130, 0, 130, 0, '#2a3358', '#161d3a'), C.ink, 14);
    box(-218, -218, 460, 460, 120, '#02051255'); box(-230, -234, 460, 460, 120, linear(-230, -230, 230, 230, '#f3f6fd', '#aab6d3'), C.ink, 15); box(-188, -192, 376, 376, 92, '#0b1026', C.ink, 10); box(228, -40, 30, 80, 12, C.red, C.ink, 9);
    draw?.();
  }, rot, s);
}
function pendant(x, y, s, rot) {
  layer(x, y, () => { line('M0 -90 C-120 -260 -90 -420 -60 -700 M0 -90 C120 -260 90 -420 60 -700', C.ink, 22); line('M0 -90 C-120 -260 -90 -420 -60 -700 M0 -90 C120 -260 90 -420 60 -700', '#c9d2e6', 9); box(-118, -100, 236, 250, 54, '#f3efe2', C.ink, 14); oval(0, 28, 74, 74, radial(-20, 8, 100, '#ff8a7a', '#ff3048', '#a80f2c'), C.ink, 12); flat('SOS', 0, 30, 52, '#fff'); }, rot, s);
}
function handbag(x, y, s, rot) {
  layer(x, y, () => { line('M-80 -20 Q0 -190 80 -20', C.ink, 38); line('M-80 -20 Q0 -190 80 -20', '#8f5bff', 18); path('M-130 -20 H130 L156 150 Q156 180 120 180 H-120 Q-156 180 -156 150Z', down(-20, 180, '#9d6bff', '#5a1fc4'), C.ink, 14); path('M-130 -20 H130 L112 70 H-112Z', '#7434e6', C.ink, 11); oval(0, 74, 24, 24, C.yellow, C.ink, 9); }, rot, s);
}
turbo({score: 'turbo-0', build({at, duration}) {
  const no = at('hook', 2), alarm = at('hook', 4), look = at('watch'), clock = at('watch', 8), fall = at('fall'), warn = at('fall', 4), talk = at('fall', 6), price = at('price'), sum = at('price', 2), free = at('price', 5), back = at('back'), cash = at('back', 5), fin = at('end'), bio = at('end', 7);
  const dial = (t, col = C.mint) => () => { flat(`1${Math.floor(t) % 2 ? ' ' : ':'}35`.replace('1', '17').slice(0, 5), 0, -40, 118, '#fff', {width: 330}); flat('5 214 skritt', 0, 60, 48, col, {width: 320, weight: 800}); };
  return {
    captionY: 1540,
    captionHide: [[0, look], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .6}, {t: no, power: 56, flash: .6}, {t: alarm, power: 26}, {t: look, power: 14, flash: .4}, {t: clock, power: 36, flash: .4}, {t: fall, power: 14, flash: .4}, {t: fall + .55, power: 40}, {t: warn, power: 26, flash: .3}, {t: talk, power: 16}, {t: price, power: 14, flash: .4}, {t: sum, power: 36, flash: .4}, {t: free, power: 40, flash: .4}, {t: back, power: 14, flash: .4}, {t: cash, power: 48, flash: .6}, {t: fin, power: 22, flash: .4}],
    sfx: [[0, 'swing', .8], [.05, 'boing', .7], [no - .12, 'swing', 1], [no, 'punch', 1.3], [no + .03, 'bell', .5], [alarm, 'buzz', .6], [look, 'swing', .7], [clock, 'punch', .8], [clock + .05, 'ding', .8], [fall, 'swing', 1], [fall + .55, 'splash', 1], [warn, 'ding', 1], [warn + .14, 'ding', .8], [talk, 'pop', 1], [talk + .5, 'pop', .9], [sum, 'punch', 1], [free, 'scratch', .8], [free + .03, 'bell', .5], [back, 'swing', .6], [cash, 'coins', 1.3], [cash, 'punch', 1], [fin, 'boing', .7], [bio, 'pop', 1]],
    camera: t => t < look ? {zoom: 1.02 + .16 * exp(-5 * t) + .1 * exp(-6 * abs(t - no)), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The pendant gets the handbag treatment.
          stage(t, 'pink', {speed: .5});
          const hit = t >= no, wind = ease(t, no - .4, no - .1), go = ease(t, no - .1, no), u = t - no, tilt = hit ? .06 * sin(t * 9) : -.08 * wind;
          if (!hit) pendant(810 + 24 * sin(t * 4), 900, 1.06, .1 * sin(t * 5));
          else if (u < 1.2) pendant(810 + 1500 * u, 900 - 900 * u, 1.06, u * 9);
          if (!hit || u < .6) layer(hit ? 960 + 900 * u : 960, hit ? 250 - 500 * u : 250, () => paw(0, 0, 2.6, 1.2));
          const a = hit ? mix(.2, -.2, exp(-4 * u)) : mix(mix(.5, 1.9, wind), -.5, go), hx = hit ? 250 : mix(mix(200, 60, wind), 280, go), hy = hit ? -70 - 60 * exp(-5 * u) : mix(mix(60, -240, wind), -150, go);
          hero({t, x: 360, y: 1130, s: .98, rot: hit ? .06 * exp(-3 * u) : -.1 * wind, turn: .3, tilt, mad: hit ? .35 : .9, look: .7, feet: stand(), left: [-150, 110, -.2], right: [hx, hy, a], front: () => granny(tilt, .3)});
          layer(360 + .98 * hx, 1130 + .98 * hy, () => handbag(0, 130, .96, 0), -a * 1.1);
          paw(360 + .98 * hx, 1130 + .98 * hy, a, 1);
          bang(u, 790, 900, 270, C.yellow, .4);
          vignette();
        }],
        [look, () => {
          const cool = t > clock; stage(t, cool ? 'violet' : 'blue');
          const k = rise(t, look + .1, 12, 7), tilt = .06 * sin(t * (cool ? 8 : 4));
          watch(730, 990 + 700 * (1 - k), 1.02 * (1 + .06 * thud(t, clock)), .06 * sin(t * 4), t, dial(t));
          hero({t, x: 268, y: 1140, s: .92, turn: .3, look: .8, tilt, bulge: cool ? 0 : 1, feet: stand(), left: cool ? [-206, -190 + 20 * sin(t * 12), -.9] : [-150, 110, -.2], right: [214, cool ? -30 : 60, .4], front: () => granny(tilt, .3, {shades: cool})});
          if (cool) party(t - clock, 540, 900, {life: 2});
          vignette();
        }],
        [fall, () => {
          // Down the icy hill, softly, and the phone rings at the other end.
          const down1 = t - fall, land = .55, told = t > warn;
          box(-200, -200, 1480, 2320, 0, down(0, 1500, '#1a2350', '#3a4a92'));
          for (let i = 0; i < 40; i++) { const y = (hash(i) * 1900 + t * (120 + 90 * hash(i + 50))) % 1900; oval(1080 * hash(i + 90) + 26 * sin(t * 2 + i), y, 5 + 6 * hash(i + 20), 5 + 6 * hash(i + 20), '#ffffffd0'); }
          path('M-200 860 C240 900 260 1330 620 1380 S1280 1400 1280 1400 V2140 H-200Z', '#e8f1ff', C.ink, 13); path('M-200 900 C230 950 260 1370 620 1420 S1280 1440 1280 1440 V1470 C900 1470 560 1470 440 1390 S150 1000 -200 950Z', '#b8d4f7');
          const v = clamp(down1 / land), x = mix(60, 420, v), y = mix(640, 1210, v * v), spin = v < 1 ? v * tau : 0, tilt = .05 * sin(t * 6);
          hero({t, x, y, s: .68, rot: spin + (v < 1 ? 0 : -.16), tilt, bulge: t < warn ? 1 : 0, feet: v < 1 ? run(t) : [[60, 250, -1.2], [150, 262, -1.2]], left: [-190, v < 1 ? -160 : 90, -.4], right: [190, v < 1 ? -160 : -60, .4], front: () => granny(tilt)});
          if (v === 1) spray(t - fall - land, 420, 1390, 26, {seed: 41, speed: 800, up: 700, life: .9, draw: i => oval(0, 0, 13 + 12 * hash(i), 13 + 12 * hash(i), '#fff', '#b8d4f7', 4)});
          if (told) { for (let i = 0; i < 3; i++) { const w = ((t - warn) * 1.3 + i / 3) % 1; oval(548, 1168, 60 + 230 * w, 60 + 230 * w, null, `rgba(45,242,154,${.8 * (1 - w)})`, 13); } }
          const k = rise(t, warn - .1, 14, 8);
          if (k > 0) phone(810 + 600 * (1 - k), 884, .8, .04 * sin(t * (t < talk ? 34 : 3)), () => {
            box(-254, -406, 508, 828, 0, down(-406, 420, '#1457e6', '#0a2a86'));
            card(0, -210, 440, 190, () => { flat('Mormor har falt', 0, -34, 50, C.ink, {width: 400}); flat('Trykk for å ringe', 0, 38, 40, C.red, {width: 380, weight: 800}); }, {r: 26});
            if (t > talk) { card(-34, 40, 370, 110, () => flat('Går det bra?', 0, 4, 46, C.ink, {width: 330}), {r: 40, s: spring(t - talk, 18, 9)}); card(40, 210, 360, 110, () => flat('Ja da! Hjelp meg opp', 0, 4, 40, C.deep, {width: 330}), {r: 40, fill: C.mint, s: spring(t - talk - .5, 18, 9)}); }
          });
          vignette(.4);
        }],
        [price, () => {
          const cutLoose = t > free; stage(t, cutLoose ? 'green' : 'blue');
          const inn = rise(t, price), tilt = .05 * sin(t * 7), u = t - free;
          hero({t, x: 300, y: 1150 + 400 * (1 - inn), s: .9, turn: .3, look: .7, tilt, bulge: 0, wink: pulse(t, free + .5, .18), feet: stand(), left: cutLoose ? [-210, -190 + 24 * sin(t * 13), -.9] : [-150, 100, -.2], right: [220, -50, .4], front: () => granny(tilt, .3)});
          watch(770, 1010, .98, .05 * sin(t * 4), t, () => { if (t < sum) dial(t)(); else { flat('339', 0, -46, 176, C.yellow, {width: 340}); flat('kr/mnd.', 0, 76, 62, '#fff', {weight: 800}); } });
          // The chain of a contract period snaps.
          for (let i = 0; i < 9; i++) { const v = i - 4, dx = cutLoose ? Math.sign(v || .5) * (260 + 90 * abs(v)) * u * 2.2 : 0, dy = cutLoose ? -500 * u + 2300 * u * u / 1.2 : 0; if (t > sum + .25 && u < .9) layer(770 + v * 74 + dx, 1330 + dy, () => { box(-52, -26, 104, 52, 26, null, C.ink, 32); box(-52, -26, 104, 52, 26, null, '#c9d2e6', 14); }, (i % 2 ? .3 : -.3) + (cutLoose ? u * 7 * Math.sign(v || 1) : 0)); }
          bang(u, 770, 1330, 230, C.yellow, .36);
          vignette();
        }],
        [back, () => {
          const won = t > cash; stage(t, won ? 'green' : 'violet');
          const inn = rise(t, back), tilt = .06 * sin(t * 7);
          hero({t, x: 540, y: 1010 + 400 * (1 - inn), s: .84, tilt, bulge: won && t < cash + .5 ? 1 : 0, wink: pulse(t, cash + .8, .18), feet: null, left: [-262, 96, -.3], right: [262, 96, .3], front: () => granny(tilt)});
          handbag(540, 1180 + 400 * (1 - inn), 1.6 * (1 + .08 * thud(t, cash)), .03 * sin(t * (won ? 30 : 5)));
          for (const side of [-1, 1]) paw(540 + side * 220, 1090 + 400 * (1 - inn), side * .3, 1);
          if (won) for (let i = 0; i < 4; i++) coins(t - cash - i * .26, 540, 1130, 22, {seed: 77 + i * 9, spread: 1.7, angle: -PI / 2, speed: 1300, up: 700});
          vignette();
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1480, speed: .4});
          const inn = rise(t, fin, 14, 7), hop = 22 * abs(sin(t * 6)), tilt = .06 * sin(t * 6);
          hero({t: t + 1, x: 800, y: 1270 - hop * 1.3 + 400 * (1 - inn), s: .66, tilt: -tilt, wink: pulse(t, fin + 1.3, .18), feet: stand(), left: [-190, -60, -.4], right: [206, -190 - 26 * sin(t * 13), 1]});
          hero({t, x: 380, y: 1170 - hop + 400 * (1 - inn), s: .98, tilt, turn: .2, feet: stand(), left: [-216, -190 + 26 * sin(t * 13), -1], right: [226, -40, .5], front: () => granny(tilt, .2, {shades: true})});
          layer(380 + .98 * 210, 1170 - hop + 400 * (1 - inn) - 20, () => watch(0, 0, .22, .3, t, dial(t)));
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Sensorem');
      cut(t, [
        [-1, () => { slam(t, -.4, 'TRYGGHETSALARM?', 540, 330, 104); if (t > no) slam(t, no, 'ALDRI I LIVET!', 540, 460, 124, {fill: C.yellow, rot: -.03}); }],
        [look, () => { slam(t, look, 'HVA MED EN', 540, 330, 108); if (t > clock) slam(t, clock, 'KLOKKE?', 540, 470, 168, {fill: C.yellow}); }],
        [fall, () => { slam(t, fall, 'FALLER HUN?', 540, 320, 112); if (t > warn) slam(t, warn, t < talk ? 'DU FÅR BESKJED' : 'SNAKK SAMMEN', 540, 436, 96, {fill: C.yellow}); note('Fallalarmen må slås på i appen'); }],
        [price, () => { if (t < free) slam(t, price, 'ALT INKLUDERT', 540, 380, 112); else slam(t, free, 'INGEN BINDING', 540, 380, 118, {fill: C.yellow}); note('Pris hos Sensorem 24. desember 2026'); }],
        [back, () => { if (t < cash) slam(t, back, 'OG SÅ FÅR DU', 540, 380, 116); else { slam(t, cash, '550 KR', 540, 360, 200, {fill: C.yellow, rot: -.02}); slam(t, cash + .16, 'tilbake via Sparebørsen', 540, 500, 70); } note('Når kjøpet er godkjent'); }],
        [fin, () => outro(t, fin, bio, 'VIS DEN TIL MAMMA', 'eller til mormor selv', {size: 98, small: 72})],
      ]);
    },
  };
}});
