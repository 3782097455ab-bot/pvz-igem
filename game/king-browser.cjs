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
   await p.goto(url+'?v=king12#zone',{timeout:90000,waitUntil:'domcontentloaded'});await wait();
   await hit(332,840);assert(await p.evaluate(()=>page==='book'&&bookEnemies()[detail]==='king'));
   await hit(1443,767);await hit(923,839);
   assert(await p.evaluate(()=>page==='king'&&king.mode==='story'));
   await hit(1340,824);await p.waitForFunction(()=>king.mode==='field');
   for(const xy of [[202,254],[780,389],[398,522],[398,656],[970,656]])await hit(...xy);
   assert.equal(await p.evaluate(()=>units.length),5);
   await hit(1552,69);await hit(1552,69);assert(await p.evaluate(()=>paused));
   await hit(955,546);
   await p.waitForFunction(()=>king.mode==='counter',null,{timeout:20000});
   await hit(334,481);await hit(708+330*await p.evaluate(()=>king.route),475);
   await p.waitForFunction(()=>king.solved);
   await p.evaluate(()=>{for(let j=0;j<1000&&king.n===0;j++)tick(.05);render()});
   await p.reload();await wait();await hit(923,839);
   assert(await p.evaluate(()=>king.n===1&&units.length===5));
   await hit(1340,823);await p.waitForFunction(()=>king.mode==='field');await hit(1549,70);
   await p.evaluate(()=>{for(let j=0;j<160;j++)tick(.05);render()});
   const y=await p.evaluate(()=>ys[king.route?3:1]);
   if(phone)await hit(850,y);
   else{
    const b=await p.locator('#world').boundingBox();
    await p.mouse.move(b.x+b.width*.39,b.y+b.height*y/941);await p.mouse.down();
    await p.mouse.move(b.x+b.width*.55,b.y+b.height*y/941,{steps:5});await p.mouse.up()
   }
   assert(await p.evaluate(()=>king.solved));console.log(phone?'touch':'mouse','OK');await p.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
