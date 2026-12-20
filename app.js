'use strict';
const {topics,relations,cases,course}=window.FA;
const byId=id=>topics.find(t=>t.id===id);
const main=document.querySelector('main');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=t=>'<a href="#krav/'+t.id+'">'+esc(t.name)+'</a>';
const relevanceLabel=t=>window.FA.relevanceLevels.find(x=>x[0]===t.relevance)[1];
const card=t=>'<a class="card topic" href="#krav/'+t.id+'"><span class="tag">'+esc(t.type)+'</span>'+statusTag(t)+'<h3>'+esc(t.name)+'</h3><p>'+esc(t.title)+'</p><small class="muted">'+esc(t.target)+'</small></a>';

function statusClass(t){return t.status.startsWith('Bindande')?'status-law':t.status.startsWith('Frivillig')?'status-standard':(t.status.startsWith('Avtals')||t.status.startsWith('Internt'))?'status-contract':'status-directive'}
function statusTag(t){return '<span class="tag '+statusClass(t)+'">'+esc(t.status)+'</span>'}
function principles(){
 const inputs=[['status-law','Lagar och regler','Vad måste vi uppfylla?','Krav som gäller när reglerna är tillämpliga.'],['status-standard','Standarder och metoder','Vad kan hjälpa oss?','Stöd för hur kraven kan uppfyllas. Standarder kan också bli bindande genom hänvisning eller avtal.'],['status-contract','Verksamhetens och beställarens krav','Vad behöver vi själva bestämma?','Krav på funktion, drift och förvaltning utifrån verksamhetens behov och avtal. <a href="#krav/bestallarkrav">Läs mer.</a>']];
 return '<section class="section home-principles home-purpose" aria-labelledby="home-purpose-title"><h2 id="home-purpose-title">Så hänger kraven ihop</h2><p>Det finns flera saker att ta hänsyn till när vi väljer en teknisk lösning.</p><div class="grid home-purpose-inputs">'+inputs.map(([c,h,q,desc])=>'<div class="card"><span class="tag '+c+'">'+h+'</span><h3>'+q+'</h3><p>'+desc+'</p></div>').join('')+'</div><div class="home-purpose-connector" aria-hidden="true"><svg viewBox="0 0 300 26" preserveAspectRatio="none" focusable="false"><path d="M50 0 V13 H250 V0 M150 0 V26" fill="none" stroke="currentColor" vector-effect="non-scaling-stroke" stroke-width="1.5"/></svg><span>↓</span></div><p class="home-purpose-together">Bedöm kraven tillsammans</p><div class="card home-purpose-result"><span class="tag status-tech">Teknikval</span><h3>Vilken lösning passar behoven och kraven?</h3><p>Jämför möjliga lösningar, kontrollera att de uppfyller kraven och tänk på hur systemet ska driftas och förändras över tid.</p></div><p class="muted home-scope">Plattformen hjälper dig att förstå vad du behöver undersöka och hitta officiella källor. Den ersätter inte originaldokument eller en projektspecifik utredning. <a href="#om">Läs mer om syftet.</a></p></section>';
}
const protocols=window.FA.protocols;
const protocolById=id=>protocols.find(p=>p.id===id);
const archIcons={"server":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"8\" rx=\"2\"/><rect x=\"3\" y=\"13\" width=\"18\" height=\"8\" rx=\"2\"/><path d=\"M7 7h.01M7 17h.01M11 7h6M11 17h6\"/>","valve":"<path d=\"M3 7l9 5-9 5V7Zm18 0-9 5 9 5V7ZM12 12V3m-4 0h8\"/>","monitor":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8m-4-4v4\"/>","cpu":"<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3\"/>","thermometer":"<path d=\"M10 14.7V5a2 2 0 0 1 4 0v9.7a4 4 0 1 1-4 0Z\"/><path d=\"M12 9v8\"/>","fan":"<circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 10c-5-6 3-10 5-5 1 3-2 5-3 6m0 1c8-2 9 7 3 8-3 0-4-3-4-6m-3 0c-2 8-10 4-8-1 1-3 5-3 8-1\"/>","gauge":"<path d=\"M3 17a9 9 0 0 1 18 0M12 17l4-6\"/><circle cx=\"12\" cy=\"17\" r=\"1.5\"/>","bulb":"<path d=\"M9 18h6m-5 3h4M8 15a7 7 0 1 1 8 0l-1 3H9z\"/>"};
// Shared technical visual vocabulary: role-labelled zones, component tiles and connectors.
Object.assign(archIcons,{
 pump:'<circle cx="11" cy="12" r="8"/><path d="M8 7l8 5-8 5Z M11 4h11v4h-4 M3 12H1"/>',
 drive:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 21 21 3M6 8h5m2 8q1-3 2 0t2 0"/>',
 sensor:'<circle cx="12" cy="7" r="3"/><path d="M8 12q4 4 8 0M5 15q7 7 14 0"/>',
 cloud:'<path d="M6 18a5 5 0 1 1 1-10 6 6 0 0 1 11 3 3.5 3.5 0 1 1 0 7Z"/>',
 building:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1m-4 6v-3h2v3"/>',
 network:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
 chart:'<path d="M3 3v18h18M7 16l4-5 4 3 5-8"/>',
 leaf:'<path d="M20 4C10 3 4 8 5 15c7 4 15-1 15-11ZM4 21l10-10"/>'
});
function archIcon(name){return '<svg class="arch-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+archIcons[name]+'</svg>'}
const fieldConnections=[{"id":"local","name":"Lokal I/O","summary":"Direkt signal","desc":"Givare och ställdon ansluts med elektriska signaler till in- och utgångar i eller intill en DUC, PLC eller inbyggd regulator.","example":"Pt1000, 0–10 V, 4–20 mA samt digitala in- och utgångar.","note":"Signaltyp, kabel, mätområde och I/O-modul behöver passa utrustningen."},{"id":"distributed","name":"Distribuerad I/O","summary":"I/O-buss eller nätverk","desc":"Fältutrustningen ansluts med elektriska signaler till separata I/O-moduler. Modulerna kommunicerar sedan med DUC/PLC via en I/O-buss eller ett nätverk.","example":"Pt1000 → RTD-ingång på distribuerad I/O → exempelvis PROFINET eller EtherCAT → PLC.","note":"Givaren behöver inte ha eget kommunikationsprotokoll. Verifiera kompatibilitet, signaltyp, fördröjning och hantering av kommunikationsbortfall."},{"id":"field","name":"Fältkommunikation","summary":"Kommunicerande enheter","desc":"Fältutrustning med kommunikationsgränssnitt utbyter data direkt eller via en gateway med automationsnivån.","example":"En pump med Modbus, en rumsenhet med KNX eller en energimätare med M-Bus.","note":"Protokoll, datapunktstruktur och tillämpliga läs- och skrivfunktioner behöver verifieras."}];
// Read the rendered base URL, which may differ from location.hash under a requirement panel.
let view;
function visualState(hash){
 const [path,query]=/^(#(?:arkitektur|it-ot|granssnitt|samband|exempel)(?:[/?]|$))/.test(hash)?hash.split('?'):[hash];
 const requested=new URLSearchParams(query),current=new URLSearchParams();
 // Befintliga söklänkar till driftexemplen öppnar nu en komponent i bilden.
 if(path==='#arkitektur'&&['driftbilder','energidata'].includes(requested.get('visa'))){
  requested.set('teknik',requested.get('visa'));
  requested.set('visa','teknik');
 }
 if(path==='#arkitektur'&&requested.get('teknik')==='energidata'&&!requested.has('princip'))requested.set('princip','distribuerad');
 function bind(key,ids,render,fallback=0){
  const found=ids.indexOf(requested.get(key));
  if(found>=0)current.set(key,ids[found]);
  if(found>=0||fallback>=0)render(found>=0?found:fallback);
  return i=>{
   const id=ids[i];
   if(!id||current.get(key)===id)return;
   current.set(key,id);
   current.sort();
   pushViewHash(path+'?'+current);
   render(i);
  };
 }
  return {path,bind,clear:key=>current.delete(key),show:requested.get('visa'),hasChoice:requested.has('val')};
}
function pairId(r){return r.slice(0,2).sort().join('.')}

function architectureMarkup(){
 const model=visuals.architecture;
 const protocols=['bacnet','opcua','mqtt','modbus'].map(id=>
  '<button data-protocol="'+id+'" aria-pressed="false">'+esc(id==='mqtt'?'MQTT':protocolById(id).name)+'</button>').join('');
 const layer=(cls,title,slot)=>'<div class="arch-layer '+cls+'"><h2>'+title+'</h2><div data-slot="'+slot+'"></div></div>';
 return '<section class="card architecture">'+
  '<div class="arch-summary" aria-live="polite"></div>'+
  layer('arch-supervisory','<button class="arch-component" data-component="driftbilder" aria-controls="protocol-detail" aria-pressed="false">'+archIcon('monitor')+' Överordnat system · BMS / SCADA</button>','supervision')+
  '<div class="arch-bridge"><span>Kommunikation och integration · exempel</span><div class="arch-methods"><div><strong>Protokoll</strong><div class="arch-fieldprotocols">'+protocols+'</div></div><div><strong>Applikationsgränssnitt</strong><div class="arch-fieldprotocols"><button data-interface="api" aria-pressed="false">API</button></div></div></div></div>'+
  layer('arch-automation',archIcon('cpu')+' Automationsnivå','controllers')+
  '<div class="arch-columns arch-wires" data-slot="connections"></div>'+
  '<div class="arch-field"><h2>Fältnivå</h2><div class="arch-columns" data-slot="devices"></div></div>'+
  '<div class="arch-check"></div><p class="muted">'+esc(model.note)+'</p>'+
  '<details class="arch-options"><summary>Fler anslutningar och protokoll</summary>'+
  '<p>'+esc(model.communication)+'</p><div class="arch-fieldprotocols">'+fieldConnections.map(c=>connectionButton(c.id)).join('')+'</div>'+
  '<p>Exempel på fältkommunikation</p><div class="arch-fieldprotocols">'+fieldProtocolButtons()+'</div></details>'+
  '</section><section class="card protocol-detail" id="protocol-detail" aria-live="polite"><p class="muted">Välj en markerad komponent, ett protokoll eller en anslutning i bilden för att läsa mer.</p></section>';
}
const fieldIds=['modbus','knx','mbus','dali','bacnet'];
function fieldProtocolButtons(selected=''){
 return fieldIds.map(id=>'<button data-field="'+id+'" aria-pressed="'+(id===selected)+'">'+esc(protocolById(id).name)+'</button>').join('');
}
function connectionButton(id){
 const c=fieldConnections.find(item=>item.id===id);
 return '<button data-connection="'+id+'" aria-pressed="false">'+esc(c.name).replace('Fältkommunikation','Fält&shy;kommunikation')+'</button>';
}
function renderPrinciple(diagram,p){
 diagram.dataset.principle=p.id;
 diagram.style.setProperty('--paths',p.paths.length);
 diagram.querySelector('.arch-summary').innerHTML='<h2>'+esc(p.title)+'</h2><p>'+esc(p.summary)+'</p>';
 diagram.querySelector('[data-slot=supervision]').textContent=p.supervision;
 diagram.querySelector('[data-slot=controllers]').innerHTML='<div class="arch-columns">'+p.paths.map(path=>
  '<div class="arch-unit"><strong>'+esc(path.system)+'</strong><span>'+esc(path.controller)+'</span><small>'+esc(path.action)+'</small></div>').join('')+'</div>'+
  (p.exchange?'<div class="arch-exchange"><span aria-hidden="true">→</span> '+esc(p.exchange)+'</div>':'');
 diagram.querySelector('[data-slot=connections]').innerHTML=p.paths.map(path=>
  '<div class="arch-path"><span aria-hidden="true">↕</span>'+connectionButton(path.connection)+
  '<small>'+esc(path.example?'Exempelvis '+path.example:fieldConnections.find(c=>c.id===path.connection).summary)+'</small></div>').join('');
 diagram.querySelector('[data-slot=devices]').innerHTML=p.paths.map(path=>
  '<div class="arch-equipment"><strong class="arch-system">'+esc(path.system)+'</strong>'+path.devices.map(([icon,name,key])=>
   key?'<button class="arch-component" data-component="'+esc(key)+'" aria-controls="protocol-detail" aria-pressed="false">'+archIcon(icon)+esc(name)+'</button>':
    '<div>'+archIcon(icon)+esc(name)+'</div>').join('')+'</div>').join('');
 diagram.querySelector('.arch-check').innerHTML='<h3>Att utreda i projektet</h3><p>'+esc(p.check)+'</p><p class="muted">'+esc(visuals.architecture.operation)+'</p>';
}
function bindArchitecture(){
 const diagram=document.querySelector('.architecture'),detail=document.querySelector('#protocol-detail');
 const prompt=detail.innerHTML;
 const controls='button[data-component],button[data-protocol],button[data-connection],button[data-field],button[data-interface]';
 let active='';
 function markSelection(){
  diagram.querySelectorAll(controls).forEach(b=>b.setAttribute('aria-pressed',String(techId(b)===active)));
  if(active && !diagram.querySelector('[aria-pressed=true]:not(.arch-options *)'))diagram.querySelector('.arch-options').open=true;
 }
 function techId(b){return b.dataset.component||b.dataset.interface||b.dataset.connection||b.dataset.protocol||'field-'+b.dataset.field}
 const model=visuals.architecture,ids=model.principles.map(p=>p.id);
 const picker=document.querySelector('#principle-picker'),buttons=document.querySelectorAll('[data-architecture]');
 const setPrinciple=view.bind('princip',ids,i=>{
  picker.value=ids[i];
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.architecture===ids[i])));
  renderPrinciple(diagram,model.principles[i]);
  markSelection();
 },ids.indexOf(model.initial));
 function choosePrinciple(i){
  if(active==='energidata'&&!model.principles[i].paths.some(path=>path.devices.some(device=>device[2]===active))){
   view.clear('teknik');
   active='';
   detail.innerHTML=prompt;
  }
  setPrinciple(i);
 }
 picker.addEventListener('change',()=>choosePrinciple(ids.indexOf(picker.value)));
 buttons.forEach(b=>b.addEventListener('click',()=>choosePrinciple(ids.indexOf(b.dataset.architecture))));
 const fieldProtocolLinks=(selected='')=>'<div class="arch-fieldprotocols">'+fieldProtocolButtons(selected)+'</div>';
 function select(id,fromField=false){const p=protocolById(id);if(!p)return;document.querySelector('#protocol-detail').innerHTML='<span class="tag status-tech">Teknikval</span><h2>'+esc(p.name)+'</h2><p class="muted">'+esc(p.standard)+'</p><h3>Typisk roll</h3><p>'+esc(p.level)+'</p><h3>Styrkor</h3><p>'+esc(p.strength)+'</p><h3>Begränsningar</h3><p>'+esc(p.limit)+'</p><p><a href="'+esc(p.source)+'">Officiell källa →</a>'+ (byId(id)?' · '+link(byId(id)):'')+'</p>'+publicationMarkup(p)+(fromField?'<p class="muted">Utforska fältkommunikation:</p>'+fieldProtocolLinks(id):'')}
 function selectConnection(id){const c=fieldConnections.find(x=>x.id===id);if(!c)return;detail.innerHTML='<span class="tag status-tech">Teknikval</span><h2>'+esc(c.name)+'</h2><p>'+esc(c.desc)+'</p><h3>Exempel</h3><p>'+esc(c.example)+'</p><p>'+esc(c.note)+'</p><p>Valet är projektspecifikt och kan bli ett avtalskrav.</p>'+(id==='field'?fieldProtocolLinks():'')}
 const techIds=['driftbilder','energidata','api',...Array.from(diagram.querySelectorAll('[data-protocol]'),b=>b.dataset.protocol),
  ...fieldConnections.map(c=>c.id),...fieldIds.map(id=>'field-'+id)];
 const choose=view.bind('teknik',techIds,i=>{
  const id=techIds[i];
  if(id==='energidata'&&!diagram.querySelector('[data-component="energidata"]'))return view.clear('teknik');
  active=id;markSelection();
  if(id==='driftbilder'||id==='energidata'){
   const [title,paragraphs]=visuals.operations[id];
   detail.innerHTML='<h2>'+esc(title)+'</h2>'+paragraphs.map(p=>'<p>'+p+'</p>').join('');
  }
  else if(id==='api')detail.innerHTML='<span class="tag status-tech">Gränssnitt</span><h2>API – applikationsgränssnitt</h2><p>'+esc(model.api)+'</p>';
  else if(id.startsWith('field-'))select(id.slice(6),true);
  else if(fieldConnections.some(c=>c.id===id))selectConnection(id);
  else select(id);
 },-1);
 function handle(e){
  const b=e.target.closest(controls);
  if(!b)return;
  const id=techId(b);
  choose(techIds.indexOf(id));
  if(e.currentTarget===detail)detail.querySelector('[data-field="'+b.dataset.field+'"]')?.focus({preventScroll:true});
  if(e.currentTarget===diagram && detail.getBoundingClientRect().top>window.innerHeight-80){
   detail.scrollIntoView({block:'start'});
   if(!e.detail){detail.tabIndex=-1;detail.focus({preventScroll:true})}
  }
 }
 diagram.addEventListener('click',handle);detail.addEventListener('click',handle);
}
function mobilePicker(id,label,items){return '<label class="mobile-picker" for="'+esc(id)+'">'+esc(label)+'<select id="'+esc(id)+'">'+items.map(([value,name])=>'<option value="'+esc(value)+'">'+esc(name)+'</option>').join('')+'</select></label>'}
function systemIntro(id,title,description){
 return intro('System och teknik',title,'<strong class="system-question">'+esc(visuals.systemQuestions[id])+'</strong> '+description);
}
function subnav(items,current,label='Fördjupning'){return '<nav class="subnav" aria-label="'+esc(label)+'">'+items.map(([id,label])=>'<a href="#'+id+'"'+(id===current?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>'}
function nextStep(id,label){return '<div class="next-step"><span class="muted">Nästa steg</span><a href="#'+id+'">'+label+' →</a></div>'}

const visuals=window.FA.visuals;
function topicLinks(ids){const item=id=>'<a class="viz-topic" href="#krav/'+id+'">'+statusTag(byId(id))+esc(byId(id).name)+'</a>';const main=ids.filter(id=>byId(id).relevance!=='reference'),refs=ids.filter(id=>byId(id).relevance==='reference');return (main.length?'<div class="viz-links">'+main.map(item).join('')+'</div>':'')+(refs.length?'<details'+(!main.length&&!refs.some(id=>byId(id).parentId)?' open':'')+'><summary>Fördjupande referenser ('+refs.length+')</summary><div class="viz-links">'+refs.map(item).join('')+'</div></details>':'')}
function bindPerspective(){
 const diagram=document.querySelector('.architecture'),panel=document.querySelector('#perspective-info'),hint=document.querySelector('#perspective-hint'),buttons=document.querySelectorAll('[data-perspective]');
 const layers=[...diagram.querySelectorAll('.arch-layer'),diagram.querySelector('.arch-field')];const picker=document.querySelector('#perspective-picker');
 function select(id){const p=visuals.perspectives.find(x=>x[0]===id);if(!p)return;diagram.dataset.perspective=id;picker.value=id;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.perspective===id)));layers.forEach((layer,i)=>{let note=layer.querySelector('.viz-annotation');if(!note){note=document.createElement('p');note.className='viz-annotation';layer.appendChild(note)}note.textContent=p[2][i];note.hidden=!p[2][i]});const isSystem=id==='system';
  document.querySelector('#selected-perspective').textContent=isSystem?'':' · '+p[1];
  if(!isSystem)picker.closest('details').open=true;
  panel.hidden=isSystem;hint.hidden=isSystem;panel.innerHTML=isSystem?'':'<p>'+esc(p[4])+'</p>'+topicLinks(p[3])}
 const ids=visuals.perspectives.map(p=>p[0]);
 const choose=view.bind('perspektiv',ids,i=>select(ids[i]),ids.indexOf('system'));
 buttons.forEach(b=>b.addEventListener('click',()=>choose(ids.indexOf(b.dataset.perspective))));
 picker.addEventListener('change',()=>choose(ids.indexOf(picker.value)));
}
function perspectiveControls(){return '<section class="card viz-controls"><h2 class="arch-control-title">Exempel på systemuppbyggnad</h2>'+mobilePicker('principle-picker','Exempel på systemuppbyggnad',visuals.architecture.principles.map(p=>[p.id,p.title]))+'<div class="viz-choices desktop-choices example-choices">'+visuals.architecture.principles.map(p=>'<button data-architecture="'+p.id+'" aria-pressed="false">'+esc(p.title)+'</button>').join('')+'</div><details class="perspective-options"><summary>Hur påverkar kraven systemet?<span id="selected-perspective"></span></summary>'+mobilePicker('perspective-picker','Kravperspektiv',visuals.perspectives.map(p=>[p[0],p[1]]))+'<div class="viz-choices desktop-choices">'+visuals.perspectives.map(p=>'<button data-perspective="'+p[0]+'" aria-pressed="false">'+esc(p[1])+'</button>').join('')+'</div></details></section>'}
const contextGuides=[
 ['samband/par','Enskilda samband','Hur påverkar regelverk, standarder och beställarkrav varandra?'],
 ['samband/beroenden','Funktionella beroenden','Hur kan en felaktig signal påverka temperaturen i ett rum?']
];
let mapChoice;
try{mapChoice=sessionStorage.getItem('fa-map-choice')}catch{}
function mapReturn(){
 const selected=visuals.map.some(item=>item.at(-1)===mapChoice);
 return '<a href="#samband'+(selected?'?val='+encodeURIComponent(mapChoice):'')+'">← Tillbaka till kravkartan</a>';
}
function contextTabs(current){
 const life=current==='livscykel'||current==='roller';
 const active=life?'samband/livscykel':current==='exempel'?'exempel':'samband';
 const tabs=subnav([['samband','Kravkarta'],['samband/livscykel','Livscykel och ansvar'],['exempel','Praktiska exempel']],active,'Samband och tillämpning');
 if(life)return tabs+subnav([['samband/livscykel','Faser'],['samband/roller','Roller och ansvar']],'samband/'+current);
 if(current==='par'||current==='beroenden')return tabs+'<div class="breadcrumb">'+mapReturn()+'</div>';
 return tabs;
}
function contextHeader(current,title,desc){return contextTabs(current)+intro('Samband och tillämpning',title,desc)}
function contextPicker(items,label,render,ordered=false){
 const buttons=mobilePicker('context-picker',label,items.map((item,i)=>[i,item[0]]))+'<div class="viz-choices desktop-choices '+(ordered?'viz-timeline':'')+'" aria-label="'+esc(label)+'">'+items.map((item,i)=>'<button data-viz-index="'+i+'" aria-pressed="false">'+(ordered?'<span class="num">'+(i+1)+'</span>':'')+esc(item[0])+'</button>').join('')+'</div>';
 main.insertAdjacentHTML('beforeend','<section class="card viz-controls">'+buttons+'</section><section class="card viz-result" id="viz-result" aria-live="polite"></section>');
 const nodes=document.querySelectorAll('[data-viz-index]'),result=document.querySelector('#viz-result'),picker=document.querySelector('#context-picker');
 function select(i){if(!items[i])return;picker.value=String(i);nodes.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.vizIndex===i)));result.innerHTML=render(items[i])}
 const ids=items.map(item=>item.at(-1));
 const isMap=items===visuals.map;
 const fallback=isMap&&!view.hasChoice?Math.max(0,ids.indexOf(mapChoice)):0;
 const choose=view.bind('val',ids,i=>{
  if(isMap){
   mapChoice=ids[i];
   try{sessionStorage.setItem('fa-map-choice',mapChoice)}catch{}
  }
  select(i);
 },fallback);
 nodes.forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.vizIndex)));
 picker.addEventListener('change',()=>choose(+picker.value));
}
function requirementMap(){
 main.innerHTML=contextHeader('karta','Kravkarta','Utforska hur flera regelverk, standarder och beställarkrav kan samverka i samma installation. Börja med ett kravområde, läs sambandet och välj en kravkälla för fördjupning.');
 contextPicker(visuals.map,'Kravområden',x=>'<h2>'+esc(x[0])+'</h2><p>'+esc(x[3])+'</p><div class="viz-map"><div class="choice-node"><h3>Kravkällor</h3>'+topicLinks(x[1])+'</div><div class="viz-arrow"><span aria-hidden="true">↓</span> Möjliga stödjande metoder</div><div class="choice-node"><h3>Standarder och teknikval</h3>'+topicLinks(x[2])+'</div></div>'+(x[0]==='Verksamhets- och beställarkrav'?'<h3>Från kravbild till verifierad leverans</h3><div class="viz-flow"><div class="choice-node">Tillämpliga regler, standarder och beställarbehov</div><div class="viz-arrow" aria-hidden="true">↓</div><div class="choice-node">Projektspecifika handlingar med stöd av <a href="#krav/ama">AMA och RA</a></div><div class="viz-arrow" aria-hidden="true">↓</div><div class="choice-node">Upphandling och kontrakt</div><div class="viz-arrow" aria-hidden="true">↓</div><div class="choice-node">Genomförande och verifiering</div></div><p class="muted">Processmodell, inte juridisk rangordning.</p>':'')+'<p class="muted">Välj stödjande metoder utifrån tillämpliga krav och systembehov. <a href="#exempel">Se praktiska scenarier →</a></p>');
 main.insertAdjacentHTML('beforeend','<section class="section context-more"><h2>Fördjupa dig i sambanden</h2><div class="grid">'+
  contextGuides.map(([id,title,question],i)=>'<a class="card topic" href="#'+id+'"><span class="num">0'+(i+1)+'</span><h3>'+title+'</h3><p>'+question+'</p></a>').join('')+
  '</div></section>');
}
function ventilationPhase(id){
 const [roleId,example]=visuals.ventilationPhases[id];
 const role=visuals.roles.find(r=>r.at(-1)===roleId);
 return '<div class="phase-example"><h3>Exempel · ventilation i skolan</h3><p>'+esc(example)+'</p><a href="#samband/roller?val='+roleId+'">Exempel på medverkande roll · '+esc(role[0])+' →</a></div>';
}
function lifecycle(){
 main.innerHTML=contextHeader('livscykel','Anläggningens livscykel','Välj en fas. Krav kan beröra flera faser och behöver följas upp under hela livscykeln.');
 contextPicker(visuals.life,'Livscykelns faser',x=>'<h2>'+esc(x[0])+'</h2><h3>Fråga att besvara</h3><p>'+esc(x[1])+'</p>'+ventilationPhase(x.at(-1))+'<h3>Exempel på underlag och verifiering</h3><p>'+esc(x[2])+'</p><h3>Relevanta kravkällor</h3>'+topicLinks(x[3]),true);
 main.insertAdjacentHTML('beforeend',informationMarkup(visuals.ownership));
}
function responsibilities(){
 main.innerHTML=contextHeader('roller','Ansvar och samverkan','Välj en roll för att utforska uppgifter, samverkan och relevanta krav. Rollerna är exempel, inte juridiskt fastställda ansvar.');
 contextPicker(visuals.roles,'Roller',x=>'<h2>'+esc(x[0])+'</h2><h3>Typiska uppgifter</h3><p>'+esc(x[1])+'</p><div class="viz-arrow"><span aria-hidden="true">↕</span> Samverkar med</div><div class="choice-node">'+esc(x[2])+'</div><h3>Exempel på underlag</h3><p>'+esc(x[3])+'</p><h3>Berörda kravkällor</h3>'+topicLinks(x[4])+'<p class="muted">Rollerna beskriver typiska funktioner; samma aktör kan ha flera roller. Ansvar avgörs av lag, faktisk aktörsroll, entreprenadform och kontrakt. Avtal kan inte upphäva lagstadgade skyldigheter.</p>');
}
function dependencies(){
 main.innerHTML=contextHeader('beroenden','Vad händer när styrningen inte fungerar?','I det här exemplet ska ett rum hålla 21 °C. Välj en situation och följ vad som händer med värmen.');
 contextPicker(visuals.dependencies,'Driftsituation',x=>'<h2>'+esc(x[0])+'</h2><div class="viz-flow">'+x[1].map((s,i)=>'<div class="choice-node">'+esc(s)+'</div>'+(i<x[1].length-1?'<div class="viz-arrow" aria-hidden="true">↓</div>':'')).join('')+'</div><p>'+esc(x[2])+'</p><h3>Relevanta kravkällor</h3>'+topicLinks(x[3])+'<p class="muted">Illustrativa konsekvenser; faktiskt beteende beror på anläggningens konstruktion och skydd.</p>');
}

