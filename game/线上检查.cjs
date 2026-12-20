const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try{
 const url='https://3782097455ab-bot.github.io/pvz-igem/', errors=[];
 async function enter(page,addr){
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  const r=await page.goto(addr,{timeout:90000,waitUntil:'domcontentloaded'});console.log(r.status(),page.url(),await page.title());assert.equal(r.status(),200);
  await page.waitForFunction(()=>typeof readyState!=='undefined'&&readyState,null,{timeout:90000});
  console.log('loaded',await page.evaluate(()=>Object.values(imgs).filter(im=>im.naturalWidth>0).length));
 }
 const p=await browser.newPage({viewport:{width:1280,height:800}});
 const click=async(x,y)=>{await p.mouse.click(x*1280/1672,400+(y-470.5)*1280/1672);await p.waitForTimeout(250)};
 await enter(p,url);assert.equal(await p.evaluate(()=>page),'home');await p.screenshot({path:'上线验证-主界面.png'});
 await click(836,472);assert.equal(await p.evaluate(()=>page),'pick');await click(147,838);await click(716,838);assert.equal(await p.evaluate(()=>phase),'plan');
 await click(398,522);await click(202,389);await click(1550,64);await p.waitForTimeout(2900);
 console.log('1-1',await p.evaluate(()=>[stage,phase,units.length,foes.length,time]));
 assert.equal(await p.evaluate(()=>phase==='play'&&units.length===2&&foes.length>0),true);await p.screenshot({path:'上线验证-第一关.png'});
 await p.reload({timeout:90000});await p.waitForFunction(()=>typeof readyState!=='undefined'&&readyState);await click(836,472);assert.equal(await p.evaluate(()=>picks.length),3);
 const phone=await browser.newPage({viewport:{width:896,height:414},isMobile:true,hasTouch:true});
 await enter(phone,url+'#sprint');assert.equal(await phone.evaluate(()=>page==='sprint'&&sprint.demo),true);
 const tap=async(x,y)=>phone.touchscreen.tap(448+(x-836)*414/941,y*414/941);
 await tap(1000,704);await phone.waitForFunction(()=>sprint.mobs.length>0);
 await tap(...await phone.evaluate(()=>[sprint.mobs[0].x,ys[sprint.mobs[0].row]]));
 await phone.waitForFunction(()=>sprint.cuts.length>0);await tap(780-116,389);await tap(780+116,389);await phone.waitForTimeout(350);
 console.log('touch',await phone.evaluate(()=>[sprint.kills,sprint.seals]));
 assert.equal(await phone.evaluate(()=>sprint.kills===1&&sprint.seals===1),true);
 assert.deepEqual(errors,[]);console.log('online pass')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
