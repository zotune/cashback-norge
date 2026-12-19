const ex='Regneeksempel  ·  cashback på hele kjøpet';
demoReel({
  song:10,
  title:[
    ['Hva gir mest?','8 % eller 100 kr?', 'Cashback på julegavene  ·  eksempel'],
    ['Søk etter','butikken','cashbacknorge.no  ·  demobutikk'],
    ['Skriv inn beløpet','i Sum','Eksempel  ·  1 000 kr'],
    ['8 % av 1 000 kr','80 kr',ex],
    ['Hva om du handler','for 1 500 kr?',ex],
    ['Da gir 8 %','120 kr',ex],
    ['Prøv din egen sum','på mobilen','Sjekk vilkårene hos hvert program']
  ],
  changes:[['turn',5,['Med fast beløp','100 kr vinner',ex]]],
  effects:[['hook',.26,'ding',.14],['first',.62,'click',.36],['second',.55,'click',.38],
    ['turn',2.05,'pop',.21],['answer',.56,'click',.44],['tip',1.22,'kaching',.15],['end',.07,'whoosh',.12]],
  paint({id,u,t,at,extra,elapsed}){
    if(id==='hook'||id==='end')return pocketScene(u,id==='end'?'two':'search',id==='end');
    const enter=id==='first',input=id==='second',change=id==='answer';
    let key='one',focus='a';
    if(enter){
      key=u<.94?'blank':u<1.23?'jul':'search';
      focus='search';
    }else if(input||change){
      const n=clamp((u-1.02)/.61);
      const keys=input?['search','start','ten','hundred','one']:['one','start','fifteen','half','two'];
      key=keys[Math.floor(4*n)];
      focus='sum';
    }else if(id==='turn'&&extra)focus='b';
    else if(id==='tip')key='two';
    mobileView(t,key,focus);
    touch(t,at.first+.62,358,951,false);
    touch(t,(t<at.answer?at.second:at.answer)+.55,756,951);
    if(id==='tip'||extra){
      const y=id==='tip'?1193:1285;
      burst(elapsed,501,y,352,78,10);
    }
  }
});
