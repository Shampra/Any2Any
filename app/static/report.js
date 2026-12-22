(function(global){
 'use strict';
 const t=s=>global.Any2AnyI18n?.t(s)||s;
 function el(tag,text,parent){const n=document.createElement(tag);if(text)n.textContent=t(text);if(parent)parent.append(n);return n;}
 const types={collection:['🗂','Collection'],bookmark:['🔖','Bookmark'],page:['📄','Page'],template:['📋','Template'],file:['📎','Fichier'],chat:['💬','Chat']};
 function path(reason,name,kind="Page"){
  const rules=[[/^Sélectionné via l’espace « (.*) »$/,'Espace'],[/^Sélectionné via la collection « (.*) »$/,'Collection'],[/^Sélectionné via le type « (.*) »$/,'Type'],[/^Document de la vue intégrée de « (.*) »$/,'Vue dans la page'],[/^Lié à « (.*) »$/,'Page liée depuis'],[/^Template du type source « (.*) »$/,'Template du type']];
  for(const [rx,label] of rules){const match=reason.match(rx);if(match)return t(label)+' « '+match[1]+' » > '+t(kind)+' « '+name+' »';}
  const labels={'Sélectionné individuellement':'Sélection directe','Compléter les liens d’un import précédent':'Reprise des liens','Option archive des chats de l’espace source':'Archive de chat','Lié indirectement à la sélection':'Lien indirect'};
  return t(labels[reason]||reason)+' > '+t(kind)+' « '+name+' »';
 }
 function items(report){
  const rows=(report.objects||[]).map(row=>({...row,issues:[...(row.issues||[])],errors:[...(row.errors||[])]}));
  for(const col of report.collections||[]){let row=rows.find(row=>row.source_id===col.source_id);if(!row){row={...col,object_type:'collection',status:col.issues?.length?'partial':'imported',errors:[],issues:[]};rows.push(row);}row.category='collection';row.issues=[...new Set([...row.issues,...(col.issues||[])])];}
  const templates=new Set((report.templates?.objects||[]).map(row=>row.source_id));
  for(const row of rows){const type=String(row.object_type||'page').toLowerCase();row.category=row.category||(templates.has(row.source_id)||type.includes('template')?'template':type.includes('bookmark')?'bookmark':type.includes('chat')?'chat':['file','image','audio','video','pdf'].includes(type)?'file':'page');}
  for(const file of report.files||[]){if(rows.some(row=>row.source_id===file.source_id))continue;rows.push({name:file.name,source_id:file.source_id,target_id:file.target_id,category:'file',status:'imported',reused:file.action==='reused',issues:[],errors:[],reason:['Fichier joint']});}
  return rows;
 }
 function render(root,report){
  root.replaceChildren();const rows=items(report),totals=report.totals||{},reused=rows.filter(row=>row.reused).length;
  const head=el('header','',root);head.className='report-fixed-heading';el('h3',`Bilan : ${rows.length} objet(s)`,head);
  const body=el('div','',root);body.className='report-scroll-body';

  const metrics=el('p','',body);metrics.textContent=[t('OK')+' : '+rows.filter(row=>!row.reused&&!row.errors.length&&!row.issues.length&&row.status==='imported').length,t('Déjà importés')+' : '+reused,t('Import partiel')+' : '+rows.filter(row=>!row.reused&&!row.errors.length&&(row.status==='partial'||row.issues.length)).length,t('Erreurs')+' : '+rows.filter(row=>row.errors.length||row.status==='error').length].join(' · ');
  const errors=el('section','',body);errors.className='report-errors';
  if(report.status==='interrupted')el('p','Import interrompu : le bilan est partiel.',errors);
  for(const error of report.errors||[])el('p',error,errors);
  for(const row of rows)for(const error of row.errors){const p=el('p','',errors);el('span','',p).textContent=row.name+' : ';el('span',error,p);}
  if(report.resume?.uncertain?.length){el('h4','Créations au résultat incertain',errors);for(const [kind,key] of report.resume.uncertain)el('p',kind+' : '+key,errors);}
  const nav=el('div','',body);nav.className='report-view-switch';el('span','Voir le détail :',nav);const objects=el('button','Par objet',nav),issues=el('button','Par incompatibilité',nav);
  const filters=el('div','',body);filters.className='report-controls';const select=el('select','',filters);select.setAttribute('aria-label',t('Type d’objet'));
  for(const [value,label] of [['','Tous les types'],...Object.entries(types).map(([k,v])=>[k,v[1]])]){const option=el('option',label,select);option.value=value;}
  const search=el('input','',filters);search.type='search';search.placeholder=t('Rechercher un objet');search.setAttribute('aria-label',t('Rechercher un objet'));
  const list=el('div','',body);let mode='objects';
  function rowElement(row,parent){
   const d=el('details','',parent);d.className='report-item';d.open=true;const s=el('summary','',d),kind=types[row.category]||types.page;
   const expandable=!!row.errors.length||(!row.reused&&!!row.issues.length);
   d.className+=' '+(expandable?'expandable':'plain');
   if(expandable)el('span','▾',s).className='report-chevron';else s.addEventListener('click',event=>event.preventDefault());
   el('span',kind[0],s);el('span','',s).textContent=row.name||t('Sans titre');
   const info=el('button','?',s);info.type='button';info.tabIndex=0;info.className='report-info';info.title=[t(kind[1]),'ID Anytype : '+(row.source_id||'—'),...(row.reason||[]).map(reason=>path(reason,row.name,kind[1]))].join('\n');
   const tip=el('span','',s);tip.className='report-tooltip';tip.hidden=true;tip.textContent=info.title;info.removeAttribute?.('title');
   const show=()=>{tip.hidden=false;if(info.getBoundingClientRect){const r=info.getBoundingClientRect();tip.style.left=Math.max(12,Math.min(r.left,global.innerWidth-340))+'px';tip.style.top=Math.max(12,Math.min(r.bottom+6,global.innerHeight-180))+'px';}};const hide=()=>{tip.hidden=true;};
   info.addEventListener('mouseenter',show);info.addEventListener('mouseleave',hide);info.addEventListener('focus',show);info.addEventListener('blur',hide);
   info.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();show();});
   info.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();hide();}});
   const badge=el('span',row.errors.length||row.status==='error'?'Erreur':row.reused?'Déjà importé':row.status==='partial'||row.issues.length?'Import partiel':'OK',s);
   badge.className='report-badge '+(row.errors.length||row.status==='error'?'error':row.reused||row.status==='imported'&&!row.issues.length?'ok':'partial');
   if(row.reused&&!row.errors.length)return;
   for(const error of row.errors)el('p',error,d).className='report-error';for(const issue of row.issues)el('p',issue,d).className='report-issue';
  }
  function refresh(){
   list.replaceChildren();objects.setAttribute('aria-pressed',mode==='objects');issues.setAttribute('aria-pressed',mode==='issues');
   const visible=rows.filter(row=>(!select.value||row.category===select.value)&&String(row.name||'').toLocaleLowerCase().includes(search.value.toLocaleLowerCase()));
   if(mode==='objects'){for(const row of visible)rowElement(row,list);return;}
   const groups=new Map();for(const row of visible)if(!row.reused)for(const issue of new Set(row.issues)){if(!groups.has(issue))groups.set(issue,[]);groups.get(issue).push(row);}
   for(const [issue,objects] of groups){const d=el('details','',list);d.open=true;d.className='report-issue-group';const summary=el('summary','',d);el('span','▾',summary).className='report-chevron';el('span',issue,summary);el('span',' · '+objects.length,summary);for(const row of objects)rowElement(row,d);}
   for(const [issue,count] of Object.entries(report.warnings||{}))if(!groups.has(issue)&&!rows.some(row=>row.issues.includes(issue)))el('p',issue+' · '+count,list);
   if(!groups.size)el('p','Aucune incompatibilité pour cette sélection.',list);
  }
  objects.addEventListener('click',()=>{mode='objects';refresh();});issues.addEventListener('click',()=>{mode='issues';refresh();});select.addEventListener('change',refresh);search.addEventListener('input',refresh);refresh();
  const resume=document.getElementById('report-resume');if(resume){resume.replaceChildren();resume.classList?.remove('hidden');global.Any2AnyPrivacy?.append(resume,report,{always:true});}const log=document.getElementById('technical-log');if(log)log.open=false;
 }
 global.Any2AnyReport={render,items,path};
})(window);
