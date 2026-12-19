const example='Regneeksempel  ·  samme hodetelefoner';
function van(t) {
  const x=-160+740*ease(t,0,1.66);
  layer(x,1628,()=>{
    glow(35,78,220,'#120813b5',.2);
    box(-136,-81,207,140,16,'#ae1930',gold,4);
    path('M69 -48 H135 L178 13 V55 H69Z',pine,gold,4);
    path('M89 -33 H125 L152 5 H89Z','#b5eceb');
    for(const dx of [-80,111]) layer(dx,58,()=>wheel(x/32,32));
    type('Frakt',-32,-20,32,ivory);
    type('79 kr',-32,29,46,gold);
    present(-52,-115,.54,pine);
    present(19,-108,.44,ruby);
    glow(179,29,55,'#ffce7db5');
  },0,1.03);
}
christmas({
  song:1,
  title:[
    ['Øverst på','ønskelista','Hodetelefoner til jul'],
    ['Butikk A','799 kr',example],
    ['Butikk B','849 kr',example],
    ['Frakt i butikk A','+ 79 kr',example],
    ['Samme modell','og samme farge',example],
    ['Se etter','Prismatch','Nettlesertillegg  ·  illustrasjon'],
    ['Hent utvidelsen','cashbacknorge.no','Sjekk frakten før du bestiller']
  ],
  changes:[
    ['turn',7,['Totalt i butikk A','878 kr',example]],
    ['answer',7,['Butikk B er','29 kr billigere',example]],
    ['tip',8,['Sjekk frakten','før du bestiller','Prismatch  ·  illustrasjon']]
  ],
  steps:['end'],
  effects:[['hook',.54,'ding',.15],['first',0,'whoosh',.1],['second',.19,'pop',.19],['turn',1.62,'click',.33],['answer',2.33,'kaching',.12],['tip',1.1,'click',.5]],
  paint({id,t,u,at,extra,elapsed}){
    if(id==='end'){
      setting(t,'street');
      walker(u,340+103*u,1490,1.23,{hat:'music',wave:true});
      snow(t,true,t*60);
      return;
    }
    setting(t,'room',id==='tip');
    if(id==='hook'){
      // The two ear cups follow the head joint. The paws move to the beat.
      const dance=sin(4.58*t);
      layer(516+28*dance,1158+15*cos(9.16*t),()=>{
        friend({t,hat:'music',tilt:-.16+.12*dance,blink:pulse(t,1.57,.15),raise:true,
          left:[-208,-35+18*dance,-1.45],right:[223,-56-8*dance,1.42]});
      },0,1.46);
      for(let i=0;i<7;i++){
        const f=(.51*t+i/7)%1;
        const x=i%2?139:885;
        layer(x+48*sin(5*f+i),1130-525*f,()=>{
          type('♫',0,0,82,i%2?gold:mint,{font:'600',shade:true});
        },.28*sin(i+t),1,1,sin(f*PI));
      }
      present(492,1501,1.95,ruby);
      present(298,1552,1.19,pine);
      present(732,1540,1.27,'#23488e');
      return;
    }
    if(id==='tip') {
      presenter(t,{hat:'music',wave:1-ease(u,1.84,2.42),scale:1.19,y:1034});
      tipScreen(u,'Prismatch',[['B  ·  fri frakt','849 kr'],['A  ·  inkl. frakt','878 kr']],extra?1:0);
      return;
    }
    const winner=id==='answer';
    const seeB=ease(t,at.second-.12,at.second+.34);
    const total=t>=at.answer || (id==='turn' && extra);
    presenter(t,{hat:'red',x:518-10*sin(t*2),turn:.13,scale:1.14,y:1087,
      wink:winner&&extra?pulse(elapsed,.58,.23):0,lift:winner&&extra?20*pulse(elapsed,.3,.28):0});
    ribbon(t);
    for(const side of [-1,1]){
      const a=side<0, x=a?268:780;
      const fav=a?id==='first'||id==='turn':id==='second'||winner;
      layer(x,0,()=>{
        headset(69*side,1073-28*(fav?1:0)+6*sin(t*3+side),.91,side*.21);
        label(0,1299,a?'Butikk A':'Butikk B',a?(total?'878 kr':'799 kr'):'849 kr',
          a?(total?'inkl. frakt':t>=at.turn?'+ 79 kr i frakt':'før frakt'):'fri frakt',!a&&winner,1,.03*side);
      },0,1,1,a?1:seeB);
    }
    if (id==='turn') van(u);
    if (winner&&extra) burst(elapsed,775,1142,169,253);
  }
});
