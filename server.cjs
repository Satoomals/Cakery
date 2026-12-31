
'use strict';
// Satu instalasi melayani satu usaha. Hanya folder docs yang boleh disajikan ke browser.
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {randomBytes,createHash,timingSafeEqual}=require('node:crypto');
const {validate,calculate}=require('./docs/model.js');
const token=()=>randomBytes(32).toString('base64url');
const hash=s=>createHash('sha256').update(s).digest();
const maxSize=4*1024*1024;
const lifetime=30*86400;
const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webmanifest:'application/manifest+json',png:'image/png',webp:'image/webp',woff:'font/woff',txt:'text/plain; charset=utf-8'};
async function receive(req,limit){
 let count=0,parts=[];
 for await(const part of req){
  count+=part.length;
  if(count>limit)throw Error('size');
  parts.push(part)
 }
 return JSON.parse(Buffer.concat(parts).toString('utf8'))
}
function buildServer({key='',dir,origin='',local=false}={}){
 const enabled=key.length>0;
 if(enabled&&!/^[A-Za-z0-9_-]{32,128}$/.test(key))throw Error('Gunakan kunci acak dari npm run key.');
 if(!local&&(!origin.startsWith('https://')||new URL(origin).origin!==origin))throw Error('APP_ORIGIN harus berupa alamat HTTPS tanpa path atau garis miring di akhir.');
 const filename=path.join(__dirname,'docs');
 const assets=new Map();
 for(const f of [...fs.readdirSync(filename).filter(f=>f!=='assets'),...fs.readdirSync(path.join(filename,'assets')).map(f=>'assets/'+f)]){
  const type=mime[path.extname(f).slice(1)];
  if(!type)continue;
  const bytes=fs.readFileSync(path.join(filename,f));
  const body=enabled&&f==='index.html'?Buffer.from(bytes.toString().replace('name="dapur-sync" content="off"','name="dapur-sync" content="on"')):bytes;
  assets.set('/'+f,{type,body});
 }
 let db;
 const secret=hash(key);
 const cookieName=local?'dapur_dev':'__Host-dapur';
 const cookieOptions=`; Path=/; HttpOnly; SameSite=Strict${local?'':'; Secure'}`;
 const failures=[];
 if(enabled){
  fs.mkdirSync(dir,{recursive:true,mode:0o700});
  db=new DatabaseSync(path.join(dir,'dapur.sqlite'));
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS book (id INTEGER PRIMARY KEY CHECK(id=1), uid TEXT NOT NULL, rev INTEGER NOT NULL, payload TEXT, updated INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (sid TEXT PRIMARY KEY, expiry INTEGER NOT NULL);`);
  db.prepare('INSERT OR IGNORE INTO book VALUES(1,?,0,NULL,0)').run(token());
 }
 const server=http.createServer(async (req,res)=>{
  const send=(status,body=null)=>{
   res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});
   res.end(body===null?'':JSON.stringify(body))
  };
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
  try{
   const route=req.url.split('?')[0];
   const file=assets.get(route==='/'?'/index.html':route);
   if(file&&['GET','HEAD'].includes(req.method)){
    res.writeHead(200,{'Content-Type':file.type,'Cache-Control':'no-cache'});
    return res.end(req.method==='HEAD'?null:file.body)
   }
   if(!enabled||!route.startsWith('/api/'))return send(404);
   const site=local?`http://${req.headers.host}`:origin;
   if(local&&!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host||''))return send(403);
   if(req.headers['x-dapur']!=='1'||(req.headers.origin&&req.headers.origin!==site))return send(403);
   if(req.method!=='GET'&&(req.headers.origin!==site||req.headers['content-type']?.split(';')[0]!=='application/json'))return send(403);
   const now=Date.now();
   const sid=(req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1)||'';
   const ticket=str=>hash(Buffer.concat([secret,Buffer.from(str)])).toString('hex');
   if(route==='/api/connect'&&req.method==='POST'){
    while(failures[0]&&failures[0]<now-60000)failures.shift();
    if(failures.length>=12)return send(429);
    const body=await receive(req,1024);
    if(typeof body?.key!=='string'||!timingSafeEqual(hash(body.key),secret)){
     failures.push(now);return send(401)
    }
    const id=token();
    db.prepare('DELETE FROM sessions WHERE expiry <= ? OR sid=?').run(now,ticket(sid));
    db.prepare('INSERT INTO sessions VALUES(?,?)').run(ticket(id),now+lifetime*1000);
    res.setHeader('Set-Cookie',`${cookieName}=${id}; Max-Age=${lifetime}${cookieOptions}`);
    return send(200,{ok:true})
   }
   if(route==='/api/disconnect'&&req.method==='POST'){
    db.prepare('DELETE FROM sessions WHERE sid=?').run(ticket(sid));
    res.setHeader('Set-Cookie',`${cookieName}=; Max-Age=0${cookieOptions}`);
    return send(204)
   }
   if(!sid||!db.prepare('SELECT 1 FROM sessions WHERE sid=? AND expiry>?').get(ticket(sid),now))return send(401);
   if(route!=='/api/book')return send(404);
   if(req.method==='GET'){
    const b=db.prepare('SELECT uid,rev,updated FROM book WHERE id=1').get();
    if(req.headers['x-book-version']===b.uid+'.'+b.rev)return send(204);
    const row=db.prepare('SELECT uid,rev,updated,payload FROM book WHERE id=1').get();
    return send(200,{uid:row.uid,rev:row.rev,updated:row.updated,data:JSON.parse(row.payload)})
   }
   if(req.method!=='PUT')return send(405);
   const body=await receive(req,maxSize);
   if(!Number.isSafeInteger(body?.rev)||body.rev<0||typeof body.uid!=='string'||!body.data)return send(400);
   const {version,brand,owner,items,menus,logs}=body.data;
   const data={version,brand,owner,items,menus,logs};
   try{validate(data);calculate(data)}catch{return send(422)}
   // SQLite memeriksa dan menaikkan nomor revisi dalam satu operasi.
   const out=db.prepare('UPDATE book SET rev=rev+1,payload=?,updated=? WHERE id=1 AND uid=? AND rev=? RETURNING uid,rev,updated')
     .get(JSON.stringify(data),Date.now(),body.uid,body.rev);
   return out?send(200,out):send(409);
  }catch(e){
   if(!res.headersSent)send(e.message==='size'?413:e instanceof SyntaxError?400:500);
  }
 });
 server.on('close',()=>db?.close());
 return server
}
module.exports={buildServer};
if(require.main===module){
 const port=Number(process.env.PORT||3000);
 const origin=process.env.APP_ORIGIN||'';
 const server=buildServer({key:process.env.OWNER_KEY||'',dir:process.env.DATA_DIR||path.join(__dirname,'data'),origin,local:!origin});
 server.listen(port,origin?'0.0.0.0':'127.0.0.1',()=>{
  console.log(`Dapur Manis · ${origin||'http://127.0.0.1:'+port} · ${process.env.OWNER_KEY?'sinkronisasi tersedia':'mode lokal'}`)
 })
}

