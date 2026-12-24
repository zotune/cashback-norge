// 168 · The duty that is not here. EU rule, Norwegian status and VAT rule are in script.json.
// The customs officer is a moose.
function elg(x, y, s, t, {look = 0, stop = 0, happy = 0, tilt = 0, shrug = 0} = {}) {
  layer(x, y, () => {
    path('M-200 420 C-220 180 -150 90 0 90 C150 90 220 180 200 420Z', '#1b3a8a', C.ink, 16); path('M-50 96 L0 170 L50 96Z', '#fff', C.ink, 9); path('M-20 150 H20 L30 260 L0 300 L-30 260Z', C.ink); for (const m of [-1, 1]) box(m * 150 - 44, 128, 88, 28, 8, C.yellow, C.ink, 9); star(110, 230, 34, C.yellow, .2);
    const arm = (m, hx, hy) => { const d = `M${m * 165} 200 Q${m * 250} 230 ${hx} ${hy}`; line(d, C.ink, 86); line(d, '#1b3a8a', 58); oval(hx, hy, 46, 46, '#8a4b22', C.ink, 12); };
    if (!stop) arm(-1, shrug ? -290 : -250, shrug ? 130 : 330); arm(1, shrug ? 290 : 250, shrug ? 130 : 330);
    layer(0, 0, () => {
      for (const m of [-1, 1]) { const d = `M${m * 90} -210 C${m * 170} -230 ${m * 190} -290 ${m * 180} -350 M${m * 150} -236 C${m * 240} -240 ${m * 280} -290 ${m * 280} -370 M${m * 214} -250 C${m * 300} -240 ${m * 340} -270 ${m * 350} -320`; line(d, C.ink, 62); line(d, '#e0b070', 36); path(`M${m * 130} -110 Q${m * 250} -170 ${m * 240} -70 Q${m * 190} -50 ${m * 126} -70Z`, '#8a4b22', C.ink, 12); }
      path('M-150 -120 C-150 -240 150 -240 150 -120 C150 -40 130 10 130 60 C130 160 -130 160 -130 60 C-130 10 -150 -40 -150 -120Z', '#a35a2a', C.ink, 16); path('M-128 40 C-140 -10 -70 -30 0 -30 C70 -30 140 -10 128 40 C130 160 -130 160 -128 40Z', '#c98a55', C.ink, 12); for (const m of [-1, 1]) oval(m * 50, 26, 20, 15, C.ink); if (happy) path('M-60 74 Q0 134 60 74Z', C.wine, C.ink, 11); else line('M-54 92 Q0 72 54 92', C.ink, 12);
      eyes(0, -90, 62, 40, look, {mad: stop ? 1 : 0}); path('M-168 -172 C-150 -330 150 -330 168 -172 Q0 -220 -168 -172Z', '#1b3a8a', C.ink, 14); path('M-150 -178 Q0 -224 150 -178 L172 -142 Q0 -196 -172 -142Z', '#10172e', C.ink, 11); oval(0, -252, 30, 30, C.yellow, C.ink, 9);
    }, tilt + .02 * sin(t * 5));
    if (stop) { layer(-262, 10, () => { line('M0 60 V-90', C.ink, 34); line('M0 60 V-90', '#fff', 16); oval(0, -210, 146, 146, C.red, C.ink, 14); oval(0, -210, 120, 120, null, '#fff', 9); flat('STOPP', 0, -207, 72, '#fff', {width: 208}); }, .06 * sin(t * 12)); arm(-1, -262, 40); }
  }, 0, s);
}
function bom(x, y, a) { box(x - 56, y - 190, 112, 330, 12, '#8c9bbd', C.ink, 14); layer(x, y - 150, () => { box(-980, -36, 1030, 72, 12, '#fff', C.ink, 13); for (let i = 0; i < 6; i++) path(`M${-960 + i * 164} -30 h82 l-34 60 h-82Z`, C.red); oval(0, 0, 40, 40, C.yellow, C.ink, 12); }, a); }
function band(t, y, col = '#1b2140') { box(-60, y, 1200, 92, 40, col, C.ink, 14); for (let i = 0; i < 12; i++) { const x = ((i * 110 + t * 260) % 1320) - 100; oval(x, y + 46, 26, 26, '#8c9bbd', C.ink, 9); line(`M${x} ${y + 46} l${18 * cos(t * 9)} ${18 * sin(t * 9)}`, C.ink, 7); } }
function pakke(x, y, s, rot, t, {mark = '', face = 1} = {}) { layer(x, y, () => { box(-122, -170, 262, 180, 14, '#02051240'); box(-130, -180, 260, 180, 14, '#e0a565', C.ink, 13); box(-24, -180, 48, 180, 0, '#ffe2ae', C.ink, 8); if (face) { eyes(0, -108, 52, 28, .6); path('M-24 -52 Q0 -30 24 -52', null, C.ink, 9); } if (mark) layer(0, -86, () => { box(-104, -48, 208, 96, 14, '#1457e6', C.yellow, 11); flat(mark, 0, 3, 74, C.yellow, {width: 180}); }, -.14); }, rot, s); }
function flagg(x, y, w, h, t) { layer(x, y, () => { box(-22, -30, 24, 700, 10, '#dfe6f2', C.ink, 11); for (let i = 0; i < 12; i++) { const u = i * w / 12, d = 14 * sin(t * 7 - i * .5) * i / 12; box(u, d, w / 12 + 2, h, 0, '#d8213b'); if (i === 3 || i === 4 || i === 5) box(u, d, w / 12 + 2, h, 0, i === 4 ? '#16326e' : '#fff'); box(u, d + h * .36, w / 12 + 2, h * .28, 0, i === 4 ? '#16326e' : '#fff'); box(u, d + h * .44, w / 12 + 2, h * .12, 0, '#16326e'); if (i === 4) box(u, d, w / 12 + 2, h, 0, '#16326e'); } }); }
turbo({score: 'turbo-3', build({at, duration}) {
  const toll = at('hook', 4), eu = at('eu'), three = at('eu', 3), no = at('no'), not = at('no', 3), yet = at('no', 6), rule = at('rule'), lim = at('rule', 3), vat = at('rule', 6), who = at('rule', 10), fee = at('fee'), kick = at('fee', 3), here = at('fee', 6), fin = at('end'), love = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, eu], [fin, duration]],
    hits: [{t: .02, power: 50, flash: .8}, {t: toll, power: 50, flash: .4}, {t: eu, power: 14, flash: .4}, {t: three, power: 60, flash: .5}, {t: no, power: 14, flash: .4}, {t: not, power: 60, flash: .6}, {t: yet, power: 30}, {t: rule, power: 14, flash: .4}, {t: lim, power: 34}, {t: vat, power: 34}, {t: who, power: 24}, {t: fee, power: 14, flash: .4}, {t: kick, power: 60, flash: .5}, {t: here, power: 24}, {t: fin, power: 24, flash: .5}, {t: love, power: 20}],
    sfx: [[0, 'punch', 1.4], [0, 'horn', .9], [.12, 'slide', .8], [toll, 'buzz', .8], [toll, 'punch', .9], [eu, 'press', .8], [three - .05, 'press', 1.2], [three, 'punch', 1.2], [three + .6, 'press', .9], [no, 'swing', .6], [not, 'punch', 1.4], [not + .04, 'bell', .8], [yet, 'click', 1.2], [rule, 'swing', .6], [lim, 'pop', 1], [vat, 'pop', 1.1], [vat + .05, 'ding', .8], [who, 'pop', 1], [fee, 'whoosh', .8], [kick, 'punch', 1.4], [kick + .05, 'rocket', .6], [here, 'boing', 1], [fin, 'boing', .9], [fin + .1, 'horn', .6], [love, 'pop', 1]],
    camera: t => t < eu ? {zoom: 1.03 + .16 * exp(-6 * t) + .09 * exp(-6 * abs(t - toll)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'blue', {floor: 1490}); const skid = 1 - exp(-7 * (t + .1));
          elg(770, 1010, 1.06, t, {look: -.8, stop: 1, tilt: .05 * sin(t * 9)});
          hero({t, x: mix(-60, 240, skid), y: 1190, s: .94, rot: -.22 * exp(-3 * t), turn: .4, look: .9, bulge: 1, tilt: .1 * sin(t * 16) * exp(-1.4 * t), feet: [[-30, 312, -.2], [80, 306, -.2]], left: [-120, 60, -.2], right: [150, 60, .2], front: () => pakke(20, 260, 1, .05 * sin(t * 9), t)});
          for (let i = 0; i < 8; i++) { const v = (t * 1.8 + i / 8) % 1; oval(140 - 200 * v, 1480 - 90 * v * hash(i + 2), 34 * (1 - v) + 6, 26 * (1 - v) + 5, '#ffffffc0'); }
          bom(1010, 1450, mix(1.3, 0, min(1, 1.2 - exp(-9 * (t + .06)))) + .05 * sin(t * 40) * exp(-4 * t)); vignette(.4);
        }],
        [eu, () => {
          // Stamp press on a belt.
          stage(t, 'blue', {floor: 1490}); for (let i = 0; i < 12; i++) star(540 + 400 * cos(i * tau / 12 + t * .3), 960 + 400 * sin(i * tau / 12 + t * .3), 56, C.yellow, 0);
          const beat = (t - three) * 1.7, f = beat < 0 ? 1 + beat : beat % 1, dn = beat < -.25 ? 0 : max(0, cos(f * tau)) ** 3;
          band(t, 1380); for (let i = -2; i < 4; i++) { const px = 700 + (i + ((beat % 1) + 1) % 1) * 330; pakke(px, 1384, 1.05, 0, t, {mark: px > 720 && t > three - .02 ? '+3 €' : ''}); }
          box(560, 560, 280, 70, 14, '#8c9bbd', C.ink, 14); box(660, 620, 80, 130 + 330 * dn, 6, '#c9d2e6', C.ink, 13); layer(700, 720 + 330 * dn, () => { box(-150, 20, 300, 130, 20, C.yellow, C.ink, 15); flat('TOLL', 0, 88, 78, C.ink); });
          hero({t, x: 185, y: 1080, s: .84, turn: .3, look: .8, bulge: t > three && t < three + .7 ? 1 : 0, tilt: .07 * sin(t * 9), feet: stand(), left: [-160, 80, -.2], right: [190, -20, .4]}); vignette(.4);
        }],
        [no, () => {
          const cut2 = t > not; stage(t, cut2 ? 'green' : 'sky', {floor: 1490}); flagg(120, 660, 330, 226, t);
          elg(770, 1040, 1.02, t, {look: -.5, happy: cut2 ? 1 : 0, shrug: cut2 ? 1 : 0}); hero({t, x: 250, y: 1190, s: .86, turn: .3, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, yet, .18), feet: stand(), ...(cut2 && t < yet ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [190, 0, .4]})});
          bom(1040, 1450, mix(0, 1.35, rise(t, no + .1, 12, 7)));
          if (cut2) stamp(t, not, 'IKKE INNFØRT', 640, 1330, 92, {col: C.green, bg: '#eafff4', rot: -.06, width: 640}); vignette(.35);
        }],
        [rule, () => {
          // The checkout receipt.
          stage(t, 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, rule));
          layer(715, 1030 + inn, () => { let d = 'M-300 -380 H300 V400'; for (let i = 0; i < 10; i++) d += ` L${270 - i * 60} ${i % 2 ? 400 : 360}`; path(d + ' L-300 400Z', '#fffdf4', C.ink, 14); flat('KASSEN', 0, -300, 84, C.ink); line('M-250 -236 H250', '#b9c4dc', 9);
            for (const [i, [a, x]] of [[lim, 'Under 3 000 kr'], [vat, 'Moms er med'], [who, 'Temu, AliExpress']].entries()) if (t > a - .05) layer(0, -130 + i * 170, () => { oval(-222, 0, 48, 48, C.green, C.ink, 11); line('M-244 0 L-226 20 L-196 -18', '#fff', 14); flat(x, -154, 4, 60, C.ink, {align: 'left', width: 420}); }, 0, rise(t, a)); }, .012 * sin(t * 5));
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, who + .4, .18), feet: stand(), left: [-160, 80, -.2], right: [205, -30 + 16 * sin(t * 9), .4]}); vignette(.35);
        }],
        [fee, () => {
          // The fee gets the boot.
          const gone = t - kick; stage(t, gone > 0 ? 'orange' : 'red', {floor: 1490});
          if (gone > 0) { band(t, 1400); pakke(mix(1250, 720, ease(t, kick + .1, here)), 1404, 1.5, .04 * sin(t * 12), t); }
          layer(720 + 900 * max(0, gone), 1130 - 1300 * max(0, gone) + (gone < 0 ? 400 * (1 - rise(t, fee)) : 0), () => { box(-250, -180, 500, 370, 20, '#fff1f1', C.ink, 15); flat('GEBYR', 0, -84, 122, C.red, {width: 440}); line('M-190 0 H190 M-190 46 H120', '#b9c4dc', 13); eyes(0, 116, 60, 34, -.6, {mad: 1}); }, .05 * sin(t * 8) + 9 * max(0, gone)); bang(gone, 640, 1150, 340);
          hero({t, x: 230, y: 1180, s: .9, rot: gone > -.1 && gone < .4 ? -.24 : 0, turn: .4, look: .8, mad: gone < 0 ? .6 : 0, tilt: .06 * sin(t * 8), wink: pulse(t, here + .2, .18), feet: gone > -.1 && gone < .4 ? [[-50, 312, 0], [270, 110, -.9]] : stand(), left: [-190, 20, -.4], right: gone > .4 ? [195, -180, .6] : [190, 40, .4]}); vignette(.35);
        }],
        [fin, () => {
          // Straight through on the belt.
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 14 * abs(sin(t * 5.9)); elg(830, 1010 + inn, .84, t, {look: -.6, happy: 1, tilt: .04 * sin(t * 6)});
          band(t, 1400 + inn * .5); hero({t, x: 400, y: 1130 + inn - hop, s: .94, tilt: .06 * sin(t * 5.9), wink: pulse(t, fin + .8, .2), feet: null, ...cheer(t, 190, 214)}); parcel(400, 1400 + inn - hop, .86, 0, {text: 'FRAMME!'}); if (t > love) for (let i = 0; i < 6; i++) { const v = ((t - love) * .7 + i / 6) % 1; heart(400 + 300 * sin(i * 2.4 + v * 2), 1060 - 420 * v, .16 + .2 * v, .3 * sin(t * 4 + i)); } vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'STOPP!', 540, 330, 200, {fill: C.yellow, rot: -.03}); slam(t, toll - .05, 'Må jeg betale Temu-toll?', 540, 470, 78); }],
        [eu, () => { slam(t, eu, 'I EU: JA', 540, 330, 170, {fill: C.yellow}); slam(t, three, '3 euro ekstra', 540, 460, 104); note('Midlertidig toll på billige varer, fra 1. juli 2026'); }],
        [no, () => { slam(t, no, t < not ? 'I NORGE …' : 'I NORGE: NEI', 540, 330, 150, {fill: C.yellow}); slam(t, yet, 'Ikke ennå. Det utredes.', 540, 456, 80); note('Sjekket 24. desember 2026'); }],
        [rule, () => { slam(t, rule, 'UNDER 3 000 KR?', 540, 340, 124, {fill: C.yellow}); slam(t, vat, 'Momsen er med i prisen', 540, 462, 78); note('Per vare. Ikke mat, alkohol og tobakk'); }],
        [fee, () => { slam(t, fee, t < kick ? 'GEBYR?' : 'INGEN GEBYR', 540, 350, 150, {fill: C.yellow}); note('Gjelder butikker i VOEC-ordningen'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DENNE', 'til en som elsker pakker', {size: 160, small: 82})],
      ]);
    },
  };
}});
