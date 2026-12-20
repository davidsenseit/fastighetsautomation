'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../detail-panel.js'),'utf8');

function harness(initialHash='#bibliotek',supported=true){
 const events=()=>({handlers:{},addEventListener(type,fn){(this.handlers[type]??=[]).push(fn)},emit(type,event={}){for(const fn of this.handlers[type]||[])fn(event)}});
 const node=()=>Object.assign(events(),{isConnected:true,focus(){this.focused=true},setAttribute(k,v){this[k]=v}});
 const main=node(),panel=node(),content=node(),back=node(),full=node(),close=node(),title=node();
 const elements={'requirement-panel':panel,'panel-content':content,'panel-back':back,'panel-full':full,'panel-close':close};
 const document=Object.assign(events(),{body:{style:{overflow:'auto'}},getElementById:id=>elements[id]});
 const window=Object.assign(events(),{scrollX:0,scrollY:350,scrollTo(x,y){this.scrollX=x;this.scrollY=y}}),location={hash:initialHash};
 const entries=[{hash:initialHash,state:null}];let index=0;
 const history={
  get state(){return entries[index].state},
  pushState(state,_,hash){entries.splice(index+1);entries.push({hash,state});index++;location.hash=hash},
  go(delta){const prev=location.hash;const next=index+delta;if(!entries[next])return;index=next;location.hash=entries[index].hash;window.emit('popstate');if(prev!==location.hash)window.emit('hashchange')}
 };
 panel.open=false;
 if(supported)panel.showModal=()=>{panel.open=true};
 panel.close=()=>{panel.open=false};
 panel.getBoundingClientRect=()=>({left:400,right:1000,top:0,bottom:700});
 content.querySelector=()=>title;
 content.scrollTop=0;
 main.contains=a=>a.region==='main';panel.contains=a=>a.region==='panel';
 const routes=[],details=[];
 const options={main,renderPage:hash=>routes.push(hash),renderDetail:id=>{details.push(id);return '<h1>'+id+'</h1>'},hasTopic:id=>['nis2','iec62443','cra'].includes(id),onNavigate(){}};
 const pushViewHash=vm.runInNewContext(source+'\ninitRequirementPanel(options)',{document,window,location,history,options});
 const anchor=(id,region='main',target='')=>Object.assign(node(),{region,target,hasAttribute:()=>false,getAttribute:()=>id,closest(){return this}});
 const click=(a,extra={})=>{const e={target:a,button:0,defaultPrevented:false,preventDefault(){this.defaultPrevented=true},...extra};document.emit('click',e);return e};
 const navigate=hash=>{history.pushState(null,'',hash);window.emit('hashchange')};
 return {pushViewHash,document,window,location,history,panel,content,back,full,close,title,main,routes,details,anchor,click,navigate};
}
test('opens a requirement from any page without re-rendering the underlying view',()=>{
 const h=harness('#arkitektur'),a=h.anchor('#krav/nis2');
 assert(h.click(a).defaultPrevented);
 assert(h.panel.open);
 assert.deepEqual(h.routes,['#arkitektur']);
 assert.equal(h.location.hash,'#krav/nis2');
 assert(h.back.hidden);assert(h.title.focused);
 assert.equal(h.document.body.style.overflow,'hidden');
 h.window.scrollY=99;
 h.close.emit('click');
 assert.equal(h.window.scrollY,350);
 assert(!h.panel.open);assert(a.focused);
 assert.deepEqual(h.routes,['#arkitektur']);
 assert.equal(h.document.body.style.overflow,'auto');
});
test('nested links, panel back, browser back/forward and close preserve the base',()=>{
 const h=harness('#bibliotek/Automation'),a=h.anchor('#krav/nis2');
 h.click(a);h.content.scrollTop=312;h.content.emit('scroll');
 h.click(h.anchor('#krav/iec62443','panel'));
 assert(!h.back.hidden);assert.equal(h.content.scrollTop,0);
 h.click(h.anchor('#krav/cra','panel'));
 h.back.emit('click');assert.equal(h.location.hash,'#krav/iec62443');
 h.history.go(-1);assert.equal(h.location.hash,'#krav/nis2');assert.equal(h.content.scrollTop,312);
 h.history.go(1);assert.equal(h.location.hash,'#krav/iec62443');
 h.close.emit('click');assert.equal(h.location.hash,'#bibliotek/Automation');assert(!h.panel.open);
 assert.deepEqual(h.routes,['#bibliotek/Automation']);assert(a.focused);
 h.history.go(1);assert(h.panel.open);assert.equal(h.location.hash,'#krav/nis2');
 h.history.go(-1);assert(!h.panel.open);
 assert.deepEqual(h.routes,['#bibliotek/Automation']);
});
test('escape and backdrop close the entire chain',()=>{
 const h=harness('#exempel/styrbyte');
 h.click(h.anchor('#krav/nis2'));h.click(h.anchor('#krav/cra','panel'));
 const event={preventDefault(){this.prevented=true}};
 h.panel.emit('cancel',event);assert(event.prevented);assert(!h.panel.open);
 h.click(h.anchor('#krav/nis2'));h.click(h.anchor('#krav/cra','panel'));
 const outside={target:h.panel,clientX:10,clientY:30};
 h.panel.emit('pointerdown',outside);h.panel.emit('click',outside);
 assert(!h.panel.open);assert.equal(h.location.hash,'#exempel/styrbyte');
});
test('direct links, modified clicks and new-tab full page links retain normal link behavior',()=>{
 const h=harness('#krav/nis2');
 assert(!h.panel.open);assert.deepEqual(h.routes,['#krav/nis2']);
 assert(!h.click(h.anchor('#krav/cra'),{ctrlKey:true}).defaultPrevented);
 assert(!h.click(h.anchor('#krav/cra'),{metaKey:true}).defaultPrevented);
 assert(!h.click(h.anchor('#krav/cra','panel','_blank')).defaultPrevented);
 assert(!h.click(h.anchor('#krav/unknown')).defaultPrevented);
 h.click(h.anchor('#krav/cra'));assert(h.panel.open);
 assert.equal(h.full.href,'#krav/cra');
 h.navigate('#samband');assert(!h.panel.open);assert.deepEqual(h.routes,['#krav/nis2','#samband']);
 h.history.go(-1);assert(h.panel.open);assert.deepEqual(h.routes,['#krav/nis2','#samband','#krav/nis2']);
});
test('fallback when native dialog is unavailable keeps ordinary navigation',()=>{
 const h=harness('#bibliotek',false);
 assert(!h.click(h.anchor('#krav/nis2')).defaultPrevented);
 h.navigate('#krav/nis2');assert.deepEqual(h.routes,['#bibliotek','#krav/nis2']);
});

