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
   await p.addInitScript(()=>{
    Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{
     const ctx=new AudioContext(),osc=ctx.createOscillator(),dest=ctx.createMediaStreamDestination();
     osc.frequency.value=220;osc.connect(dest);osc.start();await ctx.resume();
     window.fake=dest.stream;return dest.stream
    }}})
   });
   const launch=async hash=>{await p.goto(url+'?v=relief15#'+hash,{timeout:90000,waitUntil:'domcontentloaded'});await wait()};
   await launch('king');assert.equal(await p.evaluate(()=>page),'king');
   await hit(967,843);assert(await p.evaluate(()=>bookEnemies()[detail]==='king'));
   await hit(1430,775);await hit(1330,838);await p.waitForFunction(()=>king.mode==='field');
   assert(await p.evaluate(()=>kingHP[0]===1240&&kingHP[7]===5000&&king.cards.slice(0,3).every(v=>v.i===1)));
   await hit(95,53);await hit(202,522);
   assert(await p.evaluate(()=>king.units.length===3&&king.cards.length===7&&kingAt(0,2).i===1));
   await p.waitForFunction(()=>king.damage>0);
   await hit(1552,69);assert(await p.evaluate(()=>paused));await hit(955,546);
   await p.evaluate(()=>{king.hp=1;kingHurt(1,king.row);tick(.05);kingAdvance()});
   await p.reload({timeout:90000});await wait();
   assert(await p.evaluate(()=>king.n===1&&king.units.length===3));
   await p.evaluate(()=>{kingMode('field');kingCast('pot');render()});
   const [x,y]=await p.evaluate(()=>{const v=king.events[0];return [xs[v.col],ys[v.r]]});
   await hit(x,y);assert(await p.evaluate(()=>king.events.filter(v=>v.type==='pot').length===2));
   const [rx,ry]=await p.evaluate(()=>{
    kingRestore();kingMode('field');kingCast('rift');render();
    return [king.events[0].x,king.events[0].y]
   });
   await hit(rx-116,ry);assert(await p.evaluate(()=>king.events[0].armed===-1));
   await hit(rx+116,ry);assert(await p.evaluate(()=>king.events.filter(v=>v.type==='rift').length===1));
   await p.evaluate(()=>{kingRestore();kingMode('field');kingCast('mark');render()});
   const [ix,iy]=await p.evaluate(()=>[xs[king.events[1].col],ys[king.events[1].r]]);
   await hit(ix,iy);assert(await p.evaluate(()=>king.events.length===3));
   await p.evaluate(()=>{king.save=kingStart(4);kingRestore();kingMode('field');kingCast('wind');render()});
   await hit(1208,899);await p.waitForFunction(()=>king.pulse>0,null,{timeout:4000});
   await hit(1552,69);assert(await p.evaluate(()=>paused&&!king.mic&&window.fake.getTracks()[0].readyState==='ended'));
   await hit(651,535);assert.equal(await p.evaluate(()=>page),'zone');
   await hit(918,843);assert(await p.evaluate(()=>page==='king'&&king.n===1));
   console.log(phone?'touch OK':'mouse OK');await p.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
