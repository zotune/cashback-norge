// node shared/jul/skjermbilder.mjs [107 108 109 110 113 114]
// Record the local site and the built extension's content script in a closed demo.
// No outgoing requests, real merchants, clipboard writes or changes to user settings.
import {chromium} from 'playwright';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const names=['107-mobil-cashback','108-pc-rabattkode','109-prismatch-hoyttaler',
  '110-strai-kjokken','113-null-cashback','114-sofakupp'];
const sample={
  merchantName:'Juleboden',domains:['juleboden.test'],sourceUrl:'https://juleboden.test/',
  activationUrl:'https://juleboden.test/',updatedAt:'2026-12-18T09:00:00Z',
  terms:'Eksempel. Gjelder hele kjøpet i nettbutikken.'
};
const offers=[{...sample,provider:'demoa',reward:'8 %'},{...sample,provider:'demob',reward:'100 kr'}];
const providers={demoa:{name:'Program A',bg:'#36ddae',fg:'#062d37'},demob:{name:'Program B',bg:'#ffc55c',fg:'#3b2410'}};
const coupon={...sample,provider:'rabattkode',reward:'15 %',discountCode:'DEMO15'};
const speaker='Nordlys S2';
const price={
  productName:speaker,shopName:'Lydhuset',currency:'NOK',price:'949 kr',amount:949,sortAmount:999,
  offerUrl:'https://lydhuset.test/nordlys-s2',productUrl:'https://demo.test/nordlys-s2',
  source:'prisjakt',sourceName:'Prisjakt',matchedExactProduct:true,
  alternatives:[
    {productName:speaker,shopName:'Lydhuset',currency:'NOK',price:'949 kr',amount:949,sortAmount:999,shippingPrice:'50 kr',totalPrice:'999 kr'},
    {productName:speaker,shopName:'Juleboden',currency:'NOK',price:'1 199 kr',amount:1199,sortAmount:1199,shippingPrice:'0 kr',totalPrice:'1 199 kr',matchedCurrentMerchant:true}
  ]
};
const browser=await chromium.launch({args:['--disable-gpu','--force-color-profile=srgb']});
try{
  for(const name of names){
    const episode=parseInt(name,10);
    if(process.argv[2]&&!process.argv.slice(2).includes(String(episode)))continue;
    const membership=episode===110||episode===114;
    const mobile=episode===107||membership,product=episode===109||episode===113,dir=resolve(root,'videos',name,'assets');
    const index=membership?JSON.parse(await readFile(resolve(root,'../../data/cashback-index.json'),'utf8')):{version:1,offers,providers};
    const productName=episode===113?'Fjell Pro 16':speaker;
    const demoPrice=episode===113?{
      ...price,productName,shopName:'Fjell Data',amount:15000,price:'15 000 kr',sortAmount:15000,
      offerUrl:'https://fjell.test/pro16',productUrl:'https://demo.test/pro16',
      alternatives:price.alternatives.map((a,i)=>({...a,productName,shopName:i?'Juleboden':'Fjell Data',
        price:i?'20 000 kr':'15 000 kr',amount:i?20000:15000,shippingPrice:'0 kr',totalPrice:i?'20 000 kr':'15 000 kr',
        sortAmount:i?20000:15000,offerUrl:i?'https://juleboden.test/produkt/pro16':'https://fjell.test/pro16'}))
    }:price;
    await mkdir(dir,{recursive:true});
    const context=await browser.newContext({colorScheme:'dark',locale:'nb-NO',timezoneId:'Europe/Oslo',
      viewport:mobile?{width:375,height:812}:{width:1220,height:870},deviceScaleFactor:3,isMobile:mobile,hasTouch:mobile});
    const page=await context.newPage();
    page.setDefaultTimeout(4500);
    page.on('pageerror',e=>console.warn(e.message));
    await page.route('**/*',async route=>{
      const {hostname,pathname}=new URL(route.request().url());
      if(hostname==='cashbacknorge.test'){
        if(pathname==='/cashback-index.json')return route.fulfill({json:index});
        if(/^\/(?:index.html|site.css|theme.js|shared-data.js|logo.png|favicon.png|quokka-mascot.png)?$/.test(pathname))
          return route.fulfill({path:resolve(root,'../../site',pathname.slice(1)||'index.html')});
      }
      if(hostname==='juleboden.test'&&route.request().isNavigationRequest()){
        const data={'@context':'https://schema.org','@type':'Product',name:productName,offers:{'@type':'Offer',price:episode===113?'20000':'1199',priceCurrency:'NOK',availability:'https://schema.org/InStock'}};
        return route.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><title>Juleboden</title><style>html,body{background:transparent}</style>'+
          (product?'<h1>'+productName+'</h1><script type="application/ld+json">'+JSON.stringify(data)+'</script>':'')});
      }
      return route.fulfill({json:[]});
    });
    const meta={};
    const shot=async(key,clip,targets)=>{
      await page.waitForTimeout(255);
      const boxes={};
      for(const [id,query] of Object.entries(targets)){
        const el=page.locator(query).first(),b=await el.boundingBox();
        if(b)boxes[id]=[b.x-clip.x,b.y-clip.y,b.width,b.height].map(Math.round);
      }
      meta[key]={width:clip.width,height:clip.height,boxes};
      console.log(key,JSON.stringify(boxes));
      await page.screenshot({path:resolve(dir,key+'.png'),clip,omitBackground:!mobile,caret:'hide'});
    };
    if(mobile){
      await page.goto('https://cashbacknorge.test/');
      const search=page.locator('.search'),sum=page.locator('.global-sum');
      await page.locator('.results .merchant').first().waitFor();
      const target={search:'.search',sum:'.global-sum',a:'.offer:has(.badge-demoa)',b:'.offer:has(.badge-demob)'};
      const store=episode===110?'Strai':'Skeidar';
      const pick=episode===110?'bate':'huseierne';
      const queries=membership?[['search',store,'']]:[['blank','',''],['jul','Jul',''],['search','Juleboden',''],['start','Juleboden','1'],['ten','Juleboden','10'],['hundred','Juleboden','100'],['one','Juleboden','1000'],['fifteen','Juleboden','15'],['half','Juleboden','150'],['two','Juleboden','1500']];
      for(const [key,q,n] of queries){
        await search.fill(q);
        if(n)await sum.fill(n);
        await page.evaluate(()=>{document.activeElement.blur();scrollTo(0,document.querySelector('.search').getBoundingClientRect().top+scrollY-120)});
        await page.waitForTimeout(300);
        if(membership){
          const a='.results .offer:has(.badge-'+pick+')';
          const result=await page.locator(a).first().innerText();
          console.log(result);
          assert.match(result,episode===110?/25\s*%/:/20\s*%/);
          await shot(key,{x:0,y:0,width:375,height:812},{search:'.search',a});
        }else await shot(key,{x:0,y:0,width:375,height:812},target);
        if(key==='one'||key==='two')assert.match(await page.locator('.results').innerText(),key==='one'?/80 kr/:/120 kr/);
      }
    }else{
      await page.goto('https://juleboden.test/'+(episode===113?'produkt/pro16':product?'produkt/nordlys-s2':'kasse'));
      await page.evaluate(({product,price,coupon})=>{
        const storage={'cashback-varsler-codes-collapsed':true,'cashback-varsler-price-match-collapsed':true,'cashback-varsler-chips-collapsed':true};
        window.chrome??={};
        window.chrome.storage={local:{get:(_,cb)=>cb?cb(storage):Promise.resolve(storage),set:(data,cb)=>{Object.assign(storage,data);cb?.()}}};
        window.chrome.runtime={id:'demo',onMessage:{addListener(){}},getURL:path=>'https://juleboden.test/'+path,sendMessage:(m,cb)=>{
          if(m.type==='get-offers-for-url')return cb({ok:true,offers:product?[]:[coupon]});
          if(m.type==='get-price-match-for-product')return cb({ok:true,offers:product?[price]:[]});
          cb({ok:false,reason:'Demo'});
        }};
        Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{window.demoCode=s}}});
      },{product,price:demoPrice,coupon});
      await page.addScriptTag({content:await readFile(resolve(root,'../../dist/extension/assets/content.js'),'utf8')});
      const menu=product?'.price-match-toggle':'.codes-toggle';
      await page.locator(menu).waitFor({state:'visible'});
      const panel=page.locator('.notice').first(), info='.price-match-section .price-match-card';
      const clip={x:0,y:0,width:1220,height:870};
      const log=async(key,targets={})=>{
        await shot(key,clip,{panel:'.notice',menu,...targets});
        console.log((await panel.innerText()).slice(0,180));
      };
      await log('closed');
      await page.locator(menu).click();
      await page.mouse.move(660,650);
      if(!product){
        const copy='.copy-code-btn';
        await log('open',{copy});
        await page.locator(copy).click();
        assert.equal(await page.evaluate(()=>window.demoCode),'DEMO15');
        await log('copied',{copy,tip:'.copy-code-tooltip.visible'});
      }else{
        await log('open',{info});
        await page.locator(info).first().hover();
        const selector='.price-match-tooltip:has-text("'+demoPrice.shopName+'")';
        const tip=page.locator(selector).first();
        await tip.waitFor({state:'visible'});
        console.log((await tip.innerText()).slice(0,400));
        await log('prices',{info,tip:selector});
      }
    }
    await writeFile(resolve(dir,'targets.js'),'window.targets='+JSON.stringify(meta)+';\n');
    await context.close();
  }
}finally{await browser.close()}
