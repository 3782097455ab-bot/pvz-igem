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
   await p.goto(url+'?v=breath10#chapter2',{timeout:90000,waitUntil:'domcontentloaded'});await wait();
   assert.equal(await p.evaluate(()=>page==='levels'&&chapterTab===2),true);
   await hit(832,800);assert.equal(await p.evaluate(()=>page==='book'&&tab===1&&detail===enemies.length),true);
   await hit(650,775);await hit(175,456);assert.equal(await p.evaluate(()=>detail===16&&typeof threats.strep!=='undefined'),true);
   await hit(640,188);
   for(const [idx,x,y] of [[2,523,298],[3,689,298],[4,180,445]]){
    await hit(x,y);
    assert.equal(await p.evaluate(()=>tab===2?detail:-1),idx);
    const frame=async()=>{const b=await p.locator('#world').boundingBox();return p.screenshot({clip:{x:b.x+b.width*920/1672,y:b.y+b.height*174/941,width:b.width*622/1672,height:b.height*301/941}})};
    const first=await frame();await p.waitForTimeout(240);assert(!(await frame()).equals(first),'animated tool '+idx)
   }
   await hit(1411,771);
   await hit(1280,599);assert.equal(await p.evaluate(()=>stage===19&&nodePractice&&page==='pick'),true);
   await hit(130,838);await hit(751,835);
   assert.equal(await p.evaluate(()=>phase==='plan'&&ys.length===6),true);
   await hit(780,360);await hit(970,360);await hit(202,250);
   await hit(1565,76);await p.waitForFunction(()=>time>2.75);
   assert.deepEqual(await p.evaluate(()=>[phase,units.length,foes.length]),['play',3,2]);
   await hit(70,165);await hit(650,604);assert.equal(await p.evaluate(()=>page==='home'&&cleared===0),true);
   await hit(825,470);assert.equal(await p.evaluate(()=>stage===1&&ys.length===5),true);
   if(!phone){
    await p.evaluate(()=>localStorage.setItem(progressKey,'10'));
    await p.reload({timeout:90000});await wait();await hit(360,310);
    assert.equal(await p.evaluate(()=>stage===11&&nodePractice===false),true);
    await hit(135,840);await hit(744,842);await hit(970,307);await hit(202,452);await hit(398,452);await hit(1565,66);
    assert.equal(await p.evaluate(()=>{for(let j=0;j<7200&&phase==='play';j++){tick(1/60);if(j%30===0){for(const v of coins)if(!v.fly)place(v.x,v.y);const f=foes.find(f=>f.hp>f.res&&f.x<900);if(f&&atp>=25&&time>=cd[2]){if(sel!==2)place(214+stepWidth()*(picks.indexOf(2)+.5),53);place(f.x,ys[f.row])}}};return cleared}),11);
    await p.reload({timeout:90000});await wait();await hit(810,310);
    assert.equal(await p.evaluate(()=>cleared===11&&stage===12&&!nodePractice),true)
   }
   await p.evaluate(()=>location.hash='crypt');await p.reload({timeout:90000});await wait();
   assert.equal(await p.evaluate(()=>page),'crypt');
   await hit(360,565);assert.equal(await p.evaluate(()=>picks.includes(15)&&picks.includes(16)),true);await hit(778,843);await hit(1565,75);
   await hit(300,162);await hit(410,391);await hit(518,161);
   await p.waitForFunction(()=>time>2.6);await hit(600,392);
   assert.deepEqual(await p.evaluate(()=>[crypt.n,gear.row,gear.used.join(','),atp]),[7,1,'1,1',175]);
   await hit(80,164);await hit(642,602);assert.equal(await p.evaluate(()=>page==='home'&&!crypt&&waves[2]===cryptBase[0]),true);
   await p.reload({timeout:90000});await wait();
   await hit(803,565);await hit(145,838);await hit(780,838);
   await hit(201,252);await hit(780,522);await hit(970,389);
   assert.deepEqual(await p.evaluate(()=>[crypt.n,units.length,atp]),[8,3,25]);
   await hit(1564,66);await p.waitForFunction(()=>time>2.35);
   assert.equal(await p.evaluate(()=>routesHidden()&&foes.some(f=>f.species==='fork'&&forkTag(f)==='')),true);
   await hit(920,55);await hit(1550,256);
   await p.waitForFunction(()=>!routesHidden(),null,{timeout:2500});
   assert.equal(await p.evaluate(()=>atp===0&&foes.some(f=>f.species==='fork'&&forkTag(f)!=='')),true);
   await p.evaluate(()=>location.hash='relay');await p.reload({timeout:90000});await wait();
   assert.equal(await p.evaluate(()=>page==='finale'&&extra.n===2&&extra.demo),true);
   await hit(955,710);await hit(1500,254);await hit(1555,72);
   assert.equal(await p.evaluate(()=>extra.state==='pause'&&extra.sent.length===1),true);
   await hit(1127,715);await p.waitForFunction(()=>extra.score===1);
   await hit(1566,64);await hit(510,705);await hit(340,805);
   assert.equal(await p.evaluate(()=>page),'crypt');
   await hit(1250,832);await hit(976,700);await hit(594,254);await hit(389,66);await hit(202,254);
   assert.deepEqual(await p.evaluate(()=>[extra.n,extra.left,extra.hand[1],units[0]?.i,atp]),[3,29,0,1,0]);
   await hit(1565,55);await hit(467,702);assert.equal(await p.evaluate(()=>page),'crypt');
   await p.evaluate(()=>location.hash='reveal');await p.reload({timeout:90000});await wait();
   assert.equal(await p.evaluate(()=>page==='finale'&&extra.n===3&&extra.left===30),true);
   if(!phone){
    await p.evaluate(()=>{localStorage.setItem(progressKey,'19');location.hash='relay'});
    await p.reload({timeout:90000});await wait();await hit(883,700);
    assert.equal(await p.evaluate(()=>{
     for(let j=0;j<35&&extra.state==='run';j++){
      const r=ys.findIndex((_,i)=>extra.stock[relayOrder[destination(i)]]&&extra.counts[destination(i)]<relayQuota&&!extra.sent.some(f=>f.to===destination(i)));
      if(r>=0){clickAt(450+300*relayOrder[destination(r)],70);clickAt(1500,ys[r])}
      for(let i=0;i<60;i++)tick(1/30);render()
     }
     return [extra.state,extra.score,extra.counts.join(',')].join('/')
    }),'won/20/4,4,4,4,4');
    await p.reload({timeout:90000});await wait();assert.equal(await p.evaluate(()=>cleared),20)
   }
   console.log(phone?'touch':'mouse',p.url(),'OK');await p.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
