// 202 · The kitchen has a new boss. Prices are from the Tilbud page on 25.12.2026 (script.json).
const kronen = (x, y, s, rot = 0) => layer(x, y, () => { path('M-110 40 L-128 -80 L-62 -24 L0 -104 L62 -24 L128 -80 L110 40Z', C.yellow, C.ink, 13); for (const [a, b] of [[-128, -88], [0, -114], [128, -88]]) oval(a, b, 17, 17, C.red, C.ink, 7); }, rot, s);
function fryer(x, y, s, rot, t, {mad = 0, krone = 0, arms = 0, open = 0, happy = 1} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) if (arms) { line(`M${m * 200} -200 Q${m * 310} -210 ${m * 300} ${-330 + 30 * sin(t * 9 + m)}`, C.ink, 32); oval(m * 300, -340 + 30 * sin(t * 9 + m), 36, 36, '#fff', C.ink, 11); }
    path('M-210 0 C-250 -230 -200 -440 0 -440 C200 -440 250 -230 210 0Z', '#1b2140', C.ink, 17); path('M-160 -330 Q-120 -404 -30 -410', null, '#ffffff60', 16); eyes(0, -300, 76, 52, .4 * sin(t * 4), {mad}); box(-180 - 10 * open, -200 + 30 * open, 360 + 20 * open, 180, 30, '#39435f', C.ink, 14); path(happy ? 'M-60 -150 Q0 -84 60 -150Z' : 'M-60 -110 Q0 -156 60 -110', happy ? C.wine : null, C.ink, 12); box(-50, -84 + 30 * open, 100, 40, 16, '#c9d2e6', C.ink, 10); if (open) for (let i = 0; i < 7; i++) layer(-140 + i * 46, -206, () => box(-13, -26 - 14 * hash(i), 26, 60, 6, C.yellow, C.ink, 8), .3 * sin(i * 3)); if (krone) kronen(0, -470, 1, .04 * sin(t * 6));
  }, rot, s);
}
function komfyr(x, y, s, rot, t, {sad = 1, koffert = 0} = {}) { layer(x, y, () => { box(-190, -430, 380, 430, 22, '#fff', C.ink, 16); box(-190, -430, 380, 88, [22, 22, 0, 0], '#dfe6f2', C.ink, 12); for (let i = 0; i < 4; i++) oval(-126 + i * 84, -386, 22, 22, '#1b2140', C.ink, 6); eyes(0, -262, 66, 42, -.4, {shut: 0}); path(sad ? 'M-50 -160 Q0 -206 50 -160' : 'M-54 -196 Q0 -130 54 -196Z', sad ? null : C.wine, C.ink, 12); box(-140, -118, 280, 84, 14, '#10172e', C.ink, 11); if (koffert) { box(180, -190, 170, 150, 20, '#a86b30', C.ink, 13); path('M230 -190 v-30 h70 v30', null, C.ink, 14); line('M180 -116 H350', C.ink, 9); } }, rot, s); }
function brod(x, y, s, rot, t, {cry = 1} = {}) { layer(x, y, () => { for (const m of [-60, 60]) path(`M${m - 46} -190 V-290 Q${m - 52} -340 ${m} -340 Q${m + 52} -340 ${m + 46} -290 V-190Z`, '#e0aa6a', C.ink, 12); box(-180, -230, 360, 230, 46, '#ff5f74', C.ink, 16); eyes(0, -140, 60, 38, 0, {shut: cry ? -1 : 0}); path(cry ? 'M-34 -50 Q0 -84 34 -50' : 'M-44 -80 Q0 -26 44 -80Z', cry ? null : C.wine, C.ink, 11); if (cry) for (const m of [-1, 1]) for (let i = 0; i < 3; i++) { const v = (t * 1.6 + i / 3) % 1; path(`M${m * (66 + 70 * v)} ${-120 + 150 * v * v} q-18 26 0 38 q18 -12 0 -38Z`, '#7fd4ff', C.ink, 6); } }, rot, s); }
const kokken = (tone) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) box(-40 + i * 170 + (j % 2) * 85, 560 + j * 120, 158, 108, 8, '#ffffff1e'); };
turbo({score: 'turbo-3', build({at, duration}) {
  const tatt = at('hook', 2), kjo = at('hook', 4), sad = at('sad'), opp = at('sad', 3), gr = at('sad', 5), price = at('price'), p1 = at('price', 2), bill = at('price', 5), low = at('low'), ned = at('low', 4), p2 = at('low', 6), tool = at('tool'), tab = at('tool', 1), see = at('tool', 7), fin = at('end'), med = at('end', 3), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, sad], [fin, duration]],
    hits: [{t: .02, power: 44, flash: .7}, {t: tatt, power: 60, flash: .4}, {t: kjo, power: 44}, ...cuts(sad, price, tool), {t: opp, power: 40}, {t: gr, power: 30}, {t: p1, power: 50, flash: .4}, {t: low, power: 44, flash: .5}, {t: p2, power: 74, flash: .6}, {t: tab, power: 24}, {t: see, power: 50, flash: .4}, {t: fin, power: 24, flash: .5}, {t: med, power: 50, flash: .4}],
    sfx: [[0, 'horn', 1], [0, 'boom', .9], [tatt, 'punch', 1.1], [tatt, 'growl', .9], [kjo, 'bell', .9], ...swings(sad, price, tool), [opp, 'press', 1.1], [gr, 'splash', .7], [gr, 'boing', .6], [p1, 'pop', 1.1], [p1, 'punch', .7], [bill, 'boing', .7], [low, 'buzz', .8], [ned, 'slide', 1], [p2, 'kaching', 1.2], [p2, 'punch', .9], [tab, 'click', 1.6], [see, 'ding', 1.2], [fin, 'whoosh', 1], [med, 'bell', 1.1], [med, 'boing', .9], [bio, 'ding', .9]],
    camera: t => t < sad ? {zoom: 1.03 + .16 * exp(-6 * t) + .14 * exp(-6 * abs(t - tatt)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // A throne of worktops.
          const u = max(0, t - tatt); stage(t, 'red', {floor: 1490}); kokken(); speedLines(t, .4 * exp(-1.6 * u) + .1, {x: 660, y: 960, hole: 470}); komfyr(960, 1490, .68, .05, t); brod(420, 1490, .5, -.04, t); box(430, 1290, 520, 210, 16, '#6d3a1a', C.ink, 16); box(400, 1250, 580, 60, 12, '#ffe9bf', C.ink, 14); fryer(690, 1254, 1.2 * (1 + wobble(t, tatt, .07)), .03 * sin(t * 9), t, {mad: 1, krone: 1, arms: 1}); hero({t, x: 185, y: 1170, s: .92, bulge: 1, look: .9, tilt: .06 * sin(t * 24), feet: stand(), left: [-186, -170 + 16 * sin(t * 20), -.7], right: [196, -170 - 16 * sin(t * 20), .7]}); vignette(.4);
        }],
        [sad, () => {
          const go = t > opp, k = ease(t, opp, gr + .6); stage(t, 'night', {floor: 1490}); kokken(); box(90, 620, 300, 876, 10, '#8fdcff', C.ink, 17); oval(240, 760, 60, 60, '#ffe27a'); komfyr(mix(700, 420, k), 1490 - 12 * abs(sin(t * 12)) * (go ? 1 : 0), .96, go ? .04 * sin(t * 12) : 0, t, {koffert: 1}); if (t > gr - .2) brod(860, 1490, 1.02 * rise(t, gr - .15), .03 * sin(t * 16), t); if (go && t < gr - .1) card(780, 800, 480, 190, () => { flat('Oppsigelse', 0, -30, 72, C.ink, {width: 400}); line('M-150 40 H60 M90 46 q20 -30 40 0 t40 -10', '#5d6a8c', 11); }, {s: rise(t, opp), rot: .05, r: 16}); vignette(.5);
        }],
        [price, () => { const q = t > bill - .1; stage(t, 'violet', {floor: 1490}); fryer(720, 1460, 1.18, .03 * sin(t * 6), t, {krone: 1, mad: .001}); if (t > p1 - .1) card(720, 730, 600, 250, () => { flat('1 459 kr', 0, 8, 150, C.ink, {width: 530}); }, {s: rise(t, p1), rot: -.04, fill: C.yellow}); if (q) for (const m of [-1, 1]) shout('?', 715 + m * 262, 968, 170, {rot: m * .2 + .1 * sin(t * 6), sx: rise(t, bill)}); buddy(t, 1e9, {left: [-150, 90, -.2], right: [92, -30, -.7], tilt: .15 + .05 * sin(t * 6), look: .4}); vignette(.35); }],
        [low, () => {
          const won = t > p2, k = clamp((t - low - .1) / (p2 - low)); stage(t, won ? 'green' : 'red', {floor: 1490}); card(720, 1040, 640, 780, () => { flat('Pris (illustrasjon)', 0, -318, 54, '#4b5670', {width: 560}); for (const h of [-190, -40, 110, 260]) line(`M-270 ${h} H270`, '#dfe6f2', 8); ctx.save(); const p = new Path2D(); p.rect(-300, -300, 40 + 580 * k, 640); ctx.clip(p); path('M-260 -120 L-170 -170 L-90 -60 L-20 -110 L60 210 L120 210 L170 -40 L262 -90', null, C.ink, 30); path('M-260 -120 L-170 -170 L-90 -60 L-20 -110 L60 210 L120 210 L170 -40 L262 -90', null, C.blue, 15); ctx.restore(); if (k > .95) { oval(262, -90, 22, 22, C.yellow, C.ink, 9); flat('1 459', 196, -156, 60, C.ink, {width: 200}); } if (won) { oval(90, 210, 26, 26, C.mint, C.ink, 10); pill('999 kr', -90, 292, 92, {bg: C.mint, s: rise(t, p2)}); } }, {s: rise(t, low), rot: .015}); buddy(t, p2, {mad: won ? 0 : .8, wink: p2 + .6}); vignette(.35);
        }],
        [tool, () => {
          const won = t > see, inn = 700 * (1 - rise(t, tool, 13, 8)), on = t > tab; stage(t, won ? 'orange' : 'blue', {floor: 1490}); phone(735, 1040 + inn, 1.02, .02 * sin(t * 4), () => { box(-254, -340, 508, 96, 0, '#fff'); for (const [i, w] of ['Cashback', 'Tilbud'].entries()) { flat(w, -120 + i * 244, -292, 48, on === !!i ? C.ink : '#8c9bbd', {width: 220}); if (on === !!i) box(-220 + i * 244, -254, 200, 12, 6, C.green); } if (on) { box(-220, -200, 440, 560, 28, '#fff', C.ink, 10); layer(0, 40, () => fryer(0, 0, .46, 0, t, {})); flat('1 459 kr', 0, 116, 88, C.ink, {width: 390}); if (won) layer(0, 236, () => { box(-196, -60, 392, 130, 22, C.mint, C.ink, 9); flat('Lavest', 0, -24, 38, C.ink); flat('999 kr', 0, 30, 60, C.ink); }, 0, rise(t, see)); } }); buddy(t, see, {inn: inn * .6, wink: see + .4}); vignette(.35);
        }],
        [fin, () => {
          // One happy kitchen.
          stage(t, 'pink', {floor: 1490}); kokken(); const b = i => 26 * abs(sin(t * 7 + i)), k = rise(t, med), inn = 500 * (1 - rise(t, fin)); komfyr(900, 1490 + inn - b(1), .74, .05 * sin(t * 7), t, {sad: 0}); brod(620, 1490 + inn - b(2), .7, -.06 * sin(t * 7), t, {cry: 0}); fryer(760, 1160 + inn - b(0), .62, .05 * sin(t * 7 + 1), t, {arms: 1, open: 1}); if (t > med) party(t - med, 640, 1000); hero({t, x: 280, y: 1165 + inn - b(3) * .6, s: .98, tilt: .1 * sin(t * 7), wink: pulse(t, bio, .2), feet: stand(), ...cheer(t, 190, 208), front: () => { if (k > .5) onHead(() => kronen(16, -190, 1, .1 * sin(t * 7)), .1 * sin(t * 7)); }}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'KUPP PÅ KJØKKENET!', 540, 346, 104, {fill: C.yellow, rot: -.02}); slam(t, tatt, 'Airfryeren er sjef nå', 540, 466, 84); }],
        [sad, () => { slam(t, t < gr - .1 ? sad : gr - .1, t < gr - .1 ? 'KOMFYREN' : 'BRØDRISTEREN', 540, 370, t < gr - .1 ? 156 : 124, {fill: C.yellow}); slam(t, t < gr - .1 ? opp : gr, t < gr - .1 ? 'har sagt opp' : 'gråter', 540, 502, 92); }],
        [price, () => { slam(t, price, 'ER DET BILLIG?', 540, 370, 128, {fill: C.yellow}); slam(t, p1, 'Hva tror du?', 540, 496, 86); note('Ninja Crispi hos Proshop 25.12.2026'); }],
        [low, () => { slam(t, low, 'NEI!', 540, 370, 200, {fill: C.yellow}); slam(t, p2, '460 kr mindre før', 540, 510, 88); note('Laveste registrerte pris, alle varianter'); }],
        [tool, () => { slam(t, tool, 'SJEKK HER FØRST', 540, 370, 118, {fill: C.yellow}); slam(t, tab, 'Trykk på Tilbud', 540, 494, 88); }],
        [fin, () => outro(t, fin, bio, 'ALLE FÅR VÆRE MED', 'Til og med komfyren', {size: 106, small: 80})],
      ]);
    },
  };
}});
