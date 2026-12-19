function ski(s,knee) {
  layer(s*68,309-knee-s*18,()=>{
    path('M-293 7 L305 7 Q353 4 377 -39 Q386 -56 370 -61 Q359 -61 348 -48 Q328 -24 290 -24 H-293 Q-315 -21 -308 -2Z',
      down(-46,11,mint,pine,'#00323a'),'#102637',6);
    line('M-295 -17 H291 Q340 -17 368 -50',ivory,5);
    line('M-261 -5 H-179 M191 -5 H294',gold,6);
    box(-59,-38,139,20,9,'#122049','#ffa744',4);
  },.01*s);
}
function pole(x,y,r) {
  layer(x,y,()=>{
    line('M0 -58 V299','#031c38',14);
    line('M0 -56 V293',ivory,8);
    box(-13,-61,26,95,10,night,gold,4);
    oval(0,258,28,9,ruby,'#820b25',4);
    oval(0,256,20,5,gold);
  },r);
}
function descent(t,exit) {
  const pan=min(1800,(exit?421:641)*t);
  alpine(t,pan);
  const v=clamp((t-.33)/1.12),jump=4*v*(1-v);
  const turn=sin(4*t+.7),knee=16+22*jump+26*pulse(t,1.55,.25)+11*turn;
  const x=484+min(68,52*t)+31*sin(t*3.6),y=1446+27*sin(4*t);
  const roll=.043*turn+.24*jump*(2*v-1)-.055*jump;
  glow(x-40,y+5,406,'#192b67b5',.105);
  for(let s of [-1,1])line('M-44 '+(y-57+s*20)+' Q157 '+(y+s*20)+' '+x+' '+(y+s*12),'#afc5e070',8);
  if(jump<.14)powder(t,x-228,y,49);
  layer(x,y-138*jump,()=>{
    layer(0,-303+knee,()=>{
      ski(1,knee);ski(-1,knee);
      const left=[-196,78-79*jump+22*turn,-.2],right=[202,67-111*jump-23*turn,.3];
      friend({t,tilt:-.02+.1*turn-.15*jump,turn:.37,swing:turn,hat:'red',
        feet:s=>[s*68,286-knee-s*18,.01*s],left,right,raise:true,
        wink:exit?pulse(t,3.29,.24):0,blink:pulse(t,1.83,.117),
        front:()=>{
          pole(left[0],left[1],.85+.27*jump+.18*turn);
          pole(right[0],right[1],-.19-.66*jump+.28*turn);
        }
      });
    });
  },roll,1.04);
  if(jump>.2)flurry(t,x,y-370,jump);
  if(t>1.44&&t<1.97)powder(t,x+170,y+17,45);
  snow(t,true,pan);
}
function rack(x,y,angle) {
  layer(x,y,()=>{
    for(const s of [-1,1]){
      layer(s*41,0,()=>{
        path('M-34 331 Q-21 -5 -37 -312 Q-31 -373 0 -389 Q33 -373 37 -312 Q21 -5 34 331 Q31 360 0 360 Q-31 360 -34 331Z',
          linear(-37,0,37,0,'#154045','#218c6d','#024049'),ivory,5);
        for(let i=0;i<3;i++)line('M-31 '+(-203+i*29)+' l62 -40',i===1?ivory:gold,14);
        star(0,-304,23,gold);
        for(const dy of [-49,85]){
          box(-22,dy,44,80,9,night,'#b1d2ea',3);
          box(-17,dy+8,34,26,5,ruby);
        }
        box(-22,284,44,19,4,gold);
      },.025*s);
    }
  },angle);
}
function coin(t,x,y) {
  layer(x,y,()=>{
    glow(0,0,156,'#ffcc3188');
    oval(0,0,91,91,down(-92,91,'#fffbc1','#ffcc38','#eb790b'),'#933909',6);
    oval(0,0,76,76,null,'#c06509',5);
    type('10 %',4,16,49,'#773005',{width:131});
    star(-56,-58,18+9*cos(t*7),ivory);
  },.12*sin(t*3));
}
const example='Regneeksempel  ·  fri frakt';
romjul({
  song:9,
  title:[
    ['Billigst med','10 % tilbake?','Regneeksempel'],
    ['Du betaler','1 000 kr',example],
    ['10 % av hele kjøpet','100 kr i bonus','Regneeksempel  ·  ved godkjent kjøp'],
    ['Etter bonus','900 kr',example],
    ['Samme ski','869 kr',example],
    ['Uten cashback','31 kr billigere',example],
    ['Sjekk pris og','bonusvilkår','cashbacknorge.no']
  ],
  effects:[['hook',.36,'whoosh',.17],['hook',1.46,'step',.68],['first',.22,'pop',.19],
    ['second',.28,'ding',.17],['turn',.26,'pop',.18],['answer',.25,'pop',.19],
    ['tip',.31,'kaching',.16],['end',.36,'whoosh',.18],['end',1.46,'step',.66]],
  paint({t,u,id}) {
    if(id==='hook'||id==='end')return descent(u,id==='end');
    const compare=id==='answer'||id==='tip',bonus=id==='second'||id==='turn';
    alpine(t,1086+91*sin(.5*t));
    const center=580-60*ease(t,10.85,11.49);
    glow(522,1449,493,'#130e37b3',.22);
    rack(181,1082,-.124+.015*sin(4*t));
    if(compare)rack(906,1082,.118-.015*sin(4*t));
    presenter(t,{x:center,y:1091,scale:1.13,turn:.37*sin(t*2.2),wave:compare?pulse(u,.99,.99):bonus?.67:.19,
      wink:id==='tip'?pulse(u,1.2,.17):0,
      prop:bonus?()=>coin(t,304,-47+9*sin(4*t)-88*(1-ease(u,0,.48))):null});
    if(compare){
      bill(298,1317,'Butikk A','900 kr','etter bonus',false,-.04);
      bill(750,1317+(id==='answer'?120*(1-ease(u,0,.35)):0),'Butikk B','869 kr','uten cashback',true,.04);
      if(id==='tip')flurry(t,742,1302,.88);
    }else if(id==='first')bill(568,1320,'Butikk A','1 000 kr','i kassen',false,-.038);
    else if(id==='second')bill(568,1320,'Mulig bonus','100 kr','10 % av 1 000 kr',true,.04);
    else bill(568,1320,'Butikk A','900 kr','1 000 − 100 kr',false,-.035);
    snow(t,true,45*t);
  }
});
