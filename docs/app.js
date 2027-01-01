'use strict';
(()=>{
/* ui */
// Antarmuka dan ikon vektor.
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const paths={
 kitchen:'<circle cx="12" cy="14" r="8.5"/><path d="M9 2h6m-3 0v3M18 7l2-2M12 9v5l3 2"/>',
 arrowUp:'<path d="m6 11 6-6 6 6M12 6v13"/>',
 arrowDown:'<path d="m6 13 6 6 6-6M12 18V5"/>',
 play:'<path fill="currentColor" d="m6 4 13 8-13 8z"/>',
 pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
 sound:'<path d="M3 9v6h4l5 5V4L7 9H3m13 0q3 3 0 6m3-9q6 6 0 12"/>',
 home:'<path d="m3 10 8-7q1-1 2 0l8 7v9q0 2-2 2h-4v-6a3 3 0 0 0-6 0v6H5q-2 0-2-2z"/>',
 dashboard:'<rect x="3" y="13" width="4" height="8" rx="1.5"/><rect x="10" y="3" width="4" height="18" rx="1.5"/><rect x="17" y="8" width="4" height="13" rx="1.5"/>',
 stock:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 menus:'<path d="M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 1v15M6 8h2M6 12h2m8-4h2m-2 4h2"/>',
 history:'<path d="M3 11a9 9 0 1 1 2 7m-2-7V5m0 6h5m4-4v5l3 2"/>',
 settings:'<path d="m10 2-.7 2.3-2 .9-2.2-.8-2.2 3.7 1.7 1.6v4.5l-1.7 1.7 2.2 3.7 2.2-.8 2 .9L10 22h4l.7-2.3 2-.9 2.2.8 2.2-3.7-1.7-1.7V9.7l1.7-1.6-2.2-3.7-2.2.8-2-.9L14 2z"/><circle cx="12" cy="12" r="3.5"/>',
 edit:'<path d="m4 15-1 6 6-1L21 8q1-1-1-3l-1-1q-2-2-3-1zM14 5l5 5M4 15l5 5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 14h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1"/>',
 chef:'<path d="M6 15A5 5 0 0 1 7 5a6 6 0 0 1 10 0 5 5 0 0 1 1 10v6H6zM6 17h12m-6-4v-3m-3 3-1-2m7 2 1-2"/>',
 right:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',check:'<path d="m4 12 5 5L20 6"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
 money:'<rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="12" cy="12" r="3"/><path d="M5 12h.1M19 12h.1"/>',
 profit:'<path d="m2 18 7-7 4 4 8-9m-7 0h7v7"/>',
 bag:'<path d="M5 7h14l2 14H3zM9 10V6a3 3 0 0 1 6 0v4"/>',
 bowl:'<path d="M2 11h20c-1 12-19 12-20 0ZM8 21h8M7 8q-3-2 0-5m5 5q-3-2 0-5m5 5q-3-2 0-5"/>',
 danger:'<path d="M10.2 4a2 2 0 0 1 3.6 0l8 14a2 2 0 0 1-1.8 3H4a2 2 0 0 1-1.8-3zM12 9v4m0 4h.01"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 15v5h16v-5"/>',
 trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5m0-4h.01"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
 heart:'<path fill="currentColor" stroke="none" d="M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z"/>',
 doc:'<path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6m-6 4h6"/>',
 sparkle:'<path d="M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6"/>',
 calculator:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8m-8 5h.1m3.9 0h.1m3.9 0h.1M8 16h.1m3.9 0h.1m3.9 0h.1"/>',
 tick:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
 exit:'<path d="M10 4H5q-2 0-2 2v12q0 2 2 2h5m-1-8h12m-5-5 5 5-5 5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 star:'<path fill="currentColor" stroke="none" d="M12 0Q14 10 23 12 14 14 12 24 10 14 1 12 10 10 12 0"/>',
 ray:'<path d="M4 10 5 3M10 13 17 6M14 19 21 18" stroke-width="3.3"/>',
 filter:'<path d="M3 6h18M6 12h12m-9 6h6"/>'
};
const ic=(k,z=21)=>`<svg width="${z}" height="${z}" class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[k]||''}</svg>`;
const art=(n,cl='')=>`<span class="art a${n} ${cl}" aria-hidden="true"></span>`;
const heroArt=()=>`<div class="heroArt" role="img" aria-label="Puding cokelat dengan vla, stroberi, dan beruang koki"></div>`;
const btn=(action,label,cls='primary',extra='')=>`<button type="button" data-do="${action}" class="btn ${cls}" ${extra}>${label}</button>`;
const iconBtn=(a,k,label,c='')=>`<button type="button" class="round ${c}" data-do="${a}" title="${esc(label)}" aria-label="${esc(label)}">${ic(k,20)}</button>`;
const subhead=(title,action='')=>`<div class="subhead"><h2>${title}</h2>${action}</div>`;
const opt=(v,label,sel)=>`<option value="${esc(v)}"${v===sel?' selected':''}>${esc(label)}</option>`;
const select=(name,options,sel,attr='')=>`<span class="select"><select name="${name}" id="f-${name}" ${attr}>${options.map(o=>Array.isArray(o)?opt(o[0],o[1],sel):opt(o,o,sel)).join('')}</select>${ic('down',16)}</span>`;
const text=(n,v='',ph='',lim=80,attr='')=>`<input type="text" name="${n}" id="f-${n}" value="${esc(v)}" maxlength="${lim}" placeholder="${esc(ph)}" autocomplete="off" ${attr}>`;
const num=(n,v='',suffix='',ph='0',moneyField=false,label='')=>`<span class="inputWrap">${moneyField?'<span>Rp</span>':''}${text(n,v===''||v==null?'':moneyField?fmtR.format(v):String(round(v)).replace('.',','),ph,19,`inputmode="${moneyField?'numeric':'decimal'}" ${label?`aria-label="${esc(label)}"`:''} data-num="${moneyField?'money':'qty'}"`)}${suffix?`<span class="suffix">${esc(suffix)}</span>`:''}</span>`;
const price=(name,v='')=>num(name,v,'','0',true);
const area=(n,v='',ph='')=>`<textarea name="${n}" id="f-${n}" rows="3" maxlength="2500" placeholder="${esc(ph)}">${esc(v)}</textarea>`;
const pair=(a,b,cls='')=>`<div class="pair ${cls}">${a}${b}</div>`;
const field=(label,input,hint='')=>`<label class="field"><span class="label">${label}</span>${input}${hint?`<small>${hint}</small>`:''}</label>`;
const fieldDate=d=>field('Tanggal',`<input type="date" name="date" value="${esc(d||today())}" max="${today()}" min="1900-01-01" required>`);
const notesField=x=>field('Catatan <em>opsional</em>',text('note',x?.note||'','Misalnya nama toko atau pembeli',450));
const pill=(txt,cls='')=>`<span class="pill ${cls}">${txt}</span>`;
const line=(l,r,cls='')=>`<div class="line ${cls}"><span>${l}</span><b>${r}</b></div>`;
const hint=(txt,cls='',icon='info')=>`<div class="hint ${cls}">${ic(icon,18)}<div>${txt}</div></div>`;
const empty=(title,copy,action='',image=9)=>`<div class="empty">${art(image)}<div><h3>${title}</h3><p>${copy}</p></div>${action}</div>`;
const rowBtn=(action,icon,title,copy='',right='')=>`<button type="button" class="rowBtn" data-do="${action}">${icon?`<span class="rowIcon">${ic(icon,22)}</span>`:''}<span class="grow"><b>${title}</b>${copy?`<small>${copy}</small>`:''}</span>${right}${ic('next',17)}</button>`;
const callout=(title,txt,cls='')=>`<div class="summary ${cls}"><div class="caption">${title}</div><strong>${txt}</strong></div>`;
const toNum=x=>{const s=String(x||'').trim();return !s?0:/^(?:\d+|\d*[.,]\d{1,8})$/.test(s)?Number(s.replace(',','.')):NaN};
const parseAmount=v=>/^\d{1,3}(\.\d{3})*$|^\d+$/.test(v)?Number(v.replaceAll('.','')):v?NaN:0;
const natural=(n,msg,pos=true)=>{ok(validNum(n,pos),msg);return n};
const ruleName=(n,label='Nama')=>{ok(n&&n.trim(),label+' wajib diisi.');return n.trim()};
function readForm(form=$('#panel')){
 const v={};
 for(const el of form.elements)if(el.name&&!el.disabled&&(el.type!=='radio'||el.checked)){
  v[el.name]=el.type==='checkbox'?el.checked:el.dataset.num==='qty'?toNum(el.value):el.dataset.num==='money'?parseAmount(el.value):el.value.trim()
 }
 return v
}
function fmtPrice(el){
 if(el.dataset.num!=='money')return;
 const s=el.value,at=el.selectionStart||0,pre=s.slice(0,at).replace(/[^\d]/g,'').length,digits=s.replace(/[^\d]/g,'').slice(0,13);
 el.value=digits?fmtR.format(Number(digits)):'';
 let i=0,j=0;while(i<el.value.length&&j<pre){if(/\d/.test(el.value[i]))j++;i++}el.setSelectionRange(i,i)
}
const shadowButton=(a,label)=>btn(a,label,'soft');
const submit=label=>`<button class="btn primary" type="submit">${label}</button>`;
const editFoot=(label,id,remove)=>`${id?iconBtn(remove,'trash','Hapus','danger'):''}${btn('close','Batal','ghost')}${submit(label)}`;
const goBtn=(dest,label)=>btn('nav:'+dest,label+ic('right',17),'link');
const menuPic=m=>lc(m.name).includes('puding')?8:/cake|kue|tart|bolu|brown/i.test(m.name)?3:6;
const foodMatches=[/risol|lumpia|kroket/,/kukis|cookie|sagu|putri salju|^kue kering$/,/nastar/,/kast[eé]n?gel|kaas/,/brown/,/donat|donut/,/stroberi|strawberry|tart/,/cupcake|muffin/,/croissant|kroisan/,/roti|bread|toast/,/puding|pudding|flan|agar/,/tiramisu|dessert|parfait/,/gulung|bolu|pandan/,/cheese|keju/,/pancake|panekuk|serabi/,/boba|kopi|tea|teh/];
function menuArt(m){
 if(!m)return art(6);
 let pick=m.icon??'auto';
 if(pick==='auto')pick=foodMatches.findIndex(pattern=>pattern.test(lc(m.name)));
 if(Number.isInteger(pick)&&validIcon(pick))return `<span class="art foodPic" style="--x:${(pick%4)*100/3}%;--y:${Math.floor(pick/4)*100/3}%" aria-hidden="true"></span>`;
 if(validEmoji(pick))return `<span class="art foodEmoji" aria-hidden="true">${esc(pick)}</span>`;
 return art(menuPic(m))
}
function iconField(m){
 const icon=m?.icon??'auto',custom=validEmoji(icon);
 const automatic=icon==='auto';
 return `<fieldset class="iconField"><legend class="label">Ikon resep</legend>
 <div class="iconTop"><label><input type="radio" name="food" value="auto" ${automatic?'checked':''}><span>Otomatis</span></label>
 <span id="iconName" aria-live="polite"></span></div>
 <div class="foodGrid">${foodNames.map((name,i)=>`<label title="${name}"><input type="radio" name="food" value="${i}" aria-label="${name}" ${icon===i?'checked':''}><span>${menuArt({icon:i})}</span></label>`).join('')}</div>
 <label class="customFood"><input type="radio" name="food" value="custom" ${custom?'checked':''} aria-label="Emoji sendiri"><span>Emoji sendiri</span>${text('emoji',custom?icon:'','Misal 🥟',24,'aria-label="Emoji resep"')}</label></fieldset>`
}
function pickedIcon(v){
 if(v.food==='custom')return v.emoji;
 return v.food==='auto'?'auto':Number(v.food)
}
function previewIcon(v,el){
 if(el?.name==='emoji'){
  v.food='custom';$('#panel [name=food][value=custom]').checked=true
 }
 const icon=pickedIcon(v),label=icon==='auto'?'Sesuai nama':v.food==='custom'?'Emoji sendiri':foodNames[icon];
 $('#iconName').innerHTML=menuArt({icon,name:v.name})+esc(label)
}
const badgeDemo=()=>demo?`<span class="demoTag">${ic('sparkle',14)} Simulasi</span>`:'';

/* app */
let db=fresh(),live=null,model,demo=false,stored=null,mode='saved',warning='',view='home',filter='',query='',limit=30,period='week',anchor=today(),fromDate='',toDate='',installEvent=null;
const destinations=[['home','Beranda','Beranda'],['dashboard','Dashboard','Dashboard'],['stock','Stok bahan','Stok'],['menus','Menu & resep','Menu'],['kitchen','Mode Pembuatan','Masak'],['history','Riwayat','Riwayat']];
const tasks=[['item','Tambah bahan'],['buy','Catat belanja'],['menu','Buat menu'],['make','Catat produksi'],['sell','Catat penjualan'],['recipe','Tambah bahan resep']];
const logNames={buy:'Belanja',make:'Produksi',sell:'Penjualan'}, logArt={buy:2,make:4,sell:5};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const main=$('#main'),dialog=$('#dialog'),sheet=$('#sheet');
function load(){
 link=null;syncProblem='';
 try{
  stored=localStorage.getItem(DB_KEY);
  if(stored!==null){
   const data=JSON.parse(stored);validate(data);calculate(data);
   if(data._sync&&typeof data._sync.uid==='string'&&Number.isInteger(data._sync.rev))link=data._sync;
   delete data._sync;db=data
  }else{
   localStorage.setItem(DB_KEY+'.test','1');localStorage.removeItem(DB_KEY+'.test');db=fresh()
  }
 }catch(e){
  if(stored!==null){mode='damaged';warning='Data lama tidak berhasil dibaca. Catatan lama tetap tersimpan. Pulihkan cadangan di Pengaturan.'}
  else {mode='temp';warning='Penyimpanan browser diblokir. Cadangkan data sebelum menutup aplikasi atau buka file di browser biasa.'}
 }
 model=calculate(db)
}
function change(fn,restore=false){
 const next=copy(db);fn(next);validate(next);const calc=calculate(next);
 if(!demo&&mode!=='temp'){
  ok(mode!=='damaged'||restore,'Pulihkan cadangan dahulu di Pengaturan.');
  try{
   storeBook(next,link?{...link,pending:true}:null);mode='saved';warning='';scheduleSync()
  }catch(e){throw Error(e.message==='stale'?'Ada perubahan di tab lain. Muat ulang halaman sebelum menyimpan.':'Gagal menyimpan. Periksa ruang dan izin penyimpanan browser.')}
 }
 db=next;model=calc;render()
}
function finish(fn,message,after=null){
 change(fn);if(after){after()}else closePanel();notify(message)
}
function put(arr,obj){const i=arr.findIndex(x=>x.id===obj.id);if(i<0)arr.push(obj);else arr[i]=obj}
let notifyTimer;
function notify(txt){
 const el=$('#toast');clearTimeout(notifyTimer);
 el.innerHTML=ic('tick',20)+`<span>${esc(txt)}</span>`;el.classList.add('show');notifyTimer=setTimeout(()=>el.classList.remove('show'),3300)
}
function readOtherTab(){
 if(demo||mode!=='saved')return;
 if(dialog.open){showError('Ada perubahan di tab lain. Tutup formulir dan muat ulang halaman.');return}
 load();render();notify('Catatan diperbarui dari tab lain.')
}
addEventListener('storage',e=>{if(e.key===DB_KEY)readOtherTab()});
let ctx=null,focusBefore,stack=[],hiding=false,backdropDown=false;
const clickPanel=el=>!!el.closest('#sheet');
const appViewport=$('#appViewport'),shade=$('#shade');
function showError(txt){
 const el=$('#formError');if(!el)return;
 el.hidden=false;el.textContent=txt
}
// Satu siklus transisi. Jangan menumpuk transform sentuhan, transisi CSS, atau timer tutup.
let motionID=0,animations=[],resizeJob=0,watchdog=0;
function fitPanel(){
 if(!dialog.open||hiding)return;
 const vp=window.visualViewport;
 if(!vp||vp.scale!==1)return;
 dialog.style.setProperty('--panel-h',Math.floor(vp.height)+'px');
 dialog.style.setProperty('--panel-y',Math.floor(vp.offsetTop)+'px');
 dialog.classList.toggle('compact',vp.height<480);
 const field=document.activeElement;
 if(field?.matches('input:not([type=radio]),textarea,select')&&sheet.contains(field)){
  const body=$('.panelBody',sheet),box=body.getBoundingClientRect(),rect=field.getBoundingClientRect();
  if(rect.bottom>box.bottom-8)body.scrollTop+=rect.bottom-box.bottom+8;
  else if(rect.top<box.top+8)body.scrollTop+=rect.top-box.top-8
 }
}
function fitSoon(){
 if(resizeJob||!dialog.open)return;
 resizeJob=requestAnimationFrame(()=>{resizeJob=0;fitPanel()})
}
for(const event of ['resize','scroll'])window.visualViewport?.addEventListener(event,fitSoon);
window.addEventListener('resize',fitSoon);
function movePanel(kind,done=()=>{}){
 clearTimeout(watchdog);
 const id=++motionID,closing=kind==='exit',swapping=kind==='swap';
 const mobile=matchMedia('(max-width:680px)').matches;
 const visible={opacity:1,transform:'translate3d(0,0,0)'};
 const hidden={opacity:0,transform:mobile?`translate3d(0,${closing?52:84}px,0)`:'translate3d(0,16px,0) scale(.977)'};
 const current=closing?{transform:getComputedStyle(sheet).transform,opacity:getComputedStyle(sheet).opacity}:visible;
 const alpha=closing?getComputedStyle(shade).opacity:0;
 animations.forEach(a=>a.cancel());animations=[];
 if(reduce.matches||document.hidden||!sheet.animate){done();return}
 // Jika segera dibatalkan, panel kembali dari posisi terakhir tanpa melompat.
 const duration=swapping?235:closing?Math.round(120+90*Number(current.opacity)):mobile?450:370;
 const easing=closing?'cubic-bezier(.36,0,.72,.32)':'cubic-bezier(.18,.86,.24,1)';
 const target=swapping?sheet.firstElementChild:sheet;
 const frames=swapping?[{opacity:.5,transform:'translate3d(0,6px,0)'},visible]:closing?[current,hidden]:[hidden,visible];
 animations.push(target.animate(frames,{duration,easing,fill:'both'}));
 if(!swapping)animations.push(shade.animate([{opacity:alpha},{opacity:closing?0:1}],{duration:Math.min(duration,285),easing:'ease',fill:'both'}));
 // Abaikan event milik panel sebelumnya, termasuk ketika browser menghentikan animasi.
 const group=animations;
 function settle(){
  if(id!==motionID||group!==animations)return;
  clearTimeout(watchdog);animations=[];
  done();group.forEach(a=>a.cancel())
 }
 Promise.all(group.map(a=>a.finished)).then(settle,settle);
 // Hanya digunakan jika timeline animasi browser macet.
 watchdog=setTimeout(settle,duration+48)
}
function panel({title,body,foot='',save,action,refresh,sub='',nested=false,custom=''}){
 const already=dialog.open&&!hiding;
 if(already&&nested)stack.push([ctx,sheet.firstElementChild,$('.panelBody',sheet).scrollTop,document.activeElement]);
 else stack=[];
 hiding=false;backdropDown=false;
 ctx={action,save,refresh};
 sheet.innerHTML=`<form class="panel ${custom}" id="panel">
 <div class="panelHead"><div class="headrow">${stack.length?iconBtn('back','prev','Kembali'):''}<div class="grow">${badgeDemo()}<h2 tabindex="-1" autofocus id="sheetTitle">${title}</h2></div>${iconBtn('close','close','Tutup')}</div>${sub?`<p>${sub}</p>`:''}</div>
 <div class="panelBody">${body}</div>
 <div class="error" id="formError" role="alert" hidden></div>
 ${foot?`<div class="foot">${foot}</div>`:''}</form>`;
 if(!dialog.open){
  focusBefore=document.activeElement;document.body.classList.add('modal');dialog.showModal()
 }
 $('#sheetTitle').focus({preventScroll:true});
 refresh?.(readForm(),null);
 $('.panelBody',sheet).scrollTop=0;
 fitPanel();movePanel(already?'swap':'open')
}
function backPanel(){
 if(hiding)return;
 if(!stack.length)return closePanel();
 const [old,node,y,focus]=stack.pop();ctx=old;sheet.replaceChildren(node);
 (node.contains(focus)&&focus.matches('button')?focus:$('#sheetTitle')).focus({preventScroll:true});
 $('.panelBody',sheet).scrollTop=y;fitPanel();movePanel('swap')
}
function closePanel(){
 if(!dialog.open||hiding)return;
 hiding=true;ctx=null;stack=[];
 movePanel('exit',()=>{
  hiding=false;dialog.close();sheet.replaceChildren();
  document.body.classList.remove('modal');
  if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true})
 })
}
dialog.addEventListener('cancel',e=>{e.preventDefault();stack.length?backPanel():closePanel()});
dialog.addEventListener('pointerdown',e=>{backdropDown=e.target===dialog});
dialog.addEventListener('pointercancel',()=>{backdropDown=false});
dialog.addEventListener('click',e=>{
 if(backdropDown&&e.target===dialog)closePanel();
 backdropDown=false
});
dialog.addEventListener('submit',e=>{
 e.preventDefault();if(!ctx?.save)return;
 try{ctx.save(readForm())}catch(ex){showError(ex.message)}
});
dialog.addEventListener('input',e=>{
 if(!ctx)return;fmtPrice(e.target);$('#formError').hidden=true;
 try{ctx.refresh?.(readForm(),e.target)}catch(ex){showError(ex.message)}
});
function confirmPanel(title,body,label,fn,danger=false,action=null){
 panel({title,body,foot:btn('back','Batal','ghost')+`<button class="btn ${danger?'red':'primary'}" type="submit">${label}</button>`,nested:true,save:fn,action})
}
function brand(small=false){
 return `<button type="button" class="brand" data-do="profile" aria-label="Ubah nama usaha" title="${esc(db.brand)} · Ubah info usaha">${art(7)}<span class="brandText"><span>${esc(db.brand)}</span>${ic('edit',small?13:15)}</span></button>`
}
function navigation(mobile=false){
 return destinations.map(([id,title,short])=>`<button type="button" data-do="nav:${id}" class="navItem"${view===id?' aria-current="page"':''}>${ic(id,mobile?22:21)}<span>${mobile?short:title}</span></button>`).join('')
}
function paintRail(){
 const k=[db.brand,mode,demo].join('|');
 if($('#rail').dataset.key!==k){
  $('#rail').dataset.key=k;
  $('#rail').innerHTML=brand()+`<div class="brandDivider">${ic('heart',13)}</div><nav aria-label="Navigasi utama">${navigation()}</nav><div class="railBottom"><button type="button" class="navItem" data-do="settings">${ic('settings')} Pengaturan</button><div class="saveInfo">${ic(demo?'sparkle':mode==='saved'?'tick':'danger',16)}${demo?'Data simulasi':mode==='saved'?'Disimpan di perangkat ini':'Periksa penyimpanan'}</div></div>`;
  $('#mobile').innerHTML=brand(true)+iconBtn('settings','settings','Pengaturan');
  $('#dock').innerHTML=navigation(true)
 }
 $$('.navItem[data-do^="nav:"]').forEach(el=>{if(el.dataset.do===`nav:${view}`)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 document.title=(demo?'Simulasi · ':'')+db.brand
}
const pageTitle=(title,act='',sub='')=>`<div class="top"><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${act}</div>`;
function homePage(){
 const h=new Date().getHours(),greeting=h<4?'malam':h<11?'pagi':h<15?'siang':h<18?'sore':'malam';
 const titles=tasks.map(t=>t[1]);if(!db.items.length)titles[0]='Tambah bahan pertama';if(!db.menus.length)titles[2]='Buat menu pertama';
 return `<div class="homeTop"><h1>Selamat ${greeting}, ${esc(db.owner||'Chef')}!${ic('ray',26)}</h1><span class="today">${ic('calendar',18)}${fullDate(today())}</span></div>
 <section class="hero">
  <div class="heroText"><span class="eyebrow">${ic('chef',17)}${demo?'Mode simulasi':'Simulasi resep'}</span>
  <h2>Puding Vla</h2>
  <p>${demo?'Data contoh terpisah dari catatan usahamu.':'Hitung bahan, modal, dan laba tanpa mengubah data usaha.'}</p>
  ${btn(demo?'make':'demo',(demo?'Coba produksi':'Coba simulasi')+ic('right',19),'primary heroCta')}</div>
  <div class="scene">${heroArt()}</div><span class="shine s1">${ic('star',26)}</span><span class="shine s2">${ic('star',15)}</span><span class="shine s3">${ic('star',21)}</span>
 </section>
 <section class="quick">${subhead('Mau catat apa?')}
 <div class="taskGrid">${tasks.map(([id],j)=>`<button type="button" data-do="${id}" class="task task-${id}" style="--i:${j}"><span class="taskArt">${art(j+1)}</span><span class="taskName">${titles[j]}</span></button>`).join('')}</div></section>
 <section class="recent">${subhead('Catatan terbaru',goBtn('history','Lihat semua'))}
 ${model.logs.length?logsList(model.logs.slice(0,4)):`<div class="emptyRecent">${art(9)}<div><b>Belum ada catatan</b><p>Belanja, produksi, dan penjualan akan muncul di sini.</p></div></div>`}</section>`
}
function render(motion=false){
 paintRail();
 reconcileCook();
 const page={home:homePage,dashboard:dashPage,stock:stockPage,kitchen:kitchenPage,menus:menusPage,history:historyPage}[view];
 const flag=demo?`<div class="demoBanner">${ic('sparkle',21)}<div class="grow"><b>Simulasi Puding Vla</b><small>Catatan asli tetap aman.</small></div>${btn('endDemo','Akhiri simulasi'+ic('exit',16),'soft small')}</div>`:
 warning?hint(esc(warning),'bad','danger'):'';
 main.innerHTML=`<div class="canvas"><div id="syncStrip" hidden></div>${flag}${cookStrip()}<div class="page ${view} ${motion?'enter':''}">${page()}</div></div>`;
 paintSync();paintTimer();if(motion&&!reduce.matches)animateValues()
}
function animateValues(){
 const nums=$$('[data-money]',main);
 if(!nums.length)return;
 const start=performance.now();
 const step=t=>{
  const f=Math.min(1,Math.max(0,(t-start)/650));
  for(const el of nums)if(el.isConnected)el.textContent=money(+el.dataset.money*(1-Math.pow(1-f,4)));
  if(f<1&&nums[0].isConnected)requestAnimationFrame(step)
 };requestAnimationFrame(step)
}
function go(name){
 if(dialog.open){focusBefore=main;closePanel()}
 view=name;query='';filter='';limit=30;fromDate=toDate='';
 render(true);main.focus({preventScroll:true});appViewport.scrollTop=0
}
function demoStart(kitchen=false){
 if(demo)return makeForm();
 if(cook?.phase==='running'){go('kitchen');notify('Jeda timer sebelum membuka simulasi.');return}
 live=db;demo=true;keepCook=cook;cook=null;db=weekDemo();db.brand=live.brand;db.owner=live.owner;
 model=calculate(db);period='week';anchor=today();if(kitchen==='dashboard')return go('dashboard');if(kitchen===true)return go('kitchen');go('home');makeForm(null,db.menus[0].id,true)
}
function demoEnd(){
 if(!demo)return;
 demo=false;cook=keepCook;keepCook=null;db=live;live=null;model=calculate(db);
 if(mode==='saved')load();
 anchor=today();period='week';go('home');notify('Kembali ke catatan usahamu')
}

/* records */
// Saat mengubah catatan, hitung posisi stok tepat sebelum catatan tersebut.
function preceding(date,x=null){
 if(!x&&date===today())return model;
 const idx=x?db.logs.findIndex(t=>t.id===x.id):db.logs.length;
 return calculate({...db,logs:db.logs.filter((t,j)=>t.id!==x?.id&&(t.date<date||(t.date===date&&j<idx)))})
}
function logSave(x,v,payload,after){
 ok(isDate(v.date)&&v.date<=today(),'Pilih tanggal hari ini atau sebelumnya.');
 natural(v.qty,'Jumlah harus lebih dari 0.');
 const t={id:x?.id||uid(),date:v.date,qty:v.qty,note:v.note||'',...payload};
 const msg=x?'Perubahan disimpan':logNames[t.type]+' tercatat';
 finish(d=>put(d.logs,t),msg,after?()=>after(t):null)
}
const logFoot=(type,x,special='')=>editFoot(x?'Simpan perubahan':special||'Simpan '+logNames[type].toLowerCase(),x?.id,'removeLog:'+x?.id);
function buyForm(x=null,id='',extra={}){
 if(!db.items.length)return itemForm('',i=>buyForm(null,i),false,'Daftarkan bahan yang dibeli. Isi jumlah belanjanya di langkah berikutnya.');
 const i=rawMap(x?.item||id)||model.items[0];
 const date=x?.date||extra.date||today(),nested=!!extra.back;
 panel({title:x?'Ubah belanja':'Catat belanja',nested,
 body:field('Bahan',select('item',listOpts(db.items),i.id))+
 (!x&&!nested?`<div class="below">${btn('newBuyItem','Daftarkan bahan baru','link')}</div>`:'')+
 pair(field('Jumlah beli',num('qty',x?.qty||extra.qty||'')),field('Satuan beli',select('unit',compatible(i.unit),x?.unit||i.unit)))+
 field('Total harga beli',price('total',x?.total??''))+
 `<div id="buyPV"></div>`+fieldDate(date)+notesField(x),
 foot:nested?btn('back','Kembali','ghost')+submit('Simpan belanja'):logFoot('buy',x),
 refresh(v,e){
  const i=rawMap(v.item);
  if(e?.name==='item'){
   $('#f-unit').innerHTML=compatible(i.unit).map(u=>opt(u,u,i.unit)).join('');v.unit=i.unit
  }
  const n=convert(v.qty,v.unit,i.unit);
  $('#buyPV').innerHTML=validNum(n,true)?`<div class="preview">${line('Masuk stok',q(n)+' '+i.unit,'big')}${line('Harga per '+i.unit,rate(v.total/n))}</div>`:''
 },
 action(a){if(a==='newBuyItem'){itemForm('',id=>{backPanel();$('#f-item').innerHTML=listOpts(db.items).map(([k,n])=>opt(k,n,id)).join('');ctx.refresh(readForm(),$('#f-item'))},true);return true}},
 save(v){
  natural(v.total,'Total harga tidak valid.',false);ok($('#f-total').value,'Isi total harga beli. Isi 0 jika gratis.');
  logSave(x,v,{type:'buy',item:v.item,unit:v.unit,total:v.total},nested?()=>{backPanel();ctx.refresh?.(readForm(),null);$('#formError').hidden=true}:null)
 }})
}
function wizardMissing(title,message,cta,fn){
 panel({title,body:`<div class="wizard">${art(6)}<p>${message}</p></div>`,foot:btn('close','Batal','ghost')+submit(cta),save:fn})
}
function makeForm(x=null,id='',trial=false,after=null,session=null){
 if(!db.menus.length)return menuForm('',i=>makeForm(null,i,false,after),'Buat menu dan resepnya untuk mencatat produksi.');
 const selected=dish(x?.menu||id)||model.menus.find(m=>m.lines.length)||model.menus[0];
 if(!selected.lines.length&&!x&&db.menus.length===1)return recipeForm(selected.id,i=>makeForm(null,i,false,after));
 let m=selected,lines=x?x.lines:m.lines,base=x?x.base:m.base,auto=!x;
 const baseLine=()=>lines.find(l=>l.item===base);
 const calcBatch=v=>v.method==='batch'?v.amount:v.amount/baseLine().qty;
 const potName=()=>rawMap(base)?.name||'Bahan';
 const previewHeader=trial?`<div class="trialHead">${art(8)}<div><h3>Puding Vla</h3><p>Ubah jumlah bungkus untuk melihat kebutuhan bahan dan modal.</p></div></div>`:'';
 const regularMenu=session?`<div class="fixedDish">${esc(m.name)}${pill('Mode Pembuatan')}</div>`:x?`<div class="fixedDish">${esc(m.name)}${pill('Resep saat dicatat')}</div>`:field('Menu',select('menu',listOpts(db.menus),m.id));
 function controls(){
  if(!lines.length)return `<div class="hint">${ic('info',18)}<span>Menu ini belum punya resep. ${btn('needRecipe','Isi resep','link')}</span></div>`;
  const b=x?.batch||session?.batch||1;
  return `<div class="method" id="methods"><label><input type="radio" name="method" value="base" checked><span>Jumlah bahan</span></label><label><input type="radio" name="method" value="batch"><span>Jumlah batch</span></label></div>
  <div id="byBase"></div><div id="yieldTip" class="assist"></div>`+
  field('Hasil aktual',num('qty',x?.qty||defaultYield(m,b),m.unit),'Sesuaikan dengan jumlah yang benar-benar jadi.')+
  `<div id="makePV" aria-live="polite"></div>`
 }
 function methodControls(method,b){
  if(!lines.length)return;
  const on=method==='base',u=on?rawMap(base).unit:'batch',n=on?b*baseLine().qty:b;
  const options=on&&u==='bungkus'?[1,4,5,8]:[1,2,3,4].map(x=>round(x*(on?baseLine().qty:1)));
  $('#byBase').innerHTML=field(on?'Jumlah '+esc(potName()):'Jumlah batch',num('amount',n,u))+`<div class="chips">${options.map(t=>btn('setQty:'+t,q(t),'chipBtn')).join('')}</div>`
 }
 function refresh(v,e){
  if(e?.name==='menu'){
   m=dish(v.menu);lines=m.lines;base=m.base;auto=true;
   $('#cookInputs').innerHTML=controls();methodControls('base',1);
   v=readForm()
  }
  const save=$('#panel [type=submit]');save.disabled=!lines.length;
  if(!lines.length)return;
  if(!$('#f-amount')){
   methodControls('base',x?.batch||session?.batch||1);v=readForm()
  }
  if(e?.name==='method'){
   const b=v.method==='base'?v.amount:v.amount/baseLine().qty;
   methodControls(v.method,Number.isFinite(b)&&b>0?b:1);v=readForm()
  }
  const b=calcBatch(v);
  if(e?.name==='qty')auto=false;
  if(e?.name==='amount'&&auto&&validNum(b,true)){v.qty=defaultYield(m,b);$('#f-qty').value=String(v.qty).replace('.',',')}
  if(e?.name==='amount'&& !$('#f-qty').value && validNum(b,true)){auto=true;v.qty=defaultYield(m,b);$('#f-qty').value=String(v.qty).replace('.',',')}
  $$('#byBase .chipBtn').forEach(a=>a.setAttribute('aria-pressed',Number(a.dataset.do.split(':')[1])===v.amount?'true':'false'));
  $('#yieldTip').textContent=validNum(b,true)?`${q(b)} batch · Perkiraan ${yieldRange(m,b)}`:'Isi jumlah di atas.';
  if(!validNum(b,true)||!validNum(v.qty,true)){$('#makePV').innerHTML='';return}
  const p=linePreview(lines,b,v.qty,preceding(v.date||today(),x).raw);
  $('#makePV').innerHTML=`<div class="preview">${line('Modal produksi',money(p.total),'big')}${line('Modal per '+m.unit,p.total==null?'–':money(p.total/v.qty))}${m.price>0&&p.total!=null?line('Laba kotor jika habis terjual',money(v.qty*m.price-p.total)):''}</div>
  ${p.lack.length?`<div class="lack"><b>Stok belum cukup</b>${p.lack.map(l=>line(esc(l.name)+' kurang '+q(l.short)+' '+l.unit,!x?btn('fixStock:'+l.item,'Belanja','link'):'')).join('')}<small>${x?'Catat belanja pada tanggal sebelumnya lalu ubah produksi.':'Catat kekurangannya dahulu, lalu simpan produksi.'}</small></div>`:''}
  <div class="costList"><h3>Bahan yang dipakai</h3>${p.parts.map(l=>line(`<b>${esc(l.name)}</b><small>${q(l.qty)} ${l.unit}</small>`,money(l.cost))).join('')}</div>`
 }
 panel({title:trial?'Simulasi produksi':x?'Ubah produksi':'Catat produksi',
 body:previewHeader+(trial?'':regularMenu)+`<div id="cookInputs">${controls()}</div>`+fieldDate(x?.date)+notesField(x)+
 (trial?hint('Takaran dan harga di sini hanya contoh. Sudah ada contoh belanja, 42 cup jadi, dan 25 cup terjual dalam 7 hari. Semua perubahan di mode ini tetap terpisah.'):''),
 foot:logFoot('make',x,trial?'Simpan simulasi':''),refresh,
 action(a,arg){
  if(a==='setQty'){$('#f-amount').value=arg.replace('.',',');auto=true;refresh(readForm(),$('#f-amount'));return true}
  if(a==='needRecipe'){recipeForm(m.id,i=>makeForm(null,i,false,after));return true}
  if(a==='fixStock'){
   const v=readForm(),i=arg,p=linePreview(lines,calcBatch(v),v.qty,preceding(v.date||today(),x).raw);
   buyForm(null,i,{qty:p.lack.find(l=>l.item===i).short,back:true,date:v.date});return true
  }
 },
 save(v){
  natural(v.amount,'Masukkan jumlah patokan atau batch yang benar.');
  const batch=calcBatch(v);natural(batch,'Periksa jumlah batch.');
  logSave(x,v,{type:'make',menu:m.id,lines:copy(lines),base,batch},after?()=>after(m.id):trial?(t)=>simResult(t.id):null)
 }})
}
function simResult(id){
 const t=byId(model.logs,id),m=dish(t.menu);
 panel({title:'Produksi simulasi tersimpan',body:`<div class="trialHead">${art(8)}<div><h3>${q(t.qty)} ${t.unit} ${esc(m.name)}</h3><p>Stok sebelumnya ${q(m.stock-t.qty)} ${t.unit}. Kini ${q(m.stock)} ${t.unit} siap dijual.</p></div></div>`+
 `<div class="preview">${line('Modal produksi',money(t.cost))}${line('Modal per '+t.unit+' dari batch ini',money(t.cost/t.qty),'big')}${line('Harga jual per '+t.unit,money(m.price))}${line('Laba kotor per '+t.unit,money(m.price-t.cost/t.qty))}</div>`+
 `<p>Saat dijual, modal dihitung dari rata-rata stok lama dan hasil produksi baru. Data contoh hilang saat simulasi diakhiri.</p>`,
 foot:btn('nav:dashboard','Lihat dashboard','soft')+btn('sell:'+m.id,'Catat penjualan')})
}
function sellForm(x=null,id=''){
 const setup=i=>makeForm(null,i,false,k=>sellForm(null,k));
 if(!db.menus.length)return menuForm('',setup,'Buat menu, isi resep, lalu catat produksi sebelum menjual.');
 const m=dish(id||x?.menu)||model.menus.find(i=>i.stock>0)||model.menus[0];
 if(!x&&!m.stock&&db.menus.length===1)return wizardMissing('Belum ada stok siap jual',`Catat dulu produksi <b>${esc(m.name)}</b> agar modal penjualan bisa dihitung.`,'Catat produksi',()=>setup(m.id));
 function refresh(v,e){
  const current=dish(v.menu);
  if(e?.name==='menu'){$('#f-price').value=current.price?fmtR.format(current.price):'';v.price=current.price;$('#f-qty').parentNode.querySelector('.suffix').textContent=current.unit;$('#priceLabel').textContent='Harga per '+current.unit}
  const prev=preceding(v.date||today(),x).made.get(current.id);
  $('#remaining').innerHTML=`Stok sebelum penjualan <b>${q(prev.stock)} ${current.unit}</b>`;
  let html='';
  if(prev.stock<v.qty||!prev.stock)html=hint(`Stok siap jual kurang. ${x?'Periksa tanggal dan jumlahnya.':btn('makeNeeded','Catat produksi','link')}`,'bad','danger');
  if(validNum(v.qty,true)&&validNum(v.price,true)){
   const total=v.qty*v.price,cost=v.qty*prev.avg;
   html+=`<div class="preview">${line('Total penjualan',money(total),'big')}${prev.stock>=v.qty?line('Modal produk terjual',money(cost))+line('Laba kotor',money(total-cost),(total<cost?'negative':'positive'))+line('Sisa stok',q(prev.stock-v.qty)+' '+current.unit):''}</div>`
  }
  $('#sellPV').innerHTML=html
 }
 panel({title:x?'Ubah penjualan':'Catat penjualan',
 body:field('Menu',select('menu',listOpts(db.menus),m.id))+`<div class="assist" id="remaining"></div>`+
 pair(field('Jumlah terjual',num('qty',x?.qty||1,m.unit)),field(`<span id="priceLabel">Harga per ${m.unit}</span>`,price('price',x?.price||m.price||'')))+
 `<div id="sellPV" aria-live="polite"></div>`+fieldDate(x?.date)+notesField(x),
 foot:logFoot('sell',x),refresh,
 action(a){if(a==='makeNeeded'){setup(readForm().menu);return true}},
 save(v){
  natural(v.price,'Isi harga jual per unit.');
  logSave(x,v,{type:'sell',menu:v.menu,price:v.price},demo&&!x?()=>go('dashboard'):null)
 }})
}
function logDetail(id){
 const t=byId(model.logs,id),x=byId(db.logs,id);
 const detail=t.type==='buy'?line('Total harga',money(t.total),'big')+line('Stok masuk',q(t.inQty)+' '+rawMap(t.item).unit):
 t.type==='make'?line('Batch',q(t.batch))+line('Modal produksi',money(t.cost),'big')+line('Modal per '+t.unit,money(t.cost/t.qty)):
 line('Harga per '+t.unit,money(t.price))+line('Total penjualan',money(t.total))+line('Modal produk terjual',money(t.cost))+line('Laba kotor',money(t.profit),'big');
 panel({title:'Detail '+logNames[t.type].toLowerCase(),sub:fullDate(t.date),
 body:`<div class="trialHead">${t.menu?menuArt(dish(t.menu)):art(logArt[t.type])}<div><h3>${esc(t.name)}</h3><p>${q(t.qty)} ${t.unit}</p></div></div><div class="preview">${detail}</div>`+
 (t.parts?`<div><h3>Bahan terpakai</h3>${t.parts.map(p=>line(esc(p.name)+' · '+q(p.qty)+' '+p.unit,money(p.cost))).join('')}</div>`:'')+
 (t.note?`<div><h3>Catatan</h3><p class="pre">${esc(t.note)}</p></div>`:''),
 foot:iconBtn('removeLog:'+id,'trash','Hapus catatan','danger')+btn('editLog','Ubah catatan'),
 action(a){if(a==='editLog'){({buy:buyForm,make:makeForm,sell:sellForm})[t.type](x);return true}}
 })
}

/* catalog */
const listOpts=list=>list.map(o=>[o.id,o.name]);
const itemInUse=id=>db.menus.some(m=>m.lines.some(l=>l.item===id))||db.logs.some(t=>t.item===id||t.lines?.some(l=>l.item===id));
const menuInUse=id=>db.logs.some(t=>t.menu===id);
const rawMap=id=>model.raw.get(id),dish=id=>model.made.get(id);
const statusTag=i=>!i.stock?pill('Habis','bad'):low(i)?pill('Menipis','warn'):pill('Aman','ok');
function deleteEntry(table,id){
 const o=byId(db[table],id);
 const t=table==='logs'?'catatan':table==='items'?'bahan':'menu';
 const msg=table==='logs'?'Stok, modal, dan laba akan dihitung ulang.':`<b>${esc(o.name)}</b> akan dihapus${table==='menus'?' bersama resepnya':''}.`;
 confirmPanel(`Hapus ${t}?`,`<p>${msg} Tindakan ini tidak bisa dibatalkan.</p>`,'Hapus',()=>{
  if(table==='items')ok(!itemInUse(id),'Bahan ini masih digunakan di resep atau riwayat.');
  if(table==='menus')ok(cook?.menu!==id,'Akhiri Mode Pembuatan untuk menu ini terlebih dahulu.');
  if(table==='menus')ok(!menuInUse(id),'Menu ini masih digunakan di riwayat.');
  finish(d=>d[table]=d[table].filter(o=>o.id!==id),'Berhasil dihapus')
 },true)
}
function itemForm(id='',next=null,nested=false,reason=''){
 const i=byId(db.items,id),lock=i&&itemInUse(id);
 panel({title:i?'Ubah bahan':'Tambah bahan',nested,sub:reason,
 body:field('Nama bahan atau kemasan',text('name',i?.name,'Misalnya gula pasir'))+
 field('Satuan stok',select('unit',UNITS,i?.unit||'g',lock?'disabled':''),lock?'Satuan sudah digunakan dalam resep atau catatan.':'Pilih g untuk gram atau ml untuk mililiter. Pembelian bisa pakai kg atau liter.')+
 pair(field('Stok awal',num('start',i?.start||'')),field('Stok minimum',num('low',i?.low||'')))+
 `<div id="initialCost">${field('Total modal stok awal',price('total',i?.start?Math.round(i.cost*i.start):''),'Isi 0 jika bahan ini gratis.')}</div>`+
 hint('Jika belanja akan dicatat terpisah, kosongkan stok awal agar tidak terhitung dua kali.'),
 foot:editFoot(next?'Simpan & lanjut':'Simpan bahan',id,'removeItem:'+id),
 refresh(v){$('#initialCost').hidden=!(v.start>0);$('#f-total').required=v.start>0},
 save(v){
  const name=ruleName(v.name,'Nama bahan'),unit=lock?i.unit:v.unit;
  natural(v.start,'Periksa jumlah stok awal.',false);natural(v.low,'Periksa stok minimum.',false);
  if(v.start)natural(v.total,'Isi total modal stok awal.',false);
  const obj={id:id||uid(),name,unit,start:v.start,low:v.low,cost:v.start?(v.start===i?.start&&v.total===Math.round(i.cost*i.start)?i.cost:v.total/v.start):0};
  finish(d=>put(d.items,obj),'Bahan disimpan',next?()=>next(obj.id):null)
 }})
}
function menuForm(id='',next=null,reason=''){
 const m=byId(db.menus,id),lock=m&&menuInUse(id);
 panel({title:m?'Ubah menu':'Buat menu',sub:reason||'Satu menu bisa punya resep, satuan hasil, dan harga sendiri.',
 body:field('Nama menu',text('name',m?.name,'Misalnya Risoles Mayo'))+iconField(m)+
 pair(field('Satuan hasil',select('unit',YIELDS,m?.unit||'cup',lock?'disabled':'')),field('Harga jual per unit',price('price',m?.price||'')))+
 `<div class="groupTitle">Hasil untuk 1 batch</div>`+
 pair(field('Hasil minimum',num('lo',m?.lo||'','','Misal 40')),field('Hasil maksimum',num('hi',m?.hi||'','','Misal 44')))+
 `<p class="assist">Satu batch berarti satu kali memasak sesuai resep. Jika hasilnya tetap, cukup isi minimum.</p>`+
 field('Cara membuat <em>opsional</em>',area('notes',m?.notes,'Catat langkah atau tips memasak…'))+
 (lock?hint('Perubahan harga dan resep hanya berlaku untuk catatan berikutnya.'):''),
 foot:m?editFoot('Simpan menu',id,'removeMenu:'+id):btn('menuOnly','Isi resep nanti','ghost')+submit('Simpan & isi resep'),
 refresh:previewIcon,
 action(a){if(a==='menuOnly'){saveMenu(readForm(),false);return true}},
 save(v){saveMenu(v,true)}});
 function saveMenu(v,proceed){
  const name=ruleName(v.name,'Nama menu'),unit=lock?m.unit:v.unit;
  natural(v.lo,'Isi hasil minimum lebih dari 0.');natural(v.price,'Periksa harga jual.',false);
  const hi=$('#f-hi').value?v.hi:v.lo;ok(hi>=v.lo&&validNum(hi,true),'Hasil maksimum tidak boleh kurang dari minimum.');
  const icon=pickedIcon(v);
  ok(validIcon(icon),'Pilih ilustrasi atau masukkan satu emoji makanan.');
  const item={id:id||uid(),icon,routine:m?.routine||[],name,unit,price:v.price,lo:v.lo,hi,notes:v.notes,lines:m?.lines||[],base:m?.base||''};
  finish(d=>put(d.menus,item),'Menu disimpan',!m&&proceed?()=>recipeForm(item.id,next):null)
 }
}
const yieldRange=(m,b=1)=>{
 const lo=round(m.lo*b),hi=round(m.hi*b),fmt=x=>['liter','ml','g','kg'].includes(m.unit)?q(x):q(Math.round(x));
 return (lo===hi?fmt(lo):fmt(lo)+'–'+fmt(hi))+' '+m.unit
};
const defaultYield=(m,b)=>{const n=round((m.lo+m.hi)*b/2);return ['liter','ml','g','kg'].includes(m.unit)?n:Math.max(1,Math.round(n))};
function linePreview(lines,batch,qty,raw=model.raw){
 const parts=usage(lines,batch,qty).map(l=>{
  const i=raw.get(l.item);return {...l,name:i.name,unit:i.unit,short:Math.max(0,round(l.qty-i.stock)),cost:i.known?i.avg*l.qty:null}
 });
 return {parts,total:parts.some(l=>l.cost===null)?null:sum(parts,l=>l.cost),lack:parts.filter(l=>l.short>0)}
}
function pickMenu(title,callback,afterRecipe=null){
 if(!db.menus.length)return menuForm('',afterRecipe,'Buat menu pertama dan isi resepnya untuk melanjutkan.');
 if(db.menus.length===1)return callback(db.menus[0].id);
 panel({title,body:`<div class="rows">${db.menus.map(m=>rowBtn('pick:'+m.id,'',esc(m.name),m.lines.length+' bahan · '+yieldRange(m),menuArt(m))).join('')}</div>`,
 action(a,id){if(a==='pick'){callback(id);return true}}})
}
function recipeForm(id='',next=null){
 if(!id)return pickMenu('Pilih menu untuk resep',k=>recipeForm(k,next),next);
 const m=byId(db.menus,id);
 if(!db.items.length)return itemForm('',()=>recipeForm(id,next),false,'Daftarkan bahan pertama untuk resep '+esc(m.name)+'.');
 const lines=m.lines.map(l=>({...l,unit:rawMap(l.item).unit}));
 let base=m.base;
 const nextItem=()=>db.items.find(i=>!lines.some(l=>l.item===i.id));
 const addLine=i=>{lines.push({item:i.id,qty:'',unit:i.unit,per:false});if(!base)base=i.id};
 if(!lines.length)addLine(nextItem());
 function recipeRows(){
  return lines.map((l,j)=>{
   const i=rawMap(l.item);
   return `<div class="ingredient">
    <div class="ingHead">${select('ingredient'+j,listOpts(db.items),i.id,`aria-label="Bahan ${j+1}"`)}${iconBtn('drop:'+j,'close','Keluarkan bahan '+(j+1),'tiny')}</div>
    <div class="ingNum">${num('amount'+j,l.qty||'','','Jumlah',false,'Jumlah bahan '+(j+1))}${select('unit'+j,compatible(i.unit),l.unit,`aria-label="Satuan ${j+1}"`)}
    ${select('per'+j,[['batch','per batch'],['unit','per '+m.unit]],l.per?'unit':'batch',`aria-label="Takaran ${j+1}"`)}</div></div>`
  }).join('')
 }
 function readRows(v){
  lines.forEach((l,j)=>{
   if(!v['ingredient'+j])return;
   const item=v['ingredient'+j],i=rawMap(item);
   const qty=v['amount'+j],unit=v['unit'+j],per=v['per'+j]==='unit';
   if(l.item!==item){if(base===l.item)base=item;l.item=item;l.unit=i.unit;$('#f-unit'+j).innerHTML=compatible(i.unit).map(u=>opt(u,u,i.unit)).join('')}
   else l.unit=unit;
   l.qty=qty;l.per=per
  })
 }
 function measured(){return lines.map(l=>({item:l.item,qty:convert(l.qty,l.unit,rawMap(l.item).unit),per:l.per}))}
 function refresh(v,el){
  readRows(v);
  if(el?.name==='base')base=v.base;
  const opts=lines.filter(l=>!l.per).map(l=>rawMap(l.item));
  if(!opts.some(i=>i.id===base))base=opts[0]?.id||'';
  $('#f-base').innerHTML=opts.map(i=>opt(i.id,i.name,base)).join('')||opt('','Pilih takaran per batch','');
  const checked=measured(),all=checked.length&&checked.every(l=>validNum(l.qty,true));
  const t=all?linePreview(checked,1,defaultYield(m,1)).total:null;
  $('#recipeCost').innerHTML=!all?'':t===null?hint('Catat harga belanja agar modal resep bisa dihitung.'):`<div class="preview">${line('Estimasi modal 1 batch',money(t),'big')}${line('Per '+m.unit,money(t/defaultYield(m,1)))}</div>`;
 }
 function redraw(focus=false){
  $('#recipeRows').innerHTML=recipeRows();refresh(readForm());
  if(focus){const f=$('#f-amount'+(lines.length-1));f?.focus({preventScroll:true});f?.closest('.ingredient').scrollIntoView({block:'nearest'})}
 }
 function register(){
  itemForm('',newId=>{backPanel();addLine(rawMap(newId));redraw(true)},true,'Bahan ini akan langsung masuk ke resep.')
 }
 panel({title:'Bahan resep',sub:`${esc(m.name)} · 1 batch menghasilkan ${yieldRange(m)}.`,
 body:`<div id="recipeRows">${recipeRows()}</div><div class="flexActions">${btn('moreLine','Tambah baris','soft small')}${btn('newIngredient','Bahan baru','ghost small')}</div>`+
 field('Bahan patokan',select('base',[],base),'Jumlah bahan lain mengikuti patokan ini. Untuk kemasan, pilih takaran per '+m.unit+'.')+`<div id="recipeCost"></div>`,
 foot:btn('close','Batal','ghost')+submit(next?'Simpan & lanjut':'Simpan resep'),refresh,
 action(a,j){
  if(['drop','moreLine','newIngredient'].includes(a)){
   readRows(readForm());
   if(a==='drop'){lines.splice(+j,1);redraw()}
   else if(a==='newIngredient'||!nextItem())register();
   else{addLine(nextItem());redraw(true)}
   return true
  }
 },
 save(v){
  readRows(v);ok(lines.length,'Tambahkan setidaknya satu bahan.');
  const measuredLines=measured();
  ok(measuredLines.every(l=>validNum(l.qty,true)),'Jumlah tiap bahan harus lebih dari 0.');
  ok(base,'Pilih satu bahan per batch sebagai patokan.');
  finish(d=>Object.assign(byId(d.menus,id),{base,lines:measuredLines}),'Resep disimpan',next?()=>next(id):null)
 }})
}
function itemDetail(id){
 const i=rawMap(id);
 panel({title:esc(i.name),sub:'Stok bahan',body:
 `<div class="preview">${line('Stok saat ini',q(i.stock)+' '+i.unit,'big')}${line('Status',statusTag(i))}${line('Stok minimum',q(i.low)+' '+i.unit)}${line('Harga rata-rata per '+i.unit,i.known?rate(i.avg):'Belum ada harga')}${line('Nilai stok',money(i.avg*i.stock))}</div>
 <div>${line('Stok awal',q(i.start)+' '+i.unit)}${line('Total belanja',q(i.bought)+' '+i.unit)}${line('Terpakai',q(i.used)+' '+i.unit)}</div>`,
 foot:btn('item:'+id,'Ubah bahan','ghost')+btn('buy:'+id,'Catat belanja')})
}
function menuDetail(id){
 const m=dish(id),est=defaultYield(m,1),p=linePreview(m.lines,1,est),cost=m.lines.length?p.total:null;
 panel({title:esc(m.name),sub:`${q(m.stock)} ${m.unit} siap jual · ${money(m.price)} per ${m.unit}`,
 body:`<div class="trialHead">${menuArt(m)}<div class="grow">${btn('cookMenu:'+id,ic('kitchen',18)+'Mode Pembuatan','soft')}</div></div><div class="flexActions">${btn('menu:'+id,ic('edit',16)+'Ubah menu','ghost small')}${btn('recipe:'+id,m.lines.length?'Ubah resep':'Isi resep','soft small')}</div>`+
 (m.lines.length?`<div class="preview">${line('Perkiraan hasil 1 batch',yieldRange(m))}${line('Estimasi modal 1 batch',money(cost),'big')}${line('Modal per '+m.unit,cost===null?'–':money(cost/est))}${line('Laba kotor per '+m.unit,cost===null||!m.price?'–':money(m.price-cost/est))}</div>
 <div><h3>Takaran 1 batch</h3>${m.lines.map((l,j)=>`<div class="line"><div>${esc(rawMap(l.item).name)}${m.base===l.item?' '+pill('Patokan'):''}<small>${q(l.qty)} ${rawMap(l.item).unit}${l.per?' per '+m.unit:''}</small></div><b>${money(p.parts[j].cost)}</b></div>`).join('')}
 <small>Estimasi memakai ${q(est)} ${m.unit} dan harga rata-rata stok. Biaya aktual mengikuti hasil produksi.</small></div>`:hint('Isi resep agar bahan terpakai dan biaya produksi dapat dihitung.'))+
 (m.notes?`<div><h3>Cara membuat</h3><p class="pre">${esc(m.notes)}</p></div>`:''),
 foot:btn('make:'+id,'Catat produksi','soft')+btn('sell:'+id,'Catat penjualan')})
}

/* reports */
function search(placeholder){
 return `<label class="search">${ic('search',19)}<input id="search" type="search" autocomplete="off" aria-label="${placeholder}" value="${esc(query)}" placeholder="${placeholder}"></label>`
}
const filters=arr=>`<div class="filters">${arr.map(([id,label])=>btn('filter:'+id,label,'filterBtn',`aria-pressed="${id===filter}"`)).join('')}</div>`;
const matches=x=>!query||lc(x).includes(lc(query));
const noMatches=()=>empty('Tidak ada hasil','Coba kata kunci atau filter yang lain.',btn('resetFilter','Hapus filter','soft small'));
function stockPage(){
 return pageTitle('Stok bahan',btn('item','Tambah bahan'))+
 (!model.items.length?empty('Belum ada bahan','Daftarkan bahan baku dan kemasan sebelum mencatat belanja.',btn('item','Tambah bahan pertama')):`
 <div class="meterRow">${callout('Jenis bahan',q(model.items.length))}${callout('Nilai stok',money(sum(model.items,i=>i.avg*i.stock)))}${callout('Perlu dibeli',q(model.items.filter(low).length)+' bahan')}</div>
 <div class="tools">${search('Cari bahan')}${filters([['','Semua'],['low','Menipis'],['out','Habis']])}</div><div id="results">${stockResults()}</div>`)
}
function stockResults(){
 const items=model.items.filter(i=>matches(i.name)&&(!filter||(filter==='out'?!i.stock:i.stock>0&&low(i))));
 if(!items.length)return noMatches();
 return `<div class="rows">${items.map(i=>`<div class="stockLine">
 <button type="button" class="stockOpen" data-do="itemDetail:${i.id}"><span class="grow"><b>${esc(i.name)}</b><small>${i.known?'Rata-rata '+rate(i.avg)+' / '+i.unit:'Belum ada harga'}</small></span><span class="stockQty"><b>${q(i.stock)} ${i.unit}</b>${statusTag(i)}</span></button>
 ${btn('buy:'+i.id,'Belanja','soft small')}</div>`).join('')}</div><p class="assist endNote">Ketuk nama bahan untuk melihat stok awal atau mengubah datanya.</p>`
}
function menusPage(){
 return pageTitle('Menu & resep',btn('menu','Buat menu'))+
 (!model.menus.length?empty('Buat menu pertama','Mulai dari nama makanan, jumlah hasil satu batch, dan harga jual.',btn('menu','Buat menu'),6)+(!demo?'<div class="center">'+btn('copySample',ic('chef',18)+'Gunakan resep contoh Puding Vla','link')+'</div>':''):`
 <div class="tools">${search('Cari menu')}${filters([['','Semua'],['ready','Siap jual'],['blank','Belum ada resep']])}</div><div id="results">${menuResults()}</div>`)
}
function menuResults(){
 const menus=model.menus.filter(i=>matches(i.name)&&(!filter||(filter==='ready'?i.stock>0:!i.lines.length)));
 if(!menus.length)return noMatches();
 return `<div class="menuGrid">${menus.map(m=>`<div class="card menuCard"><button type="button" class="menuOpen" data-do="menuDetail:${m.id}">
  ${menuArt(m)}<div class="grow"><h3>${esc(m.name)}</h3><small>${m.price?money(m.price)+' / '+m.unit:'Belum ada harga'} · ${m.lines.length} bahan</small>
  ${pill(m.lines.length?q(m.stock)+' '+m.unit+' siap jual':'Isi resep',m.stock?'ok':'warn')}</div>${ic('next',17)}</button>
  <div class="flexActions">${btn('recipe:'+m.id,m.lines.length?'Ubah resep':'Isi resep','ghost small')}${btn('make:'+m.id,'Produksi','soft small')}${m.stock?btn('sell:'+m.id,'Jual','primary small'):''}</div></div>`).join('')}</div>`
}
function logsList(list){
 return `<div class="rows">${list.map(t=>`<button type="button" class="entry" data-do="log:${t.id}">${t.menu?menuArt(dish(t.menu)):art(logArt[t.type])}<div class="grow">
 <b>${logNames[t.type]} · ${esc(t.name)}</b><small>${when(t.date)} · ${q(t.qty)} ${t.unit}${t.note?' · '+esc(t.note):''}</small></div>
 <div class="logValue ${t.type==='sell'?'positive':''}"><b>${money(t.type==='make'?t.cost:t.total)}</b><small>${t.type==='make'?'Modal':t.type==='buy'?'Belanja':'Omzet'}</small></div>${ic('next',16)}</button>`).join('')}</div>`
}
function historyPage(){
 return pageTitle('Riwayat',btn('newLog','Catat transaksi'))+
 (!db.logs.length?empty('Belum ada transaksi','Catatan belanja, produksi, dan penjualan dapat dilihat dan dikoreksi di sini.',btn('nav:home','Ke beranda','soft')):`
 <div class="tools">${search('Cari nama atau catatan')}${filters([['','Semua'],['buy','Belanja'],['make','Produksi'],['sell','Penjualan']])}</div>
 <div class="dateTools">${field('Mulai',`<input id="from" type="date" value="${fromDate}" max="${toDate||today()}">`)}${field('Sampai',`<input id="until" type="date" value="${toDate}" min="${fromDate}" max="${today()}">`)}${btn('resetFilter','Reset','link')}</div>
 <div id="results">${historyResults()}</div>`)
}
function historyResults(){
 const list=model.logs.filter(t=>(!filter||t.type===filter)&&matches(t.name+' '+t.note)&&(!fromDate||t.date>=fromDate)&&(!toDate||t.date<=toDate));
 if(!list.length)return noMatches();
 return `<div class="histHead"><b>${q(list.length)} catatan</b>${filter?`<span>Total ${filter==='make'?'modal produksi':filter==='sell'?'omzet':'belanja'} <b>${money(sum(list,t=>filter==='make'?t.cost:t.total))}</b></span>`:''}</div>`+
 logsList(list.slice(0,limit))+(list.length>limit?`<div class="center">${btn('more','Tampilkan lagi','ghost small')}</div>`:'')+`<p class="assist endNote">Pilih catatan untuk melihat rincian, mengubah, atau menghapusnya.</p>`
}
function refreshResults(){
 const node=$('#results');if(!node)return;
 node.innerHTML=({history:historyResults,menus:menuResults,stock:stockResults})[view]();
 $$('.filterBtn').forEach(el=>el.setAttribute('aria-pressed',el.dataset.do==='filter:'+filter?'true':'false'))
}
function getRange(){
 if(period==='month'){
  const d=day(anchor);d.setDate(1);const start=iso(d);d.setMonth(d.getMonth()+1);d.setDate(0);
  return [start,iso(d),dt(start,{month:'long',year:'numeric'})]
 }
 if(period==='week'){
  const start=shift(anchor,-6);return [start,anchor,dt(start,{day:'numeric',month:'short'})+' – '+dt(anchor)]
 }
 return [anchor,anchor,dt(anchor)]
}
function changePeriod(n){
 if(period==='month'){
  const d=day(anchor);d.setDate(1);d.setMonth(d.getMonth()+n);anchor=iso(d)
 }else anchor=shift(anchor,(period==='week'?7:1)*n);
 if(anchor>today())anchor=today();render()
}
// Satu contoh yang sama, dengan 25 cup terjual selama tujuh hari.
function weekDemo(){
 const sample=getDemo(),sale=sample.logs.pop();
 sample.logs.forEach(x=>x.date=shift(today(),-6));
 [1,4,2,5,3,6,4].forEach((qty,i)=>sample.logs.push({...sale,id:uid(),date:shift(today(),i-6),qty}));
 return sample
}
function salesSeries(sales,start,end,range){
 const series=new Map();
 if(range!=='day'){
  for(let date=start;date<=end;date=shift(date,1)){
   const dayLabel=range==='week'?dt(date,{weekday:'short'}):Number(date.slice(8));
   series.set(date,{title:dt(date),label:dayLabel,revenue:0,cost:0,future:date>today()})
  }
 }
 for(const t of sales){
  const k=range==='day'?t.menu:t.date;
  if(!series.has(k))series.set(k,{title:t.name,revenue:0,cost:0});
  const pt=series.get(k);pt.revenue+=t.total;pt.cost+=t.cost
 }
 const arr=[...series.values()];
 if(range==='day')return arr.sort((x,y)=>y.revenue-x.revenue).slice(0,10).map((bar,i)=>({...bar,label:'#'+(i+1)}));
 return arr
}
function selectDay(el){
 const chart=el.closest('.plotCard');
 $$('.salesCol',chart).forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
 $('.plotDate',chart).textContent=el.dataset.label;
 $('.plotSales',chart).textContent=money(+el.dataset.sales);
 $('.plotCost',chart).textContent=money(+el.dataset.cost)
}
function salesChart(r,start,end){
 const perMenu=period==='day',points=salesSeries(r.sales,start,end,period);
 const title=`<div class="split"><h3>${perMenu?'Omzet per menu':'Tren penjualan'}</h3><div class="legend"><span>Omzet</span><span>Modal terjual</span></div></div>`;
 if(!r.sales.length)return title+`<div class="noChart">${art(5)}<p>Belum ada penjualan di periode ini.</p>${!demo&&!db.logs.length?btn('dashDemo','Lihat contoh 7 hari','soft small'):btn('sell','Catat penjualan','soft small')}</div>`;
 const n=points.length,peak=Math.max(...points.map(p=>Math.max(p.revenue,p.cost)),1);
 const factor=10**Math.floor(Math.log10(peak));
 const max=Math.ceil(peak*2/factor)*factor/2;
 const displaySum=v=>v>=1e12?q(+((v/1e12).toFixed(1)))+' T':v>=1e9?q(+((v/1e9).toFixed(1)))+' M':v>=1e6?q(+((v/1e6).toFixed(1)))+' jt':v>=1000?q(+((v/1000).toFixed(1)))+' rb':q(Math.round(v));
 const pick=perMenu?0:points.reduce((a,p,i)=>p.revenue?i:a,0),p=points[pick];
 const seen=points.filter(t=>!t.future);
 const dots=seen.map((t,i)=>[100*(i+.5)/n,100-100*t.cost/max]);
 const path=dots.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
 const showIndex=i=>period!=='month'||[0,4,9,14,19,24,n-1].includes(i);
 return title+`<div class="plot">
 <div class="plotAxis">${[4,3,2,1,0].map(i=>`<span>${displaySum(max*i/4)}</span>`).join('')}</div>
 <div class="plotContent">
 <svg class="plotTrace" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="${path}" fill="none" stroke="#805038" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
 ${points.map((v,i)=>{
  const desc=v.title+', omzet '+money(v.revenue)+', modal terjual '+money(v.cost);
  const h=v.revenue?Math.max(1.5,v.revenue/max*100):0;
  return `<button type="button" class="salesCol" data-do="selectDay" data-label="${esc(v.title)}" data-sales="${v.revenue}" data-cost="${v.cost}" title="${esc(v.future?v.title:desc)}" aria-label="${esc(desc)}" aria-pressed="${i===pick}" ${v.future?'disabled':''}>
  <span class="salesBar" style="height:${h}%"></span>
  ${v.revenue?`<span class="plotDot" style="bottom:${v.cost/max*100}%"></span>`:''}
  ${showIndex(i)?`<small>${v.label}</small>`:''}</button>`}).join('')}
 </div></div>
 <div aria-live="polite" class="plotTip"><b class="plotDate">${esc(p.title)}</b><span>Omzet <b class="plotSales">${money(p.revenue)}</b></span><span>Modal <b class="plotCost">${money(p.cost)}</b></span></div>`+
 (perMenu&&new Set(r.sales.map(t=>t.menu)).size>10?'<small>Grafik menampilkan 10 menu dengan omzet tertinggi.</small>':'')
}
function splitRevenue(r){
 const lost=r.profit<0,margin=r.revenue?Math.round(1000*r.profit/r.revenue)/10:0;
 const slice=r.revenue?Math.min(100,100*r.cost/r.revenue):0;
 const text=r.revenue?`${q(margin)}%`:'–';
 return `<div class="split"><h3>Pembagian omzet</h3>${ic('profit',20)}</div>
 <div class="splitRevenue ${lost?'negative':''}">
 <div class="donut ${!r.revenue?'quiet':''}" style="--cost:${slice}%"><div><b>${text}</b><small>Margin kotor</small></div></div>
 <div class="legendAmounts">
 ${line('Modal terjual',money(r.cost))}${line(lost?'Rugi kotor':'Laba kotor',money(Math.abs(r.profit)))}</div></div>
 <small>${lost?'Modal produk terjual melebihi omzet.':'Laba kotor adalah omzet dikurangi modal produk terjual.'} Upah, listrik, dan biaya lain belum dihitung.</small>`
}
function rankDishes(sales){
 const ranks=new Map();
 for(const t of sales){
  if(!ranks.has(t.menu))ranks.set(t.menu,{m:dish(t.menu),qty:0,rev:0,gp:0});
  const r=ranks.get(t.menu);r.qty+=t.qty;r.rev+=t.total;r.gp+=t.profit
 }
 const list=[...ranks.values()].sort((a,b)=>b.rev-a.rev);
 if(!list.length)return `<div class="plainState">${art(8)}<p>Menu yang terjual akan muncul di sini.</p></div>`;
 return `<small class="rankNote">Diurutkan berdasarkan omzet</small><div class="ranks">${list.map((t,i)=>`<button type="button" class="rankItem" data-do="menuDetail:${t.m.id}">
 ${menuArt(t.m)}<span class="grow"><b>${esc(t.m.name)}</b><small>${q(t.qty)} ${t.m.unit} terjual</small>
 <span class="rankTrack"><span style="width:${t.rev/list[0].rev*100}%"></span></span></span>
 <span class="logValue"><b>${money(t.rev)}</b><small>${t.gp<0?'Rugi':'Laba'} ${money(Math.abs(t.gp))}</small></span></button>`).join('')}</div>`
}
function dashPage(){
 const [start,end,label]=getRange(),logs=model.logs.filter(t=>t.date>=start&&t.date<=end),r=rollup(logs);
 const stock=model.items.filter(low),ready=model.menus.filter(m=>m.stock>0);
 const kpi=(label,value,sub,icon,k,cls='')=>`<button type="button" class="metric card ${cls}" data-do="periodLog:${k}"><span>${label}<i>${ic(icon,18)}</i></span><b class="${Math.abs(value)>99999999?'longAmount':''}" data-money="${value}">${money(value)}</b><small>${sub}</small></button>`;
 const range=`<div class="periodPick">${iconBtn('shift:-1','prev','Periode sebelumnya')}<div>${ic('calendar',16)}<b>${label}</b></div><button type="button" data-do="shift:1" aria-label="Periode berikutnya" class="round"${end>=today()?' disabled':''}>${ic('next',18)}</button></div>`;
 const segments=`<div class="segment">${[['day','Harian'],['week','7 hari'],['month','Bulanan']].map(([k,t])=>`<button type="button" data-do="period:${k}" aria-pressed="${k===period}">${t}</button>`).join('')}</div>`;
 return `<div class="dashTop"><h1>Dashboard</h1>${range}${segments}</div>
 <div class="metrics">
 ${kpi('Omzet',r.revenue,count(r.sales,x=>[x.qty,x.unit])+' terjual','money','sell','coral')}
 ${kpi('Laba kotor',r.profit,r.revenue?'Margin '+q(Math.round(1000*r.profit/r.revenue)/10)+'%':'Belum ada penjualan','profit','sell',r.profit<0?'loss':'sage')}
 ${kpi('Belanja bahan',r.spent,r.buy.length+' transaksi','bag','buy')}
 ${kpi('Modal produksi',r.production,count(r.prod,x=>[x.qty,x.unit])+' dibuat','bowl','make')}</div>
 <div class="dashPanels">
 <section class="card pad plotCard">${salesChart(r,start,end)}</section>
 <section class="card pad portionCard">${splitRevenue(r)}</section>
 <section class="card pad activityCard"><div class="split"><h3>Aktivitas terbaru</h3>${btn('periodLog:','Riwayat'+ic('next',16),'link')}</div>
 ${logs.length?logsList(logs.slice(0,4)):`<div class="plainState">${art(9)}<p>Belum ada catatan di periode ini.</p>${btn('newLog','Catat transaksi','soft small')}</div>`}</section>
 <section class="card pad rankCard"><div class="split"><h3>Menu terlaris</h3>${btn('periodLog:sell','Detail'+ic('next',16),'link')}</div>
 ${rankDishes(r.sales)}</section></div>
 ${subhead('Stok saat ini')}<div class="columns stockCards">
 <section class="card pad"><div class="split"><h3>Siap dijual</h3>${goBtn('menus','Menu')}</div>${ready.length?ready.map(m=>`<button class="line readyLine" type="button" data-do="menuDetail:${m.id}">${menuArt(m)}<span class="grow">${esc(m.name)}</span><b>${q(m.stock)} ${m.unit}</b></button>`).join(''):`<p>Belum ada produk siap jual.</p>${btn('make','Catat produksi','link')}`}</section>
 <section class="card pad"><div class="split"><h3>Perlu dibeli</h3>${goBtn('stock','Stok')}</div>${stock.length?stock.map(i=>line(esc(i.name)+`<small>Sisa ${q(i.stock)} ${i.unit}</small>`,btn('buy:'+i.id,'Belanja','soft small'))).join(''):`<p>${db.items.length?'Semua bahan di atas stok minimum.':'Belum ada bahan.'}</p>${!db.items.length?btn('item','Tambah bahan','link'):''}`}</section></div>`
}

/* settings */
function profile(){
 if(demo)return wizardMissing('Masih di simulasi','Akhiri simulasi sebelum mengubah nama usaha atau nama panggilan. Data contoh akan dibuang.','Akhiri & ubah nama',()=>{demoEnd();profile()});
 panel({title:'Info usaha',sub:'Nama ini muncul di beranda, menu navigasi, dan judul aplikasi.',
 body:field('Nama usaha',text('brand',db.brand,'Nama usahamu',60))+
 field('Nama panggilan pemilik <em>opsional</em>',text('owner',db.owner,'Chef',45),'Digunakan untuk sapaan di beranda.')+
 `<div id="brandPreview" class="trialHead">${art(7)}<div><small>Pratinjau</small><h3></h3></div></div>`,
 foot:btn('close','Batal','ghost')+submit('Simpan nama'),
 refresh(v){$('#brandPreview h3').textContent=v.brand||'Nama usahamu'},
 save(v){const name=ruleName(v.brand,'Nama usaha');finish(d=>{d.brand=name;d.owner=v.owner},'Info usaha disimpan')}})
}
function settings(){
 panel({title:'Pengaturan',
 body:`<div class="rows">${rowBtn('profile','edit','Info usaha',esc(db.brand))}${rowBtn('guide','info','Panduan singkat','Cara mencatat dan membaca laba')}${!demo?rowBtn('devices','lock',serverMode?'Sinkronisasi perangkat':'HP dan desktop',serverMode?(link?syncText():'Hubungkan perangkat pemilik'):'Cara memindahkan catatan'):''}${matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':rowBtn('install','download','Pasang aplikasi','Buka dari layar utama')}</div>`+
 (demo?hint('Keluar dari simulasi untuk mengubah nama usaha atau mencadangkan data asli.')+btn('endDemo','Akhiri simulasi','soft'):
 `<h3>Cadangan data</h3>`+hint(mode==='saved'?(serverMode&&link?'Unduh cadangan sebelum mengganti data atau perangkat.':'Catatan tersimpan di browser ini. Cadangkan sebelum mengganti browser, perangkat, atau lokasi file aplikasi.'):esc(warning),mode==='saved'?'':'bad','lock')+
 `<div class="rows">
 ${rowBtn('export','download','Unduh cadangan',`${db.items.length} bahan · ${db.menus.length} menu · ${db.logs.length} transaksi`)}
 ${rowBtn('import','upload','Pulihkan data','Pilih file cadangan JSON')}</div>`)+
 `<small>${link&&serverMode?'Catatan usaha tersimpan lokal dan terhubung dengan server milikmu.':'Data hanya tersimpan di perangkat ini.'} Simpan cadangan di tempat pribadi.</small>`,
 foot:btn('close','Selesai','ghost')})
}
function guide(){
 const steps=[['Bahan dan belanja','Daftarkan bahan mentah dan kemasan. Jika sudah punya stok, isi jumlah dan total modal awal. Catat setiap pembelian berikutnya lewat Catat belanja.'],
 ['Menu dan resep','Pilih ikon atau isi satu emoji untuk setiap menu. Isi hasil satu batch dan harga jual. Tambahkan takaran bahan, lalu pilih satu patokan. Sebagai contoh, 4 bungkus Nutrijell untuk 40–44 cup. Gunakan takaran per cup untuk kemasan.'],
 ['Mode Pembuatan','Buka Masak di HP atau Mode Pembuatan di komputer. Atur langkah untuk tiap menu. Isi menit dan detik untuk timer, atau kosongkan untuk langkah manual. Sesudah memasak, pilih Catat produksi untuk memperbarui stok.'],
 ['Produksi','Isi jumlah bahan patokan atau jumlah batch, lalu sesuaikan hasil aktual. Jika bahan kurang, catat belanjanya dulu.'],
 ['Penjualan','Pilih menu, isi jumlah terjual, dan periksa harga. Produk siap jual akan berkurang otomatis.'],
 ['Dashboard dan riwayat','Pilih Harian, 7 hari, atau Bulanan. Sentuh batang untuk melihat omzet dan modal terjual. Kartu angka membuka rincian. Ketuk transaksi di Riwayat untuk mengoreksi data. Catatan dengan tanggal yang sama dihitung sesuai urutan simpan.'],
 ['Cara hitung modal','Harga bahan memakai rata-rata tertimbang stok yang masih ada saat pembelian. Modal per unit produk jadi juga dirata-ratakan dari stok tersisa dan produksi baru. Perubahan transaksi lama dapat mengubah laba setelahnya.']];
 panel({title:'Panduan singkat',nested:true,body:`<div class="steps">${steps.map(([title,desc],j)=>`<div>${art([1,6,7,4,5,9,8][j])}<div><b>${title}</b><p>${desc}</p></div></div>`).join('')}</div>`,foot:btn('back','Mengerti')})
}
function backup(){
 if(demo)return;
 downloadBook(db,mode==='damaged'?'Salinan-mentah':'Cadangan',mode==='damaged'?stored:null)
}
function downloadBook(book,prefix,raw=null){
 const source=raw??JSON.stringify({app:'DapurManis',savedAt:new Date().toISOString(),data:book},null,2);
 const link=document.createElement('a');link.download=`${prefix}-${book.brand.replace(/[^a-zA-Z0-9]+/g,'-')}-${today()}.json`;
 const url=URL.createObjectURL(new Blob([source],{type:'application/json'}));
 link.href=url;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
async function restoreFile(event){
 const file=event.target.files[0];event.target.value='';if(!file||demo)return;
 try{
  ok(file.size<=12*1024*1024,'File terlalu besar.');
  const source=JSON.parse(await file.text());
  ok(source.app==='DapurManis'&&source.data,'File cadangan tidak dikenali.');
  const incoming=source.data;
  validate(incoming);calculate(incoming);
  const date=new Date(source.savedAt);
  const desc=`${incoming.items.length} bahan · ${incoming.menus.length} menu · ${incoming.logs.length} transaksi`;
  if(demo||!dialog.open)return;
  confirmPanel('Pulihkan data?',`<div class="trialHead">${art(9)}<div><h3>${esc(incoming.brand)}</h3><p>${desc}</p><small>${Number.isFinite(date.getTime())?date.toLocaleString('id-ID'):''}</small></div></div>`+
   hint('Seluruh catatan saat ini akan diganti oleh isi file ini.'+(link&&serverMode?' Perubahan juga akan diteruskan ke server dan perangkat lain.':'')+' Unduh cadangan lama terlebih dahulu jika masih diperlukan.','bad','danger')+btn('export','Unduh cadangan saat ini','link'), 'Ganti data',()=>{
    change(d=>{for(const k of ['version','brand','owner','items','menus','logs'])d[k]=incoming[k]},true);forgetCook();go('home');notify('Data berhasil dipulihkan')
   },true)
 }catch(ex){showError('Gagal membaca file. '+(ex instanceof SyntaxError?'Pilih file JSON yang sesuai.':ex.message))}
}
function copySample(){
 if(demo)return;
 const sample=getDemo(),m=sample.menus[0];
 confirmPanel('Gunakan resep Puding Vla?',`<div class="trialHead">${art(8)}<div><h3>Puding Vla</h3><p>4 bungkus Nutrijell · 40–44 cup</p></div></div>
 <p>Tambahkan satu resep serta bahan yang belum didaftarkan. Stok awal 0 untuk bahan baru. Harga jual contoh Rp5.000 per cup bisa diubah.</p>`+
 hint('Transaksi dan stok simulasi tidak ikut disalin. Sesuaikan takaran dengan resep yang dipakai di dapur.'),'Tambahkan resep',()=>{
  change(d=>{
   ok(!d.menus.some(o=>eq(o.name,m.name)),'Nama Puding Vla sudah ada di Menu & resep.');
   const obj=copy(m);
   sample.items.forEach(i=>{
    const current=d.items.find(o=>eq(o.name,i.name));if(!current){d.items.push(i);return}
    ok(compatible(i.unit).includes(current.unit),'Satuan '+i.name+' berbeda. Tambahkan resep secara manual.');
    const l=obj.lines.find(l=>l.item===i.id);l.item=current.id;l.qty=convert(l.qty,i.unit,current.unit);if(obj.base===i.id)obj.base=current.id
   });
   d.menus.push(obj)
  });
  menuDetail(m.id)
 })
}
function newLog(){
 panel({title:'Catat transaksi',body:`<div class="rows">${['buy','make','sell'].map((k,j)=>rowBtn(k,['bag','bowl','money'][j],'Catat '+logNames[k].toLowerCase())).join('')}</div>`})
}

/* devices */
const serverMode=$('meta[name="dapur-sync"]')?.content==='on' && window.isSecureContext;
const bookClient=createBookClient((url,opts)=>fetch(url,opts));
let link=null, transferring=false, syncTimer, syncProblem='';
const metaFor=b=>({uid:b.uid,rev:b.rev,updated:b.updated,pending:false});
function storeBook(records,meta){
 if(localStorage.getItem(DB_KEY)!==stored)throw Error('stale');
 const payload=JSON.stringify(meta?{...records,_sync:meta}:records);
 localStorage.setItem(DB_KEY,payload);
 stored=payload;link=meta
}
function syncText(){
 if(!serverMode||!link)return 'Disimpan di perangkat ini';
 if(syncProblem==='conflict')return 'Periksa dua versi data';
 if(syncProblem==='auth')return 'Masukkan ulang kunci';
 if(syncProblem==='error')return 'Periksa sinkronisasi';
 if(syncProblem==='offline')return link.pending?'Belum terkirim':'Sedang offline';
 return link.pending?'Menunggu sinkronisasi':'Terhubung ke server'
}
function paintSync(){
 const strip=$('#syncStrip'),el=$('.saveInfo');
 if(!strip||demo||mode!=='saved'||!serverMode)return;
 if(el)el.innerHTML=ic(syncProblem?'danger':'tick',16)+esc(syncText());
 strip.hidden=!link||!syncProblem;
 if(!strip.hidden)strip.innerHTML=`<button class="deviceAlert" type="button" data-do="devices">${ic('info',18)}<span>${esc(syncText())}</span>${ic('next',17)}</button>`
}
function markFailure(e){
 syncProblem=e.status===401?'auth':e.status===409?'conflict':e.status||e.message==='stale'||e.name==='QuotaExceededError'?'error':'offline';
 paintSync()
}
function scheduleSync(delay=500){
 clearTimeout(syncTimer);
 if(!demo&&serverMode&&link&&mode==='saved')syncTimer=setTimeout(pump,delay)
}
async function pump(){
 if(!serverMode||!link||demo||mode!=='saved'||document.hidden||dialog.open||transferring||['auth','conflict'].includes(syncProblem))return;
 const previous=link,sent=db;
 transferring=true;
 try{
  const result=await bookClient.exchange(previous,sent);
  if(demo||!link||mode!=='saved'||link.uid!==previous.uid||link.rev!==previous.rev)return;
  if(result.conflict){syncProblem='conflict';return}
  if(result.ack){
   const updated=metaFor(result.ack);
   if(db!==sent)updated.pending=true;
   storeBook(db,updated);
   if(updated.pending)scheduleSync()
  }else if(result.cloud){
   if(db!==sent||dialog.open)return;
   const c=result.cloud;
   validate(c.data);const calc=calculate(c.data);
   storeBook(c.data,metaFor(c));db=c.data;model=calc;render();
   notify('Catatan dari perangkat lain sudah masuk')
  }
  syncProblem=''
 }catch(e){if(!demo&&link)markFailure(e)}
 finally{transferring=false;paintSync()}
}
const bookInfo=d=>`${d.items.length} bahan · ${d.menus.length} menu · ${d.logs.length} transaksi`;
const syncMessage=e=>({
 401:'Kunci tidak cocok atau sesi berakhir. Masukkan kembali kunci pemilik.',
 403:'Periksa alamat HTTPS dan pengaturan izin server.',
 409:'Versi server berubah. Buka kembali sinkronisasi dan periksa data terbaru.',
 413:'Data melebihi batas 4 MB. Cadangkan data dari perangkat ini.',
 422:'Server tidak dapat menerima data ini. Periksa catatan dan stok.',
 429:'Terlalu banyak percobaan. Tunggu satu menit sebelum mencoba lagi.'
}[e.status]|| (e.message==='stale'?'Ada perubahan di tab lain. Muat ulang aplikasi.':'Belum bisa terhubung. Periksa jaringan dan ruang penyimpanan. Data lokal tetap ada.'));
async function syncAction(fn){
 if(transferring){showError('Sedang memperbarui data. Coba lagi sebentar.');return}
 const previous=ctx,button=$('#panel [type=submit]');
 transferring=true;if(button)button.disabled=true;
 try{await fn(()=>ctx===previous&&dialog.open&&!demo&&mode==='saved')}
 catch(e){
  if(link)markFailure(e);
  if(ctx===previous)showError(syncMessage(e))
 }finally{transferring=false;if(button?.isConnected)button.disabled=false;paintSync()}
}
function devices(){
 if(demo)return;
 if(!serverMode||mode!=='saved'){
  panel({title:'HP dan desktop',nested:true,
   body:hint('Catatan di versi ini tersimpan pada perangkat yang sedang dipakai.')+
    `<h3>Pindahkan dengan cadangan</h3><p>Unduh cadangan, pindahkan file JSON secara pribadi, lalu pilih Pengaturan → Pulihkan data di perangkat tujuan. Pemulihan mengganti catatan tujuan.</p>
    <h3>Sinkronisasi otomatis</h3><p>Gunakan alamat aplikasi dari server Dapur Manis milikmu di kedua perangkat. Petunjuk server ada di README repositori.</p>`,
   foot:btn('back','Kembali','ghost')+btn('export','Unduh cadangan')});
  return
 }
 const login=!link||syncProblem==='auth';
 const sub=link?syncText():'Hubungkan dua perangkat milik usaha yang sama.';
 const details=link?`<div class="preview">${line('Perangkat ini',esc(db.brand))}${line('Isi catatan',bookInfo(db))}${line('Versi terakhir',String(link.rev))}</div>`:'';
 const info=login?field('Kunci pemilik','<input type="password" name="ownerKey" maxlength="128" autocomplete="off" required placeholder="Kunci dari pengelola server">','Kunci yang sama dipakai di HP dan desktop.')+
   hint(`Periksa alamat ini sebelum melanjutkan. Data hanya dibagikan ke server ${esc(location.host)} setelah kamu memilih versi catatan.`):
   hint(syncProblem==='conflict'?'Kedua perangkat memiliki perubahan. Pilih satu versi untuk dipakai bersama. Simpan cadangan sebelum mengganti catatan.':
   'Perubahan disinkronkan saat aplikasi terbuka dan terhubung ke internet. Tutup formulir setelah menyimpan untuk memulai sinkronisasi.');
 panel({title:'Sinkronisasi perangkat',sub:esc(sub),nested:true,
 body:details+info+(link?`<div class="flexActions">${btn('export','Unduh cadangan','link')}${btn('unlink','Putuskan perangkat','link')}</div>`:''),
 foot:btn('back','Kembali','ghost')+submit(login?'Periksa data':'Periksa sekarang'),
 action(a){
  if(a==='unlink'){
   confirmPanel('Putuskan perangkat ini?',`<p>Sinkronisasi berhenti di perangkat ini. Salinan di server dan catatan lokal tetap tersimpan.</p>`+(link.pending?hint('Ada perubahan lokal yang belum terkirim. Unduh cadangan terlebih dahulu.','bad')+btn('export','Unduh cadangan','link'):''),'Putuskan',()=>syncAction(async active=>{
    await bookClient.disconnect();
    if(!active())return;
    storeBook(db,null);syncProblem='';closePanel();render();notify('Sinkronisasi dihentikan')
   }),true);
   return true
  }
 },
 save(v){syncAction(async active=>{
  if(login){
   await bookClient.connect(v.ownerKey);
   if(!active())return;
   $('#panel input[name=ownerKey]').value=''
  }
  const remote=await bookClient.read();
  if(!active())return;
  if(remote.data){validate(remote.data);calculate(remote.data)}
  chooseVersion(remote)
 })}
 })
}
function chooseVersion(remote){
 const initial=stored;
 const equal=bookClient.same(db,remote.data);
 const empty=bookClient.same(db,fresh());
 const card=(label,data)=>`<div class="preview"><small>${label}</small><h3>${data?esc(data.brand):'Belum ada catatan'}</h3><p>${data?bookInfo(data):'Bisa diisi dari perangkat ini.'}</p></div>`;
 const different=remote.data&&!equal;
 const content=card('Perangkat ini',db)+card('Server usaha',remote.data)+
 (different&&!empty?hint('Pilih versi yang akan disimpan di kedua perangkat. Kedua catatan tidak digabung. Cadangkan dahulu jika kamu ingin menyimpan keduanya.','bad','danger')+`<div class="flexActions">${btn('export','Cadangkan lokal','link')}${btn('exportRemote','Cadangkan server','link')}</div>`:
 hint(equal?'Data sama. Aktifkan agar perubahan berikutnya tersinkron otomatis.':remote.data?'Ambil data usaha dari server ke perangkat ini dan aktifkan sinkronisasi.':'Kirim catatan lokal ke server untuk dipakai di perangkat lain.'));
 const apply=source=>syncAction(async active=>{
  if(stored!==initial||localStorage.getItem(DB_KEY)!==initial)throw Error('stale');
  const sourceData=source==='send'?db:remote.data;
  validate(sourceData);const calc=calculate(sourceData);
  const saved=source==='send'?await bookClient.write(remote,sourceData):await bookClient.read();
  if(!active())return;
  if(source!=='send'&&(saved.uid!==remote.uid||saved.rev!==remote.rev))throw Object.assign(Error('newer'),{status:409});
  storeBook(sourceData,metaFor(saved));db=sourceData;model=calc;syncProblem='';go('home');notify('Perangkat sudah terhubung')
 });
 function decide(source){
  if(!different||empty)return apply(source);
  const send=source==='send';
  confirmPanel(send?'Ganti data server?':'Ganti data di perangkat ini?',
   `<p>${send?'Data perangkat ini akan mengganti seluruh buku di server dan diteruskan ke perangkat lain.':'Semua catatan lokal akan diganti dengan data dari server.'}</p>`+btn(send?'exportRemote':'export','Unduh data yang akan diganti','link'),
   'Ganti & hubungkan',()=>apply(source),true,a=>{if(a==='exportRemote'){downloadBook(remote.data,'Cadangan-server');return true}})
 }
 panel({title:equal?'Aktifkan sinkronisasi?':'Pilih catatan',body:content,
  foot:btn('close','Batal','ghost')+submit(equal?'Aktifkan':remote.data?'Ambil dari server':'Kirim ke server')+(different&&!empty?btn('sendLocal','Pakai lokal','soft'):''),
  save:()=>decide(remote.data?'pull':'send'),action(a){
   if(a==='sendLocal'){decide('send');return true}
   if(a==='exportRemote'){downloadBook(remote.data,'Cadangan-server');return true}
  }})
}
function installHelp(){
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const local=location.protocol==='file:';
 const how=apple?'Buka di Safari, ketuk Bagikan, pilih Tambahkan ke Layar Utama, lalu ketuk Tambah.':'Buka di Chrome atau Edge. Pilih ikon pemasangan di bilah alamat atau cari Pasang aplikasi di menu browser.';
 panel({title:'Pasang aplikasi',nested:true,body:`<div class="trialHead">${art(7)}<div><h3>${esc(db.brand)}</h3><p>Buka langsung lewat ikon Dapur Manis.</p></div></div>`+
 (local?hint('Untuk memasang, buka alamat HTTPS aplikasi yang sudah dihosting.'):'')+`<p>${how}</p><small>Jika berpindah dari file atau alamat lain, gunakan fitur cadangan untuk membawa catatanmu.</small>`,foot:btn('back','Mengerti')})
}

/* kitchen-clock */
// Selisih waktu absolut mencegah timer melambat saat browser menahan callback.
function timerLeft(s,now=Date.now()){
 return s.phase==='running'?Math.max(0,Math.min(s.length,s.until-now)):s.left
}
function setStep(s,index){
 ok(Number.isInteger(index)&&index>=0&&index<=s.steps.length,'Langkah tidak ditemukan.');
 const ms=(s.steps[index]?.seconds||0)*1000;
 Object.assign(s,{index,phase:index===s.steps.length?'complete':'ready',left:ms,length:ms,until:0})
}
function newSession(m,batch,steps,sound){
 const s={menu:m.id,steps:copy(steps),batch,sound,checked:[]};
 setStep(s,0);return s
}
function advanceClock(s,action,now=Date.now()){
 const left=timerLeft(s,now);
 if(action==='tick'){
  if(s.phase!=='running'||left>0)return false;
  Object.assign(s,{phase:'elapsed',left:0,until:0});return true
 }
 if(action==='previous'&&s.index>0)setStep(s,s.index-1);
 else if(s.phase==='complete')return false;
 else if(action==='next')setStep(s,s.index+1);
 else if(action==='reset')setStep(s,s.index);
 else if(action==='toggle'&&s.phase==='running'){
  Object.assign(s,{phase:left?'paused':'elapsed',left,until:0})
 }else if(action==='toggle'&&left>0){
  Object.assign(s,{phase:'running',until:now+left})
 }else if(action==='extend'&&s.length>0){
  ok(s.length<86400000,'Durasi maksimum satu langkah 24 jam.');
  const extra=Math.min(60000,86400000-s.length);
  s.length+=extra;s.left=left+extra;
  if(s.phase==='running')s.until=now+s.left;
  if(s.phase==='elapsed')s.phase='paused'
 }else return false;
 return true
}
function validSession(s){
 return !!(s&&typeof s.menu==='string'&&validNum(s.batch,true)&&validSteps(s.steps)&&s.steps.length&&
  Array.isArray(s.checked)&&s.checked.every(v=>typeof v==='string')&&typeof s.sound==='boolean'&&
  ['ready','running','paused','elapsed','complete'].includes(s.phase)&&Number.isInteger(s.index)&&s.index>=0&&
  (s.phase==='complete'?s.index===s.steps.length:s.index<s.steps.length)&&
  [s.left,s.until,s.length].every(n=>Number.isSafeInteger(n)&&n>=0)&&s.left<=s.length&&s.length<=86400000)
}
function digital(ms){
 const sec=Math.ceil(ms/1000),h=Math.floor(sec/3600);
 return (h?pad(h)+':':'')+pad(Math.floor(sec/60)%60)+':'+pad(sec%60)
}
function timeLabel(sec){
 return [Math.floor(sec/3600)?Math.floor(sec/3600)+' jam':'',Math.floor(sec/60)%60?Math.floor(sec/60)%60+' menit':'',sec%60?sec%60+' detik':''].filter(Boolean).join(' ')||'Manual'
}
/* kitchen-view */
const sessionKey=DB_KEY+'.pembuatan';
let cook=null,keepCook=null,audioEngine=null,clockJob=0;
const clockNames={ready:'Siap dimulai',running:'Sedang berjalan',paused:'Dijeda',elapsed:'Waktu habis',complete:'Selesai'};
function storeCook(){
 if(demo||mode!=='saved')return;
 try{if(cook)localStorage.setItem(sessionKey,JSON.stringify(cook));else localStorage.removeItem(sessionKey)}
 catch{notify('Sesi memasak hanya tersimpan selama aplikasi terbuka.')}
}
function forgetCook(){cook=null;storeCook();clearTimeout(clockJob)}
function restoreCook(){
 if(mode!=='saved')return;
 try{
  const s=JSON.parse(localStorage.getItem(sessionKey));
  if(validSession(s)&&dish(s.menu)){cook=s;view='kitchen';advanceClock(cook,'tick')}
 }catch{/* Catatan usaha terpisah dari sesi timer. */}
}
function reconcileCook(){
 if(cook&&!dish(cook.menu)){forgetCook();return}
 if(cook&&advanceClock(cook,'tick')){storeCook();alarm(cook)}
}
addEventListener('storage',event=>{
 if(event.key!==sessionKey)return;
 let s;
 try{s=JSON.parse(event.newValue)}catch{return}
 if(s&&!validSession(s))return;
 if(demo){keepCook=s;return}
 cook=s;render()
});
// Setelah muat ulang, browser memerlukan sentuhan sebelum mengaktifkan audio kembali.
document.addEventListener('pointerdown',()=>{if(cook?.sound&&cook.phase==='running'&&audioEngine?.state!=='running')enableSound()},{passive:true});
function enableSound(){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return false;
  if(!audioEngine||audioEngine.state==='closed')audioEngine=new Audio();
  if(audioEngine.state==='suspended')audioEngine.resume().catch(()=>{});
  return true
 }catch{return false}
}
function alarm(s){
 const alert='Waktu habis · '+s.steps[s.index].title;
 if(!document.hidden){
  if(dialog.open&&!hiding){
   const note=document.createElement('div');note.className='clockAlert';note.role='status';
   note.textContent=alert;$('.panelHead',sheet)?.append(note)
  }else notify(alert)
 }
 if(!s.sound)return;
 try{
  navigator.vibrate?.([160,90,160]);
  if(!audioEngine||audioEngine.state!=='running')return;
  const ctx=audioEngine,at=ctx.currentTime;
  const pulse=ctx.createOscillator(),gain=ctx.createGain();
  pulse.frequency.value=880;
  gain.gain.setValueAtTime(0,at);
  gain.gain.linearRampToValueAtTime(.18,at+.025);
  gain.gain.exponentialRampToValueAtTime(.0001,at+.86);
  pulse.connect(gain).connect(ctx.destination);pulse.start(at);pulse.stop(at+.9)
 }catch{/* Penanda visual selalu tersedia. */}
}
function paintTimer(){
 clearTimeout(clockJob);
 if(!cook)return;
 if(advanceClock(cook,'tick')){
  storeCook();alarm(cook);
  if(view==='kitchen'){render();return}
 }
 const ms=timerLeft(cook);
 const timer=$('[data-clock]',main);
 if(timer){
  const label=cook.phase==='complete'?'Selesai':cook.phase==='elapsed'?(view==='kitchen'?'00:00':'Waktu habis'):cook.length?digital(ms):'Manual';
  if(timer.textContent!==label)timer.textContent=label
 }
 const ring=$('#clockRing');
 if(ring)ring.style.setProperty('--remaining',String(cook.length?360*ms/cook.length:360)+'deg');
 if(cook.phase==='running')clockJob=setTimeout(paintTimer,Math.max(30,Math.min(500,ms%1000+10)))
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)paintTimer()});
window.addEventListener('pageshow',()=>paintTimer());
function cookStrip(){
 if(!cook||view==='kitchen')return '';
 const m=dish(cook.menu),step=cook.steps[cook.index];
 return `<button type="button" data-do="nav:kitchen" class="cookStrip">${ic('kitchen')}<span class="grow"><b>${esc(m.name)}</b><small>${step?esc(step.title):'Pembuatan selesai'}</small></span><strong data-clock></strong>${ic('next',18)}</button>`
}
function defaultSteps(m){
 if(m.routine?.length)return copy(m.routine);
 if(/puding vla/i.test(m.name))return puddingSteps();
 return [{title:'Siapkan bahan',note:'Timbang semua bahan dan siapkan peralatan.',seconds:0},
 {title:'Buat '+m.name,note:m.notes.slice(0,800),seconds:0},
 {title:'Kemas dan hitung hasil',note:'Periksa jumlah yang siap dijual.',seconds:0}]
}
function routineForm(id,proceed=false){
 const m=dish(id);
 let rows=defaultSteps(m).map(t=>({...t,min:Math.floor(t.seconds/60),sec:t.seconds%60}));
 const stepHtml=(t,i)=>`<section class="stepEdit" data-step="${i}">
 <div class="stepHead"><b>Langkah ${i+1}</b>
 ${reorder('raise','arrowUp','Naikkan',i,i===0)}${reorder('lower','arrowDown','Turunkan',i,i===rows.length-1)}${reorder('dropStep','trash','Hapus',i,rows.length===1)}</div>
 ${field('Nama langkah',text('task'+i,t.title,'Contoh, aduk adonan',90))}
 ${pair(field('Menit',num('minute'+i,t.min||'')),field('Detik',num('second'+i,t.sec||'')))}
 ${field('Petunjuk <em>opsional</em>',`<textarea name="detail${i}" rows="2" maxlength="800" placeholder="Apa yang perlu dilakukan?">${esc(t.note)}</textarea>`)}</section>`;
 function reorder(key,icon,title,i,disabled){
  return `<button type="button" class="round ${key==='dropStep'?'danger':''}" data-do="${key}:${i}" aria-label="${title} langkah ${i+1}"${disabled?' disabled':''}>${ic(icon,17)}</button>`
 }
 function collect(v){
  rows=rows.map((t,i)=>({title:v['task'+i],note:v['detail'+i],min:v['minute'+i],sec:v['second'+i]}))
 }
 function redraw(index){
  $('#routineList').innerHTML=rows.map(stepHtml).join('');
  const node=$(`[data-step="${index}"]`),body=$('.panelBody',sheet);
  if(node)body.scrollTop+=node.getBoundingClientRect().top-body.getBoundingClientRect().top-12
 }
 function checkTimes(){
  for(const [i,t] of rows.entries()){
   if(!Number.isInteger(t.min)||!Number.isInteger(t.sec)||t.sec>59||t.sec<0||t.min<0||t.min*60+t.sec>86400){
    throw Error(`Langkah ${i+1} perlu menit bulat dan detik 0–59, maksimal 24 jam.`)
   }
  }
 }
 panel({title:'Atur langkah',sub:esc(m.name),
 body:`<p>Kosongkan durasi untuk langkah manual. Gunakan panah untuk mengubah urutan.</p><div id="routineList">${rows.map(stepHtml).join('')}</div>`+
 btn('addStep','Tambah langkah','soft addStep'),
 foot:btn('close','Batal','ghost')+submit(proceed?'Simpan & lanjut':'Simpan rutinitas'),
 action(a,arg){
  if(!['dropStep','raise','lower','addStep'].includes(a))return;
  collect(readForm());
  let i=Number(arg);
  if(a==='dropStep'){
   rows.splice(i,1);i=Math.min(i,rows.length-1)
  }else{
   checkTimes();
   if(a==='addStep'){
    ok(rows.length<60,'Maksimal 60 langkah per resep.');
    i=rows.length;rows.push({title:'',note:'',min:0,sec:0})
   }else{
    const j=i+(a==='raise'?-1:1);
    [rows[i],rows[j]]=[rows[j],rows[i]];i=j
   }
  }
  redraw(i);return true
 },
 save(v){
  collect(v);checkTimes();
  const tasks=rows.map((t,i)=>({title:ruleName(t.title,'Nama langkah '+(i+1)),note:t.note,seconds:t.min*60+t.sec}));
  ok(validSteps(tasks)&&tasks.length,'Lengkapi nama setiap langkah.');
  finish(d=>{byId(d.menus,id).routine=tasks},'Rutinitas disimpan',proceed?()=>cookSetup(id):null)
 }})
}
function kitchenPage(){
 if(cook)return currentCook();
 const title=pageTitle('Mode Pembuatan','',model.menus.length?'Pilih resep untuk mulai memasak atau atur langkah dan timer sendiri.':'');
 if(!model.menus.length)return title+
 `<section class="card cookIntro"><div>${menuArt({icon:10})}</div><div><span class="eyebrow">Simulasi resep</span><h2>Puding Vla</h2><p>Coba empat langkah dengan dua timer. Catatan usaha tetap terpisah.</p>
 <div class="flexActions">${btn('kitchenDemo','Coba Puding Vla'+ic('right',17))}${btn('menu','Buat menu sendiri','ghost')}</div></div></section>`;
 return title+`<div class="menuGrid">${model.menus.map(m=>{
  const steps=defaultSteps(m),total=sum(steps,t=>t.seconds);
  return `<section class="card menuCard cookCard"><div class="menuOpen">${menuArt(m)}<div class="grow"><h3>${esc(m.name)}</h3><small>${steps.length} langkah · ${total?'Timer '+timeLabel(total):'Tanpa timer'}</small>${pill(m.routine?.length?'Rutinitas tersimpan':'Langkah awal',m.routine?.length?'ok':'')}</div></div>
   <div class="flexActions">${btn('routine:'+m.id,ic('edit',16)+'Atur langkah','ghost')}${btn('cookMenu:'+m.id,'Mulai'+ic('right',16))}</div></section>`
 }).join('')}</div>`
}
function cookSetup(id){
 if(cook){
  go('kitchen');if(cook.menu!==id)notify('Akhiri sesi ini sebelum mulai membuat menu lain.');return
 }
 const m=dish(id),steps=defaultSteps(m);
 panel({title:'Mulai pembuatan',sub:esc(m.name),body:
 field('Jumlah batch',num('batch',1,'batch'),'Jumlah bahan mengikuti batch. Durasi setiap langkah tetap.')+
 `<div class="preview" id="cookEstimate"></div>
 <div class="split"><h3>Urutan langkah</h3>${btn('prepareEdit',ic('edit',15)+'Atur langkah','link')}</div>`+
 `<div>${steps.map((s,i)=>line((i+1)+'. '+esc(s.title),timeLabel(s.seconds))).join('')}</div>
 <label class="soundCheck"><input type="checkbox" name="sound" checked> Bunyi saat timer selesai</label>
 <small>Biarkan aplikasi terbuka dan layar menyala agar bunyi terdengar. Timer tetap menghitung berdasarkan jam perangkat.</small>`,
 foot:btn('close','Batal','ghost')+submit('Mulai pembuatan'),
 refresh(v){
  $('#cookEstimate').innerHTML=validNum(v.batch,true)?line('Perkiraan hasil',yieldRange(m,v.batch))+
   (m.lines.length?line('Bahan patokan',q(m.lines.find(l=>l.item===m.base).qty*v.batch)+' '+rawMap(m.base).unit+' '+esc(rawMap(m.base).name)):''):'Isi jumlah batch lebih dari 0.'
 },
 action(a){if(a==='prepareEdit'){routineForm(id,true);return true}},
 save(v){
  ok(!cook,'Sesi pembuatan sudah aktif.');
  natural(v.batch,'Jumlah batch harus lebih dari 0.');
  ok(validNum(defaultYield(m,v.batch),true),'Hasil batch di luar batas pencatatan.');
  if(v.sound&&!enableSound())notify('Bunyi tidak tersedia di browser ini.');
  cook=newSession(m,v.batch,steps,v.sound);storeCook();go('kitchen')
 }})
}
function ingredients(m,s){
 if(!m.lines.length)return `<section class="card pad"><h3>Takaran bahan</h3><p>Resep ini belum punya takaran. Isi sebelum mencatat hasil produksi.</p>${btn('recipe:'+m.id,'Isi resep','link')}</section>`;
 const items=usage(m.lines,s.batch,defaultYield(m,s.batch));
 return `<section class="card pad ingredients"><div class="split"><h3>Cek bahan</h3>${pill(q(s.batch)+' batch')}</div>
 ${items.map(l=>{
  const raw=rawMap(l.item);
  return `<label><input type="checkbox" data-ready="${l.item}" ${s.checked.includes(l.item)?'checked':''}><span class="grow">${esc(raw.name)}${l.qty>raw.stock?`<small>Kurang ${q(l.qty-raw.stock)} ${raw.unit}</small>`:''}</span><b>${q(l.qty)} ${raw.unit}</b></label>`
 }).join('')}<small>Perkiraan untuk ${yieldRange(m,s.batch)}. Stok berubah setelah produksi disimpan.</small></section>`
}
function currentCook(){
 const s=cook,m=dish(s.menu),step=s.steps[s.index],last=s.index+1===s.steps.length;
 const title=`<div class="top cookTitle"><div class="cookDish">${menuArt(m)}<div><small>Mode Pembuatan · ${q(s.batch)} batch</small><h1>${esc(m.name)}</h1></div></div>${btn('endCook','Akhiri','ghost small')}</div>`;
 const sequence=`<section class="card pad sequence"><div class="split"><h3>Langkah resep</h3>${pill(s.index+' dari '+s.steps.length+' selesai','ok')}</div>
 <div class="seqProgress"><div style="width:${s.index/s.steps.length*100}%"></div></div>
 ${s.steps.map((t,i)=>`<div class="seqLine ${i===s.index?'current':i<s.index?'passed':''}" ${i===s.index?'aria-current="step"':''}><span>${i<s.index?ic('check',16):i+1}</span><div class="grow"><b>${esc(t.title)}</b></div><small>${timeLabel(t.seconds)}</small></div>`).join('')}</section>`;
 const finished=`<section class="card cookFace finished">${menuArt(m)}<h2>Pembuatan selesai!</h2><p>Perkiraan hasil ${yieldRange(m,s.batch)}. Catat jumlah yang benar-benar jadi agar stok diperbarui.</p>
 ${btn('recordCook',m.lines.length?'Catat produksi':'Isi resep & catat produksi')}${btn('endCook','Selesai tanpa mencatat','link')}</section>`;
 let face='';
 if(step){
  const run=s.phase==='running',elapsed=s.phase==='elapsed',manual=!step.seconds;
  const timer=manual?`<div class="manualDish">${menuArt(m)}</div>`:`<div class="clockRing ${elapsed?'ringEnd':''}" id="clockRing"><div>
   <b role="timer" data-clock>${digital(timerLeft(s))}</b><small role="status">${clockNames[s.phase]}</small></div></div>
   <div class="timerControls">${iconBtn('timer:reset','history','Ulangi timer')}${btn('timer:toggle',ic(run?'pause':'play',17)+(run?'Jeda':s.phase==='ready'?'Mulai timer':elapsed?'Ulangi':'Lanjutkan'),elapsed?'soft':'primary')}${btn('timer:extend','Tambah 1 menit','ghost small')}</div>`;
  face=`<section class="card cookFace"><span class="eyebrow">${ic(manual?'chef':'kitchen',16)}Langkah ${s.index+1} dari ${s.steps.length}</span>
  <h2>${esc(step.title)}</h2>${step.note?`<p class="pre">${esc(step.note)}</p>`:''}${timer}
  <div class="stepMoves">${s.index?iconBtn('timer:previous','prev','Langkah sebelumnya'):''}
  ${btn('timer:next',(last?'Selesaikan pembuatan':'Langkah berikutnya')+ic(last?'check':'right',17),manual||elapsed?'primary':'soft')}</div>
  ${!manual?`<small>${s.sound?'Bunyi aktif saat aplikasi terbuka.':'Bunyi dimatikan.'} Timer tidak memindahkan langkah otomatis.</small>`:''}</section>`
 }
 return title+`<div class="cookLayout"><div>${step?face:finished}</div><div>${sequence}${step?ingredients(m,s):''}</div></div>`
}
function onTimer(action){
 if(!cook||view!=='kitchen')return;
 const active=cook;
 function apply(){
  if(cook!==active)return;
  if(action==='toggle'&&cook.sound)enableSound();
  if(action==='toggle'&&cook.phase==='elapsed')advanceClock(cook,'reset');
  if(!advanceClock(cook,action))return;
  storeCook();render();
  if(['previous','next'].includes(action))appViewport.scrollTop=0
 }
 if(['next','previous'].includes(action)&&timerLeft(cook)>0&&['paused','running'].includes(cook.phase)){
  confirmPanel('Tinggalkan timer?',`<p>Sisa waktu di langkah ini akan dihapus jika kamu berpindah langkah.</p>`,'Pindah langkah',()=>{apply();closePanel()})
 }else apply()
}
document.addEventListener('change',e=>{
 if(!cook||!e.target.matches('[data-ready]'))return;
 const item=e.target.dataset.ready;
 cook.checked=cook.checked.filter(x=>x!==item);
 if(e.target.checked)cook.checked.push(item);
 storeCook()
});
function endCook(){
 if(!cook)return;
 confirmPanel('Akhiri pembuatan?',`<p>Timer dan progres sesi ini akan dihapus. Resep, rutinitas, dan stok tetap tersimpan seperti sebelumnya.</p>`,'Akhiri sesi',()=>{
  forgetCook();go('kitchen')
 })
}
function recordCook(){
 if(!cook||cook.phase!=='complete')return;
 const s=cook;
 const proceed=()=>makeForm(null,s.menu,false,()=>{
  if(cook===s)forgetCook();go('history')
 },s);
 if(!dish(s.menu).lines.length)return recipeForm(s.menu,proceed);
 proceed()
}

