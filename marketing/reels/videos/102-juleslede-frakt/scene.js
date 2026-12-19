const note='Regneeksempel  ·  samme levering';
function chocolate(x,y,s,a) {
  layer(x,y,()=>{
    box(-76,-156,152,284,9,'#592623','#371723',5);
    for(let j=-1;j<=1;j++)for(let i=0;i<3;i++){
      box(j*46-21,-148+i*43,42,40,6,down(-151+i*43,-109+i*43,'#edaf75','#82412a','#441c1c'),'#431c18',2);
      box(j*46-14,-141+i*43,29,26,5,'#995436');
    }
    path('M-80 -71 L-40 -47 L1 -68 L50 -49 L80 -87 V127 H-80Z',ivory);
    box(-82,-43,164,181,4,down(-43,137,'#f64249','#a60735','#760b26'),gold,5);
    type('JUL',0,19,43,gold,{track:2});
    cookie(0,80,45,.16);
  },a,s);
}
function sleigh(t,final) {
  const jump=sin(t*2.56), leave=final?ease(t,2.25,4.28):0;
  alpine(t,120+t*353);
  const y=1263-41*jump-182*leave;
  const x=449+41*t+520*leave;
  glow(x,1495,442,'#141b52b0',.12);
  powder(t,x-278,y+133);
  layer(x,y,()=>{
    const rail='M-365 146 H322 Q431 148 397 83 Q379 53 356 76 M-258 145 L-206 74 M222 145 L193 66';
    line(rail,'#742920',32);
    line(rail,down(58,160,'#fff5b5','#ea9123','#ffdd77'),21);
    present(-269,-105,1.29,pine,gold,-.17);
    present(-207,-212,.91,'#294687',ivory,.17);
    layer(46,-130,()=>friend({
      t,turn:.22,swing:jump,blink:pulse(t,1.4,.095),wink:final?pulse(t,2.06,.22):0,
      tilt:-.11+.052*jump,left:[-134,145],right:[205,final?-60+23*jump:113,.15+final*1.44],raise:true,
      front:final?null:()=>chocolate(225,37,.9,.16)
    }),0,.97);
    const side='M-392 -122 Q-330 -139 -236 -56 Q-179 -6 -64 -8 H177 Q247 -8 282 -102 Q330 -182 376 -93 Q339 -117 339 -70 Q317 85 191 96 H-181 Q-335 98 -342 -60 Q-343 -110 -392 -122Z';
    path(side,down(-116,96,'#ff4834','#c40531','#7d0822'),'#711c20',13);
    line(side,gold,7);
    for(let i=-2;i<3;i++)star(i*105,45,18,gold,.16);
    berry(0,41,48,true);
    paw(-81,1,.1,.8);
  },-.052*cos(t*2.56)-.14*leave,1.04);
  snow(t,true,489*t);
}
romjul({
  song:5,
  title:[
    ['Billigere med','sjokolade?','En julegave på nett'],
    ['Julegaven koster','479 kr',note],
    ['Med frakt','479 + 69 kr',note],
    ['Fri frakt fra','500 kr',note],
    ['En sjokolade til','29 kr',note],
    ['Med sjokolade','40 kr mindre!',note],
    ['Sjekk fraktgrensa','før du bestiller','cashbacknorge.no']
  ],
  changes:[['second',6,['Med frakt','548 kr',note]],['answer',5,['Med fri frakt','508 kr',note]]],
  effects:[['hook',.1,'ding',.13],['first',0,'whoosh',.08],['second',.2,'click',.49],['turn',.4,'pop',.17],
    ['answer',.55,'pop',.25],['tip',.28,'kaching',.13],['end',2.13,'whoosh',.12]],
  paint({t,u,id,extra,elapsed,at}) {
    if(id==='hook'||id==='end')return sleigh(u,id==='end');
    const plus=t>=at.answer, done=id==='tip';
    bakery(t,()=>presenter(t,{y:1113,scale:1.17,wave:id==='turn'?ease(u,.32,.82):0,wink:done?pulse(u,.9,.21):0}));
    const x=267+36*sin(1.9*t);
    if(done){
      bill(292,1291,'Kun gave','548 kr','inkl. frakt',false,-.06);
      bill(762,1281,'Med sjokolade','508 kr','fri frakt',true,.05);
      chocolate(809,1050,.68,.25);
      burst(u,732,1169,191,174);
      return;
    }
    present(x,1237,1.39,pine,gold,-.1);
    if(plus) {
      const move=ease(u,.04,.67);
      chocolate(453+370*(1-move),1284-49*sin(move*PI),.94,.36-.6*move);
    }
    const tag={
      first:['Gave','479 kr','før frakt'],
      second:extra?['Å betale','548 kr','inkl. frakt']:['Frakt','+ 69 kr','under 500 kr'],
      turn:['Du mangler','21 kr','til fri frakt'],
      answer:extra?['Å betale','508 kr','fri frakt']:['Sjokolade','+ 29 kr','479 + 29 kr']
    }[id];
    bill(760,1300+7*sin(t*3),...tag,extra&&plus,.046);
    if(extra)burst(elapsed,765,1264,205,167);
  }
});
