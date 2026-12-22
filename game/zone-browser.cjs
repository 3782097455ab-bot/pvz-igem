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
   // Always replace getUserMedia, including when the test runs on the deployed site.
   await p.addInitScript(()=>{
    Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{
     if(window.rejectAudio)throw Error('test denial');
     const out=window.fakeAudio=new AudioContext(),osc=out.createOscillator(),dest=out.createMediaStreamDestination();
     const level=window.fakeLevel=out.createGain();level.gain.value=0;osc.frequency.value=220;osc.connect(level);level.connect(dest);osc.start();await out.resume();
     window.fakeInput=dest.stream;return dest.stream
    }}})
   });
   await p.goto(url+'?v=breath10#zone',{timeout:90000,waitUntil:'domcontentloaded'});await wait();
   assert.equal(await p.evaluate(()=>page),'zone');
   await hit(267,706);await hit(438,186);await hit(666,775);
   assert(await p.evaluate(()=>tab===1&&detail===12&&bookEnemies().length<=24));
   await hit(1430,765);await hit(1244,551);
   assert.deepEqual(await p.evaluate(()=>[cervix.n,ys.length,picks.length,startingATP()]),[9,5,8,300]);
   await hit(363,840);assert(await p.evaluate(()=>pickPage===1&&picks.includes(20)));
   await hit(363,840);await hit(720,834);
   for(const xy of [[202,254],[594,522],[970,522],[398,389]])await hit(...xy);
   assert.deepEqual(await p.evaluate(()=>[units.length,atp,docs.length]),[4,75,5]);
   await hit(1560,57);
   await p.waitForFunction(()=>foes.some(f=>f.kind==='persist'||f.kind==='cluster')||shots.some(f=>f.kind==='trace'),null,{timeout:12000});
   await p.evaluate(()=>location.hash='echo');await p.reload({timeout:90000});await wait();
   assert(await p.evaluate(()=>page==='echo'&&!echoMic&&!window.fakeInput));
   await hit(850,647);
   await p.waitForFunction(()=>echo.mic==='麦克风开');await hit(1180,647);
   await p.keyboard.down('Space');await hit(1490,882);await p.waitForTimeout(1050);await p.keyboard.up('Space');
   assert(await p.evaluate(()=>echo.boost===0&&echo.charge===0));
   await p.evaluate(()=>window.fakeLevel.gain.value=.1);
   await p.waitForFunction(()=>echo.pitch>214&&echo.pitch<226&&echo.boost>echo.t,null,{timeout:7500});
   await hit(687,60);assert(await p.evaluate(()=>echo.role===1));
   if(!phone){
    await p.keyboard.down('ArrowDown');await p.waitForTimeout(400);await p.keyboard.up('ArrowDown')
   }else{
    const b=await p.locator('#world').boundingBox();
    const touch=await p.context().newCDPSession(p);
    await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width*.3,y:b.y+b.height*.74}]});
    await p.waitForTimeout(470);await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   }
   assert(await p.evaluate(()=>echo.y>455));
   await hit(1560,57);
   assert(await p.evaluate(()=>echo.state==='pause'&&!echoMic&&window.fakeInput.getTracks()[0].readyState==='ended'));
   await p.evaluate(()=>{window.rejectAudio=true;window.fakeAudio.close()});
   await hit(1180,647);await hit(1360,55);
   assert(await p.evaluate(()=>echo.mic==='点击重试'&&!echoMic));
   await hit(1560,57);await hit(468,652);assert.equal(await p.evaluate(()=>page),'voice');
   await hit(1270,840);assert.equal(await p.evaluate(()=>page),'zone');
   console.log(phone?'touch':'mouse',p.url(),'OK');await p.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
