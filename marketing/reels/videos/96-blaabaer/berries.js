// All amounts are for this example alone. Two small punnets contain one large punnet's weight.
const small={amount:29,grams:125}, large={amount:49,grams:250};
const pair=small.amount*2, saved=pair-large.amount;
if (2*small.grams !== large.grams) throw Error('Kontroller mengdene før sammenligning');

// Centre is on the top rim. The large basket is wider and deeper, with two rows of fruit.
function punnet(big,stamp=false) {
  const w=big?198:135, height=big?158:128;
  const edge='#7c402b';
  const outline='M-'+w+' 0 L-'+(w-25)+' '+height+' H'+(w-25)+' L'+w+' 0Z';
  box(-w,-23,w*2,60,20,'#87392a');
  for (let j=0;j<3;j++) {
    const n=(big?6:4)+j;
    for (let i=0;i<n;i++) {
      const x=(i-(n-1)/2)*((w-30)*2/(n-1));
      const y=(j-2)*(big?32:24)+hash(i*13+j)*16-21;
      berry(x,y,30+hash(i+j)*6,false,hash(i+j*3)*2-1);
    }
  }
  path(outline,down(0,height,'#a04d2a','#ffc579','#d07737'),edge,4);
  ctx.save();
  ctx.clip(new Path2D(outline));
  for(let j=-w;j<w;j+=48) {
    const d='M'+j+' 7 l'+(-j*.16)+' '+height;
    line(d,'#a95427',6);
    line(d,'#ffd590',2);
  }
  ctx.restore();
  box(-w-7,-5,w*2+14,31,8,down(-5,26,'#ffe59e','#f4a648','#d57434'),edge,4);
  box(-w+16,height-22,w*2-32,28,8,down(height-22,height+6,'#f9bf6a','#ca6c35'),edge,4);
  if(stamp) {
    oval(0,height*.5,62,46,'#fff1c6',edge,3);
    berry(0,height*.5+6,31,true,.09);
  }
}
function compare(t,a) {
  const {choose,size,pair:sum}=a;
  const u=t-choose, v=t-sum;
  const two=ease(v,.26,1.13), pick=ease(t,size-.25,size+.23);
  const lookLeft=ease(u,-.1,.44)-ease(u,.77,1.12)+ease(v,-.15,.35);
  const turn=.53-.98*lookLeft;
  const pop=pulse(t,size+.69,.33), b=pulse(v,1.13,.26);
  const x=514+turn*78, y=1041+6*sin(u*3)-pop*17-b*11;
  winter(t,2210+u*9,true);
  garland(t,670,112);
  layer(x,y,()=>quokka({
    t,turn,gaze:turn*1.88,look:.98,tilt:.17*turn+.02*sin(t*4),nod:9*sin(t*4),
    blink:max(pulse(u,.83,.09),pulse(v,.03,.09),pulse(v,1.69,.09)),
    curious:1-pick,perk:pop+b,smile:.24+.52*pick+pop*.2,
    left:[-158-28*two,111-54*b,-.17],right:[159,101-62*pop,.23],
  }),0,1.3);
  counter(t);
  const downstage=1299;
  const sx=285+two*86;
  const sy=1190+two*26;
  glow(sx,1338,210,'#522136ad',.16);
  layer(sx,sy,()=>punnet(false),-.047,1-.17*two);
  if (two>0) {
    const extraX=mix(-152,155,two);
    glow(extraX,1335,153,'#522136a4',.15);
    layer(extraX,1218-47*sin(two*PI),()=>punnet(false),.08-.14*sin(two*PI),.83);
  }
  glow(757,1337,244,'#522136ba',.15);
  layer(757,1176-pop*48,()=>punnet(true),.025+.03*pop,1+pop*.045);
  tag(sx-104*two,downstage,(two>.64?pair:small.amount)+' kr',(two>.64?'2 × ':'')+small.grams+' g');
  tag(757,downstage,large.amount+' kr',large.grams+' g',pick>.7);
  burst(t-size-.43,753,1165,189,147);
  burst(v-.98,223,1230,137,127);
  snow(t,true,400);
}

function reward(t,a) {
  const u=t-a.save, v=t-a.wink;
  const crouch=pulse(u,.09,.28);
  const lift=ease(u,.12,.63), bounce=pulse(u,.57,.24);
  const wink=pulse(v,1.4,.31);
  const reach=ease(v,-.17,.24)-ease(v,.46,.85);
  const toss=clamp((v-.43)/.43);
  const chew=pulse(v,1.04,.14)+pulse(v,1.34,.15);
  const x=508, y=1156+crouch*40-lift*50-bounce*14+4*sin(5*u);
  const basketY=187-lift*92-bounce*17;
  winter(t,2240+7*t,true);
  garland(t,712,165);
  glow(527,1111,592,'#ffae327e');
  layer(x,y,()=>{
    const left=[-132+reach*50,basketY+63-reach*117,-.22-.88*reach];
    const right=[155,basketY+50,.42];
    quokka({
      t,turn:.1-reach*.36,tilt:-.07-.07*bounce+.2*wink,
      look:.96*(crouch+reach)-.93*sin(toss*PI),gaze:-reach,smile:v>.85?.13+.7*ease(v,1.31,1.7):.78+.19*sin(toss*PI),
      blink:max(pulse(u,.13,.11),pulse(v,.96,.15)),wink,nod:4+crouch*12+chew*9,
      perk:bounce+chew*.45,left,right,
      front:()=>layer(0,basketY,()=>punnet(true,true),.04*sin(t*3),.82)
    });
    if (v>.23&&toss<1) {
      const bx=mix(-81,11,toss),by=mix(11,-5,toss)-sin(PI*toss)*136;
      berry(bx,by,27-12*pow(toss,4),false,toss*6);
    }
  },0,1.47);
  layer(0,184,()=>counter(t+2));
  burst(u-.37,537,1036,396,379,17);
  burst(u-.66,539,1036,363,377,14);
  if(wink>.02) star(177,902,47*wink,gold,.25);
  snow(t,true,478);
}
