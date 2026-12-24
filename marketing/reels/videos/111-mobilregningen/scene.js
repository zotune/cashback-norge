// Four individual phones land on the table, then the calendar fills month by month.
function handset(t,x,y,size,shade,words,price,turn=0){
  layer(x,y,()=>{
    box(-85,-156,182,330,31,'#07132368');
    box(-92,-164,184,328,32,linear(-90,-163,83,150,'#b9ffed',shade,'#9bb8d6'),'#0d1c36',5);
    box(-83,-156,166,309,26,down(-156,154,night,shade,night));
    box(-28,-145,56,11,6,'#030713');
    for(let i=0;i<4;i++)box(-26+14*i,-59-i*11,9,11+i*11,4,ivory);
    type(words,0,1,26,ivory,{width:153});
    type(price,0,59,44,gold,{width:156,track:-1});
    box(-30,132,60,6,3,ivory);
    star(62,-118,9+4*sin(4*t),ivory);
  },turn,size);
}
function family(t,u,value){
  setting(t,'room');
  garland(t,19,59);
  presenter(t,{y:1043,scale:.98,turn:.31*sin(t*2),wave:.56*ease(u,0,.47)});
  ribbon(t);
  for(let i=0;i<4;i++){
    const k=u-.095*i,a=ease(k,-.34,.26);
    const x=210+i*203, y=1338+140*(1-a)-42*pulse(k,.28,.28);
    handset(t+i,x,y,.92+.037*sin(4*t+i),[pine,'#604598','#b0213f','#2762a2'][i],['Én','To','Tre','Fire'][i],value,(i-1.5)*.078);
    if(k<1)burst(k-.2,x,y,93,158,6);
  }
}
function year(t,u){
  alpine(t,660+12*t);
  presenter(t,{y:1017,scale:.945,wave:.8*ease(u,.36,.96)});
  ribbon(t);
  const count=Math.floor(12*ease(u,-.13,1.38));
  layer(519,1289,()=>{
    box(-390,-157,780,356,41,'#1223387f');
    box(-390,-175,780,356,41,'#fff9e8',gold,4);
    box(-390,-175,780,86,36,ruby);
    box(-390,-135,780,46,0,ruby);
    type('600 kr hver måned',0,-113,43,ivory);
    for(let i=0;i<12;i++){
      const dx=-300+(i%6)*120,dy=-30+96*Math.floor(i/6);
      const active=i<count;
      box(dx-53,dy-39,106,84,11,active?pine:'#eddcc9');
      type(['jan','feb','mar','apr','mai','jun','jul','aug','sep','okt','nov','des'][i],dx,dy+10,34,active?ivory:night);
      if(active)star(dx+37,dy-24,10,gold);
    }
    type('Samme priser i 12 måneder',0,155,31,pine);
  });
  burst(u-1.19,524,1260,391,190);
}
const ex='Regneeksempel  ·  fire abonnement';
romjul({
  song:14,
  title:[
    ['Familien kan spare','7 200 kr i året?',ex],
    ['Per mobil i dag','349 kr/mnd',ex],
    ['Besøk operatøren','med utvidelsen','Cashback Norge  ·  på støttede nettsider'],
    ['Sjekk Prismatch','199 kr/mnd?','Regneeksempel  ·  per mobil'],
    ['150 kr × 4','600 kr/mnd',ex],
    ['600 kr × 12','7 200 kr i året',ex],
    ['Passer pakken?','Sjekk dekningen','Datamengde  ·  fart  ·  bindingstid']
  ],
  effects:[['hook',.3,'pop',.25],['hook',.57,'ding',.15],['second',.12,'whoosh',.1],['turn',1.12,'click',.44],
    ['answer',.3,'kaching',.16],['tip',.42,'click',.31],['tip',.93,'click',.34],['tip',1.32,'ding',.19]],
  paint({t,id,u}){
    if(id==='hook'||id==='answer')return family(t,u,id==='hook'?'?':'150 kr');
    if(id==='first'||id==='end'){
      const end=id==='end';
      return closeUp(t,u,()=>{
        handset(t,506,1274+7*sin(t*3),1.21,pine,end?'Dekning':'Per måned',end?'4G / 5G':'349 kr',.09*sin(2*t));
        present(191,1378,1.2,ruby);
        cookie(830,1413,79,.15);
      },'street');
    }
    if(id==='tip')return year(t,u);
    setting(t,'room');
    presenter(t,{y:1066,scale:1.02,hat:'music',turn:.17,tilt:.1});
    ribbon(t);
    if(id==='second')tipScreen(u,'Mobiloperatør  ·  illustrasjon',[['Abonnement','349 kr'],['Prismatch','Åpne']],1);
    else tipScreen(u,'Prismatch  ·  illustrasjon',[['Nytt alternativ','199 kr'],['I dag','349 kr']],0);
  }
});
