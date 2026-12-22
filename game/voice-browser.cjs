const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const errors=[];
 try{
  const online=process.argv.includes('--online');
  const url=online?'https://3782097455ab-bot.github.io/pvz-igem/':pathToFileURL(path.resolve('../site/index.html')).href;
  for(const phone of [false,true]){
   const p=await browser.newPage({viewport:phone?{width:896,height:414}:{width:1280,height:800},isMobile:phone,hasTouch:phone});
   p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   const wait=()=>p.waitForFunction(()=>typeof readyState!=='undefined'&&readyState&&document.getElementById('loading').hidden,null,{timeout:80000});
   const hit=async(x,y)=>{
    const b=await p.locator('#world').boundingBox(),px=b.x+b.width*x/1672,py=b.y+b.height*y/941;
    if(phone)await p.touchscreen.tap(px,py);else await p.mouse.click(px,py);
    await p.waitForTimeout(130)
   };
   await p.goto(url+'?v=breath11#voice',{timeout:90000,waitUntil:'domcontentloaded'});await wait();
   assert.equal(await p.evaluate(()=>page),'voice');
   await hit(615,712);assert.equal(await p.evaluate(()=>page==='book'&&detail===17),true);
   await hit(1432,780);await hit(1240,540);
   assert.deepEqual(await p.evaluate(()=>[larynx.n,ys.length,picks.length,startingATP()]),[9,6,8,275]);
   await hit(720,834);
   for(const point of [[202,250],[398,470],[780,470],[970,360]])await hit(...point);
   assert.deepEqual(await p.evaluate(()=>[units.length,atp,docs.length]),[4,25,6]);
   await hit(1560,57);await p.waitForFunction(()=>foes.some(f=>f.row===2&&f.k==='g'&&f.hp>f.res),null,{timeout:20000});
   await hit(398,470);
   assert(await p.evaluate(()=>units.find(u=>u.i===18).charge>time));
   await hit(76,161);assert(await p.evaluate(()=>paused));
   await hit(1000,600);await hit(1340,87);await hit(260,117);
   assert.equal(await p.evaluate(()=>page==='crypt'&&!larynx&&ys.length===5),true);
   await hit(238,116);await hit(343,269);await hit(712,838);
   for(const point of [[202,254],[398,522],[780,522]])await hit(...point);
   await hit(1565,75);
   assert.equal(await p.evaluate(()=>{
    for(let i=0;i<4000&&page==='battle';i++){
     tick(1/30);
     if(i%24===0&&page==='battle'){
      for(const coin of coins)if(!coin.fly)place(coin.x,coin.y);
      const u=units.find(v=>v.i===1);
      if(u&&u.charge<=time)place(xs[u.col],ys[u.row]);
      const f=foes.find(v=>v.x<1060&&v.hp>v.res);
      if(f&&atp>=25&&cd[2]<=time){sel=2;place(f.x,ys[f.row]);sel=-1}
     }
    }
    render();return page
   }),'prize');
   assert(await p.evaluate(()=>awaitCard&&award===17&&cleared===0));
   await hit(810,372);await hit(1060,810);
   assert(await p.evaluate(()=>page==='pick'&&larynx.n===2&&usable(17)&&!usable(18)));
   await p.reload({timeout:90000});await wait();
   assert(await p.evaluate(()=>localStorage.getItem('epiwatch.voice.1')==='1'&&cleared===0));
   console.log(phone?'touch':'mouse',p.url(),'OK');await p.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
