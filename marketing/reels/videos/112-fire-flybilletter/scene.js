function crew(t,u){
  setting(t,'hall');
  for(let i=0;i<4;i++){
    const tt=u+.19*i, x=153+i*246+49*u, y=1227+174*(i%2);
    walker(tt,x-57,y,.57,{travel:true,hat:['red','music','red','none'][i],wave:i===2});
  }
  plane(73+u*269,776-38*u,.52,-.15);
  snow(t,true,t*79);
}
function windowSeat(t,u,leaving){
  alpine(t,Math.min(1720,110+u*221));
  const lift=ease(u,1.84,3.18)*(leaving?1:0), k=u*.98;
  layer(394+75*k+562*lift,1184+27*sin(2*t)-228*lift,()=>{
    plane(0,0,1,0,()=>paw(-60,-40,-.15,.61),()=>layer(50,-81,()=>{
      friend({t,turn:.32,hat:'music',swing:sin(3*t),tilt:-.12+.06*sin(t*4),
        left:[-126,18],right:[192,-69,1.5+.32*sin(8*t)],raise:true,blink:pulse(u,1.62,.119)});
    },0,.77));
    for(let i=0;i<22;i++) {
      const v=(u*1.5+i/22)%1;
      star(-238-v*312,-38+71*sin(i*3+u)*v,15*sin(PI*v),i%2?ivory:gold,v);
    }
  },-.11+.049*sin(3*t)-.21*lift,1.35);
  snow(t,true,t*156);
}
function itinerary(t,u,selected,detail){
  setting(t,'hall',true);
  presenter(t,{y:1094,scale:1.02,turn:selected?.34:-.32,wave:.28,hat:'red'});
  ribbon(t);
  for(let i=0;i<2;i++) {
    const hot=i===1&&selected;
    const x=294+i*444,y=1324+16*sin(t*2+i)-42*(selected===Boolean(i));
    layer(x,y,()=>{
      bill(0,0,i?'14.–21. feb.':'16.–23. feb.',detail?(i?'9 160 kr':'13 960 kr'):'7 netter',detail?'4 voksne':'Tur-retur',hot,i?.047:-.047);
    },0,1+(i&&selected?.05*pulse(u,.27,.25):0));
    if(hot)burst(u,x,y,207,156);
  }
}
const ex='Regneeksempel  ·  fire voksne tur-retur';
romjul({
  song:15,
  title:[
    ['To dager tidligere','4 800 kr spart?',ex],
    ['Søk etter billetter','for alle fire','Samme tur  ·  fire voksne'],
    ['På PanFlights','fleksible datoer','Flytt både avreise og hjemreise'],
    ['Åpne info i','Prismatch','Cashback Norge  ·  illustrasjon'],
    ['16.–23. februar','13 960 kr',ex],
    ['4 800 kr delt på fire','1 200 kr hver',ex],
    ['Før dere bestiller','sjekk bagasjen','Reisetid  ·  stopp  ·  pris på hotell']
  ],
  changes:[['answer',6,['14.–21. februar','9 160 kr',ex]]],
  steps:['first'],
  effects:[['hook',.08,'whoosh',.12],['second',.46,'click',.48],['turn',1.12,'click',.43],
    ['answer',.1,'pop',.22],['tip',.29,'kaching',.15],['end',1.8,'whoosh',.17]],
  paint({t,u,id,extra,elapsed}){
    if(id==='hook'||id==='end')return windowSeat(t,u,id==='end');
    if(id==='first')return crew(t,u);
    if(id==='turn'){
      setting(t,'hall');
      presenter(t,{y:1064,scale:1.04,turn:.35});
      ribbon(t);
      return tipScreen(u,'Fly  ·  illustrasjon',[['Prismatch','Info'],['Datoer','Vis flere']],0);
    }
    if(id==='tip'){
      setting(t,'hall');
      presenter(t,{y:1070,scale:1.04,wink:pulse(u,1.2,.18)});
      ribbon(t);
      for(let j=0;j<4;j++)layer(226+196*j,1310+34*sin(4*u-j),()=>{
        box(-89,-126,178,249,16,ivory,gold,3);
        plane(0,-60,.2,-.18);
        type('1 200',0,39,51,pine);
        type('kr',0,87,36,pine);
      },(j-1.5)*.08);
      return burst(u,512,1286,395,164);
    }
    itinerary(t,elapsed,id==='answer'?extra:u>.66,id==='answer');
  }
});
