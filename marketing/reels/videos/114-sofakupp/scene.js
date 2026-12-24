function velvet(t,u,showMoney){
  const lift=showMoney?ease(u,.04,.54):0;
  setting(t,'room');
  garland(t,8,83);
  glow(525,1489,539,'#120a24d8',.18);
  const fabric=down(973,1459,'#ee7b70','#b62338','#730f2b');
  for(const s of [-1,1]){
    box(493+s*343,1404,52,98,12,'#8d4931',gold,5);
    box(519+s*206-219,982,438,358,68,fabric,'#681728',5);
    box(519+s*206-204,999,408,318,59,null,'#ffac868a',4);
    for(let i=0;i<3;i++)oval(519+s*206+110*(i-1),1114,10,13,'#8c102c','#db6557',2);
  }
  presenter(t,{x:395,y:1040,scale:.97,turn:.34,wave:.61*lift,hat:'red',wink:pulse(u,1.64,.18)});
  box(121,1204,803,242,53,fabric,'#681728',4);
  box(140,1342,762,87,34,down(1342,1429,'#bb2942','#790e2e'));
  line('M152 1409 H895','#ed9a65',4);
  for(const s of [-1,1]){
    box(520+s*178-178,1236,356,111,38,down(1236,1347,'#fe9a7d','#c52744'),'#75172b',5);
    box(525+s*392-73,1156,146,259,56,down(1156,1415,'#fa997d','#d44654','#8d1835'),'#681728',5);
    box(525+s*392-58,1171,116,226,46,null,'#ffc688a8',4);
  }
  if(lift){
    for(let j=0;j<3;j++)layer(702+37*j-31,1227-17*j-115*lift,()=>{
      box(-105,-52,210,104,9,'#88dbb0','#0b564e',4);
      box(-94,-43,188,86,6,null,pine,3);
      type('kr',0,19,53,pine);
    },.14*j-.21);
    for(let j=0;j<6;j++){
      let v=clamp((u-.24-.15*j)/1.28);
      spinningCoin(738+v*(j%2?232:-204),1138+265*v-4*v*(1-v)*(282+hash(j)*184),.84*sin(PI*v),10*v+j);
    }
  }
  layer(696+80*lift,1139-364*lift+5*sin(t*3),()=>{
    path('M-105 -107 Q-77 -85 0 -95 Q68 -101 96 -111 Q74 -36 102 98 Q26 75 -101 100 Q-84 -38 -105 -107',radial(-41,-57,212,'#6eb69a','#095450','#022f35'),gold,5);
    for(let j=0;j<8;j++)layer(0,0,()=>{
      line('M0 0 V-69 M-15 -49 L0 -31 L15 -49 M-11 -61 L0 -51 L11 -61',ivory,5);
    },j*PI/4);
    oval(0,0,9,9,gold);
  },-.16+.53*lift+.04*sin(2*t));
  if(showMoney)burst(u-.35,715,1043,211,247);
  present(198,1468,.97,pine);
  cookie(902,1489,76,.06);
}
const ex='Regneeksempel  ·  medlem i Huseierne';
demoReel({
  song:17,
  title:[
    ['Under sofaputa','6 000 kr?',ex],
    ['Sofa hos Skeidar','30 000 kr','Eksempel  ·  ordinær pris'],
    ['Søk på Skeidar','se etter Huseierne','cashbacknorge.no'],
    ['Møbler og interiør','20 % rabatt','Huseierne  ·  ordinære priser'],
    ['Prisen med rabatt','24 000 kr',ex],
    ['Vis medlemskort','i butikken','På nett  ·  hent koden hos Huseierne'],
    ['Sjekk unntakene','før sofakjøpet','cashbacknorge.no  ·  Skeidar']
  ],
  effects:[['hook',.22,'whoosh',.15],['hook',.56,'kaching',.17],['first',.13,'pop',.25],
    ['second',.33,'click',.4],['turn',.24,'ding',.13],['answer',.29,'kaching',.14],['end',.32,'pop',.22]],
  paint({t,u,id,at}){
    if(id==='second')return storeSearch(t,u,true);
    if(id==='tip'){
      setting(t,'room');
      return memberCard(t,u,'Huseierne','#7f1644');
    }
    velvet(t,u,id==='hook'||id==='answer');
    if(id==='turn'||id==='end')totalSlip(t,u,'Huseierne  ·  Skeidar',[
      ['Ekornes','10 %'],['Hästens','Unntatt'],['Alltid Lav Pris','Unntatt']
    ],{y:1314,size:.97});
    if(id==='answer')totalSlip(t,u,'Sofa  ·  regneeksempel',[
      ['Rabatt på 20 %','−6 000 kr'],['Å betale','24 000 kr']
    ],{y:1396,size:.94});
    if(id==='first')layer(714,1320,()=>bill(0,0,'Ordinær pris','30 000 kr','Eksempel',false,.08),0,.91);
  }
});
