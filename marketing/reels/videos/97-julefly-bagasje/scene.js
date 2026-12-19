const example='Regneeksempel  ·  Oslo–Bergen';
christmas({
  song:0,
  title:[
    ['Julegavene i','håndbagasjen?',''],
    ['Hjem til jul for','899 kr?',example],
    ['Innsjekket koffert','+ 299 kr',example],
    ['Med koffert','1 198 kr',example],
    ['Annen avgang','1 099 kr',example],
    ['Velg bagasje','i flysøket','Prismatch  ·  illustrasjon'],
    ['Hent utvidelsen','cashbacknorge.no','God tur hjem til jul!']
  ],
  changes:[['answer',9,['Med koffert','99 kr billigere',example]]],
  steps:['hook','end'],
  effects:[['first',.08,'whoosh',.11],['second',.36,'pop',.2],['turn',.1,'click',.52],
    ['answer',.35,'ding',.15],['answer',3.46,'kaching',.13],['tip',1.1,'click',.52]],
  paint({t,id,u,at,extra,elapsed}){
    setting(t,'hall',id==='answer');
    if(id==='hook'||id==='end'){
      const home=id==='end';
      plane(90+u*260,727-(home?15:41)*u,home?.36:.46,-.13);
      walker(u,421+u*(home?69:106),1520,1.08,{travel:true,wave:home,carry:home?null:()=>{
        present(196,94,.87,ruby);
        present(220,-19,.57,pine,'#ffe6a2',-.13);
      }});
      return;
    }
    if(id==='tip') {
      presenter(t,{wave:ease(u,.14,.61),scale:1.07,y:1039});
      tipScreen(u,'Prismatch',[['1 koffert','inkludert'],['Avgang','1 099 kr']]);
      return;
    }
    if(id==='answer') {
      presenter(t,{scale:1.17,y:1081,wink:extra?pulse(elapsed,.59,.24):0,lift:extra?18*pulse(elapsed,.36,.3):0});
      ribbon(t);
      label(294,1290,'Avgang A','1 198 kr','med koffert',false,1,-.035);
      label(755,1300-18*ease(u,.06,.47),'Avgang B','1 099 kr','med koffert',true,1,.035);
      if(extra) burst(elapsed,752,1253,187,171);
      return;
    }
    const packed=id!=='first';
    const pack=ease(t,at.second,at.second+.61);
    presenter(t,{x:364,y:1107,scale:1.22,turn:.4,hat:'red',wave:pulse(t,at.second+.43,.54)});
    ribbon(t);
    const ticketY=938+8*sin(3*t);
    layer(771,ticketY,()=>{
      box(-183,-121,366,245,23,'#fff1d2','#87462b',4);
      box(-183,-123,366,62,18,pine);
      type('OSL   →   BGO',0,-79,35,ivory);
      type('899 kr',0,16,68,night);
      ctx.setLineDash([7,8]);line('M-174 39 H174','#a27860',3);ctx.setLineDash([]);
      type('Én vei',0,90,35,'#72412a');
    },.074, .91+.09*ease(u,0,.17));
    layer(796+500*(1-pack),1082,()=>suitcase(t*1.2),-.045,1.07);
    if(packed){
      label(319,1284,'Innsjekket','+ 299 kr','1 koffert',false,.95,-.046);
      burst(t-at.second-.3,750,1231,129,121);
    } else present(306,1242,1.31,ruby);
  }
});
