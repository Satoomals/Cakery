
'use strict';
// Jalankan fungsi penyimpanan dan sinkronisasi aplikasi dengan penyimpanan sementara.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const app=fs.readFileSync('docs/app.js','utf8');
const model=fs.readFileSync('docs/model.js','utf8');
const part=(s,e)=>app.slice(app.indexOf(s),app.indexOf(e));
const setup=[
 model,part('let db=fresh()', 'const destinations='),part('function load(){','function finish('),
 part('let link=null,','function paintSync('),part('function markFailure(', 'function scheduleSync('),part('async function pump()', 'const syncMessage=')
].join('\n');
async function run(){
 const memory=new Map();
 const localStorage={getItem:key=>memory.get(key)??null,setItem:(key,value)=>memory.set(key,value),removeItem:key=>memory.delete(key)};
 const serverMode=true,document={hidden:false},dialog={open:false},paintSync=()=>{},notify=()=>{},render=()=>{},scheduleSync=()=>{};
 let calls=0;
 const bookClient={exchange:async (link,d)=>{
  calls++;
  assert.equal(d._sync,undefined);
  return {ack:{uid:'sample',rev:link.rev+1,updated:1}}
 }};
 load();
 change(d=>d.brand='Tes');await pump();assert.equal(calls,0);
 storeBook(db,{uid:'sample',rev:1,pending:false});
 change(d=>d.owner='Pemilik');
 load();assert.equal(link.pending,true);assert.equal(db.owner,'Pemilik');
 dialog.open=true;await pump();assert.equal(calls,0);
 dialog.open=false;demo=true;const original=db;db=getDemo();change(d=>d.owner='Simulasi');
 await pump();assert.equal(calls,0);demo=false;db=original;load();
 assert.equal(db.owner,'Pemilik');assert.equal(db.menus.length,0);
 await pump();assert.equal(calls,1);assert.equal(link.rev,2);assert.equal(link.pending,false);
 bookClient.exchange=async()=>({cloud:{uid:'sample',rev:3,data:{...fresh(),brand:'Dari HP'}}});
 await pump();assert.equal(db.brand,'Dari HP');assert.equal(link.rev,3);
 change(d=>d.brand='Ubah saat offline');
 bookClient.exchange=async()=>{throw Error('Offline')};
 await pump();assert.equal(link.pending,true);assert.equal(syncProblem,'offline');
 load();assert.equal(db.brand,'Ubah saat offline');
 bookClient.exchange=async()=>({conflict:true});
 await pump();assert.equal(syncProblem,'conflict');assert.equal(link.pending,true);
 assert.equal(db.brand,'Ubah saat offline');
 console.log('OK — kontrol sinkronisasi, simpan lokal, mode simulasi, perubahan offline dan konflik.')
}
const block=run.toString();
const check=new Function('assert',`return (async()=>{${setup}\n${block.slice(block.indexOf('{')+1,-1)}})()`);
check(assert).catch(e=>{console.error(e);process.exitCode=1});