function operationsExample(key){
 const [title,paragraphs]=visuals.operations[key];
 return '<details class="card section" data-example="'+key+'"><summary>'+esc(title)+'</summary>'+paragraphs.map(p=>'<p>'+p+'</p>').join('')+'</details>';
}
function architecture(){
 main.innerHTML=subnav([['arkitektur','Systemarkitektur'],['granssnitt','Systemgränser'],['teknik','Teknikalternativ'],['it-ot','IT, OT och systemmiljöer'],['radighet','Livscykel och rådighet']],'arkitektur')+systemIntro('arkitektur','Systemarkitektur och kommunikation','Börja med att se var styrningen sker. Jämför sedan lösningarna eller visa hur ett krav kan påverka den valda lösningen.')+perspectiveControls()+architectureMarkup()+'<section class="card protocol-detail" id="perspective-info" aria-live="polite" hidden></section><p class="muted" id="perspective-hint" hidden>Markeringar visar möjliga beröringspunkter, inte fastställd juridisk tillämplighet.</p>'+opennessMarkup(visuals.ownership)+nextStep('granssnitt','Utforska systemgränser');bindArchitecture();bindPerspective();
}
function interfaces(){
 main.innerHTML=subnav([['arkitektur','Systemarkitektur'],['granssnitt','Systemgränser'],['teknik','Teknikalternativ'],['it-ot','IT, OT och systemmiljöer'],['radighet','Livscykel och rådighet']],'granssnitt')+systemIntro('granssnitt','Gränssnitt mot andra teknikdiscipliner','Välj en disciplin för att se hur direkt styrning, integration och samordning kan ingå i fastighetsautomation.');
 main.insertAdjacentHTML('beforeend','<p>'+esc(visuals.ownership.intro)+' <a href="#radighet">Utforska livscykel och teknisk rådighet →</a></p>');
 contextPicker(visuals.interfaces,'Teknikdisciplin',x=>'<h2>'+esc(x[0])+'</h2><div class="viz-map"><div class="choice-node"><h3>Fastighetsautomation</h3><p>'+esc(x[1])+'</p></div><div class="viz-arrow"><span aria-hidden="true">↕</span> Projekterat gränssnitt och informationsutbyte</div><div class="choice-node"><h3>'+esc(x[0])+'</h3><p>'+esc(x[2])+'</p></div></div><h3>Systemgräns och ansvar</h3><p>'+esc(x[3])+'</p><h3>Samordnad verifiering</h3><p>'+esc(x[4])+'</p><h3>Relevanta kravkällor</h3>'+topicLinks(x[5])+'<p class="muted">Pilen visar samverkan, inte en föreskriven signalriktning. Exempel och ansvar anpassas till projekteringen.</p>');
}
function ownershipCards(items){return '<div class="grid">'+items.map(([title,desc])=>'<div class="card"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></div>').join('')+'</div>'}
function opennessMarkup(x){return '<section class="section"><h2>Fem dimensioner av öppenhet</h2><p>Egenskaperna behöver bedömas var för sig.</p>'+ownershipCards(x.openness)+'<p><a href="#radighet">Livscykel och teknisk rådighet →</a></p></section>'}
function cycleMarkup(x){return '<div class="cycle-chart"><div class="cycle-axis"><span>Installation</span><span>Framtid →</span></div>'+x.cycles.map(([title,n])=>'<div class="cycle-row"><span>'+esc(title)+'</span><div class="cycle-track" aria-label="'+esc(title)+': '+n+' illustrativa perioder">'+Array.from({length:n},()=>'<span aria-hidden="true"></span>').join('')+'</div></div>').join('')+'</div><p class="muted">'+esc(x.cycleNote)+'</p>'}
function changeMarkup(x){const c=x.change;return '<section class="card"><h2>Från förändrade krav till anpassning</h2>'+ownershipCards(c.drivers)+'<div class="viz-arrow" aria-hidden="true">↓</div><div class="choice-node">'+esc(c.assessment)+'</div><div class="viz-arrow" aria-hidden="true">↓</div><div class="grid">'+c.options.map(o=>'<div class="choice-node">'+esc(o)+'</div>').join('')+'</div><div class="viz-arrow" aria-hidden="true">↓</div><div class="choice-node">'+esc(c.result)+'</div></section>'}
function informationMarkup(x){return '<section class="section"><h2>Förvalta anläggning och information tillsammans</h2>'+ownershipCards(x.information)+'<p>Håll program, konfiguration och dokumentation synkroniserade vid varje förändring. <a href="#radighet">Läs om teknisk rådighet →</a></p></section>'}
function portfolioMarkup(x){return '<section class="card"><h2>Från enskild installation till fastighetsbestånd</h2><p>Jämför alternativen utifrån organisationens gemensamma förvaltningsbehov.</p><div class="portfolio-grid"><strong>Enskild installation</strong><strong>Fastighetsbestånd</strong>'+x.portfolio.map(([a,b])=>'<div>'+esc(a)+'</div><div>'+esc(b)+'</div>').join('')+'</div><p><a href="#krav/lou">Offentlig upphandling →</a></p></section>'}
function ownership(){
 const x=visuals.ownership;
 main.innerHTML=subnav([['arkitektur','Systemarkitektur'],['granssnitt','Systemgränser'],['teknik','Teknikalternativ'],['it-ot','IT, OT och systemmiljöer'],['radighet','Livscykel och rådighet']],'radighet')+systemIntro('radighet','Livscykel och teknisk rådighet',esc(x.intro))+'<section class="card"><h2>Interoperabilitet och rådighet</h2><p>'+esc(x.distinction)+'</p></section><section class="section"><h2>Två exempel på hur styrningen kan levereras</h2><div class="grid">'+x.models.map(m=>'<div class="card"><h3>'+esc(m.title)+'</h3><div class="viz-flow">'+m.layers.map((l,i)=>'<div class="choice-node">'+esc(l)+'</div>'+(i<m.layers.length-1?'<div class="viz-arrow" aria-hidden="true">↕</div>':'')).join('')+'</div><p>'+esc(m.note)+'</p></div>').join('')+'</div><p class="muted">Principerna kan kombineras. Rådighet följer avtal och faktiska förutsättningar, inte enbart arkitekturen.</p></section><section class="card"><h2>'+esc(x.example.title)+'</h2><p>'+esc(x.example.intro)+'</p>'+cycleMarkup(x)+'<div class="viz-flow">'+x.example.steps.map(([title,desc],i)=>'<div class="choice-node"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></div>'+(i<x.example.steps.length-1?'<div class="viz-arrow" aria-hidden="true">↓</div>':'')).join('')+'</div><p class="muted">'+esc(x.example.note)+'</p></section>'+changeMarkup(x)+'<section class="section"><h2>Vad behöver beställaren kunna kravställa?</h2><div class="grid">'+x.dimensions.map(([title,desc])=>'<div class="card"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></div>').join('')+'</div></section><section class="section"><h2>Verifierbar teknisk rådighet</h2><p>Exempel på kontroller vid överlämning utifrån avtalade behov.</p>'+ownershipCards(x.checks)+'</section>'+portfolioMarkup(x)+'<p><a href="#exempel/radighet-aggregat">Tillämpa perspektiven: jämför två ventilationsaggregat →</a></p><section class="card"><h2>Relevanta krav och stödjande metoder</h2>'+topicLinks(x.topicIds)+publicationMarkup(x)+x.sources.map(([title,desc,url])=>'<h3><a href="'+esc(url)+'">'+esc(title)+'</a></h3><p>'+esc(desc)+'</p>').join('')+'<p class="muted">'+esc(x.note)+'</p></section>';
}
function cloudModeMarkup(x,m){
 const node=(cls,title,description)=>'<div class="choice-node '+cls+'"><h3>'+esc(title)+'</h3><p>'+esc(description)+'</p></div>';
 return '<h2>'+esc(m.title)+'</h2><div class="cloud-diagram">'+
 '<div class="cloud-peer">'+node('cloud-external',m.external,'Extern tjänst / internet')+'<div class="cloud-arrow"><span aria-hidden="true">'+esc(m.arrow)+'</span>'+esc(m.flow)+'</div></div>'+
 '<div class="cloud-peer">'+node('cloud-it','IT-nät','Verksamhetssystem och arbetsstationer')+'<div class="cloud-arrow"><span aria-hidden="true">↕</span>Separat, behovsstyrt IT-utbyte</div></div>'+
 node('cloud-boundary','Kontrollerad nätverksgräns',x.boundary)+
 '<div class="cloud-down"><span aria-hidden="true">↕</span> Avgränsade trafikflöden och behörigheter</div>'+
 '<div class="cloud-ot"><h3>OT-nät</h3><div class="choice-node"><strong>BMS</strong> – övervakning och manövrering</div><div class="viz-arrow" aria-hidden="true">↕</div><div class="choice-node"><strong>DUC / PLC</strong> – lokal styrning</div><div class="viz-arrow" aria-hidden="true">↕</div><div class="choice-node">Givare och teknisk utrustning</div></div></div>'+
 '<p class="muted">'+esc(x.note)+'</p><h3>Vem initierar anslutningen?</h3><p>'+esc(m.initiation)+'</p><h3>Vilken påverkan är tillåten?</h3><p>'+esc(m.authorization)+'</p><h3>Vad händer vid bortfall?</h3><p>'+esc(m.failure)+'</p><h3>Vad behöver verifieras?</h3><p>'+esc(m.verify)+'</p><h3>Relevanta kravområden att utreda</h3>'+topicLinks(m.topicIds);
}
function cloudArchitectureMarkup(x){
 const path=a=>'<div class="cloud-path" aria-label="Principiell kommunikationsväg">'+a.path.map(([node,edge])=>'<div class="choice-node">'+esc(node)+'</div>'+(edge?'<div class="cloud-path-edge">'+esc(edge)+'</div>':'')).join('')+'</div>';
 return '<section class="section"><h2>Olika sätt att ansluta – vad förändras?</h2><p>'+esc(x.architectureIntro)+'</p>'+x.architectures.map(a=>'<details class="card cloud-case"><summary>'+esc(a.title)+'</summary><p>'+esc(a.summary)+'</p><div class="cloud-case-layout">'+path(a)+'<div><h3>Vad kan nås?</h3><p>'+esc(a.reach)+'</p><h3>Om en enhet tas över</h3><p>'+esc(a.risk)+'</p><h3>Vad behöver kontrolleras?</h3><p>'+esc(a.check)+'</p></div></div></details>').join('')+'<p class="muted">'+esc(x.architectureNote)+'</p><details class="card"><summary>Begrepp – enkla förklaringar</summary>'+x.terms.map(([term,desc])=>'<h3>'+esc(term)+'</h3><p>'+esc(desc)+'</p>').join('')+'</details></section><details class="card section"><summary>Fördjupning om åtkomst och ansvar</summary><ol>'+x.questions.map(q=>'<li>'+esc(q)+'</li>').join('')+'</ol><p>Relevanta kravområden att utreda:</p>'+topicLinks(['iec62443','nis2','iso27001','cer','bestallarkrav','contract'])+'</details>';
}
function cloudPage(){
 const x=visuals.cloud;
 main.innerHTML=subnav([['arkitektur','Systemarkitektur'],['granssnitt','Systemgränser'],['teknik','Teknikalternativ'],['it-ot','IT, OT och systemmiljöer'],['radighet','Livscykel och rådighet']],'it-ot')+systemIntro('it-ot',x.title,esc(x.intro))+
 '<section class="card ot-guide"><h2>Fem frågor om skolans ventilation</h2><ol>'+
 visuals.ventilationQuestions.map(([q,answer])=>'<li><strong>'+esc(q)+'</strong> '+esc(answer)+'</li>').join('')+'</ol></section>'+
 '<section class="card system-environment"><h2>Systemmiljöns uppbyggnad</h2><p>'+esc(x.environmentIntro)+'</p><h3>Var kan analys och optimering köras?</h3><div class="placement-options" role="group" aria-label="Placering av funktioner">'+x.placements.map(p=>'<button type="button" data-placement="'+esc(p[0])+'" aria-pressed="false">'+esc(p[1])+'</button>').join('')+'</div><div id="placement-result" aria-live="polite"></div></section><section class="section"><h2>Kommunikationsbehov</h2><p>När miljöerna behöver samverka kan informationsutbytet ha olika syften.</p></section>';
 bindPlacement(x);
 contextPicker(x.modes.map(m=>[m.title,m,m.id]),'Kommunikationsbehov',item=>cloudModeMarkup(x,item[1]));
 main.insertAdjacentHTML('beforeend','<section class="card section"><h2>Anslutning och informationsflöde är olika saker</h2><p>'+esc(x.principle)+'</p></section>');
 main.insertAdjacentHTML('beforeend',operationsExample('behorighet')+cloudArchitectureMarkup(x)+'<section class="card section"><h2>Fördjupning och tillämpning</h2><p>Kontrollera först om lagen gäller för verksamheten. Standarden ger metodstöd.</p>'+x.sources.map(([label,url])=>'<p><a href="'+esc(url)+'">'+esc(label)+'</a></p>').join('')+'<p><a href="#exempel/molnoptimering">Tillämpa perspektiven: anslut en molntjänst →</a></p></section>');
}
function placementMarkup(x,p){
 const icons={cloud:'cloud',it:'monitor',server:'server',network:'network',ot:'cpu',edge:'cpu'};
 const tile=(icon,label)=>'<div class="system-tile">'+archIcon(icon)+'<span>'+esc(label)+'</span></div>';
 const functions=id=>x.placementFunctions.map((f,i)=>p[2][i]===id?tile(['leaf','chart','cpu'][i],f):'').join('');
 const zone=(id,extra='')=>{
  const e=x.environments.find(v=>v[0]===id);
  const tiles=(id==='ot'||(id==='cloud'&&!p[2].includes('cloud'))?[]:e[3]||[]).map(f=>tile(icons[id],f)).join('')+functions(id);
  return '<div class="system-zone zone-'+id+'"><div class="system-zone-heading">'+archIcon(icons[id])+'<h3>'+esc(e[1])+'</h3></div><p>'+esc(e[2])+'</p>'+(tiles?'<div class="system-tiles">'+tiles+'</div>':id==='cloud'?'<p class="muted">Inga illustrerade analysfunktioner i molnet.</p>':'')+extra+'</div>';
 };
 const connector=label=>'<div class="system-connector"><span aria-hidden="true">↕</span>'+esc(label)+'</div>';
 const ot='<div class="system-ot-stack">'+tile('monitor','Överordnad nivå – BMS / SCADA')+connector('OT-nätverk')+'<div class="system-tiles">'+tile('cpu','DUC / PLC')+tile('cpu','Utrustning med inbyggd styrning')+'</div>'+connector('Fältkommunikation och I/O')+'<div class="system-tiles">'+tile('thermometer','Givare')+tile('fan','Ventilation')+tile('valve','Värme och kyla')+tile('gauge','Mätare')+'</div></div>';
 return '<div class="system-visual">'+zone('cloud')+'<div class="system-boundary-label">Externa kommunikationsvägar – vid behov</div><div class="system-estate"><div class="system-zone-heading">'+archIcon('building')+'<h3>Fastighetsägarens interna miljö</h3></div><div class="system-pair">'+zone('it')+zone('server')+'</div>'+zone('network')+zone('ot',ot)+zone('edge')+'</div><div class="system-placement-note"><strong>'+esc(p[1])+'</strong><p>'+esc(p[3])+'</p></div><p class="muted">'+esc(x.placementNote)+'</p></div>';
}
function bindPlacement(x){
 const buttons=[...document.querySelectorAll('[data-placement]')],target=document.querySelector('#placement-result');
 function select(id){const p=x.placements.find(v=>v[0]===id);if(!p)return;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.placement===id)));target.innerHTML=placementMarkup(x,p)}
 const ids=x.placements.map(p=>p[0]);
 const choose=view.bind('placering',ids,i=>select(ids[i]));
 buttons.forEach(b=>b.addEventListener('click',()=>choose(ids.indexOf(b.dataset.placement))));
}
function communicationGuide(){
 const x=visuals.communication;
 return '<section class="card section"><h2>Från givare till energitjänst</h2><p>'+esc(x.example)+'</p>'+
  '<details><summary>Fem begrepp som förklarar informationsutbytet</summary>'+x.concepts.map(([title,text])=>'<h3>'+esc(title)+'</h3><p>'+esc(text)+'</p>').join('')+'</details></section>';
}
function integrationOptions(){
 return '<section class="section"><h2>Andra sätt att integrera system</h2><p>Alternativen kan kombineras. Jämför dem utifrån samma krav på funktion, drift och förvaltning.</p><div class="grid">'+
  visuals.communication.alternatives.map(([title,text,id])=>'<div class="card"><h3>'+esc(title)+'</h3><p>'+esc(text)+'</p>'+(id?'<a href="#arkitektur?princip=integration&amp;teknik='+id+'">Visa '+(id==='api'?'API':'Modbus')+' i systembilden →</a>':'')+'</div>').join('')+'</div></section>';
}
function technology(){
 const rows=[['Arkitektur','Objekt och tjänster','Klient/server och PubSub','Brokerbaserad PubSub'],['Informationsmodell','Fastighetsspecifika objekt','Flexibel modell; domänmodell behövs','Sparkplug-mätvärden; domänmodell behövs'],['Läsning och styrning','Objekt och skrivtjänster','Variabler och metoder','Meddelanden och kommandon; kvittenslogik behövs'],['Larm och kvittering','Standardiserade tjänster','Alarms & Conditions','Kompletterande applikationsfunktion'],['Historik','Standardiserade trendobjekt','Historical Access','Kompletterande lagring och åtkomst'],['Tidkanaler','Schedule och Calendar','Scheduler enligt IEC 62541-24','Kompletterande funktion'],['Säkerhet','BACnet/SC eller riskbaserade nätåtgärder','Säkerhetsprofiler, certifikat och rättigheter','TLS, brokerbehörigheter och applikationsskydd'],['Verifiering','Produktprofil, PICS och funktionstest','Profiler, modeller och funktionstest','Topic/payload, sessionsstatus och funktionstest']];
 main.innerHTML=subnav([['arkitektur','Systemarkitektur'],['granssnitt','Systemgränser'],['teknik','Teknikalternativ'],['it-ot','IT, OT och systemmiljöer'],['radighet','Livscykel och rådighet']],'teknik')+systemIntro('teknik','Teknikalternativ för systemkommunikation','Utforska exempel på kommunikationsalternativ utifrån funktion, kompatibilitet och systembehov.')+communicationGuide()+'<section class="card"><h2>Från behov till verifierat teknikval</h2><div class="choice-flow"><div class="choice-node"><span class="tag status-directive">EU-direktiv – genomförs nationellt</span><h3>EPBD – interoperabilitet</h3><p>Samverkan mellan tekniker och fabrikat där krav på interoperabilitet är tillämpliga.</p><a href="#krav/epbd">Läs om EPBD →</a></div><div class="arch-arrow" aria-hidden="true">↓</div><div class="grid">'+['bacnet','opcua','mqtt'].map(id=>'<a class="card topic" href="#krav/'+id+'"><span class="tag status-tech">Teknikval</span><h3>'+esc(protocolById(id).name)+'</h3><p>'+esc(protocolById(id).standard)+'</p></a>').join('')+'</div><p class="muted">Exempel på lösningar. Utred även andra relevanta tekniker eller kombinationer mot samma krav.</p><div class="arch-arrow" aria-hidden="true">↓</div><div class="choice-node"><span class="tag status-contract">Projektspecifika krav</span><h3>Funktion, kompatibilitet och säkerhet</h3><p>Avtala och prova objekt, larm, historik, skrivning, avbrott och interoperabilitet. Strukturera tekniska beskrivningar med stöd av <a href="#krav/ama">AMA och RA</a> där det är relevant.</p></div></div></section><section class="section"><h2>Tre exempel på protokoll och deras funktioner</h2><p class="muted table-scroll-hint" id="table-scroll-hint">Dra tabellen i sidled för att jämföra alla alternativ.</p><div class="table-wrap" aria-describedby="table-scroll-hint" tabindex="0" role="region" aria-label="Jämförelse mellan kommunikationsprotokoll"><table class="comparison"><thead><tr><th>Funktion</th><th>BACnet</th><th>OPC UA</th><th>MQTT + Sparkplug B</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="muted">Verifiera vilka funktioner respektive produkt stöder. Sparkplug ger en gemensam meddelandestruktur som kan kompletteras med en fastighetsmodell. Jämförelsen visar exempel, inte alla möjliga lösningar. Bedöm hela lösningens funktion, säkerhet, robusthet, rådighet och livscykelkostnad.</p></section>'+integrationOptions()+'<section class="card"><h2>Fördjupning om teknikval</h2><p>Specifikationerna beskriver möjliga funktioner. Projektets krav avgör vad som behöver stödjas och provas.</p><p><a href="#krav/bacnet">BACnet</a> · <a href="#krav/opcua">OPC UA</a> · <a href="#krav/mqtt">MQTT och Sparkplug</a></p></section>';
}

