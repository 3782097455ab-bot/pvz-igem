const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try{
  const url=process.argv.includes('--online')?'https://3782097455ab-bot.github.io/pvz-igem/?check=fbh1':pathToFileURL(path.resolve('../site/index.html')).href;
  for(const [i,addr] of [url,url+'#sprint',pathToFileURL(path.resolve('index.html')).href].entries()){
   const page=await browser.newPage({viewport:i===1?{width:844,height:390}:{width:1280,height:800},isMobile:i===1,hasTouch:i===1});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   let release;const wait=new Promise(r=>release=r);
   await page.route(/assets\/(m4|m5|home|book)\.(webp|png)$/,async route=>{await wait;await route.continue()});
   let releaseLast;const waitLast=new Promise(r=>releaseLast=r);
   await page.route(/assets\/prize\.(webp|png)$/,async route=>{await waitLast;await route.continue()});
   const res=await page.goto(addr,{waitUntil:'domcontentloaded',timeout:90000});console.log(i,addr,res.status());
   await page.waitForFunction(()=>document.querySelector('#percent')?.textContent==='88%',null,{timeout:60000});
   await page.waitForTimeout(460);
   assert.equal(await page.locator('#loading').isVisible(),true);
   const img=async()=>i===2?(await page.locator('#fbh').screenshot()).toString('base64'):page.evaluate(()=>document.querySelector('#fbh').toDataURL());
   const first=await img();await page.waitForTimeout(146);assert.notEqual(first===await img(),true);
   if(i===0){
    assert(await page.evaluate(()=>{const a=document.querySelector('#fbh').getContext('2d').getImageData(110,110,200,175).data;let n=0;for(let k=3;k<a.length;k+=4)if(a[k]>230)n++;return n>18000}),'doctor torso must be visible');
    await page.screenshot({path:'../../FBH-加载.png'});
    await page.evaluate(()=>{const a=document.createElement('canvas');a.width=1380;a.height=460;const g=a.getContext('2d');g.fillStyle='#126466';g.fillRect(0,0,1380,460);document.body.appendChild(a);window.stripTest=g});
    for(let j=0;j<3;j++){await page.evaluate(j=>window.stripTest.drawImage(document.querySelector('#fbh'),j*460,0),j);await page.waitForTimeout(112)}
    require('fs').writeFileSync('../../FBH-动作.png',Buffer.from(await page.evaluate(()=>window.stripTest.canvas.toDataURL().split(',')[1]),'base64'))
   }
   release();await page.waitForFunction(()=>document.querySelector('#percent').textContent==='98%');await page.waitForTimeout(450);
   const at98=await img();await page.waitForTimeout(170);assert.notEqual(at98===await img(),true);
   if(i===1)await page.screenshot({path:'../../FBH-横屏.png'});
   releaseLast();await page.waitForFunction(()=>document.querySelector('#loading').hidden);
   assert.equal(await page.evaluate(()=>page),i===1?'sprint':'home');
   assert.deepEqual(errors,[]);await page.close()
  }
  const p=await browser.newPage();await p.route('**/assets/m5.webp',r=>r.abort());
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.locator('#retry').waitFor({timeout:30000});
  await p.unroute('**/assets/m5.webp');await p.locator('#retry').click();await p.waitForFunction(()=>document.querySelector('#loading').hidden);
  console.log('FBH OK: animation, stall at 98%, start, sprint, offline, error and retry')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
