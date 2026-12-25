// 184 · Who pays for cashback? How it works, the waiting time and the 50 kr terms are in script.json.
const fedora = tilt => onHead(() => { path('M-120 -90 Q-108 -250 -34 -262 Q20 -226 74 -262 Q146 -248 154 -90Z', '#a86b30', C.ink, 14); path('M-122 -120 H154 L154 -74 H-122Z', '#1b2140', C.ink, 9); path('M-226 -56 Q16 -132 256 -56 Q230 -10 16 -34 Q-196 -10 -226 -56Z', '#a86b30', C.ink, 14); }, tilt);
const frakk = () => { path('M-126 26 Q-150 150 -166 262 Q0 286 166 262 Q150 150 126 26 L70 34 L4 128 L-62 34Z', '#c08a4a', C.ink, 13); line('M4 128 V270', C.ink, 9); path('M-126 26 L-62 34 L4 128 L-46 116 L-74 138Z M126 26 L70 34 L4 128 L54 116 L82 138Z', '#a86b30', C.ink, 10); box(-158, 176, 318, 34, 8, '#7a3a14', C.ink, 10); box(-22, 168, 54, 50, 8, C.yellow, C.ink, 9); for (const [x, y] of [[-44, 152], [54, 152], [-48, 238], [58, 238]]) oval(x, y, 9, 9, C.ink); };
function seddel(x, y, s, rot) { layer(x, y, () => { box(-120, -62, 240, 124, 12, '#7fd8a0', C.ink, 11); box(-98, -42, 196, 84, 6, null, '#2b8a56', 6); oval(0, 0, 32, 32, '#d8ffe6', C.ink, 8); flat('kr', 0, 2, 36, C.ink); }, rot, s); }
function sjapp(x, y, s, t, text, col = C.blue, look = 0) { layer(x, y, () => { box(-230, -300, 460, 300, 16, '#fff', C.ink, 15); for (let i = 0; i < 6; i++) path(`M${-256 + i * 85.4} -330 h85.4 v66 a42.7 38 0 0 1 -85.4 0Z`, i % 2 ? '#fff' : col, C.ink, 11); box(-250, -420, 500, 96, 16, col, C.ink, 13); flat(text, 0, -372, 62, '#fff', {width: 450}); eyes(0, -150, 84, 46, look); path('M-44 -76 Q0 -30 44 -76Z', C.wine, C.ink, 10); }, .015 * sin(t * 7), s); }
function mynt(x, y, r, t, face = 1) { layer(x, y, () => { oval(8, 14, r, r, '#9a4a05', C.ink, 13); oval(0, 0, r, r, '#ffc933', C.ink, 13); oval(0, 0, r * .8, r * .8, null, '#e08a10', 11); if (face) layer(-r * .24, 0, () => { eyes(0, -r * .14, r * .32, r * .2, .4 * sin(t * 5)); path(`M${-r * .24} ${r * .28} Q0 ${r * .56} ${r * .24} ${r * .28}Z`, C.wine, C.ink, 9); }); }); }
function lup(x, y, s, rot) { layer(x, y, () => { line('M0 96 V240', C.ink, 48); line('M0 104 V232', '#a86b30', 26); oval(0, 0, 100, 100, '#dff4ff60', C.ink, 38); oval(0, 0, 100, 100, null, C.yellow, 18); path('M-60 -30 Q-46 -66 -10 -72', null, '#fff', 12); }, rot, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const money = at('hook', 3), scam = at('hook', 6), how = at('how'), shop = at('how', 1), pays = at('how', 2), split = at('split'), chop = at('split', 2), you = at('split', 6), price = at('price'), same = at('price', 2), zero = at('price', 5), wait = at('wait'), weeks = at('wait', 5), bonus = at('bonus'), fifty = at('bonus', 11), fin = at('end'), done = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560,
    captionHide: [[0, how], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: money, power: 34, flash: .3}, {t: scam, power: 60, flash: .5}, {t: how, power: 30, flash: .5}, {t: shop, power: 30}, {t: pays, power: 34, flash: .3}, {t: split, power: 14, flash: .4}, {t: chop, power: 76, flash: .6}, {t: you, power: 30}, {t: price, power: 14, flash: .4}, {t: same, power: 34}, {t: zero, power: 44, flash: .4}, {t: wait, power: 14, flash: .4}, {t: weeks, power: 40, flash: .3}, {t: bonus, power: 14, flash: .4}, {t: fifty, power: 66, flash: .7}, {t: fin, power: 24, flash: .5}, {t: done, power: 60, flash: .5}, {t: bio, power: 14}],
    sfx: [[0, 'thunder', .8], [0, 'boom', .6], [.3, 'slide', .8], [money, 'coins', .7], [scam - .04, 'scratch', .9], [scam, 'punch', 1], [how, 'horn', .8], [shop, 'pop', 1.1], [pays, 'kaching', 1], [split, 'swing', .8], [chop - .05, 'whoosh', 1], [chop, 'punch', 1.2], [chop + .02, 'bell', .8], [you, 'coins', 1], [price, 'swing', .6], [same, 'ding', 1], [zero, 'punch', .9], [zero, 'ding', .9], [wait, 'slide', .7], [wait + .4, 'click', 1.2], [wait + .8, 'click', 1.2], [wait + 1.2, 'click', 1.2], [weeks, 'bell', .8], [bonus, 'swing', .6], [fifty, 'kaching', 1.3], [fifty + .08, 'coins', 1], [fin, 'swing', .7], [done, 'punch', 1.2], [done, 'boom', .8], [bio, 'ding', .9]],
    camera: t => t < how ? {zoom: 1.03 + .16 * exp(-6 * t) + .1 * exp(-6 * abs(t - scam)) + .04 * ease(t, .3, scam), rot: .01 * sin(t * 4)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Free money from a sleeve.
          rays(t, '#0c1230', '#141d47', {y: 900, speed: .2}); path('M860 -260 L120 1760 H1600Z', linear(860, 0, 860, 1700, '#ffd86a70', '#ffd86a0c')); box(-60, 1490, 1200, 500, 0, '#0a0e22'); for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) box(660 + i * 130 - (r % 2) * 60, 640 + r * 78, 118, 66, 6, '#1a2350');
          const k = rise(t, -.22, 9, 8), y = 1000 + 10 * sin(t * 5); layer(mix(1400, 860, k), y, () => { path('M500 -110 L-20 -92 Q-60 0 -20 96 L500 130Z', '#1b2140', C.ink, 16); box(-46, -84, 62, 170, 20, '#fff', C.ink, 12); path('M-46 -58 Q-150 -84 -176 -30 L-182 10 Q-170 58 -46 60Z', '#8fa3c8', C.ink, 13); }, -.03 + .03 * sin(t * 6)); for (let i = 2; i >= 0; i--) seddel(mix(1160, 606 - i * 26, k), y - 60 - i * 34, 1.12, -.3 + i * .18 + .03 * sin(t * 9)); layer(mix(1400, 860, k), y, () => { for (const m of [-26, 14]) box(-190, m - 6, 80, 34, 17, '#8fa3c8', C.ink, 10); }, -.03 + .03 * sin(t * 6));
          const sus = t > scam - .1; hero({t, x: 280, y: 1140, s: 1.04, mad: sus ? 1 : 0, bulge: !sus && t > money ? 1 : 0, look: .8, turn: .4, tilt: .05 * sin(t * 7), feet: stand(), left: [-190, 60, -.4], right: [sus ? 156 : 190, sus ? 92 : 70 + 8 * sin(t * 20), .4], front: () => { frakk(); fedora(.05 * sin(t * 7)); if (sus) { lup(190, -100, .95, .2); paw(156, 92, .2, 1); } }}); if (sus) stamp(t, scam, 'SVINDEL?', 760, 740, 104, {rot: -.1, width: 460}); vignette(.55);
        }],
        [how, () => {
          // The shop pays for the customer.
          stage(t, 'blue', {floor: 1490}); const a = rise(t, shop), v = (t - pays) * 1.3; sjapp(790 + 700 * (1 - a), 1010, .95, t, 'BUTIKKEN', C.red, .4 * sin(t * 4)); if (v > 0) for (let i = 0; i < 4; i++) { const p = (v + i / 4) % 1; layer(640 + i * 96, mix(1000, 1180, p), () => coin(t * 7 + i, 50 * min(1, 9 * p))); }
          sjapp(790 + 700 * (1 - rise(t, how)), 1490, .95, t, 'SPAREBØRSEN', C.green, .4 * sin(t * 4 + 1));
          if (t > pays) layer(1020, 1018, () => { path('M-26 -70 H26 V20 H70 L0 100 L-70 20 H-26Z', C.yellow, C.ink, 13); }, 0, rise(t, pays) * (.66 + .05 * sin(t * 12)));
          hero({t, x: 240, y: 1180, s: .95, turn: .4, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, pays + .7, .18), feet: stand(), left: [-170, 60, -.3], right: [206, t > pays ? -150 : 20, .5], front: () => { frakk(); fedora(.06 * sin(t * 8)); }}); vignette(.35);
        }],
        [split, () => {
          // One coin, two pieces, and the big one is yours.
          const u = t - chop, cutd = u > 0; stage(t, cutd ? 'orange' : 'violet', {floor: 1490}); const gap = cutd ? 1 - exp(-7 * u) : 0; for (const m of [-1, 1]) { ctx.save(); layer(735 + m * 92 * gap, 1080 - 30 * gap * abs(sin(t * 7 + m)), () => { const p = new Path2D(m < 0 ? 'M-500 -500 H120 L60 500 H-500Z' : 'M120 -500 H500 V500 H60Z'); ctx.clip(p); mynt(0, 0, 236, t, m < 0 || !cutd); }, m * .1 * gap); ctx.restore(); }
          if (!cutd || u < .22) layer(mix(1060, 830, clamp((t - chop + .3) / .3)), mix(560, 1040, clamp((t - chop + .3) / .3) ** 2), () => { path('M-150 -30 H150 V80 Q0 130 -150 60Z', '#dfe7f7', C.ink, 13); box(146, -26, 170, 52, 16, '#7a3a14', C.ink, 12); }, mix(.9, .1, clamp((t - chop + .3) / .3))); bang(u, 830, 1080, 330, '#fff', .2);
          if (t > you) { pill('DEG', 600, 1430, 78, {bg: C.mint, s: rise(t, you)}); pill('DEM', 980, 1430, 50, {bg: C.paper, s: rise(t, you + .1)}); coins(u - .1, 735, 1080, 24); }
          hero({t, x: 180, y: 1190, s: .82, turn: .4, look: .9, tilt: .07 * sin(t * 8), bulge: cutd && u < .5 ? 1 : 0, feet: stand(), ...(cutd ? cheer(t, 195, 206) : {left: [-160, 80, -.2], right: [206, 0, .4]}), front: () => fedora(.07 * sin(t * 8))}); vignette(.35);
        }],
        [price, () => {
          stage(t, t > zero ? 'green' : 'teal', {floor: 1490}); row(t, same, 715, 850, 'Prisen i butikken', 'Vanlig pris', {w: 610, size: 92}); row(t, zero, 715, 1130, 'Å være medlem', '0 kr', {on: true, w: 610, size: 146});
          hero({t, x: 190, y: 1190, s: .85, turn: .2, look: .8, tilt: .07 * sin(t * 8), bulge: t > zero && t < zero + .4 ? 1 : 0, feet: stand(), ...(t > zero ? cheer(t, 215, 208) : {left: [-160, 80, -.2], right: [200, 20, .4]}), front: () => fedora(.07 * sin(t * 8))}); vignette(.35);
        }],
        [wait, () => {
          // Any day now.
          stage(t, 'night', {floor: 1490}); const g = ease(t, wait + .1, weeks); almanac(760, 1010, 1.05, .03 * sin(t * 4), 'UKER', t > weeks ? '4–8' : String(1 + Math.floor(3 * g))); ctx.save(); for (const r of [90, 170, 250, 330]) path(`M${1100 - r} 560 Q${1100 - r * .62} ${560 + r * .4} 1100 ${560 + r}`, null, '#ffffff80', 6); for (const [x, y] of [[-340, 0], [-300, 150], [-160, 290], [0, 340]]) line(`M1100 560 l${x} ${y}`, '#ffffff80', 6); ctx.restore(); layer(900, 700 + 40 * sin(t * 2.4), () => { line('M0 -170 V0', '#ffffffa0', 5); for (const m of [-1, 1]) for (const q of [-16, 4, 24]) line(`M0 0 q${m * 40} ${q - 30} ${m * 56} ${q + 14}`, C.ink, 7); oval(0, 0, 34, 30, '#39435f', C.ink, 9); eyes(0, -4, 13, 10, 0); });
          hero({t, x: 250, y: 1190, s: .95, turn: .2, look: .6, blink: .5 + .5 * sin(t * 2), tilt: .1 + .03 * sin(t * 3), feet: stand(), left: [-140, 110, -.1], right: [150, 60, -.2], front: () => { onHead(() => { const q = 60 + 250 * g; path(`M-76 104 Q-104 ${120 + q * .6} -20 ${120 + q} Q24 ${150 + q} 60 ${120 + q} Q134 ${120 + q * .6} 112 104 Q24 150 -76 104Z`, '#fff', C.ink, 12); for (const m of [-30, 20, 66]) line(`M${m} 140 q-10 ${q * .4} 4 ${q * .7}`, '#c9d2e6', 7); }, .1 + .03 * sin(t * 3)); fedora(.1 + .03 * sin(t * 3)); }}); vignette(.5);
        }],
        [bonus, () => {
          const won = t > fifty; stage(t, won ? 'pink' : 'violet', {floor: 1490}); const inn = 500 * (1 - rise(t, bonus)); if (won) { badge(735, 1010, 300 * rise(t, fifty), .05 * sin(t * 4), C.yellow, () => { flat('50 kr', 0, -34, 176, C.ink, {width: 480}); flat('ekstra', 0, 100, 84, C.ink); }); coins(t - fifty, 735, 1010, 44); } else phone(735, 1050 + inn, .9, .03 * sin(t * 6), () => { flat('NY?', 0, -230, 110, C.ink); box(-180, -110, 360, 110, 24, C.green, C.ink, 11); flat('Lenken vår', 0, -52, 54, '#fff', {width: 310}); box(-180, 40, 360, 110, 24, '#ff5b24', C.ink, 11); flat('Vipps', 0, 98, 62, '#fff', {width: 310}); });
          hero({t, x: 185, y: 1190 + inn, s: .85, turn: .3, look: .8, tilt: .07 * sin(t * 8), bulge: won && t < fifty + .5 ? 1 : 0, wink: pulse(t, fifty + .8, .18), feet: stand(), ...(won ? cheer(t, 200, 206) : {left: [-160, 80, -.2], right: [204, 10, .4]}), front: () => fedora(.07 * sin(t * 8))}); vignette(.35);
        }],
        [fin, () => {
          // Not guilty.
          stage(t, 'orange', {floor: 1490}); const inn = 500 * (1 - rise(t, fin)), ok = t > done; layer(745, 1060 + inn, () => { box(-250, -330, 500, 660, 18, '#e2b26a', C.ink, 16); box(-190, -290, 380, 560, 8, '#fff', C.ink, 11); flat('SAK 184', 0, -226, 72, C.ink, {width: 320}); for (const [i, l] of ['Butikken betaler', 'Du får din del', 'Vanlig pris'].entries()) { const y = -120 + i * 96; oval(-140, y, 24, 24, C.green, C.ink, 8); line(`M-150 ${y} l8 10 l14 -20`, '#fff', 7); flat(l, -102, y, 38, C.ink, {align: 'left', width: 270}); } }, .03 * sin(t * 3)); stamp(t, done, 'LØST!', 745, 1330, 130, {col: C.green, bg: '#eafff4', rot: -.1, width: 420});
          hero({t, x: 260, y: 1165 + inn, s: .98, turn: .2, look: .6, tilt: .06 * sin(t * 6), wink: pulse(t, done + .6, .2), feet: stand(), ...(ok ? cheer(t, 200, 212) : {left: [-180, 60, -.3], right: [190, 40, .4]}), front: () => { frakk(); fedora(.06 * sin(t * 6)); }}); party(t - done, 540, 1050); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'NOEN GIR MEG PENGER', 540, 356, 98, {fill: C.yellow, rot: -.02}); slam(t, scam, 'Er det svindel?', 540, 480, 94); }],
        [how, () => { slam(t, how, 'NEI!', 540, 352, 180, {fill: C.yellow}); slam(t, pays, 'Butikken betaler', 540, 494, 88); }],
        [split, () => { slam(t, split, 'PENGENE DELES', 540, 370, 128, {fill: C.yellow}); slam(t, you, 'med deg', 540, 498, 100); }],
        [price, () => { slam(t, price, 'HVA KOSTER DET?', 540, 370, 118, {fill: C.yellow}); slam(t, zero, 'Ingenting', 540, 498, 100); }],
        [wait, () => { slam(t, wait, 'MEN DU MÅ VENTE', 540, 370, 116, {fill: C.yellow}); slam(t, weeks, 'ofte fire til åtte uker', 540, 494, 80); note('Butikken må godkjenne kjøpet først'); }],
        [bonus, () => { slam(t, bonus, 'ER DU NY?', 540, 370, 158, {fill: C.yellow}); slam(t, fifty, '50 kr på toppen', 540, 504, 92); note('Med Vipps, etter første godkjente kjøp'); }],
        [fin, () => outro(t, fin, bio, 'SAKEN ER LØST', 'Ingen svindel her', {size: 128, small: 84})],
      ]);
    },
  };
}});
