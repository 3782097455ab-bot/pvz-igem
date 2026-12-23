const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const fs=require('node:fs'),os=require('node:os');
(async()=>{
 const online=process.argv.includes('--online');
 const url=online?'https://3782097455ab-bot.github.io/pvz-igem/?v=arcade18':pathToFileURL(path.resolve('../site/index.html')).href;
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'epiwatch-check-'));
 const errors=[];
 let context,p;
 async function reopen(){
  if(context)await context.close();
  context=await chromium.launchPersistentContext(profile,{headless:true,viewport:{width:1280,height:720},args:['--mute-audio'],executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
  p=context.pages()[0]||await context.newPage();
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.goto(url);
  await p.waitForFunction(()=>typeof readyState!=='undefined'&&readyState&&document.getElementById('loading').hidden,null,{timeout:80000});
  await p.evaluate(()=>{musicOn=false});
 }
 async function test(expr){
  if(!await p.evaluate(expr))throw Error(expr+' '+await p.evaluate('page')+' '+errors.join(','))
 }
 async function hit(x,y){
  const b=await p.locator('#world').boundingBox();
  await p.mouse.click(b.x+b.width*x/1672,b.y+b.height*y/941);await p.waitForTimeout(120)
 }
 const snap=async name=>{if(process.argv.includes('--capture'))await p.locator('#world').screenshot({path:'../../arcade-'+name+'.png'})};
 try{
  await reopen();await test("cleared===0&&!freePlay");await snap('home');
  await hit(832,802);await test("page==='arcade'&&!arcadeOpen(1)");await snap('locked');
  await hit(278,626);await test("page==='arcade'");
  await hit(291,120);await test("arcadeOpen(4)&&freePlay");await snap('all');
  for(let n=1;n<=4;n++){
   await hit(281+(n-1)*370,782);await test("page==='guide'&&arcadeRun.n==="+n+"&&arcadeRun.tier===2");
   await hit(1212,795);await p.waitForFunction(()=>!turnFx && zones.length>0);await hit(1212,795);
   if(n===4)await hit(1181,649);
   if(n===2)await snap('relay');
   await hit(1540,62);await test('isPaused()');
   await hit(525,n===4?646:704);await test("page==='arcade'&&!arcadeRun")
  }
  await hit(1435,111);
  // Seed only the preceding stages, then finish 2-10 through the normal signal pipeline.
  await p.evaluate(()=>{
   freePlay=false;cleared=19;selectChapter(2);enterLevel(20);guideStart();
   for(let t=0;t<63&&extra.state==='run';t++){
    const r=ys.findIndex((_,i)=>{const d=destination(i);return extra.counts[d]<extra.quota&&extra.stock[relayOrder[d]]&&!extra.sent.some(f=>f.to===d)});
    if(r>=0){extra.choice=relayOrder[destination(r)];sendSignal(r)}
    for(let i=0;i<30;i++)stepFinal(1/30)
   }
  });
  await test("cleared===20&&extra.state==='won'");
  await reopen();await test("cleared===20&&!freePlay&&canEnter(21)&&!canEnter(22)");
  await snap('resume');await hit(815,461);await test("page==='levels'&&chapterTab===3");
  await hit(1439,112);await hit(815,804);await test('arcadeOpen(1)&&arcadeOpen(2)&&!arcadeOpen(3)&&!arcadeOpen(4)');
  await snap('partial');
  await p.evaluate(()=>{english=true});await hit(288,119);await hit(282,617);await test("page==='guide'");await p.keyboard.press('Escape');await p.waitForFunction(()=>!turnFx && zones.length>0);await test("page==='arcade'&&freePlay");await snap('english');
  await hit(1450,119);await test("page==='home'");await hit(822,591);await test("page==='book'");
  await p.evaluate(()=>{detail=bookCards.indexOf(16);openBio(16)});await snap('cell');
  await p.evaluate(()=>{tab=1;detail=bookEnemies().indexOf('strep');openBio('strep')});await snap('strep');
  assert.deepEqual(errors,[]);console.log('Passed. Separate Edge launches restored 2-10, next 3-1 and two unlocked games.',online?'Pages':'Local')
 }finally{await context?.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
