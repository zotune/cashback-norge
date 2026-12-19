// Real interface captures at 3x. Keep labels, tap locations and crops tied to the same DOM boxes.
const stills={};
function demoReel(config){
  romjul(config);
  const init=window.__init;
  window.__init=async()=>{
    await Promise.all(Object.keys(window.targets).map(key=>{
      const img=stills[key]=new Image();
      img.src='assets/'+key+'.png';
      return img.decode();
    }));
    return init();
  };
}
function crop(key,x,y,w,h,dx,dy,dw,dh){
  ctx.drawImage(stills[key],x*3,y*3,w*3,h*3,dx,dy,dw,dh);
}
function clipBox(x,y,w,h,r,draw){
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x,y,w,h,r);
  ctx.clip();
  draw();
  ctx.restore();
}
function focusBox(t,x,y,w,h,r=23,color=gold){
  box(x,y,w,h,r,null,'#040c21b0',11);
  box(x,y,w,h,r,null,color,5);
  const v=.5+.41*sin(2.7*t);
  star(x+w*v,y,10+4*cos(8*t),ivory);
}
function ripple(u,x,y){
  if(u<0||u>.46)return;
  layer(x,y,()=>{
    oval(0,0,18+123*u,18+123*u,'#fff3c121',gold,6);
    oval(0,0,9+76*u,9+76*u,null,ivory,4);
  },0,1,1,1-u/.46);
}
// The camera looks down at the quokka's paws while it works.
function cuff(x,y,angle=0,scale=1,press=0){
  layer(x,y,()=>{
    path('M-56 28 Q-86 130 -82 790 L99 790 Q87 134 51 25Z',linear(-73,18,70,10,'#8d102d','#f11b37','#ff4d40','#92132a'),'#60182b',5);
    box(-66,14,132,57,24,down(14,71,'#aa0a28','#ff4435','#b7122a'),'#76132c',4);
    line('M-55 50 Q-3 59 54 49','#ff9b72',4);
    paw(0,press*7,PI,1.08-.06*press);
  },angle,scale);
}
function touch(t,time,x,y,fromRight=true){
  const u=t-time;
  const p=pulse(u,0,.19),slide=1-ease(u,-.54,-.07)+ease(u,.09,.63);
  const dx=fromRight?1:-1;
  ripple(u,x,y);
  layer(mix(x+dx*41,fromRight?948:98,slide),mix(y+62,1500+4*sin(2*t),slide)+9*p,()=>{
    glow(17,34,147,'#000720a3',.74);
    cuff(0,0,-(.42-.22*slide)*dx,1.47,p);
  });
}
// A 375 px mobile viewport, enlarged around the search field. No modification to the store card.
function phone(t,key,focus,compact=false){
  const rects=window.targets[key].boxes;
  const sy=rects.search[1]-49;
  const screenY=164,scale=2;
  const frame=linear(-417,120,417,100,'#034943','#dbfff1','#0c7670','#5acfbc','#074444');
  box(-420,-4,840,1345,111,frame,'#071429',6);
  box(-430,258,14,100,7,'#60c9bb');
  box(-430,399,14,100,7,'#60c9bb');
  box(414,324,14,143,7,'#73d3bc');
  box(-404,10,808,1314,94,'#070b14','#9cb6ba',3);
  clipBox(-385,27,770,1272,80,()=>{
    box(-385,27,770,1272,0,'#0b0b0b');
    box(-385,27,770,126,0,'#252932');
    box(-94,36,188,36,22,'#080914');
    oval(72,54,9,9,'#213550');
    type('19.24',-256,70,31,ivory);
    for(let i=0;i<4;i++)box(221+i*11,66-5*i,7,5+5*i,2,ivory);
    box(277,46,43,21,6,null,ivory,3);
    box(281,50,31,13,2,mint);
    box(-345,87,690,57,26,'#414753');
    type('cashbacknorge.no',0,128,35,ivory);
    line('M-308 102 l-12 12 12 12 M304 102 a14 14 0 1 1 -11 8 M289 113 l6 -9 6 11',ivory,4);
    crop(key,0,sy,375,337,-375,screenY,750,674);
    for(let i=0;i<3;i++)oval(304+18*i,875,4,4,'#b2b8ba');
    box(-348,842,696,2,1,'#2e333e');
    line('M-302 861 l-13 13 13 13 M-230 861 l13 13 -13 13',ivory,4);
    box(-24,869,48,2,1,ivory);
    line('M0 850 V891',ivory,4);
    if(compact){
      box(-382,947,764,360,0,down(947,1307,'#0b0b0b','#142021'));
      berry(0,1115,76,true);
      box(-107,1261,214,11,6,ivory);
    }
    if(focus){
      const [x,y,w,h]=rects[focus];
      focusBox(t,-375+x*scale,screenY+(y-sy)*scale,w*scale,h*scale,19,focus==='a'||focus==='b'?mint:gold);
    }
  });
}
function pocketScene(t,key,ending=false){
  winter(t,221+75*t);
  garland(t,12,72);
  const reach=.16*sin(t*2.8),swing=sin(4*t),lift=9*sin(2.8*t);
  const press=pulse(t,1.42,.47)+pulse(t,2.65,.38);
  const x=378+16*sin(t*2.1),y=1108+lift;
  glow(573,1466,470,'#061426db',.14);
  layer(x,y,()=>{
    const left=[-113+349*press,126-48*press,-.4*press];
    friend({t,hat:'red',turn:.46,tilt:.035+reach*.53-.12*press,swing,
      left,right:[231,184,.3],feet:s=>[s*71,310-lift*.89,0],
      blink:pulse(t,2.052,.115),wink:ending?pulse(t,1.78,.22):0,
      front:()=>{
        layer(358,-146+8*swing,()=>phone(t,key,null,true),.055+reach*.23,.327);
        if(press>.08)sleeve(-1,...left);
      }
    });
  },0,1.14);
  present(161,1405,1.18,pine,gold,-.115);
  present(82,1476,.8,ruby,ivory,.09);
  snow(t,true,t*177);
}
function mobileView(t,key,focus){
  winter(t,577+t*23,true);
  garland(t,26,69);
  glow(520,1150,652,'#43bc984c');
  layer(525,641,()=>phone(t,key,focus));
  box(0,1485,1080,435,0,down(1485,1920,'#08101c00','#080e19ca','#030715'));
}
