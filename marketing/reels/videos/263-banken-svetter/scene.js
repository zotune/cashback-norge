// 263 · One phone call, one very warm building. The advice from DNB's consumer economist is quoted in script.json.
// A bank with a face, standing on y. svett: 0 to 1.
function bank(x, y, s, rot, t, {svett = 0, look = 0, trist = 0, glad = 0, shut = 0, navn = 'BANK', col = '#c9d2e6', tak = '#8c9bbd', arm = 0} = {}) {
  layer(x, y, () => {
    if (arm) for (const m of [-1, 1]) { const hy = -420 + 30 * sin(t * 13 + m), d = `M${m * 250} -230 Q${m * 350} -260 ${m * 330} ${hy}`; line(d, C.ink, 46); line(d, col, 24); oval(m * 330, hy, 42, 40, '#fff', C.ink, 13); }
    box(-300, -60, 600, 60, 8, tak, C.ink, 16); box(-262, -430, 524, 374, 8, col, C.ink, 17); for (const m of [-216, 216]) box(m - 30, -430, 60, 374, 8, '#fff', C.ink, 13); path('M-330 -424 L0 -640 L330 -424Z', tak, C.ink, 18); flat(navn, 0, -484, 76, '#fff', {width: 300});
    eyes(0, -290, 82, 56, look, {shut}); path(glad ? 'M-66 -176 Q0 -90 66 -176Z' : trist ? 'M-60 -140 Q0 -186 60 -140' : 'M-56 -156 Q-28 -176 0 -156 T56 -156', glad ? C.wine : null, C.ink, 14); box(-44, -106, 88, 52, 6, '#a35a2a', C.ink, 10);
    if (svett) { for (let i = 0; i < 7; i++) { const q = (t * 1.3 + i / 7) % 1, m = [-150, 150, -240, 240, -96, 104, 0][i]; path(`M${m} ${-410 + 330 * q} q-22 38 0 54 q22 -16 0 -54Z`, '#8fdcff', C.ink, 8); } oval(0, 4, 330 * svett, 26 * svett, '#8fdcff', C.ink, 9); }
  }, rot, s);
}
const brev = (x, y, s, rot, a, b, col = C.mint) => layer(x, y, () => { box(-160, -110, 320, 220, 18, '#02051240'); box(-168, -120, 320, 220, 18, '#fff', C.ink, 14); flat(a, -8, -62, 48, '#4b5670', {width: 280}); box(-138, -24, 260, 100, 16, col, C.ink, 9); flat(b, -8, 28, 60, C.ink, {width: 230}); }, rot, s);
const hus = (x, y, s, rot, t, {look = 0, glad = 1} = {}) => layer(x, y, () => { box(-220, -330, 440, 330, 10, C.red, C.ink, 17); box(110, -540, 76, 170, 6, '#8c9bbd', C.ink, 13); path('M-280 -310 L0 -540 L280 -310Z', '#39435f', C.ink, 17); eyes(0, -230, 76, 46, look); path(glad ? 'M-50 -140 Q0 -80 50 -140Z' : 'M-46 -120 Q0 -154 46 -120', glad ? C.wine : null, C.ink, 12); box(-42, -84, 84, 84, 6, '#fff', C.ink, 11); }, rot, s);
turbo({score: 'turbo-2', build({at, duration}) {
  const ring = at('hook', 1), sv = at('hook', 4), why = at('why'), lav = at('why', 4), how = at('how'), to = at('how', 1), til = at('how', 6), match = at('match'), best = at('match', 2), klar = at('match', 7), bytt = at('bytt'), nei = at('bytt', 2), ny = at('bytt', 3), fin = at('end'), lan = at('end', 6);
  return {
    captionY: 1560, captionHide: [[0, why], [fin, duration]],
    hits: [{t: .02, power: 56, flash: .8}, {t: ring, power: 40}, {t: sv, power: 60, flash: .4}, ...cuts(why, how, match, bytt), {t: lav, power: 50, flash: .3}, {t: to, power: 34}, {t: til, power: 34}, {t: best, power: 34}, {t: klar, power: 56, flash: .4}, {t: nei, power: 50, flash: .3}, {t: ny, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: lan, power: 30}],
    sfx: [[0, 'bell', 1.2], [0, 'punch', 1], [.35, 'bell', 1], [sv, 'splash', 1.2], [sv, 'boing', 1], ...swings(why, how, match, bytt), [lav, 'boing', 1.1], [lav, 'splash', .8], [to, 'pop', 1.1], [to + .16, 'pop', 1.1], [til, 'press', 1.1], [til + .14, 'press', 1.1], [best, 'whoosh', .9], [klar, 'press', 1.2], [klar, 'boom', .9], [nei, 'buzz', 1.2], [ny, 'ding', 1.2], [ny, 'horn', .8], [fin, 'boing', 1], [lan, 'coins', .9]],
    camera: t => t < why ? {zoom: 1.03 + .16 * exp(-6 * t) + .13 * exp(-6 * abs(t - sv)), rot: .012 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => { stage(t, 'orange', {floor: 1490}); bank(715, 1490, .98, .02 * sin(t * 34), t, {svett: t > sv ? 1 : .8, look: -.7, arm: 1}); hero({t, x: 205, y: 1190, s: .96, look: .8, wink: pulse(t, .5, .25), tilt: .06 * sin(t * 8), feet: stand(), left: [-170, 40, -.4], right: [176, -120 + 6 * sin(t * 10), .2], front: () => phone(150, -150, .28, .16, () => box(-254, -406, 508, 828, 0, C.green))}); vignette(.35); }],
        [why, () => { const on = t > lav; stage(t, on ? 'red' : 'blue', {floor: 1490}); bank(735, 1490, .98, on ? .03 * sin(t * 40) : 0, t, {svett: on ? 1 : .5, look: -.6, trist: on ? 1 : 0, arm: on ? 1 : 0}); card(400, 750, 620, 170, () => flat('«Lavere rente?»', 0, 4, 76, C.ink, {width: 560}), {s: rise(t, why + .1), rot: -.03}); buddy(t, 1e9, {blink: on ? .8 : 0, look: .8, left: [-150, 80, -.2], right: [200, -30, .4]}); vignette(.35); }],
        [how, () => { stage(t, 'green', {floor: 1490}); const v = [['BANK 2', '#ffe59a', C.orange], ['BANK 3', '#ffc4dc', '#e5287d']]; for (const [i, [n, c, tak]] of v.entries()) { const a = to + i * .16; if (t > a) bank(595 + i * 290, 1490, .5 * rise(t, a), .02 * sin(t * 6 + i), t, {navn: n, col: c, tak, glad: 1, look: -.6}); if (t > til + i * .14) brev(595 + i * 290, 960 + 14 * sin(t * 6 + i), .84 * rise(t, til + i * .14), (i ? .05 : -.05), 'Tilbud', i ? '? %' : '? %', i ? '#ffc4dc' : C.yellow); } buddy(t, til, {wink: til + .7}); vignette(.35); }],
        [match, () => { const on = t > klar, u = clamp((t - best) / .7); stage(t, on ? 'red' : 'violet', {floor: 1490}); bank(735, 1490, .96, on ? .03 * sin(t * 40) : 0, t, {svett: 1, look: -.6, trist: 1, arm: on ? 1 : 0}); brev(mix(260, 735, u), mix(1160, 760, u) - 160 * sin(u * PI), 1.02, .05 * sin(t * 7), 'Beste tilbud', 'BANK 2', C.yellow); if (on) shout('?!', 960, 900, 150, {fill: C.yellow, rot: .12}); buddy(t, on ? klar : 1e9, {bulge: 0, wink: klar + .4, look: .8}); vignette(.35); }],
        [bytt, () => { const on = t > ny, u = ease(t, ny - .05, ny + .24), tl = .06 * sin(t * 10); stage(t, on ? 'green' : 'orange', {floor: 1490}); bank(on ? mix(735, 1250, u) : 735, 1490, .86, 0, t, {trist: 1, svett: .6, look: -.8}); if (on) bank(mix(1500, 735, u), 1490, .92, .02 * sin(t * 8), t, {navn: 'BANK 2', col: '#ffe59a', tak: C.orange, glad: 1, look: -.6, arm: 1}); if (t > nei && !on) stamp(t, nei, 'NEI', 735, 800, 150, {width: 340}); hero({t, x: 210, y: 1180 - (on ? 20 * abs(sin(t * 12)) : 0), s: .94, look: .8, tilt: tl, feet: on ? run(t, 16) : stand(), left: [-160, 60, -.3], right: [200, 80, .2], front: () => layer(206, 120, () => { box(-86, -40, 172, 140, 18, '#a86b30', C.ink, 14); path('M-34 -40 V-74 H34 V-40', null, C.ink, 15); line('M-86 20 H86', C.ink, 9); })}); vignette(.35); }],
        [fin, () => { const inn = 500 * (1 - rise(t, fin)), on = t > lan; stage(t, 'blue', {floor: 1490}); hus(735, 1490 + inn - (on ? 22 * abs(sin(t * 8)) : 0), 1.02, .02 * sin(t * 7), t, {look: -.7}); if (on) card(735, 800, 420, 150, () => flat('LÅN', 0, 6, 104, C.red), {s: rise(t, lan), rot: .04}); hero({t, x: 225, y: 1180 + inn, s: .96, look: .8, tilt: .06 * sin(t * 8), wink: pulse(t, lan + .3, .2), feet: stand(), ...cheer(t, 200, 206)}); vignette(.35); }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'BANKEN SVETTER', 540, 340, 112, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Jeg bare ringte', 540, 458, 90); }],
        [why, () => { slam(t, why, 'JEG SPURTE', 540, 370, 146, {fill: C.yellow}); slam(t, lav, 'om lavere rente', 540, 500, 92); }],
        [how, () => { slam(t, how, 'SPØR TO TIL', 540, 370, 144, {fill: C.yellow}); slam(t, til, 'om tilbud på lånet', 540, 498, 84); }],
        [match, () => { slam(t, match, 'SEND DET BESTE', 540, 370, 114, {fill: C.yellow}); slam(t, klar, 'Klarer dere dette?', 540, 490, 86); note('Rådet er fra en forbrukerøkonom i DNB'); }],
        [bytt, () => { slam(t, bytt, 'SIER DE NEI?', 540, 370, 136, {fill: C.yellow}); slam(t, ny, 'Du kan bytte', 540, 496, 100); note('Se på helheten før du bytter'); }],
        [fin, () => outro(t, fin, 1e9, 'SEND DEN TIL EN', 'som har boliglån', {size: 108, small: 88})],
      ]);
    },
  };
}});
