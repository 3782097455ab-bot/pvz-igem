const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const txtFile=f=>fs.readFileSync(f,'utf8');
const source=['drawing.js','flag.js','motion.js','arena.js','waves.js','friends.js','loadout.js','campaign.js','display.js','screens.js','library.js','combat.js','special.js','node-chapter.js','node-art.js','game.js'].map(txtFile).join('\n');
const els={};function el(id){return {textContent:'',style:{},classList:{toggle(){},remove(){},add(){}},append(){},firstChild:{getContext:()=>createCanvas(440,254).getContext('2d')},getContext:()=>createCanvas(id==='#world'?1672:960,id==='#world'?941:540).getContext('2d')}}
let seed=Number(process.argv.find(a=>a.startsWith('--seed='))?.slice(7)||77);const rng=Object.create(Math);rng.random=()=>((seed=seed*16807%2147483647)/2147483647);const scope={sweep:process.argv.includes("--sweep"),reseed:n=>{seed=n},Math:rng,capture:process.argv.includes('--capture'),elCanvas:(w,h)=>createCanvas(w,h).getContext("2d"),localStorage:{getItem(k){return this[k]||null},setItem(k,v){this[k]=v}},document:{addEventListener(){},querySelector:s=>els[s]??=el(s),createElement:s=>el(s),querySelectorAll:()=>[]},Image:class{async decode(){const m=await loadImage(this.src);this.im=m}},requestAnimationFrame:()=>{},window:{},console,save:(c,f)=>fs.writeFileSync(f+'.png',c.canvas.toBuffer('image/png')),assert,atlas:{}};
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;

