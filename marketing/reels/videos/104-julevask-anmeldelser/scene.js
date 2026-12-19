function vacuum(t,halt) {
  // The brush rotates independently and stops when the sensor reaches the threshold.
  const turns=halt?1.1:t;
  for(const s of [-1,1])layer(202*s,138,()=>{
    for(let j=0;j<5;j++)layer(0,0,()=>{
      line('M0 0 Q40 -20 84 -8','#2b4562',16);
      line('M0 0 Q40 -20 84 -8','#65b9bd',7);
    },j*tau/5);
  },s*turns*7,1,.38);
  path('M-258 -9 H258 V99 C256 207 -248 206 -258 99Z',
    linear(-257,0,257,0,'#7b9bac','#ecfdff','#fffaf0','#badbe8','#466a89'),'#10213d',5);
  path('M-252 62 Q0 164 252 62 V104 Q0 222 -252 104Z','#122341');
  oval(0,-2,258,81,down(-82,79,'#c1dfed','#fef9e7','#aac8d8'),'#243853',5);
  oval(0,1,231,63,null,'#6b909f',4);
  oval(-166,9,45,16,'#22506b');
  oval(-166,5,33,11,halt?gold:mint);
  box(-87,89,177,60,27,'#0b1327');
  for(const s of [-1,1])oval(s*46+12*sin(t*2),115,11,halt?5:17,halt?gold:mint);
  line('M-14 118 Q0 137 14 118',ivory,4);
}
function ride(t,trip,question) {
  setting(t,'room');
  const x=trip?348+min(375,t*122):365+min(182,t*52);
  const y=1377;
  for(let i=0;i<42;i++){
    const dx=79+i*24;
    if(dx<x+145)continue;
    const dy=1517+hash(i+20)*105;
    oval(dx,dy,10,6,'#492537');
    oval(dx,dy-4,9,5,'#ffd084',null,0,i*.72);
  }
  if(question) {
    const stopX=1029-86*ease(t,4.4,5.1);
    layer(stopX,1511,()=>{
      path('M-38 -121 L39 -121 L74 161 H-48Z','#d58846','#69371f',5);
      path('M-48 161 L-38 -121 L-75 -81 L-90 168Z','#813b21');
    });
    type('?',940,913+19*sin(4*t),155,gold,{font:'story',shade:true});
  }
  glow(x,y+174,354,'#130f22bb',.21);
  layer(x,y,()=>{
    layer(0,-193+5*sin(5*t),()=>{
      friend({t,turn:.32,tilt:-.09+.115*sin(3*t),left:[-132,96,-.27],right:[187,91,.3],
        wink:trip?pulse(t,1.7,.21):0,blink:pulse(t,2.65,.126),front:()=>cookie(212,31,75,.18+.2*sin(3*t))});
    },0,1.06);
    vacuum(t,question);
  },0,1.16);
  if(trip)flurry(t,x,1090,.92);
}
romjul({
  song:7,
  title:[
    ['Hvem tar alle','smulene?','Pepperkaker i hele stua'],
    ['På ønskelista','Robotstøvsuger',''],
    ['Kommer den over','dørstokken?',''],
    ['Se etter','Anmeldelser','Cashback Norge  ·  illustrasjon'],
    ['Trykk på','Kopier til AI','Lim inn i assistenten din'],
    ['Hva sier kjøperne','om terskler?','Eksempel på spørsmål'],
    ['Sjekk kildene','God julevask!','cashbacknorge.no']
  ],
  effects:[['hook',.1,'pop',.14],['first',.25,'ding',.12],['second',.4,'pop',.2],['turn',1.1,'click',.46],
    ['answer',1.01,'click',.61],['answer',1.2,'ding',.12],['end',.16,'whoosh',.08]],
  paint({t,u,id,at}) {
    if(t<at.turn||id==='end') return ride(id==='end'?u:t,id==='end',id==='second');
    const ask=id==='tip',copy=id==='answer',pasted=copy&&u>1.41;
    bakery(t,()=>presenter(t,{scale:1.055,y:1041,wave:pulse(u,1.17,.86),wink:pasted?pulse(u,2.22,.16):0}));
    if(!ask&&!pasted) {
      tipScreen(u,'Anmeldelser',[['Tester','Kjøpere'],['Kopier til AI',copy&&u>1.08?'Kopiert!':'Kopier']],copy?1:0);
      if(copy)burst(u-1.07,730,1343,134,56,8);
    } else {
      layer(526,1265,()=>{
        box(-378,-149,756,307,44,'#143c3d','#baffd1',6);
        type('Spør assistenten',0,-78,44,gold);
        type('Hva sier kjøperne om',0,2,50,ivory,{width:690});
        type('høye dørstokker?',0,76,57,mint,{width:665});
      },0,.98+.02*ease(u,0,.44));
    }
    for(let i=0;i<3;i++)cookie(268+249*i,1522+23*sin(i*2),61+i*6,.28*i);
  }
});
