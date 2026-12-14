#!/usr/bin/env node
'use strict';
// Deterministic exports from the same content used by the website.
// Run: node scripts/export-knowledge.cjs [--check]
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(read('data.js'), sandbox, { filename: 'data.js', timeout: 1000 });
const data = sandbox.window.FA;
const websiteCode = read('app.js');
const ioMatch = websiteCode.match(/const fieldConnections=(\[[^\n]*\]);/);
const promptMatch = websiteCode.match(/^const aiStartPrompts=(\{[^\n]*\});$/m);
if (!promptMatch) throw new Error('Webbplatsens AI-startpromptar saknas.');
const startPrompts = JSON.parse(promptMatch[1]);
for (const mode of ['reasoning', 'review', 'offlineReasoning', 'offlineReview']) {
  if (!startPrompts[mode] || !['README.md', 'llms.txt'].every(file => read(file).includes(startPrompts[mode]))) {
    throw new Error('AI-startprompten för ' + mode + ' skiljer sig mellan webbplatsen och dokumentationen.');
  }
}
if (!ioMatch) throw new Error('Fältanslutningar saknas');
const fieldConnections = JSON.parse(ioMatch[1]);
const ids = new Map(data.topics.map(t => [t.id, t]));
if (ids.size !== data.topics.length) throw new Error('Dubblett-ID');
function topic(id) {
  if (!ids.has(id)) throw new Error('Okänt krav-ID: ' + id);
  return ids.get(id);
}
for(const t of data.topics){const s=t.sourceInfo;if(!s||!['kind','access','edition','checked','note'].every(key=>typeof s[key]==='string'&&s[key].trim()))throw new Error('Ofullständig källvägledning: '+t.id);if(!data.relevanceLevels.some(l=>l[0]===t.relevance))throw new Error('Saknad relevans: '+t.id);if(t.parentId)topic(t.parentId);for(const ref of [...t.links,...t.alternativeIds])topic(ref);}
const project = 'https://github.com/davidsenseit/fastighetsautomation';
const site = 'https://davidsenseit.github.io/fastighetsautomation/';
const raw = 'https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/';
const disclaimerText = read('DISCLAIMER.md').replace(/\r\n/g, '\n');
const disclaimerMatch = disclaimerText.match(/^## Kortversion\n\n([^\n]+)\n(?:\n|$)/m);
if (!disclaimerMatch) throw new Error('DISCLAIMER.md saknar en kortversion på en rad.');
const disclaimer = { summary: disclaimerMatch[1], url: raw + 'DISCLAIMER.md' };
const disclaimerPage = project + '/blob/main/DISCLAIMER.md';
for (const [file, link] of [['README.md', '](DISCLAIMER.md)'], ['llms.txt', '](' + disclaimer.url + ')'], ['app.js', JSON.stringify(disclaimerPage)]]) {
  const view = read(file);
  const summary = file === 'app.js' ? JSON.stringify(disclaimer.summary) : disclaimer.summary;
  if (!view.includes(summary) || !view.includes(link)) throw new Error(file + ' saknar aktuell kortversion eller länk till DISCLAIMER.md.');
}
const aiSources = {
  instructions: 'ai/AI-INSTRUCTIONS.md',
  reasoning: 'ai/reasoning.md',
  review: 'ai/review.md',
  report: 'ai/review-report.md',
  examples: 'ai/examples.md',
  disclaimer: 'DISCLAIMER.md'
};
function bundleSource(source) {
  const original = read(source).replace(/\r\n/g, '\n');
  // Resolve repo-relative links while keeping the on-disk files portable.
  const markdown = original.trimEnd().replace(/\]\(([^)\s]+)\)/g, (link, href) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|[\/#])/i.test(href)) return link;
    return '](' + new URL(href, raw + source).href + ')';
  });
  return { path: source, url: raw + source, sha256: createHash('sha256').update(original).digest('hex'), markdown };
}
const aiSupport = {
  schemaVersion: 1,
  modes: {
    reasoning: { label: 'Förstå och resonera', sources: ['instructions', 'reasoning'] },
    review: { label: 'Granska handlingar', sources: ['instructions', 'review', 'report'] }
  },
  startPrompts,
  sources: Object.fromEntries(Object.entries(aiSources).map(([id, source]) => [id, bundleSource(source)]))
};
const bundleVersion='sha256-'+createHash('sha256').update(JSON.stringify(['data.js','app.js','referens.md','scripts/export-knowledge.cjs',...Object.values(aiSources)].map(name=>[name,read(name).replace(/\r\n/g,'\n')]))).digest('hex').slice(0,16);
const metadata = {
  schemaVersion: 1, bundleVersion, title: 'Kravbilden inom fastighetsautomation',
  language: 'sv', scope: 'Sverige och EU',
  purpose: 'Förstå vilka regelverk och standarder som är relevanta inom fastighetsautomation, varför de finns, hur de samverkar och vad de innebär för tekniska system över hela livscykeln.',
  audience: 'Främst offentliga fastighetsägare och deras samarbetspartner.',
  limitation: 'Plattformen ger en första orientering och vägleder till officiella källor. Den ersätter inte originaldokument eller projektspecifik utredning. Licensierade standarders fulltext ingår inte.',
  project, site, sourceFiles: ['data.js', 'app.js', 'referens.md', ...Object.values(aiSources)],
  disclaimer,
  status: 'AI-genererat pedagogiskt underlag, inte juridisk rådgivning eller bindande kravspecifikation.',
  guidance: 'Kontrollera tillämplighet, datum, aktuella utgåvor och originalkällor. Standarder och teknikval är inte generella lagkrav. Relationer, exempel och roller är illustrativa.'
};
const scenarioIds=new Set();
for(const {id,title} of data.cases){
  if(typeof id!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)||scenarioIds.has(id))
    throw new Error('Ogiltigt eller dubblerat scenario-id för '+title);
  scenarioIds.add(id);
}
for(const scenario of data.cases){if(!['knowledge','tradeoff'].includes(scenario.type)||!scenario.focus||scenario.answers.length<2||!scenario.answers.every(a=>a.length===2&&a.every(v=>typeof v==='string'&&v.trim())))throw new Error('Ofullständigt pedagogiskt scenario: '+scenario.title);}
const json = {
  catalogueNote:data.catalogueNote,
  metadata,
  course: data.course,
  relevanceLevels: data.relevanceLevels.map(([id,title,description])=>({id,title,description})),
  aiSupport,
  topics: data.topics.map(t => ({ ...t, url: site + '#krav/' + t.id })),
  relations: data.relations.map(([from,to,kind,description,direction]) => {
    if(from===to||!['directed','symmetric'].includes(direction)||!kind?.trim()||!description?.trim())
      throw new Error('Ogiltigt samband: '+from+' / '+to);
    return {from:topic(from).id,to:topic(to).id,kind,description,direction};
  }),
  cases: data.cases.map(c => ({id:c.id,url:site+'#exempel/'+c.id,title:c.title,intro:c.intro,illustrations:c.illustrations.map(v=>({...v,url:site+v.href})),steps:c.steps.map(([id,description,title])=>Array.isArray(id)?({title,topicIds:id.map(ref=>topic(ref).id),description}):({topicId:topic(id).id,description})),questionType:c.type,focus:c.focus,question:c.q,answers:c.answers.map(([text,feedback])=>({text,feedback}))})),
  protocols: data.protocols,
  fieldConnections,
  visuals: {
    systemQuestions:data.visuals.systemQuestions,
    ventilationQuestions:data.visuals.ventilationQuestions,
    ventilationPhases:data.visuals.ventilationPhases,
    communication:data.visuals.communication,
    architecture: data.visuals.architecture,
    perspectives: data.visuals.perspectives.map(([id,title,levels,refs,note])=>({id,title,levels:{supervisory:levels[0],automation:levels[1],field:levels[2]},topicIds:refs.map(id=>topic(id).id),note})),
    life: data.visuals.life.map(([phase,question,evidence,refs,id])=>({id,phase,question,evidence,topicIds:refs.map(id=>topic(id).id)})),
    roles: data.visuals.roles.map(([role,tasks,collaborates,evidence,refs,id])=>({id,role,tasks,collaborates,evidence,topicIds:refs.map(id=>topic(id).id)})),
    map: data.visuals.map.map(([area,requirements,methods,note,id])=>({id,area,requirementIds:requirements.map(id=>topic(id).id),methodIds:methods.map(id=>topic(id).id),note})),
    ownership: {...data.visuals.ownership,topicIds:data.visuals.ownership.topicIds.map(id=>topic(id).id)},
    interfaces: data.visuals.interfaces.map(([discipline,functionality,signals,boundary,verification,refs,id])=>({id,discipline,functionality,signals,boundary,verification,topicIds:refs.map(id=>topic(id).id)})),
    cloud: {...data.visuals.cloud,modes:data.visuals.cloud.modes.map(m=>({...m,topicIds:m.topicIds.map(id=>topic(id).id)}))},
    dependencies: data.visuals.dependencies.map(([scenario,chain,note,refs,id])=>({id,scenario,chain,note,topicIds:refs.map(id=>topic(id).id)}))
  }
};
const names = refs => refs.map(id => topic(id).name + ' ('+id+')').join('; ');
const out = [
  '# '+metadata.title,
  '', 'Underlagets versions-ID: '+metadata.bundleVersion, '', metadata.purpose, metadata.audience, metadata.limitation, '', '> '+metadata.status, '> '+metadata.guidance, '',
  '> '+metadata.disclaimer.summary, 'Ansvarsfriskrivning: '+metadata.disclaimer.url, '',
  'Projekt: '+project, 'Webbplats: '+site, 'Maskinläsbart innehåll: '+raw+'knowledge.json', '',
  'Denna fil genereras från webbplatsens data, AI-metodiken och referensunderlaget. Den ersätter inte originalkällor.',
  '', '## Så väljer du arbetsläge', '',
  '- Förstå och resonera: följ gemensamma AI-instruktioner och kunskapsdialogen.',
  '- Granska handlingar: följ gemensamma AI-instruktioner, granskningsflödet och rapportmallen. Redovisa filer som inte kunde läsas.',
  '- Välj online eller offline enligt faktisk källåtkomst; se gemensamma AI-instruktioner. Vid offline: använd endast de lokalt tillgängliga dokumenten.',
  '- Gå grundkursen (vilande utbildningsspår): använd den separata kursfilen under Utbildning endast vid uttrycklig efterfrågan. Starta inte kursen vid en sakfråga.',
  '', '## Utbildning – '+json.course.title, '', json.course.status+'.', json.course.description, 'Kursmaterial: '+json.course.material, 'Kursrepo: '+json.course.repository, json.course.guidance, json.course.limitation, ''
];
const add = (...s)=>out.push(...s);
function exportPublications(owner){
 for(const p of owner.publications||[]){
  const type=p.kind || (p.internationalOnly?'Internationell rapport via SIS':'Svensk utgåva');
  if(!p.sis?.startsWith('https://www.sis.se/') || !p.designation || !Number.isInteger(p.edition) ||
     !p.approved || !p.checked || !p.status || p.approved>p.checked || (p.url && !p.original))
   throw new Error('Ofullständig utgåva för '+(owner.id||'livscykel'));
  add('- '+type+' — '+p.designation+' (SIS) — '+p.sis,
      '  - Utgåva '+p.edition+' · '+(p.internationalOnly?'publicerad ':'fastställd ')+p.approved+' · '+p.status+' vid kontroll '+p.checked);
  if(p.sek)add('  - SEK Svensk Elstandard — '+p.sek);
  if(p.original)add('  - Internationell publikation — '+p.original+(p.consolidated?' (konsoliderad IEC-text)':'')+(p.url?' — '+p.url:''));
  if(p.correction)add('  - Rättelse — '+p.correction+(p.correctionUrl?' — '+p.correctionUrl:''));
 }
}
add('## Om standardutgåvor','',json.catalogueNote,'');

