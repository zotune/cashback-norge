function speaker(t,x,y,k=1,notes=true){
  layer(x,y,()=>{
    glow(0,94,190,'#000920d0',.28);
    line('M-114 -64 Q-107 -171 77 -137 Q114 -125 118 -72','#0c171f',25);
    line('M-114 -64 Q-107 -171 77 -137 Q114 -125 118 -72',gold,13);
    box(-157,-92,314,194,55,linear(-144,-90,142,84,'#88f2d4','#106056','#083331'),'#041d26',6);
    box(-142,-76,284,162,45,down(-65,83,'#28454c','#091521'),'#081421',4);
    for(let s of [-1,1]){
      const r=55+5*sin(9*t);
      oval(71*s,6,62,62,'#121429',mint,3);
      oval(71*s,6,r,r,radial(71*s,-21,92,'#2b6673','#141626','#689e95'),'#020a10',4);
      oval(71*s,6,22,22,'#0e2637',gold,4);
      oval(71*s,6,13,13,pine);
    }
    for(let i=0;notes&&i<3;i++){
      const f=(i/3+t*.53)%1;
      layer(-106+104*i+27*sin(4*t+i),-156-118*f,()=>{
        oval(-13,0,19,14,gold);
        line('M3 0 V-64 Q37 -48 32 -27',gold,9);
      },-.2+.31*sin(3*t+i),.86,.86,sin(PI*f));
    }
  },.03*sin(t*6),k);
}
function productPage(t){
  shopHeader('Juleboden','Fri frakt');
  speaker(t,240,364,.97,false);
  type('Nordlys S2',625,296,56,ivory,{width:379});
  type('1 199 kr',625,397,73,gold);
}
function match(t,opened,hover){
  shopHeader('Nordlys S2','Prismatch  ·  demo');
  const point=panelView(opened?'open':'closed',opened?132:80,30,197,820);
  const [x,y,w,h]=point(opened?'info':'menu');
  if(opened)focusBox(t,x-3,y-4,w+6,h+8,17,hover?mint:gold);
  else focusBox(t,x-4,y-13,219,h+26,12);
}
function prices(t,winner){
  const [x,y,w,h]=window.targets.prices.boxes.tip;
  const k=2.39;
  box(32,123,818,351,21,'#18272f','#85bcae',4);
  crop('prices',x,y,w,h,35,127,w*k,h*k);
  focusBox(t,58,winner?200:347,766,127,17,winner?mint:gold);
}
const demo='Regneeksempel  ·  samme modell';
demoReel({
  song:12,
  title:[
    ['Samme høyttaler','200 kr billigere?',demo],
    ['I nettbutikken','1 199 kr','Regneeksempel  ·  fri frakt'],
    ['Åpne','Prismatch','Cashback Norge på PC  ·  demo'],
    ['Hold pekeren','over prisen','Utvidelsen på PC  ·  demo'],
    ['Pris og frakt','949 + 50 kr',demo],
    ['Totalt med frakt','999 kr',demo],
    ['Sjekk modellen','og totalprisen','cashbacknorge.no  ·  eksempel']
  ],
  changes:[['tip',5,['Samme høyttaler','Spar 200 kr',demo]]],
  effects:[['hook',.23,'ding',.13],['first',.09,'whoosh',.11],['second',.85,'click',.45],
    ['turn',1.22,'pop',.14],['tip',1.91,'kaching',.15]],
  paint({id,t,u,at,extra,elapsed}){
    if(id==='hook'||id==='end'){
      const end=id==='end';
      return desk(u,()=>end?prices(t,true):match(t,true,false),()=>{
        speaker(t,789,936+9*sin(7*t),.95);
        present(96,1454,1.11,ruby,gold,-.14);
      },end,'music');
    }
    if(id==='first')return working(t,()=>productPage(t),{x:760-193*ease(u,.28,2.46),y:438});
    const opened=t>at.second+.85;
    const aim=ease(t,at.turn-.14,at.turn+1.12);
    const order=ease(t,at.second-.12,at.second+.74);
    const detail=t>=at.turn+1.22;
    const winner=id==='tip'||(id==='answer'&&u>.19);
    const x=567-438*order+624*aim;
    const y=438-104*order+47*aim;
    working(t,()=>{
      match(t,opened,aim>.6);
      if(detail){
        const s=ease(t,at.turn+1.22,at.turn+1.58);
        layer(880*(1-s),0,()=>{
          box(0,65,880,465,0,'#122e36');
          prices(t,winner);
        },0,1,1,s);
      }
    },{x,y,clickAt:at.second+.85,show:t<at.turn+1.39});
    if(extra)burst(elapsed,540,980,363,88);
  }
});
