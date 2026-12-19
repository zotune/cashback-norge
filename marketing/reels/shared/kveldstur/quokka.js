// An articulated drawing based on assets/brand/avatar.png, facing the camera or the shop.
// The collar is the local origin. Paws and feet have independent targets in stage space.
const cocoa = '#562622', furEdge = '#923a16', redEdge='#820c24';
function ear() {
  const shape='M-73 44 Q-99 10 -90 -12 L-96 -8 Q-96 -34 -75 -57 L-86 -53 Q-64 -88 -33 -95 L-46 -99 Q-7 -113 32 -92 L28 -100 C93 -76 99 -14 84 35 Q74 86 10 97 Q-47 94 -68 55 L-76 60Z';
  path(shape,radial(-25,-53,148,'#ffebab','#ffb34c','#ce5620','#792324'),furEdge,3);
  path('M-56 34 C-90 -54 -12 -100 40 -47 Q77 -7 49 56 Q-21 112 -56 34Z',
    radial(-48,26,111,'#be6938','#653228','#361820'),'#bd5426',3);
  path('M-45 56 Q-48 38 -41 30 Q-42 48 -23 60 Q-29 45 -19 43 Q-12 62 14 63 L7 53 Q23 61 38 54 Q5 96 -45 56','#ffc573');
  path('M-79 -35 Q-60 -77 -26 -81 L-40 -70 Q-11 -92 12 -80 Q-28 -80 -47 -52 L-46 -62 Q-68 -50 -79 -35','#ffecab');
  line('M-73 38 Q-57 83 -14 83','#ffa94f',4);
}
function eye(gaze,look,openness,happy) {
  // Eyelids, eye whites and reflections share the same local coordinate system.
  if (openness < .1) {
    line(happy?'M-32 6 Q-5 -32 31 4':'M-32 4 Q-4 26 33 4','#411c19',8);
    return;
  }
  layer(0,0,()=>{
    const outline='M-39 17 C-53 -59 42 -71 39 9 Q38 28 29 33 Q-4 29 -25 39 Q-36 33 -39 17';
    path(outline,down(-43,32,'#b1a8c3','#fff','#fff9ef'),'#452022',5);
    ctx.save();
    ctx.clip(new Path2D(outline));
    layer(4+gaze*12,5+look*9,()=>{
      oval(0,0,28,34,down(-34,33,'#200e19','#522322','#b95619'),'#321314',2.5);
      oval(0,-4,21,25,'#1b0e19');
      oval(-9,-15,9,9,'#fff');
      oval(11,7,4,4,'#fff9e9');
      line('M-16 21 Q-5 31 8 26','#ffb34e',2.7);
    });
    ctx.restore();
  },0,1,openness);
}
function grin(open) {
  const h=9+open*63;
  const mouth='M-69 2 Q-29 17 0 4 Q27 17 69 2 C42 21 36 '+h+' 0 '+h+' S-38 24 -69 2';
  path(mouth,'#39131b','#431614',4);
  if (open>.12) {
    ctx.save();
    ctx.clip(new Path2D(mouth));
    oval(-6,h+1,39,open*31,down(h-34,h,'#ff4454','#ff8980'));
    oval(13,h-7,21,open*23,'#ff7376');
    ctx.restore();
  }
  line('M-75 8 Q-76 -4 -62 -2 M61 -2 Q75 -4 74 7','#71302a',5);
}
function head({t,turn=0,tilt=0,nod=0,gaze=0,look=0,smile=.81,blink=0,wink=0,curious=0,perk=0}) {
  layer(10+turn*10,-100+nod,()=>{
    for(const s of [-1,1]) {
      layer(s*158-turn*15,-102+8*s*turn,ear,
        s*(.42+.025*sin(4.8*t+s)+perk*.21),-s*(1-.09*s*turn),1);
    }
    const face='M-177 -6 Q-174 -66 -127 -118 L-140 -116 Q-119 -143 -77 -156 L-88 -161 Q-53 -175 -22 -166 C0 -190 49 -190 83 -162 L72 -162 Q117 -151 142 -119 L130 -122 Q165 -90 176 -25 Q181 -8 201 6 L190 7 Q211 21 213 45 L203 39 Q218 85 181 109 L184 100 C124 174 -98 193 -174 115 L-174 126 Q-213 95 -207 60 L-216 67 Q-221 42 -202 17 L-214 20 Q-210 4 -185 -12 L-198 -10 Q-192 -23 -173 -29Z';
    path(face,radial(-8,-102,290,'#ffdc8e','#ffb04e','#e77223','#9e351c'),furEdge,3);
    // Backlight and tufts at the temples.
    for (const s of [-1,1]) layer(0,0,()=>{
      path('M-166 -44 Q-153 -119 -69 -148 Q-118 -121 -126 -93 L-125 -108 Q-153 -80 -166 -44','#ffea9dbf');
      path('M-135 -76 Q-174 -58 -182 -26 Q-174 -37 -146 -43 Q-176 -22 -178 -9 Q-199 -5 -208 10 Q-182 -3 -163 2 Q-179 8 -184 23 Q-150 7 -132 6',down(-76,20,'#ffcf70','#f7a037','#eb7620'));
      line('M-197 44 Q-208 75 -181 93','#ffac48',6);
      line('M-153 -80 Q-145 -97 -133 -106','#fff0b4',3);
    },0,s,1);
    layer(turn*29,-2,()=>{
      // Crown follows head rotation, slightly ahead of the eyes.
      path('M-81 -132 Q-56 -161 -12 -151 Q-42 -169 -43 -192 Q-25 -175 3 -173 Q16 -201 58 -202 Q34 -192 31 -175 Q66 -189 91 -167 Q57 -173 38 -145 Q28 -137 24 -116 Q3 -133 8 -150 Q-28 -146 -41 -117 L-40 -138 Q-58 -132 -68 -113Z',down(-200,-118,'#ffe8a4','#ffbb57','#ec892f'));
      path('M-34 -157 Q-5 -164 16 -151 Q13 -171 47 -191 Q26 -170 26 -142 Q8 -154 -34 -157','#ffecb0');
      for (const s of [-1,1]) {
        const x=s*79+turn*7, y=-7+turn*s*4;
        layer(x,y,()=>{
          layer(0,-69-curious*11*s,()=>{
            path('M-29 3 Q-15 -21 13 -14 Q28 -10 29 -3 Q27 0 16 -1 Q-5 -4 -23 11 Q-31 15 -29 3',down(-15,12,'#693124','#34161a'));
          },s*.12,-s,1);
          eye(gaze,look,1-max(blink,s<0?wink:0),smile>.3);
        });
      }
      // Cream cheek patches and chin.
      const muzzle='M0 1 Q33 -4 61 22 Q117 10 147 27 L143 20 Q170 25 182 52 L172 49 Q190 76 168 99 L168 92 C140 126 77 125 58 138 Q1 172 -62 140 Q-145 128 -167 99 L-166 106 Q-193 85 -182 58 L-190 64 Q-185 35 -158 29 L-166 25 Q-135 14 -101 19 Q-85 12 -58 22 Q-29 0 0 1';
      path(muzzle,radial(0,22,155,'#fffdf0','#fff2dc','#ffc788'));
      path('M-60 25 Q-44 1 -22 3 L-27 -2 Q-8 -6 1 0 Q31 -8 54 20 Q30 11 -1 16 Q-32 10 -60 25','#fffdf0');
      for (const s of [-1,1]) {
        glow(s*136,54,44,'#ff874d97',.64);
        for(const [u,v] of [[92,40],[108,51],[88,57]]) oval(s*u,v,3.3,3,'#d97849ae');
      }
      layer(0,46,()=>grin(smile));
      oval(0,38,36,21,'#ac502630');
      path('M-37 26 C-40 -4 37 -3 37 24 C37 37 16 52 1 52 C-14 52 -34 40 -37 26',radial(-12,8,50,'#bc7965','#65302a','#2a1421'),'#3a1c22',3);
      oval(-24,32,8,5,'#2b1218',null,0,.47);
      oval(24,32,8,5,'#2b1218',null,0,-.47);
      oval(-9,13,14,4,'#ffdfcb9e',null,0,-.09);
    },0,1-abs(turn)*.054,1);
  },tilt);
}

