// 181 · A teenager finds Sephora. Rates are NettBonus' own (script.json).
function lomme(x, y, s, rot, t, {scared = 0, legs = 0, hurt = 0, happy = 0, open = 0} = {}) {
  layer(x, y, () => {
    if (legs) for (const o of [0, PI]) { const p = t * 21 + o, x0 = o ? 56 : -56; line(`M${x0} 110 L${x0 + 58 * cos(p)} ${196 - 40 * max(0, sin(p))}`, C.ink, 22); oval(x0 + 14 + 58 * cos(p), 202 - 40 * max(0, sin(p)), 36, 20, '#fff', C.ink, 10); }
    if (open) { for (const [i, c] of ['#7fd8a0', '#9cc6ff', '#ffc27a'].entries()) box(-150 + i * 34, -190 + i * 18, 230, 120, 10, c, C.ink, 10); }
    box(-196, -120, 392, 240, 34, '#a4561c', C.ink, 16); ctx.save(); ctx.setLineDash([20, 16]); path('M-168 -92 H168 V92 H-168Z', null, '#ffc27a', 7); ctx.restore(); path('M196 -44 H110 Q70 -44 70 0 Q70 44 110 44 H196Z', '#7a3a14', C.ink, 13); oval(122, 0, 18, 18, C.yellow, C.ink, 8);
    eyes(-50, -24, 56, scared ? 42 : 36, .3 * sin(t * 6), {shut: happy ? 1 : 0}); path(happy ? 'M-92 34 Q-50 82 -8 34Z' : scared ? 'M-80 66 Q-50 20 -20 66Z' : 'M-74 50 Q-50 34 -26 50', happy || scared ? C.wine : null, C.ink, 10);
    if (hurt) { layer(-150, -96, () => { box(-62, -22, 124, 44, 20, '#ffe2ae', C.ink, 9); for (const m of [-14, 0, 14]) oval(m, 0, 4, 4, '#a86b30'); }, -.6); layer(60, -120, () => { box(-120, -24, 240, 48, 8, '#fff', C.ink, 9); line('M-60 -20 V20 M0 -20 V20 M60 -20 V20', '#c9d2e6', 6); }, .04); }
  }, rot, s);
}
const FARGER = ['#e9213f', '#ff4a98', '#8c0c28', '#7434e6', '#ff8a00', '#12a0ad'];
function stift(x, y, s, rot, i, t, {face = 1, look = 0} = {}) { layer(x, y, () => { path('M-44 -90 V-190 Q-40 -250 44 -214 V-90Z', FARGER[i % 6], C.ink, 12); line('M-22 -110 V-190', '#ffffff80', 10); box(-54, -100, 108, 60, 8, C.yellow, C.ink, 12); box(-68, -44, 136, 180, 14, '#1b2140', C.ink, 13); if (face) { eyes(0, 22, 30, 21, look); path('M-20 60 Q0 88 20 60', null, '#fff', 8); } }, rot, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const teen = at('hook', 2), seph = at('hook', 5), why = at('why'), one = at('why', 3), many = at('why', 8), cash = at('cash'), pct = at('cash', 7), rest = at('rest'), three = at('rest', 6), sum = at('sum'), got = at('sum', 7), fin = at('end'), alive = at('end', 1), bio = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .8}, {t: teen, power: 40, flash: .3}, {t: seph, power: 70, flash: .6}, {t: why, power: 14, flash: .4}, {t: one, power: 30}, {t: many, power: 64, flash: .5}, {t: cash, power: 14, flash: .4}, {t: pct, power: 60, flash: .6}, {t: rest, power: 14, flash: .4}, {t: three, power: 44, flash: .4}, {t: sum, power: 14, flash: .4}, {t: got, power: 56, flash: .5}, {t: fin, power: 24, flash: .5}, {t: alive, power: 34}, {t: bio, power: 14}],
    sfx: [[0, 'horn', 1.1], [0, 'whoosh', 1], [.5, 'horn', .6], [teen, 'buzz', .9], [seph, 'thunder', .9], [seph, 'boom', .9], [why, 'swing', .6], [one, 'pop', 1.2], ...[0, 1, 2, 3, 4].map(i => [mix(one, many, .5 + i * .1), 'pop', .8]), [many, 'punch', 1.1], [many + .04, 'pop', 1.2], [cash, 'swing', .6], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [rest, 'swing', .6], [three, 'ding', 1.1], [sum, 'swing', .6], [got, 'kaching', 1.1], [got, 'punch', .8], [fin, 'boing', .9], [alive, 'bell', .9], [bio, 'ding', .9]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - seph)), rot: .02 * sin(t * 9)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Evacuate the savings.
          stage(t, sin(t * 18) > 0 ? 'red' : 'pink', {floor: 1490, speed: .8}); speedLines(t, .45, {x: 520, y: 1000, hole: 560});
          for (const m of [90, 990]) { box(m - 70, 580, 140, 40, 8, '#39435f', C.ink, 11); path(`M${m - 56} 580 Q${m - 56} 486 ${m} 486 Q${m + 56} 486 ${m + 56} 580Z`, C.red, C.ink, 12); layer(m, 540, () => path('M0 0 L-300 -120 L-300 120Z M0 0 L300 -120 L300 120Z', '#ffd83b38'), t * 9); }
          const hop = 24 * abs(sin(t * 15)); if (t > teen) for (let i = 0; i < 6; i++) stift(80 + 190 * i, mix(-300, 1560, ((t - teen) * .9 + hash(i)) % 1), .7, t * 3 + i, i, t, {face: 0});
          hero({t, x: 520, y: 1222 - hop, s: 1.02, bulge: 1, look: .5 * sin(t * 6), tilt: .07 * sin(t * 15), rot: .05, feet: run(t, 17), left: [-196, -372, -.3], right: [214, -372, .3]});
          lomme(540, 752 - hop, 1.08, .06 * sin(t * 22), t, {scared: 1, open: 1}); paw(326, 842 - hop, .3, 1.02); paw(740, 842 - hop, -.3, 1.02); vignette(.4);
        }],
        [why, () => {
          // It started small.
          const n = t < one ? 0 : t < many ? 1 + Math.floor(clamp((t - at('why', 5)) / (many - at('why', 5))) * 11.9) : 13, all = t > many; stage(t, all ? 'orange' : 'violet', {floor: 1490});
          for (let i = 0; i < n; i++) { const r = i < 4 ? 0 : i < 9 ? 1 : 2, c = i < 4 ? i : i < 9 ? i - 4 : i - 9, w = r === 1 ? 5 : 4; const a = i === 0 ? one : 0; stift(n === 1 ? 735 : 735 + (c - (w - 1) / 2) * 138, (n === 1 ? 1240 : 1340 - r * 252) - (all ? 22 * abs(sin(t * 9 + i)) : 0), (n === 1 ? 1.5 : .84) * (a ? rise(t, a) : 1), .05 * sin(t * 8 + i), i, t, {look: -.7}); }
          hero({t, x: 170, y: 1190, s: .8, turn: .4, look: .9, bulge: all ? 1 : 0, tilt: -.05 + .06 * sin(t * 9), feet: stand(), left: all ? [-206, -150, -.7] : [-160, 80, -.2], right: all ? [212, -170, .7] : [206, 0, .4]}); vignette(.35);
        }],
        [cash, () => {
          const won = t > pct; stage(t, won ? 'green' : 'pink', {floor: 1490}); const inn = 500 * (1 - rise(t, cash)); for (let i = 0; i < 3; i++) stift(560 + i * 176, 1340 + inn - (won ? 34 * abs(sin(t * 8 + i)) : 0), .92, .05 * sin(t * 7 + i), i, t, {look: -.4});
          if (won) { badge(735, 850, 250 * rise(t, pct), .05 * sin(t * 4), C.yellow, () => { flat('10 %', 0, -28, 176, C.ink, {width: 410}); flat('tilbake', 0, 90, 72, C.ink); }); coins(t - pct, 735, 1050, 38); }
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < pct + .5 ? 1 : 0, wink: pulse(t, pct + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [214, 10, .4]})}); vignette(.35);
        }],
        [rest, () => {
          stage(t, 'teal', {floor: 1490}); row(t, rest, 715, 850, 'Sephora Collection', '10 %', {on: true, w: 610, size: 146}); row(t, three, 715, 1130, 'Alle andre merker', '3,3 %', {w: 610, size: 124}); hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, three + .4, .18), feet: stand(), left: [-160, 80, -.2], right: [204, t > three ? 20 : -180, .4]}); vignette(.35);
        }],
        [sum, () => {
          stage(t, 'blue', {floor: 1490}); row(t, sum, 715, 850, 'Dere handler for', '500 kr', {w: 610, size: 124}); row(t, got, 715, 1130, 'Dere får tilbake', '50 kr', {on: true, w: 610, size: 146}); hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > got && t < got + .5 ? 1 : 0, feet: stand(), ...(t > got ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]})}); coins(t - got, 715, 1100, 34); vignette(.35);
        }],
        [fin, () => {
          // Stable condition.
          stage(t, 'sky', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)); layer(690, 1400 + inn, () => { for (const m of [-300, 300]) line(`M${m} -260 V80`, C.ink, 30); box(-300, -110, 600, 120, 16, '#c9d2e6', C.ink, 15); box(-280, -170, 560, 90, 30, '#fff', C.ink, 14); box(-268, -236, 170, 100, 30, '#dff4ff', C.ink, 12); });
          lomme(700, 1090 + inn - 14 * abs(sin(t * 5.9)), .92, .03 * sin(t * 5), t, {hurt: 1, happy: 1}); path('M120 1480 h0', null); box(560, 1236 + inn, 420, 110, 40, C.blue, C.ink, 14);
          card(850, 720 + inn, 330, 180, () => { const d = 'M-140 10 H-70 L-46 -50 L-14 56 L16 -20 L36 10 H140'; line(d, C.ink, 22); line(d, C.mint, 11); }, {fill: '#10172e'});
          hero({t, x: 235, y: 1165 + inn, s: .95, look: .7, tilt: .07 * sin(t * 5.9), wink: pulse(t, alive + .6, .2), feet: stand(), ...(t > alive ? cheer(t, 200, 212) : {left: [-160, 80, -.2], right: [200, 0, .4]}), front: () => onHead(() => { path('M-116 -96 L-92 -216 H118 L146 -96 Q14 -140 -116 -96Z', '#fff', C.ink, 12); line('M14 -196 V-136 M-16 -166 H44', C.red, 20); }, .07 * sin(t * 5.9))}); party(t - alive, 540, 1100); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Sephora via NettBonus');
      cut(t, [
        [-1, () => { slam(t, -.4, 'GJEM LOMMEBOKA!', 540, 356, 118, {fill: C.yellow, rot: -.02}); slam(t, teen, 'Tenåringen fant Sephora', 540, 480, 78); }],
        [why, () => { slam(t, t < many ? why : many, t < many ? 'ÉN LEPPESTIFT' : 'TRETTEN!', 540, 370, t < many ? 124 : 180, {fill: C.yellow}); if (t > many) slam(t, many + .12, 'på en halvtime', 540, 514, 84); }],
        [cash, () => { slam(t, cash, 'SEPHORA COLLECTION', 540, 370, 96, {fill: C.yellow}); slam(t, pct, '10 % tilbake', 540, 490, 96); note('Via NettBonus, når kjøpet er godkjent'); }],
        [rest, () => { slam(t, rest, 'OG RESTEN?', 540, 380, 144, {fill: C.yellow}); slam(t, three, '3,3 % tilbake', 540, 508, 88); note('Via NettBonus, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'REGN MED MEG', 540, 380, 128, {fill: C.yellow}); slam(t, got, '50 kr til dere', 540, 506, 88); note('Sephora Collection. Ikke av frakt og avgifter'); }],
        [fin, () => outro(t, fin, bio, 'DEN OVERLEVDE!', 'Lommeboka er stabil', {size: 118, small: 80})],
      ]);
    },
  };
}});
