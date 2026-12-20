const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const txtFile=f=>fs.readFileSync(f,'utf8');
const source=['drawing.js','flag.js','motion.js','arena.js','waves.js','loadout.js','display.js'].map(txtFile).join('\n');
const els={};function el(id){return {textContent:'',style:{},classList:{toggle(){},remove(){},add(){}},append(){},firstChild:{getContext:()=>createCanvas(440,254).getContext('2d')},getContext:()=>createCanvas(id==='#world'?1672:960,id==='#world'?941:540).getContext('2d')}}
const scope={capture:process.argv.includes('--capture'),elCanvas:(w,h)=>createCanvas(w,h).getContext("2d"),localStorage:{getItem(){return null},setItem(){}},document:{addEventListener(){},querySelector:s=>els[s]??=el(s),createElement:s=>el(s),querySelectorAll:()=>[]},Image:class{async decode(){const m=await loadImage(this.src);this.im=m}},requestAnimationFrame:()=>{},window:{},console,save:(c,f)=>fs.writeFileSync(f+'.png',c.canvas.toBuffer('image/png')),assert,atlas:{}};
vm.runInNewContext(source+`
ready.then(()=>{
 for(const k in imgs)imgs[k]=imgs[k].im;

 const sim=s=>{for(let i=0;i<Math.round(s*60);i++)update(1/60)};
 function put(i,x,y){
  if(sel!==i)handClick(i);
  if(sel===i)place(xs[x],ys[y])
 }

const init=m=>{menu(m);start();assert.equal(phase,'plan')};
 const sandbox=(m,ids)=>{init(m);picks=ids;atp=1000;series=1};
 const handClick=i=>place(214+stepWidth()*(i===5?picks.length:picks.indexOf(i))+.5*stepWidth(),55);
assert(readyState);
function prepare(m,k){
 menu(m);place(k?1480:1217,758);assert.equal(tacticId(),k);assert.equal(picks.length,m+4);place(1300,830);assert.equal(phase,'plan')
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
  sim(.25);if(clock<0&&t%3===0){const kept=clock;pause(true);sim(.3);assert.equal(clock,kept);pause(false)}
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
 assert.equal(phase,'done');assert.equal(wave,2);assert.equal(bonus,50);
 render();
 console.log(m+1,k,phase,loss,'wave',wave+1,'seconds',Math.round(time),'links',links,'docs',docs.filter(d=>d.state==='ready').length,'atp',atp);
}
for(let m=0;m<5;m++)for(let k=0;k<2;k++)play(m,k);

// Unit sandboxes deliberately isolate individual actions, separate from full play tests.
sandbox(0,[0,1,3,9]);put(0,0,4);const paid=atp;put(0,1,4);assert.equal(atp,paid);assert.equal(units.length,1);
put(1,0,4);assert.equal(cd[1],0);put(5,0,4);assert.equal(cd[0],6);assert.equal(units.length,0);
init(0);place(xs[3],ys[2]);assert.equal(atp,200);put(5,3,2);assert.equal(atp,250);assert.equal(cd[9],0);
rescue();sim(.35);assert.equal(docs[2].state,'running');spawn(1,'p');sim(2.7);assert.equal(docs[2].state,'spent');assert.equal(foes[0].row,1);
spawn(2,'p');foes.at(-1).x=93;sim(.2);assert.equal(phase,'lost');
sandbox(0,[9,7]);put(7,4,2);put(9,3,2);spawn(2,'g');foes[0].x=997;sim(.7);assert.equal(foes.length,0);assert(links);
sandbox(1,[11,1]);put(1,1,2);put(11,1,1);spawn(2,'special');sim(4.1);assert.equal(units[0].mute,0);assert(links);assert(units[1].cover>time);
sandbox(1,[0,10]);put(0,0,2);spawn(2,'special');sim(4.1);assert(units[0].mute>time);
sandbox(1,[1,10]);put(1,1,2);spawn(2,'special');sim(2);put(10,1,2);place(xs[1],ys[1]);sim(2.5);assert.equal(units[0].mute,0);
sandbox(2,[6]);spawn(2,'special');spawn(0,'special');sim(8.9);put(6,3,2);sim(2);assert(foes[0].bound);assert.equal(foes[0].row,2);assert.equal(foes[1].row,1);
sandbox(3,[6]);spawn(1,'special');spawn(3,'special');put(6,7,1);sim(.8);assert(foes[0].x>foes[1].x+100);
sandbox(4,[4,12]);spawn(2,'special');put(4,3,2);put(12,3,2);assert.equal(cd[12],5);sim(.7);assert(!foes.length);
init(0);start();sim(150);assert.equal(phase,'lost');place(999,569);assert.equal(phase,'pick');assert.equal(tacticId(),1);
place(1555,689);assert.equal(picks.length,0);start();assert.equal(phase,'pick');
console.log('mechanics passed');if(capture){
 menu(2);preset(1);render();save(c,'选卡预览');start();render();save(c,'布阵预览');
 prepare(4,0);render();save(c,'交界站位');
 prepare(2,1);put(9,3,2);put(8,4,2);start();sim(7.8);put(6,3,2);sim(.8);render();save(c,'实战预览');
}
})`,scope)
