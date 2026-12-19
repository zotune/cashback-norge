// Rigid head joint using the actual brand illustration. The hoodie, limbs, props,
// eyelids and pompom have their own motion. This rig is only loaded by the Christmas reels.
const original=new Image();
original.src='../../../../assets/brand/avatar.png';
const faceRegion=new Path2D('M120 80H697V475Q690 501 667 519Q649 534 641 560Q570 634 464 628Q396 599 345 610Q309 608 299 590L289 595L291 577L274 585L280 565H120Z');
function fluffy(x,y,r) {
  layer(x,y,()=>{
    for(let i=0;i<18;i++) oval(27*cos(i*tau/18),26*sin(i*tau/18),9,8,'#ffe4bc');
    oval(0,0,33,33,radial(-8,-12,49,'#fffdf8','#fff8e5','#e1b496'));
  },0,r/34);
}
function santa(t,swing) {
  path('M-138 -146 Q-172 -163 -234 -118 Q-203 -266 -85 -281 Q42 -296 123 -171 L82 -135Z',
    radial(-56,-265,183,'#ff5346','#e21328','#910717'),'#6e1a25',3);
  path('M-108 -242 Q-153 -211 -162 -151 L-110 -154 Q-130 -196 -108 -242','#8c0b26');
  line('M-159 -199 Q-137 -235 -113 -244','#ff75634d',6);
  line('M-129 -133 Q-31 -188 102 -141','#9b4924',58);
  line('M-129 -137 Q-31 -192 102 -145',down(-197,-103,'#fffaf3','#fff1cf','#dca47e'),58);
  for(let i=0;i<22;i++){
    const v=i/21;
    oval(-134+239*v,-159-27*sin(PI*v)-v*8,12,9,'#fff5de');
  }
  fluffy(-228+7*sin(5*t),-117+swing*13+6*sin(3*t),40);
}
function headphones() {
  const band='M-206 -26 C-239 -243 154 -292 189 -42';
  line(band,'#09233e',35);
  line(band,down(-212,-45,'#69eedb','#168c91','#095464'),23);
  for (const s of [-1,1]) {
    layer(s*207-7,-10+9*s,()=>{
      box(-44,-55,88,115,38,'#0b2441','#0c243c',4);
      box(-35,-51,69,102,32,linear(-35,0,35,0,'#075775','#46dbba','#117a88'),'#86e4d1',3);
      oval(0,0,21,29,'#065069');
      star(0,0,19,ivory);
    },-.23*s,s,1);
  }
}
function lid(x,y,w,h,closed,angle) {
  if (closed<.22) return;
  layer(x,y,()=>{
    oval(0,-2,w,h,down(-h,h,'#ffb953','#ffbf64','#ffe1a9'));
    line('M-28 8 Q-2 -17 27 6','#502320',6);
  },angle);
}
function holidayHead({t,tilt=0,turn=0,nod=0,swing=0,hat='red',blink=0,wink=0}) {
  layer(5+turn*13,-124+nod,()=>{
    // The avatar is already tilted by about 20 degrees in its source frame.
    layer(0,0,()=>{
      ctx.translate(-473,-449);
      ctx.save();
      ctx.clip(faceRegion);
      ctx.drawImage(original,0,0);
      ctx.restore();
      lid(425,495,49,47,max(wink,blink),-.31);
      lid(582,438,43,45,blink,-.46);
    },.333,.94);
    if(hat==='red') santa(t,swing);
    if(hat==='music') headphones();
  },tilt,turn<-.6?-1:1,1);
}
function friend(p) {
  const {t,turn=0,swing=0,feet,left,right,hold,front}=p;
  if(feet) for(const s of [1,-1]) foot(s,...feet(s));
  sleeve(1,...right);
  hoodie(t,turn,swing);
  holidayHead(p);
  if(hold) hold();
  sleeve(-1,...left);
  if(p.raise) sleeve(1,...right);
  if(front) front();
  paw(...left);
  paw(...right);
}
function walker(t,x,y,size,{carry,travel=false,hat='red',wave=false}={}) {
  const step=t/stepTime, swing=sin(step*PI), lift=11*swing*swing;
  const hello=wave?ease(t,.26,.65):0;
  layer(x,y,()=>{
    glow(0,0,230,'#010925c7',.15);
    const feet=s=>{
      const f=(step+(s<0?1:0))%2;
      const h=f<1?0:sin((f-1)*PI);
      const stride=f<1?.5-f:ease(f,1,2)-.5;
      return [106*stride+s*36,312+lift-45*h,-.37*h*cos(f*PI)];
    };
    const left=travel?[-189,65+lift,-.18]:[-102+38*swing,147-15*swing,.23];
    const right=carry?[177,126,-.1]:[152-21*swing+72*hello,121+19*swing-155*hello,.3+hello*(1.42+.54*sin(12*t))];
    if(travel) layer(-189,-247,()=>suitcase(step));
    layer(0,-312-lift,()=>friend({
      t,turn:.34,swing,feet,left,right,hat,raise:hello>.05,front:carry,
      tilt:-.09+.054*sin(step*PI-.6)-.11*hello,nod:sin(step*tau)*3,
      blink:pulse(t,1.23,.112),wink:hello*pulse(t,2.15,.23)
    }));
  },0,size);
}
