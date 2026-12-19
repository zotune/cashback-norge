// Additional locations and props for episodes 102–106. Keep the original holiday reels independent.
const mountain=new Image(), kitchen=new Image();
mountain.src='../../shared/jul/fjell.png';
kitchen.src='../../shared/jul/kjokken.png';
function romjul(config) {
  christmas(config);
  const init=window.__init;
  window.__init=async()=>{
    await Promise.all([mountain.decode(),kitchen.decode()]);
    return init();
  };
}
function alpine(t,pan=0) {
  const x=max(0,min(1800,pan));
  ctx.drawImage(mountain,-x,0,2880,1920);
  box(0,0,1080,1920,0,down(0,1920,'#0209217e','#071538e8','#0d19394a','#171d4009','#061333c8'));
  snow(t,false,x);
  for(let i=0;i<14;i++) {
    const dx=1080*hash(i+54),dy=54+129*hash(i+23);
    star(dx,dy,4+4*sin(3*t+i),gold);
  }
}
// Keep the actor behind the worktop while allowing the hands and food to appear in front.
function bakery(t,act) {
  ctx.drawImage(kitchen,-133,0,1347,1920);
  box(0,0,1080,1920,0,down(0,1920,'#030d20b5','#050f29c5','#0b0c244a','#4c132215','#1a0d20a1'));
  for (const [x,y] of [[14,904],[132,957],[472,1083],[863,1037]]) {
    glow(x,y,82+14*sin(t*5+x),'#ffb32940');
    star(x,y,12+4*sin(4*t+x),gold);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0,0,1080,1380);
  ctx.clip();
  act();
  ctx.restore();
  line('M0 1380 H1080','#ffbf728f',3);
}
function powder(t,x,y,n=34) {
  for(let i=0;i<n;i++) {
    const f=(t*(1.5+hash(i))+.42*i)%1;
    const size=(4+10*hash(7*i))*(1-f);
    const px=x-f*(93+233*hash(31*i)), py=y-4*f*(1-f)*(19+92*hash(i*18));
    oval(px,py,size,.75*size,'#ffffffac');
  }
}
function bill(x,y,heading,amount,small,good=false,angle=0) {
  layer(x,y,()=>{
    box(-193,-126,393,277,31,'#220d27a6');
    box(-198,-139,396,275,26,'#fff4cf','#7a3d24',4);
    box(-198,-139,396,79,22,good?pine:'#9f1832');
    box(-198,-102,396,42,1,good?pine:'#9f1832');
    for (const s of [-1,1]) {
      oval(s*197,48,14,14,'#713525');
      star(s*166,-100,12,gold);
    }
    type(heading,0,-87,37,ivory,{width:298});
    type(amount,0,27,69,good?pine:night,{width:355,track:-2});
    ctx.setLineDash([6,9]);line('M-164 54 H164','#b18665',3);ctx.setLineDash([]);
    type(small,0,105,36,'#633828',{font:'800',width:345});
  },angle);
}
function flurry(t,x,y,z=1) {
  for(let i=0;i<15;i++){
    const f=(t*.63+i/15)%1;
    const a=i*2.38;
    star(x+z*cos(a)*(221+f*162),y+z*sin(a)*(166+f*199)-48*f,z*18*sin(f*PI),i%2?gold:ivory,a+f);
  }
}
function cookie(x,y,r,rot=0) {
  layer(x,y,()=>{
    const shape='M0 -92 Q9 -92 29 -31 Q90 -35 91 -22 Q94 -13 44 19 Q69 81 54 81 Q40 81 0 48 Q-45 86 -55 81 Q-66 79 -45 19 Q-104 -21 -89 -29 Q-78 -34 -29 -31 Q-13 -91 0 -92Z';
    path(shape,radial(-17,-39,140,'#e39d47','#b6551f','#823013'),'#631f0b',6);
    layer(0,0,()=>line(shape,ivory,9),0,.73);
    oval(0,0,13,13,ruby,ivory,4);
  },rot,r/92);
}
