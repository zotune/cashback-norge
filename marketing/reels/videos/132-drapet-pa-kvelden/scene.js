// 132 · Film noir. The picture is grey; only clues keep their colour. Terms and cashback are quoted in script.json.
function noir(draw, clues) {
  draw();
  ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-600, -600, 2300, 3200); ctx.restore();
  clues?.();
}
function rain(t, n = 60) { for (let i = 0; i < n; i++) { const v = (t * (1.7 + hash(i)) + hash(i + 70)) % 1, x = 1240 * hash(i + 20) - 60 - 120 * v, y = 2100 * v - 100; line(`M${x} ${y} l-10 ${62 + 40 * hash(i)}`, '#dfe8ff66', 5); } }
function fedora(tilt, turn = 0) {
  onHead(() => layer(16, -84, () => {
    oval(0, 14, 262, 52, '#2c2f3a', C.ink, 13);
    path('M-164 6 C-160 -120 -136 -196 -64 -190 Q0 -156 64 -192 C140 -196 162 -120 166 6 Q0 54 -164 6Z', linear(-160, 0, 160, 0, '#5a6072', '#393d4b', '#232632'), C.ink, 13);
    path('M-166 -44 Q0 12 166 -44 L168 6 Q0 56 -166 6Z', '#11131b', C.ink, 8);
  }, -.1), tilt, turn);
}
function alley(t) {
  box(-200, -200, 1480, 2320, 0, down(0, 1500, '#0b0d16', '#252938', '#4a5064'));
  for (let i = 0; i < 7; i++) { const x = -60 + i * 176, h = 520 + 260 * hash(i + 2); box(x, 1300 - h, 168, h + 40, 0, i % 2 ? '#151823' : '#1c202d'); for (let j = 0; j < 8; j++) if (hash(i * 9 + j) > .6) box(x + 26 + (j % 2) * 66, 1300 - h + 50 + Math.floor(j / 2) * 96, 40, 54, 4, '#c9cedd88'); }
  ground(1300, '#2b2f3d');
}
function lamp(x, y) { path(`M${x - 90} ${y} L${x - 420} 1920 H${x + 420} L${x + 90} ${y}Z`, linear(x, y, x, 1700, '#ffffff66', '#ffffff10')); path(`M${x - 110} ${y} Q${x} ${y - 130} ${x + 110} ${y}Z`, '#8a90a3', C.ink, 12); oval(x, y + 6, 60, 20, '#fff'); line(`M${x} ${y - 70} V-200`, C.ink, 14); }
function tape(y, rot, text) { layer(540, y, () => { box(-760, -46, 1520, 92, 0, C.yellow, C.ink, 10); for (let i = -2; i < 3; i++) flat(text, i * 420, 3, 48, C.ink, {width: 400}); }, rot); }
function outline(x, y, s) {
  // Chalk: someone who fell asleep with the remote.
  layer(x, y, () => { const d = 'M-300 -20 C-330 -80 -270 -130 -214 -96 C-170 -66 -190 -30 -150 -36 L-20 -60 L70 -190 L116 -166 L60 -30 L190 -44 L330 -110 L352 -62 L220 26 L340 90 L312 134 L170 70 L-40 74 L-130 150 L-170 120 L-120 44 C-190 60 -270 60 -300 -20Z'; line(d, '#ffffff', 17); box(92, -260, 46, 100, 12, null, '#ffffff', 12); }, 0, s, s * .62);
}
function knives(x, y, s, rot = 0) {
  layer(x, y, () => {
    [[-96, 150], [-48, 190], [0, 214], [48, 190], [96, 150]].forEach(([u, h]) => { box(u - 19, -110 - h, 38, h + 40, 16, '#1a1d28', C.ink, 9); box(u - 11, -96 - h, 22, 40, 8, C.orange); });
    path('M-150 -110 H150 L128 150 H-128Z', linear(-150, 0, 150, 0, '#c67a3c', '#8a4a1c'), C.ink, 13); flat('5 DELER', 0, 24, 52, C.paper, {width: 220});
  }, rot, s);
}
function tag(x, y, text) { layer(x, y, () => { path('M-70 0 L-44 -44 H86 V44 H-44Z', C.paper, C.ink, 8); oval(-42, 0, 9, 9, C.ink); flat(text, 26, 3, 52, C.red); }, -.12); }
function culprit(x, y, s, t, on) {
  phone(x, y, s, .02 * sin(t * 5), () => {
    box(-254, -406, 508, 828, 0, on ? down(-406, 420, '#4fc3ff', '#1457e6') : '#1b2030');
    for (const u of [-96, 96]) { oval(u, -60, 76, 80, '#fff', C.ink, 13); oval(u + 32 * sin(t * 3), -46, 32, 36, C.ink); line(`M${u - 80} ${u < 0 ? -170 : -150} L${u + 80} ${u < 0 ? -150 : -170}`, C.ink, 22); }
    path('M-70 130 Q0 90 70 130', null, C.ink, 18); if (on) for (const [u, v, n] of [[-150, 280, 9], [0, 300, 4], [150, 280, 7]]) { box(u - 60, v - 60, 120, 120, 30, C.paper, C.ink, 9); oval(u + 56, v - 56, 34, 34, C.red, C.ink, 7); flat(String(n), u + 56, v - 54, 40, '#fff'); }
  });
}
turbo({score: 'turbo-3', build({at, duration}) {
  const kill = at('hook', 2), sus = at('suspect'), blue = at('suspect', 3), offer = at('offer'), books = at('offer', 2), knife = at('offer', 6), post = at('offer', 9), back = at('back'), cash = at('back', 5), trap = at('catch'), year = at('catch', 6), cancel = at('catch', 11), fin = at('end'), solved = at('end', 1), bio = at('end', 6);
  const titles = [['MORD', C.red], ['ALIBI', C.blue], ['SPOR', '#0fae6b']];
  return {
    captionY: 1560,
    captionHide: [[0, sus], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .9}, {t: kill, power: 40, flash: .7}, {t: sus, power: 14, flash: .4}, {t: blue, power: 40, flash: .4}, {t: offer, power: 14, flash: .4}, ...[0, .14, .28].map(d => ({t: books + d, power: 18})), {t: knife, power: 34, flash: .3}, {t: post, power: 28}, {t: back, power: 14, flash: .4}, {t: cash, power: 44, flash: .5}, {t: trap, power: 26, flash: .5}, {t: year, power: 28}, {t: cancel, power: 28}, {t: fin, power: 16, flash: .4}, {t: solved, power: 44, flash: .9}],
    sfx: [[0, 'thunder', 1.3], [kill, 'thunder', 1], [kill, 'boom', .8], [sus, 'swing', .6], [blue, 'buzz', 1], [blue, 'punch', .9], ...[0, .14, .28].map(d => [books + d, 'punch', .8]), [knife, 'bell', .8], [knife, 'punch', .8], [post, 'pop', 1], [back, 'whoosh', .8], [cash, 'coins', 1.2], [cash, 'punch', .8], [trap, 'swing', .7], [year, 'punch', 1], [cancel, 'punch', 1], [solved, 'bell', 1], [solved, 'boom', .8], [bio, 'pop', 1]],
    camera: t => t < sus ? {zoom: 1.02 + .12 * exp(-4 * t) + .07 * ease(t, 0, sus), rot: -.03 + .02 * ease(t, 0, sus)} : t >= sus && t < offer ? {zoom: 1 + .12 * ease(t, blue - .05, blue + .12), y: 960 + 40 * ease(t, blue - .05, blue + .12)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // A chalk outline, a lamp and a detective.
          const tilt = .1 + .03 * sin(t * 4), flick = t > kill && t < kill + .1 || t < .08 ? 1 : 0;
          noir(() => {
            alley(t); lamp(700, 640);
            oval(690, 1400, 400, 90, '#ffffff30'); outline(700, 1420, .98);
            hero({t, x: 280, y: 1130, s: .98, rot: .08, turn: .4, look: .7, tilt, feet: stand(), left: [-170, 110, -.2], right: [250, 60 + 12 * sin(t * 4), .5], front: () => fedora(tilt, .4)});
            layer(280 + 250, 1130 + 70 + 12 * sin(t * 4), () => magnifier(120, 40, 104, -1.1, () => line('M-90 30 L60 -40', '#fff', 26)));
            paw(526, 1194 + 12 * sin(t * 4), .5, 1);
            rain(t); if (flick) box(-200, -200, 1480, 2320, 0, '#ffffff66');
            vignette(.7);
          }, () => tape(1640, -.05, 'KVELD · SPERRET'));
        }],
        [sus, () => {
          // Line-up: remote, coffee mug and the one that glows.
          const on = t > blue;
          noir(() => {
            box(-200, -200, 1480, 2320, 0, down(0, 1500, '#aab0c2', '#d8dce8')); for (let i = 0; i < 8; i++) { line(`M-200 ${620 + i * 110} H1280`, i % 2 ? '#8a90a3' : '#5d6375', i % 2 ? 5 : 9); if (!(i % 2)) flat(String(200 - i * 10), 64, 594 + i * 110, 40, '#5d6375'); } ground(1400, '#3a3f50');
            layer(196, 1120, () => { box(-76, -230, 152, 500, 40, '#2c303f', C.ink, 13); for (let i = 0; i < 9; i++) oval(-38 + (i % 3) * 38, 60 + Math.floor(i / 3) * 52, 13, 13, '#aab0c2', C.ink, 5); for (const u of [-32, 32]) { oval(u, -110, 28, 31, '#fff', C.ink, 7); oval(u + 8, -106, 11, 13, C.ink); } }, .05 * sin(t * 4), .92);
            layer(890, 1210, () => { oval(130, 0, 70, 80, null, C.ink, 52); oval(130, 0, 70, 80, null, '#e6e9f2', 26); box(-130, -140, 260, 310, 40, '#e6e9f2', C.ink, 13); for (const u of [-48, 48]) { oval(u, -20, 34, 38, '#fff', C.ink, 8); oval(u - 10, -14, 13, 15, C.ink); } for (let i = 0; i < 3; i++) line(`M${-60 + i * 60} -180 q26 -40 0 -80 t0 -80`, '#ffffff99', 13); }, 0, .86);
            box(120, 1330, 160, 84, 10, C.paper, C.ink, 9); flat('NR. 1', 200, 1374, 46); box(810, 1330, 160, 84, 10, C.paper, C.ink, 9); flat('NR. 3', 890, 1374, 46);
            if (!on) culprit(540, 1060, .74, t, false);
          }, () => {
            if (on) { ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(540, 1040, 760, '#1f7dffcc'); ctx.restore(); culprit(540, 1060 - 30 * thud(t, blue), .82, t, true); }
            box(456, 1366, 168, 88, 10, C.paper, C.ink, 9); flat('NR. 2', 540, 1412, 48);
          });
          vignette(.5);
        }],
        [offer, () => {
          const tilt = .05 * sin(t * 5), inn = rise(t, offer, 13, 8);
          noir(() => {
            box(-200, -200, 1480, 2320, 0, down(0, 1500, '#14161f', '#3a3f50')); lamp(540, 566);
            hero({t, x: 540, y: 930 + 300 * (1 - inn), s: .86, tilt, bulge: t > knife && t < knife + .45 ? 1 : 0, wink: pulse(t, post + .4, .18), feet: null, left: [-230, 120, -.4], right: [230, 120, .4], front: () => fedora(tilt)});
            box(-200, 1250, 1480, 900, 0, '#4a4f60', C.ink, 13); vignette(.6);
          }, () => {
            titles.forEach(([name, col], i) => { const u = t - books - i * .14; if (u > -.08) book(180 + i * 178, mix(500, 1220 + 26 * (i % 2), clamp((u + .08) / .08)), .84, (i - 1) * .09, col, name); });
            if (t > books) tag(340, 1450, 'A');
            if (t > knife - .08) { knives(870, mix(300, 1270, clamp((t - knife + .08) / .08)), .92, .04 * thud(t, knife)); tag(890, 1450, 'B'); }
            stamp(t, post, 'PORTO 189 KR', 540, 1064, 80, {rot: -.06});
          });
        }],
        [back, () => {
          const won = t > cash, tilt = .05 * sin(t * 5), k = clamp((t - back + .1) / .35);
          noir(() => {
            box(-200, -200, 1480, 2320, 0, down(0, 1500, '#14161f', '#3a3f50')); lamp(540, 600);
            hero({t, x: 540, y: 1010, s: .92, tilt, bulge: won && t < cash + .5 ? 1 : 0, wink: pulse(t, cash + .7, .18), feet: null, left: [-240, 130, -.3], right: [240, 130, .3], front: () => fedora(tilt)});
            box(-200, 1240, 1480, 900, 0, '#4a4f60', C.ink, 13);
            layer(mix(1500, 540, 1 - pow(1 - k, 3)), 1330, () => { box(-250, -130, 500, 270, 18, '#d8cba6', C.ink, 13); if (!won) path('M-250 -130 L0 40 L250 -130', '#c5b689', C.ink, 13); else path('M-250 -130 L0 -300 L250 -130Z', '#c5b689', C.ink, 13); flat('TIL DEG', 0, 84, 46, '#4a4f60'); }, -.04);
            vignette(.6);
          }, () => {
            if (won) { const u = spring(t - cash + .04, 14, 7); for (const [i, r] of [[-1, -.22], [1, .2], [0, 0]]) layer(540 + i * 120, 1230 - 170 * u, () => { box(-150, -78, 300, 156, 14, '#19c47a', C.ink, 11); oval(0, 0, 54, 54, '#8ff5c4', C.ink, 7); flat(i ? 'KR' : '144', 0, 4, i ? 44 : 56, C.deep, {width: 100}); }, r); coins(t - cash, 540, 1160, 34, {spread: 2, angle: -PI / 2}); }
          });
        }],
        [trap, () => {
          // The magnifier goes straight to the two lines that matter.
          const k = ease(t, year - .25, year), k2 = ease(t, cancel - .25, cancel), mx = mix(mix(600, 560, k), 540, k2), my = mix(mix(700, 900, k), 1200, k2);
          noir(() => {
            box(-200, -200, 1480, 2320, 0, down(0, 1700, '#2a2e3b', '#12141c'));
            card(540, 1040, 860, 860, () => { flat('MEDLEMSKONTRAKT', 0, -348, 64, C.ink, {width: 740}); for (let i = 0; i < 11; i++) line(`M-370 ${-262 + i * 62} H${370 - 120 * hash(i)}`, '#8a90a3', 11); line('M-340 392 q40 -60 70 0 t70 -8 t80 6', C.ink, 8); }, {rot: .02});
            vignette(.6);
          }, () => {
            const mag = (from, y, text) => { if (t > from) { const s = 1 + .3 * exp(-12 * (t - from)); layer(540, y, () => { box(-390, -76, 780, 152, 24, C.yellow, C.ink, 13); flat(text, 0, 4, 82, C.ink, {width: 700}); }, -.02, s); } };
            mag(year, 900, 'MEDLEM I 12 MÅNEDER'); mag(cancel, 1200, 'AVBESTILL I TIDE');
            magnifier(mx + 330, my + 60, 118, -.6, () => { box(-200, -200, 400, 400, 0, C.yellow); flat(t > cancel ? 'I TIDE' : t > year ? '12 MD.' : '?', 0, 0, t > year ? 62 : 130, C.ink, {width: 190}); });
            paw(mx + 330 + 150, my + 60 + 224, -.6, 1.3);
          });
        }],
        [fin, () => {
          // Colour comes back when the case closes.
          const open = t > solved, tilt = .06 * sin(t * 6), hop = open ? 20 * abs(sin(t * 6.4)) : 0;
          const scene = () => {
            stage(t, 'violet', {floor: 1480, speed: .4});
            culprit(866, 1130, .6, t, false); for (let i = 0; i < 5; i++) { const d = `M${706 + i * 80} 840 V1430`; line(d, C.ink, 32); line(d, '#aab6d3', 16); } box(676, 816, 380, 46, 14, '#8c9bbd', C.ink, 11); box(676, 1410, 380, 46, 14, '#8c9bbd', C.ink, 11);
            hero({t, x: 350, y: 1160 - hop, s: .98, tilt, turn: .2, wink: pulse(t, solved + .7, .2), feet: stand(), left: [-216, -190 + 20 * sin(t * 13), -1], right: [176, 20, .3], front: () => fedora(tilt, .2)});
            book(350 + 190, 1130 - hop, .72, .16, C.red, 'LØST'); paw(526, 1210 - hop, .3, 1);
          };
          if (open) { scene(); party(t - solved); vignette(); } else noir(() => { scene(); vignette(.6); });
        }],
      ]);
    },
    overlay(t) {
      ad('Krimklubben');
      cut(t, [
        [-1, () => { slam(t, -.4, 'DRAPET PÅ', 540, 330, 140); slam(t, t < kill ? -.35 : kill, 'KVELDEN DIN', 540, 466, 142, {fill: C.yellow, rot: -.02}); }],
        [sus, () => { slam(t, sus, 'DEN MISTENKTE', 540, 330, 116); if (t > blue) slam(t, blue, 'LYSER BLÅTT', 540, 460, 128, {fill: '#5fd0ff'}); }],
        [offer, () => { if (t < books) slam(t, offer, 'BEVISENE', 540, 330, 150); else slam(t, books, '3 KRIMBØKER', 540, 330, 124, {fill: C.yellow}); if (t > knife) slam(t, knife, '+ KNIVSETT', 540, 462, 124); note('Tilbud hos Krimklubben 24. desember 2026'); }],
        [back, () => { if (t < cash) slam(t, back, 'EN KONVOLUTT …', 540, 380, 108); else { slam(t, cash, '144 KR', 540, 350, 200, {fill: C.yellow, rot: -.02}); slam(t, cash + .15, 'tilbake via Sparebørsen', 540, 490, 70); } note('For nye medlemmer, når kjøpet er godkjent'); }],
        [trap, () => { slam(t, trap, 'LES KONTRAKTEN', 540, 380, 108); note('850 kr hvis du går ut før ett år'); }],
        [fin, () => outro(t, fin, bio, t > solved ? 'SAKEN ER LØST' : 'SAKEN ER …', t > solved ? '3 bøker + knivsett: 189 kr' : '', {size: 116, small: 66})],
      ]);
    },
  };
}});
