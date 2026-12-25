// 205 · Agent work in Safari. The steps are on cashbacknorge.no/iphone (script.json).
const brillene = (tilt, turn = 0) => onHead(() => { path('M-132 -20 H26 L14 66 Q-54 92 -112 62Z', '#0b0f20', C.ink, 13); path('M44 -26 H182 L166 58 Q104 84 52 60Z', '#0b0f20', C.ink, 13); line('M20 -12 H50', C.ink, 18); line('M-110 0 L-80 40 M64 -6 L92 34', '#ffffff90', 12); }, tilt, turn);
const agent = (t, p) => hero({t, feet: stand(), ...p, front: () => { path('M-20 34 L20 34 L10 62 L30 170 L0 204 L-30 170 L-10 62Z', '#0b0f20', C.ink, 7); brillene(p.tilt ?? 0, p.turn ?? 0); p.front?.(); }});
const helt = (t, won = 1e9, p = {}) => { const on = t > won, {inn = 0, ...more} = p; agent(t, {x: 185, y: 1190 + inn, s: .85, turn: .3, tilt: .07 * sin(t * 8), ...(on ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]}), ...more}); };
function trykk(x, y, s, t, {ned = 0, col = C.mint} = {}) { layer(x, y, () => { oval(0, 36, 150, 58, '#39435f', C.ink, 14); path(`M-112 ${26 + 26 * ned} V${-26 + 26 * ned} H112 V${26 + 26 * ned} Q112 66 0 66 Q-112 66 -112 ${26 + 26 * ned}Z`, '#0a9a5f', C.ink, 12); oval(0, -26 + 26 * ned, 112, 42, col, C.ink, 12); oval(-26, -36 + 26 * ned, 40, 11, '#ffffff90'); }, 0, s); }
const kompass = (x, y, r, t, spin = 0) => layer(x, y, () => { box(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4, r * .5, '#fff', C.ink, r * .1); oval(0, 0, r, r, down(-r, r, '#43c3ff', '#1a5fe0'), C.ink, r * .05); for (let i = 0; i < 24; i++) line(`M${r * .92 * cos(i * tau / 24)} ${r * .92 * sin(i * tau / 24)} L${r * (i % 6 ? .84 : .76) * cos(i * tau / 24)} ${r * (i % 6 ? .84 : .76) * sin(i * tau / 24)}`, '#fff', r * .035); layer(0, 0, () => { path(`M0 ${-r * .72} L${r * .15} 0 H${-r * .15}Z`, C.red, C.ink, r * .04); path(`M0 ${r * .72} L${r * .15} 0 H${-r * .15}Z`, '#fff', C.ink, r * .04); }, .78 + spin); });
const laser = t => { for (let i = 0; i < 6; i++) { const a = 560 + i * 170 + 60 * sin(t * 1.6 + i * 2), b = 560 + i * 170 + 60 * cos(t * 1.3 + i); line(`M-60 ${a} L1140 ${b}`, '#ff304840', 26); line(`M-60 ${a} L1140 ${b}`, '#ff6a7c', 6); } };
const robot = (x, y, s, t) => layer(x, y, () => { const g = '#7fd14a'; for (const m of [-1, 1]) { line(`M${m * 66} -214 L${m * 100} -270`, C.ink, 20); line(`M${m * 190} -60 L${m * 200} ${m > 0 ? -170 + 24 * sin(t * 12) : 50}`, C.ink, 72); line(`M${m * 190} -60 L${m * 200} ${m > 0 ? -170 + 24 * sin(t * 12) : 50}`, g, 48); line(`M${m * 60} 130 V210`, C.ink, 74); line(`M${m * 60} 130 V210`, g, 50); } path('M-150 -110 A150 130 0 0 1 150 -110Z', g, C.ink, 15); for (const m of [-1, 1]) oval(m * 62, -166, 15, 15, '#fff', C.ink, 7); path('M-150 -90 H150 V120 Q150 150 120 150 H-120 Q-150 150 -150 120Z', g, C.ink, 15); path('M-44 10 Q0 50 44 10', null, C.ink, 11); }, .04 * sin(t * 6), s);
const rev = (x, y, s, t) => layer(x, y, () => { path(`M110 60 Q${250 + 20 * sin(t * 7)} 40 ${230 + 26 * sin(t * 7)} -120 Q150 -80 90 -10Z`, C.orange, C.ink, 13); oval(0, 70, 120, 96, C.orange, C.ink, 14); path('M-140 -60 L-120 -200 L-40 -140 H40 L120 -200 L140 -60 Q80 60 0 74 Q-80 60 -140 -60Z', C.orange, C.ink, 14); path('M-128 -50 Q-60 -40 0 70 Q60 -40 128 -50 Q80 60 0 74 Q-80 60 -128 -50Z', '#fff'); eyes(0, -60, 56, 26, .3 * sin(t * 5)); oval(0, 50, 20, 15, C.ink); }, .05 * sin(t * 6), s);
turbo({score: 'turbo-3', build({at, duration}) {
  const sec = at('hook', 4), knp = at('hook', 5), where = at('where'), saf = at('where', 4), what = at('what'), paa = at('what', 1), rab = at('what', 6), how = at('how'), app = at('how', 4), stay = at('how', 7), four = at('four'), alt = at('four', 3), st = at('four', 5), andr = at('andr'), rob = at('andr', 2), fox = at('andr', 6), fin = at('end'), btn = at('end', 1), bio = at('end', 5);
  return {
    captionY: 1560, captionHide: [[0, where], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: sec, power: 40, flash: .3}, {t: knp, power: 60, flash: .5}, ...cuts(where, what, how, four, andr), {t: saf, power: 56, flash: .5}, {t: paa, power: 40, flash: .3}, {t: rab, power: 64, flash: .6}, {t: app, power: 30}, {t: stay, power: 50, flash: .4}, {t: st, power: 50, flash: .4}, {t: rob, power: 40}, {t: fox, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: btn, power: 80, flash: .8}],
    sfx: [[0, 'whoosh', 1], [0, 'ufo', .5], [sec, 'scratch', .9], [knp, 'bell', 1.2], [knp, 'pop', 1], ...swings(where, what, how, four, andr), [saf - .1, 'riser', .5], [saf, 'ding', 1.2], [saf, 'punch', .8], [paa, 'click', 1.8], [rab, 'kaching', 1.2], [rab, 'pop', 1.1], [app, 'pop', 1], [stay, 'bell', 1], ...Array.from({length: 4}, (_, i) => [alt - .1 + i * .16, 'pop', 1 + i * .08]), [st + .1, 'ding', 1.1], [rob, 'boing', 1], [fox, 'whoosh', .9], [fox + .05, 'pop', 1.2], [fin, 'swing', .7], [btn, 'press', 1.2], [btn, 'boom', 1], [btn + .05, 'coins', 1], [bio, 'ding', .9]],
    camera: t => t < where ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-6 * abs(t - knp)), rot: .01 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The vault is the phone.
          const on = t > knp, k = rise(t, knp, 14, 7); stage(t, 'night', {floor: 1490}); laser(t); const lx = 720 + 120 * sin(t * 3.4) * (on ? 0 : 1), ly = 1000 + 150 * cos(t * 2.6) * (on ? 0 : 1); path(`M300 1060 L${lx - 210} ${ly - 60} L${lx + 90} ${ly + 230}Z`, '#ffe27a55'); phone(735, 1040, .98, .05 + .02 * sin(t * 5), () => { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) box(-200 + i * 146, -300 + j * 150, 108, 108, 28, ['#ff5f98', '#43b0ff', '#ffb000', '#7fd14a', '#8a4df0', '#ff6a4a'][(i + j * 2) % 6], C.ink, 9); if (on) { box(-254, -406, 508, 828, 0, 'rgba(10,15,31,.72)'); } }, {screen: '#dfe6f2'}); if (on) { for (let i = 0; i < 10; i++) { const a = i * tau / 10 + t; line(`M${735 + 180 * cos(a)} ${1040 + 150 * sin(a)} L${735 + 250 * cos(a)} ${1040 + 210 * sin(a)}`, C.yellow, 15); } trykk(735, 1040, 1.05 * k, t); } else oval(lx, ly, 170, 170, '#ffe27a50', C.yellow, 9);
          const tl = .06 * sin(t * 6); agent(t, {x: 250, y: 1160, s: 1, turn: .4, tilt: tl, rot: .04, left: [-180, 60, -.4], right: [210, -60, .1], front: () => layer(246, -78, () => { box(-60, -30, 100, 60, 14, '#39435f', C.ink, 11); path('M36 -36 L76 -56 V56 L36 36Z', C.yellow, C.ink, 10); }, -.05)}); vignette(.55);
        }],
        [where, () => {
          const won = t > saf, k = ease(t, saf - .3, saf); stage(t, won ? 'sky' : 'violet', {floor: 1490}); kompass(735, 1060, 230 * rise(t, where), t, won ? .1 * sin(t * 9) : t * 9); if (won) { trykk(mix(735, 900, rise(t, saf)), mix(1060, 1330, rise(t, saf)), .86, t); eyes(mix(735, 900, rise(t, saf)), 1290, 40, 26, -.6); } helt(t, saf); vignette(.35);
        }],
        [what, () => {
          const on = t > paa, k = ease(t, paa - .04, paa + .12), won = t > rab, inn = 700 * (1 - rise(t, what, 13, 8)); stage(t, won ? 'green' : 'blue', {floor: 1490}); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4), () => { box(-254, -340, 508, 76, 0, '#dfe6f2'); flat('nettbutikk.no', 0, -300, 42, '#4d587a'); box(-150, -230, 300, 270, 24, '#ffe1ec', C.ink, 9); path('M-90 -60 C-92 -160 -30 -200 0 -140 L92 -50 Q100 -10 60 -10 H-90Z', C.blue, C.ink, 11); line('M-90 -34 H92', '#fff', 10); flat('899 kr', 0, 96, 78, C.ink); box(-220, 160, 440, 100, 24, '#fff', C.ink, 9); flat('Cashback Norge', -196, 212, 38, C.ink, {align: 'left', width: 290}); box(104, 182, 100, 56, 28, k > .5 ? '#14bd77' : '#8c9bbd', C.ink, 8); oval(132 + 44 * k, 210, 24, 24, '#fff', C.ink, 7); if (won) layer(0, 338, () => { box(-226, -64, 452, 128, 26, C.mint, C.ink, 11); flat('10 % rabatt', 0, 2, 66, C.ink, {width: 400}); }, 0, rise(t, rab)); }); pill('Eksempel', 560, 636 + inn, 36, {bg: C.paper, rot: -.06}); if (won) coins(t - rab, 735, 1300, 26); helt(t, rab, {inn: inn * .6}); vignette(.35);
        }],
        [how, () => {
          const won = t > stay, s = 1 + wobble(t, stay, .08); stage(t, won ? 'orange' : 'teal', {floor: 1490}); layer(735, 1040, () => { box(-190, -190, 380, 380, 90, down(-190, 190, '#8a4df0', '#5a1fc4'), C.ink, 17); if (won) flat('Stay', 0, 6, 150, '#fff', {width: 320}); else shout('?', 0, 6, 240); }, .04 * sin(t * 5), rise(t, how) * s); if (t > app - .3) pill('GRATIS', 860, 822, 70, {bg: C.mint, s: rise(t, at('how', 3)), rot: .12}); pill('i App Store', 735, 1320, 56, {bg: C.paper, s: rise(t, app)}); helt(t, stay); vignette(.35);
        }],
        [four, () => {
          // Four steps, literally.
          const won = t > st, idx = min(3, Math.floor(max(0, t - alt + .1) / .16)); stage(t, won ? 'green' : 'violet', {floor: 1490}); for (let i = 3; i >= 0; i--) { const a = alt - .1 + i * .16, h = 170 * (i + 1); if (t > a) layer(330 + i * 192, 1490, () => { box(-96, -h, 192, h, [18, 18, 0, 0], [C.red, C.orange, C.yellow, C.mint][i], C.ink, 14); flat(String(i + 1), 0, -h + 88, 120, C.ink); }, 0, 1, rise(t, a)); } const f = clamp((t - alt + .1) / .64) * 3, j = t < alt - .1 ? -1 : f, x = j < 0 ? 120 : 330 + 192 * f, y = j < 0 ? 1290 : 1490 - 170 * (f + 1) - 130 - 60 * abs(sin(f * PI)); agent(t, {x: x - 10, y: y - 10, s: .44, tilt: .1 * sin(t * 9), ...(won ? cheer(t, 200, 206) : {left: [-190, -40, -.5], right: [190, -40, .5]})}); party(t - st, 880, 800); vignette(.35);
        }],
        [andr, () => {
          const won = t > fox; stage(t, won ? 'orange' : 'teal', {floor: 1490}); robot(560, 1260, .86 * rise(t, rob - .2), t); if (t > fox - .05) { rev(880, 1300, 1.02 * rise(t, fox), t); pill('Firefox', 880, 1024, 70, {bg: C.yellow, s: rise(t, fox), rot: .05}); } pill('Android', 545, 890, 60, {bg: C.paper, s: rise(t, rob), rot: -.04}); helt(t, fox, {x: 175, s: .78}); vignette(.35);
        }],
        [fin, () => {
          // Press it.
          const u = t - btn, hit = u > 0; stage(t, hit ? 'green' : 'night', {floor: 1490}); if (!hit) laser(t); else speedLines(t, .6 * exp(-1.5 * u) + .1, {x: 740, y: 1250, hole: 330}); trykk(760, 1360, 1.62, t, {ned: hit ? .5 + .5 * exp(-4 * u) * cos(u * 24) : 0}); const tl = .06 * sin(t * 6), h = hit ? 0 : 90 * (1 - ease(t, btn - .2, btn)); agent(t, {x: 300, y: 1165, s: 1.02, turn: .4, tilt: tl, wink: 0, left: hit ? [-200, -190 + 20 * sin(t * 12), -.8] : [-180, 60, -.4], right: [290, 40 - h, .6]}); if (hit) { coins(u, 760, 1300, 50, {up: 1500}); party(u, 760, 1200); } vignette(hit ? .3 : .5);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'HEMMELIG KNAPP', 540, 356, 122, {fill: C.yellow, rot: -.02}); slam(t, .5, 'på iPhonen din', 540, 482, 92); }],
        [where, () => { slam(t, where, 'DEN GJEMMER SEG', 540, 370, 114, {fill: C.yellow}); slam(t, saf, 'i Safari', 540, 492, 104); }],
        [what, () => { slam(t, what, 'SLÅ DEN PÅ', 540, 370, 148, {fill: C.yellow}); slam(t, rab, 'Der er rabatten!', 540, 500, 90); }],
        [how, () => { slam(t, how, 'DU TRENGER EN APP', 540, 370, 108, {fill: C.yellow}); slam(t, stay, 'Den heter Stay', 540, 492, 92); }],
        [four, () => { slam(t, four, 'VI VISER DEG', 540, 356, 136, {fill: C.yellow}); slam(t, st, '4 steg', 540, 484, 110); }],
        [andr, () => { slam(t, andr, 'HAR DU ANDROID?', 540, 370, 118, {fill: C.yellow}); slam(t, fox, 'Bruk Firefox', 540, 494, 96); }],
        [fin, () => outro(t, fin, bio, 'FINN KNAPPEN!', 'Helt gratis', {size: 126, small: 92})],
      ]);
    },
  };
}});
