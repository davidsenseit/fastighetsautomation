'use strict';

// All internal requirement links use a single dialog. The original page stays mounted.
function initRequirementPanel({main,renderPage,renderDetail,hasTopic,onNavigate}){
 const panel=document.getElementById('requirement-panel');
 const content=document.getElementById('panel-content');
 const back=document.getElementById('panel-back');
 const full=document.getElementById('panel-full');
 const close=document.getElementById('panel-close');
 let renderedHash=null,activeKey=null,opener=null,previousOverflow='',pending=false,sequence=0;
 const scrollPositions=new Map();
 let originScroll={x:0,y:0};
 const supported=typeof panel.showModal==='function';
 const topicHash=id=>'#krav/'+id;
 const drawerState=()=>{
  const state=history.state?.faRequirement;
  return state&&state.version===1&&Number.isInteger(state.depth)&&state.depth>0&&
   typeof state.baseHash==='string'&&typeof state.key==='string'&&hasTopic(state.id)&&
   location.hash===topicHash(state.id)?state:null;
 };

 function renderBase(hash){
  onNavigate();
  renderPage(hash);
  renderedHash=hash;
 }
 function show(state){
  if(panel.open&&activeKey===state.key)return;
  const wasOpen=panel.open;
  if(!wasOpen){
   previousOverflow=document.body.style.overflow;
   originScroll={x:window.scrollX,y:window.scrollY};
   document.body.style.overflow='hidden';
  }
  content.innerHTML=renderDetail(state.id);
  back.hidden=state.depth===1;
  full.setAttribute('href',topicHash(state.id));
  if(!wasOpen)panel.showModal();
  activeKey=state.key;
  content.scrollTop=scrollPositions.get(state.key)||0;
  content.querySelector('#requirement-panel-title')?.focus({preventScroll:true});
 }
 function hide(restoreFocus){
  if(!panel.open)return;
  panel.close();
  document.body.style.overflow=previousOverflow;
  activeKey=null;
  content.innerHTML='';
  if(restoreFocus){
   const target=opener?.isConnected?opener:main;
   target.focus({preventScroll:true});
   window.scrollTo(originScroll.x,originScroll.y);
  }
 }
 function sync(){
  pending=false;
  const state=supported?drawerState():null;
  if(state){
   if(renderedHash!==state.baseHash){
    hide(false);
    opener=null;
    renderBase(state.baseHash);
   }
   show(state);
   return;
  }
  const samePage=renderedHash===location.hash;
  hide(samePage);
  if(!samePage){
   opener=null;
   renderBase(location.hash);
   main.focus({preventScroll:true});
  }
 }
 function rememberScroll(){
  if(activeKey)scrollPositions.set(activeKey,content.scrollTop);
 }
 function open(id,trigger){
  const previous=drawerState();
  if(previous&&previous.id===id)return;
  if(!previous){
   opener=trigger;
   scrollPositions.clear();
  }else rememberScroll();
  const state={version:1,id,baseHash:previous?previous.baseHash:renderedHash,
   depth:previous?previous.depth+1:1,key:Date.now().toString(36)+'-'+(++sequence)};
  history.pushState({faRequirement:state},'',topicHash(id));
  sync();
 }
 function goBack(all){
  if(pending)return;
  const state=drawerState();
  if(!state)return;
  rememberScroll();
  pending=true;
  history.go(all?-state.depth:-1);
 }
 function click(event){
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const anchor=event.target.closest('a[href]');
  if(!anchor||anchor.hasAttribute('download')||(anchor.target&&anchor.target!=='_self'))return;
  if(!(main.contains(anchor)||panel.contains(anchor)))return;
  const match=/^#krav\/([^/]+)$/.exec(anchor.getAttribute('href'));
  if(!match||!hasTopic(match[1]))return;
  event.preventDefault();
  if(!pending)open(match[1],anchor);
 }

 if(supported){
  document.addEventListener('click',click);
  back.addEventListener('click',()=>goBack(false));
  close.addEventListener('click',()=>goBack(true));
  panel.addEventListener('cancel',event=>{event.preventDefault();goBack(true)});
  // A backdrop click closes the whole drawer, not just its current requirement.
  let outsidePress=false;
  const outside=event=>{
   const rect=panel.getBoundingClientRect();
   return event.target===panel&&(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom);
  };
  panel.addEventListener('pointerdown',event=>{outsidePress=outside(event)});
  panel.addEventListener('click',event=>{if(outsidePress&&outside(event))goBack(true);outsidePress=false});
  content.addEventListener('scroll',rememberScroll,{passive:true});
 }
 // A pushState does not dispatch either event. Browser traversal can dispatch both;
 // sync is idempotent so it never rebuilds the background for drawer-only entries.
 window.addEventListener('popstate',sync);
 window.addEventListener('hashchange',sync);
 const initial= supported?drawerState():null;
 renderBase(initial?initial.baseHash:location.hash);
 if(initial)show(initial);

 // In-place choices keep focus and scroll. A subsequent drawer must return to this URL.
 return function pushViewHash(hash){
  history.pushState(null,'',hash);
  renderedHash=hash;
 };
}
