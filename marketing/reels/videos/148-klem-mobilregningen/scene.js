// 148 · A hydraulic press meets a phone bill. Prices and conditions are Lyca Mobile's own (script.json).
function regning(x, y, s, flatness, text, t, {scared = 1, big = 210} = {}) {
  // flatness: 0 is a tall bill, 1 is a pancake.
  layer(x, y, () => {
    const h = mix(560, 150, flatness), w = mix(420, 640, flatness);
    let d = `M${-w / 2} ${-h} `; for (let i = 0; i <= 8; i++) d += `L${-w / 2 + i * w / 8} ${-h + (i % 2 ? 22 : 0) * (1 - flatness * .6)} `; d += `L${w / 2} 0 `; for (let i = 8; i >= 0; i--) d += `L${-w / 2 + i * w / 8} ${i % 2 ? -18 * (1 - flatness * .6) : 0} `;
    path(d + 'Z', C.paper, C.ink, 15);
    if (flatness < .5) { flat('MOBILREGNING', 0, -h + 74, 46, '#4b5670', {width: 350, weight: 800}); eyes(0, -h + 200, 78, 56, .3 * sin(t * 20), {mad: 0}); if (h > 480) oval(0, -h + 316, 34, 40 + 8 * sin(t * 30), C.wine, C.ink, 10); flat(text, 0, -84, 120 - 40 * clamp((520 - h) / 160), C.red, {width: w - 40}); }
    else flat(text, 0, -h / 2 + 4, big * .6, C.deep, {width: w - 50});
  }, 0, s);
}
function klemme(x, floor, gap, t) {
  // Two columns, a fixed base and a moving plate.
  for (const m of [-1, 1]) { box(x + m * 400 - 34, 560, 68, floor - 540, 10, linear(x + m * 400 - 34, 0, x + m * 400 + 34, 0, '#8c9bbd', '#e3e8f3', '#5b6788'), C.ink, 14); }
  box(x - 470, 540, 940, 110, 22, '#ffb11c', C.ink, 16); for (let i = 0; i < 9; i++) path(`M${x - 440 + i * 104} 640 l44 -88 h40 l-44 88Z`, C.ink);
  box(x - 60, 640, 120, max(20, floor - gap - 760), 0, linear(x - 60, 0, x + 60, 0, '#dfe6f2', '#ffffff', '#8c9bbd'), C.ink, 13);
  box(x - 350, floor - gap - 124, 700, 120, 20, linear(0, floor - gap - 124, 0, floor - gap, '#ff5a6c', '#c50f2f'), C.ink, 16); box(x - 300, floor - gap - 20, 600, 26, 6, '#5b6788', C.ink, 10);
  box(x - 430, floor, 860, 76, 18, '#47506a', C.ink, 16);
}
function hardhat(tilt = 0, turn = 0) { onHead(() => { path('M-140 -84 C-140 -286 184 -300 186 -98Z', C.yellow, C.ink, 14); path('M-176 -72 Q20 -150 232 -88 Q240 -60 214 -58 Q20 -112 -160 -44 Q-186 -46 -176 -72Z', '#ffb11c', C.ink, 13); line('M22 -254 V-140', '#e08a00', 24); }, tilt, turn); }
turbo({score: 'turbo-0', build({at, duration}) {
  const small = at('hook', 2), plan = at('plan'), price = at('plan', 6), r1 = at('plan', 8), r2 = at('plan', 9), r3 = at('plan', 10), cash = at('cash'), pay = at('cash', 4), sum = at('sum'), total = at('sum', 5), after = at('after'), up = at('after', 3), no = at('after', 7), fin = at('end'), flatT = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, plan], [fin, duration]],
    hits: [{t: .02, power: 16, flash: .8}, {t: .5, power: 34, flash: .3}, {t: small, power: 66, flash: .7}, {t: plan, power: 14, flash: .4}, ...[r1, r2, r3].map(v => ({t: v, power: 30})), {t: cash, power: 14, flash: .4}, {t: pay, power: 58, flash: .6}, {t: sum, power: 14, flash: .4}, {t: total, power: 56, flash: .6}, {t: after, power: 14, flash: .4}, {t: up, power: 40, flash: .3}, {t: no, power: 46, flash: .4}, {t: fin, power: 20, flash: .4}, {t: flatT, power: 60, flash: .6}],
    sfx: [[0, 'press', .8], [.5, 'boom', .7], [small - .34, 'press', 1.3], [small, 'boom', .9], [small + .05, 'splash', .6], [plan, 'swing', .7], ...[r1, r2, r3].flatMap(v => [[v, 'pop', 1.1], [v, 'punch', .6]]), [cash, 'swing', .7], [pay, 'coins', 1.4], [pay, 'punch', 1.1], [sum, 'whoosh', .8], [sum + .25, 'click', 1.3], [sum + .5, 'click', 1.3], [total, 'press', .8], [total, 'boom', .8], [after, 'swing', .7], [up, 'riser', .6], [up, 'boing', .8], [no - .08, 'swing', 1], [no, 'punch', 1.2], [no + .04, 'click', 1.5], [fin, 'swing', .8], [flatT - .34, 'press', 1.2], [flatT, 'boom', .9], [bio, 'pop', 1]],
    camera: t => t < plan ? {zoom: 1.02 + .1 * exp(-5 * t) + .1 * exp(-6 * abs(t - small)), y: 960 + 20 * exp(-6 * abs(t - small))} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'night', {floor: 1500, speed: .5}); const a = ease(t, .15, .5), b = ease(t, small - .12, small), f = .35 * a + .65 * b;
          layer(640, 1420, () => layer(-620, -1400, () => { klemme(620, 1400, 14 + mix(560, 150, f), t); regning(620, 1400, 1, f, f > .5 ? '26 KR' : t < .5 ? '225 KR' : '99 KR', t); }), 0, .88);
          if (t > small) { bang(t - small, 620, 1330, 460, C.yellow, .3); spray(t - small, 620, 1330, 26, {speed: 1500, up: 500, draw: i => box(-24, -16, 48, 32, 4, i % 2 ? '#fff' : '#ffe7ea', C.ink, 6)}); }
          hero({t, x: 150, y: 1190, s: .84, turn: .4, look: .9, tilt: .06 * sin(t * 9), bulge: t > small && t < small + .35 ? 1 : 0, mad: t < small ? .8 : 0, wink: pulse(t, small + .6, .16), feet: stand(), left: [-160, 80, -.3], right: [190, mix(-120, 60, max(a * .4, b)), .4], front: () => hardhat(.06 * sin(t * 9), .4)});
          layer(150 + .84 * 190, 1190 + .84 * mix(-120, 60, max(a * .4, b)), () => { line('M0 20 L-30 150', C.ink, 32); line('M0 20 L-30 150', '#9fb0cc', 14); oval(4, 0, 34, 34, C.red, C.ink, 10); });
          vignette(.5);
        }],
        [plan, () => {
          stage(t, 'blue', {floor: 1480});
          [r1, r2, r3].forEach((v, i) => { const k = t < v - .06 ? 0 : rise(t, v - .04, 16, 7); if (k) card(200 + i * 340, 900 + 10 * sin(t * 5 + i), 310, 420, () => { flat('99', 0, 30, 180, C.ink, {width: 270}); flat('kr', 0, 146, 80, C.ink); }, {s: k, rot: .04 * (i - 1), head: `Runde ${i + 1}`, headFill: [C.blue, C.violet, C.red][i], fill: C.yellow}); });
          if (t > price - .1 && t < r1) flat('99 kr', 540, 900, 260 * rise(t, price - .08), C.yellow, {w: 50, edge: C.ink});
          hero({t, x: 540, y: 1290, s: .76, tilt: .06 * sin(t * 7), look: t > r3 ? .8 : t > r2 ? 0 : -.8, bulge: t > r1 ? .5 : 0, feet: null, ...(t > r3 ? cheer(t, 60, 230) : {left: [-200, 40, -.3], right: [200, 40, .3]}), front: () => hardhat(.06 * sin(t * 7))});
          vignette();
        }],
        [cash, () => {
          const won = t > pay; stage(t, won ? 'green' : 'violet', {floor: 1480}); const inn = 500 * (1 - rise(t, cash)), u = t - pay;
          phone(700, 1030 + inn, .98, won ? .05 * sin(t * 24) * exp(-2 * u) : .03 * sin(t * 6), () => { if (won) { box(-254, -406, 508, 828, 0, C.yellow); flat('217,60', 0, -20, 150, C.ink, {width: 450}); flat('kr tilbake', 0, 100, 84, C.ink); } else { flat('60 GB', 0, -90, 150, C.blue, {width: 440}); flat('?', 0, 120, 240, C.red); } });
          hero({t, x: 220, y: 1170 + inn, s: .88, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && u < .4 ? 1 : 0, wink: pulse(t, pay + .6, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [220, -10, .4]}), front: () => hardhat(.06 * sin(t * 7), .3)});
          if (won) for (let i = 0; i < 2; i++) coins(u - i * .22, 700, 950, 28, {seed: 77 + 9 * i});
          vignette();
        }],
        [sum, () => {
          stage(t, 'teal', {floor: 1480}); const won = t > total;
          layer(690, 1010, () => { box(-316, -340, 660, 760, 12, '#02051255'); box(-330, -356, 660, 760, 12, C.paper, C.ink, 15); const l = (v, a, b, y, col) => { if (t > v) { flat(a, -286, y, 66, '#4b5670', {align: 'left', weight: 800, width: 330}); flat(b, 290, y, 80, col, {align: 'right', width: 320}); } }; l(sum + .2, '3 × 99 kr', '297 kr', -250, C.ink); l(sum + .45, 'Tilbake', '−217,60', -130, C.red); line('M-290 -50 H290', C.ink, 13); }, 0, rise(t, sum));
          if (t > total - .12) card(712, 1190, 640, 330, () => { flat('79,40 kr', 0, -34, 172, C.ink, {width: 530}); flat('for tre runder', 0, 100, 70, C.deep); }, {s: rise(t, total - .06, 18, 8), rot: -.04, fill: C.mint}); bang(t - total, 712, 1190, 460, C.yellow, .26);
          hero({t, x: 190, y: 1190, s: .84, turn: .4, look: .9, tilt: .06 * sin(t * 7), bulge: won && t < total + .4 ? 1 : 0, wink: pulse(t, total + .6, .18), feet: stand(), left: [-160, 80, -.2], right: won ? [150, -190 - 20 * sin(t * 13), .9] : [180, 20, .4], front: () => hardhat(.06 * sin(t * 7), .4)});
          vignette();
        }],
        [after, () => {
          stage(t, t > no ? 'green' : 'orange', {floor: 1480}); const free = t > no, g = rise(t, up, 14, 6);
          card(730, 830, 520, 300 + 90 * g, () => { flat('225 kr', 0, 0, 170 * mix(.6, 1, g), C.ink, {width: 460}); flat('per runde · 30 GB', 0, 116, 50, '#4b5670', {weight: 800, width: 450}); }, {s: rise(t, after), rot: .03, head: 'Fra runde 4', headFill: C.red});
          // The chain that is not there.
          const u = t - no; for (let i = 0; i < 7; i++) { const cutUp = free ? (i < 3 ? -1 : 1) : 0; layer(330 + i * 96 + cutUp * 460 * max(0, u), 1290 + (free ? -420 * u + 1700 * u * u : 0), () => { oval(0, 0, 62, 36, null, C.ink, 38); oval(0, 0, 62, 36, null, '#c9d2e6', 18); }, free ? cutUp * 5 * u : i % 2 ? .1 : -.1); }
          bang(u, 620, 1290, 300); if (free) stamp(t, no, 'INGEN BINDING', 700, 1300, 84, {col: C.green, bg: '#eafff5', rot: -.05, width: 580});
          hero({t, x: 190, y: 1190, s: .84, turn: .4, look: .8, mad: free ? 0 : .7, tilt: .05 * sin(t * 7), wink: pulse(t, no + .4, .16), feet: stand(), left: [-160, 80, -.2], right: free ? [180, -190 + 20 * sin(t * 13), .9] : [200, 100 + 12 * sin(t * 20), .3], front: () => hardhat(.05 * sin(t * 7), .4)});
          vignette();
        }],
        [fin, () => {
          stage(t, 'green', {floor: 1500, speed: .5}); const b = ease(t, flatT - .14, flatT), inn = 500 * (1 - rise(t, fin, 13, 8));
          layer(0, inn, () => { layer(650, 1420, () => layer(-620, -1400, () => { klemme(620, 1400, 14 + mix(560, 150, b), t); regning(620, 1400, 1, b, b > .5 ? '26 KR' : '225 KR', t); }), 0, .86); });
          if (t > flatT) { bang(t - flatT, 640, 1330, 440, C.yellow, .28); coins(t - flatT, 640, 1250, 30); }
          hero({t, x: 170, y: 1190 + inn, s: .86, turn: .3, tilt: .07 * sin(t * 6.4), wink: pulse(t, flatT + .5, .2), feet: stand(), left: [-160, 90, -.3], right: t > flatT ? [200, -200 + 26 * sin(t * 13), 1] : [200, -110, .4], front: () => hardhat(.07 * sin(t * 6.4), .3)});
          vignette(.45);
        }],
      ]);
    },
    overlay(t) {
      ad('Lyca Mobile');
      cut(t, [
        [-1, () => { slam(t, -.4, '60 GB TIL', 540, 312, 120); slam(t, t < small ? -.35 : small, t < small ? '?? KR/MND' : '26 KR/MND', 540, 444, 156, {fill: C.yellow, rot: -.02}); note('Snitt for de tre første rundene, etter cashback'); }],
        [plan, () => { slam(t, plan, 'NYE KUNDER', 540, 370, 142, {fill: C.yellow}); slam(t, plan + .15, '60 GB i hver runde', 540, 490, 76); note('Nytt SIM på nett · 30 dager per runde · auto-fornyelse på'); }],
        [cash, () => { slam(t, t < pay ? cash : pay, t < pay ? 'OG SÅ ...' : 'TILBAKE!', 540, 400, 160, {fill: C.yellow}); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGNESTYKKET', 540, 420, 132, {fill: C.yellow}); note('79,40 kr delt på tre er 26,47 kr per runde'); }],
        [after, () => { slam(t, after, t < no ? 'OG ETTERPÅ?' : 'STOPP NÅR DU VIL', 540, 400, 120, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'KLEM REGNINGEN', '217,60 kr tilbake til nye', {size: 124, small: 74})],
      ]);
    },
  };
}});
