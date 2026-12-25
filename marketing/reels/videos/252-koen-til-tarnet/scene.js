// 252 · A queue with its own seasons. The rate is Sparebørsen's ordinary one (script.json).
const taarn = (x, y, s) => layer(x, y, () => { path('M-190 0 Q-70 -260 -44 -640 H44 Q70 -260 190 0 H110 Q60 -150 0 -150 Q-60 -150 -110 0Z', '#5d6a8c', C.ink, 15); box(-140, -240, 280, 40, 8, '#8c9bbd', C.ink, 12); box(-86, -440, 172, 34, 8, '#8c9bbd', C.ink, 11); line('M-84 -200 L56 -400 M84 -200 L-56 -400 M-42 -450 L34 -620 M42 -450 L-34 -620', '#3a4666', 11); box(-56, -690, 112, 56, 8, '#8c9bbd', C.ink, 12); path('M-26 -690 L0 -800 L26 -690Z', '#5d6a8c', C.ink, 11); }, 0, s);
const plass = t => { box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#ffe2ae')); taarn(800, 1300, .86); box(-200, 1300, 1480, 900, 0, '#e3c08a', C.ink, 13); };
const skjegg = (tilt, lang = 1, turn = 0) => onHead(() => { path(`M-120 80 C-140 ${200 + 120 * lang} -70 ${240 + 190 * lang} 30 ${250 + 210 * lang} C130 ${240 + 190 * lang} 200 ${200 + 120 * lang} 172 70 C126 150 90 116 30 114 C-30 118 -70 156 -120 80Z`, '#eef2fb', C.ink, 13); for (const m of [-50, 20, 90]) line(`M${m} 190 Q${m + 14} ${220 + 80 * lang} ${m} ${230 + 130 * lang}`, '#b9c3d6', 9); }, tilt, turn);
const vev = (x, y, s) => layer(x, y, () => { for (let i = 0; i < 6; i++) line(`M0 0 L${170 * cos(i * .3)} ${170 * sin(i * .3)}`, '#ffffffc0', 5); for (const r of [60, 110, 160]) { let d = ''; for (let i = 0; i < 6; i++) d += (i ? 'L' : 'M') + r * cos(i * .3) + ' ' + r * sin(i * .3); line(d, '#ffffffc0', 5); } }, 0, s);
const skilt = (x, y, s, l1, l2, col = C.blue) => layer(x, y, () => { box(-18, 0, 36, 330, 6, '#8c9bbd', C.ink, 12); box(-200, -190, 400, 210, 20, col, C.ink, 15); flat(l1, 0, -126, 54, '#fff', {width: 350}); flat(l2, 0, -46, 86, '#fff', {width: 350}); }, 0, s);
const billett = (x, y, s, rot, tid, on) => layer(x, y, () => { path('M-250 -130 H250 V-40 A40 40 0 0 0 250 40 V130 H-250 V40 A40 40 0 0 0 -250 -40Z', on ? C.mint : '#fff', C.ink, 15); ctx.save(); ctx.setLineDash([18, 18]); line('M110 -116 V116', C.ink, 7); ctx.restore(); flat('BILLETT', -74, -66, 58, C.red); flat('Kl. ' + tid, -48, 34, 84, C.ink, {width: 268}); layer(180, 0, () => flat('1 STK', 0, 0, 48), PI / 2); }, rot, s);
turbo({score: 'turbo-1', build({at, duration}) {
  const ti = at('hook', 7), skj = at('skj'), ikke = at('skj', 5), tip = at('tip'), fast = at('tip', 3), cash = at('cash'), pct = at('cash', 5), sum = at('sum'), got = at('sum', 6), sjekk = at('sjekk'), selv = at('sjekk', 5), fin = at('end'), vent = at('end', 2), bio = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, skj], [fin, duration]],
    hits: [{t: .02, power: 50, flash: .8}, {t: ti, power: 56, flash: .4}, ...cuts(skj, tip, cash, sum, sjekk), {t: ikke, power: 50, flash: .3}, {t: fast, power: 44, flash: .3}, {t: pct, power: 60, flash: .6}, {t: got, power: 56, flash: .5}, {t: selv, power: 36}, {t: fin, power: 24, flash: .5}, {t: vent, power: 60, flash: .4}],
    sfx: [[0, 'horn', 1], [0, 'punch', 1], [.5, 'growl', .6], [ti, 'bell', 1.1], [ti, 'boom', .8], ...swings(skj, tip, cash, sum, sjekk), [ikke, 'boing', 1.2], [ikke + .1, 'slide', .8], [fast, 'press', 1.1], [fast, 'ding', 1], [pct, 'kaching', 1.2], [pct + .08, 'coins', .9], [got, 'kaching', 1.1], [got, 'punch', .8], [selv, 'click', 1], [fin, 'ding', 1.2], [vent, 'scratch', 1], [vent + .15, 'splash', 1], [bio, 'ding', .9]],
    camera: t => t < skj ? {zoom: 1.03 + .15 * exp(-6 * t) + .12 * exp(-6 * abs(t - ti)), rot: .01 * sin(t * 6)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // The tower is right there. So are the forty in front.
          plass(t); for (let i = 0; i < 6; i++) hero({t: t + i, x: 1010 - i * 118, y: 1150 + i * 34, s: .3 + i * .075, turn: .3, tilt: .06 * sin(t * 5 + i), blink: i % 2 ? .6 : 0, feet: stand(), left: [-150, 170, -.1], right: [150, 170, .1], front: () => skjegg(.06 * sin(t * 5 + i), .1 + .3 * hash(i))}); hero({t, x: 250, y: 1230, s: .92, bulge: 1, look: .8 * sin(t * 5), tilt: .05 * sin(t * 9), feet: stand(), left: [-196, -110 + 20 * sin(t * 12), -.6], right: [206, -110 - 20 * sin(t * 12), .6]}); vev(-10, 760, 1.3); if (t > ti) almanac(890, 1330, .52, .08, 'TIRSDAG', '?', 0); vignette(.3);
        }],
        [skj, () => {
          const on = t > ikke, l = on ? .75 * rise(t, ikke) : .02, tl = .05 * sin(t * 7); plass(t); hero({t, x: 540, y: 1070, s: 1.16, bulge: on && t < ikke + .5 ? 1 : 0, look: .5 * sin(t * 6), tilt: tl, feet: stand(), left: [-190, 30, -.4], right: [190, 30, .4], front: () => { if (on) { skjegg(tl, l); layer(-30, 300 * min(1, l * 1.3), () => { path('M-60 0 Q0 46 70 0 Q50 60 0 60 Q-50 60 -60 0Z', '#a86b30', C.ink, 10); oval(6, -22, 34, 30, '#ffb11c', C.ink, 9); path('M34 -28 l26 6 l-24 12Z', C.red, C.ink, 6); oval(12, -30, 6, 7, C.ink); }, .06 * sin(t * 9)); } }}); vignette(.35);
        }],
        [tip, () => { const on = t > fast; stage(t, on ? 'green' : 'violet', {floor: 1490}); billett(735, 960, .98 * rise(t, tip), -.06 + .02 * sin(t * 6), '10.30', on); layer(735, 1290, () => { oval(0, 0, 150, 150, '#fff', C.ink, 17); for (let i = 0; i < 12; i++) layer(0, 0, () => line('M0 -126 V-108', C.ink, 10), i * tau / 12); line('M0 0 V96', C.ink, 15); layer(0, 0, () => line('M0 0 V-70', C.red, 19), -.79); oval(0, 0, 14, 14, C.ink); }, 0, rise(t, tip + .15)); buddy(t, fast, {wink: fast + .6}); vignette(.35); }],
        [cash, () => rateShot(t, cash, pct, 'orange', '4 %', (inn, on) => { taarn(735, 1500 + inn, on ? .78 : 1); if (on) billett(735, 1330, .74, .06 * sin(t * 7), '10.30', 1); }, {y: 800, r: 220})],
        [sum, () => sumShot(t, sum, got, 'violet', 'Billetter', '1 500 kr', '60 kr')],
        [sjekk, () => { const on = t > selv; stage(t, 'teal', {floor: 1490}); for (const [i, [x, n, p]] of [[590, 'Hos stedet', '? kr'], [880, 'Hos GetYourGuide', '? kr']].entries()) card(x, 1080 + 500 * (1 - rise(t, sjekk + i * .1)), 272, 400, () => { flat(n, 0, -130, 40, C.ink, {width: 236}); flat(p, 0, 30, 104, i ? C.ink : C.green); }, {rot: (i ? .03 : -.03) + .015 * sin(t * 6 + i), fill: i ? C.paper : C.yellow}); if (on) magnifier(600, 1110, 150 * rise(t, selv), .5, () => layer(0, 0, () => flat('? kr', 0, 4, 120, C.green), -.5)); buddy(t, 1e9, {look: .8, left: [-150, 70, -.2], right: [206, -60 + 12 * sin(t * 9), .5]}); vignette(.35); }],
        [fin, () => {
          // The door at the end of it all.
          const on = t > vent, k = on ? rise(t, vent) : 0, inn = 500 * (1 - rise(t, fin)), tl = .05 * sin(t * 8); box(-200, -200, 1480, 2320, 0, '#ffd98a'); for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) box(-60 + i * 160 + (j % 2) * 80, 160 + j * 92, 146, 78, 6, '#ffc97a'); box(470, 700, 540, 800, 20, '#fff', C.ink, 18); box(510, 740, 460, 760, 10, on ? '#dff4ff' : C.blue, C.ink, 14); if (on) { for (let i = 1; i < 6; i++) line(`M516 ${740 + i * 120} H964 M${510 + i * 92} 746 V1494`, '#b5dcf0', 7); box(630, 930, 220, 210, 20, '#fff', C.ink, 14); path('M610 1190 H870 Q866 1370 780 1400 L800 1490 H680 L700 1400 Q614 1370 610 1190Z', '#fff', C.ink, 15); oval(740, 1190, 140, 34, '#eef2fb', C.ink, 13); oval(740, 1190, 92, 18, '#8fdcff', C.ink, 8); eyes(740, 1030, 46, 30, -.7); } box(-200, 1490, 1480, 700, 0, '#a86b30', C.ink, 13); if (on) card(740, 830, 200, 110, () => flat('DO', 0, 4, 84, '#fff'), {fill: C.red, s: k, r: 18}); else card(740, 900, 330, 130, () => flat('INNGANG', 0, 4, 62, '#fff', {width: 290}), {fill: C.green, r: 18});
          hero({t, x: 225, y: 1180 + inn, s: .96, tilt: tl, bulge: on ? 1 : 0, look: .8, feet: stand(), ...(on ? {left: [-196, -110 + 20 * sin(t * 14), -.7], right: [200, -110 - 20 * sin(t * 14), .7]} : cheer(t, 210, 206)), front: () => skjegg(tl, .7)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('GetYourGuide via Sparebørsen');
      cut(t, [
        [-1, () => { slam(t, -.4, 'I KØ I 3 DAGER', 540, 350, 124, {fill: C.yellow, rot: -.03}); slam(t, .06, 'siden tirsdag', 540, 478, 96); }],
        [skj, () => { slam(t, skj, 'DA VI KOM', 540, 370, 160, {fill: C.yellow}); slam(t, ikke, 'hadde jeg ikke skjegg', 540, 500, 80); }],
        [tip, () => { slam(t, tip, 'KJØP FØR DU DRAR', 540, 370, 100, {fill: C.yellow}); slam(t, fast, 'med fast tid', 540, 488, 96); }],
        [cash, () => { slam(t, cash, 'BILLETTER?', 540, 370, 148, {fill: C.yellow}); slam(t, pct, '4 % tilbake', 540, 500, 96); note('Via Sparebørsen, når kjøpet er godkjent'); }],
        [sum, () => { slam(t, sum, 'SE HER!', 540, 380, 164, {fill: C.yellow}); slam(t, got, '60 kr til deg', 540, 510, 90); note('Regneeksempel med 4 %'); }],
        [sjekk, () => { slam(t, sjekk, 'MEN SJEKK DETTE', 540, 370, 104, {fill: C.yellow}); slam(t, selv, 'prisen hos stedet selv', 540, 488, 76); }],
        [fin, () => outro(t, fin, bio, t < vent ? 'FRAMME!' : 'DET ER DOKØEN', t < vent ? 'Endelig!' : 'Tre dager for dette', {size: t < vent ? 150 : 112, small: 80})],
      ]);
    },
  };
}});
