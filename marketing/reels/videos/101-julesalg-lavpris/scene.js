const example='Regneeksempel  ·  før frakt';
function tracks(y) {
  for(let i=-1;i<20;i++) box(65*i, y-12, 32, 36, 6,'#653428');
  box(-1,y+2,1082,9,4,'#3b2231');
  box(-1,y-3,1082,7,3,'#fff3b3');
  glow(520,y,500,'#ffa8322a',.1);
}
function toyShop(t,u,exit) {
  setting(t,'room');
  const pass=exit?ease(u,0,2.82):ease(u,0,3.02);
  presenter(t,{scale:1.3,x:478+72*pass,y:1128,
    turn:pass*.6,wave:exit?ease(u,.1,.48):0, wink:exit?pulse(u,1.17,.26):0});
  ribbon(t);
  tracks(1438);
  train(t,exit?517+u*403:634+pass*283,1337,1);
}
christmas({
  song:4,
  title:[
    ['Juletog med','40 % rabatt!',example],
    ['Før 1 000 kr','Nå 600 kr',example],
    ['I november','499 kr',example],
    ['Dagens tilbud er','101 kr dyrere',example],
    ['Sjekk prishistorikk','under Tilbud','cashbacknorge.no  ·  illustrasjon'],
    ['«Laveste nå»','Hva betyr det?','Sjekk perioden for prishistorikken'],
    ['Husk frakten','God jul!','cashbacknorge.no/tilbud']
  ],
  changes:[['tip',5,['«Laveste nå»','Lavest i perioden','Gjelder registrert varepris før frakt']]],
  effects:[['hook',.09,'ding',.17],['first',.15,'pop',.18],['second',.4,'whoosh',.07],
    ['turn',.19,'click',.48],['answer',1.1,'click',.5],['tip',.24,'ding',.14],['end',1.22,'kaching',.1]],
  paint({id,t,u,at,extra,elapsed}){
    if(id==='hook'||id==='end') return toyShop(t,u,id==='end');
    if(id==='answer') {
      setting(t,'room');
      presenter(t,{y:1037,scale:1.06,wave:pulse(u,1.37,.95)});
      tipScreen(u,'Tilbud   ·   Prishistorikk',[['Nå','600 kr'],['Lavpris','499 kr']],1);
      return;
    }
    if(id==='tip'){
      setting(t,'street');
      presenter(t,{y:1113,scale:1.18,wave:extra?1:0});
      ribbon(t);
      layer(514,1279+6*sin(4*t),()=>{
        box(-329,-89,658,167,78,'#062641aa');
        box(-329,-99,658,159,78,down(-99,60,'#a4f5c8','#72dbb1'),'#eaffef',6);
        type('Laveste nå',0,6,79,'#0a4836');
        star(-267,-22,28,'#138456');
        star(267,-22,28,'#138456');
      });
      burst(u,528,1259,329,96);
      snow(t,true,t*40);
      return;
    }
    const previous=id!=='first',diff=id==='turn';
    setting(t,'room');
    presenter(t,{y:1104,x:515,scale:1.17,turn:.18*sin(2*t),wink:pulse(t,at.turn+.71,.23)});
    ribbon(t);
    // The train rolls past the two dated price tags.
    tracks(1652);
    train(t,214+128*(t-at.first),1565,.84);
    const open=ease(t,at.second,at.second+.51);
    layer(0,0,()=>{
      label(308-460*(1-open),1305,'November','499 kr','varepris',true,.97,-.037);
      if(previous) burst(t-at.second-.35,298,1296,172,155);
    });
    label(507+233*open,1296-12*sin(u*3),'Dagens tilbud','600 kr','varepris',false,1.13-.17*open,.035);
    if(diff) burst(elapsed,745,1297,192,156);
  }
});
