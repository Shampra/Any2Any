const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const stores={anytype:new Set(['Anypouet']),notion:new Set(['Sri'])};
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.hidden=false;this.disabled=false;}
 append(n){this.children.push(n);}replaceChildren(){this.children=[];}setAttribute(){}addEventListener(key,fn){this.handlers[key]=fn;}
}
const context={window:{confirm:()=>true},document:{createElement:tag=>new Element(tag)},fetch:async(url,options={})=>{
 let kind,space;
 if(options.body){const data=JSON.parse(options.body);kind=data.source_kind;space=data.source_space;if(space)stores[kind].delete(space);else stores[kind].clear();}
 else {const params=new URL(url,'http://local').searchParams;kind=params.get('source_kind');space=params.get('source_space');}
 return {ok:true,json:async()=>({exists:stores[kind].size>0,concerned:stores[kind].has(space),busy:false})};
}};
vm.runInNewContext(fs.readFileSync('app/static/import-data.js','utf8'),context);
assert(/\[hidden\]\s*\{\s*display\s*:\s*none\s*!important/.test(fs.readFileSync('app/static/style.css','utf8')),'Hidden buttons must remain invisible despite .btn display:inline-flex');
const api=context.window.Any2AnyImportData,root=new Element('root'),notion=new Element('root'),flush=()=>new Promise(resolve=>setImmediate(resolve));
const buttons=root=>root.children[2].children;
(async()=>{
 api.mount(root,'anytype','Anypouet');api.mount(notion,'notion','Sri');await flush();
 assert(!root.hidden&&!buttons(root)[1].hidden);
 api.mount(root,'anytype','Other');await flush();assert(!root.hidden&&buttons(root)[1].hidden&&buttons(root)[1].disabled);
 api.mount(root,'anytype','Anypouet');await flush();assert(!buttons(root)[1].hidden);
 await buttons(root)[1].handlers.click();assert(root.hidden);assert(!notion.hidden);
 stores.anytype.add('Anypouet');await api.refresh();assert(!root.hidden);
 await buttons(notion)[0].handlers.click();assert(notion.hidden);assert(!root.hidden);
 await buttons(root)[0].handlers.click();assert(root.hidden);
 console.log('Import data UI: source switching, scoped deletion, global deletion and Anytype/Notion isolation passed.');
})().catch(error=>{console.error(error);process.exit(1);});
