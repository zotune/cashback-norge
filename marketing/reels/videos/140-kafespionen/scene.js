// 140 · Spies in a café. The VPN explanation is Nettvett's; cashback and student rates are in script.json.
function hat(col = '#3a4157') { oval(0, 14, 214, 44, col, C.ink, 13); path('M-128 6 C-128 -120 -108 -170 -50 -166 Q0 -138 50 -168 C112 -170 128 -120 130 6 Q0 44 -128 6Z', col, C.ink, 13); path('M-130 -36 Q0 10 130 -36 L132 4 Q0 46 -130 4Z', C.ink); }
// A spy behind a newspaper with two holes cut in it.
function spion(x, y, s, t, {look = 0, up = 1, wide = 0, paper = true, coat = '#6b7488'} = {}) {
  layer(x, y + 460 * (1 - up), () => {
    path('M-210 420 C-210 120 -150 40 0 40 C150 40 210 120 210 420Z', coat, C.ink, 14);
    oval(0, -80, 150, 142, '#8b93a8', C.ink, 13); layer(0, -178, () => hat());
    if (!paper) { path('M-150 -110 Q0 -170 150 -110 L140 -40 Q0 -80 -140 -40Z', C.ink); eyes(0, -78, 62, 38, look); oval(0, 4, 30, 22, C.ink); path('M-104 40 Q0 110 104 40 L120 120 Q0 170 -120 120Z', '#4a5268', C.ink, 12); return; }
    layer(0, 100, () => {
      path('M-250 -210 L0 -186 L250 -210 V190 L0 214 L-250 190Z', '#fffdf4', C.ink, 13); line('M0 -186 V214', '#b9c4da', 9);
      flat('DAGENS SPION', 0, 6, 54, C.ink, {width: 430}); for (let i = 0; i < 4; i++) for (const m of [-1, 1]) line(`M${m * 125 - 88} ${62 + i * 32} h${176 - 40 * hash(i + m * 3)}`, '#9aa7c2', 11);
      for (const m of [-1, 1]) { oval(m * 72, -96, 58, 56, '#2b2f3d', C.ink, 12); oval(m * 72, -96, 42 + 8 * wide, 42 + 8 * wide, '#fff'); oval(m * 72 + 20 * look, -92, 19, 22, C.ink); }
    });
    for (const m of [-1, 1]) oval(m * 246, 110, 42, 50, '#2b2f3d', C.ink, 11);
  }, .02 * sin(t * 5 + x), s);
}
function cup(x, y, s, t, steam = true) { layer(x, y, () => { if (steam) for (const m of [-40, 20]) line(`M${m} -150 q${30 * sin(t * 4 + m)} -40 0 -80 q${-30 * sin(t * 4 + m)} -40 0 -80`, '#ffffff90', 14); path('M112 -80 C200 -90 200 40 96 40', null, C.ink, 40); path('M112 -80 C200 -90 200 40 96 40', null, '#fffdf4', 16); path('M-130 -110 H130 L98 100 H-98Z', '#fffdf4', C.ink, 13); oval(0, -110, 130, 30, '#6b3a1c', C.ink, 12); heart(0, 10, .3, 0, C.red); }, 0, s); }
function plant(x, y, s, t) { layer(x, y, () => { for (let i = 0; i < 9; i++) layer(0, -90, () => path('M0 0 C-70 -110 -50 -270 0 -340 C50 -270 70 -110 0 0Z', i % 2 ? '#0fae6b' : '#14bd77', C.ink, 11), (i - 4) * .33 + .03 * sin(t * 4 + i)); path('M-120 -100 H120 L88 130 H-88Z', '#c9683a', C.ink, 14); }, 0, s); }
function shield(x, y, s, rot, draw) { layer(x, y, () => { const d = 'M0 -300 C110 -240 200 -226 270 -226 C286 60 180 240 0 330 C-180 240 -286 60 -270 -226 C-200 -226 -110 -240 0 -300Z'; layer(14, 20, () => path(d, '#02051255')); path(d, linear(-270, -300, 270, 330, '#4f8bff', '#1457e6', '#0a2a86'), C.ink, 18); path(d, null, '#ffffff50', 0); draw?.(); }, rot, s); }
function cap(tilt = 0, turn = 0, t = 0) { onHead(() => layer(16, -130, () => { path('M-116 10 V92 Q0 142 116 92 V10Z', '#1a2350', C.ink, 12); path('M0 -96 L250 -10 L0 78 L-250 -10Z', '#2b3a78', C.ink, 13); const q = .2 * sin(t * 9); line(`M0 -10 L196 24 L${200 + 60 * q} 136`, C.yellow, 12); oval(200 + 60 * q, 150, 20, 28, C.yellow, C.ink, 8); }, .06), tilt, turn); }
function cafe(t) { box(-200, -200, 1480, 2320, 0, down(400, 1500, '#5b2d18', '#8a4a26')); for (let i = 0; i < 9; i++) line(`M${-60 + i * 150} -200 V1500`, '#4a2312', 12); for (const [x, y] of [[200, 640], [880, 640]]) { line(`M${x} -100 V${y}`, C.ink, 9); glow(x, y + 90, 330, '#ffd98a70'); path(`M${x - 92} ${y + 60} Q${x} ${y - 84} ${x + 92} ${y + 60}Z`, C.yellow, C.ink, 13); oval(x, y + 66, 40, 20, '#fff'); } }
function wifi(x, y, s, col, t) { layer(x, y, () => { for (let i = 0; i < 3; i++) if ((t * 4) % 4 > i) { const r = 62 + i * 58; const d = `M${-r * .72} ${-r * .7} A${r} ${r} 0 0 1 ${r * .72} ${-r * .7}`; line(d, C.ink, 42); line(d, col, 22); } oval(0, 0, 25, 25, col, C.ink, 10); }, 0, s); }
turbo({score: 'turbo-3', build({at, duration}) {
  const who = at('hook', 1), more = at('hook', 2), net = at('hook', 5), what = at('what'), lock = at('what', 2), nope = at('what', 7), offer = at('offer'), pct = at('offer', 4), brand1 = at('offer', 7), stud = at('student'), seventy = at('student', 8), fin = at('end'), bio = at('end', 8);
  const plain = 'Middag kl. 18?', code = '#K9x!?$Q7%&z2';
  return {
    captionY: 1560,
    captionHide: [[0, what], [fin, duration]],
    hits: [{t: .02, power: 34, flash: .7}, {t: who, power: 24}, {t: more, power: 34, flash: .3}, {t: more + .16, power: 22}, {t: net, power: 40, flash: .5}, {t: what, power: 14, flash: .4}, {t: lock, power: 44, flash: .5}, {t: nope, power: 28}, {t: offer, power: 14, flash: .4}, {t: pct, power: 60, flash: .7}, {t: stud, power: 14, flash: .4}, {t: seventy, power: 50, flash: .5}, {t: fin, power: 20, flash: .4}],
    sfx: [[0, 'scratch', .8], [.05, 'swing', .9], [who, 'pop', 1], [more, 'pop', 1], [more + .16, 'pop', 1], [net, 'boom', .9], [what, 'swing', .7], [lock, 'punch', 1.1], [lock + .05, 'click', 1.2], [nope, 'boing', 1], [offer, 'whoosh', .7], [pct, 'coins', 1.2], [pct, 'punch', 1.1], [stud, 'pop', .9], [seventy, 'punch', 1.1], [seventy + .05, 'ding', .8], [fin, 'swing', .9], [bio, 'pop', 1]],
    camera: t => t < what ? {zoom: 1.02 + .14 * exp(-5 * t) + .07 * ease(t, 0, what), rot: .008 * sin(t * 4)} : {},
    paint(t) {
      cut(t, [
        [-1, () => {
          cafe(t);
          const gaze = v => .9 * v;
          spion(230, 960, .86, t, {look: gaze(1), up: rise(t, -.2), wide: t > net ? 1 : 0});
          spion(860, 940, .86, t, {look: gaze(-1), up: rise(t, more, 14, 8), wide: t > net ? 1 : 0, coat: '#7a5a3a'});
          if (t > more + .1) layer(960, 1330 - 110 * rise(t, more + .16), () => { layer(0, -120, () => hat('#4a5268'), .1, .7); eyes(0, -56, 44, 32, -.8); }, .1);
          plant(1010, 1440, .74, t);
          box(-200, 1340, 1480, 700, 0, '#c9824a', C.ink, 15); line('M-200 1376 H1280', '#e8a86c', 14);
          hero({t, x: 470, y: 1190, s: .84, turn: .1, look: .9 * sin(t * 9), bulge: 1, tilt: .06 * sin(t * 13), feet: null, left: [-130, 126, .2], right: [180, 116, -.2]});
          laptop(560, 1330, .66, 0, () => {}, {lid: '#dfe6f2'}); layer(560, 1330, () => { box(-216, -144, 432, 288, 22, '#c9d2e6', C.ink, 11); paw(0, 4, 0, .5); });
          wifi(478, 852, .86, t > net ? C.red : C.mint, t + .4);
          cup(180, 1390, .8, t);
          vignette(.6);
        }],
        [what, () => {
          // The message goes into a tunnel and comes out as nonsense for everyone else.
          const on = t > lock, sad = t > nope; stage(t, on ? 'blue' : 'night', {floor: 1450, speed: .15});
          const v = (t * .55) % 1;
          if (on) { box(-60, 830, 1200, 250, 0, C.ink); box(-60, 848, 1200, 214, 0, linear(0, 848, 0, 1062, '#2ba4f5', '#0a2a86')); for (let i = 0; i < 9; i++) { const x = ((i * 150 - t * 420) % 1350 + 1350) % 1350 - 110; box(x, 836, 34, 238, 12, '#8fe0ff', C.ink, 9); } }
          else line('M-60 955 H1140', '#ffffff50', 12);
          for (const o of [0, .5]) { const q = (v + o) % 1, x = mix(-260, 1340, q); card(x, 955, 460, 126, () => flat(on ? code.slice(Math.floor(t * 12) % 4) : plain, 0, 4, 56, on ? C.deep : C.ink, {width: 400}), {r: 30, fill: on ? C.mint : C.paper, s: on ? .92 : 1}); }
          spion(790, 1270, .84, t, {look: -.4, up: rise(t, what), paper: false});
          magnifier(560, 1130 + 10 * sin(t * 6), 128, .7, () => { box(-200, -200, 400, 400, 0, on ? '#d8ffe9' : '#fffdf4'); flat(on ? ['#K9', 'x!?', '$Q7'][Math.floor(t * 7) % 3] : 'kl. 18', 0, 4, 82, on ? C.deep : C.red, {width: 220}); });
          if (sad) for (const [dx, s, r] of [[-96, 150, -.2], [20, 190, .05], [130, 140, .25]]) shout('?', 800 + dx, 800 + 12 * sin(t * 9 + dx), s * rise(t, nope), {fill: C.yellow, rot: r});
          hero({t, x: 206, y: 1310, s: .66, turn: .3, look: .7, tilt: .05 * sin(t * 7), wink: pulse(t, nope + .4, .2), feet: null, left: sad ? [-206, -170 + 24 * sin(t * 13), -.9] : [-170, 80, -.2], right: [200, sad ? -190 : 0, .6]});
          vignette(.5);
        }],
        [offer, () => {
          const won = t > pct; stage(t, won ? 'green' : 'blue');
          const inn = 500 * (1 - rise(t, offer));
          shield(720, 1080 + inn, 1.08 * (1 + .12 * thud(t, pct)), .04 * sin(t * 5), () => { if (won) { flat('38 %', 0, -40, 196, C.yellow, {width: 430}); flat('TILBAKE', 0, 92, 80, '#fff', {width: 330}); } else { box(-86, -40, 172, 150, 26, C.yellow, C.ink, 14); path('M-52 -40 V-96 A52 52 0 0 1 52 -96 V-40', null, C.ink, 40); path('M-52 -40 V-96 A52 52 0 0 1 52 -96 V-40', null, '#dfe6f2', 15); oval(0, 22, 20, 20, C.ink); line('M0 26 V66', C.ink, 16); } });
          hero({t, x: 240, y: 1160 + inn, s: .88, turn: .3, look: .8, tilt: .06 * sin(t * 7), bulge: won && t < pct + .4 ? 1 : 0, wink: pulse(t, pct + .6, .18), feet: stand(), left: [-212, -190 + 24 * sin(t * 13), -.9], right: [246, -40, .4]});
          if (won) for (let i = 0; i < 2; i++) coins(t - pct - i * .24, 720, 1040, 30, {seed: 77 + i * 9});
          vignette();
        }],
        [stud, () => {
          const won = t > seventy; stage(t, won ? 'orange' : 'violet');
          const inn = 500 * (1 - rise(t, stud)), tilt = .06 * sin(t * 7), hop = won ? 34 * abs(sin(t * 8)) : 0;
          for (const [i, [x, col, w]] of [[520, '#e5287d', 'PENSUM'], [560, '#0f8be0', 'MER|PENSUM'], [530, '#0fae6b', 'SOVE?']].entries()) layer(x + 260, 1400 - i * 96 + inn, () => { box(-190, -44, 380, 88, 14, col, C.ink, 13); box(150, -30, 34, 60, 0, '#fff8e6'); flat(w.replace('|', ' '), -20, 3, 50, '#fff', {width: 300}); }, .03 * (i - 1));
          hero({t, x: 330, y: 1150 + inn - hop, s: .96, tilt, turn: .2, bulge: won && t < seventy + .4 ? 1 : 0, wink: pulse(t, seventy + .6, .18), feet: stand(), ...(won ? cheer(t) : {left: [-170, 90, -.2], right: [220, 20, .3]}), front: () => cap(tilt, .2, t)});
          if (won) { party(t - seventy, 540, 1000); badge(806, 900, 200 * rise(t, seventy), .06 * sin(t * 6), C.yellow, () => flat('70 %', 0, 4, 138, C.red, {width: 330})); }
          vignette();
        }],
        [fin, () => {
          cafe(t); ground(1440, '#5b2d18');
          const inn = 400 * (1 - rise(t, fin, 14, 7)), hop = 18 * abs(sin(t * 6.4)), tilt = .06 * sin(t * 6.4);
          spion(180, 1180, .7, t, {look: 1, paper: false}); spion(900, 1180, .7, t, {look: -1, paper: false, coat: '#7a5a3a'});
          for (const x of [180, 900]) shout('?', x, 830 + 12 * sin(t * 8 + x), 120, {fill: C.yellow, rot: .1});
          hero({t, x: 540, y: 1140 - hop + inn, s: .96, tilt, wink: pulse(t, fin + .7, .2), feet: stand(), left: [-216, -190 + 24 * sin(t * 13), -1], right: [120, 40, -.3]});
          shield(690, 1290 - hop + inn, .56, .06, () => { flat('38 %', 0, -10, 180, C.yellow, {width: 410}); });
          vignette(.55);
        }],
      ]);
    },
    overlay(t) {
      ad('NordVPN');
      cut(t, [
        [-1, () => { slam(t, -.4, 'HVEM ER PÅ', 540, 326, 130); slam(t, t < net ? -.35 : net, 'KAFÉNETTET DITT?', 540, 454, 110, {fill: C.yellow, rot: -.02}); }],
        [what, () => { slam(t, t < lock ? what : lock, t < lock ? 'UTEN VPN' : 'MED VPN', 540, 370, 140, {fill: t < lock ? C.red : C.yellow}); if (t > nope) slam(t, nope, 'bare rot for naboen', 540, 492, 78); note('Forenklet. Mange nettsider er kryptert fra før'); }],
        [offer, () => { slam(t, t < pct ? offer : pct, t < pct ? 'AKKURAT NÅ' : '38 % TILBAKE', 540, 360, 128, {fill: t < pct ? C.paper : C.yellow}); if (t > brand1) slam(t, brand1, 'på NordVPN', 540, 482, 84); note('Via Sparebørsen, når kjøpet er godkjent · vanligvis 32 %'); }],
        [stud, () => { slam(t, stud, 'STUDENT?', 540, 350, 160); if (t > seventy) slam(t, seventy, 'DA ER DET MER!', 540, 486, 110, {fill: C.yellow}); note('Studentkortet 70 % · UNiDAYS opptil 79 %'); }],
        [fin, () => outro(t, fin, bio, 'SJEKK LISTA', 'før du kjøper VPN', {size: 140, small: 84})],
      ]);
    },
  };
}});
