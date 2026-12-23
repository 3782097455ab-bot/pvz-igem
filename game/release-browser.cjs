const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--mute-audio']});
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
   const open=async(h='')=>{await p.goto('about:blank');await p.goto(url+'?v=arcade18'+h);await wait()};
   const see=async(expr)=>{if(!await p.evaluate(expr))throw Error(expr+' '+JSON.stringify([await p.evaluate('page'),errors]))};
   const snap=async name=>{if(!phone&&!online)await p.locator('#world').screenshot({path:'../../check-'+name+'.png'})};
   await open();
   await see("page==='home'&&!english&&!freePlay");
   await hit(800,465);await see("page==='levels'&&canEnter(1)&&!canEnter(2)");await snap('map');
   await hit(350,275);await see("page==='tutorial'");await snap('tutorial');
   await hit(919,477);await hit(225,520);await hit(708,484);await p.waitForTimeout(2750);
   await see('lesson.step===4');await hit(1360,810);await p.waitForFunction(()=>!turnFx && zones.length>0);await see("page==='pick'");
   await hit(160,837);await hit(731,835);await see("page==='battle'");await hit(1555,60);await hit(1555,60);
   await see("isPaused()");await hit(1576,86);await see("settings");
   await hit(1050,400);await hit(1080,630);await snap('prefs');await see("english&&volume>.7");await hit(811,740);
   await hit(641,603);await see("page==='home'");await snap('home');
   await p.reload();await wait();await see('english&&volume>.7&&!freePlay');
   await hit(810,705);await see("page==='rules'");await snap('rules');
   await hit(640,781);await p.waitForFunction(()=>!turnFx && zones.length>0);await see("spread===1");await hit(1096,777);
   await see("page==='home'");await hit(822,591);await see("page==='book'");await hit(637,769);await p.waitForFunction(()=>!turnFx && zones.length>0);await snap('book');
   await hit(1024,770);await see("page==='bio'");await snap('bio');
   await hit(1202,772);await hit(1412,775);await hit(807,468);await hit(253,120);await see("freePlay&&canEnter(50)");
   await hit(1380,802);await hit(379,278);await see("page==='pick'&&availableRoster().length===20");await snap('pick');
   await hit(1332,89);await hit(803,630);await see("page==='guide'&&guideNo===5");
   for(let i=0;i<4;i++){await hit(1212,795);await p.waitForFunction(()=>!turnFx && zones.length>0)}
   await see("page==='king'");await snap('story');await hit(1373,837);await p.waitForTimeout(900);await see("king.mode==='field'");await snap('king');
   await hit(1565,65);await see("paused");await hit(1578,86);await see('settings');
   for(const key of ['sprint','relay','reveal','echo']){
    await open('#'+key);await see("page==='guide'");if(key==='reveal')await snap('guide');
    await hit(1221,799);await p.waitForFunction(()=>!turnFx && zones.length>0);await hit(1221,799);
    if(key==='echo')await hit(1178,659);
    await hit(1545,63);await see("isPaused()");await hit(1577,83);await see("settings")
   }
   await p.evaluate(()=>{localStorage.setItem('epiwatch.story.v1','19');localStorage.setItem('epiwatch.voice.8','1')});
   await open();await see("cleared===19&&!freePlay&&canEnter(20)&&!canEnter(21)&&canEnter(38)");
   await p.evaluate(()=>{freePlay=true;recordClear(20)});await see('cleared===19');
   await p.evaluate(()=>{freePlay=false;recordClear(20)});await p.reload();await wait();
   await see('cleared===20&&canEnter(21)&&!canEnter(22)');
   await p.close();console.log(online?'Pages':'Offline',phone?'Touch':'Desktop','passed')
  }
  assert.deepEqual(errors,[])
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