const intro=(label,title,desc)=>'<p class="eyebrow">'+label+'</p><h1>'+title+'</h1><p class="muted">'+desc+'</p>';
const disclaimerShort="Materialet och AI-svar som bygger på det är vägledning. Kontrollera gällande källor och projektets handlingar före beslut. Dokumentgranskning ersätter inte sakkunnig bedömning, besiktning eller funktionsprov.";
const disclaimerUrl="https://github.com/davidsenseit/fastighetsautomation/blob/main/DISCLAIMER.md";
function disclaimerNotice(){return '<p>'+esc(disclaimerShort)+' <a href="'+esc(disclaimerUrl)+'">Läs hela ansvarsfriskrivningen</a>.</p>'}
function homeSystemMarkup(){
 const layer=(icon,level,title,description,extra='')=>'<div class="card home-system-layer"><div class="home-system-heading">'+archIcon(icon)+'<div><p class="muted home-system-level">'+level+'</p><h3>'+title+'</h3><p>'+description+'</p></div></div>'+extra+'</div>';
 const between=label=>'<div class="home-system-link"><span aria-hidden="true">↕</span><span>'+label+'</span></div>';
 const devices='<div class="home-system-devices">'+[['thermometer','Givare'],['fan','Fläktar'],['valve','Ventiler'],['bulb','Belysning']].map(([icon,label])=>'<div>'+archIcon(icon)+'<span>'+label+'</span></div>').join('')+'</div>';
 return '<section class="home-architecture home-system" aria-labelledby="home-system-title"><h2 id="home-system-title">Fastighetsautomationens tre nivåer</h2><div class="home-system-stack">'+
 layer('server','Överordnad nivå – vanligtvis på en server','BMS – Övervakning och manövrering','Här får driftpersonalen en samlad bild av byggnadens tekniska system, kan följa larm och mätvärden samt ändra inställningar.')+
 between('Nätverk – information och kommandon mellan systemen')+
 layer('cpu','Automationsnivå – vanligtvis i apparatskåp','DUC / PLC – Lokal styrning','Programmerbara styrenheter som läser mätvärden och automatiskt styr och reglerar till exempel värme, ventilation och kyla.')+
 between('Elektriska signaler eller digital kommunikation')+
 layer('gauge','Fältnivå – ute i byggnaden','Givare och teknisk utrustning','Givare mäter vad som händer. Fläktar, ventiler och annan styrd utrustning påverkar byggnadens funktion och inomhusmiljö.',devices)+
 '</div><p class="muted home-system-caption">Förenklad systembild. Placering, kommunikation och funktioner kan variera.</p><p>Ett ventilationsaggregat med egen styrning kan kommunicera <a href="#arkitektur?princip=integrerad">direkt med BMS</a> eller <a href="#arkitektur?princip=kombinerad">via en DUC/PLC</a>.</p><p><a href="#arkitektur">Fördjupa dig i system och teknik →</a></p></section>';
}
function overview(){
 main.innerHTML='<div class="hero home-hero"><p class="eyebrow">Från regelverk till verklig funktion</p><h1>Förstå kravbilden inom fastighetsautomation</h1><p>Fastighetsautomation gör att till exempel värme och ventilation kan anpassas efter hur en byggnad används. Här ser du hur svenska regler, standarder och beställarens behov påverkar lösningen.</p><p>För dig som beställer, leder, projekterar eller förvaltar byggprojekt och tekniska system. Du kan börja utan förkunskaper i fastighetsautomation och gå vidare till exempel och officiella källor.</p></div>'+homeSystemMarkup()+principles()+'<section class="section"><h2>Utforska vidare</h2><p>Välj den fråga som ligger närmast din uppgift.</p><div class="grid">'+[['samband','01','Samband och tillämpning','Vad behöver vi tänka på inför upphandling och under drift?'],['arkitektur','02','System och teknik','Vilka delar kan vi byta när styrningen behöver moderniseras?'],['bibliotek','03','Regelverk och standarder','Sök bland krav, tekniska förklaringar och praktiska exempel. Följ länkarna till officiella källor.']].map(([id,n,h,p])=>'<a class="card topic" href="#'+id+'"><span class="num">'+n+'</span><h3 style="margin-top:12px">'+h+'</h3><p>'+p+'</p></a>').join('')+'</div><p>Vill du fördjupa en fråga eller resonera kring egna handlingar? <a href="#ai">Använd kunskapsunderlaget med din egen AI →</a></p></section><details class="card"><summary>Vad är det som regleras?</summary><div class="grid section">'+[...new Set(topics.map(t=>t.target))].map(x=>'<a class="card topic" href="#bibliotek/'+encodeURIComponent(x)+'"><h3>'+esc(x)+'</h3><p>'+topics.filter(t=>t.target===x&&t.relevance!=='reference').map(t=>esc(t.name)).join(' · ')+'</p></a>').join('')+'</div></details><div class="notice">'+disclaimerNotice()+'<a href="#om">Om innehållet och hur du kan bidra</a></div>';
}
function searchText(value){
 if(value && typeof value==='object')return Object.values(value).map(searchText).join(' ');
 return String(value??'').toLocaleLowerCase('sv');
}
function learningIndex(){
 const rows=[];
 function add(group,title,href,content){
  const words=searchText([title,content]).replace(/<[^>]*>/g,' ');
  rows.push({group,title,href,words});
 }
 const routes={driftbilder:'arkitektur',energidata:'arkitektur',behorighet:'it-ot',betjaning:'exempel'};
 for(const [key,route] of Object.entries(routes)){
  const [title,text]=visuals.operations[key];
  add('Förklaringar',title,'#'+route+'?visa='+key,text);
 }
 for(const [phase,,,,id] of visuals.life){
  add('Livscykel',phase+' · ventilation','#samband/livscykel?val='+id+'&visa=fas',visuals.ventilationPhases[id][1]);
 }
 add('System och teknik','Fem frågor om skolans ventilation','#it-ot?visa=fragor',visuals.ventilationQuestions);
 for(const c of cases){
  const alias=c.id==='nytt-luftbehandlingsaggregat'?'ventilationsaggregat':'';
  add('Praktiska scenarier',c.title,'#exempel/'+c.id+'?visa=fall',[alias,c.intro]);
 }
 for(const p of visuals.architecture.principles){
  add('System och teknik',p.title,'#arkitektur?princip='+p.id+'&visa=system',[p.summary,p.check]);
 }
 for(const p of protocols){
  const id=['knx','mbus','dali'].includes(p.id)?'field-'+p.id:p.id;
  add('System och teknik',p.name,'#arkitektur?princip=integration&teknik='+id+'&visa=teknik',[p.standard,p.strength,p.limit,p.level]);
 }
 for(const c of [...fieldConnections,{id:'api',name:'API – applikationsgränssnitt',desc:visuals.architecture.api}]){
  add('System och teknik',c.name,'#arkitektur?princip=integration&teknik='+c.id+'&visa=teknik',[c.desc,c.example,c.note]);
 }
 return rows;
}
function learningMarkup(hits){
 return [...new Set(hits.map(h=>h.group))].map(group=>{
  const items=hits.filter(h=>h.group===group);
  return '<section class="section"><h2>'+esc(group)+' ('+items.length+')</h2><ul class="search-hits">'+
   items.map(h=>'<li><a href="'+esc(h.href)+'">'+esc(h.title)+'</a></li>').join('')+'</ul></section>';
 }).join('');
}
function showSearchTarget(key){
 if(!key)return;
 const example=[...main.querySelectorAll('details[data-example]')].find(el=>el.dataset.example===key);
 if(example)example.open=true;
 const targets=new Map([['fas','.phase-example'],['fragor','.ot-guide'],['fall','#case-content'],['teknik','#protocol-detail'],['system','.architecture']]);
 const el=example?.querySelector('summary') || (targets.has(key)&&main.querySelector(targets.get(key)));
 if(!el)return;
 requestAnimationFrame(()=>{
  if(!el.isConnected||document.querySelector('dialog[open]'))return;
  if(!example)el.tabIndex=-1;
  el.focus({preventScroll:true});
  el.scrollIntoView({block:'start'});
 });
}
function referenceGroups(entries,expanded){
 const groups=new Map();
 for(const t of entries){
  const key=t.parentId || (topics.some(other=>other.parentId===t.id)?t.id:'');
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(t);
 }
 return [...groups].map(([key,items])=>{
  const label=key==='iso27001'?'Informationssäkerhet · ISO/IEC 27001, 27002 och 27005':key?byId(key).name:'Övriga teknikval och metoder';
  return '<details class="ref-group"'+(expanded?' open':'')+'><summary>'+esc(label)+' ('+items.length+')</summary><div class="grid">'+items.map(card).join('')+'</div></details>';
 }).join('');
}
function library(target){
 main.innerHTML=intro('Regelverk och standarder','Kravbibliotek','Sök bland kravposter, förklaringar, teknik och scenarier. Filtren gäller bara kravposter. Grupperingen visar ämnets relevans för fastighetsautomation. Läs kravstatusen på varje kort.')+'<div class="toolbar"><label>Sök<input id="search" type="search" placeholder="Exempel: HMI, ventilation, NIS2"></label><label>Område<select id="area"><option value="">Alla områden</option>'+[...new Set(topics.map(t=>t.area))].map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label><label>Reglerar<select id="target"><option value="">Alla nivåer</option>'+[...new Set(topics.map(t=>t.target))].map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label><label>Kravstatus<select id="status"><option value="">Alla statusar</option>'+[...new Set(topics.map(t=>t.status))].map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label></div><p id="count" class="muted" aria-live="polite"></p><div id="results"></div>';
 const search=document.querySelector('#search'),area=document.querySelector('#area'),sel=document.querySelector('#target'),status=document.querySelector('#status');
 if([...sel.options].some(o=>o.value===target))sel.value=target;
 const searchIndex=new Map(topics.map(t=>[t,searchText([t,t.name.replace('ISO/IEC ','ISO ').replace(/^IEC (TS|TR) /,'IEC ')])]));
 const entries=learningIndex();
 const saved=history.state?.faSearch;
 if(saved){
  search.value=saved.query;
  for(const control of [area,sel,status]){
   if([...control.options].some(o=>o.value===saved[control.id]))control.value=saved[control.id];
  }
 }
 function filter(event){
  const q=searchText(search.value.trim());
  const hits=q?entries.filter(h=>h.words.includes(q)):[];
  const list=topics.filter(t=>(!area.value||t.area===area.value)&&(!sel.value||t.target===sel.value)&&(!status.value||t.status===status.value)&&searchIndex.get(t).includes(q));
  const filtered=area.value||sel.value||status.value;
  document.querySelector('#count').textContent=list.length+' av '+topics.length+' kravposter'+(q?' · '+hits.length+' övriga träffar':'');
  const requirements=window.FA.relevanceLevels.map(([id,title,desc])=>{
   const matches=list.filter(t=>t.relevance===id);
   if(!matches.length)return '';
   const note='<p class="muted">'+esc(desc)+'</p>';
   if(id==='reference'){
    const expanded=Boolean(q||filtered);
    return '<details class="card section ref-index"'+(expanded?' open':'')+'><summary>'+esc(title)+' ('+matches.length+')</summary>'+note+referenceGroups(matches,expanded)+'</details>';
   }
   return '<section class="section"><h2>'+esc(title)+'</h2>'+note+'<div class="grid">'+matches.map(card).join('')+'</div></section>';
  }).join('');
  const empty=filtered?'<p>Inga kravposter matchar filtren. Prova att ta bort ett filter.</p>':hits.length?'':'<p>Inga träffar. Prova ett annat sökord.</p>';
  document.querySelector('#results').innerHTML=learningMarkup(hits)+(requirements||empty);
  if(event)history.replaceState({...history.state,faSearch:{query:search.value,area:area.value,target:sel.value,status:status.value}},'');
 }
 search.addEventListener('input',filter);
 for(const control of [area,sel,status])control.addEventListener('change',filter);
 filter();
}
function machineGuide(t){
 if(!t.guide)return '';
 return '<section class="card"><h2>Från direktiv till förordning</h2><div class="grid"><a class="card topic" href="#krav/maskindirektiv"><span class="tag status-law">Före övergången</span><h3>Maskindirektivet</h3><p>AFS 2023:4</p></a><div class="card"><span class="tag status-directive">Övergång</span><h3>20 januari 2027</h3><p>AFS 2026:1 upphäver AFS 2023:4 med övergångsbestämmelser.</p></div><a class="card topic" href="#krav/maskinforordning"><span class="tag status-law">Från övergången</span><h3>Maskinförordningen</h3><p>EU 2023/1230</p></a></div><p class="muted">Kontrollera när produkten släpptes ut på marknaden eller togs i drift. Upphandlingsdatumet räcker inte. Övergången kräver i sig ingen ny CE-märkning.</p><h2>'+esc(t.guide.title)+'</h2><div class="steps">'+t.guide.steps.map(([num,h,p])=>'<div class="step"><span class="num">'+esc(num)+'</span><div><strong>'+esc(h)+'</strong><p>'+esc(p)+'</p></div></div>').join('')+'</div><p class="muted">'+esc(t.guide.note)+'</p><p><a href="#exempel/styrbyte">Utforska scenariot om styrbyte →</a></p></section>';
}
function publicationMarkup(owner){
 const list=owner.publications;
 if(!list?.length)return '';
 const anchor=(url,label)=>'<a href="'+esc(url)+'">'+esc(label)+'</a>';
 const rows=list.map(p=>{
  const label=p.kind || (p.internationalOnly?'Internationell rapport via SIS':'Svensk utgåva');
  const sek=p.sek?' · '+anchor(p.sek,p.sek.includes('/preview/')?'SEK – förhandsvisning':'SEK Svensk Elstandard'):'';
  const date=p.internationalOnly?'Publicerad':'Fastställd';
  const original=p.original?'<p>'+(p.url?anchor(p.url,p.original):esc(p.original))+(p.consolidated?' (konsoliderad IEC-text)':'')+'</p>':'';
  const correction=p.correction?'<p><strong>Rättelse</strong> · '+(p.correctionUrl?anchor(p.correctionUrl,p.correction):esc(p.correction))+'</p>':'';
  return '<div class="publication"><h4>'+esc(label)+'</h4><p>'+anchor(p.sis,p.designation+' (SIS)')+sek+'</p>'+
   '<p class="muted">Utgåva '+p.edition+' · '+date+' '+esc(p.approved)+' · '+esc(p.status)+' vid kontroll '+esc(p.checked)+'</p>'+
   (original?(p.internationalOnly?'':'<p class="muted">Internationell publikation</p>')+original:'')+correction+'</div>';
 }).join('');
 return '<div class="publications"><h3>Utgåvor och ändringar</h3>'+rows+
  '<p class="muted">'+esc(window.FA.catalogueNote)+'</p></div>';
}
function sourceMarkup(t){
 const s=t.sourceInfo;
 const shown=new Set((t.publications||[]).flatMap(p=>[p.sis,p.url,p.correctionUrl]));
 const other=[[s.kind,t.source],...(t.references||[])].filter(([,url])=>!shown.has(url));
 const links=other.map(([label,url])=>'<p><a href="'+esc(url)+'">'+esc(label)+'</a></p>').join('');
 const primary=!t.publications?.some(p=>p.sis===t.source);
 const reference=primary?'<p><strong>Identifierad utgåva eller referens:</strong> '+esc(s.edition)+'</p>':'';
 return '<section class="card"><h2>Källor och fördjupning</h2>'+
  (primary?links+reference:'')+publicationMarkup(t)+(primary?'':links)+
  '<p><strong>Tillgång:</strong> '+esc(s.access)+'</p><p class="muted">'+(primary?'Källkontroll '+esc(s.checked)+' · ':'')+esc(s.note)+
  ' Källidentifiering är inte granskning av fulltext eller verifiering av tillämplighet.</p></section>';
}
function detailMarkup(t,inPanel=false){const id=t.id;return '<div class="detail">'+(inPanel?'':'<a class="breadcrumb" href="#bibliotek">← Kravbibliotek</a>')+'<p class="eyebrow">'+esc(t.area)+' / '+esc(t.target)+'</p><span class="tag">'+esc(t.type)+'</span>'+statusTag(t)+'<h1'+(inPanel?' id="requirement-panel-title" tabindex="-1"':'')+'>'+esc(t.name)+'</h1><p class="muted">'+esc(t.title)+'</p><p class="muted">'+esc(relevanceLabel(t))+(t.parentId?' · '+link(byId(t.parentId)):'')+'</p>'+'<section class="card"><h2>Syfte och tillämplighet</h2>'+[['Varför finns kravet?',t.why],['Vad regleras?',t.what],['När är det tillämpligt?',t.applies]].map(([h,p])=>'<h3>'+h+'</h3><p>'+esc(p)+'</p>').join('')+'</section><details class="card"><summary>Tillämpning, ansvar och verifiering</summary><div class="section">'+[['Vem berörs?',t.who],['Kravstatus',t.status],['Vilka alternativ eller kompletterande metoder finns?',t.alternatives],['Vad innebär det i praktiken?',t.practice],['Hur kan det verifieras?',t.verify]].map(([h,p])=>'<h3>'+h+'</h3><p>'+esc(p)+'</p>').join('')+machineGuide(t)+'</div></details>'+'<section class="card"><h2>Hur samverkar det med andra krav?</h2>'+relations.filter(r=>r[0]===id||r[1]===id).map(r=>'<p><strong>'+link(byId(r[0]===id?r[1]:r[0]))+'</strong> – '+esc(r[3])+'</p>').join('')+'<p class="muted">Fler relaterade krav: '+t.links.filter(x=>byId(x).parentId!==id).map(x=>link(byId(x))).join(' · ')+'</p></section>'+(t.links.some(x=>byId(x).parentId===id)?'<section class="card"><h2>Fördjupa området</h2>'+t.links.filter(x=>byId(x).parentId===id).map(x=>'<p>'+link(byId(x))+' – '+esc(byId(x).title)+'</p>').join('')+'</section>':'')+(t.alternativeIds.length?'<section class="card"><h2>Utforska alternativa eller kompletterande metoder</h2><p>'+t.alternativeIds.map(x=>link(byId(x))).join(' · ')+'</p></section>':'')+(t.area==='Interoperabilitet'?'<p><a href="#arkitektur">Systemarkitektur</a> · <a href="#teknik">Neutral teknikjämförelse</a></p>':'')+sourceMarkup(t)+'</div>';}
function detail(id){const t=byId(id);if(!t){library();return}main.innerHTML=detailMarkup(t);}
function connections(param){
 if(param==='livscykel'){lifecycle();return}if(param==='roller'){responsibilities();return}if(param==='beroenden'){dependencies();return}if(param!=='par'){requirementMap();return}
 const pairs=new Map(relations.map(r=>[pairId(r),r]));
 const link=id=>'<a href="#krav/'+id+'">'+esc(byId(id).name)+'</a>';
 function example(id){
  const [from,to,kind,description]=pairs.get(id);
  return '<li data-pair="'+id+'"><strong>'+link(from)+' '+esc(kind)+' '+link(to)+'</strong><p>'+esc(description)+'</p></li>';
 }
 function question([title,answer,ids]){
  const [from,to]=pairs.get(ids[0]);
  return '<details class="relation-question"><summary>'+esc(title)+'</summary><p>'+esc(answer)+'</p>'+
   '<p>Berörda källor: '+link(from)+' · '+link(to)+'</p>'+
   '<details><summary>Visa sambanden i detalj ('+ids.length+')</summary><ul>'+ids.map(example).join('')+'</ul></details></details>';
 }
 main.innerHTML=contextHeader('par','Hur hänger kraven ihop?','Öppna en fråga för att se ett exempel och vilka källor som berörs.')+
  '<div class="card" id="relation-detail">'+window.FA.relationQuestions.map(question).join('')+'</div>';
 // Äldre direktlänkar ska öppna och visa det exakta paret efter sidbytet.
 const entries=[...main.querySelectorAll('[data-pair]')];
 view.bind('val',entries.map(el=>el.dataset.pair),i=>{
  const item=entries[i];
  item.closest('.relation-question').open=true;
  item.closest('details').open=true;
  item.classList.add('linked-pair');
  requestAnimationFrame(()=>item.scrollIntoView({block:'center'}));
 },-1);
}
// Scenarioordning och val bevaras i sessionen även vid omrendering.
const scenarioStates = new Map();
function scenarioState(c,random=Math.random){
 if(!scenarioStates.has(c)){
  const order=c.answers.map((_,i)=>i);
  for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  scenarioStates.set(c,{order,selected:null});
 }
 return scenarioStates.get(c);
}
function selectScenarioAnswer(c,index){
 const state=scenarioState(c);
 if(!state.order.includes(index))return null;
 state.selected=index;
 return c.answers[index][1];
}
function scenarioViewsMarkup(c){
 const links=c.illustrations||[];
 if(!links.length)return '';
 return '<section class="card section scenario-views"><h2>Se exempel på systemuppbyggnad</h2><p>Öppna systembilden med perspektivet '+esc(links[0].perspective)+'. Du kan byta exempel och jämföra lösningarna.</p><ul>'+
  links.map(item=>'<li><a href="'+esc(item.href)+'">'+esc(item.title)+'</a></li>').join('')+'</ul></section>';
}
function scenarioMarkup(c,state){
 const heading=c.type==='tradeoff'?'Utforska ett vägval':'Testa din förståelse';
 const explanation=c.type==='tradeoff'?'Flera alternativ kan vara rimliga. Välj ett perspektiv och se vilka förutsättningar som behöver utredas.':'Välj det alternativ som bäst besvarar frågan i den beskrivna situationen.';
 return '<section class="card"><h2>'+esc(c.title)+'</h2><p>'+esc(c.intro)+'</p><h3>Vad behöver vägas samman?</h3><p>'+esc(c.focus)+'</p></section><section class="card section"><p class="eyebrow">'+heading+'</p><h2>'+esc(c.q)+'</h2><p class="muted">'+explanation+'</p>'+state.order.map(n=>'<button class="answer" data-answer="'+n+'" aria-pressed="'+String(state.selected===n)+'">'+esc(c.answers[n][0])+'</button>').join('')+'<div class="feedback" role="status">'+(state.selected===null?'':esc(c.answers[state.selected][1]))+'</div></section><details class="card section" id="scenario-steps"><summary>Utredningsgång och relevanta krav ('+c.steps.length+' steg)</summary><div class="steps section">'+c.steps.map(([id,p,title],n)=>'<div class="step"><span class="num">'+(n+1)+'</span><div><strong>'+(Array.isArray(id)?esc(title):link(byId(id)))+'</strong><p>'+esc(p)+'</p>'+(Array.isArray(id)?'<p class="muted">Exempel för fördjupning: '+id.map(ref=>link(byId(ref))).join(' · ')+'</p>':'')+'</div></div>').join('')+'</div></details>'+scenarioViewsMarkup(c)+(c.id==='molnoptimering'?'<p><a href="#it-ot">Fördjupa dig i IT, OT och systemmiljöer →</a></p>':'');
}
function examples(caseId){
 main.innerHTML=contextHeader('exempel','Från krav till verklig funktion','Välj en situation och pröva ett resonemang. Utforska sedan utredningsgången och följ relevanta kravlänkar.') +operationsExample('betjaning')+'<section class="card viz-controls">'+mobilePicker('case-picker','Välj scenario',cases.map((c,i)=>[i,c.title]))+'<div class="viz-choices desktop-choices" aria-label="Scenarier">'+cases.map((c,i)=>'<button data-case="'+i+'" aria-pressed="false">'+esc(c.title)+'</button>').join('')+'</div></section><div id="case-content"></div>';
 const picker=document.querySelector('#case-picker');
 function select(i){
  const c=cases[i];if(!c)return;picker.value=String(i);document.querySelectorAll('[data-case]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.case===i)));
  const state=scenarioState(c);document.querySelector('#case-content').innerHTML=scenarioMarkup(c,state);
  document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{const feedback=selectScenarioAnswer(c,+b.dataset.answer);if(feedback===null)return;document.querySelectorAll('[data-answer]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('.feedback').textContent=feedback;}));
 }
 function choose(i){
  const scenario=cases[i];
  if(!scenario)return;
  const hash='#exempel/'+scenario.id;
  if(location.hash===hash)return;
  pushViewHash(hash);
  select(i);
 }
 document.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.case)));
 picker.addEventListener('change',()=>choose(+picker.value));
 select(Math.max(0,cases.findIndex(c=>c.id===caseId)));
}
function coursePage(){
 main.innerHTML=intro('Utbildning',esc(course.title),esc(course.description))+'<div class="detail"><section class="card"><h2>Gå kursen med din egen språkmodell</h2><p>'+esc(course.status)+'.</p><p>Öppna kursmaterialet i en språkmodell som kan läsa länkar och be den följa instruktionerna. Kursen genomförs ett moment i taget och startar med K01.</p><p><strong>Exempel på prompt</strong></p><div class="course-prompt"><div class="course-prompt-toolbar"><span class="muted">Kopiera till din AI</span><button id="copy-course-prompt" type="button">Kopiera</button></div><pre><code id="course-prompt-text">'+esc(course.prompt)+'</code></pre><p id="course-copy-status" class="course-copy-status" role="status" aria-live="polite"></p></div><p><a href="'+esc(course.material)+'">Öppna COURSE.md →</a></p><p>Om modellen inte kan läsa länkar, ladda ned kursfilen och bifoga den i chatten.</p><p><a href="'+esc(course.repository)+'">Kursrepo och dokumentation →</a></p></section><div class="notice">'+esc(course.limitation)+'</div></div>';
 bindPromptCopy('course',course.prompt);
}
function bindPromptCopy(id,prompt){
 const button=document.querySelector('#copy-'+id+'-prompt');
 const text=document.querySelector('#'+id+'-prompt-text');
 const status=document.querySelector('#'+id+'-copy-status');
 button.addEventListener('click',async ()=>{
   try {
     if(!navigator.clipboard?.writeText)throw new Error('Urklipp saknas');
     await navigator.clipboard.writeText(prompt);
     status.textContent='Kopierat!';
   } catch {
     const range=document.createRange();
     range.selectNodeContents(text);
     const selection=window.getSelection();
     if(selection){selection.removeAllRanges();selection.addRange(range);}
     status.textContent=selection?'Kunde inte kopiera automatiskt. Kopiera den markerade texten manuellt.':'Kunde inte kopiera automatiskt. Markera och kopiera prompten manuellt.';
   }
 });
}
const aiStartPrompts={"reasoning":"Läs https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/llms-full.txt eller den tillgängliga kopian av llms-full.txt. Använd arbetsläget Förstå och resonera för min fråga: [skriv frågan]. Använd relevanta originalkällor och mina tillåtna dokument om du faktiskt kan läsa dem. Skilj vägledning, krav, teknikval och slutsats. Ange vilka källor och delar som lästs, vad som saknas och vad som inte kan verifieras.","review":"Läs https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/llms-full.txt eller den tillgängliga kopian av llms-full.txt. Använd arbetsläget Granska handlingar för [objekt och avgränsning]. Redovisa lästa dokument, revisioner och avsnitt, spåra varje bedömning till källa och använd rapportmallen. Om originalkälla, handling eller relevant avsnitt saknas, märk berörd bedömning ej verifierad; fortsätt med tillgängliga krav.","offlineReasoning":"Använd den lokalt tillgängliga filen llms-full.txt och de tillåtna referens- och verksamhetsdokument jag gör tillgängliga. Arbeta utan internetåtkomst. Följ arbetsläget Förstå och resonera för min fråga: [skriv frågan]. Inventera vilka dokument, utgåvor och avsnitt du faktiskt kan läsa. Skilj vägledning, originalkällor, projektkrav och slutsats. Ange vad som saknas och vad som inte kan verifieras. Gissa inte innehåll eller aktuell utgåva.","offlineReview":"Använd den lokalt tillgängliga filen llms-full.txt och de tillåtna handlingar och referensdokument jag gör tillgängliga. Arbeta utan internetåtkomst. Följ arbetsläget Granska handlingar för [objekt och avgränsning] och använd rapportmallen. Redovisa dokument, revisioner och faktiskt lästa avsnitt. Spåra varje bedömning till källa; markera otillgänglig originaltext eller andra saknade belägg som ej verifierade. Granska det som kan läsas utan att gissa eller ge godkännanden."};
const aiModes=[
 ['reasoning','Förstå och resonera','Förstå ett regelverk, samband eller teknikval med stöd av tillgängliga källor.'],
 ['review','Granska mina handlingar','Få en spårbar rapport med belägg, öppna frågor och vad som inte kunnat verifieras.']
];
function aiWorkflow(environment){
 if(environment==='offline')return {guidance:'Ladda ned AI-underlaget innan du arbetar offline. Gör filen och dina tillåtna original- och verksamhetsdokument tillgängliga i den lokala modellen, exempelvis som filer, lokal sökning eller relevanta textavsnitt. Instruera modellen att inte använda internet. En språkmodell med begränsad kontext kan behöva bearbeta materialet i delar.',keys:['offlineReasoning','offlineReview']};
 return {guidance:'Kopiera en startprompt till en modell som kan läsa länkar. Gör relevanta tillåtna egna referensdokument och projekthandlingar tillgängliga. Om en länk inte kan läsas, använd den nedladdade kopian eller välj arbetsflödet utan internet.',keys:['reasoning','review']};
}
function aiModeMarkup(environment){
 const flow=aiWorkflow(environment);
 return aiModes.map(([id,title,description],i)=>{
  const key='ai-'+id;
  return '<section class="card" aria-labelledby="'+key+'-title"><h2 id="'+key+'-title">'+esc(title)+'</h2><p>'+esc(description)+'</p><div class="course-prompt"><div class="course-prompt-toolbar"><span class="muted">Startprompt</span><button id="copy-'+key+'-prompt" type="button" aria-label="Kopiera prompt: '+esc(title)+'">Kopiera</button></div><pre><code id="'+key+'-prompt-text">'+esc(aiStartPrompts[flow.keys[i]])+'</code></pre><p id="'+key+'-copy-status" class="course-copy-status" role="status"></p></div></section>';
 }).join('');
}
function aiPage(){
 main.innerHTML=intro('AI-stöd','Använd med AI','Fördjupa din förståelse eller granska handlingar i din egen AI-miljö.')+
 '<div class="notice"><strong>Kontrollera tillåten användning</strong><p>Kombinera det öppna underlaget med egna dokument endast när licensvillkor, informationsklassning och organisationens regler medger AI-behandling. Lokal drift är inte i sig ett bevis på att användningen är tillåten. Inga handlingar laddas upp på webbplatsen.</p>'+disclaimerNotice()+'</div>'+
 '<section class="card section"><h2>1. Välj hur din AI får tillgång till underlaget</h2><label for="ai-environment">AI-miljöns källåtkomst</label> <select id="ai-environment"><option value="online">Med internetåtkomst</option><option value="offline">Lokal eller utan internetåtkomst</option></select><p id="ai-workflow-guidance" class="section" role="status"></p><p><a href="llms-full.txt" download="llms-full.txt">Ladda ned samlat AI-underlag (TXT)</a> · <a href="knowledge.json" download="knowledge.json">Ladda ned maskinläsbart underlag (JSON)</a></p><p class="muted">TXT och JSON har samma versions-ID. Spara det tillsammans med resultatet. En länk eller lokal fil är inte ett bevis på att hela innehållet har lästs.</p><p><a class="skill-download" href="https://github.com/davidsenseit/fastighetsautomation/releases/latest/download/fastighetsautomation.zip">Ladda ned skill för lokal agent (ZIP)</a> · <a href="https://github.com/davidsenseit/fastighetsautomation/releases/latest/download/fastighetsautomation.zip.sha256">SHA-256</a> · <a href="https://github.com/davidsenseit/fastighetsautomation/releases/latest/download/manifest.json">Version (JSON)</a></p></section>'+
 '<section class="section"><h2>2. Välj arbetsläge och kopiera instruktionen</h2><div class="ai-mode-grid" id="ai-mode-grid"></div></section>'+
 '<section class="card section"><h2>3. Kontrollera underlaget och svaret</h2><p>Be modellen ange vilka källor, revisioner och avsnitt som faktiskt gick att läsa. Skilj plattformens vägledning från originalkällor, projektkrav och modellens egna slutsatser. Vid saknad originaltext ska berörd bedömning markeras ej verifierad. För projektspecifika beslut krävs kontroll av aktuella källor och sakkunnig bedömning där det behövs.</p></section>';
 const picker=document.querySelector('#ai-environment');
 function select(){
  const environment=picker.value,flow=aiWorkflow(environment);
  document.querySelector('#ai-workflow-guidance').textContent=flow.guidance;
  document.querySelector('#ai-mode-grid').innerHTML=aiModeMarkup(environment);
  aiModes.forEach(([id],i)=>bindPromptCopy('ai-'+id,aiStartPrompts[flow.keys[i]]));
 }
 picker.addEventListener('change',select);select();
}
function about(){
 main.innerHTML=intro('Om projektet','En öppen kunskapsplattform','Ett kunskapsstöd för en första förståelse av kravbilden inom fastighetsautomation.')+'<div class="detail"><section class="card"><h2>Syfte och målgrupp</h2><p>Förstå vilka regelverk och standarder som är relevanta inom fastighetsautomation, varför de finns, hur de samverkar och vad de innebär för tekniska system över hela livscykeln. Plattformen riktar sig främst till offentliga fastighetsägare som kommuner och regioner samt deras samarbetspartner.</p><p>Målet är en gemensam förståelse av kravbilden som stöd för välgrundade beslut, inte att föreskriva en viss teknisk lösning. Använd plattformen när du behöver orientera dig eller förstå hur olika kravområden möts.</p><p>Plattformen förklarar relevanta delar med egna pedagogiska sammanfattningar och länkar till officiella källor. Licensierade standarders fulltext ingår inte. Originalkällor och projektspecifik utredning behövs för detaljer och verifiering.</p><p>Plattformen behandlar krav som påverkar fastighetsautomationens funktion, konstruktion, integration, säkerhet och förvaltning. Angränsande tekniska system beskrivs genom relevanta gränssnitt, ansvar och funktionsberoenden.</p></section><section class="card"><h2>Om innehållet</h2>'+disclaimerNotice()+'</section><section class="card"><h2>Bidra till utvecklingen</h2><p>Ambitionen är att skapa en öppen och leverantörsneutral kunskapsplattform som utvecklas genom gemensam kunskap och erfarenhet.</p><p>Synpunkter, granskningar, rättelser och förbättringsförslag välkomnas och tas tacksamt emot. Du är välkommen att ta kontakt via projektets GitHub-repository, rapportera fel eller föreslå förbättringar genom ett ärende (issue), eller bidra direkt genom en pull request.</p><p><a href="https://github.com/davidsenseit/fastighetsautomation">Besök projektet på GitHub →</a></p><p><a href="https://github.com/davidsenseit/fastighetsautomation/issues">Granska, ställ frågor eller lämna förbättringsförslag →</a></p></section></div>';
}
function readingPath(page,param){
 if(page==='samband'){
  if(param==='par'||param==='beroenden')return '<div class="next-step">'+mapReturn()+'</div>';
  if(param==='livscykel'||param==='roller')return nextStep('exempel','Praktiska exempel');
  return nextStep('samband/livscykel','Livscykel och ansvar');
 }
 switch(page){
  case 'exempel':return nextStep('arkitektur','System och teknik');
  case 'granssnitt':return nextStep('teknik','Teknikalternativ');
  case 'teknik':return nextStep('it-ot','IT, OT och systemmiljöer');
  case 'it-ot':return nextStep('radighet','Livscykel och rådighet');
  case 'radighet':return nextStep('bibliotek','Regelverk och standarder');
  case 'bibliotek':case 'krav':return nextStep('samband','Förstå sambanden');
  default:return '';
 }
}
function route(hash=location.hash){
 view=visualState(hash);
 const raw=view.path.slice(1)||'oversikt';
 const [page,param]=raw.split('/');
 document.body.dataset.page=['oversikt','bibliotek','krav','arkitektur','teknik','it-ot','samband','exempel','om','ai'].includes(page)?page:'oversikt';
 const active=page==='krav'?'bibliotek':(page==='teknik'||page==='granssnitt'||page==='radighet'||page==='it-ot')?'arkitektur':page==='exempel'?'samband':page;
 document.querySelectorAll('header nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(page==='bibliotek'){let target='';try{target=decodeURIComponent(param||'')}catch{}library(target)}
 else if(page==='krav')detail(param);
 else if(page==='samband')connections(param);
 else if(page==='exempel')examples(param);
 else if(page==='arkitektur')architecture();
 else if(page==='granssnitt')interfaces();
 else if(page==='radighet')ownership();
 else if(page==='teknik')technology();
 else if(page==='it-ot')cloudPage();
 else if(page==='kurs')coursePage();
 else if(page==='ai')aiPage();
 else if(page==='om')about();
 else overview();
 main.insertAdjacentHTML('beforeend',readingPath(page,param));
 window.scrollTo(0,0);
 showSearchTarget(view.show);
}
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('menu-open',open);}
menu.hidden=false;nav.classList.add('menu-enhanced');menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a')){setMenu(false);if(window.matchMedia('(max-width: 720px)').matches)main.focus({preventScroll:true});}});
document.querySelector('header').addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);if(window.matchMedia('(max-width: 720px)').matches)menu.focus();}});
const pushViewHash=initRequirementPanel({main,renderPage:route,renderDetail:id=>detailMarkup(byId(id),true),hasTopic:id=>!!byId(id),onNavigate:()=>setMenu(false)});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()});
