// Share the game's Canvas shim and the list of production scripts with the main tests.
const {vm,source,scope}=require('./test.cjs');
scope.relayOnly=process.argv.includes('--relay-only');
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 const snap=name=>{render();if(capture)save(c,name)};
 function sim(seconds){
  const steps=Math.round(seconds*30);
  for(let j=0;j<steps;j++)tick(1/30)
 }
 function relayRun(gap){
  openFinal(2);extra.state='run';
  while(extra.state==='run'){
   const r=ys.findIndex((y,i)=>{
    const dest=destination(i);
    return extra.counts[dest]<relayQuota&&extra.stock[relayOrder[dest]]&&!extra.sent.some(f=>f.to===dest)
   });
   if(r>=0){extra.choice=relayOrder[destination(r)];sendSignal(r)}
   sim(gap)
  }
  return [extra.state,extra.score,extra.t.toFixed(1)]
 }
 freePlay=true;nodeSelect();render();clickAt(850,638);assert.equal(page,'guide');
 snap('特别关-接力规则');guideStart();render();
 clickAt(1500,254);assert.equal(extra.sent.length,1);
 clickAt(1560,64);sim(2);assert.equal(extra.t,0);clickAt(1172,708);
 sim(2.6);assert.equal(extra.score,1);
 clickAt(1510,389);sim(2.6);assert.equal(extra.wrong,1);
 sim(2);clickAt(730,60);clickAt(1410,254);
 clickAt(426,62);clickAt(1510,522);sim(1.1);
 sim(1.5);assert.equal(extra.score,3);sim(60);assert.equal(extra.state,'lost');
 render();clickAt(1000,708);assert.equal(extra.t,0);
 sim(6.5);sendSignal(0);sim(3);assert.equal(extra.counts[0],1);
 assert.equal(relayQuota,4);assert.equal(relayTotal,20);assert.equal(relayPeriod,7);
 let previousRoute;
 for(let i=0;i<relayRoutes.length;i++){
  extra.t=7*i;
  const route=ys.map((_,r)=>destination(r));
  assert.equal(new Set(route).size,5);
  if(previousRoute)assert.equal(route.filter((v,j)=>v!==previousRoute[j]).length,[0,3,4,5,4,5,5,5,5][i]);
  route.forEach((to,r)=>{
   const path=channel(r);assert.equal(channelY(path,0),ys[r]);assert.equal(channelY(path,1),ys[to]);
   for(let j=1;j<path.length;j++)assert(Math.abs(path[j]-path[j-1])<=1);
   if(i===8)assert.notEqual(to,r)
  });
  previousRoute=route
 }
 openFinal(2);extra.state='run';
 for(let j=0;j<14;j++){
  const dest=j%5;extra.choice=relayOrder[dest];sendSignal(ys.findIndex((_,r)=>destination(r)===dest));sim(3)
 }
 sim(1);
 for(const r of [0,3]){extra.choice=relayOrder[destination(r)];sendSignal(r);sim(.48)}
 snap('特别关-信号接力');sim(2.5);assert.equal(extra.score,16);
 if(relayOnly){console.log('relay checks passed');return}
 for(const [gap,error] of [[2.5,.1],[2.8,.1],[3,.1],[3,.2]]){
  let wins=0;
  for(let i=1;i<=100;i++){
   reseed(i*1187);openFinal(2);extra.state='run';
   while(extra.state==='run'){
    const ready=ys.map((_,r)=>r).filter(r=>{
     const to=destination(r);
     return extra.counts[to]<relayQuota&&extra.stock[relayOrder[to]]&&!extra.sent.some(f=>f.to===to)
    });
    if(ready.length){
     const r=ready[Math.floor(Math.random()*ready.length)];
     extra.choice=(relayOrder[destination(r)]+(Math.random()<error?1:0))%3;
     sendSignal(r)
    }
    sim(gap*(.8+Math.random()*.4))
   }
   if(extra.state==='won')wins++
  }
  console.log('relay',gap,error,wins,'/100')
 }
 for(const gap of [1,2,3,3.5,4])console.log('relay gap',gap,relayRun(gap));
 assert.equal(cleared,0);assert.equal(relayRun(2)[0],'won');assert.equal(cleared,0);
 freePlay=false;cleared=19;assert.equal(relayRun(2)[0],'won');assert.equal(localStorage[progressKey],'20');
 render();clickAt(1165,705);assert.equal(page,'levels');assert.equal(chapterTab,3);freePlay=true;clickAt(253,118);assert(!freePlay);clickAt(253,118);clickAt(815,638);
 snap('特别关-翻找规则');guideStart();render();
 clickAt(594,254);assert.equal(extra.hand[1],1);
 clickAt(400,65);clickAt(780,254);assert.equal(extra.left,29);assert.equal(extra.hand[1],1);
 clickAt(202,254);assert.equal(extra.hand[1],0);assert.equal(units.length,1);assert.equal(atp,0);
 clickAt(400,65);clickAt(398,254);assert.equal(units.length,1);
 clickAt(594,389);clickAt(400,65);clickAt(202,254);assert.equal(extra.hand[1],1);
 clickAt(202,389);assert.equal(units.length,2);
 clickAt(1550,522);sim(.6);snap('特别关-隐窝翻翻乐');
 clickAt(1551,68);const t=time;sim(3);assert.equal(time,t);clickAt(503,706);assert.equal(page,'levels');assert.equal(chapterTab,3);
 openFinal(3);extra.state='run';spawn(0,'special');
 const f=foes[0];f.turn=2;sim(5.3);assert.equal(f.row,2);
 sim(4.7);assert.equal(f.row,0);
 openFinal(3);extra.state='run';spawn(0,'special');
 const straight=foes[0];openPocket(extra.tiles[3]);sim(6);assert.equal(straight.row,0);
 assert.equal(straight.leg,2);
 // 免费部署的中性粒细胞也能挡一次，再以原有的近战击退菌链。
 openFinal(3);extra.state='run';extra.hand[16]=1;sel=16;revealTap(xs[1],ys[1]);
 const guard=units[0];assert(guard.canBrace);guard.due=.8;
 spawn(1,'strep');const chain=foes[0];chain.x=xs[1]+70;windChain(chain,0);
 sim(.25);assert(!guard.canBrace&&units.includes(guard)&&!chain.ramming);render();
 sim(1);assert.equal(chain.hp,0);assert.equal(units[0],guard);assert(!guard.canBrace);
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
 for(const mode of ['rush','basic','melee','arcs','active']){
  let wins=0;
  for(let n=1;n<=60;n++)if(revealRun(731*n,mode))wins++;
  console.log(mode,wins,'/60');
  if(mode==='rush')assert.equal(wins,0);
  if(mode==='active')assert(wins>40)
 }
 assert.equal(localStorage[progressKey],'20');
 openFinal(3);extra.state='run';
 extra.hand[2]=2;sel=2;revealTap(xs[4],ys[0]);assert.equal(extra.hand[2],2);
 spawn(0,'g');revealTap(xs[7],ys[0]);assert.equal(extra.hand[2],1);
 sel=2;revealTap(xs[7],ys[0]);assert.equal(extra.hand[2],0);assert.equal(shots.length,2);
 sim(1);assert.equal(foes[0].hp,5);
 enterCrypt(9);proceed();assert.equal(page,'guide');guideStart();assert.equal(extra.n,3);assert.equal(crypt,null);
 cryptMenu();enterCrypt(1);preset(0);confirmDeck();
 assert.equal(cardPrice(1),75);assert.equal(docs.length,5);assert(sky<Infinity);
 console.log('finale checks passed')
})`,scope)
