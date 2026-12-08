'use strict';
// Standardläget: mörk navigation och ljusa innehållsytor på alla sidor.
(function(){
 const root=document.documentElement,select=document.getElementById('theme-select');
 const valid=['standard','light','dark'];let value='standard';
 try{const saved=localStorage.getItem('fa-color-theme');if(valid.includes(saved))value=saved}catch{}
 function apply(next){value=valid.includes(next)?next:'standard';root.dataset.theme=value;select.value=value}
 function route(){const page=location.hash.slice(1).split('/')[0];document.body.dataset.page=page||'oversikt';if(!['oversikt','bibliotek','krav','arkitektur','teknik','samband','exempel','om'].includes(page))document.body.dataset.page='oversikt'}
 apply(value);route();
 select.addEventListener('change',()=>{apply(select.value);try{localStorage.setItem('fa-color-theme',value)}catch{}});
 window.addEventListener('hashchange',route);
})();
