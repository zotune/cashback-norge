// Props and side-on tracking shot.
function berry(x,y,r,emblem=false,rotation=0) {
  layer(x,y,()=>{
    if (emblem) {
      for (const a of [-.58,.54]) layer(9,-35,()=>{
        path('M0 0 Q-25 -19 -6 -51 Q22 -36 0 0',linear(-14,-22,9,-18,'#d6f25b','#62a31a','#1c672c'),'#164d26',2);
        line('M0 -3 L-6 -43','#347624',2);
      },a);
    }
    oval(0,0,49,47,radial(-15,-23,75,'#679cff','#2854cc','#102980','#071742'),'#0a1953',2);
    line('M-41 -15 Q-30 -41 1 -42','#a3d8ff',2.6);
    layer(10,-32,()=>{
      path('M-5 -3 Q-15 -13 -15 -5 Q-20 -1 -12 2 Q-14 13 -4 7 Q7 15 9 5 Q21 5 12 -3 Q13 -14 4 -8 Q0 -16 -5 -3','#0c1b5f','#4084ee',2);
    },.29);
    oval(-30,-22,7,3,'#e3f8ff94',null,1,-.59);
    if (emblem) {
      line('M-12 -10 A21 21 0 1 0 21 6',ivory,10);
      path('M-27 -18 L-3 -13 L-13 6Z',ivory,ivory,4);
    }
  },rotation,r/50);
}
function trolley(angle,load) {
  const silver=down(100,268,'#fffdf2','#7894c6','#e1efff','#6e7aab');
  for(const [x,y] of [[219,270],[421,270],[143,286],[343,286]]) {
    layer(x,y,()=>{
      oval(0,0,26,26,'#121935','#8996b0',3);
      oval(0,0,15,15,'#88a3c7','#343a5e',3);
      line('M-10 0 H10 M0 -10 V10','#c2dfff',4);
    },angle);
  }
  line('M140 259 L342 259 L421 238 L218 238 L140 259 L115 196',silver,14);
  path('M54 97 L183 72 H469 L432 183 L350 211 L104 214Z','#28466999','#354367',9);
  if(load) load();
  path('M54 97 H397 L353 212 H104Z','#c8dfff63');
  const rim='M-31 69 H46 L104 214 H353 L432 183 L469 72 H183 L148 49 M54 97 H397 L469 72 M397 97 L353 213';
  line(rim,'#42517a',15);
  for(let i=1;i<9;i++) line('M'+(54+38*i)+' 99 L'+(104+27.6*i)+' 212','#c6dff7',5);
  for(let i=1;i<5;i++) line('M'+(397+14*i)+' '+(97-5*i)+' L'+(353+16*i)+' '+(212-6*i),'#a7c3e9',5);
  line('M74 138 H382 L455 111 M88 176 H368 L442 148','#c3d8f8',5);
  line(rim,silver,10);
  line('M-54 69 L150 49','#852035',32);
  line('M-54 65 L150 45','#ff4346',24);
  line('M-53 58 L150 38','#ff9d78',4);
  layer(228,152,()=>{
    box(-71,-46,142,94,21,'#0f2251','#cfedff',5);
    berry(0,6,36,true);
  });
}
const stepTime=.343;
function stroll(time, loaded, load, farewell=false) {
  const step=time/stepTime;
  const gait=step%2;
  const speed=148;
  const lift=9*pow(sin(step*PI),2), swing=sin(step*PI);
  const scale=1.19, x=345+min(109,time*38), y=1468;
  const pan=(loaded?76:16)+(speed*step*scale-x+345)*.58;
  winter(time,pan);
  for(let i=0;i<=step;i++) {
    const dx=x+((i-step)*speed+(i%2?-37:37)+speed/2)*scale;
    if(dx>0) oval(dx,y+5,50,8,'#39447946');
  }
  glow(x+140,y-4,520,'#070e37ba',.14);
  layer(x,y-312*scale,()=>{
    glow(280,301,237,'#091435bb',.12);
    glow(0,302,194,'#070e3ae0',.18);
    layer(0,-lift,()=>quokka({
      t:time,turn:.78-.62*farewell,swing,
      feet:s=>{
        // The planted foot moves backwards at the tracking speed during stance.
        const f=(gait+(s>0?1:0))%2;
        const h=f<1?0:sin((f-1)*PI);
        const dx=f<1?(.5-f)*speed:-speed/2+speed*ease(f,1,2);
        return [dx+s*37,312+lift-53*h,-.4*h*cos(f*PI)];
      },
      left:[-50,70+lift,-.12],right:[150,50+lift,-.13],
      tilt:.055*swing-.09+.14*farewell, nod:2*sin(step*tau+.5),
      gaze:.84-.84*farewell,look:.06+.37*sin(time*2.7),
      smile:.76+.12*sin(time*6),blink:pulse(time,.93,.105),wink:farewell*pulse(time,3.92,.23),
      perk:.29*swing+farewell*pulse(time,3.95,.4),
      front:()=>layer(0,lift,()=>trolley(step*speed/26,load))
    }));
  },0,scale);
  snow(time,true,pan);
}

