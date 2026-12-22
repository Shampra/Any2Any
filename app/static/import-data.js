(function(global){
 'use strict';
 const cards=new Map(),t=s=>global.Any2AnyI18n?.t(s)||s;
 function node(tag,text,parent){const n=document.createElement(tag);n.textContent=t(text);parent.append(n);return n;}
 async function request(url,body){const r=await fetch(url,{cache:'no-store',...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})}),d=await r.json();if(!r.ok||d.error)throw Error(d.error||'HTTP '+r.status);return d;}
 async function update(card){
  try{
   const state=await request('/api/import-data?source_kind='+card.kind+(card.space?'&source_space='+encodeURIComponent(card.space):''));
   if(cards.get(card.root)!==card)return;
   card.root.hidden=!state.exists;card.all.disabled=state.busy;card.scoped.hidden=!state.concerned;card.scoped.disabled=state.busy||!state.concerned;
  }catch(error){card.status.textContent=error.message;card.all.disabled=card.scoped.disabled=true;}
 }
 function mount(root,kind,space){
  if(!root)return;
  const old=cards.get(root);if(old&&old.kind===kind&&old.space===space)return;
  root.replaceChildren();root.hidden=true;root.className='import-history';
  node('h3','Imports précédents',root);
  node('p',kind==='notion'?'Données temporaires de lecture Notion pour cette session. Leur suppression ne supprime pas les documents importés.':'Les données enregistrées permettent de reprendre les imports et d’éviter les doublons. Leur suppression ne supprime pas les documents importés.',root);
  const actions=node('div','',root);actions.className='resume-actions';
  const all=node('button','Supprimer toutes les données d’import',actions),scoped=node('button','Supprimer les données d’import concernées',actions);
  for(const button of [all,scoped]){button.type='button';button.className='btn ghost small';button.disabled=true;}
  scoped.hidden=true;const status=node('p','',root);status.setAttribute('role','status');
  const card={root,kind,space,all,scoped,status};cards.set(root,card);
  async function clear(targeted){
   if(!global.confirm(t('Supprimer ces données locales d’import ? Les documents dans Anytwo seront conservés.')))return;
   all.disabled=scoped.disabled=true;
   try{await request('/api/import-data/clear',{source_kind:kind,...(targeted?{source_space:space}:{})});await refresh();await global.Any2AnyPrivacy?.refresh();}
   catch(error){status.textContent=error.message;await update(card);}
  }
  all.addEventListener('click',()=>clear(false));scoped.addEventListener('click',()=>clear(true));update(card);
 }
 async function refresh(){await Promise.all([...cards.values()].map(update));}
 global.Any2AnyImportData={mount,refresh};
})(window);
