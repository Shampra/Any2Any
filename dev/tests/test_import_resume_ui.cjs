'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
function harness(fail=false){
 const elements=new Map(),calls=[];
 const get=id=>{if(!elements.has(id))elements.set(id,{textContent:'',disabled:false,children:[],
  classList:{toggle(name,value){this[name]=value;}},append(...nodes){this.children.push(...nodes);},remove(){}});return elements.get(id);};
 const context={document:{getElementById:get,createElement:()=>({remove(){}})},
  setTimeout:()=>0,console,window:{},fetch:async(path,options)=>{
   calls.push([path,options]);return {ok:!fail,json:async()=>fail?{error:'Could not stop'}:{stopping:true}};
  }};
 vm.createContext(context);
 const source=fs.readFileSync('app/static/app.js','utf8').split('(async function init(){')[0];
 vm.runInContext(source,context);return {context,get,calls};
}
(async()=>{
 let h=harness();
 await vm.runInContext('S.importRunning=true;S.importJob="job";S.simulation={abort(){throw Error("Must keep reading the report")}};closeLog()',h.context);
 assert.equal(h.calls[0][0],'/api/import/cancel');
 assert.equal(JSON.parse(h.calls[0][1].body).request_id,'job');
 assert.equal(h.calls[0][1].headers['Content-Type'],'application/json');
 assert.equal(h.get('stop-log').disabled,true);
 assert(h.get('log-status').textContent.includes('enregistrement'));
 h=harness(true);await vm.runInContext('S.importRunning=true;S.importJob="job";closeLog()',h.context);
 assert.equal(h.get('stop-log').disabled,false,'A failed stop can be retried');
 h=harness();await vm.runInContext('S.importRunning=true;S.importJob=null;closeLog()',h.context);
 assert.equal(h.calls.length,0,'Do not stop an unidentified job');
 h=harness();await vm.runInContext('closeLog()',h.context);
 assert.equal(h.get('log-overlay').classList.hidden,true);
 console.log('4 Anytype stop scenarios passed: explicit request, report retained, retry and idle close.');
})().catch(error=>{console.error(error);process.exit(1);});
