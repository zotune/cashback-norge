const example='Regneeksempel  ·  Oslo–Bergen én vei';
function flight(t,outbound) {
  // Cartoon biplane, with the mascot behind the cockpit rim.
  winter(t,110+min(t*310,1600));
  garland(t,6,97);
  const depart=outbound?ease(t,2.63,4.21):0;
  for(let i=0;i<26;i++) {
    const x=1180-((i*439+365*t)%1340);
    const y=685+hash(i+230)*712;
    line('M'+x+' '+y+' h'+(32+hash(i)*117),'#d9f4ff42',3);
  }
  layer(455+t*53+572*depart,1188-87*depart-45*sin(t*2.5),()=>{
    layer(44,-75,()=>{
      friend({t,turn:.42,hat:'red',swing:sin(3*t),tilt:-.1+.08*sin(4*t),left:[-132,42],right:[183,-5,1.57+.32*sin(9*t)],raise:true,blink:pulse(t,.95,.125)});
    },0,.71);
    plane(0,0,1,0,()=>{
      path('M-79 -47 H156 L166 -43 L154 -21 H-80Z','#ad1e2c','#ffb853',3);
      paw(-47,-38,-.15,.62);
    });
    for(let i=0;i<12;i++){
      const f=(t*1.26+i/12)%1;
      star(-242-f*381,22+f*78*sin(6*i),sin(f*PI)*14,gold,i+t);
    }
  },-.12+.047*sin(3*t)-.16*depart,1.33);
  snow(t,true,t*72);
}
function dateCard(x,y,day,price,chosen,scale=1) {
  layer(x,y,()=>{
    box(-170,-156,340,345,28,'#280c26a5');
    box(-170,-173,340,347,28,'#fff5db','#5f232d',4);
    box(-170,-172,340,93,22,chosen?pine:ruby);
    for(const s of [-1,1]){
      box(s*99-12,-199,24,54,12,'#ffda85','#742327',3);
    }
    type('DESEMBER',0,-108,31,ivory,{track:3});
    type(day,0,46,142,night);
    type(price,0,132,57,chosen?pine:'#902432',{width:313});
  },x<520?-.054:.051,scale);
}
christmas({
  song:2,
  title:[
    ['Fly hjem','én dag senere?','Romjulsturen'],
    ['27. desember','1 490 kr',example],
    ['28. desember','990 kr',example],
    ['Én dag senere','500 kr mindre',example],
    ['Fleksible datoer','på PanFlights','Sjekk også flytider og bagasje'],
    ['Trykk på info','i Prismatch','Nettlesertillegg  ·  illustrasjon'],
    ['Hent utvidelsen','cashbacknorge.no','God romjul!']
  ],
  changes:[['turn',5,['Én ekstra dag','hos bestemor!','God tid til en pepperkake til']]],
  effects:[['hook',.14,'whoosh',.08],['first',.21,'click',.46],['second',.3,'pop',.2],
    ['turn',.24,'ding',.17],['answer',.32,'pop',.17],['tip',1.12,'click',.44],['end',2.85,'whoosh',.11]],
  paint({t,id,u,at,extra,elapsed}){
    if(id==='hook'||id==='end') return flight(u,id==='end');
    if(id==='turn'&&extra) {
      setting(t,'room');
      presenter(t,{scale:1.2,y:1097,wink:pulse(elapsed,1.19,.24),prop:()=>{
        const raise=66*ease(elapsed,.06,.74);
        layer(-107,111-raise,()=>{
          path('M0 -65 L20 -22 L70 -16 L35 19 L41 66 L0 43 L-44 67 L-36 17 L-71 -16 L-22 -28Z','#ac5022','#653422',6);
          star(0,0,34,ivory);
          oval(0,0,7,7,ruby);
        },.2);
      }});
      ribbon(t);
      present(749,1294,.97,pine);
      burst(elapsed,510,1013,351,327);
      return;
    }
    if(id==='answer'||id==='tip'){
      setting(t,'hall');
      presenter(t,{scale:1.05,y:id==='answer'?1114:1034,wave:pulse(u,1.12,.89)});
      if(id==='tip') tipScreen(u,'Prismatch   ⓘ',[['27. desember','1 490 kr'],['28. desember','990 kr']],1);
      else {
        ribbon(t);
        for(let i=0;i<3;i++){
          const glowOn=ease(u,.16*i,.16*i+.26);
          layer(270+i*256,1244-31*glowOn,()=>{
            box(-106,-85,212,186,26,i===1?'#fff0c9':'#b1fbd4',gold,4);
            type('DES',0,-24,34,pine,{track:3});
            type(String(i+26),0,62,85,night);
          },0,.83+.17*glowOn);
        }
      }
      return;
    }
    setting(t,'hall');
    const show=ease(t,at.second-.08,at.second+.48);
    presenter(t,{scale:1.12,x:502+101*(1-show),y:1108,wave:id==='first'?ease(u,.25,.83):0});
    ribbon(t);
    dateCard(335-45*show,1246,'27','1 490 kr',false,1-.09*show);
    if(show>0) dateCard(782+564*(1-show),1258-20*show,'28','990 kr',true,.98);
    burst(t-at.second-.35,748,1260,186,167);
    if(id==='turn')burst(u,748,1260,168,181);
  }
});
