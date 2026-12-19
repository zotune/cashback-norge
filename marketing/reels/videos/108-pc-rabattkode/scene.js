function checkout(code,paid,t) {
  shopHeader('Juleboden','Kasse  ·  demo');
  if(paid){
    type('Julegaver',226,251,42,ivory);
    type('800 kr',678,251,46,ivory);
    type('Rabatt  ·  15 %',226,333,42,gold);
    type('−120 kr',678,333,46,gold);
    box(54,369,772,116,22,pine);
    type('Å betale',226,448,51,ivory);
    type('680 kr',675,450,68,mint);
    return;
  }
  type('Rabattkode',211,262,42,ivory);
  type('800 kr',687,262,47,ivory);
  box(59,305,494,117,19,'#fdf7ec',code?mint:gold,5);
  if(code)type('DEMO15',306,382,54,night);
  else if(sin(t*12)>0)line('M106 337 V389',night,4);
  box(579,305,244,117,19,mint);
  type('Bruk',701,383,53,night);
}
function codeScreen(t,key,focus,zoom=0){
  shopHeader('Juleboden','Kasse  ·  800 kr');
  const expanded=key!=='closed';
  if(zoom>0){
    const scale=1+zoom*.72;
    ctx.save();
    ctx.beginPath();ctx.rect(29,181,822,332);ctx.clip();
    ctx.translate(30*(1-scale),458*(1-scale));
    ctx.scale(scale,scale);
  }
  const point=panelView(key,expanded?138:110,30,194,820);
  if(focus==='menu'){
    const [x,y]=point('menu');
    focusBox(t,x-7,y-9,277,51,12);
  }
  if(focus==='copy'){
    const [x,y,w,h]=point('copy');
    focusBox(t,x-7,y-6,w+14,h+12,11,key==='copied'?mint:gold);
  }
  if(zoom>0)ctx.restore();
}
demoReel({
  song:11,
  title:[
    ['Har du husket','rabattkoden?', 'Julehandel på PC'],
    ['Se etter','Cashback Norge','Utvidelsen  ·  demobutikk'],
    ['Åpne','Rabattkoder','Eksempelkode i utvidelsen'],
    ['Kopier med','ett klikk','DEMO15  ·  eksempelkode'],
    ['Lim inn koden','i kassen','Illustrert kasse  ·  eksempelkode'],
    ['15 % i rabatt','Spar 120 kr','Regneeksempel  ·  800 kr før rabatt'],
    ['Sjekk rabatten','før du betaler','cashbacknorge.no  ·  eksempel']
  ],
  changes:[['tip',6,['Fra 800 kr','til 680 kr','Regneeksempel  ·  15 % rabatt']]],
  effects:[['hook',.19,'ding',.13],['first',.08,'whoosh',.09],['second',.74,'click',.56],
    ['turn',1.04,'click',.52],['turn',1.14,'ding',.13],['answer',.55,'click',.44],['answer',1.62,'click',.59],['tip',.1,'kaching',.13]],
  paint({id,u,t,at}){
    if(id==='hook'||id==='end'){
      const done=id==='end';
      return desk(u,()=>{
        if(done)checkout(true,true,t);
        else {codeScreen(t,'open','copy');cursor(262+18*sin(4*t),454);}
      },()=>{
        present(104,1438,1.13,pine,gold,-.14);
        present(117,1594,.87,ruby,ivory,.14);
        if(!done){
          layer(792,875+16*sin(4*t),()=>{
            box(-133,-86,266,166,22,ruby,gold,6);
            box(-121,-74,242,142,15,null,'#ffd980',2);
            type('15 %',0,24,79,ivory);
            type('Eksempel',0,54,25,ivory);
            star(126,-79,23,gold);
          },.105+.05*sin(3*t));
        }
      },done);
    }
    if(id==='answer'||id==='tip'){
      const submit=id==='tip'||u>1.77;
      const move=ease(u,.76,1.52);
      working(t,()=>checkout(u>.55||submit,submit,t),
        {x:321+388*move,y:385+43*sin(move*PI),show:!submit,
         clickAt:at.answer+(u<1?.55:1.62),typing:submit?0:pulse(u,.55,.25)});
      if(id==='tip')burst(u,739,1153,169,78);
      return;
    }
    const copy=id==='turn',open=copy||id==='second'&&u>.74,done=copy&&u>=1.04;
    const move=ease(t,at.first+.1,at.second+.56),aim=ease(t,at.turn-.12,at.turn+.94),away=copy?ease(u,1.13,1.63):0;
    const zoom=ease(t,at.turn-.21,at.turn+.58);
    working(t,()=>codeScreen(t,done?'copied':open?'open':'closed',copy?'copy':open?'':'menu',zoom),
      {x:754-591*move+249*aim+143*away,y:232+149*move+51*aim+10*away-56*sin(move*PI),
        clickAt:copy?at.turn+1.04:at.second+.74});
  }
});
