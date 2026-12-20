const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const txtFile=f=>fs.readFileSync(f,'utf8');
const source=['drawing.js','flag.js','motion.js','arena.js','loadout.js','display.js'].map(txtFile).join('\n');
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
 assert(readyState);assert.equal(phase,'pick');
 for(let m=0;m<5;m++){
  menu(m);assert.equal(picks.length,4+m);assert.equal(phase,'pick');render();place(1490,756);assert.equal(picks.length,0);
  place(1420,820);assert.equal(phase,'pick');place(1220,745);assert.equal(picks.length,4+m);
  place(91,780);assert.equal(picks.length,3+m);place(132,280);assert.equal(picks.length,4+m);place(1330,820);assert.equal(phase,'plan');render();
  for(const i of [...picks,5]){handClick(i);assert.equal(sel,i);handClick(i);assert.equal(sel,-1)}
 }
 init(0);handClick(0);place(xs[0],ys[4]);assert.equal(atp,200);assert.equal(cd[0],6);
 handClick(0);place(xs[1],ys[4]);assert.equal(units.length,1);
 handClick(1);place(xs[0],ys[4]);assert.equal(cd[1],0);assert.equal(atp,200);
 handClick(5);place(xs[0],ys[4]);assert.equal(cd[0],0);assert.equal(atp,250);assert.equal(units.length,0);
 put(0,0,4);start();sim(2);pause(true);sim(4);assert(Math.abs(time-2)<.01);pause(false);
 put(5,0,4);assert.equal(atp,200);assert.equal(cd[0],6);sim(4.1);put(0,0,4);assert.equal(atp,150);
 init(0);rescue();sim(.35);assert.equal(docs[2].state,'running');spawn(1,'p');sim(2.7);
 assert.equal(docs[2].state,'spent');assert.equal(foes.length,1);assert.equal(foes[0].row,1);
 spawn(2,'p');foes.at(-1).x=93;sim(.2);assert.equal(phase,'lost');
 for(let m=0;m<5;m++){
  init(m);series++;spawn(chosen,'special');spawn(0,'p');assert.equal(foes[0].species,species[m]);assert.equal(foes[1].species,null);
  if(m===0){sim(.1);assert(blocks.length);put(5,4,2);assert(!blocks.length);sim(2);assert(blocks.length);put(9,3,1);sim(.6);assert(!blocks.length);assert.equal(foes.length,1)}
  if(m===1){put(0,0,2);sim(.5);place(xs[0],ys[2]);assert.equal(atp,175);sim(4);assert(units[0].mute===0)}
  if(m===2){put(1,1,2);sim(8.99);assert.equal(shots.length,0);place(xs[1],ys[2]);assert.equal(shots[0].kind,'arc');sim(1.5);assert.equal(foes.length,1)}
  if(m===3){put(6,7,1);assert(fieldHit(foes[0]));assert(isFast(foes[0]));assert(!isFast(foes[1]))}
  if(m===4){put(3,5,2);place(xs[5],ys[2]);place(xs[2],ys[2]);assert(units[0].col===2);put(4,3,2);assert.equal(foes[0].deadline,17);put(8,3,3);sim(.7);assert.equal(foes.length,1)}
  render()
 }
 init(1);put(0,0,2);series++;spawn(2,'special');sim(4.5);assert(units[0].mute>time);
 init(2);series++;spawn(2,'special');spawn(2,'p');sim(10);assert.equal(foes[0].row,3);assert.equal(foes[1].row,2);
 sandbox(3,[7,11,1,10,12,2]);put(7,7,2);spawn(2,'p');sim(3);assert.equal(foes[0].x,1580);render();sim(1.4);assert(foes[0].x<1580);assert.equal(units.length,0);
 put(11,1,1);put(1,1,2);sim(.3);assert.equal(units[1].interval,2);
 put(10,1,2);place(xs[2],ys[4]);assert.equal(units[1].row,4);assert.equal(cd[10],time+8);
 spawn(4,'t');put(12,4,4);assert.equal(cd[12],time+16);sim(.4);assert(!foes.some(v=>v.k==='t'));
 spawn(4,'p');put(2,7,4);assert.equal(cd[2],time+3);sim(.9);assert.equal(foes.length,0);
 init(0);start();sim(90);assert.equal(phase,'lost');console.log('mechanics passed');
for(let m=0;m<5;m++){
 init(m);put(0,0,0);put(1,1,m===3?1:2);put(3,4,1);start();
 for(let step=0;step<850;step++){
  sim(.1);if(phase!=='play')break;
  for(const coin of coins)if(!coin.fly)place(coin.x,coin.y);
  for(const u of units.filter(u=>u.i===1&&u.charge<=time&&foes.some(f=>f.row===u.row&&f.k!=='t'&&f.hp>f.res&&f.x>xs[u.col]))){sel=-1;place(xs[u.col],ys[u.row])}
  for(const f of foes.filter(f=>f.k==='t')){
   if(!units.find(u=>[3,8].includes(u.i)&&u.row===f.row&&Math.abs(u.col-f.col)<=1)&&atp>=50){
    if(cd[3]<=time)put(3,4,f.row);else if(m===4&&cd[12]<=time)put(12,f.col,f.row)
   }
  }
  if(m===4&&atp>=50&&cd[9]<=time&&foes.some(f=>f.k!=='t'&&f.x<780&&!units.some(u=>u.i===1&&u.row===f.row))&&!units.some(u=>u.i===9))put(9,2,1);
  if(atp>=75&&cd[1]<=time){
   for(const r of [3,1,2,0,4])if(!units.some(u=>u.row===r&&u.i===1)){put(1,1,r);break}
  }
 }
 assert.equal(phase,'done','map '+(m+1));console.log('map',m+1,phase,miss,loss,atp,docs.filter(v=>v.state==='ready').length, Math.round(time))
}
 init(0);start();pause(true);place(840,510);assert.equal(phase,'pick');start();pause(false);
 drawGallery(.3);drawSheets(1);render();
 if(capture){
menu(0);render();save(c,'选卡预览');
init(2);put(1,1,2);put(0,0,0);put(3,4,1);start();sim(8.8);place(xs[1],ys[2]);sim(.66);render();save(c,'实战预览');
init(4);put(1,1,2);put(0,0,0);put(3,4,1);render();save(c,'布阵预览');
function lineup(){
 const g=elCanvas(1500,1130);
 panel(g,0,0,1500,1130,0,'#103247','',0);
 txt(g,'上皮守望    /    地图敌人和工具',750,60,39,'#ffebc3');
 for(let i=0;i<8;i++){
  const x=30+720*(i%2),y=118+249*Math.floor(i/2);
  panel(g,x,y,701,229,27,'#fff0d3','#103247',3);
  txt(g,i<5?terrain[i][1]:deck[i][0],x+135,y+104,30,'#15354b');
  txt(g,i<5?maps[i]:['不占卡位','局部减速','短时拦截'][i-5],x+135,y+147,22,'#367268');
  for(let j=0;j<3;j++){
   const w=i===4?154:159;
   pic(g,sheetList[i],x+308+j*154,y+115,w,w,0,j)
  }
 }
 save(g,'动作一览')
}
lineup()
}
})`,scope)
