// A miniature kitchen island. The drawers slide forward independently.
function island(t,u){
  const open=ease(u,.11,.88);
  layer(521,1358,()=>{
    glow(0,112,439,'#160923cc',.22);
    for(const s of [-1,1])box(s*302-28,77,56,66,7,'#5e2f23',gold,3);
    box(-366,-128,732,239,12,down(-128,111,'#24554c','#133a36'),'#271327',6);
    for(let i=0;i<3;i++){
      const x=(i-1)*240;
      for(let j=1;j>=0;j--){
        const lift=(i===1&&j===0)?open:0;
        const y=-112+j*106+52*lift;
        layer(x,y,()=>{
          if(lift)box(-115,-52*lift,230,74*lift,6,down(-52*lift,22,'#122a2c','#b0784b'));
          box(-114,0,228,101,9,down(0,101,'#589580','#285e54'),'#13282d',4);
          box(-100,11,200,80,6,null,'#87b292',3);
          box(-56,32,112,13,6,'#734519');
          box(-56,27,112,13,6,down(27,40,ivory,gold,'#ab6222'));
          if(lift>.75)type('25 %',0,83,40,ivory);
        },0,1+.07*lift,1);
      }
    }
    box(-387,-149,774,40,10,down(-149,-109,'#ffe0a8','#b5723e','#673a21'),'#632937',4);
    line('M-361 -140 H366','#fff0cc',3);
    cookie(-257,-192,58,.14);
    present(255,-213,.8,ruby,gold,.06);
    if(open>.48)for(let i=0;i<4;i++){
      let f=clamp((u-.44-.11*i)/1.34);
      spinningCoin((i%2?-1:1)*(35+345*f),-57-4*f*(1-f)*(212+i*51)+145*f,.78*sin(f*PI),7*f+i);
    }
  });
}
const ex='Regneeksempel  ·  Bate-medlem';
demoReel({
  song:13,
  title:[
    ['Nytt kjøkken?','25 000 kr spart?',ex],
    ['Er du medlem','i Bate?','Se hva medlemskapet gir deg'],
    ['Søk etter','Strai','cashbacknorge.no  ·  på mobilen'],
    ['Kjøkkenmøbler','25 % rabatt','Bate  ·  kun ordinære priser'],
    ['Bare møblene','100 000 kr',ex],
    ['Vis medlemsbevis','ved bestilling','Strai Kjøkken  ·  Bate'],
    ['Før du bestiller','sjekk fordelene','cashbacknorge.no']
  ],
  changes:[['answer',3,['Med 25 % rabatt','75 000 kr',ex]],['tip',5,['Gjelder ikke','kampanjepriser','Andre satser på benkeplater']]],
  effects:[['hook',.45,'pop',.24],['hook',.8,'kaching',.11],['first',.41,'ding',.12],
    ['second',.63,'click',.44],['turn',.11,'pop',.23],['answer',1.72,'kaching',.18],['end',.46,'ding',.14]],
  paint({t,u,id,extra,elapsed}){
    if(id==='second'||id==='turn')return storeSearch(t,u,id==='turn');
    if(id==='first'||id==='tip'){
      setting(t,'room');
      return memberCard(t,u,'Bate','#197487');
    }
    const end=id==='end',answer=id==='answer';
    bakery(t,()=>presenter(t,{x:518,y:1071,scale:1.04,wave:end?ease(u,.16,.68):.06,
      lift:18*pulse(u,.95,.4),turn:.15*sin(t*2),wink:pulse(u,1.62,.18)}));
    garland(t,14,72);
    if(answer){
      totalSlip(t,u,'Strai  ·  kjøkkenmøbler',[
        ['Ordinær pris','100 000 kr'],['Bate  ·  25 %','−25 000 kr'],['Å betale',extra?'75 000 kr':'?']
      ],{y:1316});
      if(extra)burst(elapsed,521,1404,382,77);
    }else{
      island(t,u);
      if(end)flurry(t,530,1192);
    }
  }
});
