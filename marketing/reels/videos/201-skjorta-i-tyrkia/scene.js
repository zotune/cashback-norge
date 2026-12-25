// 201 · The phone that took the shirt off his back. Rules and rate are in script.json.
const PELS = '#c67a35';
// The mascot without his hoodie, in a barrel.
function naken(p) {
  const {t, x, y, s = 1, rot = 0, left = [-150, 120, -.2], right = [150, 120, .2], tonne = 1} = p;
  layer(x, y, () => {
    for (const [i, side] of [[1, 1], [0, -1]]) foot(side, ...(p.feet ?? stand())[i]);
    const arm = (m, h) => { const d = `M${m * 96} 60 Q${(m * 96 + h[0]) / 2 + m * 26} ${(60 + h[1]) / 2 + 30} ${h[0]} ${h[1]}`; line(d, '#6d3a1a', 92); line(d, PELS, 82); };
    path('M-118 20 Q-150 226 0 236 Q150 226 118 20 Q0 -40 -118 20Z', PELS, '#6d3a1a', 6); oval(0, 126, 82, 96, '#f3d2a0');
    if (tonne) { path('M-150 70 Q-172 170 -140 262 H140 Q172 170 150 70Z', '#a86b30', C.ink, 13); for (const m of [-84, -28, 28, 84]) line(`M${m} 76 Q${m * 1.1} 170 ${m * .94} 256`, '#6d3a1a', 7); for (const q of [106, 216]) path(`M-158 ${q} Q0 ${q + 24} 158 ${q} V${q + 26} Q0 ${q + 50} -158 ${q + 26}Z`, '#8c9bbd', C.ink, 9); for (const m of [-1, 1]) line(`M${m * 100} 84 L${m * 70} -10`, C.ink, 26); for (const m of [-1, 1]) line(`M${m * 100} 84 L${m * 70} -10`, '#6d3a1a', 13); }
    heroHead(p); arm(-1, left); arm(1, right); p.front?.(); paw(...left); paw(...right);
  }, rot, s);
}
// Only the hoodie, arms hanging.
const genseren = (x, y, s, rot, t, sw = 0) => layer(x, y, () => { sleeve(1, 190 + sw, 150); hoodie(t, 0, 0); sleeve(-1, -190 + sw, 150); oval(-8, 2, 84, 22, '#6d0a22', C.ink, 7); }, rot, s);
function tyven(x, y, s, rot, t, {run: r = 0, mood = 1, mad = 1, screen = '#8fdcff'} = {}) {
  layer(x, y, () => { for (const m of [-1, 1]) { const a = r ? sin(t * 18 + (m > 0 ? PI : 0)) : 0; line(`M${m * 60} 220 L${m * 60 + 60 * a} ${330 - 30 * abs(a)} h34`, C.ink, 26); } box(-150, -250, 300, 490, 46, '#10172e', C.ink, 14); box(-128, -226, 256, 442, 28, screen); box(-34, -214, 68, 20, 10, '#10172e'); eyes(0, -60, 58, 42, .4 * sin(t * 5), {mad}); path(mood > 0 ? 'M-56 36 Q0 112 56 36Z' : 'M-44 72 Q0 34 44 72', mood > 0 ? C.wine : null, C.ink, 11); }, rot, s);
}
const palme = (x, y, s, t) => layer(x, y, () => { path('M-20 0 Q30 -200 0 -400 L40 -400 Q80 -200 40 0Z', '#a86b30', C.ink, 12); for (let i = 0; i < 6; i++) layer(20, -400, () => path('M0 0 Q110 -90 230 10 Q120 -20 0 24Z', '#14bd77', C.ink, 10), -2.9 + i * .52 + .05 * sin(t * 3 + i)); }, 0, s);
const strand = t => { oval(860, 700, 110, 110, '#ffe27a', '#ffb000', 12); box(-200, 1180, 1480, 200, 0, '#1c7fd6'); line(`M-200 1180 H1280`, C.ink, 12); for (let i = 0; i < 5; i++) line(`M${60 + i * 220 + 20 * sin(t * 3 + i)} ${1240 + 40 * (i % 2)} q40 -20 80 0`, '#8fdcff', 12); path('M-200 1360 Q300 1310 700 1370 T1280 1350 V2100 H-200Z', '#ffd58a', C.ink, 13); };
turbo({score: 'turbo-0', build({at, duration}) {
  const bilde = at('hook', 3), tyr = at('hook', 5), bort = at('hook', 9), eu = at('eu'), same = at('eu', 5), not = at('not'), ikke = at('not', 3), tip = at('tip'), av = at('tip', 2), esim = at('esim'), sim = at('esim', 5), cash = at('cash'), pct = at('cash', 5), fin = at('end'), got = at('end', 2), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, eu], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: bilde, power: 24, flash: .8}, {t: tyr + .3, power: 44, flash: .3}, {t: bort, power: 60, flash: .4}, ...cuts(eu, tip, esim, cash), {t: same, power: 44, flash: .4}, {t: not, power: 24, flash: .4}, {t: ikke, power: 74, flash: .6}, {t: av, power: 50, flash: .4}, {t: sim, power: 50, flash: .4}, {t: pct, power: 60, flash: .6}, {t: fin, power: 24, flash: .5}, {t: got, power: 60, flash: .5}],
    sfx: [[0, 'whoosh', 1], [.1, 'scratch', 1], [bilde, 'click', 1.8], [tyr + .3, 'scratch', 1.2], [tyr + .3, 'pop', 1.1], [bort, 'horn', 1], [bort + .1, 'whoosh', 1], ...swings(eu, not, tip, esim, cash), [same, 'ding', 1.2], [same, 'punch', .7], [ikke, 'buzz', .8], [ikke, 'punch', 1.2], [av, 'click', 1.8], [av + .03, 'ding', .9], [sim - .1, 'whoosh', .9], [sim, 'bell', 1.1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [fin, 'boing', .9], [got, 'pop', 1.4], [got, 'bell', 1], [bio, 'ding', .9]],
    camera: t => t < eu ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - bort)), rot: .008 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The phone runs, the hoodie follows.
          const u = t - (tyr + .3), gone = u > 0, k = gone ? clamp(u * .5) : 0; rays(t, '#0f8be0', '#2ba4f5', {y: 900}); strand(t); palme(1010, 1420, 1, t);
          naken({t, x: 330, y: 1150, s: 1.04, bulge: 1, look: .8, tilt: .06 * sin(t * 24), left: gone ? [-190, -120, -.6] : [-110, 130, .3], right: gone ? [236, -70, .4] : [110, 130, -.3]}); const px = gone ? 760 + 170 * k + 14 * sin(t * 18) : 780, py = 1130 - (gone ? 26 * abs(sin(t * 18)) : 6 * abs(sin(t * 10))); genseren(px + 24, py - 300 + (gone ? 20 * sin(t * 18) : 0), .72, .14 * sin(t * 11), t, 30 * sin(t * 14)); tyven(px, py + 40, .92, .1 + .06 * sin(t * 18), t, {run: 1}); for (const m of [-1, 1]) { line(`M${px + m * 130} ${py} Q${px + m * 210} ${py - 90} ${px + 24 + m * 104} ${py - 224}`, C.ink, 27); oval(px + 24 + m * 104, py - 230, 27, 27, '#fff', C.ink, 9); } if (gone) for (let i = 0; i < 4; i++) { const v = (t * 2 + i / 4) % 1; oval(px - 150 - 130 * v, 1470 - 50 * v, 40 * (1 - v) + 10, 32 * (1 - v) + 8, '#ffe9bf', C.ink, 7 * (1 - v)); } if (t > bilde && t < bilde + .14) box(-100, -100, 1300, 2200, 0, 'rgba(255,255,255,.5)'); vignette(.25);
        }],
        [eu, () => {
          const won = t > same; stage(t, 'blue', {floor: 1490}); layer(735, 1000, () => { for (let i = 0; i < 12; i++) { const a = i * tau / 12 + t * .3; layer(330 * cos(a), 330 * sin(a), () => { let d = ''; for (let k = 0; k < 10; k++) { const q = k % 2 ? 20 : 46, b = -PI / 2 + k * PI / 5; d += (k ? 'L' : 'M') + q * cos(b) + ' ' + q * sin(b); } path(d + 'Z', C.yellow, C.ink, 8); }, 0, rise(t, eu + i * .03)); } }); tyven(735, 1000, .84, .03 * sin(t * 5), t, {mad: 0}); if (won) stamp(t, same, 'SOM HJEMME', 735, 1200, 84, {col: C.green, bg: '#eafff4', rot: -.06, width: 480}); naken({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, same + .5, .18), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]})}); vignette(.35);
        }],
        [not, () => {
          const no = t > ikke; stage(t, no ? 'red' : 'violet', {floor: 1490}); palme(990, 1490, .92, t); layer(690, 1490, () => { box(-16, -380, 32, 380, 6, '#a86b30', C.ink, 12); path('M-250 -640 H190 L270 -520 L190 -400 H-250Z', C.yellow, C.ink, 15); flat('TYRKIA', -20, -516, 116, C.ink, {width: 400}); }, .02 * sin(t * 6) + wobble(t, ikke, .05), rise(t, not)); if (no) stamp(t, ikke, 'IKKE MED!', 690, 1140, 112, {rot: -.1, width: 540}); naken({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, bulge: no ? 1 : 0, tilt: .06 * sin(t * 18), left: no ? [-60, -140, .6] : [-160, 70, -.3], right: no ? [120, -150, -.6] : [206, 0, .4]}); vignette(.4);
        }],
        [tip, () => {
          const off = t > av, k = ease(t, av - .04, av + .12); stage(t, off ? 'green' : 'orange', {floor: 1490}); const inn = 700 * (1 - rise(t, tip, 13, 8)); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4) + wobble(t, av, .04), () => { flat('Innstillinger', 0, -296, 54, C.ink); for (const [i, n] of ['Mobildata', 'Dataroaming'].entries()) { const y = -150 + i * 230, on = i ? 1 - k : 1; box(-226, y - 86, 452, 172, 28, i ? '#ffe98a' : '#fff', C.ink, i ? 12 : 8); flat(n, -200, y - 34, 46, C.ink, {align: 'left', width: 400}); box(-200, y + 6, 150, 66, 33, on > .5 ? '#14bd77' : '#8c9bbd', C.ink, 9); oval(-200 + 33 + 84 * on, y + 39, 28, 28, '#fff', C.ink, 8); flat(on > .5 ? 'PÅ' : 'AV', 60, y + 42, 52, on > .5 ? C.green : C.red); } }); if (off) { bang(t - av, 640, 1190, 160, C.yellow, .22); } naken({t, x: 185, y: 1190 + inn * .6, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, av + .4, .18), ...(off ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [226, -10, .4]})}); vignette(.35);
        }],
        [esim, () => {
          const on = t > sim; stage(t, on ? 'teal' : 'violet', {floor: 1490}); layer(735, 1490, () => { box(-250, -420, 500, 400, 44, C.blue, C.ink, 17); path('M-90 -420 V-490 Q-90 -520 -60 -520 H60 Q90 -520 90 -490 V-420', null, C.ink, 40); path('M-90 -420 V-490 Q-90 -520 -60 -520 H60 Q90 -520 90 -490 V-420', null, '#c9d2e6', 16); for (const m of [-150, 150]) { box(m - 28, -420, 56, 400, 0, '#1a4fd0', C.ink, 9); oval(m, -8, 24, 24, C.ink); } }, .02 * sin(t * 5), rise(t, esim)); if (on) { layer(735, 1030 - 24 * abs(sin(t * 5)), () => { path('M-170 -190 H90 L170 -110 V190 H-170Z', C.mint, C.ink, 16); box(-116, -130, 150, 116, 18, C.yellow, C.ink, 11); line('M-41 -130 V-14 M-116 -72 H34', C.ink, 9); eyes(-4, 50, 50, 32, .4 * sin(t * 4)); path('M-40 104 Q-4 146 32 104Z', C.wine, C.ink, 9); }, .06 * sin(t * 6), rise(t, sim)); pill('eSIM', 860, 770, 66, {bg: C.yellow, s: rise(t, sim), rot: .08}); } naken({t, x: 185, y: 1190, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: on && t < sim + .4 ? 1 : 0, ...(on ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]})}); vignette(.35);
        }],
        [cash, () => { const won = t > pct, inn = 500 * (1 - rise(t, cash)); stage(t, won ? 'green' : 'blue', {floor: 1490}); tyven(800, 1210 + inn, .82, .04 * sin(t * 6), t, {mad: won ? 0 : 1, mood: won ? -1 : 1}); if (won) { badge(700, 860, 256 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('14 %', 0, -30, 170, C.ink, {width: 420}); flat('tilbake', 0, 90, 72, C.ink); }); coins(t - pct, 700, 1250, 40, {up: 1300}); } naken({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .08 * sin(t * 8), bulge: won && t < pct + .4 ? 1 : 0, ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [210, 10, .4]})}); vignette(.35); }],
        [fin, () => {
          // Dressed again.
          const on = t > got, k = ease(t, got - .28, got), inn = 500 * (1 - rise(t, fin)); rays(t, '#ff8a00', '#ffa21f', {y: 900}); strand(t); palme(1010, 1420, 1, t); tyven(810, 1270 + inn, .7, .05 * sin(t * 5), t, {mad: 0, mood: -1}); if (!on) { naken({t, x: 360, y: 1165 + inn, s: 1.04, look: .4, tilt: .06 * sin(t * 6), tonne: 1, left: [-150, -230, -.3], right: [150, -230, .3]}); genseren(360, mix(500, 1165, k * k), 1.04, .3 * (1 - k), t); } else hero({t, x: 360, y: 1165, s: 1.04 * (1 + wobble(t, got, .06)), tilt: .08 * sin(t * 6), wink: pulse(t, bio, .2), bulge: t < got + .4 ? 1 : 0, feet: stand(), ...cheer(t, 190, 212)}); party(t - got, 400, 1050); vignette(.25);
        }],
      ]);
    },
    overlay(t) {
      ad('Amigo eSIM');
      cut(t, [
        [-1, () => { slam(t, -.4, 'SKJORTA ER BORTE!', 540, 350, 112, {fill: C.yellow, rot: -.02}); slam(t, bilde, 'Ett bilde fra Tyrkia', 540, 474, 88); }],
        [eu, () => { slam(t, eu, 'I EU ELLER EØS', 540, 370, 126, {fill: C.yellow}); slam(t, same, 'samme pris som hjemme', 540, 494, 74); note('Kilde: regjeringen.no'); }],
        [not, () => { slam(t, not, 'MEN TYRKIA …', 540, 370, 136, {fill: C.yellow}); slam(t, ikke, 'er ikke med', 540, 500, 96); }],
        [tip, () => { slam(t, tip, 'SLÅ AV DENNE', 540, 370, 132, {fill: C.yellow}); slam(t, av, 'før du lander', 540, 498, 92); }],
        [esim, () => { slam(t, esim, 'KJØP DATA FØRST', 540, 370, 118, {fill: C.yellow}); slam(t, sim, 'på et eSIM', 540, 494, 96); note('Mobilen må støtte eSIM'); }],
        [cash, () => { slam(t, cash, 'AMIGO ESIM', 540, 370, 144, {fill: C.yellow}); slam(t, pct, '14 % tilbake', 540, 500, 96); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [fin, () => outro(t, fin, bio, 'JEG FIKK DEN', 'igjen!', {size: 126, small: 100})],
      ]);
    },
  };
}});
