const hall=new Image(), cabin=new Image();
hall.src='../../shared/jul/flyplass.png';
cabin.src='../../shared/jul/stue.png';
function setting(t,place='room',dim=false) {
  if(place==='street') {
    winter(t,16+min(t*91,1740));
    garland(t,16,68);
  } else {
    const image=place==='hall'?hall:cabin;
    const drift=8+7*sin(.77*t);
    ctx.drawImage(image,-drift,-21,1098,1952);
    if(place==='room'){
      glow(1020,1220,267+24*sin(t*7),'#ff8d242d');
      for (const [x,y] of [[79,624],[214,1066],[95,831],[196,879],[899,734]]) {
        const size=14+sin(t*3+x)*7;
        glow(x,y,size*3,'#ffce604f');
        star(x,y,size,ivory);
      }
    }
    for(let i=0;i<15;i++) {
      const x=hash(i+2)*1080,y=(hash(i+68)*690+t*13)%690;
      star(x,y,4+3*sin(i+t*2),'#fcebbb9c');
    }
  }
  ctx.fillStyle=down(0,1920,'#090c1806','#0514323c',dim?'#02082098':'#0f123314','#090d1a26','#080e23b6');
  ctx.fillRect(0,0,1080,1920);
}
function presenter(t,{x=515,y=1048,scale=1.21,hat='red',turn=0,lift=0,prop,wave=0,wink=0}={}) {
  layer(x,y+6*sin(3*t)-lift,()=>{
    friend({t,turn,swing:sin(t*3),hat,tilt:-.13+.075*sin(t*2)+turn*.16,
      nod:5*sin(3.5*t),blink:pulse(t%3.8,2.1,.115),wink,
      left:[-152,116+9*sin(t*4),-.17],right:[164+55*wave,112-wave*144,.22+wave*(1.23+.3*sin(9*t))],
      raise:wave>.1,front:prop});
  },0,scale);
}
function ribbon(t) {
  layer(0,90,()=>counter(t));
}
// Two individually timed labels attach to the props in a comparison.
function label(x,y,top,amount,sub,win=false,scale=1,angle=0) {
  layer(x,y,()=>{
    box(-201,-115,402,252,25,'#03092078');
    const bg=win?['#dfffea','#8de3bd']:['#fffbe8','#ffe3ad'];
    box(-201,-127,402,252,25,down(-125,125,...bg),'#743322',4);
    box(-190,-116,380,230,18,null,win?'#439575':'#daa161',3);
    const ink=win?'#073d38':'#763219';
    type(top,0,-53,36,ink,{width:343});
    type(amount,0,29,72,night,{track:-2,width:344});
    type(sub,0,86,36,ink,{width:342});
  },angle,scale);
}
function tipScreen(t,caption,rows,select=0) {
  const w=737,h=331;
  layer(520,1296-32*ease(t,0,.4),()=>{
    box(-w/2-14,-h/2-14,w+28,h+28,32,'#08162a','#91a9b4',6);
    box(-w/2,-h/2,w,h,21,'#f3f9f8');
    box(-w/2+4,-h/2+4,w-8,84,16,'#154c43');
    type(caption,0,-103,43,ivory,{width:w-40});
    rows.forEach(([title,value],i)=>{
      const y=-20+i*107;
      const active=select===i;
      if(active) box(-w/2+15,y-45,w-30,88,14,'#c2fbd9','#2cb683',3);
      type(title,-140,y+14,39,night,{font:'600',width:360});
      type(value,203,y+14,42,pine,{width:240});
    });
    box(-w/2-61,181,w+122,23,11,down(181,204,'#e7f5f7','#637996'));
    const tap=pulse(t,1.12,.17);
    layer(462-160*ease(t,.13,.9),105+100*select-100*ease(t,.13,.9),()=>{
      if(tap>0) oval(0,0,48-13*tap,48-13*tap,null,'#068366',4);
      path('M0 0 L8 71 L26 50 L46 88 L63 79 L43 42 L73 41Z',ivory,'#15233d',5);
    },.04,.82-.14*tap);
  });
}
function christmas({title,paint,steps=[],effects=[],changes=[],song=0}) {
  const {duration,segments}=window.TIMELINE;
  const at=Object.fromEntries(segments.map(s=>[s.id,s.t0-.12]));
  at.hook=0;
  const beats=segments.map(({id},i)=>({id,start:at[id],text:title[i]}));
  const sfx=[];
  for(const [id,offset,name,gain] of effects) sfx.push({t:at[id]+offset,name,gain});
  for(const id of steps){
    const index=beats.findIndex(b=>b.id===id);
    const end=beats[index+1]?.start??duration;
    for(let k=0;at[id]+k*stepTime<end-.1;k++) sfx.push({t:at[id]+k*stepTime,name:'step',gain:k%2?.61:.75});
  }
  for(const [id,wordIndex,text] of changes){
    const seg=segments.find(s=>s.id===id);
    const start=seg.tokens.at(wordIndex).t0-.08;
    beats.push({id,start,text});
  }
  beats.sort((a,b)=>a.start-b.start);
  window.__init=async()=>{
    await Promise.all([ready(),original.decode(),hall.decode(),cabin.decode()]);
    return {duration,sfx,score:'jul-'+song};
  };
  window.__seek=t=>{
    const {id,start,text}=beats.findLast(b=>b.start<=t);
    const [top,bottom,caption]=text;
    const u=t-at[id];
    paint({id,t,u,at,elapsed:t-start,extra:at[id]!==start,duration});
    brand(t,'Cashback Norge');
    const phase=start===0?1:ease(t,start,start+.22);
    layer(0,(1-phase)*17,()=>heading(top,bottom,.72+.28*phase));
    if(caption) type(caption,526,589,38,ivory,{width:864,shade:true,font:'600'});
  };
}