// A wooden counter with a strand of lanterns. Foreground stays separate from the street.
function counter(t) {
  box(-12,1305,1104,635,0,down(1305,1920,'#763a2f','#311930','#070f29'));
  for(let j=-20;j<1080;j+=165) {
    box(j,1350,161,580,5,down(1350,1920,'#9e4c32','#572439','#151433','#0d1129'));
    for(let i=0;i<7;i++) {
      const x=j+16+hash(j+i+900)*126;
      line('M'+x+' 1360 q-17 130 2 246 t-5 267','#48213742',4);
    }
  }
  box(-12,1245,1104,127,12,down(1245,1372,'#ffcc82','#b96b43','#de8952','#ffc480'));
  box(-12,1369,1104,55,8,down(1369,1424,'#88422c','#b55934','#532036'));
  line('M0 1372 H1080','#ffca71',6);
  line('M0 1402 H1080','#7e3526',3);
  garland(t,1450,105);
  ctx.fillStyle=down(1530,1920,'#130e2500','#06102ad9');
  ctx.fillRect(0,1530,1080,400);
}
function garland(t,y,depth) {
  const height=x=>y+depth*sin(x/1080*PI);
  ctx.beginPath();
  for(let i=0;i<=1080;i+=2) ctx.lineTo(i,height(i));
  ctx.lineWidth=8;
  ctx.strokeStyle='#1b252f';
  ctx.stroke();
  for(let i=0;i<12;i++) {
    const x=i*96+12, v=height(x);
    layer(x,v,()=>{
      box(-8,0,16,19,2,'#3b3537');
      glow(0,29,93+sin(3*t+i*2)*11,'#ff8f15b3');
      glow(0,29,37,'#ffca56');
      oval(0,27,11,15,'#fff1b2');
      oval(-2,25,6,11,ivory);
    },sin(t*2+i*.32)*.096);
  }
}
function burst(t,x,y,rx,ry,count=11) {
  if(t<0||t>1.1) return;
  for(let i=0;i<count;i++) {
    const a=(i+.2)*tau/count, v=clamp(t*(1+hash(i)*.4)-hash(i-1)*.18);
    const r=.74+.47*(1-(1-v)**3);
    const dx=x+rx*r*cos(a),dy=y+ry*r*sin(a)+v*v*50;
    const s=sin(v*PI)*(11+hash(i+200)*21);
    if (s>0) {
      glow(dx,dy,s*2,'#ffb82480');
      star(dx,dy,s,i%3===0?ivory:gold,v*.88);
    }
  }
}
function tag(x,y,price,quantity,chosen=false) {
  layer(x,y,()=>{
    box(-148,-85,296,170,22,'#42242aa9');
    box(-148,-93,296,170,22,chosen?'#baffce':'#fff1c8','#5b2d25',4);
    box(-137,-82,274,148,16,null,chosen?'#29966e':'#dfae67',3);
    type(price,0,-8,67,night,{width:248,track:-2});
    type(quantity,0,46,44,chosen?'#104133':'#673921',{width:248});
  },chosen?.028:-.024);
}