test('scenario alternatives stay unselected initially, keep their feedback and preserve order and selection',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const data=fs.readFileSync(path.join(__dirname,'../data.js'),'utf8');
 const sandbox={window:{}};
 vm.runInNewContext(data,sandbox);
 const chunk=app.slice(app.indexOf('const scenarioStates = new Map();'),app.indexOf('function examples(caseId)'));
 vm.runInNewContext("const esc=String; const byId=id=>window.FA.topics.find(t=>t.id===id); const link=t=>t.name;\n"+chunk+'\nthis.api={scenarioState,selectScenarioAnswer,scenarioMarkup}',sandbox);
 const {scenarioState,selectScenarioAnswer,scenarioMarkup}=sandbox.api;
 const cases=sandbox.window.FA.cases;
 assert.equal(cases.length,8);
 for (const c of cases){
  const state=scenarioState(c,()=>0);
  const initial=Array.from(state.order);
  assert.deepEqual([...initial].sort((a,b)=>a-b),[0,1,2]);
  assert.equal(state.selected,null);
  const markup=scenarioMarkup(c,state);
  assert.equal((markup.match(/data-answer="\d+" aria-pressed="false"/g)||[]).length,3);
  assert(markup.includes(c.type==='tradeoff'?'Utforska ett vägval':'Testa din förståelse'));
  assert(markup.includes('<details class="card section" id="scenario-steps">'));
  for(const i of initial){
   assert.equal(selectScenarioAnswer(c,i),c.answers[i][1]);
   assert.equal(scenarioState(c,()=>0.9),state);
   assert.deepEqual(Array.from(state.order),initial);
   const after=scenarioMarkup(c,state);
   assert(after.includes('data-answer="'+i+'" aria-pressed="true"'));
   assert(after.includes(c.answers[i][1]));
  }
  assert.equal(selectScenarioAnswer(c,99),null);
 }
 const orders=new Set();
 for(const x of [0.1,0.5,0.9])for(const y of [0.1,0.9]){
  let i=0;const clone={answers:cases[0].answers};
  orders.add(Array.from(scenarioState(clone,()=>[x,y][i++]).order).join(','));
 }
 assert.equal(orders.size,6);
});

