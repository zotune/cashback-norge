// 138 · A bare wall gets dressed. Price and cashback are sourced in script.json.
function bricks(x, y, w, h, col = '#e9c9a8', edge = '#c79a72') {
  ctx.save(); const p = new Path2D(); p.rect(x, y, w, h); ctx.clip(p); box(x, y, w, h, 0, col);
  for (let j = 0; j * 92 < h; j++) { line(`M${x} ${y + j * 92} H${x + w}`, edge, 9); for (let i = 0; i * 190 < w + 190; i++) { const u = x + i * 190 - (j % 2) * 95; if (u > x && u < x + w) line(`M${u} ${y + j * 92} v92`, edge, 9); } }
  ctx.restore();
}
const motifs = [
  () => { box(-150, -200, 300, 400, 0, '#ffb36b'); oval(40, -60, 70, 70, '#ff5a36'); path('M-150 200 V60 L-60 -40 L30 90 L90 20 L150 100 V200Z', '#3b2a6b'); },
  () => { box(-150, -200, 300, 400, 0, '#0f8be0'); oval(0, -10, 100, 100, '#ffd83b'); for (let i = 0; i < 3; i++) path(`M-150 ${90 + i * 40} Q-75 ${60 + i * 40} 0 ${90 + i * 40} T150 ${90 + i * 40} V200 H-150Z`, ['#7fd4ff', '#2f73ff', '#0a2a86'][i]); },
  () => { box(-150, -200, 300, 400, 0, '#fffdf4'); for (let i = 0; i < 5; i++) layer(0, 10, () => path('M0 0 C-46 -60 -46 -130 0 -160 C46 -130 46 -60 0 0Z', ['#ff4a98', '#ff9d1c', '#ff3048', '#7434e6', '#ffd83b'][i], C.ink, 6), i * tau / 5); oval(0, 10, 32, 32, C.ink); },
  () => { box(-150, -200, 300, 400, 0, '#04261d'); oval(80, -130, 40, 40, C.paper); for (const [u, k] of [[-86, 1], [94, .9], [4, 1.25]]) for (let j = 0; j < 3; j++) path(`M${u - (84 - j * 18) * k} ${170 - j * 74 * k} L${u} ${60 - j * 74 * k} L${u + (84 - j * 18) * k} ${170 - j * 74 * k}Z`, j % 2 ? C.green : C.mint, C.deep, 7); },
  () => { box(-150, -200, 300, 400, 0, '#7434e6'); flat('HEI', 0, -70, 128, C.yellow); flat('HEI', 0, 60, 128, C.paper); },
  () => { box(-150, -200, 300, 400, 0, '#ff4a98'); for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) oval(-112 + i * 75 + (j % 2) * 20, -150 + j * 76, 24, 24, j % 2 ? '#fff' : C.wine); },
];
function plakat(x, y, s, rot, i) { if (s > 0) layer(x, y, () => { box(-158, -200, 340, 430, 8, '#02051255'); box(-172, -222, 344, 444, 8, '#fff', C.ink, 13); ctx.save(); const p = new Path2D(); p.rect(-150, -200, 300, 400); ctx.clip(p); motifs[i % motifs.length](); ctx.restore(); }, rot, s); }
// The wall itself. cold: shiver and blush.
function wallface(t, x, y, w, h, {cold = 0, happy = 0, look = 0, fy = .34} = {}) {
  const dx = cold * 6 * sin(t * 52);
  layer(dx, 0, () => {
    box(x - 14, y - 14, w + 28, h + 28, 20, C.ink); bricks(x, y, w, h, cold ? '#f0cdb4' : '#f3d6b3'); box(x - 30, y - 44, w + 60, 60, 14, '#8a4a1c', C.ink, 13);
    const cx = x + w / 2, cy = y + h * fy;
    if (cold) for (const m of [-1, 1]) oval(cx + m * 210, cy + 74, 74, 46, '#ff5a6c90');
    eyes(cx, cy, 112, 58, look, {shut: happy});
    if (cold) { box(cx - 80, cy + 104, 160, 58, 26, '#fff', C.ink, 13); for (let i = -1; i < 2; i++) line(`M${cx + i * 40} ${cy + 104} v58`, C.ink, 8); line(`M${cx - 78} ${cy + 133} H${cx + 78}`, C.ink, 8); }
    else path(`M${cx - 88} ${cy + 96} Q${cx} ${cy + 212} ${cx + 88} ${cy + 96}Z`, C.wine, C.ink, 13);
  });
}
function drill(x, y, s, rot, t) { layer(x + 4 * sin(t * 88), y, () => { box(-190, 20, 84, 190, 26, '#2b2f3d', C.ink, 12); box(-240, -70, 300, 130, 40, linear(0, -70, 0, 60, '#14bd77', '#066140'), C.ink, 14); path('M60 -44 H120 L140 -18 V22 L120 46 H60Z', '#8c9bbd', C.ink, 11); for (let i = 0; i < 5; i++) line(`M${146 + i * 24} ${-10 + 24 * ((i + Math.floor(t * 30)) % 2)} l24 -14`, C.ink, 10); line('M140 2 H270', '#dfe6f2', 14); line('M140 2 H270', C.ink, 5); }, rot, s); }
turbo({score: 'turbo-0', build({at, duration}) {
  const naked = at('hook', 3), fix = at('fix'), price = at('fix', 4), back = at('back'), pct = at('back', 5), usual = at('usual'), low = at('usual', 3), high = at('usual', 7), tip = at('tip'), floor = at('tip', 4), hole = at('tip', 9), fin = at('end'), bio = at('end', 6);
  const spots = [[210, 730, -.06], [540, 700, .04], [868, 740, -.03], [250, 1080, .05], [830, 1090, .06]];
  return {
    captionY: 1560,
    captionHide: [[0, fix], [fin, duration]],
    hits: [{t: .02, power: 40, flash: .8}, {t: naked, power: 52, flash: .5}, ...spots.map((_, i) => ({t: fix + .16 + i * .22, power: 22})), {t: price, power: 40, flash: .5}, {t: back, power: 14, flash: .4}, {t: pct, power: 60, flash: .7}, {t: usual, power: 14, flash: .4}, {t: low, power: 24}, {t: high, power: 42, flash: .4}, {t: tip, power: 14, flash: .4}, {t: floor, power: 24}, {t: hole, power: 50, flash: .5}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'scratch', 1.1], [.02, 'boing', .9], [naked, 'punch', 1.1], [naked, 'horn', .8], ...spots.map((_, i) => [fix + .16 + i * .22, 'punch', .7]), [price, 'kaching', 1], [back, 'swing', .8], [pct, 'coins', 1.2], [pct, 'punch', 1.1], [usual, 'swing', .6], [low, 'pop', 1], [high, 'riser', .5], [high, 'punch', 1], [tip, 'pop', .8], [floor, 'ding', .8], [hole - .5, 'saw', .8], [hole, 'punch', 1.1], [fin, 'boing', .8], [bio, 'pop', 1]],
    camera: t => t < fix ? {zoom: 1.02 + .2 * exp(-6 * t) + .08 * exp(-7 * abs(t - naked)), rot: 0} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'sky', {floor: 1440, speed: .3});
          wallface(t, 90, 610, 900, 830, {cold: 1, look: .7 * sin(t * 7), fy: .2});
          const peek = t > naked, y = 1230, shake = 5 * sin(t * 44);
          hero({t, x: 560 + shake, y, s: .96, rot: .04, tilt: .06 + .02 * sin(t * 30), turn: -.2, look: -.6, bulge: 1, feet: [[-52, 250, 0], [52, 250, 0]], left: peek ? [-216, -150 + 20 * sin(t * 24), -.9] : [-60, -92, .9], right: peek ? [216, -170 - 20 * sin(t * 24), .9] : [122, -96, -.9]});
          for (let i = 0; i < 9; i++) { const v = (t * .7 + hash(i)) % 1; layer(1100 * hash(i + 7), 600 + 900 * v, () => star(0, 0, 17, '#ffffff', i), 0, 1, 1 - v); }
          vignette(.4);
        }],
        [fix, () => {
          // Posters are fired straight onto the bricks.
          bricks(-100, -100, 1300, 1560, '#f3d6b3'); ground(1440, '#8a4a1c');
          spots.forEach(([x, y, r], i) => { const u = t - (fix + .16 + i * .22), k = clamp(1 + u / .13); if (u > -.13) plakat(mix(540, x, k), mix(1300, y, k), u < 0 ? mix(.2, .92, k) : .92 + .2 * exp(-13 * u), r + (1 - k) * 3, i); if (u > 0) bang(u, x, y, 190, C.yellow, .22, i); });
          const on = t > price, kick = spots.reduce((n, _, i) => n + thud(t, fix + .06 + i * .22, 30), 0), tilt = .05 * sin(t * 7);
          hero({t, x: 540, y: 1210 + 26 * kick, s: .8, tilt, bulge: on && t < price + .4 ? 1 : 0, wink: pulse(t, price + .6, .16), feet: stand(-20), left: on ? [-212, -190 + 24 * sin(t * 13), -.9] : [-126, 112, .4], right: on ? [212, -190 - 24 * sin(t * 13), .9] : [126, 112, -.4]});
          if (!on) { layer(540, 1310 + 26 * kick, () => { path('M-70 110 L-112 -80 H112 L70 110Z', linear(-110, 0, 110, 0, '#ff5a6c', '#c50f2f'), C.ink, 14); oval(0, -80, 112, 34, '#5d061c', C.ink, 14); star(0, 20, 46, C.yellow); }); paw(438, 1300 + 26 * kick, .4, .9); paw(642, 1300 + 26 * kick, -.4, .9); }
          if (on) coins(t - price, 540, 1000, 22);
          vignette(.45);
        }],
        [back, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet');
          const inn = rise(t, back);
          layer(730, 1080 + 500 * (1 - inn), () => { box(-250, -326, 540, 700, 12, '#02051255'); box(-270, -350, 540, 700, 12, '#fff', C.ink, 16); box(-236, -316, 472, 632, 0, won ? C.yellow : '#e3e8f3'); if (won) { flat('38 %', 0, -30, 200, C.ink, {width: 430}); flat('TILBAKE', 0, 116, 88, C.red, {width: 400}); } else flat('?', 0, 6, 360, '#9fb0cc'); }, .05 * sin(t * 5), .92 + .14 * thud(t, pct));
          hero({t, x: 240, y: 1160 + 400 * (1 - inn), s: .88, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < pct + .4 ? 1 : 0, wink: pulse(t, pct + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [236, -50, .4]});
          if (won) for (let i = 0; i < 2; i++) coins(t - pct - i * .24, 730, 1040, 30, {seed: 77 + i * 8});
          vignette();
        }],
        [usual, () => {
          const up = t > high; stage(t, up ? 'green' : 'blue', {floor: 1470});
          const a = 360 * rise(t, low, 13, 8), b = 560 * rise(t, high, 13, 7);
          if (t > low - .05) { box(90, 1470 - a, 270, a, [30, 30, 0, 0], '#9fb6cf', C.ink, 14); if (a > 150) { flat('32 %', 225, 1470 - a + 96, 104, C.ink, {width: 226}); flat('vanlig', 225, 1470 - a + 180, 54, '#33405e', {weight: 800}); } }
          if (t > high - .05) { box(400, 1470 - b, 290, b, [30, 30, 0, 0], C.yellow, C.ink, 14); if (b > 200) { flat('38 %', 545, 1470 - b + 100, 116, C.ink, {width: 246}); flat('nå', 545, 1470 - b + 186, 70, C.red); } }
          hero({t, x: 868, y: 1200 - (up ? 40 * abs(sin(t * 7)) : 0), s: .72, turn: -.3, look: -.8, tilt: .05 * sin(t * 7), bulge: up && t < high + .4 ? 1 : 0, feet: stand(), ...(up ? cheer(t) : {left: [-220, -60, -.4], right: [170, 100, .2]})});
          if (up) party(t - high, 545, 900);
          vignette();
        }],
        [tip, () => {
          if (t < hole) {
            // Bird's-eye view of the floor plan.
            box(-200, -200, 1480, 2320, 0, '#c98b4c'); for (let i = 0; i < 9; i++) { line(`M-200 ${i * 230 + 60} H1280`, '#8a5524', 9); line(`M${(i * 390) % 1100} ${i * 230 + 60} v230`, '#8a5524', 9); }
            const k = rise(t, floor, 12, 8);
            [[230, 800], [540, 770], [850, 800], [380, 1200], [700, 1200]].forEach(([x, y], i) => plakat(mix(540 + 300 * sin(i * 2.4), x, k), mix(1000 + 260 * cos(i * 1.9), y, k), .84, mix(i * 1.3 - 2, 0, k), i));
            paw(mix(980, 1010, k) + 20 * sin(t * 8), 1330, -.8, 1.7);
            vignette(.35);
          } else {
            const u = t - hole; bricks(-100, -100, 1300, 1560, '#f3d6b3'); ground(1440, '#8a4a1c');
            for (let i = 0; i < 19; i++) { const x = 110 + 880 * hash(i + 3), y = 600 + 560 * hash(i + 51); oval(x, y, 25, 25, '#3b1a0c', C.ink, 8); line(`M${x + 24} ${y + 14} l30 22 M${x - 24} ${y + 10} l-26 26`, '#7a4a28', 7); }
            plakat(790, 860, .8, .3 + .05 * sin(t * 9), 4);
            hero({t, x: 420, y: 1180, s: .92, tilt: .08 * sin(t * 30) * exp(-2 * u) + .08, bulge: 1, look: .7, turn: .2, feet: stand(), left: [-170, 110, -.2], right: [220, -40, .3]});
            drill(690, 1130, 1, -.2, t); paw(420 + .92 * 200, 1180 + 10, .3, 1);
            bang(u, 820, 1080, 260); vignette(.45);
          }
        }],
        [fin, () => {
          stage(t, 'orange', {floor: 1440, speed: .4});
          const inn = rise(t, fin, 14, 7), hop = 20 * abs(sin(t * 6.4));
          layer(0, 500 * (1 - inn), () => { wallface(t, 90, 760, 900, 680, {happy: 1, fy: .2}); plakat(236, 1230, .7, -.05, 0); plakat(850, 1230, .7, .05, 2); });
          hero({t, x: 540, y: 1240 - hop + 400 * (1 - inn), s: .8, tilt: .07 * sin(t * 6.4), wink: pulse(t, fin + .7, .2), feet: stand(-40), ...cheer(t)});
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      ad('Posterbox');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HJELP! VEGGEN', 540, 326, 124); slam(t, t < naked ? -.35 : naked, 'ER NAKEN!', 540, 458, 158, {fill: C.yellow, rot: -.02}); }],
        [fix, () => { if (t < price) slam(t, fix, 'KLE PÅ DEN!', 540, 380, 136); else { slam(t, price, 'FRA 118 KR', 540, 360, 156, {fill: C.yellow, rot: -.02}); slam(t, price + .15, 'per plakat', 540, 484, 80); } note('Posterbox 24. desember 2026 · ramme og frakt kan komme i tillegg'); }],
        [back, () => { slam(t, t < pct ? back : pct, t < pct ? 'OG SÅ FÅR DU' : '38 % TILBAKE', 540, 360, 126, {fill: t < pct ? C.paper : C.yellow}); if (t > pct) slam(t, pct + .15, 'via Sparebørsen', 540, 480, 80); note('Når kjøpet er godkjent'); }],
        [usual, () => { slam(t, usual, t > high ? 'HØYERE NÅ!' : 'VANLIGVIS', 540, 380, 140, {fill: t > high ? C.yellow : C.paper}); note('Satsen er tidsbegrenset og kan bli endret'); }],
        [tip, () => { if (t < hole) { slam(t, tip, 'TIPS!', 540, 340, 130, {fill: C.yellow}); slam(t, tip + .15, 'PRØV PÅ GULVET', 540, 466, 98); } else slam(t, hole, 'FEIL HULL ...', 540, 400, 134); }],
        [fin, () => outro(t, fin, bio, 'KLE PÅ VEGGEN', '38 % tilbake akkurat nå', {size: 114, small: 72})],
      ]);
    },
  };
}});
