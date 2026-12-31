
'use strict';
// Protokol satu buku. Tidak ada permintaan jaringan sebelum perangkat dihubungkan.
function createBookClient(request){
 async function api(route,method='GET',body=null,version=''){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try{
   const headers={'X-Dapur':'1'};
   if(body)headers['Content-Type']='application/json';
   if(version)headers['X-Book-Version']=version;
   const r=await request('./api/'+route,{method,headers,body:body?JSON.stringify(body):undefined,signal:controller.signal,
    credentials:'same-origin',mode:'same-origin',redirect:'error',cache:'no-store'});
   if(!r.ok)throw Object.assign(new Error('HTTP '+r.status),{status:r.status});
   if(r.status===204)return null;
   return await r.json()
  }finally{clearTimeout(timer)}
 }
 const read=()=>api('book');
 const write=(base,data)=>api('book','PUT',{uid:base.uid,rev:base.rev,data});
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 async function exchange(base,data){
  if(base.pending){
   try{return {ack:await write(base,data)}}catch(e){if(e.status!==409)throw e}
   const cloud=await read();
   if(cloud.uid===base.uid&&same(cloud.data,data))return {ack:cloud};
   return {conflict:true}
  }
  const cloud=await api('book','GET',null,base.uid+'.'+base.rev);
  if(!cloud)return {same:true};
  if(!cloud.data||base.uid!==cloud.uid||cloud.rev<base.rev)return {conflict:true};
  return {cloud}
 }
 return {connect:key=>api('connect','POST',{key}),disconnect:()=>api('disconnect','POST',{}),read,write,exchange,same}
}
if(typeof module!=='undefined'&&module.exports)module.exports={createBookClient};

