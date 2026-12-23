// Run from game/ with a published URL or an unpacked release's index.html.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const target=process.argv[2]||'../site/index.html';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:1100,height:660}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.goto(target.startsWith('http')?target:pathToFileURL(target).href);
  await p.waitForFunction(()=>typeof readyState!=='undefined'&&readyState&&document.getElementById('loading').hidden,null,{timeout:90000});
  assert(await p.evaluate(()=>!jukebox.unlocked));
  await p.mouse.click(340,135);
  for(const [i,n] of [0,2,11,21,31,41,50].entries()){
   if(n)await p.evaluate(n=>{freePlay=true;enterLevel(n);syncMusic()},n);
   await p.waitForFunction(i=>jukebox.track===i&&(jukebox.clip?.source||jukebox.player?.currentTime>0),i,{timeout:45000});
   const info=await p.evaluate(()=>{
    const j=jukebox,b=j.clip?.buffer,s=j.clip?.source||j.player;
    return [page,j.track,b?.duration||s.duration,s.loop,j.ctx?.state||'native',b?.sampleRate,b?.length];
   });
   console.log(info.join(' '));
   assert.equal(info[1],i);assert(info[3]);assert(Math.abs(info[2]-30)<.06);
   if(i===6){
    await p.evaluate(()=>{guideStart();syncMusic()});
    await p.waitForTimeout(350);
    const checks=await p.evaluate(()=>{
     const j=jukebox;
     const playing=()=>!!j.clip?.source||!!j.player&&!j.player.paused;
     const r=[page==='king'&&playing()];
     paused=true;syncMusic();r.push(!playing());
     const offset=j.clip?.offset??j.player.currentTime;
     paused=false;syncMusic();r.push(playing()&&offset>0);
     king.mic={};syncMusic();r.push(!playing());king.mic=null;syncMusic();r.push(playing());
     musicOn=false;syncMusic();r.push(!playing());musicOn=true;volume=.64;syncMusic();
     r.push(playing()&&Math.abs((j.player?.volume??j.gain.gain.value)-volume)<.001);
     return r
    });
    assert(checks.every(Boolean),JSON.stringify(checks))
   }
  }
  assert.deepEqual(errors,[]);
  console.log('All scenes, pause, resume, microphone mute, switch and volume OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
