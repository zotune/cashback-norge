// Christmas props, drawn at the origin with a separate local transform for each joint.
const pine='#086354', mint='#8ef3c6', ruby='#c31933';
function present(x,y,size,color=pine,ribbon='#ffcb55',tilt=0) {
  layer(x,y,()=>{
    box(-81,-34,162,118,9,color,'#571828',3);
    box(-81,-34,162,118,9,linear(-82,0,80,30,'#fffef637','#982a1345','#200e244c'));
    box(-89,-59,178,39,6,color,'#571828',3);
    box(-16,-58,32,142,2,linear(-17,0,17,0,ribbon,ivory,ribbon));
    for (const s of [-1,1]) layer(0,-61,()=>{
      path('M0 0 Q46 -72 60 -38 Q78 -12 0 0',null,ribbon,13);
      line('M3 1 Q23 -8 41 11',ribbon,9);
    },0,s,1);
    oval(0,-63,16,13,ribbon);
    for (const [dx,dy] of [[42,38],[-41,7],[61,3],[-61,56]]) star(dx,dy,9,ivory,.25);
  },tilt,size);
}
function wheel(angle,r=14) {
  layer(0,0,()=>{
    oval(0,0,r,r,'#10132d','#c1ccde',2);
    oval(0,0,r*.55,r*.55,'#b7c5e5');
    line('M-'+r*.5+' 0 H'+r*.5,'#4d5570',4);
  },angle);
}
function suitcase(step) {
  line('M-36 3 L-52 94 M24 3 L8 94','#c3daef',11);
  line('M-42 1 H36','#101630',21);
  for(const s of [-1,1]) layer(-41+s*76,232,()=>wheel(6*step));
  layer(-39,141,()=>{
    box(-105,-86,210,172,23,down(-86,86,'#58ddd1','#168c9c','#184568'),'#082844',5);
    box(-93,-75,186,147,16,null,'#8be7d4',3);
    for (const s of [-1,1]) box(s*68-8,-87,15,174,2,'#863c20','#ffd076',3);
    berry(0,6,39,true,.18);
  },.032*sin(step*PI));
}
function headset(x,y,s,tilt=0) {
  layer(x,y,()=>{
    line('M-95 30 C-140 -151 140 -151 95 30','#071832',29);
    line('M-95 30 C-140 -151 140 -151 95 30',down(-126,0,'#64f9d0','#087881','#07344f'),18);
    for (const side of [-1,1]) layer(83*side,39,()=>{
      box(-39,-56,55,112,25,linear(-39,0,16,0,'#253750','#101629','#364465'),'#101735',3);
      box(-3,-51,46,100,23,linear(-2,0,46,0,'#117383','#6ef6d1','#21888a'),'#0c2842',3);
      line('M9 -26 V16','#fff5c7',3);
    },.26*side,side,1);
  },tilt,s);
}
function plane(x,y,size,tilt=0,pilot,behindCockpit) {
  layer(x,y,()=>{
    const blue=down(-152,76,'#ff714b','#eb1c30','#951835');
    path('M-230 -10 L-310 -169 L-248 -166 L-87 -16Z',blue,'#790e20',4);
    star(-241,-119,19,ivory);
    path('M-41 -2 L-120 -146 L-75 -146 L89 -3Z','#a1c6e4','#233358',4);
    if(behindCockpit) behindCockpit();
    path('M-308 -43 L158 -43 Q218 -43 263 0 Q348 29 293 64 Q263 81 180 81 L-126 81 Q-251 75 -308 -43Z',
      down(-43,82,'#ffffff','#f5fbff','#a0bad8'),'#1b3455',4);
    path('M199 -23 L238 -19 L271 6 L223 6 Q200 5 199 -23','#1a3e60');
    for(let i=-195;i<=125;i+=41) {
      box(i,-11,24,34,10,'#193254','#b0cae5',3);
      line('M'+(i+5)+' -2 v7','#70dedf',3);
    }
    path('M-218 50 H306 Q294 82 165 81 H-113 Q-188 73 -218 50',blue);
    path('M-68 27 L-221 168 L-162 168 L84 41 Q107 26 75 26Z',
      down(22,171,'#fffdf2','#a2c4e4','#6299bd'),'#193961',4);
    box(-71,65,103,54,23,blue,'#7b1428',3);
    oval(16,92,15,23,'#182036','#ffdccc',4);
    if(pilot) pilot();
  },tilt,size);
}
function train(t,x,y,size) {
  layer(x,y,()=>{
    for(let i=0;i<7;i++) {
      const f=(i/7+t*.83)%1;
      layer(89-128*f,-175-133*f,()=>oval(0,0,14+18*f,15+17*f,ivory),0,1,1,.49*(1-f));
    }
    for(let i=1;i<4;i++) {
      const ax=-242*i;
      box(ax-117,41,243,18,8,'#1e1c2d');
      present(ax-49,-28,.61,i===1?pine:ruby);
      present(ax+48,-33,.55,'#305493');
      box(ax-113,0,226,66,10,down(0,66,'#ffdf78','#f89543','#a83727'),'#611834',5);
    }
    box(-120,-121,127,182,10,down(-109,58,'#ef4044','#ae1226'),'#7b1421',5);
    box(-137,-148,159,34,11,'#093439',gold,4);
    box(-99,-94,79,65,13,'#ffe594','#913125',5);
    box(65,-161,49,126,9,'#13243a');
    box(52,-182,74,33,8,'#1a3447',gold,4);
    box(-4,-72,164,122,18,down(-72,50,'#1ea798','#08634f','#0e323c'),gold,4);
    for(const k of [29,98]) box(k,-74,14,121,4,gold);
    box(-126,33,318,34,7,'#be1b2d',gold,3);
    glow(157,-34,86,'#ffcc4ada');
    oval(152,-34,19,26,ivory,gold,6);
    for(let i=0;i<=3;i++) for(const j of [-68,65]) layer(-242*i+j,65,()=>wheel(t*8,35));
  },0,size);
}
