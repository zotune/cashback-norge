// 143 · Deleting the app does not end the subscription. Steps are Apple's and Google's own (script.json).
function appen(x, y, s, rot, t, {name = 'TRENING+', col = '#7434e6', mad = 1, bill = '', dizzy = false} = {}) {
  layer(x, y, () => {
    if (bill) card(262, -196, 250, 116, () => flat(bill, 0, 4, 76, C.red, {width: 210}), {rot: .12 + .04 * sin(t * 13), r: 20});
    for (const m of [-1, 1]) { const d = `M${m * 150} 40 Q${m * 250} ${20 + 30 * sin(t * 15)} ${m * 236} ${-90 + 24 * sin(t * 15 + m)}`; line(d, C.ink, 46); line(d, col, 24); oval(m * 236, -104 + 24 * sin(t * 15 + m), 36, 38, col, C.ink, 11); }
    box(-160, -160, 330, 340, 76, '#02051255'); box(-170, -176, 340, 340, 76, linear(-170, -176, 170, 164, '#ffffff', col, col), C.ink, 16);
    if (dizzy) for (const m of [-1, 1]) line(`M${m * 66 - 32} -72 l64 60 M${m * 66 + 32} -72 l-64 60`, C.ink, 17); else eyes(0, -40, 68, 48, .5 * sin(t * 4), {mad});
    path(dizzy ? 'M-50 74 Q-25 44 0 74 T50 74' : 'M-84 44 Q0 96 84 44 Q60 126 0 126 Q-60 126 -84 44Z', dizzy ? null : C.wine, C.ink, 12);
    if (!dizzy) for (const u of [-40, 0, 40]) path(`M${u - 17} ${66 - abs(u) * .2} h34 l-17 32Z`, '#fff', C.ink, 6);
    flat(name, 0, 196, 48, '#fff', {width: 330});
  }, rot, s);
}
function bin(x, y, s, t, lid1 = 0, shake = 0) { // lid1: null leaves the lid out
  layer(x + shake * 10 * sin(t * 60), y, () => {
    path('M-230 -250 H230 L190 250 H-190Z', linear(-230, 0, 230, 0, '#9fb0cc', '#5b6788'), C.ink, 17); for (const u of [-110, 0, 110]) line(`M${u} -200 L${u * .84} 206`, C.ink, 15);
    if (lid1 !== null) layer(230, -256 - 40 * lid1, () => { box(-490, -44, 520, 66, 26, '#c9d2e6', C.ink, 16); path('M-300 -44 V-92 H-160 V-44', null, C.ink, 20); }, 1.15 * lid1 + .05 * shake * sin(t * 40));
  }, .03 * shake * sin(t * 46), s);
}
function mallet(x, y, rot, s = 1) { layer(x, y, () => { line('M0 90 V-250', C.ink, 44); line('M0 90 V-250', '#c98b4c', 22); box(-190, -400, 380, 190, 40, linear(0, -400, 0, -210, '#ff5a6c', '#c50f2f'), C.ink, 16); for (const m of [-1, 1]) box(m * 150 - 24, -406, 48, 202, 18, C.yellow, C.ink, 11); }, rot, s); }
function listrow(y, text, {icon = C.blue, on = false, sub = ''} = {}) { box(-228, y - 62, 456, 124, 26, on ? C.yellow : '#fff', on ? C.ink : '#d5dceb', on ? 11 : 5); box(-206, y - 36, 72, 72, 20, icon); flat(text, -112, sub ? y - 16 : y + 3, 47, C.ink, {align: 'left', width: 300, weight: 800}); if (sub) flat(sub, -112, y + 32, 31, '#7b89a6', {align: 'left', width: 300, weight: 800}); if (!sub) line(`M196 ${y - 16} l16 16 l-16 16`, '#7b89a6', 9); }
turbo({score: 'turbo-0', build({at, duration}) {
  const gone = at('hook', 2), but = at('hook', 3), alive = at('hook', 5), sum = at('sum'), year = at('sum', 5), ios = at('iphone'), set = at('iphone', 3), me = at('iphone', 6), subs = at('iphone', 10), droid = at('android'), play = at('android', 3), find = at('android', 7), kill = at('kill'), smack = at('kill', 1), last = at('kill', 5), fin = at('end'), save = at('end', 0), check = at('end', 3);
  const names = [['TRENING+', '#7434e6', '99 kr'], ['FOTO PRO', '#e5287d', '49 kr'], ['STRØMME', '#0f8be0', '129 kr'], ['SØVN+', '#12a0ad', '79 kr'], ['SPILL', '#ff6a00', '59 kr']];
  return {
    captionY: 1560,
    captionHide: [[0, sum], [fin, duration]],
    hits: [{t: .02, power: 26, flash: .7}, {t: gone, power: 26}, {t: alive, power: 66, flash: .8}, {t: sum, power: 14, flash: .4}, {t: year, power: 54, flash: .6}, {t: ios, power: 14, flash: .4}, ...[set, me, subs].map(v => ({t: v, power: 22})), {t: droid, power: 14, flash: .4}, {t: play, power: 22}, {t: find, power: 26}, {t: kill, power: 14, flash: .4}, ...[0, .34, .68].map(d => ({t: smack + d, power: 44, flash: .3})), {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'swing', 1], [.24, 'pop', 1], [gone, 'click', 1.2], [but, 'riser', 1.1], [alive, 'boom', 1], [alive, 'horn', 1], [alive + .04, 'punch', 1], [sum, 'swing', .7], [year, 'punch', 1.2], [year + .04, 'kaching', .8], [ios, 'whoosh', .7], ...[set, me, subs].flatMap(v => [[v, 'click', 1.3], [v + .02, 'pop', .8]]), [droid, 'whoosh', .7], [play, 'click', 1.3], [find, 'click', 1.3], [find + .02, 'ding', .8], ...[0, .34, .68].flatMap(d => [[smack + d - .08, 'swing', .8], [smack + d, 'punch', 1.2]]), [last, 'bell', .8], [fin, 'boing', .8], [check, 'pop', 1]],
    camera: t => t < sum ? {zoom: 1.02 + .12 * exp(-6 * t) + .1 * ease(t, but, alive) * (t < alive ? 1 : exp(-8 * (t - alive))), y: 960 + 60 * ease(t, but, alive) * (t < alive ? 1 : exp(-8 * (t - alive)))} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          // Into the bin, and out again.
          const out = t > alive, u = t - alive; stage(t, out ? 'red' : 'sky', {x: 620, y: 1000});
          const drop = clamp((t + .22) / (gone + .24)), peek = out ? 0 : ease(t, but, but + .16), rattle = out ? 0 : ease(t, but - .1, but + .2);
          const top = out ? 1220 - 320 * spring(u, 11, 5) : mix(800, 1290, drop * drop);
          const open = out ? 1 : drop < 1 ? .8 : .32 * peek;
          if (peek) { box(410, 980, 420, 130, 40, '#0a0f1f'); eyes(540, 1044, 62, 40 * peek, .7 * sin(t * 9), {mad: 1}); }
          bin(620, 1330, 1.02, t, open, rattle);
          if (out || drop < 1) appen(620, top, .98, out ? .07 * sin(t * 9) : .5 * sin(t * 9) * (1 - drop) - .2, t, {bill: out ? '99 kr' : '', mad: out ? 1 : 0});
          if (out || drop < 1) bin(620, 1330, 1.02, t, null, rattle);
          if (out) { bang(u, 620, 1060, 380, C.yellow, .3); spray(u, 620, 1080, 20, {seed: 8, speed: 1300, up: 900, life: 1.2, draw: i => box(-18, -12, 36, 24, 6, ['#c9d2e6', '#5b6788', '#fff'][i % 3], C.ink, 5)}); }
          hero({t, x: 210 - (out ? 30 : 0), y: 1200, s: .84, rot: out ? -.14 : 0, turn: .3, look: .8, tilt: out ? .04 * sin(t * 40) : .06 * sin(t * 7), bulge: out ? 1 : 0, wink: pulse(t, gone + .1, .16), feet: stand(), left: out ? [-216, -170 + 24 * sin(t * 24), -.9] : [-170, 100, -.2], right: out ? [216, -170 - 24 * sin(t * 24), .9] : [mix(230, 200, drop), mix(-190, 10, drop), .4]});
          vignette(.45);
        }],
        [sum, () => {
          // Twelve charges fall into one tall pile.
          const won = t > year; stage(t, won ? 'red' : 'violet', {floor: 1480});
          const n = min(12, Math.floor(12.4 * clamp((t - sum - .1) / (year - sum - .1))));
          for (let i = 0; i < n; i++) { const on = sum + .1 + i * (year - sum - .1) / 12.4, y = 1440 - i * 62; layer(700 + 14 * sin(i * 9), mix(y - 400, y, clamp((t - on) / .09)), () => { box(-210, -34, 420, 66, 12, i % 2 ? '#fff' : '#ffe7ea', C.ink, 9); flat('99 kr', -80, 2, 50, C.red); flat(['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'des'][i], 130, 2, 42, '#7b89a6', {weight: 800}); }, .03 * sin(i * 5)); }
          if (won) appen(700, 1440 - 12 * 62 - 74 - 26 * abs(sin(t * 9)), .52, .08 * sin(t * 9), t);
          hero({t, x: 220, y: 1200, s: .84, turn: .3, look: .8, tilt: .06 * sin(t * 8), bulge: won ? 1 : .4, feet: stand(), left: won ? [-120, -60, 1] : [-170, 100, -.2], right: won ? [150, -70, -1] : [220, -30, .4]});
          vignette(.5);
        }],
        [ios, () => {
          const n = [set, me, subs].filter(v => t > v).length; stage(t, 'blue');
          const inn = 600 * (1 - rise(t, ios));
          phone(660, 1040 + inn, 1.08, .02 * sin(t * 5), () => {
            flat(n < 1 ? 'Hjem' : n < 3 ? 'Innstillinger' : 'Abonnementer', 0, -300, 60, C.ink, {width: 440});
            if (n < 1) for (let i = 0; i < 12; i++) { const on = i === 4, x = -160 + (i % 3) * 160, y = -160 + Math.floor(i / 3) * 150; box(x - 56, y - 56, 112, 112, 30, on ? '#7b89a6' : ['#ffb36b', '#8fdcff', '#b7ff9a', '#ffc6da'][i % 4], C.ink, on ? 11 : 6); if (on) { oval(x, y, 30, 30, null, '#fff', 14); for (let k = 0; k < 8; k++) line(`M${x + 34 * cos(k * PI / 4)} ${y + 34 * sin(k * PI / 4)} L${x + 44 * cos(k * PI / 4)} ${y + 44 * sin(k * PI / 4)}`, '#fff', 12); } }
            else if (n < 3) { listrow(-170, 'Navnet ditt', {icon: C.orange, on: n > 1, sub: 'Apple-konto'}); listrow(-30, n > 1 ? 'Abonnementer' : 'Wi-Fi', {icon: n > 1 ? C.violet : C.blue, on: false}); listrow(110, n > 1 ? 'Familie' : 'Lyd', {icon: C.red}); listrow(250, n > 1 ? 'Enheter' : 'Skjerm', {icon: C.green}); }
            else names.slice(0, 4).forEach(([a, col, k], i) => listrow(-170 + i * 140, a, {icon: col, sub: k + ' i måneden', on: i === 0}));
          });
          paw(800 + 26 * sin(t * 7), (n < 1 ? 1050 : n < 2 ? 900 : n < 3 ? 1040 : 900) + 60 + inn, -.6, 1.5);
          hero({t, x: 176, y: 1230 + inn, s: .74, turn: .4, look: .8, tilt: .05 * sin(t * 7), bulge: n > 2 && t < subs + .5 ? 1 : 0, feet: stand(), left: [-170, 100, -.2], right: [220, -40, .4]});
          vignette(.45);
        }],
        [droid, () => {
          const n = [play, find].filter(v => t > v).length; stage(t, 'green');
          const inn = 600 * (1 - rise(t, droid));
          phone(430, 1040 + inn, 1.08, .02 * sin(t * 5), () => {
            flat(n < 1 ? 'Hjem' : n < 2 ? 'Google Play' : 'Abonnementer', 0, -300, 60, C.ink, {width: 440});
            if (n < 1) for (let i = 0; i < 12; i++) { const x = -160 + (i % 3) * 160, y = -160 + Math.floor(i / 3) * 150; oval(x, y, 56, 56, i === 7 ? '#fff' : ['#ffb36b', '#8fdcff', '#b7ff9a', '#ffc6da'][i % 4], C.ink, i === 7 ? 11 : 6); if (i === 7) path(`M${x - 20} ${y - 30} L${x + 32} ${y} L${x - 20} ${y + 30}Z`, C.green, C.ink, 7); }
            else if (n < 2) { listrow(-170, 'Profilen din', {icon: C.orange}); listrow(-30, 'Abonnementer', {icon: C.violet}); listrow(110, 'Innstillinger', {icon: '#7b89a6'}); }
            else names.slice(1, 5).forEach(([a, col, k], i) => listrow(-170 + i * 140, a, {icon: col, sub: k + ' i måneden', on: i === 1}));
          }, {frame: '#2b2f3d'});
          paw(560 + 26 * sin(t * 7), (n < 1 ? 1190 : n < 2 ? 1030 : 1050) + 70 + inn, -.6, 1.5);
          hero({t, x: 910, y: 1230 + inn, s: .74, turn: -.4, look: -.8, tilt: .05 * sin(t * 7), bulge: n > 1 && t < find + .5 ? 1 : 0, feet: stand(), left: [-220, -40, -.4], right: [170, 100, .2]});
          vignette(.45);
        }],
        [kill, () => {
          // Whack-a-subscription.
          stage(t, 'orange', {floor: 0}); box(-200, 1130, 1480, 1000, 0, '#0a9a5f', C.ink, 15); for (let i = 0; i < 26; i++) line(`M${1100 * hash(i)} ${1180 + 700 * hash(i + 30)} l10 -34 l12 34`, '#066140', 9);
          const spots = [[250, 1250, 0], [560, 1330, 1], [860, 1250, 2]], times = [0, .34, .68].map(d => smack + d);
          spots.forEach(([x, y, k]) => {
            const hit = t > times[k], u = t - times[k]; oval(x, y + 96, 168, 58, '#04261d', C.ink, 14);
            ctx.save(); const p = new Path2D(); p.rect(x - 400, -200, 800, y + 104 + 200); p.ellipse(x, y + 96, 168, 58, 0, 0, tau); ctx.clip(p);
            appen(x, hit ? y + 40 + 900 * u * u : y - 60 + 26 * sin(t * 13 + k), .74, .06 * sin(t * 9 + k), t, {name: '', col: names[k][1], mad: 1, dizzy: hit}); ctx.restore();
          });
          const i = t < times[0] + .16 ? 0 : t < times[1] + .16 ? 1 : 2, prev = i ? times[i - 1] + .16 : kill, k = ease(t, prev, times[i] - .07), x0 = i ? spots[i - 1][0] : 400, mx = mix(x0, spots[i][0], k), done = t > times[2] + .3, hitting = done ? 0 : ease(t, times[i] - .1, times[i]), a = mix(.4, 3.02, hitting);
          const hx = mx - 130, gx = hx + 111, gy = 880 + 34 * hitting;
          hero({t, x: hx, y: 940, s: .74, mad: done ? 0 : .7, look: .6, turn: .2, tilt: .05 * sin(t * 9) + .1 * hitting, wink: pulse(t, times[2] + .5, .16), feet: stand(-46), left: [-180, done ? -180 : 60, -.4], right: [150, -80 + 46 * hitting, .4]});
          mallet(gx, gy, a, .92); paw(gx, gy, a, .8);
          spots.forEach(([x, y, k]) => { const u = t - times[k]; if (u > 0) { bang(u, x, y - 40, 230, C.yellow, .24, k); shout('OPPSAGT', x, y + 100, 62, {fill: C.yellow, rot: -.06, sx: spring(u, 18, 8)}); } });
          vignette(.4);
        }],
        [fin, () => {
          stage(t, 'violet', {floor: 1470, speed: .5});
          const inn = 400 * (1 - rise(t, fin, 14, 7)), hop = 20 * abs(sin(t * 6.4));
          bin(790, 1290 + inn, .82, t, .2); appen(770, 1010 + inn, .6, .3 + .04 * sin(t * 6), t, {name: '', dizzy: true});
          hero({t, x: 330, y: 1160 - hop + inn, s: .96, tilt: .07 * sin(t * 6.4), turn: .2, wink: pulse(t, fin + .7, .2), feet: stand(), ...cheer(t)});
          party(t - fin);
          vignette();
        }],
      ]);
    },
    overlay(t) {
      cut(t, [
        [-1, () => { slam(t, -.4, 'APPEN ER SLETTET', 540, 300, 110); slam(t, t < but ? -.35 : but, 'ABONNEMENTET', 540, 414, 118, {fill: C.yellow}); slam(t, t < alive ? -.3 : alive, 'LEVER!', 540, 540, 160, {fill: C.yellow, rot: -.03}); }],
        [sum, () => { slam(t, sum, '99 KR I MÅNEDEN', 540, 340, 112); if (t > year) slam(t, year, '1 188 KR I ÅRET', 540, 466, 126, {fill: C.yellow, rot: -.02}); note('Eksempel · 12 × 99 kr'); }],
        [ios, () => { slam(t, ios, 'PÅ IPHONE', 540, 330, 136); slam(t, t < set ? ios + .1 : t < me ? set : t < subs ? me : subs, t < set ? 'følg med' : t < me ? '1. Innstillinger' : t < subs ? '2. Navnet ditt' : '3. Abonnementer', 540, 456, 92, {fill: C.yellow}); }],
        [droid, () => { slam(t, droid, 'PÅ ANDROID', 540, 330, 136); slam(t, t < play ? droid + .1 : t < find ? play : find, t < play ? 'følg med' : t < find ? '1. Google Play' : '2. Abonnementer', 540, 456, 92, {fill: C.yellow}); }],
        [kill, () => { slam(t, kill, 'SI OPP!', 540, 380, 180, {fill: C.yellow, rot: -.02}); note('Kjøpt et annet sted? Si opp hos den som trekker deg'); }],
        [fin, () => { slam(t, save, 'LAGRE DENNE', 540, 336, 128, {fill: C.yellow, rot: -.02}); if (t > check) slam(t, check, 'og sjekk i kveld', 540, 452, 84); pill('cashbacknorge.no', 508, 1596, 42, {bg: C.ink, ink: C.paper, edge: C.paper}); }],
      ]);
    },
  };
}});
