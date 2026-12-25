// 266 · The child found the lights in the app. The rate is Sparebørsen's ordinary one (script.json).
const farger = ['#ff4a98', '#18c98a', '#ffb81f', '#7434e6', '#2f73ff', '#ff6a2b'];
const farge = (t, i = 0) => farger[(Math.floor(t * 4.4) + i) % 6];
// A smart bulb with its cap up. lys: is it on.
const paere = (x, y, s, rot, col, {lys = 1, look = 0, shut = 0} = {}) => layer(x, y, () => {
  if (lys) for (let i = 0; i < 9; i++) layer(0, 40, () => line('M0 212 V268', col, 26), i * tau / 9);
  path('M-66 -110 C-66 -60 -164 -40 -164 70 C-164 160 -90 214 0 214 C90 214 164 160 164 70 C164 -40 66 -60 66 -110Z', lys ? col : '#c9d2e6', C.ink, 16); line('M-112 40 Q-104 -10 -66 -36', '#ffffffc0', 17);
  box(-74, -196, 148, 94, 18, '#eef2fb', C.ink, 14); line('M-66 -166 H66 M-66 -134 H66', '#8c9bbd', 11); eyes(0, 60, 62, 40, look, {shut}); path(shut ? 'M-24 128 H24' : 'M-40 116 Q0 168 40 116Z', C.ink, C.ink, 8);
}, rot, s);
// The living room. farg(i) colours the wall and the beams, or null for lights out.
function stue(t, farg) {
  const on = !!farg; box(-200, -200, 1480, 2320, 0, on ? farg(0) : '#141a3a'); if (on) for (const [i, x] of [120, 420, 720, 1000].entries()) { ctx.globalAlpha = .5; const a = 190 * sin(t * 5 + i * 1.7); path(`M${x} 200 L${x + a - 170} 1500 H${x + a + 170}Z`, farg(i + 2)); ctx.globalAlpha = 1; }
  ground(1490, on ? '#3a1a5a' : '#0c1026'); if (on) for (let i = 0; i < 9; i++) oval(60 + i * 122 + 40 * sin(t * 3 + i), 1560 + 60 * (i % 3), 46, 16, farg(i) + '');
}
const kule = (x, y, r, t) => { line(`M${x} -200 V${y - r}`, C.ink, 13); layer(x, y, () => { oval(0, 0, r, r, '#c9d2e6', C.ink, 15); ctx.save(); const p = new Path2D(); p.arc(0, 0, r - 7, 0, tau); ctx.clip(p); for (let j = -3; j < 4; j++) for (let i = -4; i < 5; i++) { const q = r / 3.4; box((i + (t * 1.6 % 1)) * q - q / 2 + 3, j * q - q / 2 + 3, q - 6, q - 6, 5, (i * 3 + j * 5 + Math.floor(t * 9) + 60) % 4 ? '#eef2fb' : farger[(i + j + 12) % 6]); } ctx.restore(); oval(0, 0, r, r, null, C.ink, 15); }); };
const nattlue = tilt => onHead(() => { path('M-150 -92 C-140 -240 60 -300 190 -200 Q300 -110 270 40 Q240 60 222 30 Q214 -70 176 -92 Q20 -170 -150 -92Z', C.blue, C.ink, 14); path('M-168 -106 Q10 -190 204 -108 V-58 Q10 -130 -168 -52Z', '#fff', C.ink, 13); oval(246, 62, 38, 38, '#fff', C.ink, 12); }, tilt);
turbo({score: 'turbo-1', build({at, duration}) {
  const disko = at('hook', 3), tre = at('hook', 6), kid = at('kid'), mob = at('kid', 4), tip = at('tip'), sluk = at('tip', 4), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), stud = at('stud'), q25 = at('stud', 7), fin = at('end'), nei = at('end', 2), rosa = at('end', 6), bio = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, kid], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: disko, power: 60, flash: .5}, {t: tre, power: 44, flash: .4}, ...cuts(kid, tip, cash, sum, stud), {t: mob, power: 34}, {t: sluk, power: 40, flash: .2}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: q25, power: 50, flash: .5}, {t: fin, power: 24, flash: .4}, {t: nei, power: 40}, {t: rosa, power: 66, flash: .6}],
    sfx: [[0, 'horn', 1.1], [0, 'punch', 1], [disko, 'ufo', 1], [disko, 'boom', .9], [tre, 'bell', 1.1], [tre + .3, 'bell', .9], ...swings(kid, tip, cash, sum, stud), [mob, 'chirp', 1], [mob, 'boing', .9], [sluk, 'click', 1.3], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [q25, 'ding', 1.2], [nei, 'click', 1], [rosa, 'ufo', 1], [rosa, 'boom', .9], [bio, 'ding', .9]],
    camera: t => t < kid ? {zoom: 1.03 + .16 * exp(-6 * t) + .12 * exp(-6 * abs(t - disko)), rot: .02 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stue(t, i => farge(t, i)); kule(850, 760, 130, t); const a = .1 * sin(t * 14); couch(540, 1520, 1.5, 0, {col: '#39435f', hi: '#5d6a8c'}); hero({t, x: 430, y: 1130, s: 1.16, bulge: 1, look: .5 * sin(t * 6), tilt: a, left: [-190, -120 + 26 * sin(t * 15), -.7], right: [200, -120 - 26 * sin(t * 15), .7], front: () => nattlue(a)});
          if (t > tre) layer(860, 1090, () => { box(-150, -84, 300, 168, 28, '#10172e', C.ink, 14); flat('03:00', 0, 6, 104, C.red, {width: 260}); }, .06 * sin(t * 30), rise(t, tre)); vignette(.35);
        }],
        [kid, () => {
          const on = t > mob, a = .16 * sin(t * 13); stue(t, i => farge(t, i)); couch(740, 1500, 1.24, 0, {col: '#39435f', hi: '#5d6a8c'}); hero({t, x: 740, y: 1080 - 70 * abs(sin(t * 11)), s: .74, tilt: a, wink: pulse(t, mob + .4, .2), feet: stand(), left: [-190, -150 + 40 * sin(t * 13), -.8], right: [180, -140, .6], front: () => { kidCap(t, a); }}); if (on) phone(910, 830, .34 * rise(t, mob), .18, () => { box(-254, -406, 508, 828, 0, '#10172e'); for (let i = 0; i < 6; i++) oval(-110 + (i % 2) * 220, -200 + ((i / 2) | 0) * 230, 90, 90, farge(t, i), '#fff', 12); });
          buddy(t, 1e9, {bulge: 1, look: .9, left: [-150, 60, -.2], right: [214, -60, .5], front: () => nattlue(sway(t))}); vignette(.35);
        }],
        [tip, () => {
          const on = t > sluk; stue(t, on ? null : i => farge(t, i)); phone(740, 1080, .96, .02 * sin(t * 4), () => { box(-254, -406, 508, 828, 0, on ? '#1b2350' : '#eef2fb'); const c = on ? '#fff' : C.ink; flat('Stua', 0, -270, 92, c); box(-206, -190, 412, 150, 30, '#fff', C.ink, 10); flat('Av', -176, -112, 58, '#4b5670', {align: 'left'}); flat('22:00', 186, -112, 66, C.ink, {align: 'right'}); const k = on ? rise(t, sluk) : 0; box(-120, 0, 240, 120, 60, on ? C.green : '#c9d2e6', C.ink, 12); oval(-60 + 120 * k, 60, 44, 44, '#fff', C.ink, 10); paere(0, 276, .5, 0, C.yellow, {lys: on ? 0 : 1, shut: on ? -1 : 0}); });
          buddy(t, 1e9, {look: .8, blink: on ? .7 : 0, left: [-150, 70, -.2], right: [214, on ? 40 : -90, .5], front: () => nattlue(sway(t))}); if (on) for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; flat('Z', 300 + 90 * q, 900 - 220 * q, 50 + 60 * q, '#ffffffc0'); } vignette(.4);
        }],
        [cash, () => rateShot(t, cash, pct, 'violet', '5,6 %', (inn, on) => paere(735, (on ? 1370 : 1080) + inn, on ? .62 : 1.3, .06 * sin(t * 8), farge(t * .5), {look: -.8}), {y: 830, r: 236})],
        [sum, () => sumShot(t, sum, got, 'pink', 'Smarte lys', '1 000 kr', '56 kr')],
        [stud, () => { const on = t > q25; stage(t, 'blue', {floor: 1490}); badge(735, 1060, (on ? 290 : 180) * rise(t, on ? q25 : stud), .05 * sin(t * 4), on ? C.mint : C.paper, () => { flat(on ? 'opptil' : 'Student?', 0, on ? -120 : 0, on ? 68 : 82, C.ink, {width: 300}); if (on) { flat('25 %', 0, 0, 190, C.ink, {width: 470}); flat('rabatt', 0, 124, 76, C.ink); } }); const tl = sway(t); buddy(t, q25, {wink: q25 + .5, front: () => gradCap(tl)}); vignette(.35); }],
        [fin, () => {
          const on = t > rosa, inn = 500 * (1 - rise(t, fin)), a = .07 * sin(t * 8); if (on) { stue(t, i => ['#ff4a98', '#ff9ccd', '#e5287d'][i % 3]); kule(860, 800, 100, t); } else { stue(t, null); oval(860, 800, 70, 70, '#fff6c8'); }
          couch(560, 1500, 1.5, 0, {col: on ? '#e5287d' : '#232e66', hi: on ? '#ff9ccd' : '#39435f'}); hero({t, x: 350, y: 1150 + inn, s: 1, bulge: on ? 1 : 0, blink: t < nei ? 1 : 0, tilt: a, left: [-170, 60, -.3], right: [180, 60, .3], front: () => nattlue(a)}); if (on) { const k = rise(t, rosa); hero({t, x: 800, y: 1130 + 200 * (1 - k) - 50 * abs(sin(t * 11)), s: .7, tilt: -a * 2, wink: pulse(t, rosa + .5, .2), left: [-190, -150 + 40 * sin(t * 13), -.8], right: [190, -150 - 40 * sin(t * 13), .8], front: () => kidCap(t, -a * 2)}); } vignette(on ? .25 : .5);
        }],
      ]);
    },
    overlay(t) {
      ad('Philips Hue via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'DISKO I STUA!', 540, 350, 132, {fill: C.yellow, rot: -.03}); slam(t, .06, t < tre ? 'Hvem gjør dette?' : 'Klokka tre om natta', 540, 476, 84); }],
        [kid, () => { slam(t, kid, 'UNGEN FANT', 540, 370, 146, {fill: C.yellow}); slam(t, mob, 'lysene på mobilen', 540, 500, 88); }],
        [tip, () => { slam(t, tip, 'STILL INN TIDEN', 540, 370, 116, {fill: C.yellow}); slam(t, sluk, 'så slukker det selv', 540, 492, 86); }],
        [cash, () => { slam(t, cash, 'PHILIPS HUE', 540, 370, 142, {fill: C.yellow}); slam(t, pct, '5,6 % tilbake', 540, 500, 94); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '56 kr til deg', 540, 510, 90); note('Regneeksempel med 5,6 %'); }],
        [stud, () => { slam(t, stud, 'ER DU STUDENT?', 540, 370, 116, {fill: C.yellow}); slam(t, q25, 'Da kan det bli mer', 540, 492, 86); note('Studentkortet: 15–25 %. Velg én av fordelene'); }],
        [fin, () => outro(t, fin, bio, t < rosa ? 'ENDELIG MØRKT!' : 'NÅ ER ALT ROSA!', t < nei ? 'God natt' : 'Nei, ungen er våken', {size: 112, small: 82})],
      ]);
    },
  };
}});