test('AI workflow selects the matching copy prompt and offline prompts require no internet',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const code=app.slice(app.indexOf('const aiStartPrompts='),app.indexOf('function aiPage()'));
 const api=vm.runInNewContext("const esc=String;\n"+code+'\n({aiStartPrompts,aiWorkflow,aiModeMarkup})');
 for(const env of ['online','offline']){
  const flow=api.aiWorkflow(env),markup=api.aiModeMarkup(env);
  assert.equal(flow.keys.length,2);
  for(const k of flow.keys)assert(markup.includes(api.aiStartPrompts[k]));
  assert.equal((markup.match(/id="copy-ai-\w+-prompt"/g)||[]).length,2);
 }
 for(const key of api.aiWorkflow('offline').keys){
  assert(api.aiStartPrompts[key].includes('utan internetåtkomst'));
  assert(!api.aiStartPrompts[key].includes('https://'));
 }
});
test('AI evaluation corpus has unique cases, variants, documents and acceptance criteria',()=>{
 const file=JSON.parse(fs.readFileSync(path.join(__dirname,'../tests/ai/test-cases.json'),'utf8'));
 const ids=new Set();
 for(const c of file.cases){
  assert(!ids.has(c.id));ids.add(c.id);assert(c.variants.length>0);assert(c.commonExpected.length>0);
  const variants=new Set();
  for(const v of c.variants){
   assert(!variants.has(v.id));variants.add(v.id);assert(v.expected.length>0);
   const docs=[...c.commonDocuments,...v.documents];
   assert.equal(new Set(docs.map(d=>d.id)).size,docs.length);
   assert(docs.every(d=>d.revision&&d.section&&d.status&&d.text));
  }
 }
 assert(file.cases.some(c=>c.mode==='reasoning'));
 assert(file.cases.some(c=>c.mode==='review'));
 assert(file.cases.some(c=>c.variants.some(v=>v.environment==='offline')));
 assert(file.cases.some(c=>c.variants.some(v=>v.environment==='online')));
});

