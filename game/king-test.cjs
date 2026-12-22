const {vm,source,scope}=require('./test.cjs');
scope.runs=Number(process.argv[2])||1;
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 const shot=name=>{if(capture){render();save(c,'../../终章-'+name)}};
 function action(){
  const k=king,t=k.t;
  if(k.siege){
   const shooter=k.units.find(u=>u.r===k.siege.r&&u.i===1&&u.mute<=t&&u.arc<=t);
   if(shooter){k.selected=null;kingTap(xs[shooter.col],ys[shooter.r]);return}
  }
  const v=k.events.find(v=>['pot','lock','rift','split','signal','mark'].includes(v.type));
  if(v)return kingTap(v.x||xs[v.col],ys[v.r]);
  if(k.airUntil>=t&&k.ready<=t)return kingAir();
  const visible=k.cards.filter(v=>v.x<1276);
  const card=k.selected||visible.find(v=>v.i===1)||visible.find(v=>v.i===20)||visible[0];
  const hit=()=>{const u=k.units.find(u=>u.i===1&&kingRange(u.r)&&u.arc<=t&&u.mute<=t);if(u)kingTap(xs[u.col],ys[u.r])};
  if(!card)return hit();
  const i=card.i;
  if(i===12||i===2){k.selected=card;kingTap(1410,ys[k.row]);return}
  if(t%6<1.65&&!k.selected)return hit();
  const rows=kingRows.slice().sort((a,b)=>{
   const rank=r=>k.units.filter(u=>u.r===r&&([1,20].includes(i)?[1,20].includes(u.i):i===u.i)).length*4-(kingRange(r)?1:0)-k.mobs.filter(m=>m.r===r).length;
   return rank(a)-rank(b)
  });
  for(const r of rows)for(const col of ([9,7,16].includes(i)?[5,4,3,2]:[0,1,2,3,4,5])){
   if(kingAt(col,r)||k.events.some(e=>e.r===r&&e.col===col))continue;
   k.selected=card;kingTap(xs[col],ys[r]);return
  }
  k.selected=null;hit()
 }
 openKing();kingMode('field');
 const hp=king.hp;
 kingHurt(20,0);assert.equal(king.hp,hp);kingHurt(10,1);assert.equal(king.hp,hp-10);
 king.units=[];kingCast('pot');
 const pot=king.events[0];kingUnit(1,pot.col,pot.r);kingResolve(pot,false);
 assert(king.units[0].hp<=0);
 kingRestore();kingMode('field');kingCast('wind');const wind=king.events[0];
 kingResolve(wind,false);assert.equal(king.units[0].col,1);
 kingUnit(1,0,2);kingCast('wind');kingResolve(king.events[0],false);
 assert.equal(king.cards.at(-1).i,1);assert(!kingAt(0,2));
 kingCast('mucus');assert(king.units[0].mute>0);kingAir();assert.equal(king.units[0].mute,0);
 kingRestore();kingMode('field');kingCast('lock');const lock=king.events[0];
 kingTap(xs[lock.col],ys[lock.r]);assert.equal(lock.left,1);kingTap(xs[lock.col],ys[lock.r]);assert.equal(king.events.length,0);
 kingSpawn(4,'p',85);tick(.02);kingSpawn(4,'p',85);tick(.02);assert.equal(phase,'lost');kingRestore();assert.equal(king.hp,hp);
 kingMode('field');king.hp=1;kingHurt(1,king.row);kingSpawn(2,'p');tick(.04);assert.equal(king.mode,'hit');kingAdvance();openKing();assert.equal(king.n,1);
 const results=[];
 for(const gap of (capture?[1.4]:[1.4,2.2,3.2])){
  let wins=0,counts=0,seconds=0;const sums=kingActs.map(()=>[0,0,0,0]);
  for(let seed=0;seed<runs;seed++){
   reseed(seed+1);localStorage.setItem(kingKey,'null');openKing();
   for(let n=0;n<8;n++){
    king.elapsed=1;shot('过场'+n);kingMode('field');let when=0,seen=false;
    const k=king;
    while(k.t<240&&phase!=='lost'&&k.mode==='field'){
     if(k.t>=when){action();when+=gap}
     tick(.08);
     if(!seen&&k.t>5.85){seen=true;shot('实战'+n)}
    }
    const won=k.mode==='hit',row=sums[n];row[0]++;row[1]+=Number(won);row[2]+=k.t;row[3]+=k.count;
    if(!won)break;
    assert.equal(k.damage,kingHP[n]);kingAdvance();if(n===7){wins++;assert.equal(king.mode,'win')}
   }
  }
  for(const a of sums){a[2]=+(a[2]/a[0]).toFixed(1);a[3]=+(a[3]/a[0]).toFixed(1);seconds+=a[2];counts+=a[3]}
  results.push({gap,wins,seconds,counts,sums})
 }
 console.log(JSON.stringify(results))
})`,scope)