/* start */
const commands={
 dashDemo:()=>demoStart("dashboard"),
routine:id=>routineForm(id),cookMenu:cookSetup,kitchenDemo:()=>demoStart(true),timer:onTimer,endCook,recordCook,

 nav:id=>go(id),profile,settings,devices,guide,close:closePanel,back:backPanel,
 item:id=>itemForm(id),buy:id=>buyForm(null,id),menu:id=>menuForm(id),recipe:id=>recipeForm(id),make:id=>makeForm(null,id),sell:id=>sellForm(null,id),itemDetail,menuDetail,
 removeLog:id=>deleteEntry('logs',id),removeItem:id=>deleteEntry('items',id),removeMenu:id=>deleteEntry('menus',id),
 newLog,log:logDetail,demo:demoStart,endDemo:demoEnd,copySample,
 export:backup,import:()=>$('#backupFile').click(),
 install:async()=>{if(installEvent){const evt=installEvent;installEvent=null;closePanel();try{await evt.prompt()}catch{notify('Gunakan menu pemasangan dari browser.')}}else installHelp()},
 period:id=>{period=id;anchor=today();render(true)},shift:id=>changePeriod(Number(id)),
 periodLog:id=>{const [s,e]=getRange();go('history');filter=id;fromDate=s;toDate=e>today()?today():e;render()},
 filter:id=>{filter=id||'';limit=30;refreshResults()},
 resetFilter:()=>{filter='';query='';fromDate=toDate='';limit=30;render()},
 more:()=>{limit+=30;refreshResults()},
 selectDay:(id,el)=>selectDay(el)
};
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(!el||el.disabled)return;
 const [a,id]=el.dataset.do.split(':');
 try{
  if(clickPanel(el)){
   if(!ctx)return;
   $('#formError').hidden=true;if(ctx.action?.(a,id,el))return
  }
  commands[a]?.(id,el)
 }catch(error){if(dialog.open)showError(error.message);else notify(error.message)}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='search'){query=el.value;limit=30;refreshResults()}
 else if(el.id==='from'||el.id==='until'){
  fromDate=$('#from').value;toDate=$('#until').value;$('#from').max=toDate||today();$('#until').min=fromDate;
  limit=30;refreshResults()
 }
});
$('#backupFile').addEventListener('change',restoreFile);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
window.addEventListener('appinstalled',()=>{installEvent=null;notify('Aplikasi terpasang')});
load();restoreCook();render(true);
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){
 navigator.serviceWorker.register('./worker.js').catch(()=>notify('Mode offline belum siap. Coba lagi saat terhubung ke internet.'))
}
if(serverMode){
 scheduleSync(250);
 setInterval(pump,15000);
 addEventListener('online',()=>scheduleSync(50));
 dialog.addEventListener('close',()=>scheduleSync(250));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleSync(100)})
}
let visibleDay=today();
function tick(){
 if(!dialog.open&&visibleDay!==today()){
  visibleDay=today();anchor=visibleDay;render()
 }
}
setInterval(tick,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
})();
