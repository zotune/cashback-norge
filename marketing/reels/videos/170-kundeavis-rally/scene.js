// 170 · Eighteen flyers at full speed. Prices are from our own Dagligvarer page (script.json).
const BUTIKKER = [['KIWI', '#14bd77'], ['REMA 1000', '#2f73ff'], ['EXTRA', '#e9213f'], ['MENY', '#8c0c28'], ['OBS', '#ff8a00'], ['SPAR', '#0a9a5f'], ['JOKER', '#7434e6'], ['BUNNPRIS', '#ffb000']];
function butikk(x, y, s, i, t) { const [n, c] = BUTIKKER[i % 8]; layer(x, y, () => { box(-190, -330, 380, 330, 10, '#fff7e5', C.ink, 14); box(-160, -170, 150, 170, 4, '#8fdcff', C.ink, 10); box(20, -200, 140, 200, 4, '#8fdcff', C.ink, 10); for (let k = 0; k < 6; k++) path(`M${-200 + k * 67} -230 h67 v30 a33 30 0 0 1 -67 0Z`, k % 2 ? '#fff' : c, C.ink, 8); box(-210, -330, 420, 104, 14, c, C.ink, 14); flat(n, 0, -276, 68, '#fff', {width: 370}); }, 0, s); }
function avis(x, y, s, rot, i) { layer(x, y, () => { box(-92, -120, 200, 260, 8, '#02051240'); box(-100, -130, 200, 260, 8, C.paper, C.ink, 11); box(-94, -124, 188, 58, 4, BUTIKKER[i % 8][1]); flat('TILBUD', 0, -94, 38, '#fff', {width: 160}); for (let k = 0; k < 4; k++) { const u = (k % 2) * 92 - 84, v = Math.floor(k / 2) * 88 - 52; box(u, v, 76, 74, 6, ['#ffd83b', '#ffc0cf', '#bfe6ff', '#c9f7d6'][(k + i) % 4], C.ink, 6); line(`M${u + 14} ${v + 58} h46`, C.ink, 7); } }, rot, s); }
function vogn(x, y, s, t, rot = 0) { layer(x, y, () => { path('M-230 -150 H230 L180 60 H-180Z', '#dfe6f2', C.ink, 15); for (const m of [-120, -40, 40, 120]) line(`M${m * 1.2} -140 L${m} 50`, C.ink, 9); line('M-206 -76 H206 M-196 -10 H196', C.ink, 9); line('M-230 -150 L-310 -196', C.ink, 26); line('M-180 60 L-120 100 M180 60 L120 100', C.ink, 15); for (const m of [-120, 120]) { oval(m, 120, 40, 40, '#1b2140', C.ink, 13); line(`M${m} 120 l${32 * cos(t * 26)} ${32 * sin(t * 26)}`, '#fff', 8); } }, rot, s); }
function pizzaen(x, y, s, rot, t, i = 0, legs = 0) { layer(x, y, () => { if (legs) for (const m of [0, PI]) { const p = t * 20 + m; line(`M${m ? 40 : -40} 110 L${(m ? 40 : -40) + 60 * cos(p)} ${190 - 40 * max(0, sin(p))}`, C.ink, 22); oval((m ? 56 : -24) + 60 * cos(p), 196 - 40 * max(0, sin(p)), 32, 18, C.red, C.ink, 8); } oval(0, 0, 132, 132, '#d98a36', C.ink, 13); oval(0, 0, 106, 106, ['#ffcf4a', '#ffd97a', '#f5b942'][i % 3], '#e2622a', 9); for (let k = 0; k < 5; k++) oval(70 * cos(k * tau / 5 + i), 70 * sin(k * tau / 5 + i), 21, 21, ['#d9341f', '#0a9a5f', '#8a3a1a'][i % 3], C.ink, 6); eyes(0, -8, 38, 27, .4); path(legs === 2 ? 'M-30 34 Q0 72 30 34Z' : 'M-26 44 Q0 30 26 44', legs === 2 ? C.wine : null, C.ink, 9); }, rot, s); }
const hjelmen = tilt => onHead(() => { path('M-196 -30 C-200 -280 220 -280 222 -30 L180 -60 Q0 -110 -150 -56Z', C.blue, C.ink, 15); path('M-20 -232 H50 L46 -88 H-14Z', '#fff'); path('M-20 -232 L-14 -88 M50 -232 L46 -88', null, C.ink, 8); }, tilt);
turbo({score: 'turbo-2', build({at, duration}) {
  const n18 = at('hook', 3), sec = at('hook', 7), list = at('list'), one = at('list', 7), search = at('search'), type1 = at('search', 2), cheap = at('search', 5), win = at('search', 8), date = at('date'), over = at('date', 4), wide = at('wide'), w = [0, 1, 2, 3].map(i => at('wide', i)), all = at('wide', 4), fin = at('end'), eat = at('end', 3), bio = at('end', 9);
  return {
    captionY: 1560,
    captionHide: [[0, list], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .8}, {t: n18, power: 40, flash: .3}, {t: sec, power: 60, flash: .6}, {t: list, power: 14, flash: .4}, {t: one, power: 50, flash: .4}, {t: search, power: 14, flash: .4}, {t: type1, power: 24}, {t: win, power: 60, flash: .6}, {t: date, power: 14, flash: .4}, {t: over, power: 40}, {t: wide, power: 14, flash: .4}, ...w.map(v => ({t: v, power: 28})), {t: all, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: eat, power: 30}, {t: bio, power: 14}],
    sfx: [[0, 'rocket', 1], [0, 'horn', .7], [n18, 'whoosh', 1.2], [sec, 'punch', 1.3], [sec, 'whoosh', 1], [list, 'riser', .7], [one, 'pop', 1.2], [one, 'punch', .8], [search, 'swing', .6], [type1, 'click', 1.4], [type1 + .12, 'click', 1.2], [win - .5, 'whoosh', .9], [win, 'bell', 1.1], [win, 'punch', 1], [date, 'swing', .6], [over, 'scratch', 1.1], ...w.map(v => [v, 'pop', 1.2]), [all, 'punch', 1.1], [all + .04, 'ding', .8], [fin, 'boing', .9], [eat, 'slurp', 1.2], [eat + .5, 'slurp', .9], [bio, 'ding', .9]],
    camera: t => t < list ? {zoom: 1.03 + .16 * exp(-6 * t) + .08 * exp(-6 * abs(t - sec)), rot: .025 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Past every shop in town.
          const go = 1900 * t + 500 * max(0, t - n18) * (t - n18); box(-200, -200, 1480, 2320, 0, down(0, 1200, '#0f8be0', '#bfe9ff')); for (let i = 0; i < 6; i++) { const x = ((i * 470 - go) % 2820 + 2820) % 2820 - 500; butikk(x, 1240, 1.22, i, t); }
          ground(1236, '#39435f'); for (let i = 0; i < 10; i++) { const x = ((i * 260 - go * 1.3) % 2080 + 2080) % 2080 - 400; box(x, 1560, 170, 26, 8, '#ffd83b'); }
          const b = abs(sin(t * 19)) * 14; speedLines(t, .34, {x: 560, y: 1050, hole: 600});
          hero({t, x: 540, y: 1080 - b, s: .98, rot: -.1 + .04 * sin(t * 15), turn: .4, look: .9, bulge: 1, tilt: .07 * sin(t * 17), feet: null, left: [-222, -180 + 40 * sin(t * 19), -1], right: [222, -180 - 40 * sin(t * 19), 1], front: () => hjelmen(.07 * sin(t * 17))}); vogn(560, 1370 - b, 1.3, t, -.05 + .03 * sin(t * 15));
          for (let i = 0; i < 6; i++) { const v = (t * 1.7 + i / 6) % 1; oval(230 - 460 * v, 1530 - 60 * v, 50 * (1 - v) + 8, 40 * (1 - v) + 6, '#ffffffb0', C.ink, 5); }
          for (let i = 0; i < 9; i++) { const v = (t * 1.5 + i / 9) % 1; avis(1240 - 1500 * v, i % 3 ? 640 + 60 * hash(i) - 50 * sin(v * 5) : 1500 + 80 * hash(i), .5 + .35 * hash(i + 3), 7 * v + i, i); } vignette(.35);
        }],
        [list, () => {
          // Flyers go in, one list comes out.
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, list)), k = clamp((t - list) / (one - list)), done = t > one;
          if (!done) for (let i = 0; i < 18; i++) { const v = clamp(k * 1.7 - i * .04), a = i * 2.4; avis(mix(560 + 560 * cos(a), 720, v * v), mix(1010 + 440 * sin(a), 1030, v * v), .8 * (1 - .75 * v), a + 5 * v, i); }
          phone(720, 1050 + inn, .98 * (done ? 1 + .06 * exp(-6 * (t - one)) : 1), .02 * sin(t * (done ? 3 : 30)), () => { box(-254, -406, 508, 128, 0, C.blue); flat('Dagligvarer', 0, -312, 58, '#fff'); for (let i = 0; i < 5; i++) { const v = done ? rise(t, one + i * .06) : .001; layer(0, -204 + i * 134, () => { box(-230, -56, 460, 114, 20, '#fff', C.ink, 9); box(-214, -40, 82, 82, 14, BUTIKKER[i][1], C.ink, 7); box(-110, -30, 190 - 30 * (i % 2), 22, 8, '#4b5670'); box(-110, 10, 120, 18, 7, '#b9c4dc'); flat(['29,90', '39,90', '14,80', '24,90', '59,90'][i], 214, 2, 46, C.ink, {align: 'right', width: 120}); }, 0, v); } });
          hero({t, x: 190, y: 1190 + inn, s: .85, turn: .4, look: .8, bulge: done ? 0 : 1, tilt: .08 * sin(t * (done ? 8 : 15)), wink: pulse(t, one + .4, .18), feet: stand(), ...(done ? {left: [-160, 80, -.2], right: [205, -60 + 20 * sin(t * 9), .5]} : {left: [-220, -120, -.8], right: [205, 20, .4]}), front: () => hjelmen(.08 * sin(t * 8))}); vignette(.35);
        }],
        [search, () => {
          // Three pizzas, one track, cheapest per kilo first.
          const won = t > win; stage(t, won ? 'green' : 'red', {floor: 1490}); const k = ease(t, search, win);
          card(540, 660, 900, 116, () => { oval(-392, -4, 26, 26, null, C.ink, 11); line('M-374 14 L-352 36', C.ink, 13); const s = 'pizza'.slice(0, max(0, Math.floor((t - type1 + .1) * 16))); flat(s, -320, 2, 66, C.ink, {align: 'left'}); if (t % .4 < .22) line(`M${-312 + s.length * 40} -28 V28`, C.blue, 7); }, {r: 58});
          for (const [i, [navn, pris, sted, goal]] of [['Grandiosa', '52 kr/kg', 'KIWI', 0], ['Peppes', '70 kr/kg', 'KIWI', 170], ['BigOne', '118 kr/kg', 'Nærbutikken', 330]].entries()) { const y = 860 + i * 214; box(-60, y + 96, 1200, 18, 0, '#00000040'); const x = mix(150, 900 - goal, k) + 16 * sin(t * 9 + i); pizzaen(x, y, .7, .1 * sin(t * 18 + i), t, i, won && i === 0 ? 2 : 1); if (won) card(300 - (i ? 40 : 0), y, i ? 420 : 500, 146, () => { flat(navn + ' · ' + sted, 0, -36, 38, '#4b5670', {weight: 800, width: (i ? 380 : 460)}); flat(pris, 0, 28, i ? 58 : 78, C.ink, {width: i ? 380 : 460}); }, {fill: i ? C.paper : C.mint, s: rise(t, win + i * .08), r: 26}); }
          line('M985 740 V1490', C.ink, 26); for (let i = 0; i < 24; i++) box(974 + (i % 2) * 11, 740 + i * 31, 11, 31, 0, '#fff'); party(t - win, 900, 900); vignette(.3);
        }],
        [date, () => {
          stage(t, 'orange', {floor: 1490}); const inn = 500 * (1 - rise(t, date)); almanac(715, 1090 + inn, 1.16, .03 * sin(t * 5), 'TIL OG MED', '27.', ease(t, over, over + .3));
          hero({t, x: 190, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .07 * sin(t * 8), bulge: t > over && t < over + .5 ? 1 : 0, feet: stand(), left: [-160, 80, -.2], right: [205, -40, .4], front: () => hjelmen(.07 * sin(t * 8))}); vignette(.35);
        }],
        [wide, () => {
          const on = t > all; stage(t, on ? 'teal' : 'sky', {floor: 1490}); for (let i = 0; i < 4; i++) if (t > w[i] - .05) butikk(300 + (i % 2) * 480, 940 + Math.floor(i / 2) * 350, .98 * rise(t, w[i]) * (on ? 1 + .03 * sin(t * 11 + i) : 1), i, t);
          hero({t, x: 540, y: 1260, s: .72, tilt: .07 * sin(t * 8), wink: pulse(t, all + .3, .18), feet: stand(), ...cheer(t, on ? 200 : 60, 215), front: () => hjelmen(.07 * sin(t * 8))}); party(t - all, 540, 1000); vignette(.35);
        }],
        [fin, () => {
          // Dinner.
          stage(t, 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), bite = t > eat ? abs(sin(t * 9)) : 0;
          hero({t, x: 540, y: 1130 + inn, s: 1, tilt: .05 * sin(t * 5.9), nod: 8 * bite, bulge: 0, wink: pulse(t, eat + .6, .2), feet: stand(), left: [-170, 100, -.2], right: [120, 86 - 30 * bite, -.3], front: () => { onHead(() => path('M-80 140 Q20 196 120 136 L70 250 Q20 276 -30 250Z', '#fff', C.ink, 11)); layer(92, 56 - 26 * bite, () => { path('M-90 90 L90 60 L-40 -110Z', '#ffcf4a', C.ink, 12); path('M-90 90 L90 60 L98 92 L-84 122Z', '#d98a36', C.ink, 11); oval(-20, 20, 22, 22, '#d9341f', C.ink, 7); oval(30, 46, 17, 17, '#d9341f', C.ink, 6); }, .5); }});
          box(120, 1390 + inn, 840, 70, 14, '#a4561c', C.ink, 15); for (const m of [190, 850]) box(m, 1460 + inn, 46, 90, 0, '#7a3a14', C.ink, 12); pizzaen(330, 1360 + inn, .62, 0, t, 1); pizzaen(770, 1360 + inn, .62, 0, t, 2); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'HOLD DEG FAST!', 540, 330, 138, {fill: C.yellow, rot: -.03}); slam(t, n18, '18 kundeaviser på 1 sekund', 540, 460, 76); }],
        [list, () => { slam(t, list, 'ALT I ÉN LISTE', 540, 350, 138, {fill: C.yellow}); slam(t, one, 'Under «Dagligvarer» hos oss', 540, 474, 70); }],
        [search, () => { slam(t, t < win ? search : win, t < win ? 'KILOPRIS-LØPET' : '52 KR KILOEN!', 540, 370, 130, {fill: C.yellow}); slam(t, win, 'Billigste pizza i lista', 540, 490, 78); note('Ukens kundeaviser i Oslo, 24. desember 2026'); }],
        [date, () => { slam(t, date, 'SISTE DAG?', 540, 360, 160, {fill: C.yellow}); slam(t, over, 'Den står på hver vare', 540, 490, 80); }],
        [wide, () => { slam(t, t < all ? wide : all, t < all ? 'KJEDENE DU KAN' : 'ALT PÅ ETT STED', 540, 350, 128, {fill: C.yellow}); slam(t, all, 'og fjorten til', 540, 474, 88); }],
        [fin, () => outro(t, fin, bio, 'SLUTT Å BLA', 'Begynn å spise!', {size: 142, small: 86})],
      ]);
    },
  };
}});
