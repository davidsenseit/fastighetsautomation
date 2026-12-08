'use strict';
// Systemläget följer enhetens färgtema; manuella val har företräde.
(function(){
 const root=document.documentElement,select=document.getElementById('theme-select');
 const valid=['system','light','dark'];
 const preference=typeof window.matchMedia==='function'?window.matchMedia('(prefers-color-scheme: dark)'):null;
 let value='system';
 try{
  const saved=localStorage.getItem('fa-color-theme');
  if(valid.includes(saved))value=saved;
  else if(saved==='standard')localStorage.setItem('fa-color-theme','system');
 }catch{}
 function render(){root.dataset.theme=value==='system'?(preference&&preference.matches?'dark':'light'):value}
 function apply(next){value=valid.includes(next)?next:'system';select.value=value;render()}
 function route(){const page=location.hash.slice(1).split('/')[0];document.body.dataset.page=page||'oversikt';if(!['oversikt','bibliotek','krav','arkitektur','teknik','samband','exempel','om'].includes(page))document.body.dataset.page='oversikt'}
 apply(value);route();
 select.addEventListener('change',()=>{apply(select.value);try{localStorage.setItem('fa-color-theme',value)}catch{}});
 function systemChanged(){if(value==='system')render()}
 if(preference){
  if(typeof preference.addEventListener==='function')preference.addEventListener('change',systemChanged);
  else if(typeof preference.addListener==='function')preference.addListener(systemChanged);
 }
 window.addEventListener('hashchange',route);
})();
