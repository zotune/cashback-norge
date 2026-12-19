const note='Regneeksempel  ·  én kode per kjøp';
function coupon(x,y,angle,value,color) {
  layer(x,y,()=>{
    for(let i=0;i<2;i++){
      const base=i===0?'#36152b93':color;
      layer(0,i===0?9:0,()=>path('M-166 -96 H166 Q182 -96 182 -80 V-24 C147 -21 147 21 182 24 V82 Q182 96 166 96 H-166 Q-182 96 -182 82 V24 C-147 21 -147 -21 -182 -24 V-80 Q-182 -96 -166 -96Z',base,gold,i===1?4:0));
    }
    ctx.setLineDash([7,6]);
    box(-144,-78,288,156,12,null,'#fff2bd',3);
    ctx.setLineDash([]);
    type('RABATT',0,-22,29,gold,{track:3});
    type(value,0,49,61,ivory,{width:268});
    star(-115,-33,11,ivory);
    star(115,-33,11,ivory);
  },angle);
}
christmas({
  song:3,
  title:[
    ['To rabattkoder','Du kan velge én',note],
    ['Hva velger du?','20 % eller 150 kr?',note],
    ['Gaver for','600 kr',note],
    ['Fast rabatt vinner','150 kr avslag',note],
    ['Gaver for','1 000 kr',note],
    ['Prøv Sum-feltet','cashbacknorge.no','Illustrasjon  ·  rabatt på hele kjøpet'],
    ['Gjelder koden','gavene dine?','Sjekk vilkårene før du betaler']
  ],
  changes:[
    ['second',4,['20 % av 600 kr','120 kr i rabatt',note]],
    ['answer',5,['20 % av 1 000 kr','200 kr i rabatt',note]]
  ],
  effects:[['first',.36,'pop',.21],['first',1.48,'pop',.21],['turn',.17,'ding',.17],
    ['answer',1.59,'kaching',.14],['tip',1.14,'click',.58],['end',.25,'whoosh',.07]],
  paint({t,u,id,extra,elapsed,at}){
    if(id==='hook'||id==='first'){
      setting(t,'street');
      const left=pulse(t,at.first+.71,.53),right=pulse(t,at.first+1.83,.52);
      presenter(t,{y:1120,scale:1.21,turn:(right-left)*.53,wink:pulse(t,1.71,.23)});
      ribbon(t);
      coupon(263,1277+7*sin(t*4)-59*left,-.154+.043*sin(t*3),'20 %',ruby);
      coupon(785,1277-7*sin(t*4)-46*right,.143-.042*sin(t*3.5),'150 kr',pine);
      snow(t,true,t*40);
      return;
    }
    setting(t,'room');
    if(id==='end'){
      presenter(t,{scale:1.23,y:1113,wave:ease(u,.16,.61),wink:pulse(u,1.42,.28)});
      ribbon(t);
      for(let i=0;i<3;i++){
        const f=ease(u,i*.2,.42+i*.2);
        present(192+303*i,1291+405*(1-f)-32*sin(f*PI),i===1?1.38:1.05,[pine,ruby,'#26568b'][i]);
      }
      return;
    }
    if(id==='tip'){
      presenter(t,{y:1027,scale:1.04,wave:pulse(u,1.09,1.03)});
      tipScreen(u,'Sum   ·   1 000 kr',[['20 % rabatt','200 kr'],['Fast rabatt','150 kr']]);
      return;
    }
    const full=id==='answer',best=full&&extra,flat=id==='turn';
    const changing=ease(t,at.answer,at.answer+.57);
    presenter(t,{x:517,y:1094,scale:1.16,wave:flat?.91:0,wink:best?pulse(elapsed,.74,.2):0});
    ribbon(t);
    present(200,1070+8*sin(t*4),1.15,'#164f8e',gold,-.16);
    present(823,1069-8*sin(t*4),1.07,pine,gold,.14);
    if(changing>0) present(814,907+217*(1-changing),.8*changing,ruby,ivory,.11);
    label(289,1300-27*best,'20 %',full?(best?'200 kr':'?'):extra||flat?'120 kr':'?', 'i rabatt',best,1,-.038);
    label(756,1300-25*flat,'Fast beløp','150 kr','i rabatt',flat,1,.038);
    if(flat||best)burst(elapsed,best?289:756,1230,199,147);
  }
});
