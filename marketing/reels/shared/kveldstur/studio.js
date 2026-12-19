// Shared stage for the Kveldstur reels. All motion is a function of timeline seconds.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const { sin, cos, PI, abs, min, max, pow } = Math;
const tau = 2 * PI;
const clamp = v => max(0, min(1, v));
const mix = (a, b, v) => a + (b - a) * v;
function ease(t, a, b) {
  const f = clamp((t - a) / (b - a));
  return f * f * (3 - 2 * f);
}
function pulse(t, at, halfLength) {
  return 1 - ease(abs(t - at), 0, halfLength);
}
function layer(x, y, draw, rot = 0, sx = 1, sy = sx, alpha = 1) {
  if (alpha <= 0 || !sx || !sy) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(sx, sy);
  ctx.globalAlpha *= clamp(alpha);
  draw();
  ctx.restore();
}
function stops(gradient, colors) {
  colors.forEach((col, i) => gradient.addColorStop(i / (colors.length - 1), col));
  return gradient;
}
const linear = (x,y,u,v,...colors) => stops(ctx.createLinearGradient(x,y,u,v), colors);
const radial = (x,y,r,...colors) => stops(ctx.createRadialGradient(x,y,0,x,y,r), colors);
const down = (y,v,...colors) => linear(0,y,0,v,...colors);
function paint(p, fill, stroke, width) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(p); }
}
function path(d, fill, stroke, w = 1) {
  paint(new Path2D(d), fill, stroke, w);
}
const line = (d, col, w) => path(d, null, col, w);
function oval(x,y,rx,ry,col,stroke,w=1,tilt=0) {
  const p = new Path2D();
  p.ellipse(x,y,rx,ry,tilt,0,tau);
  paint(p,col,stroke,w);
}
function box(x,y,w,h,r,fill,stroke,width=1) {
  const p = new Path2D();
  p.roundRect(x,y,w,h,r);
  paint(p,fill,stroke,width);
}
function glow(x,y,r,c,ratio=1) {
  layer(x,y,()=>oval(0,0,r,r,radial(0,0,r,c,c.slice(0,7)+'00')),0,1,ratio);
}
function star(x,y,r,c,spin=0) {
  layer(x,y,()=>path('M0 -1 Q.05 -.08 .7 0 Q.05 .08 0 1 Q-.05 .08 -.7 0 Q-.05 -.08 0 -1',c),spin,r);
}
const ivory = '#fff7e5', gold = '#ffda81', night = '#0a1330';
function type(text, x, y, size, color, {font='800', width=875, shade=false, track=0}={}) {
  ctx.save();
  ctx.textAlign='center';
  ctx.textBaseline='alphabetic';
  ctx.letterSpacing=track+'px';
  ctx.font = font==='story' ? 'italic bold '+size+'px Georgia,serif' : font+' '+size+'px Mont,sans-serif';
  if (shade) { ctx.shadowColor='#040923b5'; ctx.shadowBlur=16; ctx.shadowOffsetY=6; }
  ctx.fillStyle=color;
  ctx.fillText(text,x,y,width);
  ctx.restore();
}

// Deterministic snow, also when scrubbing to a still or rendering at a different frame rate.
const hash = i => (sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1;
function snow(t, near, pan) {
  const n = near ? 33 : 164;
  for (let i=0; i<n; i++) {
    const k=i*5+(near?2000:40), depth=hash(k+1);
    const speed=(near?155:45)*(0.7+depth);
    const y=(hash(k)*2100+t*speed)%2100-90;
    const x=(hash(k+2)*1250+12500-0.28*speed*t+28*sin(t*1.3+i)-pan*(near?1.35:0.7))%1250-85;
    const r=(near?4:1.3)*(1+depth);
    if (near) glow(x,y,r*2.5,'#edf6ff62');
    else oval(x,y,r,r,'#f4faff91');
  }
}
const street=new Image();
street.src='../../shared/kveldstur/vintergate.png';
function winter(t,pan,close=false) {
  const h=close?2500:1920;
  ctx.drawImage(street,-min(pan,h*1.5-canvas.width),close?-405:0,h*1.5,h);
  ctx.fillStyle=down(0,1920,'#03091ffb','#071632d9','#0d183d46','#16183818','#060f2aeb');
  ctx.fillRect(0,0,1080,1920);
  if(close) {
    ctx.fillStyle='#080e29a1';
    ctx.fillRect(0,0,1080,1920);
    for(let i=1;i<39;i++) {
      const x=hash(i)*1180-50-pan*.011, y=630+hash(i+60)*770;
      glow(x,y,30+hash(i+3)*84,'#ffae4d61');
      oval(x,y,10+hash(i)*13,10+hash(i)*13,'#ffce6f4d');
    }
  }
  snow(t,false,pan);
  for(let i=1;i<19;i++) {
    const x=hash(280+i)*1160-40, y=hash(310+i)*235;
    const r=5+4*sin(i+t*2.1);
    glow(x,y,r*4,'#ffe09a42');
    star(x,y,r,ivory);
  }
}
function heading(top,bottom,progress=1,accent=gold) {
  layer(526,0,()=>{
    type(top,0,363,79,ivory,{shade:true,track:-2});
    type(bottom,0,506,136,accent,{font:'story',shade:true,track:-3});
  },0,1,1,progress);
}
function brand(t,name) {
  layer(526,236,()=>{
    type(name,0,11,33,ivory,{track:.4});
    for(const side of [-1,1]) {
      layer(0,0,()=>{
        line('M180 0 H278',linear(180,0,278,0,'#ffdc89bf','#ffdc8900'),2);
        star(170,0,10+sin(t*3)*2,gold);
      },0,side,1);
    }
  });
}
async function ready() {
  ctx.lineCap='round';
  ctx.lineJoin='round';
  await Promise.all([street.decode(), ...[600,800,900].map(w=>document.fonts.load(w+' 48px Mont'))]);
}
