// Laptop in the cabin, followed by the quokka's view of the keyboard and mouse.
function laptop(t,screen){
  glow(440,587,703,'#050819c7',.21);
  const metal=linear(-70,0,942,0,'#718495','#e7f5fe','#83929e','#e2f1fb','#91a5b7');
  box(-28,-42,936,615,39,metal,'#091126',6);
  box(-22,-37,924,598,34,'#080f20');
  oval(440,-20,8,8,'#24334c','#454e60',2);
  oval(443,-23,2,2,'#bce5ff');
  clipBox(0,0,880,527,11,()=>{
    box(0,0,880,527,0,down(0,527,'#17353d','#0a222b'));
    box(0,0,880,65,0,'#394358');
    for(const [i,c] of ['#fe6a58',gold,mint].entries())oval(36+i*36,32,10,10,c);
    box(154,11,575,44,22,'#1c293e');
    type('juleboden.test',440,43,28,ivory,{font:'600'});
    berry(820,37,19,true);
    screen();
  });
  line('M154 548 H726',metal,6);
  path('M-26 561 H906 L996 745 H-116Z',down(561,745,'#8595aa','#d8ebf8','#afc2cd'),'#13263a',5);
  for(let j=0;j<4;j++)for(let i=0;i<14;i++){
    const w=53+2*j;
    box(440+(i-7)*(w+7),578+j*24,w,20,4,'#20304b','#71819a',2);
    if(j!==3||i<3||i>10)box(440+(i-7)*(w+7)+8,583+j*24,7,4,2,'#ccdae3');
  }
  box(234,650,406,20,3,'#182843');
  path('M320 681 H560 L581 735 H299Z','#b5c9db','#899bab',2);
  box(-116,743,1112,22,11,metal,'#233c51',3);
  box(353,743,174,9,4,'#647581');
}
function cursor(x,y,pressed=0){
  layer(x,y,()=>{
    path('M0 0 L8 68 L25 51 L43 86 L60 78 L42 43 L72 40Z','#fcf9e6','#090e22',5);
  },-.12,1-.17*pressed);
}
function mousePaw(t,x,y,p=0,scale=1){
  layer(x,y,()=>{
    glow(0,12,119,'#071325dd',.6);
    box(-63,-81,126,182,60,down(-84,99,'#f4ffff','#678397'),'#182137',5);
    line('M0 -79 V-26 M-61 -23 H60','#4f627b',3);
    box(-7,-60,14,23,5,night);
    cuff(0,24-6*p,-.18,1.09,p);
  },-.055+.06*sin(3*t),scale);
}
function working(t,screen,{x=628,y=284,clickAt=-3,show=true,typing=0}={}){
  setting(t,'room',true);
  garland(t,10,55);
  ribbon(t);
  const p=pulse(t,clickAt,.16);
  layer(85,722,()=>{
    laptop(t,screen);
    if(show){
      ripple(t-clickAt,x,y);
      cursor(x,y,p);
    }
  });
  layer(239+43*typing,1385+9*sin(t*4)-24*typing,()=>cuff(0,0,.39,1.32,typing));
  mousePaw(t,695+.16*x,1490+.21*y,p,1.28);
  cookie(411,1617,77,.12);
  cookie(541,1651,54,.39);
}
function desk(t,screen,object,ending=false,hat='red'){
  setting(t,'room');
  const x=322+9*sin(t*3);
  const tap=pulse(t,1.2,.21)+pulse(t,2.18,.25);
  layer(x,1046+7*sin(t*3),()=>{
    friend({t,hat,swing:sin(3*t),tilt:.072+.09*sin(2.87*t),nod:7*tap,turn:.48,
      left:[-76+41*tap,266-6*tap,.12],right:[183,192,.16],wink:ending?pulse(t,1.24,.21):0,blink:pulse(t,2.38,.13)});
  },0,1.03);
  ribbon(t);
  layer(437,1091,()=>laptop(t,screen),0,.575);
  glow(256,1404,125,'#190919ba',.42);
  layer(255+29*tap,1384,()=>{
    box(-57,-68,114,155,52,down(-54,75,'#e2ffff','#7893a9'),'#171832',5);
    line('M0 -65 V-27 M-55 -21 H55','#46556b',3);
    box(-6,-46,12,21,4,night);
    sleeve(-1,0,0);
    paw(2,4-tap*9,.035,1.02);
  },.18);
  if(object)object();
  cookie(383,1544,66,.34);
  cookie(911,1647,75,.03);
  flurry(t,675,1235,.86);
}
function shopHeader(title,note){
  type(title,226,136,45,ivory,{width:351,track:-1});
  type(note,653,134,37,mint,{width:371,font:'600'});
  line('M49 168 H830','#5f7d7d',3);
}
// Show the actual section of the extension, framed above its unrelated footer.
function panelView(key,height,x,y,width){
  const [px,py]=window.targets[key].boxes.panel;
  const k=width/396,h=height*k;
  box(x-3,y-3,width+6,h+6,23,'#0e1523','#84a0aa',3);
  clipBox(x,y,width,h,21,()=>crop(key,px+32,py,396,height,x,y,width,h));
  return (box,offset=0)=>{
    const [a,b,w,r]=window.targets[key].boxes[box];
    return [x+(a-px-32)*k+offset,y+(b-py)*k,w*k,r*k];
  };
}
