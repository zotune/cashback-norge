// 147 · The burglar needs one guess. The list is NordPass' 2026 study, the rate is Sparebørsen's (script.json).
function burglar(tilt = 0, turn = 0) {
  onHead(() => {
    const p = new Path2D('M-140 -40 C-120 -96 120 -110 172 -44 C190 0 176 66 130 88 C70 104 40 74 22 70 C-10 78 -40 104 -92 92 C-136 74 -152 10 -140 -40Z'); p.moveTo(-1, 26); p.ellipse(-57, 26, 56, 52, 0, 0, tau); p.closePath(); p.moveTo(152, 24); p.ellipse(100, 24, 52, 50, 0, 0, tau); p.closePath();
    ctx.fillStyle = '#10131f'; ctx.fill(p, 'evenodd'); ctx.strokeStyle = C.ink; ctx.lineWidth = 9; ctx.stroke(p);
    path('M-128 -112 C-130 -270 170 -290 172 -124 Q20 -176 -128 -112Z', '#2a3040', C.ink, 13); path('M-140 -92 Q20 -168 184 -106 L180 -150 Q20 -210 -136 -136Z', '#47506a', C.ink, 12); oval(22, -262, 32, 32, C.red, C.ink, 10);
  }, tilt, turn);
}
function hvelv(x, y, s, open, t, draw) {
  layer(x, y, () => {
    oval(14, 20, 356, 356, '#02051260'); oval(0, 0, 350, 350, '#7b89a6', C.ink, 18); oval(0, 0, 286, 286, '#0b1026', C.ink, 13);
    ctx.save(); const c = new Path2D(); c.arc(0, 0, 280, 0, tau); ctx.clip(c); draw?.(); ctx.restore();
    // The door swings on its left edge.
    const k = cos(open * 1.9); layer(-280, 0, () => { oval(280, 0, 284, 284, linear(0, -280, 560, 280, '#f3f6fd', '#b9c4dc', '#7b89a6'), C.ink, 15); oval(280, 0, 216, 216, null, '#6b7896', 11); for (let i = 0; i < 12; i++) { const a = i * tau / 12; oval(280 + 248 * cos(a), 248 * sin(a), 14, 14, '#5b6788', C.ink, 6); } layer(280, 0, () => { for (let i = 0; i < 3; i++) { ctx.rotate(tau / 6); line('M-130 0 H130', C.ink, 38); line('M-130 0 H130', C.yellow, 18); } oval(0, 0, 52, 52, C.red, C.ink, 13); }, t * 2 + open * 6); }, 0, Math.abs(k) < .06 ? .06 : k, 1);
  }, 0, s);
}
function loot() { box(-300, -300, 600, 600, 0, '#3a2a08'); for (let i = 0; i < 26; i++) layer(-240 + (i % 7) * 80 + 20 * (Math.floor(i / 7) % 2), 230 - Math.floor(i / 7) * 74, () => coin(.4 * i, 50)); }
function nokkel(x, y, s, rot) { layer(x, y, () => { for (const [c, w] of [[C.ink, 66], [C.yellow, 38]]) { line('M40 0 H330', c, w); line('M250 0 V74 M320 0 V92', c, w * .84); } oval(-40, 0, 104, 104, C.yellow, C.ink, 14); oval(-40, 0, 46, 46, C.ink); line('M-104 -40 Q-90 -74 -58 -82', '#ffffffc0', 14); }, rot, s); }
function pin(x, y, digits, t, ok) { card(x, y, 720, 170, () => { for (let i = 0; i < 6; i++) { box(-324 + i * 110, -56, 98, 112, 18, i < digits ? (ok ? C.mint : C.yellow) : '#d5dceb', C.ink, 9); if (i < digits) flat(String(i + 1), -275 + i * 110, 4, 88, C.ink); } }, {fill: '#fff'}); }
turbo({score: 'turbo-3', build({at, duration}) {
  const inn = at('hook', 1), yes = at('hook', 4), fact = at('fact'), again = at('fact', 5), key = at('key'), doors = at('key', 5), pass = at('pass'), long = at('pass', 4), cash = at('cash'), free = at('cash', 2), prem = at('cash', 5), back = at('cash', 9), fin = at('end'), out = at('end', 2), bio = at('end', 6);
  const steps = [0, 1, 2, 3, 4, 5].map(i => mix(.12, inn - .2, i / 5)), rooms = [['E-POST', '#2f73ff'], ['BILDER', '#ff4a98'], ['HANDEL', '#ff8a00']];
  return {
    captionY: 1560,
    captionHide: [[0, fact], [fin, duration]],
    hits: [{t: .02, power: 20, flash: .8}, ...steps.map(v => ({t: v, power: 12})), {t: inn, power: 40, flash: .4}, {t: yes, power: 50, flash: .5}, {t: fact, power: 14, flash: .4}, {t: again, power: 40, flash: .4}, {t: key, power: 14, flash: .4}, ...[0, 1, 2].map(i => ({t: doors + i * .3, power: 34})), {t: pass, power: 14, flash: .4}, {t: long, power: 40, flash: .4}, {t: cash, power: 14, flash: .4}, {t: free, power: 30}, {t: back, power: 52, flash: .6}, {t: fin, power: 20, flash: .4}, {t: out, power: 60, flash: .6}],
    sfx: [...steps.map(v => [v, 'click', 1.5]), [inn, 'ding', 1.1], [inn + .05, 'boom', .7], [yes, 'coins', 1.1], [fact, 'swing', .7], [again, 'horn', .9], [key, 'whoosh', .9], ...[0, 1, 2].flatMap(i => [[doors + i * .3, 'pop', 1.2], [doors + i * .3 + .02, 'punch', .7]]), [pass, 'swing', .7], [long, 'boom', .8], [long + .3, 'buzz', .8], [cash, 'swing', .6], [free, 'pop', 1.1], [prem, 'pop', 1], [back, 'coins', 1.2], [back, 'punch', 1], [fin, 'swing', 1], [out, 'punch', 1.4], [out + .02, 'boom', .8], [bio, 'pop', 1]],
    camera: t => t < fact ? {zoom: 1.02 + .14 * exp(-5 * t) + .1 * exp(-6 * abs(t - yes)), rot: .01 * sin(t * 5)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          stage(t, 'night', {floor: 1480}); const open = ease(t, inn, yes + .1), n = steps.filter(v => t >= v).length;
          hvelv(640, 1010, 1.04, open, t, loot); if (open > .5) glow(640, 1010, 420, '#ffd83b90');
          hero({t, x: 220, y: 1150, s: .92, turn: .4, look: .9, tilt: .06 * sin(t * 8), wink: pulse(t, yes + .2, .16), feet: stand(), left: t > yes ? [-200, -190 + 24 * sin(t * 13), -1] : [-170, 90, -.3], right: t > yes ? [212, -190 - 24 * sin(t * 13), 1] : [150, 170, .2], front: () => burglar(.06 * sin(t * 8), .4)});
          pin(620, 1410, n, t, t > inn); if (n < 6) paw(345 + n * 110, 1470 - 30 * abs(sin(t * 14)), 0, 1.1);
          if (t > yes) coins(t - yes, 660, 1050, 30);
          vignette(.6);
        }],
        [fact, () => {
          stage(t, 'orange', {floor: 1480}); const inn2 = 500 * (1 - rise(t, fact));
          for (const [x, h, w, n, col] of [[540, 400, '123456', '1', C.yellow], [216, 270, 'admin', '2', '#d5dceb'], [864, 200, '12345678', '3', '#e59b45']]) { box(x - 158, 1490 - h + inn2, 316, h + 20, 14, col, C.ink, 15); flat(n, x, 1490 - h + 90 + inn2, 130, C.ink); card(x, 1490 - h + 196 + inn2, 288, 84, () => flat(w, 0, 3, 56, C.ink, {width: 260}), {r: 16}); }
          hero({t, x: 540, y: 850 + inn2 - 26 * abs(sin(t * 8)), s: .74, tilt: .07 * sin(t * 8), wink: pulse(t, again + .2, .16), feet: stand(), ...cheer(t, 200, 210), front: () => burglar(.07 * sin(t * 8))});
          if (t > again) party(t - again, 540, 900);
          vignette();
        }],
        [key, () => {
          stage(t, 'violet', {floor: 1480}); const n = [0, 1, 2].filter(i => t > doors + i * .3).length;
          rooms.forEach(([w, col], i) => { const x = 200 + i * 340, k = ease(t, doors + i * .3 - .06, doors + i * .3 + .16); box(x - 142, 770, 284, 710, 14, '#0b1026', C.ink, 16); if (k > 0) glow(x, 1120, 260, '#ffd83bd0'); layer(x - 130, 1130, () => { box(0, -346, 260, 692, 10, linear(0, 0, 260, 0, col, C.ink + '40'), C.ink, 14); box(34, -290, 192, 250, 10, '#ffffff30', C.ink, 9); box(34, 20, 192, 270, 10, '#ffffff30', C.ink, 9); oval(218, 0, 22, 22, C.yellow, C.ink, 8); }, 0, mix(1, .22, k), 1); card(x, 706, 290, 96, () => flat(w, 0, 3, 60, C.ink, {width: 260}), {r: 18, fill: n > i ? C.mint : C.paper}); });
          const x = mix(130, 900, ease(t, doors - .5, doors + .8));
          hero({t, x, y: 1190 - 20 * abs(sin(t * 15)), s: .8, rot: .06, turn: .4, look: .9, tilt: .06 * sin(t * 12), feet: run(t), left: [-190, -60 + 40 * sin(t * 15), -.8], right: [200, -110, .8], front: () => burglar(.06 * sin(t * 12), .4)});
          nokkel(x + 190, 1040 - 20 * abs(sin(t * 15)), .78, -.5 + .1 * sin(t * 15)); paw(x + 160, 1100 - 20 * abs(sin(t * 15)), .8, .84);
          vignette();
        }],
        [pass, () => {
          stage(t, 'teal', {floor: 1480}); const shut = t > long, sh = shut ? 9 * sin(t * 40) * exp(-2 * (t - long)) : 0, bytes = 'k7#Vq!x9Lm@2pZ&tR5';
          layer(660 + sh, 1040, () => { path('M0 -400 L320 -290 V40 C320 260 160 380 0 440 C-160 380 -320 260 -320 40 V-290Z', linear(-320, 0, 320, 0, '#0fae6b', '#0a7f8c'), C.ink, 18); path('M0 -340 L264 -250 V40 C264 220 130 330 0 380Z', '#ffffff22'); box(-120, -90, 240, 190, 30, C.yellow, C.ink, 14); path('M-74 -90 V-160 C-74 -260 74 -260 74 -160 V-90', null, C.ink, 42); path('M-74 -90 V-160 C-74 -260 74 -260 74 -160 V-90', null, '#dfe6f2', 18); oval(0, -10, 28, 28, C.ink); line('M0 0 V50', C.ink, 20); }, 0, rise(t, pass));
          const m = Math.floor(clamp((t - pass - .2) / .9) * bytes.length); card(640, 1370, 760, 130, () => flat(bytes.slice(0, m), 0, 4, 78, C.deep, {width: 700}), {fill: shut ? C.mint : C.paper});
          hero({t, x: 220, y: 1170, s: .88, rot: shut ? -.09 : 0, turn: .4, look: .8, mad: .9, tilt: .05 * sin(t * 20), feet: stand(), left: [130, -20 + sh, .5], right: [240, -20 + sh, .5], front: () => burglar(.05 * sin(t * 20), .4)});
          vignette();
        }],
        [cash, () => {
          const won = t > back; stage(t, won ? 'green' : 'blue', {floor: 1480});
          card(280, 900, 460, 540, () => { flat('GRATIS', 0, -110, 118, C.deep, {width: 410}); flat('én enhet', 0, 50, 72, '#4b5670'); flat('om gangen', 0, 130, 72, '#4b5670'); }, {s: t < free - .1 ? 0 : rise(t, free - .1), rot: -.03, head: 'NordPass', headFill: '#7b89a6'});
          card(800, 900, 460, 540, () => { flat(won ? '28,5 %' : '?', 0, -60, won ? 150 : 220, won ? C.red : C.ink, {width: 410}); flat(won ? 'tilbake' : '', 0, 90, 92, C.ink); }, {s: t < prem - .1 ? 0 : rise(t, prem - .1), rot: .03, head: 'Premium', headFill: C.green, fill: won ? C.yellow : C.paper});
          hero({t, x: 540, y: 1360, s: .68, tilt: .06 * sin(t * 7), bulge: won && t < back + .4 ? 1 : 0, wink: pulse(t, back + .55, .16), feet: null, ...(won ? cheer(t, 170, 210) : {left: [-200, 30, -.4], right: [200, 30, .4]})});
          if (won) coins(t - back, 800, 1000, 28);
          vignette(.45);
        }],
        [fin, () => {
          // The door has the last word.
          stage(t, 'red', {floor: 1480}); const shut = t > out, u = t - out, k = ease(t, out - .16, out);
          box(560, 620, 420, 870, 14, '#0b1026', C.ink, 18); layer(574, 1056, () => { box(0, -420, 392, 840, 10, linear(0, 0, 392, 0, '#0fae6b', '#0a7f4c'), C.ink, 15); box(44, -350, 304, 300, 12, '#ffffff28', C.ink, 10); box(44, 20, 304, 320, 12, '#ffffff28', C.ink, 10); oval(336, 0, 28, 28, C.yellow, C.ink, 9); }, 0, mix(.2, 1, k), 1);
          if (shut) { bang(u, 520, 1080, 340); card(770, 1010, 330, 130, () => flat('STENGT', 0, 4, 80, C.red, {width: 290}), {rot: -.08, s: rise(t, out)}); }
          const x = shut ? 300 - 60 * (1 - exp(-6 * u)) : 520, spin = shut ? -6.283 * (1 - exp(-5 * u)) : .1;
          hero({t, x, y: 1170 - (shut ? 460 * u * exp(-3.4 * u) : 0), s: .84, rot: spin, bulge: 1, look: shut ? .8 : 0, tilt: .08 * sin(t * 14), feet: stand(), left: [-220, -90 + 26 * sin(t * 15), -.8], right: [220, -90 - 26 * sin(t * 15), .8], front: () => burglar(.08 * sin(t * 14))});
          vignette(.5);
        }],
      ]);
    },
    overlay(t) {
      ad('NordPass');
      cut(t, [
        [-1, () => { slam(t, -.4, t < inn ? 'JEG GJETTER ...' : 'JEG ER INNE!', 540, 330, 128, {fill: t < inn ? C.paper : C.yellow}); slam(t, -.35, '123456', 540, 478, 180, {fill: t < inn ? C.yellow : C.paper, rot: -.02}); }],
        [fact, () => { slam(t, fact, 'VERDENS VANLIGSTE', 540, 326, 106); slam(t, t < again ? fact + .1 : again, t < again ? 'PASSORD' : 'IGJEN!', 540, 440, 142, {fill: C.yellow}); note('NordPass 2026: øverst sju av åtte år'); }],
        [key, () => { slam(t, key, 'ETT PASSORD', 540, 350, 136); slam(t, doors, 'ÅPNER ALT', 540, 490, 150, {fill: C.yellow}); }],
        [pass, () => { slam(t, pass, 'NORDPASS HUSKER', 540, 350, 116); slam(t, long, 'DE LANGE', 540, 480, 150, {fill: C.yellow}); }],
        [cash, () => { slam(t, cash, 'TO VALG', 540, 400, 158, {fill: C.yellow}); note('Når kjøpet er godkjent · tidsbegrenset sats via Sparebørsen'); }],
        [fin, () => outro(t, fin, bio, 'STENG TYVEN UTE', '28,5 % tilbake på Premium', {size: 118, small: 72})],
      ]);
    },
  };
}});
