'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href;
const core=['oversikt','bibliotek','arkitektur','granssnitt','teknik','it-ot','radighet','samband','samband/karta','samband/par','samband/livscykel','samband/roller','samband/beroenden','exempel','kurs','ai','om'];
const withTabs=new Set(['arkitektur','granssnitt','teknik','it-ot','radighet','samband','exempel']);
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{
  const page=await browser.newPage();
  const pageErrors=[];
  page.on('pageerror',error=>pageErrors.push(error.message));
  await page.goto(url);
  const detailRoutes=await page.evaluate(()=>[
   ...window.FA.topics.map(t=>'krav/'+t.id),
   ...window.FA.cases.filter(c=>c.id).map(c=>'exempel/'+c.id)
  ]);
  for(const width of [1440,390,320]){
   await page.setViewportSize({width,height:900});
   const routes=width===320?core:[...core,...detailRoutes];
   for(const route of routes){
    pageErrors.length=0;
    await page.goto(url+'#'+route);
    await page.reload();
    await page.locator('main h1').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    const result=await page.evaluate(()=>{
     const main=document.querySelector('main'),style=getComputedStyle(main),rect=main.getBoundingClientRect();
     const left=rect.left+parseFloat(style.paddingLeft),right=rect.right-parseFloat(style.paddingRight);
     const visible=el=>el.getClientRects().length>0;
     const boxes=main.querySelectorAll(':scope > .card,:scope > .section,:scope > .detail,:scope > .home-architecture,:scope > .ai-mode-grid,:scope > #case-content,:scope > .detail > .card,:scope > .home-architecture > .card,:scope > #case-content > .card');
     const misaligned=[...boxes].filter(visible).flatMap(el=>{
      const r=el.getBoundingClientRect();
      return Math.abs(r.left-left)>1||Math.abs(r.right-right)>1?[el.className||el.id]:[];
     });
     const heading=main.querySelector('h1');
     const tabs=[...main.querySelectorAll(':scope > .subnav')].filter(visible);
     return {overflow:document.documentElement.scrollWidth>innerWidth,misaligned,tabsBeforeHeading:tabs.length>0&&tabs.every(el=>el.getBoundingClientRect().bottom<=heading.getBoundingClientRect().top),headings:main.querySelectorAll('h1').length};
    });
    const label=width+' px / #'+route;
    assert.equal(result.headings,1,label+' ska ha en huvudrubrik');
    assert.equal(result.overflow,false,label+' har horisontell sidscroll');
    assert.deepEqual(result.misaligned,[],label+' avvikande kortbredd');
    if(withTabs.has(route.split('/')[0]))assert.equal(result.tabsBeforeHeading,true,label+' undermeny ska ligga före rubriken');
    assert.deepEqual(pageErrors,[],label+' JavaScript-fel');
   }
   await page.goto(url+'#oversikt');
   assert(await page.locator('.home-system ~ .home-purpose').count());
   await page.goto(url+'#samband?val=cyber');
   assert.equal(await page.locator('main > nav.subnav a:visible').count(),3);
   assert.equal(await page.locator('#viz-result + .context-more a.topic:visible').count(),2);
   assert.equal(await page.locator('.context-more + .next-step').count(),1);
   await page.locator('.context-more a[href="#samband/par"]').press('Enter');
   await page.locator('#relation-detail').waitFor();
   await page.locator('.breadcrumb a').click();
   await page.waitForURL(url+'#samband?val=cyber');
   assert.equal(await page.locator('#viz-result h2').innerText(),'Cybersäkerhet');
   await page.locator('.context-more a[href="#samband/beroenden"]').click();
   await page.locator('#viz-result .viz-flow').waitFor();
   await page.locator('.next-step a').click();
   await page.waitForURL(url+'#samband?val=cyber');
   assert.equal(await page.locator('#viz-result h2').innerText(),'Cybersäkerhet');
   for(const route of ['samband/livscykel','exempel','arkitektur','granssnitt','teknik','it-ot','radighet','bibliotek']){
    await page.locator('.next-step a').click();
    await page.waitForURL(url+'#'+route);
   }
   await page.goto(url+'#samband/livscykel?val=driftsattning');
   await page.locator('.phase-example a').click();
   await page.waitForURL(url+'#samband/roller?val=systemintegrator');
   assert.match(await page.locator('#viz-result h2').innerText(),/Systemintegratör/);
   await page.goBack();
   await page.waitForURL(url+'#samband/livscykel?val=driftsattning');
   assert.match(await page.locator('.phase-example').innerText(),/provprotokollet/);
   await page.goto(url+'#bibliotek');
   await page.locator('.ref-index > summary').press('Enter');
   assert.equal(await page.locator('.ref-group > summary:visible').count(),5);
   assert.equal(await page.locator('.ref-group a.topic:visible').count(),0);
   await page.locator('.ref-group > summary').filter({hasText:'IEC 62443'}).press('Space');
   await page.locator('.ref-group a[href="#krav/iec62443-3-2"]').click();
   await page.locator('#requirement-panel').waitFor();
   await page.keyboard.press('Escape');
   await page.locator('#requirement-panel').waitFor({state:'hidden'});
   assert.equal(await page.locator('.ref-group a.topic:visible').count(),8);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   await page.goto(url+'#arkitektur');
   await page.reload();
   assert.equal(await page.locator('.arch-summary h2').innerText(),'Direkt styrning via DUC/PLC');
   assert.equal(await page.locator('#principle-picker').inputValue(),'traditionell');
   assert.equal(await page.locator('.perspective-options[open]').count(),0);
   assert.equal(await page.locator('[data-architecture]:visible').count(),width<=720?0:5);
   assert.equal(await page.locator('#perspective-picker:visible,button[data-perspective]:visible').count(),0);
   await page.locator('.perspective-options summary').press('Enter');
   assert.equal(await page.locator('#perspective-picker:visible,button[data-perspective]:visible').count(),width<=720?1:10);
   await page.goto(url+'#arkitektur?perspektiv=cyber&teknik=field-bacnet');
   await page.reload();
   const diagram=page.locator('.architecture');
   assert.equal(await diagram.getAttribute('data-principle'),'traditionell');
   const principles=await page.evaluate(()=>window.FA.visuals.architecture.principles);
   const perspectives=await page.evaluate(()=>window.FA.visuals.perspectives.map(p=>p[0]));
   const pick=async (name,key,id)=>{
    if(width<=720)await page.locator('#'+name+'-picker').selectOption(id);
    else await page.locator('[data-'+key+'="'+id+'"]').click();
   };
   for(const model of principles){
    await pick('principle','architecture',model.id);
    assert.equal(await diagram.getAttribute('data-principle'),model.id);
    assert.deepEqual(await diagram.locator('.arch-unit strong').allTextContents(),model.paths.map(x=>x.system));
    assert.deepEqual(await diagram.locator('.arch-wires button').evaluateAll(bs=>bs.map(b=>b.dataset.connection)),model.paths.map(x=>x.connection));
     assert.equal(await diagram.locator('.arch-equipment').count(),model.paths.length);
     assert.equal(await diagram.locator('[data-component="driftbilder"]').count(),1);
     assert.equal(await diagram.locator('[data-component="energidata"]').count(),['distribuerad','kombinerad'].includes(model.id)?1:0);
    for(const id of perspectives){
     await pick('perspective','perspective',id);
     assert.equal(await diagram.getAttribute('data-perspective'),id);
     assert.equal(await diagram.getAttribute('data-principle'),model.id);
     assert.equal(await diagram.locator('.viz-annotation:visible').count(),id==='system'?0:3);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
     assert.match(page.url(),/teknik=field-bacnet/);
    }
   }
   await pick('principle','architecture','distribuerad');
   await pick('perspective','perspective','cyber');
   await diagram.locator('[data-protocol="modbus"]').click();
   await page.reload();
   assert.equal(await page.locator('#protocol-detail h2').innerText(),'Modbus');
   assert.equal(await diagram.getAttribute('data-principle'),'distribuerad');
   assert.equal(await diagram.getAttribute('data-perspective'),'cyber');
   await diagram.locator('[data-interface="api"]').click();
   assert.match(await page.locator('#protocol-detail h2').innerText(),/API/);
   await diagram.locator('.arch-wires [data-connection="field"]').click();
   await page.locator('#protocol-detail [data-field="bacnet"]').click();
   const returnUrl=page.url();
   await page.locator('#protocol-detail a[href="#krav/bacnet"]').click();
   await page.locator('#requirement-panel').waitFor();
   await page.keyboard.press('Escape');
   await page.waitForURL(returnUrl);
   assert.equal(await diagram.getAttribute('data-principle'),'distribuerad');
   assert.equal(await diagram.getAttribute('data-perspective'),'cyber');
   await page.goBack();
   await page.locator('#protocol-detail [data-field="bacnet"][aria-pressed=false]').waitFor();
   await page.goForward();
   await page.waitForURL(returnUrl);
   assert.deepEqual(pageErrors,[]);
   await page.goto(url+'#it-ot');
   assert.equal(await page.locator('[data-placement]').first().getAttribute('data-placement'),'local');
   assert.equal(await page.locator('[data-placement="local"]').getAttribute('aria-pressed'),'true');
   for(const [mode,locations] of [['cloud',['cloud','cloud','cloud']],['local',['server','server','server']],['edge',['edge','edge','edge']],['hybrid',['server','cloud','edge']]]){
    const button=page.locator('[data-placement="'+mode+'"]');
    await button.click();
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    for(const [i,label] of ['Energioptimering','Dataanalys','AI-tjänster'].entries()){
     assert.equal(await page.locator('#placement-result .zone-'+locations[i]+' .system-tile').filter({hasText:label}).count(),1);
     assert.equal(await page.locator('#placement-result .system-tile').filter({hasText:label}).count(),1);
    }
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   }
   for(const item of await page.locator('.cloud-case summary').all()){await item.click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await item.click()}
   assert.deepEqual(pageErrors,[]);
   await page.goto(url+'#bibliotek');
   const library=page.locator('#results');
   await library.waitFor();
   assert.equal(await library.locator('a[href="#krav/bacs"]').isVisible(),true);
   assert.equal(await library.locator('a[href="#krav/maskinsakerhet"]').isVisible(),true);
   assert.equal(await library.locator('a[href="#krav/iec62061"]').isVisible(),false);
   const search=page.locator('#search');
   assert.equal(await library.locator('.search-hits').count(),0);
   await search.fill('saknas-xyz-84719');
   assert.match(await library.innerText(),/Inga träffar/);
   await page.locator('#area').selectOption('Energi');
   for(const [query,href,target] of [
    ['ventilationsaggregat','#exempel/nytt-luftbehandlingsaggregat?visa=fall','#case-content'],
    ['luftbehandlingsaggregat','#exempel/nytt-luftbehandlingsaggregat?visa=fall','#case-content'],
    ['HMI','#it-ot?visa=behorighet','details[open][data-example=behorighet] summary'],
    ['skola','#it-ot?visa=behorighet','details[open][data-example=behorighet] summary'],
    ['energimätare','#arkitektur?visa=energidata','#protocol-detail'],
    ['driftbilder','#arkitektur?visa=driftbilder','#protocol-detail'],
    ['BACnet','#arkitektur?princip=integration&teknik=bacnet&visa=teknik','#protocol-detail']
   ]){
    await search.fill(query);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    await library.locator('a[href="'+href+'"]').click();
    await page.locator(target).waitFor();
    await page.waitForFunction(sel=>document.activeElement===document.querySelector(sel),target);
    if(target==='#case-content')assert.equal(await page.locator('#case-picker').inputValue(),'0');
    if(target==='#protocol-detail')assert.match(await page.locator(target+' h2').innerText(),new RegExp(query,'i'));
    await page.goBack();
    await library.waitFor();
    assert.equal(await search.inputValue(),query);
    assert.equal(await page.locator('#area').inputValue(),'Energi');
   }
   await page.locator('#area').selectOption('');
   for(const [q,id] of [['NIS2','nis2'],['ISO 27001','iso27001'],['BACnet','bacnet']]){
    await search.fill(q);
    await library.locator('a[href="#krav/'+id+'"]').click();
    await page.locator('#requirement-panel').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('#requirement-panel').waitFor({state:'hidden'});
    assert.equal(await search.inputValue(),q);
   }
   await search.fill('');
   assert.equal(await library.locator('.search-hits').count(),0);
   assert.deepEqual(pageErrors,[]);
   const result=id=>library.locator('a[href="#krav/'+id+'"]');
   for(const [query,id] of [['IEC 62443-3-3:2013','iec62443-3-3'],['SS-EN IEC 62443-3-3:2019','iec62443-3-3'],['SS-EN IEC 62443-3-3 AC 1','iec62443-3-3'],['SS-EN 60204-1:2018/A1:2025','iec60204'],['BFS 2026:9','epbd'],['BACnet','bacnet'],['IEC 62443-3-2','iec62443-3-2'],['IEC 62443-1-1','iec62443-1-1'],['ISO 27002','iso27002'],['SS-EN ISO/IEC 27005:2024','iso27005']]){
    await search.fill(query);
    assert(await result(id).isVisible(),width+' px / '+query);
   }
   await page.locator('#area').selectOption('Energi');
   assert.equal(await result('iso27005').count(),0);
   await page.locator('#area').selectOption('Cybersäkerhet');
   await result('iso27005').click();
   await page.locator('#requirement-panel-title').waitFor();
   assert.equal(await page.locator('#requirement-panel-title').textContent(),'ISO/IEC 27005');
   const publications=page.locator('#requirement-panel .publications');
   assert.equal(await publications.locator('a').first().textContent(),'SS-EN ISO/IEC 27005:2024 (SIS)');
   assert.match(await publications.innerText(),/ISO\/IEC 27005:2022/);
   assert(await publications.evaluate(el=>el.scrollWidth<=el.clientWidth));
   await page.keyboard.press('Escape');
   await page.locator('#requirement-panel').waitFor({state:'hidden'});
   assert.equal(await search.inputValue(),'SS-EN ISO/IEC 27005:2024');
   await page.locator('#area').selectOption('');
   await search.fill('');
   assert.equal(await library.locator('a.topic').count(),await page.evaluate(()=>window.FA.topics.length));
   await search.fill('BFS 2026:16');
   await result('epbd').click();
   const panel93=page.locator('#requirement-panel');
   await panel93.waitFor();
   for(const number of [9,14,16]){
    assert.equal(await panel93.locator('a[href$="/BFS2026-'+number+'.pdf"]').count(),1);
   }
   assert.match(await panel93.innerText(),/1 januari 2030/);
   await page.keyboard.press('Escape');
   await panel93.waitFor({state:'hidden'});
   await search.fill('IEC 62061');
   assert.equal(await library.locator('a[href="#krav/iec62061"]').isVisible(),true);
   await page.goto(url+'#krav/iec62061');
   await page.reload();
   assert.equal(await page.locator('main h1').textContent(),'IEC 62061');
   assert.equal(await page.locator('main a[href="#krav/maskinsakerhet"]').count()>0,true);
   await page.goto(url+'#krav/maskinsakerhet');
   await page.reload();
   assert.equal(await page.locator('main a[href="#krav/iec62061"]').count()>0,true);
   for(const [id,count] of [['iec62443-3-3',2],['iec62061',3],['iec62443-2-3',1],['bacs',4]]){
    await page.goto(url+'#krav/'+id);
    await page.reload();
    const list=page.locator('main .publications');
    await list.waitFor();
    assert.equal(await list.locator('.publication').count(),count);
    assert(await list.evaluate(el=>el.scrollWidth<=el.clientWidth));
    if(id==='iec62443-2-3')assert.equal(await list.locator('h4').innerText(),'Internationell rapport via SIS');
    if(id==='iec62443-3-3'){
     assert.equal(await list.locator('a[href*="elstandard.se"]').count(),1);
     assert.match(await list.innerText(),/COR1:2014/);
     assert.match(await list.innerText(),/AC 1/);
    }
   }
   // Every communication scenario presents the protocol examples in a single numbered step.
   await page.goto(url+'#exempel');
   for(const title of ['Nytt luftbehandlingsaggregat','Val av överordnad kommunikation','Upphandling till befintligt överordnat system']){
    await page.locator('#case-picker').evaluate((select,name)=>{
     select.value=[...select.options].find(o=>o.textContent===name).value;
     select.dispatchEvent(new Event('change',{bubbles:true}));
    },title);
    const grouped=page.locator('#case-content .step').filter({hasText:'Utvärdera kommunikationsalternativ'});
    assert.equal(await grouped.count(),1,width+' px / '+title+' ska ha ett teknikvalsmoment');
    for(const id of ['bacnet','opcua','mqtt']){
     assert.equal(await grouped.locator('a[href="#krav/'+id+'"]').count(),1,title+' ska ha exempel för '+id);
     assert.equal(await page.locator('#case-content .step a[href="#krav/'+id+'"]').count(),1,title+' ska inte upprepa protokollet som separat steg');
    }
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,title+' får inte orsaka sidscroll');
    assert.ok((await grouped.textContent()).includes('andra tekniker'),title+' ska omfatta övriga möjliga tekniker');
   }
   assert.deepEqual(pageErrors,[],width+' px / grupperade scenarier: JavaScript-fel');
   const scenarioLinks=await page.evaluate(()=>window.FA.cases.map(c=>[c.id,c.illustrations]));
   for(const [id,links] of scenarioLinks){
    assert(links.length>0,id);
    await page.goto(url+'#exempel/'+id);
    const selected=page.locator('#case-content [data-answer]').first();
    await selected.click();
    const answer=await selected.textContent();
    for(const [i,link] of links.entries()){
     await page.locator('.scenario-views a').nth(i).click();
     await page.waitForURL(url+link.href);
     const params=new URLSearchParams(link.href.split('?')[1]);
     await page.locator('.architecture[data-principle="'+params.get('princip')+'"][data-perspective="'+params.get('perspektiv')+'"]').waitFor();
     assert.equal(await page.locator('.arch-summary h2').innerText(),link.title);
     await page.goBack();
     await page.waitForURL(url+'#exempel/'+id);
     assert.equal(await page.locator('#case-content [data-answer][aria-pressed=true]').textContent(),answer);
    }
   }
   for(const [id,question] of await page.evaluate(()=>Object.entries(window.FA.visuals.systemQuestions))){
    await page.goto(url+'#'+id);
    assert.equal(await page.locator('.system-question').innerText(),question);
   }
   await page.goto(url+'#teknik');
   await page.locator('details summary').first().click();
   assert.equal(await page.locator('main details h3').count(),5);
   for(const id of ['api','modbus']){
    await page.locator('main a[href$="teknik='+id+'"]').first().click();
    await page.locator('.arch-bridge button[aria-pressed=true]').waitFor();
    assert.match(await page.locator('#protocol-detail h2').innerText(),new RegExp(id,'i'));
    await page.goBack();
    await page.waitForURL(url+'#teknik');
   }
   assert.deepEqual(pageErrors,[],width+' px / illustrationer och teknikval');
   for(const id of ['integrerad','kombinerad']){
    await page.goto(url+'#oversikt');
    await page.locator('main a[href="#arkitektur?princip='+id+'"]').click();
    await page.locator('.architecture[data-principle="'+id+'"]').waitFor();
   }
   await page.goto(url+'#arkitektur?princip=kombinerad');
   await diagram.locator('[data-component="energidata"]').press('Enter');
   assert.match(await page.locator('#protocol-detail').innerText(),/Energimätare → DUC → BMS/);
   assert.equal(await diagram.locator('.arch-options[open]').count(),0);
   await pick('principle','architecture','traditionell');
   assert.doesNotMatch(page.url(),/energidata/);
   assert.equal(await page.locator('#protocol-detail h2').count(),0);
   await diagram.locator('[data-component="driftbilder"]').click();
   assert.match(await page.locator('#protocol-detail h2').innerText(),/Driftbilder/);
   for(const [route,keys] of [['exempel',['betjaning']],['it-ot',['behorighet']]]){
    await page.goto(url+'#'+route);
    for(const key of keys){
     const title=await page.evaluate(k=>window.FA.visuals.operations[k][0],key);
     const summary=page.locator('main summary').filter({hasText:title});
     await summary.click();
     assert.ok(await summary.evaluate(s=>s.parentElement.open && document.documentElement.scrollWidth<=innerWidth+1),width+' px / '+title);
    }
   }
   assert.deepEqual(pageErrors,[],width+' px / driftexempel');
   console.log(width+' px: '+routes.length+' vyer godkända');
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
