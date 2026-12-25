// 249 · Dad knows the way. The rate is Sparebørsen's ordinary one, the student rebate is a choice instead (script.json).
const tre = (x, y, s, col = '#1f7a3f') => layer(x, y, () => { box(-26, -90, 52, 100, 8, '#7a4a22', C.ink, 12); for (const [a, w] of [[-80, 190], [-220, 150], [-350, 108]]) path(`M${-w} ${a} L0 ${a - 230} L${w} ${a}Z`, col, C.ink, 14); }, 0, s);
const skog = (t, kveld = 0) => { box(-200, -200, 1480, 2320, 0, kveld ? down(0, 1400, '#0c1440', '#3a2f7a') : down(0, 1400, '#2ba4f5', '#ffe2ae')); for (let i = 0; i < 9; i++) tre(-60 + i * 150, 1300 + 24 * (i % 3), .92 + .22 * hash(i), kveld ? '#12314a' : i % 2 ? '#1f7a3f' : '#2ea84f'); path('M-200 1330 Q300 1260 700 1320 T1280 1300 V2200 H-200Z', kveld ? '#15324a' : '#5fae4a', C.ink, 13); path('M120 2200 C260 1700 900 1640 640 1330 H760 C1080 1640 640 1800 760 2200Z', kveld ? '#3a4a6a' : '#d9b27a', C.ink, 12); };
// Dad: moustache, bobble hat and total confidence.
const pappa = tilt => onHead(() => { path('M16 84 C-20 52 -90 60 -118 110 C-72 126 -20 120 16 98 C52 120 106 126 150 106 C124 58 52 50 16 84Z', '#6d3a1a', C.ink, 11); path('M-150 -92 C-160 -262 210 -270 196 -96Z', C.blue, C.ink, 14); path('M-168 -116 Q20 -172 212 -118 V-66 Q20 -122 -168 -62Z', '#fff', C.ink, 13); oval(26, -256, 42, 42, C.red, C.ink, 12); }, tilt);
const kart = (x, y, s, rot, t, opp = 0) => layer(x, y, () => { for (let i = 0; i < 4; i++) path(`M${-220 + i * 110} ${i % 2 ? -124 : -150} L${-110 + i * 110} ${i % 2 ? -150 : -124} V${i % 2 ? 124 : 150} L${-220 + i * 110} ${i % 2 ? 150 : 124}Z`, i % 2 ? '#d8f5c8' : '#eefbdf', C.ink, 11); path('M-190 60 Q-90 -60 0 20 T180 -70', null, C.red, 12); path('M-200 -70 Q-100 -20 -30 -90 T190 20', null, '#43b0ff', 14); layer(150, -64, () => { line('M-22 -22 L22 22 M22 -22 L-22 22', C.red, 14); }); flat('KART', -120, 104, 46, C.ink); }, rot, s, opp ? -s : s);
const sekk = (x, y, s, t) => layer(x, y, () => { path('M-150 0 Q-190 -330 -90 -400 H90 Q190 -330 150 0Z', C.orange, C.ink, 16); path('M-60 -400 Q0 -480 60 -400', null, C.ink, 18); path('M-120 -250 Q0 -190 120 -250 V-370 Q0 -430 -120 -370Z', '#ffc27a', C.ink, 12); box(-96, -170, 192, 120, 24, '#ffc27a', C.ink, 12); line('M-60 -120 H60', C.ink, 10); eyes(0, -300, 48, 27, .5 * sin(t * 5)); }, 0, s);
const jakke = (x, y, s, rot, col) => layer(x, y, () => { for (const m of [-1, 1]) path(`M${m * 110} -430 L${m * 246} -120 L${m * 160} -76 L${m * 96} -270Z`, col, C.ink, 15); path('M-130 -440 H130 L144 0 H-144Z', col, C.ink, 16); path('M-84 -440 Q0 -560 84 -440 Q0 -400 -84 -440Z', '#0c1440', C.ink, 12); line('M0 -420 V-10', C.yellow, 13); for (const m of [-1, 1]) line(`M${m * 48} -150 H${m * 104}`, C.ink, 11); line('M-116 -330 H116', '#ffffff80', 16); }, rot, s);
turbo({score: 'turbo-2', build({at, duration}) {
  const sa = at('hook', 3), gar = at('hook', 5), kt = at('kart'), nei = at('kart', 2), tip = at('tip'), mat = at('tip', 4), drikke = at('tip', 6), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), stud = at('stud'), tjue = at('stud', 7), fin = at('end'), elg = at('end', 3), bio = at('end', 8);
  return {
    captionY: 1560, captionHide: [[0, kt], [fin, duration]],
    hits: [{t: .02, power: 50, flash: .8}, {t: sa, power: 30}, {t: gar, power: 60, flash: .5}, ...cuts(kt, tip, cash, sum, stud), {t: nei, power: 44, flash: .3}, {t: mat, power: 26}, {t: drikke, power: 26}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: tjue, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: elg, power: 60, flash: .5}],
    sfx: [[0, 'horn', 1], [0, 'punch', 1], [.4, 'chirp', .7], [gar, 'boom', 1], [gar, 'boing', .9], ...swings(kt, tip, cash, sum, stud), [nei, 'buzz', 1], [tip + .2, 'pop', 1], [mat, 'pop', 1], [drikke, 'slurp', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [tjue, 'ding', 1.2], [fin, 'ding', 1], [elg, 'growl', 1.2], [elg, 'boom', .9], [bio, 'ding', .9]],
    camera: t => t < kt ? {zoom: 1.03 + .16 * exp(-6 * t) + .13 * exp(-6 * abs(t - gar)), rot: .012 * sin(t * 7)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // One of us still believes.
          const kveld = t > gar, a = .06 * sin(t * 8); skog(t, kveld); if (kveld) { oval(880, 720, 74, 74, '#fff6c8', C.ink, 12); for (let i = 0; i < 14; i++) oval(1080 * hash(i), 560 + 420 * hash(i + 30), 5, 5, '#fff'); }
          hero({t, x: 720, y: 1130, s: .98, tilt: a, look: .8, feet: stand(), left: [-160, 90, -.2], right: [230, -90 + 20 * sin(t * 10), .7], front: () => pappa(a)});
          hero({t, x: 330, y: 1270 + (kveld ? 30 : 0), s: .86, bulge: kveld ? 1 : 0, blink: kveld ? 0 : .5, look: .6, tilt: -.16 + .04 * sin(t * 6), rot: -.06, feet: stand(), left: [-150, 170, -.1], right: [150, 170, .1], front: () => { if (kveld) { line('M-150 -330 L40 -250 M-150 -270 L-20 -330', '#ffffff80', 5); for (const [q, w] of [[-70, -270], [40, -300]]) path(`M${q} ${w} q-10 -60 20 -70 q34 14 6 74Z`, '#5fd068', C.ink, 8); } }});
          const u = t - kt; vignette(kveld ? .5 : .3);
        }],
        [kt, () => {
          const on = t > nei, a = .06 * sin(t * 8), k = on ? .22 * sin(t * 13) : 0; skog(t); hero({t, x: 740, y: 1140, s: 1.02, turn: k * 2, tilt: a + k * .5, blink: on ? 1 : 0, look: .8, feet: stand(), left: [-196, on ? -40 : 80, -.5], right: [196, on ? -40 : -60, .5], front: () => pappa(a + k * .5)}); if (on) shout('NEI!', 890, 780, 120, {fill: C.red, edge: '#fff', rot: .1 + .05 * sin(t * 12)}); buddy(t, 1e9, {bulge: on ? 1 : 0, y: 1210, look: .8, left: [-90, 60, -.1], right: [130, 60, .1], front: () => kart(20, 60, .72, .05 * sin(t * 9), t)}); vignette(.35);
        }],
        [tip, () => {
          stage(t, 'green', {floor: 1490}); sekk(740, 1500, 1.05, t); const ting = [[tip + .2, 560, 960, () => jakke(0, 90, .44, .06 * sin(t * 6), C.red)], [mat, 740, 900, () => { box(-86, -56, 172, 112, 18, '#ffe59a', C.ink, 13); path('M-66 -8 Q0 -40 66 -8 V34 H-66Z', '#d8a13a', C.ink, 9); box(-70, 4, 140, 16, 6, C.green); }], [drikke, 930, 960, () => { box(-46, -110, 92, 220, 22, C.red, C.ink, 13); box(-52, -150, 104, 60, 14, '#c9d2e6', C.ink, 11); line('M-20 -60 V70', '#ffffffa0', 12); }]]; for (const [a, x, y, draw] of ting) if (t > a) layer(x, y + 14 * sin(t * 6 + x), draw, .06 * sin(t * 5 + x), 1.15 * rise(t, a)); buddy(t, drikke, {wink: drikke + .7}); vignette(.35);
        }],
        [cash, () => rateShot(t, cash, pct, 'orange', '5,6 %', (inn, on) => { jakke(610, 1490 + inn, .92, -.05 + .04 * sin(t * 8), C.blue); jakke(858, 1490 + inn, .72, .06 + .04 * sin(t * 8 + 1), C.red); }, {y: 780, r: 222})],
        [sum, () => sumShot(t, sum, got, 'violet', 'Turklær', '1 500 kr', '84 kr')],
        [stud, () => {
          const on = t > tjue, tl = sway(t); stage(t, on ? 'green' : 'blue', {floor: 1490}); jakke(760, 1490, 1, .04 * sin(t * 7), C.orange); if (on) badge(760, 850, 220 * rise(t, tjue), .05 * sin(t * 4), C.yellow, () => { flat('opptil', 0, -96, 46); flat('20 %', 0, 0, 132, C.ink, {width: 360}); flat('studentrabatt', 0, 88, 44, C.ink, {width: 330}); }); buddy(t, tjue, {wink: tjue + .6, front: () => gradCap(tl)}); vignette(.35);
        }],
        [fin, () => {
          // Two lights between the trees.
          const on = t > elg, k = on ? rise(t, elg) : 0, inn = 500 * (1 - rise(t, fin)), a = .06 * sin(t * 8); skog(t, 1); if (on) layer(735, 1240, () => {
            path('M-210 330 C-240 60 -150 -60 0 -60 C150 -60 240 60 210 330Z', '#7a4522', C.ink, 17); for (const m of [-1, 1]) { const d = `M${m * 80} -240 C${m * 170} -270 ${m * 180} -330 ${m * 176} -410 M${m * 150} -276 C${m * 250} -280 ${m * 270} -330 ${m * 270} -410 M${m * 216} -290 Q${m * 320} -290 ${m * 336} -370`; line(d, C.ink, 60); line(d, '#e0b070', 34); path(`M${m * 124} -160 Q${m * 246} -216 ${m * 236} -120 Q${m * 186} -96 ${m * 120} -120Z`, '#8a4b22', C.ink, 12); }
            path('M-146 -170 C-146 -290 146 -290 146 -170 C146 -90 130 -40 130 20 C130 120 -130 120 -130 20 C-130 -40 -146 -90 -146 -170Z', '#a35a2a', C.ink, 16); path('M-126 0 C-136 -50 -70 -70 0 -70 C70 -70 136 -50 126 0 C128 120 -128 120 -126 0Z', '#c98a55', C.ink, 12); for (const m of [-1, 1]) oval(m * 48, -14, 20, 15, C.ink); path(`M-60 40 Q0 ${70 + 16 * sin(t * 9)} 60 40`, null, C.ink, 12); eyes(0, -150, 62, 42, -.7);
          }, .03 * sin(t * 6), .86 * k); for (const m of [-60, 60]) { if (!on) { const g = ctx.createRadialGradient(760 + m, 1090, 0, 760 + m, 1090, 150); g.addColorStop(0, '#fff6c8'); g.addColorStop(1, '#fff6c800'); ctx.fillStyle = g; ctx.fillRect(560, 900, 420, 400); oval(760 + m, 1090, 36, 36, '#fffbe0', C.ink, 10); } }
          hero({t, x: 400, y: 1260 + inn, s: .72, tilt: a, bulge: on ? 1 : 0, look: .8, feet: stand(), ...(on ? {left: [-196, -140 + 20 * sin(t * 16), -.7], right: [200, -140 - 20 * sin(t * 16), .7]} : {left: [-160, 90, -.2], right: [226, -80, .6]}), front: () => pappa(a)}); hero({t, x: 170, y: 1230 + inn, s: .84, tilt: -a, mad: on ? 1 : 0, look: .7, feet: stand(), left: [-160, 90, -.2], right: [160, 90, .2]}); vignette(.45);
        }],
      ]);
    },
    overlay(t) {
      ad('Skogstad via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'RUNDT SVINGEN', 540, 350, 122, {fill: C.yellow, rot: -.03}); slam(t, .06, t < gar ? '«Vi er straks framme»' : 'Det var i går!', 540, 478, t < gar ? 78 : 104); }],
        [kt, () => { slam(t, kt, 'SE PÅ KARTET!', 540, 370, 124, {fill: C.yellow}); slam(t, nei, 'Han nekter', 540, 494, 96); }],
        [tip, () => { slam(t, tip, 'TA MED DETTE', 540, 370, 130, {fill: C.yellow}); slam(t, mat, 'klær, mat og drikke', 540, 494, 82); }],
        [cash, () => { slam(t, cash, 'TIL TUREN?', 540, 370, 150, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '84 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [stud, () => { slam(t, stud, 'STUDENT?', 540, 370, 160, {fill: C.yellow}); slam(t, tjue, 'Opptil 20 % rabatt', 540, 500, 84); note('Velg rabatt eller cashback. Salgsvarer: 15 %'); }],
        [fin, () => outro(t, fin, bio, t < elg ? 'DER ER BILEN!' : 'DET VAR EN ELG', t < elg ? 'Jeg sa jo det' : 'Pappa står fortsatt på sitt', {size: 112, small: t < elg ? 88 : 66})],
      ]);
    },
  };
}});
