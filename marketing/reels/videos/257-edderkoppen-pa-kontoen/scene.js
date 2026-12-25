// 257 · A tenant in the savings account. What the extension does is quoted in script.json.
// Hangs from y = -200 when trad is set.
function kopp(x, y, s, t, {look = 0, glad = 0, trist = 0, trad = 1, hatt = 0, koffert = 0} = {}) {
  if (trad) { line(`M${x} -200 V${y - 60 * s}`, C.ink, 13); line(`M${x} -200 V${y - 60 * s}`, '#fff', 6); }
  layer(x, y, () => {
    for (const m of [-1, 1]) for (let i = 0; i < 4; i++) { const w = 12 * sin(t * 11 + i * 1.7 + m), d = `M${m * 90} ${-34 + i * 30} L${m * (210 - 14 * i)} ${-150 + i * 74 + w} L${m * (290 - 16 * i)} ${-20 + i * 70 + w}`; line(d, C.ink, 34); line(d, '#5a3a8a', 14); }
    oval(0, 0, 168, 158, '#5a3a8a', C.ink, 17); for (const [a, b] of [[-90, -100], [0, -126], [90, -100]]) line(`M${a} ${b} l${a * .16} -30`, C.ink, 11); eyes(0, -26, 66, 50, look); for (const m of [-1, 1]) oval(m * 128, -76, 17, 18, '#fff', C.ink, 8); path(trist ? 'M-46 86 Q0 46 46 86' : glad ? 'M-56 48 Q0 126 56 48Z' : 'M-46 62 Q0 94 46 62', glad && !trist ? C.wine : null, C.ink, 12); if (!trist) for (const m of [-20, 20]) path(`M${m - 12} ${glad ? 58 : 78} h24 l-12 26Z`, '#fff', C.ink, 6);
    if (trist) { const q = (t * .9) % 1; path(`M70 ${20 + 90 * q} q-18 28 0 42 q18 -14 0 -42Z`, '#bfe9ff', C.ink, 7); } if (hatt) { box(-150, -166, 300, 34, 14, '#6d3a1a', C.ink, 12); path('M-94 -164 Q-90 -270 0 -254 Q90 -270 94 -164Z', '#6d3a1a', C.ink, 13); box(-94, -190, 188, 28, 0, C.red, C.ink, 8); }
    if (koffert) layer(232, 176, () => { box(-86, -80, 172, 140, 18, '#a86b30', C.ink, 13); path('M-36 -80 V-116 H36 V-80', null, C.ink, 15); line('M-86 -20 H86', C.ink, 9); });
  }, .05 * sin(t * 4), s);
}
const nett = (x, y, s, rot = 0) => layer(x, y, () => { for (let i = 0; i < 6; i++) line(`M0 0 L${330 * cos(i * .314)} ${330 * sin(i * .314)}`, '#c3ccda', 6); for (const r of [80, 150, 220, 290]) { let d = `M${r} 0`; for (let i = 1; i < 6; i++) { const a = i * .314, b = a - .157; d += ` Q${r * .92 * cos(b)} ${r * .92 * sin(b)} ${r * cos(a)} ${r * sin(a)}`; } line(d, '#c3ccda', 6); } }, rot, s);
const konto = (t, tall = '0,00', col = C.red) => { box(-254, -406, 508, 170, 0, '#0a3a8a'); flat('Brukskonto', 0, -290, 62, '#fff'); nett(-254, -236, 1); nett(254, 422, .9, PI); flat(tall, 0, -120, 130, col); flat('kroner', 0, -22, 56, '#4b5670'); };
const kvitt = (x, y, s, rot, k) => layer(x, y, () => { let d = 'M-130 -230 H130 V210'; for (let i = 0; i < 8; i++) d += ` l-32.5 ${i % 2 ? 26 : -26}`; path(d + 'Z', '#fff', C.ink, 13); flat('Kvittering', 0, -176, 44, '#4b5670', {width: 220}); for (let i = 0; i < 4; i++) line(`M-92 ${-116 + i * 46} H${20 + 20 * (i % 2)} M60 ${-116 + i * 46} H92`, '#c3ccda', 11); layer(0, 112, () => { box(-110, -42, 220, 84, 12, '#fff1f1', C.red, 10); flat('FULL PRIS', 0, 3, 40, C.red, {width: 196}); }, -.08, k); }, rot, s);
turbo({score: 'turbo-1', build({at, duration}) {
  const ed = at('hook', 4), tom = at('tom'), helt = at('tom', 4), why = at('why'), full = at('why', 2), hver = at('why', 4), tool = at('tool'), sier = at('tool', 2), free = at('free'), pc = at('free', 5), mob = at('free', 7), fin = at('end'), flytt = at('end', 3), bio = at('end', 4);
  return {
    captionY: 1560, captionHide: [[0, tom], [fin, duration]],
    hits: [{t: .02, power: 56, flash: .8}, {t: ed, power: 64, flash: .4}, ...cuts(tom, why, tool, free), {t: helt, power: 46, flash: .3}, {t: full, power: 40}, {t: hver, power: 44}, {t: sier, power: 60, flash: .6}, {t: pc, power: 30}, {t: mob, power: 30}, {t: fin, power: 24, flash: .5}, {t: flytt, power: 40}],
    sfx: [[0, 'horn', 1], [0, 'punch', 1.1], [.4, 'scratch', .8], [ed, 'boing', 1.2], [ed, 'growl', .7], ...swings(tom, why, tool, free), [helt, 'boing', .9], [helt + .2, 'chirp', .6], [full, 'press', 1.1], [hver, 'press', 1.1], [hver + .18, 'press', 1], [sier, 'bell', 1.2], [sier, 'kaching', 1], [pc, 'pop', 1], [mob, 'pop', 1], [fin, 'boing', .9], [flytt, 'slide', 1], [bio, 'ding', .9]],
    camera: t => t < tom ? {zoom: 1.03 + .16 * exp(-6 * t) + .14 * exp(-6 * abs(t - ed)), rot: .012 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { stage(t, 'red', {floor: 1490}); phone(715, 1080, 1.02, .03 * sin(t * 6), () => { konto(t); kopp(0, 160 + 24 * sin(t * 5), .74, t, {look: -.7, glad: 1, trad: 1}); }); hero({t, x: 210, y: 1190, s: .96, bulge: 1, look: .8, tilt: -.1 + .06 * sin(t * 18), feet: stand(), left: [-190, -120 + 24 * sin(t * 16), -.7], right: [200, -100 - 24 * sin(t * 16), .7]}); vignette(.4); }],
        [tom, () => {
          // Plenty of floor space, no neighbours.
          const on = t > helt; box(-200, -200, 1480, 2320, 0, down(0, 1500, '#26305e', '#4b5a9a')); box(-200, 1490, 1480, 700, 0, '#1b2348', C.ink, 13); nett(0, 560, 1.4); nett(1080, 560, 1.4, PI / 2); box(330, 1230, 420, 40, 14, '#a86b30', C.ink, 13); for (const x of [370, 690]) box(x, 1266, 30, 230, 6, '#7a4a22', C.ink, 11); box(620, 1100, 90, 130, 14, C.yellow, C.ink, 11); line('M644 1100 V1070', C.ink, 10); kopp(520, 1050 + 14 * sin(t * 4), .9, t, {look: .5 * sin(t * 3), glad: 1}); if (on) for (const [i, w] of ['hallo', 'hallo', 'hallo'].entries()) { const q = clamp((t - helt) * 1.2 - i * .24); if (q > 0) flat(w + '…', 700 + 90 * i, 860 - 110 * i, 90 - 22 * i, '#ffffff'); } hero({t, x: 175, y: 1240, s: .74, mad: 0, blink: .3, look: .8, tilt: .05 * sin(t * 8), feet: stand(), left: [-150, 110, -.2], right: [150, 110, .2]}); vignette(.45);
        }],
        [why, () => { stage(t, 'orange', {floor: 1490}); for (const [i, a] of [full, hver, hver + .18].entries()) kvitt(545 + i * 178, 1130 + 40 * (i % 2) + 700 * (1 - rise(t, why + i * .08)), .84, -.12 + i * .12 + .02 * sin(t * 6 + i), t < a ? 0 : 1 + .6 * exp(-14 * (t - a))); buddy(t, 1e9, {blink: .4, bulge: t > hver ? 1 : 0, look: .8, left: [-190, -120, -.7], right: [206, -120, .7]}); vignette(.35); }],
        [tool, () => {
          const on = t > sier, k = rise(t, sier); stage(t, on ? 'green' : 'blue', {floor: 1490}); laptop(735, 1160 + 500 * (1 - rise(t, tool)), .98, 0, () => { box(-300, -190, 600, 70, 0, '#e3e8f3'); for (const [i, c] of [C.red, C.yellow, C.green].entries()) oval(-266 + i * 38, -155, 12, 12, c, C.ink, 5); flat('Nettbutikken', 40, -153, 38, '#4b5670'); box(-270, -90, 200, 200, 18, '#ffe59a', C.ink, 9); path('M-216 -30 l32 -24 h30 l32 24 -16 26 -14 -8 v66 h-34 v-66 l-14 8Z', C.blue, C.ink, 8); flat('500 kr', 20, -46, 74, C.ink, {align: 'left', width: 260}); box(20, 30, 240, 76, 18, C.green, C.ink, 8); flat('Betal', 140, 70, 48); }); if (on) card(800, 850, 480, 230, () => { flat('Vent litt!', 0, -52, 72, C.green); flat('Her finnes rabatt', 0, 38, 52, C.ink, {width: 430}); }, {s: k, rot: -.03 + .01 * sin(t * 6), fill: '#fff'}); buddy(t, sier, {wink: sier + .8}); vignette(.35);
        }],
        [free, () => { stage(t, 'violet', {floor: 1490}); const vis = s => () => { flat('0 kr', 0, 0, 150 * s, C.green); }; if (t > pc) laptop(640, 1290, .7 * rise(t, pc), 0, vis(1)); if (t > mob) phone(935, 1230, .52 * rise(t, mob), .06, () => { flat('0 kr', 0, 10, 180, C.green); }); if (t < pc) badge(735, 1100, 250 * rise(t, free), .05 * sin(t * 6), C.yellow, () => flat('GRATIS', 0, 4, 110)); else badge(735, 780, 190 * rise(t, pc), .05 * sin(t * 6), C.yellow, () => flat('GRATIS', 0, 4, 84)); buddy(t, mob, {}); vignette(.35); }],
        [fin, () => {
          const on = t > flytt, inn = 500 * (1 - rise(t, fin)), g = on ? min(1, (t - flytt) * .5) : 0; stage(t, 'teal', {floor: 1490}); kopp(690 + 40 * g, 1210 + inn - 18 * abs(sin(t * 7)), .92, t, {look: -.8, trist: 1, trad: 0, hatt: 1, koffert: 1}); hero({t, x: 230, y: 1180 + inn, s: .96, tilt: .06 * sin(t * 8), look: .8, wink: pulse(t, bio + .4, .2), feet: stand(), left: [-160, 80, -.2], right: [216, -110 + 26 * sin(t * 12), .5]}); vignette(.35);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'EDDERKOPP', 540, 340, 156, {fill: C.yellow, rot: -.03}); slam(t, .06, 'på kontoen min!', 540, 474, 96); }],
        [tom, () => { slam(t, tom, 'DER ER DET', 540, 370, 146, {fill: C.yellow}); slam(t, helt, 'helt tomt', 540, 502, 116); }],
        [why, () => { slam(t, why, 'FULL PRIS', 540, 370, 168, {fill: C.yellow}); slam(t, hver, 'Hver eneste gang', 540, 504, 90); }],
        [tool, () => { slam(t, tool, 'VI SIER FRA', 540, 370, 146, {fill: C.yellow}); slam(t, sier, 'før du betaler', 540, 500, 94); note('Eksempel på varsel'); }],
        [free, () => { slam(t, free, 'HELT GRATIS', 540, 370, 142, {fill: C.yellow}); slam(t, pc, 'PC og mobil', 540, 500, 96); note('Chrome, Firefox, Safari og Android'); }],
        [fin, () => outro(t, fin, bio, 'DU MÅ FLYTTE', 'Beklager, Bernt', {size: 116, small: 88})],
      ]);
    },
  };
}});
