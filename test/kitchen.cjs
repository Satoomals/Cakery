
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('docs/app.js','utf8');
function section(a,b){return source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)))}
function verify(){
 const d=weekDemo(),m=d.menus[0];
 validate(d);
 const view=calculate(d),r=rollup(view.logs);
 assert.equal(view.menus[0].stock,17);
 assert.equal(r.revenue,125000);
 assert.equal(Math.round(r.profit),70238);
 const points=salesSeries(r.sales,shift(today(),-6),today(),'week');
 assert.deepEqual(points.map(t=>t.revenue),[5000,20000,10000,25000,15000,30000,20000]);
 assert.equal(salesSeries(r.sales,today(),today(),'day').length,1);
 assert.equal(salesSeries([],'2024-02-01','2024-02-29','month').length,29);
 assert.equal(rollup(view.logs.filter(t=>t.date===today())).revenue,20000);
 const legacy=copy(d);delete legacy.menus[0].routine;delete legacy.menus[0].icon;
 validate(legacy);
 for(const icon of [...foodNames.keys(),'auto','🥟','🍞','🍳']){legacy.menus[0].icon=icon;validate(legacy)}
 for(const icon of [-1,16,'<b>','🍳🍳',null]){legacy.menus[0].icon=icon;assert.throws(()=>validate(legacy))}
 const t=copy(d);t.menus[0].routine[1].seconds=-1;assert.throws(()=>validate(t));
 t.menus[0].routine[1].seconds=5;t.menus[0].routine[1].title=' ';assert.throws(()=>validate(t));
 const steps=copy(m.routine),session=newSession(m,2,steps,false);
 assert.ok(validSession(session));
 steps[0].title='Baru';assert.notEqual(session.steps[0].title,steps[0].title);
 assert.equal(advanceClock(session,'toggle'),false);
 advanceClock(session,'next');
 assert.equal(session.left,480000);
 advanceClock(session,'toggle',1000);
 assert.equal(timerLeft(session,14000),467000);
 advanceClock(session,'toggle',15000);
 assert.equal(session.phase,'paused');
 assert.equal(timerLeft(session,120000),466000);
 advanceClock(session,'extend',300000);
 assert.equal(session.left,526000);
 advanceClock(session,'toggle',400000);
 advanceClock(session,'extend',421000);
 assert.equal(timerLeft(session,421000),565000);
 const reloaded=copy(session);
 assert.equal(advanceClock(reloaded,'tick',986000),true);
 assert.equal(advanceClock(reloaded,'tick',986100),false);
 assert.equal(reloaded.index,1);
 assert.equal(reloaded.phase,'elapsed');
 advanceClock(reloaded,'reset');assert.equal(reloaded.left,480000);
 assert.equal(digital(3660555),'01:01:01');assert.equal(digital(0),'00:00');
 advanceClock(reloaded,'previous');assert.equal(reloaded.index,0);
 for(const step of steps)advanceClock(reloaded,'next');
 assert.equal(reloaded.phase,'complete');assert.ok(validSession(reloaded));
 assert.equal(advanceClock(reloaded,'next'),false);
 assert.equal(validSession({...session,index:90}),false);
 assert.deepEqual(calculate(d),view);
 console.log('OK — ikon, data V1, perhitungan dashboard, timer, pemulihan, dan stok tanpa transaksi.')
}
new Function('assert',fs.readFileSync('docs/model.js','utf8')+section('/* kitchen-clock */','/* kitchen-view */')+section('function weekDemo()', 'function selectDay(')+`(${verify.toString()})()`)(assert)

