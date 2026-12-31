
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const manifest=JSON.parse(fs.readFileSync('docs/manifest.webmanifest'));
const base='https://dapur.invalid/demo/buku/';
let isOffline=false;
const router={},storage=new Map(),files=[];
const net=async (r)=>{
 if(isOffline)throw Error('offline');
 const url=typeof r==='string'?r:r.url;
 assert.ok(url.startsWith(base));
 const name=url.slice(base.length)||'index.html';
 const bytes=fs.readFileSync(path.join('docs',name));
 return new Response(bytes,{headers:{'content-type':name.endsWith('.html')?'text/html':'application/octet-stream'}});
};
const cache={
 async addAll(entries){for(const req of entries){const res=await net(req);assert.equal(res.ok,true);storage.set(req.url,res);files.push(req.url)}},
 async put(k,v){storage.set(k,v)},async match(k){return storage.get(k)?.clone()}
};
const deleted=[];
const caches={
 async open(key){assert.ok(!key.includes('APP_VERSION'));return cache},
 async keys(){return ['cache-another-app','dapur-manis:'+base+':previous','dapur-manis:https://dapur.invalid/other/:previous']},
 async delete(k){deleted.push(k)}
};
const self={registration:{scope:base},skipWaiting:async()=>{},clients:{claim:async()=>{}},addEventListener:(k,v)=>router[k]=v};
vm.runInNewContext(fs.readFileSync('docs/worker.js','utf8'),{URL,Request,fetch:net,self,caches});
function event(name,request){let p=null;router[name]({request,respondWith:v=>p=v,waitUntil:v=>p=v});return p}
async function check(){
 await event('install');await event('activate');
 assert.equal(files.length,14);assert.deepEqual(deleted,['dapur-manis:'+base+':previous']);
 const home=new URL(manifest.start_url,base).href;
 for(const icon of manifest.icons){
  const b=fs.readFileSync('docs/'+icon.src);
  assert.equal(b.readUInt32BE(16)+'x'+b.readUInt32BE(20),icon.sizes)
 }
 const wanted=fs.readFileSync('docs/index.html','utf8');
 for(const url of [home,base]){
  const page=await event('fetch',new Request(url));
  assert.equal(await page.text(),wanted)
 }
 isOffline=true;
 for(const url of [home,base,home+'?source=app']){
  const page=await event('fetch',new Request(url));
  assert.equal(await page.text(),wanted)
 }
 for(const url of files.slice(1)){
  const res=await event('fetch',new Request(url));
  assert.ok(res.ok&&((await res.arrayBuffer()).byteLength>100))
 }
 for(const f of ['model.js','sync.js','app.js','style.css','manifest.webmanifest','index.html'])assert.ok(files.includes(base+f));
 for(const src of fs.readFileSync('docs/style.css','utf8').matchAll(/url\('([^']+)'\)/g))assert.ok(files.includes(new URL(src[1],base).href));
 for(const tag of wanted.matchAll(/(?:href|src)="([^"]+)"/g))assert.ok(files.includes(new URL(tag[1],base).href));
 assert.equal(event('fetch',new Request(base+'api/book')),null);
 assert.equal(event('fetch',new Request(base+'test.txt')),null);
 assert.equal(event('fetch',new Request('https://another.invalid/')),null);
 assert.equal(event('fetch',new Request(home,{method:'POST'})),null);
 console.log('OK — PWA icons, manifest, install, scoped cache cleanup, network and offline fallback in simulated worker');
}
check().catch(e=>{console.error(e);process.exitCode=1});

