// 269 · The birds have demands. The rate is Sparebørsen's ordinary one (script.json).
// A great tit. y is the middle of the body. flaks: wings out and flapping.
const meis = (x, y, s, rot, t, {mad = 0, look = 0, shut = 0, flaks = 0, gap = 0, flip = 1, hatt} = {}) => layer(x, y, () => {
  path('M60 60 L190 130 L150 20Z', '#2f73ff', C.ink, 12); if (!flaks) for (const m of [-30, 26]) line(`M${m} 116 V168 M${m - 22} 170 H${m + 22}`, C.ink, 11);
  oval(0, 20, 122, 112, '#ffd83b', C.ink, 15); path('M-14 -60 Q-34 40 -8 130 H24 Q44 30 18 -60Z', '#10172e'); path('M-104 -34 C-110 -150 110 -150 104 -34 Q40 -14 0 -20 Q-50 -14 -104 -34Z', '#10172e', C.ink, 13); for (const m of [-1, 1]) oval(m * 60, -46, 34, 27, '#fff', C.ink, 5); eyes(0, -66, 40, 25, look, {mad, shut});
  path(gap ? `M-24 -40 L0 ${-54 - 10 * gap} L24 -40Z M-20 -24 L0 ${4 + 16 * gap} L20 -24Z` : 'M-22 -42 H22 L0 -8Z', C.orange, C.ink, 8); const w = flaks ? sin(t * 38) * .9 : .1; for (const m of [-1, 1]) if (flaks || m > 0) layer(m * 92, 0, () => path(`M0 -20 C${m * 80} -60 ${m * 150} 0 ${m * 130} 60 C${m * 80} 70 ${m * 20} 60 0 40Z`, '#2f73ff', C.ink, 12), m * w); hatt?.();
}, rot, s * flip, s);
const froe = (i = 0) => path('M0 -26 C20 -10 18 20 0 26 C-18 20 -20 -10 0 -26Z', i % 3 ? '#39435f' : '#eef2fb', C.ink, 6);
const vinter = (t, y = 1490) => { box(-200, -200, 1480, 2320, 0, down(0, 1400, '#4aa8e8', '#d6f1ff')); for (let i = 0; i < 5; i++) { const x = 60 + i * 250; path(`M${x} 700 L${x - 130} 1130 H${x + 130}Z`, '#1f7a5a', C.ink, 12); path(`M${x} 700 L${x - 44} 846 Q${x} 810 ${x + 44} 846Z`, '#fff'); } ground(y, '#fff', '#a9c9e6'); for (let i = 0; i < 26; i++) { const q = (t * .25 + hash(i)) % 1; oval(1080 * hash(i + 50) + 40 * sin(t * 2 + i), 1920 * q, 8 + 7 * hash(i + 9), 8 + 7 * hash(i + 9), '#ffffffe0'); } };
// The feeder: a roof on a pole.
const brett = (x, y, s, fyll, draw) => layer(x, y, () => { box(-22, 0, 44, 460, 8, '#7a3a14', C.ink, 13); draw?.(); path('M-250 -300 L0 -440 L250 -300 L226 -262 L0 -388 L-226 -262Z', C.red, C.ink, 15); for (const m of [-190, 190]) line(`M${m} -290 V-10`, '#7a3a14', 26); if (fyll > .02) path(`M-200 -20 Q0 ${-20 - 130 * fyll} 200 -20Z`, '#39435f', C.ink, 11); box(-250, -30, 500, 56, 14, '#c78a48', C.ink, 15); }, 0, s);
const pose = (x, y, s, rot) => layer(x, y, () => { path('M-170 -230 Q0 -270 170 -230 L190 230 Q0 262 -190 230Z', '#0fae6b', C.ink, 16); path('M-170 -230 L-140 -290 H140 L170 -230Z', '#0a7a48', C.ink, 13); oval(0, 20, 124, 124, '#fff6c8', C.ink, 12); for (let i = 0; i < 12; i++) layer(0, 20, () => path('M-16 -58 L0 -110 L16 -58Z', C.yellow, C.ink, 7), i * tau / 12); oval(0, 20, 54, 54, '#5b2a10', C.ink, 9); flat('FRØ', 0, -166, 74, '#fff'); }, rot, s);
turbo({score: 'turbo-2', build({at, duration}) {
  const mei = at('hook', 1), om = at('hook', 3), krav = at('krav'), sol = at('krav', 3), naa = at('krav', 4), tip = at('tip'), kom = at('tip', 6), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), fin = at('end'), nei = at('end', 4), des = at('end', 8), bio = at('end', 9);
  return {
    captionY: 1560, captionHide: [[0, krav], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: mei, power: 40}, {t: om, power: 60, flash: .3}, ...cuts(krav, tip, cash, sum), {t: sol, power: 40}, {t: naa, power: 64, flash: .4}, {t: kom, power: 34}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: nei, power: 44}, {t: des, power: 56, flash: .4}],
    sfx: [[0, 'horn', 1.1], [0, 'chirp', 1.3], [.4, 'chirp', 1.2], [mei, 'chirp', 1.2], [om, 'chirp', 1.3], [om, 'boom', .9], ...swings(krav, tip, cash, sum), [sol, 'pop', 1.1], [naa, 'press', 1.1], [naa, 'chirp', 1.2], [tip + .3, 'pop', .9], [kom, 'chirp', 1.2], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'chirp', 1], [nei, 'chirp', 1.2], [des, 'bell', 1.2], [bio, 'ding', .9]],
    camera: t => t < krav ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - om)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The house, with a face in the window and birds on every edge.
          vinter(t); box(240, 900, 600, 600, 10, '#e9213f', C.ink, 18); for (let i = 1; i < 7; i++) line(`M250 ${900 + i * 84} H830`, '#b3132c', 8); path('M170 920 L540 640 L910 920 L874 966 L540 716 L206 966Z', '#fff', C.ink, 16); const w = new Path2D(); w.roundRect(340, 990, 400, 350, 18); box(340, 990, 400, 350, 18, '#ffe59a'); ctx.save(); ctx.clip(w); hero({t, x: 540, y: 1260, s: .96, bulge: 1, look: .8 * sin(t * 5), tilt: .05 * sin(t * 16), left: [-150, -90, -.6], right: [150, -90, .6]}); ctx.restore(); box(340, 990, 400, 350, 18, null, '#fff', 34); box(322, 972, 436, 386, 22, null, C.ink, 11);
          for (const [i, [x, y, f]] of [[250, 850, 1], [830, 850, -1], [400, 740, 1], [690, 740, -1], [540, 640, 1], [130, 1430, 1], [960, 1430, -1], [300, 1500, 1], [780, 1500, -1], [90, 1130, 1], [990, 1130, -1]].entries()) { if (t < (i > 6 ? om - .1 : -.1)) continue; const fly = i > 8, k = i > 6 ? rise(t, om) : 1; meis(x, y + (fly ? 30 * sin(t * 9 + i) : 0), .8 * k, .08 * sin(t * 8 + i), t + i, {mad: 1, flaks: fly, look: f * .7, gap: sin(t * 13 + i) > .3 ? 1 : 0}); } vignette(.3);
        }],
        [krav, () => {
          const on = t > sol, n = t > naa; vinter(t); if (n) rays(t, '#c50f2f', '#e9213f', {speed: .7}); if (n) ground(1490, '#fff'); for (const m of [-1, 1]) meis(740 + m * 210, 1330, .82, .06 * sin(t * 14 + m), t, {mad: 1, look: -.7, gap: n && sin(t * 24 + m) > 0 ? 1 : 0}); meis(740, 1190, 1.7, .04 * sin(t * 16), t, {mad: 1, look: -.8, gap: sin(t * 20) > 0 ? 1 : 0});
          if (on) { line('M905 1250 V960', '#7a3a14', 24); card(830, 840, 400, 240, () => { flat(n ? 'NÅ!' : 'MER', 0, n ? 0 : -46, n ? 180 : 80, n ? C.red : C.ink); if (!n) flat('FRØ!', 0, 50, 110, C.red); }, {rot: .05 * sin(t * 12), s: rise(t, sol), r: 14}); }
          hero({t, x: 190, y: 1200, s: .84, bulge: 1, look: .9, tilt: -.1, feet: stand(), left: [-160, -120, -.7], right: [190, -120, .7]}); vignette(.35);
        }],
        [tip, () => {
          const on = t > kom, k = clamp((t - tip) / .8); vinter(t); brett(740, 1080, 1.06, k); for (let i = 0; i < 6; i++) { const q = (t * 1.6 + i / 6) % 1; if (!on) layer(480 + 260 * q, 1010 - 180 * sin(q * PI) + 20 * q, () => froe(i), t * 5 + i); } if (on) for (const [i, [x, y]] of [[600, 950], [740, 930], [880, 950], [980, 700]].entries()) meis(x, y - 200 * (1 - rise(t, kom + i * .08)), .62, .06 * sin(t * 12 + i), t + i, {shut: i === 3 ? 0 : 1, flaks: i === 3, gap: sin(t * 15 + i) > .2 ? .6 : 0, look: -.5}); buddy(t, kom, {wink: kom + .5, look: .8, right: on ? undefined : [220, -40 + 30 * sin(t * 15), .5], ...(on ? cheer(t, 200, 206) : {left: [-150, 70, -.2]})}); vignette(.3);
        }],
        [cash, () => rateShot(t, cash, pct, 'teal', '5,6 %', (inn, on) => { pose(on ? 640 : 700, (on ? 1370 : 1180) + inn, on ? .62 : 1.1, -.05); meis(on ? 880 : 940, (on ? 1390 : 1330) + inn, on ? .66 : .9, .06 * sin(t * 12), t, {look: -.8, shut: on ? 1 : 0}); }, {y: 830, r: 236})],
        [sum, () => sumShot(t, sum, got, 'violet', 'Fuglemat', '500 kr', '28 kr')],
        [fin, () => {
          const on = t > nei, d = t > des, inn = 500 * (1 - rise(t, fin)); vinter(t); box(560, 1180 + inn, 480, 320, 14, '#c78a48', C.ink, 16); box(530, 1150 + inn, 540, 56, 16, '#fff', C.ink, 14); for (const [i, x] of [640, 800, 960].entries()) { meis(x, 1050 + inn, .82, .05 * sin(t * 10 + i), t, {shut: on ? 0 : 1, mad: on ? 1 : 0, look: -.7, gap: on && sin(t * 20 + i) > 0 ? 1 : 0, hatt: () => path('M-74 96 L0 60 L74 96 L0 170Z', '#fff', C.ink, 9)}); }
          if (d) card(800, 800, 480, 180, () => flat('DESSERT!', 0, 4, 96, C.red, {width: 430}), {s: rise(t, des), rot: .04 * sin(t * 9), r: 16}); hero({t, x: 220, y: 1190 + inn, s: .94, bulge: on ? 1 : 0, look: .8, tilt: .06 * sin(t * 8), feet: stand(), left: [-150, 90, -.2], right: [206, -30, .4], front: () => layer(212, -60, () => { oval(0, 0, 130, 34, '#c9d2e6', C.ink, 12); path('M-104 -4 C-104 -130 104 -130 104 -4Z', '#eef2fb', C.ink, 13); oval(0, -108, 16, 16, C.yellow, C.ink, 7); }, .06 * sin(t * 9))}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Utefugl via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'OMRINGET!', 540, 350, 168, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Av sinte meiser', 540, 482, 92); }],
        [krav, () => { slam(t, krav, 'DE HAR KRAV', 540, 370, 136, {fill: C.yellow}); slam(t, sol, 'Solsikkefrø. Nå!', 540, 496, 94); }],
        [tip, () => { slam(t, tip, 'MAT HELE VINTEREN', 540, 370, 104, {fill: C.yellow}); slam(t, kom, 'så kommer de tilbake', 540, 488, 80); }],
        [cash, () => { slam(t, cash, 'HOS UTEFUGL', 540, 370, 138, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '28 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [fin, () => outro(t, fin, bio, t < nei ? 'ENDELIG METTE!' : 'NÅ VIL DE HA', t < nei ? 'Puh' : 'dessert', {size: 112, small: t < nei ? 90 : 110})],
      ]);
    },
  };
}});
