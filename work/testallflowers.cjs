const {chromium}=require('playwright-core'),assert=require('node:assert')
;(async()=>{let b=await chromium.launch({channel:'msedge'});try{await Promise.all([['easy',5,5],['normal',8,8],['hard',10,7],['hard',10,6]].map(async ([mode,len,win])=>{
let p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',console.error);p.setDefaultTimeout(8000)
await p.goto(require('url').pathToFileURL(require('path').resolve('outputs/Seoul-Dream.html')).href)
await p.click('#street button:first-child');await p.click('#n0');await p.click('#'+mode);if(mode==="easy")await p.click("#ready")
for(let n=0;n<len;n++){
await p.waitForFunction(j=>!g.lock&&g.n===j,n)
assert(await p.evaluate(()=>g.targets.every((w,j)=>document.getElementById("word"+j).textContent===w[g.reverse?2:0])&&g.choices.every((w,i)=>document.querySelectorAll(".lane i")[i].textContent===w[g.reverse?0:2])));let picks=await p.evaluate(correct=>correct?g.targets.map(t=>g.choices.indexOf(t)):[g.choices.findIndex(t=>!g.targets.includes(t))],n<win)
if(n===5&&win===7)await p.screenshot({path:'work/duo.png'})
if(n===9&&win===6)continue
for(let i of picks)if(win===7)await p.locator('.lane').nth(i).click();else await p.keyboard.press(''+(i+1))
}
await p.waitForSelector('#back');let a=await p.evaluate(()=>[g.points,s.thread,s.bag[0],document.querySelectorAll('.review .row').length]);console.log(mode,a);assert.equal(a[0],win);assert.equal(a[1],win===7?1:0);await p.click('#back');await p.reload();assert.equal(await p.evaluate(()=>s.bag[0]),a[2])
}))}finally{await b.close()}})()


