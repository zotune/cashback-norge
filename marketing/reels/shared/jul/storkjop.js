// Draw the printed calculation separately from the captured site or extension.
function totalSlip(t,u,caption,rows,{x=521,y=1310,size=1,turn=0}={}){
  const open=ease(u,-.14,.28);
  layer(x,y+52*(1-open)+4*sin(t*3),()=>{
    const h=113+69*rows.length,top=-h/2;
    box(-384,top+8,780,h+11,31,'#030a218c');
    box(-390,top,780,h,31,down(top,h/2,'#fffce8','#ffe9c5'),'#643022',4);
    box(-388,top+2,776,77,27,pine);
    box(-388,top+40,776,36,0,pine);
    type(caption,0,top+53,37,ivory,{width:616,track:1});
    for(const s of [-1,1])star(s*342,top+39,18,gold,t);
    for(const [i,[name,value]] of rows.entries()){
      const last=i===rows.length-1,baseline=top+135+69*i;
      if(last)box(-374,baseline-49,748,68,17,'#b6f4cb');
      type(name,-151,baseline,39,last?pine:night,{width:402,font:last?'800':'600'});
      type(value,211,baseline,44,last?pine:night,{width:283,track:-1});
    }
  },turn,.97*size+.03*size*open,size,.77+.23*open);
}
function memberCard(t,u,name,colour=pine) {
  const lift=ease(u,.1,.8);
  presenter(t,{y:1083,scale:1.08,turn:.1,wink:pulse(u,1.57,.2),prop:()=>{
    layer(0,176-lift*64,()=>{
      box(-168,-95,336,203,22,'#30162d56');
      box(-169,-104,338,203,22,linear(-130,-93,143,98,colour,'#0c1933'),'#ffda94',4);
      box(-142,-19,50,36,8,gold);
      star(117,-55,23,gold,t);
      type('MEDLEMSBEVIS',-17,-49,23,ivory,{width:222,track:1});
      type(name,0,65,45,ivory,{width:262});
    },-.12+.048*sin(3*t));
  }});
  ribbon(t);
  present(163,1362,1.2,ruby,gold,-.08);
  cookie(830,1383,68,.35);
  cookie(906,1406,49,-.24);
  flurry(t,520,1132,.89);
}
function storeSearch(t,u,highlight){
  mobileView(t,'search',highlight?'a':'search');
  const b=window.targets.search.boxes,sy=b.search[1]-49;
  const r=highlight?b.a:b.search;
  const x=150+2*r[0]+r[2],y=805+2*(r[1]-sy)+r[3];
  if(!highlight)touch(u,.63,x,y,false);
  else burst(u, x,y,r[2]+19,r[3]+22);
}
function spinningCoin(x,y,s,rot,angle=0){
  layer(x,y,()=>{
    const k=.09+.91*abs(cos(rot));
    oval(0,5,50*k+5,53,'#a34a18','#61290e',3);
    layer(0,0,()=>{
      oval(0,0,50,50,linear(-40,-40,42,43,'#fff8ba','#ffa30c','#fff196'),'#ffbf40',5);
      oval(0,0,39,39,null,'#da7817',3);
      type('kr',0,12,34,'#994409');
      star(28,-31,12,ivory,rot);
    },0,k,1);
  },angle,s);
}
function coinArc(t,x,y,count=12){
  for(let i=0;i<count;i++){
    const v=(t*.59+i/count)%1,a=i%2?1:-1;
    const dx=a*(137+v*(162+137*hash(i+20)));
    spinningCoin(x+dx,y+484*v-4*v*(1-v)*(398+182*hash(100+i)),
      (.56+.3*hash(i))*sin(v*PI),i+v*11,a*.5*v);
  }
}
function closeUp(t,u,object,place='room',hat='red'){
  setting(t,place);
  presenter(t,{scale:1.13,y:1096,hat,wave:ease(u,.2,.68),wink:pulse(u,1.14,.2)});
  ribbon(t);
  object();
  flurry(t,511,1220,1.06);
}
