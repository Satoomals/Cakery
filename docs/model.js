
// Buku persediaan lokal. Semua jumlah resep disimpan dalam satuan stok.
const DB_KEY='dapurmanis.buku.v1';
const U={g:['g',1],kg:['g',1000],ons:['g',100],ml:['ml',1],liter:['ml',1000],pcs:['pcs',1],lusin:['pcs',12],bungkus:['bungkus',1],sachet:['sachet',1],butir:['butir',1],cup:['cup',1],botol:['botol',1],kaleng:['kaleng',1],lembar:['lembar',1],pak:['pak',1],kotak:['kotak',1],porsi:['porsi',1],buah:['buah',1],batang:['batang',1],sdm:['sdm',1],sdt:['sdt',1],ikat:['ikat',1],loyang:['loyang',1],potong:['potong',1]};
const UNITS=Object.keys(U), YIELDS=['cup','pcs','porsi','buah','potong','kotak','loyang','bungkus','botol','pak','liter','ml','kg','g','toples','slice','lusin','biji','gelas'];
const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,11);
const fresh=()=>({version:1,brand:'Dapur Manis',owner:'',items:[],menus:[],logs:[]});
const copy=x=>JSON.parse(JSON.stringify(x)), lc=x=>String(x).trim().toLowerCase().replace(/\s+/g,' '),sum=(arr,f)=>arr.reduce((a,b)=>a+f(b),0),round=x=>Math.round(x*1e8)/1e8;
const eq=(a,b)=>lc(a)===lc(b);
const convert=(amount,from,to)=>round(amount*U[from][1]/U[to][1]);
const compatible=u=>[u,...UNITS.filter(x=>x!==u&&U[x][0]===U[u][0])];
const pad=x=>String(x).padStart(2,'0'), iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-'), today=()=>iso(new Date()),day=s=>new Date(s+'T12:00:00');
function shift(s,n){const d=day(s);d.setDate(d.getDate()+n);return iso(d)}
const dt=(s,options={day:'numeric',month:'short',year:'numeric'})=>day(s).toLocaleDateString('id-ID',options);
const fullDate=s=>dt(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const when=s=>s===today()?'Hari ini':s===shift(today(),-1)?'Kemarin':dt(s);
const fmtQ=new Intl.NumberFormat('id-ID',{maximumFractionDigits:4}),fmtR=new Intl.NumberFormat('id-ID',{maximumFractionDigits:0});
const q=v=>Number.isFinite(v)?fmtQ.format(round(v)):'–';
const money=v=>Number.isFinite(v)?(Math.round(v)<0?'−':'')+'Rp'+fmtR.format(Math.abs(Math.round(v))):'–';
const rate=v=>v>0&&v<10?'Rp'+q(v):money(v);
const count=(arr,f)=>{const a=new Map();for(const x of arr){const [qty,u]=f(x);a.set(u,(a.get(u)||0)+qty)}return [...a].map(([u,n])=>q(n)+' '+u).join(' · ')||'0 unit'};
const byId=(arr,id)=>arr.find(x=>x.id===id);
const ok=(v,msg)=>{if(!v)throw Error(msg)};
const validNum=(n,pos=false)=>Number.isFinite(n)&&n<=1e12&&(pos?n>=1e-6:n>=0);
const isDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&iso(day(s))===s;
const validString=(x,len=80)=>typeof x==='string'&&x.length<=len;
// Kolom opsional menjaga kompatibilitas dengan cadangan dan resep lama.
const foodNames=['Risoles mayo','Kukis','Nastar','Kastengel','Brownies','Donat','Kue stroberi','Cupcake','Croissant','Roti tawar','Puding','Dessert cup','Bolu gulung','Cheesecake','Pancake','Boba'];
const validEmoji=x=>validString(x,24)&&/^\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?(?:\u200D\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?)*$/u.test(x);
const validIcon=x=>x==='auto'||(Number.isInteger(x)&&x>=0&&x<foodNames.length)||validEmoji(x);
const validSteps=steps=>Array.isArray(steps)&&steps.length<=60&&steps.every(t=>
 t&&validString(t.title,90)&&t.title.trim()&&validString(t.note,800)&&Number.isInteger(t.seconds)&&t.seconds>=0&&t.seconds<=86400);
const puddingSteps=()=>[
 {title:'Siapkan bahan dan cup',note:'Timbang bahan sesuai jumlah batch. Susun cup di atas nampan.',seconds:0},
 {title:'Masak puding',note:'Aduk terus dan ikuti petunjuk pada kemasan. Durasi ini hanya contoh.',seconds:480},
 {title:'Tuang dan dinginkan',note:'Bagi rata ke setiap cup. Tunggu sampai puding set sebelum menambahkan vla.',seconds:1800},
 {title:'Tambahkan vla',note:'Tuang vla, pasang tutup dan hitung hasil aktual.',seconds:0}
];

function validate(db){
 const bad='Format catatan tidak sesuai. Pilih cadangan dari aplikasi ini.';
 ok(db&&db.version===1&&validString(db.brand,60)&&db.brand.trim()&&validString(db.owner,45)&&['items','menus','logs'].every(k=>Array.isArray(db[k])),bad);
 const ids=new Set(),names=new Set();
 for(const k of ['items','menus','logs'])for(const x of db[k]){
  ok(x&&typeof x.id==='string'&&/^[a-zA-Z0-9-]{1,60}$/.test(x.id)&&!ids.has(x.id),bad);ids.add(x.id);
  if(k!=='logs'){
   ok(validString(x.name)&&x.name.trim(), 'Nama wajib diisi.');
   ok(!names.has(k+lc(x.name)), 'Nama '+x.name+' sudah digunakan.'); names.add(k+lc(x.name));
  }
 }
 const items=new Set(db.items.map(i=>i.id)),menus=new Set(db.menus.map(m=>m.id));
 const checkRecipe=(lines,base)=>{
  ok(Array.isArray(lines)&&lines.every(l=>l&&items.has(l.item)&&validNum(l.qty,true)&&typeof l.per==='boolean'),'Periksa nama bahan dan jumlah di resep.');
  ok(new Set(lines.map(l=>l.item)).size===lines.length,'Satu bahan cukup dicatat sekali di setiap resep.');
  ok((!lines.length&&base==='')||lines.some(l=>l.item===base&&!l.per),'Pilih satu bahan patokan untuk satu batch.');
 };
 for(const i of db.items)ok(UNITS.includes(i.unit)&&[i.start,i.cost,i.low].every(v=>validNum(v)),bad);
 for(const m of db.menus){
  ok(YIELDS.includes(m.unit)&&validNum(m.price)&&validNum(m.lo,true)&&validNum(m.hi,true)&&m.hi>=m.lo&&validString(m.notes,2500),bad);
  ok(m.icon===undefined||validIcon(m.icon),'Ikon menu tidak dikenali.');
  ok(m.routine===undefined||validSteps(m.routine),'Periksa langkah dan durasi pembuatan.');
  checkRecipe(m.lines,m.base)
 }
 for(const x of db.logs){
  ok(isDate(x.date)&&validString(x.note,450)&&validNum(x.qty,true),bad);
  if(x.type==='buy'){
   ok(items.has(x.item)&&validNum(x.total)&&compatible(byId(db.items,x.item).unit).includes(x.unit),bad)
  }else{
   ok(menus.has(x.menu),'Menu masih digunakan dalam riwayat.');
   if(x.type==='make'){
    checkRecipe(x.lines,x.base);ok(x.lines.length&&validNum(x.batch,true),bad)
   }else ok(x.type==='sell'&&validNum(x.price,true),bad);
  }
 }
}
function usage(lines,batch,qty){
 return lines.map(l=>({item:l.item,qty:round(l.qty*(l.per?qty:batch))}));
}
const low=i=>i.stock<=i.low;
// Rata-rata bergerak. Tanggal sama mengikuti urutan pencatatan.
function calculate(db){
 const raw=new Map(db.items.map(i=>[i.id,{...i,stock:i.start,avg:i.start?i.cost:0,known:i.start>0,bought:0,used:0}]));
 const made=new Map(db.menus.map(m=>[m.id,{...m,stock:0,avg:0,sold:0,made:0}]));
 const logs=[],sorted=db.logs.slice().sort((a,b)=>a.date.localeCompare(b.date));
 function add(i,n,total){
  ok(n>0&&Number.isFinite(n)&&Number.isFinite(total),'Periksa jumlah dan harga.');
  i.avg=(i.stock*i.avg+total)/(i.stock+n);i.stock=round(i.stock+n);i.known=true;
 }
 function take(i,n,x){
  ok(n>0&&Number.isFinite(n),'Jumlah bahan terlalu kecil.');
  if(round(i.stock-n)<0)throw Error(`${i.name} kurang ${q(n-i.stock)} ${i.unit} pada ${dt(x.date)}. ${x.type==='sell'?'Catat produksinya':'Catat belanjanya'} dulu atau periksa tanggalnya.`);
  i.stock=round(i.stock-n);return n*i.avg
 }
 for(const x of sorted){
  const t={...x};
  delete t.parts;
  if(t.type==='buy'){
   const i=raw.get(t.item);t.name=i.name;t.inQty=convert(t.qty,t.unit,i.unit);i.bought+=t.inQty;add(i,t.inQty,t.total)
  }else{
   const m=made.get(x.menu);t.name=m.name;t.unit=m.unit;
   if(t.type==='make'){
    t.parts=usage(t.lines,t.batch,t.qty).map(l=>{const i=raw.get(l.item);i.used+=l.qty;return {...l,name:i.name,unit:i.unit,cost:take(i,l.qty,t)}});
    t.cost=sum(t.parts,l=>l.cost);add(m,t.qty,t.cost);m.made+=t.qty;
   }else{
    t.total=t.qty*t.price;t.cost=take(m,t.qty,t);t.profit=t.total-t.cost;m.sold+=t.qty;
   }
  }
  logs.push(t)
 }
 return {raw,made,logs:logs.reverse(),items:[...raw.values()],menus:[...made.values()]}
}
function getDemo(){
 const db=fresh();
 const spec=[
  ['Nutrijell','bungkus',24,72000,4,4],['Susu UHT','ml',12,216000,1000,2000,'liter'],
  ['Gula pasir','g',3,51000,500,400,'kg'],['Air mineral','ml',12,18000,1000,1600,'liter'],
  ['Vla vanila','g',1200,108000,200,200],['Cup dan tutup','pcs',300,120000,50,1]
 ];
 const lines=spec.map(([name,unit,qty,total,low,amount,buyUnit],j)=>{
  const i={id:uid(),name,unit,start:0,cost:0,low};
  db.items.push(i);
  db.logs.push({id:uid(),type:'buy',date:today(),item:i.id,qty,unit:buyUnit||unit,total,note:'Contoh belanja awal'});
  return {item:i.id,qty:amount,per:j===5}
 });
 const m={id:uid(),name:'Puding Vla',icon:10,routine:puddingSteps(),unit:'cup',price:5000,lo:40,hi:44,notes:'Masak puding sesuai petunjuk pada kemasan. Tuang ke cup, dinginkan, lalu tambahkan vla. Sesuaikan takaran dengan resep dapurmu.',base:lines[0].item,lines};
 db.menus.push(m);
 db.logs.push({id:uid(),date:today(),type:'make',menu:m.id,qty:42,batch:1,base:m.base,lines:copy(lines),note:'Contoh produksi pagi ini'});
 db.logs.push({id:uid(),date:today(),type:'sell',menu:m.id,qty:25,price:5000,note:'Contoh penjualan'});
 return db
}
function rollup(logs){
 const sales=logs.filter(t=>t.type==='sell'),prod=logs.filter(t=>t.type==='make'),buy=logs.filter(t=>t.type==='buy');
 const revenue=sum(sales,t=>t.total),cost=sum(sales,t=>t.cost);
 return {sales,prod,buy,revenue,cost,profit:revenue-cost,spent:sum(buy,t=>t.total),production:sum(prod,t=>t.cost)}
}


// Dipakai juga oleh server untuk memeriksa catatan sebelum menyimpan.
if(typeof module!=='undefined'&&module.exports)module.exports={validate,calculate,fresh,getDemo};
