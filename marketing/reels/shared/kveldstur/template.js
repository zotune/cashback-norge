// The episode supplies the shots and copy. This template handles timing, music, drawing
// order, branding, the first and last walks, and cues shared across shopping stories.
function kveldstur(episode) {
  const {duration,segments}=window.TIMELINE;
  const at=Object.fromEntries(segments.map(s=>[s.id,s.t0]));
  const word=(id,n)=>segments.find(s=>s.id===id).tokens.at(n).t0;
  const sfx=[];
  const cue=(t,name,gain)=>sfx.push({t,name,gain});
  const {shop,home,load,shots,titles,note,closing}=episode({at,word,cue});
  if (!(shop>0 && home>shop && duration>home)) throw Error('Sjekk tidene for butikk og hjemtur');
  for (const [from,to] of [[0,shop],[home,duration]]) {
    for(let i=0;from+i*stepTime<to-.15;i++) cue(from+i*stepTime,'step',i%2?.65:.84);
  }
  cue(shop-.15,'whoosh',.085);
  function current(list,t) {
    return list.findLast(item=>item.from<=t);
  }
  window.__init=async()=>{
    await ready();
    return {duration,sfx,score:'kveldstur'};
  };
  window.__seek=t=>{
    if (t<shop) stroll(t,false);
    else if (t<home) current(shots,t).draw(t,at);
    else {
      const u=t-home;
      stroll(u,true,()=>load(u),ease(u,2.86,3.52));
    }
    brand(t,'Cashback Norge');
    const title=current(titles,t);
    const enter=title.fade?ease(t,title.from,title.from+.16):1;
    heading(title.top,title.bottom,enter);
    if(t<note.until) type(note.text,526,582,36,'#ffe7b9',{font:'600',shade:true});
    if(t>=home) {
      const reveal=ease(t,closing.from-.22,closing.from+.15);
      layer(526,627-12*reveal,()=>{
        type(closing.text,0,0,48,ivory,{shade:true});
      },0,1,1,reveal);
    }
  };
}
