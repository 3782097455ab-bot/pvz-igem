const {vm,source,scope}=require('./test.cjs');
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 const sim=sec=>{for(let i=0;i<Math.round(sec*30);i++)tick(1/30)};
 go('home');render();clickAt(825,804);assert.equal(page,'arcade');
 for(const milestone of [0,9,10,19,20,29,30,39,40]){
  cleared=milestone;
  for(let n=1;n<=4;n++){
   assert.equal(arcadeOpen(n),n*10<=milestone);
   if(!arcadeOpen(n)){launchArcade(n,0);assert.equal(page,'arcade')}
  }
 }
 cleared=0;clickAt(244,124);assert(freePlay);
 for(let n=1;n<=4;n++)for(let i=0;i<3;i++){
  english=i===2;render();clickAt(281+(n-1)*370,620+i*80);assert.equal(page,'guide');assert.equal(tierFor(n),i);
  guideStart();if(n===4)echo.state='run';tick(.1);render();
  if(n===1){sprint.queue=[];tick(.1)}
  if(n===2){extra.score=extra.quota*5;tick(.1)}
  if(n===3){extra.left=0;tick(.1)}
  if(n===4){echo.stage=2;startFocus(echo);echo.boss.hp=0;tick(.1)}
  assert.equal(page,'arcadeWin');render();clickAt(531,737);assert.equal(page,'arcade');assert(!cleared);assert(!arcadeStars.size)
 }
 assert.equal(localStorage.getItem('epiwatch.campaign'),null);
 freePlay=false;cleared=40;
 function relayRun(gap){
  openFinal(2);extra.state='run';
  while(extra.state==='run'){
   const r=ys.findIndex((y,i)=>{
    const dest=destination(i);
    return extra.counts[dest]<extra.quota&&extra.stock[relayOrder[dest]]&&!extra.sent.some(f=>f.to===dest)
   });
   if(r>=0){extra.choice=relayOrder[destination(r)];sendSignal(r)}
   sim(gap)
  }
  return [extra.state,extra.score,extra.t.toFixed(1)]
 }
 function revealRun(seed,mode){
  reseed(seed);openFinal(3);extra.state='run';
  for(const v of extra.tiles.filter(v=>v.col===2)){
   openPocket(v);
   if(mode!=='rush'){sel=1;revealTap(xs[0],ys[v.row])}
  }
  if(mode==='rush'){for(const v of extra.tiles)openPocket(v)}
  else{
   for(let col=3;col<8;col++)for(const row of [0,3,1,4,2]){
    if(extra.state!=='run')break;
    openPocket(extra.tiles.find(v=>v.row===row&&v.col===col));
    if(mode==='active'||mode==='arcs'||mode==='melee'){
     if(mode!=='melee')for(const u of units)if(u.i===1&&u.charge<=time&&foes.some(f=>f.row===u.row&&f.x>xs[0]&&f.hp>f.res))launch(u);
     if(mode!=='arcs')for(const id of [9,16,15,7])if(extra.hand[id]){
      const r=[row,1,3,2,0,4].find(r=>!units.some(u=>u.row===r&&u.col===1));
      if(r!==undefined){sel=id;revealTap(xs[1],ys[r])}
     }
    }
    sim(1.5)
   }
  }
  sim(28);assert.notEqual(extra.state,'run');assert.equal(atp,0);return extra.state==='won'
 }
 function trial(fixed,delay,photo=false,amp=0){
  openEcho();echo.state='run';const e=echo;

  let next=0,last=0,swaps=0,middle=0,final=0,bonus=0;
  for(let i=0;i<5400&&e.state==='run';i++){
   if(e.t>=next){
    const f=e.foes.filter(f=>f.x>e.x-22).sort((a,b)=>a.x-b.x)[0];
    const pick=fixed??f?.role??0;
    if(f){
     const aim=pick===1&&f.role===1?echoRows[f.group]:f.y;
     e.drag={x:225,y:aim};
     echoSwitch(pick);if(last!==e.role)swaps++;last=e.role
    }
    next=e.t+delay
   }
   if(!amp)e.keys.add('Space');tick(1/30);
   assert(Number.isFinite(e.y)&&e.foes.every(f=>Number.isFinite(f.y)));
   if(!middle&&e.stage===2)middle=e.t;
   if(!final&&e.stage===3)final=e.t;
  }
  const r=[fixed??'switch',delay,e.state,e.hp,e.atp,e.kills,swaps,middle.toFixed(1),final.toFixed(1),e.t.toFixed(1)];
  return r
 }
 for(let i=0;i<3;i++){
  launchArcade(1,i);guideStart();
  assert.equal(sprintSeconds(),[4,3.5,3][i]);
  const trios=sprint.queue.filter(m=>m.k==='g').length;
  for(let j=0;j<240&&page==='sprint';j++){
   sim(.4);const crack=sprint.cuts[0],m=sprint.mobs[0];
   if(crack){tapSprint(crack.x-116,crack.y);tapSprint(crack.x+116,crack.y)}
   else if(m)tapSprint(m.x,ys[m.row])
  }
  assert.equal(page,'arcadeWin');openArcade();
  launchArcade(2,i);const relay=relayRun(2);assert.equal(relay[0],'won');assert.equal(relay[1],(3+i)*5);openArcade();
  launchArcade(3,i);let wins=0;
  for(let n=1;n<=60;n++)if(revealRun(731*n,'active'))wins++;
  assert.equal(extra.lives,3-i);assert(wins>0);openArcade();
  launchArcade(4,i);
  const run=[.15,.3,.5].map(gap=>trial(null,gap));
  console.log(tierName(i),trios,'trios, relay',relay,'crypt',wins,'/60, voice',run.map(r=>r[2]+' HP '+r[3]));
  assert(run.some(r=>r[2]==='won'));openArcade()
 }
 assert.equal(cleared,40);assert.equal(arcadeStars.size,12);
 selectChapter(4);enterLevel(40);guideStart();assert.equal(echo.hp,6);
 // A stale tab must never replace a newer campaign save.
 cleared=19;localStorage.setItem('epiwatch.campaign','31');
 assert(!recordClear(20));assert.equal(cleared,31);
 assert.equal(localStorage.getItem('epiwatch.campaign'),'31');
 console.log('Arcade checks passed')
})`,scope)
