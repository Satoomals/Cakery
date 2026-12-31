
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const str=n=>fs.readFileSync(n,'utf-8');

const html=str('docs/index.html'),js=str('docs/app.js');
for (const f of ['model.js','app.js','sync.js','worker.js'])new vm.Script(str('docs/'+f));
assert.ok(!html.includes('@@')&&!html.includes('/*APP*/')&&!html.includes('google.script'));
const piece=(start,end)=>js.slice(js.indexOf(start),js.indexOf(end));
function verify(){
 const a=assert;
 let n=0;
 function check(v,b,desc){a.deepEqual(v,b,desc);n++}
 function near(actual,expected){a.ok(Math.abs(actual-expected)<1e-7,`${actual} != ${expected}`);n++}
 function rejects(fn,what){a.throws(fn,what);n++}
 let blank=fresh();validate(blank);
 check(calculate(blank).logs.length,0);
 const d=getDemo(),unchanged=copy(d);
 validate(d);
 const view=calculate(d),s=rollup(view.logs),prod=byId(view.logs,d.logs[6].id);
 check(d,unchanged);
 check(view.items.map(i=>i.stock),[20,10000,2600,10400,1000,258]);
 check(prod.parts.map(p=>p.cost),[12000,36000,6800,2400,18000,16800]);
 check(prod.cost,92000);
 check(view.menus[0].stock,17);
 near(view.menus[0].avg,92000/42);
 near(s.cost,92000/42*25);near(s.profit,5000*25-s.cost);
 check([s.revenue,s.production,s.spent],[125000,92000,585000]);
 for(const [n,b] of [[1,'10–11 cup'],[4,'40–44 cup'],[5,'50–55 cup'],[8,'80–88 cup']]){
   check(yieldRange(d.menus[0],n/4),b)
 }
 const newBatch={...copy(d.logs[6]),id:uid(),batch:2,qty:80};
 d.logs.push(newBatch);validate(d);
 const pro=calculate(d);check(pro.menus[0].stock,97);check(pro.logs[0].cost,182400);check(pro.logs[0].cost/80,2280);
 check(pro.logs[0].parts.map(p=>p.qty),[8,4000,800,3200,400,80]);
 const sale={...copy(d.logs[7]),id:uid(),qty:40};
 d.logs.push(sale);validate(d);
 const out=calculate(d);
 check(out.menus[0].stock,57);
 near(out.logs[0].cost,(17*92000/42+182400)/97*40);
 check(Math.round(rollup(out.logs).profit),179666);
 check(rollup(out.logs).revenue,325000);
 const alter=copy(d);alter.menus[0].lines[0].qty=1;
 check(calculate(alter).logs[1].cost,182400);
 const old=copy(d);old.logs[0].total=24000;
 check(calculate(old).logs[1].cost,166400);
 const over=copy(d);over.logs.at(-1).qty=98;
 rejects(()=>calculate(over),/kurang 1 cup/);
 const less=copy(d);less.logs.splice(0,1);
 rejects(()=>calculate(less),/Nutrijell kurang 4 bungkus/);
 const wrong=copy(d);wrong.logs.at(-1).date=shift(today(),-1);
 rejects(()=>calculate(wrong),/kurang 40 cup/);
 const ret=copy(d);ret.logs.splice(8,1);
 rejects(()=>calculate(ret),/kurang 23 cup/);
 const bad=copy(d);bad.items[3].id=bad.items[2].id;
 rejects(()=>validate(bad),/Format/);
 const dup=copy(d);dup.items[5].name=' NUTRIJELL ';
 rejects(()=>validate(dup),/sudah digunakan/);
 const item={id:'i',name:'Tepung',unit:'g',start:100,cost:10,low:20};
 const make={id:'m',name:'Kue',unit:'pcs',price:4500,lo:5,hi:5,base:item.id,lines:[{item:'i',qty:100,per:false}],notes:''};
 const ds={...fresh(),items:[item],menus:[make],logs:[
 {id:'make',date:today(),type:'make',qty:5,menu:'m',batch:1,lines:copy(make.lines),base:'i',note:''},
 {id:'buy',date:shift(today(),-2),type:'buy',item:'i',qty:.1,unit:'kg',total:3000,note:''},
 {id:'se',date:today(),type:'sell',menu:'m',qty:5,price:3000,note:''}
 ]};
 validate(ds);const m1=calculate(ds);
 check(m1.items[0].avg,20);check(m1.items[0].stock,100);check(m1.menus[0].stock,0);
 check(m1.logs[0].profit,13000);
 const m2=copy(ds);m2.logs[1].unit='liter';
 rejects(()=>validate(m2),/Format/);
 const m3=copy(ds);m3.menus[0].lines[0].per=true;
 rejects(()=>validate(m3),/patokan/);
 check(convert(1,'kg','g'),1000);check(convert(.75,'liter','ml'),750);check(convert(2,'lusin','pcs'),24);
 check(shift('2024-02-28',1),'2024-02-29');check(shift('2027-01-01',-1),'2026-12-31');
 check(isDate('2025-02-29'),false);
 check(toNum('0,5'),.5);check(toNum('1.25'),1.25);check(parseAmount('1.250.000'),1250000);
 check(money(-5100),'−Rp5.100');check(rate(1.5),'Rp1,5');
 check(esc('<img src="a">'),'&lt;img src=&quot;a&quot;&gt;');
 check(getDemo().menus.length,1);check(fresh().logs.length,0);
 check(d.items[0].id===getDemo().items[0].id,false);
 period='month',anchor='2024-02-29';
 check(getRange().slice(0,2),['2024-02-01','2024-02-29']);period='week';anchor='2027-01-02';check(getRange().slice(0,2),['2026-12-27','2027-01-02']);
 console.log('OK — '+n+' checks for recipe, costing, stock, dates, reports, validation and conversion');
}

new Function('assert','let period,anchor;'+str('docs/model.js')+
 piece('/* ui */','/* app */')+piece('/* catalog */','/* reports */')+
 piece('function getRange','function changePeriod')+`(${verify.toString()})()`)(assert);