test('overview introduces the purpose with three parallel perspectives and a technical decision',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const fn=app.slice(app.indexOf('function principles(){'),app.indexOf('const protocols='));
 const html=vm.runInNewContext(fn+'\nprinciples()');
 assert(html.includes('Så hänger kraven ihop'));
 assert(html.includes('Lagar och regler'));
 assert(html.includes('Standarder och metoder'));
 assert(html.includes('Verksamhetens och beställarens krav'));
 assert(html.includes('Bedöm kraven tillsammans'));
 assert(html.includes('home-purpose-result'));
 assert.equal((html.match(/class="card"><span class="tag status-/g)||[]).length,3);
 assert(html.includes('officiella källor'));
});

test('overview system graphic presents three layers, with communication as connections',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const icons=app.slice(app.indexOf('const archIcons='),app.indexOf('function architectureMarkup()'));
 const markup=app.slice(app.indexOf('function homeSystemMarkup(){'),app.indexOf('function overview(){'));
 const html=vm.runInNewContext(icons+'\n'+markup+'\nhomeSystemMarkup()');
 assert.equal((html.match(/class="card home-system-layer"/g)||[]).length,3);
 assert.equal((html.match(/class="home-system-link"/g)||[]).length,2);
 assert(html.includes('vanligtvis på en server'));
 assert(html.includes('vanligtvis i apparatskåp'));
 assert(html.includes('Nätverk – information och kommandon mellan systemen'));
 assert(html.includes('Elektriska signaler eller digital kommunikation'));
 assert(html.includes('href="#arkitektur"'));
 assert(!html.includes('data-protocol'));
 assert(!html.includes('undefined'));
});

test('main navigation follows the knowledge-first order while the AI route remains reachable',()=>{
 const index=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const nav=index.match(/<nav id="main-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
 assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['#oversikt','#samband','#arkitektur','#bibliotek']);
 const overview=app.slice(app.indexOf('function overview(){'),app.indexOf('function library(',app.indexOf('function overview(){')));
 assert(overview.includes('href="#ai"'));
 assert(app.includes("else if(page==='ai')aiPage()"));
});

test('overview exploration cards follow the main navigation',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const overview=app.slice(app.indexOf('function overview(){'),app.indexOf('function library(',app.indexOf('function overview(){')));
 const cards=overview.slice(overview.indexOf('Utforska vidare'),overview.indexOf('Vill du fördjupa'));
 assert.deepEqual([...cards.matchAll(/\['([^']+)','0\d','/g)].map(m=>m[1]),['samband','arkitektur','bibliotek']);
 assert(overview.includes('href="#ai"'));
});

test('cloud visualization and scenario distinguish traffic, permissions and network initiation',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const data=fs.readFileSync(path.join(__dirname,'../data.js'),'utf8');
 const sandbox={window:{}};vm.runInNewContext(data,sandbox);
 const code=app.slice(app.indexOf('function cloudModeMarkup('),app.indexOf('function cloudPage()'));
 const render=vm.runInNewContext("const esc=String;const topicLinks=ids=>ids.join(',');\n"+code+'\ncloudModeMarkup',sandbox);
 const x=sandbox.window.FA.visuals.cloud;
 assert.equal(x.modes.length,3);
 const ids=new Set(sandbox.window.FA.topics.map(t=>t.id));
 for(const m of x.modes){
  const html=render(x,m);
  for(const part of [m.title,m.flow,m.initiation,m.authorization,m.failure,m.verify,'Kontrollerad nätverksgräns','OT-nät','IT-nät','Separat, behovsstyrt IT-utbyte'])assert(html.includes(part));
  assert(m.topicIds.every(id=>ids.has(id)));
 }
 assert(x.principle.includes('Utgående trafik är därför inte samma sak'));
 assert.equal(sandbox.window.FA.cases.filter(c=>c.id==='molnoptimering').length,1);
 assert(app.includes("else if(page==='it-ot')cloudPage()"));
 assert(app.includes('href="#exempel/molnoptimering"'));
});

test('cloud architecture comparison includes separate cellular paths and limited BMS reach',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../data.js'),'utf8'),sandbox);
 const x=sandbox.window.FA.visuals.cloud;
 const code=app.slice(app.indexOf('function cloudArchitectureMarkup('),app.indexOf('function cloudPage()'));
 const render=vm.runInNewContext("const esc=String;const topicLinks=ids=>ids.join(',');\n"+code+'\ncloudArchitectureMarkup',sandbox);
 const html=render(x);
 assert.equal(x.architectures.length,6);
 assert.equal(new Set(x.architectures.map(a=>a.id)).size,6);
 for(const a of x.architectures){
  for(const v of [a.title,a.summary,a.reach,a.risk,a.check,...a.path.flat()])assert(html.includes(v));
 }
 for(const v of ['Enhet ansluten till två nätverk','försöka nå andra enheter i OT-nätet','GSM','Certifikat','ingen direkt väg','Om en enhet tas över'])assert(html.includes(v));
 const a=x.architectures.find(a=>a.id==='segmented');
 for(const v of ['utanför OT-nätet','hämta','port','certifikat','API','ingen direkt väg'])assert(JSON.stringify(a).includes(v));
 assert.equal(x.questions.length,5);
 assert(!/pivoting|lateral movement|dual-homed/i.test(html));
 assert(app.includes("cloudArchitectureMarkup(x)+'<section"));
});

