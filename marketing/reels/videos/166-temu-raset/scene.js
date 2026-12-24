// 166 · A parcel avalanche. The rates are NettBonus' own (script.json).
const ESKER = ['#d59a5b', '#e8b173', '#c98543', '#f0c48a'];
function eske(x, y, s, rot, i = 0, face = 0, t = 0) {
  layer(x, y, () => {
    box(-112, -92, 240, 200, 14, '#02051240'); box(-120, -100, 240, 200, 14, ESKER[i % 4], C.ink, 13); box(-24, -100, 48, 200, 0, i % 3 ? '#ffe2ae' : C.red, C.ink, 8);
    if (face) { eyes(0, -14, 46, 28, sin(t * 4 + i)); path('M-26 40 Q0 70 26 40', null, C.ink, 10); } else { box(-100, 30, 66, 50, 6, '#fff', C.ink, 7); line('M-88 46 h42 M-88 62 h28', C.ink, 6); }
  }, rot, s);
}
// A phone holder with nothing to hold.
function holder(x, y, s, t, i) {
  layer(x, y, () => {
    const c = confettiColors[i % 6]; oval(0, 118, 96, 26, '#1b2140', C.ink, 11); line('M0 110 V10', C.ink, 40); line('M0 110 V10', c, 20);
    box(-84, -130, 168, 150, 24, c, C.ink, 13); for (const m of [-1, 1]) path(`M${m * 84} -110 H${m * 116} V20 H${m * 84}`, null, C.ink, 26); line('M-60 20 H60', C.ink, 22); eyes(0, -70, 36, 24, .8 * sin(t * 3 + i)); path('M-20 -14 Q0 -30 20 -14', null, C.ink, 9);
  }, .05 * sin(t * 9 + i), s);
}
function haug(t, top, n = 44, seed = 1) { for (let i = 0; i < n; i++) { const r = Math.floor(i / 6), x = (i % 6) * 206 - 10 + 70 * hash(seed + i), y = top + r * 138 + 60 * hash(seed + i + 50); eske(x, y + 6 * sin(t * 9 + i), .92, .5 * (hash(seed + i * 3) - .5) + .02 * sin(t * 11 + i), i, i % 5 === 2, t); } }
turbo({score: 'turbo-2', build({at, duration}) {
  const one = at('hook', 5), temu = at('hook', 8), why = at('why'), ten = at('why', 3), none = at('why', 6), cash = at('cash'), pct = at('cash', 7), sum = at('sum'), got = at('sum', 6), old = at('old'), five = at('old', 7), tip = at('tip'), all = at('tip', 8), fin = at('end'), bio = at('end', 3);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 40, flash: .8}, {t: one, power: 34}, {t: temu, power: 70, flash: .6}, {t: why, power: 14, flash: .4}, {t: ten, power: 34}, {t: none, power: 50, flash: .4}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: old, power: 14, flash: .4}, {t: five, power: 34}, {t: tip, power: 14, flash: .4}, {t: all, power: 64, flash: .6}, {t: fin, power: 24, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'thunder', .9], [0, 'punch', 1], [.25, 'boing', .7], [.6, 'pop', .9], [.9, 'punch', .7], [one, 'pop', 1], [temu - .1, 'thunder', .8], [temu, 'punch', 1.4], [why, 'swing', .6], [ten, 'pop', 1], [ten + .15, 'pop', .9], [ten + .3, 'pop', .9], [none, 'horn', .8], [cash, 'whoosh', .9], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [sum, 'swing', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [old, 'swing', .6], [five, 'pop', 1.1], [tip, 'slide', .9], [all, 'punch', 1.4], [all + .05, 'bell', .9], [fin, 'boing', .9], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .14 * exp(-6 * t) + .1 * exp(-6 * abs(t - temu)), rot: .02 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The door gives way.
          stage(t, 'orange', {floor: 0}); const up = 250 * ease(t, .1, temu) + (t > temu ? 90 * rise(t, temu) : 0), top = 1330 - up;
          box(250, 610, 580, 900, 0, '#7a2f00', C.ink, 17); box(290, 650, 500, 860, 0, '#ffe9a0'); layer(250, 610, () => { box(0, 0, 560, 900, 8, C.red, C.ink, 17); for (const v of [60, 470]) box(70, v, 420, 340, 12, '#ff5f74', C.ink, 12); }, 0, .3 + .03 * sin(t * 30), 1);
          for (let i = 0; i < 16; i++) { const v = (t * 1.25 + i / 16) % 1; eske(540 + 640 * (hash(i + 7) - .5) * (.3 + v), 640 + 900 * v * v, .5 + .5 * v, 6 * v + i, i, i % 4 === 1, t); }
          haug(t, top + 60, 24, 3);
          hero({t, x: 540, y: top - 20, s: .98, bulge: 1, look: .8 * sin(t * 9), tilt: .12 * sin(t * 13), rot: .05 * sin(t * 7), feet: null, left: [-232, -190 + 60 * sin(t * 17), -1], right: [232, -190 - 60 * sin(t * 17), 1]});
          haug(t, top + 190, 40, 90); bang(t - temu, 540, 1420, 420, C.yellow, .3); vignette(.4);
        }],
        [why, () => {
          // Ten holders, zero phones.
          stage(t, 'teal', {floor: 1490}); const n = t < ten ? 0 : min(10, 1 + Math.floor((t - ten) / .05));
          for (const v of [1000, 1370]) box(400, v, 660, 40, 8, '#a4561c', C.ink, 13);
          for (let i = 0; i < 10; i++) if (i < n) holder(452 + (i % 5) * 129, (i < 5 ? 896 : 1266), .7 * rise(t, ten + i * .05), t, i);
          hero({t, x: 185, y: 1190, s: .84, turn: .3, look: .8, bulge: t > none ? 1 : 0, tilt: .08 * sin(t * 8), feet: stand(), left: [-160, 80, -.2], right: t > none ? [160, -190, .4] : [180, 30, .3]});
          if (t > none - .05) { layer(330, 1000, () => { ctx.save(); ctx.setLineDash([22, 18]); box(-62, -110, 124, 220, 24, '#ffffff30', '#fff', 11); ctx.restore(); flat('?', 0, 4, 130, '#fff'); }, .06 * sin(t * 8), rise(t, none)); }
          vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, cash));
          parcel(715, 1450 + inn, .9, won ? rise(t, pct) : .1 * abs(sin(t * 20)));
          if (won) { coins(t - pct, 715, 1180, 40); coins(t - pct - .3, 715, 1180, 26, {seed: 31}); badge(715, 860, 246 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('15 %', 0, -22, 176, C.ink, {width: 420}); flat('tilbake', 0, 88, 72, C.ink); }); }
          else card(715, 860, 470, 180, () => flat('Ny kunde?', 0, 4, 92, C.ink, {width: 420}), {s: rise(t, cash), rot: -.04});
          hero({t, x: 190, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 208) : {left: [-160, 80, -.2], right: [220, 0, .4]})}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490});
          row(t, sum, 715, 850, 'Du handler for', '500 kr', {w: 610, size: 134}); row(t, got, 715, 1130, 'Du får tilbake', '75 kr', {on: true, w: 610, size: 150});
          hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]})}); coins(t - got, 715, 1100, 36); vignette(.35);
        }],
        [old, () => {
          stage(t, 'pink', {floor: 1490});
          row(t, old, 715, 850, 'Ny kunde', '15 %', {w: 610, size: 134}); row(t, five, 715, 1130, 'Handlet der før', '5 %', {on: true, w: 610, size: 150}); eske(850, 1390, .8, .06 * sin(t * 6), 1, 1, t); eske(620, 1400, .62, -.1, 2, 1, t);
          hero({t, x: 190, y: 1190, s: .85, turn: .3, look: .7, tilt: .06 * sin(t * 8), wink: pulse(t, five + .1, .16), feet: stand(), left: [-160, 80, -.2], right: [215, 60, .4]}); vignette(.35);
        }],
        [tip, () => {
          // Put it back.
          const won = t > all; stage(t, won ? 'green' : 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, tip));
          for (let i = 0; i < 7; i++) { const v = (t * 1.1 + i / 7) % 1; eske(640 + 420 * v, 1230 - 620 * v + 520 * v * v + inn, .56 * (1 - .4 * v), 5 * v + i, i, i % 2, t); }
          layer(620, 1330 + inn, () => { path('M-230 -150 H230 L180 60 H-180Z', '#dfe6f2', C.ink, 15); for (const m of [-120, -40, 40, 120]) line(`M${m * 1.2} -140 L${m} 50`, C.ink, 9); line('M-206 -76 H206 M-196 -10 H196', C.ink, 9); line('M-230 -150 L-310 -190', C.ink, 26); for (const m of [-120, 120]) oval(m, 120, 38, 38, '#1b2140', C.ink, 13); line('M-180 60 L-120 100 M180 60 L120 100', C.ink, 15); });
          hero({t, x: 215, y: 1180 + inn, s: .88, turn: .4, look: .8, tilt: .06 * sin(t * 9), wink: pulse(t, all + .4, .18), feet: stand(), left: [120, 20, .2], right: won ? [190, -190, .5] : [250, -40 - 60 * abs(sin(t * 9)), .5]});
          if (won) stamp(t, all, '100 % SPART', 650, 780, 118, {col: C.green, bg: '#eafff4', rot: -.06, width: 660}); if (won) party(t - all, 640, 1000); vignette(.35);
        }],
        [fin, () => {
          // One parcel. Just the one.
          stage(t, 'orange', {floor: 1490}); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 18 * abs(sin(t * 5.9));
          hero({t, x: 540, y: 1140 + inn - hop, s: 1.02, tilt: .06 * sin(t * 5.9), wink: pulse(t, fin + .7, .2), feet: stand(), left: [-150, 110, -.2], right: [150, 110, .2], front: () => layer(0, 170, () => eske(0, 0, 1.2, .04 * sin(t * 6), 1, 1, t))});
          pill('1 stk. holder', 540, 1500 + inn * .4, 44, {bg: C.mint}); party(t - fin, 540, 1100); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Temu via NettBonus');
      cut(t, [
        [-1, () => { slam(t, -.4, t > temu ? 'TEMU-RAS!' : 'HJELP!', 540, 356, 190, {fill: C.yellow, rot: -.03}); slam(t, one - .1, 'Jeg skulle ha én ting', 540, 500, 82); }],
        [why, () => { slam(t, why, '10 HOLDERE', 540, 370, 150, {fill: C.yellow}); slam(t, none, '0 mobiler', 540, 510, 118); }],
        [cash, () => { slam(t, cash, 'NY PÅ TEMU?', 540, 370, 136, {fill: C.yellow}); slam(t, pct, '15 % tilbake', 540, 498, 100); note('Via NettBonus, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 130, {fill: C.yellow}); slam(t, got, '75 kr til deg', 540, 510, 96); note('Ny kunde. Ikke av frakt og avgifter'); }],
        [old, () => { slam(t, old, 'GAMMEL KUNDE?', 540, 380, 124, {fill: C.yellow}); slam(t, five, 'Fortsatt 5 %', 540, 506, 96); note('Via NettBonus, når kjøpet er godkjent'); }],
        [tip, () => { slam(t, tip, 'LEGG DET TILBAKE', 540, 380, 116, {fill: C.yellow}); slam(t, all, 'Det billigste er ingenting', 540, 500, 70); }],
        [fin, () => outro(t, fin, bio, 'ÉN TING. ÉN!', 'Og pengene tilbake', {size: 138, small: 80})],
      ]);
    },
  };
}});
