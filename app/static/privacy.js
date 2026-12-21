/* Local Anytype resume data: never deleted automatically. */
(function(global){
  'use strict';
  const cards=new Set(), t=text=>global.Any2AnyI18n?.t(text)||text;
  async function api(path,options={}){
    const response=await fetch(path,{cache:'no-store',...options}),data=await response.json();
    if(!response.ok||data.error)throw Error(data.error||'HTTP '+response.status);
    return data;
  }
  function line(parent,text,tag='p'){
    const element=document.createElement(tag);element.textContent=t(text);parent.append(element);return element;
  }
  async function update(card){
    try{
      const state=await api('/api/resume');
      if(!card.root.isConnected){cards.delete(card);return;}
      card.box.hidden=!state.exists&&!card.always;
      card.button.disabled=!state.exists||state.busy||card.clearing;
      if(state.busy&&card.retries<3&&global.setTimeout){card.retries++;global.setTimeout(()=>update(card),1000);}
      card.status.textContent=t(state.busy?'Nettoyage indisponible pendant un import.':state.exists?'Conservez ces données pour reprendre un import ou éviter les doublons lors des prochains imports.':'Aucune donnée de reprise à supprimer.');
    }catch(error){card.status.textContent=error.message;card.button.disabled=true;}
  }
  function append(root,report={},options={}){
    const box=document.createElement('section');box.className='report-warning-box';box.hidden=true;root.append(box);
    line(box,'Données de reprise Anytype','h3');
    line(box,'Ce journal concerne tous les imports Anytype de ce profil, pas uniquement ce bilan.');
    if(report.status==='interrupted'||(report.errors||[]).length||report.totals?.error||(report.resume?.uncertain||[]).length)
      line(box,'Import incomplet ou incertain : gardez les données de reprise pour poursuivre sans recréer les éléments déjà importés.');
    line(box,'La suppression efface le journal et ses fichiers SQLite annexes. Les documents Anytwo, les bilans et les autorisations sont conservés. Un prochain import pourra créer des doublons.');
    const status=line(box,'','p');status.setAttribute('role','status');
    const button=line(box,'Supprimer les données de reprise','button');button.type='button';button.className='btn ghost small';button.disabled=true;
    const card={root,box,status,button,always:!!options.always,clearing:false,retries:0};cards.add(card);
    button.addEventListener('click',async()=>{
      if(button.disabled||!global.confirm(t('Supprimer les données de reprise de tous les imports Anytype de ce profil ? Vous perdrez les correspondances utilisées pour reprendre et éviter les doublons. Les documents Anytwo, bilans et autorisations seront conservés.')))return;
      card.clearing=true;button.disabled=true;
      try{
        await api('/api/resume/clear',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
        await refresh();box.hidden=false;status.textContent=t('Données de reprise supprimées. Les documents Anytwo, bilans et autorisations sont conservés.');
      }catch(error){status.textContent=error.message;button.disabled=false;}
      finally{card.clearing=false;}
    });
    update(card);return card;
  }
  async function refresh(){await Promise.all([...cards].map(update));}
  global.Any2AnyPrivacy={append,refresh};
})(window);
