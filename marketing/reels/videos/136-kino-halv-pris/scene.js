// 136 · A cinema ticket under the chainsaw. Terms, renewal and the sum per person are sourced in script.json.
function kinobillett(x, y, s, rot, {gap = 0, cutTo = 0, word = 'KINO', small = '1 PERSON'} = {}) {
  for (const side of [-1, 1]) layer(x + side * gap, y + abs(gap) * .25, () => {
    if (gap) { let d = `M${side * 700} -400 H0`; for (let i = 0; i <= 14; i++) d += ` L${i % 2 ? 13 : -13} ${-196 + i * 28}`; const p = new Path2D(d + ` V400 H${side * 700}Z`); ctx.clip(p); }
    else if (side > 0) return;
    path('M-400 -180 H400 V-52 A52 52 0 0 0 400 52 V180 H-400 V52 A52 52 0 0 0 -400 -52Z', linear(-400, -180, 400, 180, '#fff0a3', '#ffc93b', '#ff9d1c'), C.ink, 15);
    ctx.save(); ctx.setLineDash([22, 18]); line('M-262 -150 V150 M262 -150 V150', '#a85a00', 8); ctx.restore();
    flat(word, 0, -16, 176, C.ink, {width: 470}); flat(small, 0, 106, 48, '#8d4304', {width: 440});
    star(-332, 0, 34, C.red); star(332, 0, 34, C.red);
  }, rot + side * gap * .0011, s);
  if (cutTo && !gap) layer(x, y, () => { let d = 'M-16 -200'; for (let i = 0; i < 9; i++) d += ` L${i % 2 ? 9 : -15} ${mix(-180, -190 + 380 * cutTo, i / 8)}`; for (let i = 8; i >= 0; i--) d += ` L${i % 2 ? 22 : 4} ${mix(-180, -190 + 380 * cutTo, i / 8)}`; path(d + ' L18 -200Z', '#5d061c'); }, rot, s);
}
// Origin in the motor. The bar points along +x.
function chainsaw(x, y, s, rot, t) {
  layer(x + 5 * sin(t * 90), y + 4 * cos(t * 83), () => {
    path('M50 -44 H400 Q452 -44 452 0 Q452 44 400 44 H50Z', '#dfe6f2', C.ink, 13);
    for (let i = 0; i < 11; i++) { const u = 60 + (i * 34 + t * 1300) % 374; path(`M${u} -46 l12 -24 l14 24Z`, C.ink); path(`M${494 - u} 46 l-12 24 l-14 -24Z`, C.ink); }
    flat('−50 %', 246, 3, 54, C.red);
    path('M-150 -88 H26 Q66 -88 66 -48 V56 Q66 92 26 92 H-150 Q-186 92 -186 56 V-48 Q-186 -88 -150 -88Z', linear(-180, -90, 60, 90, '#ff9d1c', '#ff6a00'), C.ink, 14);
    box(-140, -44, 116, 90, 18, '#2b2f3d', C.ink, 9); oval(-82, 0, 28, 28, C.yellow, C.ink, 8);
  }, rot, s);
}
function glasses3d(tilt = 0, turn = 0) {
  onHead(() => { line('M-150 0 L-116 14 M160 0 L190 -20', C.ink, 20); box(-128, -28, 128, 96, 16, '#ff3048d8', C.ink, 13); box(34, -36, 128, 96, 16, '#29a8ffd8', C.ink, 13); line('M0 12 H34', C.ink, 16); line('M-104 -4 l30 -14 M58 -12 l30 -14', '#ffffffc0', 11); }, tilt, turn);
}
function popcorn(x, y, s, rot, t) {
  layer(x, y, () => {
    for (let i = 0; i < 15; i++) { const u = -92 + (i % 5) * 46, v = -92 - Math.floor(i / 5) * 32 + 6 * sin(t * 13 + i); oval(u, v, 32, 28, i % 3 ? '#fff6cf' : '#ffe07a', C.ink, 7); }
    path('M-124 -80 H124 L92 130 H-92Z', '#fffdf4', C.ink, 13);
    for (const u of [-80, 0, 80]) path(`M${u - 20} -74 H${u + 20} L${u * .76 + 14} 124 H${u * .76 - 14}Z`, C.red);
  }, rot, s);
}
const popped = (u, x, y, n = 30, o = {}) => spray(u, x, y, n, {seed: 31, speed: 1300, up: 900, life: 1.6, draw: i => oval(0, 0, 26, 23, i % 3 ? '#fff6cf' : '#ffe07a', C.ink, 6), ...o});
function seats(y, col = '#a80f2c') { for (let i = -1; i < 6; i++) { box(i * 232 - 40, y, 212, 420, 54, linear(0, y, 0, y + 300, '#e9213f', col), C.ink, 14); } }
turbo({score: 'turbo-0', build({at, duration}) {
  const split = at('hook', 4), what = at('what'), twelve = at('what', 4), half = at('what', 9), price = at('price'), cost = at('price', 2), pal = at('price', 8), back = at('back'), forty = at('back', 4), each = at('back', 10), trap = at('catch'), renew = at('catch', 3), fin = at('end'), bio = at('end', 6);
  const genres = [['ACTION', C.red], ['KRIM', '#2b2f3d'], ['DRAMA', C.violet], ['KOMEDIE', C.orange], ['GRØSS', '#0fae6b'], ['ROMANSE', '#ff4a98'], ['SCI-FI', C.blue], ['FAMILIE', '#12a0ad'], ['NORSK', C.wine], ['THRILLER', C.navy], ['ANIME', '#e5287d'], ['MUSIKK', '#7434e6']];
  return {
    captionY: 1560,
    captionHide: [[0, what], [fin, duration]],
    hits: [{t: .02, power: 40, flash: .8}, {t: split, power: 64, flash: .8}, {t: what, power: 14, flash: .4}, ...[0, .12, .24].map(d => ({t: twelve + d, power: 12})), {t: half, power: 48, flash: .6}, {t: price, power: 14, flash: .4}, {t: cost, power: 28}, {t: pal, power: 42, flash: .4}, {t: back, power: 14, flash: .4}, {t: forty, power: 32}, {t: each, power: 54, flash: .6}, {t: trap, power: 20, flash: .4}, {t: renew, power: 26}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'saw', 1.3], [split - .55, 'saw', 1], [split, 'punch', 1.2], [split + .02, 'boom', .8], ...[0, .1, .2, .3].map(d => [twelve + d, 'pop', .8]), [half, 'saw', .7], [half, 'punch', 1.1], [price, 'swing', .6], [cost, 'punch', .9], [pal, 'boing', .9], [pal + .05, 'ding', .8], [back, 'swing', .7], [forty, 'kaching', .8], [each, 'coins', 1.2], [each, 'punch', 1], [trap, 'bell', 1], [renew, 'click', 1], [fin, 'pop', 1], [fin + .1, 'swing', .8], [bio, 'pop', 1]],
    camera: t => t < what ? {zoom: 1.02 + .16 * exp(-7 * t) + .05 * ease(t, 0, split), rot: .01 * sin(t * 31)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'red', {y: 1200, speed: .5});
          const k = mix(.36, 1, ease(t, -.3, split)), u = t - split, gone = u > 0, open = gone ? 250 * (1 - exp(-7 * u)) : 0;
          kinobillett(540, 1350 + 60 * open / 250, 1.14, 0, {gap: open, cutTo: k});
          const y = 856 + (gone ? min(70, 900 * u * u) : 0), shake = gone ? 0 : 7 * sin(t * 80), motor = mix(930, 1070, k);
          hero({t, x: 540 + shake, y, s: .92, tilt: gone ? .05 * sin(t * 9) : .04 * sin(t * 60), bulge: gone ? 0 : 1, wink: pulse(t, split + .35, .14), feet: gone ? [[-150, 300, -.3], [150, 300, .3]] : [[-96, 306, -.1], [96, 306, .1]], left: [-128, (motor - y) / .92 - 30, .3], right: [128, (motor - y) / .92 - 60, -.3]});
          chainsaw(540 + shake, motor, .92, PI / 2, t);
          paw(424 + shake, motor - 34, .5, .96); paw(656 + shake, motor - 62, -.5, .96);
          if (!gone) for (let i = 0; i < 3; i++) { const v = (t * 4 + i / 3) % 1; spray(v * .5, 540, mix(1180, 1530, k), 12, {seed: 5 + i * 20 + Math.floor(t * 4 + i / 3), speed: 1100, up: 500, life: .55, draw: j => box(-13, -9, 26, 18, 3, j % 2 ? C.yellow : C.paper, C.ink, 4)}); }
          else { bang(u, 540, 1340, 330); popped(u, 540, 1290, 34); }
          vignette(.45);
        }],
        [what, () => {
          // Twelve films, then all of them at half price.
          const cheap = t > half; stage(t, cheap ? 'green' : 'violet', {floor: 1500});
          genres.forEach(([name, col], i) => {
            const on = what + .06 + i * (twelve + .25 - what) / 12, x = 168 + (i % 4) * 248, y = 700 + Math.floor(i / 4) * 216;
            if (t < on) return;
            layer(x, y, () => { box(-104, -84, 220, 184, 20, '#02051255'); box(-112, -94, 220, 184, 20, col, C.ink, 11); star(-2, -30, 40, '#ffffff55', i); flat(name, -2, 44, 42, '#fff', {width: 188}); if (cheap) layer(0, -6, () => { box(-92, -42, 184, 84, 14, C.yellow, C.ink, 10); flat('−50 %', 0, 3, 58, C.red); }, -.14, 1 + .8 * exp(-12 * max(0, t - half - i * .02))); }, .03 * sin(i * 5 + t * 5), spring(t - on + .04, 18, 8));
          });
          const munch = abs(sin(t * 10)), tilt = .05 * sin(t * 7);
          hero({t, x: 540, y: 1430, s: .58, tilt, bulge: cheap && t < half + .5 ? 1 : 0, feet: null, left: [-190, 20 - 70 * munch, -.4], right: [170, 60, .3], front: () => glasses3d(tilt)});
          popcorn(676, 1480, .82, .1, t);
          vignette(.4);
        }],
        [price, () => {
          // The same seats, one of them free.
          const two = t > pal; stage(t, two ? 'green' : 'blue', {floor: 0});
          seats(1240);
          const a = .05 * sin(t * 6), b = .06 * sin(t * 7 + 1), jump = two ? 60 * exp(-5 * (t - pal)) * abs(sin((t - pal) * 14)) : 0;
          hero({t, x: 290, y: 1200, s: .88, tilt: a, turn: .2, look: .6, wink: pulse(t, cost + .45, .16), feet: null, left: [-150, 120, -.2], right: [170, 40 + 20 * sin(t * 8), .3], front: () => glasses3d(a, .2)});
          if (two) hero({t, x: 790, y: 1200 + 520 * (1 - rise(t, pal, 16, 8)) - jump, s: .88, tilt: b, turn: -.2, feet: null, ...cheer(t, 150, 206), front: () => glasses3d(b, -.2)});
          box(-200, 1340, 1480, 700, 0, '#6d0a22', C.ink, 14); line('M-200 1372 H1280', '#e9213f', 14);
          if (t > cost - .04) card(290, 740, 420, 236, () => { flat('DU', 0, -62, 56, '#4b5670', {weight: 800}); flat('179 kr', 0, 34, 116, C.ink, {width: 370}); }, {s: rise(t, cost), rot: -.03});
          if (!two) card(790, 740, 420, 236, () => { flat('LEDIG', 0, -62, 56, '#4b5670', {weight: 800}); flat('?', 0, 38, 140, '#9fb0cc'); }, {s: rise(t, price + .1), rot: .03});
          if (two) { card(790, 740, 420, 236, () => { flat('EN VENN', 0, -62, 56, C.deep, {weight: 800}); flat('0 kr', 0, 34, 128, C.ink, {width: 370}); }, {s: rise(t, pal), rot: .03, fill: C.mint}); party(t - pal, 790, 900); }
          vignette(.4);
        }],
        [back, () => {
          const won = t > each; stage(t, won ? 'orange' : 'violet');
          const inn = rise(t, back);
          popcorn(560, 1240 + 500 * (1 - inn), 2.1 * (1 + .1 * thud(t, forty) + .12 * thud(t, each)), .03 * sin(t * 7), t);
          const tilt = .06 * sin(t * 7);
          hero({t, x: 250, y: 1180 + 500 * (1 - inn), s: .86, tilt, turn: .3, look: .8, bulge: won && t < each + .45 ? 1 : 0, wink: pulse(t, each + .7, .16), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [230, -60, .4]});
          if (t > forty) { coins(t - forty, 600, 1040, 22); if (!won) { popped(t - forty, 600, 1040, 16); } }
          if (won) for (let i = 0; i < 3; i++) coins(t - each - i * .2, 600, 1040, 26, {seed: 77 + i * 7});
          vignette();
        }],
        [trap, () => {
          stage(t, 'night', {speed: .15});
          const on = t > renew, ring = sin(t * 50) * exp(-3 * ((t - trap) % .6)) * .1;
          phone(690, 1060 + 500 * (1 - rise(t, trap)), .92, .05 + ring, () => {
            box(-254, -406, 508, 200, 0, C.red); flat('Kinoklubben', 0, -282, 66, '#fff', {width: 420});
            flat('Fornyes', 0, -110, 78, C.ink); flat('hvert år', 0, -30, 78, C.ink);
            box(-120, 60, 240, 116, 58, on ? C.green : '#b9c4da', C.ink, 12); oval(on ? 62 : -62, 118, 46, 46, '#fff', C.ink, 9); flat(on ? 'PÅ' : 'AV', on ? -40 : 44, 121, 50, on ? '#fff' : C.ink);
            flat('179 kr', 0, 290, 88, C.red);
          });
          hero({t, x: 262, y: 1170, s: .88, tilt: .05 * sin(t * 8), turn: .3, look: .8, bulge: on ? 1 : 0, feet: stand(), left: [-170, 100, -.2], right: [230, -90 + 14 * sin(t * 12), .5]});
          vignette(.5);
        }],
        [fin, () => {
          stage(t, 'red', {floor: 0, speed: .5});
          seats(1250);
          const inn = 400 * (1 - rise(t, fin, 14, 7)), hop = 20 * abs(sin(t * 6.4)), a = .06 * sin(t * 6.4), b = -.06 * sin(t * 6.4 + .6);
          hero({t, x: 290, y: 1170 - hop + inn, s: .96, tilt: a, turn: .2, feet: null, left: [-216, -190 + 24 * sin(t * 13), -1], right: [180, 60, .3], front: () => glasses3d(a, .2)});
          hero({t, x: 790, y: 1190 - 20 * abs(cos(t * 6.4)) + inn, s: .92, tilt: b, turn: -.2, wink: pulse(t, fin + .7, .18), feet: null, left: [-180, 60, -.3], right: [216, -190 - 24 * sin(t * 13), 1]});
          popcorn(540, 1330 + inn, 1.2, .04 * sin(t * 8), t);
          box(-200, 1450, 1480, 600, 0, '#6d0a22', C.ink, 14); line('M-200 1482 H1280', '#e9213f', 14);
          popped((t - fin) % 1.7, 540, 1180, 22);
          vignette(.45);
        }],
      ]);
    },
    overlay(t) {
      ad('Kinoklubben');
      cut(t, [
        [-1, () => { slam(t, -.4, 'KINO TIL', 540, 326, 130); slam(t, t < split ? -.35 : split, 'HALV PRIS!', 540, 462, 164, {fill: C.yellow, rot: -.02}); }],
        [what, () => { if (t < half) slam(t, t < twelve ? what : twelve, 'MINST 12 FILMER', 540, 370, 118); else { slam(t, half, 'HALV PRIS', 540, 350, 168, {fill: C.yellow, rot: -.02}); slam(t, half + .15, 'på hver av dem', 540, 478, 76); } note('Utvalgte filmer i løpet av året, hver film én gang'); }],
        [price, () => { slam(t, price, t > pal ? 'VENNEN ER GRATIS' : 'ET HELT ÅR', 540, 380, 112, {fill: t > pal ? C.yellow : C.paper}); note('Gratis for vennen det første året · for nye medlemmer'); }],
        [back, () => { if (t < each) slam(t, t < forty ? back : forty, t < forty ? 'OG SÅ TIL' : '+ 40 KR TILBAKE', 540, 380, 122, {fill: t < forty ? C.paper : C.yellow}); else { slam(t, each, '69,50 KR', 540, 350, 184, {fill: C.yellow, rot: -.02}); slam(t, each + .15, 'på hver det første året', 540, 488, 72); } note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [trap, () => { slam(t, trap, 'HUSK!', 540, 350, 170, {fill: C.yellow}); slam(t, t < renew ? trap + .1 : renew, 'SI OPP I TIDE', 540, 486, 96); }],
        [fin, () => outro(t, fin, bio, 'FINN EN KINOVENN', 'to for prisen av én', {size: 104, small: 76})],
      ]);
    },
  };
}});
