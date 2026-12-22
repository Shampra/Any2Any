const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const nodes=[];
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.textContent='';this.value='';this.className='';nodes.push(this);}
 append(...items){this.children.push(...items);}replaceChildren(){this.children=[];}setAttribute(){}addEventListener(key,fn){this.handlers[key]=fn;}
}
const resume=new Element('section'),privacyTargets=[];
const log={open:true},context={window:{Any2AnyPrivacy:{append:target=>privacyTargets.push(target)}},document:{createElement:tag=>new Element(tag),getElementById:id=>id==='technical-log'?log:id==='report-resume'?resume:null}};
vm.runInNewContext(fs.readFileSync('app/static/report.js','utf8'),context);
const root=new Element('root'),report={objects:[
 {source_id:'a',name:'Failed page',object_type:'page',status:'error',errors:['Objet source non lisible'],reason:['Sélectionné via la collection « Books »']},
 {source_id:'b',name:'Reused page',object_type:'page',status:'imported',reused:true,issues:['Old warning']},
 {source_id:'c',name:'Collection',status:'imported',issues:['Missing color']}
],collections:[{source_id:'c',name:'Collection',issues:['Missing color']}]};
context.window.Any2AnyReport.render(root,report);
assert.equal(privacyTargets[0],resume);assert(!root.children.includes(resume));assert.equal(root.children[0].className,'report-fixed-heading');assert.equal(root.children[1].className,'report-scroll-body');
assert.equal(log.open,false);assert(nodes.some(n=>n.textContent==='Objet source non lisible'));
assert(nodes.some(n=>n.title?.includes('Collection « Books » > Page « Failed page »')));
assert.equal(context.window.Any2AnyReport.items(report).filter(r=>r.category==='collection').length,1);
nodes.find(n=>n.textContent==='Par incompatibilité').handlers.click();
assert(nodes.some(n=>n.textContent==='Missing color'));
assert(!nodes.some(n=>n.textContent==='Old warning'),'Reused objects do not repeat old adaptations');
const selector=nodes.find(n=>n.tag==='select');selector.value='collection';selector.handlers.change();
nodes.find(n=>n.textContent==='Par objet').handlers.click();
const body=root.children[root.children.length-1],list=body.children[body.children.length-1];assert.equal(list.children.length,1);
console.log('Report scenarios passed: immediate errors, typed provenance, collection merging, reused items and category filtering.');

const info=nodes.find(n=>n.className==='report-info');let stopped=false,prevented=false;info.handlers.click({preventDefault(){prevented=true;},stopPropagation(){stopped=true;}});assert(stopped&&prevented);assert(nodes.some(n=>n.className==='report-tooltip'&&!n.hidden));assert(nodes.some(n=>n.className==='report-item expandable'&&n.open));

vm.runInNewContext(fs.readFileSync('app/static/app.js','utf8').split('(async function init(){')[0],context);
assert.deepEqual(Array.from(vm.runInNewContext('inventoryObjectIds({types:[{items:[{id:"a"},{id:"b"}]},{items:[{id:"a"}]}]})',context)),['a','b']);
