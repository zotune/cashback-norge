function citrus(x,y,r,a=0,leaf=true) {
  layer(x,y,()=>{
    oval(1,3,60,54,radial(-22,-24,86,'#fff180','#ffac09','#fb7304','#bc320a'),'#9e300c',3);
    for(let k=0;k<50;k++){
      const rr=50*Math.sqrt(hash(k+2)),phi=2.4*k;
      oval(rr*cos(phi),rr*sin(phi),1.6,1.4,k%2?'#a2310055':'#fffba366');
    }
    line('M-48 -12 Q-42 -28 -24 -31','#fff7a7',6);
    oval(1,-43,13,5,'#a04007');
    if(leaf){
      line('M1 -44 Q2 -58 13 -61','#384118',7);
      path('M5 -52 Q16 -99 80 -72 Q51 -23 5 -52Z',down(-80,-35,'#a2dc50','#178154','#084c37'),'#113a1d',3);
      line('M8 -52 Q36 -62 63 -69','#91d554',3);
    }
  },a,r/60);
}
function shopping(t,exit) {
  const step=t/stepTime,swing=sin(PI*step),lift=10*swing*swing;
  const pan=40+step*144, x=344+min(114,t*38);
  winter(t,pan);
  garland(t,10,79);
  layer(x,1484,()=>{
    glow(160,2,480,'#0c0931c4',.14);
    layer(0,-312-lift,()=>friend({
      t,swing,turn:.36,tilt:-.08+.056*swing,blink:pulse(t,1.45,.14),wink:exit?pulse(t,2.85,.22):0,
      feet:s=>{
        const f=(step+(s<0?1:0))%2,h=f<1?0:sin(PI*(f-1));
        return [126*(f<1?.5-f:ease(f,1,2)-.5)+s*36,312+lift-47*h,-.35*h*cos(f*PI)];
      },
      left:[-47,74+lift,-.12],right:[146,53+lift,-.13],
      front:()=>layer(0,lift,()=>{
        trolley(step*126/26,()=>{
          for(let j=0;j<4;j++)for(let i=0;i<4-j;i++){
            const dx=119+84*i+43*j, dy=127-66*j+4*sin(step*PI+i*3+j);
            citrus(dx,dy,46,.27*sin(i+j+1)+.06*swing,j>1||i===3);
          }
        });
        box(164,110,128,84,17,pine);
        citrus(226,159,35,-.06);
      })
    }));
  },0,1.14);
  snow(t,true,pan);
}
function calendar(x,y,mon,progress=1) {
  layer(x,y,()=>{
    const ink=mon?pine:ruby;
    box(-205,-133,410,286,24,'#33142983');
    box(-205,-145,410,280,24,down(-145,135,'#fffdee','#ffdea5'),'#77280d',5);
    box(-204,-145,408,104,19,ink);
    box(-204,-96,408,57,1,ink);
    for(let i=-2;i<=2;i++) box(i*68-8,-164,16,46,8,gold,'#854220',3);
    type(mon?'Mandag':'Søndag',0,-75,49,ivory);
    type(mon?'15 kr/kg':'24 kr/kg',0,42,68,night,{width:373});
    type(mon?'Tilbudet starter':'Ordinær pris',0,100,36,ink);
  },-.055+.11*progress,1,.12+.88*progress);
}
const ex='Regneeksempel  ·  samme butikk';
romjul({
  song:8,
  title:[
    ['Klementiner til','15 kr kiloen?', 'Regneeksempel'],
    ['På søndag','24 kr kiloen',ex],
    ['Tilbudet starter','på mandag',ex],
    ['To kilo på søndag','48 kr',ex],
    ['Vent én dag','Spar 18 kr',ex],
    ['Søk etter','klementiner','cashbacknorge.no  ·  illustrasjon'],
    ['Når gjelder','tilbudet?', 'Sjekk både startdato og sluttdato']
  ],
  steps:['hook','end'],
  changes:[['hook',4,['Klementiner','Se på datoen!','Regneeksempel']],['turn',6,['To kilo på mandag','30 kr',ex]]],
  effects:[['first',.12,'pop',.22],['second',.07,'whoosh',.12],['turn',.2,'pop',.15],['turn',2.42,'ding',.15],['answer',1.12,'kaching',.15],['tip',1.1,'click',.4]],
  paint({id,t,u,extra,elapsed}) {
    if(id==='hook'||id==='end')return shopping(u,id==='end');
    if(id==='tip'){
      bakery(t,()=>presenter(t,{y:1034,scale:1.04,wave:pulse(u,1.14,.84)}));
      tipScreen(u,'Dagligvarer   ·   Klementiner',[['Fra mandag','15 kr/kg'],['Til og med','lørdag']]);
      return;
    }
    const deal=id==='answer', mon=id==='second', compare=id==='turn'||deal;
    bakery(t,()=>presenter(t,{y:1124,scale:1.18,turn:sin(2*t)*.34,wave:compare?0:.86, wink:deal?pulse(u,1.63,.23):0,
      prop:()=>citrus(-163,65+8*sin(t*4),82,-.39+.08*cos(t*3))}));
    for(let i=0;i<3;i++){
      const x=503+i*165, y=i<2?1348:1380;
      glow(x,y+22,121,'#421810c0',.3);
      citrus(x,y-23+5*sin(i+t*2),93-i*5,.42*sin(i+3));
    }
    if(!compare){
      const f=mon?ease(u,0,.32):1;
      if(f<.5)calendar(687,1331,false,1-f*2);
      else calendar(687,1331,mon,2*f-1);
      if(mon)burst(u-.19,687,1331,238,163);
      return;
    }
    bill(299,1304,'Søndag','48 kr','2 × 24 kr',false,-.035);
    if(deal||extra) {
      bill(749,1304+(deal?0:170*(1-ease(elapsed,0,.34))),'Mandag','30 kr','2 × 15 kr',true,.035);
      if(deal)flurry(t,759,1303,.84);
    }
  }
});