test('scenario choices become the drawer origin and support back and forward',()=>{
 const h=harness('#exempel');
 h.pushViewHash('#exempel/fjarratkomst');
 const link=h.anchor('#krav/nis2');
 h.click(link);
 h.close.emit('click');
 assert.equal(h.location.hash,'#exempel/fjarratkomst');
 assert.equal(link.focused,true);
 assert.deepEqual(h.routes,['#exempel']);
 h.history.go(-1);
 assert.equal(h.routes.at(-1),'#exempel');
 h.history.go(1);
 assert.equal(h.routes.at(-1),'#exempel/fjarratkomst');
});

test('scenario links are unique, exported and retain published addresses',()=>{
 const {cases,metadata}=JSON.parse(fs.readFileSync(path.join(__dirname,'../knowledge.json'),'utf8'));
 const txt=fs.readFileSync(path.join(__dirname,'../llms-full.txt'),'utf8');
 const ids=new Set(cases.map(c=>c.id));
 assert.equal(ids.size,cases.length);
 for(const id of ['nytt-luftbehandlingsaggregat','fjarratkomst','ai-energioptimering','overordnad-kommunikation','styrbyte','offentlig-upphandling','radighet-aggregat','molnoptimering'])assert(ids.has(id),id);
 for(const c of cases){
  assert.equal(c.url,metadata.site+'#exempel/'+c.id);
  assert(txt.includes(c.url));
 }
});

test('AI map links to machine safety and lists SS-EN 50742 as a supporting method',()=>{
 const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
 const sandbox={window:{}};
 vm.runInNewContext(read('data.js'),sandbox);
 const [,requirements,methods]=sandbox.window.FA.visuals.map.find(row=>row.at(-1)==='ai');
 assert(requirements.includes('maskinsakerhet'));
 assert(methods.includes('en50742'));
 assert(!requirements.includes('en50742'));
 const ai=JSON.parse(read('knowledge.json')).visuals.map.find(row=>row.id==='ai');
 assert.deepEqual(ai.requirementIds,[...requirements]);
 assert.deepEqual(ai.methodIds,[...methods]);
});

test('machine safety map and question link to SS-EN 50742',()=>{
 const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
 const sandbox={window:{}};
 vm.runInNewContext(read('data.js'),sandbox);
 const {visuals,relationQuestions}=sandbox.window.FA;
 const methods=visuals.map.find(row=>row.at(-1)==='maskin')[2];
 assert(methods.includes('en50742'));
 assert.deepEqual(JSON.parse(read('knowledge.json')).visuals.map.find(row=>row.id==='maskin').methodIds,[...methods]);
 const pairs=relationQuestions.find(([, ,ids])=>ids.includes('maskindirektiv.maskinforordning'))[2];
 for(const pair of ['en50742.maskinforordning','en50742.iec62443'])assert(pairs.includes(pair));
});

test('relations read from source to target in both exports and use known topics',()=>{
 const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
 const sandbox={window:{}};
 vm.runInNewContext(read('data.js'),sandbox);
 const {topics,relations}=JSON.parse(read('knowledge.json'));
 const names=new Map(topics.map(t=>[t.id,t.name]));
 const text=read('llms-full.txt');
  assert.equal(relations.length,sandbox.window.FA.relations.length);
  const grouped=Array.from(sandbox.window.FA.relationQuestions).flatMap(([, ,ids])=>ids);
  assert.deepEqual(grouped.sort(),relations.map(r=>[r.from,r.to].sort().join('.')).sort(),
   'Varje samband ska kunna hittas under exakt en fråga');
 for(const [i,r] of relations.entries()){
  const {from,to,kind,description,direction}=r;
  assert(names.has(from)&&names.has(to)&&from!==to);
  assert(['directed','symmetric'].includes(direction));
  assert.deepEqual(Array.from(sandbox.window.FA.relations[i]),[from,to,kind,description,direction]);
  assert(text.includes((direction==='directed'?'→':'↔')+' '+names.get(from)+' '+kind+' '+names.get(to)+'. '+description));
 }
 for(const [from,to] of [['iec62443','nis2'],['iso27001','nis2'],['iso52120','epbd'],['bacnet','epbd'],['opcua','epbd'],['mqtt','epbd'],['en50742','maskinforordning'],['iec62443','en50742']]){
  assert(relations.some(r=>r.from===from&&r.to===to&&r.direction==='directed'),from+' → '+to);
  assert(!relations.some(r=>r.from===to&&r.to===from));
 }
 assert(relations.some(r=>r.from==='bacnet'&&r.to==='opcua'&&r.direction==='symmetric'));
});

