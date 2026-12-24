// 155 · The tax card is a forecast. Facts are from Skatteetaten's press releases of 15 and 16 December 2026 (script.json).
function turban(tilt = 0, turn = 0) {
  onHead(() => {
    path('M-146 -70 C-190 -240 -40 -330 40 -310 C190 -300 250 -180 190 -70 Q20 -150 -146 -70Z', linear(-150, -300, 200, -70, '#9d6bff', '#5a1fc4'), C.ink, 14); for (const d of ['M-130 -110 Q0 -250 150 -270', 'M-90 -90 Q60 -190 206 -170', 'M-150 -170 Q-60 -280 60 -306']) line(d, '#2f0f80', 11);
    layer(22, -146, () => { path('M0 -58 L40 0 L0 58 L-40 0Z', C.mint, C.ink, 11); path('M0 -40 L18 0 L0 24Z', '#ffffffb0'); }); path('M22 -200 C0 -330 60 -420 130 -400 C120 -330 90 -240 22 -200Z', C.yellow, C.ink, 11); line('M34 -220 Q70 -310 114 -380', C.orange, 8);
    for (const m of [[-150, 70], [196, 60]]) oval(m[0], m[1], 24, 28, null, C.ink, 18), oval(m[0], m[1], 24, 28, null, C.yellow, 9);
  }, tilt, turn);
}
function telt(t, col = ['#3b1a80', '#5a1fc4']) {
  box(-200, -200, 1480, 2320, 0, '#1a0f3d'); for (let i = 0; i < 12; i++) path(`M540 420 L${-300 + i * 150} 1500 H${-225 + i * 150}Z`, col[0]); for (let i = 0; i < 40; i++) star(1180 * hash(i) - 50, 620 + 700 * hash(i + 90), 8 + 14 * hash(i + 200) * (.6 + .4 * sin(t * 5 + i)), '#ffe9a0c0', i);
  for (const m of [0, 1]) layer(m * 1080, 0, () => { path('M-200 -200 H330 C300 300 240 620 60 900 C150 1100 90 1300 40 1500 H-200Z', linear(-200, 0, 330, 0, col[1], '#8f5bff', col[1]), C.ink, 17); for (let i = 0; i < 3; i++) line(`M${40 + i * 90} -100 C${40 + i * 80} 300 ${20 + i * 60} 600 ${-20 + i * 22} 860`, col[0], 15); box(-60, 868, 170, 46, 20, C.yellow, C.ink, 12); }, 0, m ? -1 : 1, 1);
  ground(1480, '#26096e');
}
function kule(x, y, r, t, draw, {crack = 0, light = '#8fdcff'} = {}) {
  layer(x, y, () => { glow(0, 0, r * 1.7, light.slice(0, 7) + '80'); path(`M${-r * .8} ${r * .72} H${r * .8} L${r} ${r * 1.24} H${-r}Z`, '#c98a1c', C.ink, 16); box(-r * 1.06, r * 1.18, r * 2.12, 44, 16, C.yellow, C.ink, 13);
    ctx.save(); const p = new Path2D(); p.arc(0, 0, r, 0, tau); ctx.clip(p); oval(0, 0, r, r, radial(-r * .3, -r * .4, r * 1.6, '#ffffff', light, '#2f3fb0')); for (let i = 0; i < 6; i++) oval(r * .8 * sin(t * 1.3 + i * 1.9), r * .7 * cos(t + i * 2.3), r * .5, r * .26, '#ffffff38'); draw?.(); ctx.restore();
    if (crack) { ctx.save(); ctx.setLineDash([1400 * crack, 3000]); line(`M0 ${-r} L-40 ${-r * .4} L50 0 L-50 ${r * .5} L10 ${r} M-40 ${-r * .4} L${-r * .9} ${-r * .1} M50 0 L${r * .95} ${r * .2}`, C.ink, 14); ctx.restore(); }
    oval(0, 0, r, r, null, C.ink, 17); path(`M${-r * .74} ${-r * .2} Q${-r * .64} ${-r * .68} ${-r * .2} ${-r * .8}`, null, '#ffffffd8', 20); });
}
function kort(x, y, s, rot, t, {sleep = 0, look = 0} = {}) { layer(x, y, () => { box(-150, -110, 320, 240, 20, '#02051240'); box(-160, -120, 320, 240, 20, C.paper, C.ink, 14); box(-153, -113, 306, 54, [14, 14, 0, 0], C.red); flat('SKATTEKORT', 0, -84, 42, '#fff', {width: 280}); eyes(0, 0, 56, 30, look, {shut: sleep ? -1 : 0}); path(sleep ? 'M-16 62 Q0 78 16 62' : 'M-34 56 Q0 88 34 56', null, C.ink, 10); }, rot, s); }
function paperfly(x, y, s, rot) { layer(x, y, () => { path('M-200 -30 L210 0 L-120 96 L-90 26Z', '#fff', C.ink, 13); path('M-90 26 L210 0 L-200 -30Z', '#dfeeff', C.ink, 12); path('M-90 26 L-120 96 L-30 44Z', '#a9cbf7', C.ink, 10); }, rot, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const guess = at('hook', 2), year = at('hook', 7), wrong = at('wrong'), hit = at('wrong', 7), many = at('many'), num = at('many', 1), how = at('how'), site = at('how', 3), c1 = at('how', 6), c2 = at('how', 7), c3 = at('how', 9), scam = at('scam'), sms = at('scam', 5), fake = at('scam', 8), fin = at('end'), job = at('end', 7);
  const guessed = t => kr(400000 + 1000 * Math.floor(500 * hash(Math.floor(t * 14))));
  return {
    captionY: 1560,
    captionHide: [[0, wrong], [fin, duration]],
    hits: [{t: .02, power: 24, flash: .8}, {t: guess, power: 30, flash: .3}, {t: year, power: 50, flash: .6}, {t: wrong, power: 14, flash: .4}, {t: hit, power: 78, flash: .8}, {t: many, power: 14, flash: .4}, {t: num, power: 50, flash: .4}, {t: how, power: 14, flash: .4}, {t: site, power: 24}, ...[c1, c2, c3].map(v => ({t: v, power: 28})), {t: scam, power: 14, flash: .4}, {t: sms, power: 22}, {t: fake, power: 64, flash: .6}, {t: fin, power: 20, flash: .4}, {t: job, power: 34, flash: .3}],
    sfx: [[0, 'ufo', .9], [guess, 'pop', 1], [year, 'bell', 1], [year, 'punch', .9], [wrong, 'riser', .6], [hit - .12, 'swing', 1.1], [hit, 'punch', 1.6], [hit + .04, 'boing', .8], [many, 'swing', .6], [num, 'boom', .9], [how, 'whoosh', .8], ...[0, 1, 2, 3, 4, 5].map(i => [site - .2 + i * .09, 'click', 1.1]), ...[c1, c2, c3].map(v => [v, 'ding', .9]), [scam, 'swing', .6], [sms, 'ding', 1], [fake, 'punch', 1.3], [fake + .03, 'buzz', .9], [fin, 'whoosh', 1.1], [job, 'horn', .7]],
    camera: t => t < wrong ? {zoom: 1.02 + .14 * exp(-5 * t) + .1 * exp(-6 * abs(t - year)), rot: .01 * sin(t * 4)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          telt(t); const wave = m => [m * 236, 60 + 34 * sin(t * 7 + m), m * .5];
          hero({t, x: 540, y: 1010, s: .96, tilt: .06 * sin(t * 5), bulge: t > year ? 1 : .3, look: .6 * sin(t * 6), feet: null, left: wave(-1), right: wave(1), front: () => turban(.06 * sin(t * 5))});
          kule(540, 1240, 204, t, () => { flat('LØNN 2027', 8, -70, 50, C.ink, {width: 270}); flat(t > year ? '??? kr' : guessed(t), 0, 20, t > year ? 104 : 78, C.red, {width: 340}); }, {light: t > year ? '#ffd83b' : '#8fdcff'});
          for (const m of [-1, 1]) paw(540 + m * (250 + 16 * sin(t * 7 + m)), 1180 + 40 * sin(t * 7 + m), m * .6, 1.05);
          vignette(.55);
        }],
        [wrong, () => {
          // The forecast hits back.
          const u = t - hit, out = u > -.09 ? (u < 0 ? (u + .09) / .09 : 1 - .3 * (1 - exp(-3 * u))) : 0; telt(t, u > 0 ? ['#5d061c', '#c50f2f'] : ['#3b1a80', '#5a1fc4']);
          const hx = 330 - (u > 0 ? 120 * (1 - exp(-7 * u)) : 0);
          hero({t, x: hx, y: 1130 - (u > 0 ? 240 * u * exp(-3 * u) : 0), s: .92, rot: u > 0 ? -.34 * exp(-1.6 * u) : 0, turn: .4, look: .8, bulge: 1, tilt: u > 0 ? .1 * sin(t * 20) : .05 * sin(t * 9), feet: stand(), left: [-200, u > 0 ? -160 : 60, -.8], right: [200, u > 0 ? -140 : 30, .8], front: () => turban(u > 0 ? -.2 + .1 * sin(t * 20) : .05 * sin(t * 9), .4)});
          kule(800, 1200, 190, t, () => flat('FEIL', 0, 0, 130, C.red), {crack: ease(t, hit - .4, hit), light: '#ff9dc6'});
          if (out > 0) { const gx = mix(720, hx + 170, out); let d = `M760 1130`; for (let i = 1; i <= 12; i++) d += ` L${mix(760, gx + 80, i / 12)} ${mix(1130, 1010, i / 12) + (i % 2 ? 34 : -34)}`; line(d, C.ink, 32); line(d, '#c9d2e6', 14); layer(gx, 1010, () => glove(0, 0, PI, 1.7, C.red, '#8c0c28')); bang(u, hx + 90, 990, 330); if (u > 0) for (let i = 0; i < 5; i++) star(hx + 180 * cos(t * 5 + i * 1.26), 730 + 40 * sin(t * 5 + i * 1.26), 36, C.yellow, t * 3 + i); }
          vignette(.5);
        }],
        [many, () => {
          stage(t, 'night', {floor: 1500}); const inn = 500 * (1 - rise(t, many));
          for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const n = j * 4 + i, x = 130 + i * 270 + (j % 2) * 50, y = 840 + j * 190; kort(x, y + inn + 8 * sin(t * 3 + n), .74, .08 * sin(t * 2 + n * 2), t, {sleep: 1}); const v = (t * .7 + hash(n)) % 1; flat('z', x + 70 + 40 * v, y - 90 - 80 * v + inn, 50 + 40 * v, `rgba(255,255,255,${1 - v})`); }
          hero({t, x: 540, y: 1400, s: .72, tilt: .05 * sin(t * 6), look: .8 * sin(t * 4), bulge: .7, feet: null, left: [-210, 10, -.4], right: [210, 10, .4], front: () => turban(.05 * sin(t * 6))});
          vignette(.5);
        }],
        [how, () => {
          stage(t, 'teal', {floor: 1500}); const inn = 600 * (1 - rise(t, how)), url = 'skatteetaten.no', n = Math.floor(clamp((t - site + .25) / .6) * url.length);
          laptop(700, 1040 + inn, 1.1, 0, () => {
            box(-300, -190, 600, 84, 0, '#c9d2e6'); box(-270, -174, 540, 54, 27, '#fff', C.ink, 7); flat(url.slice(0, n) + (n < url.length ? '|' : ''), -236, -146, 42, C.ink, {align: 'left', width: 470, weight: 800});
            [['Lønn', c1], ['Lån', c2], ['Renter', c3]].forEach(([w, v], i) => { const on = t > v; box(-250, -84 + i * 92, 500, 78, 18, on ? C.mint : '#fff', C.ink, 9); box(-226, -70 + i * 92, 50, 50, 10, '#fff', C.ink, 8); if (on) line(`M-216 ${-46 + i * 92} l16 18 l30 -42`, C.green, 14); flat(w, -146, -43 + i * 92, 58, C.ink, {align: 'left', width: 370}); });
          });
          hero({t, x: 175, y: 1210 + inn, s: .78, turn: .4, look: .8, tilt: .05 * sin(t * 8), wink: pulse(t, c3 + .3, .16), feet: stand(), left: [-160, 80, -.2], right: [210, 10 + 14 * sin(t * 9), .4], front: () => turban(.05 * sin(t * 8), .4)});
          vignette(.4);
        }],
        [scam, () => {
          const no = t > fake, u = t - fake; stage(t, no ? 'red' : 'orange', {floor: 1500}); const inn = 500 * (1 - rise(t, scam));
          phone(680, 1050 + inn, 1.06, (no ? .05 * sin(t * 26) * exp(-2 * u) : 0) + .03 * sin(t * 5), () => { box(-254, -406, 508, 160, 0, '#dfe6f2'); flat('Ukjent nummer', 0, -298, 50, '#4b5670', {weight: 800}); if (t > sms - .7) { box(-226, -214, 440, 300, 34, '#fff', C.ink, 10); ['Skattekortet ditt', 'må oppdateres!'].forEach((w, i) => flat(w, -198, -160 + i * 56, 44, C.ink, {align: 'left', width: 330, weight: 800})); flat('Trykk på lenken', -198, -10, 48, C.blue, {align: 'left', width: 330}); line('M-198 22 H124', C.blue, 7); } });
          // The link hangs on a hook.
          if (t > sms - .7) layer(880, 1130 + 14 * sin(t * 4) + inn, () => { line('M40 -900 V-40 C40 70 -90 70 -90 -20', C.ink, 36); line('M40 -900 V-40 C40 70 -90 70 -90 -20', '#c9d2e6', 16); path('M-112 -8 L-90 -66 L-56 -10', '#c9d2e6', C.ink, 10); }, .05 * sin(t * 3));
          if (no) stamp(t, fake, 'FALSK!', 690, 1230, 160, {rot: -.12, width: 540});
          hero({t, x: 185, y: 1190 + inn, s: .84, turn: .4, look: .9, mad: no ? .8 : .3, bulge: no ? 0 : .4, tilt: .05 * sin(t * 10), feet: stand(), left: [-160, 60, -.2], right: [200, no ? -180 : 30, .6], front: () => turban(.05 * sin(t * 10), .4)});
          vignette(.45);
        }],
        [fin, () => {
          box(-200, -200, 1480, 2320, 0, down(0, 1300, '#2ba4f5', '#d9f0ff')); for (let i = 0; i < 5; i++) { const x = ((i * 320 + t * 60) % 1500) - 200, y = 740 + 170 * hash(i); for (const [u, v, r] of [[-70, 10, 50], [0, -20, 70], [74, 8, 52]]) oval(x + u, y + v, r, r * .8, '#fff'); } ground(1480, '#14833f');
          const inn = 500 * (1 - rise(t, fin, 13, 7)), fl = clamp((t - fin - .35) / 1.3), px = mix(350, 620, fl), py = mix(930, 1120, fl) - 330 * sin(fl * PI);
          hero({t, x: 250, y: 1170 + inn, s: .9, turn: .3, look: .8, tilt: .07 * sin(t * 6.4), wink: pulse(t, fin + 1.4, .2), feet: stand(), left: [-190, 70, -.4], right: fl > 0 ? [230, -160 + 20 * sin(t * 9), .8] : [120, -170, .2], front: () => turban(.07 * sin(t * 6.4), .3)});
          layer(800, 1130 + inn, () => { path('M-190 350 V150 Q-190 40 -80 30 H80 Q190 40 190 150 V350Z', '#ff8a00', C.ink, 16); path('M-50 34 L0 110 L50 34Z', '#fff', C.ink, 10); path('M-20 60 H20 L30 190 L0 230 L-30 190Z', C.blue, C.ink, 9); oval(0, -90, 150, 156, '#f2b98a', C.ink, 15); path('M-150 -100 C-170 -280 170 -280 150 -100 C90 -190 -60 -190 -150 -100Z', '#ffcf4a', C.ink, 13); eyes(0, -96, 60, 36, -.7, {shut: t > job ? 1 : 0}); path('M-50 -24 Q0 40 50 -24Z', C.wine, C.ink, 11); for (const m of [-1, 1]) { const up = t > job ? -190 + 24 * sin(t * 12 + m) : 60; line(`M${m * 160} 110 Q${m * 260} ${90 + up * .3} ${m * 240} ${up}`, C.ink, 58); line(`M${m * 160} 110 Q${m * 260} ${90 + up * .3} ${m * 240} ${up}`, '#ff8a00', 34); oval(m * 240, up, 38, 38, '#f2b98a', C.ink, 11); } });
          paperfly(px, py, .62, -.7 + 1.5 * fl);
          if (t > job - .05) card(800, 1400, 330, 120, () => flat('NY JOBB!', 0, 4, 74, C.ink, {width: 290}), {s: rise(t, job), rot: -.04, fill: C.yellow});
          vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'SKATTEETATEN HAR', 540, 306, 112); slam(t, t < guess ? -.35 : guess, 'GJETTET LØNNA DI', 540, 436, 124, {fill: C.yellow, rot: -.02}); note('Skattekortet for 2027 bygger på anslag'); }],
        [wrong, () => { slam(t, t < hit ? wrong : hit, t < hit ? 'GJETTET DE FEIL?' : 'BAKSMELL!', 540, 380, t < hit ? 118 : 176, {fill: C.yellow}); }],
        [many, () => { slam(t, num, '700 000', 540, 360, 210, {fill: C.yellow}); slam(t, num + .4, 'sjekker ikke skattekortet', 540, 510, 74); note('Rundt 700 000, ifølge Skatteetaten 15.12.2026'); }],
        [how, () => { slam(t, how, 'SJEKK TRE TALL', 540, 400, 130, {fill: C.yellow}); note('Skriv inn adressen selv, og logg inn der'); }],
        [scam, () => { slam(t, scam, 'LENKE PÅ SMS?', 540, 380, 136, {fill: C.yellow}); note('Skatteetaten sender aldri lenker uoppfordret'); }],
        [fin, () => { slam(t, fin, 'SEND DENNE', 540, 350, 164, {fill: C.yellow, rot: -.02}); slam(t, fin + .16, 'til en med ny jobb', 540, 476, 86); pill('cashbacknorge.no', 508, 1596, 42, {bg: C.ink, ink: C.paper, edge: C.paper}); }],
      ]);
    },
  };
}});
