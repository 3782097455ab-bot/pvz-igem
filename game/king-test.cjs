const {vm,source,scope}=require('./test.cjs');
scope.runs=Number(process.argv[2])||1;
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;
 const shot=name=>{if(capture){render();save(c,'../../终章-'+name)}};
 function action(){
  const k=king,t=k.t; k.selected=null;
  const signal=k.events.find(v=>v.type==='signal'&&v.start<=t);
  if(signal)return kingTap(signal.x,ys[signal.r]);
  const v=k.events.find(v=>v.type==='rift'||v.type==='pot');
  if(v)return kingTap(v.type==='rift'?v.x+(v.armed?116:-116):xs[v.col],ys[v.r]);
  if(k.airUntil>=t&&k.ready<=t)return kingAir();
  const visible=k.cards.filter(v=>v.x<1276);
  const place=(id,c,r)=>{
   const card=visible.find(a=>a.i===id);
   if(!card||kingBlocked(c,r))return false;
   k.selected=card;kingTap(xs[c],ys[r]);return !k.selected
  };
  for(const h of hazards)for(const r of kingRows)if(Math.abs(r-h.row)<=1&&!kingAt(h.col,r)&&place(9,h.col,r))return;
  for(const m of k.events)if(m.center&&kingAt(m.col,m.r)?.i!==m.id&&place(m.id,m.col,m.r))return;
  if(k.siege){
   const u=units.find(u=>u.r===k.siege.r&&u.i===1&&u.mute<=t&&u.arc<=t);
   if(u){k.selected=null;return kingTap(xs[u.col],ys[u.r])}
  }
  const laser=k.events.find(v=>v.type==='slam')||k.siege;
  if(laser&&!units.some(u=>u.i===7&&u.r===laser.r))for(const col of [5,4,3,2])if(!kingAt(col,laser.r)&&place(7,col,laser.r))return;
  const threat=foes.find(m=>m.kind==='film'||m.x<500||m.kind==='strep'&&m.x<1000);
  const bolt=visible.find(v=>v.i===2);
  if(threat&&bolt){k.selected=bolt;return kingTap(threat.x,ys[threat.r])}
  k.selected=null;
  const hit=()=>{const u=units.find(u=>u.i===1&&kingRange(u.r)&&u.arc<=t&&u.mute<=t);if(u)kingTap(xs[u.col],ys[u.r])};
  for(const i of [1,20,19,16,9,18,17,11,15,13,14,7]){
   if(!visible.some(a=>a.i===i))continue;
   const rows=kingRows.slice().sort((a,b)=>{
    const rank=r=>units.filter(u=>u.r===r&&([1,20].includes(i)?[1,20].includes(u.i):i===u.i)).length*4-(kingRange(r)?1:0)-foes.filter(m=>m.r===r).length;
    return rank(a)-rank(b)
   });
   for(const r of rows)for(const col of ([9,7,16,15].includes(i)?[5,4,3,2]:i===14?[2,1,3]:[0,1,2,3,4,5])){
    if(kingAt(col,r)||k.events.some(e=>e.r===r&&e.col===col))continue;
    if(place(i,col,r))return
   }
  }
  k.selected=null;hit()
 }
 openKing();kingMode('field');
 const oldHp=[1550,3100,4690,4350,4780,5120,5570,6250];
 const offered=new Set();
 for(let n=0;n<8;n++){
  king.save=kingStart(n);kingRestore();
  assert.equal(king.hp,oldHp[n]*4/5);
  assert.equal(king.cards.length,8);
  assert.deepEqual(king.cards.slice(0,3).map(v=>v.i),[1,1,1]);
  for(const v of king.cards)offered.add(v.i);
  const chosen=king.selected=king.cards[3];
  for(let j=0;j<36;j++){
   if(j===4)kingDeal(9);
   kingDeal();
   assert.equal(king.cards.length,9);assert(king.cards.includes(chosen));
   assert.equal(king.cards.at(-1).i===1,j%3===0);
   assert(king.cards.some(v=>v.i===1));
   offered.add(king.cards.at(-1).i)
  }
 }
 assert(kingSlots.every(i=>offered.has(i)));
 king.save=kingStart();kingRestore();kingMode('field');
 const hp=king.hp;
 kingHurt(20,0);assert.equal(king.hp,hp);kingHurt(10,1);assert.equal(king.hp,hp-10);
 units.length=0;kingCast('pot');
 const pot=king.events[0];kingUnit(1,pot.col,pot.r);kingResolve(pot,false);
 assert(king.units[0].hp<=0);
 kingRestore();kingMode('field');kingCast('wind');const wind=king.events[0];
 kingResolve(wind,false);assert.equal(king.units[0].col,1);
 kingUnit(1,0,2);kingCast('wind');kingResolve(king.events[0],false);
 assert.equal(king.cards.at(-1).i,1);assert(!kingAt(0,2));
 kingRestore();kingMode('field');kingCast('mucus');tick(.02);assert(units[0].sticky>0);kingAir();assert.equal(units[0].sticky,0);
 const reset=()=>{kingRestore();kingMode('field')};
 reset();kingCast('rift');const h=king.events[0];
 kingTap(h.x,h.y);kingTap(h.x-116,h.y);assert(king.events.includes(h));
 kingTap(h.x+116,h.y);assert(!king.events.includes(h));
 reset();const wall=kingUnit(7,5,1),back=kingUnit(1,2,1);
 kingLaser(1);assert.equal(wall.hp,2);kingLaser(1);assert.equal(wall.hp,0);assert.equal(back.hp,2);
 kingLaser(1);assert.equal(back.hp,1);assert.equal(units[0].hp,1);assert.equal(units[1].hp,2);
 reset();kingCast('signal');const batch=king.events.slice();
 kingResolve(batch[0],true);kingResolve(batch[1],false);kingResolve(batch[2],false);assert.equal(king.cards.length,4);
 reset();kingMark();const center=king.events[1];kingTap(xs[center.col],ys[center.r]);assert.equal(king.events.length,3);
 assert.equal(center.kind,'cluster');king.t=time=15;kingEventTick(.01);assert.equal(king.events.length,4);
 reset();king.vertical=true;kingMark();const middle=king.events[1];king.t=time=10;
 kingInfections(kingUnit(3,middle.col,middle.r));assert.equal(middle.hp,20);
 kingInfections(kingUnit(19,0,middle.r));kingInfections(kingUnit(20,1,4));assert(!king.events.includes(middle));
 reset();king.vertical=true;kingMark();king.t=time=10;
 const scan=kingUnit(19,0,king.events[1].r);kingInfections(scan);kingInfections(kingUnit(20,1,4));assert.equal(king.events.filter(v=>v.kind==='persist').length,0);
 reset();const lob=kingSpawn(1,'lobber');kingMoveMob(lob,.02);king.t=time=4.2;kingMoveMob(lob,.02);assert.equal(units[0].mute,10.2);
 reset();kingUnit(11,1,1);const covered=kingSpawn(1,'lobber');kingMoveMob(covered,.02);king.t=time=4.2;kingMoveMob(covered,.02);assert.equal(units[0].mute,0);
 reset();kingCast('signal');const group=king.events.slice();king.t=time=2.4;kingEventTick(.02);for(const v of group)kingTap(v.x,ys[v.r]);assert.equal(group[0].batch.got,3);assert.equal(king.cards.at(-1).i,20);
 reset();king.cards.pop();kingCast('signal');king.t=time=8;kingEventTick(.02);assert.equal(king.cards.length,3);
 reset();king.n=5;king.spent=[0,3];kingAdvance();assert.deepEqual(king.spent,[0,3]);king.save=kingStart();
 reset();const fl=kingSpawn(0,'flakes',xs[5]);fl.x=xs[4];kingMoveMob(fl,.02);assert(kingBlocked(5,0));
 king.selected=king.cards[0];kingTap(xs[5],ys[0]);assert(!kingAt(5,0));king.remove=true;kingTap(xs[5],ys[0]);assert(!kingBlocked(5,0));
 reset();const fk=kingSpawn(1,'fork',xs[5]);kingMoveMob(fk,.02);assert.equal(fk.r,3);fk.x=xs[3];kingMoveMob(fk,.02);assert.equal(fk.r,1);
 const n=kingUnit(16,4,0),st=kingSpawn(0,'strep',xs[4]+20);st.ramming=true;kingMoveMob(st,.02);assert(!n.canBrace&&units.includes(n));st.ramming=true;kingMoveMob(st,.02);assert(!units.includes(n));
 reset();kingCast('death');const dead=hazards[0],victim=kingUnit(1,2,dead.row);king.t=time=8;for(let i=0;i<10;i++)updateHazards(.08);assert(!units.includes(victim));
 reset();kingCast('death');kingUnit(9,3,hazards[0].row);updateHazards(.08);assert.equal(hazards.length,0);
 reset();kingSpawn(0,'p',85);tick(.02);kingAdvance();assert.deepEqual(king.spent,[0]);king.save=kingStart();reset();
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
