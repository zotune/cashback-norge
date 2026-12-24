// 151 · Socks with opinions. The five-for-four offer is the shop's own, the rate is Sparebørsen's (script.json).
const KNIT = [['#e9213f', '#8c0c28', '#ffd83b'], ['#5a1fc4', '#2f0f80', '#ff9dc6'], ['#14bd77', '#066140', '#fffdf4'], ['#ff8a00', '#a83c00', '#2f6dff'], ['#2f73ff', '#0a2a86', '#ffd83b']];
// A sock puppet. The foot is the face, the shaft hangs down.
function sokk(x, y, s, rot, n, t, {talk = 1, mad = 1, flip: side = 1, happy = 0, len = 330} = {}) {
  const [a, b, c] = KNIT[n % 5], open = talk ? 20 + 34 * abs(sin(t * 13 + n * 2)) : 6;
  layer(x, y, () => {
    path(`M-86 ${len} V20 C-110 -120 -40 -210 80 -206 C210 -204 262 -140 250 -80 L70 -40 Q90 0 90 60 V${len}Z`, linear(-100, -200, 200, len, a, b), C.ink, 16);
    path(`M70 -40 L236 ${-40 + open} C250 ${10 + open} 190 ${56 + open} 90 60Z`, a, C.ink, 14); path(`M74 -46 L244 -76 L234 ${-36 + open} L84 -30Z`, C.wine, C.ink, 10);
    for (let i = 0; i < 4; i++) path(`M${110 + i * 34} ${-54 - i * 6} l14 26 l16 -31Z`, '#fff', C.ink, 6);
    for (let i = 0; i < Math.floor(len / 90); i++) line(`M-78 ${90 + i * 90} H82`, c, 26); path('M-80 40 C-104 -20 -90 -100 -50 -130 Q-20 -50 -10 40Z', c, C.ink, 10);
    eyes(76, -136, 44, 38, .7, {mad: happy ? 0 : mad, shut: happy});
    if (mad && !happy) for (let i = 0; i < 3; i++) { const v = (t * 1.7 + i / 3) % 1; oval(-20 - 70 * v + 14 * sin(i * 3 + t * 6), -220 - 130 * v, 20 + 24 * v, 18 + 22 * v, `rgba(255,255,255,${.85 * (1 - v)})`); }
  }, rot, s * side, s);
}
function rant(x, y, w, text, col = C.red, rot = 0, s = 1) { layer(x, y, () => { let d = ''; for (let i = 0; i < 28; i++) { const a = i * tau / 28, k = i % 2 ? 1 : 1.26; d += (i ? 'L' : 'M') + w * .5 * k * cos(a) + ' ' + w * .28 * k * sin(a); } path(d + 'Z', '#fff', C.ink, 13); flat(text, 0, 4, w * .24, col, {width: w * .84}); }, rot, s); }
function gretten(x, y, s, t, happy = 0) {
  layer(x, y, () => {
    path('M-190 420 V150 Q-190 40 -80 30 H80 Q190 40 190 150 V420Z', happy ? '#14bd77' : '#7b89a6', C.ink, 16); path('M-50 34 L0 110 L50 34Z', '#fff', C.ink, 10);
    oval(0, -90, 150, 160, '#f2b98a', C.ink, 15); path('M-150 -110 C-160 -270 160 -270 150 -110 C100 -170 -100 -170 -150 -110Z', '#47506a', C.ink, 13); eyes(0, -100, 62, 34, happy ? 0 : -.6, {mad: happy ? 0 : 1, shut: happy}); for (const m of [-1, 1]) if (happy) oval(m * 100, -40, 26, 17, '#ff8a70a0');
    path(happy ? 'M-56 -26 Q0 50 56 -26Z' : 'M-46 0 Q0 -36 46 0', happy ? C.wine : null, C.ink, 13);
  }, happy ? .05 * sin(t * 8) : 0, s);
}
turbo({score: 'turbo-0', build({at, duration}) {
  const mine = at('hook', 1), rage = at('hook', 4), why = at('why'), alone = at('why', 6), shop = at('shop'), say = at('shop', 6), think = at('shop', 10), offer = at('offer'), five = at('offer', 1), four = at('offer', 6), cash = at('cash'), pay = at('cash', 5), fin = at('end'), sour = at('end', 3), bio = at('end', 8);
  const pops = [0, 1, 2, 3, 4].map(i => five - .15 + i * .11);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: mine, power: 24}, {t: rage, power: 66, flash: .6}, {t: why, power: 14, flash: .4}, {t: alone, power: 26}, {t: shop, power: 14, flash: .4}, {t: say, power: 30}, {t: think, power: 46, flash: .4}, {t: offer, power: 14, flash: .4}, ...pops.map(v => ({t: v, power: 14})), {t: four, power: 58, flash: .6}, {t: cash, power: 14, flash: .4}, {t: pay, power: 56, flash: .6}, {t: fin, power: 20, flash: .4}, {t: sour, power: 30, flash: .3}],
    sfx: [[0, 'growl', 1.3], [.02, 'punch', .9], [mine, 'boing', .8], [rage, 'growl', 1.2], [rage, 'horn', .8], [why, 'scratch', .8], [alone, 'slurp', .5], [shop, 'swing', .7], [say, 'growl', .7], [think, 'buzz', .9], [think, 'punch', .9], [offer, 'swing', .6], ...pops.map(v => [v, 'pop', 1.1]), [four, 'punch', 1.3], [four + .04, 'bell', .7], [cash, 'swing', .6], [pay, 'coins', 1.4], [pay, 'punch', 1], [fin, 'growl', .6], [sour, 'ding', 1], [bio, 'pop', 1]],
    camera: t => t < why ? {zoom: 1.03 + .15 * exp(-5 * t) + .1 * exp(-6 * abs(t - rage)), rot: .016 * sin(t * 12)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Both hands have been taken over.
          stage(t, 'red', {speed: .7, floor: 1500}); const m = t > rage, sh = () => (m ? 7 : 3) * sin(t * 60);
          hero({t, x: 540 + sh(), y: 1190, s: .92, tilt: .08 * sin(t * 18), bulge: 1, look: .8 * sin(t * 7), feet: stand(), left: [-236, 10, 0], right: [236, 10, 0]});
          sokk(300, 1010 + 14 * sin(t * 16), .92, -.06 + .1 * sin(t * 12), 0, t, {flip: 1, len: 270}); sokk(780, 1010 - 14 * sin(t * 16), .92, .06 + .1 * sin(t * 13), 1, t + .4, {flip: -1, len: 270});
          rant(250, 650 + 6 * sin(t * 14), 330 * (m ? 1.1 : 1), '#@%&!', C.red, -.08); if (t > mine - .1) rant(830, 660 - 6 * sin(t * 14), 330 * (m ? 1.1 : 1), '!&%#@', C.violet, .08, rise(t, mine));
          if (m) speedLines(t, .5, {x: 540, y: 1080, hole: 560, color: '#ffd83b'});
          vignette(.4);
        }],
        [why, () => {
          stage(t, 'night', {floor: 1500}); const inn = 500 * (1 - rise(t, why)), pull = ease(t, why, why + .4);
          layer(0, inn, () => {
            box(110, 740, 860, 760, 24, '#8a4b20', C.ink, 18); box(160, 1240, 760, 210, 18, '#a86b30', C.ink, 13); oval(540, 1345, 34, 34, C.yellow, C.ink, 11);
            box(160, 790, 760, 400, 14, '#2a1408', C.ink, 13); sokk(500 + 6 * sin(t * 20), 1010, .92, -.1 + .05 * sin(t * 9), 0, t, {len: 330, talk: t > alone ? 1 : 0}); oval(600, 860 + 180 * ((t * 1.1) % 1), 15, 22, '#6fd0ff', C.ink, 7);
            box(130, 1090 + 30 * pull, 820, 200, 18, linear(0, 1090, 0, 1290, '#c98a4c', '#a86b30'), C.ink, 16); oval(540, 1190 + 30 * pull, 36, 36, C.yellow, C.ink, 11);
          });
          for (let i = 0; i < 3; i++) { const v = (t * .3 + i / 3) % 1; layer(220 + 640 * hash(i), 850 + 60 * sin(t * 2 + i * 2), () => { path('M0 0 C-60 -70 -90 -10 0 0 C60 -70 90 -10 0 0Z', '#c9b48a', C.ink, 7); oval(0, 0, 7, 18, '#7a5a2a'); }, .4 * sin(t * 9 + i), .5 + .5 * abs(sin(t * 16 + i))); }
          vignette(.6);
        }],
        [shop, () => {
          stage(t, 'violet', {floor: 1500}); const inn = 600 * (1 - rise(t, shop)), says = [['#@%!', C.red], ['NEI.', C.blue], ['UFF!', C.orange]];
          [0, 2, 3].forEach((n, i) => { const x = 210 + i * 330, v = say - .1 + i * .16; sokk(x - 30, 1130 + inn + 12 * sin(t * 12 + i), .86, .05 * sin(t * 10 + i), n, t + i, {len: 440, talk: t > v ? 1 : 0}); if (t > v) rant(x + 20, 760, 290, says[i][0], says[i][1], .05 * (i - 1), rise(t, v)); });
          if (t > think - .06) stamp(t, think, 'SENSURERT', 540, 1330, 120, {rot: -.08, width: 700});
          vignette(.4);
        }],
        [offer, () => {
          const won = t > four; stage(t, won ? 'green' : 'orange', {floor: 1500});
          pops.forEach((v, i) => { if (t < v) return; const x = 150 + i * 195, k = rise(t, v, 18, 8); sokk(x - 20, 1010 - 28 * abs(sin(t * 7 + i)) * (won ? 1 : .3), .58 * k, .06 * sin(t * 6 + i), i, t + i, {len: 330, talk: 0, mad: won ? 0 : 1, happy: won}); });
          if (won) badge(890, 800, 150 * rise(t, four), .14, C.red, () => { flat('GRATIS', 0, 3, 70, '#fff', {width: 250}); });
          hero({t, x: 500, y: 1380, s: .72, tilt: .06 * sin(t * 7), bulge: won && t < four + .35 ? 1 : 0, wink: pulse(t, four + .5, .16), feet: null, ...(won ? cheer(t, 70, 230) : {left: [-200, 40, -.3], right: [200, 40, .3]})});
          if (won) party(t - four, 860, 900);
          vignette(.4);
        }],
        [cash, () => {
          const won = t > pay; stage(t, won ? 'green' : 'blue', {floor: 1500}); const k = won ? rise(t, pay) : 1;
          card(736, 980, 550, 420, () => { flat(won ? '19 %' : '+ ?', 0, -30, 230 * k, won ? C.red : C.ink, {width: 470}); flat(won ? 'tilbake' : '', 0, 130, 100, C.ink); }, {s: rise(t, cash), rot: .03 * sin(t * 5), fill: won ? C.yellow : C.paper});
          sokk(810, 1330, .56, .08 * sin(t * 9), 4, t, {len: 300, talk: won ? 0 : 1, happy: won, mad: won ? 0 : 1, flip: -1});
          hero({t, x: 230, y: 1190, s: .88, turn: .3, look: .8, tilt: .07 * sin(t * 7), bulge: won && t < pay + .4 ? 1 : 0, wink: pulse(t, pay + .6, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [220, 0, .4]})});
          if (won) coins(t - pay, 690, 950, 34);
          vignette();
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 1500, speed: .5}); const glad = t > sour ? 1 : 0, inn = 500 * (1 - rise(t, fin, 13, 7));
          gretten(800, 1130 + inn - glad * 20 * abs(sin(t * 8)), 1.02, t, glad); if (!glad) for (let i = 0; i < 3; i++) layer(800 + (i - 1) * 90, 870, () => line('M-24 0 Q-10 -26 0 0 T24 0', '#47506a', 12), .2 * sin(t * 5 + i)); else for (let i = 0; i < 4; i++) { const v = (t * .8 + i / 4) % 1; heart(660 + 90 * i, 900 - 200 * v, .2 + .1 * v, .2 * sin(t * 5 + i)); }
          hero({t, x: 270, y: 1180 + inn, s: .9, turn: .3, tilt: .07 * sin(t * 6.4), wink: pulse(t, sour + .4, .2), feet: stand(), left: [-180, 70, -.3], right: [240, -10 + 10 * sin(t * 9), .5]});
          sokk(530, 1200 + inn, .5, -.1 + .08 * sin(t * 8), 0, t, {len: 260, talk: 0, mad: 0, happy: 1}); sokk(610, 1240 + inn, .5, .1 + .08 * sin(t * 8), 0, t, {len: 260, talk: 0, mad: 0, happy: 1});
          vignette(.4);
        }],
      ]);
    },
    overlay(t) {
      ad('My Angry Socks');
      cut(t, [
        [-1, () => { slam(t, -.4, 'SOKKENE MINE ER', 540, 320, 112); slam(t, t < rage ? -.35 : rage, 'RASENDE!', 540, 452, 184, {fill: C.yellow, rot: -.03}); }],
        [why, () => { slam(t, why, 'LEI AV Å LIGGE', 540, 370, 122); slam(t, alone, 'ALENE', 540, 510, 168, {fill: C.yellow}); }],
        [shop, () => { slam(t, shop, 'SOKKER SOM SIER', 540, 370, 112); slam(t, say, 'DET DU TENKER', 540, 490, 124, {fill: C.yellow}); note('Svensk butikk · mange av sokkene banner'); }],
        [offer, () => { slam(t, offer, 'KJØP 5 PAR', 540, 360, 154, {fill: C.yellow}); if (t > four) slam(t, four, 'BETAL FOR 4', 540, 510, 138); note('Butikkens eget tilbud, sjekket 24.12.2026'); }],
        [cash, () => { slam(t, cash, t < pay ? 'I TILLEGG' : 'PENGER TILBAKE', 540, 410, t < pay ? 158 : 118, {fill: C.yellow}); note('Tidsbegrenset sats via Sparebørsen · når kjøpet er godkjent'); }],
        [fin, () => outro(t, fin, bio, 'SUR KOLLEGA?', '19 % tilbake på sokker', {size: 138, small: 78})],
      ]);
    },
  };
}});
