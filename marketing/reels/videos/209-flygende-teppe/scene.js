// 209 · A rug with an undocumented feature. The rate is Sparebørsen's ordinary one (script.json).
// The rug in side view, waving. at(u) is the height along it, for whoever sits on top.
const bolge = (t, u) => 26 * sin(t * 9 - u * 5);
function flyteppe(x, y, s, rot, t) {
  layer(x, y, () => {
    const p = u => `${-430 + 860 * u} ${bolge(t, u)}`; let a = 'M' + p(0), b = ''; for (let i = 1; i <= 16; i++) a += ' L' + p(i / 16); for (let i = 16; i >= 0; i--) b += ` L${-430 + 860 * i / 16} ${bolge(t, i / 16) + 74}`; path(a + b + 'Z', '#d8152f', C.ink, 16);
    for (let i = 0; i < 9; i++) { const u = (i + .5) / 9; layer(-430 + 860 * u, bolge(t, u) + 37, () => path('M0 -24 L26 0 L0 24 L-26 0Z', i % 2 ? C.yellow : '#7434e6', C.ink, 6), .1 * cos(t * 9 - u * 5)); }
    for (const m of [0, 1]) for (let i = 0; i < 5; i++) line(`M${m ? 430 : -430} ${bolge(t, m) + 8 + i * 15} l${(m ? 1 : -1) * 52} ${10 * sin(t * 14 + i)}`, i % 2 ? '#fff' : C.yellow, 11);
  }, rot, s);
}
const rulle = (x, y, s, col = '#d8152f') => layer(x, y, () => { box(-70, -400, 140, 410, 40, col, C.ink, 15); for (let i = 0; i < 4; i++) path(`M0 ${-346 + i * 92} L36 ${-306 + i * 92} L0 ${-266 + i * 92} L-36 ${-306 + i * 92}Z`, i % 2 ? '#7434e6' : C.yellow, C.ink, 7); path('M-70 -372 C-70 -430 70 -430 70 -372 C70 -330 -70 -330 -70 -372Z', '#ff9a8a', C.ink, 13); path('M-40 -374 C-30 -400 40 -400 36 -372 C30 -352 -10 -356 -8 -374', null, C.ink, 9); }, 0, s);
const sky = (x, y, s) => layer(x, y, () => { for (const [a, b, r] of [[-90, 10, 60], [0, -26, 84], [92, 8, 64]]) oval(a, b, r, r * .8, '#fff'); box(-130, 10, 270, 60, 30, '#fff'); }, 0, s);
const maake = (x, y, s, t, flap = 1) => layer(x, y, () => { for (const m of [-1, 1]) path(`M${m * 20} -20 Q${m * 90} ${-90 - 70 * sin(t * 12) * flap} ${m * 170} ${-30 - 80 * sin(t * 12) * flap} Q${m * 90} -10 ${m * 20} 20Z`, '#e3e8f3', C.ink, 10); oval(0, 0, 62, 50, '#fff', C.ink, 11); eyes(6, -14, 20, 15, .6); path('M34 0 L86 12 L34 26Z', C.orange, C.ink, 8); }, 0, s);
const by = (t, y, speed) => { for (let i = 0; i < 12; i++) { const w = 150, x = ((i * w - t * speed) % (12 * w) + 12 * w) % (12 * w) - 200, h = 160 + 260 * hash(i); box(x, y - h, w - 14, h + 500, 0, ['#0c1230', '#141c44', '#0a0f28'][i % 3], C.ink, 9); for (let k = 0; k < 6; k++) if (hash(i * 7 + k) > .35) box(x + 22 + (k % 2) * 58, y - h + 30 + Math.floor(k / 2) * 62, 32, 36, 4, '#ffd98a'); } };
turbo({score: 'turbo-1', build({at, duration}) {
  const fly = at('hook', 4), desc = at('desc'), ikke = at('desc', 2), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 5), tip = at('tip'), hold = at('tip', 6), fin = at('end'), land = at('end', 1), bio = at('end', 6);
  const rir = (t, x, y, s, rot, p) => layer(x, y, () => { hero({t, x: -20, y: -196 + bolge(t, .5), s: 1, feet: [[-90, 200, -.3], [80, 200, .2]], ...p}); flyteppe(0, 10, 1, 0, t); }, rot, s);
  return {
    captionY: 1560, captionHide: [[0, desc], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: fly, power: 60, flash: .4}, ...cuts(desc, cash, sum, tip), {t: ikke, power: 50, flash: .3}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: hold, power: 64, flash: .4}, {t: fin, power: 24, flash: .5}, {t: land, power: 40}],
    sfx: [[0, 'whoosh', 1.3], [.02, 'boing', .9], [.4, 'chirp', .6], [fly, 'rocket', .8], [fly, 'whoosh', 1.1], ...swings(desc, cash, sum, tip), [desc + .2, 'click', 1.4], [ikke, 'buzz', .9], [ikke, 'press', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [tip + .1, 'slide', 1], [hold, 'rocket', .9], [hold, 'boing', 1], [fin, 'whoosh', 1.2], [land, 'scratch', .8], [land, 'cluck', .8], [bio, 'ding', .9]],
    camera: t => t < desc ? {zoom: 1.04 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - fly)), rot: .015 * sin(t * 4)} : t > fin ? {zoom: 1.04, rot: .012 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'night', {floor: 0}); oval(860, 720, 130, 130, '#ffe9a8', C.ink, 14); oval(820, 690, 22, 22, '#e8c86a'); oval(900, 760, 30, 30, '#e8c86a'); for (let i = 0; i < 26; i++) oval(((i * 97 - t * 60) % 1100 + 1100) % 1100, 560 + 600 * hash(i), 4 + 3 * hash(i + 4), 4 + 3 * hash(i + 4), '#fff'); by(t, 1560, 900); for (let i = 0; i < 3; i++) sky(((i * 520 - t * 1300) % 1560 + 1560) % 1560 - 220, 700 + 330 * i, .9);
          const k = t > fly ? -60 * sin(min(PI, (t - fly) * 6)) : 0, tl = .06 * sin(t * 14); rir(t, 540, 1230 + k + 26 * sin(t * 4), 1.06, -.08 + .04 * sin(t * 5), {bulge: 1, look: .5, tilt: tl, left: [-226, -150 + 24 * sin(t * 17), -.8], right: [226, -150 - 24 * sin(t * 17), .8]}); for (let i = 0; i < 12; i++) { const v = (t * 2.4 + hash(i)) % 1; line(`M${1200 - 1500 * v} ${620 + 860 * hash(i + 5)} h${120 + 160 * hash(i)}`, '#ffffff90', 9); } vignette(.35);
        }],
        [desc, () => {
          stage(t, 'blue', {floor: 1490}); card(720, 1010, 620, 780, () => { box(-260, -330, 520, 270, 24, '#dff4ff', C.ink, 11); flyteppe(0, -190, .46, 0, t); for (const [i, [w, a]] of [['Mykt', 'Ja'], ['Rødt', 'Ja'], ['Flyr', '???']].entries()) { const y = 16 + i * 118; if (i) line(`M-260 ${y - 58} H260`, '#dfe6f2', 8); flat(w, -250, y, 76, C.ink, {align: 'left'}); flat(a, 250, y, 84, i < 2 ? '#0a9a5f' : C.red, {align: 'right'}); } }, {s: rise(t, desc), rot: .02}); if (t > ikke) stamp(t, ikke, 'GLEMT Å NEVNE', 700, 1400, 74, {rot: -.07, width: 520}); buddy(t, 1e9, {mad: 1, left: [-190, -120, -.8], right: [206, -40, .3]}); vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '6,4 %', inn => { rulle(590, 1470 + inn, .95, '#d8152f'); rulle(750, 1480 + inn, 1.04, '#2f73ff'); rulle(910, 1470 + inn, .9, '#14bd77'); })],
        [sum, () => sumShot(t, sum, got, 'blue', 'Teppet', '3 000 kr', '192 kr')],
        [tip, () => {
          // Measure first. Then it takes off with him.
          const u = max(0, t - hold), k = ease(t, tip + .1, tip + .7); stage(t, u ? 'sky' : 'teal', {floor: 1490}); if (!u) { path('M200 1480 L340 960 H900 L1040 1480Z', '#e0aa6a', C.ink, 15); for (let i = 1; i < 6; i++) line(`M${200 + 140 * i} 1480 L${340 + 93 * i} 960`, '#b97a3d', 7); path('M400 1420 L470 1040 H770 L840 1420Z', '#d8152f', C.ink, 14); path('M450 1380 L508 1080 H732 L790 1380Z', null, C.yellow, 12); line(`M320 920 H${mix(320, 920, k)}`, C.ink, 60); line(`M320 920 H${mix(320, 920, k)}`, C.yellow, 40); for (let i = 0; i < 12 * k; i++) line(`M${340 + i * 50} 902 v${i % 2 ? 16 : 26}`, C.ink, 6); if (k > .9) pill('300 cm', 620, 820, 74, {s: rise(t, tip + .65)}); hero({t, x: 150, y: 1200, s: .78, turn: .3, look: .7, tilt: .06 * sin(t * 8), feet: stand(), left: [-150, 90, -.2], right: [206, -250, .2]}); }
          else { for (let i = 0; i < 4; i++) sky(140 + 280 * i, ((i * 420 + u * 1900) % 1700) + 300, .9); layer(560, 1230 - 420 * u, () => { flyteppe(0, 0, .95, 0, t); hero({t, x: -120, y: 250, s: .92, bulge: 1, look: -.3, tilt: .1 * sin(t * 18), rot: .1 * sin(t * 11), feet: run(t, 20), left: [-150, -190, -.5], right: [150, -190, .5]}); }, -.32); } vignette(.35);
        }],
        [fin, () => {
          stage(t, 'sky', {floor: 0}); for (let i = 0; i < 5; i++) sky(((i * 330 - t * 800) % 1650 + 1650) % 1650 - 260, 700 + 190 * i, .8 + .3 * hash(i)); const lp = ease(t, land, land + .8), tl = .08 * sin(t * 13); rir(t, 500, 1170 + 30 * sin(t * 5), .98, .06 * sin(t * 4) - tau * lp, {bulge: t < bio ? 1 : 0, look: .4, tilt: tl, wink: pulse(t, bio + .3, .2), left: [-220, -130 + 24 * sin(t * 17), -.8], right: [226, -130 - 24 * sin(t * 17), .8]}); maake(910, 860 + 20 * sin(t * 4), .95, t); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Trendcarpet via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'TEPPET FLYR!', 540, 350, 142, {fill: C.yellow, rot: -.03}); slam(t, fly, 'Jeg kan ikke styre!', 540, 480, 84); }],
        [desc, () => { slam(t, desc, 'STO DET DER?', 540, 370, 128, {fill: C.yellow}); slam(t, ikke, 'Nei!', 540, 498, 110); }],
        [cash, () => { slam(t, cash, 'NYTT TEPPE?', 540, 370, 134, {fill: C.yellow}); slam(t, pct, '6,4 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '192 kr til deg', 540, 510, 90); note('Regneeksempel med 6,4 %'); }],
        [tip, () => { slam(t, t < hold ? tip : hold, t < hold ? 'MÅL FØRST' : 'HOLD DEG FAST!', 540, 370, t < hold ? 156 : 118, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'HVOR ER BREMSEN?', 'Noen? Hallo?', {size: 104, small: 88})],
      ]);
    },
  };
}});
