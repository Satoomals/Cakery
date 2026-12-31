
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {randomBytes}=require('node:crypto');
const {buildServer}=require('../server.cjs');
const {createBookClient}=require('../docs/sync.js');
const {fresh,getDemo,calculate}=require('../docs/model.js');
const key=randomBytes(32).toString('base64url');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'dapur-test-'));
let server,origin;
async function start(secret){
 server=buildServer({local:true,dir,key:secret});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 origin='http://127.0.0.1:'+server.address().port
}
async function stop(){
 if(server?.listening)await new Promise(resolve=>server.close(resolve))
}
function device(){
 let cookie='';
 return createBookClient(async (url,opts)=>{
  const headers={...opts.headers,Origin:origin};
  if(cookie)headers.Cookie=cookie;
  const r=await fetch(new URL(url,origin),{...opts,headers});
  const set=r.headers.get('set-cookie');
  if(set){assert.match(set,/HttpOnly/);cookie=set.split(';')[0]}
  return r
 })
}
async function verify(){
 await start('');
 assert.match(await (await fetch(origin)).text(),/name="dapur-sync" content="off"/);
 await stop();
 await start(key);
 const html=await (await fetch(origin)).text();
 assert.match(html,/name="dapur-sync" content="on"/);
 assert.ok(!html.includes(key));
 for(const element of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  assert.ok((await fetch(new URL(element[1],origin))).ok)
 }
 const mobile=device(),desktop=device();
 await assert.rejects(desktop.read(),{status:401});
 await mobile.connect(key);
 await desktop.connect(key);
 const empty=await mobile.read();
 assert.equal(empty.data,null);
 const example=getDemo();example.brand='Usaha uji';
 const first=await mobile.write(empty,example);
 assert.equal(first.rev,1);
 const received=await desktop.read();
 assert.equal(received.data.brand,example.brand);
 assert.equal(calculate(received.data).menus[0].stock,17);
 assert.deepEqual(await desktop.exchange(received,received.data),{same:true});
 const edit=structuredClone(received.data);edit.owner='Pemilik';
 const saved=await desktop.exchange({...first,pending:true},edit);
 assert.equal(saved.ack.rev,2);
 const updated=await mobile.exchange(first,example);
 assert.equal(updated.cloud.data.owner,'Pemilik');
 const retry=await desktop.exchange({...first,pending:true},edit);
 assert.equal(retry.ack.rev,2);
 const divergent={...example,brand:'Perubahan offline'};
 assert.deepEqual(await mobile.exchange({...first,pending:true},divergent),{conflict:true});
 assert.equal((await mobile.read()).data.owner,'Pemilik');
 const simultaneous=await Promise.allSettled([desktop.write(saved.ack,{...edit,brand:'Desktop'}),mobile.write(saved.ack,{...edit,brand:'HP'})]);
 assert.equal(simultaneous.filter(s=>s.status==='fulfilled').length,1);
 assert.equal(simultaneous.find(s=>s.status==='rejected').reason.status,409);
 const final=await desktop.read();
 const invalid=structuredClone(final.data);invalid.logs.at(-1).qty=999;
 await assert.rejects(mobile.write(final,invalid),{status:422});
 assert.equal((await mobile.read()).rev,3);
 await mobile.disconnect();
 await assert.rejects(mobile.read(),{status:401});
 await stop();
 await start(key);
 assert.deepEqual(await desktop.read(),final);
 assert.ok(!JSON.stringify(fresh()).includes('_sync'));
 console.log('OK — sinkron dua klien, revisi bersamaan, konflik offline, percobaan ulang, validasi, putus sesi, dan simpan ulang SQLite.');
}
verify().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{
 await stop();fs.rmSync(dir,{recursive:true,force:true})
});

