const {chromium}=require('playwright-core'),assert=require('node:assert')
;(async()=>{let b=await chromium.launch({channel:'msedge'});try{let p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',console.error);p.setDefaultTimeout(5500)
await p.clock.setFixedTime(new Date(2026,4,31,12))
await p.goto(require('url').pathToFileURL(require('path').resolve('outputs/Seoul-Dream.html')).href)
const ev=f=>p.evaluate(f),c=s=>p.click(s)
let vals=await ev(()=>{T.daily=3;T.weekly=15;T.monthly=40;claim(0);claim(1);claim(2);claim(2);closeTrip();return [T.coins,T.eggs,T.halo,T.wGift,T.mGift]})
assert.deepStrictEqual(vals,[130,2,true,true,true])
await p.clock.setFixedTime(new Date(2026,5,1,12))
assert.deepStrictEqual(await ev(()=>{bulletin();closeTrip();return [T.daily,T.weekly,T.monthly,T.dGift,T.wGift,T.mGift]}),[0,0,0,false,false,false])
console.log('calendar rollover and unique claims ok')
await ev(()=>{T.shift=((1-day%8+8)%8)*4;render();island()});await p.screenshot({path:'work/sky.png'});await c('#trip .barTitle button')
await c('#street button:first-child')
for(let id of [1,2]){
 await c('#n'+id);await c('#hard')
 if(id===1){let d=await ev(()=>g.deck);for(let i=0;i<12;i++)await c('#c'+d.indexOf(i))}
 else for(let i=0;i<3;i++){await p.waitForFunction(j=>!g.lock&&g.n===j,i);let a=await ev(()=>g.parts.map(k=>g.pool.indexOf(k)));for(let n of a)await p.locator('#pool button').nth(n).click();await c('#check')}
 await c('#back')
}
assert.equal(await ev(()=>s.thread),2);console.log('memory, sentence and thread ok')
await ev(()=>{T.shift=0;T.weekly=0;T.monthly=0;s.bag=[5000,5000,5000];s.thread=1000;for(let i=1;i<16;i++){preview(i);wearDress(i)};tab=1;for(let i=1;i<=3;i++)equip(i);tab=2;for(let i=1;i<=3;i++)equip(i);render()})
assert.equal(await ev(()=>s.owned.flat().length),24);await p.reload();assert.equal(await ev(()=>s.owned.flat().length),24);console.log('wardrobe and persistence ok')
}finally{await b.close()}})()
