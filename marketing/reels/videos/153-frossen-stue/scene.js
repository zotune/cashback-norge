// 153 · Paid for asking. The 120 kr is a one-off for the enquiry itself, not cashback on a purchase (script.json).
function pingvin(x, y, s, t, {tilt = 0, shades = false, hot = 0, wing = 0, brow = 0} = {}) {
  layer(x, y, () => {
    for (const m of [-1, 1]) oval(m * 62, 246, 66, 28, C.orange, C.ink, 12);
    for (const m of [-1, 1]) { const w = wing + .1 * sin(t * 9 + m); layer(m * 142, 20, () => path('M-34 -30 C30 -40 56 60 20 170 C-20 160 -44 60 -34 -30Z', '#1a2350', C.ink, 13), m * -(.2 + 1.7 * w), m, 1); }
    path('M0 -300 C-150 -300 -176 -120 -176 40 C-176 200 -100 250 0 250 C100 250 176 200 176 40 C176 -120 150 -300 0 -300Z', '#1a2350', C.ink, 16); path('M0 -190 C-60 -250 -130 -190 -112 -110 C-140 0 -126 210 0 214 C126 210 140 0 112 -110 C130 -190 60 -250 0 -190Z', '#fffdf4', C.ink, 9);
    if (shades) { path('M-112 -190 H-10 L-22 -120 H-94Z M10 -190 H112 L94 -120 H22Z', '#0b0f20', C.ink, 11); line('M-14 -180 H14', C.ink, 12); } else { eyes(0, -154, 50, 30, .5 * sin(t * 3)); if (brow) line('M-90 -206 Q-54 -224 -20 -206 M24 -236 Q60 -262 96 -234', C.ink, 16); }
    path('M-40 -106 Q0 -132 40 -106 L0 -56Z', C.orange, C.ink, 11); if (hot) for (const m of [-1, 1]) layer(m * 130, -200 + 120 * ((t * 1.1 + m * .2) % 1), () => path('M0 -26 C-26 8 -18 24 0 24 C18 24 26 8 0 -26Z', '#6fd0ff', C.ink, 7));
  }, tilt, s);
}
function istapper(t, k = 1) { for (let i = 0; i < 15; i++) { const h = (90 + 150 * hash(i)) * k; if (h > 6) path(`M${-40 + i * 80} 596 h70 l-35 ${h}Z`, linear(0, 596, 0, 596 + h, '#ffffff', '#9fe0ff'), C.ink, 10); } }
function stue(t, cold) {
  box(-200, -200, 1480, 2320, 0, cold ? down(0, 1440, '#5fa8e0', '#cfeeff') : down(0, 1440, '#ff9d1c', '#ffd98a')); for (let i = 0; i < 9; i++) line(`M${-60 + i * 150} 590 V1440`, cold ? '#ffffff40' : '#fffdf440', 10);
  box(-200, 560, 1480, 40, 0, cold ? '#dff4ff' : '#fff7e5', C.ink, 12); ground(1440, cold ? '#a9d8f5' : '#a4561c');
  box(716, 700, 280, 300, 14, cold ? '#0d1c4a' : '#8fdcff', C.ink, 17); line('M856 704 V996 M720 850 H992', '#fffdf4', 18); if (cold) for (let i = 0; i < 9; i++) { const v = (t * .5 + hash(i)) % 1; oval(740 + 232 * hash(i + 3), 716 + 270 * v, 8, 8, '#fff'); }
}
function sofa(x, y, s, col = '#5a1fc4', dark = '#2f0f80') { layer(x, y, () => { box(-400, -250, 800, 280, 60, col, C.ink, 17); box(-360, -60, 720, 130, 36, dark, C.ink, 15); for (const m of [-1, 1]) box(m * 390 - 74, -130, 148, 230, 48, col, C.ink, 16); for (const m of [-1, 1]) box(m * 330 - 20, 96, 40, 50, 8, '#5b2a0e', C.ink, 11); }, 0, s); }
function varmepumpe(x, y, s, t, {awake = 1, glad = 0} = {}) {
  layer(x, y, () => {
    if (awake) for (let i = 0; i < 9; i++) { const v = (t * .9 + i / 9) % 1; line(`M${-230 + (i % 5) * 116} ${130 + 330 * v} q${34 * sin(t * 6 + i)} 40 0 80 t0 80`, `rgba(255,${120 + 90 * v},40,${.8 * (1 - v)})`, 26); }
    box(-330, -130, 660, 250, 54, '#02051240'); box(-340, -144, 660, 250, 54, linear(0, -144, 0, 106, '#ffffff', '#dfe6f2'), C.ink, 17); box(-290, 40, 560, 44, 18, awake ? '#ff7a1c' : '#47506a', C.ink, 12); eyes(-10, -50, 104, 40, .4 * sin(t * 3), {shut: awake ? glad : -1}); box(208, -110, 80, 40, 12, awake ? C.mint : C.red, C.ink, 8);
  }, .02 * sin(t * 6), s);
}
// A block of ice around whatever stands behind it. crack: 0 to 1.
function isblokk(x, y, w, h, crack) { layer(x, y, () => { path(`M${-w / 2} ${-h / 2 + 40} L${-w / 2 + 50} ${-h / 2} H${w / 2 - 30} L${w / 2} ${-h / 2 + 60} V${h / 2} H${-w / 2}Z`, 'rgba(180,232,255,.5)', C.ink, 17); path(`M${-w / 2 + 26} ${-h / 2 + 60} L${-w / 2 + 64} ${-h / 2 + 24} H${-w / 2 + 150} L${-w / 2 + 40} ${h / 2 - 120}Z`, '#ffffff80'); line(`M${w / 2 - 60} ${-h / 2 + 110} V40 M${w / 2 - 100} ${-h / 2 + 90} V${-h / 2 + 220}`, '#ffffffb0', 18); if (crack) { ctx.save(); ctx.setLineDash([1500 * crack, 3000]); line(`M20 ${-h / 2} L-40 ${-h / 4} L50 -30 L-60 ${h / 5} L10 ${h / 2} M-40 ${-h / 4} L${-w / 2 + 30} ${-h / 5} M50 -30 L${w / 2 - 20} 40`, C.ink, 13); ctx.restore(); } }); }
turbo({score: 'turbo-1', build({at, duration}) {
  const get = at('hook', 2), sum = at('hook', 3), ask = at('hook', 6), offer = at('offer'), free = at('offer', 4), pump = at('offer', 7), cash = at('cash'), via = at('cash', 3), paid = at('cash', 7), no = at('no'), buy = at('no', 2), honest = at('honest'), really = at('honest', 5), fin = at('end'), bio = at('end', 5);
  return {
    captionY: 1560,
    captionHide: [[0, offer], [fin, duration]],
    hits: [{t: .02, power: 20, flash: .8}, {t: get, power: 18}, {t: sum, power: 72, flash: .8}, {t: ask, power: 24}, {t: offer, power: 14, flash: .4}, {t: free, power: 46, flash: .4}, {t: pump, power: 26}, {t: cash, power: 14, flash: .4}, {t: via, power: 24}, {t: paid, power: 56, flash: .6}, {t: no, power: 14, flash: .4}, {t: buy, power: 50, flash: .4}, {t: honest, power: 14, flash: .4}, {t: really, power: 24}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'whoosh', .9], [.1, 'click', 1.2], [.25, 'click', 1.2], [.4, 'click', 1.2], [get, 'scratch', .8], [sum, 'punch', 1.4], [sum + .02, 'splash', .9], [sum + .04, 'coins', 1.1], [ask, 'pop', 1], [offer, 'swing', .7], [free, 'punch', 1.1], [free + .04, 'bell', .6], [pump, 'whoosh', 1.1], [cash, 'swing', .6], [via, 'click', 1.6], [paid, 'coins', 1.4], [paid, 'punch', 1], [no, 'swing', .6], [buy, 'punch', 1.2], [buy + .03, 'buzz', .7], [honest, 'scratch', .9], [really, 'boing', .8], [fin, 'splash', .9], [bio, 'pop', 1]],
    camera: t => t < offer ? {zoom: 1.02 + .14 * exp(-5 * t) + .1 * exp(-6 * abs(t - sum)), rot: t < sum ? .004 * sin(t * 60) : .012 * sin(t * 8)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Frozen solid in the living room, until somebody mentions money.
          const out = t > sum, u = t - sum; stue(t, true); istapper(t); sofa(470, 1360, 1.05); pingvin(880, 1230, .8, t, {tilt: .05 * sin(t * 8), wing: out ? .7 : 0});
          const sh = out ? 0 : 5 * sin(t * 70) * (1 + 2 * ease(t, get, sum));
          hero({t: out ? t : .5, x: 420 + sh, y: 1160 - (out ? 260 * u * exp(-2.4 * u) : 0), s: .92, bulge: out ? (u < .4 ? 1 : 0) : 1, tilt: out ? .08 * sin(t * 9) : .1, wink: pulse(t, ask + .2, .16), feet: stand(), ...(out ? cheer(t, 200, 216) : {left: [-120, 40, .7], right: [120, 40, -.7]})});
          if (!out) isblokk(420 + sh, 1140, 520, 700, ease(t, get - .1, sum)); else { bang(u, 420, 1100, 440, '#bfeaff', .3); spray(u, 420, 1100, 30, {speed: 1700, up: 600, draw: i => path('M-30 20 L0 -36 L34 24Z', i % 2 ? '#dff4ff' : '#9fe0ff', C.ink, 7)}); coins(u, 420, 1050, 34); }
          if (!out) for (let i = 0; i < 4; i++) { const v = (t * .9 + i / 4) % 1; oval(480 + 60 * v, 1010 - 90 * v, 22 + 40 * v, 18 + 32 * v, `rgba(255,255,255,${.8 * (1 - v)})`); }
          vignette(.4);
        }],
        [offer, () => {
          const on = t > pump - .15; stue(t, !on); if (!on) istapper(t, .8);
          varmepumpe(560, 760, 1.1, t, {awake: on ? 1 : 0, glad: 1}); sofa(560, 1390, .96);
          hero({t, x: 330, y: 1230, s: .82, tilt: .06 * sin(t * (on ? 7 : 30)), look: .4, wink: pulse(t, pump + .35, .16), bulge: on ? 0 : .4, feet: null, ...(on ? cheer(t, 160, 210) : {left: [-100, 50, .8], right: [100, 50, -.8]})});
          pingvin(810, 1210, .7, t, {hot: on ? 1 : 0, tilt: .05 * sin(t * 6), wing: on ? .4 : 0});
          if (t > free - .05) stamp(t, free, 'GRATIS TILBUD', 560, 1400, 96, {col: C.green, bg: '#eafff5', rot: -.06, width: 760});
          vignette(.4);
        }],
        [cash, () => {
          const won = t > paid, sent = t > via; stage(t, won ? 'green' : 'blue', {floor: 1480}); const inn = 500 * (1 - rise(t, cash));
          phone(690, 1040 + inn, 1.02, .03 * sin(t * 6), () => {
            if (won) { box(-254, -406, 508, 828, 0, C.yellow); flat('120 kr', 0, -20, 170, C.ink, {width: 450}); flat('for å spørre', 0, 110, 76, C.ink); return; }
            box(-254, -406, 508, 160, 0, C.blue); flat('Tilbud, takk!', 0, -300, 66, '#fff', {width: 430}); ['Navn', 'E-post', 'Sted'].forEach((w, i) => { box(-220, -220 + i * 128, 440, 100, 18, '#fff', C.ink, 9); flat(w, -192, -168 + i * 128, 54, '#7b89a6', {align: 'left', weight: 800}); if (t > cash + .15 + i * .16) line(`M130 ${-174 + i * 128} l20 24 l38 -50`, C.green, 16); }); box(-220, 200, 440, 124, 28, sent ? C.mint : C.red, C.ink, 12); flat(sent ? 'SENDT!' : 'SEND', 0, 266, 78, sent ? C.ink : '#fff');
          });
          if (!won) paw(700 + 210 * ease(t, via + .08, via + .3), 1340 + 70 * ease(t, via + .08, via + .3) - 20 * pulse(t, via, .1) + inn, 0, 1.3);
          hero({t, x: 215, y: 1170 + inn, s: .88, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < paid + .4 ? 1 : 0, wink: pulse(t, paid + .6, .18), feet: stand(), ...(won ? cheer(t, 200, 204) : {left: [-160, 80, -.2], right: [220, 20, .4]})});
          if (won) coins(t - paid, 700, 950, 34);
          vignette();
        }],
        [no, () => {
          const hit = t > buy, u = t - buy; stage(t, hit ? 'green' : 'orange', {floor: 1480});
          layer(660 + (hit ? 260 * u : 0), 1090, () => { path('M-260 -190 H-200 L-140 130 H190 L250 -120 H-178Z', '#dfe6f2', C.ink, 18); for (let i = 0; i < 4; i++) line(`M${-110 + i * 84} -110 L${-90 + i * 72} 120`, '#8c9bbd', 10); for (const m of [-90, 150]) oval(m, 206, 42, 42, '#2b2f3d', C.ink, 12); varmepumpe(30, -190, .56, t, {awake: 0}); }, hit ? .3 * u : .03 * sin(t * 8), 1.1);
          if (hit) { layer(660, 1040, () => { oval(0, 0, 290, 290, null, C.ink, 90); oval(0, 0, 290, 290, null, C.red, 58); line('M-200 -200 L200 200', C.ink, 90); line('M-206 -206 L206 206', C.red, 58); }, 0, rise(t, buy, 18, 8)); }
          hero({t, x: 200, y: 1180, s: .86, turn: .3, look: .8, tilt: .07 * sin(t * 8), wink: pulse(t, buy + .35, .16), feet: stand(), left: [-160, 80, -.2], right: [190, hit ? -200 : 40, .6]});
          vignette(.4);
        }],
        [honest, () => {
          // The penguin has filled in forty forms.
          stage(t, 'violet', {floor: 1480}); const inn = 500 * (1 - rise(t, honest));
          for (let i = 0; i < 9; i++) layer(790 + 14 * sin(i * 5), 1440 - i * 40 + inn, () => { box(-190, -26, 380, 52, 8, '#fff', C.ink, 9); line('M-160 -4 H70', '#b9c4dc', 9); }, .05 * sin(i * 3 + t * 2));
          pingvin(790, 860 + inn, .74, t, {brow: 1, tilt: .08 * sin(t * 4), wing: .25});
          hero({t, x: 270, y: 1170 + inn, s: .92, turn: .3, look: .9, mad: t > really ? .5 : .3, tilt: -.05 + .03 * sin(t * 6), feet: stand(), left: [-190, 60, -.4], right: [236, -110 + 20 * sin(t * 12), .6]});
          if (t > really - .1) card(420, 760, 500, 170, () => flat('Mener du det?', 0, 4, 72, C.ink, {width: 450}), {s: rise(t, really - .06), rot: -.04});
          vignette(.45);
        }],
        [fin, () => {
          stue(t, false); const inn = 500 * (1 - rise(t, fin, 13, 7)), hop = 16 * abs(sin(t * 6.4));
          layer(890, 1150 + inn, () => { line('M0 300 Q-20 60 10 -120', C.ink, 48); line('M0 300 Q-20 60 10 -120', '#a4561c', 24); for (let i = 0; i < 6; i++) layer(10, -130, () => path('M0 0 C70 -80 190 -60 230 40 C150 0 80 10 0 0Z', '#14bd77', C.ink, 11), i * 1.05 + .05 * sin(t * 3)); });
          varmepumpe(560, 730, .74, t, {glad: 1}); path('M-200 1470 Q540 1420 1280 1470 V2200 H-200Z', '#4fb8ea', C.ink, 12);
          pingvin(760, 1250 + inn - hop, .84, t, {shades: true, wing: .5, tilt: .07 * sin(t * 6.4)}); layer(760, 1420 + inn - hop, () => { oval(0, 0, 230, 66, C.red, C.ink, 15); oval(0, -8, 140, 34, '#4fb8ea', C.ink, 12); for (let i = 0; i < 4; i++) line(`M${-196 + i * 130} -14 l20 36`, '#fff', 24); });
          hero({t, x: 290, y: 1170 + inn - hop, s: .92, tilt: .07 * sin(t * 6.4), wink: pulse(t, fin + .7, .2), feet: stand(), ...cheer(t, 190, 214)});
          vignette(.3);
        }],
      ]);
    },
    overlay(t) {
      ad('Klimatime');
      cut(t, [
        [-1, () => { if (t < sum) { slam(t, -.4, 'FRYSER DU?', 540, 350, 160, {fill: C.yellow}); slam(t, get, 'FÅ ...', 540, 508, 116); } else { slam(t, sum, 'FÅ 120 KR', 540, 362, 160, {fill: C.yellow, rot: -.02}); slam(t, ask, 'for å spørre om pris', 540, 494, 84); } }],
        [offer, () => { slam(t, offer, 'VARMEPUMPE?', 540, 390, 146, {fill: C.yellow}); }],
        [cash, () => { slam(t, t < paid ? cash : paid, t < paid ? 'SEND SKJEMAET' : '120 KR', 540, 400, t < paid ? 124 : 180, {fill: C.yellow}); note('Via Sparebørsen, når forespørselen er godkjent'); }],
        [no, () => { slam(t, no, 'IKKE KJØP NOE', 540, 370, 128, {fill: C.yellow}); slam(t, buy + .1, 'hvis du ikke vil', 540, 490, 84); }],
        [honest, () => { slam(t, honest, 'MEN SPØR BARE', 540, 350, 124); slam(t, really, 'HVIS DU VURDERER DET', 540, 470, 90, {fill: C.yellow}); }],
        [fin, () => outro(t, fin, bio, 'TIN STUA!', '120 kr for å spørre', {size: 170, small: 82})],
      ]);
    },
  };
}});
