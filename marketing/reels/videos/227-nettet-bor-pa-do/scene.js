// 227 · The whole family has moved to where the signal is. The advice is from Tek.no (script.json).
const doen = (x, y, s) => layer(x, y, () => { box(-150, -520, 300, 230, 26, '#fff', C.ink, 16); box(-168, -548, 336, 50, 18, '#e3ecf8', C.ink, 13); box(70, -480, 56, 26, 12, '#c9d2e6', C.ink, 8); path('M-110 -130 L-80 0 H80 L110 -130Z', '#e3ecf8', C.ink, 15); path('M-190 -270 H190 C190 -150 120 -110 0 -110 C-120 -110 -190 -150 -190 -270Z', '#fff', C.ink, 16); box(-212, -302, 424, 48, 24, '#8fdcff', C.ink, 14); }, 0, s);
const stolpe = (x, y, s, k, col = C.green) => layer(x, y, () => { for (let i = 0; i < 4; i++) box(-96 + i * 52, -40 - i * 34, 40, 40 + i * 34, 8, k * 4 > i ? col : '#ffffff40', C.ink, 9); }, 0, s);
const bolger = (x, y, r, t, col = '#2ef29b', n = 3) => { for (let i = 0; i < n; i++) { const q = (t * 1.1 + i / n) % 1; ctx.save(); ctx.globalAlpha *= 1 - q; oval(x, y, r * q, r * q, null, col, 18); ctx.restore(); } };
function ruter(x, y, s, rot, t, {trist = 0, glad = 0, mad = 0, look = 0} = {}) { layer(x, y, () => { for (const m of [-1, 1]) layer(m * 120, -90, () => { box(-13, -190, 26, 200, 13, '#39435f', C.ink, 11); oval(0, -190, 22, 22, glad ? C.green : C.red, C.ink, 9); }, m * (trist ? .9 : .18 + .08 * sin(t * 9))); box(-200, -110, 400, 190, 46, '#fff', C.ink, 16); box(-200, 26, 400, 54, [0, 0, 46, 46], '#c9d2e6', C.ink, 12); for (let i = 0; i < 4; i++) oval(-90 + i * 60, 54, 12, 12, sin(t * 14 + i * 2) > 0 ? (trist ? C.red : C.green) : '#39435f'); eyes(0, -44, 66, 36, look, {shut: glad ? 1 : 0, mad}); path(trist ? 'M-26 14 Q0 -10 26 14' : 'M-26 0 Q0 22 26 0', null, C.ink, 9); if (trist) path(`M-70 -4 Q-84 ${30} -70 40 Q-56 30 -70 -4Z`, '#43b0ff', C.ink, 6); }, rot, s); }
const bad = (t, tone = 'teal') => { stage(t, tone, {floor: 1430}); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) box(6 + i * 180, 560 + j * 146, 166, 132, 10, '#ffffff22'); };
const rull = (x, y, s, tom, t) => layer(x, y, () => { if (!tom) { oval(0, 0, 90, 90, '#fff', C.ink, 13); path(`M88 0 V${150 + 10 * sin(t * 6)} H30 V60`, '#fff', C.ink, 11); } oval(0, 0, 34, 34, '#c08a4c', C.ink, 10); box(-60, -10, 120, 20, 10, '#8c9bbd', C.ink, 8); }, 0, s);
const bestemorpc = (x, y, s, t) => laptop(x, y, s, .03 * sin(t * 5), () => { box(-300, -190, 600, 380, 0, '#ff4a98'); heart(0, 10, .8 + .1 * sin(t * 9), 0, '#fff'); });
turbo({score: 'turbo-2', build({at, duration}) {
  const bare = at('hook', 3), doo = at('hook', 5), fam = at('fam'), hele = at('fam', 2), why = at('why'), vegg = at('why', 2), skap = at('why', 3), tv = at('why', 5), fix = at('fix'), midt = at('fix', 5), wait = at('wait'), dyr = at('wait', 5), fin = at('end'), papir = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, fam], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: bare, power: 30}, {t: doo, power: 60, flash: .5}, ...cuts(fam, why, fix, wait), {t: hele, power: 60, flash: .5}, {t: vegg, power: 44}, {t: skap, power: 44}, {t: tv, power: 54, flash: .3}, {t: midt, power: 60, flash: .6}, {t: dyr, power: 56, flash: .4}, {t: fin, power: 24, flash: .5}, {t: papir, power: 40}],
    sfx: [[0, 'horn', .9], [0, 'splash', 1], [.35, 'bubbles', .8], [doo, 'ding', 1.1], [doo, 'splash', 1], ...swings(fam, why, fix, wait), [fam + .15, 'boing', .9], [hele, 'boing', 1.1], [hele + .15, 'pop', 1], [hele + .3, 'pop', 1], [vegg, 'punch', 1.1], [skap, 'press', 1.1], [tv, 'boom', 1], [fix + .2, 'slide', .9], [midt, 'ufo', .8], [midt, 'ding', 1.2], [midt + .15, 'pop', 1], [midt + .3, 'pop', 1], [dyr, 'press', 1.2], [dyr, 'buzz', .8], [fin, 'whoosh', .8], [papir, 'boing', 1.1], [papir + .15, 'chirp', .8]],
    camera: t => t < fam ? {zoom: 1.03 + .16 * exp(-6 * t) + .16 * exp(-6 * abs(t - doo)), rot: .012 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Full signal, terrible chair.
          bad(t); bolger(540, 900, 640, t); doen(540, 1430, 1.06); rull(935, 1010, .9, 0, t); stolpe(150, 1000, 1.1, t > doo ? 1 : .8 + .2 * sin(t * 20)); const tl = .07 * sin(t * 9); hero({t, x: 540, y: 1010, s: 1.1, bulge: t < .5 || t > doo ? 1 : 0, look: .5 * sin(t * 5), tilt: tl, feet: [[-96, 330, 0], [96, 330, 0]], left: [-190, -130 + 24 * sin(t * 15), -.8], right: [120, 120, .2], front: () => laptop(14, 190, .46, .02 * sin(t * 12), () => { box(-300, -190, 600, 380, 0, '#2f73ff'); flat('PÅ NETT!', 0, 6, 120, '#fff', {width: 520}); })}); vignette(.35);
        }],
        [fam, () => {
          const k = rise(t, hele), k2 = rise(t, hele + .15), k3 = rise(t, hele + .3), tl = .07 * sin(t * 9); bad(t, 'pink'); bolger(540, 940, 700, t); line('M790 -100 V600', C.ink, 18); layer(790, 560 - 700 * (1 - k3), () => { oval(0, 60, 130, 60, C.yellow, C.ink, 14); hero({t, x: 10, y: 226, s: .5, rot: .12 * sin(t * 5), bulge: 1, look: -.4, tilt: -tl, left: [-60, -230, -.2], right: [170, 40, .3], feet: [[-60, 300, .3], [60, 300, -.3]], front: () => box(110, -20, 90, 150, 16, '#10172e', C.ink, 10)}); }, .06 * sin(t * 4));
          doen(400, 1440, .84); hero({t, x: 400, y: 1110, s: .84, tilt: tl, look: .8, bulge: t > hele && t < hele + .7 ? 1 : 0, feet: [[-96, 330, 0], [96, 330, 0]], left: [-180, 40, -.3], right: [150, 110, .2], front: () => laptop(14, 190, .42, 0, () => box(-300, -190, 600, 380, 0, '#2f73ff'))});
          layer(0, 700 * (1 - k), () => { hero({t, x: 830, y: 1210, s: .78, tilt: -tl, look: -.4, left: [-160, 60, -.3], right: [150, 60, .3], front: () => granny(-tl)}); box(560, 1330, 560, 250, 80, '#fff', C.ink, 17); for (let i = 0; i < 9; i++) bubble(600 + i * 60, 1326 - 20 * abs(sin(t * 3 + i)), 34); bestemorpc(840, 1380, .5, t); }); layer(0, 700 * (1 - k2), () => { hero({t, x: 130, y: 1400, s: .56, tilt: tl, look: .7, feet: stand(), left: [-150, -60 + 20 * sin(t * 16), -.6], right: [150, 60, .3], front: () => { kidCap(t, tl); box(110, -30, 90, 150, 16, '#10172e', C.ink, 10); }}); }); vignette(.35);
        }],
        [why, () => {
          stage(t, 'red', {floor: 1490}); bolger(735, 1130, 380, t, '#ff9aa8'); const a = rise(t, vegg), b = rise(t, skap), c = rise(t, tv), kl = (t > vegg) + (t > skap) + (t > tv); if (t > vegg) for (let j = 0; j < 6; j++) for (let i = 0; i < 2; i++) box(460 - 300 * (1 - a) + (j % 2 ? 40 : 0) - i * 90, 820 + j * 110, 100, 100, 8, '#c9674a', C.ink, 10); ruter(745, 1200, 1 - .1 * kl, .03 * sin(t * 26), t, {trist: 1, look: sin(t * 7)}); if (t > skap) layer(745, 1490, () => { box(-230, -520, 460, 520, 18, null, C.ink, 40); box(-230, -520, 460, 520, 18, null, '#a86b30', 22); for (const m of [-1, 1]) layer(m * 230, 0, () => path(`M0 -510 L${m * 100} -470 V-20 L0 -4Z`, '#c98a4c', C.ink, 13)); }, 0, b); if (t > tv) layer(760, 700 + 30 * (1 - c), () => { box(-290, -130, 580, 330, 24, '#0b0f20', C.ink, 16); box(-264, -106, 528, 276, 12, '#2f73ff'); eyes(0, 0, 80, 40, sin(t * 5), {mad: 1}); path('M-50 90 Q0 64 50 90', null, '#fff', 13); }, .03 * sin(t * 10), c); buddy(t, 1e9, {mad: 1, left: [-190, -120 + 20 * sin(t * 13), -.7], right: [206, -40, .3]}); vignette(.4);
        }],
        [fix, () => {
          const on = t > midt, k = ease(t, fix + .1, midt); stage(t, on ? 'green' : 'blue', {floor: 1490}); path('M130 850 L540 610 L950 850Z', C.red, C.ink, 18); box(170, 840, 740, 650, 0, '#fff8e8', C.ink, 17); for (const [i, [x, y]] of [[183, 854], [547, 854], [183, 1174], [547, 1174]].entries()) { box(x, y, 350, 305, 6, on ? ['#c9f7dc', '#ffe9a8', '#cfe4ff', '#ffd3e6'][i] : '#aeb8cc'); } line('M540 850 V1480 M176 1166 H904', C.ink, 16); const rx = mix(250, 540, k), ry = mix(1430, 1066, k) - 160 * sin(PI * k); if (on) bolger(540, 1100, 620, t, '#2ef29b', 4); ruter(rx, ry, .56, on ? 0 : .3 * sin(t * 12) * (1 - k), t, {glad: on ? 1 : 0, trist: k < .3 ? 1 : 0}); if (on) { box(460, 1112, 160, 22, 6, '#a86b30', C.ink, 9); for (const [i, [x, y]] of [[270, 1010], [810, 1010], [270, 1330], [810, 1330]].entries()) { const q = rise(t, midt + .1 + i * .07); stolpe(x, y + 60, .8 * q, 1); } } hero({t, x: on ? 540 : 700, y: 1350, s: .52, tilt: .08 * sin(t * 9), bulge: on && t < midt + .4 ? 1 : 0, look: on ? 0 : -.8, feet: stand(), ...(on ? cheer(t, 210, 200) : {left: [-190, -80, -.6], right: [160, 100, .2]})}); vignette(.35);
        }],
        [wait, () => {
          const on = t > dyr; stage(t, on ? 'orange' : 'violet', {floor: 1490}); card(735, 900 + 500 * (1 - rise(t, wait)), 540, 420, () => { flat('DYRERE', 0, -100, 104, C.ink, {width: 480}); flat('NETT', 0, 10, 130, C.red); box(-170, 90, 340, 86, 43, C.green, C.ink, 10); flat('Kjøp nå!', 0, 135, 54); }, {rot: .03 * sin(t * 4)}); stamp(t, dyr, 'VENT!', 720, 900, 160, {width: 460}); ruter(745, 1370, .84, .05 * sin(t * 8), t, {look: -.6, glad: on ? 1 : 0}); buddy(t, dyr, {bulge: 0, wink: dyr + .5}); vignette(.35);
        }],
        [fin, () => {
          // The router moved out. So did everybody else.
          bad(t, 'blue'); const on = t > papir, tl = .05 * sin(t * 4); doen(540, 1440, 1.02); box(850, 900, 190, 50, 14, '#8c9bbd', C.ink, 11); rull(935, 1010 + 20 * abs(sin(t * 5)), 1.1, 1, t); hero({t, x: 540, y: 1030, s: 1.06, bulge: on && t < papir + .8 ? 1 : 0, look: on ? .7 : .9, tilt: tl + (on ? .05 * sin(t * 26) : 0), blink: pulse(t, fin + .7, .15), feet: [[-96, 330, 0], [96, 330, 0]], left: [-150, 130, -.2], right: [on ? 260 : 230, -10 + 14 * sin(t * 14), .3]}); for (let i = 0; i < 3; i++) shout('?', 190 + 60 * i, 1000 - 80 * i - 20 * abs(sin(t * 4 + i)), 120, {fill: C.yellow, rot: .2 * sin(t * 3 + i)}); vignette(.4);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'NETT PÅ DO!', 540, 350, 156, {fill: C.yellow, rot: -.02}); slam(t, .06, 'og ingen andre steder', 540, 482, 78); }],
        [fam, () => { slam(t, fam, 'NÅ BOR ALLE HER', 540, 370, 108, {fill: C.yellow}); }],
        [why, () => { slam(t, why, 'RUTEREN HATER', 540, 370, 122, {fill: C.yellow}); slam(t, vegg, 'vegger, skap og tv', 540, 490, 84); }],
        [fix, () => { slam(t, fix, 'HØYT OG FRITT', 540, 360, 130, {fill: C.yellow}); slam(t, midt, 'midt i huset', 540, 484, 90); note('Kilde: Tek.no'); }],
        [wait, () => { slam(t, wait, 'FLYTT DEN FØRST', 540, 370, 114, {fill: C.yellow}); slam(t, dyr, 'Det er helt gratis!', 540, 490, 84); }],
        [fin, () => outro(t, fin, 1e9, 'MER DOPAPIR?', 'Send til en med dårlig nett', {size: 132, small: 66})],
      ]);
    },
  };
}});
