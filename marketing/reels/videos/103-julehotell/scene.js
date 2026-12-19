const example='Regneeksempel  ·  to personer, én natt';
function hotelKey(x,y,angle) {
  layer(x,y,()=>{
    oval(0,0,43,46,null,'#713516',19);
    oval(0,0,43,46,null,gold,12);
    box(-9,38,18,111,6,gold,'#975027',3);
    box(1,99,39,17,4,gold);
    box(1,128,30,17,4,gold);
    line('M-28 -22 Q-5 -54 31 -20',ivory,4);
    star(22,65,16,ivory);
  },angle);
}
function hotel(t,exit) {
  alpine(t,847+min(820,153*t));
  const x=407+min(t*77,299);
  walker(t,x,1508,1.11,{travel:true,wave:exit,carry:exit?null:()=>hotelKey(217,52,-.35+.2*sin(t*5))});
  snow(t,true,t*212);
}
function breakfast(t,x,y,s,color) {
  layer(x,y,()=>{
    glow(11,67,200,'#49101eb4',.28);
    oval(0,31,160,61,'#9db8d6','#27385c',4);
    oval(0,19,161,61,ivory,'#ffe69d',5);
    oval(0,19,137,48,null,'#22746c',4);
    layer(-55,-7,()=>{
      box(-52,-63,118,107,28,'#a04f21','#77361a',5);
      box(-42,-56,98,87,22,down(-56,42,'#ffe4a7','#efae52'));
      path('M-31 -12 Q-47 -45 -12 -38 Q18 -56 45 -29 Q69 -10 39 9 Q29 37 -5 25 Q-49 25 -31 -12',ivory,'#d99455',3);
      oval(5,-9,25,23,radial(-4,-18,36,'#fff770','#ffb500','#ed7514'));
      oval(-4,-18,7,4,ivory);
    },-.19);
    layer(87,-49,()=>{
      oval(61,12,29,31,null,ivory,12);
      box(-47,-27,105,100,24,color,ivory,4);
      oval(5,-23,52,17,'#43201d',ivory,6);
      star(4,26,24,gold,.2);
      for(let i=0;i<3;i++){
        const v=(i/3+t*.58)%1;
        layer(-11+18*i,-42-v*68,()=>line('M-6 0 q16 -14 5 -30 t8 -30',ivory,6),.14*sin(5*t+i),1,1,sin(v*PI)*.61);
      }
    });
  },0,s);
}
romjul({
  song:6,
  title:[
    ['Hotell i romjula?','Husk frokosten!','Én natt for to'],
    ['Rom uten frokost','1 200 kr',example],
    ['Frokost per person','150 kr',example],
    ['Rom og frokost','1 500 kr',example],
    ['Frokost inkludert','1 390 kr',example],
    ['Hotellpriser i','Prismatch','Cashback Norge  ·  illustrasjon'],
    ['Sjekk vilkårene','før du bestiller','Romtype, frokost og avbestilling']
  ],
  changes:[['second',5,['Frokost for to','300 kr ekstra',example]],['answer',5,['Samme rom','110 kr mindre',example]]],
  steps:['hook','end'],
  effects:[['first',.27,'ding',.13],['second',.2,'pop',.19],['second',2.5,'pop',.21],['answer',2.9,'kaching',.14],['tip',1.09,'click',.46]],
  paint({t,u,id,at,extra,elapsed}) {
    if(id==='hook'||id==='end')return hotel(u,id==='end');
    if(id==='tip') {
      setting(t,'room');
      presenter(t,{scale:1.05,y:1035,wave:pulse(u,1.11,.75)});
      tipScreen(u,'Prismatch   ·   Hotell',[['1 rom, 1 natt','1 200 kr'],['Frokost','Sjekk selv']],1);
      return;
    }
    const deal=id==='answer',sum=id==='turn';
    bakery(t,()=>presenter(t,{scale:1.17,y:1123,turn:.38*sin(t*2.24),wave:id==='first'?1:0,
      wink:deal&&extra?pulse(elapsed,.66,.18):0}));
    if(id==='first'){
      layer(273,1239,()=>{
        box(-139,-92,278,184,18,pine,gold,6);
        for(let i=0;i<3;i++)star((i-1)*47,-43,18,gold);
        type('208',0,48,77,ivory);
      },-.11);
      bill(755,1297,'Dobbeltrom','1 200 kr','uten frokost');
      return;
    }
    const two=sum||deal||extra;
    for(let i=0;i<2;i++){
      if(i===1&&!two)continue;
      const enter=i===1?ease(t,at.second+2.14,at.second+2.63):ease(u,0,.34);
      const dest=deal?1116:1281;
      breakfast(t,i?819:221,dest+(1-enter)*85,deal?.85:1.11,i?ruby:pine);
    }
    if(deal){
      bill(300,1305,'Kjøpt separat','1 500 kr','1 200 + 300 kr',false,-.05);
      bill(755,1304,'Inkludert','1 390 kr','rom og frokost',true,.03);
      if(extra)burst(elapsed,764,1282,197,159);
    }else if(sum)bill(523,1300,'Totalt','1 500 kr','1 200 + 300 kr');
    else{
      tag(258,1394,'150 kr','person 1');
      if(two)tag(789,1394,'150 kr','person 2');
    }
  }
});
