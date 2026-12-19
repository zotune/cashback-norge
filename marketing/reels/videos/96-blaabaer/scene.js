kveldstur(({at,word,cue})=>{
  const shop=at.choose-.13, prize=at.save-.14, home=at.end-.18;
  const total=word('pair',-1), sort=word('end',4);
  cue(at.size+.52,'ding',.17);
  cue(at.pair+.98,'pop',.22);
  cue(total,'click',.49);
  cue(at.save+.51,'kaching',.16);
  cue(at.wink+.48,'pop',.18);
  cue(at.wink+1.4,'ding',.16);
  cue(sort,'click',.42);
  return {
    shop, home,
    load:t=>layer(292,38+2*sin(t*12),()=>punnet(true,true),.06,.69),
    shots:[
      {from:shop, draw:compare},
      {from:prize, draw:reward},
    ],
    titles:[
      {from:0, top:'Blåbær til', bottom:small.amount+' eller '+large.amount+' kr?'},
      {from:shop, top:'Hvilken kurv', bottom:'velger du?'},
      {from:at.size-.13, top:'Den store har', bottom:'dobbelt så mye', fade:true},
      {from:at.pair-.14, top:'To små kurver', bottom:small.amount+' kr + '+small.amount+' kr', fade:true},
      {from:total-.1, top:'To små kurver', bottom:pair+' kr'},
      {from:prize, top:'Samme mengde', bottom:saved+' kr spart!'},
      {from:at.wink-.1, top:'Hvis du spiser', bottom:'opp alt, da!', fade:true},
      {from:home, top:'cashbacknorge.no', bottom:'Dagligvarer'},
    ],
    note:{text:'Regneeksempel',until:at.wink-.1},
    closing:{from:sort,text:'Velg «Lavest kilo-/literpris»'},
  };
});
