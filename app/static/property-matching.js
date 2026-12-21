(function(global){
  'use strict';
  const t=text=>global.Any2AnyI18n?.t(text)||text;
  function element(tag,text,parent){const node=document.createElement(tag);if(text)node.textContent=t(text);if(parent)parent.append(node);return node;}
  function type(row){
    const labels={text:'Texte',longtext:'Texte long',number:'Nombre',date:'Date',datetime:'Date et heure',checkbox:'Case à cocher',choice:'Select',relation:'Relation',url:'URL',email:'Email',phone:'Téléphone'};
    return t(row.type==='choice'&&row.multiple?'Select multiple':labels[row.type]||row.type||'Texte');
  }
  function show(group,requestId){return new Promise(resolve=>{
    const previous=document.activeElement,overlay=element('div');overlay.className='overlay property-matching-overlay';
    overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','property-matching-title');
    const dialog=element('div','',overlay);dialog.className='dialog property-matching-dialog';
    const head=element('div','',dialog);head.className='log-head';
    const title=element('h2','Correspondances des propriétés',head);title.id='property-matching-title';
    const content=element('div','',dialog);content.className='property-matching-content';
    const collection=element('h3','',content);collection.textContent=group.collection_name;collection.className='source-text';
    element('p','Les propriétés cochées seront réutilisées. Décochez une propriété pour en créer une nouvelle avec le suffixe (Anytype).',content);
    element('p','Les propriétés sans correspondance seront créées. Les correspondances déjà enregistrées pour une reprise sont conservées.',content);
    const actions=element('div','',content);actions.className='property-matching-actions';
    const all=element('button','Tout réutiliser',actions),none=element('button','Tout créer séparément',actions);
    for(const button of [all,none]){button.type='button';button.className='btn ghost small';}
    const table=element('table','',content),heading=element('tr','',element('thead','',table));
    for(const text of ['Propriété Anytype','Propriété Anytwo','Réutiliser'])element('th',text,heading).setAttribute('scope','col');
    const body=element('tbody','',table),rows=[],counts=new Map();
    for(const row of group.properties)for(const candidate of row.candidates)counts.set(candidate.id,(counts.get(candidate.id)||0)+1);
    for(const spec of group.properties){
      const tr=element('tr','',body),source=element('td','',tr),target=element('td','',tr),reuse=element('td','',tr);
      // Source labels are data; never pass them through the translation catalog.
      element('span','',source).textContent=spec.name;element('small',type(spec),source);
      if(spec.locked){element('span','',target).textContent=spec.target.name;element('small',type(spec.target),target);element('span','Déjà associée',reuse);continue;}
      if(!spec.candidates.length){element('span','Aucune',target);element('span','Création',reuse);rows.push({spec});continue;}
      const checkbox=element('input','',reuse);checkbox.type='checkbox';checkbox.setAttribute('aria-label',t('Réutiliser')+' : '+spec.name);
      let select=null;
      if(spec.candidates.length===1){element('span','',target).textContent=spec.candidates[0].name;element('small',type(spec.candidates[0]),target);}
      else{
        select=element('select','',target);select.setAttribute('aria-label',t('Propriété Anytwo')+' : '+spec.name);
        const placeholder=element('option','Choisir une propriété',select);placeholder.value='';
        for(const candidate of spec.candidates){const option=element('option','',select);option.value=candidate.id;option.textContent=candidate.name+' · '+type(candidate)+' · '+candidate.id;}
      }
      checkbox.checked=spec.candidates.length===1&&counts.get(spec.candidates[0].id)===1;
      rows.push({spec,checkbox,select});
    }
    if([...counts.values()].some(count=>count>1)||rows.some(row=>row.spec.candidates.length>1))
      element('p','Plusieurs correspondances sont possibles : choisissez explicitement les propriétés à réutiliser. Chaque propriété Anytwo peut être associée à une seule propriété Anytype.',content);
    all.addEventListener('click',()=>{for(const row of rows)if(row.checkbox)row.checkbox.checked=row.spec.candidates.length===1&&counts.get(row.spec.candidates[0].id)===1;});
    none.addEventListener('click',()=>{for(const row of rows)if(row.checkbox)row.checkbox.checked=false;});
    const status=element('p','',content);status.setAttribute('role','status');status.className='report-error';
    const footer=element('div','',dialog);footer.className='dialog-footer';
    const cancel=element('button','Arrêter l’import',footer),submit=element('button','Valider les correspondances',footer);
    cancel.type=submit.type='button';cancel.className='btn ghost';submit.className='btn primary';
    const finish=value=>{document.removeEventListener('keydown',keydown);overlay.remove();previous?.focus?.();resolve(value);};
    async function send(path,payload){const response=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}),data=await response.json();if(!response.ok||data.error)throw Error(data.error||'HTTP '+response.status);}
    async function stop(){
      cancel.disabled=submit.disabled=true;
      try{await send('/api/import/cancel',{request_id:requestId});finish(false);}
      catch(error){status.textContent=error.message;cancel.disabled=submit.disabled=false;}
    }
    submit.addEventListener('click',async()=>{
      const choices=Object.create(null),used=new Set();status.textContent='';
      for(const row of rows){
        const selected=row.checkbox?.checked?(row.select?row.select.value:row.spec.candidates[0].id):null;
        if(selected===''){status.textContent=t('Choisissez une propriété Anytwo pour chaque case cochée.');return;}
        if(selected&&used.has(selected)){status.textContent=t('Une propriété Anytwo ne peut pas recevoir deux propriétés Anytype distinctes.');return;}
        if(selected)used.add(selected);choices[row.spec.key]=selected;
      }
      cancel.disabled=submit.disabled=true;
      try{await send('/api/import/properties',{request_id:requestId,review_id:group.review_id,choices});finish(true);}
      catch(error){status.textContent=error.message;cancel.disabled=submit.disabled=false;}
    });
    cancel.addEventListener('click',stop);
    function keydown(event){
      if(event.key==='Escape'){event.preventDefault();if(!cancel.disabled)stop();}
      if(event.key==='Tab'){
        const controls=[...overlay.querySelectorAll('button,input,select')].filter(node=>!node.disabled);
        const first=controls[0],last=controls[controls.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      }
    }
    document.addEventListener('keydown',keydown);document.body.append(overlay);submit.focus();
  });}
  global.Any2AnyPropertyMatching={show};
})(window);
