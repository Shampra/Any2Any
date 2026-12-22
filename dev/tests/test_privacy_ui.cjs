'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function harness({exists=true,busy=false,confirm=true,fail=false}={}){
 const calls=[],state={exists,busy},elements=[];
 const create=tag=>{const el={tag,textContent:'',hidden:false,disabled:false,isConnected:true,children:[],
  append(...nodes){this.children.push(...nodes);},setAttribute(){},addEventListener(name,fn){this[name]=fn;}};elements.push(el);return el;};
 const window={confirm:()=>confirm,Any2AnyI18n:{t:s=>s}};
 const ctx={window,document:{createElement:create},fetch:async(path,options)=>{
  calls.push([path,options]);const clear=path.endsWith('/clear');
  if(clear&&!fail)state.exists=false;
  return {ok:!clear||!fail,json:async()=>clear&&fail?{error:'Busy'}:clear?{removed_bytes:42}:state};
 }};
 vm.runInNewContext(fs.readFileSync('app/static/privacy.js','utf8'),ctx);
 const root=create('root');const card=window.Any2AnyPrivacy.append(root,{status:'interrupted'});
 return {root,card,calls,state,window,elements};
}
(async()=>{
 let h=harness();await flush();assert.equal(h.card.box.hidden,false);assert.equal(h.card.button.disabled,false);
 assert(h.card.box.children.some(el=>el.textContent==='Chaque import effectué enregistre un journal pour permettre la reprise.'));
 assert(h.card.box.children.some(el=>el.tag==='ul'&&el.children.length===2));
 assert.equal(h.calls.filter(([p])=>p.endsWith('/clear')).length,0,'Displaying a report never deletes data');
 h=harness({confirm:false});await flush();await h.card.button.click();assert.equal(h.calls.length,1);
 h=harness();await flush();await h.card.button.click();assert.equal(h.calls.filter(([p])=>p.endsWith('/clear')).length,1);
 assert.equal(h.card.button.disabled,true);assert(h.card.status.textContent.includes('supprimées'));
 h=harness({busy:true});await flush();assert.equal(h.card.button.disabled,true);
 await h.card.button.click();assert.equal(h.calls.length,1,'Busy imports cannot be cleared');
 h.state.busy=false;await h.window.Any2AnyPrivacy.refresh();assert.equal(h.card.button.disabled,false);
 h=harness({exists:false});await flush();assert.equal(h.card.box.hidden,true);
 h=harness({fail:true});await flush();await h.card.button.click();assert.equal(h.card.status.textContent,'Busy');assert.equal(h.card.button.disabled,false);
 h=harness();const compact=h.window.Any2AnyPrivacy.append(h.root,{}, {compact:true});await flush();assert.equal(compact.box.hidden,false);assert.equal(compact.box.children.find(node=>node.tag==='section').hidden,false,'Compact cleanup must expose its action card');
 console.log('7 privacy UI scenarios passed.');
 const elements=new Map(),posts=[];
 const get=id=>{if(!elements.has(id))elements.set(id,{value:'31009',checked:false,classList:{toggle(){}},textContent:''});return elements.get(id);};
 const popup={location:{href:'about:blank'},focus(){},close(){this.closed=true;}};
 const context={window:{open:()=>popup},document:{getElementById:get},setTimeout:()=>0,
  fetch:async(path,options)=>{posts.push([path,JSON.parse(options.body)]);return {ok:true,json:async()=>({ok:true})};}};
 vm.createContext(context);
 vm.runInContext(fs.readFileSync('app/static/app.js','utf8').split('(async function init(){')[0],context);
 await vm.runInContext('pairStart()',context);
 assert.deepEqual(posts[0],['/api/config',{anytype_port:31009,anytype_remember:false}]);
 assert.equal(popup.location.href,'/pair.html?port=31009');
 get('anytype-remember').checked=true;posts.length=0;await vm.runInContext('pairStart()',context);
 assert.equal(posts[0][1].anytype_remember,true);
 console.log('2 authorization preference scenarios passed.');
})().catch(error=>{console.error(error);process.exit(1);});
