const {chromium}=require("playwright"), {pathToFileURL}=require('url'), assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:1114,height:743}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL(require('path').resolve('index.html')).href);
  await p.waitForFunction(()=>typeof readyState!=='undefined'&&readyState);
  const click=async(x,y)=>{await p.mouse.click(x*1114/1672,743/2+(y-470.5)*1114/1672);await p.waitForTimeout(140)};
  await click(836,472);await click(1360,91);await click(800,588);
  assert.equal(await p.evaluate(()=>page),'sprint');await click(1000,696);
  await p.waitForFunction(()=>sprint.cuts.length);
  const [x,y]=await p.evaluate(()=>[sprint.cuts[0].x,sprint.cuts[0].y]);
  await p.mouse.move((x-116)*1114/1672,743/2+(y-470.5)*1114/1672);await p.mouse.down();await p.mouse.move((x+116)*1114/1672,743/2+(y-470.5)*1114/1672,{steps:7});await p.mouse.up();
  assert.equal(await p.evaluate(()=>sprint.seals),1);
  await p.keyboard.press('Space');await p.waitForTimeout(180);
  assert.equal(await p.evaluate(()=>sprint.state),'pause');
  await p.evaluate(()=>{go('levels');cleared=9;localStorage.setItem(progressKey,'9')});
  await p.reload();await p.waitForFunction(()=>typeof readyState!=='undefined'&&readyState);
  await click(836,472);assert.equal(await p.evaluate(()=>page==='sprint'&&!sprint.demo),true);
  await p.evaluate(()=>{sprint.state='run';while(page==='sprint'){stepSprint(.04);for(const m of sprint.mobs.slice())tapSprint(m.x,ys[m.row]);for(const h of sprint.cuts.slice()){tapSprint(h.x-116,h.y);tapSprint(h.x+116,h.y)}}});
  await p.reload();await p.waitForFunction(()=>typeof readyState!=='undefined'&&readyState);
  assert.equal(await p.evaluate(()=>cleared),10);
  await click(836,472);assert.equal(await p.evaluate(()=>page),'levels');assert.deepEqual(errors,[]);
  const file=name=>pathToFileURL(require('path').resolve(name)).href;
  await p.goto(file('体验1-10.html'));await p.waitForFunction(()=>typeof page!=='undefined'&&page==='sprint');
  assert.equal(await p.evaluate(()=>sprint.demo),true);
  await p.goto(file('大王八段推演.html'));
  await p.setViewportSize({width:1280,height:870});
  for(let j=0;j<8;j++){
   await p.locator('nav button').nth(j).click();
   assert.equal(await p.locator('#grid div').count(),j===2?48:40);
   if(j>=5)await p.locator('#shuffle').click();
   if(j===6)await p.screenshot({path:'大王纵向拼接.png',fullPage:true})
  }
  assert.deepEqual(errors,[]);
  console.log('8 stages & demo shortcut OK');
  console.log('Edge OK: real mouse stroke, pause, reload 9 -> 10, chapter select')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
