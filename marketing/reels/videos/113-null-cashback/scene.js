function miniPc(t,x,y,size,tilt=0){
  layer(x,y,()=>{
    glow(0,122,261,'#041426b1',.21);
    const silver=linear(-204,-56,200,99,'#52617a','#f2f7ff','#96adb6','#697488');
    box(-187,-128,374,239,18,silver,night,6);
    box(-177,-119,354,223,13,night);
    clipBox(-168,-108,336,203,8,()=>{
      box(-168,-108,336,203,5,down(-108,94,'#191538','#155777','#653b8e'));
      for(let i=0;i<46;i++){
        const fx=i*8-180;
        const h=-20+18*sin(t*1.8+i*.27)+36*cos(i*.13+t*.76);
        box(fx,h-74,10,131,4,down(h-74,h+57,'#93ffe500','#82ffce6f','#53f1d200'));
      }
      for(let i=0;i<11;i++)star(hash(i+1)*298-151,hash(i+73)*118-94,6+3*sin(i+t*4),ivory);
      path('M-183 55 L-129 8 L-98 28 L-25 -17 L44 53 L91 23 L143 52 L188 5 V98 H-184Z','#bccded');
      path('M-175 76 L-113 27 L-95 49 L-25 -8 L24 59 L58 54 L78 71 L143 52 L183 39 V112 H-175Z','#203256');
      path('M-182 38 L-57 83 L57 70 L196 91 V120 H-182Z',night);
    });
    path('M-183 110 H183 L228 153 H-228Z',silver,night,5);
    box(-226,149,452,12,5,'#687798',night,3);
    path('M-155 115 H155 L173 132 H-173Z',night);
    box(-46,135,92,9,3,'#8c9fbb');
  },tilt,size);
}
function panelPrices(t){
  const [x,y,w,h]=window.targets.prices.boxes.tip;
  box(32,123,818,351,21,'#18272f','#85bcae',4);
  crop('prices',x,y,w,h,35,127,w*2.39,h*2.39);
  focusBox(t,58,200,766,127,17,mint);
}
const ex='Regneeksempel  ·  fri frakt begge steder';
demoReel({
  song:16,
  title:[
    ['Hva lønner seg?','0 % eller 10 %?',ex],
    ['Butikk A  ·  PC','20 000 kr',ex],
    ['10 % tilbake','18 000 kr','Eksempel  ·  hvis hele beløpet kvalifiserer'],
    ['Åpne','Prismatch','Cashback Norge på PC  ·  demopriser'],
    ['Samme PC hos B','15 000 kr',ex],
    ['Null cashback','3 000 kr billigere',ex],
    ['Sammenlign først','med frakt','Gratis utvidelse på cashbacknorge.no']
  ],
  effects:[['hook',.16,'ding',.12],['first',.18,'pop',.21],['second',.16,'whoosh',.12],
    ['turn',.71,'click',.45],['answer',.13,'pop',.24],['tip',.31,'kaching',.18]],
  paint({id,t,u,at}){
    if(id==='hook'||id==='end'){
      const end=id==='end';
      return closeUp(t,u,()=>{
        miniPc(t,511,1263,1.33,-.04+.017*sin(2*t));
        if(!end){
          for(const s of [-1,1])layer(528+s*328,1218+s*19*sin(4*t),()=>{
            oval(0,8,100,100,'#421129');
            oval(0,0,100,100,s<0?pine:ruby,gold,6);
            type(s<0?'0 %':'10 %',0,20,59,ivory,{width:173});
          },s*.13);
        }else{
          present(886,1401,.91,pine);
          present(139,1392,1.14,ruby);
        }
      },'room','music');
    }
    if(id==='first')return desk(u,()=>{
      shopHeader('Juleboden','Butikk A');
      miniPc(t,246,329,.83);
      type('Fjell Pro 16',637,293,48,ivory,{width:340});
      type('20 000 kr',637,387,64,gold,{width:356});
    },()=>present(111,1510,.99,pine),false);
    if(id==='turn'||id==='answer'){
      const open=u>.71;
      return working(t,()=>{
        if(id==='answer')return panelPrices(t);
        shopHeader('Fjell Pro 16','Prismatch  ·  demo');
        const bounds=panelView(open?'open':'closed',open?132:80,30,196,820);
        const [x,y,w,h]=bounds(open?'info':'menu');
        if(open)focusBox(t,x-4,y-3,w+8,h+6,15,mint);
        else focusBox(t,x-4,y-13,219,h+26,12);
      },{x:178+377*(1-ease(u,.08,.64)),y:324+50*ease(u,.78,1.23),clickAt:.71,show:id==='turn'});
    }
    setting(t,'room');
    const win=id==='tip';
    presenter(t,{scale:1.06,y:1082,wave:.9*ease(u,.08,.52),wink:pulse(u,1.53,.16)});
    ribbon(t);
    totalSlip(t,u,win?'Samme PC  ·  med frakt':'Butikk A  ·  regneeksempel',
      win?[['A etter cashback','18 000 kr'],['B uten cashback','15 000 kr'],['Forskjell','3 000 kr']]:
      [['Varepris','20 000 kr'],['10 % tilbake','−2 000 kr'],['Etter cashback','18 000 kr']]);
    if(win)burst(u,525,1340,412,180);
  }
});
