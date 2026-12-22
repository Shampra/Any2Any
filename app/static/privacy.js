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
      const state=await api('/api/resume'+(card.query||''));
      if(!card.box.isConnected){cards.delete(card);return;}
      card.box.hidden=!state.exists&&!card.always;
      card.button.disabled=!state.exists||state.busy||card.clearing;
      card.last.disabled=!state.last||state.busy||card.clearing||card.lastDone;card.runId=state.last;
      if(state.busy&&card.retries<3&&global.setTimeout){card.retries++;global.setTimeout(()=>update(card),1000);}
      card.status.textContent=t(state.busy?'Nettoyage indisponible pendant un import.':state.exists?'':'Aucune donnée de reprise à supprimer.');
    }catch(error){card.status.textContent=error.message;card.button.disabled=true;}
  }
  function append(root,report={},options={}){
    let wrapper=null;
    if(options.compact){wrapper=document.createElement('details');wrapper.className='resume-compact';line(wrapper,'Supprimer les données de reprise','summary');root.append(wrapper);root=wrapper;}
    const box=document.createElement('section');box.className='resume-card';box.hidden=!wrapper;if(wrapper)wrapper.hidden=true;root.append(box);
    line(box,'Données de reprise Anytype','h3');
    line(box,'Chaque import effectué enregistre un journal pour permettre la reprise.');
    const bullets=line(box,'','ul');
    line(bullets,'Conservez ces données pour reprendre un import ou éviter les doublons lors des prochains imports.','li');
    line(bullets,'Supprimez-les pour repartir de zéro ou ne pas conserver le journal sur cet ordinateur.','li');
    const status=line(box,'','p');status.setAttribute('role','status');
    const actions=line(box,'','div');actions.className='resume-actions';
    const button=line(actions,'Supprimer les données de reprise','button');button.type='button';button.className='btn ghost small';button.disabled=true;
    button.textContent=t('Supprimer toutes les données de reprise');
    const last=line(actions,'Supprimer les données du dernier import','button');last.type='button';last.className='btn ghost small';last.disabled=true;
    const card={root,box:wrapper||box,status,button,last,lastDone:false,runId:null,always:!!options.always,clearing:false,retries:0,query:options.query||''};cards.add(card);
    last.addEventListener('click',async()=>{
      if(last.disabled||!global.confirm(t('Supprimer les données de reprise du dernier import ? Les correspondances utilisées par d’autres imports seront conservées.')))return;
      card.clearing=true;last.disabled=button.disabled=true;
      try{await api('/api/resume/clear',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({last:true,run_id:card.runId})});card.lastDone=true;await refresh();status.textContent=t('Données du dernier import supprimées. Les correspondances partagées ont été conservées.');}
      catch(error){status.textContent=error.message;}finally{card.clearing=false;button.disabled=false;}
    });
    button.addEventListener('click',async()=>{
      if(button.disabled||!global.confirm(t('Supprimer les données de reprise de tous les imports Anytype de ce profil ? Vous perdrez les correspondances utilisées pour reprendre et éviter les doublons. Les documents Anytwo, bilans et autorisations seront conservés.')))return;
      card.clearing=true;button.disabled=true;
      try{
        await api('/api/resume/clear',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
        card.lastDone=true;await refresh();box.hidden=false;status.textContent=t('Données de reprise supprimées. Les documents Anytwo, bilans et autorisations sont conservés.');
      }catch(error){status.textContent=error.message;button.disabled=false;}
      finally{card.clearing=false;}
    });
    update(card);return card;
  }
  async function refresh(){await Promise.all([...cards].map(update));}
  global.Any2AnyPrivacy={append,refresh};
})(window);
