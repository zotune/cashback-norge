// 243 · The meter has teeth. The price rules are in script.json.
const seddel = (x, y, rot, s = 1) => layer(x, y, () => { box(-96, -52, 192, 104, 12, '#2ef29b', C.ink, 11); oval(0, 0, 32, 32, '#eafff4', C.ink, 7); flat('kr', 0, 2, 36); }, rot, s);
// gap opens the mouth; tall is what the display says.
function meter(x, y, s, rot, t, {gap = 0, tall = '0', look = 0, snill = 0, bein = 0} = {}) {
  layer(x, y, () => {
    if (bein) for (const o of [0, PI]) { const p = t * 17 + o; line(`M${o ? 90 : -90} 200 L${(o ? 90 : -90) + 66 * cos(p)} ${300 - 40 * max(0, sin(p))}`, C.ink, 34); path(`M${(o ? 90 : -90) + 66 * cos(p) - 34} ${314 - 40 * max(0, sin(p))} h88 q8 -38 -38 -42 h-50Z`, C.yellow, C.ink, 10); }
    layer(0, -300, () => { box(-120, -70, 240, 100, 24, C.yellow, C.ink, 14); flat('TAXI', 0, -18, 72); }); box(-290, -250, 580, 250, [54, 54, 10, 10], '#2b3350', C.ink, 19); box(-230, -150, 460, 120, 16, '#10172e', C.ink, 12); flat(tall, 0, -86, 104, snill ? C.green : C.red, {width: 420}); eyes(0, -206, 120, 44, look, {mad: snill ? 0 : 1, shut: snill ? 1 : 0});
    const g = 150 * gap; path(`M-250 -10 H250 V${70 + g} H-250Z`, '#5d061c', C.ink, 12); if (gap > .2) path(`M-130 ${66 + g} Q0 ${-20 + g} 130 ${66 + g}Z`, '#ff6f80', C.ink, 9); layer(0, g, () => { box(-290, 50, 580, 160, [10, 10, 54, 54], '#2b3350', C.ink, 19); if (!snill) for (let i = 0; i < 7; i++) path(`M${-236 + i * 68} 56 h64 l-32 -62Z`, '#fff', C.ink, 9); for (let i = 0; i < 4; i++) oval(-150 + i * 100, 132, 27, 27, [C.red, C.yellow, C.green, C.blue][i], C.ink, 9); }); if (!snill) for (let i = 0; i < 7; i++) path(`M${-236 + i * 68} -14 h64 l-32 62Z`, '#fff', C.ink, 9);
  }, rot, s);
}
const taxi = (x, y, s, t, col, hi, o = {}) => { layer(x, y, () => { box(-70, -486, 140, 72, 18, C.yellow, C.ink, 13); flat('TAXI', 0, -447, 48); }, 0, s); car(x, y, s, 0, t, {col, hi, ...o}); };
const natt = t => { stage(t, 'night', {floor: 1450}); for (let i = 0; i < 6; i++) { const x = -40 + i * 200, h = 260 + 240 * hash(i + 2); box(x, 1450 - h - 160, 184, h + 160, 0, ['#10183c', '#161f4a'][i % 2], C.ink, 12); for (let j = 0; j < 4; j++) for (let k = 0; k < 2; k++) if (hash(i * 9 + j * 3 + k) > .4) box(x + 34 + k * 74, 1450 - h - 120 + j * 100, 44, 54, 4, '#ffe9a8', C.ink, 7); } };
const festhatt = tilt => onHead(() => { path('M-70 -140 L40 -380 L130 -150 Q30 -196 -70 -140Z', '#ff4a98', C.ink, 14); for (const [a, b] of [[-10, -190], [44, -270], [70, -190]]) oval(a, b, 17, 17, C.yellow, C.ink, 7); oval(40, -386, 32, 32, C.mint, C.ink, 10); }, tilt);
turbo({score: 'turbo-3', build({at, duration}) {
  const tm = at('hook', 1), sp = at('hook', 2), pm = at('hook', 3), offer = at('offer'), skal = at('offer', 3), pr = at('offer', 9), low = at('low'), mind = at('low', 2), bet = at('low', 4), pick = at('pick'), selv = at('pick', 3), bil = at('pick', 5), fin = at('end'), fest = at('end', 7);
  return {
    captionY: 1560, captionHide: [[0, offer], [fin, duration]],
    hits: [{t: .02, power: 60, flash: .8}, {t: tm, power: 40}, {t: sp, power: 70, flash: .5}, {t: pm, power: 40}, ...cuts(offer, low, pick), {t: skal, power: 34}, {t: pr, power: 60, flash: .5}, {t: mind, power: 40}, {t: bet, power: 60, flash: .5}, {t: bil, power: 50, flash: .5}, {t: fin, power: 24, flash: .5}, {t: fest, power: 44, flash: .4}],
    sfx: [[0, 'press', 1.2], [0, 'growl', 1.2], [.3, 'press', 1], [.6, 'press', 1], [sp, 'slurp', 1.2], [sp, 'growl', 1], [sp + .3, 'press', 1], [pm, 'coins', .9], ...swings(offer, low, pick), [offer, 'horn', .8], [skal, 'pop', 1], [pr, 'ding', 1.2], [pr, 'punch', .9], [mind, 'click', 1], [bet, 'kaching', 1.2], [pick + .15, 'horn', .9], [pick + .4, 'horn', .8], [selv, 'click', 1], [bil, 'ding', 1.1], [bil, 'horn', 1], [fin, 'horn', 1], [fin + .2, 'whoosh', .9], [fest, 'boing', 1]],
    camera: t => t < offer ? {zoom: 1.03 + .18 * exp(-6 * t) + .16 * exp(-6 * abs(t - sp)), rot: .016 * sin(t * 11)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Feeding time.
          const g = .35 + .65 * abs(sin(t * 8)), v = Math.round(120 + t * 260); stage(t, 'red', {floor: 1490}); speedLines(t, .3, {x: 700, y: 1080, hole: 430}); meter(720, 1120, 1.02, .04 * sin(t * 16), t, {gap: g, tall: `${v} kr`, look: -.6}); for (let i = 0; i < 9; i++) { const q = (t * 1.7 + i / 9) % 1; seddel(mix(290, 720, q), mix(1150, 1220, q) - 80 * sin(q * PI), q * 7 + i, mix(1, .5, q)); } const d = 20 * sin(t * 16); hero({t, x: 190 + d, y: 1190, s: 1, rot: -.1, bulge: 1, look: .8, tilt: .07 * sin(t * 18), feet: stand(), left: [-170, -150, -.7], right: [186, -20, .4]}); vignette(.35);
        }],
        [offer, () => { const on = t > pr; natt(t); taxi(640, 1500, 1.16, t, C.yellow, '#fff3a6', {driver: () => hero({t, x: 40, y: -238, s: .44, look: -.8, tilt: .05 * sin(t * 8), left: [-150, 60, -.3], right: [150, 40, .3], front: () => onHead(() => { path('M-140 -96 C-150 -220 180 -230 180 -96Z', '#1b2140', C.ink, 14); path('M-160 -90 H200 L230 -54 H-130Z', '#10172e', C.ink, 11); }, .05 * sin(t * 8))})}); if (t > skal - .1 && !on) card(330, 700, 500, 170, () => flat('Jeg skal hjem!', 0, 4, 70, C.ink, {width: 440}), {s: rise(t, skal - .1), rot: -.03}); if (on) { badge(735, 800, 190 * rise(t, pr), .05 * sin(t * 5), C.yellow, () => { flat('Pris', 0, -70, 60); flat('240 kr', 0, 20, 112, C.ink, {width: 300}); }); } hero({t, x: 170, y: 1230, s: .78, look: .8, tilt: .07 * sin(t * 9), bulge: on && t < pr + .5 ? 1 : 0, wink: pulse(t, pr + .8, .2), feet: stand(), left: [-150, 80, -.2], right: [200, on ? -190 : -120, .6]}); vignette(.35); }],
        [low, () => { const on = t > bet, k = ease(t, low + .1, mind + .3); stage(t, on ? 'green' : 'blue', {floor: 1490}); layer(735, 1010, () => { line('M0 -200 V430', C.ink, 40); line('M0 -200 V430', C.yellow, 20); path('M-120 480 H120 L80 420 H-80Z', C.yellow, C.ink, 14); layer(0, -180, () => { line('M-210 0 H210', C.ink, 38); line('M-210 0 H210', C.yellow, 18); oval(0, 0, 30, 30, C.red, C.ink, 11); }, -.22 * k); }); const yl = 60 * k; card(560, 1010 + yl, 300, 240, () => { flat('Tilbud', 0, -56, 58, '#4b5670'); flat('240 kr', 0, 32, 88, C.ink, {width: 260}); }); line(`M545 ${870 + yl} V${890 + yl}`, C.ink, 13); card(910, 1010 - yl, 300, 240, () => { flat('Taksameter', 0, -56, 46, '#4b5670', {width: 260}); flat('210 kr', 0, 32, 88, on ? '#0a7a48' : C.ink, {width: 260}); }, {fill: on ? '#c9f7dc' : C.paper}); if (on) badge(925, 745, 104 * rise(t, bet), .1, C.yellow, () => { flat('BETAL', 0, -18, 52, C.ink, {width: 180}); flat('denne', 0, 34, 44); }); buddy(t, bet, {wink: bet + .5}); vignette(.35); }],
        [pick, () => {
          // Three in the queue, and the pink one it is.
          const on = t > bil; natt(t); for (const [i, [x, c, h]] of [[765, '#8c9bbd', '#c9d2e6'], [640, C.blue, '#8fbcff'], [480, '#ff4a98', '#ffd3e6']].entries()) { const y = 1000 + i * 250, v = i === 2; taxi(x + (on && v ? 30 * sin(t * 6) : 0) + 700 * (1 - rise(t, pick + i * .1)), y - (on && v ? 26 * abs(sin(t * 9)) : 0), on && v ? .92 : .78, t, c, h, {face: () => { eyes(230, -170, 34, 26, -.6, {shut: on && v ? 1 : 0}); }}); } if (on) for (let i = 0; i < 4; i++) heart(420 + 110 * i, 1080 - 150 * ((t - bil + i * .2) % .8), .24); hero({t, x: 165, y: 1010, s: .74, look: .8, tilt: .07 * sin(t * 9), bulge: on && t < bil + .4 ? 1 : 0, feet: stand(), left: [-150, 80, -.2], right: [180, on ? -190 : 40, .5]}); vignette(.35);
        }],
        [fin, () => {
          const on = t > fest, tl = .08 * sin(t * 9); stage(t, ['pink', 'violet', 'blue', 'orange'][Math.floor(t * 4) % 4], {floor: 1490}); line('M790 -100 V640', C.ink, 13); oval(790, 740, 110, 110, '#c9d2e6', C.ink, 15); for (let j = -2; j < 3; j++) for (let i = -2; i < 3; i++) if (i * i + j * j < 6) box(790 + i * 40 - 16, 740 + j * 40 - 16, 32, 32, 5, ['#fff', '#8fdcff', '#ff9ccd', C.yellow][(i + j + 8 + Math.floor(t * 8)) % 4]); party(t - fin, 540, 900); meter(780, 1180, .74, .1 * sin(t * 9), t, {snill: 1, tall: 'FEST!', bein: 1, gap: .1 + .1 * abs(sin(t * 9))}); hero({t, x: 270, y: 1170, s: 1, tilt: tl, wink: pulse(t, fest + .5, .2), feet: run(t, 9), ...cheer(t), front: () => festhatt(tl)}); vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'DEN SPISER ALT!', 540, 350, 114, {fill: C.yellow, rot: -.03}); slam(t, .06, 'Taksameteret er sultent', 540, 466, 76); }],
        [offer, () => { slam(t, offer, 'HVOR SKAL DU?', 540, 370, 124, {fill: C.yellow}); slam(t, pr, 'Få prisen først', 540, 494, 88); note('Sjåføren må gi deg et tilbud. Eksempelpris'); }],
        [low, () => { slam(t, low, 'HVA ER LAVEST?', 540, 370, 118, {fill: C.yellow}); slam(t, bet, 'Det skal du betale', 540, 490, 82); note('Eksempelpriser. Kilde: prisopplysningsforskriften'); }],
        [pick, () => { slam(t, pick, 'DU VELGER BIL', 540, 370, 126, {fill: C.yellow}); slam(t, bil, 'også når det er kø', 540, 494, 82); note('I en app ser du prisen før du bestiller'); }],
        [fin, () => outro(t, fin, 1e9, 'SKAL DU PÅ FEST?', 'Send til gjengen', {size: 104, small: 84})],
      ]);
    },
  };
}});