const shot=name=>{render();if(capture)save(c,name)};
shot('主菜单');clickAt(790,595);assert.equal(page,'book');shot('图鉴');
for(const id of [2,4,6,7]){
 detail=order.indexOf(id);entered=animTime;
 for(let step=0;step<(capture?12:1);step++){
  tick(.3);render();
  if(step===4)shot('图鉴-'+deck[id][0])
 }
}
clickAt(1410,770);clickAt(778,734);assert.equal(page,'rules');shot('游戏规则');clickAt(1100,770);clickAt(840,473);assert.equal(page,'pick');shot('第一关选卡');assert.equal(picks.length,0);clickAt(231,829);clickAt(230,65);assert.equal(picks.length,2);clickAt(738,844);assert.equal(page,'pick');clickAt(126,336);assert.equal(picks.length,3);clickAt(231,829);assert.equal(tacticId(),0);
clickAt(1300,467);assert.equal(viewKind,'p');clickAt(801,243);assert.equal(page,'book');clickAt(364,183);assert.equal(tab,1);
for(let j=0;j<(capture?enemies.length:1);j++){detail=j;render()}
clickAt(532,180);for(let j=0;j<3;j++){detail=j;render()}
clickAt(1394,771);assert.equal(page,'pick');clickAt(1360,91);assert.equal(page,'levels');shot('选关');clickAt(274,736);shot('挑战选卡');clickAt(732,826);shot('布阵');console.log('screens OK');
const sim=s=>{for(let i=0;i<Math.round(s*30);i++)tick(1/30)};
const handClick=i=>place(214+stepWidth()*(i===5?picks.length:picks.indexOf(i))+.5*stepWidth(),55);
function put(i,x,y){if(sel!==i)handClick(i);if(sel===i)place(xs[x],ys[y])}
assert(readyState);
let measuring=false,delay=.25;
function prepare(m,k){
 if(measuring){preset(k);confirmDeck();return}
 if(!stage){launchStage(0,m);render();clickAt(k?388:166,838)}
 if(stage&&!picks.length){render();clickAt(135,835)}assert.equal(tacticId(),k);assert.equal(picks.length,slots());assert(picks.every(usable));clickAt(717,834);assert.equal(phase,'plan')
}
function play(m,k){
 prepare(m,k);
 const readyCard=i=>picks.includes(i)&&cd[i]<=time&&atp>=deck[i][1];
 const use=(i,col,row)=>{if(!readyCard(i))return;
  if(sel>=0)handClick(sel);
  put(i,col,row)
 };
 for(const [id,col,row] of openings[m][k]){
   assert(suggestions().some(([n])=>n===id));
   place(xs[col],ys[row]);assert(units.some(v=>v.i===id))
 }
 start();
 for(let t=0;t<650;t++){
  sim(delay);if(clock<0&&t%3===0){const kept=clock;pause(true);sim(.3);assert.equal(clock,kept);pause(false)}
  if(phase!=='play')break;
  if(sel>=0)handClick(sel);
  for(const v of coins)if(!v.fly)place(v.x,v.y);
  for(const f of foes.filter(f=>f.k==='t'&&f.hp>f.res)){
   const def=units.find(u=>u.i===3&&u.row===f.row&&Math.abs(f.col-u.col)<=1||u.i===8&&u.col===f.col&&Math.abs(u.row-f.row)<=1);
   if(def)continue;
   const h=Math.max(1,Math.min(3,f.row));
   if(m===4&&readyCard(10)&&picks.includes(8)&&units.some(v=>v.i===8&&!foes.some(g=>g.k==='t'&&g.col===v.col&&g.hp>g.res&&Math.abs(g.row-v.row)<=1))){
    const u=units.find(v=>v.i===8&&!foes.some(g=>g.k==='t'&&g.col===v.col&&g.hp>g.res&&Math.abs(g.row-v.row)<=1));use(10,u.col,u.row);if(carrier)place(xs[f.col],ys[h])
   }
   else if(readyCard(8))use(8,f.col,h);
   else if(readyCard(3))use(3,4,f.row);
   else if(readyCard(12)){
    if(m===4&&readyCard(4)&&atp>=75)use(4,f.col,f.row);
    use(12,f.col,f.row)
   }
   else if(readyCard(10)&&picks.includes(8)&&!foes.some(v=>v.k==='t'&&v.col!==f.col)){
    const u=units.find(v=>v.i===8);
    if(u){use(10,u.col,u.row);if(carrier)place(xs[f.col],ys[h])}
   }
  }
  if(sel>=0)handClick(sel);
  for(const u of units.filter(u=>u.i===1&&u.charge<=time&&!(m===1&&nearbyHelper(u,true))&&foes.some(f=>f.row===u.row&&f.k!=='t'&&f.hp>f.res&&f.x>xs[u.col])))place(xs[u.col],ys[u.row]);
  for(const f of foes.filter(f=>f.k!=='t'&&f.hp>f.res)){
   if(f.species==='fork'&&f.x>785&&f.x<1010&&readyCard(6)&&!fieldHit(f))use(6,3,f.row);
   if((f.k==='g'||f.species==='rush')&&f.x>900&&f.x<1190&&readyCard(6)&&!fieldHit(f)&&m!==4)use(6,4,f.row);
   if(f.k==='g'&&f.x<1060&&f.x>860&&!fieldHit(f)&&readyCard(7))use(7,3,f.row);
   if(f.x<620&&readyCard(2)&&atp>=(m===4?100:50)){
    if(sel>=0)handClick(sel);
    handClick(2);place(f.x,ys[f.row])
   }
   if(m===1&&f.species==='lobber'&&!f.sent&&f.target&&readyCard(10)){
     const u=f.target;use(10,u.col,u.row);if(carrier)place(xs[u.col],ys[(u.row+1)%5])
   }
   if(f.x<1420&&atp>=125&&readyCard(1)&&!units.some(u=>u.row===f.row&&u.i===1))use(1,1,f.row);
   if(f.x<1190&&atp>=(m===4?180:100)&&readyCard(9)&&!units.some(u=>u.i===9&&Math.abs(f.row-u.row)<=1))use(9,3,f.row===0?1:3)
  }
 }
 if(measuring)return [stage,phase,Math.round(time),docs.filter(d=>d.state==='ready').length,atp,loss];
 console.log('stage',stage,phase,loss);assert.equal(phase,'done');assert.equal(wave,waves[biome].length-1);assert.equal(bonus,25*wave);assert.equal(page,'prize');
 render();
 console.log(m+1,k,phase,loss,'wave',wave+1,'seconds',Math.round(time),'links',links,'docs',docs.filter(d=>d.state==='ready').length,'atp',atp);
}
function race(demo){
 assert.equal(page,'sprint');assert.equal(sprint.demo,demo);
 shot('指尖封口-开场');clickAt(1025,710);sim(1.4);clickAt(1560,72);const t=sprint.t;sim(1);assert.equal(sprint.t,t);clickAt(1042,700);
 let snaps=false;
 for(let i=0;i<200&&page==='sprint';i++){
  sim(.4);if(page!=='sprint')break;
  if(capture&&demo&&sprint.t>46&&sprint.t<50){
    if(sprint.t>=49.6)shot('指尖封口-夹击');
    for(const h of sprint.cuts.slice()){tapSprint(h.x-116,h.y);tapSprint(h.x+116,h.y)}
    continue
  }
  
  if(sprint.t>41&&sprint.cuts.length&&!snaps){shot('指尖封口-实战');snaps=true}
  for(const h of sprint.cuts.slice()){
   if(sprint.seals%2===0){startStroke(h.x-116,h.y,1);endStroke(1,h.x+116,h.y);tapSprint(h.x+116,h.y)}
   else {tapSprint(h.x-116,h.y);tapSprint(h.x+116,h.y)}
  }
  const m=sprint.mobs[0];if(m)tapSprint(m.x,ys[m.row]);if(capture&&demo&&sprint.t>=50&&sprint.mobs[0])tapSprint(sprint.mobs[0].x,ys[sprint.mobs[0].row])
 }
 assert.equal(page,'prize');assert.equal(sprint.seals,10);assert.equal(sprint.kills,47);assert.equal(sprint.lives,3);
 sim(.8);shot(demo?'特别关体验':'第一章通关');clickAt(1088,810);assert.equal(page,'levels')
}
beginSprint(true);render();clickAt(1064,704);sim(16);assert.equal(sprint.state,'lost');render();clickAt(1064,704);assert.equal(sprint.lives,3);
beginSprint(true);render();race(true);assert.equal(cleared,0);
go('home');render();clickAt(807,473);
for(let n=1;n<=9;n++){
 assert.equal(stage,n);play(0,0);assert.equal(cleared,n);assert.equal(Number(localStorage[progressKey]),n);
 if(n===1)shot('领取新卡');
 if(n<9){assert.equal(award,prizes[n-1]);clickAt(828,435);assert(!awaitCard)}
 sim(.78);if(n===1)shot('新卡介绍');if(n===9)shot('通关');
 if(n===2){clickAt(548,800);assert.equal(page,'home');clickAt(823,465)}
 else clickAt(1088,813)
}
race(false);assert.equal(Number(localStorage[progressKey]),10);shot('第一章选关');launchStage(1);render();play(0,0);assert.equal(award,-1);assert.equal(cleared,10);
launchStage(0,0);for(let m=0;m<5;m++)for(let k=0;k<2;k++)play(m,k);