add('## AI-metodik och villkor', '');
for (const source of Object.values(aiSupport.sources)) {
  add('Källa: '+source.url, 'SHA-256 för normaliserad källtext: '+source.sha256, '', source.markdown.replace(/^(#{1,4})(?= )/gm, '##$1'), '');
}
add('## Kravbibliotek', '', 'Relevans är en redaktionell indelning, inte juridisk rangordning. Bedöm faktisk tillämplighet i varje projekt.', '');
for(const level of json.relevanceLevels) add('- '+level.title+': '+level.description);
add('');
for (const t of [...json.topics].sort((a,b)=>data.relevanceLevels.findIndex(x=>x[0]===a.relevance)-data.relevanceLevels.findIndex(x=>x[0]===b.relevance))) {
  add('### '+t.name+' — '+t.id, '', t.title, '',
    '- Typ: '+t.type, '- Område: '+t.area, '- Berör: '+t.target,
    '- Kravstatus: '+t.status, '- Redaktionell relevans: '+json.relevanceLevels.find(l=>l.id===t.relevance).title, ...(t.parentId?['- Huvudområde: '+topic(t.parentId).name]:[]), '- Tillämplighet: '+t.applies,
    '- Varför: '+t.why, '- Vad: '+t.what, '- Vem: '+t.who,
    '- Praktisk innebörd: '+t.practice, '- Verifiering: '+t.verify,
    '- Alternativ: '+t.alternatives, '- Relaterade krav: '+names(t.links),
    '- Alternativa eller kompletterande metoder: '+(names(t.alternativeIds)||'Inga angivna'),
    '- Källingång: '+t.source, '- Källtyp: '+t.sourceInfo.kind, '- Tillgång: '+t.sourceInfo.access, '- Identifierad utgåva/referens: '+t.sourceInfo.edition, '- Källkontroll '+t.sourceInfo.checked+': '+t.sourceInfo.note+' Källidentifiering är inte granskning av fulltext eller verifiering av tillämplighet.', '- Fördjupning: '+t.url, '');
  exportPublications(t);
  if(t.references) for(const [label,url] of t.references) add('- Relaterad källa: '+label+' — '+url);
  if(t.guide) {
    add('**'+t.guide.title+'**','');
    for(const [num,title,desc] of t.guide.steps) add(num+'. '+title+' — '+desc);
    add('', t.guide.note, '');
  }
}
add('## Samband', '');
add('Enkelpilen (→) visar läsriktning. Dubbelpilen (↔) markerar jämförelse eller gemensam bedömning. Pilarna anger inga formella juridiska beroenden.', '');
for(const r of json.relations) {
  const marker=r.direction==='directed'?'→':'↔';
  add('- '+marker+' '+topic(r.from).name+' '+r.kind+' '+topic(r.to).name+'. '+r.description);
}
add('', '## System och teknik','');
for(const [id,q] of Object.entries(json.visuals.systemQuestions))add('- '+q+' — '+site+'#'+id);
const communication=json.visuals.communication;
add('','### Från givare till energitjänst','',communication.example,'');
for(const [term,desc] of communication.concepts)add('- '+term+' – '+desc);
add('','### Andra sätt att integrera system','');
for(const [term,desc] of communication.alternatives)add('- '+term+' – '+desc);
add('', '## Kommunikationsprotokoll och fältanslutningar', '');
for(const p of json.protocols){
 add('### '+p.name,'',p.standard,'','- Typisk roll: '+p.level,'- Styrka: '+p.strength,'- Begränsning: '+p.limit,'- Källa: '+p.source,'');
 exportPublications(p);
}
for(const p of fieldConnections) add('### '+p.name,'',p.desc,'','Exempel: '+p.example,'',p.note,'');
add('## Tillämpningsscenarier','');
for(const c of json.cases) {
  add('### '+c.title,'',c.url,'',c.intro,'','Samverkande perspektiv: '+c.focus,'');
  for(const [i,s] of c.steps.entries()) add((i+1)+'. '+(s.topicIds?s.title:topic(s.topicId).name)+' — '+s.description+(s.topicIds?' (Exempel för fördjupning: '+names(s.topicIds)+')':''));
  add('', c.questionType==='tradeoff'?'**Vägval (flera möjliga alternativ):** '+c.question:'**Kunskapsfråga:** '+c.question,'');
  for(const a of c.answers) add('- '+a.text+' — '+a.feedback);
  for(const v of c.illustrations)add('- Systemexempel – '+v.title+' · '+v.perspective+' — '+v.url);
  add('');
}
const architecture=json.visuals.architecture;
add('## Systemarkitektur och kommunikation','',architecture.note,architecture.communication,architecture.api,architecture.operation,'');
for(const p of architecture.principles){
  add('### '+p.title,'',site+'#arkitektur?princip='+p.id,'',p.summary,'Överordnat system – '+p.supervision);
  for(const path of p.paths){
    const connection=fieldConnections.find(c=>c.id===path.connection);
    if(!connection)throw new Error('Okänd fältanslutning i '+p.id);
    add('- '+path.system+' – '+path.controller+'. '+path.action+'. '+connection.name+(path.example?', exempelvis '+path.example:'')+' – '+path.devices.map(([,device])=>device).join(', ')+'.');
  }
  if(p.exchange)add(p.exchange);
  add('Att utreda i projektet – '+p.check,'');
}
add('## Systemperspektiv', '');
for(const p of json.visuals.perspectives) add('### '+p.title,'','- Överordnat: '+(p.levels.supervisory||'Grundvy'),'- Automation: '+(p.levels.automation||'Grundvy'),'- Fält: '+(p.levels.field||'Grundvy'),'- Kravkällor: '+names(p.topicIds),p.note,'');
add('## Systemgränser och gränssnitt','');
for(const p of json.visuals.interfaces) add('### '+p.discipline,'','- FA-funktion: '+p.functionality,'- Gränssnitt: '+p.signals,'- Systemgräns och ansvar: '+p.boundary,'- Verifiering: '+p.verification,'- Kravkällor: '+names(p.topicIds),'');
const cloud=json.visuals.cloud;
add('## IT, OT och systemmiljöer','',cloud.intro,'',cloud.it.title+': '+cloud.it.description,cloud.ot.title+': '+cloud.ot.description,'',cloud.boundary,cloud.principle,cloud.note,'');
add('### Fem frågor om skolans ventilation','',...json.visuals.ventilationQuestions.map(([q,a])=>'- '+q+' '+a),'');
add('### Systemmiljöns uppbyggnad','',cloud.environmentIntro,'');
for(const [id,title,description,components] of cloud.environments)add('- '+title+': '+description+(components?' Exempel: '+components.join(', ')+'.':''));
add('','### Alternativa placeringar','');
for(const [id,title,locations,description] of cloud.placements)add('- '+title+': '+cloud.placementFunctions.map((f,i)=>f+' – '+cloud.environments.find(e=>e[0]===locations[i])[1]).join('; ')+'. '+description);
add(cloud.placementNote,'');
for(const m of cloud.modes) add('### '+m.title,'',m.external+' – '+m.flow,'','Anslutningsinitiativ: '+m.initiation,'Tillåten påverkan: '+m.authorization,'Bortfall: '+m.failure,'Verifiering: '+m.verify,'Kravområden: '+names(m.topicIds),'');
add('### Olika sätt att ansluta','',cloud.architectureIntro,'');
for(const a of cloud.architectures)add('#### '+a.title,'',a.summary,...a.path.map(([node,edge])=>node+(edge?' — '+edge:'')),'Vad kan nås? '+a.reach,'Om en enhet tas över: '+a.risk,'Verifiering: '+a.check,'');
add(cloud.architectureNote,'','### Begrepp','');
for(const [term,desc] of cloud.terms)add('- '+term+': '+desc);
add('','### Fem frågor att ställa i projektet','',...cloud.questions.map(q=>'- '+q),'');
for(const [label,url] of cloud.sources)add('- '+label+' — '+url);
add('');
const own=json.visuals.ownership;
add('## Livscykel och teknisk rådighet','',own.intro,own.distinction,'');
for(const m of own.models) add('### '+m.title,'',m.layers.join(' ↔ '),m.note,'');
for(const [title,desc] of own.dimensions) add('- '+title+': '+desc);
add('', '### '+own.example.title,'',own.example.intro);
for(const [title,desc] of own.example.steps) add('- '+title+': '+desc);
add(own.example.note,'','### Fem dimensioner av öppenhet','');
for(const [title,desc] of own.openness) add('- '+title+': '+desc);
add('', '### Illustrativa utbytescykler','',own.cycleNote);
for(const [title,count] of own.cycles) add('- '+title+': '+count+' illustrativa perioder');
add('', '### Från förändrade krav till anpassning','');
for(const [title,desc] of own.change.drivers) add('- '+title+': '+desc);
add(own.change.assessment, own.change.options.join(' / '), own.change.result,'','### Verifierbar teknisk rådighet','');
for(const [title,desc] of own.checks) add('- '+title+': '+desc);
add('', '### Informationsförvaltning','');
for(const [title,desc] of own.information) add('- '+title+': '+desc);
add('', '### Fastighetsbestånd','');
for(const [local,portfolio] of own.portfolio) add('- '+local+' → '+portfolio);
add('','Kravkällor: '+names(own.topicIds),'');
exportPublications(own);
for(const [title,desc,url] of own.sources) add('- '+title+': '+desc+' — '+url);
add('',own.note,'');
add('## Livscykel','');
for(const p of json.visuals.life){
 const [roleId,example]=json.visuals.ventilationPhases[p.id];
 const role=json.visuals.roles.find(r=>r.id===roleId);
 if(!role||!example)throw new Error('Kontrollera ventilationsexemplet för '+p.id);
 add('### '+p.phase,'',p.question,'','Exempel från skolan – '+example,'Exempel på medverkande roll – '+role.role,'','Underlag: '+p.evidence,'','Kravkällor: '+names(p.topicIds),'');
}
add('## Roller och ansvar','');
for(const p of json.visuals.roles) add('### '+p.role,'',p.tasks,'','Samverkan: '+p.collaborates,'','Underlag: '+p.evidence,'','Kravkällor: '+names(p.topicIds),'');
add('## Kravkarta','');
for(const p of json.visuals.map) add('### '+p.area,'','Kravkällor: '+names(p.requirementIds),'','Möjliga metoder: '+names(p.methodIds),'',p.note,'');
add('## Funktionella beroenden','');
for(const p of json.visuals.dependencies) add('### '+p.scenario,'',p.chain.join(' → '),'',p.note,'','Kravkällor: '+names(p.topicIds),'');
add('---','','# Referensunderlag (referens.md)','',read('referens.md').trimEnd(),'');
const files = { 'knowledge.json': JSON.stringify(json,null,2)+'\n', 'llms-full.txt':out.join('\n') };
let failed = false;
for(const [name,content] of Object.entries(files)) {
  const target=path.join(root,name);
  if(process.argv.includes('--check')){
    if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==content){console.error(name+' behöver regenereras.');failed=true;}
  }else{fs.writeFileSync(target,content,'utf8');console.log(name+' uppdaterad.');}
}
if(failed)process.exitCode=1;