function visualHarness(){
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const hashes=[];
 const code=app.slice(app.indexOf('function visualState('),app.indexOf('function architectureMarkup('));
 const api=vm.runInNewContext(code+'\n({visualState,pairId})',{URLSearchParams,pushViewHash:h=>hashes.push(h)});
 return {...api,hashes};
}
test('visual choices combine, ignore unknown values and restore without writing history',()=>{
 const {visualState,hashes}=visualHarness();
 const view=visualState('#it-ot?val=remote&placering=unknown');
 const picked=[];
 const place=view.bind('placering',['local','hybrid'],i=>picked.push(i));
 const mode=view.bind('val',['read','write','remote'],i=>picked.push(i));
 assert.deepEqual(picked,[0,2]);
 assert.deepEqual(hashes,[]);
 place(1);place(1);mode(1);
 assert.deepEqual(hashes,['#it-ot?placering=hybrid&val=remote','#it-ot?placering=hybrid&val=write']);
 const restored=visualState(hashes[1]);
 restored.bind('val',['write','remote','read'],i=>assert.equal(i,0));
 restored.bind('placering',['local','hybrid'],i=>assert.equal(i,1));
 assert.equal(hashes.length,2);
 assert.equal(visualState('#bibliotek/test?').path,'#bibliotek/test?');
});
test('all visual choices have unique stable ids and relation links ignore direction',()=>{
 const {pairId}=visualHarness();
 const {visuals,relations}=JSON.parse(fs.readFileSync(path.join(__dirname,'../knowledge.json'),'utf8'));
 for(const group of [visuals.map,visuals.life,visuals.roles,visuals.dependencies,visuals.interfaces,visuals.architecture.principles,visuals.perspectives,visuals.cloud.modes]){
  const ids=group.map(x=>x.id);
  assert(ids.every(id=>typeof id==='string'&&/^[a-z0-9-]+$/.test(id)));
  assert.equal(new Set(ids).size,ids.length);
 }
 const pairs=relations.map(r=>pairId([r.from,r.to]));
 assert.equal(new Set(pairs).size,pairs.length);
 assert.equal(pairId(['nis2','iec62443']),'iec62443.nis2');
 assert.equal(pairId(['iec62443','nis2']),'iec62443.nis2');
});

test('search indexes explanations, scenarios and technical choices without hidden answer keys',()=>{
 const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
 const context={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../data.js'),'utf8'),context);
 const rows=vm.runInNewContext('const {cases,protocols,visuals}=window.FA;\n'+
  app.match(/const fieldConnections=.*/)[0]+'\n'+app.slice(app.indexOf('function searchText('),app.indexOf('function learningMarkup('))+'\nlearningIndex()',context);
 const finds=(query,path)=>rows.some(row=>row.words.includes(query)&&row.href.startsWith(path));
 for(const q of ['ventilationsaggregat','luftbehandlingsaggregat'])assert(finds(q,'#exempel/nytt-luftbehandlingsaggregat'));
 for(const q of ['skola','hmi'])assert(finds(q,'#it-ot?visa=behorighet'));
 assert(finds('energimätare','#arkitektur?visa=energidata'));
 assert(finds('bacnet','#arkitektur?princip=integration&teknik=bacnet'));
 assert.equal(new Set(rows.map(r=>r.href)).size,rows.length);
 assert(!rows.some(r=>r.words.includes('undefined')));
});
