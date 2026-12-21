'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function harness(group,{fail=false}={}){
 const nodes=[],calls=[],document={activeElement:null,addEventListener(){},removeEventListener(){}};
 class Element{
  constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.textContent='';this.value='';this.checked=false;this.disabled=false;nodes.push(this);}
  append(...children){this.children.push(...children);}setAttribute(){}addEventListener(name,fn){this.handlers[name]=fn;}
  focus(){document.activeElement=this;}remove(){this.removed=true;}
  querySelectorAll(){return nodes.filter(node=>['button','input','select'].includes(node.tag));}
 }
 document.createElement=tag=>new Element(tag);document.body=new Element('body');
 const context={window:{},document,fetch:async(path,options)=>{
  calls.push([path,JSON.parse(options.body)]);return {ok:!fail,json:async()=>fail?{error:'Try again'}:{ok:true}};
 }};
 vm.runInNewContext(fs.readFileSync('app/static/property-matching.js','utf8'),context);
 const promise=context.window.Any2AnyPropertyMatching.show(group,'job');
 return {nodes,calls,promise,button:text=>nodes.find(node=>node.tag==='button'&&node.textContent===text),checks:()=>nodes.filter(node=>node.tag==='input')};
}
const candidate={id:'p',name:'Date',type:'date'};
const row=(key,candidates=[candidate])=>({key,name:'Date',type:'date',candidates});
const group=properties=>({review_id:'review',collection_name:'Source name',properties});
(async()=>{
 let h=harness(group([row('a'),row('b',[])]));
 assert.equal(h.nodes.filter(node=>node.className==='overlay property-matching-overlay').length,1);
 assert.equal(h.checks().length,1);assert.equal(h.checks()[0].checked,true);
 assert(h.nodes.some(node=>node.textContent==='Aucune'));
 await h.button('Valider les correspondances').handlers.click();assert.equal(await h.promise,true);
 assert.deepEqual(h.calls,[['/api/import/properties',{request_id:'job',review_id:'review',choices:{a:'p',b:null}}]]);

 h=harness(group([row('a'),row('b',[{...candidate,id:'p2'}])]));
 h.button('Tout créer séparément').handlers.click();assert(h.checks().every(node=>!node.checked));
 h.button('Tout réutiliser').handlers.click();assert(h.checks().every(node=>node.checked));
 h.checks()[0].checked=false;
 await h.button('Valider les correspondances').handlers.click();await h.promise;
 assert.deepEqual(h.calls[0][1].choices,{a:null,b:'p2'});

 h=harness(group([row('a'),row('b')]));assert(h.checks().every(node=>!node.checked),'Ambiguous matches must not be preselected');
 h.checks().forEach(node=>node.checked=true);
 await h.button('Valider les correspondances').handlers.click();assert.equal(h.calls.length,0);
 h.checks()[1].checked=false;await h.button('Valider les correspondances').handlers.click();await h.promise;
 assert.deepEqual(h.calls[0][1].choices,{a:'p',b:null});

 h=harness(group([row('a',[candidate,{...candidate,id:'p2'}])]));h.checks()[0].checked=true;
 await h.button('Valider les correspondances').handlers.click();assert.equal(h.calls.length,0);
 h.nodes.find(node=>node.tag==='select').value='p2';
 await h.button('Valider les correspondances').handlers.click();await h.promise;assert.equal(h.calls[0][1].choices.a,'p2');

 h=harness(group([row('a')]),{fail:true});await h.button('Valider les correspondances').handlers.click();
 assert(h.nodes.some(node=>node.textContent==='Try again'));assert.equal(h.button('Valider les correspondances').disabled,false);

 h=harness(group([row('a')]));await h.button('Arrêter l’import').handlers.click();assert.equal(await h.promise,false);
 assert.deepEqual(h.calls,[['/api/import/cancel',{request_id:'job'}]]);

 h=harness(group([{...row('old',[]),locked:true,target:candidate},row('new',[])]));
 assert.equal(h.checks().length,0);await h.button('Valider les correspondances').handlers.click();await h.promise;
 assert.deepEqual(h.calls[0][1].choices,{new:null});
 console.log('7 collection property-matching UI scenarios passed.');
})().catch(error=>{console.error(error);process.exit(1);});