launchStage(1);preset(0);confirmDeck();start();sim(150);
assert.equal(phase,'lost');shot('失败');clickAt(824,502);assert.equal(phase,'plan');
clickAt(75,160);assert(paused);clickAt(643,605);assert.equal(page,'home');clickAt(799,477);assert.equal(page,'levels');
for(let n=0;n<=9;n++){
 for(let m=0;m<(n===0?5:1);m++){
  launchStage(n,m);
  waves[biome].forEach(([,events],j)=>{
   wave=j;
   const cost=arr=>arr.reduce((sum,e)=>sum+(e[2]==='g'?3:1),0);
   for(const x of [0,.15,.41,.92]){
    const plan=sequence(()=>x);
    assert(cost(plan)<=cost(events));
    assert(plan.every((e,i)=>e[0]>=1&&(!i||plan[i-1][0]<=e[0])));
    const fixed=xs=>JSON.stringify(xs.filter(e=>e[2]!=='p'&&e[2]!=='g'));
    assert.equal(fixed(plan),fixed(events))
   }
  })
 }
}
launchStage(5);preset(0);confirmDeck();start();script=[[55,2,'g']];
spawn(2,'rupture',4);units.push(newUnit(9,3,2));sim(.1);assert(!hazards.length);
units=[newUnit(0,0,1),newUnit(7,2,1)];spawn(1,'rupture',5);sim(1);shot('破膜预警');sim(3.35);shot('破膜冲击');sim(2);assert.deepEqual(units.map(u=>u.i),[0]);
spawn(0,'rupture',4);sim(6);assert(docs.every(d=>d.state==='ready'));assert(!hazards.length);
spawn(1,'p');shoot(foes[0],1540,ys[1],'bolt');sim(.2);assert.equal(foes[0].hp,10);shoot(foes[0],1540,ys[1],'bolt');sim(.2);assert.equal(foes.length,0);
if(sweep){
 measuring=true;
 for(delay of [.25,.75]){
  const results=[];
  for(let n=1;n<=9;n++){
   const samples=[];
   for(let i=1;i<=30;i++){reseed(i*787+11);launchStage(n);samples.push(play(0,0))}
   const wins=samples.filter(a=>a[1]==='done');
   const values=idx=>wins.map(a=>a[idx]);
   results.push([n,wins.length,Math.min(...values(2)),Math.max(...values(2)),Math.min(...values(3)),Math.max(...values(3)),Math.min(...values(4)),Math.max(...values(4)),samples.find(a=>a[1]!=='done')?.[5]||''])
  }
  console.log('sweep',delay,JSON.stringify(results))
 }
}
console.log('passed')

})`,scope)