function hoodie(t,turn,swing) {
  path('M-143 62 Q-200 15 -157 -7 Q-95 -56 107 -21 C176 -20 180 38 144 64Z',
    down(-22,73,'#ff5360','#ea0e28','#910925'),redEdge,4);
  path('M-126 68 Q-119 0 1 8 Q111 -5 126 66 Q137 132 148 175 Q161 226 2 230 Q-150 229 -143 193Z',
    radial(20,109,154,'#ff483a','#f41029','#aa0826'),redEdge,4);
  line('M-138 185 Q-10 221 147 187','#ab0e26',4);
  layer(turn*39,0,()=>{
    path('M-138 33 Q-60 25 0 89 Q67 24 131 33 L125 2 L-112 -11Z','#ab401c');
    line('M-145 24 Q-37 29 0 98 Q76 22 134 23','#9d0c20',15);
    line('M-145 20 Q-38 24 0 92 Q76 18 134 19','#ff3942',15);
    for (const s of [-1,1]) {
      const x=s*41, end=x+sin(4*t)*4+swing*12;
      oval(x,78,9,9,'#900c27');
      const d='M'+x+' 78 Q'+x+' 108 '+end+' 149';
      line(d,'#a81533',12);
      line(d,'#fff8f3',8);
      oval(end,149,6,8,'#f4f3ff');
    }
    layer(85,113,()=>{
      box(-21,-16,42,32,3,'#e50027','#fff',2);
      for(const [c,w] of [['white',9],['#092770',5]]) {
        line('M-6 -15 V15 M-20 0 H20',c,w);
      }
    },-.17);
  });
}
function paw(x,y,angle=0,scale=1) {
  layer(x,y,()=>{
    path('M-47 6 C-58 -33 -21 -53 12 -48 Q57 -46 53 4 Q52 29 35 24 Q22 44 3 33 Q-19 43 -25 26 Q-44 28 -47 6Z',
      radial(11,-33,73,'#ac7560','#754338','#3c2026'),'#411f22',3);
    line('M-25 26 Q-21 15 -27 6 M3 32 Q8 20 2 10 M34 24 Q40 12 31 3','#401b21',3.3);
    line('M-24 -32 Q-10 -45 13 -41','#e6a97773',3.2);
  },angle,scale);
}
function sleeve(s, x, y) {
  // Bend the arm between shoulder and hand. The outside of the elbow trails the hand.
  const ax=s*110, ay=67, ex=(ax+x)/2+s*28, ey=(ay+y)/2+32;
  const d='M'+ax+' '+ay+' Q'+ex+' '+ey+' '+x+' '+y;
  line(d,redEdge,107);
  line(d,down(min(ay,y)-42,max(ay,y)+63,'#ff604b','#fb1828','#b20927'),100);
  const angle=Math.atan2(y-ey,x-ex);
  oval(x-12*cos(angle),y-12*sin(angle),27,52,down(y-50,y+44,'#ff664f','#f71a32','#b00727'),redEdge,3,angle);
}
function foot(s,x,y,angle) {
  const leg='M'+(s*58)+' 182 L'+x+' '+(y-43);
  line(leg,'#502028',78);
  line(leg,linear(x-40,0,x+33,0,'#863c28','#e18637','#a84528'),72);
  layer(x,y,()=>{
    path('M-47 -20 Q-47 -74 -5 -65 C10 -65 18 -45 38 -44 Q74 -43 72 -15 Q70 2 45 1 L-29 1 Q-47 1 -47 -20',
      down(-59,4,'#a86546','#774034','#371e2a'),'#492028',3);
    line('M60 -34 Q45 -35 43 -17 M39 -40 Q26 -39 26 -20','#481e20',3);
  },angle);
}
function quokka(p) {
  const {t,turn=0,swing=0,left,right,feet,behind,prop,front}=p;
  if(feet) for (const s of [1,-1]) foot(s,...feet(s));
  sleeve(1,...right);
  hoodie(t,turn,swing);
  if (behind) behind();
  head(p);
  if (prop) prop();
  sleeve(-1,...left);
  if (p.raise) sleeve(1,...right);
  if (front) front();
  paw(...right);
  paw(...left);
}
